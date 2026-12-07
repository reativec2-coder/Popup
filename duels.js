/* PlayChat coin duels: stake coins, then whoever earns more coins playing in the next 1 or 24 hours wins the pot.
   Earnings are counted on the server from the play ledger, so scores can't be faked. Loaded after cosmetics.js. */
(function () {
  var B = 'border:0;border-radius:10px;padding:8px 10px;font:700 13px inherit;cursor:pointer;';
  var pick = { s: 50, m: 60, who: '' };
  function nm(n) { return window.PCCos ? PCCos.style(n) : esc(n); }
  function left(t) { var ms = new Date(t) - Date.now(); if (ms <= 0) return 'ending…'; var h = Math.floor(ms / 36e5), m = Math.ceil(ms % 36e5 / 6e4); return (h ? h + 'h ' : '') + m + 'm left'; }
  function sheet() {
    var s = $('duSheet'); if (s) return s;
    s = document.createElement('div'); s.id = 'duSheet';
    s.setAttribute('style', 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:none;align-items:flex-end;justify-content:center');
    s.innerHTML = '<div style="width:100%;max-width:520px;max-height:88dvh;overflow:auto;background:var(--p-bg,#fff);color:var(--p-text,#111);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom,0px));font:600 14px -apple-system,BlinkMacSystemFont,sans-serif">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">⚔️ Coin duels</b><button id="duX" type="button" aria-label="Close" style="border:0;background:transparent;font-size:22px;color:inherit;padding:8px 12px">✕</button></div><div id="duBody">Loading…</div></div>';
    document.body.appendChild(s);
    s.onclick = function (e) { if (e.target === s || e.target.id === 'duX') { s.style.display = 'none'; clearInterval(tick); } };
    return s;
  }
  var tick = 0;
  function open(who) {
    if (typeof who === 'string') pick.who = who;
    if (!window.uname) { toast('Pick a free name first'); return; }
    sheet().style.display = 'flex';
    sb('rpc/pn_duel_settle', { p_dev: DEV }).catch(function () {}).then(function () { return sb('rpc/pn_duel_list', { p_dev: DEV }); })
      .then(draw).catch(function () { $('duBody').textContent = 'Could not load duels. Try again.'; });
    if (window.WL) WL.pull();
    clearInterval(tick); tick = setInterval(function () { if ($('duSheet').style.display === 'flex') sb('rpc/pn_duel_list', { p_dev: DEV }).then(draw).catch(function () {}); }, 30000);
  }
  function chips(k, vals, lab) {
    return '<div style="display:flex;gap:6px;margin-top:6px">' + vals.map(function (v) { return '<button data-' + k + '="' + v + '" type="button" style="' + B + 'flex:1;background:' + (pick[k] === v ? '#ef4444;color:#fff' : 'rgba(128,128,128,.15);color:inherit') + '">' + lab(v) + '</button>'; }).join('') + '</div>';
  }
  function draw(list) {
    list = list || [];
    var h = '<div style="font-size:12px;opacity:.75;margin:8px 0">Both stake the same coins. Whoever earns more coins playing games before time runs out takes the whole pot. A tie refunds both.</div>' +
      '<input id="duWho" placeholder="Friend’s name" value="' + esc(pick.who || '') + '" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font:inherit">' +
      chips('s', [50, 200, 500], function (v) { return v + ' 🪙'; }) + chips('m', [60, 1440], function (v) { return v === 60 ? '1 hour' : '24 hours'; }) +
      '<button id="duGo" type="button" style="' + B + 'width:100%;margin-top:8px;padding:12px;background:#ef4444;color:#fff;font-size:15px">⚔️ Send challenge</button>';
    h += '<b style="display:block;margin:16px 0 6px">Your duels</b>';
    if (!list.length) h += '<div style="opacity:.7">No duels yet. Challenge a friend!</div>';
    list.forEach(function (d) {
      var row = '<div style="padding:10px;border-radius:14px;background:rgba(128,128,128,.12);margin-top:8px"><div style="display:flex;justify-content:space-between"><span>vs ' + nm(d.r_other) + '</span><span>' + d.r_stake * 2 + ' 🪙 pot</span></div>';
      if (d.r_status === 'open') row += d.r_me_a ? '<div style="font-size:12px;opacity:.75;margin-top:4px">Waiting for ' + esc(d.r_other) + ' to accept…</div>'
        : '<div style="display:flex;gap:6px;margin-top:8px"><button data-acc="' + d.r_id + '" type="button" style="' + B + 'flex:1;background:#22c55e;color:#fff">Accept · ' + d.r_stake + ' 🪙</button><button data-dec="' + d.r_id + '" type="button" style="' + B + 'flex:1;background:rgba(128,128,128,.3);color:inherit">Decline</button></div>';
      else if (d.r_status === 'live') {
        var t = d.r_mine + d.r_theirs, p = t ? Math.round(100 * d.r_mine / t) : 50;
        row += '<div style="display:flex;justify-content:space-between;font-size:12px;margin-top:6px"><span>You ' + d.r_mine + ' 🪙</span><span>' + left(d.r_ends) + '</span><span>' + esc(d.r_other) + ' ' + d.r_theirs + ' 🪙</span></div>' +
          '<div style="height:10px;border-radius:5px;background:#3b82f6;margin-top:4px;overflow:hidden"><div style="height:100%;width:' + p + '%;background:#ef4444;transition:width .6s"></div></div>';
      } else if (d.r_status === 'done') {
        var won = d.r_winner && d.r_winner.toLowerCase() === String(uname).toLowerCase();
        row += '<div style="margin-top:6px;font-weight:800;color:' + (d.r_winner === 'tie' ? 'inherit' : won ? '#22c55e' : '#ef4444') + '">' + (d.r_winner === 'tie' ? '🤝 Tie · stakes refunded' : won ? '🏆 You won ' + d.r_stake * 2 + ' 🪙' : '😵 ' + esc(d.r_winner) + ' won') + ' <small style="opacity:.7">(' + d.r_mine + ' vs ' + d.r_theirs + ')</small></div>';
      } else row += '<div style="font-size:12px;opacity:.7;margin-top:4px">' + (d.r_status === 'declined' ? 'Declined' : 'Expired') + ' · stake refunded</div>';
      h += row + '</div>';
    });
    var b = $('duBody'); b.innerHTML = h;
    b.querySelectorAll('[data-s],[data-m]').forEach(function (x) { x.onclick = function () { if (x.dataset.s) pick.s = +x.dataset.s; else pick.m = +x.dataset.m; var w = $('duWho').value; draw(list); $('duWho').value = w; }; });
    b.querySelectorAll('[data-acc],[data-dec]').forEach(function (x) {
      x.onclick = function () {
        x.disabled = true;
        sb('rpc/pn_duel_answer', { p_dev: DEV, p_id: +(x.dataset.acc || x.dataset.dec), p_accept: !!x.dataset.acc })
          .then(function () { toast(x.dataset.acc ? '⚔️ Duel on! Go play' : 'Duel declined'); if (window.WL) WL.pull(); open(); })
          .catch(function (e) { x.disabled = false; toast(String(e && e.message || '').indexOf('not enough') >= 0 ? 'Not enough coins' : 'Could not answer'); });
      };
    });
    $('duGo').onclick = function () {
      var who = $('duWho').value.trim(), g = $('duGo');
      if (!who) { toast('Type a friend’s name'); return; }
      if ((window.pts | 0) < pick.s) { toast('Need ' + pick.s + ' coins'); return; }
      g.disabled = true;
      sb('rpc/pn_duel_new', { p_dev: DEV, p_to: who, p_stake: pick.s, p_mins: pick.m }).then(function () { toast('⚔️ Challenge sent to ' + who); if (window.WL) WL.pull(); open(); })
        .catch(function (e) { g.disabled = false; var m = String(e && e.message || ''); toast(m.indexOf('no such') >= 0 ? 'No one has that name' : m.indexOf('not enough') >= 0 ? 'Not enough coins' : m.indexOf('too many') >= 0 ? 'Max 3 open duels at once' : m.indexOf('yourself') >= 0 ? 'You can’t duel yourself' : 'Could not send challenge'); });
    };
  }
  /* Incoming challenges show as a small banner (not as a chat note). */
  var pend = 0;
  function banner() {
    var host = $('subnav'); if (!host) return;
    var b = $('duBanner');
    if (!pend) { if (b) b.hidden = true; paintDot(); return; }
    if (!b) {
      b = document.createElement('button'); b.id = 'duBanner'; b.type = 'button';
      b.setAttribute('style', 'display:block;width:100%;margin:0 0 8px;padding:9px 12px;border-radius:12px;border:2px solid #ef4444;background:rgba(239,68,68,.15);color:inherit;font:800 13px inherit;text-align:left');
      b.onclick = function () { open(); };
      host.parentNode.insertBefore(b, host);
    }
    b.hidden = false; b.textContent = '⚔️ ' + pend + ' coin duel challenge' + (pend > 1 ? 's' : '') + ' waiting · tap to answer';
    paintDot();
  }
  function paintDot() {
    var p = $('pfHdrBtn'); if (!p) return;
    var d = $('duDot');
    if (!pend) { if (d) d.remove(); return; }
    if (!d) { d = document.createElement('span'); d.id = 'duDot'; d.textContent = '•'; d.style.cssText = 'color:#ef4444;position:relative;left:-8px;top:-8px;font-size:1.2rem'; p.appendChild(d); }
  }
  function check() {
    if (!window.uname || !window.DEV || document.hidden) return;
    sb('rpc/pn_duel_list', { p_dev: DEV }).then(function (l) {
      pend = (l || []).filter(function (x) { return x.r_status === 'open' && !x.r_me_a; }).length; banner();
    }).catch(function () {});
  }
  function ping(from) { toast('⚔️ ' + (from || 'A friend') + ' challenged you to a coin duel'); check(); }
  window.PCDuels = { open: open, ping: ping, check: check };
  setTimeout(check, 3000); setInterval(check, 45000);
})();
