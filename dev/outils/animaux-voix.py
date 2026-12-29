# importe les voix des animaux et de l'anglais -> wavS + rehausse les petits animaux, puis réécoute
import sys,json,struct,zipfile,subprocess,os; sys.path.insert(0,'/home/claude/petites-pattes/dev/outils')
from ecoute import *; import soundfile as sf
# hauteur, tempo : lapin/écureuil et souris/poussin partagent une voix
P={'lapin':(1.14,1.04),'ecureuil':(1.32,1.1),'souris':(1.2,1.05),'poussin':(1.36,.96)} # surtout pas de rubberband : son en boîte
n=int(sys.argv[1]); z=zipfile.ZipFile(A+'elv/recu/an.zip'); x=z.read('voix.bin'); L=struct.unpack('<I',x[:4])[0]; j=json.loads(x[4:4+L]); ix=j['ix']; V=json.load(open(A+'voix.json')); F=A+f'elv/an{n}.json'; Q={}
if n==0: print('META',z.testzip(),j['meta'],len(ix),'manquent',[k for k in V if V[k][0]!='n' and k not in ix],flush=True)
for i,k in enumerate(sorted(ix)):
    if i%2!=n: continue
    p,t=V[k]; o,l=ix[k]; a=P.get(p); af=['-af',f'asetrate={int(44100*a[0])},aresample=44100,atempo={a[1]/a[0]:.4f}'] if a else []
    r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-ac','1','-ar','44100',*af,'-f','f32le','pipe:1'],input=x[4+L+o:4+L+o+l],capture_output=True); y=np.frombuffer(r.stdout,dtype='float32').copy(); y=norm(marge(y,44100)); f=A+f'wavS/an_{k}.wav'; sf.write(f,y,44100); g='en' if p=='e' else 'fr'
    s,h=0,''
    for s2 in (44100,int(44100*.88)):
        w=rs(y,s2,24000); st=R[g].create_stream(); q=np.zeros(6000,dtype='float32'); st.accept_waveform(24000,np.concatenate([q,w,q])); R[g].decode_stream(st); hh=st.result.text.strip(); ss=difflib.SequenceMatcher(None,ph(t,g),ph(hh,g)).ratio()
        if ss>s: s,h=ss,hh
        if s>=.85: break
    Q[k]=[round(s,2),t,h,round(len(y)/44100,2),f,p]
json.dump(Q,open(F,'w'),ensure_ascii=False); print('FINI',n)
