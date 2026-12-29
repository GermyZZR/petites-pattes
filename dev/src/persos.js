'use strict';
/* ===== Les animaux : un squelette commun, animé, décliné par espèce ===== */
const ESP = {
  renard: { c: '#EE8B4A', v: '#FFF1DC', or: 'pointe', q: 'touffe', qb: '#FFF6E8', bout: '#7A4632', echarpe: '#5FA777', masque: 'renard' },
  lapin: { c: '#E9D8C6', v: '#FFFAF1', or: 'longue', int: '#F3B7B4', q: 'pompon', qb: '#FFFFFF', bout: '#E9D8C6', echarpe: '#6C9BD2', dents: 1 },
  ours: { c: '#A9744F', v: '#E9C9A0', or: 'ronde', int: '#D79C7A', q: 'mini', bout: '#8D5D3E', echarpe: '#E2B23F', gros: 1.12 },
  ecureuil: { c: '#D0703C', v: '#FBE6CB', or: 'pinceau', q: 'panache', qb: '#E99A5C', bout: '#A95229', echarpe: '#E77F8E', petit: .9 },
  herisson: { c: '#E8C69C', v: '#FBE9CF', or: 'mini', int: '#D79C7A', q: '', bout: '#D9B083', piq: '#8A6148', echarpe: '#8F7CC3', petit: .86 },
  souris: { c: '#B9B3BD', v: '#F4EFF2', or: 'grande', int: '#F1B9C0', q: 'fil', qb: '#E7A7AE', bout: '#B9B3BD', echarpe: '#E8785A', petit: .84 },
  husky: { c: '#8593A8', v: '#FFFFFF', or: 'pointe', q: 'boucle', qb: '#FFFFFF', bout: '#FFFFFF', echarpe: '#D9534A', masque: 'husky', oeil: '#4FA3D8' },
  chat: { c: '#F1D9A7', v: '#FFFBF0', or: 'pointe', q: 'chat', qb: '#E2B872', bout: '#FFFBF0', echarpe: '#4A78C2', ray: '#DDB06A', mous: 1 },
  grenouille: { c: '#86C06A', v: '#EDF6C9', or: '', q: '', bout: '#74AE5B', echarpe: '#F2B84B', gren: 1 },
  chouette: { c: '#9A7B63', v: '#F3E3C8', or: 'aigrette', q: '', bout: '#E9A23B', echarpe: '#5C6FB1', ois: 1 },
  poussin: { c: '#F8CF4E', v: '#FFF1B8', or: '', q: '', bout: '#EE8B4A', echarpe: '#6FB7E8', ois: 1, petit: .74, huppe: '#F8CF4E' },
  poule: { c: '#FBF3E6', v: '#FFFFFF', or: '', q: '', bout: '#EE9A3B', echarpe: '#E77F8E', ois: 1, crete: 1, gros: 1.08 },
};
function boule(g, x, y, rx, ry, c, l = .38, d = .22) { const r = Math.max(rx, ry), k = g.createRadialGradient(x - rx * .35, y - ry * .45, r * .12, x, y, r * 1.12); k.addColorStop(0, clair(c, l)); k.addColorStop(.55, c); k.addColorStop(1, sombre(c, d)); g.fillStyle = k; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function capsule(g, x1, y1, x2, y2, w, c) { g.strokeStyle = c; g.lineCap = 'round'; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
/* o : walk 0/1, dir -1/1, mouth 0..1, mood joie|tristesse|colere|peur|surprise|fierte|dodo, arm up|wave|point|clap, jump, hat, ph */
function perso(g, k, x, y, s = 1, o = {}) {
  const E = ESP[k], t = TT + (o.ph || 0), wk = o.walk || 0, dir = o.dir || 0, md = o.mood || 'joie', c = E.c, dk = sombre(c, .22);
  const pas = Math.sin(t * 11) * wk, resp = Math.sin(t * 2.4) * (1 - wk), saut = (o.jump || 0) + Math.abs(Math.sin(t * 11)) * 9 * wk, sz = s * (E.petit || 1);
  g.save(); g.translate(x, y); g.scale(sz, sz);
  g.fillStyle = 'rgba(60,35,50,.2)'; g.beginPath(); g.ellipse(0, 2, 50 * (1 - Math.min(.5, saut / 260)), 10, 0, 0, TAU); g.fill();
  g.translate(0, -saut); if (o.rot) { g.translate(0, -90); g.rotate(o.rot); g.translate(0, 90); }
  g.scale(1 + resp * .008 - (o.sq || 0) * .1, 1 + resp * .014 + (o.sq || 0) * .12);
  const gw = E.gros || 1, fx = dir * 9, pl = pas * 15;
  // queue
  const tx = -dir * 30 || 34, sg = tx < 0 ? -1 : 1, wag = Math.sin(t * (wk ? 9 : 3.2)) * (wk ? .12 : .09);
  g.save(); g.translate(sg * 26, -34); g.rotate(wag * sg);
  if (E.q === 'touffe') { g.scale(sg, 1); const q = g.createLinearGradient(0, 0, 60, -70); q.addColorStop(0, sombre(c, .15)); q.addColorStop(.6, c); q.addColorStop(.62, E.qb); q.addColorStop(1, E.qb); g.fillStyle = q; g.beginPath(); g.moveTo(-6, 8); g.bezierCurveTo(40, 24, 78, -10, 62, -78); g.bezierCurveTo(44, -62, 18, -58, 4, -20); g.closePath(); g.fill(); }
  if (E.q === 'panache') { g.scale(sg, 1); const q = g.createLinearGradient(0, 0, 60, -120); q.addColorStop(0, sombre(c, .2)); q.addColorStop(1, E.qb); g.fillStyle = q; g.beginPath(); g.moveTo(-8, 10); g.bezierCurveTo(50, 26, 78, -30, 66, -84); g.bezierCurveTo(62, -122, 14, -128, 16, -92); g.bezierCurveTo(18, -74, 40, -84, 36, -64); g.bezierCurveTo(32, -42, 8, -44, -2, -14); g.closePath(); g.fill(); g.strokeStyle = alpha(clair(E.qb, .5), .6); g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(22, 0); g.bezierCurveTo(52, -14, 58, -50, 52, -84); g.stroke(); }
  if (E.q === 'pompon') boule(g, 10, 4, 15, 15, E.qb, .2, .14);
  if (E.q === 'mini') boule(g, 12, 8, 11, 11, dk);
  if (E.q === 'boucle') { g.scale(sg, 1); g.strokeStyle = c; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.arc(18, -26, 22, 1.9, -2.6, true); g.stroke(); g.strokeStyle = E.qb; g.lineWidth = 9; g.beginPath(); g.arc(18, -26, 19, 1.2, -2.4, true); g.stroke(); }
  if (E.q === 'chat') { g.scale(sg, 1); g.strokeStyle = c; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.moveTo(-4, 8); g.bezierCurveTo(46, 10, 20, -40, 50, -58); g.stroke(); g.strokeStyle = E.qb; g.beginPath(); g.moveTo(43, -52); g.lineTo(50, -58); g.stroke(); }
  if (E.q === 'fil') { g.scale(sg, 1); g.strokeStyle = E.qb; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-4, 12); g.bezierCurveTo(40, 20, 30, -20, 62, -12); g.stroke(); }
  g.restore();
  // piquants
  if (E.piq) { g.fillStyle = sombre(E.piq, .18); pics(g, 0, -84, 82, 86, 21); g.fillStyle = E.piq; pics(g, 0, -86, 72, 77, 19); }
  // jambes
  if (o.gym) for (const q of [-1, 1]) { capsule(g, q * 18, -28, q * 30, 28, 24, dk); capsule(g, q * 30, 28, q * 34, 70, 21, dk); boule(g, q * 30, 28, 14, 14, clair(c, .16)); boule(g, q * 41, 83, 23, 13, clair(E.bout, .05)); }
  else for (const q of [-1, 1]) { const px = q * 17 * gw + q * pl * .35 * (dir ? 1 : 0), lev = Math.max(0, q * pas) * 11; capsule(g, q * 16 * gw, -26, px + dir * q * pl * .5, -9 - lev, 21 * gw, dk); boule(g, px + dir * (q * pl * .5 + 4), -6 - lev, 16 * gw, 9, E.ois || E.gren ? E.bout : clair(E.bout, .05)); }
  // corps
  boule(g, 0, -48, 37 * gw, 38, c); boule(g, fx * .4, -43, 25 * gw, 29, E.v, .3, .08);
  if (E.ois) { g.strokeStyle = alpha(c, .5); g.lineWidth = 3; for (let i = 0; i < 3; i++) for (let j = -1; j <= 1; j++) { g.beginPath(); g.arc(j * 13 + (i % 2) * 6 - 3, -56 + i * 12, 6, .3, 2.8); g.stroke(); } }
  // bras
  const br = (q) => { let ax = q * 47 * gw, ay = -38; const a = o.arm; if (a === 'up' || a === 'clap') { ax = q * (a === 'clap' ? 16 + Math.abs(Math.sin(t * 14)) * 20 : 50 + Math.sin(t * 9 + q) * 5); ay = a === 'clap' ? -66 : -104; } else if (a === 'wave' && q === 1) { ax = 56 + Math.sin(t * 10) * 11; ay = -100; } else if (a === 'point' && q === (o.pd || 1)) { ax = q * 66; ay = -72; } else if (wk) { ax = q * 42 * gw + q * pl * .8 * (dir || .4); ay = -38 - Math.abs(pas) * 5; } else ay += resp * 2; if (md === 'peur' && !a) { ax = q * 15; ay = -78; }
    if (E.ois) { g.fillStyle = dk; g.beginPath(); g.ellipse((q * 32 + ax) / 2, (-64 + ay) / 2, 15, 30, Math.atan2(ay + 64, ax - q * 32) - Math.PI / 2, 0, TAU); g.fill(); } else { capsule(g, q * 30 * gw, -64, ax, ay, 18 * gw, mix(c, dk, .45)); boule(g, ax, ay, 11 * gw, 11 * gw, E.masque === 'husky' ? '#FFFFFF' : E.masque === 'renard' ? E.bout : c); } };
  if (o.gym) for (const q of [-1, 1]) { const b = Math.sin(t * 2.2) * 3; capsule(g, q * 34, -68, q * 78, -58 + b, 21, mix(c, dk, .45)); capsule(g, q * 78, -58 + b, q * 106, -86 + b, 18, mix(c, dk, .45)); boule(g, q * 78, -58 + b, 13, 13, clair(c, .12)); boule(g, q * 116, -100 + b, 18, 18, c); } else { br(-1); br(1); }
  // écharpe
  g.save(); const ec = o.echarpe || E.echarpe; g.fillStyle = sombre(ec, .14); g.beginPath(); g.ellipse(0, -80, 33 * gw, 12, 0, 0, TAU); g.fill(); g.fillStyle = ec; g.beginPath(); g.ellipse(0, -82, 33 * gw, 10, 0, 0, TAU); g.fill(); g.translate(15 + fx * .3, -78); g.rotate(-.12 + Math.sin(t * 3) * .06 - pas * .12); g.fillStyle = ec; rr(g, -8, 0, 17, 31, 6); g.fill(); g.fillStyle = clair(ec, .45); g.fillRect(-8, 20, 17, 4); g.restore();
  // tête
  g.save(); g.translate(0, -122); g.rotate((o.tilt || 0) + Math.sin(t * 1.7) * .025 * (1 - wk) + (md === 'tristesse' ? .08 : 0)); if (md === 'tristesse') g.translate(0, 5);
  if (E.crete) { g.fillStyle = '#E2574C'; for (const [a, b, r] of [[-15, -50, 13], [2, -58, 15], [18, -49, 12]]) { g.beginPath(); g.arc(a, b, r, 0, TAU); g.fill(); } } if (E.huppe) { g.strokeStyle = E.huppe; g.lineWidth = 7; g.lineCap = 'round'; for (const a of [-.5, 0, .5]) { g.beginPath(); g.moveTo(0, -44); g.quadraticCurveTo(a * 14, -58, a * 34, -66 + Math.sin(t * 3 + a) * 3); g.stroke(); } }
  oreilles(g, E, c, t, md); if (E.piq) { g.fillStyle = E.piq; pics(g, 0, -14, 60, 52, 15, Math.PI, TAU); }
  if (E.gren) { boule(g, -27 + fx * .4, -36, 20, 20, c); boule(g, 27 + fx * .4, -36, 20, 20, c); }
  boule(g, 0, 0, 57 * (E.gros ? 1.04 : 1), 49, c, .42, .2);
  if (E.masque === 'renard') { g.fillStyle = E.v; g.beginPath(); g.moveTo(-54 + fx * .3, 8); g.quadraticCurveTo(-28 + fx, -4, -10 + fx, 13); g.quadraticCurveTo(fx, 4, 10 + fx, 13); g.quadraticCurveTo(28 + fx, -4, 54 + fx * .3, 8); g.bezierCurveTo(46, 38, 22, 49, 0, 48.5); g.bezierCurveTo(-22, 49, -46, 38, -54 + fx * .3, 8); g.fill(); }
  else if (E.masque === 'husky') { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(fx, -20); g.bezierCurveTo(-8 + fx, -34, -36 + fx, -34, -40 + fx, -8); g.bezierCurveTo(-52, 22, -34, 47, 0, 48); g.bezierCurveTo(34, 47, 52, 22, 40 + fx, -8); g.bezierCurveTo(36 + fx, -34, 8 + fx, -34, fx, -20); g.fill(); }
  else if (E.ois) { boule(g, -21 + fx, -2, 25, 27, E.v, .4, .06); boule(g, 21 + fx, -2, 25, 27, E.v, .4, .06); }
  else if (!E.gren) boule(g, fx, 21, 27, 19, E.v, .3, .05);
  if (E.ray) { g.strokeStyle = E.ray; g.lineWidth = 6; g.lineCap = 'round'; for (const q of [-12, 0, 12]) { g.beginPath(); g.moveTo(q + fx * .6, -44 + Math.abs(q) * .2); g.lineTo(q * .8 + fx * .6, -30); g.stroke(); } }
  visage(g, E, fx, t, md, o); if (E.or === 'mini') {} chapeau(g, o.hat === undefined ? chapeauDuJour(k) : o.hat, E, t); g.restore(); g.restore();
}
function pics(g, x, y, rx, ry, n, a0 = Math.PI * .86, a1 = TAU + Math.PI * .14) { g.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = a0 + (a1 - a0) * i / (n * 2), q = i % 2 ? 1 : .84; g.lineTo(x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q); } g.closePath(); g.fill(); }
function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function oreilles(g, E, c, t, md) {
  const fl = Math.sin(t * 2.1) * .04 + (Math.sin(t * .9) > .97 ? Math.sin(t * 30) * .1 : 0) + (md === 'tristesse' || md === 'peur' ? .42 : 0), dk = sombre(c, .18);
  for (const q of [-1, 1]) {
    g.save(); g.scale(q, 1);
    if (E.or === 'pointe' || E.or === 'pinceau') { g.translate(30, -30); g.rotate(.28 + fl); g.fillStyle = E.masque === 'renard' ? E.bout : dk; g.beginPath(); g.moveTo(-21, 6); g.quadraticCurveTo(-12, -44, 4, -50); g.quadraticCurveTo(20, -36, 23, 10); g.closePath(); g.fill(); if (E.masque === 'renard') { g.fillStyle = c; g.beginPath(); g.moveTo(-22, 8); g.quadraticCurveTo(-17, -16, -10, -27); g.quadraticCurveTo(6, -18, 20, -22); g.quadraticCurveTo(23, -6, 23, 10); g.closePath(); g.fill(); } g.fillStyle = '#F7CDB6'; g.beginPath(); g.moveTo(-9, 2); g.quadraticCurveTo(-4, -26, 3, -32); g.quadraticCurveTo(12, -22, 13, 4); g.closePath(); g.fill(); if (E.or === 'pinceau') { g.fillStyle = sombre(c, .3); g.beginPath(); g.moveTo(-4, -44); g.quadraticCurveTo(4, -72, 12, -74); g.quadraticCurveTo(8, -56, 11, -40); g.fill(); } }
    if (E.or === 'longue') { g.translate(20, -36); g.rotate(.16 + fl * 1.6); boule(g, 0, -42, 14, 48, c); g.fillStyle = E.int; g.beginPath(); g.ellipse(0, -38, 7, 35, 0, 0, TAU); g.fill(); }
    if (E.or === 'ronde') { boule(g, 41, -36, 19, 19, dk, .2); g.fillStyle = E.int; g.beginPath(); g.arc(41, -34, 11, 0, TAU); g.fill(); }
    if (E.or === 'grande') { g.translate(44, -34); g.rotate(fl); boule(g, 4, -6, 30, 30, c); g.fillStyle = E.int; g.beginPath(); g.arc(4, -4, 20, 0, TAU); g.fill(); }
    if (E.or === 'mini') { boule(g, 46, -26, 13, 13, c); g.fillStyle = E.int; g.beginPath(); g.arc(46, -25, 7, 0, TAU); g.fill(); }
    if (E.or === 'aigrette') { g.fillStyle = dk; g.beginPath(); g.moveTo(12, -40); g.quadraticCurveTo(40, -48, 54, -70 + fl * 20); g.quadraticCurveTo(58, -36, 48, -16); g.fill(); }
    g.restore();
  }
}
function visage(g, E, fx, t, md, o) {
  const cl = Math.sin(t * .8 + 1) > .985 || Math.sin(t * 2.63) > .996, ey = E.gren ? -38 : E.ois ? -4 : -6, ex = E.gren ? 27 : E.ois ? 20 : 23, m = o.mouth || 0; const lx = (o.lx || 0) * 3 + fx * .25;
  g.fillStyle = 'rgba(240,120,110,.32)'; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(q * 37 + fx, 15, 9, 6.5, 0, 0, TAU); g.fill(); }
  for (const q of [-1, 1]) {
    const X = q * ex + fx, gr = md === 'surprise' || md === 'peur' ? 1.25 : 1; g.strokeStyle = '#3B2433'; g.lineCap = 'round';
    if (E.gren || E.ois) { g.fillStyle = '#fff'; g.beginPath(); g.arc(X, ey, 14, 0, TAU); g.fill(); }
    if (cl || md === 'dodo' || (md === 'joie' && o.rire) || md === 'fierte') { g.lineWidth = 4.5; g.beginPath(); if (o.rire || md === 'fierte') g.arc(X, ey + 5, 8, Math.PI + .3, TAU - .3); else g.arc(X, ey - 3, 8, .3, Math.PI - .3); g.stroke(); }
    else { const R = 8.6 * gr; g.fillStyle = '#3B2433'; g.beginPath(); g.ellipse(X + lx, ey, R, R * 1.18, 0, 0, TAU); g.fill(); if (E.oeil) { g.strokeStyle = E.oeil; g.lineWidth = 3; g.beginPath(); g.ellipse(X + lx, ey, R * .78, R * .95, 0, 0, TAU); g.stroke(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(X + lx - 2.6, ey - 4, 3.3, 0, TAU); g.arc(X + lx + 3, ey + 4, 1.6, 0, TAU); g.fill(); }
    g.lineWidth = 4.5; g.strokeStyle = sombre(E.c, .55);
    if (md === 'colere') { g.beginPath(); g.moveTo(X - q * -11, ey - 20); g.lineTo(X - q * 9, ey - 11); g.stroke(); } if (md === 'tristesse' || md === 'peur') { g.beginPath(); g.moveTo(X + q * 10, ey - 13); g.lineTo(X - q * 7, ey - 20); g.stroke(); } if (md === 'surprise') { g.beginPath(); g.arc(X, ey - 13, 9, Math.PI + .5, TAU - .5); g.stroke(); }
  }
  if (md === 'tristesse') { const d = (t * .7) % 1; g.fillStyle = '#7CC6F0'; g.beginPath(); g.ellipse(ex + fx + 6, 6 + d * 26, 4.5, 6.5, 0, 0, TAU); g.fill(); }
  // nez, bouche
  if (E.ois) { g.fillStyle = '#E9A23B'; g.beginPath(); g.moveTo(fx - 9, 6); g.quadraticCurveTo(fx, 0, fx + 9, 6); g.lineTo(fx, 18); g.fill(); g.fillStyle = '#C97F22'; g.beginPath(); g.moveTo(fx - 7, 12 + m * 2); g.lineTo(fx + 7, 12 + m * 2); g.lineTo(fx, 20 + m * 11); g.fill(); if (E.crete) { g.fillStyle = '#E2574C'; g.beginPath(); g.ellipse(fx, 29 + m * 9, 6, 9, 0, 0, TAU); g.fill(); } return; }
  const ny = E.gren ? 2 : 10; if (E.gren) { g.fillStyle = sombre(E.c, .4); for (const q of [-4, 4]) { g.beginPath(); g.arc(fx + q, ny - 6, 1.8, 0, TAU); g.fill(); } } else { g.fillStyle = E.masque || E.gros ? '#4A2C35' : '#D8737C'; g.beginPath(); g.moveTo(fx - 8, ny - 3); g.quadraticCurveTo(fx, ny - 8, fx + 8, ny - 3); g.quadraticCurveTo(fx + 5, ny + 6, fx, ny + 7); g.quadraticCurveTo(fx - 5, ny + 6, fx - 8, ny - 3); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(fx - 2.5, ny - 3, 2.6, 1.5, 0, 0, TAU); g.fill(); }
  if (o.nez) { g.fillStyle = `rgba(232,72,72,${o.nez * .75})`; g.beginPath(); g.ellipse(fx, ny, 12, 9, 0, 0, TAU); g.fill(); } // nez rouge du rhume
  const my = ny + 10, w = E.gren ? 21 : 11; g.strokeStyle = '#4A2C35'; g.lineWidth = 3.6; g.lineCap = 'round';
  const ouv = Math.max(m, md === 'surprise' ? .8 : md === 'peur' ? 0 : o.rire ? .75 : 0);
  if (ouv > .12 && md !== 'tristesse') { g.fillStyle = '#7E2F3B'; g.beginPath(); if (md === 'surprise') g.ellipse(fx, my + 7, 8, 10, 0, 0, TAU); else { g.moveTo(fx - w, my); g.quadraticCurveTo(fx, my + 4, fx + w, my); g.quadraticCurveTo(fx + w * .7, my + 6 + ouv * 17, fx, my + 6 + ouv * 17); g.quadraticCurveTo(fx - w * .7, my + 6 + ouv * 17, fx - w, my); } g.fill(); g.save(); g.clip(); g.fillStyle = '#F08D92'; g.beginPath(); g.ellipse(fx, my + 8 + ouv * 14, w * .7, 7, 0, 0, TAU); g.fill(); if (E.dents) { g.fillStyle = '#fff'; g.fillRect(fx - 5, my, 10, 7); } g.restore(); }
  else { g.beginPath(); if (md === 'tristesse' || md === 'colere') g.arc(fx, my + 12, w * .8, Math.PI + .5, TAU - .5); else if (md === 'peur') { g.moveTo(fx - w, my + 5); for (let i = 1; i <= 4; i++) g.lineTo(fx - w + i * w / 2, my + 5 + (i % 2 ? -4 : 0)); } else if (E.gren) g.arc(fx, my - 12, w, .35, Math.PI - .35); else { g.arc(fx - 6, my - 1, 6, .1, Math.PI - .4); g.moveTo(fx + 12, my); g.arc(fx + 6, my - 1, 6, .4, Math.PI - .1); } g.stroke(); if (E.dents && md === 'joie') { g.fillStyle = '#fff'; rr(g, fx - 5, my + 3, 10, 8, 2); g.fill(); } }
  if (E.mous) { g.strokeStyle = 'rgba(120,80,60,.45)'; g.lineWidth = 2; for (const q of [-1, 1]) for (const v of [-4, 4]) { g.beginPath(); g.moveTo(fx + q * 24, 20 + v * .5); g.lineTo(fx + q * 48, 18 + v * 2); g.stroke(); } }
}
function chapeau(g, h, E, t) {
  if (!h) return; g.save(); g.translate(0, E.gren ? -47 : -40); if (E.gren) g.scale(.62, .72); const b = Math.sin(t * 2.2) * .05;
  if (h === 'noel' || h === 'bonnet') { const c = h === 'noel' ? '#D94A43' : E.echarpe; if (h === 'noel') { g.fillStyle = c; g.beginPath(); g.moveTo(-36, 6); g.bezierCurveTo(-30, -44, 6, -62, 44, -46 + b * 60); g.quadraticCurveTo(30, -24, 37, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(-12, -22, 7, 16, .5, 0, TAU); g.fill(); boule(g, 48, -42 + b * 60, 11, 11, '#FFFFFF', .1, .1); } else { boule(g, 0, -8, 40, 32, c); g.strokeStyle = alpha(clair(c, .5), .6); g.lineWidth = 4; for (const q of [-20, 0, 20]) { g.beginPath(); g.moveTo(q, 0); g.quadraticCurveTo(q * .8, -26, q * .3, -36); g.stroke(); } boule(g, 0, -42, 13, 13, '#FFF8E9', .1, .14); } g.fillStyle = '#FFFDF7'; rr(g, -42, -4, 84, 18, 9); g.fill(); g.fillStyle = 'rgba(120,90,120,.14)'; rr(g, -42, 6, 84, 8, 5); g.fill(); }
  if (h === 'couronne') { g.fillStyle = '#F6C945'; g.beginPath(); g.moveTo(-34, 6); g.lineTo(-38, -28); g.lineTo(-17, -12); g.lineTo(0, -38); g.lineTo(17, -12); g.lineTo(38, -28); g.lineTo(34, 6); g.closePath(); g.fill(); g.fillStyle = '#E2574C'; g.beginPath(); g.arc(0, -8, 6, 0, TAU); g.fill(); g.fillStyle = '#4A8FD6'; for (const q of [-20, 20]) { g.beginPath(); g.arc(q, -5, 4.5, 0, TAU); g.fill(); } }
  if (h === 'sorciere') { g.fillStyle = '#5A3F7D'; g.beginPath(); g.ellipse(0, 2, 58, 12, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-32, 0); g.quadraticCurveTo(-14, -34, 16, -74 + b * 40); g.quadraticCurveTo(16, -40, 32, 0); g.fill(); g.fillStyle = '#F0913C'; g.beginPath(); g.moveTo(-32, 0); g.lineTo(-25, -13); g.quadraticCurveTo(0, -7, 25, -13); g.lineTo(32, 0); g.quadraticCurveTo(0, 7, -32, 0); g.fill(); }
  if (h === 'fete') { g.save(); g.rotate(.12); g.fillStyle = '#7CC6D6'; g.beginPath(); g.moveTo(-26, 4); g.lineTo(0, -58); g.lineTo(26, 4); g.quadraticCurveTo(0, 12, -26, 4); g.fill(); g.fillStyle = '#F6C945'; for (const [a, c] of [[-10, -8], [8, -18], [-2, -34], [13, 0]]) { g.beginPath(); g.arc(a, c, 4.5, 0, TAU); g.fill(); } boule(g, 0, -60, 10, 10, '#F19AB8'); g.restore(); }
  if (h === 'fleurs') { for (let i = 0; i < 7; i++) { const a = Math.PI + (i + .5) / 7 * Math.PI, X = Math.cos(a) * 44, Y = 14 + Math.sin(a) * 26; g.fillStyle = ['#F19AB8', '#FFFDF7', '#F6C945', '#C5A2DC'][i % 4]; for (let j = 0; j < 5; j++) { const z = j / 5 * TAU; g.beginPath(); g.arc(X + Math.cos(z) * 6, Y + Math.sin(z) * 6, 5.4, 0, TAU); g.fill(); } g.fillStyle = '#F0913C'; g.beginPath(); g.arc(X, Y, 4, 0, TAU); g.fill(); } }
  if (h === 'paille') { g.fillStyle = '#E9C46A'; g.beginPath(); g.ellipse(0, 2, 62, 13, 0, 0, TAU); g.fill(); boule(g, 0, -12, 34, 24, '#F0D28A', .2, .1); g.fillStyle = '#E2574C'; g.beginPath(); g.moveTo(-34, -8); g.quadraticCurveTo(0, 6, 34, -8); g.lineTo(33, 0); g.quadraticCurveTo(0, 13, -33, 0); g.fill(); }
  if (h === 'masque') { g.translate(0, 34); g.fillStyle = '#9468BE'; g.beginPath(); g.ellipse(-23, 0, 22, 15, -.15, 0, TAU); g.ellipse(23, 0, 22, 15, .15, 0, TAU); g.fill('evenodd'); }
  if (h === 'oreilles') { for (const q of [-1, 1]) { g.save(); g.scale(q, 1); g.translate(14, -8); g.rotate(.2 + b); boule(g, 0, -28, 11, 34, '#FFF8E9', .2, .1); g.fillStyle = '#F3B7B4'; g.beginPath(); g.ellipse(0, -26, 5, 24, 0, 0, TAU); g.fill(); g.restore(); } }
  g.restore();
}
