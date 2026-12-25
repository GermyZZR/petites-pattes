'use strict';
/* ===== Petite section, moyenne section et CP : histoires, jeux, textes parlés ===== */
Object.assign(IMG2, { b_botte: 'Hiking boot', b_casq: 'Billed cap', b_lunsol: 'Sunglasses', n_miel: 'Honey pot', n_os: 'Bone', n_herbe: 'Herb', n_bambou: 'Tanabata tree', n_noix: 'Peanuts', n_lait: 'Glass of milk', n_ver: 'Worm', w_vent: 'Wind face', w_neige: 'Snowflake', w_orage: 'Cloud with lightning', v_plante: 'Potted plant', o_boite: 'Package', o_de: 'Game die', o_chaise: 'Chair', o_tambourin: 'Long drum', o_cloche: 'Bell', o_toit: 'Hut', o_reveil: 'Alarm clock', o_tasse: 'Hot beverage', o_velo: 'Bicycle', o_bougie: 'Candle', o_perle: 'Oyster' });
const CLS = {
  ps: { n: 'Petite section', lead: 'poussin', coll: 'plume', colls: 'plumes', chap: [
    { id: 'ferme', nom: 'La ferme', jeux: ['ps_cris', 'ps_repas', 'ps_ombres', 'ps_pareil'], bonus: 'ballons' },
    { id: 'clairiere', nom: 'Le petit bois', jeux: ['ps_taille', 'ps_couleurs', 'ps_ou', 'ps_formes'], bonus: 'coucou' },
    { id: 'verger', nom: 'Le jardin', jeux: ['ps_compte', 'ps_tour', 'ps_pluie', 'ps_quijoue'], bonus: 'gourmandises' },
    { id: 'plage', nom: 'La plage', jeux: ['ps_habille', 'ps_puzzle', 'ps_train', 'ps_hello'], bonus: 'dessin' },
    { id: 'nuit', nom: 'La colline du soir', jeux: ['ps_jour', 'ps_dodo', 'ps_doigts', 'ps_emotions'], bonus: 'feux' }] },
  ms: { n: 'Moyenne section', lead: 'grenouille', coll: 'goutte', colls: 'gouttes de couleur', chap: [
    { id: 'etang', nom: 'Le grand étang', jeux: ['ms_peche', 'ms_syllabes', 'ms_formes', 'ms_lettres'], bonus: 'coucou' },
    { id: 'jungle', nom: 'La jungle', jeux: ['ms_chenille', 'ms_intrus', 'ms_labyrinthe', 'ms_des'], bonus: 'ballons' },
    { id: 'plage', nom: 'Le bord de mer', jeux: ['ms_long', 'ms_balance', 'ms_vagues', 'ms_numbers'], bonus: 'gourmandises' },
    { id: 'montagne', nom: 'La montagne bleue', jeux: ['ms_partage', 'ms_solides', 'ms_piste', 'ms_mange'], bonus: 'luge' },
    { id: 'nuages', nom: 'Le pays des nuages', jeux: ['ms_chiffres', 'ms_meteo', 'ms_coloriage', 'ms_grave'], bonus: 'xylo' }] },
  gs: { n: 'Grande section', lead: 'renard', coll: 'luciole', colls: 'lucioles', chap: CHAPITRES },
  cp: { n: 'CP', lead: 'souris', coll: 'page', colls: 'pages', chap: [
    { id: 'village', nom: "La rue de l'école", jeux: ['cp_syllabes', 'cp_sons', 'cp_lis', 'cp_dictee'], bonus: 'ballons' },
    { id: 'jungle', nom: 'La forêt des lianes', jeux: ['cp_dizaines', 'cp_compare', 'cp_suite', 'cp_addition'], bonus: 'gourmandises' },
    { id: 'montagne', nom: 'Le mont Brrr', jeux: ['cp_soustraction', 'cp_doubles', 'cp_regle', 'cp_heure'], bonus: 'luge' },
    { id: 'ferme', nom: 'La grande ferme', jeux: ['cp_monnaie', 'cp_probleme', 'cp_unune', 'cp_vivant'], bonus: 'gateau' },
    { id: 'nuages', nom: 'La ville des nuages', jeux: ['cp_phrase', 'cp_ordre', 'cp_alpha', 'cp_accord'], bonus: 'dessin' },
    { id: 'chateau', nom: 'Le château du Grand Livre', jeux: ['cp_eclair', 'cp_solides', 'cp_ecris', 'cp_english'], bonus: 'xylo' }] },
};
Object.assign(JEUX, {
  ps_cris: ['Qui a crié ?', 'mo', 'Reconnaître les animaux et leurs cris', 'lapin', "Écoute ! J'entends un animal. Tu sais qui c'est ?", 'vache'],
  ps_repas: ['Le repas des lapins', 'ma', 'Distribuer un pour un, constituer une petite collection', 'lapin', "Mes petits lapins ont très faim. Tu leur donnes des carottes ?", 'carotte'],
  ps_ombres: ['Les ombres', 'mo', 'Observer et associer une image à sa silhouette', 'husky', "Oh, des ombres ! À qui sont-elles ?", 'cochon'],
  ps_pareil: ['Le jumeau', 'fr', 'Discriminer : trouver la même image, apprendre des mots', 'souris', "Regarde bien mon image. Tu trouves la même ?", 'fleur'],
  ps_taille: ['Grand et petit', 'ma', 'Comparer des tailles', 'ours', "Il y a des grands ours, et des petits ours. Tu les vois ?", null],
  ps_couleurs: ['Les paniers de couleurs', 'ar', 'Reconnaître et trier les couleurs', 'ecureuil', "Les papillons rentrent à la maison. Chacun sa couleur !", null],
  ps_ou: ['Cache-cache', 'mo', "Se repérer : sur, sous, dans, à côté", 'ours', "On joue à cache-cache ? Le lapin s'est caché !", 'o_boite'],
  ps_formes: ['La boîte à formes', 'ma', 'Trier et encastrer des formes', 'herisson', "Mes formes sont tombées de la boîte. On les remet ?", null],
  ps_compte: ['Un, deux, trois', 'ma', "Dénombrer jusqu'à 3, voire 4", 'lapin', "Un, deux, trois ! Tu sais compter mes canards ?", 'canard'],
  ps_tour: ['La tour de cubes', 'ma', 'Ranger du plus grand au plus petit', 'ours', "Je construis une très haute tour. D'abord, le plus gros cube !", null],
  ps_pluie: ['Les petits traits', 'fr', 'Tracer des traits et des ronds', 'grenouille', "Plic, ploc ! Suis la goutte avec ton doigt.", 'h_goutte'],
  ps_quijoue: ['Qui joue ?', 'ar', 'Reconnaître le son des instruments', 'chat', "Chut ! Tu entends la musique ? Quel instrument joue ?", 'tambour'],
  ps_habille: ["Filou s'habille", 'mo', 'Nommer les vêtements et les parties du corps', 'renard', "Brr ! Je veux sortir. Tu m'aides à m'habiller ?", 'echarpe'],
  ps_puzzle: ['Le puzzle', 'mo', 'Reconstituer une image', 'souris', "Ma jolie photo est en morceaux. On la répare ?", 'puzzle'],
  ps_train: ['Le train des couleurs', 'ma', 'Reproduire et compléter un motif simple', 'herisson', "Rouge, bleu, rouge, bleu. Et après ?", 'train'],
  ps_hello: ['Hello toys!', 'en', "Premier éveil à l'anglais : les jouets", 'chat', "Hello ! Moi, c'est Kitty. Regarde tous mes jouets !", 'nounours'],
  ps_jour: ['Le jour et la nuit', 'mo', 'Distinguer le jour et la nuit', 'chouette', "Hou, hou ! Moi, je vis la nuit. Et toi, tu vis le jour !", 'lune'],
  ps_dodo: ["C'est l'heure du dodo", 'mo', 'Ordonner des moments du soir', 'ours', "Je suis fatigué. Qu'est-ce qu'on fait avant de dormir ?", 'lit'],
  ps_doigts: ['Les petits doigts', 'ma', 'Associer des doigts et une quantité', 'chouette', "Regarde ma main. Combien de doigts sont levés ?", null],
  ps_emotions: ['Content ou triste ?', 'mo', 'Reconnaître une émotion', 'ours', "Parfois je suis content, parfois je suis triste. Regarde-moi.", null],
  ms_peche: ['La pêche', 'ma', "Constituer une collection jusqu'à 6", 'grenouille', "Croa ! J'ai une nouvelle canne à pêche. Tu comptes les poissons ?", 'poisson'],
  ms_syllabes: ['Les fleurs à syllabes', 'fr', 'Compter les syllabes de mots familiers', 'ecureuil', "Chaque mot a sa fleur. Un pétale pour chaque syllabe !", 'fleur'],
  ms_formes: ['Le bal des formes', 'ma', 'Reconnaître carré, triangle, disque et rectangle', 'herisson', "Les formes dansent ! Attrape celles que je te dis.", null],
  ms_lettres: ['Les lettres de mon prénom', 'fr', 'Reconnaître les lettres de son prénom et de mots connus', 'souris', "Des bulles avec des lettres ! Il y a peut-être celles de ton prénom.", null],
  ms_chenille: ['La chenille', 'ma', 'Prolonger un motif répétitif', 'lapin', "Ma chenille grandit, grandit ! Quelle couleur vient après ?", 'h_chenille'],
  ms_intrus: ["L'intrus", 'fr', 'Classer des mots par catégorie, repérer un intrus', 'husky', "Il y en a un qui s'est trompé de famille. Tu le trouves ?", 'tigre'],
  ms_labyrinthe: ['Le labyrinthe', 'mo', "Se déplacer dans l'espace, guider son geste", 'grenouille', "La jungle est pleine de chemins. Fais glisser ton doigt jusqu'à la sortie !", null],
  ms_des: ['Les dés du tigre', 'ma', 'Associer constellations et chiffres de 1 à 6', 'chat', "Lance le dé ! Quel chiffre va avec ?", 'o_de'],
  ms_long: ['Long ou court ?', 'ma', 'Comparer et ranger des longueurs', 'herisson', "Mes serpents sont en vacances. Lequel est le plus long ?", 'serpent'],
  ms_balance: ['La balance', 'ma', 'Comparer des masses avec une balance', 'ours', "Je suis lourd, moi ! Regarde bien la balance.", null],
  ms_vagues: ['Les belles vagues', 'fr', 'Tracer ponts, vagues, boucles et capitales', 'grenouille', "La mer dessine des vagues. Et toi ?", null],
  ms_numbers: ['One, two, three!', 'en', "Compter jusqu'à 5 en anglais", 'chat', "One, two, three ! On compte en anglais ?", 'crabe'],
  ms_partage: ['Le partage', 'ma', 'Partager équitablement', 'ours', "Le goûter, c'est meilleur quand on partage. La même chose pour tout le monde !", 'f_biscuit'],
  ms_solides: ['Les solides', 'ma', 'Reconnaître cube, boule, cylindre et pyramide', 'husky', "J'ai trouvé un trésor de formes. Tu connais leurs noms ?", null],
  ms_piste: ['La piste du dé', 'ma', 'Trouver une position sur une piste numérotée', 'lapin', "On joue au jeu de l'oie ? Lance le dé, et avance !", null],
  ms_mange: ['À table !', 'mo', 'Savoir ce que mangent les animaux', 'ecureuil', "Tout le monde a faim ! Mais chacun son repas.", 'n_miel'],
  ms_chiffres: ['Les chiffres de coton', 'ma', 'Tracer les chiffres de 1 à 6', 'chouette', "Ici, on écrit avec des nuages. Suis le chiffre avec ton doigt.", null],
  ms_meteo: ['Quel temps fait-il ?', 'mo', 'Décrire le temps et choisir une tenue', 'renard', "Soleil, pluie ou neige ? Dis-moi ce qu'il faut prendre !", 'parapluie'],
  ms_coloriage: ['Le coloriage magique', 'ar', 'Lire les chiffres et suivre un code de couleurs', 'lapin', "Mon dessin a perdu ses couleurs ! Regarde bien les numéros.", null],
  ms_grave: ['Grave ou aigu ?', 'ar', 'Distinguer les sons graves et aigus', 'souris', "Moi, j'ai une petite voix aiguë. Et l'éléphant, une grosse voix grave !", 'elephant'],
  cp_syllabes: ['La machine à syllabes', 'fr', 'Associer une syllabe entendue à son écriture', 'souris', "Ma machine colle les lettres ensemble. Et hop, une syllabe !", null],
  cp_sons: ['La chasse aux sons', 'fr', 'Entendre un son et connaître son écriture', 'chouette', "Certains sons s'écrivent avec deux lettres. Ouvre grand tes oreilles !", null],
  cp_lis: ['Je lis des mots', 'fr', 'Lire un mot seul et le comprendre', 'souris', "Cette fois, je ne dis rien. C'est toi qui lis !", 'livre'],
  cp_dictee: ['Les mots en morceaux', 'fr', 'Écrire un mot syllabe par syllabe', 'herisson', "Mes mots se sont cassés en syllabes. On les recolle ?", 'puzzle'],
  cp_dizaines: ['Les paquets de dix', 'ma', 'Comprendre dizaines et unités', 'ecureuil', "Je range mes noisettes par paquets de dix. C'est plus facile pour compter !", null],
  cp_compare: ['Le crocodile gourmand', 'ma', "Comparer deux nombres jusqu'à 100", 'grenouille', "Le crocodile veut toujours manger le plus grand nombre. Aide-le !", null],
  cp_suite: ['La liane des nombres', 'ma', 'Compléter une suite de nombres', 'lapin', "Un nombre s'est caché dans la liane. Lequel ?", null],
  cp_addition: ['Les bulles à calculer', 'ma', 'Additionner', 'chat', "Fais le calcul, puis éclate la bonne bulle !", null],
  cp_soustraction: ['Les chauves-souris', 'ma', 'Soustraire', 'chouette', "Chut ! Elles dorment. Oh, il y en a qui s'envolent !", 'f_chauve'],
  cp_doubles: ['Le lac miroir', 'ma', 'Connaître les doubles et les moitiés', 'husky', "Dans mon lac, on voit tout en double ! C'est magique.", null],
  cp_regle: ['La règle', 'ma', 'Mesurer une longueur en centimètres', 'ours', "Je construis une cabane. Il faut mesurer mes bouts de bois.", 'crayon'],
  cp_heure: ["L'horloge", 'mo', "Lire l'heure", 'herisson', "Quelle heure est-il ? Regarde bien les aiguilles.", 'o_reveil'],
  cp_monnaie: ['Le marché de la ferme', 'ma', 'Payer avec des pièces et des billets', 'lapin', "Bienvenue à mon marché ! Tu as des sous ? Il faut le compte juste.", 'panier' in IMG ? 'panier' : 'fromage'],
  cp_probleme: ['Les petits problèmes', 'ma', 'Résoudre un problème en une étape', 'ours', "J'ai besoin de toi pour réfléchir. Écoute bien mon histoire.", 'oeuf'],
  cp_unune: ['Un ou une ?', 'fr', 'Distinguer le masculin et le féminin', 'souris', "On dit un, ou on dit une ? Range chaque mot du bon côté.", null],
  cp_vivant: ['Vivant ou pas ?', 'mo', "Distinguer ce qui est vivant de ce qui ne l'est pas", 'renard', "Un arbre, c'est vivant. Et une voiture ? Réfléchis bien.", 'arbre'],
  cp_phrase: ['Je lis une phrase', 'fr', 'Lire et comprendre une phrase', 'chouette', "Lis la phrase tout seul. Quelle image raconte la même chose ?", null],
  cp_ordre: ['La phrase en désordre', 'fr', 'Remettre les mots dans l’ordre', 'renard', "Le vent a mélangé les mots de ma phrase. On les range ?", null],
  cp_alpha: ["L'alphabet des étoiles", 'fr', "Connaître l'ordre alphabétique", 'chouette', "Relie les lettres dans l'ordre de l'alphabet. Tu vas voir apparaître une surprise !", null],
  cp_accord: ['Un chat, des chats', 'fr', 'Distinguer le singulier et le pluriel', 'chat', "Un chat, ou plusieurs chats ? Regarde la fin du mot.", 'chat'],
  cp_eclair: ['Les mots éclair', 'fr', 'Reconnaître les petits mots très fréquents', 'chat', "Attention, ça va vite ! Ouvre bien les yeux.", null],
  cp_solides: ['Les solides du château', 'ma', 'Reconnaître cube, pavé, boule, cylindre, cône et pyramide', 'ours', "Pour bâtir une tour, il faut connaître les solides.", 'chateau'],
  cp_ecris: ['La belle écriture', 'fr', 'Écrire en cursive des lettres et des mots', 'chouette', "Dans le Grand Livre, on écrit en attaché. Suis ma plume.", 'plume'],
  cp_english: ['It’s sunny!', 'en', 'Comprendre des phrases simples en anglais', 'chat', "Hello, again ! Écoute ma phrase en anglais, et trouve l'image.", 'soleil'],
});
Object.assign(BONUS, { xylo: ['Le xylophone', 'f_notes'], dessin: ['Le dessin magique', 'h_arc'] });
const TOUS_JEUX = [].concat(...Object.values(CLS).map((c) => c.chap.flatMap((k) => k.jeux)));
const classeDe = (id) => Object.keys(CLS).find((k) => CLS[k].chap.some((c) => c.jeux.includes(id))) || null;

/* contenus */
const CRIS = { vache: 'Meuh !', chat: 'Miaou !', chien: 'Ouaf ! Ouaf !', mouton: 'Bêêê !', coq: 'Cocorico !', canard: 'Coin ! Coin !', cochon: 'Groin ! Groin !', grenouille: 'Croa ! Croa !', souris: 'Hiii ! Hiii !', hibou: 'Hou ! Hou !', abeille: 'Bzzz !', loup: 'Hououou !' };
const POSI = { sur: 'sur la boîte', sous: 'sous la chaise', dans: 'dans la boîte', cote: 'à côté de la boîte', derriere: 'derrière la boîte' };
const REPAS = { lapin: 'carotte', singe: 'banane', souris: 'fromage', ours: 'n_miel', chien: 'n_os', vache: 'n_herbe', ecureuil: 'f_chataigne', abeille: 'fleur', chat: 'poisson', panda: 'n_bambou' };
const REPAS_N = { lapin: 'des carottes', singe: 'des bananes', souris: 'du fromage', ours: 'du miel', chien: 'un os', vache: "de l'herbe", ecureuil: 'des noisettes', abeille: 'des fleurs', chat: 'du poisson', panda: 'du bambou' };
const METEO = [['h_pluie', 'Il pleut !', 'parapluie', 'le parapluie'], ['soleil', 'Il fait grand soleil !', 'b_lunsol', 'les lunettes de soleil'], ['h_flocon', 'Il neige !', 'gants', 'les gants'], ['w_vent', 'Il y a du vent !', 'cerfvolant', 'le cerf-volant'], ['h_coucher', 'Le soleil se couche.', 'lit', 'le lit']];
const SYLL = ['m', 'l', 's', 'r', 'p', 't', 'n', 'f', 'v'].flatMap((c) => ['a', 'i', 'o', 'u'].map((v) => c + v)).concat(['cha', 'chi', 'cho', 'mou', 'lou', 'pou', 'rou', 'mon', 'bon', 'ton', 'pin', 'vin', 'moi', 'roi', 'toi']);
const SONS = { ou: ['loup', 'hibou', 'kangourou', 'ours', 'souris', 'mouton', 'fourmi'], on: ['mouton', 'ballon', 'maison', 'poisson', 'camion', 'cochon', 'papillon', 'savon'], in: ['lapin', 'sapin', 'train', 'dauphin', 'raisin'], oi: ['poisson', 'poire', 'etoile', 'voiture'], an: ['elephant', 'pantalon', 'manteau', 'serpent'], ch: ['chat', 'cheval', 'cochon', 'vache', 'chapeau', 'chocolat'], o: ['moto', 'velo', 'robot', 'gateau', 'bateau', 'chapeau', 'escargot'] };
const SONS_EXCL = { an: ['pantalon', 'ananas', 'orange'], in: ['singe'], o: ['manteau', 'pomme', 'robe', 'coq', 'carotte', 'fromage', 'couronne', 'chocolat', 'cochon', 'koala', 'crocodile', 'brocoli', 'violon', 'accordeon', 'hippopotame', 'dauphin', 'oignon'], ou: [], on: [], oi: ['oignon'], ch: [] };
const LIRE = [['moto', 'lit', 'velo', 'lune', 'robe', 'pomme', 'sapin', 'loup', 'tomate', 'chat'].filter((k) => IMG[k]), ['lapin', 'mouton', 'cheval', 'maison', 'ballon', 'poire', 'tigre', 'vache', 'fourmi', 'savon', 'camion', 'poisson'], ['papillon', 'escargot', 'champignon', 'elephant', 'chocolat', 'parapluie', 'trompette', 'kangourou', 'chaussette', 'pantalon', 'coccinelle', 'grenouille']];
const MORC = [{ lapin: 'la-pin', moto: 'mo-to', robot: 'ro-bot', velo: 'vé-lo', sapin: 'sa-pin', panda: 'pan-da', souris: 'sou-ris', bateau: 'ba-teau' }, { mouton: 'mou-ton', cochon: 'co-chon', ballon: 'bal-lon', chapeau: 'cha-peau', koala: 'ko-a-la', fourmi: 'four-mi', maison: 'mai-son', gateau: 'gâ-teau', canard: 'ca-nard' }, { papillon: 'pa-pil-lon', escargot: 'es-car-got', elephant: 'é-lé-phant', pantalon: 'pan-ta-lon', chocolat: 'cho-co-lat', champignon: 'cham-pi-gnon', kangourou: 'kan-gou-rou', perroquet: 'per-ro-quet' }];
const PROBL = [
  ["La poule pond trois œufs le matin, et deux œufs l'après-midi. Combien d'œufs a-t-elle pondus ?", 5, 'oeuf', 1, 3, '+', 2], ["Moka a six pommes. Il en mange deux. Combien en reste-t-il ?", 4, 'pomme', 1, 6, '-', 2], ["Il y a quatre canards dans la mare. Trois autres arrivent. Combien sont-ils ?", 7, 'canard', 1, 4, '+', 3], ["Pompon a huit carottes. Il en donne trois à Noisette. Combien lui en reste-t-il ?", 5, 'carotte', 1, 8, '-', 3], ["Dans le pré, il y a cinq vaches et quatre moutons. Combien y a-t-il d'animaux ?", 9, 'vache', 1, 5, '+', 4, 'mouton'],
  ["Mimi a dix fromages. Le chat en prend quatre. Combien en reste-t-il ?", 6, 'fromage', 2, 10, '-', 4], ["Filou ramasse sept fraises, puis encore cinq. Combien en a-t-il ?", 12, 'fraise', 2, 7, '+', 5], ["Il y a neuf ballons. Six s'envolent. Combien en reste-t-il ?", 3, 'f_ballon', 2, 9, '-', 6], ["Rainette a huit billes, et en gagne six. Combien en a-t-elle ?", 14, 'o_perle', 2, 8, '+', 6], ["Trois lapins ont chacun deux carottes. Combien de carottes en tout ?", 6, 'carotte', 2, 2, '+2+', 2],
  ["Dans le bus, il y a quinze voyageurs. Cinq descendent. Combien en reste-t-il ?", 10, 'h_enfant', 3, 15, '-', 5], ["Piquot a douze pommes. Il en cueille encore huit. Combien en a-t-il ?", 20, 'pomme', 3, 12, '+', 8], ["Moka partage dix gâteaux entre lui et Filou. Combien en ont-ils chacun ?", 5, 'f_cupcake', 3, 10, 'moitié', 2], ["Noisette avait des châtaignes. Elle en trouve quatre, et maintenant, elle en a onze. Combien en avait-elle ?", 7, 'f_chataigne', 3, '?', '+', 4], ["Quatre chiens ont chacun cinq os. Combien d'os en tout ?", 20, 'n_os', 3, 5, '+5+5+', 5],
];
const PHR_A = { chat: 'Le chat', chien: 'Le chien', lapin: 'Le lapin', souris: 'La souris' }, PHR_O = { lit: 'le lit', maison: 'la maison', voiture: 'la voiture' }, PHR_P = { sur: 'est sur', sous: 'est sous' };
const DESORD = [["Le chat dort", "Je mange une pomme", "Mimi lit un livre", "Le lapin saute", "Il fait beau"], ["Le loup est dans le bois", "Ma maman aime le chocolat", "La vache mange de l'herbe", "Moka joue avec son ballon", "Le train va très vite"], ["Le petit chat boit son lait", "Filou et Pompon sont des amis", "La lune brille dans le ciel", "Demain nous irons à la plage", "Le poisson nage sous le bateau"]];
const OUTILS = [['le', 'la', 'un', 'une', 'il', 'elle', 'est', 'et', 'les', 'des'], ['dans', 'avec', 'sur', 'sous', 'pour', 'mais', 'qui', 'que', 'son', 'mon', 'par', 'pas'], ['très', 'chez', 'plus', 'comme', 'alors', 'aussi', 'toujours', 'jamais', 'encore', 'beaucoup', 'après', 'avant']];
const GENRE = { m: ['chat', 'lapin', 'loup', 'mouton', 'cheval', 'poisson', 'lion', 'camion', 'velo', 'bateau', 'sapin', 'soleil', 'livre', 'gateau', 'ballon', 'manteau', 'crabe'], f: ['vache', 'souris', 'grenouille', 'tortue', 'pomme', 'banane', 'fraise', 'robe', 'voiture', 'fusee', 'maison', 'lune', 'fleur', 'cle', 'moto', 'carotte', 'couronne'] };
const VIVANT = { v: ['chat', 'arbre', 'fleur', 'poisson', 'papillon', 'champignon', 'bebe', 'elephant', 'escargot', 'h_pousse', 'fourmi', 'sapin'], n: ['voiture', 'pierre', 'robot', 'maison', 'ballon', 'cle', 'livre', 'train', 'piece', 'lune', 'crayon', 'nounours'] };
const PLUR = ['chat', 'lapin', 'vache', 'pomme', 'fleur', 'canard', 'ballon', 'poule', 'mouton', 'banane', 'livre', 'tortue', 'robot', 'cochon'].filter((k) => IMG[k]);
const ENG = [["It's sunny!", 'soleil', 'Il y a du soleil !'], ["It's raining!", 'h_pluie', 'Il pleut !'], ["It's snowing!", 'h_flocon', 'Il neige !'], ["Look! A rainbow!", 'h_arc', 'Un arc-en-ciel !'], ["Good night!", 'lune', 'Bonne nuit !'], ["Happy birthday!", 'gateau', 'Joyeux anniversaire !'], ["I like apples!", 'pomme', "J'aime les pommes !"], ["I'm reading a book.", 'livre', 'Je lis un livre.'], ["Let's go to school!", 'h_ecole', "On va à l'école !"], ["I love you!", 'f_coeur', "Je t'aime !"], ["I'm riding my bike.", 'velo', 'Je fais du vélo.'], ["Merry Christmas!", 'f_sapin', 'Joyeux Noël !']];
const SOLID = { cube: 'le cube', boule: 'la boule', cylindre: 'le cylindre', pyramide: 'la pyramide', pave: 'le pavé', cone: 'le cône' };
const nbMot = (n) => { if (n <= 30) return NB[n]; const D = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'], d = Math.floor(n / 10), u = n % 10; if (n === 100) return 'cent'; if (d === 7 || d === 9) return n === 71 ? 'soixante et onze' : D[d] + '-' + NB[10 + u]; if (u === 0) return D[d] + (d === 8 ? 's' : ''); return u === 1 && d < 8 ? D[d] + ' et un' : D[d] + '-' + NB[u]; };

function voixPlus(v) {
  const N = (k, t) => (v[k] = ['n', t]), EN = (k, t) => (v[k] = ['e', t]), P = (k, p, t) => (v[k] = [p, t]), Maj = (s) => s[0].toUpperCase() + s.slice(1);
  N('ui.ps', 'Petite section !'); N('ui.ms', 'Moyenne section !'); N('ui.cp', 'Le C P !');
  for (const id of TOUS_JEUX) if (!v['i.' + id]) { P('i.' + id, JEUX[id][3], JEUX[id][4]); N('t.' + id, JEUX[id][0].replace('Hello toys!', 'Hello, toys !').replace('It’s sunny!', "En anglais !").replace('One, two, three!', 'One, two, three !')); }
  N('t.xylo', 'Le xylophone'); N('t.dessin', 'Le dessin magique'); N('b.xylo', 'Joue ta musique ! Ou suis les étoiles.'); N('b.dessin', 'Dessine tout ce que tu veux !');
  // histoires
  N('h.ps.1', "Piou le petit poussin s'est réveillé. Mais où est sa maman ?"); N('h.ps.2', "Elle a laissé tomber ses plumes tout le long du chemin."); P('h.ps.3', 'poussin', "Piou ! Tu viens avec moi ? On va suivre les plumes !");
  ["La ferme. Bonjour, les animaux !", "Le petit bois. Que c'est joli !", "Le jardin. Ça sent les fleurs !", "La plage. Les pieds dans le sable !", "La colline du soir. Maman n'est plus très loin."].forEach((t, i) => N('h.ps.ch' + i, t)); N('h.ps.fin1', 'Regarde ! Maman poule est là !'); P('h.ps.fin2', 'poussin', "Maman ! Merci, mon ami. Tu m'as beaucoup aidé !"); ["Bravo ! Tu as trouvé une plume !", "Magnifique ! Encore une plume !", "Tu as réussi ! Voilà une jolie plume !"].forEach((t, i) => N('fin.ps.' + i, t)); N('h.ps.finch', "Bravo ! Toutes les plumes d'ici sont ramassées. Jeu surprise !");
  N('h.ms.1', "Après la pluie, l'arc-en-ciel brillait dans le ciel."); N('h.ms.2', "Mais ce matin, il a perdu toutes ses couleurs ! Elles sont tombées, goutte à goutte."); P('h.ms.3', 'grenouille', "Croa ! Les gouttes, ça me connaît. Viens, on va les retrouver !");
  ["Le grand étang. Plouf, plouf !", "La jungle. Oh, que de feuilles !", "Le bord de mer. Écoute les vagues !", "La montagne bleue. On respire !", "Le pays des nuages. On vole presque !"].forEach((t, i) => N('h.ms.ch' + i, t)); N('h.ms.fin1', "Regarde ! L'arc-en-ciel a retrouvé ses couleurs !"); P('h.ms.fin2', 'grenouille', "On a réussi ! C'est le plus bel arc-en-ciel du monde !"); ["Bravo ! Une goutte de couleur !", "Magnifique ! Encore une goutte !", "Tu as réussi ! Quelle jolie couleur !"].forEach((t, i) => N('fin.ms.' + i, t)); N('h.ms.finch', "Bravo ! Toutes les gouttes d'ici sont retrouvées. Jeu surprise !");
  N('h.cp.1', "Dans le château, il y a un très vieux livre. Le Grand Livre des histoires."); N('h.cp.2', "Cette nuit, la fenêtre s'est ouverte, et toutes ses pages se sont envolées !"); P('h.cp.3', 'souris', "Sans ses pages, plus d'histoires ! Vite, viens m'aider à les retrouver !");
  ["La rue de l'école. C'est parti !", "La forêt des lianes. Accroche-toi !", "Le mont Brrr. Il fait froid, ici !", "La grande ferme. C'est jour de marché !", "La ville des nuages. Quelle vue !", "Le château du Grand Livre. On y est presque !"].forEach((t, i) => N('h.cp.ch' + i, t)); N('h.cp.fin1', 'Regarde ! Le Grand Livre est complet !'); P('h.cp.fin2', 'souris', "Tu sais lire, tu sais compter. Toutes les histoires sont à toi !"); ["Bravo ! Tu as retrouvé une page !", "Magnifique ! Encore une page !", "Tu as réussi ! Une page de plus !"].forEach((t, i) => N('fin.cp.' + i, t)); N('h.cp.finch', "Bravo ! Toutes les pages d'ici sont retrouvées. Jeu surprise !");
  // petite section
  for (const k in CRIS) N('cri.' + k, CRIS[k]); N('c.cris', 'Qui a crié ?'); N('c.repas.1', 'Donne une carotte à chaque lapin.'); N('c.repas.2', 'Donne deux carottes à chaque lapin.'); N('c.repas.3', 'Donne trois carottes à chaque lapin.'); N('c.ombres', 'Pose chaque animal sur son ombre.'); N('c.pareil', 'Trouve la même image !');
  N('c.taille.g', 'Touche le grand ours !'); N('c.taille.p', 'Touche le petit ours !'); N('c.taille.m', "Touche l'ours moyen !"); N('c.pcoul', 'Pose chaque papillon dans son panier.'); for (const k in POSI) N('c.ou.' + k, `Où est le lapin qui est ${POSI[k]} ?`); N('c.pformes', 'Mets chaque forme dans son trou.');
  for (let i = 1; i <= 6; i++) N('c.compte.' + i, i === 1 ? 'Où y a-t-il un seul canard ?' : `Où y a-t-il ${NB[i]} canards ?`); N('c.tour', "Touche les cubes, du plus grand au plus petit."); N('c.tour.g', 'Le plus grand !'); N('c.quijoue', 'Quel instrument joue ?'); N('g.trait', 'Un trait !'); N('g.rond', 'Un rond !');
  for (const [k, t] of [['bonnet', 'Le bonnet va sur la tête.'], ['echarpe', "L'écharpe va autour du cou."], ['gants', 'Les gants vont sur les mains.'], ['bottes', 'Les bottes vont aux pieds.'], ['lunettes', 'Les lunettes vont sur le nez.']]) N('c.hab.' + k, t); N('c.puzzle', 'Remets les morceaux à leur place.'); for (const k of ['ballon', 'nounours', 'voiture', 'bateau', 'robot', 'train', 'yoyo', 'cerfvolant', 'velo']) EN('c.toy.' + k, `Touch the ${IMG[k][3]}!`);
  N('c.jour', "C'est le jour, ou c'est la nuit ?"); N('c.jour.j', "C'est le jour !"); N('c.jour.n', "C'est la nuit !"); N('c.dodo', "Qu'est-ce qu'on fait en premier ?"); N('hist.dodo', "Le bain, les dents, et au lit ! Bonne nuit, Moka."); for (let i = 1; i <= 5; i++) N('c.doigts.' + i, i === 1 ? 'Un doigt !' : `${Maj(NB[i])} doigts !`); N('c.doigts', 'Combien de doigts sont levés ?');
  // moyenne section
  for (let i = 1; i <= 6; i++) N('c.peche.' + i, i === 1 ? 'Pêche un seul poisson.' : `Pêche ${NB[i]} poissons.`); N('c.fsyll', 'Quelle fleur a le bon nombre de pétales ?'); for (const [k, t] of [['carré', 'les carrés'], ['triangle', 'les triangles'], ['disque', 'les disques'], ['rectangle', 'les rectangles'], ['losange', 'les losanges']]) N('c.bal.' + k, `Touche tous ${t} !`);
  N('c.chenille', 'Quelle couleur vient après ?'); N('c.intrus', "Trouve l'intrus !"); N('c.laby', "Fais glisser Rainette jusqu'au nénuphar."); N('c.des', 'Combien de points sur le dé ?'); N('c.long.l', 'Touche le serpent le plus long !'); N('c.long.c', 'Touche le serpent le plus court !'); N('c.long.r', 'Range les serpents, du plus court au plus long.'); N('c.balance.l', 'Qui est le plus lourd ?'); N('c.balance.p', 'Qui est le plus léger ?');
  for (let i = 1; i <= 5; i++) EN('c.num.' + i, i === 1 ? 'Where is one crab?' : `Where are ${NB_EN[i]} crabs?`); N('c.partage', 'Donne la même chose à chacun. Puis, touche le bouton vert.'); N('c.partage.non', "Ce n'est pas pareil pour tous !"); N('c.partage.reste', "Il reste des biscuits à partager !"); for (const s in SOLID) { N('so.' + s, Maj(SOLID[s]) + ' !'); N('c.solide.' + s, `Touche ${SOLID[s]} !`); }
  N('c.piste', 'Lance le dé !'); N('c.piste2', 'Sur quelle case arrive le lapin ?'); N('c.mange', 'Donne à chacun son repas.'); for (const k in REPAS_N) N('mg.' + k, `${Maj(IMG[k][2] === "l'" ? "l'" : IMG[k][2] + ' ')}${IMG[k][1]} mange ${REPAS_N[k]} !`); METEO.forEach((m, i) => { N('mt.' + i, m[1]); N('mto.' + i, `On prend ${m[3]} !`); }); N('c.meteo', "Qu'est-ce qu'il nous faut ?"); N('c.colo', 'Choisis une couleur, puis colorie les cases qui ont le même numéro.'); N('c.grave', "Écoute… C'est l'éléphant, ou la souris ?"); N('c.grave.g', "C'est grave !"); N('c.grave.a', "C'est aigu !");
  // CP
  for (const s of SYLL) N('sy.' + s, s + '.'); N('c.sy', 'Quelle syllabe entends-tu ?'); for (const [k, t] of [['ou', 'ou'], ['on', 'on'], ['in', 'un'], ['oi', 'oi'], ['an', 'an'], ['ch', 'che'], ['o', 'oh']]) N('so2.' + k, t + '.'); N('c.sons', 'Dans quel mot entends-tu…'); N('c.lis', 'Lis le mot, et touche la bonne image.'); N('c.dictee', 'Mets les syllabes dans l’ordre pour écrire…');
  for (let i = 31; i <= 100; i++) N('n.' + i, nbMot(i) + ' !'); N('c.diz', 'Combien y en a-t-il ? Compte les paquets de dix.'); N('c.comp', 'De quel côté le crocodile ouvre-t-il la bouche ?'); N('c.suite', 'Quel nombre manque-t-il ?'); N('c.add', 'Calcule, et éclate le bon résultat !'); N('c.sous', 'Combien en reste-t-il ?'); N('c.double', 'Quel est le double ?'); N('c.moitie', 'Quelle est la moitié ?'); N('c.regle', 'Combien de centimètres mesure le crayon ?');
  for (let h = 1; h <= 12; h++) { N('hr.' + h, h === 12 ? 'Il est midi !' : `Il est ${h === 1 ? 'une heure' : NB[h] + ' heures'} !`); N('hr.' + h + '.5', h === 12 ? 'Il est midi et demi !' : `Il est ${h === 1 ? 'une heure' : NB[h] + ' heures'} et demie !`); } N('c.heure', "Touche l'horloge qui montre la bonne heure."); N('c.heure2', 'Quelle heure est-il ?');
  for (let i = 2; i <= 20; i++) N('c.prix.' + i, `Ça coûte ${NB[i]} euros. Donne le compte juste.`); N('c.prix.trop', "C'est trop !"); N('c.prix.pas', "Il manque des sous !"); PROBL.forEach((p, i) => N('pb.' + i, p[0])); N('c.unune', 'On dit un, ou on dit une ?'); for (const k of GENRE.m) N('u.' + k, `Un ${IMG[k][1]}.`); for (const k of GENRE.f) N('u.' + k, `Une ${IMG[k][1]}.`); N('c.vivant', "Est-ce que c'est vivant ?"); N('c.vivant.v', "Oui, c'est vivant !"); N('c.vivant.n', "Non, ce n'est pas vivant.");
  N('c.phrase', 'Lis la phrase, et touche la bonne image.'); for (const a in PHR_A) for (const p in PHR_P) for (const o in PHR_O) N(`ph.${a}.${p}.${o}`, `${PHR_A[a]} ${PHR_P[p]} ${PHR_O[o]}.`); N('c.desordre', "Remets les mots dans l'ordre."); DESORD.forEach((l, i) => l.forEach((s, j) => N(`ds.${i}.${j}`, s + '.'))); N('c.alpha', "Touche les lettres dans l'ordre de l'alphabet."); N('c.accord', 'Quelle étiquette va avec l’image ?'); for (const k of PLUR) N('pl.' + k, `Des ${IMG[k][1]}s.`);
  for (const k of PLUR) if (!v['u.' + k]) N('u.' + k, (IMG[k][2] === 'la' ? 'Une ' : 'Un ') + IMG[k][1] + '.'); N('c.outil', 'Quel mot as-tu vu ?'); for (const l of OUTILS) for (const m of l) N('w.' + m, m + '.'); ENG.forEach((e, i) => { EN('en.' + i, e[0]); N('enf.' + i, e[2]); }); N('ui.voix', "Bonjour ! C'est moi qui raconte les histoires. Tu viens jouer ?");
  return v;
}
/* ---- classe en cours : chapitres et ordre des jeux ---- */
let ORDRE_JEUX = ORDRE_GS, CLA = CLS.gs;
function litClasse() { const p = typeof prof === 'function' && prof(), k = (p && CLS[p.classe] && p.classe) || 'gs'; CLA = CLS[k]; CLA.id = k; CHAPITRES = CLA.chap; ORDRE_JEUX = [].concat(...CHAPITRES.map((c) => c.jeux)); if (typeof faitEtapes === 'function') faitEtapes(); }
/* progression de la classe en cours (les anciens profils sont repris tels quels en grande section) */
function pc(p = prof()) { if (!p.cl) p.cl = { gs: { pas: p.pas || 0, ch: p.ch || {}, intro: p.intro || 0, finVu: p.finVu || 0, der: p.der } }; const k = CLS[p.classe] ? p.classe : 'gs'; return (p.cl[k] = p.cl[k] || { pas: 0, ch: {}, intro: 0, finVu: 0 }); }
