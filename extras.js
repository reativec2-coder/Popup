/* PlayChat extras: gift wall + thank you, weekly gift board, pinned notes, notes that vanish after reading.
   Loaded last (uses app.js globals: $, uname, DEV, sb, toast, esc, sendBody, ingest, feed, xpick, find, WL). */
(function () {
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function me() { return String(window.uname || '').toLowerCase(); }
  var WALL = get('pc_wall', []), PINS = get('pc_pins', {}), BURN = get('pc_burn', {}), GONE = get('pc_gone', {}), timers = {};
  var BURN_MS = 15000;

  /* ---------- catch incoming gifts + burn markers ---------- */
  var _ing = window.ingest;
  window.ingest = function (r, o) {
    var b = String(r && r.body || '');
    if (b.indexOf('[[b:1]]') >= 0) { BURN[r.id] = 1; put('pc_burn', BURN); r.body = b.replace('[[b:1]]', ''); }
    if (/^\u{1F381} /u.test(b) && String(r.from_name).toLowerCase() !== me() && !WALL.some(function (g) { return g.id === r.id; })) {
      WALL.unshift({ id: r.id, from: r.from_name, body: b.replace(/^🎁 /, '').split(' · ')[0], c: r.coins | 0, t: r.created_at || Date.now() });
      WALL = WALL.slice(0, 60); put('pc_wall', WALL);
    }
    return _ing(r, o);
  };

  /* ---------- feed: pin bar on top, hide burned notes, start burn timer once read ---------- */
  var _feed = window.feed;
  window.feed = function () {
    _feed.apply(this, arguments);
    var L = $('list'); if (!L) return;
    Object.keys(GONE).forEach(function (id) { var d = L.querySelector('.msg[data-id="' + id + '"]'); if (d) d.remove(); });
    Object.keys(BURN).forEach(function (id) {
      var m = window.find && find(+id);
      if (!m || m.mine || !m.seen || GONE[id] || timers[id]) return;
      var d = L.querySelector('.msg[data-id="' + id + '"]');
      if (d) d.insertAdjacentHTML('beforeend', '<div style="font-size:11px;opacity:.75;margin-top:4px">🔥 Disappears in 15s</div>');
      timers[id] = setTimeout(function () { GONE[id] = 1; put('pc_gone', GONE); var x = $('list').querySelector('.msg[data-id="' + id + '"]'); if (x) x.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.6)' }], 500).onfinish = function () { x.remove(); }; }, BURN_MS);
    });
    var old = $('pinBar'); if (old) old.remove();
    var ids = Object.keys(PINS).filter(function (id) { return !GONE[id]; });
    if (!ids.length) return;
    var bar = document.createElement('div');
    bar.id = 'pinBar';
    bar.setAttribute('style', 'position:sticky;top:0;z-index:3;margin:0 0 8px;padding:8px 10px;border-radius:14px;background:rgba(245,158,11,.16);font:600 13px inherit');
    bar.innerHTML = ids.map(function (id) { var p = PINS[id]; return '<div data-go="' + id + '" style="padding:4px 0;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">📌 <b>' + esc(p.f) + ':</b> ' + esc(p.t) + '</div>'; }).join('');
    bar.onclick = function (e) { var g = e.target.closest('[data-go]'); if (!g) return; var d = L.querySelector('.msg[data-id="' + g.dataset.go + '"]'); if (d) { d.scrollIntoView({ behavior: 'smooth', block: 'center' }); d.animate([{ outline: '3px solid #f59e0b' }, { outline: '3px solid transparent' }], 1200); } };
    L.insertBefore(bar, L.firstChild);
  };

  /* ---------- long-press menu gets a Pin button ---------- */
  var _xp = window.xpick;
  window.xpick = function (d) {
    _xp(d);
    var id = d.dataset.id, P = $('xrpick'), m = window.find && find(+id);
    if (!P || !m || P.hidden) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'xbtn';
    b.setAttribute('style', 'display:block;width:100%;margin-top:6px');
    b.textContent = PINS[id] ? '📌 Unpin' : '📌 Pin note';
    b.onclick = function (e) {
      e.stopPropagation();
      if (PINS[id]) delete PINS[id]; else PINS[id] = { f: m.mine ? 'You' : m.from, t: String(m.raw || m.text || '').replace(/<[^>]*>/g, '').slice(0, 80) || 'Note' };
      put('pc_pins', PINS); P.hidden = true; feed(); toast(PINS[id] ? 'Pinned' : 'Unpinned');
    };
    P.appendChild(b);
  };

  /* ---------- "After reading" option in the Vanish menu ---------- */
  var van = $('xvan');
  if (van) { var op = document.createElement('option'); op.value = 'read'; op.textContent = 'After reading 🔥'; van.appendChild(op); }
  var _send = window.sendBody;
  window.sendBody = function (o) {
    if (van && van.value === 'read' && String(o.body).indexOf('[[x:') < 0) {
      o.body += '[[b:1]]'; van.value = '0';
    }
    if (van && van.value === 'read') van.value = '0';
    _send(o);
  };

  /* ---------- gift wall + weekly board sheet ---------- */
  function sheet() {
    var s = $('wallSheet'); if (s) return s;
    s = document.createElement('div'); s.id = 'wallSheet';
    s.setAttribute('style', 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:none;align-items:flex-end;justify-content:center');
    s.innerHTML = '<div style="width:100%;max-width:520px;max-height:88dvh;overflow:auto;background:var(--p-bg,#fff);color:var(--p-text,#111);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom,0px));font:600 14px -apple-system,BlinkMacSystemFont,sans-serif">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">🎁 Gift wall</b><button id="wlX" type="button" aria-label="Close" style="border:0;background:transparent;font-size:22px;color:inherit;padding:8px 12px">✕</button></div><div id="wlBody"></div></div>';
    document.body.appendChild(s);
    s.onclick = function (e) { if (e.target === s || e.target.id === 'wlX') s.style.display = 'none'; };
    return s;
  }
  function shelf() {
    if (!WALL.length) return '<div style="opacity:.7;padding:8px 0">No gifts yet. They’ll line up here.</div>';
    var thanked = get('pc_thx', {});
    return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px;border-radius:16px;background:linear-gradient(#0000 78%,rgba(146,94,48,.35) 78%,rgba(146,94,48,.35) 84%,#0000 84%)">' +
      WALL.map(function (g) {
        var e = g.body.split(' ')[0], nm = g.body.slice(e.length + 1);
        return '<div style="text-align:center;padding:8px 4px;border-radius:12px;background:rgba(128,128,128,.12)"><div style="font-size:34px">' + esc(e) + '</div>' +
          '<div style="font-size:11px;line-height:1.2">' + esc(nm) + '</div><div style="font-size:11px;opacity:.75">from ' + esc(g.from) + '</div>' +
          (thanked[g.id] ? '<div style="font-size:11px;margin-top:4px">💝 Thanked</div>' : '<button data-thx="' + g.id + '" type="button" style="margin-top:4px;border:0;border-radius:10px;padding:4px 8px;background:#ec4899;color:#fff;font:700 11px inherit">💝 Thank · 3🪙</button>') + '</div>';
      }).join('') + '</div>';
  }
  function open() {
    if (!window.uname) { toast('Pick a free name first'); return; }
    var s = sheet(), b = $('wlBody'); s.style.display = 'flex';
    b.innerHTML = shelf() + '<b style="display:block;margin:16px 0 6px">📅 This week’s top receivers</b><div id="wkB">Loading…</div>';
    b.querySelectorAll('[data-thx]').forEach(function (t) { t.onclick = function () { thank(t); }; });
    sb('rpc/pn_gift_week', { p_dev: DEV }).then(function (r) {
      r = Array.isArray(r) ? r[0] : r; r = r && r.pn_gift_week || r || {};
      var h = '', board = r.board || [];
      if (r.champ) {
        var mine = String(r.champ).toLowerCase() === me();
        h += '<div style="padding:10px;border-radius:14px;background:rgba(245,158,11,.18);margin-bottom:8px">👑 Last week’s champion: <b>' + esc(r.champ) + '</b>' +
          (mine && !r.claimed ? '<button id="wkClaim" type="button" style="display:block;width:100%;margin-top:8px;padding:10px;border:0;border-radius:12px;background:#f59e0b;color:#fff;font:800 14px inherit">Claim 500 🪙 bonus</button>' : mine ? ' · bonus claimed ✓' : '') + '</div>';
      }
      if (!board.length) h += '<div style="opacity:.7">No gifts this week yet. Send one to start the race.</div>';
      board.forEach(function (x, i) {
        h += '<div style="display:flex;justify-content:space-between;padding:7px 10px;border-radius:10px;' + (String(x.n).toLowerCase() === me() ? 'background:rgba(245,158,11,.18)' : '') + '"><span>' + (['🥇', '🥈', '🥉'][i] || (i + 1) + '.') + ' ' + esc(x.n) + '</span><span>' + (x.c | 0).toLocaleString() + ' 🪙 · ' + x.g + ' 🎁</span></div>';
      });
      $('wkB').innerHTML = h + '<div style="font-size:11px;opacity:.65;margin-top:6px">Resets Monday. #1 gets a 👑 and 500 coins.</div>';
      var c = $('wkClaim');
      if (c) c.onclick = function () {
        c.disabled = true;
        sb('rpc/pn_gift_week_claim', { p_dev: DEV }).then(function () { toast('👑 +500 coins!'); if (window.WL) WL.pull(); open(); })
          .catch(function () { c.disabled = false; toast('Could not claim. Try again'); });
      };
    }).catch(function () { $('wkB').textContent = 'Weekly board isn’t set up yet. Run extras.sql in Supabase.'; });
  }
  function thank(btn) {
    var g = WALL.filter(function (x) { return String(x.id) === btn.dataset.thx; })[0]; if (!g) return;
    var who = $('who'), prev = who.value; who.value = g.from;
    sendBody({ body: '💝 Thank you for the ' + g.body.split(' ').slice(1).join(' ') + '!', c: 3, sty: window.ST && ST.love ? 'love' : 'pop', btn: btn,
      done: function () { var t = get('pc_thx', {}); t[g.id] = 1; put('pc_thx', t); open(); } });
    setTimeout(function () { who.value = prev || who.value; }, 0);
  }
  function addButton() {
    var g = $('giftBtn'); if (!g || $('wallBtn')) return;
    var b = g.cloneNode(false); b.id = 'wallBtn'; b.textContent = '🏆 Gift wall & weekly board'; b.onclick = open;
    g.parentNode.insertBefore(b, g.nextSibling);
  }
  window.PCExtras = { wall: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
})();
