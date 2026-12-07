/* PlayChat gift combos: send back the same gift within 1 hour of receiving it and get 25% of its coins back.
   The server (pn_gift_combo) checks everything and pays the refund. Loaded after friends.js. */
(function () {
  var _ing = window.ingest;
  window.ingest = function (r, o) {
    var out = _ing(r, o);
    try {
      if (o && o.mine && !o.hist && r && r.id && /^\u{1F381} /u.test(String(r.body || ''))) {
        setTimeout(function () {
          sb('rpc/pn_gift_combo', { p_dev: DEV, p_id: r.id }).then(function (v) {
            v = Array.isArray(v) ? v[0] : v; v = +(v && v.pn_gift_combo != null ? v.pn_gift_combo : v) || 0;
            if (v > 0) { fx(v, String(r.body).slice(2).split(' · ')[0], r.to_name); if (window.WL) WL.pull(); }
          }).catch(function () {});
        }, 3600); // after the gift animation finishes
      }
    } catch (e) {}
    return out;
  };
  function fx(v, gift, to) {
    var L = document.createElement('div');
    L.setAttribute('style', 'position:fixed;inset:0;z-index:9800;pointer-events:none;display:flex;align-items:center;justify-content:center;flex-direction:column;font:900 15px -apple-system,sans-serif;color:#fff;text-align:center');
    L.innerHTML = '<div style="font-size:56px;text-shadow:0 0 30px #f0f">🔁 COMBO!</div><div style="margin-top:8px;padding:8px 14px;border-radius:14px;background:rgba(20,20,30,.85)">' + esc(gift) + ' back to ' + esc(to) + '<br>+' + v + ' 🪙 refunded</div>';
    document.body.appendChild(L);
    L.animate([{ transform: 'scale(.2) rotate(-15deg)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: .25 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 2600, fill: 'forwards' });
    if (window.confetti) { confetti(innerWidth / 2, innerHeight / 2, 90); }
    try { navigator.vibrate && navigator.vibrate([50, 40, 50, 40, 200]); } catch (e) {}
    setTimeout(function () { L.remove(); }, 2700);
  }
})();
