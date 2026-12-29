# lit dev/textes/*.txt, vérifie, compte, et prépare le document de relecture
import re,json,os,hashlib
from collections import Counter
D='/home/claude/petites-pattes/dev/textes/'; O='/home/claude/atelier/doc/'; os.makedirs(O,exist_ok=True)
NOM={'n':'Anne-Sophie','renard':'Filou','ecureuil':'Noisette','lapin':'Pompon','herisson':'Piquot','grenouille':'Rainette','souris':'Mimi','ours':'Moka','husky':'Flocon','chouette':'Madame Hulotte','chat':'Kitty','poussin':'Piou'}
IMG=json.load(open('/home/claude/atelier/img.json')); L=lambda f:[x.rstrip() for x in open(D+f) if x.strip()]; car={}
# histoires
H=[];
for x in L('histoires.txt'):
    if x[0]=='#': H.append({'t':[y.strip() for y in x[2:].split('|')],'l':[],'q':None})
    elif x[0]=='?': H[-1]['q']=[y.strip() for y in x[2:].split('|')]
    else: p,t=x.split(': ',1); assert p in NOM,x; H[-1]['l'].append((p,t))
m='## Les histoires du soir\n\nAnne-Sophie raconte, et chaque animal dit ses propres répliques. Chaque histoire dure environ deux minutes et finit par une question facile, avec trois images au choix.\n'; tot=0
for i,h in enumerate(H):
    n=sum(len(t) for _,t in h['l'])+len(h['q'][0]); tot+=n; print(h['t'][1],n,len(h['l']))
    m+=f"\n### {i+1}. {h['t'][1]}\n\n"+''.join((t if p=='n' else f'**{NOM[p]} :** {t}')+'\n\n' for p,t in h['l'])+f"**Question :** {h['q'][0]} Bonne réponse : {h['q'][1]}. Autres choix : {h['q'][2]}, {h['q'][3]}.\n"
car['histoires']=tot; open(O+'s1.md','w').write(m)
# devinettes
m='## Les devinettes\n\nUn animal pose la devinette, et l\'enfant touche la bonne image parmi trois ou quatre.\n'; k=0; tot=0; vus=set()
for x in L('devinettes.txt'):
    if x[0]=='#': m+=f'\n### {x[2:]}\n\n| Qui parle | Devinette | Réponse |\n| --- | --- | --- |\n'; continue
    p,r,t=[y.strip() for y in x.split('|')]; assert r in IMG and p in NOM and r not in vus,(x); assert p!=r,x; vus.add(r); k+=1; tot+=len(t); m+=f'| {NOM[p]} | {t} | @{r}@ |\n'
import subprocess
S='/home/claude/petites-pattes/dev/src/'; lab=json.loads(subprocess.run(['node','-e',"const fs=require('fs');const s=['donnees','donnees2'].map(f=>fs.readFileSync('"+S+"'+f+'.js','utf8').replace(\"'use strict';\",'')).join('\\n');const I=new Function('class Sc{};class Ecran extends Sc{};class Jeu extends Sc{};class Choisir extends Jeu{};class Glisser extends Jeu{};const CLASSES={};'+s+';return IMG')();const o={};for(const k in I)o[k]=I[k][1];console.log(JSON.stringify(o))"],capture_output=True,text=True).stdout)
SUP={'f_pingouin':'pingouin','h_bonhomme':'bonhomme de neige','o_reveil':'réveil','o_bougie':'bougie','h_arc':'arc-en-ciel','h_flocon':'flocon de neige','f_araignee':'araignée','f_chauve':'chauve-souris','f_pieuvre':'pieuvre','f_baleine':'baleine','f_luge':'luge','f_chataigne':'châtaigne'}
m=re.sub('@(.*?)@',lambda z:SUP.get(z[1]) or lab.get(z[1]) or '???'+z[1],m); assert '???' not in m,re.findall(r'\?\?\?\w+',m)
print('devinettes',k); car['devinettes']=tot; open(O+'s2.md','w').write(m)
# fêtes
m='## Les saisons et les fêtes\n\nÀ l\'accueil, l\'animal de l\'enfant dit sa phrase quand c\'est la bonne saison ou la bonne fête.\n'; tot=0;k=0; c=None
FN={'nouvelan':'Nouvel an','rois':'Épiphanie','chandeleur':'Chandeleur','valentin':'Saint-Valentin','carnaval':'Carnaval','muguet':'1er mai','meres':'Fête des mères','musique':'Fête de la musique','quatorze':'14 juillet','vacances':'Vacances d\'été','rentree':'Rentrée'}
for x in L('fetes.txt'):
    if x[0]=='#': c,t=[y.strip() for y in x[2:].split('|')]; m+=f"\n### {t}\n\n"+('| Fête | Qui parle | Phrase |\n| --- | --- | --- |\n' if c=='autres' else '| Qui parle | Phrase |\n| --- | --- |\n'); continue
    y=[z.strip() for z in x.split('|')]; t=y[-1]; tot+=len(t);k+=1; m+=(f'| {FN[y[1]]} ' if c=='autres' else '')+f'| {NOM[y[0]]} | {t} |\n'
print('fêtes',k); car['fetes']=tot; open(O+'s3.md','w').write(m)
# bravos
m='## Les encouragements\n\nIls s\'ajoutent à ceux du jeu et sont tirés au sort, pour ne plus entendre toujours les mêmes. Dans un jeu mené par un animal, c\'est parfois lui qui félicite.\n'; tot=0;k=0; an=[]
for x in L('bravos.txt'):
    if x[0]=='#':
        y=[z.strip() for z in x[2:].split('|')]; p=y[0]
        if len(y)>1: m+=f'\n### {y[2]}\n\n'
        elif not an: m+='\n### Les animaux\n\n| Qui parle | Quand c\'est réussi | Pour réessayer |\n| --- | --- | --- |\n'
        if len(y)==1: an.append([p,[],[]])
        continue
    k+=1
    if p=='n': tot+=len(x); m+=f'- {x}\n'
    else: a,t=[z.strip() for z in x.split('|')]; tot+=len(t); an[-1][1 if a=='ok' else 2].append(t)
m+=''.join(f"| {NOM[p]} | {'<br>'.join(a)} | {'<br>'.join(b)} |\n" for p,a,b in an); print('bravos',k); car['bravos']=tot; open(O+'s4.md','w').write(m)
T=sum(car.values()); print(car,T,'crédits ~',round(T*.4))
for f in ('s1','s2','s3','s4'): b=open(O+f+'.md','rb').read(); print(f,len(b),hashlib.sha256(b).hexdigest())
