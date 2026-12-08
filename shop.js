/* PlayChat shop + daily chest. Loaded after app.js (uses globals: pts, toGame, toast, confetti, WL).
   Ink Ball reads the equipped skin/line from localStorage 'ink-cos'. Edit ITEMS to change names or prices. */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var ITEMS = [
    { id: 'b_red', k: 'ball', n: 'Crimson ball', v: '#e63946', p: 150 },
    { id: 'b_mint', k: 'ball', n: 'Mint ball', v: '#25c2b5', p: 150 },
    { id: 'b_gold', k: 'ball', n: 'Gold ball', v: '#f5b82e', p: 400 },
    { id: 'b_rb', k: 'ball', n: 'Rainbow ball', v: 'rainbow', p: 800 },
    { id: 'l_rose', k: 'line', n: 'Rose line', v: '#ff6fae', p: 100 },
    { id: 'l_teal', k: 'line', n: 'Teal line', v: '#06b6d4', p: 100 },
    { id: 'l_fire', k: 'line', n: 'Fire line', v: '#ff5a1f', p: 250 },
    { id: 'l_rb', k: 'line', n: 'Rainbow line', v: 'rainbow', p: 600 }
  ];
  function ld(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function sv(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var own = ld('pc-own', {}), cos = ld('ink-cos', {});
  function day(o) { var d = new Date(Date.now() + (o || 0) * 864e5); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function pay(n) {
    window.pts = (window.pts | 0) + n;
    try { localStorage.setItem('stride-wallet', window.pts); } catch (e) {}
    if (window.WL) { WL.mark(n); WL.dirty(); }
    if ($('wallet')) $('wallet').textContent = window.pts + ' 🪙';
    try { toGame({ t: 'set', v: window.pts }); } catch (e) {}
  }
  function chestState() { var c = ld('pc-chest', { d: 0, s: 0 }), ok = c.d !== day(); var s = c.d === day(-1) ? c.s : c.d === day() ? c.s : 0; return { ok: ok, s: s, d: c.d }; }
  function openChest() {
    var c = chestState(); if (!c.ok) return;
    var s = c.s + 1, r = Math.random(), base = r < .6 ? 15 : r < .9 ? 35 : 80, prize = base + Math.min(s, 7) * 10 + (s % 7 === 0 ? 100 : 0);
    sv('pc-chest', { d: day(), s: s }); pay(prize);
    try { confetti(innerWidth / 2, innerHeight / 3, 80); } catch (e) {}
    toast('Chest: +' + prize + ' coins · ' + s + '-day streak'); draw();
  }
  function buy(id) {
    var x = ITEMS.filter(function (i) { return i.id === id; })[0]; if (!x) return;
    if (!own[id]) {
      if ((window.pts | 0) < x.p) { toast('Need ' + x.p + ' coins for ' + x.n); return; }
      pay(-x.p); own[id] = 1; sv('pc-own', own); toast(x.n + ' unlocked · −' + x.p + ' coins');
    }
    cos[x.k] = cos[x.k] === x.v ? '' : x.v; sv('ink-cos', cos); draw();
  }
  function sw(i) {
    var on = cos[i.k] === i.v, o = !!own[i.id], bg = i.v === 'rainbow' ? 'linear-gradient(90deg,#e63946,#f5b82e,#2fc58a,#4aa3ff,#9b6bff)' : i.v;
    return '<button data-id="' + i.id + '" style="display:flex;align-items:center;gap:8px;padding:10px;border-radius:12px;border:2px solid ' + (on ? '#2fc58a' : 'rgba(128,128,128,.35)') + ';background:transparent;color:inherit;font:700 13px inherit;text-align:left"><span style="width:22px;height:22px;border-radius:' + (i.k === 'ball' ? '50%' : '4px') + ';background:' + bg + ';flex:none"></span><span>' + i.n + '<br><small style="opacity:.7">' + (on ? 'Equipped' : o ? 'Owned · tap to equip' : i.p + ' 🪙') + '</small></span></button>';
  }
  function draw() {
    var p = $('shopSheet'); if (!p) return; var c = chestState();
    p.querySelector('div').innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">🛍️ Shop</b><button id="shX" style="border:0;background:transparent;color:inherit;font-size:22px">✕</button></div>' +
      '<div style="margin:10px 0;padding:12px;border-radius:14px;background:rgba(245,184,46,.18)"><b>🎁 Daily chest</b> · ' + c.s + '-day streak<br><small>Bigger prizes the longer your streak (bonus on day 7).</small><button id="chOpen" ' + (c.ok ? '' : 'disabled') + ' style="width:100%;margin-top:8px;padding:10px;border:0;border-radius:12px;background:#f5b82e;color:#222;font:800 14px inherit;opacity:' + (c.ok ? 1 : .5) + '">' + (c.ok ? 'Open chest' : 'Come back tomorrow') + '</button></div>' +
      '<div style="font-size:12px;opacity:.7;margin:6px 0">Ink Ball skins and lines · you have ' + (window.pts | 0) + ' 🪙</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + ITEMS.map(sw).join('') + '</div>';
    $('shX').onclick = shut; $('chOpen').onclick = openChest;
    [].forEach.call(p.querySelectorAll('[data-id]'), function (b) { b.onclick = function () { buy(b.getAttribute('data-id')); }; });
  }
  function shut() { $('shopSheet').style.display = 'none'; }
  function show() {
    var p = $('shopSheet');
    if (!$('shopCss')) { var st = document.createElement('style'); st.id = 'shopCss';
      st.textContent = '#shopSheet>div{background:#1b1a33!important;color:#fff!important}#shopSheet>div *{color:#fff}#shopSheet #chOpen{color:#222!important}#shopSheet small{opacity:.85!important}';
      document.head.appendChild(st); }
    if (!p) { p = document.createElement('div'); p.id = 'shopSheet'; p.style.cssText = 'position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);display:none;align-items:flex-end';
      p.innerHTML = '<div style="width:100%;max-height:85vh;overflow:auto;padding:16px;border-radius:20px 20px 0 0;background:var(--p-bg,#fff);color:var(--p-text,#222);box-sizing:border-box"></div>';
      p.addEventListener('click', function (e) { if (e.target === p) shut(); }); document.body.appendChild(p); }
    p.style.display = 'flex'; draw();
  }
  function init() {
    var gm = $('gm'); if (!gm || $('shopBtn')) return;
    var b = document.createElement('button'); b.id = 'shopBtn'; b.type = 'button'; b.setAttribute('aria-label', 'Shop'); b.textContent = '🛍️';
    b.style.cssText = 'border:0;background:transparent;font-size:1.4rem'; b.onclick = show; gm.parentNode.insertBefore(b, gm);
    if (chestState().ok) { var d = document.createElement('span'); d.textContent = '•'; d.style.cssText = 'color:#e63946;position:relative;left:-8px;top:-8px'; b.appendChild(d); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
