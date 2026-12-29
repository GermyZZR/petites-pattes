# planches d'une ou plusieurs histoires : python3 pl.py out pas id1 id2 …
from bot import *
import time
out,pas=sys.argv[1],float(sys.argv[2]); b=B(1280,720,'aucun'); b.ev("()=>{window.FILM=1;DB.reg.livre={voix:0}}"); I=[]
for id in sys.argv[3:]:
    n=len(b.err); b.ev("""async(id)=>{for(const k of LIV[id].im||[])await prepImg(k);const h=new Histoire(id);h.cale(0);h.durees=()=>{};h.C.l.forEach(([p,t],i)=>{h.durM[i]=t.length/12+.5});h.draw=(g)=>{g.fillStyle='#222';g.fillRect(0,0,W,H);g.save();g.beginPath();g.rect(0,0,601,720);g.clip();h.image(g,601,720);g.restore();txt(g,id+' '+h.i+' : '+(h.C.l[h.i]||['',''])[1].slice(0,62),940,30,20,'#fff')};window.HI=h;setScene(h);h.joue(0,h.C.l.length-1,false);for(const m of h.P)h.ou(m.de)}""",id)
    t=0
    for k in range(60):
        b.ev("async(n)=>{const d=HI.draw;HI.draw=()=>{};for(let i=0;i<n;i++){step(.1);await 0;await 0;await 0}HI.draw=d;for(let i=0;i<3;i++)step(.03)}",int(pas*10)); m=b.shot().crop((0,0,1280,720)); I.append((id,m.crop((0,0,601,720)),b.ev("()=>HI.i")))
        if b.ev("()=>HI.lu"): break
    e=b.err[n:]; print(id,k+1,'images',sorted(set(e))[:8])
from PIL import ImageDraw
W0=300;H0=360;c=8;r=(len(I)+c-1)//c; S=Image.new('RGB',(W0*c,H0*r))
for i,(id,m,l) in enumerate(I): S.paste(m.resize((W0,H0),Image.LANCZOS),(i%c*W0,i//c*H0)); ImageDraw.Draw(S).text((i%c*W0+4,i//c*H0+4),f'{id} {l}',fill='white')
S.save(out,quality=84); b.fin()
