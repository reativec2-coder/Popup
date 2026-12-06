/* PlayChat play streak: counts days you played a game. Works in any browser, no server, no app needed. */
(function () {
  var KEY = 'pn_streak';
  var LET = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  function ymd(d) {
    var m = d.getMonth() + 1, x = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (x < 10 ? '0' : '') + x;
  }
  function daysAgo(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; }
  function load() {
    try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-400))); } catch (e) {} }

  function streakOf(set) {
    var n = 0, i = set[ymd(daysAgo(0))] ? 0 : 1;   // today not played yet: streak is still alive from yesterday
    while (set[ymd(daysAgo(i))]) { n++; i++; }
    return n;
  }
  function bestOf(arr) {
    var d = arr.slice().sort(), best = 0, run = 0, prev = null;
    d.forEach(function (s) {
      var t = new Date(s + 'T12:00:00').getTime();
      run = (prev !== null && Math.round((t - prev) / 864e5) === 1) ? run + 1 : 1;
      if (run > best) best = run; prev = t;
    });
    return best;
  }

  function card() {
    var c = document.getElementById('streakcard');
    if (c) return c;
    var h = document.getElementById('ghint');
    if (!h) return null;
    c = document.createElement('div');
    c.id = 'streakcard';
    c.setAttribute('style', 'margin:10px 0;padding:12px 14px;border-radius:16px;background:var(--p-card,rgba(0,0,0,.06));color:var(--p-text,inherit);font:600 14px -apple-system,BlinkMacSystemFont,sans-serif');
    h.parentNode.insertBefore(c, h);
    return c;
  }

  function paint() {
    var c = card(); if (!c) return;
    var arr = load(), set = {}; arr.forEach(function (s) { set[s] = 1; });
    var n = streakOf(set), best = Math.max(bestOf(arr), n), playedToday = !!set[ymd(daysAgo(0))];
    var dots = '';
    for (var i = 6; i >= 0; i--) {
      var d = daysAgo(i), on = !!set[ymd(d)], today = i === 0;
      dots += '<span style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1">' +
        '<i style="display:block;width:26px;height:26px;border-radius:50%;box-sizing:border-box;' +
        (on ? 'background:var(--p-accent,#f60)' : 'background:rgba(128,128,128,.25)') +
        (today ? ';outline:2px solid var(--p-accent,#f60);outline-offset:2px' : '') + '"></i>' +
        '<small style="opacity:.7;font-weight:700">' + LET[d.getDay()] + '</small></span>';
    }
    c.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">' +
        '<b>\uD83D\uDD25 ' + n + (n === 1 ? ' day' : ' days') + ' play streak</b>' +
        '<small style="opacity:.8">Best ' + best + '</small></div>' +
      '<div style="display:flex;margin:12px 0 8px">' + dots + '</div>' +
      '<small style="opacity:.8">' + (playedToday
        ? 'Nice, you played today. Come back tomorrow to keep it going.'
        : (n > 0 ? 'Play a game today to keep your streak alive.' : 'Play a game today to start a streak.')) + '</small>';
  }

  function mark() {
    var t = ymd(daysAgo(0)), a = load();
    if (a.indexOf(t) < 0) { a.push(t); save(a); }
    paint();
  }

  // a day counts when the game on the Run tab talks to the app (coins, score, etc.)
  window.addEventListener('message', function (e) {
    var gf = document.getElementById('game');
    if (gf && e.source === gf.contentWindow && e.data && typeof e.data === 'object') mark();
  });

  function start() {
    paint();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) paint(); });  // new day while app stayed open
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
