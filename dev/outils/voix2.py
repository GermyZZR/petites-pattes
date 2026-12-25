# Voix Supertonic 3 (Supertone, licence MIT) : dix voix, 44,1 kHz.
import sherpa_onnx as so, numpy as np
A='/home/claude/atelier/'; D=A+'sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
def charge(): return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(D+'duration_predictor.int8.onnx',D+'text_encoder.int8.onnx',D+'vector_estimator.int8.onnx',D+'vocoder.int8.onnx',D+'tts.json',D+'unicode_indexer.bin',D+'voice.bin'),num_threads=1)))
def dit(t,texte,sid,lang='fr',speed=1.0,steps=16):
    g=so.GenerationConfig(); g.sid=sid; g.speed=speed; g.num_steps=steps; g.extra={'lang':lang}
    a=t.generate(texte,g); return np.array(a.samples,dtype='float32'),a.sample_rate
def f0(x,sr):
    r=[]; n=int(.04*sr)
    for i in range(0,len(x)-n,n):
        w=x[i:i+n]; 
        if np.sqrt((w**2).mean())<.04*np.abs(x).max()*2: continue
        c=np.correlate(w-w.mean(),w-w.mean(),'full')[n-1:]; a,b=int(sr/420),int(sr/75); k=a+np.argmax(c[a:b])
        if c[k]>.5*c[0]: r.append(sr/k)
    return (round(np.median(r)),round(np.std(r))) if r else (0,0)
