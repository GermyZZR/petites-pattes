# Assemble le jeu : python3 dev/build.py [numéro de version]
import pathlib,re,sys,hashlib,json
R=pathlib.Path(__file__).resolve().parent; O=R.parent; S=R/'src'
sw=(S/'sw.js').read_text(); 
if len(sys.argv)>1: sw=re.sub(r"petitespattes-v\d+",f"petitespattes-v{sys.argv[1]}",sw); (S/'sw.js').write_text(sw)
VER=re.search(r'petitespattes-(v\d+)',sw)[1]
H=lambda p:hashlib.md5(p.read_bytes()).hexdigest()[:8] if p.exists() else '0'
pk={n:H(O/f'{n}.bin') for n in('voix','sons','images','musique','voix-a','voix-b','voix-e','couv','contes')}; pk['mus']=hashlib.md5(b''.join(p.read_bytes() for p in sorted((O/'mus').glob('*.mp3')))).hexdigest()[:8]
F=['moteur','donnees','donnees2','fetes','persos','decor','ui','jeux-base','jeux1','jeux2','jeux3','jeux4','jeux-ps','jeux-ms','jeux-cp','jeux-cp2','bonus','textes-plus','devinettes','scenes','airs','musique','cherche','contes-textes','contes-temps','contes','contes-pinceaux','contes-1','contes-2','contes-3','contes-4','parents','demarrage']
js=f"window.VERS_PK={json.dumps(pk)};const APP_VER='{VER}';\n"+'\n'.join((S/f'{f}.js').read_text().replace("'use strict';\n",'',1) for f in F if (S/f'{f}.js').exists())
(O/'app.js').write_text("'use strict';\n"+js); (O/'qrcode.min.js').write_text((S/'qrcode.min.js').read_text()); (O/'garde.js').write_text((S/'garde.js').read_text())
(O/'index.html').write_text((S/'index.html').read_text().replace('/*CSS*/',(S/'style.css').read_text()).replace('%V%',VER)); (O/'manifest.json').write_text((S/'manifest.json').read_text())
files=['./','index.html','app.js','garde.js','qrcode.min.js','manifest.json','icone-192.png','icone-512.png']+[f'polices/{p.name}' for p in sorted((O/'polices').glob('*'))]
gros=[f"{n}.bin?v={pk[n]}" for n in('voix','sons','images','musique','couv')]+[f"mus/{p.name}?v={pk['mus']}" for p in sorted((O/'mus').glob('*.mp3'))]
(O/'sw.js').write_text(sw.replace('/*FILES*/',json.dumps(files)).replace('/*GROS*/',json.dumps(gros)).replace('/*PLUS*/',json.dumps([f"{n}.bin?v={pk[n]}" for n in('voix-a','voix-b','voix-e','contes') if pk[n]!='0']))); print(VER,len(js)//1024,'Ko')
