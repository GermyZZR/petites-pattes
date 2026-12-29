'use strict';
/* ===== Moteur : écran, boucle, toucher, animations, son, sauvegarde ===== */
const $ = (s, r) => (r || document).querySelector(s);
const TAU = Math.PI * 2, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)), rint = (a, b) => Math.floor(rnd(a, b + 1)), pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
function RNG(s) { const f = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.get = () => s; f.set = (v) => { s = v; }; return f; }
/* couleurs */
const hex = (c) => { c = c.replace('#', ''); return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16)); };
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], t)).toString(16).padStart(2, '0')).join(''); };
const clair = (c, t) => mix(c, '#fff6e0', t), sombre = (c, t) => mix(c, '#3a2650', t), alpha = (c, a) => { const x = hex(c); return `rgba(${x[0]},${x[1]},${x[2]},${a})`; };
const ENCRE = '#5B3A29', CREME = '#FFF8E9';
const ease = { out: (t) => 1 - Math.pow(1 - t, 3), inout: (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), back: (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2), elas: (t) => (t === 0 || t === 1 ? t : Math.pow(2, -9 * t) * Math.sin((t * 10 - .75) * (TAU / 3)) + 1), lin: (t) => t, in: (t) => t * t * t };

/* ---- écran : on dessine toujours en paysage ; si l'appareil est tenu debout, l'image tourne ---- */
let W = 1280, H = 720, SC = 1, ROT = false, QUAL = 1, SL = 20, SRI = 20, VW = 0, VH = 0;
const cv = $('#cv'), G = cv.getContext('2d', { alpha: false });
function resize() {
  VW = window.innerWidth; VH = window.innerHeight; ROT = VH > VW * 1.05;
  const pw = ROT ? VH : VW, ph = ROT ? VW : VH, st = $('#stage');
  st.style.width = pw + 'px'; st.style.height = ph + 'px'; st.style.transform = ROT ? `translate(${VW}px,0) rotate(90deg)` : 'none';
  const asp = pw / ph; if (asp < 4 / 3) { W = 960; H = 960 / asp; } else { H = 720; W = 720 * asp; }
  const dpr = Math.min(window.devicePixelRatio || 1, 2); let rh = ph * dpr; rh = Math.min(rh, 1080) * QUAL; SC = rh / H;
  cv.width = Math.round(W * SC); cv.height = Math.round(H * SC);
  const pb = getComputedStyle($('#sonde')), v = (s) => (parseFloat(s) || 0) / ph * H; SL = Math.max(18, (ROT ? v(pb.paddingTop) : v(pb.paddingLeft)) + 8); SRI = Math.max(18, (ROT ? v(pb.paddingBottom) : v(pb.paddingRight)) + 8);
  if (scene && scene.resize) scene.resize();
}
function layer(w, h, fn, q = 1) {
  const c = document.createElement('canvas'), k = Math.min(SC, 1.35) * q; c.width = Math.max(1, Math.ceil(w * k)); c.height = Math.max(1, Math.ceil(h * k)); c.vw = w; c.vh = h;
  const g = c.getContext('2d'); g.scale(k, k); fn(g, w, h); return c;
}
const put = (g, c, x, y) => g.drawImage(c, x, y, c.vw, c.vh);

/* ---- animations ---- */
let TW = [];
function tw(o, to, d, e = 'out', delay = 0) {
  return new Promise((res) => { TW.push({ o, to, d, e: ease[e], t: -delay, from: null, res, sc: scene }); });
}
const wait = (s) => new Promise((res) => TW.push({ o: {}, to: {}, d: s, e: ease.lin, t: 0, from: null, res, sc: scene }));
function tickTW(dt) {
  const l = TW; TW = []; const fin = [];
  for (const a of l) {
    if (a.sc !== scene) continue; a.t += dt; if (a.t < 0) { TW.push(a); continue; }
    if (!a.from) { a.from = {}; for (const k in a.to) a.from[k] = a.o[k]; }
    const p = a.d ? clamp(a.t / a.d, 0, 1) : 1, q = a.e(p); for (const k in a.to) a.o[k] = a.from[k] + (a.to[k] - a.from[k]) * q;
    if (p < 1) TW.push(a); else fin.push(a.res);
  }
  fin.forEach((f) => f());
}

/* ---- particules ---- */
let PT = [];
function burst(x, y, n = 18, o = {}) {
  n = Math.round(n * (QUAL < .8 ? .5 : 1)); const cols = o.cols || ['#F6C945', '#F19AB8', '#7CC6D6', '#8CCB7A', '#F0913C', '#FFFDF7'];
  for (let i = 0; i < n; i++) { const a = rnd(TAU), v = rnd(.35, 1) * (o.v || 380); PT.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 120), g: o.g === undefined ? 620 : o.g, l: 0, d: rnd(.6, 1.2) * (o.d || 1), r: rnd(5, 11) * (o.s || 1), c: pick(cols), k: o.k || pick(['rond', 'etoile', 'carre']), a: rnd(TAU), va: rnd(-6, 6) }); }
}
function star(g, x, y, r, n = 5, q = .48, a0 = -Math.PI / 2) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = a0 + i * Math.PI / n, d = i % 2 ? r * q : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * d, y + Math.sin(a) * d); } g.closePath(); }
function heart(g, x, y, r) { g.beginPath(); g.moveTo(x, y + r * .9); g.bezierCurveTo(x - r * 1.5, y - r * .2, x - r * .7, y - r * 1.15, x, y - r * .35); g.bezierCurveTo(x + r * .7, y - r * 1.15, x + r * 1.5, y - r * .2, x, y + r * .9); g.closePath(); }
function drawPT(g, dt) {
  PT = PT.filter((p) => (p.l += dt) < p.d);
  for (const p of PT) {
    p.vy += p.g * dt; p.vx *= 1 - dt * 1.4; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; const q = 1 - p.l / p.d, r = p.r * Math.min(1, q * 2);
    g.globalAlpha = Math.min(1, q * 1.8); g.fillStyle = p.c;
    if (p.k === 'etoile') { star(g, p.x, p.y, r * 1.3, 5, .5, p.a); g.fill(); } else if (p.k === 'coeur') { heart(g, p.x, p.y, r); g.fill(); } else if (p.k === 'carre') { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillRect(-r * .7, -r * .45, r * 1.4, r * .9); g.restore(); } else { g.beginPath(); g.arc(p.x, p.y, r * .8, 0, TAU); g.fill(); }
  } g.globalAlpha = 1;
}

/* ---- scènes, boucle, toucher ---- */
let scene = null, TT = 0, fondu = { a: 0 }, bascule = false, ptr = { x: 0, y: 0, on: false };
function go(mk, vite) {
  if (bascule) return; bascule = true; voixStop();
  const iris = { t: 0 }; fondu.iris = iris; fondu.x = ptr.x || W / 2; fondu.y = ptr.y || H / 2; fondu.mk = mk; fondu.phase = 0; fondu.v = vite ? 4.5 : 3;
}
function setScene(s) { if (scene && scene.quit) scene.quit(); scene = s; TW = []; PT = []; if (s.enter) s.enter(); }
function loop(ms) {
  requestAnimationFrame(loop); if (document.hidden) { loop.p = ms; return; }
  const raw = (ms - (loop.p || ms)) / 1000; loop.p = ms; step(Math.min(raw, .05)); mesure(raw);
}
function step(dt) {
  TT += dt; if (fondu.mk) { fondu.iris.t += dt * fondu.v; if (fondu.iris.t >= 1.1 && !fondu.phase) { fondu.phase = 1; const m = fondu.mk; setScene(m()); fondu.x = W / 2; fondu.y = H / 2; fondu.iris.t = 1.1; } if (fondu.iris.t >= 2.2) { fondu.mk = null; bascule = false; } if (fondu.iris.t > 1.6) bascule = false; }
  if (!scene) return; tickTW(dt); if (scene.update) scene.update(dt);
  G.setTransform(SC, 0, 0, SC, 0, 0); G.globalAlpha = 1; scene.draw(G, dt); drawPT(G, dt); if (scene.over) scene.over(G);
  if (fondu.mk) { // iris rond, couleur de papier
    const t = fondu.iris.t, R = Math.hypot(W, H), r = fondu.phase ? R * ease.in(clamp(t - 1.1, 0, 1)) : R * (1 - ease.out(clamp(t, 0, 1)));
    G.fillStyle = '#F7E3BE'; G.beginPath(); G.rect(0, 0, W, H); G.arc(fondu.x, fondu.y, Math.max(0, r), 0, TAU, true); G.fill();
  }
}
let mes = { n: 0, s: 0 };
function mesure(raw) { if (raw > .25 || bascule) return; mes.n++; mes.s += raw; if (mes.n >= 90) { const m = mes.s / mes.n; mes = { n: 0, s: 0 }; if (m > 1 / 34 && QUAL > .55) { QUAL = QUAL > .8 ? .75 : .55; resize(); } } }
function pos(e) { const r = ROT ? [e.clientY, VW - e.clientX] : [e.clientX, e.clientY], k = H / (ROT ? VW : VH); return [r[0] * k, r[1] * k]; }
function brancheToucher() {
  let id = null;
  /* deux doigts : seulement pour les scènes qui savent zoomer (scene.pince) */
  const DG = new Map(), deux = () => [...DG.values()].slice(0, 2);
  cv.addEventListener('wheel', (e) => { if (!scene || !scene.roue || bascule) return; e.preventDefault(); const [x, y] = pos(e); scene.roue(x, y, e.deltaY); }, { passive: false });
  cv.addEventListener('pointerdown', (e) => { e.preventDefault(); audioOn(); const [x, y] = pos(e); if (e.isPrimary) DG.clear(); DG.set(e.pointerId, [x, y]); if (scene && scene.pince && !bascule && DG.size > 1) { if (DG.size === 2) scene.pince(...deux(), 1); return; } if (id !== null && ptr.on) { if (scene && scene.multi && !bascule) scene.down(x, y); return; } id = e.pointerId; ptr = { x, y, on: true }; if (scene && !bascule && scene.down) scene.down(x, y); });
  window.addEventListener('pointermove', (e) => { if (DG.has(e.pointerId)) { DG.set(e.pointerId, pos(e)); if (scene && scene.pince && !bascule && DG.size > 1) { scene.pince(...deux(), 0); return; } } if (e.pointerId !== id) return; const [x, y] = pos(e); ptr.x = x; ptr.y = y; if (scene && !bascule && scene.move) scene.move(x, y); });
  const up = (e) => { const n = DG.size; DG.delete(e.pointerId); if (n > 1 && DG.size && scene && scene.pince) { if (DG.size > 1) scene.pince(...deux(), 1); else { const [k, q] = [...DG][0]; id = k; ptr = { x: q[0], y: q[1], on: true }; scene.pinceFin(...q); } return; } if (e.pointerId !== id) return; id = null; ptr.on = false; if (scene && scene.up) scene.up(ptr.x, ptr.y); };
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  document.addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('gesturestart', (e) => e.preventDefault());
}

/* ---- paquets de fichiers (voix, sons, images) ---- */
const PK = {}, IM = {};
async function charge(nom, prog, cle = nom) {
  const r = await fetch(nom + '.bin?v=' + (window.VERS_PK || {})[nom]); if (!r.ok) throw new Error(nom + ' ' + r.status);
  let buf; const tot = +r.headers.get('content-length');
  if (r.body && tot && prog) { const rd = r.body.getReader(), ch = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; prog(Math.min(1, n / tot)); } const u = new Uint8Array(n); let o = 0; for (const c of ch) { u.set(c, o); o += c.length; } buf = u.buffer; } else buf = await r.arrayBuffer();
  const n = new DataView(buf).getUint32(0, true), ix = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); PK[cle] = { buf, ix, o: 4 + n, nom };
}
/* voix au choix : la voix de base reste chargée et prend le relais si une phrase manque */
const VOIX = [['', 'Anne-Sophie'], ['voix-a', 'Voix d’origine'], ['voix-b', 'Voix douce'], ['voix-e', 'Voix d’homme']];
let vxTok = 0;
async function litVoix(prog) { const n = DB.reg.voixId || '', t = ++vxTok; if (!n || !(window.VERS_PK || {})[n]) { delete PK.vx; return true; } if (PK.vx && PK.vx.nom === n) return true; try { await charge(n, prog, 'tmp' + t); if (t === vxTok) PK.vx = PK['tmp' + t]; return t === vxTok; } catch (e) { if (t === vxTok) delete PK.vx; return false; } finally { delete PK['tmp' + t]; } }
const bout = (p, k) => { const P = PK[p], i = P && P.ix[k]; return i ? P.buf.slice(P.o + i[0], P.o + i[0] + i[1]) : null; };
function img(id) { // charge l'illustration à la demande ; renvoie null tant qu'elle n'est pas prête
  let m = IM[id]; if (m) return m.ok ? m : null; const b = bout('images', id); if (!b) return null;
  m = IM[id] = new Image(); m.onload = () => { m.ok = true; }; m.src = URL.createObjectURL(new Blob([b], { type: 'image/webp' })); return null;
}
function dimg(g, id, x, y, s, o = {}) { // illustration centrée, avec petit liseré de gommette si demandé
  const m = img(id); if (!m) return; g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.sx || o.sy) g.scale(o.sx || 1, o.sy || 1); if (o.a !== undefined) g.globalAlpha *= o.a;
  if (o.ombre) { g.fillStyle = 'rgba(70,40,40,.18)'; g.beginPath(); g.ellipse(0, s * .47, s * .36, s * .08, 0, 0, TAU); g.fill(); }
  if (o.liser) { const l = lisere(id, m); g.drawImage(l, -s * .6, -s * .6, s * 1.2, s * 1.2); } g.drawImage(m, -s / 2, -s / 2, s, s); g.restore();
}
const LIS = {};
function lisere(id, m, col = '#FFFDF7') { const k = id + col; if (LIS[k]) return LIS[k]; const c = document.createElement('canvas'); c.width = c.height = 192; const g = c.getContext('2d'); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; g.drawImage(m, 16 + Math.cos(a) * 8, 16 + Math.sin(a) * 8, 160, 160); } g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, 192, 192); return (LIS[k] = c); }

/* ---- son ---- */
const AU = { ctx: null, buf: {}, mus: null, musId: null, parle: 0, tok: 0, src: [], urls: {}, amp: 0 };
const lance = (a) => { try { const p = a.play(); if (p) p.catch(() => {}); } catch (e) {} };
function audioOn() {
  if (!AU.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { AU.ctx = new C(); } catch (e) { return; } AU.v = AU.ctx.createGain(); AU.an = AU.ctx.createAnalyser(); AU.an.fftSize = 256; AU.anb = new Uint8Array(128); AU.v.connect(AU.an); AU.an.connect(AU.ctx.destination); AU.s = AU.ctx.createGain(); AU.s.connect(AU.ctx.destination); volumes(); }
  if (AU.ctx.state !== 'running') AU.ctx.resume().catch(() => {}); if (AU.mus && AU.mus.paused && !document.hidden) lance(AU.mus);
}
function volumes() { const r = DB.reg; if (AU.v) { AU.v.gain.value = r.voix === false ? 0 : 1.25; AU.s.gain.value = r.sons === false ? 0 : .75; } }
async function buffer(p, k) { const id = p + k; if (AU.buf[id]) return AU.buf[id]; const b = bout(p, k); if (!b || !AU.ctx) return null; try { const d = await new Promise((res, rej) => { const q = AU.ctx.decodeAudioData(b, res, rej); if (q && q.catch) q.catch(rej); }); if (p === 'sons' || p === 'musique') AU.buf[id] = d; return d; } catch (e) { return null; } }
async function sfx(k, vol = 1, rate = 1) { if (!AU.ctx || DB.reg.sons === false) return; const b = await buffer('sons', k); if (!b) return; const s = AU.ctx.createBufferSource(), g = AU.ctx.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(AU.s); s.start(); }
/* parle une suite de phrases ; toute nouvelle prise de parole coupe la précédente. Renvoie true si dite jusqu'au bout */
const MANQUE = window.MANQUE = {};
/* hauteur de la voix de chaque personnage, réglée par les parents */
let VQUI = null; const HAUT = [.84, .92, 1, 1.09, 1.18], HDEF = { renard: 3, grenouille: 3, herisson: 3, ours: 3, husky: 4 }, hDef = (p) => HDEF[p] === undefined ? 2 : HDEF[p]; let HESSAI = null;
const quiDit = (k) => { if (!VQUI) VQUI = Object.assign(voixPlus(toutesLesVoix()), TPLUS); return VQUI[k] ? VQUI[k][0] : 'n'; }, hautDe = (p, autre) => { const h = HESSAI && HESSAI.p === p ? HESSAI.h : (DB.reg.haut || {})[p]; return HAUT[h === undefined ? (autre ? 2 : hDef(p)) : h] || 1; }; // les hauteurs par défaut sont faites pour les voix par défaut, pas pour les autres voix au choix
function voixStop() { AU.tok++; AU.src.forEach((s) => { try { s.stop(); } catch (e) {} }); AU.src = []; AU.parle = 0; AU.qui = null; }
async function dit(...cles) {
  voixStop(); const tok = AU.tok; AU.parle = 1; AU.derniere = cles; cles = cles.flatMap(varie);
  for (const k of cles) {
    if (typeof k === 'number') { await new Promise((r) => setTimeout(r, k * 1000)); if (tok !== AU.tok) return false; continue; }
    if (k[0] === '@') { AU.qui = k.slice(1); continue; } // quel personnage bouge la bouche
    const pq = PK.vx && PK.vx.ix[k] ? 'vx' : PK.voix && PK.voix.ix[k] ? 'voix' : 'contes'; if (!PK[pq] || !PK[pq].ix[k]) { MANQUE[k] = 1; continue; }
    if (window.RAPIDE || !AU.ctx || DB.reg.voix === false) { await new Promise((r) => setTimeout(r, window.RAPIDE ? 5 : 700)); if (tok !== AU.tok) return false; continue; }
    const b = await buffer(pq, k); if (tok !== AU.tok) return false; if (!b) continue;
    await new Promise((res) => { const s = AU.ctx.createBufferSource(), v = hautDe(quiDit(k), pq === 'vx'); s.buffer = b; s.playbackRate.value = v; s.connect(AU.v); s.onended = res; AU.src.push(s); s.start(); AU.lit = { k, s, t0: AU.ctx.currentTime }; setTimeout(res, b.duration * 1000 / v + 400); });
    if (tok !== AU.tok) return false; await new Promise((r) => setTimeout(r, 90)); if (tok !== AU.tok) return false;
  }
  AU.parle = 0; AU.qui = null; return true;
}
function bouche() { if (!AU.parle || !AU.an) return AU.parle ? (Math.sin(TT * 18) + 1) * .4 : 0; AU.an.getByteTimeDomainData(AU.anb); let m = 0; for (let i = 0; i < 128; i += 2) m = Math.max(m, Math.abs(AU.anb[i] - 128)); AU.amp = lerp(AU.amp, clamp(m / 46, 0, 1), .4); return AU.amp; }
async function musique(id) {
  if (AU.musId === id) return; AU.musId = id; if (AU.mus) { const o = AU.mus; AU.mus = null; let v = o.volume; const f = setInterval(() => { v -= .04; if (v <= 0) { clearInterval(f); o.pause(); } else o.volume = v; }, 40); }
  if (!id) return; let u = AU.urls[id]; if (!u) { try { const r = await fetch(`mus/${id}.mp3?v=${(window.VERS_PK || {}).mus}`); if (!r.ok) return; u = AU.urls[id] = URL.createObjectURL(await r.blob()); } catch (e) { return; } } if (AU.musId !== id) return;
  const a = new Audio(u); a.loop = true; a.volume = 0; AU.mus = a; if (!document.hidden) lance(a);
}
function tickMus() { const a = AU.mus; if (!a) return; const c = DB.reg.musique === false ? 0 : AU.parle ? .09 : .3; a.volume = clamp(a.volume + clamp(c - a.volume, -.03, .012), 0, 1); }

/* ---- sauvegarde ---- */
const CLE = 'petites-pattes-1'; let DB = { reg: {}, prof: [], cur: 0 };
try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && s.prof) DB = Object.assign(DB, s); } catch (e) {}
if (!DB.reg.voixDef) { DB.reg.voixId = ''; DB.reg.voixDef = 1; try { localStorage.setItem(CLE, JSON.stringify(DB)); } catch (e) {} } // une seule fois : les jeux déjà installés passent à la nouvelle voix par défaut, puis le choix des parents est respecté
function save() { try { localStorage.setItem(CLE, JSON.stringify(DB)); } catch (e) {} }
const prof = () => DB.prof[DB.cur] || null;
const neuf = (av) => ({ av, nom: '', classe: 'gs', pas: 0, intro: 0, fait: {}, niv: {}, ch: {}, gom: {}, err: {}, tps: 0, an: 0 });
