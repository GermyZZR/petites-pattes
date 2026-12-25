'use strict';
/* ===== Saisons et fêtes : chaque fête habille tout le jeu (décors, animaux, musique, jeux bonus) ===== */
function paques(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1); }
const FETES = {
  noel: { n: 'Noël', im: 'f_sapin', sol: ['f_sapin', 'cadeau', 'h_bonhomme', 'cadeau', 'f_sucette'], gui: ['#E2574C', '#F6C945', '#63AE5C', '#6FB7E8', '#F19AB8'], hat: () => 'noel', mus: { theme: 'noel1', calme: 'noel3', jeu: ['noel2', 'noel3', 'petitspas'] }, gour: ['f_biscuit', 'f_sucette', 'f_bonbon', 'cadeau', 'chocolat'], ball: 'boule', gom: ['f_sapin', 'h_bonhomme', 'f_cloche', 'f_pingouin'] },
  nouvelan: { n: 'Nouvel an', im: 'f_popper', sol: ['f_popper', 'f_etincelle', 'f_confettis'], gui: ['#F6C945', '#FFFDF7', '#7CC6D6'], hat: () => 'fete', part: 'confetti', mus: { theme: 'valse' }, gour: ['f_cupcake', 'gateau', 'f_biscuit'], gom: ['f_etincelle', 'f_popper'] },
  rois: { n: 'Épiphanie', im: 'couronne', sol: ['couronne', 'h_tarte'], gui: ['#F6C945', '#9468BE'], hat: () => 'couronne', mus: { theme: 'valse' }, gour: ['h_tarte', 'couronne'], gom: ['couronne'] },
  chandeleur: { n: 'Chandeleur', im: 'f_crepe', sol: ['f_crepe'], gui: ['#F0913C', '#F6C945', '#FFFDF7'], hat: () => null, gour: ['f_crepe', 'citron', 'chocolat'], gom: ['f_crepe'] },
  valentin: { n: 'Saint-Valentin', im: 'f_coeur', sol: ['f_coeur', 'f_lettre', 'f_coeur2'], gui: ['#E2574C', '#F19AB8', '#FFFDF7'], hat: () => 'fleurs', part: 'coeur', gour: ['chocolat', 'f_coeur', 'f_cupcake', 'fraise'], ball: 'coeur', gom: ['f_coeur2', 'f_lettre'] },
  carnaval: { n: 'Carnaval', im: 'f_masques', sol: ['f_masques', 'f_confettis', 'f_cirque'], gui: ['#E2574C', '#F6C945', '#63AE5C', '#4A8FD6', '#9468BE'], hat: (k) => ({ renard: 'couronne', ours: 'fete', lapin: 'fleurs', souris: 'fete', chouette: 'sorciere', ecureuil: 'couronne' }[k] || 'fete'), part: 'confetti', mus: { theme: 'avignon' }, gour: ['f_donut', 'f_bonbon', 'f_crepe'], gom: ['f_masques', 'f_confettis', 'f_cirque'] },
  paques: { n: 'Pâques', im: 'oeuf', sol: ['oeufdeco', 'h_poussin1', 'oeufdeco', 'lapin', 'oeufdeco'], gui: ['#F9D7E3', '#BFE3F2', '#FCEBA8', '#CDE8B5'], hat: (k) => (k === 'lapin' ? 'fleurs' : 'oreilles'), mus: { theme: 'printemps' }, gour: ['chocolat', 'oeuf', 'h_poussin1'], ball: 'oeuf', gom: ['h_poussin1', 'h_poussin0'] },
  muguet: { n: '1er mai', im: 'f_muguet', sol: ['f_muguet', 'f_trefle'], gui: null, hat: () => 'fleurs', gom: ['f_muguet', 'f_trefle'] },
  meres: { n: 'Fête des mères', im: 'f_bouquet', sol: ['f_bouquet', 'f_coeur'], gui: ['#F19AB8', '#FFFDF7'], hat: () => 'fleurs', part: 'coeur', gour: ['fraise', 'f_coeur', 'gateau'], gom: ['f_bouquet'] },
  musique: { n: 'Fête de la musique', im: 'f_notes', sol: ['guitare', 'tambour', 'trompette', 'violon'], gui: ['#F6C945', '#E2574C', '#4A8FD6'], hat: () => null, part: 'note', mus: { theme: 'avignon' }, gom: ['f_notes', 'accordeon'] },
  quatorze: { n: '14 juillet', im: 'f_feu', sol: ['f_lampion', 'accordeon'], gui: ['#4A8FD6', '#FFFDF7', '#E2574C'], hat: () => 'paille', part: 'confetti', mus: { theme: 'valse' }, gour: ['f_glace', 'f_pasteque', 'cerise'], gom: ['f_lampion', 'f_feu'] },
  vacances: { n: 'Vacances d’été', im: 'f_parasol', sol: ['f_parasol', 'bouee', 'f_glace', 'ballon'], gui: null, hat: () => 'paille', gour: ['f_glace', 'f_pasteque', 'cerise', 'ananas'], gom: ['f_parasol', 'f_glace', 'f_flamant'] },
  rentree: { n: 'Rentrée', im: 'h_sac', sol: ['h_sac', 'crayon', 'livre', 'h_ecole'], gui: null, hat: () => null, gom: ['h_ecole', 'h_sac'] },
  halloween: { n: 'Halloween', im: 'f_citrouille', sol: ['f_citrouille', 'f_fantome', 'f_citrouille', 'f_bonbon', 'champignon'], gui: ['#F0913C', '#9468BE', '#8CCB7A'], hat: (k) => (k === 'chat' || k === 'chouette' || k === 'renard' || k === 'lapin' ? 'sorciere' : null), mus: { theme: 'halloween', jeu: ['halloween', 'petitspas', 'valse'] }, teinte: ['#5A3F7D', .16], gour: ['f_bonbon', 'f_sucette', 'f_citrouille', 'f_biscuit'], ball: 'citrouille', gom: ['f_citrouille', 'f_fantome', 'f_chauve', 'f_araignee'] },
};
function feteDuJour(d = new Date()) {
  const y = d.getFullYear(), md = (d.getMonth() + 1) * 100 + d.getDate(), J = (x) => Math.round((new Date(y, d.getMonth(), d.getDate()) - x) / 864e5), P = paques(y), dp = J(P);
  if (md >= 1201 && md <= 1229) return 'noel'; if (md >= 1230 || md <= 103) return 'nouvelan'; if (md >= 104 && md <= 112) return 'rois'; if (md >= 130 && md <= 203) return 'chandeleur';
  if (dp >= -51 && dp <= -45) return 'carnaval'; if (md >= 210 && md <= 215) return 'valentin'; if (dp >= -10 && dp <= 2) return 'paques'; if (md >= 429 && md <= 503) return 'muguet';
  let m = new Date(y, 5, 0); m.setDate(m.getDate() - m.getDay()); if (Math.round((m - P) / 864e5) === 49) m.setDate(m.getDate() + 7); const dm = J(m); if (dm >= -5 && dm <= 0) return 'meres';
  if (md >= 619 && md <= 622) return 'musique'; if (md >= 711 && md <= 715) return 'quatorze'; if (md >= 704 && md <= 827) return 'vacances'; if (md >= 828 && md <= 912) return 'rentree'; if (md >= 1015 && md <= 1103) return 'halloween'; return null;
}
function saisonDuJour(d = new Date()) { const m = d.getMonth() * 100 + d.getDate(); return m >= 220 && m < 521 ? 'printemps' : m >= 521 && m < 823 ? 'ete' : m >= 823 && m < 1121 ? 'automne' : 'hiver'; }
const SAISON_FETE = { noel: 'hiver', nouvelan: 'hiver', rois: 'hiver', chandeleur: 'hiver', valentin: 'hiver', carnaval: 'hiver', paques: 'printemps', muguet: 'printemps', meres: 'printemps', musique: 'ete', quatorze: 'ete', vacances: 'ete', rentree: 'ete', halloween: 'automne' };
let SAISON = 'hiver', FETE = null, FID = null;
function litTheme() { const f = DB.reg.theme; if (f && f !== 'auto') { if (FETES[f]) { FID = f; SAISON = SAISON_FETE[f]; } else { FID = null; SAISON = f; } } else { FID = feteDuJour(); SAISON = saisonDuJour(); } FETE = FID ? FETES[FID] : null; }
function chapeauDuJour(k) { const h = FETE ? FETE.hat(k) : null; return h || (SAISON === 'hiver' ? 'bonnet' : null); }
function musDe(role, i = 0) { const m = FETE && FETE.mus; if (role === 'theme') return (m && m.theme) || 'theme'; if (role === 'calme') return (m && m.calme) || 'nuit'; if (role === 'bonus') return FID === 'noel' ? 'noel2' : 'avignon'; const l = (m && m.jeu) || ['petitspas', 'valse', 'nuages', 'montagne']; return l[i % l.length]; }
/* ambiance qui tombe ou qui flotte */
class Ambiance {
  constructor(bi, dens = 1) {
    this.k = (FETE && FETE.part) || { hiver: 'neige', printemps: 'petale', ete: 'pollen', automne: 'feuille' }[SAISON]; const ch = BIO[bi] && BIO[bi].chaud; if (ch && this.k === 'neige') this.k = 'pollen'; this.sup = FETE && FETE.part && SAISON === 'hiver' && !ch ? 'neige' : null; this.nuit = bi === 'nuit';
    const n = Math.round({ neige: 60, petale: 20, pollen: 22, feuille: 16, confetti: 30, coeur: 14, note: 14 }[this.k] * dens * (QUAL < .8 ? .5 : 1)); this.p = []; for (let i = 0; i < n; i++) this.p.push(this.mk(this.k, 1)); if (this.sup) for (let i = 0; i < 24; i++) this.p.push(this.mk('neige', 1));
    if (this.nuit) for (let i = 0; i < 14; i++) this.p.push({ k: 'luc', x: rnd(W), y: rnd(H * .3, H * .9), a: rnd(9), z: 1, s: rnd(.6, 1.2) });
  }
  mk(k, d) { const z = rnd(.4, 1.2); return { k, x: rnd(-60, W + 60), y: d ? rnd(-40, H) : -30, z, a: rnd(TAU), va: rnd(-1.5, 1.5), ph: rnd(TAU), c: k === 'petale' ? pick(['#F9C9D6', '#FFE3EA', '#F6B4C6']) : k === 'feuille' ? pick(['#E58A3C', '#D9603B', '#EDB84A', '#B9713E']) : k === 'confetti' ? pick(['#E2574C', '#F6C945', '#63AE5C', '#4A8FD6', '#F19AB8']) : k === 'coeur' ? pick(['#F19AB8', '#E2574C']) : '#FFFFFF' }; }
  draw(g, dt, vx = 0) {
    for (const p of this.p) {
      const k = p.k; p.a += (p.va || 0) * dt;
      if (k === 'luc') { p.a += dt; const x = p.x + Math.sin(p.a * .7) * 60, y = p.y + Math.sin(p.a * 1.1) * 30, q = .5 + .5 * Math.sin(p.a * 2.6); luciole(g, x, y, 5 * p.s, q); continue; }
      const v = { neige: 46, petale: 38, pollen: -9, feuille: 58, confetti: 70, coeur: -26, note: -30 }[k] * p.z; p.y += v * dt; p.x += (Math.sin(TT * 1.1 + p.ph) * 22 * (k === 'feuille' ? 2.4 : 1) - vx * p.z * .5) * dt;
      if (p.y > H + 30 || p.y < -50) { Object.assign(p, this.mk(k, 0)); if (v < 0) p.y = H + 20; } if (p.x < -70) p.x = W + 60; if (p.x > W + 70) p.x = -60;
      g.globalAlpha = k === 'pollen' ? .5 + .3 * Math.sin(TT * 2 + p.ph) : .9; g.fillStyle = p.c;
      if (k === 'neige') { g.globalAlpha = .55 + p.z * .3; g.beginPath(); g.arc(p.x, p.y, 3.6 * p.z, 0, TAU); g.fill(); } else if (k === 'pollen') { g.fillStyle = '#FFF3B8'; g.beginPath(); g.arc(p.x, p.y, 3 * p.z, 0, TAU); g.fill(); }
      else { g.save(); g.translate(p.x, p.y); g.rotate(p.a); const r = 9 * p.z; if (k === 'coeur') { heart(g, 0, 0, r); g.fill(); } else if (k === 'note') { g.fillStyle = '#8F7CC3'; g.beginPath(); g.ellipse(0, 0, r * .6, r * .45, -.4, 0, TAU); g.fill(); g.fillRect(r * .4, -r * 1.8, 2.4, r * 1.8); } else if (k === 'confetti') { g.scale(1, Math.sin(TT * 5 + p.ph)); g.fillRect(-r * .6, -r * .4, r * 1.2, r * .8); } else { g.scale(1, .45 + .4 * Math.abs(Math.sin(TT * 1.6 + p.ph))); g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(0, -r, r, 0); g.quadraticCurveTo(0, r, -r, 0); g.fill(); } g.restore(); }
    } g.globalAlpha = 1;
  }
}
const HALO = {}; function halo(c) { if (!HALO[c]) { const k = document.createElement('canvas'); k.width = k.height = 96; const g = k.getContext('2d'), r = g.createRadialGradient(48, 48, 2, 48, 48, 48); r.addColorStop(0, alpha(c, .95)); r.addColorStop(.25, alpha(c, .45)); r.addColorStop(1, alpha(c, 0)); g.fillStyle = r; g.fillRect(0, 0, 96, 96); HALO[c] = k; } return HALO[c]; }
function luciole(g, x, y, r, q = 1, c = '#FFE27A') { const a = g.globalAlpha; g.globalAlpha = a * (.35 + .65 * q); g.drawImage(halo(c), x - r * 6, y - r * 6, r * 12, r * 12); g.globalAlpha = a; g.fillStyle = '#FFFBE0'; g.beginPath(); g.arc(x, y, r * (.7 + .3 * q), 0, TAU); g.fill(); }
