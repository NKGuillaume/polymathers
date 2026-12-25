import sys,re,io,contextlib,yaml,pathlib
repo=pathlib.Path(sys.argv[1]); lines=open(sys.argv[2],encoding='utf8').read().split('\n')
sub=pw=book=adapted=None; concepts=[]; lessons=[]; refs=[]; mode=None; buf=None; L=S=Q=None; probs=[]
DIM={'r':'recall','a':'application','c':'synthesis'}; ST={'r':'recall','a':'apply','c':'connect'}
def slot(o,k):
    global buf
    o.setdefault(k,''); buf=(o,k)
for n,l in enumerate(lines,1):
    m=re.match(r'^(SUBJECT|PATHWAY|BOOK|ADAPTED|OBJ|REF|CONCEPT|LESSON|SEC|EXPLAIN|Q)\b ?(.*)$',l)
    if m:
        k,v=m.groups(); buf=None; p=[x.strip() for x in v.split('|')]
        if k=='SUBJECT': sub=p
        elif k=='PATHWAY': pw={'slug':p[0],'title':p[1],'objectives':[]}
        elif k=='BOOK': book=v
        elif k=='ADAPTED': adapted=v
        elif k=='OBJ': (L or pw)['objectives'].append(v)
        elif k=='REF': (L['refs'] if L else refs).append(v)
        elif k=='CONCEPT':
            c={'slug':p[0],'name':p[1],'prereqs':[x.strip() for x in p[2].split(',') if x.strip()] if len(p)>2 else []}; concepts.append(c); slot(c,'definition')
        elif k=='LESSON': L={'slug':p[0],'title':p[1],'objectives':[],'refs':[],'secs':[],'ex':[]}; lessons.append(L)
        elif k=='SEC': S={'concept':p[0],'title':p[1]}; L['secs'].append(S)
        elif k=='EXPLAIN': Q={'concept':v.strip() or S['concept'],'kind':'check','rub':[],'n':n}; L['ex'].append(Q); slot(Q,'prompt')
        elif k=='Q':
            Q={'concept':p[1] if len(p)>1 else S['concept'],'kind':'end_check','st':p[0][0],'diff':int(p[0][1:] or {'r':1,'a':2,'c':3}[p[0][0]]),'opts':[],'n':n}; L['ex'].append(Q); slot(Q,'prompt')
        continue
    m=re.match(r'^\[([bia])\] ?(.*)$',l)
    if m: slot(S,m[1]); S[m[1]]=m[2]; continue
    if Q is not None and buf and buf[0] is Q or Q is not None and buf is None:
        if l.startswith(': ') and 'st' in Q: Q.setdefault('gaps',[]).append(l[2:]); buf=None; continue
        if 'gaps' in Q and l.startswith('- ') and ' :: ' not in l: Q.setdefault('dec',[]).extend(x.strip() for x in l[2:].split(' | ')); buf=None; continue
        if l.startswith('+ '): Q['opts'].append({'text':l[2:].strip(),'correct':True}); buf=None; continue
        if l.startswith('- ') and ' :: ' in l: t,note=l[2:].split(' :: ',1); Q['opts'].append({'text':t.strip(),'note':note.strip()}); buf=None; continue
        if l.startswith('# '):
            p=[x.strip() for x in l[2:].split('|')]; Q['num']=(float(p[0]),float(p[1]),p[2] if len(p)>2 else None); buf=None; continue
        if l.startswith('= '): slot(Q,'ref'); Q['ref']=l[2:]; continue
        if l.startswith('* '): w,c,d=[x.strip() for x in l[2:].split('|')]; Q['rub'].append({'criterion':c,'weight':float(w),'description':d}); buf=None; continue
        if l.startswith('%run'): Q['run']=1; buf=None; continue
        if l.startswith('% '): Q['expr']=l[2:]; buf=None; continue
    if buf: buf[0][buf[1]]+='\n'+l
    elif l.strip(): probs.append(f'{n}: stray text: {l[:60]}')
GAP=r'\{\{(.*?)\}\}'
def code(p): return '\n'.join(re.findall(r'```python\n(.*?)```',p,re.S))
longest=tot=0; import math
counts={}
def ex(q):
    st=q.get('st'); base={'concept':q['concept'],'kind':q['kind']}
    key=f"{q['concept']}-{'explain' if q['kind']=='check' else ST[st]}"; i=counts[key]=counts.get(key,0)+1
    e={'key':key if q['kind']=='check' else f'{key}-{i}',**base}
    if st: e['stage']=ST[st]
    e['dimension']=DIM[st] if st else 'comprehension'
    P=q['prompt'].strip(); R=q.get('ref','').strip()
    if not R: probs.append(f"{q['n']}: no = reference")
    global longest,tot
    if q['kind']=='check': e.update(prompt=P,rubric=q['rub']); w=sum(r['weight'] for r in q['rub']); abs(w-1)<.001 or probs.append(f"{q['n']}: rubric {w}")
    elif 'gaps' in q:
        text='\n'.join(q['gaps']); gaps=[[w.strip() for w in g.split('|')] for g in re.findall(GAP,text)]; dec=q.get('dec',[])
        if st!='r': probs.append(f"{q['n']}: only a recall question (Q r) can be typed")
        if q['opts'] or q.keys()&{'num','run','expr'}: probs.append(f"{q['n']}: typed gaps cannot also have options or a number")
        if not gaps or not all(all(g) for g in gaps): probs.append(f"{q['n']}: a typed question needs {{{{answer}}}} in every gap")
        else:
            firsts=[g[0] for g in gaps]
            if len(set(firsts+dec))<len(firsts+dec) or {w for g in gaps for w in g}&set(dec): probs.append(f"{q['n']}: answers and decoys must differ")
        e.update(format='blanks',prompt=P,typed=True,text=re.sub(GAP,lambda m:'{{'+m[1].split('|')[0].strip()+'}}',text),decoys=dec)
        if any(g[1:] for g in gaps): e['accept']=[g[1:] for g in gaps]
    elif 'num' in q:
        v,t,u=q['num']; v=int(v) if v==int(v) else v; t=int(t) if t==int(t) else t
        e.update(format='numeric',prompt=P,answer=v,tolerance=t); u and e.update(unit=u)
        if 'run' in q:
            o=io.StringIO()
            with contextlib.redirect_stdout(o): exec(code(P),{})
            got=float(o.getvalue())
        elif 'expr' in q: got=eval(q['expr'],{'math':math})
        else: probs.append(f"{q['n']}: number not verified"); got=v
        if abs(got-v)>max(t,1e-9): probs.append(f"{q['n']}: answer {v}, computed {got}")
    else:
        e.update(format='choice',prompt=P,options=q['opts'])
        ok=[o for o in q['opts'] if o.get('correct')]
        if len(ok)!=1 or len(q['opts'])<3: probs.append(f"{q['n']}: options"); return e
        tot+=1; longest+=all(len(ok[0]['text'])>len(o['text'])*1.15 for o in q['opts'] if o is not ok[0])
        if 'run' in q:
            o=io.StringIO()
            with contextlib.redirect_stdout(o): exec(code(P),{})
            a=o.getvalue().strip().replace('\n',' then '); b=ok[0]['text'].replace('`','')
            if a!=b: probs.append(f"{q['n']}: prints {a!r}, key says {b!r}")
        elif '```python' in P and re.search('print',P): print('note: unrun code at',q['n'])
    e['reference_answer']=R; e['difficulty']=q.get('diff',2); return e
class D(yaml.SafeDumper): pass
D.add_representer(str,lambda d,s: d.represent_scalar('tag:yaml.org,2002:str',s,style='|' if '\n' in s else None))
dump=lambda o: yaml.dump(o,Dumper=D,sort_keys=False,allow_unicode=True,width=110)
out={}; sd=f'content/{sub[0]}'; pd=f"{sd}/{pw['slug']}"
out[f'{sd}/subject.yaml']=dump({'slug':sub[0],'name':sub[1]})
for c in concepts: c['definition']=c['definition'].strip().replace('\n',' ')
cf=repo/pd/'concepts.yaml'; mine={c['slug'] for c in concepts}
ideas=lambda f: {c['slug']:c for c in yaml.safe_load(f.read_text(encoding='utf8')) or []}
owner={slug:f.parent.name for f in (repo/'content').glob('*/*/concepts.yaml') if f!=cf for slug in ideas(f)}
for c in mine & set(owner): probs.append(f'{c}: defined in {owner[c]}. To use it here, leave out its CONCEPT line and keep its SEC')
for c in {s['concept'] for l in lessons for s in l['secs']}-mine-set(owner): probs.append(f'{c}: no CONCEPT line here, and no other pathway defines it')
before=ideas(cf) if cf.exists() else {}
used={c for f in (repo/'content').glob('*/*/[0-9]*.md') if f.parent!=repo/pd for c in yaml.safe_load(f.read_text(encoding='utf8').split('---\n',2)[1])['concepts']}
kept=[c for slug,c in before.items() if slug in used-mine]
out[f'{pd}/concepts.yaml']=dump(kept+[{**{k:c[k] for k in('slug','name','definition','prereqs')},**({'related':before[c['slug']]['related']} if before.get(c['slug'],{}).get('related') else {})} for c in concepts])
src=f"polymathers-{pw['slug']}"
out[f'{pd}/pathway.yaml']=dump({**pw,'source':src})
out[f'content/sources/{src}.yaml']=dump({'slug':src,'title':('Companion to '+pw['title'] if book else pw['title']),'authors':['Polymathers'],'license':'cc-by-sa','attribution':(f'A companion to {book}. Independent of the author and publisher, and not a replacement for the book. ' if book else '')+'Original lessons and questions, drafted with AI for Polymathers and released under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). '+(f'Adapted in part from {adapted}, with changes. ' if adapted else '' if 'public domain' in (book or '') else 'No text was copied from other books. ')+'The order of topics was informed by '+'; '.join(refs)+'.','ai_allowed':True})
nq=0
for i,l in enumerate(lessons,1):
    counts.clear(); exs=[ex(q) for q in l['ex']]; nq+=len(exs)
    cs=[s['concept'] for s in l['secs']]
    for s in l['secs']:
        for k in 'bia':
            if not s.get(k,'').strip(): probs.append(f"{l['slug']}/{s['concept']}: no [{k}]")
        w=len(re.sub(r'```.*?```','',s.get('i',''),flags=re.S).split())
        if w>130: print(f"note: {l['slug']}/{s['concept']}: the standard text has {w} words, aim for 120")
        n={x:sum(e['concept']==s['concept'] and e.get('stage')==x for e in exs) for x in('recall','apply')}
        if n['recall']<2 or n['apply']<1: probs.append(f"{l['slug']}/{s['concept']}: bank {n}")
    if not any(e.get('stage')=='connect' for e in exs): probs.append(f"{l['slug']}: no connect")
    b='---\n'+dump({'slug':l['slug'],'title':l['title'],'objectives':l['objectives'],'concepts':cs,'exercises':exs})+'---\n'
    for j,s in enumerate(l['secs'],1):
        b+=f"\n## {s['title']} {{#{s['concept']}}}\n<!-- locator: Idea {j} -->\n<!-- concept: {s['concept']} -->\n"
        for k,nm in(('b','beginner'),('i','intermediate'),('a','advanced')): b+=f"<!-- level: {nm} -->\n\n{s.get(k,'').strip()}\n\n"
    if not l['refs']: probs.append(f"{l['slug']}: no references")
    b+="\n## Go deeper {#go-deeper}\n<!-- locator: Sources -->\n\n"+'\n'.join('- '+r for r in l['refs'])+'\n'
    if re.search('[\u2013\u2014]',b): probs.append(f"{l['slug']}: long dash: "+re.search('.{30}[\u2013\u2014].{10}',b,re.S)[0])
    out[f"{pd}/{i:02d}-{l['slug']}.md"]=b
print(f"{pw['slug']}: {len(lessons)} lessons, {len(concepts)} concepts, {nq} questions; right option clearly longest in {longest}/{tot}")
if probs: print('PROBLEMS\n '+'\n '.join(probs)); sys.exit(1)
for f in (repo/pd).glob('[0-9]*.md'):
    if f'{pd}/{f.name}' not in out and f.stem[3:] in {l['slug'] for l in lessons}: f.unlink()
for p,t in out.items(): f=repo/p; f.parent.mkdir(parents=True,exist_ok=True); f.write_text(t,encoding='utf8',newline='\n')
print('written')
