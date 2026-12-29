# images de couverture : une belle vue de chaque histoire -> atelier/couv/<id>.webp puis couv.bin
from bot import *
import json,struct,os
A='/home/claude/atelier/couv/'; os.makedirs(A,exist_ok=True)
b=B(1280,720,'aucun'); b.ev("()=>{window.FILM=1;DB.reg.livre={voix:0};window.RL=console.error}")
ids=b.ev("()=>Object.keys(LIV)"); only=sys.argv[1:]
for id in ids:
    if only and id not in only: continue
    b.ev("""async(id)=>{for(const k of LIV[id].im||[])await prepImg(k);const h=new Histoire(id);h.cale(0);h.durees=()=>{};h.C.l.forEach(([p,t],i)=>{h.durM[i]=t.length/12+.5});h.cible=()=>LIV[id].couv[2];h.foc=LIV[id].couv[2];h.draw=(g)=>{h.image(g,686,720)};window.HI=h;setScene(h);h.joue(0,h.C.l.length-1,false)}""",id)
    b.ev("async([l,s])=>{const d=HI.draw;HI.draw=()=>{};for(let i=0;i<3000&&HI.i<l;i++){step(.1);await 0;await 0;await 0}for(let i=0;i<s*10;i++){step(.1);await 0;await 0}HI.draw=d;HI.lu=1;for(let i=0;i<40;i++)step(.05)}",[*b.ev("(i)=>LIV[i].couv",id)[:2]])
    m=b.shot().crop((0,0,686,720)).convert('RGB'); m.resize((476,500)).save(A+id+'.webp',quality=80,method=6)
print(b.err[:4]); b.fin()
ix={};d=b'';o=0
for id in ids: x=open(A+id+'.webp','rb').read(); ix[id]=[o,len(x)]; o+=len(x); d+=x
j=json.dumps(ix,separators=(',',':')).encode(); open('/home/claude/petites-pattes/couv.bin','wb').write(struct.pack('<I',len(j))+j+d); print(len(ids),len(d)//1024,'Ko')
S=__import__('PIL.Image').Image; W0=238; I=S.new('RGB',(W0*9,750))
for i,id in enumerate(ids): I.paste(S.open(A+id+'.webp').resize((W0,250)),(i%9*W0,i//9*250))
I.save('/home/claude/atelier/couv.jpg',quality=85)
