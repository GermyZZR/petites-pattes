# Fabrique les voix (Kokoro, licence Apache 2.0) : 1 fichier wav par phrase, mis en cache.
import sherpa_onnx, soundfile as sf, numpy as np, json, hashlib, os, sys, contextlib
A='/home/claude/atelier/'; K=A+'kokoro-multi-lang-v1_0'; OUT=A+'wav/'; os.makedirs(OUT,exist_ok=True)
def mk(lang): return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=K+'/model.onnx',voices=K+'/voices.bin',tokens=K+'/tokens.txt',data_dir=K+'/espeak-ng-data',dict_dir=K+'/dict',lexicon='',lang=lang),num_threads=2),max_num_sentences=20))
PITCH={'n':1.03,'e':1.04,'renard':1.13,'ecureuil':1.22,'lapin':1.17,'herisson':1.07,'grenouille':1.15,'souris':1.28,'ours':.83,'husky':.95,'chouette':.92,'chat':1.12}
def key(p,t,sp): return hashlib.md5(f'{p}|{t}|{sp}'.encode()).hexdigest()[:16]
def trim(x,sr):
    e=np.abs(x); th=.012*e.max(); i=np.where(e>th)[0]; a=max(0,i[0]-int(.03*sr)); b=min(len(x),i[-1]+int(.09*sr)); x=x[a:b].copy()
    f=int(.008*sr); x[:f]*=np.linspace(0,1,f); f=int(.05*sr); x[-f:]*=np.linspace(1,0,f); return x
def coupe(x,sr):  # morceau central d'une phrase « Écoute bien. MOT. Voilà. »
    h=int(.01*sr); e=np.array([np.sqrt(np.mean(x[i:i+h]**2)) for i in range(0,len(x)-h,h)]); on=e>.018*e.max()/ .35*.35; seg=[]; a=None; q=0
    for i,o in enumerate(on):
        if o:
            if a is None: a=i
            b=i; q=0
        elif a is not None:
            q+=1
            if q>=GAP: seg.append((a,b)); a=None
    if a is not None: seg.append((a,b))
    return [s for s in seg if s[1]-s[0]>=4],h
GAP=13
def mot(tts,p,t,sp):
    global GAP
    r=PITCH[p]; en=p=='e'; w=t.strip().rstrip('.!…').strip()
    for pre,post in ((('Listen.','Thank you.') if en else ('Écoute bien.','Voilà.')),(('Look at this.','Very good.') if en else ('Regarde.','Merci beaucoup.')),(('And now.','Okay.') if en else ('Et maintenant.','Très bien.'))):
        a=tts.generate(f"{pre} {w}{t.strip()[-1] if t.strip()[-1] in '.!' else '.'} {post}",sid=21 if en else 30,speed=sp/r); x=np.array(a.samples,dtype='float32')
        for GAP in (13,16,10,20,8):
            s,h=coupe(x,a.sample_rate)
            if len(s)==3: i,j=s[1]; return x[max(0,i*h-int(.02*a.sample_rate)):(j+1)*h+int(.05*a.sample_rate)],a.sample_rate
    return None
def synth(tts,p,t,sp=None):
    if sp is None: sp=.86 if len(t)<16 else .93
    court=len(t)<=22 and p in('n','e'); fn=OUT+key(p,t,('d' if court else '')+str(sp) if court else sp)+'.wav'
    if os.path.exists(fn): return fn
    r=PITCH[p]; x=None
    if court:
        m=mot(tts,p,t,sp)
        if m: x,sr=m
        else: print('NON DECOUPE',t,flush=True)
    if x is None: a=tts.generate(t,sid=21 if p=='e' else 30,speed=sp/r); x=np.array(a.samples,dtype='float32'); sr=a.sample_rate
    x=np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x); x=trim(x,sr)
    rms=np.sqrt(np.mean(x[np.abs(x)>.02*np.abs(x).max()]**2)); x*=.13/rms; m=np.abs(x).max(); x=np.tanh(x*1.1)/1.1 if m>.9 else x
    sf.write(fn,x,sr); return fn
if __name__=='__main__':
    V=json.load(open(A+'voix.json')); over=json.load(open(A+'over.json')) if os.path.exists(A+'over.json') else {}
    fr=mk('fr'); en=mk('en'); idx={}
    for i,(k,(p,t)) in enumerate(V.items()):
        o=over.get(k,{}); t2=o.get('t',t)
        idx[k]=synth(en if p in('e',) else fr,p,t2,o.get('sp'))
        if i%50==0: print(i,k,flush=True)
    json.dump(idx,open(A+'voix_idx.json','w')); print('FINI',len(idx))
