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
(R/'mus').mkdir(exist_ok=True)
for p in glob.glob(A+'son/*.mp3'):
    if not os.path.basename(p).startswith('s_'): shutil.copy(p,R/'mus')
if os.path.exists(A+'voix_idx.json'):
    I=json.load(open(A+'voix_idx.json')); os.makedirs(A+'vmp3',exist_ok=True); L=[]
    for k,w in I.items():
        m=A+'vmp3/'+os.path.basename(w)[:-4]+'.mp3'
        if not os.path.exists(m): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-ar','24000','-b:a','48k','-write_xing','0','-id3v2_version','0',m])
        L.append((k,m))
    pack('voix',L)
