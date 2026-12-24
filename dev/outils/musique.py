# Compose et joue les musiques + bruitages (banque de sons GeneralUser GS). Mélodies originales ou du domaine public.
import tinysoundfont, numpy as np, soundfile as sf, subprocess, os, re, sys
A='/home/claude/atelier/'; os.makedirs(A+'son',exist_ok=True); SR=44100
SF=A+'dl/GeneralUser-GS/GeneralUser-GS.sf2'
S={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pit(n):
    m=re.match(r'([A-G])([#b]?)(\d)',n); return S[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def mel(s):  # "C5/2 r/1" -> [(début,durée,note)] en croches
    t=0;o=[]
    for k in s.replace('|',' ').split():
        n,d=k.split('/'); d=float(d)
        if n!='r': o.append((t,d,pit(n)))
        t+=d
    return o,t
def ch(c):
    m=re.match(r'([A-G][#b]?)(m?)(7?)',c); r=pit(m[1]+'3'); i=[0,3 if m[2] else 4,7]+([10] if m[3] else []); return r,[r+x for x in i]
class P:
    def __init__(s,bpm,swing=0,tr=0): s.e=[];s.q=60/bpm/2;s.sw=swing;s.tr=tr;s.pr={};s.len=0
    def T(s,t):
        b=int(t//2)*2; f=t-b
        if s.sw: f=f*(1+s.sw) if f<=1 else (1+s.sw)+(f-1)*(1-s.sw)
        return (b+f)*s.q
    def inst(s,c,p,vol=100,pan=64,rev=0): s.pr[c]=(p,vol,pan)
    def n(s,c,t,d,k,v): s.e.append((s.T(t),1,c,int(k+(s.tr if c!=9 else 0)),v)); s.e.append((s.T(t+d),0,c,int(k+(s.tr if c!=9 else 0)),0))
    def mel(s,c,txt,t0=0,v=96,oc=0,leg=.92,v2=0):
        o,L=mel(txt)
        for t,d,k in o:
            acc=8 if (t%8)==0 else 0; s.n(c,t0+t,d*leg,k+12*oc,min(127,v+acc))
        s.len=max(s.len,t0+L); return t0+L
    def acc(s,chords,t0,bar,style,cb,cc,vb=80,vc=58):
        t=t0
        for b in chords:
            cs=b.split(','); w=bar/len(cs)
            for i,c in enumerate(cs):
                r,ns=ch(c); lo=r-12 if r>50 else r; hi=[x+12 if x<55 else x for x in ns]; u=t+i*w
                if style=='polka':
                    for q in range(int(w//2)):
                        if q%2==0: s.n(cb,u+q*2,1.5,lo if q%4==0 else lo+7 if lo<44 else lo-5,vb)
                        else:
                            for h in hi: s.n(cc,u+q*2,.8,h,vc)
                elif style=='uke':
                    s.n(cb,u,3 if w>4 else 2,lo,vb)
                    if w>=8: s.n(cb,u+4,2,lo+7 if lo<44 else lo-5,vb-6)
                    pat=[0,2,3,5,6,7] if w>=8 else [0,2,3]
                    for q in pat:
                        for j,h in enumerate(hi): s.n(cc,u+q+j*.05,.9,h+12*(j==0),vc+(8 if q%4==0 else -6))
                elif style=='valse':
                    s.n(cb,u,1.8,lo,vb)
                    for q in (2,4):
                        for h in hi: s.n(cc,u+q,1.1,h,vc)
                elif style=='arp':
                    seq=[lo+12]+hi+[hi[0]+12]+hi[::-1]
                    s.n(cb,u,w*.95,lo,vb)
                    for q in range(int(w)): s.n(cc,u+q,2.2,seq[q%len(seq)],vc+(6 if q%4==0 else 0))
                elif style=='pad':
                    for h in hi: s.n(cc,u,w*.98,h,vc)
                    s.n(cb,u,w*.95,lo,vb)
                elif style=='pizz':
                    for q in range(int(w)):
                        if q%4==0: s.n(cb,u+q,.8,lo if q%8==0 else lo+7 if lo<44 else lo-5,vb)
                        elif q%2==0:
                            for h in hi: s.n(cc,u+q,.5,h,vc)
                        else: s.n(cc,u+q,.4,hi[(q//2)%len(hi)]+12,vc-14)
            t+=bar
        s.len=max(s.len,t); return t
    def dr(s,t0,bars,bar,pat):  # pat: {note:[(pas,vel)]}
        for b in range(bars):
            for k,l in pat.items():
                for q,v in l: s.n(9,t0+b*bar+q,.5,k,v)
    def render(s,name,tail=1.6,gain=-8,br=80):
        y=tinysoundfont.Synth(samplerate=SR,gain=gain); f=y.sfload(SF)
        for c,(p,vol,pan) in s.pr.items(): y.program_select(c,f,0,p); y.control_change(c,7,vol); y.control_change(c,10,pan)
        y.program_select(9,f,128,0) if True else 0
        ev=sorted(s.e,key=lambda e:(round(e[0]*SR),e[1])); out=[]; pos=0
        def gen(n):
            if n>0: out.append(np.frombuffer(bytes(y.generate(n)),dtype='float32').reshape(-1,2).copy())
        for t,on,c,k,v in ev:
            p=int(t*SR); gen(p-pos); pos=max(pos,p)
            y.noteon(c,k,v) if on else y.noteoff(c,k)
        end=int((s.len*s.q+tail)*SR); gen(end-pos); x=np.concatenate(out)
        # réverbération douce (salle) par convolution
        rng=np.random.default_rng(3); L=int(1.3*SR); ir=rng.standard_normal((L,2))*np.exp(-np.arange(L)/SR*4.6)[:,None]; ir=np.cumsum(ir,0)*0+ir; k=24; ir=np.stack([np.convolve(ir[:,i],np.ones(k)/k,'same') for i in(0,1)],1)
        N=1<<int(np.ceil(np.log2(len(x)+L))); w=np.fft.irfft(np.fft.rfft(x,N,0)*np.fft.rfft(ir,N,0),N,0)[:len(x)]; w*=.17*np.sqrt((x**2).mean())/(np.sqrt((w**2).mean())+1e-9)*1.3
        x=x+w; f0=int(.35*SR); x[-f0:]*=np.linspace(1,0,f0)[:,None]; x*=.11/np.sqrt((x**2).mean()); x=np.tanh(x*1.05)
        sf.write(A+'son/'+name+'.wav',x.astype('float32'),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',A+'son/'+name+'.wav','-ar','44100','-b:a',f'{br}k','-joint_stereo','1',A+'son/'+name+'.mp3']); print(name,round(len(x)/SR,1),'s',os.path.getsize(A+'son/'+name+'.mp3')//1024,'Ko',flush=True)
SHK={82:[(0,50),(1,30),(2,46),(3,30),(4,50),(5,30),(6,46),(7,34)]}
def theme():
    p=P(112,.18); p.inst(0,71,96,70);p.inst(1,32,105,60);p.inst(2,24,88,40);p.inst(3,9,70,90);p.inst(4,73,80,80);p.inst(5,45,80,50)
    a="E5/2 G5/2 C6/3 B5/1 | A5/2 G5/2 E5/4 | F5/2 A5/2 G5/3 E5/1 | D5/6 r/2 | E5/2 G5/2 C6/3 B5/1 | A5/2 C6/2 G5/4 | F5/2 E5/2 D5/2 B4/2 | C5/6 r/2"
    b="A5/3 G5/1 A5/2 C6/2 | G5/3 F5/1 E5/4 | F5/3 E5/1 F5/2 A5/2 | G5/6 r/2 | A5/3 G5/1 A5/2 C6/2 | D6/2 C6/2 G5/4 | F5/2 A5/2 G5/2 B5/2 | C6/6 r/2"
    ca=['C','Am','F','G','C','F','Dm,G','C']; cb=['F','C','Dm','G','F','C','F,G','C']
    t=p.acc(['C','F','C','G7'],0,8,'uke',1,2); p.mel(3,"G5/1 C6/1 E6/2 G6/4 | A5/1 C6/1 F6/2 A6/4 | G5/1 C6/1 E6/2 G6/4 | F6/1 D6/1 B5/1 G5/1 r/4",0,70)
    for i,(m,c,ins,oc) in enumerate([(a,ca,0,0),(a,ca,4,0),(b,cb,0,0),(a,ca,4,0)]):
        p.mel(ins,m,t,88,oc)
        if i in(1,3): p.mel(3,m,t,56,1)
        if i==2: p.mel(5,"C5/2 F5/2 A5/2 F5/2 | C5/2 E5/2 G5/2 E5/2 | D5/2 F5/2 A5/2 F5/2 | D5/2 G5/2 B5/2 G5/2 | C5/2 F5/2 A5/2 F5/2 | C5/2 E5/2 G5/2 E5/2 | C5/2 F5/2 D5/2 G5/2 | E5/2 G5/2 C6/2 r/2",t,64)
        t=p.acc(c,t,8,'uke',1,2)
    p.dr(0,36,8,SHK); p.render('theme')
def petitspas():
    p=P(116,.12,0); p.inst(0,12,110,64);p.inst(1,32,105);p.inst(2,45,92,44);p.inst(3,71,84,84);p.inst(4,13,78,90)
    a="G5/1 r/1 B5/1 r/1 D6/1 B5/1 G5/2 | E5/1 r/1 G5/1 r/1 C6/1 A5/1 F#5/2 | D5/1 E5/1 F#5/1 A5/1 C6/1 B5/1 A5/2 | B5/1 A5/1 G5/1 B5/1 D6/2 r/2 | G5/1 r/1 B5/1 r/1 D6/1 B5/1 G5/2 | E5/1 r/1 G5/1 r/1 C6/1 A5/1 F#5/2 | D5/1 F#5/1 A5/1 C6/1 B5/1 A5/1 F#5/1 A5/1 | G5/2 B5/1 D6/1 G6/2 r/2"
    b="E5/2 G5/2 B5/3 A5/1 | A5/2 C6/2 E6/4 | D6/2 C6/2 A5/2 F#5/2 | G5/2 A5/2 B5/4 | E5/2 G5/2 B5/3 A5/1 | A5/2 C6/2 E6/4 | D6/2 C6/2 A5/2 C6/2 | B5/2 D6/2 G5/2 r/2"
    ca=['G','C,D','D7','G','G','C,D','D7','G']; cb=['Em','Am','D7','G','Em','Am','D7','G']
    t=0
    for m,c,i in [(a,ca,0),(a,ca,4),(b,cb,3),(a,ca,0),(b,cb,3),(a,ca,4)]:
        p.mel(i,m,t,92)
        if i==4: p.mel(0,m,t,64,-1)
        t=p.acc(c,t,8,'pizz',1,2)
    p.dr(0,48,8,{76:[(2,38),(6,38)],82:[(1,26),(3,30),(5,26),(7,32)]}); p.render('petitspas')
def valse():
    p=P(150); p.inst(0,21,92,64);p.inst(1,32,105);p.inst(2,24,86,44);p.inst(3,9,60,90);p.inst(4,71,84,80)
    a="C5/2 F5/2 A5/2 | C6/4 A5/2 | Bb5/2 A5/2 G5/2 | A5/6 | D5/2 G5/2 Bb5/2 | D6/4 Bb5/2 | C6/2 A5/2 G5/2 | F5/4 r/2"
    b="A5/2 G#5/2 A5/2 | D6/4 A5/2 | G5/2 F#5/2 G5/2 | C6/4 G5/2 | F5/2 A5/2 C6/2 | Bb5/2 G5/2 E5/2 | F5/2 A5/2 C6/2 | F6/4 r/2"
    ca=['F','F','C7','F','Gm','Gm','C7','F']; cb=['Dm','Dm','C7','C7','F','C7','F','F']; t=0
    for m,c,i in [(a,ca,0),(a,ca,4),(b,cb,0),(a,ca,0),(b,cb,4),(a,ca,0)]:
        p.mel(i,m,t,84); t=p.acc(c,t,6,'valse',1,2)
        if i==4: p.mel(3,m,t-48,50,1)
    p.dr(0,48,6,{81:[(0,24)],82:[(2,34),(4,34)]}); p.render('valse')
def nuages():
    p=P(84,0,2); p.inst(0,73,84,70);p.inst(1,32,84);p.inst(2,46,96,50);p.inst(3,108,90,84);p.inst(4,48,44,64)
    a="E5/4 G5/4 | A5/6 G5/2 | E5/4 D5/4 | C5/8 | D5/4 E5/4 | G5/6 E5/2 | D5/4 C5/2 D5/2 | C5/8"; ca=['C','F','G','C','G','C','F,G','C']
    b="A5/4 C6/4 | G5/6 E5/2 | F5/4 A5/4 | G5/8 | A5/4 C6/4 | G5/6 E5/2 | D5/2 E5/2 F5/2 D5/2 | C5/8"; cb=['F','C','Dm','G','F','C','Dm,G','C']; t=0
    for m,c,i in [(a,ca,3),(a,ca,0),(b,cb,0),(a,ca,3)]:
        p.mel(i,m,t,80); p.acc(c,t,8,'pad',5,4,0,40); t=p.acc(c,t,8,'arp',1,2,66,58)
    p.inst(5,48,1); p.render('nuages')
def avignon():
    p=P(132,.1,5); p.inst(0,13,104,60);p.inst(1,58,84);p.inst(2,105,74,44);p.inst(3,72,78,86);p.inst(4,21,74,70)
    a="C5/1 C5/1 C5/2 D5/1 D5/1 D5/2 | E5/1 F5/1 G5/1 C5/1 B4/1 C5/1 D5/1 G4/1 | C5/1 C5/1 C5/2 D5/1 D5/1 D5/2 | E5/1 F5/1 G5/1 C5/1 D5/1 B4/1 C5/2"; ca=['C,G','C,G','C,G','C,G7']
    b="C5/2 C5/1 C5/1 C5/2 D5/2 | E5/2 D5/2 C5/4 | C5/2 C5/1 C5/1 C5/2 D5/2 | E5/2 D5/2 C5/4"; b2="G5/1 A5/1 G5/1 E5/1 G5/2 E5/2 | F5/1 G5/1 F5/1 D5/1 F5/2 D5/2 | G5/1 A5/1 G5/1 E5/1 C6/2 G5/2 | F5/1 E5/1 D5/1 B4/1 C5/4"
    t=0
    for k in range(3):
        for m,c,i,o in [(a,ca,0,0),(a,ca,3,0),(b2,['C','G7','C','G7,C'],0 if k%2 else 4,0),(a,ca,0,1 if k==2 else 0)]:
            p.mel(i,m,t,94,o); t=p.acc(c,t,8,'polka',1,2,86,60)
        if k<2: p.e=[e for e in p.e]
    p.dr(0,48,8,{76:[(0,40),(4,40)],54:[(2,34),(6,34)],82:[(1,26),(3,26),(5,26),(7,26)]}); p.render('avignon')
def nuit():
    p=P(80,0,0); p.inst(0,10,104,64);p.inst(1,32,80);p.inst(2,46,84,46);p.inst(3,8,92,84);p.inst(4,48,42,64);p.inst(5,73,66,74)
    lune="C5/2 C5/2 C5/2 D5/2 | E5/4 D5/4 | C5/2 E5/2 D5/2 D5/2 | C5/8"; l2="D5/2 D5/2 D5/2 D5/2 | A4/4 A4/4 | D5/2 C5/2 B4/2 A4/2 | G4/8"
    cl=['C','C,G','C,G','C']; c2=['G','D','G,D','G']
    v="C5/2 C5/2 G5/2 G5/2 | A5/2 A5/2 G5/4 | F5/2 F5/2 E5/2 E5/2 | D5/2 D5/2 C5/4"; w="G5/2 G5/2 F5/2 F5/2 | E5/2 E5/2 D5/4 | G5/2 G5/2 F5/2 F5/2 | E5/2 E5/2 D5/4"
    cv=['C','F,C','F,C','G,C']; cw=['C,F','C,G','C,F','C,G']; t=0
    for m,c,i in [(lune,cl,0),(lune,cl,3),(l2,c2,5),(lune,cl,0),(v,cv,3),(w,cw,5),(v,cv,0)]:
        p.mel(i,m,t,78,1 if i!=5 else 0); p.acc(c,t,8,'pad',1,4,60,38); t=p.acc(c,t,8,'arp',6,2,0,52)
    p.inst(6,46,1); p.render('nuit')
def montagne():
    p=P(120,.22,2); p.inst(0,78,70,64);p.inst(1,32,105);p.inst(2,24,90,44);p.inst(3,74,88,84);p.inst(4,45,80,56)
    a="G4/1 C5/1 E5/2 E5/1 D5/1 C5/2 | F5/2 A5/2 G5/4 | E5/1 F5/1 G5/2 E5/2 C5/2 | D5/6 G4/2 | G4/1 C5/1 E5/2 E5/1 D5/1 C5/2 | F5/2 A5/2 C6/4 | B5/2 A5/1 G5/1 F5/2 D5/2 | C5/6 r/2"; ca=['C','F,C','C','G','C','F','G7','C']
    b="A5/2 A5/1 B5/1 C6/2 A5/2 | G5/2 G5/1 A5/1 G5/2 E5/2 | F5/2 F5/1 G5/1 A5/2 F5/2 | G5/2 E5/2 D5/4 | A5/2 A5/1 B5/1 C6/2 A5/2 | G5/2 C6/2 E6/4 | D6/2 C6/2 B5/2 G5/2 | C6/6 r/2"; cb=['F','C','Dm','C,G','F','C','G7','C']; t=0
    for m,c,i in [(a,ca,3),(a,ca,0),(b,cb,3),(a,ca,0),(b,cb,3)]:
        p.mel(i,m,t,86); t=p.acc(c,t,8,'uke',1,2)
    p.dr(0,40,8,{75:[(0,30),(3,24),(6,28)],**SHK}); p.render('montagne')
def jingle():
    p=P(176,0,0); p.inst(0,9,92,70);p.inst(1,32,105);p.inst(2,45,92,46);p.inst(3,71,92,80);p.inst(4,60,64,56);p.inst(5,21,74,64)
    r="E5/2 E5/2 E5/4 | E5/2 E5/2 E5/4 | E5/2 G5/2 C5/3 D5/1 | E5/8 | F5/2 F5/2 F5/3 F5/1 | F5/2 E5/2 E5/2 E5/1 E5/1 | E5/2 D5/2 D5/2 E5/2 | D5/4 G5/4 | E5/2 E5/2 E5/4 | E5/2 E5/2 E5/4 | E5/2 G5/2 C5/3 D5/1 | E5/8 | F5/2 F5/2 F5/3 F5/1 | F5/2 E5/2 E5/2 E5/1 E5/1 | G5/2 G5/2 F5/2 D5/2 | C5/6 r/2"; cr=['C','C','C','C','F','C','D7','G','C','C','C','C','F','C','G7','C']
    v="G4/2 E5/2 D5/2 C5/2 | G4/6 G4/1 G4/1 | G4/2 E5/2 D5/2 C5/2 | A4/8 | A4/2 F5/2 E5/2 D5/2 | B4/8 | G5/2 G5/2 F5/2 D5/2 | E5/8 | G4/2 E5/2 D5/2 C5/2 | G4/8 | G4/2 E5/2 D5/2 C5/2 | A4/6 A4/2 | A4/2 F5/2 E5/2 D5/2 | G5/2 G5/2 G5/2 G5/2 | A5/2 G5/2 F5/2 D5/2 | C5/4 G5/4"; cv=['C','C','C','F','F','G','G7','C','C','C','C','F','F','G','G7','C']; t=0
    for m,c,i in [(v,cv,3),(r,cr,0),(v,cv,5),(r,cr,3)]:
        p.mel(i,m,t,92,1 if i==0 else 0)
        if m==r and i==3: p.mel(0,m,t,66,1)
        t=p.acc(c,t,8,'polka',1,2,84,58)
    p.dr(0,64,8,{83:[(0,58),(2,44),(4,54),(6,44)]}); p.render('noel1')
def deck():
    p=P(144,0,2); p.inst(0,13,92,66);p.inst(1,32,105);p.inst(2,45,92,44);p.inst(3,73,90,82);p.inst(4,9,70,90);p.inst(5,71,86,60)
    a="G5/3 F5/1 E5/2 D5/2 | C5/2 D5/2 E5/2 C5/2 | D5/1 E5/1 F5/1 D5/1 E5/3 D5/1 | C5/2 B4/2 C5/4"; ca=['C','C','G,C','G,C']
    b="D5/3 E5/1 F5/2 D5/2 | E5/3 F5/1 G5/2 D5/2 | E5/1 F#5/1 G5/2 A5/1 B5/1 C6/2 | B5/2 A5/2 G5/4"; cb=['G7','C','C,G','D,G']
    c="G5/3 F5/1 E5/2 D5/2 | C5/2 D5/2 E5/2 C5/2 | A5/1 A5/1 A5/1 A5/1 G5/3 F5/1 | E5/2 D5/2 C5/4"; cc=['C','C','F,C','G,C']
    w="r/6 G4/2 | C5/2 C5/1 D5/1 C5/1 B4/1 | A4/2 A4/2 A4/2 | D5/2 D5/1 E5/1 D5/1 C5/1 | B4/2 G4/2 G4/2 | E5/2 E5/1 F5/1 E5/1 D5/1 | C5/2 A4/2 G4/1 G4/1 | A4/2 D5/2 B4/2 | C5/4"
    t=0
    for i,j in [(5,0),(3,1),(0,1)]:
        for m,k in [(a,ca),(a,ca),(b,cb),(c,cc)]:
            p.mel(i,m,t,90); 
            if j: p.mel(4,m,t,54,1)
            t=p.acc(k,t,8,'pizz',1,2)
    p.dr(0,48,8,{83:[(0,44),(4,38)],82:[(2,30),(6,30)]}); p.render('noel2')
def sapin():
    p=P(104,0,0); p.inst(0,71,92,70);p.inst(1,32,96);p.inst(2,46,84,46);p.inst(3,9,72,86);p.inst(4,48,46,64);p.inst(5,73,86,74)
    a="C5/2 | F5/1.5 F5/.5 F5/3 G5/1 | A5/1.5 A5/.5 A5/3 A5/1 | G5/1 A5/1 Bb5/2 E5/2 | G5/2 F5/2"; b="r/1 C6/1 | C6/1 A5/1 D6/3 C6/1 | C6/1 Bb5/1 Bb5/3 Bb5/1 | Bb5/1 G5/1 C6/3 Bb5/1 | Bb5/1 A5/1 A5/2"
    ca=['F','F','C7','F']; cb=['F','C7','C7','F']; t=2; p.len=2
    dn="G5/3 A5/1 G5/2 | E5/6 | G5/3 A5/1 G5/2 | E5/6 | D6/4 D6/2 | B5/6 | C6/4 C6/2 | G5/6 | A5/4 A5/2 | C6/3 B5/1 A5/2 | G5/3 A5/1 G5/2 | E5/6 | A5/4 A5/2 | C6/3 B5/1 A5/2 | G5/3 A5/1 G5/2 | E5/6 | D6/4 D6/2 | F6/3 D6/1 B5/2 | C6/6 | E6/6 | C6/2 G5/2 E5/2 | G5/3 F5/1 D5/2 | C5/6 | C5/4 r/2"
    cd=['C','C','C','C','G','G7','C','C','F','F','C','C','F','F','C','C','G','G7','C','C','C','G7','C','C']
    for r,i in enumerate([0,5]):
        for m,c in [(a,ca),(a,ca),(b,cb),(a,ca)]:
            p.mel(i,m,t-2,82); 
            if r: p.mel(3,m,t-2,50,1)
            p.acc(c,t,6,'pad',1,4,0,38); t=p.acc(c,t,6,'arp',1,2,62,54)
    p.mel(3,dn,t,64,0); p.mel(5,dn,t,66,0); p.acc(cd,t,6,'pad',1,4,0,40); t=p.acc(cd,t,6,'arp',1,2,60,52)
    p.render('noel3')
def halloween():
    p=P(116,.15,0); p.inst(0,70,100,60);p.inst(1,32,105);p.inst(2,45,96,44);p.inst(3,8,92,86);p.inst(4,71,84,74)
    a="A4/1 r/1 C5/1 r/1 E5/1 r/1 D#5/1 r/1 | E5/2 C5/2 A4/4 | B4/1 r/1 D5/1 r/1 G#4/1 r/1 B4/1 r/1 | A4/2 E4/2 A4/4 | A4/1 r/1 C5/1 r/1 E5/1 r/1 F5/1 r/1 | E5/2 D5/2 C5/4 | B4/1 C5/1 D5/1 B4/1 G#4/2 E4/2 | A4/6 r/2"; ca=['Am','Am','E7','Am','Am','Dm','E7','Am']
    b="E5/2 A5/2 G#5/2 A5/2 | F5/3 E5/1 D5/4 | D5/2 G5/2 F#5/2 G5/2 | E5/3 D5/1 C5/4 | C5/2 F5/2 E5/2 F5/2 | D5/3 C5/1 B4/4 | E5/1 F5/1 E5/1 D#5/1 E5/2 G#5/2 | A5/6 r/2"; cb=['Am','Dm','G','C','F','Dm','E7','Am']; t=0
    for m,c,i,o in [(a,ca,0,-1),(a,ca,3,1),(b,cb,4,0),(a,ca,0,-1),(b,cb,3,0)]:
        p.mel(i,m,t,94,o); t=p.acc(c,t,8,'pizz',1,2)
    p.dr(0,40,8,{76:[(0,34),(6,30)],77:[(3,30)]}); p.render('halloween')
def printemps():
    p=P(108,0,2); p.inst(0,48,76,64);p.inst(1,45,96);p.inst(2,46,80,44);p.inst(3,73,88,82);p.inst(4,9,56,90);p.inst(5,40,80,60)
    a="C5/2 | E5/2 E5/2 E5/2 D5/1 C5/1 | G5/6 G5/1 F5/1 | E5/2 E5/2 E5/2 D5/1 C5/1 | G5/6 G5/1 F5/1 | E5/2 F5/1 G5/1 F5/2 E5/2 | D5/6"; ca=['C','C','C','C','C,F','G']
    b="C5/2 | G5/2 F5/1 E5/1 F5/2 G5/2 | A5/2 G5/4 C5/2 | G5/2 F5/1 E5/1 F5/2 G5/2 | A5/2 G5/4 C5/2 | A5/2 G5/2 F5/2 E5/1 D5/1 | E5/1 D5/1 D5/3 C5/1 | C5/6"; cb=['C','F,C','C','F,C','F,C','G7','C']
    t=2; p.len=2
    for i in (5,3,5):
        p.mel(i,a,t-2,84); t=p.acc(ca,t,8,'pizz',1,2,80,56); p.mel(i,b,t-2,84)
        if i==3: p.mel(4,b,t-2,50,1)
        t=p.acc(cb,t,8,'pizz',1,2,80,56)
    p.render('printemps')
# ---- bruitages ----
def jingleS(name,notes,prog=9,bpm=240,v=100,tail=1,extra=None):
    p=P(bpm); p.inst(0,prog,115); p.mel(0,notes,0,v)
    if extra: p.inst(1,extra[0],100); p.mel(1,extra[1],0,v-14)
    s=p; s.render('s_'+name,tail,br=64)
def fx():
    jingleS('ok',"G5/1 C6/1 E6/2",9,extra=(12,"G4/1 C5/1 E5/2")); jingleS('ok2',"C6/1 E6/1 G6/2",9,extra=(12,"C5/1 E5/1 G5/2")); jingleS('gagne',"C5/1 E5/1 G5/1 C6/3 A5/1 C6/5",56,260,96,1.4,(9,"C6/1 E6/1 G6/1 C7/3 A6/1 C7/5"))
    jingleS('ko',"E5/1 D#5/2",45,220,90,.5); jingleS('magie',"C6/.5 E6/.5 G6/.5 B6/.5 C7/.5 E7/.5 G7/2",8,220,84,1.4); jingleS('luciole',"E6/1 B6/1 G#6/1 E7/3",10,260,88,1.4); jingleS('clic',"C6/1",12,300,92,.3); jingleS('carte',"G5/.5 C6/.5",45,300,86,.3); jingleS('toctoc',"C5/1",115,300,110,.3); jingleS('gomme',"C6/1 G6/1 E6/1 C7/2",9,280,92,1)
    for i,(pr,n) in enumerate([(56,'C5'),(40,'E5'),(73,'G5'),(21,'A5'),(12,'C6')]): jingleS(f'orch{i}',f"{n}/3",pr,150,104,.5)
    for i,n in enumerate(['C5','D5','E5','F5','G5','A5','B5','C6','D6','E6']): jingleS(f'x{i}',f"{n}/2",12,240,100,.6)
    p=P(120); p.n(9,0,1,41,120); p.len=1; p.inst(0,0); p.render('s_tambour',.5,br=64)
    rng=np.random.default_rng(1)
    def out(n,x): x=x/np.abs(x).max()*.7; f=int(.004*SR); x[-f:]*=np.linspace(1,0,f); sf.write(A+f'son/s_{n}.wav',x.astype('float32'),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',A+f'son/s_{n}.wav','-ac','1','-b:a','56k',A+f'son/s_{n}.mp3'])
    T=lambda d:np.arange(int(d*SR))/SR
    def sweep(f0,f1,d,k): t=T(d); f=f0*(f1/f0)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*k)
    lp=lambda x,k:np.convolve(x,np.hanning(k)/np.hanning(k).sum(),'same')
    out('pop',sweep(320,900,.09,28)+.25*np.pad(lp(rng.standard_normal(int(.03*SR)),9)*np.linspace(1,0,int(.03*SR)),(0,int(.09*SR)-int(.03*SR))))
    t=T(.55); out('boing',np.sin(2*np.pi*np.cumsum(190+110*np.exp(-t*3)*np.sin(2*np.pi*11*t))/SR)*np.exp(-t*6)*(1+.4*np.sin(2*np.pi*380*t)*np.exp(-t*9)))
    out('saut',sweep(260,760,.2,9)); t=T(.45); out('vent',lp(rng.standard_normal(len(t)),60)*np.sin(np.pi*t/.45)**2)
    t=T(.8); n=lp(rng.standard_normal(len(t)),14)*np.exp(-t*6); b=sum(np.pad(sweep(300+rng.random()*500,1100,.08,30),(int((.12+.12*i)*SR),0))[:len(t)] if True else 0 for i in range(0)) if False else 0
    y=n*1.6
    for i in range(5): s=sweep(260+rng.random()*300,900+rng.random()*400,.07,26); o=int((.1+.1*i+rng.random()*.05)*SR); y[o:o+len(s)]+=.16*s
    out('plouf',y); t=T(1.6); y=lp(rng.standard_normal(len(t)),90)*np.exp(-t*4)*3
    for i in range(60): o=int((.15+rng.random()*1.1)*SR); m=int(.006*SR); y[o:o+m]+=.5*rng.standard_normal(m)*np.linspace(1,0,m)*(1-o/len(t))
    out('fusee',y); out('pas',lp(rng.standard_normal(int(.06*SR)),40)*np.exp(-T(.06)*50)); t=T(.5); h=lambda f:sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,6)); y=(h(349)+h(440))*(((t<.16)|((t>.22)&(t<.48)))*1.); out('klaxon',lp(y,20))
if __name__=='__main__':
    L=dict(theme=theme,petitspas=petitspas,valse=valse,nuages=nuages,avignon=avignon,nuit=nuit,montagne=montagne,jingle=jingle,deck=deck,sapin=sapin,halloween=halloween,printemps=printemps,fx=fx)
    for k in (sys.argv[1:] or L): L[k]()
