import sys,re,glob,yaml,io,contextlib,itertools,math
repo,src,subject,pathway=sys.argv[1:]
T={};S={};cur=ex=None;short=None
ROUNDING=1e-9
STAGES={'d':'distinguish','t':'transfer'}
def new(h):
    m=re.match(r'^(c|[edt](\d)) (blanks|fix|order|sort|link|choice|number)( code)?$',h)
    if not m: return None
    return {'kind':'check' if m[1]=='c' else 'end_check','st':STAGES.get(m[1][0]),'d':int(m[2] or 2),'format':m[3],'code':bool(m[4]),'L':[],'dec':[],'g':{},'options':[],'replies':[],'before':[],'links':[]}
def number(s): v=float(s); return int(v) if v.is_integer() else v
def reply(v,code):
    target,note=v.split(' :: ',1); piece,*where=[x if code else x.strip() for x in target.split(' | ')]
    place={} if not where else {where[0]:where[1]} if where[0] in ('before','to') else {'gap':int(where[0])}
    return {'piece':piece,**place,'note':note.strip()}
for n,l in enumerate(open(src,encoding='utf8').read().split('\n'),1):
    if short is not None:
        if l=='$': S[cur]=short; short=None
        else: short['text'].append(l)
        continue
    if l.startswith('@'): cur=l[1:]; T[cur]=[]; ex=None; continue
    if l.startswith('$ '): t,loc=l[2:].split(' | '); short={'title':t,'loc':loc,'text':[]}; continue
    h=new(l)
    if h: ex=h; T[cur].append(h); continue
    if not l.strip(): continue
    k,v=l[0],l[2:]
    if k=='?': ex['prompt']=v
    elif k==':': ex['L'].append(v)
    elif k=='!': a,b=v.split(' >> '); ex['wrong']=len(ex['L']); ex['L'].append(a.rstrip()); ex['fix']=b.rstrip()
    elif k=='-' and ex['format']=='choice': text,_,note=v.partition(' :: '); ex['options'].append({'text':text.strip(),'note':note.strip()})
    elif k=='+': ex['options'].append({'text':v.strip(),'correct':True})
    elif k=='#': ex['answer'],ex['tolerance'],*ex['unit']=v.split(' | ')
    elif k=='%': ex['sum']=v
    elif k=='~': ex['replies'].append(reply(v,ex['code']))
    elif k=='&' and ex['format']=='link': ex['links'].append([x.strip() for x in v.split(' | ')])
    elif k=='^' and ex['format']=='order': ex['before'].append([x if ex['code'] else x.strip() for x in v.split(' | ')])
    elif k=='-': ex['dec']+=[x if ex['code'] else x.strip() for x in v.split(' | ')]
    elif k=='>': a,b=v.split(': ',1); ex['g'][a]=[x.strip() for x in b.split(' | ')]
    elif k=='=': ex['ref']=v
    else: raise SystemExit(f'{src}:{n}: {l}')
def check(c,e):
    f=e['format']
    if f=='sort' and not 2<=len(e['g'])<=3: raise SystemExit(f'{c}: a sort task needs 2 or 3 groups, not {len(e["g"])}')
    for t in [e['prompt'],e.get('ref','')]+e['L']:
        if re.search(r'\bdecoys?\b',t,re.I): raise SystemExit(f'{c}: learners do not know the word "decoy": {t}')
    if f=='number':
        if not {'answer','sum'}<=e.keys(): raise SystemExit(f'{c}: a number task needs a "# " line with the answer and a "% " line that computes it')
        got=eval(e['sum'],{'math':math})
        if not math.isclose(got,number(e['answer']),rel_tol=0,abs_tol=max(number(e['tolerance']),ROUNDING)): raise SystemExit(f'{c}: answer {e["answer"]}, computed {got}')
    if f!='blanks' or not e['code']: return
    text='\n'.join(e['L']); right=re.findall(r'\{\{(.*?)\}\}',text); parts=re.split(r'\{\{.*?\}\}',text)
    if 'print(' not in text or re.search(r'\b(while|open|input|requests|subprocess|os)\b',text): return
    def run(ws):
        src=''.join(p+w for p,w in zip(parts,list(ws)+['']))
        o=io.StringIO()
        try:
            with contextlib.redirect_stdout(o): exec(src,{'__name__':'task'})
        except BaseException: return None
        return o.getvalue()
    want=run(right)
    if not want: return
    for ws in itertools.islice(itertools.permutations(right+[x.strip() for x in e['dec']],len(right)),900):
        if list(ws)!=right and run(ws)==want: raise SystemExit(f'{c}: a second answer is also right: {ws} prints the same as {right}')
def out(c,i,e):
    check(c,e)
    chk=e['kind']=='check'; r=e['d']==1 and not e['st']
    o={'key':f"{c}-{'do' if chk else 'solve'}-{i}",'concept':c,'kind':e['kind']}
    if not chk: o['stage']=e['st'] or ('recall' if r else 'apply')
    o|={'dimension':'recall' if r else 'application','format':'numeric' if e['format']=='number' else e['format'],'prompt':e['prompt']}
    if e['code']: o['code']=True
    f=e['format']
    if f=='blanks': o|={'text':'\n'.join(e['L']),'decoys':[x.strip() for x in e['dec']]}
    if f=='fix': o|={'lines':e['L'],'wrong':e['wrong'],'fix':e['fix'],'decoys':e['dec']}
    if f=='order': o|={'items':e['L']}|({'decoys':e['dec']} if e['dec'] else {})|({'before':e['before']} if e['before'] else {})
    if f=='sort': o['groups']=e['g']
    if f=='link': o|={'items':[x.strip() for x in e['L']],'links':e['links']}
    if f=='choice': o['options']=e['options']
    if f=='number': o|={'answer':number(e['answer']),'tolerance':number(e['tolerance'])}|({'unit':e['unit'][0].strip()} if e['unit'] else {})
    if e['replies']: o['replies']=e['replies']
    return o|{'reference_answer':e['ref'],'difficulty':e['d']}
class D(yaml.SafeDumper): pass
D.add_representer(str,lambda d,s:d.represent_scalar('tag:yaml.org,2002:str',s,style='|' if '\n' in s else None))
used=set(); rem=0
for f in sorted(glob.glob(f'{repo}/content/{subject}/{pathway}/[0-9]*.md')):
    _,fm,body=open(f,encoding='utf8').read().replace('\r\n','\n').split('---\n',2)
    m=yaml.safe_load(fm); xs=[x for x in m['exercises'] if x.get('format','text')!='text' and not re.search(r'-(do|solve)-\d$',x['key'])]
    rem+=len([x for x in m['exercises'] if x.get('format','text')=='text'])
    for c in m['concepts']:
        if c in used: continue
        used.add(c)
        xs+=[out(c,i,e) for i,e in enumerate(T[c],1)]
        if c in S and f'{{#short-{c}}}' not in body:
            s=S[c]; body=body.rstrip()+f"\n\n## {s['title']} {{#short-{c}}}\n<!-- locator: {s['loc']} -->\n<!-- concept: {c} -->\n<!-- short -->\n\n"+'\n'.join(s['text']).strip()+'\n'
    m['exercises']=xs
    open(f,'w',encoding='utf8',newline='\n').write('---\n'+yaml.dump(m,Dumper=D,sort_keys=False,allow_unicode=True,width=110)+'---\n'+body)
print(pathway,'removed text',rem,'tasks',sum(map(len,T.values())),'unused',set(T)-used)
