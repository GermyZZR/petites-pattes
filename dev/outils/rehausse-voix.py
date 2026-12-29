# refait sans vocodeur les voix rehaussées (lapin, écureuil, souris, poussin) : lecture accélérée + rallongement temporel (atempo)
import sys,json,struct,zipfile,subprocess,os; sys.path.insert(0,'/home/claude/petites-pattes/dev/outils')
from concurrent.futures import ThreadPoolExecutor
import numpy as np, soundfile as sf, importlib.util
A='/home/claude/atelier/'; P={'lapin':(1.14,1.04),'ecureuil':(1.32,1.1),'souris':(1.2,1.05),'poussin':(1.36,.96)}
src=open('/home/claude/petites-pattes/dev/outils/ecoute.py').read().split('\n'); exec('\n'.join(l for l in src if l.startswith(('def marge','def norm'))))
def fait(d,p,f):
    a,t=P[p]; r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-ac','1','-ar','44100','-af',f'asetrate={int(44100*a)},aresample=44100:resampler=swr,atempo={t/a:.4f}','-f','f32le','pipe:1'],input=d,capture_output=True); y=np.frombuffer(r.stdout,dtype='float32').copy(); assert len(y)>4000,f; sf.write(f,norm(marge(y,44100)),44100)
J=[]; sp=importlib.util.spec_from_file_location('tv','/home/claude/petites-pattes/dev/outils/textes-voix.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
for k,p,t in m.tout():
    if p in P and os.path.exists(A+f'recu/mp3/{k}.mp3'): J.append((open(A+f'recu/mp3/{k}.mp3','rb').read(),p,A+f'wavG/{k}.wav'))
n1=len(J); V=json.load(open(A+'voix.json')); S=json.load(open(A+'idx_S.json')); x=zipfile.ZipFile(A+'elv/recu/an.zip').read('voix.bin'); L=struct.unpack('<I',x[:4])[0]; ix=json.loads(x[4:4+L])['ix']; reste=[]
for k in S:
    p=V.get(k,['n'])[0]
    if p in P:
        w=S[k][1]
        if w.endswith(f'an_{k}.wav') and k in ix: o,l=ix[k]; J.append((x[4+L+o:4+L+o+l],p,w))
        else: reste.append((k,p,w))
with ThreadPoolExecutor(4) as e: list(e.map(lambda j:fait(*j),J))
print(n1,'nouvelles',len(J)-n1,'du jeu ; autres',len(reste),reste[:6])
