# Petites Pattes

Jeu éducatif de la petite section au CP : 91 jeux (20 en PS, 20 en MS, 27 en GS, 24 en CP), 8 bonus et une histoire par classe, plus un kiosque à musique (6 ateliers, 6 jeux).

## Mettre en ligne
1. Dépôt GitHub public `petites-pattes`.
2. Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
3. Adresse : `https://germyzzr.github.io/petites-pattes/`

Ensuite, chaque envoi sur `main` met à jour tous les appareils tout seul.

## Code
- `dev/src/donnees.js` : mots, consignes, histoire. `fetes.js` : saisons et fêtes. `decor.js`, `persos.js` : dessins. `donnees2.js` : les quatre classes et leurs contenus. `jeux1` à `jeux4.js` : grande section ; `jeux-ps`, `jeux-ms`, `jeux-cp`, `jeux-cp2` (jeux d'action) : les autres classes; `musique.js` : le kiosque à musique. `bonus.js`, `scenes.js`, `parents.js`.
- `python3 dev/build.py N` assemble le jeu (N = numéro de version, à augmenter à chaque envoi).
- `dev/outils/` : fabrication des voix, musiques et images.

## Crédits
Illustrations Fluent Emoji (Microsoft, MIT). Voix Kokoro (Apache 2.0), corpus SIWIS (CC BY 4.0), Jenny (Dioco), Supertonic 3 (Supertone, MIT). Instruments GeneralUser GS (S. Christian Collins). Polices Fredoka, Andika, Playwrite France (SIL OFL). QR code : qrcode-generator (MIT).
