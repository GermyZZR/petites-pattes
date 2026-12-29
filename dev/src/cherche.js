'use strict';
/* ===== Cherche et trouve : de grands paysages remplis de surprises =====
   1 à 4 : tout tient sur l'écran, de plus en plus rempli ; 5 : paysage à faire défiler ; 6 : il faut en trouver plusieurs ; 7 : seulement les ombres ; 8 : les mots à lire (CP) ou ombres + quantités */
NMAX.cherche = 8;
{ const b = Object.assign({}, BONUS); for (const k in b) delete BONUS[k]; Object.assign(BONUS, { cherche: ['Cherche et trouve', 'livre'] }, b); }
function loupeD(g, s, c = '#B0703C') { g.save(); g.scale(s, s); g.lineCap = 'round'; g.strokeStyle = c; g.lineWidth = 13; g.beginPath(); g.moveTo(15, 15); g.lineTo(34, 34); g.stroke(); g.fillStyle = 'rgba(214,240,250,.75)'; g.beginPath(); g.arc(-6, -6, 25, 0, TAU); g.fill(); g.strokeStyle = '#F0BA3F'; g.lineWidth = 8; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(-6, -6, 15, 3.4, 4.5); g.stroke(); g.restore(); }
IAPP.cherche = (g) => { dimg(g, 'fleur', -26, 20, 40); dimg(g, 'papillon', 26, -24, 38); g.save(); g.translate(0, 2); loupeD(g, 1); g.restore(); dimg(g, 'chat', -6, -4, 36); };
const LIEUX = {
  ferme: { sol: 'vache cochon mouton coq canard cheval chien chat lapin tracteur oeuf carotte patate salade mais fleur souris pomme velo chapeau', p: ['buisson', 'foin', 'rocher'], a: 'arbre' },
  clairiere: { sol: 'renard ecureuil herisson loup ours escargot champignon buche fleur serpent souris hibou nid tortue coccinelle fourmi lapin plume chapeau trottinette', p: ['buisson', 'buisson', 'rocher'], a: 'sapin' },
  plage: { sol: 'bouee crabe tortue ballon poisson ancre lunettes chapeau robe ananas banane valise livre moto trottinette parapluie escargot citron poire bateau', p: ['rocher', 'rocher', 'palme'], a: 'palmier' },
  jungle: { sol: 'lion tigre singe elephant girafe zebre rhinoceros panda koala kangourou serpent tortue ananas banane grenouille escargot chapeau lunettes livre valise', p: ['buisson', 'buisson', 'palme'], a: 'palmier' },
  village: { sol: 'voiture bus camion moto velo trottinette chat chien cadeau parapluie pain gateau valise poupee robot livre cle chapeau guitare tambour', p: ['buisson', 'rocher'], a: 'arbre' },
  verger: { sol: 'pomme poire banane cerise fraise raisin citron ananas fromage pain chocolat gateau carotte brocoli salade oignon cuillere fourmi souris mais', p: ['buisson', 'foin'], a: 'arbre' },
  montagne: { sol: 'mouton loup ours cheval gants echarpe chapeau manteau valise train buche chaussette marteau cle ciseaux crayon renard lapin pantalon tele', p: ['rocher', 'rocher', 'buisson'], a: 'sapin' },
  nuages: { sol: 'nounours poupee robot train ballon yoyo puzzle tambour trompette violon piano guitare flute accordeon couronne livre lit voiture cadeau bateau', p: ['nuage'], a: null },
  nuit: { sol: 'renard loup chat souris herisson nounours livre tele robot savon chaussette pantalon cadeau couronne lit ordi cle chapeau tortue lapin', p: ['buisson', 'rocher'], a: 'sapin' }
};
const CIEL_J = 'abeille papillon avion cerfvolant helico perroquet coccinelle feuille plume ballon'.split(' '), CIEL_N = 'etoile fusee hibou avion helico papillon plume'.split(' ');
const DE_SAISON = { hiver: ['h_bonhomme', 'f_pingouin', 'f_luge'], printemps: ['v_plante', 'h_poussin1', 'h_pousse'], ete: ['f_glace', 'f_pasteque', 'f_flamant'], automne: ['f_erable', 'f_chataigne', 'f_citrouille'] };
/* pas de neige à la plage ni dans la jungle */
function auChaud(id, fn) { const sv = SAISON; if (BIO[id].chaud) SAISON = 'ete'; try { return fn(); } finally { SAISON = sv; } }
BCL.cherche = class extends Jeu {
  constructor(id, h) { super(id, h); this.hote = 'souris'; if (!(prof() && prof().niv[id])) this.niv = { ps: 1, ms: 2, gs: 3, cp: 4 }[CLA.id] || 1; }
  prepare() { this.sansHote = 1; this.N = 3; this.cam2 = this.camT = 0; const p = prof(), d = p.chLieu; let l = shuffle(Object.keys(LIEUX)); if (l[0] === d) l.push(l.shift()); this.lieux = l.slice(0, this.N); p.chLieu = this.lieux[this.N - 1]; this.bi = this.lieux[0]; this.dec = decor(this.bi); this.amb = new Ambiance(this.bi, .4); this.pl = []; this.cb = []; }
  async debut() { await wait(.35); if (!prof().fait[this.id]) await dit('@hote', 'i.ps_pareil'); if (scene === this) this.suite(); }
  async tour(i) {
    const n = this.niv, id = this.lieux[i], L = LIEUX[id], nuit = id === 'nuit'; if (i) { this.bi = id; this.dec = decor(id); this.amb = new Ambiance(id, .4); } this.lieu = id;
    const lg = this.larg = Math.round(W * [1, 1, 1, 1, 1.5, 1.6, 1.8, 2][n - 1]), nb = Math.round([9, 14, 20, 28, 38, 44, 50, 56][n - 1] * clamp(W / 1200, .8, 1.25)), T = [130, 116, 104, 96, 94, 92, 90, 88][n - 1];
    this.cam2 = this.camT = 0; this.vit = 0; this.fin1 = 0; this.fini2 = 0; this.hz = 296; this.mode = n === 7 ? 'ombre' : n === 8 ? (CLA.id === 'cp' ? 'mot' : 'ombre') : 'image';
    /* ce qu'on place : les objets du lieu, quelques-uns dans le ciel, des surprises de saison, puis des objets venus d'ailleurs */
    const nc = Math.max(2, Math.round(nb * .2)), sol = shuffle(L.sol.split(' ')), ciel = shuffle(nuit ? CIEL_N : CIEL_J).filter((k) => !L.sol.split(' ').includes(k)).slice(0, Math.min(6, nc));
    const sais = shuffle((FETE ? FETE.sol.concat(FETE.gom || []) : []).concat(DE_SAISON[SAISON] || []).filter((k, j, a) => a.indexOf(k) === j && !IMG[k] && bout('images', k))).slice(0, n === 1 ? 1 : n < 4 ? 2 : 4);
    const ail = shuffle(Object.keys(IMG).filter((k) => IMG[k][1] && !sol.includes(k) && !CIEL_J.includes(k) && !CIEL_N.includes(k) && !['arbre', 'maison', 'soleil', 'lune', 'chateau', 'sapin', 'feu'].includes(k)));
    const ns = Math.max(5, nb - nc - sais.length), pool = sol.concat(n > 2 ? ail : []), dans = pool.slice(0, ns);
    /* les cibles */
    const mot = this.mode === 'mot', nq = mot ? 6 : [3, 4, 5, 6, 6, 5, 6, 7][n - 1], bonK = (k) => aVoix('l.' + k) && (!mot || IMG[k][1].length < 8), cc = shuffle(ciel.filter(bonK)).slice(0, n > 1 ? 1 : 0), cs = shuffle(dans.filter(bonK)).slice(0, nq - cc.length), Q = shuffle(cs.concat(cc)), mult = {}; Q.forEach((k) => (mult[k] = 1)); if (n === 6 || n === 8) cs.slice(0, n === 6 ? 3 : 2).forEach((k, j) => (mult[k] = 2 + (j + i) % 3));
    let S = dans.slice(); for (const k in mult) for (let q = 1; q < mult[k]; q++) S.push(k); const rab = dans.filter((k) => !mult[k]); while (S.length < ns && rab.length) S.push(pick(rab)); S = S.concat(sais); this.Q = Q.map((k) => ({ k, n: mult[k], t: 0, p: 0 }));
    this.sol = auChaud(id, () => this.paysage(id, lg, i)); this.place(S, ciel.concat(range(0, Math.max(0, nc - ciel.length - 1)).map(() => pick(ciel.filter((k) => !mult[k])) || 'f_montgolfiere')), T, n, L, lg);
    this.boutons(); this.cible = () => { const o = this.reste()[0]; return o && this.vu(o) ? { x: o.x, y: o.y } : null; }; this.consigne(); if (lg > W) { this.cam2 = this.camT = Math.min(160, lg - W); this.camT = 0; }
  }
  consigne() { const r = this.Q.filter((q) => q.t < q.n).slice(0, 4); this.cons = this.mode === 'image' ? [...(this.i || this.dej ? [] : ['c.pareil', .2]), ...r.flatMap((q) => ['l.' + q.k, .12])] : this.mode === 'mot' ? ['c.lis'].filter(aVoix) : ['c.pareil']; this.dej = 1; }
  reste() { return this.obj.filter((o) => { const q = this.Q.find((x) => x.k === o.k); return !o.pris && q && q.t < q.n; }); }
  vu(o) { return o.x > 60 && o.x < W - 60; }
  /* le sol : une grande prairie (du sable, des nuages…) peinte une fois pour toutes */
  paysage(id, w, i) { const B = this.dec.B, r = RNG(id.length * 31 + i * 7 + 5), hz = this.hz, c = id === 'plage' ? '#F2DDAE' : id === 'nuages' ? '#F8F3FF' : id === 'nuit' ? (neige() ? '#A3B8DA' : '#5F8C82') : solC(B.pres), f = relief(w, 13, r); this.fh = f; return layer(w, H, (g) => { colline(g, w, H, hz, f, clair(c, .22), id === 'nuages' ? '#E6DDF6' : sombre(c, .06)); touches(g, w, hz, f, 420, c, 260, r);
    g.lineCap = 'round'; for (let q = 0; q < 3; q++) { const y = hz + 70 + q * 92; g.strokeStyle = alpha(clair(id === 'plage' ? c : neige() ? '#DCE6F2' : B.ch || c, .35), .5); g.lineWidth = 16 + q * 9; g.beginPath(); for (let x = -20; x <= w + 20; x += 20) g[x < 0 ? 'moveTo' : 'lineTo'](x, y + Math.sin(x * .006 + q * 2 + i) * 22); g.stroke(); }
    for (let q = 0; q < w / 26; q++) { const t = r(), x = r() * w, y = hz + 30 + t * 320, s = .6 + t * .5; if (id === 'plage') { if (r() > .5) coquille(g, x, y, s, pick2(r, ['#F19AB8', '#F6B26B', '#FFFDF7'])); } else if (id === 'nuages') { g.fillStyle = '#FBE08A'; star(g, x, y, 5 * s); g.fill(); } else if (r() > .4 || neige()) touffe(g, x, y, rl(r, 13, 22) * s, neige() ? '#B9CBD6' : c, r); else fleurD(g, x, y, .75 * s, pick2(r, ['#FFFDF7', '#F19AB8', '#F6C945', '#B99BDD'])); } grain(g, w, H, .05); }); }
  decorD(k, s) { const m = this.deco = this.deco || {}, id = k + Math.round(s) + this.lieu; if (m[id]) return m[id]; const r = RNG(k.length * 13 + Math.round(s)), w = s * 2.6, h = s * 2.8, B = this.dec.B, f = this.lieu === 'nuit' ? '#3F6F62' : mix(B.f || '#6DAE58', '#4E8E52', .3); return (m[id] = layer(w, h, (g) => { const x = w / 2, y = h - 6; if (k === 'buisson') buisson(g, x, y, s * .72, f, r); if (k === 'rocher') rocher(g, x, y, s / 46, this.lieu === 'plage' ? '#C9B8A6' : undefined); if (k === 'foin') foin(g, x, y, s * .5); if (k === 'nuage') nuageD(g, x, y - s * .42, s * .7, '#FFFFFF', r); if (k === 'palme') fougere(g, x, y, s * 1.1, '#5FAF5C', r); if (k === 'arbre') arbre(g, x, y, s * 2.5, r, { base: B.f }); if (k === 'sapin') sapinD(g, x, y, s * 2.5, r, B.f || '#4E8E52'); if (k === 'palmier') palmier(g, x, y, s * 2.4, r); })); }
  place(S, C, T, n, L, lg) {
    const hz = this.hz, bas = H - 122, O = this.obj = [], A = this.arr = [], x0 = Math.max(SL, 0) + 46, x1 = lg - Math.max(SRI, 0) - 46, ech = (y) => .66 + .34 * clamp((y - hz) / (bas - hz), 0, 1);
    const D = []; if (L.a) for (let x = rnd(40, 120); x < lg; x += rnd(190, 330)) { const s = rnd(58, 76), y = hz + this.fh(clamp(x, 0, lg)) + rnd(4, 18); D.push({ k: L.a, x, y, s }); }
    const np = Math.round([2, 3, 4, 6, 9, 10, 12, 14][n - 1]), P = []; for (let j = 0; j < np; j++) { let b = null, bd = -1; for (let e = 0; e < 14; e++) { const c = { x: rnd(x0 + 40, x1 - 40), y: rnd(hz + 100, bas) }, d = Math.min(...P.map((q) => Math.hypot(q.x - c.x, (q.y - c.y) * 1.6)), 999); if (d > bd) { bd = d; b = c; } } P.push(Object.assign(b, { k: L.p[j % L.p.length], s: rnd(62, 84) * ech(b.y), v: 0 })); }
    const cache = n > 2 ? .4 : 0, lib = n < 3 ? 1.02 : n < 5 ? .86 : .8;
    shuffle(S).forEach((k) => { const pr = Math.random() < cache && P.find((q) => q.v < 1); if (pr) { pr.v++; const c = pick([-1, 1]), y = pr.y - 7, s = T * ech(y); O.push({ k, x: clamp(pr.x + c * pr.s * .5, x0, x1), yp: y, s, c: 1 }); return; }
      let b = null, bd = -1; for (let e = 0; e < 60; e++) { const y = rnd(hz + 78, bas), s = T * ech(y), x = rnd(x0, x1); let d = 9; for (const o of O) if (!o.ciel) d = Math.min(d, Math.hypot(o.x - x, o.yp - o.s / 2 - y + s / 2) / ((o.s + s) / 2)); for (const q of P) d = Math.min(d, Math.hypot(q.x - x, q.y - q.s * .4 - y + s / 2) / ((q.s * 1.4 + s) / 2) * (q.y < y ? 1.25 : 1)); if (d > bd) { bd = d; b = { k, x, yp: y, s }; if (d > lib) break; } } O.push(b); });
    C.forEach((k, j) => { const s = Math.min(92, T * .86), e = (x1 - x0) / C.length; let b = 0, bd = -1; for (let q = 0; q < 14; q++) { const x = clamp(x0 + (j + rnd(.1, .9)) * e, x0 + 30, x1 - 30), d = L.a ? Math.min(...D.map((z) => Math.abs(z.x - x)), 95) : 95; if (d > bd) { bd = d; b = x; } } O.push({ k, x: b, yp: rnd(150, 236), s, ciel: 1 }); });
    O.forEach((o) => { o.wx = o.x; o.y = o.yp - (o.ciel ? 0 : o.s * .46); o.y0 = o.y; o.f = Math.random() < .5 ? -1 : 1; o.rot = n > 2 ? rnd(-.16, .16) : rnd(-.05, .05); o.ph = rnd(9); o.sh = 0; o.a = 1; });
    /* la petite étoile d'or cachée derrière un buisson : un bonus, jamais obligatoire */
    const q = pick(P.filter((z) => !z.v)) || pick(P); this.et = { x: q.x, wx: q.x, y: q.y - q.s * .82, s: 40, pris: 0 };
    this.liste = [...D.map((d) => ({ y: d.y - 400, d })), ...P.map((d) => ({ y: d.y, d })), { y: q.y - 9, et: 1 }, ...O.map((o) => ({ y: o.ciel ? -900 : o.yp, o }))].sort((a, b) => a.y - b.y);
  }
  boutons() { this.vide(); this.loupe = this.bouton({ tmp: 1, x: W - SRI - 50, y: H - 58, r: 38, c: '#8FCF9A', dr: (g, b) => { galet(g, 0, 0, b.r, b.c, b); loupeD(g, .62); }, tap: () => this.indice() }); if (this.larg > W) this.fls = [-1, 1].map((d) => this.bouton({ tmp: 1, x: d < 0 ? SL + 40 : W - SRI - 40, y: 440, r: 34, c: PAL.orange, ic: d < 0 ? 'retour' : 'fl', up: (o) => { const v = d < 0 ? this.camT > 4 : this.camT < this.larg - W - 4; o.a = lerp(o.a, v ? 1 : 0, .2); o.off = !v; }, tap: () => { this.vit = 0; this.camT = clamp(this.camT + d * W * .55, 0, this.larg - W); } })); }
  indice() { const o = this.reste()[0]; if (!o || this.busy) return; this.err++; this.mont = { o, t: 2.6 }; if (!this.vu(o)) this.camT = clamp(o.wx - W / 2, 0, this.larg - W); sfx('luciole', .7); }
  /* bandeau du bas */
  carteX(j) { const n = this.Q.length, d = SL + 24, f = W - SRI - 190, e = Math.min(this.mode === 'mot' ? 178 : 104, (f - d) / n), x = (d + f) / 2; return [x + (j - (n - 1) / 2) * e, H - 58, e - 10]; }
  down(x, y) { const b = this.touche(x, y); this.dg = null; if (b && b.btn) return super.down(x, y); this.inact = 0; this.aide = 0; if (this.busy) return; if (y > H - 112) { const j = this.Q.findIndex((_, i) => Math.abs(this.carteX(i)[0] - x) < this.carteX(i)[2] / 2 + 4); if (j >= 0) { this.Q[j].p = 1; sfx('clic', .5); dit('l.' + this.Q[j].k); } return; } this.vit = 0; this.dg = { x, y, c: this.cam2, m: 0, t: TT }; }
  move(x, y) { const d = this.dg; if (!d) return; d.m = Math.max(d.m, Math.hypot(x - d.x, y - d.y)); if (this.larg > W && d.m > 16) { const c = clamp(d.c - (x - d.x), 0, this.larg - W); this.vit = clamp((c - this.cam2) * 30, -1800, 1800); this.cam2 = this.camT = c; } }
  up(x, y) { const d = this.dg; this.dg = null; if (!d || this.busy || (d.m > 26 || (this.larg > W && d.m > 16))) return; this.vit = 0; this.touchePays(d.x, d.y); }
  touchePays(x, y) {
    const e = this.et; if (!e.pris && Math.hypot(e.x - x, e.y - y) < 36) { e.pris = 1; sfx('luciole'); burst(x, y, 26, { cols: ['#FFE27A', '#F6C945', '#FFFBE0'], k: 'etoile' }); dit('l.etoile'); return; }
    let b = null, bd = 1e9; for (const o of this.obj) { if (o.pris) continue; const q = this.Q.find((z) => z.k === o.k && z.t < z.n), d = Math.hypot(o.x - x, o.y - y), r = Math.max(40, o.s * .5) + (q ? 8 : 0); if (d < r && d - (q ? 14 : 0) < bd) { bd = d - (q ? 14 : 0); b = o; } } if (!b) return; const q = this.Q.find((z) => z.k === b.k && z.t < z.n);
    if (!q) { b.sh = 1; this.err += .25; sfx('gomme', .35); if (aVoix('l.' + b.k)) dit('l.' + b.k); return; }
    b.pris = 1; this.mont = null; this.seul(); this.inact = 0; const j = this.Q.indexOf(q), [cx, cy] = this.carteX(j); this.petit(b.x, b.y); b.vol = { x: b.x, y: b.y, s: b.s }; b.arr = { u: 0 }; q.t++; const fini = this.Q.every((z) => z.t >= z.n); if (fini) this.busy = true;
    tw(b.arr, { u: 1 }, .75, 'inout').then(() => { b.arr = null; q.p = 1; sfx('ok2', .5); }); b.but = [cx, cy]; this.consigne(); if (fini) { this.busy = false; this.ok(b.x, b.y, 'l.' + b.k); } else dit(...(q.n > 1 && q.t < q.n ? ['n.' + q.t] : ['l.' + b.k]));
  }
  maj(dt) { if (!this.obj) return; if (this.vit && !this.dg) { this.camT = this.cam2 = clamp(this.cam2 + this.vit * dt, 0, this.larg - W); this.vit *= 1 - Math.min(1, dt * 3.6); if (Math.abs(this.vit) < 8) this.vit = 0; } else if (!this.dg) this.cam2 = lerp(this.cam2, this.camT, Math.min(1, dt * 5)); for (const o of this.obj) { o.x = o.wx - this.cam2; if (o.ciel) o.y = o.y0 + Math.sin(TT * 1.1 + o.ph) * 7; if (o.sh > 0) o.sh = Math.max(0, o.sh - dt * 2.2); } this.et.x = this.et.wx - this.cam2; for (const q of this.Q) q.p = Math.max(0, q.p - dt * 2.5); if (this.mont && (this.mont.t -= dt) <= 0) this.mont = null; if (this.aide && !this.dg) { const o = this.reste()[0]; if (o && !this.vu(o)) this.camT = clamp(o.wx - W / 2, 0, this.larg - W); } }
  fond(g) { this.dec.draw(g, this.cam2 * .5, { sansSol: 1 }); if (this.sol) put(g, this.sol, -this.cam2, 0); }
  dessous(g) {
    if (!this.liste) return; const c = this.cam2; for (const { d, o, et } of this.liste) {
      if (d) { const m = auChaud(this.lieu, () => this.decorD(d.k, d.s)), x = d.x - c; if (x > -260 && x < W + 260) put(g, m, x - m.vw / 2, d.y - m.vh + 6); continue; }
      if (et) { const e = this.et; if (!e.pris) { g.save(); g.translate(e.x, e.y); g.rotate(Math.sin(TT * 1.6) * .12); g.fillStyle = '#F6C945'; star(g, 0, 0, e.s * .55); g.fill(); g.strokeStyle = '#FFF3B8'; g.lineWidth = 3; g.stroke(); g.restore(); } continue; }
      if (o.pris || o.x < -90 || o.x > W + 90) continue; const x = o.x + Math.sin(o.sh * 28) * o.sh * 12; if (!o.ciel) { g.fillStyle = 'rgba(60,40,60,.16)'; g.beginPath(); g.ellipse(x, o.yp - 1, o.s * .36, o.s * .08, 0, 0, TAU); g.fill(); } dimg(g, o.k, x, o.y, o.s, { rot: o.rot, sx: o.f });
    }
  }
  dessus(g) {
    if (!this.Q || !this.obj) return; const n = this.Q.length, [a, y, l] = this.carteX(0), [b] = this.carteX(n - 1), X = a - l / 2 - 16, L = b - a + l + 32 + 74; g.fillStyle = 'rgba(80,45,45,.18)'; rr(g, X, y - 47, L, 104, 34); g.fill(); g.fillStyle = 'rgba(255,248,233,.95)'; rr(g, X, y - 52, L, 104, 34); g.fill();
    this.Q.forEach((q, j) => { const [x, Y, w] = this.carteX(j), f = q.t >= q.n; g.save(); g.translate(x, Y); g.scale(1 + q.p * .14, 1 + q.p * .14); g.fillStyle = f ? '#DDF0D2' : '#FFFFFF'; rr(g, -w / 2, -42, w, 84, 20); g.fill(); g.strokeStyle = f ? '#8CCB7A' : '#EBD9BC'; g.lineWidth = 4; g.stroke(); const s = Math.min(70, w - 10);
      if (this.mode === 'mot' && !f) ecrit(g, IMG[q.k][1], w - 18, 32); else if (this.mode === 'ombre' && !f) ombreIm(g, q.k, s * .94, '#5B4A86'); else dimg(g, q.k, 0, 0, s);
      if (q.n > 1 && !f) { g.fillStyle = '#E2574C'; g.beginPath(); g.arc(w / 2 - 10, -32, 17, 0, TAU); g.fill(); txt(g, q.n - q.t, w / 2 - 10, -31, 23, '#FFFDF7'); } if (f) { g.fillStyle = '#6DB56A'; g.beginPath(); g.arc(w / 2 - 10, 30, 15, 0, TAU); g.fill(); icone(g, 'ok', w / 2 - 10, 30, 15); } g.restore(); });
    const sx = b + l / 2 + 44; g.save(); g.translate(sx, y); if (this.et.pris) g.rotate(Math.sin(TT * 3) * .15); g.beginPath(); star(g, 0, 0, 24); g.fillStyle = this.et.pris ? '#F6C945' : '#EFE3CB'; g.fill(); g.restore();
    for (const o of this.obj) if (o.arr) { const u = o.arr.u, v = o.vol, x = lerp(v.x, o.but[0], u), Y = lerp(v.y, o.but[1], u) - Math.sin(u * Math.PI) * 120; dimg(g, o.k, x, Y, lerp(v.s, 64, u) * (1 + Math.sin(u * Math.PI) * .5), { liser: 1 }); }
    if (this.mont) { const o = this.mont.o, q = (TT * 1.4) % 1; for (const k of [q, (q + .5) % 1]) { g.globalAlpha = 1 - k; g.strokeStyle = '#FFE27A'; g.lineWidth = 9; g.beginPath(); g.arc(o.x, o.y, 30 + k * 70, 0, TAU); g.stroke(); } g.globalAlpha = 1; }
  }
};
