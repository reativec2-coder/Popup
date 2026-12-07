/* PlayChat friends: friendship levels, mood status, memory recap, and cloud backup of pins / gift wall.
   Loaded after extras.js (uses app.js globals: $, uname, DEV, sb, toast, esc). */
(function () {
  var MOODS = ['😄', '😌', '🥱', '😢', '😤', '🥳', '🤒', '💪'];
  var KEYS = ['pc_pins', 'pc_wall', 'pc_thx', 'pc_gone', 'pc_burn'];
  function lvl(f) { var xp = f.r_notes * 1 + f.r_gifts * 5 + Math.floor((f.r_coins | 0) / 50); var L = Math.floor(Math.sqrt(xp / 3)) + 1, a = 3 * (L - 1) * (L - 1), b = 3 * L * L; return { L: L, p: Math.round(100 * (xp - a) / (b - a)) }; }
  var TITLES = ['New pal', 'Buddy', 'Good friend', 'Close friend', 'Best friend', 'Soulmate'];
  function d(t) { try { return new Date(t).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }

  /* ---------- cloud backup: restore after reinstall, save every minute ---------- */
  function snap() { var o = {}; KEYS.forEach(function (k) { o[k] = localStorage.getItem(k) || ''; }); return o; }
  var last = {};
  function pull() {
    if (!window.DEV || !window.uname) return;
    sb('rpc/pn_kv_get', { p_dev: DEV }).then(function (r) {
      r = (Array.isArray(r) ? r[0] : r); r = r && r.pn_kv_get || r || {};
      var restored = false;
      KEYS.forEach(function (k) { if (!localStorage.getItem(k) && r[k] != null) { localStorage.setItem(k, JSON.stringify(r[k])); restored = true; } });
      last = snap();
      if (restored && !sessionStorage.getItem('pc_restored')) { sessionStorage.setItem('pc_restored', '1'); location.reload(); }
    }).catch(function () {});
  }
  function push() {
    if (!window.DEV || !window.uname) return;
    var now = snap();
    KEYS.forEach(function (k) {
      if (now[k] && now[k] !== last[k]) { try { sb('rpc/pn_kv_set', { p_dev: DEV, p_k: k, p_v: JSON.parse(now[k]) }).then(function () { last[k] = now[k]; }).catch(function () {}); } catch (e) {} }
    });
  }
  setTimeout(pull, 2500); setInterval(push, 60000);
  document.addEventListener('visibilitychange', function () { if (document.hidden) push(); });

  /* ---------- friends sheet ---------- */
  function sheet() {
    var s = $('frSheet'); if (s) return s;
    s = document.createElement('div'); s.id = 'frSheet';
    s.setAttribute('style', 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:none;align-items:flex-end;justify-content:center');
    s.innerHTML = '<div style="width:100%;max-width:520px;max-height:88dvh;overflow:auto;background:var(--p-bg,#fff);color:var(--p-text,#111);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom,0px));font:600 14px -apple-system,BlinkMacSystemFont,sans-serif">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">👥 Friends</b><button id="frX" type="button" aria-label="Close" style="border:0;background:transparent;font-size:22px;color:inherit;padding:8px 12px">✕</button></div><div id="frBody">Loading…</div></div>';
    document.body.appendChild(s);
    s.onclick = function (e) { if (e.target === s || e.target.id === 'frX') s.style.display = 'none'; };
    return s;
  }
  var LIST = [];
  function open() {
    if (!window.uname) { toast('Pick a free name first'); return; }
    var s = sheet(), b = $('frBody'); s.style.display = 'flex'; b.textContent = 'Loading…';
    sb('rpc/pn_friends', { p_dev: DEV }).then(function (r) {
      LIST = r || []; var my = LIST[0] && LIST[0].r_my_mood;
      var h = '<div style="margin:8px 0 4px;font-size:12px;opacity:.7">YOUR MOOD (friends see it for 2 days)</div><div style="display:flex;gap:6px;flex-wrap:wrap">' +
        MOODS.map(function (m) { return '<button data-mood="' + m + '" type="button" style="font-size:24px;padding:6px 8px;border-radius:12px;border:2px solid ' + (m === my ? '#f59e0b' : 'transparent') + ';background:rgba(128,128,128,.12)">' + m + '</button>'; }).join('') + '</div>';
      if (!LIST.length) h += '<div style="opacity:.7;margin-top:14px">Send a note to a friend and they’ll show up here.</div>';
      LIST.forEach(function (f, i) {
        var v = lvl(f);
        h += '<div data-fr="' + i + '" style="margin-top:10px;padding:10px;border-radius:14px;background:rgba(128,128,128,.12);cursor:pointer">' +
          '<div style="display:flex;justify-content:space-between"><b>' + (f.r_mood ? f.r_mood + ' ' : '') + (window.PCCos ? PCCos.style(f.r_name) : esc(f.r_name)) + '</b><span style="color:#f59e0b">Lv ' + v.L + ' · ' + TITLES[Math.min(v.L - 1, 5)] + '</span></div>' +
          '<div style="height:6px;border-radius:3px;background:rgba(128,128,128,.25);margin-top:6px"><div style="height:100%;width:' + v.p + '%;border-radius:3px;background:linear-gradient(90deg,#ec4899,#f59e0b)"></div></div>' +
          '<div style="font-size:11px;opacity:.7;margin-top:4px">' + f.r_notes + ' notes · ' + f.r_gifts + ' 🎁 · tap for your memories</div></div>';
      });
      b.innerHTML = h;
      b.querySelectorAll('[data-mood]').forEach(function (x) { x.onclick = function () { var m = x.dataset.mood === my ? '' : x.dataset.mood; sb('rpc/pn_mood_set', { p_dev: DEV, p_mood: m }).then(function () { toast(m ? 'Mood set ' + m : 'Mood cleared'); open(); }).catch(function () { toast('Could not save mood'); }); }; });
      b.querySelectorAll('[data-fr]').forEach(function (x) { x.onclick = function () { jar(LIST[+x.dataset.fr]); }; });
    }).catch(function () { b.textContent = 'Could not load friends. Try again.'; });
  }

  /* ---------- memory jar: animated recap with one friend ---------- */
  function jar(f) {
    var v = lvl(f), days = Math.max(1, Math.round((Date.now() - new Date(f.r_first)) / 864e5));
    var cards = [
      ['🫙', 'You & ' + esc(f.r_name), 'Level ' + v.L + ' · ' + TITLES[Math.min(v.L - 1, 5)]],
      ['✉️', 'Since ' + d(f.r_first), days + ' day' + (days > 1 ? 's' : '') + ' of chatting'],
      ['💬', f.r_notes + ' notes', (f.r_coins | 0).toLocaleString() + ' coins spent on each other'],
      ['🎁', f.r_gifts ? f.r_gifts + ' gift' + (f.r_gifts > 1 ? 's' : '') : 'No gifts yet', f.r_top ? 'Biggest: ' + esc(String(f.r_top).replace(/^🎁 /, '').split(' · ')[0]) : 'Be the first to send one'],
      ['🕒', 'Last note', d(f.r_last)]
    ];
    var o = document.createElement('div');
    o.setAttribute('style', 'position:fixed;inset:0;z-index:9500;background:rgba(10,10,20,.9);display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff;font:700 15px -apple-system,sans-serif;text-align:center;padding:20px');
    document.body.appendChild(o);
    var i = 0;
    function next() {
      if (i >= cards.length) { o.remove(); return; }
      var c = cards[i++];
      o.innerHTML = '<div style="font-size:72px">' + c[0] + '</div><div style="font-size:24px;font-weight:900;margin-top:10px">' + c[1] + '</div><div style="opacity:.8;margin-top:6px">' + c[2] + '</div><div style="position:absolute;bottom:calc(30px + env(safe-area-inset-bottom,0px));opacity:.6;font-size:12px">Tap to continue · ' + i + '/' + cards.length + '</div>';
      o.firstChild.animate([{ transform: 'scale(0) rotate(-20deg)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 500, easing: 'ease-out' });
    }
    o.onclick = next; next();
  }

  function addButton() {
    var g = $('wallBtn') || $('giftBtn'); if (!g || $('frBtn')) return;
    var b = g.cloneNode(false); b.id = 'frBtn'; b.textContent = '👥 Friends, moods & memories'; b.onclick = open;
    g.parentNode.insertBefore(b, g.nextSibling);
  }
  window.PCFriends = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else setTimeout(addButton, 0);
})();
