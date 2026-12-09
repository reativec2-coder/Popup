/* PlayChat gifts. Loaded after wallet.js (uses app.js globals: $, pts, uname, DEV, toast, esc, sb, ST, sendBody).
   A gift is a normal note, so the SERVER charges the coins (pn_send) and no SQL change is needed.
   Edit the GIFTS list below to change names, prices or rarity. */
(function () {
  var $ = window.$ || function (id) { return document.getElementById(id); };
  var TIERS = {
    rare:      { n: 'Rare',      c: '#3b82f6' },
    epic:      { n: 'Epic',      c: '#a855f7' },
    legendary: { n: 'Legendary', c: '#f59e0b' },
    mythic:    { n: 'Mythic',    c: '#ef4444' }
  };
  var GIFTS = [
    { id: 'apple',  e: '🍎', n: 'Golden Apple',      t: 'rare',      p: 120,  sty: 'sun' },
    { id: 'water',  e: '💧', n: 'Magic Droplet',     t: 'rare',      p: 150,  sty: 'bubble' },
    { id: 'shoes',  e: '👟', n: 'Lightning Shoes',   t: 'epic',      p: 400,  sty: 'fire' },
    { id: 'zen',    e: '🌙', n: 'Dream Moon',        t: 'epic',      p: 500,  sty: 'moon' },
    { id: 'heart',  e: '💖', n: 'Heart of Gold',     t: 'legendary', p: 1200, sty: 'love' },
    { id: 'medal',  e: '🏆', n: 'Champion Trophy',  t: 'legendary', p: 1500, sty: 'trophy' },
    { id: 'muscle', e: '👑', n: 'Royal Crown',       t: 'mythic',    p: 3000, sty: 'royal' },
    { id: 'youth',  e: '🌟', n: 'Nova Star',         t: 'mythic',    p: 4000, sty: 'nova' }
  ];

  function pts4(p) { return p >= 3000 ? 25 : p >= 1200 ? 10 : p >= 400 ? 3 : 1; }  // same as gifts.sql

  function sheet() {
    var s = $('giftSheet');
    if (s) return s;
    s = document.createElement('div');
    s.id = 'giftSheet'; s.hidden = true;
    s.setAttribute('style', 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;display:none');
    s.innerHTML =
      '<div style="width:100%;max-width:520px;max-height:85dvh;overflow:auto;background:var(--p-bg,#fff);color:var(--p-text,#111);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom,0px));font:600 14px -apple-system,BlinkMacSystemFont,sans-serif">' +
        '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">🎁 Gifts</b><button id="gfX" type="button" aria-label="Close" style="border:0;background:transparent;font-size:22px;color:inherit">✕</button></div>' +
        '<div id="gfTo" style="margin:6px 0 10px;opacity:.8"></div>' +
        '<div id="gfGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:10px"></div>' +
        '<div style="margin-top:12px;font-size:12px;opacity:.7">Gifts cost coins from your wallet. Play games and save up for the Mythic ones.</div>' +
      '</div>';
    document.body.appendChild(s);
    s.onclick = function (e) { if (e.target === s) close(); };
    $('gfX').style.cssText += ';padding:8px 12px;cursor:pointer';
    $('gfX').addEventListener('click', function (e) { e.stopPropagation(); close(); });
    $('gfX').addEventListener('touchend', function (e) { e.preventDefault(); e.stopPropagation(); close(); });
    return s;
  }
  function hideSheet(s) { if (s) { s.hidden = true; s.style.display = 'none'; } }
  function showSheet(s) { s.hidden = false; s.style.display = 'flex'; }
  function close() { hideSheet($('giftSheet')); }

  function friend() {
    var to = (($('who') && $('who').value) || '').trim();
    return (!to || to.toLowerCase() === 'everyone') ? '' : to;
  }

  function open() {
    if (!uname) { toast('Pick a free name first'); return; }
    var to = friend();
    if (!to) { toast('Pick a friend in “To” first'); return; }
    var s = sheet(), g = $('gfGrid');
    $('gfTo').textContent = 'Send to ' + to + ' · you have ' + pts + ' 🪙';
    g.innerHTML = '';
    GIFTS.forEach(function (x) {
      var T = TIERS[x.t], can = pts >= x.p;
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('style', 'border:3px solid ' + T.c + ';border-radius:16px;padding:12px 8px;background:transparent;color:inherit;font:inherit;text-align:center;opacity:' + (can ? 1 : .45));
      b.innerHTML = '<div style="font-size:34px;line-height:1.2">' + x.e + '</div><div style="font-weight:800">' + x.n + '</div>' +
        '<div style="font-size:11px;font-weight:800;color:' + T.c + ';text-transform:uppercase;letter-spacing:.5px">' + T.n + '</div>' +
        '<div style="margin-top:2px">' + x.p + ' 🪙 · +' + pts4(x.p) + ' score</div>';
      b.onclick = function () { send(x, b, to); };
      g.appendChild(b);
    });
    showSheet(s);
  }

  function send(x, btn, to) {
    if (pts < x.p) { toast('Need ' + x.p + ' coins for ' + x.n + '. Keep playing'); return; }
    var T = TIERS[x.t];
    var body = '🎁 ' + x.e + ' ' + x.n + ' · ' + T.n + ' health gift';
    sendBody({ body: body, c: x.p, sty: ST[x.sty] ? x.sty : 'gift', btn: btn, done: close });
  }


  /* ---------- profile: coins spent, gifts, score ---------- */
  function psheet() {
    var s = $('profSheet');
    if (s) return s;
    s = document.createElement('div');
    s.id = 'profSheet'; s.hidden = true;
    s.setAttribute('style', 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;display:none');
    s.innerHTML =
      '<div style="width:100%;max-width:520px;max-height:88dvh;overflow:auto;background:var(--p-bg,#fff);color:var(--p-text,#111);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom,0px));font:600 14px -apple-system,BlinkMacSystemFont,sans-serif">' +
        '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">👤 <span id="pfName"></span></b><button id="pfX" type="button" aria-label="Close" style="border:0;background:transparent;font-size:22px;color:inherit">✕</button></div>' +
        '<div id="pfBody" style="margin-top:10px">Loading…</div>' +
      '</div>';
    document.body.appendChild(s);
    s.onclick = function (e) { if (e.target === s) hideSheet(s); };
    $('pfX').style.cssText += ';padding:8px 12px;cursor:pointer';
    $('pfX').addEventListener('click', function (e) { e.stopPropagation(); hideSheet(s); });
    $('pfX').addEventListener('touchend', function (e) { e.preventDefault(); e.stopPropagation(); hideSheet(s); });
    return s;
  }
  function one(r) { return Array.isArray(r) ? r[0] : r; }
  function box(label, val, color) {
    return '<div style="border-radius:14px;padding:10px;background:rgba(128,128,128,.14)"><div style="font-size:11px;opacity:.7;font-weight:700">' + label + '</div><div style="font-size:20px;font-weight:800;' + (color ? 'color:' + color : '') + '">' + val + '</div></div>';
  }
  function n(v) { return (v | 0).toLocaleString(); }
  function fixDate(t) { try { return new Date(t).toLocaleDateString([], { day: 'numeric', month: 'short' }); } catch (e) { return ''; } }

  /* weekly progress: baseline = what you saw on your last visit before this week (Monday start); stored on this phone */
  function weekStart(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
  function progress(total, rank) {
    var key = 'pc_wk_' + String(uname).toLowerCase(), ws = weekStart(Date.now()), d = null, fresh = false, cur = { s: total, r: rank, at: Date.now() };
    try { d = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
    if (!d || !d.base || !d.last) { d = { wk: ws, base: cur, last: cur }; fresh = true; }
    else if (d.wk !== ws) {
      var stale = d.last.at < ws - 7 * 864e5;   // no visit last week: do not claim a gain we cannot see
      d = { wk: ws, base: stale ? cur : d.last, last: cur }; fresh = stale;
    }
    var out = { fresh: fresh, gain: Math.max(0, total - d.base.s), up: (d.base.r && rank) ? d.base.r - rank : 0 };
    d.last = cur;
    try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {}
    return out;
  }

  function profile() {
    if (!uname) { toast('Pick a free name first'); return; }
    var s = psheet(), b = $('pfBody');
    $('pfName').textContent = uname;
    b.textContent = 'Loading…'; showSheet(s);
    Promise.all([
      sb('rpc/pn_gift_profile', { p_dev: DEV }),
      sb('rpc/pn_gift_board', {}),
      sb('rpc/pn_gift_log', { p_dev: DEV }),
      Promise.resolve(sb('rpc/pn_public_profile', { p_name: uname, p_dev: DEV })).catch(function () { return {}; }),
      Promise.resolve(sb('rpc/pn_food_score', { p_name: uname })).catch(function () { return null; })
    ]).then(function (a) {
      var p = one(a[0]) || {}, board = a[1] || [], log = a[2] || [], pub = one(a[3]) || {};
      var isc = (typeof a[4] === 'number') ? a[4] : (window.PCItemScore ? PCItemScore.total() : 0);  // server score (includes event bonus); local count if the function is missing
      var recv = (pub.r_received | 0) + isc, total = (p.r_score | 0) + recv;
      var pr = progress(total, p.r_gifts_recv ? (p.r_rank | 0) : 0), ph = '';
      if (pr.fresh) ph = '<div style="margin-top:6px;font-size:12px;opacity:.75">Your weekly progress starts now. Check back next week.</div>';
      else {
        ph = pr.gain > 0
          ? '<div style="margin-top:6px"><span style="display:inline-block;padding:4px 12px;border-radius:999px;background:#16a34a;color:#fff;font-weight:900">+' + n(pr.gain) + ' ⭐ this week</span></div>'
          : '<div style="margin-top:6px;font-size:12px;opacity:.75">No new ⭐ this week yet. A food or gift from a friend adds some.</div>';
        if (pr.up > 0) ph += '<div style="margin-top:6px;font-weight:800;color:#16a34a">🚀 You moved up ' + pr.up + ' place' + (pr.up == 1 ? '' : 's') + ' this week</div>';
      }
      var h =
        '<div style="text-align:center;margin:4px 0 12px"><div style="font-size:12px;opacity:.7;font-weight:700">PLAYCHAT SCORE</div>' +
        '<div style="font-size:44px;font-weight:900;line-height:1.1;color:#f59e0b">⭐ ' + n(total) + '</div>' +
        '<div style="font-size:12px;opacity:.75">🏆 ' + n(p.r_score) + ' from gifts · ⭐ ' + n(recv) + ' from coins spent on you</div>' + ph +
        '<div style="opacity:.8">' + (p.r_gifts_recv ? 'Rank #' + n(p.r_rank) + ' · ' + n(p.r_gifts_recv) + ' gift' + (p.r_gifts_recv == 1 ? '' : 's') + ' received' : 'No gifts received yet') + '</div></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          box('Wallet', n(p.r_balance) + ' 🪙') +
          box('Total spent', n(p.r_spent_total) + ' 🪙') +
          box('Spent on gifts', n(p.r_spent_gifts) + ' 🪙', '#a855f7') +
          box('Spent on notes', n(p.r_spent_notes) + ' 🪙') +
          box('Gifts sent', n(p.r_gifts_sent) + ' 🎁') +
          box('Gifts received', n(p.r_gifts_recv) + ' 🎁') +
          box('Earned playing', n(p.r_earned_play) + ' 🪙') +
        '</div>';
      h += '<b style="display:block;margin:16px 0 6px">🏆 Top gift receivers</b>';
      if (!board.length) h += '<div style="opacity:.7">No gifts sent yet. Be the first!</div>';
      board.forEach(function (r, i) {
        var me = String(r.r_name).toLowerCase() === String(uname).toLowerCase();
        h += '<div style="display:flex;justify-content:space-between;padding:7px 10px;border-radius:10px;' + (me ? 'background:rgba(245,158,11,.18)' : '') + '"><span>' + (i + 1) + '. ' + esc(r.r_name) + '</span><span>' + n(r.r_score) + ' pts · ' + n(r.r_gifts) + ' 🎁</span></div>';
      });
      h += '<b style="display:block;margin:16px 0 6px">Recent gifts</b>';
      if (!log.length) h += '<div style="opacity:.7">Nothing yet.</div>';
      log.forEach(function (r) {
        var sent = r.r_dir === 'sent';
        h += '<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 10px"><span>' + (sent ? '➡️ to ' : '⬅️ from ') + esc(r.r_other) + '<br><small style="opacity:.75">' + esc(String(r.r_body).replace(/^🎁 /, '')) + '</small></span><span style="text-align:right;white-space:nowrap">' + (sent ? '−' : '+') + n(r.r_coins) + ' 🪙<br><small style="opacity:.7">' + fixDate(r.r_at) + '</small></span></div>';
      });
      b.innerHTML = h;
    }).catch(function (e) {
      var m = String(e && e.message || e);
      b.textContent = (m.indexOf('pn_gift') >= 0 || m.indexOf('404') >= 0)
        ? 'Server is not set up for gift profiles yet. Run gifts.sql in Supabase.'
        : 'Could not load your profile. Try again.';
    });
  }

  function addButton() {
    if ($('giftBtn')) return;
    var f = $('findf');
    if (!f) return;
    var b = document.createElement('button');
    b.id = 'giftBtn'; b.type = 'button'; b.className = f.className;
    b.setAttribute('style', 'width:100%;margin:6px 0 2px');
    b.textContent = '🎁 Send a gift';
    b.onclick = open;
    f.parentNode.insertBefore(b, f.nextSibling);
  }

  /* ---------- pop-up the friend sees when a gift arrives (app.js calls PCGifts.received) ---------- */
  var shown = {};
  function received(body, from) {
    var t = String(body || '').replace(/^\uD83C\uDF81 /, '').split(' \u00b7 ');
    var key = t.join('|') + '|' + from; if (shown[key] && Date.now() - shown[key] < 4000) return; shown[key] = Date.now();
    var name = t[0] || 'a gift', tier = '', col = '#f59e0b';
    Object.keys(TIERS).forEach(function (k) { if ((t[1] || '').indexOf(TIERS[k].n) === 0) { tier = TIERS[k].n; col = TIERS[k].c; } });
    var o = document.createElement('div'), W = 280, H = 170, revealed = false;
    o.setAttribute('style', 'position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:20px');
    o.innerHTML = '<div style="max-width:320px;width:100%;text-align:center;background:#1b1a33;color:#fff;border:3px solid ' + col + ';border-radius:24px;padding:18px 14px;font:700 15px -apple-system,BlinkMacSystemFont,sans-serif">' +
      '<div style="font-size:13px;opacity:.85">\uD83C\uDF81 A gift for you from <b>' + esc(String(from || 'a friend')) + '</b></div>' +
      '<div id="gsc" style="position:relative;width:' + W + 'px;height:' + H + 'px;margin:12px auto;border-radius:16px;overflow:hidden;border:3px solid ' + col + ';background:#fff8e1;color:#000;display:flex;flex-direction:column;align-items:center;justify-content:center">' +
        '<div style="font-size:30px;font-weight:900;padding:0 8px;word-break:break-word">' + esc(name) + '</div>' +
        (tier ? '<div style="font-size:13px;font-weight:900;color:' + col + ';text-transform:uppercase;letter-spacing:.6px;margin-top:4px">' + tier + '</div>' : '') +
        '<canvas id="gcv" width="' + W * 2 + '" height="' + H * 2 + '" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas></div>' +
      '<div id="ghint" style="font-size:12px;opacity:.75">Scratch the card with your finger to reveal</div>' +
      '<div style="margin-top:10px;display:flex;gap:8px;justify-content:center"><button id="gskip" type="button" style="border:2px solid #000;background:#fff;border-radius:12px;padding:6px 12px;font-family:inherit;font-weight:800;font-size:13px;line-height:1.2;color:#000">Reveal</button><button id="gx" type="button" style="border:2px solid #000;background:#f59e0b;border-radius:12px;padding:6px 12px;font-family:inherit;font-weight:800;font-size:13px;line-height:1.2;color:#000">Close</button></div></div>';
    document.body.appendChild(o);
    var cv = o.querySelector('#gcv'), g = cv.getContext('2d'), hint = o.querySelector('#ghint');
    var gr = g.createLinearGradient(0, 0, W * 2, H * 2); gr.addColorStop(0, '#c9cdd6'); gr.addColorStop(.5, '#eef0f4'); gr.addColorStop(1, '#aeb4c0');
    g.fillStyle = gr; g.fillRect(0, 0, W * 2, H * 2);
    g.fillStyle = 'rgba(80,86,100,.55)'; g.font = '900 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('SCRATCH', W, H - 26); g.font = '60px sans-serif'; g.fillText('\uD83C\uDF81', W, H + 40);
    function reveal() {
      if (revealed) return; revealed = true;
      cv.style.transition = 'opacity .5s'; cv.style.opacity = '0'; setTimeout(function () { cv.style.display = 'none'; }, 520);
      hint.textContent = 'See it any time in your \uD83C\uDFC6 Gift wall';
      try { var r = o.querySelector('#gsc').getBoundingClientRect(); if (window.confetti) confetti(r.left + r.width / 2, r.top + r.height / 2, 80); } catch (e) {}
      if (navigator.vibrate) try { navigator.vibrate([40, 30, 40, 30, 120]); } catch (e) {}
    }
    function cleared() {
      try {
        var d = g.getImageData(0, 0, W * 2, H * 2).data, n = 0, tot = 0;
        for (var p = 3; p < d.length; p += 64) { tot++; if (d[p] < 40) n++; }
        return n / tot;
      } catch (e) { return 1; }
    }
    var down = false, last = null, moves = 0;
    function pos(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W * 2, (e.clientY - r.top) / r.height * H * 2]; }
    cv.onpointerdown = function (e) { down = true; last = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (x) {} scratch(last, last); };
    cv.onpointermove = function (e) { if (!down) return; var p = pos(e); scratch(last, p); last = p; if (++moves % 8 === 0 && cleared() > 0.5) reveal(); };
    cv.onpointerup = cv.onpointercancel = function () { down = false; if (cleared() > 0.5) reveal(); };
    function scratch(a, b) { g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 56; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.globalCompositeOperation = 'source-over'; }
    o.querySelector('#gskip').onclick = reveal;
    o.querySelector('#gx').onclick = function () { o.remove(); };
  }
  window.PCGifts = { open: open, profile: profile, received: received };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
})();
