(function(){
  if(!('serviceWorker' in navigator)||location.protocol.indexOf('http')!==0)return;
  var reloading=false,hadCtl=!!navigator.serviceWorker.controller;
  // When the new worker takes over, load the new version of the app.
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(reloading||!hadCtl){hadCtl=true;return}reloading=true;location.reload();
  });
  function banner(worker){
    if(document.getElementById('updBar'))return;
    var b=document.createElement('div');b.id='updBar';
    b.setAttribute('style','position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99999;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#ff7a00;color:#fff;font:600 15px -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)');
    b.innerHTML='<span style="flex:1">\uD83C\uDF89 New version available</span><button style="border:0;border-radius:10px;padding:8px 14px;font:700 14px inherit;background:#fff;color:#ff7a00">Update</button>';
    b.querySelector('button').onclick=function(){b.querySelector('span').textContent='Updating\u2026';worker.postMessage('SKIP_WAITING')};
    document.body.appendChild(b);
  }
  function offer(worker){
    // If the app is in the background, update quietly; otherwise ask, so a run in progress isn't interrupted.
    if(document.hidden){worker.postMessage('SKIP_WAITING')}else{banner(worker)}
  }
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(reg){
      if(reg.waiting&&navigator.serviceWorker.controller)offer(reg.waiting);
      reg.addEventListener('updatefound',function(){
        var nw=reg.installing;if(!nw)return;
        nw.addEventListener('statechange',function(){
          if(nw.state==='installed'&&navigator.serviceWorker.controller)offer(nw);
        });
      });
      function check(){try{reg.update()}catch(e){}}
      document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
      window.addEventListener('online',check);
      setInterval(check,30*60*1000);
      check();
    }).catch(function(){});
  });
})();
;
(function(){
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(standalone)return;
  var KEY='pn_inst_dismiss',deferred=null;
  try{var d=parseInt(localStorage.getItem(KEY)||'0',10);if(d&&Date.now()-d<3*864e5)return}catch(e){}
  function bar(msg,btnText,onBtn){
    if(document.getElementById('instBar'))return;
    var b=document.createElement('div');b.id='instBar';
    b.setAttribute('style','position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:99998;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#1d1b3a;color:#fff;font:600 15px -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)');
    b.innerHTML='<span style="flex:1">'+msg+'</span>'+(btnText?'<button id="instGo" style="border:0;border-radius:10px;padding:8px 14px;font:700 14px inherit;background:#ff7a00;color:#fff">'+btnText+'</button>':'')+'<button id="instX" aria-label="Close" style="border:0;background:transparent;color:#fff;font-size:20px;padding:4px 6px">\u2715</button>';
    document.body.appendChild(b);
    function close(remember){b.remove();if(remember){try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}}}
    b.querySelector('#instX').onclick=function(){close(true)};
    if(btnText)b.querySelector('#instGo').onclick=function(){onBtn(close)};
  }
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    bar('\uD83D\uDCF2 Install Popup on your phone','Install',function(close){
      if(!deferred)return;
      deferred.prompt();
      deferred.userChoice.then(function(){deferred=null;close(false)});
    });
  });
  window.addEventListener('appinstalled',function(){var b=document.getElementById('instBar');if(b)b.remove()});
  // iPhone/iPad Safari has no install prompt, so show manual steps
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)){
    window.addEventListener('load',function(){setTimeout(function(){
      bar('\uD83D\uDCF2 To install: tap Share, then \u201CAdd to Home Screen\u201D',null);
    },2500)});
  }
})();
;
// Auto-detect newly uploaded files (no version number to bump)
(function(){
  if(location.protocol.indexOf('http')!==0)return;
  var FILES=['index.html','style.css','extra.css','app.js','wallet.js','gifts.js','streak.js','profile.js','shop.js','extras.js','friends.js','combos.js','cosmetics.js','duels.js','fixes.js','sw-register.js','game.html','ink.html','feelcraft.html','freefall.html','rustflow.html'];
  var base=null,busy=false,last=0;
  function hash(t){var h=0;for(var i=0;i<t.length;i++){h=(h*31+t.charCodeAt(i))|0}return h+':'+t.length}
  // A unique ?_= makes the host/CDN serve the newest file, not a copy it cached for a few minutes
  function get(f){return fetch(f+'?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():'#'+r.status}).catch(function(){return null})}
  function bar(){
    if(document.getElementById('updBar'))return;
    var b=document.createElement('div');b.id='updBar';
    b.setAttribute('style','position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99999;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#ff7a00;color:#fff;font:600 15px -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)');
    b.innerHTML='<span style="flex:1">\uD83C\uDF89 New version available</span><button style="border:0;border-radius:10px;padding:8px 14px;font:700 14px inherit;background:#fff;color:#ff7a00">Update</button>';
    b.querySelector('button').onclick=function(){
      b.querySelector('span').textContent='Updating\u2026';
      // refresh the offline copies first so the new version is also what works offline
      Promise.all(FILES.map(function(f){return fetch(f,{cache:'reload'}).catch(function(){})})).then(function(){location.reload()},function(){location.reload()});
    };
    document.body.appendChild(b);
  }
  function check(force){
    var n=Date.now();
    if(busy||(!force&&n-last<15000))return;
    busy=true;last=n;
    Promise.all(FILES.map(get)).then(function(a){
      busy=false;
      if(a.indexOf(null)>-1){if(base===null)setTimeout(function(){check(true)},4000);return}  // network trouble: never guess
      var h=hash(a.join('\n'));
      if(base===null){base=h;return}
      if(h!==base)bar();
    });
  }
  window.addEventListener('load',function(){setTimeout(function(){check(true)},800)});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
  window.addEventListener('focus',function(){check()});
  window.addEventListener('pageshow',function(){check()});
  window.addEventListener('online',function(){check(true)});
  setInterval(function(){if(!document.hidden)check()},3*60*1000);
})();

// Always-visible "Install" button (stays after the top bar is dismissed)
(function(){
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(standalone)return;
  var deferred=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  function help(){
    if(document.getElementById('instHelp'))return;
    var h=document.createElement('div');h.id='instHelp';
    h.setAttribute('style','position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99997;padding:14px;border-radius:14px;background:#1d1b3a;color:#fff;font:600 15px/1.4 -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)');
    var steps=ios?'Tap the <b>Share</b> button, then <b>\u201CAdd to Home Screen\u201D</b>.':'Tap the <b>\u22EE</b> menu at the top right of Chrome, then <b>\u201CInstall app\u201D</b> or <b>\u201CAdd to Home screen\u201D</b>.';
    h.innerHTML='<div style="margin-bottom:10px">\uD83D\uDCF2 '+steps+'</div><button style="border:0;border-radius:10px;padding:8px 16px;font:700 14px inherit;background:#ff7a00;color:#fff">Got it</button>';
    h.querySelector('button').onclick=function(){h.remove()};
    document.body.appendChild(h);
  }
  function add(){
    if(document.getElementById('instBtn'))return;
    var anchor=document.getElementById('credit');if(!anchor||!anchor.parentNode)return;
    var b=document.createElement('button');b.id='instBtn';b.type='button';
    b.textContent='\uD83D\uDCF2 Install Popup on your phone';
    b.setAttribute('style','display:block;width:calc(100% - 24px);margin:14px 12px 0;padding:14px;border-radius:14px;border:3px solid var(--p-accent,#ff7a00);background:var(--p-accent,#ff7a00);color:var(--p-ink,#fff);font:inherit;font-weight:800;cursor:pointer');
    b.onclick=function(){
      if(deferred){var d=deferred;deferred=null;d.prompt();d.userChoice.then(function(){}).catch(function(){})}
      else help();
    };
    anchor.parentNode.insertBefore(b,anchor);
  }
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e});
  window.addEventListener('appinstalled',function(){var b=document.getElementById('instBtn');if(b)b.remove();var h=document.getElementById('instHelp');if(h)h.remove()});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
