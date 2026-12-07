/* PlayChat style shop + wishlist. Coins are charged on the server (pn_cos_buy, pn_wish_chip).
   Prices live in SQL pn_cos_def / pn_gift_def: change both together. Loaded after combos.js. */
(function () {
  var COS = [
    { id: 'c_rose', k: 'color', n: 'Rose name', v: '#ff4fa3', p: 200 }, { id: 'c_sky', k: 'color', n: 'Sky name', v: '#4aa3ff', p: 200 },
    { id: 'c_lime', k: 'color', n: 'Lime name', v: '#65d14b', p: 200 }, { id: 'c_gold', k: 'color', n: 'Gold name', v: '#f5b82e', p: 600 },
    { id: 'c_rb', k: 'color', n: 'Rainbow name', v: 'rb', p: 1200 },
    { id: 'f_leaf', k: 'frame', n: 'Leaf frame', v: '🌿', p: 300 }, { id: 'f_star', k: 'frame', n: 'Star frame', v: '⭐', p: 500 },
    { id: 'f_fire', k: 'frame', n: 'Fire frame', v: '🔥', p: 800 }, { id: 'f_crown', k: 'frame', n: 'Crown frame', v: '👑', p: 1500 }
  ];
  var ALL = {}, MINE = null;
  function def(id) { return COS.filter(function (c) { return c.id === id; })[0]; }
  function one(r, k) { r = Array.isArray(r) ? r[0] : r; return r && r[k] !== undefined ? r[k] : r; }
  /* styled name for anyone: used by friends.js and here */
  function style(name) {
    var s = ALL[String(name).toLowerCase()] || {}, c = def(s.c), f = def(s.f), css = 'font-weight:800';
    if (c) css += c.v === 'rb' ? ';background:linear-gradient(90deg,#ff4fa3,#f5b82e,#65d14b,#4aa3ff,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent' : ';color:' + c.v;
    return (f ? f.v + ' ' : '') + '<span style="' + css + '">' + esc(name) + '</span>';
  }
  function load() { return sb('rpc/pn_cos_all', { p_dev: DEV }).then(function (r) { r = one(r, 'pn_cos_all') || {}; ALL = r.all || {}; MINE = r.mine || { own: [] }; }); }
  setTimeout(function () { if (window.DEV) load().catch(function () {}); }, 3000);

  function sheet() {
    var s = $('cosSheet'); if (s) return s;
    s = document.createElement('div'); s.id = 'cosSheet';
    s.setAttribute('style', 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:none;align-items:flex-end;justify-content:center');
    s.innerHTML = '<div style="width:100%;max-width:520px;max-height:88dvh;overflow:auto;background:var(--p-bg,#fff);color:var(--p-text,#111);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom,0px));font:600 14px -apple-system,BlinkMacSystemFont,sans-serif">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">✨ Style & wishlist</b><button id="csX" type="button" aria-label="Close" style="border:0;background:transparent;font-size:22px;color:inherit;padding:8px 12px">✕</button></div><div id="csBody">Loading…</div></div>';
    document.body.appendChild(s);
    s.onclick = function (e) { if (e.target === s || e.target.id === 'csX') s.style.display = 'none'; };
    return s;
  }
  var B = 'border:0;border-radius:10px;padding:6px 10px;font:700 12px inherit;cursor:pointer;';
  function open() {
    if (!window.uname) { toast('Pick a free name first'); return; }
    sheet().style.display = 'flex';
    Promise.all([load(), sb('rpc/pn_wish_get', { p_dev: DEV, p_name: null })]).then(function (a) { draw(one(a[1], 'pn_wish_get')); })
      .catch(function () { $('csBody').textContent = 'Could not load. Try again.'; });
  }
  function draw(wish) {
    var own = MINE.own || [], h = '<div style="text-align:center;font-size:22px;margin:10px 0">' + style(uname) + '</div>';
    ['color', 'frame'].forEach(function (k) {
      h += '<b style="display:block;margin:12px 0 6px">' + (k === 'color' ? '🎨 Name colors' : '🖼️ Name frames') + '</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
      COS.filter(function (c) { return c.k === k; }).forEach(function (c) {
        var has = own.indexOf(c.id) >= 0, on = MINE[k] === c.id;
        h += '<div style="padding:8px;border-radius:12px;background:rgba(128,128,128,.12)"><div>' + (k === 'frame' ? c.v + ' ' : '<span style="color:' + (c.v === 'rb' ? '#a855f7' : c.v) + '">● </span>') + c.n + '</div>' +
          '<button data-cos="' + c.id + '" type="button" style="' + B + 'margin-top:6px;width:100%;background:' + (on ? '#22c55e' : has ? 'rgba(128,128,128,.3)' : '#f59e0b') + ';color:' + (has && !on ? 'inherit' : '#fff') + '">' + (on ? '✓ Wearing' : has ? 'Wear' : c.p + ' 🪙') + '</button></div>';
      });
      h += '</div>';
    });
    var G = (window.PCGifts && PCGifts.list) || [];
    h += '<b style="display:block;margin:16px 0 6px">🎯 My wishlist</b>';
    if (wish && wish.gift) {
      var g = G.filter(function (x) { return x.id === wish.gift; })[0] || {}, pc = Math.round(100 * wish.raised / wish.price);
      h += '<div style="padding:10px;border-radius:12px;background:rgba(236,72,153,.12)">' + (g.e || '🎁') + ' ' + esc(g.n || wish.gift) + ' · ' + wish.raised + '/' + wish.price + ' 🪙' +
        '<div style="height:8px;border-radius:4px;background:rgba(128,128,128,.25);margin-top:6px"><div style="height:100%;width:' + pc + '%;border-radius:4px;background:#ec4899"></div></div>' +
        '<div style="font-size:11px;opacity:.75;margin-top:4px">' + (Object.keys(wish.backers || {}).length ? 'Backed by ' + Object.keys(wish.backers).map(esc).join(', ') : 'Friends can chip in from their Style screen') + '</div>' +
        (wish.raised ? '' : '<button id="wsClr" type="button" style="' + B + 'margin-top:6px;background:rgba(128,128,128,.3);color:inherit">Remove wish</button>') + '</div>';
    } else {
      h += '<div style="font-size:12px;opacity:.75;margin-bottom:6px">Pick a gift you’re dreaming of. Friends can chip in until it’s yours.</div><div style="display:flex;flex-wrap:wrap;gap:6px">' +
        G.map(function (x) { return '<button data-wish="' + x.id + '" type="button" style="' + B + 'background:rgba(128,128,128,.15);color:inherit">' + x.e + ' ' + x.p + '</button>'; }).join('') + '</div>';
    }
    h += '<b style="display:block;margin:16px 0 6px">🤝 Chip in for a friend</b><div style="display:flex;gap:6px"><input id="wsWho" placeholder="Friend’s name" style="flex:1;padding:8px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font:inherit"><button id="wsLook" type="button" style="' + B + 'background:#ec4899;color:#fff">Look</button></div><div id="wsOut"></div>';
    $('csBody').innerHTML = h;
    $('csBody').querySelectorAll('[data-cos]').forEach(function (b) { b.onclick = function () { cos(b.dataset.cos); }; });
    $('csBody').querySelectorAll('[data-wish]').forEach(function (b) { b.onclick = function () { rpc('pn_wish_set', { p_gift: b.dataset.wish }, 'Wish added 🎯'); }; });
    if ($('wsClr')) $('wsClr').onclick = function () { rpc('pn_wish_set', { p_gift: null }, 'Wish removed'); };
    $('wsLook').onclick = look;
  }
  function rpc(fn, args, ok) { args.p_dev = DEV; return sb('rpc/' + fn, args).then(function (r) { if (ok) toast(ok); if (window.WL) WL.pull(); open(); return r; }).catch(function (e) { var m = String(e && e.message || e); toast(m.indexOf('not enough') >= 0 ? 'Not enough coins. Run to earn more' : 'Could not do that. Try again'); }); }
  function cos(id) {
    var c = def(id), own = (MINE.own || []).indexOf(id) >= 0;
    if (!own) { if ((window.pts | 0) < c.p) { toast('Need ' + c.p + ' coins'); return; } rpc('pn_cos_buy', { p_item: id }, 'Bought ' + c.n + ' ✨').then(function () { return sb('rpc/pn_cos_equip', { p_dev: DEV, p_item: id, p_kind: c.k }); }).then(open); }
    else rpc('pn_cos_equip', { p_item: MINE[c.k] === id ? null : id, p_kind: c.k }, MINE[c.k] === id ? 'Taken off' : 'Wearing ' + c.n);
  }
  function look() {
    var nm = $('wsWho').value.trim(), o = $('wsOut'); if (!nm) return;
    o.textContent = 'Looking…';
    sb('rpc/pn_wish_get', { p_dev: DEV, p_name: nm }).then(function (w) {
      w = one(w, 'pn_wish_get');
      if (!w || !w.gift) { o.innerHTML = '<div style="opacity:.7;padding:8px 0">' + esc(nm) + ' has no wish yet.</div>'; return; }
      var g = (PCGifts.list || []).filter(function (x) { return x.id === w.gift; })[0] || {}, left = w.price - w.raised;
      o.innerHTML = '<div style="padding:10px;border-radius:12px;background:rgba(236,72,153,.12);margin-top:8px">' + style(nm) + ' wants ' + (g.e || '') + ' ' + esc(g.n || '') + '<br><small>' + w.raised + '/' + w.price + ' 🪙 raised</small><div style="display:flex;gap:6px;margin-top:8px">' +
        [50, 200, left].filter(function (v, i, a) { return v > 0 && v <= left && a.indexOf(v) === i; }).map(function (v) { return '<button data-chip="' + v + '" type="button" style="' + B + 'flex:1;background:#ec4899;color:#fff">' + (v === left ? 'Finish · ' : '') + v + ' 🪙</button>'; }).join('') + '</div></div>';
      o.querySelectorAll('[data-chip]').forEach(function (b) {
        b.onclick = function () {
          b.disabled = true;
          sb('rpc/pn_wish_chip', { p_dev: DEV, p_name: nm, p_amt: +b.dataset.chip }).then(function (r) {
            r = one(r, 'pn_wish_chip') || {};
            if (window.WL) WL.pull();
            if (r.done) { toast('🎉 Wish complete! ' + nm + ' got the gift'); if (window.PCGifts) PCGifts.play(w.gift, 'You completed ' + nm + '’s wish!'); } else toast('Chipped in ' + r.paid + ' 🪙');
            look();
          }).catch(function (e) { b.disabled = false; toast(String(e && e.message || '').indexOf('not enough') >= 0 ? 'Not enough coins' : 'Could not chip in'); });
        };
      });
    }).catch(function () { o.textContent = 'Could not look that up.'; });
  }
  function addButton() {
    var g = $('frBtn') || $('wallBtn'); if (!g || $('cosBtn')) return;
    var b = g.cloneNode(false); b.id = 'cosBtn'; b.textContent = '✨ Style shop & wishlist'; b.onclick = open;
    g.parentNode.insertBefore(b, g.nextSibling);
  }
  window.PCCos = { style: style, open: open };
  setTimeout(addButton, 50);
})();
