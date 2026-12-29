# importe la grande fabrique (recu/mp3) -> wavG (petits animaux rehaussés) + réécoute
import sys,json,subprocess,os,importlib.util; sys.path.insert(0,'/home/claude/petites-pattes/dev/outils')
from ecoute import *; import soundfile as sf
P={'lapin':(1.14,1.04),'ecureuil':(1.32,1.1),'souris':(1.2,1.05),'poussin':(1.36,.96)} # surtout pas de rubberband : son en boîte
sp=importlib.util.spec_from_file_location('tv','/home/claude/petites-pattes/dev/outils/textes-voix.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m); T=[t for t in m.tout() if os.path.exists(A+f'recu/mp3/{t[0]}.mp3')]
n=int(sys.argv[1]); os.makedirs(A+'wavG',exist_ok=True); F=A+f'recu/q{n}.json'; Q=json.load(open(F)) if os.path.exists(F) else {}
if n<2:
  for i,(k,p,t) in enumerate(T):
    if i%2!=n: continue
    f=A+f'wavG/{k}.wav'
    if os.path.exists(f): continue
    a=P.get(p); af=['-af',f'asetrate={int(44100*a[0])},aresample=44100,atempo={a[1]/a[0]:.4f}'] if a else []
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',A+f'recu/mp3/{k}.mp3','-ac','1','-ar','44100',*af,'-f','f32le','pipe:1'],capture_output=True); y=np.frombuffer(r.stdout,dtype='float32').copy(); y=norm(marge(y,44100)); sf.write(f,y,44100)
  print('WAV',n,flush=True)
for i,(k,p,t) in enumerate(T):
    if i%2!=n or k in Q: continue
    y,_=sf.read(A+f'wavG/{k}.wav',dtype='float32'); s,h=0,''
    for s2 in (44100,38800):
        w=rs(y,s2,24000); hh=''; q=np.zeros(6000,dtype='float32')
        for a in range(0,len(w),24000*27): st=R['fr'].create_stream(); st.accept_waveform(24000,np.concatenate([q,w[a:a+24000*27],q])); R['fr'].decode_stream(st); hh+=' '+st.result.text.strip()
        ss=difflib.SequenceMatcher(None,ph(t,'fr'),ph(hh,'fr'),autojunk=False).ratio()
        if ss>s: s,h=ss,hh.strip()
        if s>=.88: break
    Q[k]=[round(s,2),t,h,round(len(y)/44100,2),p]
    if len(Q)%15==0: json.dump(Q,open(F,'w'),ensure_ascii=False)
json.dump(Q,open(F,'w'),ensure_ascii=False); print('FINI',n)
