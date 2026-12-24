# Réécoute chaque phrase avec un modèle de reconnaissance vocale et signale celles qui sont mal comprises.
import sherpa_onnx,soundfile as sf,numpy as np,json,difflib,re,unicodedata,sys
A='/home/claude/atelier/'; W=A+'sherpa-onnx-whisper-small'
R={l:sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W+'/small-encoder.int8.onnx',decoder=W+'/small-decoder.int8.onnx',tokens=W+'/small-tokens.txt',language=l,num_threads=2) for l in('fr','en')}
V=json.load(open(A+'voix.json')); I=json.load(open(A+'voix_idx.json')); K=sys.argv[1:] or list(V)
NB={'zero':0,'un':1,'deux':2,'trois':3,'quatre':4,'cinq':5,'six':6,'sept':7,'huit':8,'neuf':9,'dix':10}
n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower().replace('œ','oe')).encode('ascii','ignore').decode())
o={}
for i,k in enumerate(K):
    p,t=V[k]; x,sr=sf.read(I[k],dtype='float32'); L=len(x)/sr; s=R['en' if p=='e' else 'fr'].create_stream(); s.accept_waveform(sr,np.concatenate([np.zeros(sr//3),x,np.zeros(sr//2)]).astype('float32')); R['en' if p=='e' else 'fr'].decode_stream(s); r=s.result.text.strip(); q=difflib.SequenceMatcher(None,n(t),n(r)).ratio(); o[k]=[round(q,2),t,r,round(L,2)]
    if i%50==0: json.dump(o,open(A+'verif.json','w'),ensure_ascii=False); print(i,flush=True)
json.dump(o,open(A+'verif.json','w'),ensure_ascii=False); print('FINI')
