'use strict';
/* ===== Base commune à tous les mini-jeux ===== */
const CLASSES = {}, chapDe = (id) => (enMus(id) ? MCH : null) || CHAPITRES.find((c) => c.jeux.includes(id) || c.bonus === id) || [].concat(...Object.values(CLS).map((c) => c.chap)).find((c) => c.jeux.includes(id) || c.bonus === id);
class Jeu extends Sc {
  constructor(id, histoire) {
    super(); this.id = id; this.hist = histoire; this.J = JEUX[id] || [BONUS[id][0], 'mo', 0, 'chouette']; this.ch = chapDe(id) || CHAPITRES[0]; this.bi = this.ch.id; this.hote = this.J[3]; this.N = 5; this.i = -1; this.err = 0; this.errT = 0; this.nmax = nivMax(id); this.niv = Math.min(this.nmax, (prof() && prof().niv[id]) || (enMus(id) && ['gs', 'cp'].includes(CLA.id) ? 2 : 1)); this.rea = 0; this.hx = SL + 86; this.hs = .92; this.cam = Math.max(0, ORDRE_JEUX.indexOf(id)) * 340; this.cons = []; this.cible = null;
    this.bouton({ x: SL + 34, y: 48, r: 34, c: PAL.orange, ic: 'home', toujours: 1, tap: () => go(() => (this.hist ? new Carte() : chezLui(this.id))) }); this.oreille = this.bouton({ x: W - SRI - 34, y: 48, r: 34, c: PAL.bleu, ic: 'oreille', toujours: 1, tap: () => this.redis() });
  }
  get X0() { return SL + 176; } get X1() { return W - SRI - 24; } get cx() { return (this.X0 + this.X1) / 2; }
  enter() { this.dec = decor(this.bi); this.amb = new Ambiance(this.bi, .5); musique(this.mus || (this.bi === 'nuit' ? musDe('calme') : musDe('jeu', Math.max(0, ORDRE_JEUX.indexOf(this.id))))); this.busy = true; if (this.prepare) this.prepare(); this.debut(); }
  async debut() { await wait(.35); const p = prof(); if (!p.fait[this.id] || this.hist) await dit('@hote', 'i.' + this.id); else await dit('t.' + this.id); if (scene === this) this.suite(); }
  async suite() { this.i++; if (this.i >= this.N) return this.fin(); this.seul(); this.cible = null; this.cons = []; if (!this.garde) this.vide(this.permanent); await this.tour(this.i); this.busy = false; this.inact = 0; this.redis(); }
  /* la main d'aide s'en va dès qu'on réussit (ou qu'on touche une réponse) ; elle ne revient qu'après deux nouvelles erreurs de suite ou un long silence */
  seul() { this.errT = 0; this.aide = 0; this.dejaDit = 0; }
  down(x, y) { if (!this.busy && this.aide) { const o = this.touche(x, y); if (o ? !o.btn : this.vaDown) this.aide = 0; } super.down(x, y); }
  redis() { this.inact = 0; if (this.rejoue && !this.busy) this.rejoue(); else dit(...this.cons); }
  /* bonne réponse : fête, puis question suivante */
  async ok(x, y, ...apres) { if (this.busy) return; this.busy = true; this.seul(); this.rea = 1; this.cible = null; burst(x, y, 22); sfx(pick(['ok', 'ok2'])); await wait(.25); await dit(...apres, 'ok.' + rint(0, 9)); await wait(.2); if (this.sortie) await this.sortie(); this.suite(); }
  petit(x, y) { this.seul(); burst(x, y, 8, { v: 220 }); sfx('gomme', .6); }
  ko(o, ...dire) { this.err++; this.errT++; if (o) o.sh = 1; this.rea = -1; sfx('ko', .8); dit(...(dire.length ? dire : ['ko.' + rint(0, 4)])); this.aide = this.errT >= 2; }
  async fin() {
    this.busy = true; const p = prof(), d = p.fait[this.id] = (p.fait[this.id] || 0) + 1; const mu = enMus(this.id), facile = this.err <= (mu ? 1 : 2); /* réussi facilement : on monte d'un niveau */
    p.niv[this.id] = facile ? Math.min(this.nmax, this.niv + 1) : this.err > (mu ? 5 : 7) ? Math.max(1, this.niv - 1) : this.niv; this.monte = p.niv[this.id] > this.niv ? p.niv[this.id] : 0;
    const e = p.err[this.id] = p.err[this.id] || []; e.push(this.err); if (e.length > 6) e.shift(); const avance = this.hist && ORDRE_JEUX[pc().pas] === this.id; if (avance) pc().pas++; const gm = nouvelleGommette(p); save(); go(() => new Victoire(this, avance, gm), true);
  }
  update(dt) { this.tick(dt); this.amb && (this.rea = lerp(this.rea, 0, dt * 1.1)); if (!this.busy && !AU.parle) { this.inact += dt; if (this.inact > 11) { this.aide = this.cible && this.dejaDit; this.dejaDit = 1; this.redis(); } } if (this.maj) this.maj(dt); }
  fond(g, dt) { this.dec.draw(g, this.cam + Math.sin(TT * .1) * 30); }
  hoteD(g) { const y = this.dec.ys + 14; perso(g, this.hote, this.hx, y, this.hs, { dir: .8, mouth: AU.qui === 'hote' ? bouche() : 0, arm: this.rea > .25 ? 'up' : AU.qui === 'hote' ? 'wave' : null, rire: this.rea > .25, mood: this.rea < -.35 ? 'surprise' : 'joie', jump: this.rea > .2 ? Math.abs(Math.sin(TT * 9)) * 26 : 0 }); }
  draw(g, dt) {
    this.fond(g, dt); if (this.dessous) this.dessous(g, dt); if (this.hote && !this.sansHote) this.hoteD(g); this.dessineO(g); if (this.dessus) this.dessus(g, dt); this.amb.draw(g, dt); guirlandeFete(g, -10); this.progres(g);
    if (!this.busy && this.cible && this.aide) { const c = typeof this.cible === 'function' ? this.cible() : this.cible; if (c) main(g, c.x, c.y, .95); }
  }
  progres(g) { const n = this.N, e = Math.min(34, 330 / n), w = n * e + 26, x = W / 2; g.fillStyle = 'rgba(80,45,45,.16)'; rr(g, x - w / 2, 21, w, 42, 21); g.fill(); g.fillStyle = 'rgba(255,248,233,.92)'; rr(g, x - w / 2, 16, w, 42, 21); g.fill(); for (let i = 0; i < n; i++) { const X = x - (n - 1) * e / 2 + i * e; if (i < this.i) { g.globalAlpha = .8; g.drawImage(halo('#F6C945'), X - 21, 16, 42, 42); g.globalAlpha = 1; g.fillStyle = '#F0BA3F'; star(g, X, 37, 11); g.fill(); } else { g.fillStyle = i === this.i ? '#EBCB9C' : '#EEDFC6'; g.beginPath(); g.arc(X, 37, i === this.i ? 7 : 5.5, 0, TAU); g.fill(); } } }
  /* tuile de réponse */
  tuile(x, y, w, h, contenu, tap, o = {}) { return app(this.add(Object.assign({ x, y, w, h, tap, dr: (g, b) => carte(g, 0, 0, w, h, { c: b.c, bord: b.bord, in: (k) => contenu(k, b) }) }, o)), o.d || 0); }
  rangee(n, l, y, fn, cx = this.cx) { const e = Math.min(l + 34, (this.X1 - this.X0) / n); return range(0, n - 1).map((i) => fn(cx + (i - (n - 1) / 2) * e, y, i)); }
  nombres(bon, max, n, y, points) { const s = new Set([bon]); let g = 0; while (s.size < n && g++ < 99) { const v = bon + pick([-2, -1, 1, 2, 3, -3]); if (v >= 1 && v <= max) s.add(v); } const l = [...s].sort((a, b) => a - b); return this.rangee(l.length, 124, y, (x, Y, i) => { const v = l[i], t = this.tuile(x, Y, 124, points ? 150 : 132, (g) => { txt(g, v, 0, points ? -20 : 4, 84, ENCRE); if (points) pts(g, v, 0, 46, 7); }, () => { if (v === bon) { t.bord = '#8CCB7A'; this.bien(t); } else this.ko(t, 'n.' + v, 'ko.' + rint(0, 4)); }, { d: i * .08 }); if (v === bon) this.cible = t; return t; }); }
}
/* nombre de niveaux de chaque jeu */
const NMAX = { ms_labyrinthe: 7, orchestre: 7, ps_puzzle: 6, eclair: 6, chemin: 6, constellation: 6 };
const nivMax = (id) => NMAX[id] || 5;
const DE = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
function constel(n) { if (n <= 6) return DE[n]; const a = DE[5].map(([x, y]) => [x - 1.7, y]), b = DE[n - 5].map(([x, y]) => [x + 1.7, y]); return a.concat(b); }
function pts(g, n, x, y, r, c = '#E8785A') { g.fillStyle = c; const m = n > 5 ? [5, n - 5] : [n]; m.forEach((k, j) => { for (let i = 0; i < k; i++) { g.beginPath(); g.arc(x + (i - (k - 1) / 2) * r * 2.7, y + (m.length > 1 ? (j - .5) * r * 2.6 : 0), r, 0, TAU); g.fill(); } }); }
/* gommettes : au hasard, en priorité celles qu'on n'a pas, avec des gommettes spéciales pendant les fêtes */
const ALBUM = ['renard', 'lapin', 'ours', 'grenouille', 'ecureuil', 'herisson', 'hibou', 'souris', 'chat', 'chien', 'lion', 'elephant', 'girafe', 'zebre', 'panda', 'koala', 'singe', 'tigre', 'dauphin', 'tortue', 'papillon', 'coccinelle', 'perroquet', 'f_pingouin', 'f_flamant', 'f_paon', 'f_loutre', 'f_paresseux', 'f_raton', 'f_phoque', 'f_baleine', 'f_pieuvre', 'f_licorne', 'f_dragon', 'f_dino', 'f_trex', 'fusee', 'train', 'avion', 'tracteur', 'f_montgolfiere', 'f_grande_roue', 'f_manege', 'chateau', 'robot', 'h_arc', 'f_tresor', 'f_baguette'];
const ALBUM_FETE = [...new Set([].concat(...Object.values(FETES).map((f) => f.gom || [])))].filter((x) => !ALBUM.includes(x));
function nouvelleGommette(p) { let l = ALBUM.filter((x) => !p.gom[x]); const f = FETE ? (FETE.gom || []).filter((x) => !p.gom[x]) : []; const g = f.length && Math.random() < .5 ? pick(f) : l.length ? pick(l) : pick(ALBUM); p.gom[g] = (p.gom[g] || 0) + 1; return g; }
