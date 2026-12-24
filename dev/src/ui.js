'use strict';
/* ===== Interface : boutons-galets, cartes de papier, textes, icônes dessinées ===== */
const PAL = { vert: '#6DB56A', orange: '#EE8B4A', bleu: '#5E9FD0', rose: '#EC8FA8', jaune: '#F0BA3F', violet: '#9A7CC4', creme: '#FFF3DC', gris: '#B9AFA6', rouge: '#DF6355' };
function txt(g, s, x, y, t, c = ENCRE, o = {}) { g.font = `${o.f === 'Script' || o.f === 'Ecole' ? 400 : 600} ${t}px ${o.f || 'Titre'}, sans-serif`; g.textAlign = o.al || 'center'; g.textBaseline = o.bl || 'middle'; if (o.ct) { g.lineJoin = 'round'; g.strokeStyle = o.ct; g.lineWidth = o.lw || t * .2; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); }
/* lettre dans l'une des trois écritures */
function lettre(g, L, e, x, y, t, c = ENCRE) { if (e === 'cur') txt(g, L.toLowerCase(), x, y - t * .02, t * .84, c, { f: 'Ecole' }); else if (e === 'scr') txt(g, L.toLowerCase(), x, y - t * .04, t * 1.02, c, { f: 'Script' }); else txt(g, L.toUpperCase(), x, y + t * .04, t, c); }
function ombre(g, fn, a = .2, dy = 7) { g.save(); g.translate(0, dy); g.fillStyle = `rgba(80,45,45,${a})`; fn(); g.fill(); g.restore(); }
function carte(g, x, y, w, h, o = {}) { // carte de papier, centrée
  g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.s) g.scale(o.s, o.s); const r = o.r || Math.min(28, w * .16); ombre(g, () => rr(g, -w / 2, -h / 2, w, h, r), .2, 8);
  g.fillStyle = o.bord || '#FFFFFF'; rr(g, -w / 2, -h / 2, w, h, r); g.fill(); const e = o.e === undefined ? 7 : o.e; const k = g.createLinearGradient(0, -h / 2, 0, h / 2); k.addColorStop(0, clair(o.c || CREME, .5)); k.addColorStop(1, o.c || CREME); g.fillStyle = k; rr(g, -w / 2 + e, -h / 2 + e, w - 2 * e, h - 2 * e, Math.max(4, r - e)); g.fill(); if (o.in) o.in(g, w, h); g.restore();
}
function galet(g, x, y, r, c, o = {}) { // bouton rond, épais et doux
  const p = o.p || 0; g.fillStyle = 'rgba(80,45,45,.2)'; g.beginPath(); g.ellipse(x, y + r * .2, r * 1.03, r * 1.02, 0, 0, TAU); g.fill(); g.fillStyle = sombre(c, .24); g.beginPath(); g.arc(x, y + r * .1, r, 0, TAU); g.fill(); y += p * r * .08; const k = g.createLinearGradient(0, y - r, 0, y + r); k.addColorStop(0, clair(c, .32)); k.addColorStop(1, c); g.fillStyle = k; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = r * .075; g.beginPath(); g.arc(x, y, r * .87, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(x, y - r * .5, r * .5, r * .2, 0, 0, TAU); g.fill();
}
function icone(g, k, x, y, r, c = '#FFFDF7') {
  g.save(); g.translate(x, y); g.scale(r / 50, r / 50); g.fillStyle = c; g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; g.lineWidth = 10; const B = () => g.beginPath();
  if (k === 'play') { B(); g.moveTo(-14, -24); g.lineTo(26, 0); g.lineTo(-14, 24); g.closePath(); g.lineWidth = 12; g.stroke(); g.fill(); }
  if (k === 'home') { B(); g.moveTo(-28, 0); g.lineTo(0, -25); g.lineTo(28, 0); g.stroke(); B(); g.moveTo(-18, 0); g.lineTo(-18, 24); g.lineTo(18, 24); g.lineTo(18, 0); g.lineTo(0, -15); g.closePath(); g.fill(); g.fillStyle = 'rgba(90,50,40,.35)'; rr(g, -6, 6, 12, 18, 5); g.fill(); }
  if (k === 'oreille') { B(); g.moveTo(-28, -9); g.lineTo(-17, -9); g.lineTo(-2, -23); g.lineTo(-2, 23); g.lineTo(-17, 9); g.lineTo(-28, 9); g.closePath(); g.lineWidth = 5; g.stroke(); g.fill(); g.lineWidth = 7; B(); g.arc(2, 0, 14, -.9, .9); g.stroke(); B(); g.arc(2, 0, 27, -.9, .9); g.stroke(); }
  if (k === 'ok') { g.lineWidth = 13; B(); g.moveTo(-23, 2); g.lineTo(-6, 19); g.lineTo(24, -17); g.stroke(); }
  if (k === 'fl' || k === 'retour') { if (k === 'retour') g.scale(-1, 1); g.lineWidth = 13; B(); g.moveTo(-22, 0); g.lineTo(20, 0); g.moveTo(3, -18); g.lineTo(22, 0); g.lineTo(3, 18); g.stroke(); }
  if (k === 'encore') { g.lineWidth = 10; B(); g.arc(0, 2, 21, -.6, 4.2); g.stroke(); B(); g.moveTo(4, -24); g.lineTo(24, -21); g.lineTo(21, -2); g.closePath(); g.lineWidth = 4; g.stroke(); g.fill(); }
  if (k === 'reglages') { B(); for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * TAU, d = Math.floor(i / 2) % 2 ? 20 : 28; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); g.lineWidth = 5; g.stroke(); g.fill(); g.fillStyle = 'rgba(90,50,40,.4)'; B(); g.arc(0, 0, 9, 0, TAU); g.fill(); }
  if (k === 'cadenas') { g.lineWidth = 8; B(); g.arc(0, -8, 14, Math.PI, 0); g.stroke(); rr(g, -21, -8, 42, 33, 8); g.fill(); g.fillStyle = 'rgba(90,50,40,.4)'; B(); g.arc(0, 6, 5, 0, TAU); g.fill(); }
  if (k === 'croix') { g.lineWidth = 12; B(); g.moveTo(-17, -17); g.lineTo(17, 17); g.moveTo(17, -17); g.lineTo(-17, 17); g.stroke(); }
  if (k === 'plus') { g.lineWidth = 12; B(); g.moveTo(-20, 0); g.lineTo(20, 0); g.moveTo(0, -20); g.lineTo(0, 20); g.stroke(); }
  g.restore();
}
function main(g, x, y, s = 1) { const b = Math.abs(Math.sin(TT * 4)) * 14; g.save(); g.translate(x + 10 * s, y + 14 * s + b); g.scale(s, s); g.rotate(-.3); g.fillStyle = '#FFFDF7'; g.strokeStyle = ENCRE; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-9, 34); g.lineTo(-9, 4); g.quadraticCurveTo(-8, -7, 0, -7); g.quadraticCurveTo(8, -7, 9, 4); g.lineTo(9, 26); g.quadraticCurveTo(20, 20, 24, 30); g.quadraticCurveTo(35, 26, 37, 37); g.quadraticCurveTo(48, 36, 47, 50); g.quadraticCurveTo(48, 84, 24, 88); g.lineTo(4, 88); g.quadraticCurveTo(-10, 82, -26, 56); g.quadraticCurveTo(-32, 42, -20, 42); g.closePath(); g.stroke(); g.fill(); g.restore(); }

/* scène de base : liste d'objets qu'on touche ou qu'on fait glisser */
class Sc {
  constructor() { this.o = []; this.dragO = null; this.busy = false; this.inact = 0; }
  add(o) { o = Object.assign({ x: 0, y: 0, r: 50, s: 1, a: 1, rot: 0, sh: 0 }, o); this.o.push(o); return o; }
  bouton(o) { return this.add(Object.assign({ z: 9, btn: 1, p: 0, dr: (g, b) => { const q = b.pulse ? 1 + Math.sin(TT * 4) * .05 : 1; galet(g, 0, 0, b.r * q, b.c, b); if (b.ic) icone(g, b.ic, 0, b.p * b.r * .08, b.r * .92 * q); if (b.im) dimg(g, b.im, 0, 0, b.r * 1.25); } }, o)); }
  rm(o) { this.o = this.o.filter((x) => x !== o); }
  vide(f) { this.o = this.o.filter((x) => (x.btn && !x.tmp) || (f && f(x))); }
  touche(x, y) { let best = null, bd = 1e9; for (const o of this.o) { if (o.off || o.a < .3 || (!o.tap && !o.drag)) continue; const dx = Math.abs(x - o.x), dy = Math.abs(y - o.y), hit = o.w ? dx < o.w / 2 * o.s + 10 && dy < o.h / 2 * o.s + 10 : Math.hypot(dx, dy) < o.r * o.s * 1.18 + 8; if (!hit) continue; const d = Math.hypot(dx, dy) - (o.z || 0) * 50; if (d < bd) { bd = d; best = o; } } return best; }
  down(x, y) { this.inact = 0; const o = this.touche(x, y); if (!o) { if (this.vaDown) this.vaDown(x, y); return; } if (this.busy && !o.btn) return; if (o.btn) { o.p = 1; sfx('clic'); setTimeout(() => (o.p = 0), 140); if (!(this.busy && !o.toujours)) o.tap(o); return; } if (o.drag) { this.dragO = o; o.hx = o.x; o.hy = o.y; o.mv = 0; o.gx = x - o.x; o.gy = y - o.y; o.tenu = 1; if (o.prise) o.prise(o); sfx('carte', .5); } else o.tap(o, x, y); }
  move(x, y) { this.inact = 0; const o = this.dragO; if (o) { o.x = x - o.gx; o.y = y - o.gy; o.mv = Math.max(o.mv, Math.hypot(o.x - o.hx, o.y - o.hy)); } else if (this.vaMove) this.vaMove(x, y); }
  up(x, y) { const o = this.dragO; this.dragO = null; if (!o) { if (this.vaUp) this.vaUp(x, y); return; } o.tenu = 0; if (this.busy) { this.retour(o); return; } if (o.mv < 16) { o.x = o.hx; o.y = o.hy; if (o.tap) { o.tap(o); return; } } if (!o.drop || !o.drop(o, o.x, o.y)) this.retour(o); }
  retour(o) { tw(o, { x: o.hx, y: o.hy }, .3, 'back'); }
  tick(dt) { for (const o of this.o) { if (o.sh > 0) o.sh = Math.max(0, o.sh - dt * 2.2); if (o.up) o.up(o, dt); } }
  dessineO(g) { const l = this.o.slice().sort((a, b) => ((a.z || 0) + (a.tenu ? 20 : 0)) - ((b.z || 0) + (b.tenu ? 20 : 0))); for (const o of l) { if (o.a <= 0 || !o.dr) continue; g.save(); g.globalAlpha = o.a; g.translate(o.x + Math.sin(o.sh * 28) * o.sh * 15, o.y); const s = o.s * (o.tenu ? 1.1 : 1); g.rotate(o.rot); g.scale(s, s); o.dr(g, o); g.restore(); } g.globalAlpha = 1; }
}
const app = (o, d = 0) => { const s = o.s; o.s = 0; tw(o, { s }, .5, 'back', d); return o; }; // apparition en rebond
