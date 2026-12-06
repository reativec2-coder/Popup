/* PlayChat server wallet. Loaded after app.js. The server owns the balance; `pts` in app.js is a display copy.
   Any local coin change (game, challenge, badge, shop...) is reported with pn_wallet_apply and the server decides.
   Sends and reactions are charged inside pn_send itself, so app.js tells us about them with WL.mark(). */
(function () {
  var SRV = null;            // last balance the server confirmed (null = not synced yet, old local mode)
  var busy = false, timer = null, skip = false, fails = 0, capToast = 0;

  function ok() { return typeof uname !== 'undefined' && !!uname && typeof DEV !== 'undefined' && !!DEV; }
  function one(r) { return Array.isArray(r) ? r[0] : r; }

  function apply(bal, pending) {                 // show the server balance (+ local changes not sent yet)
    pts = Math.max(0, (bal | 0) + (pending | 0));
    skip = true; try { wal(false); } finally { skip = false; }
    try { toGame({ t: 'set', v: pts }); } catch (e) {}
  }

  function pull() {                              // ask the server for the real balance
    if (!ok() || busy) return Promise.resolve();
    busy = true;
    var sent = pts;
    return sb('rpc/pn_wallet_sync', { p_dev: DEV, p_local: pts }).then(function (b) {
      b = +one(b);
      if (isNaN(b) || b < 0) return;             // no name registered yet
      var pending = SRV === null ? pts - sent : pts - SRV;
      SRV = b; fails = 0;
      apply(b, pending);
    }).catch(function () {}).then(function () {
      busy = false;
      if (SRV !== null && pts !== SRV) schedule(1200);
    });
  }

  function flush() {                             // send local earnings/spendings to the server
    timer = null;
    if (!ok() || SRV === null) return;
    if (busy) { schedule(1500); return; }
    var d = pts - SRV;
    if (!d) return;
    busy = true;
    sb('rpc/pn_wallet_apply', { p_dev: DEV, p_delta: d }).then(function (r) {
      r = one(r) || {};
      var bal = +r.bal, ap = +r.applied;
      if (isNaN(bal)) throw new Error('bad reply');
      var pending = pts - SRV - d;               // anything that changed while we waited
      SRV = bal; fails = 0;
      apply(bal, pending);
      if (d > 0 && ap < d && Date.now() - capToast > 20000) {
        capToast = Date.now();
        toast('Daily coin limit reached');
      }
    }).catch(function () {
      fails++;
    }).then(function () {
      busy = false;
      if (fails && fails < 5) schedule(Math.min(30000, 3000 * fails));
      else if (SRV !== null && pts !== SRV && !fails) schedule(1200);
    });
  }

  function schedule(ms) {
    if (skip || SRV === null) return;
    clearTimeout(timer); timer = setTimeout(flush, ms == null ? 1200 : ms);
  }

  function ready() {                             // resolves when the wallet is synced (used by steps.js)
    if (SRV !== null) return Promise.resolve();
    return pull().then(function () {
      if (SRV === null) throw new Error('wallet-not-ready');
    });
  }

  window.WL = {
    dirty: function () { schedule(1200); },       // called from wal() after any local change
    mark: function (n) { if (SRV !== null) SRV += (n | 0); },  // server already charges/refunds this one
    pull: pull,
    ready: ready,
    state: function () { return { srv: SRV, local: pts }; }
  };

  setInterval(function () {
    if (!ok() || document.hidden) return;
    if (SRV === null || (!busy && pts === SRV)) pull();
  }, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) pull(); });
  window.addEventListener('online', function () { pull(); });
  setTimeout(pull, 1500);
})();
