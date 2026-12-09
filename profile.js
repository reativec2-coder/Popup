/* PlayChat profile: 👤 button in the top bar for you, and tap any friend's round icon to see theirs. */
(function () {
  function $(id) { return document.getElementById(id); }
  function n(v) { return (v | 0).toLocaleString(); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function me() { try { return String(window.uname || '').trim(); } catch (e) { return ''; } }
  function isMe(nm) { return !!me() && String(nm).toLowerCase() === me().toLowerCase(); }
  function box(label, val, color) {
    return '<div style="border-radius:14px;padding:10px;background:rgba(128,128,128,.14)"><div style="font-size:11px;opacity:.7;font-weight:700">' + label +
      '</div><div style="font-size:20px;font-weight:900;margin-top:2px' + (color ? ';color:' + color : '') + '">' + val + '</div></div>';
  }
  function grid(h) { return '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">' + h + '</div>'; }
  function btn(id, text) {
    return '<button id="' + id + '" type="button" style="width:100%;margin-top:8px;padding:12px;border:2px dashed rgba(128,128,128,.5);border-radius:14px;background:transparent;color:inherit;font:700 14px inherit;cursor:pointer">' + text + '</button>';
  }

  function shut() { var s = $('myProfile'); if (s) { s.hidden = true; s.style.display = 'none'; } }
  function show(s) { s.hidden = false; s.style.display = 'flex'; }

  function sheet() {
    var s = $('myProfile');
    if (s) return s;
    s = document.createElement('div');
    s.id = 'myProfile'; s.hidden = true;
    s.setAttribute('style', 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;display:none');
    s.innerHTML =
      '<div style="width:100%;max-width:520px;max-height:88dvh;overflow:auto;background:var(--p-bg,#fff);color:var(--p-text,#111);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom,0px));font:600 14px -apple-system,BlinkMacSystemFont,sans-serif">' +
        '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">\uD83D\uDC64 Profile</b>' +
        '<button id="mpX" type="button" aria-label="Close" style="border:0;background:transparent;font-size:22px;color:inherit">\u2715</button></div>' +
        '<div id="mpBody" style="margin-top:10px"></div>' +
      '</div>';
    document.body.appendChild(s);
    s.onclick = function (e) { if (e.target === s) shut(); };
    var x = $('mpX');
    x.style.cssText += ';padding:8px 12px;cursor:pointer;position:relative;z-index:1';
    x.addEventListener('click', function (e) { e.stopPropagation(); shut(); });
    x.addEventListener('touchend', function (e) { e.preventDefault(); e.stopPropagation(); shut(); });
    return s;
  }

  function head(name, sub) {
    return '<div style="text-align:center;margin:6px 0 10px"><div style="font-size:44px;line-height:1">\uD83D\uDC64</div>' +
      '<div style="font-size:22px;font-weight:900;margin-top:4px">' + (name ? esc(name) : 'No name yet') + '</div>' +
      (sub ? '<div style="opacity:.7;font-size:12px;margin-top:2px">' + esc(sub) + '</div>' : '') + '</div>';
  }

  /* food score: the server number (event bonus included), else the local count for you */
  function foodOf(srv, self) {
    var IS = window.PCItemScore;
    if (typeof srv === 'number') return srv;   // server score already includes event bonuses
    return (self && IS) ? IS.total() : 0;
  }

  /* little \u2B50 counter on the \uD83D\uDC64 header button */
  function short(v) { v = v | 0; return v >= 1e6 ? (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : v >= 1e4 ? Math.round(v / 1e3) + 'k' : v >= 1e3 ? (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'k' : String(v); }
  function setBadge(total) {
    var b = $('pfHdrBadge');
    if (b) { b.textContent = '\u2B50' + short(total); b.hidden = false; }
  }
  function refreshBadge() {
    var name = me(), sbf; try { sbf = window.sb; } catch (e) {}
    if (!name || typeof sbf !== 'function' || !$('pfHdrBadge')) return;
    Promise.all([
      Promise.resolve(sbf('rpc/pn_public_profile', { p_name: name, p_dev: window.DEV })),
      Promise.resolve(sbf('rpc/pn_food_score', { p_name: name })).catch(function () { return null; })
    ]).then(function (res) {
      var p = (Array.isArray(res[0]) ? res[0][0] : res[0]) || {};
      setBadge((p.r_gift_score | 0) + (p.r_received | 0) + foodOf(res[1], true));
    }).catch(function () {});
  }

  /* server numbers: coins spent, coins spent on them, plus what passed between the two of you */
  function loadNumbers(name, self, into) {
    var sbf; try { sbf = window.sb; } catch (e) {}
    if (typeof sbf !== 'function') { into.textContent = ''; return; }
    into.innerHTML = '<div style="opacity:.7;margin-top:10px">Loading\u2026</div>';
    Promise.all([
      sbf('rpc/pn_public_profile', { p_name: name, p_dev: window.DEV }),
      Promise.resolve(sbf('rpc/pn_food_score', { p_name: name })).catch(function () { return null; })
    ]).then(function (res) {
      var r = res[0], food = foodOf(res[1], self);
      var p = (Array.isArray(r) ? r[0] : r) || {};
      var fromGifts = p.r_gift_score | 0, fromCoins = (p.r_received | 0) + food, total = fromGifts + fromCoins;
      var h = '<div style="text-align:center;margin:12px 0 4px"><div style="font-size:12px;opacity:.7;font-weight:700">PLAYCHAT SCORE</div>' +
        '<div style="font-size:44px;font-weight:900;line-height:1.1;color:#f59e0b">\u2B50 ' + n(total) + '</div></div>' +
        grid(box('Score from gifts', '\uD83C\uDFC6 ' + n(fromGifts), '#f59e0b') +
             box('Score from ' + (self ? 'coins spent on you' : 'coins spent on them'), '\u2B50 ' + n(fromCoins), '#2fc58a')) +
        grid(
        box('Notes sent', n(p.r_notes_sent)) +
        box('Notes received', n(p.r_notes_recv)) +
        box('Gifts received', n(p.r_gifts_recv) + ' \uD83C\uDF81'));
      if (!self && me()) {
        h += '<b style="display:block;margin:16px 0 0">Between you and ' + esc(name) + '</b>' + grid(
          box('Score you gave them', '\u2B50 ' + n(p.r_viewer_to)) +
          box('Score they gave you', '\u2B50 ' + n(p.r_to_viewer)));
      }
      into.innerHTML = h;
      if (self) setBadge(total);
    }).catch(function (e) {
      var m = String(e && e.message || e);
      into.innerHTML = '<div style="opacity:.75;margin-top:10px">' + (m.indexOf('not friends') >= 0
        ? 'Numbers are only shown to friends who have exchanged notes.'
        : (m.indexOf('pn_public_profile') >= 0 || m.indexOf('404') >= 0)
        ? 'Profile numbers are not set up on the server yet (run profiles.sql in Supabase).'
        : 'Could not load numbers. Try again.') + '</div>';
    });
  }

  function openMine() {
    var s = sheet(), body = $('mpBody');
    var name = me(), mail = '', coins = 0, st = { streak: 0, best: 0, days: 0 };
    try { coins = window.pts | 0; } catch (e) {}
    try { var m = $('pmail'); mail = m ? m.textContent : ''; } catch (e) {}
    try { if (window.PCStreak) st = window.PCStreak.info(); } catch (e) {}
    body.innerHTML = head(name, mail) +
      grid(box('Wallet', n(coins) + ' \uD83E\uDE99') + box('Play streak', '\uD83D\uDD25 ' + n(st.streak)) +
           box('Best streak', n(st.best) + ' days') + box('Days played', n(st.days))) +
      '<div id="mpNums"></div>' +
      btn('mpName', '\u270F\uFE0F Change name') +
      (window.PCGifts ? btn('mpGift', '\uD83C\uDF81 Gift score & board') : '') +
      btn('mpDuels', '\u2694\uFE0F Coin duels');
    var cd = $('mpDuels');
    if (cd) cd.onclick = function () { shut(); try { window.PCDuels.open(); } catch (e) {} };
    var cn = $('mpName');
    if (cn) cn.onclick = function () { shut(); var b = $('pcomp'); if (b) b.click(); };
    var cg = $('mpGift');
    if (cg) cg.onclick = function () { shut(); try { window.PCGifts.profile(); } catch (e) {} };
    show(s);
    if (name) loadNumbers(name, true, $('mpNums'));
  }

  function openFriend(name) {
    var s = sheet(), body = $('mpBody');
    body.innerHTML = head(name, '') + '<div id="mpNums"></div>' + btn('mpMsg', '\u270D\uFE0F Write to ' + esc(name)) + btn('mpDuel', '\u2694\uFE0F Coin duel with ' + esc(name));
    var dd = $('mpDuel');
    if (dd) dd.onclick = function () { shut(); try { window.PCDuels.open(name); } catch (e) {} };
    var w = $('mpMsg');
    if (w) w.onclick = function () {
      shut();
      try { window.addWho(name); } catch (e) {}
      try { $('who').value = name; } catch (e) {}
      try { window.tab(2); window.sub('write'); } catch (e) {}
      try { $('txt').focus(); } catch (e) {}
    };
    show(s);
    loadNumbers(name, false, $('mpNums'));
  }

  /* tapping a friend's round icon (inbox rows, friends strip, chat header) opens their profile instead of the chat */
  document.addEventListener('click', function (e) {
    var av = e.target && e.target.closest && e.target.closest('.av2');
    if (!av) return;
    var h = av.closest('[data-k]');
    var name = h && h.dataset.k;
    if (!name || name === 'Everyone') return;
    e.stopPropagation(); e.preventDefault();
    if (isMe(name)) openMine(); else openFriend(name);
  }, true);

  function addButton() {
    if ($('pfHdrBtn')) return;
    var gm = $('gm');
    if (!gm) return;
    var b = document.createElement('button');
    b.id = 'pfHdrBtn'; b.type = 'button'; b.setAttribute('aria-label', 'Profile');
    b.setAttribute('style', (gm.getAttribute('style') || 'border:0;background:transparent;font-size:1.4rem') + ';position:relative');
    b.innerHTML = '\uD83D\uDC64<span id=\"pfHdrBadge\" hidden style=\"position:absolute;left:50%;bottom:-4px;transform:translateX(-50%);padding:0 5px;border-radius:999px;background:#f59e0b;color:#000;font:900 9px/14px -apple-system,sans-serif;white-space:nowrap;pointer-events:none\"></span>';
    b.onclick = function (e) { e.stopPropagation(); openMine(); };
    gm.parentNode.insertBefore(b, gm);
    setTimeout(refreshBadge, 2500);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshBadge(); });
    setInterval(function () { if (!document.hidden) refreshBadge(); }, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
})();
      
