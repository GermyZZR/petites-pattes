/* Hors ligne + mises à jour automatiques. Code : réseau d'abord ; gros fichiers (voix, musiques) : gardés tant qu'ils ne changent pas. */
const V = 'petitespattes-v4', GROSC = 'petitespattes-gros';
const FILES = /*FILES*/, GROS = /*GROS*/, PLUS = /*PLUS*/; // PLUS : voix au choix, gardées seulement si on les a demandées
self.addEventListener('install', (e) => { e.waitUntil((async () => { const c = await caches.open(V); await c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))); const g = await caches.open(GROSC); for (const f of GROS) if (!(await g.match(f))) { try { const r = await fetch(f); if (r.ok) await g.put(f, r); } catch (x) {} } })()); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('petitespattes-') && k !== V && k !== GROSC) await caches.delete(k); const g = await caches.open(GROSC), ok = GROS.concat(PLUS).map((f) => new URL(f, self.registration.scope).href); for (const r of await g.keys()) if (!ok.includes(r.url)) await g.delete(r); await self.clients.claim(); })()); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.searchParams.has('v')) { e.respondWith((async () => { const g = await caches.open(GROSC), m = await g.match(e.request.url); if (m) return m; const r = await fetch(e.request); if (r.ok && r.status === 200) g.put(e.request.url, r.clone()); return r; })()); return; }
  e.respondWith((async () => { const c = await caches.open(V), m = await c.match(e.request, { ignoreSearch: true }); const n = fetch(e.request.url, { cache: 'no-cache' }).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }); if (!m) return n.catch(() => c.match('index.html')); n.catch(() => {}); return Promise.race([n.catch(() => m), new Promise((r) => setTimeout(() => r(m), 3500))]); })());
});
