// Microsoft Clarity starts only after the visitor says yes. The answer stays on their own device for 6 months. "Cookies" at the bottom of every page opens the question again.
(function () {
  var ID = '101c2dq3xal', K = 'cookie-choice', KEEP = 182 * 864e5, box, back;
  function get() {
    try { var v = (localStorage.getItem(K) || '').split('|'); if (v[1] && Date.now() - v[1] < KEEP) return v[0]; localStorage.removeItem(K); localStorage.removeItem('cookies-ok'); } catch (e) {}
    return null;
  }
  function set(v) { try { localStorage.setItem(K, v + '|' + Date.now()); } catch (e) {} }
  function start() {
    if (window.clarity) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', ID);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }
  function wipe() {
    ['_clck', '_clsk'].forEach(function (n) {
      ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (d) { document.cookie = n + '=;path=/;max-age=0' + d; });
    });
  }
  function stop() {
    if (!window.clarity) return wipe();
    window.clarity('consent', false); window.addEventListener('pagehide', wipe); wipe(); location.reload();
  }
  function close() { if (box) { box.remove(); box = null; } if (back && back.isConnected) back.focus(); back = null; }
  function answer(yes) { set(yes ? 'yes' : 'no'); close(); if (yes) start(); else stop(); }
  function ask() {
    if (box) return;
    var v = get();
    box = document.createElement('section'); box.className = 'ckb'; box.setAttribute('aria-labelledby', 'ckh'); box.tabIndex = -1;
    box.innerHTML = '<div class="ckt"><h2 id="ckh">Hi! Is it okay if I use cookies?</h2><p>' + (v ? 'You said ' + v + ' before. ' : '') +
      'I use a tool called Microsoft Clarity. It records how people click and scroll here, so that I can improve my website. Microsoft can use this data too. If you would rather not, that is totally fine, and you can always change your mind. <a href="/privacy">Cookies and privacy</a></p></div>' +
      '<div class="ckk"><button type="button" data-y="1">Yes, that is okay</button><button type="button">No, thank you</button></div>';
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) answer(!!b.dataset.y); });
    document.documentElement.appendChild(box);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#cookies"]');
    if (a) { e.preventDefault(); back = a; ask(); box.focus(); }
  }, true);
  var st = document.createElement('style');
  st.textContent = '.ckb{position:fixed;z-index:60;left:24px;bottom:24px;box-sizing:border-box;width:min(440px,calc(100vw - 32px));padding:24px;background:#fffbf2;color:#1c1a17;border:1px solid #1c1a17;box-shadow:0 3px 0 #1c1a17;font:400 17px/1.5 "Kantumruy Pro",system-ui,sans-serif;outline:0}' +
    '.ckb h2{margin:0 0 8px;font:600 17px/1.5 "Kantumruy Pro",system-ui,sans-serif}.ckb p{margin:0 0 20px}.ckb a{color:inherit;text-underline-offset:4px}' +
    '.ckk{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ckb button{height:48px;margin:0;padding:0 8px;border:1px solid #1c1a17;border-radius:0;background:#fffbf2;color:#1c1a17;box-shadow:0 3px 0 #1c1a17;font:600 17px/1.2 "Kantumruy Pro",system-ui,sans-serif;cursor:pointer}' +
    '.ckb button:hover{background:#a8232d;color:#fffbf2}.ckb button:active{background:#7d1820;box-shadow:none;transform:translateY(3px)}.ckb :focus-visible{outline:2px solid #a8232d;outline-offset:3px}' +
    '@media (min-width:1000px){.ckb{right:24px;width:auto;max-width:1264px;margin:0 auto;display:grid;grid-template-columns:1fr 400px;gap:40px;align-items:center}.ckb p{margin:0}}' +
    '@media (max-width:700px){.pg .fb p{flex-basis:100%}.ckb{left:16px;bottom:16px;padding:16px;font-size:16px;line-height:1.4}.ckb p{margin-bottom:16px}.ckb button{font-size:16px}}' +
    '@media (prefers-reduced-motion:no-preference){.ckb{animation:ckb .4s ease-out}@keyframes ckb{from{opacity:0;transform:translateY(16px)}}}@media print{.ckb{display:none}}';
  document.head.appendChild(st);
  var v = get();
  if (v === 'yes') start(); else if (v !== 'no' && location.pathname !== '/privacy') setTimeout(ask, 1500);
})();
