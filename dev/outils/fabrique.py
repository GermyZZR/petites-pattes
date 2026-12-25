# Fabrique un jeu de voix complet : python3 fabrique.py A | B | E   (reprend là où il s'était arrêté)
import sys,json,os,re,hashlib,numpy as np,soundfile as sf; sys.path.insert(0,os.path.dirname(__file__))
from ecoute import *
P=sys.argv[1]; V=json.load(open(A+'voix.json')); IX=A+f'idx_{P}.json'; os.makedirs(A+'wav'+P,exist_ok=True)
I=json.load(open(IX)) if os.path.exists(IX) else {}; Q=json.load(open(A+f'q_{P}.json')) if os.path.exists(A+f'q_{P}.json') else {}
EPEL={'ma':'Mas.','mi':'Mie.','mo':'Mot.','mu':'Mue.','la':'La.','li':'Lit.','lo':'Lot.','lu':'Lu.','sa':'Ça.','si':'Si.','so':'Sot.','su':'Su.','ra':'Rat.','ri':'Riz.','ro':'Rot.','ru':'Rue.','pa':'Pas.','pi':'Pie.','po':'Pot.','pu':'Pu.','ta':'Tas.','ti':'Tie.','to':'Tôt.','tu':'Tu.','na':'Na.','ni':'Nid.','no':'Nos.','nu':'Nu.','fa':'Fa.','fi':'Fit.','fo':'Faux.','fu':'Fut.','va':'Va.','vi':'Vie.','vo':'Vos.','vu':'Vu.','cha':'Chat.','chi':'Chie.','cho':'Chaud.','mou':'Mou.','lou':'Loup.','pou':'Pou.','rou':'Roue.','mon':'Mon.','bon':'Bon.','ton':'Ton.','pin':'Pin.','vin':'Vin.','moi':'Moi.','roi':'Roi.','toi':'Toi.'}
if P=='A':
    import mots as M  # Kokoro + Piper + Jenny
    PITCH=dict(M.voix.PITCH,poussin=1.34)
    def ctx(l): return M.CF if l=='fr' else M.CE
    def court(t,l,k): s=M.S[l][k%2]; a=s.generate(t,sid=0,speed=[.85,.8,.75,.95][k]); return np.array(a.samples,dtype='float32'),a.sample_rate
    def long(p,t):
        if p=='e': return court(t,'en',0)
        r=PITCH[p]; a=M.K.generate(t,sid=30,speed=.93/r); x=np.array(a.samples,dtype='float32'); return np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x).astype('float32'),a.sample_rate
else:
    from voix2 import charge,dit
    T=charge(); N={'B':(3,.95),'E':(4,.93)}[P]
    CAST={'renard':(4,1.05) if P!='E' else (0,1.06),'ecureuil':(3,1.13) if P!='B' else (1,1.13),'lapin':(1,1.05),'ours':(9,.92),'husky':(7,1.0),'chouette':(2,.86),'souris':(3,1.18) if P!='B' else (1,1.18),'herisson':(5,1.0),'grenouille':(0,1.1),'chat':(1,1.0),'poussin':(3,1.22)}
    CX={}
    def ctx(l):
        if l not in CX: x,sr=dit(T,"Écoute bien le mot suivant." if l=='fr' else 'Listen to the word.',N[0],l); CX[l]=norm(rs(x,sr,24000))
        return CX[l]
    def court(t,l,k): return dit(T,t,N[0],l,[.9,.82,.95,.75][k],12)
    def long(p,t): s=N if p in 'ne' else CAST[p]; return dit(T,t,s[0],'en' if p=='e' else 'fr',s[1],8)
ks=[k for k in V if k not in I]; ks.sort(key=lambda k:k.split('.')[0] not in('m','L','n','sy','so2')); print(len(ks),'à faire',flush=True)
for n,k in enumerate(ks):
    p,t=V[k]; l='en' if p=='e' else 'fr'
    if p in('n','e') and len(t)<=15 and (k.split('.')[0] in('m','L','sy','so2') or len(t)<=8):
        w=EPEL.get(k[3:],t) if k[:3]=='sy.' else t; w=w[0].upper()+w[1:]; b=(-1,)
        for i,tx in enumerate([re.sub(r'\s*[!.]$','.',w),w,re.sub(r'\s*[!.]$','.',w)]):
            x,sr=court(tx,l,i); x=norm(marge(x,sr)); q,h=score(x,sr,w.strip(' .!'),l,ctx(l))
            if q>b[0]: b=(q,h,x,sr)
            if q>=(.8 if P=='A' else .6) or (P!='A' and i==1): break
        Q[k]=[round(b[0],2),t,b[1]]; x,sr=b[2],b[3]
    else: x,sr=long(p,t); x=norm(marge(x,sr))
    f=A+f'wav{P}/{hashlib.md5((k+t).encode()).hexdigest()[:16]}.wav'; sf.write(f,x,sr); I[k]=f
    if n%25==0: json.dump(I,open(IX,'w')); json.dump(Q,open(A+f'q_{P}.json','w'),ensure_ascii=False); print(n,len(ks),flush=True)
json.dump(I,open(IX,'w')); json.dump(Q,open(A+f'q_{P}.json','w'),ensure_ascii=False); print('FINI',flush=True)
