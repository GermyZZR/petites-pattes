# textes -> dev/src/textes-plus.js (présentations, encouragements, saisons, devinettes) ; lancer après toute modification des textes
import importlib.util,json,pathlib
D=pathlib.Path(__file__).resolve().parents[1]; sp=importlib.util.spec_from_file_location('tv',D/'outils/textes-voix.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
T={k:[v,t] for k,v,t in m.tout() if not k.startswith('his.')}
(D/'src/textes-plus.js').write_text("'use strict';\n/* phrases ajoutées en décembre 2026 (généré par outils/textes-jeu.py) */\nconst TPLUS = "+json.dumps(T,ensure_ascii=False,separators=(',',':')).replace("’","'")+";\n"); print(len(T))
