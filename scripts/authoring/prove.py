import sys,os,re,ast,copy,json,random,itertools,subprocess,runpy,yaml,pathlib
from concurrent.futures import ThreadPoolExecutor
STEPS,SECONDS_PER_LESSON,LESSONS_AT_ONCE=5000,60,4
class Endless(BaseException): pass
class Ticks(ast.NodeTransformer):
    def loop(self,n):
        self.generic_visit(n); n.body.insert(0,ast.parse('_tick()').body[0]); return n
    visit_While=visit_For=loop
def load(src):
    left=[0]
    def tick():
        left[0]-=1
        if left[0]<0: raise Endless
    try: code=compile(ast.fix_missing_locations(Ticks().visit(ast.parse(src))),'task','exec')
    except SyntaxError as e: return type(e).__name__
    names={'_tick':tick}
    left[0]=STEPS
    try: exec(code,names)
    except Endless: return 'never ends'
    except Exception as e: return type(e).__name__
    def call(name,args):
        left[0]=STEPS
        try: return repr(names[name](*copy.deepcopy(args)))
        except Endless: return 'never ends'
        except Exception as e: return type(e).__name__
    return call
def result(src,name,args):
    f=load(src); return f if isinstance(f,str) else f(name,args)
def passes(src,name,cases):
    f=load(src); return not isinstance(f,str) and all(f(name,a)==w for a,w in cases)
def fill(text,words):
    parts=re.split(r'\{\{.*?\}\}',text); return ''.join(p+w for p,w in zip(parts,[*words,'']))
plain=lambda s:s.replace('"',"'")
def prove(e,p):
    bad=[]; key=e['key']; say=lambda m:bad.append(f'{key}: {m}')
    truth=lambda a:repr(p['brute'](*copy.deepcopy(a)))
    tests=[(a,truth(a)) for a in p['tests']]
    if len(tests)<6: say('needs at least 6 tests')
    rng=random.Random(key); drawn=[(a,truth(a)) for a in (p['random'](rng) for _ in range(1000))]
    f=e['format']; decoys=e.get('decoys',[]); replies=e.get('replies',[]); name=p['call']; accept=None
    if f=='blanks':
        right=tuple(re.findall(r'\{\{(.*?)\}\}',e['text'])); source=lambda w:fill(e['text'],w); bank=[*right,*decoys]
        accept=[[w,*(e['accept'][i] if e.get('accept') else [])] for i,w in enumerate(right)]
        ways=itertools.product(bank,repeat=len(right)) if e.get('typed') else itertools.permutations(bank,len(right))
    elif f=='order':
        right=tuple(e['items']); source='\n'.join
        ways=itertools.permutations([*right,*decoys],len(right))
    else:
        right=(e['wrong'],e['fix']); ways=itertools.product(range(len(e['lines'])),[e['fix'],*decoys])
        source=lambda w:'\n'.join(w[1] if i==w[0] else l for i,l in enumerate(e['lines']))
        if passes('\n'.join(e['lines']),name,tests): say('the unrepaired code already passes')
    if not passes(source(right),name,tests+drawn): say('the answer is wrong')
    rules=e.get('before',[]); follows=lambda w:bool(rules) and set(w)==set(right) and all(w.index(a)<w.index(b) for a,b in rules)
    tried=0
    for w in ways:
        tried+=1
        if w==right or f=='order' and w[0][:1]==' ' and not follows(w): continue
        if f=='order' and follows(w):
            if not passes(source(w),name,tests+drawn): say(f'an order that before allows is wrong: {w}')
            continue
        if accept and all(x in a for x,a in zip(w,accept)): continue
        if passes(source(w),name,tests): say(f'a second answer is also right: {w}')
    forms=0
    if e.get('typed'):
        for w in itertools.product(*accept):
            forms+=1
            if not passes(source(w),name,tests+drawn): say(f'an accepted answer is wrong: {w}')
        for g in range(len(right)):
            for d in decoys:
                if passes(source([*right[:g],d,*right[g+1:]]),name,tests): say(f'{d} is right in gap {g+1}')
    claims=p['claims']
    if len(claims)!=len(replies): say(f'{len(replies)} replies but {len(claims)} claims')
    for r,(args,said,*how) in zip(replies,claims):
        w=list(right)
        if f=='fix': w[1]=r['piece']
        elif f=='blanks':
            for g,x in (how[0] if how else {r.get('gap',1):r['piece']}).items(): w[g-1]=x
        elif r.get('before'): w.remove(r['piece']); w.insert(w.index(r['before']),r['piece'])
        else: w[how[0]]=r['piece']
        if f=='blanks' and r['piece'] not in (w[r['gap']-1:r['gap']] if 'gap' in r else w): say(f'the claim does not use {r["piece"]}')
        got=result(source(w),name,args); note=plain(r['note'])
        if got!=said: say(f'{r["piece"].strip()} on {args} gives {got}, not {said}')
        if got==truth(args): say(f'{r["piece"].strip()} on {args} is right after all')
        if f'`{said}`' not in note: say(f'the reply to {r["piece"].strip()} does not say {said}')
        if not said.endswith('Error') and repr(args[0]) not in note: say(f'the reply to {r["piece"].strip()} does not show {args[0]!r}')
    for args,said in p.get('says',[]):
        got=truth(args) if f!='fix' else result('\n'.join(e['lines']),name,args)
        if got!=said: say(f'the prompt says {said} for {args}, but it is {got}')
        if f'`{said}`' not in plain(e['prompt']) or not all(repr(a) in plain(e['prompt']) for a in args): say(f'the prompt does not show {args} and {said}')
    if not p.get('says'): say('the prompt shows no example')
    print(f'{key}: {tried} variants, {forms} accepted forms, {len(tests)} tests, {len(claims)} claims, 1000 random inputs')
    return bad,tried
def lessons(folder): return sorted(folder.glob('[0-9]*.md'))
def exercises(lesson): return yaml.safe_load(lesson.read_text(encoding='utf8').split('---\n',2)[1])['exercises']
def load_proofs(folder):
    proofs={}
    for f in sorted((folder/'proofs').glob('*.py')):
        for key,proof in runpy.run_path(str(f))['PROOF'].items():
            if key in proofs: raise SystemExit(f'{key}: proved twice')
            proofs[key]=proof
    return proofs
def check_lesson(folder,lesson):
    proofs=load_proofs(folder); bad=[]; shown=total=0
    for e in exercises(folder/lesson):
        if re.search(r'\bdecoys?\b',repr({**e,'decoys':0}).replace("'decoys'",''),re.I): bad.append(f'{e["key"]}: learners do not know the word "decoy"')
        if e.get('code') is not True: continue
        shown+=1
        if e['key'] not in proofs: bad.append(f'{e["key"]}: no proof'); continue
        b,n=prove(e,proofs[e['key']]); bad+=b; total+=n
    print(json.dumps({'shown':shown,'tried':total,'bad':bad}))
def run_lesson(folder,lesson):
    try: r=subprocess.run([sys.executable,'-B',__file__,'--lesson',str(folder),lesson.name],capture_output=True,encoding='utf8',timeout=SECONDS_PER_LESSON,env={**os.environ,'PYTHONIOENCODING':'utf8'})
    except subprocess.TimeoutExpired: return {'shown':0,'tried':0,'bad':[f'{lesson.name}: stopped after {SECONDS_PER_LESSON} seconds']}
    if r.returncode: return {'shown':0,'tried':0,'bad':[f'{lesson.name}: {r.stderr.strip()}']}
    *told,last=r.stdout.splitlines(); print(*told,sep='\n'); return json.loads(last)
def main(repo,subject,pathway):
    folder=pathlib.Path(repo)/'content'/subject/pathway; found=lessons(folder)
    if not found: sys.exit(f'no lessons in {folder}')
    code_tasks={e['key'] for lesson in found for e in exercises(lesson) if e.get('code') is True}
    with ThreadPoolExecutor(LESSONS_AT_ONCE) as pool: done=list(pool.map(lambda lesson:run_lesson(folder,lesson),found))
    bad=[line for r in done for line in r['bad']]+[f'{k}: no such task' for k in sorted(set(load_proofs(folder))-code_tasks)]
    print(f'{sum(r["shown"] for r in done)} tasks shown as code, {sum(r["tried"] for r in done)} variants tried, {len(bad)} problems'); print(*bad,sep='\n'); return bool(bad)
if __name__=='__main__':
    if sys.argv[1:2]==['--lesson']: sys.exit(check_lesson(pathlib.Path(sys.argv[2]),sys.argv[3]))
    if len(sys.argv) not in (2,4): sys.exit('usage: prove.py <repo> [<subject> <pathway>]')
    repo,*chosen=sys.argv[1:]
    pathways=[chosen] if chosen else sorted(proofs.parts[-3:-1] for proofs in pathlib.Path(repo).glob('content/*/*/proofs'))
    if not pathways: sys.exit(f'no proofs folder in {repo}')
    sys.exit(any([main(repo,*pathway) for pathway in pathways]))
