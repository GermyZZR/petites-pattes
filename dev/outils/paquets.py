# Regroupe voix, sons et images en 3 fichiers .bin (index JSON + données), copie musiques et polices.
import json,struct,glob,os,subprocess,sys,hashlib,shutil,pathlib
A='/home/claude/atelier/'; R=pathlib.Path(__file__).resolve().parents[2]
def pack(n,items):
    ix={};b=b''
    parts=[];o=0
    for k,p in items: d=open(p,'rb').read(); ix[k]=[o,len(d)]; parts.append(d); o+=len(d)
    j=json.dumps(ix,separators=(',',':')).encode(); (R/f'{n}.bin').write_bytes(struct.pack('<I',len(j))+j+b''.join(parts)); print(n,len(ix),(R/f'{n}.bin').stat().st_size//1024,'Ko')
pack('images',[(os.path.basename(p)[:-5],p) for p in sorted(glob.glob(A+'webp/*.webp'))])
pack('sons',[(os.path.basename(p)[2:-4],p) for p in sorted(glob.glob(A+'son/s_*.mp3'))])
pack('musique',[(os.path.basename(p)[:-4],p) for p in sorted(glob.glob(A+'instr/*.mp3'))])
(R/'mus').mkdir(exist_ok=True)
for p in glob.glob(A+'son/*.mp3'):
    if not os.path.basename(p).startswith('s_'): shutil.copy(p,R/'mus')
# voix (par défaut) : idx_S = narratrice Anne-Sophie, animaux et anglais (ElevenLabs) ; ce qui n'est pas encore enregistré vient de A.
# voix-a : les anciennes voix, au choix dans les réglages.
def mp3(X,w):
    m=A+'vmp3/'+X+os.path.basename(w)[:-4]+'.mp3'; os.makedirs(A+'vmp3',exist_ok=True)
    if not os.path.exists(m) or os.path.getmtime(m)<os.path.getmtime(w): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1',*(['-ar','32000','-b:a','64k'] if X in 'SG' else ['-ar','24000','-b:a','48k']),'-write_xing','0','-id3v2_version','0',m],check=True)
    return m
V=json.load(open(A+'voix.json')); IA=json.load(open(A+'idx_A.json')); IS=json.load(open(A+'idx_S.json')); RS=json.load(open(A+'rejet_S.json')) if os.path.exists(A+'rejet_S.json') else []
bonS=lambda k: k in IS and k not in RS and IS[k][0]==V[k][1]  # IS[k] = [texte dit, fichier]
# grande fabrique du 29/12/2026 (wavG) : phrases du jeu -> voix ; histoires -> contes ; réponses courtes reprises du vocabulaire (reprises.json)
RG=json.load(open(A+'recu/rejet.json')) if os.path.exists(A+'recu/rejet.json') else []; G={os.path.basename(p)[:-4]:p for p in sorted(glob.glob(A+'wavG/*.wav')) if os.path.basename(p)[:-4] not in RG}
REP=json.load(open(A+'recu/reprises.json')) if os.path.exists(A+'recu/reprises.json') else {}
pack('voix',[(k,mp3('S',IS[k][1]) if bonS(k) else mp3('A',IA[k])) for k in V]+[(k,mp3('G',p)) for k,p in G.items() if not k.startswith('his.') and k not in V])
pack('contes',[(k,mp3('G',p)) for k,p in G.items() if k.startswith('his.') and '.bonnenuit.' not in k]+[(k,mp3('S',IS[m][1])) for k,m in REP.items() if k not in G and '.bonnenuit.' not in k])
pack('voix-a',[(k,mp3('A',IA[k])) for k in V if bonS(k)]);
print('sans Anne-Sophie :',[k for k in V if V[k][0]=='n' and not bonS(k)][:60])
for nom,X in (('voix-b','B'),('voix-e','E')):
    if not os.path.exists(A+f'idx_{X}.json'): continue
    I=json.load(open(A+f'idx_{X}.json')); V=json.load(open(A+'voix.json')); I={k:w for k,w in I.items() if k in V}
    if X!='A' and len(I)<len(V): print(nom,'incomplet',len(I),len(V)); continue
    rj=json.load(open(A+f'rejet_{X}.json')) if os.path.exists(A+f'rejet_{X}.json') else []; I={k:w for k,w in I.items() if k not in rj}  # mots mal dits : la voix de base prend le relais
    os.makedirs(A+'vmp3',exist_ok=True); L=[]; os.makedirs(A+'vmp3',exist_ok=True); L=[]
    for k,w in I.items():
        m=A+'vmp3/'+X+os.path.basename(w)[:-4]+'.mp3'
        if not os.path.exists(m): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-ar','24000','-b:a','48k','-write_xing','0','-id3v2_version','0',m])
        L.append((k,m))
    pack(nom,L)
