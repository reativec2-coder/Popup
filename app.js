(function(){
var $=function(i){return document.getElementById(i)};
try{if(localStorage.getItem('pn_srv')!=='2'){localStorage.removeItem('pn_last');localStorage.removeItem('pn_sent');localStorage.setItem('pn_srv','2')}}catch(e){}
var pts=0,msgs=[],nid=1000000000,style='pop',hue='',RM=matchMedia('(prefers-reduced-motion: reduce)').matches;var SC={pop:'#e63946',poke:'#f5b82e',secret:'#8d93a8',plane:'#4aa3ff',boom:'#ff8a3d',spin:'#9b6bff',rain:'#25c2b5',love:'#ff6fae',ghost:'#b9a7ff',bubble:'#5fd3ff',fire:'#ff5a1f',snow:'#9fd8ff',party:'#ff4fa3',thunder:'#ffd60a',stars:'#7c6bff',nova:'#ffe14d'},PC={You:'#f5b82e',Mia:'#e63946',Dev:'#4aa3ff',Sam:'#2fc58a'};
var ST={pop:['🎈','Pop',15],poke:['👉','Poke',24],secret:['🤫','Secret',30],plane:['✈️','Plane',36],boom:['💣','Boom',45],spin:['🌀','Spin',27],rain:['🌈','Rain',42],love:['❤️','Love',18],ghost:['👻','Ghost',33],bubble:['🫧','Bubbles',21],fire:['🔥','Fire',39],snow:['❄️','Snow',39],party:['🎉','Party',48],thunder:['⚡','Thunder',51],stars:['🌠','Stars',57],nova:['🌟','RARE Supernova',99]};
var stats={};
try{pts=parseInt(localStorage.getItem('stride-wallet')||'0',10)||0}catch(e){}
function save(){try{localStorage.setItem('stride-wallet',String(pts))}catch(e){}}
function wal(b){$('wallet').textContent=pts+' 🪙';if(b){$('wallet').classList.add('bump');setTimeout(function(){$('wallet').classList.remove('bump')},200)}save()}
function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2200)}
function confetti(x,y,n){n=n||60;var c=['#f5b82e','#e63946','#2fc58a','#4aa3ff','#ffffff','#ff8a3d'];for(var i=0;i<n;i++){var d=document.createElement('div'),s=6+Math.random()*8;d.className='conf';d.style.cssText='left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+(i%3?s:s*.5)+'px;border-radius:'+(i%2?'50%':'2px')+';background:'+c[i%6]+';animation-duration:'+(1.1+Math.random()*.8)+'s';var a=Math.random()*6.28,r=120+Math.random()*260;d.style.setProperty('--x',Math.cos(a)*r+'px');d.style.setProperty('--y',(Math.sin(a)*r+120)+'px');document.body.appendChild(d);setTimeout(function(q){q.remove()},2000,d)}}
function tab(n){['1','2'].forEach(function(k){$('v'+k).classList.toggle('on',k==n);$('t'+k).classList.toggle('on',k==n)});if(n==2){pauseGame();if(!uname)sub('write');else if(!tab.k){tab.k=1;curTh=null;sub('inbox')}else renderAll()}}
$('t1').onclick=function(){tab(1)};$('t2').onclick=function(){tab(2)};

/* ---- Run (Stride) ---- */
var uname='';try{uname=localStorage.getItem('pn_name')||''}catch(e){}
var DEV='';try{DEV=localStorage.getItem('pn_dev')||''}catch(e){}if(!DEV){DEV='d'+(window.crypto&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(16))).map(function(b){return ('0'+b.toString(16)).slice(-2)}).join(''):Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,10));try{localStorage.setItem('pn_dev',DEV)}catch(e){}}
var RES={mia:1,dev:1,sam:1,everyone:1,you:1};
var SB='https://sefrklybvzeubcojnbec.supabase.co',KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNlZnJrbHlidnpldWJjb2puYmVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NzQyNDMsImV4cCI6MjExMTQ1MDI0M30.xmHJfTRc8YtKAfoGnQWVeMYwgxJ3FV9cM4yVzVzgTWs';
var GUEST=false;try{localStorage.removeItem('pn_guest')}catch(e){}
var AUTH=null,APP=location.origin+location.pathname.replace(/index\.html$/,'');try{AUTH=JSON.parse(localStorage.getItem('pn_auth')||'null')}catch(e){}
function jwt(t){try{return JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch(e){return {}}}
function setAuth(at,rt,ex){var p=jwt(at);AUTH={at:at,rt:rt,exp:Date.now()+(+ex||3600)*1000,email:p.email||''};try{localStorage.setItem('pn_auth',JSON.stringify(AUTH))}catch(e){}}
function clearAuth(){AUTH=null;try{localStorage.removeItem('pn_auth')}catch(e){}}
(function(){var h=location.hash;if(h.indexOf('access_token=')>=0){var q={};h.slice(1).split('&').forEach(function(x){var i=x.indexOf('=');q[x.slice(0,i)]=decodeURIComponent(x.slice(i+1))});if(q.access_token)setAuth(q.access_token,q.refresh_token,q.expires_in);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}})();
function tok(){if(!AUTH)return Promise.resolve(KEY);if(AUTH.exp>Date.now()+60000)return Promise.resolve(AUTH.at);
 return fetch(SB+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:AUTH.rt})}).then(function(r){return r.ok?r.json():Promise.reject(r.status)}).then(function(j){setAuth(j.access_token,j.refresh_token,j.expires_in);return AUTH.at}).catch(function(e){if(e===400||e===401){clearAuth();gUi()}return KEY})}
function sb(path,body){return tok().then(function(t){return fetch(SB+'/rest/v1/'+path,{method:body?'POST':'GET',headers:{'apikey':KEY,'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(t||('http '+r.status))});return r.json()})}
function nmStatus(t,ok){var e=$('nmst');e.textContent=t;e.style.color='';e.className='hint '+(ok?'nmok':'nmbad');var g=$('gnst');if(g){g.textContent=t;g.className=ok?'nmok':'nmbad'}var b=$('gstart');if(b)b.disabled=!(ok&&t.charAt(0)==='\u2714')}
function noName(){if(editNm&&oldNm){uname=oldNm;try{localStorage.setItem('pn_name',oldNm)}catch(e){}clearTimeout(hideT);profUi();return}uname='';try{localStorage.removeItem('pn_name')}catch(e){}clearTimeout(hideT);profUi()}
var hideT=0,editNm=false,oldNm='',nmBusy=0,linkDone=false;
function profUi(){var has=!!uname,p=$('prof');p.hidden=!has;$('nmwrap').hidden=(has&&!editNm)||!(AUTH||GUEST);if(has){$('pname').textContent=uname;$('pmail').textContent=AUTH?(AUTH.email||''):'Guest · name saved on this phone only';$('psignout').textContent=AUTH?'Sign out':'Sign in'}nUi()}
function nUi(){var g=$('ngate');if(!g)return;var show=!!(AUTH&&!uname&&linkDone&&!nmBusy);if(show&&g.hidden)setTimeout(function(){try{$('gnm').focus()}catch(e){}},80);g.hidden=!show}
var nmTok=0,nmTimer=0;
function checkName(v){v=v.trim().slice(0,8);var tok=++nmTok;clearTimeout(nmTimer);clearTimeout(hideT);
 if(!v){nmBusy=0;noName();nmStatus('Pick a name so friends know who sent the note',false);return}
 if(RES[v.toLowerCase()]){nmBusy=0;noName();nmStatus('\u2716 "'+v+'" is already taken. Try another name.',false);return}
 uname=editNm?oldNm:'';nmBusy=1;nmStatus('Checking name\u2026',true);
 nmTimer=setTimeout(function(){sb('rpc/pn_claim',{p_name:v,p_dev:DEV}).then(function(ok){if(tok!==nmTok)return;nmBusy=0;
  if(ok){uname=v;try{localStorage.setItem('pn_name',v)}catch(e){}nmStatus('\u2714 "'+v+'" is yours',true);clearTimeout(hideT);var ed=editNm,wasNew=!$('nmwrap').hidden&&!ed;hideT=setTimeout(function(){editNm=false;profUi();if(wasNew&&$('v2').classList.contains('on')){curTh=null;sub('inbox')}},(wasNew||ed)?1200:0);startSync()}
  else{noName();nmStatus('\u2716 "'+v+'" is already taken. Try another name.',false)}}).catch(function(){if(tok!==nmTok)return;nmBusy=0;nmStatus('Cannot reach the server. Check your internet.',false);$('nmwrap').hidden=!(AUTH||GUEST);profUi()})},350)}

/* ---- Sync between phones (Supabase) ---- */
var seenIds={},maxId=0,synced=false,firstPull=true,lastIn='',lastTm=false,lastSeen=-1;
try{lastSeen=parseInt(localStorage.getItem('pn_last')||'-1',10)}catch(e){}if(isNaN(lastSeen))lastSeen=-1;
$('who').value='Everyone';
function isMe(n){return !!uname&&String(n).toLowerCase()===uname.toLowerCase()}
function when(t){var d=t instanceof Date?t:new Date(t);if(isNaN(d))return '';return d.toLocaleDateString([],{weekday:'short',day:'numeric',month:'short',year:d.getFullYear()!==new Date().getFullYear()?'numeric':undefined})+' \u00B7 '+d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}
function pcol(k){var p=['#e63946','#4aa3ff','#2fc58a','#9b6bff','#ff8a3d','#25c2b5','#ff6fae'],h=0;for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;return p[Math.abs(h)%p.length]}
function addWho(n){var sel=$('whoList');if(!n||isMe(n))return;for(var i=0;i<sel.options.length;i++)if(sel.options[i].value.toLowerCase()===String(n).toLowerCase())return;var o=document.createElement('option');o.value=o.textContent=n;sel.appendChild(o)}
function ingest(r,o){o=o||{};var id=r.id;if(seenIds[id])return false;seenIds[id]=1;
 if(id>maxId){maxId=id;try{localStorage.setItem('pn_last',String(id))}catch(e){}}
 var mine=!!o.mine||isMe(r.from_name),to=r.to_name||'Everyone';
 if(!mine&&to!=='Everyone'&&!isMe(to))return false;
 if(!ST[r.style])return false;var c=r.coins|0;var PX=parse(r.body);if(PX.rx){addReact(PX.rx,r.from_name);return true}
 if(mine)sentUp(id,to,r.body,r.style,c,r.created_at||Date.now(),!!r.opened_at);
 if(!stats[r.from_name])stats[r.from_name]={n:0,p:0};stats[r.from_name].n++;stats[r.from_name].p+=c;
 if(!mine){addWho(r.from_name);if(!o.hist){lastIn=r.from_name;lastTm=!!parse(r.body).tm;noteQ(r)}}else if(to!=='Everyone')addWho(to);
 var dm=!mine&&to!=='Everyone',old=!!o.hist&&(lastSeen<0||id<=lastSeen);
 var P=parse(r.body);msgs.push({t:r.created_at?new Date(r.created_at):new Date(),id:id,rem:1,rp:P.rp,dr:P.dr,tm:P.tm,tk:P.tk,vo:P.vo,ux:P.ux,ex:P.ex,dm:dm,out:mine&&to!=='Everyone',opened:!!r.opened_at,from:r.from_name,mine:mine,to:isMe(to)?'You':to,text:xTxt(P,mine),raw:P.text,st:r.style,c:c,open:false,seen:mine||(dm?!!r.opened_at:old),fresh:mine&&!o.hist,col:r.col||''});
 return true}
function checkReceipts(){var ids=msgs.filter(function(m){return m.out&&!m.opened}).map(function(m){return m.id});if(!ids.length)return Promise.resolve();
 return sb('rpc/pn_receipts',{p_dev:DEV,p_ids:ids.slice(-100)}).then(function(rows){var who='';
  (rows||[]).forEach(function(r){msgs.forEach(function(m){if(m.id===r.id&&!m.opened){m.opened=true;who=r.to_name;sentUp(m.id,r.to_name,'','',0,Date.now(),true);void 0}})});
  if(who){renderAll();beep('pop');toast('\uD83C\uDF88 '+who+' popped your note!');confetti(innerWidth/2,innerHeight/3,70)}}).catch(function(){})}
var gap=3000,loopT=0;
function pull(){if((document.hidden&&!notifOn())||!uname)return Promise.resolve(0);
 return sb('rpc/pn_inbox',{p_dev:DEV,p_after:firstPull?0:maxId}).then(function(rows){var n=0;rows=rows||[];
  if(firstPull){firstPull=false;rows.forEach(function(r){ingest(r,{hist:true})});renderAll()}
  else{rows.forEach(function(r){if(ingest(r,{}))n++});if(n){renderAll();if(lastIn){beep('pop');toast(lastTm?'🕒 '+lastIn+' sent you the time':'New message from '+lastIn);lastIn=''}}}
  return checkReceipts().then(function(){return n})}).catch(function(){return -1})}
function loop(){clearTimeout(loopT);loopT=setTimeout(function(){pull().then(function(n){gap=n>0?3000:Math.min(gap*1.5,20000);loop()})},gap+Math.random()*800)}
function bump(){gap=3000;loop()}
function startSync(){if(synced)return;synced=true;loadContacts();try{regEmail()}catch(e){}try{loadFriends()}catch(e){}pull().then(loop);document.addEventListener('visibilitychange',function(){if(!document.hidden)bump()})}
function gUi(){$('gate').hidden=!!(AUTH||GUEST);profUi()}
var GAMES={stride:{src:'game.html',name:'Stride',ico:'🌴',d:'Run, jump and grab coins',hint:'Run, jump and grab coins. Coins are your points: spend them on notes in Chat or on new runners in the shop. They are hard to earn, so spend wisely.'},ink:{src:'ink.html',name:'Ink Ball',ico:'🖊️',d:'Draw lines to keep the ball rolling',hint:'Touch and drag to draw lines under the ball so it never falls. Catch ink dots to refill your ink and grab coins on the way. Watch out for the red blots, and grab blue gems for bonus coins. Tap 🕹️ to switch games.'}};
var curG='stride';try{curG=localStorage.getItem('pn_game')||'stride'}catch(e){}if(!GAMES[curG])curG='stride';
function loadGame(){var g=GAMES[curG];if(gf.getAttribute('src')!==g.src)gf.src=g.src;var h=$('ghint');if(h)h.textContent=g.hint}
var gp=document.createElement('div');gp.id='gpick';gp.hidden=true;gp.setAttribute('style','position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 58px);z-index:60;width:min(300px,calc(100vw - 20px));padding:10px;border-radius:16px;background:var(--p-panel,#fff);color:var(--p-text,#111);box-shadow:0 10px 30px rgba(0,0,0,.35)');
function gpBuild(){gp.innerHTML='<b style="display:block;margin:2px 4px 8px">Choose a game</b>'+Object.keys(GAMES).map(function(k){var g=GAMES[k];return '<button type="button" data-g="'+k+'" style="display:flex;align-items:center;gap:10px;width:100%;margin:0 0 6px;padding:10px;border-radius:12px;border:2px solid '+(k===curG?'var(--p-accent,#f60)':'transparent')+';background:var(--p-card,rgba(0,0,0,.06));color:inherit;font:inherit;text-align:left;cursor:pointer"><span style="font-size:1.6rem">'+g.ico+'</span><span><b>'+g.name+'</b><br><small>'+g.d+'</small></span></button>'}).join('')}
gp.onclick=function(e){var b=e.target.closest('button[data-g]');if(!b)return;var k=b.dataset.g;gp.hidden=true;if(k===curG)return;curG=k;try{localStorage.setItem('pn_game',k)}catch(x){}tab(1);loadGame();toast(GAMES[k].name)};
$('gm').onclick=function(e){e.stopPropagation();pauseGame();gpBuild();gp.hidden=!gp.hidden};
document.addEventListener('click',function(e){if(!e.target.closest('#gpick'))gp.hidden=true});
document.body.appendChild(gp);
$('gstart').onclick=function(){if(uname)profUi()};
function signOut(){if(!confirm('Sign out on this phone?'))return;sb('rpc/pn_signout',{p_dev:DEV}).catch(function(){}).then(function(){try{pushOff()}catch(e){}clearAuth();noName();try{localStorage.removeItem('pn_name');localStorage.removeItem('pn_guest')}catch(e){}location.reload()})}
$('psignout').onclick=function(){if(AUTH)signOut();else{try{localStorage.removeItem('pn_guest')}catch(e){}$('gbtn').onclick()}};
$('gbtn').onclick=function(){location.href=SB+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(APP)};
function linkAcct(){if(!AUTH)return;sb('rpc/pn_link',{p_dev:DEV}).then(function(n){if(n){$('nm').value=n;$('gnm').value=n;checkName(n);uname=n;toast('Welcome back, '+n)}}).catch(function(){}).then(function(){linkDone=true;profUi()})}
var saved=uname;$('nm').value=saved;$('gnm').value=saved;checkName(saved);gUi();linkAcct();$('gnm').oninput=function(){$('nm').value=this.value;checkName(this.value)};
$('nm').oninput=function(){checkName(this.value)};
var gf=$('game');
var THEMES=['nature','midnight','sunset','ocean','neon','candy','lemon'],TN={nature:'Nature',midnight:'Midnight',sunset:'Sunset',ocean:'Ocean',neon:'Neon',candy:'Candy',lemon:'Lemon'},curT='nature';
try{curT=localStorage.getItem('pn_theme')||'nature'}catch(e){}if(THEMES.indexOf(curT)<0)curT='nature';
function sendTheme(){var cs=getComputedStyle(document.documentElement),v={},m={'--t-bg':'--p-bg','--t-panel':'--p-panel','--t-card':'--p-card','--t-text':'--p-text','--t-muted':'--p-muted','--t-accent':'--p-accent','--t-accent2':'--p-accent2','--t-ink':'--p-ink'};for(var k in m)v[k]=cs.getPropertyValue(m[k]).trim();toGame({t:'theme',vars:v,dark:cs.getPropertyValue('--isdark').trim()==='1'})}
function applyTheme(n){curT=n;document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('pn_theme',n)}catch(e){}sendTheme()}
document.documentElement.setAttribute('data-theme',curT);
gf.onload=function(){sendTheme()};
var TC={nature:['#8996b0','#d99fb0'],midnight:['#0d1b4c','#00e5ff'],sunset:['#ff6a00','#ffd23f'],ocean:['#0096c7','#ffd60a'],neon:['#12002b','#39ff14'],candy:['#ff4f9a','#ffe14d'],lemon:['#ffe100','#ff3b30']};
var tp=document.createElement('div');tp.id='thpick';tp.hidden=true;document.body.appendChild(tp);
var TL={sunset:60,ocean:80,candy:100,neon:150,lemon:200},TU=[];try{TU=JSON.parse(localStorage.getItem('pn_thu')||'[]')||[]}catch(e){}
if(TU.indexOf(curT)<0){TU.push(curT);try{localStorage.setItem('pn_thu',JSON.stringify(TU))}catch(e){}}
function tLocked(n){return !!TL[n]&&TU.indexOf(n)<0}
function tpBuild(){tp.innerHTML='<b>Pick a theme</b><small>Unlock with coins · you have '+pts+' 🪙</small><div>'+THEMES.map(function(n){var q=TC[n]||['#888','#fff'];return '<button type="button" data-t="'+n+'" class="'+(n===curT?'on':'')+(tLocked(n)?' lk':'')+'"><i style="background:linear-gradient(135deg,'+q[0]+' 50%,'+q[1]+' 50%)"></i><span>'+TN[n]+(tLocked(n)?'<em>🔒 '+TL[n]+'</em>':'')+'</span></button>'}).join('')+'</div>'}
tp.onclick=function(e){var b=e.target.closest('button[data-t]');if(!b)return;var n=b.dataset.t;
 if(tLocked(n)){var cc=TL[n];if(pts<cc){toast('Need '+cc+' coins to unlock '+TN[n]+'. Run to earn more');return}pts-=cc;wal(true);toGame({t:'set',v:pts});TU.push(n);try{localStorage.setItem('pn_thu',JSON.stringify(TU))}catch(e2){}toast(TN[n]+' unlocked · −'+cc+' coins');confetti(innerWidth/2,innerHeight/3,80)}
 else toast(TN[n]+' theme');
 applyTheme(n);tpBuild()};
$('thm').onclick=function(e){e.stopPropagation();tpBuild();tp.hidden=!tp.hidden};
document.addEventListener('click',function(e){if(!e.target.closest('#thpick'))tp.hidden=true});
try{if(!localStorage.getItem('pn_tip'))setTimeout(function(){if(!$('gate').hidden||$('tip'))return;var t=document.createElement('div');t.id='tip';t.innerHTML='<span>💡 Tap <b>🎨</b> to pick a theme and <b>✏️</b> to change your name</span><button type="button">Got it</button>';t.querySelector('button').onclick=function(){t.remove();try{localStorage.setItem('pn_tip','1')}catch(e){}};document.body.appendChild(t)},2500)}catch(e){}

function toGame(m){try{gf.contentWindow.postMessage(m,'*')}catch(e){}}
function pauseGame(){toGame({t:'pause'})}
window.addEventListener('message',function(e){if(e.source!==gf.contentWindow)return;var d=e.data||{};if(d.t==='w'){pts=d.v|0;wal(false)}else if(d.t==='coin'&&curG==='ink'){var n=Math.max(0,Math.min(5,d.v|0));if(n){pts+=n;wal(true)}}});
if(AUTH||GUEST)loadGame();

/* ---- Chat ---- */
function styleBtns(){$('styles').innerHTML='';Object.keys(ST).forEach(function(k){var b=document.createElement('button');b.className=k===style?'on':'';b.style.borderColor=SC[k];b.innerHTML='<span style="font-size:1.25rem;line-height:1.1">'+ST[k][0]+'</span><small style="font-size:.7rem;font-weight:800">'+ST[k][2]+'</small>';b.title=ST[k][1];b.setAttribute('aria-label',ST[k][1]+' effect, '+ST[k][2]+' coins');if(k==='nova')b.classList.add('rarebtn');b.onclick=function(){style=k;styleBtns();costUi()};$('styles').appendChild(b)})}
function flip(box,sel,key,build){
 var old={};box.querySelectorAll(sel).forEach(function(e){old[e.dataset.k]=e.getBoundingClientRect().top});
 build();
 box.querySelectorAll(sel).forEach(function(e){var o=old[e.dataset.k];if(o==null)return;var dy=o-e.getBoundingClientRect().top;if(dy){e.style.transform='translateY('+dy+'px)';e.style.transition='none';requestAnimationFrame(function(){requestAnimationFrame(function(){e.style.transition='transform .55s cubic-bezier(.3,1.4,.5,1)';e.style.transform=''})})}})}
function rank(){
 flip($('rank'),'.rk','k',function(){
  var box=$('rank');box.innerHTML='';
  Object.keys(stats).sort(function(a,b){return stats[b].n-stats[a].n||stats[b].p-stats[a].p}).forEach(function(k,i){
   var d=document.createElement('div');d.className='rk'+(k==='You'||isMe(k)?' me':'');d.dataset.k=k;d.style.borderLeft='8px solid '+(PC[k]||pcol(k));
   d.innerHTML='<span class="n">'+(i==0&&stats[k].n?'👑':(i+1))+'</span><b>'+(k==='You'&&uname?uname:k)+'</b><span class="badge">'+stats[k].n+(stats[k].n==1?' note · ':' notes · ')+stats[k].p+' coins</span>';box.appendChild(d)})})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var CARD={pop:'#ff9a8b',poke:'#ffd45e',secret:'#c3c9d6',plane:'#8ec9ff',boom:'#ffb066',spin:'#c7a6ff',rain:'#7fe0d4',love:'#ffa3cf',ghost:'#ddd5ff',bubble:'#b9ecff',fire:'#ffb27a',snow:'#d6eeff',party:'#ffb3dc',thunder:'#fff08a',stars:'#c9c2ff',nova:'#ffe14d'};
function feed(){
 var box=$('list');box.innerHTML='';
 var un=msgs.filter(function(m){return !m.mine&&!m.seen}).length,ib=$('ibadge');ib.textContent=un;ib.hidden=!un;
 var order=Object.keys(stats).sort(function(a,b){return stats[b].p-stats[a].p||(a<b?-1:1)});
 thMs
