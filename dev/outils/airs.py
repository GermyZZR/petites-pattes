# Convertit des partitions LilyPond (domaine public) en airs pour « Les chansons » → dev/src/airs.js
# Sources : Wikisource (« Chansons populaires enfantines », « Rondes populaires enfantines »), recueil gvellut/metallophone, airs traditionnels.
import re,json,pathlib
R=pathlib.Path(__file__).resolve().parents[2]; N={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11}; O='cdefgab'
def ly(s,oct0,tonic,dest=60):  # mode relatif ; oct0 = do de référence (60 = c')
    s=re.sub(r'%.*','',s); ref=(oct0//12)*7; o=[]; t=0; d=1; slur=0; tie=0
    for w in s.split():
        if w.startswith('\\') or w in('|',): continue
        lie=slur; m=re.match(r"([a-g])(is|es|s|f)?([',]*)(\d+)?(\.*)",w) if w[0] in O else re.match(r"(r)()()(\d+)?(\.*)",w)
        if not m: raise SystemExit('illisible '+w)
        if m[4]: d=4/int(m[4])*(1.5 if m[5] else 1)
        if m[1]!='r':
            i=O.index(m[1]); p=(ref//7)*7+i
            while p-ref>3: p-=7
            while ref-p>3: p+=7
            p+=7*(m[3].count("'")-m[3].count(',')); ref=p; k=(p//7)*12+N[m[1]]+{'is':1,'s':1,'es':-1,'f':-1}.get(m[2],0)
            if tie: o[-1][1]+=d
            else: o.append([k,d,t,1 if lie else 0])
            tie='~' in w
        if '(' in w: slur=1
        if ')' in w: slur=0
        t+=d
    q=[x[0]-tonic for x in o]; return [[x[0]-tonic+dest,x[1],x[2],x[3]] for x in o],t
def syl(p):  # « mots cou-pés / ligne » → [(syllabe, fin de mot, fin de ligne)]
    L=[]
    for li in p.split('/'):
        for w in li.split():
            if not re.search(r'\w',w): L[-1][0]+='\u00a0'+w; continue
            q=w.split('-'); L+= [[x,0,0] for x in q]; L[-1][1]=1
        L[-1][2]=1
    return L
CH={'C':(0,4,7),'G':(7,11,2),'F':(5,9,0),'Dm':(2,5,9),'Am':(9,0,4),'E':(4,8,11)}
def harm(n,m,o,mineur=0):
    fin=max(x[2]+x[1] for x in n); b=o; H=[]
    while b<fin-.01:
        best=None
        for c in (('Am','E','Dm','C') if mineur else ('C','G','F','Dm')):
            sc={'C':.25+(.8 if b==o else 0),'G':.12,'F':.05,'Dm':0,'Am':.3,'E':.1}[c]
            for k,d,t,_ in n:
                a=max(0,min(t+d,b+m)-max(t,b))
                if a>0: sc+=a*(1 if k%12 in CH[c] else -.8)*(1.5 if abs(t-b)<.01 else 1)
            if b+m>=fin-.01: sc+= 5 if c==('Am' if mineur else 'C') else 0
            if best is None or sc>best[0]: best=(sc,c)
        H.append([round(b,3),best[1]]); b+=m
    return H
A={}
def air(id,nom,im,bpm,m,o,notes,oc,ton,dest=60,par=None,cat='',mineur=0):
    n,L=ly(notes,oc,ton,dest); s=None
    if par is not None:
        S=syl(par); c=[x for x in n if not x[3]]
        if len(S)!=len(c): raise SystemExit(f'{id} : {len(S)} syllabes pour {len(c)} notes')
        it=iter(S); s=[next(it) if not x[3] else 0 for x in n]
    ks=sorted({x[0] for x in n}); b=[k for k in ks if k%12 not in(0,2,4,5,7,9,11)]
    A[id]=dict(nom=nom,im=im,bpm=bpm,n=[[x[0],round(x[1],3),round(x[2],3)] for x in n],h=harm(n,m,o,mineur),p=s,cat=cat)
    print(f'{id:10} {len(n):3} notes, {len(ks)} touches {ks[0]}–{ks[-1]}',('altérées '+str(b)) if b else '',' '.join(c for _,c in A[id]['h'])[:70])
# --- recueil pour métallophone
air('claire','À la claire fontaine','h_goutte',92,4,0,"c4 c8 e e d e d c4 c8 e e d e4 e4 e8 d c e g e g4 g8 e c e d4 c4 c8 e e d16 c e8 c e4 e8 d16 c e8 d c4",60,60,par="À la clai-re fon-tai-ne, / m'en al-lant pro-me-ner, / j'ai trou-vé l'eau si bel-le / que je m'y suis bai-gné. / Il y'a long-temps que je t'ai-me, / ja-mais je ne t'ou-blie-rai")
air('moules','À la pêche aux moules','crabe',112,2,0,"c8 e c e g16 g g g g8 g8 a a a c g g g4 f8 f f g e16 e e e e8 e d d d e c e g4 f8 f f g e16 e e e e8 e d d d e c c c4",60,60)
air('alphabet','L’alphabet','livre',104,2,0,"c, c g' g a a g2 f4 f e e d8 d d d c2 g'4 g f2 e4 e d2 g8 g g4 f2 e4 e d2 c4 c g' g a a g2 f4 f e e d d c2",72,60,par="A B C D E F G / H I J K L M N O P / Q R S T U V / dou-ble-vé X i-grec Z / Vingt-six let-tres, les voi-là ! / Chan-te-les a-vec Fi-lou !")
air('dagobert','Le bon roi Dagobert','couronne',108,3,.5,"e8 e4 d8 d4 c8 c4. d e8 f e d c d c4. r8 c d e4 e8 e f g d4 d8 d c d e4 e8 e f g d4 d8 d4 e8 e4 d8 d4 c8 c4. d e8 f e d c d c4.",60,60,par="Le bon roi Da-go-bert / a mis sa cu-lotte à l'en-vers. / Le grand saint É-loi / lui dit : Ô mon roi, / Vo-tre Ma-jes-té / est mal cu-lot-tée. / C'est vrai, lui dit le roi, / je vais la re-mettre à l'en-droit !")
air('capucine','Dansons la capucine','fleur',116,2,0,"d4 e8 e a a fs fs d4 e8 e a a fs4 d e8 e a a fs fs d4 e8 e a a d,4",60,62,par="Dan-sons la ca-pu-ci-ne, / y'a pas de pain chez nous, / y'en a chez la voi-si-ne, / mais ce n'est pas pour nous !")
air('furet','Il court, il court, le furet','renard',120,2,2,"r8 g c d e4 d8 d a4 c8 b a g a b c8 g8 c d e4 d8 d a4 c8 b a g a b c r c b a g a b c4 c8 b a g a b c4 c8 b a g a b c4 c8 b a g a b c4",72,72,par="Il court, il court, le fu-ret, / le fu-ret du bois, Mes-dames, / il court, il court, le fu-ret, / le fu-ret du bois jo-li. / Il est pas-sé par i-ci, / il re-pas-se-ra par là, / le fu-ret du bois, Mes-dames, / le fu-ret du bois jo-li.")
air('loup','Promenons-nous dans les bois','loup',112,2,0,"f8 f f4 g8 g c,4 f8 f f f g g c,4 f8 f f4 g a g8 f g4 c f, f8 f f4 g a g8 f g4 c f,",60,65,par="Prom'-nons-nous dans les bois / pen-dant que le loup n'y'est pas. / Si le loup y'é-tait, / il nous man-ge-rait. / Mais comme il n'y'est pas, / il nous mang'-ra pas !")
air('rosine','Bonjour, belle Rosine','h_fleurp',108,3,0,"g4. bf af8 g f g4 ef8 g4. bf af8 g f ef4 r8 g4. bf af8 g f g4 ef8 g4. bf af8 g f ef4 r8 bf' af g bf af g c c c bf4. c8 d ef bf4 bf8 af g f g4 ef8 bf' af g bf af g c c c bf4. c8 d ef bf4 bf8 af g f ef4",72,63,60)
# --- Wikisource
air('michel','La mère Michel','chat',100,2,.25,"e16 a8. a16 a8. a16 gis8. fis16 gis8. e16 a4 a c( b8.)( c16) d8. d16 c8. b16 c8 c16 b c8. a16 c8( b) a( gis) a4. r16 a d8. d16 d8. d16 d4. r16 d e8. e16 d8. c16 b4. r16 c d8. d16 c8. b16 c8. b16 c8. a16 c8( b) a( gis) a4.",60,69,69,mineur=1)
MA="d8 b'4 b8 b4 a8 c4. b8 c b a a a a g a b4. g4 d8 b'4 b8 b4 a8 c4. b4 d8 b4 g8 a4 fis8 g4."
air('malbrough','Malbrough s’en va-t-en guerre','cheval',108,3,.5,MA,60,67,par="Mal-brough s'en va t'en guer-re, / mi-ron-ton, mi-ron-ton, mi-ron-tai-ne, / Mal-brough s'en va t'en guer-re, / ne sait quand re-vien-dra.")
air('marion','Ainsi font, font, font','poupee',104,2,1,"g8 b d4 e d g,8 g a c b a b g g b d4 e d g,8 g a c b a g4",72,67,par="Ain-si font, font, font, / les pe-ti-tes ma-rion-net-tes. / Ain-si font, font, font, / trois p'tits tours et puis s'en vont.")
air('cadet','Cadet Rousselle','maison',112,3,1.5,"g8 a b c4 c8 c4 e8 c4. d8 d d d4 c8 b4 a8 g4 r8 g a b c4 c8 c4 e8 c4. d8 d d d4 c8 b4 a8 g4 r8 d' d d d4 e8 f4 e8 e4 d8 d d d d4 e8 f4 e8 e4 d8 c4. c c8 b a g4. c8 b c d4 d8 c4 b8 c4",72,72,60,par="Ca-det Rous-selle a trois mai-sons, / Ca-det Rous-selle a trois mai-sons / qui n'ont ni pou-tres ni che-vrons, / qui n'ont ni pou-tres ni che-vrons. / C'est pour lo-ger les hi-ron-del-les ; / que di-rez-vous d'Ca-det Rous-sel-le ? / Ah ! ah ! ah ! mais vrai-ment, / Ca-det Rous-selle est bon en-fant.")
air('poule','Une poule sur un mur','h_poule',104,2,0,"c8 c c4 g a8 a g4 c8 c c4 g a8 a g4 c8 d e4 d8 d g,4 c8 b16( c) a8 d c b c4",72,72,60,par="U-ne pou-le sur un mur, / qui pi-co-tait du pain dur, / pi-co-ti, pi-co-ta, / lèv' la queue et puis s'en va !")
A['poule']['h']=[[0,'C'],[5,'C'],[10,'C'],[12,'G'],[14,'F'],[16,'C']]
air('bergere','Il était une bergère','mouton',112,3,.5,"f8 bes4 c8 d4 c8 bes4. f4 f8 g4 g8 f f f g4 g8 f4 f8 bes4 c8 d4 c8 bes4. f4 f'8 d4 bes8 c4 a8 bes4 bes8 bes4 f'8 d4 bes8 c4 a8 bes4.",60,70,par="Il é-tait un' ber-gè-re, / et ron, ron, ron, pe-tit pa-ta-pon ; / il é-tait un' ber-gè-re, / qui gar-dait ses mou-tons, ron, ron, / qui gar-dait ses mou-tons.")
air('dodo','Dodo, l’enfant do','bebe',76,2,0,"a4 g a8 a g4 a8 b c b a b g4 a g a8 a g4 a8 b c b a b g4 a8 a g b a4 g a8 a g b a4 g a8 a g g16 g d8 d g4 a8 a g g16 g fis8 fis g4 a4 g a8 a16 b a8 d, a'4 g a8 a16 b g4",72,67,par="Do-do, l'en-fant do, / l'en-fant dor-mi-ra tan-tôt. / Do-do, l'en-fant do, / l'en-fant dor-mi-ra tan-tôt. / U-ne pou-le blan-che / est là dans la gran-ge, / qui va faire un pe-tit co-co / pour l'en-fant qui va fair' do-do. / Do-do, dors ma pou-let-te, / do-do, dors mon pou-lot.")
air('navire','Il était un petit navire','bateau',96,3,1.5,"b8 b b d,4 b' c8 b b( a) a a a a d,4 a' b8 a a( g) g b b b b r b r b d c b a a a a a r a r a c b a g d g b d4",72,67,par="Il é-tait un pe-tit na-vi-re, / il é-tait un pe-tit na-vi-re, / qui n'a-vait ja, ja, ja-mais na-vi-gué, / qui n'a-vait ja, ja, ja-mais na-vi-gué. / O-hé ! o-hé !")
air('colas','Fais dodo, Colas','lune',84,3,1.5,"r4 r8 b4 a8 g fis g a g a b4 g8 b4 a8 g fis g a b a g4 r8 b4 a8 g fis g a g a b4 g8 b4 a8 g8 fis g a b a g4.",72,67,par="Fais do-do, Co-lin, mon pe-tit frè-re, / fais do-do, tu l'au-ras, du lo-lo. / Fais do-do, Co-lin, mon pe-tit frè-re, / fais do-do, tu l'au-ras, du lo-lo.")
air('bois','Nous n’irons plus au bois','arbre',112,2,1.5,"f8 a bes c4 d c8 bes a c bes4 a8( g) f f a bes c4 d c8 bes a c bes4 a8( g) f4. r8 f8. f16 f8 g f4 c f8. f16 f8 g f4 c c' a c a bes8 a bes g f e f4",60,65,par="Nous n'i-rons plus au bois, / les lau-riers sont cou-pés, / la bel-le que voi-là, / la fai-rons-nous dan-ser ? / En-trez dans la dan-se, / vo-yez comme on dan-se, / sau-tez, dan-sez, / em-bras-sez qui vous vou-drez !")
air('choux','Savez-vous planter les choux','salade',120,3,1.5,"f4 a8 c4 f8 c4 a8 f4. e4 f8 g4 g8 f4 g8 a4 f8 f4 a8 c4 f8 c4 a8 f4. e4 f8 g4 bes8 a4 g8 f4.",60,65,par="Sa-vez-vous plan-ter les choux, / à la mo-de, à la mo-de, / sa-vez-vous plan-ter les choux, / à la mo-de de chez nous ?")
air('chateau','Ah ! mon beau château','chateau',112,2,1,"d8 d g4 b d c8 b c a g fis g g d d g4 b d c8 b c a g fis g r b b g4 b a g8 fis e d e fis g g b b g4 b a g8 fis e d e fis g4",60,67,par="Ah ! mon beau châ-teau, / ma tant' ti-re, li-re, li-re, / ah ! mon beau châ-teau, / ma tant' ti-re, li-re, lo. / Le nôtre est plus beau, / ma tant' ti-re, li-re, li-re, / le nôtre est plus beau, / ma tant' ti-re, li-re, lo.")
air('meunier','Meunier, tu dors','pain',126,3,1,"a4 a2 c4 f,2 e8 f g2 f8 g a4 f a a2 c4 f,2 e8 f g2 f8 g f2.",72,65,par="Meu-nier, tu dors, / ton mou-lin va trop vi-te ; / meu-nier, tu dors, / ton mou-lin va trop fort !")
air('marguerite','Où est la Marguerite ?','fleur',112,2,.5,"f8 bes bes bes c bes4. c8 d c bes a g4. f8 bes bes bes c bes4. c8 d c g a bes4.",60,70,par="Où est la mar-gue-rite ? / Ô gué, ô gué, ô gué ! / Où est la mar-gue-rite ? / Ô gué, franc ca-va-lier !")
# --- airs traditionnels d'ailleurs, pour chanter en anglais
air('mary','Mary had a little lamb','mouton',116,4,0,"e4 d c d e e e2 d4 d d2 e4 g g2 e4 d c d e e e e d d e d c1",60,60,par="Ma-ry had a lit-tle lamb, / lit-tle lamb, lit-tle lamb, / Ma-ry had a lit-tle lamb, / its fleece was white as snow.",cat='en')
air('ferme','Old MacDonald had a farm','vache',120,4,0,"c4 c c g a a g2 e'4 e d d c2. g4 c c c g a a g2 e'4 e d d c2. g8 g c4 c c g8 g c4 c c2 c8 c c4 c8 c c4 c8 c c c c4 c c c c g a a g2 e'4 e d d c1",60,60,par="Old Mac-Do-nald had a farm, / E I E I O ! / And on his farm he had a cow, / E I E I O ! / With a moo moo here, / and a moo moo there, / here a moo, there a moo, / ev-'ry-where a moo moo ! / Old Mac-Do-nald had a farm, / E I E I O !",cat='en')
air('londres','London Bridge is falling down','chateau',112,4,0,"g4. a8 g4 f e f g2 d4 e f2 e4 f g2 g4. a8 g4 f e f g2 d2 g e4 c2.",60,60,72,par="Lon-don Bridge is fall-ing down, / fall-ing down, fall-ing down, / Lon-don Bridge is fall-ing down, / my fair la-dy !",cat='en')
air('row','Row, row, row your boat','bateau',100,3,0,"c4. c c4 d8 e4. e4 d8 e4 f8 g2. c8 c c g g g e e e c c c g'4 f8 e4 d8 c2.",60,60,par="Row, row, row your boat, / gent-ly down the stream, / mer-ri-ly, mer-ri-ly, mer-ri-ly, mer-ri-ly, / life is but a dream !",cat='en')
air('gypsy','L’araignée Gypsy','f_araignee',104,3,.5,"g8 c4 c8 c4 d8 e4. e4 e8 d4 c8 d4 e8 c2. e4. e4 f8 g4. g f4 e8 f4 g8 e2. c4. c4 d8 e4. e d4 c8 d4 e8 c4. g4 g8 c4 c8 c4 d8 e4. e4 e8 d4 c8 d4 e8 c2.",60,60)
air('douce','Douce nuit','etoile',84,3,0,"g4. a8 g4 e2. g4. a8 g4 e2. d'2 d4 b2. c2 c4 g2. a2 a4 c4. b8 a4 g4. a8 g4 e2. a2 a4 c4. b8 a4 g4. a8 g4 e2. d'2 d4 f4. d8 b4 c2. e c4 g e g4. f8 d4 c2.",60,60,72,cat='noel')
air('alouette','Alouette, gentille alouette','perroquet',112,4,0,"c4. d8 e4 e d8 c d e c4 g c4. d8 e4 e d8 c d e c2 c4. d8 e4 e d8 c d e c4 g c4. d8 e4 e d8 c d e c2",60,60,par="A-lou-et-te, / gen-tille a-lou-et-te, / a-lou-et-te, / je te plu-me-rai. / A-lou-et-te, / gen-tille a-lou-et-te, / a-lou-et-te, / je te plu-me-rai !")
(R/'dev/src/airs.js').write_text("'use strict';\n/* Airs du domaine public, fabriqués par dev/outils/airs.py : ne pas modifier à la main */\nconst AIRS2 = "+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
