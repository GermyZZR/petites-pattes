# adoucit la résonance « boîte » de la chouette (Grandma Clo) : creux à 460 Hz, un peu de présence ; repart toujours des originaux
import sys,json,struct,zipfile,subprocess,os,importlib.util; import soundfile as sf, numpy as np
A='/home/claude/atelier/'; exec('\n'.join(l for l in open('/home/claude/petites-pattes/dev/outils/ecoute.py').read().split('\n') if l.startswith(('def marge','def norm'))))
F='equalizer=f=460:t=q:w=0.9:g=-5.5,equalizer=f=3000:t=q:w=0.8:g=3.5'
def fait(d,f): r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-ac','1','-ar','44100','-af',F,'-f','f32le','pipe:1'],input=d,capture_output=True); y=np.frombuffer(r.stdout,dtype='float32').copy(); sf.write(f,norm(marge(y,44100)),44100)
sp=importlib.util.spec_from_file_location('tv','/home/claude/petites-pattes/dev/outils/textes-voix.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m); n=0
for k,p,t in m.tout():
    if p=='chouette' and os.path.exists(A+f'recu/mp3/{k}.mp3'): fait(open(A+f'recu/mp3/{k}.mp3','rb').read(),A+f'wavG/{k}.wav'); n+=1
V=json.load(open(A+'voix.json')); S=json.load(open(A+'idx_S.json')); x=zipfile.ZipFile(A+'elv/recu/an.zip').read('voix.bin'); L=struct.unpack('<I',x[:4])[0]; ix=json.loads(x[4:4+L])['ix']
for k in ix:
    if V[k][0]=='chouette' and k in S: o,l=ix[k]; fait(x[4+L+o:4+L+o+l],S[k][1]); n+=1
print(n)
