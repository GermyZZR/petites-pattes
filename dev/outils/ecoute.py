# Réécoute d'un mot par reconnaissance vocale, comparaison phonétique (0 à 1).
import re,os,difflib,numpy as np,sherpa_onnx,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path()); os.environ['ESPEAK_DATA_PATH']=espeakng_loader.get_data_path()
try: EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
except Exception: pass
from phonemizer.backend import EspeakBackend
A='/home/claude/atelier/'; BK={l:EspeakBackend(c,with_stress=False,language_switch='remove-flags') for l,c in (('fr','fr-fr'),('en','en-gb'))}
def ph(t,l): return re.sub(r'[\sː.,!?-]','',BK[l].phonemize([t.lower()],strip=True)[0]).replace('œ̃','ɛ̃').replace('ɔ̃','õ').replace('ɑ̃','ã')
W=A+'sherpa-onnx-whisper-small'
R={l:sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W+'/small-encoder.int8.onnx',decoder=W+'/small-decoder.int8.onnx',tokens=W+'/small-tokens.txt',language=l,num_threads=1) for l in('fr','en')}
rs=lambda x,a,b: np.interp(np.arange(0,len(x)-1,a/b),np.arange(len(x)),x).astype('float32')
def marge(x,sr): e=np.abs(x); i=np.where(e>.02*e.max())[0]; x=x[max(0,i[0]-int(.07*sr)):min(len(x),i[-1]+int(.12*sr))].copy(); f=int(.01*sr); x[:f]*=np.linspace(0,1,f); f=int(.05*sr); x[-f:]*=np.linspace(1,0,f); return x
def norm(x): r=np.sqrt(np.mean(x[np.abs(x)>.02*np.abs(x).max()]**2)); x=x*.13/r; return np.tanh(x*1.1)/1.1 if np.abs(x).max()>.9 else x
def score(x,sr,t,l,ctx):
    x=rs(x,sr,24000); z=np.zeros(9600,dtype='float32'); best=0; h=''
    for c in ([z,ctx,z,x,z],[z,x,z,x,z]):
        s=R[l].create_stream(); s.accept_waveform(24000,np.concatenate(c).astype('float32')); R[l].decode_stream(s); r=s.result.text.strip(); r2=re.split(r'(?i)suivant|the word',r)[-1].strip(' .:!,«»"') or r; p=ph(t,l)
        for q in [r2]+re.split(r'[.,!?]\s*',r2):
            if q.strip():
                v=difflib.SequenceMatcher(None,p,ph(q,l)).ratio()
                if v>best: best=v;h=q.strip()
        if best>=.9: break
    return best,h
