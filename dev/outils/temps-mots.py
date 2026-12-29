# mesure dans les enregistrements le moment où chaque mot est dit -> dev/src/contes-temps.js ; à relancer après paquets.py si les voix des histoires changent
import json,struct,subprocess,re,sys,unicodedata,difflib,numpy as np,sherpa_onnx,glob,pathlib
R=pathlib.Path(__file__).resolve().parents[2]; M=glob.glob('/home/claude/atelier/pk/*/')[0]
C=json.loads(re.search(r'const CONTES\s*=\s*(\{.*\})',(R/'dev/src/contes-textes.js').read_text(),re.S)[1]); b=(R/'contes.bin').read_bytes(); L=struct.unpack('<I',b[:4])[0]; ix=json.loads(b[4:4+L])
import os; os.chdir(M) # le modèle cherche ses poids dans le dossier courant
rec=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',joiner=M+'joiner.int8.onnx',tokens=M+'tokens.txt',num_threads=4,model_type='nemo_transducer')
nz=lambda t:re.sub(r'[^a-z0-9]','',''.join(c for c in unicodedata.normalize('NFD',t.lower().replace('œ','oe')) if not unicodedata.combining(c)))
def lit(d): r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-ac','1','-ar','16000','-f','f32le','pipe:1'],input=d,capture_output=True); return np.frombuffer(r.stdout,dtype='float32').copy()
def energie(y): n=160; e=np.array([np.sqrt(np.mean(y[i:i+n]**2)+1e-12) for i in range(0,len(y)-n,n)]); return 20*np.log10(e/e.max())
def mesure(k,t,y):
    dur=len(y)/16000; s=rec.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(4800,'float32'),y,np.zeros(8000,'float32')])); rec.decode_stream(s); r=s.result
    ch=[];tt=[]                                   # lettres reconnues et leur moment
    T=list(r.timestamps)+[dur+.3]
    for i,tk in enumerate(r.tokens):
        z=nz(tk); a=T[i]-.3; e=min(T[i+1]-.3,a+.4)
        for j,c in enumerate(z): ch.append(c); tt.append(a+(e-a)*j/len(z))
    mots=t.split(' '); ref=[];deb=[]
    for m in mots: deb.append(len(ref)); ref+=list(nz(m))
    mp={}
    for a,q,n in difflib.SequenceMatcher(None,ref,ch,autojunk=False).get_matching_blocks():
        for j in range(n): mp[a+j]=tt[q+j]
    E=energie(y); parle=np.where(E>-32)[0]; d0,d1=parle[0]/100,parle[-1]/100+.02
    P=[(-.001,d0)]+sorted(mp.items())+[(len(ref),d1)]; X=[p[0] for p in P]; Y=np.maximum.accumulate([p[1] for p in P])
    W=[float(np.interp(d,X,Y)) for d in deb]
    # un mot qui suit un silence commence exactement à la reprise du son
    sil=[];i=0
    while i<len(E):
        if E[i]<-34:
            j=i
            while j<len(E) and E[j]<-34: j+=1
            if j-i>=12 and j<len(E): sil.append((i/100,j/100))
            i=j
        else: i+=1
    ec=[]
    for a,z in sil:
        if a<=.02: continue
        c=min(range(1,len(W)),key=lambda q:abs(W[q]-z)-(.12 if mots[q-1][-1:] in '.,!?…:' else 0),default=None)
        if c and abs(W[c]-z)<.4: ec.append(W[c]-z); W[c]=z
    W[0]=d0; W=list(np.maximum.accumulate(W)); return W,d1,dur,len(mp)/max(1,len(ref)),ec
if __name__=='__main__':
    O={};bas=[];EC=[];L0=[]
    for id,c in C.items():
        for i,(p,t) in enumerate(c['l']):
            k=f'his.{id}.{i}'
            if k not in ix: continue
            o,l=ix[k]; W,d1,dur,q,ec=mesure(k,t,lit(b[4+L+o:4+L+o+l])); EC+=ec; O.setdefault(id,{})[i]=[round(w/dur*1000) for w in W]+[round(d1/dur*1000)]
            if q<.6: bas.append((k,round(q,2),t[:40]))
            for w,m in zip(W,np.cumsum([0]+[len(x)+1 for x in t.split(' ')])): L0.append(w-m/len(t)*dur)
    J={id:[v.get(i,0) for i in range(len(C[id]['l']))] for id,v in O.items()}
    (R/'dev/src/contes-temps.js').write_text("'use strict';\n/* moment de chaque mot dans la voix, en millièmes de l'enregistrement (généré par outils/temps-mots.py) */\nconst TEMPS_MOTS = "+json.dumps(J,separators=(',',':'))+";\n")
    a=np.abs(L0); print('mots',len(L0),'ancienne estimation : erreur moyenne %.2f s, 1 mot sur 10 au-delà de %.2f s, max %.2f'%(a.mean(),np.percentile(a,90),a.max())); e=np.array(EC); print('contrôle sur silences',len(e),'écart médian %.3f, abs moyen %.3f, 90%% %.3f'%(np.median(e),np.abs(e).mean(),np.percentile(np.abs(e),90))); print('mal reconnues',len(bas),bas[:14])
