'use strict';
/* ===== Devinettes : un animal parle, l'enfant choisit l'image ===== */
const aVoix = (k) => !!(PK.voix && PK.voix.ix[k]);
/* encouragements variés : la narratrice, ou l'animal qui accompagne le jeu */
function varie(k) {
  if (typeof k !== 'string' || PK.vx) return [k]; const r = /^(ok|ko)\.\d+$/.exec(k); if (!r) return [k]; const o = r[1] + 'b', h = scene && scene.hote, q = (p) => Object.keys(TPLUS).filter((x) => x.startsWith(o + '.' + p + '.') && aVoix(x) && x !== varie.der);
  const a = Math.random(), l = a < .28 && h ? q(h) : []; if (l.length) { varie.der = pick(l); return ['@hote', varie.der]; } if (a < .78) { const n = q('n'); if (n.length) { varie.der = pick(n); return [varie.der]; } } return [k];
}
const presente = (k) => (!PK.vx && aVoix('pr.' + k) ? 'pr.' + k : PRESENTE[k]);
/* la petite phrase de saison ou de fête, une seule fois par visite */
function phraseSaison(av) { if (phraseSaison.dit || PK.vx) return []; const t = FID || SAISON, l = Object.keys(TPLUS).filter((k) => k.startsWith('sf.' + t + '.') && aVoix(k)); if (!l.length) return []; phraseSaison.dit = 1; const k = l.includes('sf.' + t + '.' + av) ? 'sf.' + t + '.' + av : pick(l); return [.35, '@' + TPLUS[k][0], k]; }
const DEVI = Object.keys(TPLUS).filter((k) => k.startsWith('dv.')).map((k) => [k.slice(3), TPLUS[k][0]]);
{ const b = Object.assign({}, BONUS); for (const k in b) delete BONUS[k]; Object.assign(BONUS, { devinettes: ['Les devinettes', 'f_masques'] }, b); }
BCL.devinettes = class extends Choisir {
  constructor(id, h) { super(id, h); this.sansH = 0; }
  prepare() { const n = { ps: 20, ms: 30, gs: 45, cp: 60 }[CLA.id] || 60, p = prof(); p.devi = (p.devi || []).slice(-(n - 8)); let l = DEVI.slice(0, n).filter(([k]) => !p.devi.includes(k)); if (l.length < 5) { p.devi = []; l = DEVI.slice(0, n); } this.file = shuffle(l).slice(0, 5); this.n0 = n; this.hote = this.file[0][1]; }
  async debut() { await wait(.35); await dit('ui.devinettes'); if (scene === this) this.suite(); }
  question(i) { const [k, a] = this.file[i], n = Math.min(4, this.niv + 2), au = shuffle(DEVI.slice(0, this.n0).map((x) => x[0]).filter((x) => x !== k)).slice(0, n - 1); this.hote = a; this.k = k; const p = prof(); p.devi.push(k); save(); return { bon: k, opts: shuffle([k, ...au]), w: 178, h: 178, cons: ['@hote', 'dv.' + k], dr: (g, v, w) => dimg(g, v, 0, 0, w * .74), dit: (v) => (aVoix('m.' + v) ? ['m.' + v] : []), okd: aVoix('m.' + k) ? ['m.' + k] : [] }; }
  /* la devinette s'écrit au fur et à mesure dans une bulle */
  dessous(g) { if (!this.k || this.i < 0 || this.i >= this.N) return; const t = TPLUS['dv.' + this.k][1].replace(/ ([?!:;])/g, '\u00a0$1'), w = Math.min(this.X1 - this.X0 - 10, 860), x = this.cx, z = W < 1100 ? 29 : 33, L = lignes(g, t, w - 70, z, 'Script'), h = L.length * z * 1.32 + 46, y = 96 + h / 2; ombre(g, () => rr(g, x - w / 2, y - h / 2, w, h, 34), .16, 8); g.fillStyle = CREME; rr(g, x - w / 2, y - h / 2, w, h, 34); g.fill(); g.beginPath(); g.moveTo(x - w / 2 + 70, y + h / 2 - 2); g.lineTo(x - w / 2 + 34, y + h / 2 + 34); g.lineTo(x - w / 2 + 116, y + h / 2 - 2); g.fill(); L.forEach((s, i) => txt(g, s, x, y + (i - (L.length - 1) / 2) * z * 1.32, z, ENCRE, { f: 'Script' })); }
};
