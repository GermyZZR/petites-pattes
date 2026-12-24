# Convertit les illustrations Fluent Emoji 3D (Microsoft, licence MIT) en webp légers.
import json,glob,os
from PIL import Image
A='/home/claude/atelier/'; os.makedirs(A+'webp',exist_ok=True); I=json.load(open(A+'img.json')); miss=[]
for k,n in I.items():
    c=[p for p in glob.glob(f'{A}dl/fluentui-emoji/assets/{glob.escape(n)}/**/*.png',recursive=True)]
    if not c: miss.append(n); continue
    c.sort(key=lambda p:('Default' not in p and '/3D/' not in p, len(p))); p=[x for x in c if 'default' in x.lower()] or c
    im=Image.open(p[0]).convert('RGBA'); im.resize((200,200),Image.LANCZOS).save(f'{A}webp/{k}.webp',quality=82,method=6)
print(len(I),'manque',miss)
names=list(I); W=16; sh=Image.new('RGB',(W*90,(len(names)//W+1)*90),(250,240,220))
for i,k in enumerate(names):
    if os.path.exists(f'{A}webp/{k}.webp'): t=Image.open(f'{A}webp/{k}.webp').resize((84,84)); sh.paste(t,(i%W*90+3,i//W*90+3),t)
sh.save(A+'planche.png')
