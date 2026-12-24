/* Filet de sécurité : si le jeu ne démarre pas, message clair et bouton de réparation (JavaScript ancien, pour tous les appareils) */
(function () {
  function show(m) {
    if (window._ppOK) return; var d = document.getElementById('charge'); if (!d) return;
    d.innerHTML = '<div style="font:18px sans-serif;max-width:560px;padding:20px;text-align:center"><p style="font-size:24px">Le jeu n’a pas pu démarrer.</p><p>Vérifie la connexion internet, puis touche le bouton.</p><p><button id="ppr" style="font-size:22px;padding:14px 26px;border:0;border-radius:16px;background:#5a9a58;color:#fff">Réessayer</button></p><p style="opacity:.65;font-size:13px;word-break:break-word">' + String(m).replace(/</g, '&lt;') + '</p></div>';
    document.getElementById('ppr').onclick = function () { var p = []; try { p.push(navigator.serviceWorker.getRegistrations().then(function (l) { return Promise.all(l.map(function (r) { return r.scope.indexOf(location.pathname.replace(/[^\/]*$/, '')) >= 0 ? r.unregister() : 0; })); })); } catch (e) {} try { p.push(caches.keys().then(function (k) { return Promise.all(k.map(function (n) { return n.indexOf('petitespattes') === 0 ? caches.delete(n) : 0; })); })); } catch (e) {} Promise.all(p).then(function () { location.reload(); }, function () { location.reload(); }); };
  }
  window._ppErr = show; window.addEventListener('error', function (e) { if (e.message) show(e.message + ' (' + (e.lineno || 0) + ')'); });
  window.addEventListener('load', function () { setTimeout(function () { if (!window._ppOK && !document.getElementById('barre')) show('app.js absent'); else if (!window._ppOK && (document.getElementById('barre') || {}).style && document.getElementById('barre').style.width === '') show('chargement bloqué'); }, 20000); });
})();
