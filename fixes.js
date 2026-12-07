/* PlayChat layout + readability fixes. Loaded last.
   - top bar always fits the screen (no icon pushed off the right edge)
   - a labelled "Game" bar on the Run tab so players can see which game is on and how to change it
   - readable text on every pop-up sheet and on the name chip
   - the extra Write-tab buttons are packed into one compact grid, and the voice/timer/vanish tools fold away */
(function () {
  var $ = function (i) { return document.getElementById(i); };

  var css = document.createElement('style');
  css.textContent =
    /* top bar */
    'header{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:2px!important}' +
    'header h1{flex:1 1 auto!important;min-width:0!important;margin:0!important;font-size:1.05rem!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    'header .wallet{flex:none!important;font-size:.85rem!important;padding:4px 9px!important;white-space:nowrap}' +
    'header>button{flex:none!important;font-size:1.2rem!important;padding:4px 5px!important;min-width:0!important;line-height:1}' +
    /* game bar */
    '#gbar{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;box-sizing:border-box;margin:0 0 8px;padding:10px 14px;border-radius:14px;border:0;background:#2a2320;color:#fff;font:800 14px -apple-system,BlinkMacSystemFont,sans-serif;text-align:left}' +
    '#gbar small{font-weight:700;opacity:.8;white-space:nowrap}' +
    /* readable text */
    '[style*="--p-bg"]{--p-bg:#1b1a33;--p-text:#fff;--p-card:rgba(255,255,255,.1);--p-panel:#25244a;--p-muted:#d4d3ee;background:#1b1a33!important;color:#fff!important}' +
    '[style*="--p-bg"] small{opacity:.85!important}' +
    '#pacct{background:#2a2320!important;color:#fff!important;border-radius:999px!important;padding:4px 12px!important}' +
    '#pacct #pname,#pacct .chev{color:#fff!important}' +
    '#isearch{color:#fff!important}#isearch::placeholder{color:#e9e3d9!important;opacity:1!important}' +
    /* less scrolling */
    '#nbanner{padding:7px 10px!important;margin:0 0 6px!important;font-size:12px!important;line-height:1.25!important}' +
    '#xgdc{padding:6px 10px!important;margin:0 0 6px!important}' +
    '#moreTools{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 4px}' +
    '#moreTools>button{width:100%!important;margin:0!important;padding:8px 6px!important;font-size:13px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#xtoolsBox{margin:6px 0}';
  document.head.appendChild(css);

  /* ---- game bar ---- */
  var G = { stride: '🌴 Stride', ink: '🖊️ Ink Ball', fall: '🍂 Free Fall', rust: '🔧 Rust & Flow' }, shown = '';
  function paintGame() {
    var b = $('gbar'); if (!b) return;
    var k = 'stride'; try { k = localStorage.getItem('pn_game') || 'stride'; } catch (e) {}
    if (!G[k]) k = 'stride';
    if (k === shown) return; shown = k;
    b.innerHTML = '<span>🕹️ Game: ' + G[k] + '</span><small>Change ▾</small>';
  }
  var gb = $('gbar');
  if (gb) gb.onclick = function (e) { e.stopPropagation(); var g = $('gm'); if (g) g.click(); };
  paintGame(); setInterval(paintGame, 700);

  /* ---- compact Write tab ---- */
  var SHORT = { findf: '👥 Contacts', giftBtn: '🎁 Gift', wallBtn: '🏆 Gift wall', frBtn: '😄 Friends' };
  function tidy() {
    var host = $('findf'); if (!host) return;
    var grid = $('moreTools');
    if (!grid) { grid = document.createElement('div'); grid.id = 'moreTools'; host.parentNode.insertBefore(grid, host); }
    ['findf', 'giftBtn', 'wallBtn', 'frBtn', 'cosBtn', 'comboBtn'].forEach(function (id) {
      var b = $(id); if (!b) return;
      if (b.parentNode !== grid) grid.appendChild(b);
      if (SHORT[id] && !b.dataset.short) { b.dataset.short = '1'; b.textContent = SHORT[id]; }
    });
    var x = $('xtools');
    if (x && !$('xtoolsBox')) {
      var d = document.createElement('details'); d.id = 'xtoolsBox'; d.className = 'opt';
      d.innerHTML = '<summary>🎤 Voice, timer &amp; vanish</summary>';
      x.parentNode.insertBefore(d, x); d.appendChild(x);
    }
  }
  [600, 1500, 3000, 6000].forEach(function (t) { setTimeout(tidy, t); });
  var w = $('p-write');
  if (w && window.MutationObserver) {
    var tm = 0;
    new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(tidy, 250); }).observe(w, { childList: true, subtree: true });
  }
})();
