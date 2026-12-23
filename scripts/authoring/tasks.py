"""tasks/<x>.txt -> front matter (tasks) and short sections. tasks.py <repo> <tasks.txt> <subject> <pathway>; replaces every written (text) question."""
import sys,re,glob,yaml
repo,src,subject,pathway=sys.argv[1:]
T={};S={};cur=ex=None;short=None
def new(h):
    m=re.match(r'^(c|e(\d)) (blanks|fix|order|sort)( code)?$',h)
    if not m: return None
    return {'kind':'check' if m[1]=='c' else 'end_check','d':int(m[2] or 2),'format':m[3],'code':bool(m[4]),'L':[],'dec':[],'g':{}}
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
    elif k=='-': ex['dec']+=[x if ex['code'] else x.strip() for x in v.split(' | ')]
    elif k=='>': a,b=v.split(': ',1); ex['g'][a]=[x.strip() for x in b.split(' | ')]
    elif k=='=': ex['ref']=v
    else: raise SystemExit(f'{src}:{n}: {l}')
def out(c,i,e):
    chk=e['kind']=='check'; r=e['d']==1
    o={'key':f"{c}-{'do' if chk else 'solve'}-{i}",'concept':c,'kind':e['kind']}
    if not chk: o['stage']='recall' if r else 'apply'
    o|={'dimension':'recall' if r else 'application','format':e['format'],'prompt':e['prompt']}
    if e['code']: o['code']=True
    f=e['format']
    if f=='blanks': o|={'text':'\n'.join(e['L']),'decoys':[x.strip() for x in e['dec']]}
    if f=='fix': o|={'lines':e['L'],'wrong':e['wrong'],'fix':e['fix'],'decoys':e['dec']}
    if f=='order': o['items']=e['L']
    if f=='sort': o['groups']=e['g']
    if f=='blanks' and not e['code']:
        for p in re.split(r'\{\{.*?\}\}',o['text']):
            if re.match(r'\s*([-+*#>]|\d+\.)(\s|$)',p): raise SystemExit(f'{c}: gap text would parse as a list: {p!r}')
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
