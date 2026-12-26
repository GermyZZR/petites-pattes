# Le Kiosque à musique : notes d'instruments, batterie et petits airs (banque GeneralUser GS)
import tinysoundfont, numpy as np, soundfile as sf, subprocess, os
A='/home/claude/atelier/'; D=A+'instr/'; os.makedirs(D,exist_ok=True); SR=44100; SFN=A+'dl/GeneralUser-GS/GeneralUser-GS.sf2'
def joue(ev,fin,prog=0,bank=0):  # ev : [(t, durée, note, force)]
    y=tinysoundfont.Synth(samplerate=SR,gain=-6); f=y.sfload(SFN); y.program_select(0,f,bank,prog); L=[]
    for t,d,k,v in ev: L+= [(t,1,k,v),(t+d,0,k,0)]
    L.sort(key=lambda e:(e[0],e[1])); out=[];p=0
    def g(n):
        if n>0: out.append(np.frombuffer(bytes(y.generate(n)),dtype='float32').reshape(-1,2).mean(1))
    for t,on,k,v in L: q=int(t*SR); g(q-p); p=max(p,q); y.noteon(0,k,v) if on else y.noteoff(0,k)
    g(int(fin*SR)-p); return np.concatenate(out).copy()
def ecrit(n,x,br=64,niv=.8):
    i=np.argmax(np.abs(x)>.004*np.abs(x).max()); x=x[max(0,i-20):]; f=int(.12*SR); x[-f:]*=np.linspace(1,0,f); x*=niv/np.abs(x).max()
    sf.write(D+n+'.wav',x.astype('float32'),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+n+'.wav','-ac','1','-ar','44100','-b:a',f'{br}k',D+n+'.mp3'],check=True)
I={'piano':(0,1.9,0,.8),'xylo':(13,.9,12,.75),'boite':(10,1.7,12,.6),'guitare':(24,1.7,0,.8),'flute':(74,1.5,12,.55),'violon':(40,1.5,0,.6),'trompette':(56,1.4,0,.6),'accordeon':(21,1.4,0,.55),'clarinette':(71,1.4,0,.6),'harpe':(46,1.8,0,.8),'contrebasse':(43,1.5,-24,.85),'choeur':(52,1.6,0,.6)}
for k,(p,d,tr,niv) in I.items():
    for r in (60,64,68,72,76,80): ecrit(f'{k}.{r}',joue([(0,d-.25,r+tr,104)],d,p),64,niv)
B={'grosse':36,'claire':38,'tom1':48,'tom2':45,'charley':42,'crash':49,'cloche':56,'main':39,'tambourin':54,'triangle':81,'maracas':70,'bongo':60}
for k,n in B.items(): ecrit('b.'+k,joue([(0,.4,n,115)],1.6 if k in('crash','triangle') else .6,0,128),56,.85)
N={'c':60,'d':62,'e':64,'f':65,'g':67,'a':69,'b':71}
def air(s,bpm,tr=0):
    t=0;o=[];q=60/bpm
    for w in s.split():
        n,d=w.split(':'); d=float(d)
        for ch in n.split('+'):
            if ch!='r': o.append((t*q,d*q*.93,N[ch[0]]+(1 if '#' in ch else 0)-(1 if '&' in ch else 0)+12*ch.count("'")-12*ch.count(',')+tr,106 if t%2==0 else 94))
        t+=d
    return o,t*q
# petits airs originaux, un par instrument
P={'violon':(40,"e':1 d'#:.5 e':.5 g':1 e':1 d':.5 c':.5 b:.5 a:.5 g:2",116,0),'guitare':(24,"c+e+g:.5 g:.5 c':.5 e':.5 a+c'+e':.5 e:.5 a:.5 c':.5 f+a+c':.5 g+b+d':.5 c+e+g+c':2",104,0),'contrebasse':(32,"c:.5 e:.5 g:.5 a:.5 b&:.5 a:.5 g:.5 e:.5 c:1.5",128,-24),'harpe':(46,"c:.25 e:.25 g:.25 c':.25 e':.25 g':.25 c'':.25 g':.25 f:.25 a:.25 c':.25 f':.25 g:.25 b:.25 d':.25 g':.25 c''+e'+g:2",92,0),
 'flute':(74,"g':.5 a':.25 b':.25 c'':1 b':.25 a':.25 g':.5 e':.5 f':.25 g':.25 a':1 g':1.5",112,0),'trompette':(56,"g:.5 g:.25 g:.25 c':1 g:.5 c':.5 e':.75 c':.25 g':2",120,0),'clarinette':(71,"c:.5 e:.5 g:.5 c':.5 b:.33 c':.33 d':.34 c':1 a:.5 g:1.5",120,0),'accordeon':(21,"e':1 g+c':.5 g+c':.5 d':1 g+b:.5 g+b:.5 c':1 e+g:.5 e+g:.5 c'+e+g:1",150,0),
 'xylo':(13,"c':.5 e':.5 g':.5 e':.5 f':.25 e':.25 d':.5 g':.5 b':.5 c'':1",132,0),'piano':(0,"c+e':.5 g:.5 e+c':.5 g:.5 f+a:.5 c':.5 g+b:.5 d':.5 c+e+g+c':2",108,0)}
for k,(p,s,b,tr) in P.items(): o,L=air(s,b,tr); ecrit('d.'+k,joue(o,L+.5,p),64,.8)
rt=lambda l,q:[(i*q,.3,n,v) for i,n,v in l]
ecrit('d.tambour',joue(rt([(0,38,120),(1,38,80),(1.5,38,80),(2,38,120),(3,38,80),(3.5,38,80),(4,38,120),(4.5,38,90),(5,38,120),(5.5,38,90),(6,38,126)],.27),2.4,0,128),64,.85)
ecrit('d.maracas',joue(rt([(i/2,70,120 if i%4==0 else 84) for i in range(17)],.3),2.9,0,128),64,.85)
ecrit('d.triangle',joue(rt([(0,81,120),(2,80,100),(3,80,100),(4,81,120)],.34),3.2,0,128),64,.8)
