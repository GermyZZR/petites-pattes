'use strict';
/* ===== Petites Pattes : contenu pédagogique et textes parlés =====
   IMG : id -> [illustration, mot, article, anglais, syllabes orales (0 = ambigu, non utilisé), rime, premier son, catégorie, flotte(1)/coule(-1)] */
const IMG = {
  chat: ['Cat', 'chat', 'le', 'cat', 1, 'a', 'ch', 'animal'], chien: ['Dog', 'chien', 'le', 'dog', 1, 'in', 'ch', 'animal'],
  lapin: ['Rabbit', 'lapin', 'le', 'rabbit', 2, 'in', 'l', 'animal'], loup: ['Wolf', 'loup', 'le', 'wolf', 1, 'ou', 'l', 'animal'],
  ours: ['Bear', 'ours', "l'", 'bear', 1, '', '', 'animal'], renard: ['Fox', 'renard', 'le', 'fox', 2, '', 'r', 'animal'],
  mouton: ['Ewe', 'mouton', 'le', 'sheep', 2, 'on', 'm', 'animal'], cochon: ['Pig', 'cochon', 'le', 'pig', 2, 'on', 'k', 'animal'],
  vache: ['Cow', 'vache', 'la', 'cow', 0, '', 'v', 'animal'], cheval: ['Horse', 'cheval', 'le', 'horse', 2, '', 'ch', 'animal'],
  canard: ['Duck', 'canard', 'le', 'duck', 2, '', 'k', 'animal'], poisson: ['Fish', 'poisson', 'le', 'fish', 2, 'on', 'p', 'animal'],
  souris: ['Mouse', 'souris', 'la', 'mouse', 2, 'i', 's', 'animal'], lion: ['Lion', 'lion', 'le', 'lion', 0, 'on', 'l', 'animal'],
  tigre: ['Tiger', 'tigre', 'le', 'tiger', 0, '', 't', 'animal'], elephant: ['Elephant', 'éléphant', "l'", 'elephant', 3, 'an', '', 'animal'],
  singe: ['Monkey', 'singe', 'le', 'monkey', 0, '', 's', 'animal'], grenouille: ['Frog', 'grenouille', 'la', 'frog', 0, '', '', 'animal'],
  papillon: ['Butterfly', 'papillon', 'le', 'butterfly', 3, 'on', 'p', 'animal'], abeille: ['Honeybee', 'abeille', "l'", 'bee', 0, '', 'a', 'animal'],
  escargot: ['Snail', 'escargot', "l'", 'snail', 3, 'o', '', 'animal'], tortue: ['Turtle', 'tortue', 'la', 'turtle', 0, '', 't', 'animal'],
  panda: ['Panda', 'panda', 'le', 'panda', 2, 'a', 'p', 'animal'], koala: ['Koala', 'koala', 'le', 'koala', 3, 'a', 'k', 'animal'],
  kangourou: ['Kangaroo', 'kangourou', 'le', 'kangaroo', 3, 'ou', 'k', 'animal'], ecureuil: ['Chipmunk', 'écureuil', "l'", 'squirrel', 3, '', '', 'animal'],
  herisson: ['Hedgehog', 'hérisson', 'le', 'hedgehog', 3, 'on', '', 'animal'], hibou: ['Owl', 'hibou', 'le', 'owl', 0, 'ou', '', 'animal'],
  dauphin: ['Dolphin', 'dauphin', 'le', 'dolphin', 2, 'in', '', 'animal'], fourmi: ['Ant', 'fourmi', 'la', 'ant', 2, 'i', 'f', 'animal'],
  crabe: ['Crab', 'crabe', 'le', 'crab', 0, '', 'k', 'animal'], serpent: ['Snake', 'serpent', 'le', 'snake', 2, 'an', 's', 'animal'],
  zebre: ['Zebra', 'zèbre', 'le', 'zebra', 0, '', '', 'animal'], girafe: ['Giraffe', 'girafe', 'la', 'giraffe', 0, '', '', 'animal'],
  coq: ['Rooster', 'coq', 'le', 'rooster', 1, '', 'k', 'animal'], perroquet: ['Parrot', 'perroquet', 'le', 'parrot', 3, '', 'p', 'animal'],
  rhinoceros: ['Rhinoceros', 'rhinocéros', 'le', 'rhino', 4, '', 'r', 'animal'], coccinelle: ['Lady beetle', 'coccinelle', 'la', 'ladybird', 0, '', 'k', 'animal'],
  pomme: ['Red apple', 'pomme', 'la', 'apple', 0, '', 'p', 'fruit', 1], banane: ['Banana', 'banane', 'la', 'banana', 0, '', 'b', 'fruit', 1],
  fraise: ['Strawberry', 'fraise', 'la', 'strawberry', 0, '', 'f', 'fruit'], poire: ['Pear', 'poire', 'la', 'pear', 0, '', 'p', 'fruit'],
  cerise: ['Cherries', 'cerises', 'les', 'cherries', 0, '', 's', 'fruit'], raisin: ['Grapes', 'raisin', 'le', 'grapes', 2, 'in', 'r', 'fruit'],
  ananas: ['Pineapple', 'ananas', "l'", 'pineapple', 3, '', 'a', 'fruit'], citron: ['Lemon', 'citron', 'le', 'lemon', 2, 'on', 's', 'fruit', 1],
  carotte: ['Carrot', 'carotte', 'la', 'carrot', 0, '', 'k', 'legume', -1], brocoli: ['Broccoli', 'brocoli', 'le', 'broccoli', 3, 'i', 'b', 'legume'],
  mais: ['Ear of corn', 'maïs', 'le', 'corn', 2, '', 'm', 'legume'], salade: ['Leafy green', 'salade', 'la', 'lettuce', 0, '', 's', 'legume'],
  oignon: ['Onion', 'oignon', "l'", 'onion', 2, 'on', '', 'legume'], patate: ['Potato', 'pomme de terre', 'la', 'potato', 0, '', 'p', 'legume', -1],
  robe: ['Dress', 'robe', 'la', 'dress', 0, '', 'r', 'habit'], chaussette: ['Socks', 'chaussettes', 'les', 'socks', 0, 'ette', 'ch', 'habit'],
  manteau: ['Coat', 'manteau', 'le', 'coat', 2, 'o', 'm', 'habit'], pantalon: ['Jeans', 'pantalon', 'le', 'trousers', 3, 'on', 'p', 'habit'],
  echarpe: ['Scarf', 'écharpe', "l'", 'scarf', 0, '', '', 'habit'], gants: ['Gloves', 'gants', 'les', 'gloves', 0, 'an', '', 'habit'],
  chapeau: ['Top hat', 'chapeau', 'le', 'hat', 2, 'o', 'ch', 'habit'], lunettes: ['Glasses', 'lunettes', 'les', 'glasses', 0, 'ette', 'l', ''],
  voiture: ['Automobile', 'voiture', 'la', 'car', 0, '', 'v', 'vehicule'], camion: ['Delivery truck', 'camion', 'le', 'lorry', 2, 'on', 'k', 'vehicule'],
  moto: ['Motorcycle', 'moto', 'la', 'motorbike', 2, 'o', 'm', 'vehicule'], velo: ['Bicycle', 'vélo', 'le', 'bike', 2, 'o', 'v', 'vehicule'],
  bus: ['Bus', 'bus', 'le', 'bus', 1, '', 'b', 'vehicule'], train: ['Locomotive', 'train', 'le', 'train', 1, 'in', 't', 'vehicule'],
  avion: ['Airplane', 'avion', "l'", 'plane', 2, 'on', 'a', 'vehicule'], bateau: ['Sailboat', 'bateau', 'le', 'boat', 2, 'o', 'b', 'vehicule', 1],
  fusee: ['Rocket', 'fusée', 'la', 'rocket', 2, 'e', 'f', 'vehicule'], tracteur: ['Tractor', 'tracteur', 'le', 'tractor', 2, '', 't', 'vehicule'],
  trottinette: ['Kick scooter', 'trottinette', 'la', 'scooter', 0, 'ette', 't', 'vehicule'], helico: ['Helicopter', 'hélicoptère', "l'", 'helicopter', 0, '', '', 'vehicule'],
  guitare: ['Guitar', 'guitare', 'la', 'guitar', 0, '', '', 'instrument'], trompette: ['Trumpet', 'trompette', 'la', 'trumpet', 0, 'ette', 't', 'instrument'],
  violon: ['Violin', 'violon', 'le', 'violin', 0, 'on', 'v', 'instrument'], tambour: ['Drum', 'tambour', 'le', 'drum', 2, '', 't', 'instrument'],
  accordeon: ['Accordion', 'accordéon', "l'", 'accordion', 4, '', 'a', 'instrument'], flute: ['Flute', 'flûte', 'la', 'flute', 0, '', 'f', 'instrument'],
  piano: ['Musical keyboard', 'piano', 'le', 'piano', 0, 'o', 'p', 'instrument'],
  ballon: ['Soccer ball', 'ballon', 'le', 'ball', 2, 'on', 'b', 'jouet', 1], nounours: ['Teddy bear', 'nounours', 'le', 'teddy bear', 2, '', 'n', 'jouet'],
  cerfvolant: ['Kite', 'cerf-volant', 'le', 'kite', 3, 'an', 's', 'jouet'], yoyo: ['Yo-yo', 'yoyo', 'le', 'yo-yo', 2, 'o', '', 'jouet'],
  puzzle: ['Puzzle piece', 'puzzle', 'le', 'puzzle', 0, '', 'p', 'jouet'], robot: ['Robot', 'robot', 'le', 'robot', 2, 'o', 'r', 'jouet'],
  maison: ['House', 'maison', 'la', 'house', 2, 'on', 'm', ''], chateau: ['Castle', 'château', 'le', 'castle', 2, 'o', 'ch', ''],
  sapin: ['Evergreen tree', 'sapin', 'le', 'fir tree', 2, 'in', 's', ''], arbre: ['Deciduous tree', 'arbre', "l'", 'tree', 0, '', 'a', ''],
  fleur: ['Tulip', 'fleur', 'la', 'flower', 1, '', 'f', ''], champignon: ['Mushroom', 'champignon', 'le', 'mushroom', 3, 'on', 'ch', ''],
  soleil: ['Sun', 'soleil', 'le', 'sun', 2, '', 's', ''], lune: ['Crescent moon', 'lune', 'la', 'moon', 0, '', 'l', ''],
  etoile: ['Star', 'étoile', "l'", 'star', 0, '', '', ''], nid: ['Nest with eggs', 'nid', 'le', 'nest', 1, 'i', 'n', ''],
  gateau: ['Birthday cake', 'gâteau', 'le', 'cake', 2, 'o', '', ''], pain: ['Bread', 'pain', 'le', 'bread', 0, 'in', '', ''],
  fromage: ['Cheese wedge', 'fromage', 'le', 'cheese', 0, '', 'f', ''], chocolat: ['Chocolate bar', 'chocolat', 'le', 'chocolate', 3, 'a', 'ch', ''],
  oeuf: ['Egg', 'œuf', "l'", 'egg', 1, '', '', ''], cadeau: ['Wrapped gift', 'cadeau', 'le', 'present', 2, 'o', 'k', ''],
  cle: ['Key', 'clé', 'la', 'key', 1, 'e', 'k', '', -1], lit: ['Bed', 'lit', 'le', 'bed', 1, 'i', 'l', ''],
  crayon: ['Pencil', 'crayon', 'le', 'pencil', 2, 'on', 'k', '', 1], livre: ['Blue book', 'livre', 'le', 'book', 0, '', 'l', ''],
  ciseaux: ['Scissors', 'ciseaux', 'les', 'scissors', 2, 'o', 's', '', -1], savon: ['Soap', 'savon', 'le', 'soap', 2, 'on', 's', ''],
  marteau: ['Hammer', 'marteau', 'le', 'hammer', 2, 'o', 'm', '', -1], couronne: ['Crown', 'couronne', 'la', 'crown', 0, '', 'k', ''],
  parapluie: ['Umbrella', 'parapluie', 'le', 'umbrella', 0, 'i', 'p', ''], bebe: ['Baby', 'bébé', 'le', 'baby', 2, 'e', 'b', ''],
  canape: ['Couch and lamp', 'canapé', 'le', 'sofa', 3, 'e', 'k', ''], poupee: ['Nesting dolls', 'poupées', 'les', 'dolls', 2, 'e', 'p', ''],
  tele: ['Television', 'télévision', 'la', 'television', 4, '', 't', ''], ordi: ['Laptop', 'ordinateur', "l'", 'computer', 4, '', '', ''],
  feu: ['Fire', 'feu', 'le', 'fire', 1, '', 'f', ''], valise: ['Luggage', 'valise', 'la', 'suitcase', 0, '', 'v', ''],
  pierre: ['Rock', 'pierre', 'la', 'stone', 0, '', 'p', '', -1], buche: ['Wood', 'bûche', 'la', 'log', 0, '', 'b', '', 1],
  feuille: ['Fallen leaf', 'feuille', 'la', 'leaf', 0, '', 'f', '', 1], plume: ['Feather', 'plume', 'la', 'feather', 0, '', 'p', '', 1],
  bouee: ['Ring buoy', 'bouée', 'la', 'rubber ring', 0, '', 'b', '', 1], cuillere: ['Spoon', 'cuillère', 'la', 'spoon', 0, '', 'k', '', -1],
  piece: ['Coin', 'pièce', 'la', 'coin', 0, '', 'p', '', -1], ancre: ['Anchor', 'ancre', "l'", 'anchor', 0, '', '', '', -1],
  canardb: ['Duck', '', '', '', 0, '', '', ''],
};
delete IMG.canardb;
/* illustrations sans mot (histoires, fêtes, gommettes) */
const IMG2 = {
  h_poussin0: 'Hatching chick', h_poussin1: 'Front-facing baby chick', h_poule: 'Chicken', h_pousse: 'Seedling', h_pot: 'Potted plant', h_tournesol: 'Sunflower',
  h_bol: 'Bowl with spoon', h_part: 'Shortcake', h_brosse: 'Toothbrush', h_sac: 'Backpack', h_ecole: 'School', h_flocon: 'Snowflake', h_bonhomme: 'Snowman', h_goutte: 'Droplet',
  h_nuage: 'Cloud', h_pluie: 'Cloud with rain', h_arc: 'Rainbow', h_enfant: 'Child', h_adulte: 'Woman', h_vieux: 'Old woman', h_chenille: 'Bug', h_fleurp: 'Cherry blossom', h_pverte: 'Green apple', h_tarte: 'Pie',
  h_lever: 'Sunrise', h_coucher: 'Sunset', h_douche: 'Bathtub', h_dodo: 'Sleeping face',
  f_sapin: 'Christmas tree', f_cloche: 'Bell', f_citrouille: 'Jack-o-lantern', f_fantome: 'Ghost', f_bonbon: 'Candy', f_sucette: 'Lollipop', f_coeur: 'Red heart', f_coeur2: 'Sparkling heart', f_lettre: 'Love letter',
  f_confettis: 'Confetti ball', f_ballon: 'Balloon', f_popper: 'Party popper', f_masques: 'Performing arts', f_crepe: 'Pancakes', f_bouquet: 'Bouquet', f_glace: 'Soft ice cream', f_parasol: 'Beach with umbrella', f_lampion: 'Red paper lantern',
  f_feu: 'Fireworks', f_etincelle: 'Sparkler', f_notes: 'Musical notes', f_biscuit: 'Cookie', f_donut: 'Doughnut', f_cupcake: 'Cupcake', f_croissant: 'Croissant', f_chataigne: 'Chestnut', f_erable: 'Maple leaf', f_trefle: 'Four leaf clover',
  f_pasteque: 'Watermelon', f_muguet: 'Hyacinth', f_araignee: 'Spider', f_chauve: 'Bat', f_luge: 'Sled', f_licorne: 'Unicorn', f_dragon: 'Dragon', f_dino: 'Sauropod', f_trex: 'T-rex', f_baleine: 'Spouting whale', f_pieuvre: 'Octopus', f_pingouin: 'Penguin', f_loutre: 'Otter',
  f_tresor: 'Gem stone', f_trophee: 'Trophy', f_baguette: 'Magic wand', f_montgolfiere: 'Balloon', f_manege: 'Carousel horse', f_grande_roue: 'Ferris wheel', f_cirque: 'Circus tent', f_paon: 'Peacock', f_flamant: 'Flamingo', f_paresseux: 'Sloth', f_raton: 'Raccoon', f_phoque: 'Seal',
};

/* ---- l'histoire de grande section : 6 décors, de l'aube à la nuit ---- */
let CHAPITRES = [
  { id: 'clairiere', nom: 'La clairière', hote: 'ecureuil', jeux: ['cueillette', 'lettres', 'perles', 'hello'], bonus: 'ballons' },
  { id: 'verger', nom: 'Le verger', hote: 'lapin', jeux: ['marche', 'gouter', 'attaque', 'couleurs'], bonus: 'gourmandises' },
  { id: 'etang', nom: "L'étang", hote: 'grenouille', jeux: ['syllabes', 'flotte', 'pont', 'rimes'], bonus: 'coucou' },
  { id: 'village', nom: 'Le village', hote: 'souris', jeux: ['bus', 'vitrail', 'emotions', 'ecritures', 'orchestre'], bonus: 'gateau' },
  { id: 'montagne', nom: 'La montagne', hote: 'husky', jeux: ['rang', 'chemin', 'semaine', 'animals', 'corps'], bonus: 'luge' },
  { id: 'nuit', nom: 'La colline aux étoiles', hote: 'chouette', jeux: ['eclair', 'histoire', 'trace', 'mot', 'constellation'], bonus: 'feux' },
];
const DOMAINES = { fr: ['Langage', '#E8785A'], ma: ['Nombres et formes', '#4E9AA8'], mo: ['Découvrir le monde', '#7FA650'], ar: ['Arts et musique', '#C77FB0'], en: ['Anglais', '#5B7FC7'] };
/* id : [titre, domaine, compétence du programme, hôte, réplique de l'hôte, image d'icône] */
const JEUX = {
  cueillette: ['La cueillette', 'ma', 'Réaliser une collection de 1 à 10 objets (au-delà au niveau 3)', 'ecureuil', "Coucou Filou ! Le vent a secoué mon pommier. Tu m'aides à remplir mon panier ?", 'pomme'],
  lettres: ['La chasse aux lettres', 'fr', 'Reconnaître et nommer les lettres en capitale, en script et en cursive', 'herisson', "Oh là là ! Mes lettres se sont envolées dans des bulles. Attrape-les !", null],
  perles: ['Le collier de perles', 'ma', 'Repérer et prolonger un motif organisé', 'ecureuil', "Je fabrique un collier pour maman. Tu devines quelle perle vient après ?", null],
  hello: ['Hello papillons !', 'en', 'Éveil à l’anglais : les couleurs, compter jusqu’à trois', 'chat', "Hello ! Moi, c'est Kitty. Je parle anglais. Tu joues avec mes papillons ?", 'papillon'],
  marche: ['Le petit marché', 'fr', 'Ranger des mots par catégories', 'lapin', "Bienvenue au verger ! Le vent a tout mélangé sur mon marché. On range ?", 'carotte'],
  gouter: ['Le goûter', 'ma', 'Comparer des quantités : plus, moins, autant', 'lapin', "C'est l'heure du goûter ! Mais qui a la plus grosse part ?", 'fraise'],
  attaque: ['Le panier des sons', 'fr', 'Repérer les mots qui commencent par le même son', 'herisson', "Mes paniers sont magiques. Ils n'aiment que les mots qui commencent pareil !", 'moto'],
  couleurs: ['La marmite aux couleurs', 'ar', 'Mélanger les couleurs et observer le résultat', 'lapin', "Je repeins ma barrière. Mais il me manque des couleurs. On les fabrique ?", null],
  syllabes: ['Les sauts de Rainette', 'fr', 'Compter les syllabes orales d’un mot', 'grenouille', "Croa ! Moi, je saute une fois pour chaque syllabe. À toi de frapper le tambour !", 'tambour'],
  flotte: ['Ça flotte ou ça coule ?', 'mo', 'Observer la matière : ce qui flotte, ce qui coule', 'grenouille', "Plouf ! Le vent a fait tomber plein de choses dans mon étang. Tu devines la suite ?", 'bateau'],
  pont: ['Le pont de planches', 'ma', 'Compléter et décomposer les nombres jusqu’à 10', 'ecureuil', "Le pont est cassé ! Il manque des planches. Compte bien, et on pourra traverser.", 'buche'],
  rimes: ['Les barques qui riment', 'fr', 'Repérer les mots qui riment', 'grenouille', "Sur mon étang, les barques ne prennent que les mots qui riment. Croa, croa !", 'mouton'],
  bus: ['Le bus de la forêt', 'ma', 'Résoudre des petits problèmes : ajouter, retirer', 'souris', "Tut tut ! Bienvenue au village. Tu m'aides à compter les voyageurs du bus ?", 'bus'],
  vitrail: ['Le vitrail', 'ma', 'Reconnaître et assembler des formes planes', 'souris', "Le vent a cassé mon beau vitrail. Remets chaque morceau à sa place !", null],
  emotions: ['Comment tu te sens ?', 'mo', 'Reconnaître et nommer les émotions', 'ours', "Bonjour, moi c'est Moka. Parfois je ris, parfois je pleure. Tu devines ce que je ressens ?", null],
  ecritures: ['Les lettres jumelles', 'fr', 'Associer capitale, script et cursive', 'souris', "Chaque lettre a une jumelle qui s'écrit autrement. Retrouve les paires !", null],
  orchestre: ["L'orchestre", 'ar', 'Écouter, mémoriser et reproduire une suite de sons', 'ours', "On répète pour la fête de ce soir ! Écoute bien, et rejoue la même musique.", 'trompette'],
  rang: ['La course des escargots', 'ma', 'Repérer un rang : premier, deuxième, troisième…', 'husky', "Ouaf ! Moi, c'est Flocon. La course des escargots commence. Qui est troisième ?", 'escargot'],
  chemin: ['Le chemin de Filou', 'mo', 'Se repérer dans l’espace et coder un déplacement', 'husky', "Il y a du brouillard sur la montagne. Montre le chemin avec des flèches !", null],
  semaine: ['Le train du temps', 'mo', 'Les jours de la semaine et les saisons', 'herisson', "En voiture ! Mon petit train a perdu l'ordre des wagons. Tu m'aides ?", 'train'],
  animals: ['Hello animals!', 'en', 'Éveil à l’anglais : les animaux', 'chat', "Hello ! C'est encore Kitty. Mes amis se cachent. Tu les trouves en anglais ?", 'lion'],
  corps: ['Moka a dit', 'mo', 'Nommer les parties du corps et les articulations (et en anglais)', 'ours', "On fait de la gym avant de grimper ! Moka a dit : écoute bien.", null],
  eclair: ['Les lucioles éclair', 'ma', 'Reconnaître une quantité d’un coup d’œil', 'chouette', "Hou, hou ! La nuit tombe. Mes lucioles s'allument, mais pas longtemps. Ouvre l'œil !", null],
  histoire: ['Au coin du feu', 'mo', 'Ranger des images dans l’ordre : d’abord, ensuite, enfin', 'ours', "Viens te réchauffer près du feu. Je te raconte une histoire. Mais dans quel ordre ?", 'feu'],
  trace: ['La plume de lumière', 'fr', 'Tracer des graphismes, des chiffres, des lettres', 'chouette', "Ma plume écrit avec de la lumière. Suis la luciole avec ton doigt.", 'plume'],
  mot: ['Les mots du ciel', 'fr', 'Écrire un mot avec un modèle, puis son prénom', 'chouette', "Les étoiles ont envie d'écrire des mots. Tu poses les lettres dans l'ordre ?", null],
  constellation: ['Les constellations', 'ma', 'Suivre l’ordre des nombres, jusqu’à 30', 'chouette', "Regarde le ciel ! Relie les étoiles, et un animal va apparaître.", 'etoile'],
};
const BONUS = { ballons: ['Les ballons', 'f_montgolfiere'], gourmandises: ['Pluie de gourmandises', 'f_cupcake'], coucou: ['Coucou !', 'hibou'], gateau: ['Le gâteau de la fête', 'gateau'], luge: ['La grande glissade', 'f_luge'], feux: ["Le feu d'artifice", 'f_feu'] };
const ORDRE_GS = [].concat(...CHAPITRES.map((c) => c.jeux));

const PERSOS = { renard: ['Filou', 1.12], ecureuil: ['Noisette', 1.2], lapin: ['Pompon', 1.16], herisson: ['Piquot', 1.06], grenouille: ['Rainette', 1.14], souris: ['Mimi', 1.26], ours: ['Moka', 0.84], husky: ['Flocon', 0.95], chouette: ['Madame Hulotte', 0.93], chat: ['Kitty', 1.1] };
/* la phrase par laquelle chacun se présente */
const PRESENTE = { renard: 'ui.bonjour', ecureuil: 'i.cp_dizaines', lapin: 'i.marche', herisson: 'i.lettres', grenouille: 'i.syllabes', souris: 'i.ms_grave', ours: 'i.emotions', husky: 'i.rang', chouette: 'i.ps_jour', chat: 'i.ps_hello', poussin: 'h.ps.3', e: 'c.hello.jaune3' };
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const SAISONS4 = ['printemps', 'été', 'automne', 'hiver'];
const NB = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt', 'vingt et un', 'vingt-deux', 'vingt-trois', 'vingt-quatre', 'vingt-cinq', 'vingt-six', 'vingt-sept', 'vingt-huit', 'vingt-neuf', 'trente'];
const NB_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const ORD = ['', 'premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième'];
const LETTRES_NOM = { A: 'a', B: 'bé', C: 'cé', D: 'dé', E: 'eu', F: 'èf', G: 'gé', H: 'hache', I: 'i', J: 'ji', K: 'ka', L: 'èl', M: 'èm', N: 'èn', O: 'o', P: 'pé', Q: 'ku', R: 'èr', S: 'èss', T: 'té', U: 'u', V: 'vé', W: 'double vé', X: 'ix', Y: 'i grec', Z: 'zèd' };
const COUL = { rouge: ['red', '#E2574C'], bleu: ['blue', '#4A8FD6'], jaune: ['yellow', '#F6C945'], vert: ['green', '#63AE5C'], orange: ['orange', '#F0913C'], rose: ['pink', '#F19AB8'], violet: ['purple', '#9468BE'], blanc: ['white', '#FFFDF7'] };
const CATS = { fruit: 'les fruits', legume: 'les légumes', animal: 'les animaux', habit: 'les vêtements', vehicule: 'les véhicules', instrument: 'les instruments de musique', jouet: 'les jouets' };
const CORPS_FR = { tete: 'la tête', nez: 'le nez', oreille: "l'oreille", bouche: 'la bouche', oeil: "l'œil", ventre: 'le ventre', main: 'la main', pied: 'le pied', genou: 'le genou', coude: 'le coude', epaule: "l'épaule", poignet: 'le poignet', cheville: 'la cheville' };
const CORPS_EN = { tete: 'head', nez: 'nose', oreille: 'ear', bouche: 'mouth', oeil: 'eye', ventre: 'tummy', main: 'hand', pied: 'foot', genou: 'knee', coude: 'elbow', epaule: 'shoulder' };
const EMO = { joie: 'Il est joyeux !', tristesse: 'Il est triste.', colere: 'Il est en colère !', peur: 'Il a peur.', surprise: 'Il est surpris !', fierte: 'Il est fier !' };
const EMO_SIT = [
  ['joie', "C'est l'anniversaire de Moka. Tous ses amis sont venus !"], ['joie', "Il fait beau, et Moka joue dehors avec Filou."],
  ['tristesse', "Moka a perdu son doudou préféré."], ['tristesse', "Son meilleur copain déménage très loin."],
  ['colere', "Quelqu'un a cassé sa tour de cubes, exprès !"], ['colere', "On lui a pris son ballon sans demander."],
  ['peur', "Boum ! Il y a un gros orage, et tout est noir."], ['peur', "Moka entend un drôle de bruit sous son lit."],
  ['surprise', "Oh ! Une boîte s'ouvre toute seule !"], ['surprise', "Un lapin sort du chapeau du magicien !"],
  ['fierte', "Moka a fait du vélo tout seul, pour la première fois."], ['fierte', "Il a fini son grand puzzle, sans aide."],
];
const HISTOIRES = [
  { n: 3, im: ['oeuf', 'h_poussin0', 'h_poule'], fin: "D'abord l'œuf, ensuite le poussin qui sort, et enfin la poule !" },
  { n: 3, im: ['h_pousse', 'h_pot', 'h_tournesol'], fin: "D'abord une petite pousse, ensuite des feuilles, et enfin une belle fleur !" },
  { n: 3, im: ['h_nuage', 'h_pluie', 'h_arc'], fin: "D'abord un nuage, ensuite la pluie, et enfin un arc-en-ciel !" },
  { n: 3, im: ['h_flocon', 'h_bonhomme', 'h_goutte'], fin: "D'abord la neige tombe, ensuite on fait un bonhomme, et enfin il fond !" },
  { n: 3, im: ['h_bol', 'gateau', 'h_part'], fin: "D'abord on mélange, ensuite le gâteau est prêt, et enfin on mange une part !" },
  { n: 4, im: ['oeuf', 'h_poussin0', 'h_poussin1', 'h_poule'], fin: "L'œuf, le poussin qui sort, le poussin tout seul, puis la poule. Bravo !" },
  { n: 4, im: ['bebe', 'h_enfant', 'h_adulte', 'h_vieux'], fin: "Le bébé, l'enfant, la maman, puis la grand-mère. On grandit tous !" },
  { n: 4, im: ['h_fleurp', 'h_pverte', 'pomme', 'h_tarte'], fin: "La fleur, la petite pomme verte, la pomme mûre, puis la tarte !" },
  { n: 4, im: ['lit', 'h_brosse', 'h_sac', 'h_ecole'], fin: "On se lève, on se brosse les dents, on prend son sac, et on va à l'école !" },
  { n: 5, im: ['h_lever', 'h_brosse', 'h_sac', 'h_ecole', 'h_dodo'], fin: "Le soleil se lève, on se brosse les dents, on prend son sac, on va à l'école, et le soir, on dort !" },
  { n: 5, im: ['h_fleurp', 'h_pverte', 'pomme', 'h_tarte', 'h_part'], fin: "La fleur, la petite pomme verte, la pomme mûre, la tarte, et on en mange une part !" },
];
const MOTS_L = [
  ['chat', 'loup', 'ours', 'nid', 'lit', 'bus', 'pain', 'moto', 'lune', 'coq'],
  ['lapin', 'robot', 'koala', 'avion', 'panda', 'vache', 'velo', 'sapin', 'train', 'tigre', 'fleur'],
  ['mouton', 'cochon', 'canard', 'ballon', 'souris', 'maison', 'citron', 'tortue', 'bateau', 'renard'],
  ['fraise', 'girafe', 'carotte', 'camion', 'poisson', 'banane', 'chapeau', 'voiture', 'cerise', 'tambour'],
  ['robot', 'avion', 'panda', 'vache', 'sapin', 'train', 'tigre', 'fleur', 'lapin', 'mouton', 'tortue'],
];
const SAIS_SIT = [["Il neige, et on met des gants.", 3], ["Les feuilles tombent des arbres.", 2], ["Les arbres sont en fleurs, et les oiseaux font leur nid.", 0], ["Il fait très chaud, on se baigne.", 1], ["On ramasse des marrons et des champignons.", 2], ["On construit un bonhomme de neige.", 3], ["On mange des glaces sur la plage.", 1], ["Les petits agneaux naissent dans les prés.", 0]];

/* ---- toutes les phrases parlées : clé -> [voix, texte] ; voix : n = narratrice, e = anglais, sinon un personnage ---- */
function toutesLesVoix() {
  const v = {}, N = (k, t) => (v[k] = ['n', t]), EN = (k, t) => (v[k] = ['e', t]), P = (k, p, t) => (v[k] = [p, t]);
  // interface
  N('ui.titre', 'Petites Pattes !'); N('ui.qui', "Qui joue aujourd'hui ?"); N('ui.histoire', "L'histoire !"); N('ui.libre', 'Les jeux !'); N('ui.album', "L'album de gommettes !"); N('ui.annees', 'Choisis ta classe !');
  N('ui.gs', 'Grande section !'); N('ui.ps', 'Petite section. Bientôt !'); N('ui.ms', 'Moyenne section. Bientôt !'); N('ui.cp', 'Le C P. Bientôt !'); N('ui.parents', "Ici, c'est pour les parents."); N('ui.verrou', "Chut ! Celui-là, on le découvre d'abord dans l'histoire.");
  N('ui.pause', "Tu as très bien joué ! C'est l'heure de faire une pause."); N('ui.gommette', 'Oh ! Une nouvelle gommette !'); N('ui.bonus', 'Jeu surprise !'); N('ui.encore', 'On rejoue ?'); N('ui.choisis', 'Choisis un jeu !'); N('ui.bientot', 'Bientôt !');
  P('ui.bonjour', 'renard', "Bonjour ! Moi, c'est Filou. Tu viens jouer ?"); P('ui.revoila', 'renard', 'Te revoilà ! On continue ?');
  // bravo, encouragements
  ['Bravo !', 'Super !', "Oui, c'est ça !", 'Génial !', 'Bien joué !', 'Magnifique !', 'Youpi !', 'Parfait !', "Quel talent !", 'Tu es un champion !'].forEach((t, i) => N('ok.' + i, t)); v['ok.9'][1] = "C'est exactement ça !";
  ['Essaie encore !', 'Presque !', 'Pas tout à fait. On recommence ?', 'Regarde bien.', "Prends ton temps."].forEach((t, i) => N('ko.' + i, t));
  ["Bravo ! Tu as retrouvé une luciole !", "Magnifique ! Une luciole revient !", "Tu as réussi ! Merci pour ton aide !"].forEach((t, i) => N('fin.' + i, t)); N('fin.libre', "Bravo ! Quel beau travail !");
  // histoire
  N('h.intro1', "Chaque soir, le Grand Chêne s'illumine de lucioles."); N('h.intro2', "Mais cette nuit, un grand vent a soufflé, et toutes les lucioles se sont envolées !"); P('h.intro3', 'renard', "N'aie pas peur ! On va les retrouver ensemble. Suis-moi !");
  ["La clairière. Le soleil se lève !", "Le verger. Mmm, ça sent bon !", "L'étang. Attention à ne pas glisser !", "Le village. Tout le monde est là !", "La montagne. On grimpe !", "La colline aux étoiles. La nuit est tombée."].forEach((t, i) => N('h.ch' + i, t));
  N('h.finch', "Bravo ! Toutes les lucioles d'ici sont retrouvées. Jeu surprise !"); N('h.fin1', "Regarde ! Le Grand Chêne s'illumine à nouveau !"); P('h.fin2', 'renard', "On a réussi, grâce à toi ! Merci, petit champion des lucioles !"); v['h.fin2'][1] = "On a réussi, grâce à toi ! Tu es formidable !"; N('h.touche', 'Touche la lanterne qui brille.');
  for (const id of ORDRE_GS) { P('i.' + id, JEUX[id][3], JEUX[id][4]); N('t.' + id, JEUX[id][0].replace('Hello papillons !', 'Hello, papillons !').replace('Hello animals!', 'Hello, animals !')); }
  for (const id in BONUS) N('t.' + id, BONUS[id][0]);
  N('b.ballons', 'Éclate tous les ballons !'); N('b.gourmandises', 'Attrape les gourmandises avec le panier !'); N('b.coucou', "Touche les amis qui font coucou !"); N('b.gateau', 'Décore le gâteau comme tu veux !'); N('b.luge', 'Touche pour sauter, et attrape les étoiles !'); N('b.feux', "Touche le ciel, et fais éclater les fusées !");
  // vocabulaire
  for (const id in IMG) { const [, m, a, e] = IMG[id]; N('m.' + id, m + '.'); N('l.' + id, (a === "l'" ? "L'" : a[0].toUpperCase() + a.slice(1) + ' ') + m + ' !'); EN('e.' + id, e[0].toUpperCase() + e.slice(1) + '!'); }
  NB.forEach((t, i) => N('n.' + i, t + (i ? ' !' : '.'))); NB_EN.forEach((t, i) => i && i <= 10 && EN('ne.' + i, t + '!'));
  for (const L in LETTRES_NOM) { N('L.' + L, LETTRES_NOM[L] + ' !'); N('c.lettres.' + L, 'Attrape la lettre, ' + LETTRES_NOM[L] + ' !'); }
  N('L.É', 'é !');
  for (const c in COUL) { N('k.' + c, c + ' !'); EN('ke.' + c, COUL[c][0] + '!'); EN('c.hello.' + c, `Catch the ${COUL[c][0]} butterfly!`); for (const n of [2, 3]) EN('c.hello.' + c + n, `Catch ${NB_EN[n]} ${COUL[c][0]} butterflies!`); }
  // consignes
  for (let i = 1; i <= 15; i++) N('c.cueillette.' + i, i === 1 ? 'Mets une seule pomme dans le panier.' : `Mets ${NB[i]} pommes dans le panier.`); N('c.cueillette.ok', 'Puis, touche le bouton vert.'); N('c.cueillette.trop', 'Il y en a trop !'); N('c.cueillette.pas', "Il n'y en a pas assez !");
  N('c.perles', 'Quelle perle vient après ?'); N('c.marche', 'Range chaque chose dans le bon panier.'); for (const c in CATS) N('cat.' + c, CATS[c] + ' !');
  for (const [k, t] of [['fraise', 'de fraises'], ['cerise', 'de cerises'], ['f_biscuit', 'de biscuits'], ['f_bonbon', 'de bonbons']]) { N('c.plus.' + k, `Qui a le plus ${t} ?`); N('c.moins.' + k, `Qui a le moins ${t} ?`); N('c.autant.' + k, `Qui a autant ${t} que Filou ?`); }
  N('c.attaque', 'Trouve les mots qui commencent comme…'); N('c.attaque2', 'Touche les images qui commencent par le même son.');
  for (const c of ['orange', 'vert', 'violet', 'rose', 'bleu clair', 'marron', 'gris', 'jaune clair']) { N('c.mel.' + c, `Je voudrais du ${c}. Quelles couleurs faut-il mélanger ?`); N('c.fait.' + c, `Tu as fait du ${c} !`); } v['c.mel.orange'][1] = "Je voudrais de l'orange. Quelles couleurs faut-il mélanger ?"; v['c.fait.orange'][1] = "Tu as fait de l'orange !"; N('c.memecoul', 'Prends deux couleurs différentes.');
  N('c.syllabes', 'Combien de syllabes dans…'); N('c.syllabes2', 'Frappe le tambour une fois pour chaque syllabe.'); N('c.syllabes1x', 'Il y a une syllabe !'); for (let i = 2; i <= 4; i++) N('c.syllabes' + i + 'x', `Il y a ${NB[i]} syllabes !`);
  N('c.flotte', 'Est-ce que ça flotte, ou est-ce que ça coule ?'); N('c.flotte.1', 'Ça flotte !'); N('c.flotte.-1', 'Ça coule !');
  for (const n of [4, 5, 6, 7, 8, 9, 10]) N('c.pont.' + n, `Il faut ${NB[n]} planches en tout. Combien en manque-t-il ?`);
  N('c.rimes', 'Quel mot rime avec…');
  for (let i = 1; i <= 8; i++) { N('c.bus.' + i, i === 1 ? "Il y a un voyageur dans le bus." : `Il y a ${NB[i]} voyageurs dans le bus.`); } for (let i = 1; i <= 4; i++) { N('c.monte.' + i, i === 1 ? 'Un voyageur monte !' : `${NB[i][0].toUpperCase() + NB[i].slice(1)} voyageurs montent !`); N('c.desc.' + i, i === 1 ? 'Un voyageur descend !' : `${NB[i][0].toUpperCase() + NB[i].slice(1)} voyageurs descendent !`); } N('c.bus.q', 'Combien sont-ils dans le bus, maintenant ?');
  N('c.vitrail', 'Fais glisser chaque forme à sa place.'); for (const f of ['carré', 'rectangle', 'triangle', 'disque', 'losange', 'demi-disque']) N('f.' + f, `Le ${f} !`);
  EMO_SIT.forEach((s, i) => N('c.emo.' + i, s[1])); N('c.emo.q', 'Comment se sent Moka ?'); for (const e in EMO) N('emo.' + e, EMO[e]);
  N('c.ecritures', 'Retourne deux cartes, et trouve les jumelles.'); N('c.orch.ecoute', 'Écoute bien…'); N('c.orch.toi', 'À toi !');
  for (let i = 1; i <= 10; i++) N('c.rang.' + i, `Touche le ${ORD[i]} escargot !`); N('c.rang.d', 'Touche le dernier escargot !'); for (let i = 2; i <= 4; i++) N('c.rang.f' + i, `Touche l'avant-dernier escargot !`); N('c.rang.info', "Le premier, c'est celui qui est près du drapeau.");
  N('c.chemin', "Aide Filou à rejoindre la tente. Pose les flèches, puis touche le bouton vert."); N('c.chemin2', 'Attrape aussi les étoiles !');
  JOURS.forEach((j, i) => { N('j.' + i, j + '.'); N('c.jour.' + i, `Quel jour vient après ${j} ?`); N('c.javant.' + i, `Quel jour vient avant ${j} ?`); }); SAISONS4.forEach((s, i) => { N('s.' + i, (i === 0 ? 'le ' : "l'") + s + ' !'); N('c.sais.' + i, `Quelle saison vient après ${i === 0 ? 'le ' : "l'"}${s} ?`); }); SAIS_SIT.forEach((s, i) => N('c.sit.' + i, s[0] + " C'est quelle saison ?"));
  for (const id in IMG) if (IMG[id][7] === 'animal') EN('c.where.' + id, `Where is the ${IMG[id][3]}?`);
  for (const c in CORPS_FR) N('c.corps.' + c, `Moka a dit : touche ${CORPS_FR[c]} !`); for (const c in CORPS_EN) EN('c.body.' + c, `Touch the ${CORPS_EN[c]}!`);
  N('c.eclair', 'Regarde bien…'); N('c.eclair.q', 'Combien de lucioles as-tu vues ?');
  N('c.hist0', "Qu'est-ce qui se passe d'abord ?"); N('c.hist1', 'Et ensuite ?'); N('c.hist2', 'Et après ?'); N('c.hist3', 'Et enfin ?'); HISTOIRES.forEach((h, i) => N('hist.' + i, h.fin));
  N('c.trace', 'Suis la luciole avec ton doigt.'); for (const [k, t] of [['vague', 'Les vagues !'], ['pont', 'Les ponts !'], ['boucle', 'Les boucles !'], ['zigzag', 'Les montagnes !'], ['spirale', "L'escargot !"], ['coupe', 'Les coupes !']]) N('g.' + k, t);
  N('c.mot', 'Écris le mot…'); N('c.mot2', 'Pose les lettres dans le même ordre que le modèle.'); N('c.prenom', 'Et maintenant, écris ton prénom !');
  N('c.const.10', "Touche les étoiles dans l'ordre, de un jusqu'à dix."); N('c.const.15', "Touche les étoiles dans l'ordre, de un jusqu'à quinze."); N('c.const.20', "Touche les étoiles dans l'ordre, de un jusqu'à vingt."); N('c.const.30', "Continue jusqu'à trente !"); N('c.const.r', 'Attention, à l’envers ! De dix jusqu’à un.');
  // fêtes
  for (const [k, t] of [['noel', 'Joyeux Noël !'], ['nouvelan', 'Bonne année !'], ['rois', 'Vive les rois et les reines !'], ['chandeleur', 'Miam, des crêpes !'], ['valentin', "C'est la fête de l'amitié !"], ['carnaval', "C'est carnaval !"], ['paques', 'Joyeuses Pâques !'], ['muguet', 'Voilà le muguet !'], ['meres', 'Bonne fête, maman !'], ['musique', "C'est la fête de la musique !"], ['quatorze', "C'est la grande fête, avec un feu d'artifice !"], ['vacances', 'Vive les vacances !'], ['rentree', "C'est la rentrée !"], ['halloween', 'Bouh ! Joyeux Halloween !']]) N('fete.' + k, t);
  return v;
}

