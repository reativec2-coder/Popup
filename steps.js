/* PlayChat steps -> coins. Loaded after app.js (uses its globals: $, pts, wal, toast, toGame, sb, uname, DEV, confetti).
   Works only inside the Capacitor Android app. On the plain web page it does nothing. */
(function () {
  var $ = window.$ || function (id) { return document.getElementById(id); };
  var HC = null, busy = false, last = 0, today = { steps: 0, counted: 0, cap: 10000, coins: 0 };

  function native() {
    return !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
  }
  function plugin() {
    if (HC) return HC;
    try {
      var C = window.Capacitor, P = C.Plugins || {};
      // the Health Connect plugin is registered as "HealthPlugin" in most versions
      HC = P.HealthPlugin || P.Health || (C.registerPlugin ? C.registerPlugin('HealthPlugin') : null) || null;
    } catch (e) {}
    return HC;
  }

  /* ---------- card on the Run tab ---------- */
  function card() {
    var c = $('stepcard');
    if (c) return c;
    c = document.createElement('div');
    c.id = 'stepcard';
    c.setAttribute('style', 'margin:10px 0;padding:12px 14px;border-radius:16px;background:var(--p-card,rgba(0,0,0,.06));color:var(--p-text,inherit);font:600 14px -apple-system,BlinkMacSystemFont,sans-serif');
    c.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">' +
        '<b>👟 <span id="stN">0</span> steps today = <span id="stC">0</span> 🪙</b>' +
        '<button id="stBtn" type="button" style="border:0;border-radius:999px;padding:8px 14px;font:800 13px inherit;background:var(--p-accent,#f60);color:#fff">Sync steps</button>' +
      '</div>' +
      '<div style="height:8px;border-radius:99px;background:rgba(128,128,128,.25);margin:10px 0 6px;overflow:hidden"><i id="stBar" style="display:block;height:100%;width:0;background:var(--p-accent2,#2fc58a);transition:width .4s"></i></div>' +
      '<small id="stMsg" style="opacity:.8">Walk to earn coins. 1 🪙 per 200 steps, up to 50 🪙 a day.</small>';
    var h = $('ghint');
    h.parentNode.insertBefore(c, h);
    $('stBtn').onclick = function () { sync(true); };
    return c;
  }
  function paint(msg) {
    card();
    $('stN').textContent = today.steps.toLocaleString();
    var cn = $('stC'); if (cn) cn.textContent = Math.min(today.steps, today.cap) / 200 | 0;
    $('stBar').style.width = Math.min(100, today.counted / today.cap * 100) + '%';
    if (msg) $('stMsg').textContent = msg;
  }

  /* ---------- Health Connect ---------- */
  function ensure() {
    var P = plugin();
    if (!P || !P.isHealthAvailable) return Promise.reject(new Error('plugin-missing'));
    return P.isHealthAvailable().then(function (r) {
      if (!r || !r.available) { try { P.showHealthConnectInPlayStore(); } catch (e) {} throw new Error('hc-missing'); }
      return P.requestHealthPermissions({ permissions: ['READ_STEPS'] });
    }).then(function (r) {
      var ok = r && r.permissions && r.permissions.some(function (p) { return p.READ_STEPS; });
      if (!ok) { try { P.openHealthConnectSettings(); } catch (e) {} throw new Error('denied'); }
    });
  }
  function readToday() {
    var s = new Date(); s.setHours(0, 0, 0, 0);
    return plugin().queryAggregated({
      startDate: s.toISOString(), endDate: new Date().toISOString(), dataType: 'steps', bucket: 'day'
    }).then(function (r) {
      var a = (r && r.aggregatedData) || [], n = 0;
      a.forEach(function (x) { n += Math.max(0, Math.round(+x.value || 0)); });
      return n;
    });
  }

  /* toast that works even if app.js keeps its own toast() private */
  function notify(m) {
    try { paint(m); } catch (e) {}
    try { if (typeof toast === 'function') { toast(m); return; } } catch (e) {}
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = m; t.classList.add('show'); t.style.opacity = 1;
    clearTimeout(notify._t);
    notify._t = setTimeout(function () { t.classList.remove('show'); t.style.opacity = ''; }, 2600);
  }

  /* ---------- sync with server ---------- */
  function sync(manual) {
    if (!native()) {
      if (manual) notify('Steps only sync inside the Android app (Health Connect). This web page can\u2019t read steps.');
      return;
    }
    if (busy) return;
    if (!uname) { if (manual) toast('Pick a free name first'); return; }
    if (!manual && Date.now() - last < 60000) return;
    busy = true; last = Date.now();
    var btn = $('stBtn'); if (btn) btn.disabled = true;
    (window.WL ? WL.ready() : Promise.resolve()).then(ensure).then(readToday).then(function (steps) {
      today.steps = steps;
      return sb('rpc/pn_steps_sync', { p_name: uname, p_dev: DEV, p_steps: steps });
    }).then(function (r) {
      r = (r && r[0]) || r || {};
      today.counted = r.counted | 0; today.cap = r.cap | 0 || 10000; today.coins = r.coins_today | 0;
      var add = r.coins_added | 0;
      if (add > 0) {
        if (window.WL) { WL.pull(); setTimeout(WL.pull, 2500); }  // server already paid the wallet; show the new balance (retry in case a pull was busy)
        else { pts += add; wal(true); toGame({ t: 'set', v: pts }); }
        toast('👟 +' + add + ' 🪙 from your steps');
        try { confetti(innerWidth / 2, innerHeight / 3, 50); } catch (e) {}
      }
      paint(today.counted >= today.cap
        ? 'Daily limit reached. ' + today.coins + ' 🪙 earned today. Come back tomorrow.'
        : today.coins + ' 🪙 earned today · next coin in ' + (200 - (today.counted % 200)) + ' steps');
    }).catch(function (e) {
      var m = String(e && e.message || e), t;
      if (m === 'hc-missing') t = 'Install or update Health Connect, then tap Sync again.';
      else if (m === 'denied') t = 'Allow step access in Health Connect to earn coins.';
      else if (m === 'wallet-not-ready') t = 'Coin wallet is not ready yet. Try again in a moment.';
      else if (m === 'plugin-missing') t = 'Health plugin not found in this build.';
      else if (m.indexOf('pn_steps_sync') >= 0 || m.indexOf('404') >= 0) t = 'Server is not set up for steps yet.';
      else t = 'Could not sync steps: ' + m.slice(0, 120);
      paint(t);
      if (manual) toast(t);
    }).then(function () { busy = false; if ($('stBtn')) $('stBtn').disabled = false; });
  }

  function start() {
    if (!native()) { card(); paint('Steps only count inside the Android app.'); return; }
    card(); paint();
    setTimeout(function () { sync(false); }, 2500);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) sync(false); });
    setInterval(function () { if (!document.hidden) sync(false); }, 5 * 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.PCSteps = { sync: sync };
})();
