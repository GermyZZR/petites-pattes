# Mots courts : plusieurs versions par mot, réécoutées par reconnaissance vocale ; on garde la mieux comprise (comparaison phonétique).
import sys,json,os,glob,difflib,re,hashlib; sys.path.insert(0,os.path.dirname(__file__))
import voix,numpy as np,soundfile as sf,sherpa_onnx,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path()); os.environ['ESPEAK_DATA_PATH']=espeakng_loader.get_data_path()
try: EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
except Exception: pass
from phonemizer.backend import EspeakBackend
A=voix.A; BK={l:EspeakBackend(c,with_stress=False,language_switch='remove-flags') for l,c in (('fr','fr-fr'),('en','en-gb'))}
def ph(t,l): return re.sub(r'[\sː.,!?-]','',BK[l].phonemize([t.lower()],strip=True)[0]).replace('œ̃','ɛ̃').replace('ɔ̃','õ').replace('ɑ̃','ã')
W=A+'sherpa-onnx-whisper-small'
R={l:sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W+'/small-encoder.int8.onnx',decoder=W+'/small-decoder.int8.onnx',tokens=W+'/small-tokens.txt',language=l,num_threads=2) for l in('fr','en')}
def pip(d,n): P=A+d; return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=glob.glob(P+'/*.onnx')[0],tokens=P+'/tokens.txt',data_dir=P+'/espeak-ng-data',noise_scale=n,noise_scale_w=n),num_threads=2)))
def marge(x,sr): e=np.abs(x); i=np.where(e>.02*e.max())[0]; x=x[max(0,i[0]-int(.07*sr)):min(len(x),i[-1]+int(.12*sr))].copy(); f=int(.01*sr); x[:f]*=np.linspace(0,1,f); f=int(.05*sr); x[-f:]*=np.linspace(1,0,f); return x
def norm(x): r=np.sqrt(np.mean(x[np.abs(x)>.02*np.abs(x).max()]**2)); x=x*.13/r; return np.tanh(x*1.1)/1.1 if np.abs(x).max()>.9 else x
rs=lambda x,a,b: np.interp(np.arange(0,len(x)-1,a/b),np.arange(len(x)),x).astype('float32')
V=json.load(open(A+'voix.json')); I=json.load(open(A+'voix_idx.json')); B={}
S={'fr':[pip('vits-piper-fr_FR-siwis-medium',.33),pip('vits-piper-fr_FR-siwis-medium',.667)],'en':[pip('vits-piper-en_GB-jenny_dioco-medium',.33),pip('vits-piper-en_GB-jenny_dioco-medium',.6)]}
K=voix.mk('fr'); a=K.generate("Écoute bien le mot suivant.",sid=30,speed=.95); CF=norm(np.array(a.samples,dtype='float32')); a=S['en'][0].generate("Listen to the word.",sid=0,speed=.95); CE=norm(rs(np.array(a.samples),a.sample_rate,24000))
def score(x,t,l):
    z=np.zeros(9600,dtype='float32'); best=0; h=''
    for c in ([z,CF if l=='fr' else CE,z,x,z],[z,x,z,x,z]):
        s=R[l].create_stream(); s.accept_waveform(24000,np.concatenate(c).astype('float32')); R[l].decode_stream(s); r=s.result.text.strip(); r2=re.split(r'(?i)suivant|the word',r)[-1].strip(' .:!,«»"') or r
        p=ph(t,l); cand=[r2]+re.split(r'[.,!?]\s*',r2)
        for q in cand:
            if q.strip():
                v=difflib.SequenceMatcher(None,p,ph(q,l)).ratio()
                if v>best: best=v;h=q.strip()
        if best>=.95: break
    return best,h
def mk(t,s,sp,l):
    a=s.generate(t,sid=0,speed=sp); return norm(rs(marge(np.array(a.samples,dtype='float32'),a.sample_rate),a.sample_rate,24000))
if __name__=='__main__':
    ks=sys.argv[1:] or [k for k,(p,t) in V.items() if p=='e' or (p=='n' and len(t)<=22)]
    if os.path.exists(A+'voix_idx2.json'): I.update({k:v for k,v in json.load(open(A+'voix_idx2.json')).items() if '/m_' in v}); B=json.load(open(A+'mots.json'))
    ks=sorted([k for k in ks if k not in B],key=lambda k:(k.split('.')[0] not in('m','L','n'),len(V[k][1])))
    for n,k in enumerate(ks):
        p,t=V[k]; l='en' if p=='e' else 'fr'; best=(-1,)
        w=t.strip(); w=w[0].upper()+w[1:]; v=[w,re.sub(r'\s*[!.]$','.',w)] if len(w)>3 else [w.replace(' !','.'),w]
        for it,(txt,m,sp) in enumerate([(v[1],0,.85),(v[0],0,.85),(v[1],1,.8),(v[1],0,.75),(v[0],1,.9),(v[1],1,.95),('« '+v[1]+' »',0,.85),(v[1].lower(),0,.8)]):
            x=mk(txt,S[l][m],sp,l); q,h=(1,'non réécouté') if (len(t)>15 or k[:2]=='l.') else score(x,t.strip(' .!'),l)
            if q>best[0]: best=(q,h,x,it)
            if q>=.9: break
        if best[0]<.75 and l=='fr':
            for txt in (w,v[1]):
                a=K.generate(txt,sid=30,speed=.88); x=norm(marge(np.array(a.samples,dtype='float32'),24000)); q,h=score(x,t.strip(' .!'),l)
                if q>best[0]+.1: best=(q,h,x,99)
        f=A+'wav/m_'+hashlib.md5((k+t).encode()).hexdigest()[:14]+'.wav'; sf.write(f,best[2],24000); I[k]=f; B[k]=[round(best[0],2),t,best[1],best[3]]
        if n%20==0: json.dump(I,open(A+'voix_idx2.json','w')); json.dump(B,open(A+'mots.json','w'),ensure_ascii=False); print(n,len(ks),flush=True)
    json.dump(I,open(A+'voix_idx2.json','w')); json.dump(B,open(A+'mots.json','w'),ensure_ascii=False); print('FINI',flush=True)
