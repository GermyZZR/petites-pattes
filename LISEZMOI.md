# Petites Pattes

Jeu éducatif pour les enfants de maternelle et de CP. Première partie : la grande section (27 jeux, 6 bonus, une histoire en 6 décors).

## Mettre en ligne
1. Dépôt GitHub public `petites-pattes`.
2. Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
3. Adresse : `https://germyzzr.github.io/petites-pattes/`

Ensuite, chaque envoi sur `main` met à jour tous les appareils tout seul.

## Code
- `dev/src/donnees.js` : mots, consignes, histoire. `fetes.js` : saisons et fêtes. `decor.js`, `persos.js` : dessins. `jeux1` à `jeux4.js` : les jeux. `bonus.js`, `scenes.js`, `parents.js`.
- `python3 dev/build.py N` assemble le jeu (N = numéro de version, à augmenter à chaque envoi).
- `dev/outils/` : fabrication des voix, musiques et images.

## Crédits
Illustrations Fluent Emoji (Microsoft, MIT). Voix Kokoro (Apache 2.0), corpus SIWIS (CC BY 4.0). Instruments GeneralUser GS (S. Christian Collins). Polices Fredoka, Andika, Playwrite France (SIL OFL). QR code : qrcode-generator (MIT).
