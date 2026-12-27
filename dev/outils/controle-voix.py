# importe le pack reçu -> wavS + idx_S, puis réécoute chaque phrase
import sys,json,struct,zipfile,hashlib,subprocess,os; sys.path.insert(0,'/home/claude/petites-pattes/dev/outils')
from ecoute import *; import soundfile as sf
n=int(sys.argv[1]); x=zipfile.ZipFile(A+'elv/recu/v.zip').read('voix.bin'); L=struct.unpack('<I',x[:4])[0]; ix=json.loads(x[4:4+L])['ix']; V=json.load(open(A+'voix.json')); F=A+f'elv/q{n}.json'
Q=json.load(open(F)) if os.path.exists(F) else {}
def lire(k):
    o,l=ix[k]; b=x[4+L+o:4+L+o+l]; r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-ac','1','-ar','44100','-f','f32le','pipe:1'],input=b,capture_output=True).stdout; return np.frombuffer(r,dtype='float32').copy()
c=norm(marge(lire('ko.3'),44100)); C=rs(c,44100,24000)
for i,k in enumerate(sorted(ix)):
    if i%2!=n or k in Q: continue
    t=V[k][1]; y=lire(k); f=A+f'wavS/{hashlib.md5((k+t).encode()).hexdigest()[:16]}.wav'; brut=len(y)/44100; y=norm(marge(y,44100)); sf.write(f,y,44100)
    if len(t)<=22: s,h=score(y,44100,t.strip(' .!?'),'fr',np.zeros(100,dtype='float32'))
    else:
        s=0;h=''; st=R['fr'].create_stream(); st.accept_waveform(24000,np.concatenate([np.zeros(6000,dtype='float32'),rs(y,44100,24000),np.zeros(6000,dtype='float32')])); R['fr'].decode_stream(st); h=st.result.text.strip(); s=difflib.SequenceMatcher(None,ph(t,'fr'),ph(h,'fr')).ratio()
    Q[k]=[round(s,2),t,h,round(len(y)/44100,2),f]
    if len(Q)%20==0: json.dump(Q,open(F,'w'),ensure_ascii=False)
json.dump(Q,open(F,'w'),ensure_ascii=False); print('FINI',n)
