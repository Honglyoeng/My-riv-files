// Microsoft Clarity starts only after the visitor says yes. The answer is kept on their own device and can be changed with "Cookies" in the footer.
(function () {
  var ID = '101c2dq3xal', K = 'cookies-ok', box, back;
  function get() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(K, v); } catch (e) {} }
  function start() {
    if (window.clarity) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', ID);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }
  function stop() {
    if (!window.clarity) return;
    window.clarity('consent', false);
    ['_clck', '_clsk'].forEach(function (n) {
      ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (d) { document.cookie = n + '=;path=/;max-age=0' + d; });
    });
    location.reload();
  }
  function close() { if (box) { box.remove(); box = null; } if (back && back.isConnected) back.focus(); back = null; }
  function answer(yes) { set(yes ? 'yes' : 'no'); close(); yes ? start() : stop(); }
  function ask() {
    if (box) return;
    box = document.createElement('section'); box.className = 'ckb'; box.setAttribute('aria-labelledby', 'ckh'); box.tabIndex = -1;
    box.innerHTML = '<div class="ckt"><h2 id="ckh">Hi! Is it okay if I use cookies?</h2><p>I use a tool called Microsoft Clarity. It shows me where people click and scroll, so that I can improve my website. If you would rather not, that is totally fine too. <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener">How Microsoft uses it</a></p></div>' +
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
    '@media (max-width:700px){.pg .fb p{flex-basis:100%}.ckb{left:16px;bottom:16px;padding:16px;font-size:16px;line-height:1.45}.ckb p{margin-bottom:16px}.ckb button{font-size:16px}}' +
    '@media (prefers-reduced-motion:no-preference){.ckb{animation:ckb .4s ease-out}@keyframes ckb{from{opacity:0;transform:translateY(16px)}}}@media print{.ckb{display:none}}';
  document.head.appendChild(st);
  var v = get();
  if (v === 'yes') start(); else if (v !== 'no') setTimeout(ask, 1500);
})();
