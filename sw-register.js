(function(){
  if(!('serviceWorker' in navigator)||location.protocol.indexOf('http')!==0)return;
  var reloading=false;
  // When the new worker takes over, load the new version of the app.
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(reloading)return;reloading=true;location.reload();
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
// Auto-detect a newly uploaded index.html (no version number to bump)
(function(){
  if(location.protocol.indexOf('http')!==0)return;
  var base=null;
  function hash(t){var h=0;for(var i=0;i<t.length;i++){h=(h*31+t.charCodeAt(i))|0}return h+':'+t.length}
  function check(){
    Promise.all(['index.html','style.css','extra.css','app.js','sw-register.js','game.html','ink.html'].map(function(f){return fetch(f,{cache:'no-store'}).then(function(r){return r.text()})})).then(function(a){var t=a.join('\n');
      var h=hash(t);
      if(base===null){base=h;return}
      if(h!==base&&!document.getElementById('updBar')){
        var b=document.createElement('div');b.id='updBar';
        b.setAttribute('style','position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99999;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#ff7a00;color:#fff;font:600 15px -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)');
        b.innerHTML='<span style="flex:1">\uD83C\uDF89 New version available</span><button style="border:0;border-radius:10px;padding:8px 14px;font:700 14px inherit;background:#fff;color:#ff7a00">Update</button>';
        b.querySelector('button').onclick=function(){location.reload()};
        document.body.appendChild(b);
      }
    }).catch(function(){});
  }
  window.addEventListener('load',function(){setTimeout(check,1500)});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
  setInterval(check,10*60*1000);
})();
