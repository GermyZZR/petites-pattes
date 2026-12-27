import sys,json,struct,zipfile,subprocess,os; sys.path.insert(0,'/home/claude/petites-pattes/dev/outils')
from ecoute import *; import soundfile as sf
from voix2 import charge,dit
def ouvre(f): x=zipfile.ZipFile(f).read('voix.bin'); L=struct.unpack('<I',x[:4])[0]; j=json.loads(x[4:4+L]); return j['meta'],{k:x[4+L+o:4+L+o+l] for k,(o,l) in j['ix'].items()}
m0,a=ouvre(A+'elv/recu/v.zip'); m,b=ouvre(A+'elv/recu/v2.zip'); ch=[k for k in b if a.get(k)!=b[k]]; R0=json.load(open(A+'rejet_S.json')); V=json.load(open(A+'voix.json')); IA=json.load(open(A+'idx_A.json'))
print('META',m,len(b),'changés',len(ch),'attendus non changés',[k for k in R0 if k not in ch],'en plus',[k for k in ch if k not in R0],flush=True)
x,sr=dit(charge(),"Écoute bien le mot suivant.",3,'fr'); C=norm(rs(x,sr,24000)); O=[]
for k in ch:
    r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-ac','1','-ar','44100','-f','f32le','pipe:1'],input=b[k],capture_output=True).stdout; y=norm(marge(np.frombuffer(r,dtype='float32').copy(),44100)); f=A+f'wavS/r2_{k}.wav'; sf.write(f,y,44100); t=V[k][1].strip(' .!?'); best=(0,'')
    for s2 in (44100,int(44100*.88)):
        for c in (C,np.zeros(100,dtype='float32')): best=max(best,score(y,s2,t,'fr',c))
        if best[0]>=.8: break
    O.append([k,t,round(best[0],2),best[1],round(len(y)/44100,2),f]); print('R',*O[-1][:5],sep=' | ',flush=True)
json.dump(O,open(A+'elv/refait.json','w'),ensure_ascii=False); print('FINI')
