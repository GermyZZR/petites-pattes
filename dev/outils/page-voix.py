import json,re
V=json.load(open('../voix.json')); src=open('/home/claude/petites-pattes/dev/outils/fabrique.py').read()
EPEL=eval(re.search(r'EPEL=(\{.*?\})\n',src).group(1))
L=[]
for k,(p,t) in V.items():
    if k[:3]=='sy.': t=EPEL.get(k[3:],t); t=t[0].upper()+t[1:]
    L.append([k,p,t])
H=open('modele.html').read().replace('/*DATA*/[]',json.dumps(L,ensure_ascii=False,separators=(',',':')).replace('</','<\\/'))
open('/home/claude/atelier/elv/Fabrique des voix Petites Pattes.html','w').write(H); print(len(L),len(H)//1024,'Ko')
