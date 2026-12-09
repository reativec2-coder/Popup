(function(){
var $=function(i){return document.getElementById(i)};
try{if(localStorage.getItem('pn_srv')!=='2'){localStorage.removeItem('pn_last');localStorage.removeItem('pn_sent');localStorage.setItem('pn_srv','2')}}catch(e){}
var pts=0,msgs=[],nid=1000000000,style='pop',hue='',RM=matchMedia('(prefers-reduced-motion: reduce)').matches;var SC={pop:'#e63946',poke:'#f5b82e',secret:'#8d93a8',plane:'#4aa3ff',boom:'#ff8a3d',spin:'#9b6bff',rain:'#25c2b5',love:'#ff6fae',ghost:'#b9a7ff',bubble:'#5fd3ff',fire:'#ff5a1f',snow:'#9fd8ff',party:'#ff4fa3',thunder:'#ffd60a',stars:'#7c6bff',cat:'#ff9ecb',sakura:'#ff8fb8',skull:'#6b6f80',money:'#2fc58a',ufo:'#7cfc00',disco:'#d946ef',dragon:'#e11d48',galaxy:'#4f46e5',coffee:'#a0673a',cupcake:'#ff7eb6',sun:'#ffb400',popcorn:'#f2c14e',music:'#7c5cff',flower:'#f59e0b',kiss:'#e11d74',fish:'#06b6d4',butterfly:'#6366f1',heartbreak:'#b91c1c',camera:'#94a3b8',ninja:'#374151',frost:'#38bdf8',lucky:'#16a34a',circus:'#ef4444',moon:'#818cf8',gift:'#f43f5e',robot:'#64748b',pirate:'#1f2937',guitar:'#dc2626',magic:'#a855f7',bat:'#4c1d95',rocket:'#f97316',dino:'#15803d',santa:'#dc2626',wave:'#0284c7',tornado:'#6b7280',fireworks:'#f43f5e',meteor:'#ea580c',unicorn:'#ec4899',volcano:'#dc2626',trophy:'#eab308',diamond:'#06b6d4',blackhole:'#111827',royal:'#d4a017',nova:'#ffe14d'},PC={You:'#f5b82e',Mia:'#e63946',Dev:'#4aa3ff',Sam:'#2fc58a'};
var ST={pop:['🎈','Pop',15],poke:['👉','Poke',24],secret:['🤫','Secret',30],plane:['✈️','Plane',36],boom:['💣','Boom',45],spin:['🌀','Spin',27],rain:['🌈','Rain',42],love:['❤️','Love',18],ghost:['👻','Ghost',33],bubble:['🫧','Bubbles',21],fire:['🔥','Fire',39],snow:['❄️','Snow',39],party:['🎉','Party',48],thunder:['⚡','Thunder',51],stars:['🌠','Stars',57],cat:['🐱','Paws',24],sakura:['🌸','Blossom',30],skull:['💀','Spooky',45],money:['💰','Cash Rain',54],ufo:['🛸','UFO',60],disco:['🪩','Disco',66],dragon:['🐉','Dragon',72],galaxy:['🌌','Galaxy',78],coffee:['☕','Coffee',18],cupcake:['🧁','Sweet',22],sun:['☀️','Sunshine',21],popcorn:['🍿','Popcorn',28],music:['🎵','Melody',26],flower:['🌻','Bloom',24],kiss:['💋','Kiss',31],fish:['🐟','Splash',30],butterfly:['🦋','Flutter',33],heartbreak:['💔','Heartbreak',34],camera:['📸','Paparazzi',29],ninja:['🥷','Ninja',35],frost:['🧊','Frost',36],lucky:['🍀','Lucky',37],circus:['🤡','Circus',38],moon:['🌙','Moonlight',39],gift:['🎁','Surprise',40],robot:['🤖','Robot',42],pirate:['🏴‍☠️','Pirate',44],guitar:['🎸','Rock On',46],magic:['🪄','Magic',48],bat:['🦇','Vampire',49],rocket:['🚀','Rocket',51],dino:['🦖','Dino',53],santa:['🎅','Holiday',55],wave:['🌊','Tsunami',57],tornado:['🌪️','Twister',61],fireworks:['🎆','Fireworks',62],meteor:['☄️','Meteor',63],unicorn:['🦄','Unicorn',68],volcano:['🌋','Volcano',69],trophy:['🏆','Champion',75],diamond:['💎','Diamond',81],blackhole:['🕳️','Black Hole',84],royal:['👑','Royal',90],nova:['🌟','RARE Supernova',99]};
var stats={},HITS=[];
try{pts=parseInt(localStorage.getItem('stride-wallet')||'0',10)||0}catch(e){}
function save(){try{localStorage.setItem('stride-wallet',String(pts))}catch(e){}}
function wal(b){$('wallet').textContent=pts+' 🪙';if(b){$('wallet').classList.add('bump');setTimeout(function(){$('wallet').classList.remove('bump')},200)}save();if(window.WL)WL.dirty()}
function toast(t){var e=$('toast');e.style.background='';e.style.color='';e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2200)}
function confetti(x,y,n){n=n||60;var c=['#f5b82e','#e63946','#2fc58a','#4aa3ff','#ffffff','#ff8a3d'];for(var i=0;i<n;i++){var d=document.createElement('div'),s=6+Math.random()*8;d.className='conf';d.style.cssText='left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+(i%3?s:s*.5)+'px;border-radius:'+(i%2?'50%':'2px')+';background:'+c[i%6]+';animation-duration:'+(1.1+Math.random()*.8)+'s';var a=Math.random()*6.28,r=120+Math.random()*260;d.style.setProperty('--x',Math.cos(a)*r+'px');d.style.setProperty('--y',(Math.sin(a)*r+120)+'px');document.body.appendChild(d);setTimeout(function(q){q.remove()},2000,d)}}
function tab(n){['1','2','3'].forEach(function(k){var v=$('v'+k),t=$('t'+k);if(v)v.classList.toggle('on',k==n);if(t)t.classList.toggle('on',k==n)});if(n==3){pauseGame();var fc=$('fc');if(fc&&!fc.getAttribute('src'))fc.src='feelcraft.html'}if(n==2){pauseGame();if(!uname)sub('write');else if(!tab.k){tab.k=1;curTh=null;sub('inbox')}else renderAll()}}
[1,2,3].forEach(function(n){var b=$('t'+n);if(b)b.onclick=function(){tab(n)}});

/* ---- Run (Stride) ---- */
var uname='';try{uname=localStorage.getItem('pn_name')||''}catch(e){}
var DEV='';try{DEV=localStorage.getItem('pn_dev')||''}catch(e){}if(!DEV){DEV='d'+(window.crypto&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(16))).map(function(b){return ('0'+b.toString(16)).slice(-2)}).join(''):Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,10));try{localStorage.setItem('pn_dev',DEV)}catch(e){}}
var RES={mia:1,dev:1,sam:1,everyone:1,you:1};
var SB='https://sefrklybvzeubcojnbec.supabase.co',KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNlZnJrbHlidnpldWJjb2puYmVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NzQyNDMsImV4cCI6MjExMTQ1MDI0M30.xmHJfTRc8YtKAfoGnQWVeMYwgxJ3FV9cM4yVzVzgTWs';
var GUEST=false;try{GUEST=localStorage.getItem('pn_guest')==='1'&&!localStorage.getItem('pn_auth')}catch(e){}
var AUTH=null,APP=location.origin+location.pathname.replace(/index\.html$/,'');try{AUTH=JSON.parse(localStorage.getItem('pn_auth')||'null')}catch(e){}
function jwt(t){try{return JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch(e){return {}}}
function setAuth(at,rt,ex){GUEST=false;try{localStorage.removeItem('pn_guest')}catch(e){}var p=jwt(at);AUTH={at:at,rt:rt,exp:Date.now()+(+ex||3600)*1000,email:p.email||''};try{localStorage.setItem('pn_auth',JSON.stringify(AUTH))}catch(e){}}
function clearAuth(){AUTH=null;try{localStorage.removeItem('pn_auth')}catch(e){}}
(function(){var h=location.hash;if(h.indexOf('access_token=')>=0){var q={};h.slice(1).split('&').forEach(function(x){var i=x.indexOf('=');q[x.slice(0,i)]=decodeURIComponent(x.slice(i+1))});if(q.access_token)setAuth(q.access_token,q.refresh_token,q.expires_in);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}})();
function tok(){if(!AUTH)return Promise.resolve(KEY);if(AUTH.exp>Date.now()+60000)return Promise.resolve(AUTH.at);
 return fetch(SB+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:AUTH.rt})}).then(function(r){return r.ok?r.json():Promise.reject(r.status)}).then(function(j){setAuth(j.access_token,j.refresh_token,j.expires_in);return AUTH.at}).catch(function(e){if(e===400||e===401){clearAuth();gUi()}return KEY})}
function errToast(t){toast('\u26A0\uFE0F '+t);var e=$('toast');e.style.background='#b3261e';e.style.color='#fff';clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},4200)}
function sendMsg(err,to){var s=String(err||'');
 if(/no such person/i.test(s))return 'No one is called \u201C'+String(to||'').slice(0,12)+'\u201D. Check the spelling';
 if(/slow down/i.test(s))return 'Slow down a little, then try again';
 if(/not enough coins/i.test(s)){if(window.WL)WL.pull();return 'Not enough coins yet. Run to earn more'}
 return sendErr(s)}
function sendErr(e){e=String(e||'').replace(/^\s*Error:\s*/,'');var m=e;try{var j=JSON.parse(e);m=j.message||j.msg||j.error_description||j.hint||e}catch(x){}
 if(/failed to fetch|networkerror|load failed|network request failed/i.test(m))return 'Could not reach the server. Check your internet and try again';
 if(/jwt|expired|unauthor|not authenticated|permission denied/i.test(m))return 'Your sign-in expired. Sign out and sign in again';
 m=m.replace(/\s+/g,' ').slice(0,160);if(/pgrst|violat|function|column|relation|syntax|http \d|[{<]/i.test(e+' '+m)){try{console.warn('send error:',m)}catch(x){}return 'Something went wrong on our side. Any coins taken were returned. Please try again'}return m?'Could not send: '+m:'Could not send. Please try again'}
function sb(path,body){return tok().then(function(t){return fetch(SB+'/rest/v1/'+path,{method:body?'POST':'GET',headers:{'apikey':KEY,'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(t||('http '+r.status))});return r.json()})}
function nmStatus(t,ok){var e=$('nmst');e.textContent=t;e.style.color='';e.className='hint '+(ok?'nmok':'nmbad');var g=$('gnst');if(g){g.textContent=t;g.className=ok?'nmok':'nmbad'}var b=$('gstart');if(b)b.disabled=!(ok&&t.charAt(0)==='\u2714')}
function noName(){if(editNm&&oldNm){uname=oldNm;try{localStorage.setItem('pn_name',oldNm)}catch(e){}clearTimeout(hideT);profUi();return}uname='';try{localStorage.removeItem('pn_name')}catch(e){}clearTimeout(hideT);profUi()}
var hideT=0,editNm=false,oldNm='',nmBusy=0,linkDone=false;
function profUi(){var has=!!uname,p=$('prof');p.hidden=!has;$('nmwrap').hidden=(has&&!editNm)||!(AUTH||GUEST);if(has){$('pname').textContent=uname;$('pmail').textContent=AUTH?(AUTH.email||''):'Guest · name saved on this phone only';$('psignout').textContent=AUTH?'Sign out':'Save with Google'}nUi()}
function nUi(){var g=$('ngate');if(!g)return;var show=!!((AUTH||GUEST)&&!uname&&linkDone&&!nmBusy);if(show&&g.hidden)setTimeout(function(){try{$('gnm').focus()}catch(e){}},80);g.hidden=!show}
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
 if(/^\u{1F381} /u.test(String(r.body||''))){var gO=!!o.hist&&(lastSeen<0||id<=lastSeen);if(!mine&&!gO&&window.PCGifts&&PCGifts.received){try{PCGifts.received(r.body,r.from_name)}catch(e){}}return true}if(!ST[r.style])return false;var c=r.coins|0;var PX=parse(r.body);if(PX.rx){addReact(PX.rx,r.from_name);return true}
 if(mine)sentUp(id,to,r.body,r.style,c,r.created_at||Date.now(),!!r.opened_at);
 if(!stats[r.from_name])stats[r.from_name]={n:0,p:0};stats[r.from_name].n++;stats[r.from_name].p+=c;
 if(!mine){addWho(r.from_name);if(!o.hist){lastIn=r.from_name;lastTm=!!parse(r.body).tm;noteQ(r)}}else if(to!=='Everyone')addWho(to);
 var dm=!mine&&to!=='Everyone',old=!!o.hist&&(lastSeen<0||id<=lastSeen);
 if(ITEMS[r.style]&&dm&&r.opened_at)return true;
 var P=parse(r.body);msgs.push({t:r.created_at?new Date(r.created_at):new Date(),id:id,rem:1,rp:P.rp,dr:P.dr,tm:P.tm,tk:P.tk,vo:P.vo,im:P.im,ux:P.ux,ex:P.ex,dm:dm,out:mine&&to!=='Everyone',opened:!!r.opened_at,from:r.from_name,mine:mine,to:isMe(to)?'You':to,text:xTxt(P,mine),raw:P.text,st:r.style,c:c,open:false,seen:mine||(dm?!!r.opened_at:old),fresh:mine&&!o.hist,col:r.col||''});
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
var GAMES={stride:{src:'game.html',name:'Stride',ico:'🌴',d:'Run, jump and grab coins',hint:'Run, jump and grab coins. Coins are your points: spend them on notes in Chat or on new runners in the shop. They are hard to earn, so spend wisely.'},ink:{src:'ink.html',name:'Ink Ball',ico:'🖊️',d:'Draw lines to keep the ball rolling',hint:'Touch and drag to draw lines under the ball so it never falls. Catch ink dots to refill your ink and grab coins on the way. Watch out for the red blots, and grab blue gems for bonus coins. Tap 🕹️ to switch games.'},fall:{src:'freefall.html',name:'Free Fall',ico:'🍂',d:'Draw vines to steer a falling seed',hint:'Draw vines under the falling seed to steer it past the hazards. Catch the coins on the way down: every coin goes straight into your wallet. Grab shields, slow-mo and ink refills. Tap 🕹️ to switch games.'},bits:{src:'inkbits.html',name:'Inkbits',ico:'🔢',d:'Tap digits to clear every 1',hint:'Tap a digit and it flips along with the four digits touching it. Clear every 1 before you run out of taps. Fewer taps earn more stars, and every level you clear pays coins into your wallet. Hints and retries pay less. Tap 🕹️ to switch games.'},rust:{src:'rustflow.html',name:'Rust & Flow',ico:'🔧',d:'Rotate pipes to connect the flow',hint:'Rotate the pipes so the water flows from start to finish. Every new level you clear pays coins into your wallet, and later levels pay more. Tap 🕹️ to switch games.'}};
var curG='stride';try{curG=localStorage.getItem('pn_game')||'stride'}catch(e){}if(!GAMES[curG])curG='stride';
function loadGame(){var g=GAMES[curG];if(gf.getAttribute('src')!==g.src)gf.src=g.src;var h=$('ghint');if(h)h.textContent=g.hint}
var gp=document.createElement('div');gp.id='gpick';gp.hidden=true;gp.setAttribute('style','position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 58px);z-index:60;width:min(300px,calc(100vw - 20px));padding:10px;border-radius:16px;background:var(--p-panel,#fff);color:var(--p-text,#111);box-shadow:0 10px 30px rgba(0,0,0,.35)');
function gpBuild(){gp.innerHTML='<b style="display:block;margin:2px 4px 8px">Choose a game</b>'+Object.keys(GAMES).map(function(k){var g=GAMES[k];return '<button type="button" data-g="'+k+'" style="display:flex;align-items:center;gap:10px;width:100%;margin:0 0 6px;padding:10px;border-radius:12px;border:2px solid '+(k===curG?'var(--p-accent,#f60)':'transparent')+';background:var(--p-card,rgba(0,0,0,.06));color:inherit;font:inherit;text-align:left;cursor:pointer"><span style="font-size:1.6rem">'+g.ico+'</span><span><b>'+g.name+'</b><br><small>'+g.d+'</small></span></button>'}).join('')}
gp.onclick=function(e){var b=e.target.closest('button[data-g]');if(!b)return;var k=b.dataset.g;gp.hidden=true;if(k===curG)return;curG=k;try{localStorage.setItem('pn_game',k)}catch(x){}tab(1);loadGame();toast(GAMES[k].name)};
$('gm').onclick=function(e){e.stopPropagation();pauseGame();gpBuild();gp.hidden=!gp.hidden};
document.addEventListener('click',function(e){if(!e.target.closest('#gpick'))gp.hidden=true});
document.body.appendChild(gp);
/* Cards tab: Feelcraft sends a tiny JPEG; it waits in Write so you pick who gets it, then tap Send card */
var CARD=null;
function cardUi(){var bar=$('cardbar');if(!CARD){if(bar)bar.remove();return}
 if(!bar){bar=document.createElement('div');bar.id='cardbar';bar.setAttribute('style','display:flex;align-items:center;gap:10px;margin:8px 0;padding:10px;border-radius:14px;background:var(--p-card,rgba(0,0,0,.08))');var host=$('who').closest('.row');host.parentNode.insertBefore(bar,host.nextSibling)}
 var c=8+ST[style][2];bar.innerHTML='<img alt="Card" style="height:72px;border-radius:8px" src="data:image/jpeg;base64,'+CARD+'"><button type="button" id="cardgo" class="cta" style="flex:1;margin:0">Send card \u00B7 '+c+' \uD83E\uDE99</button><button type="button" id="cardx" aria-label="Remove card" style="border:0;background:transparent;color:inherit;font-size:20px">\u2715</button>';
 $('cardx').onclick=function(){CARD=null;cardUi()};
 $('cardgo').onclick=function(){if(!uname){toast('Pick a free name first');return}var c2=8+ST[style][2];if(pts<c2){toast('Need '+c2+' coins to send a card. Run to earn more');return}
  sendBody({body:(replyTo?'[[r:'+replyTo.id+']]':'')+'[[i:'+CARD+']]',c:c2,sty:style,btn:$('cardgo'),done:function(){CARD=null;cardUi()}})}}
window.addEventListener('message',function(e){var f=$('fc');if(!f||e.source!==f.contentWindow)return;var d=e.data||{};if(d.t!=='fc-card'||!/^[A-Za-z0-9+\/=]{50,12000}$/.test(d.d||''))return;
 CARD=d.d;tab(2);sub('write');cardUi();toast('Pick who gets it, then tap Send card')});
$('gstart').onclick=function(){if(uname)profUi()};
function signOut(){if(!confirm('Sign out on this phone?'))return;sb('rpc/pn_signout',{p_dev:DEV}).catch(function(){}).then(function(){try{pushOff()}catch(e){}clearAuth();noName();try{localStorage.removeItem('pn_name');localStorage.removeItem('pn_guest')}catch(e){}location.reload()})}
$('psignout').onclick=function(){if(AUTH)signOut();else{try{localStorage.removeItem('pn_guest')}catch(e){}$('gbtn').onclick()}};
$('gbtn').onclick=function(){location.href=SB+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(APP)};var gg=$('gguest');if(gg)gg.onclick=function(){try{localStorage.setItem('pn_guest','1')}catch(e){}location.reload()};
function linkAcct(){if(!AUTH){linkDone=true;profUi();return}sb('rpc/pn_link',{p_dev:DEV}).then(function(n){if(n){$('nm').value=n;$('gnm').value=n;checkName(n);uname=n;toast('Welcome back, '+n)}}).catch(function(){}).then(function(){linkDone=true;profUi()})}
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
window.addEventListener('message',function(e){if(e.source!==gf.contentWindow)return;var d=e.data||{};if(d.t==='w'){var pv=pts;pts=d.v|0;wal(false);if(pts>pv&&window.gdcAdd)gdcAdd(Math.min(60,pts-pv))}else if(d.t==='coin'&&(curG==='ink'||curG==='fall'||curG==='rust'||curG==='bits')){var n=Math.max(0,Math.min(curG==='rust'?300:(curG==='bits'?40:5),d.v|0));if(n){pts+=n;wal(true);if(window.gdcAdd)gdcAdd(n)}}});
if(AUTH||GUEST)loadGame();

/* ---- Chat ---- */
var styleTab='all';
function stTabs(){var t=$('stabs'),host=$('styles');if(!host)return;if(!t){t=document.createElement('div');t.id='stabs';t.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0 6px';host.parentNode.insertBefore(t,host)}
 t.innerHTML='';[['all','\u2728 All effects'],['food','\uD83C\uDF7D\uFE0F Food']].forEach(function(x){var b=document.createElement('button'),on=styleTab===x[0];b.type='button';b.className='drawbtn';b.textContent=x[1];b.style.cssText='width:auto;flex:1;margin:0;font-weight:800;opacity:'+(on?1:.65)+';border-style:'+(on?'solid':'dashed');b.setAttribute('aria-pressed',on?'true':'false');b.onclick=function(){styleTab=x[0];styleBtns()};t.appendChild(b)});
 if(styleTab==='food'){var h=document.createElement('div');h.style.cssText='flex-basis:100%;font-size:12px;font-weight:700;opacity:.85';h.textContent='Send a food to one friend: it adds \u2B50 PlayChat score to them. Pick a name in \u201CTo\u201D first.';t.appendChild(h);evBanner(t)}}
function styleBtns(){var host=$('styles');host.innerHTML='';stTabs();var food=styleTab==='food',keys=Object.keys(ST);
 if(food){keys=keys.filter(function(k){return ITEMS[k]}).sort(function(a,b){return (evMult(b)>1)-(evMult(a)>1)||ST[a][2]-ST[b][2]});host.style.display='grid';host.style.gridTemplateColumns='repeat(3,1fr)'}else{host.style.display='';host.style.gridTemplateColumns=''}
 keys.forEach(function(k){var b=document.createElement('button');b.className=k===style?'on':'';b.style.borderColor=SC[k];
  b.innerHTML=food?'<span style="font-size:1.7rem;line-height:1.1">'+ST[k][0]+'</span><small style="font-size:.74rem;font-weight:800;line-height:1.2">'+ST[k][1]+'</small><small style="font-size:.68rem;font-weight:800;opacity:.9">'+ST[k][2]+' \uD83E\uDE99 \u00B7 +'+ISC(k)+' \u2B50'+(evMult(k)>1?' \u00D7'+evMult(k):'')+'</small>':'<span style="font-size:1.25rem;line-height:1.1">'+ST[k][0]+'</span><small style="font-size:.7rem;font-weight:800">'+ST[k][2]+'</small>';
  b.title=ST[k][1];b.setAttribute('aria-label',ST[k][1]+' effect, '+ST[k][2]+' coins');if(k==='nova')b.classList.add('rarebtn');b.onclick=function(){style=k;styleBtns();costUi()};host.appendChild(b)})}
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
var CARDCOL={pop:'#ff9a8b',poke:'#ffd45e',secret:'#c3c9d6',plane:'#8ec9ff',boom:'#ffb066',spin:'#c7a6ff',rain:'#7fe0d4',love:'#ffa3cf',ghost:'#ddd5ff',bubble:'#b9ecff',fire:'#ffb27a',snow:'#d6eeff',party:'#ffb3dc',thunder:'#fff08a',stars:'#c9c2ff',cat:'#ffd1e3',sakura:'#ffc7dc',skull:'#c9ccd8',money:'#a7f0c8',ufo:'#c9ff8f',disco:'#f0b4ff',dragon:'#ff9aa8',galaxy:'#b8b4ff',coffee:'#e8c9a8',cupcake:'#ffd0e6',sun:'#ffe9a0',popcorn:'#fff1b8',music:'#d9ceff',flower:'#ffe3a3',kiss:'#ffb3d1',fish:'#a5f0ff',butterfly:'#c7c9ff',heartbreak:'#f4b5b5',camera:'#e2e8f0',ninja:'#c7cbd4',frost:'#d0f0ff',lucky:'#b7f0c8',circus:'#ffc2c2',moon:'#d6d9ff',gift:'#ffc9d3',robot:'#d3dae6',pirate:'#c9ced8',guitar:'#ffbdbd',magic:'#e7ccff',bat:'#cbbdf0',rocket:'#ffd1b0',dino:'#b8ecc3',santa:'#ffc4c4',wave:'#a8dcff',tornado:'#d5d8de',fireworks:'#ffc7d1',meteor:'#ffcfa8',unicorn:'#ffd0ea',volcano:'#ffbfa0',trophy:'#ffeaa0',diamond:'#c2f4ff',blackhole:'#b4bac6',royal:'#ffe9a3',nova:'#ffe14d'};
var bobN=0;
function bobCard(el){if(RM||!el.animate||bobN++>40)return;try{el.animate([{translate:'0 0'},{translate:'0 -6px'},{translate:'0 0'}],{duration:3000+Math.random()*1500,iterations:Infinity,easing:'ease-in-out',delay:-Math.random()*3000})}catch(e){}}
function feed(){
 bobN=0;var box=$('list');box.innerHTML='';
 var un=msgs.filter(function(m){return !m.mine&&!m.seen}).length,ib=$('ibadge');ib.textContent=un;ib.hidden=!un;
 var order=Object.keys(stats).sort(function(a,b){return stats[b].p-stats[a].p||(a<b?-1:1)});
 thMsgs().sort(curTh?function(a,b){return b.id-a.id}:function(a,b){return stats[b.from].p-stats[a.from].p||(a.from<b.from?-1:a.from>b.from?1:0)||b.id-a.id}).forEach(function(m){
  var d=document.createElement('div');d.className='msg'+(m.st==='nova'?' holo':'');d.dataset.id=m.id;var col=m.col||CARDCOL[m.st];d.style.borderStyle='solid';d.style.borderWidth='3px';d.style.borderColor='#000';d.style.borderRadius='16px';d.style.boxShadow='5px 5px 0 #000';if(m.st!=='nova')d.style.background=col;d.style.color='#000';
  var mine=!!m.mine,used=stats[m.from].p,top=order[0]===m.from&&used>0;
  if(!mine&&!m.seen){var nb=document.createElement('div');nb.className='msg newb';nb.dataset.id=m.id;nb.innerHTML='<div style="font-size:2.2rem">'+(m.tm?'🕒':(ITEMS[m.st]?ST[m.st][0]:'📨'))+'</div><b style="font-size:1.15rem">'+(m.tm?'Time drop from ':(ITEMS[m.st]?ST[m.st][1]+' from ':'New message from '))+esc(m.from)+'</b><div style="font-size:.85rem;margin-top:2px">'+used+' coins used · Tap to open</div><div style="font-size:.72rem;opacity:.75;margin-top:2px">'+when(m.t)+'</div>';nb.onclick=function(){if(ITEMS[m.st]){m.seen=true;if(m.dm)sb('rpc/pn_open',{p_id:m.id,p_dev:DEV}).catch(function(){});feed();itemFx(m,function(){if(m.dm){var ix=msgs.indexOf(m);if(ix>=0)msgs.splice(ix,1)}feed()});return}m.seen=true;m.fresh=true;if(m.dm)sb('rpc/pn_open',{p_id:m.id,p_dev:DEV}).catch(function(){});feed()};bobCard(nb);box.appendChild(nb);return}
  var lock=m.st==='secret'&&!mine&&!m.open;
  if(m.tm){box.appendChild(timeCard(m,mine));return}
  d.innerHTML='<div class="meta"><span>'+(top?'👑 ':'')+ST[m.st][0]+' <b>'+esc(m.from)+'</b>'+(m.to?' → '+esc(m.to):'')+'</span><span><span class="badge">'+m.c+'</span>'+(m.out?' <span class="badge" style="background:'+(m.opened?'#2fc58a':'#e5e7eb')+'">'+(m.opened?'\uD83C\uDF88 Popped':'\u23F3 Not opened')+'</span>':'')+'</span></div><div style="font-size:.72rem;opacity:.7;margin:-2px 0 6px">'+when(m.t)+'</div>'+(m.st==='nova'?'<div class="rare">RARE</div>':'')+(lock?'<div class="scr">Rub or tap to reveal the secret</div>':'<div class="rq"></div><div class="txt"></div><div class="rpl">↩ Tap to reply</div>');
  if(!lock){fillBody(d,m);d.onclick=function(ev){if(ev.target.closest('.rq'))return;setReply(m)}}
  else d.querySelector('.scr').onclick=function(ev){m.open=true;confetti(ev.clientX,ev.clientY);feed()};
  if(m.fresh){m.fresh=false;if(ITEMS[m.st]&&mine)setTimeout(function(){itemFx(m,function(){})},120);beep(m.st);setTimeout(function(){if(m.st!=='ghost'&&m.st!=='boom'){var r=d.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,m.st==='nova'?90:40)}},m.st==='plane'?900:500);playFx(m,d,mine)}
  bobCard(d);box.appendChild(d);});if(curTh&&!box.children.length)box.innerHTML='<p class="hint">No notes with '+esc(curTh)+' yet. Tap Reply to write one.</p>'}
var FX={coffee:['','',['☕','🥐','✨','💛'],16,0,0,0],cupcake:['pop','',['🧁','🍓','🍰','✨'],18,0,30,0],sun:['','#ffd60a',['☀️','🌻','✨','😎'],18,0,0,0],popcorn:['wob','',['🍿','🎬','✨'],26,0,30,0],music:['','',['🎵','🎶','🎼','✨'],22,0,0,0],flower:['','',['🌻','🌷','🌼','🌹'],24,0,0,0],kiss:['pop','#ff6fae',['💋','😘','💞','💖'],18,0,0,0],fish:['','#38bdf8',['🐟','🐠','💦','🫧'],22,1,0,0],butterfly:['plane','',['🦋','🌸','✨'],20,0,0,0],heartbreak:['ghost','#7f1d1d',['💔','🥀','😢'],16,1,0,0],camera:['wob','#ffffff',['📸','✨','⭐'],14,0,0,0],ninja:['ghost','',['🥷','💨','⭐','🌀'],18,0,0,0],frost:['ghost','#bfe9ff',['🧊','❄️','💎'],20,1,0,0],lucky:['','',['🍀','🌈','🪙','✨'],22,1,40,0],circus:['wob','',['🤡','🎪','🎈','🎉'],18,0,50,0],moon:['ghost','#1e1b4b',['🌙','⭐','✨','🌟'],22,1,0,0],gift:['pop','',['🎁','🎀','🎉','✨'],18,0,70,0],robot:['wob','#38bdf8',['🤖','⚙️','🔧','💾'],18,0,0,0],pirate:['wob','',['🏴‍☠️','⚓','💰','🦜'],18,0,0,0],guitar:['wob','#ff2d55',['🎸','🤘','🔥','🎶'],18,0,40,0],magic:['spin','',['🪄','✨','🔮','🌟'],24,0,40,0],bat:['ghost','#1a1a2e',['🦇','🌑','🩸','🕯️'],18,0,0,0],rocket:['plane','#ff8a3d',['🚀','🔥','☁️','⭐'],18,0,0,0],dino:['pop','',['🦖','🌴','🦕','🌋'],16,0,0,1],santa:['','',['🎅','🎄','❄️','🎁'],26,1,40,0],wave:['','#0ea5e9',['🌊','💧','🐚','🏄'],26,1,0,1],tornado:['spin','#6b7280',['🌪️','🍃','☁️','🐄'],22,0,0,1],fireworks:['','',['🎆','🎇','✨'],14,0,80,0],meteor:['pop','#ff5a1f',['☄️','🔥','💥','🌑'],20,1,0,1],unicorn:['plane','#ff9ad5',['🦄','🌈','⭐','💖'],24,1,60,0],volcano:['pop','#ff3b1f',['🌋','🔥','💥','🪨'],22,0,50,1],trophy:['pop','#ffd60a',['🏆','🥇','🎉','⭐'],18,1,90,0],diamond:['spin','#9ff3ff',['💎','✨','💠','🌟'],24,1,70,0],blackhole:['spin','#000000',['🕳️','🌌','⭐','☄️'],26,0,0,1],royal:['spin','#ffd60a',['👑','💎','✨','🪙'],26,1,100,0]};
/* ---- food & drink gifts: own animation + recipient name on the item; direct ones open once like a snap, then leave the chat ---- */
ST.tea=['🍵','Tea',20];ST.choc=['🍫','Chocolate',24];ST.cake=['🍰','Cake',30];ST.icecream=['🍦','Ice Cream',26];ST.biscuit=['🍪','Biscuit',18];ST.juice=['🧃','Juice',22];
SC.tea='#6aa84f';SC.choc='#6b3f2a';SC.cake='#ff8fc1';SC.icecream='#ffb3d9';SC.biscuit='#d9a066';SC.juice='#ff9f1c';
CARDCOL.tea='#d8f0c8';CARDCOL.choc='#e0bfa8';CARDCOL.cake='#ffd0e6';CARDCOL.icecream='#ffe0f0';CARDCOL.biscuit='#f3d9b1';CARDCOL.juice='#ffe2a8';
FX.tea=['','',['🍵','🍃','✨'],16,0,0,0];FX.choc=['pop','',['🍫','✨','🤎'],16,0,0,0];FX.cake=['pop','',['🍰','🎂','🎉','✨'],18,0,40,0];FX.icecream=['','',['🍦','🍨','✨','💧'],18,0,0,0];FX.biscuit=['wob','',['🍪','✨','🥛'],16,0,0,0];FX.juice=['pop','',['🧃','🍊','🥤','✨'],18,0,30,0];
var ITEMS={coffee:1,tea:1,choc:1,cake:1,icecream:1,biscuit:1,juice:1};
/* ---- more fancy food: each item's price sets the PlayChat score its receiver gets (price/8, min 1) ---- */
var NFD={sushi:['🍣','Sushi',52,'#ff7a59','#ffd9cc'],ramen:['🍜','Ramen',44,'#f59e0b','#ffe2b0'],pizza:['🍕','Pizza',36,'#ef4444','#ffd0c4'],burger:['🍔','Burger',38,'#b45309','#f5d3a1'],taco:['🌮','Taco',34,'#eab308','#fff0a8'],donut:['🍩','Donut',28,'#ec4899','#ffd0e8'],boba:['🧋','Bubble Tea',32,'#a855f7','#e8d3ff'],parfait:['🍨','Sundae',40,'#f472b6','#ffd6ea'],steak:['🥩','Steak',64,'#9f1239','#f2b8c6'],cocktail:['🍹','Cocktail',58,'#06b6d4','#bff3ff'],fondue:['🫕','Fondue',70,'#d97706','#ffe0a3'],champagne:['🍾','Champagne',76,'#ca8a04','#fff0a6'],lobster:['🦞','Lobster',88,'#dc2626','#ffc4bd'],feast:['🍽️','Golden Feast',120,'#d4a017','#ffe9a3'],croissant:['🥐','Croissant',26,'#c2832f','#f6dfb0']};
var NF={sushi:{i:'spin',d:'float',o:['🍣','🥢','🍙','🌸'],b:['🍣','🍥','🌸','✨']},ramen:{i:'rise',d:'wob',o:['🍜','🥚','🍥','🔥'],b:['🍥','🥢','✨','💨']},pizza:{i:'drop',d:'toss',o:['🍕','🧀','🍅','🌿'],b:['🧀','🍕','🍅','✨']},burger:{i:'drop',d:'pulse',o:['🍔','🍟','🥤','🥬'],b:['🍟','🍔','🥬','✨']},taco:{i:'slide',d:'wob',o:['🌮','🌶️','🥑','🍋'],b:['🌶️','🥑','🌮','✨']},donut:{i:'slide',d:'pulse',o:['🍩','🍬','🍓','☕'],b:['🍬','🍩','🌈','✨']},boba:{i:'rise',d:'float',o:['🧋','⚫','🍓','💖'],b:['⚫','🧋','💖','✨']},parfait:{i:'rise',d:'pulse',o:['🍨','🍒','🍓','✨'],b:['🍒','🍨','🍓','✨']},steak:{i:'drop',d:'shake',o:['🥩','🔥','🧂','🌿'],b:['🔥','💨','🥩','✨']},cocktail:{i:'pop',d:'wob',o:['🍹','🍋','🍒','🌴'],b:['🍋','🍒','🌴','✨']},fondue:{i:'rise',d:'float',o:['🫕','🧀','🍓','🍞'],b:['🧀','🍓','🍞','✨']},champagne:{i:'pop',d:'wob',o:['🍾','🥂','✨','🎉'],b:['🥂','🎉','🫧','✨']},lobster:{i:'slide',d:'shake',o:['🦞','💎','🍋','🧈'],b:['💎','🦞','🍋','✨']},feast:{i:'spin',d:'pulse',o:['🍽️','🍣','🥩','🦞','🍾','🍰','🍕','🍷'],b:['🍣','🥩','🦞','🍾','🍰','💎','✨']},croissant:{i:'rise',d:'float',o:['🥐','🧈','☕','✨'],b:['🥐','🧈','✨']}};
Object.keys(NFD).forEach(function(k){var d=NFD[k];ST[k]=[d[0],d[1],d[2]];SC[k]=d[3];CARDCOL[k]=d[4];ITEMS[k]=1;FX[k]=['pop',d[3],NF[k].b,18,1,d[2]>=60?60:30,d[2]>=80?1:0]});
/* PlayChat score from food items: counted once per received item id, kept per name on this phone */
/* ---- short events (device clock): on set days some foods give extra PlayChat score. Add or edit entries here. days: 0=Sun ... 6=Sat. Test any time with ?event=pizza or ?event=sweet ---- */
var EVENTS=[
 {id:'pizza',name:'Pizza Friday',e:'🍕',days:[5],foods:['pizza','burger','taco'],mult:2},
 {id:'sweet',name:'Sweet Weekend',e:'🍰',days:[6,0],foods:['cake','donut','icecream','parfait','choc','biscuit','croissant'],mult:2}
];
function evAt(t){var d=t?new Date(t):new Date();if(isNaN(d))d=new Date();
 if(!t){var q='';try{q=(location.search.match(/[?&]event=(\w+)/)||[])[1]||''}catch(e){}if(q)for(var j=0;j<EVENTS.length;j++)if(EVENTS[j].id===q)return EVENTS[j]}
 var w=d.getDay();for(var i=0;i<EVENTS.length;i++)if(EVENTS[i].days.indexOf(w)>=0)return EVENTS[i];return null}
function evMult(k,t){var v=evAt(t);return v&&v.foods.indexOf(k)>=0?v.mult:1}
function evNext(){var n=new Date();for(var i=1;i<=7;i++){var w=new Date(n.getFullYear(),n.getMonth(),n.getDate()+i,12).getDay();for(var j=0;j<EVENTS.length;j++)if(EVENTS[j].days.indexOf(w)>=0)return{ev:EVENTS[j],inDays:i}}return null}
function evFoods(v){return v.foods.map(function(f){return ST[f]?ST[f][0]:''}).join(' ')}
function evBanner(t){var v=evAt(),n=v?null:evNext(),b=document.createElement('div');
 if(!v&&!n)return;
 b.style.cssText='flex-basis:100%;border-radius:14px;padding:8px 10px;font-size:13px;font-weight:800;line-height:1.35;'+(v?'border:3px solid #000;box-shadow:3px 3px 0 #000;color:#000;background:linear-gradient(135deg,#fde047,#fb923c)':'border:2px dashed currentColor;opacity:.85');
 b.innerHTML=v?v.e+' <b>'+v.name+' is on!</b> '+evFoods(v)+' give <b>\u00D7'+v.mult+' \u2B50</b> score today':n.ev.e+' <b>'+n.ev.name+'</b> '+(n.inDays===1?'starts tomorrow':'is in '+n.inDays+' days')+': '+evFoods(n.ev)+' give \u00D7'+n.ev.mult+' \u2B50';
 t.appendChild(b)}
function evHello(){var v=evAt();if(!v)return;var key=v.id+':'+new Date().toDateString();try{if(localStorage.getItem('pc_evseen')===key)return;localStorage.setItem('pc_evseen',key)}catch(e){}
 toast(v.e+' '+v.name+' is on! '+evFoods(v)+' give \u00D7'+v.mult+' \u2B50 today')}
function ISCb(k){return ST[k]?Math.max(1,Math.round(ST[k][2]/8)):0}
function ISC(k,t){return ISCb(k)*evMult(k,t)}
function iscKey(){return 'pc_isc_'+String(uname||'').toLowerCase()}
function iscLoad(){try{var d=JSON.parse(localStorage.getItem(iscKey())||'');if(d&&d.ids)return d}catch(e){}return{ids:{},t:0}}
function iscTotal(){return iscLoad().t|0}
function iscBonus(){return iscLoad().b|0}
function iscAdd(r){var k=r.style,to=r.to_name||'Everyone';if(!ITEMS[k]||!ST[k]||isMe(r.from_name)||to==='Everyone'||!isMe(to))return 0;var d=iscLoad();if(d.ids[r.id])return 0;d.ids[r.id]=1;var s=ISC(k,r.created_at),bx=s-ISCb(k);d.t=(d.t|0)+s;d.b=(d.b|0)+bx;try{localStorage.setItem(iscKey(),JSON.stringify(d))}catch(e){}return s}
/* ---- two-way fun: answer a received food with the same food in one tap (a normal note, so the server charges it as usual) ---- */
var BACKTXT='🔁';
function sendBack(m,btn,c,close){
 if(pts<c){errToast('Need '+c+' coins to send '+ST[m.st][1]+' back. Run to earn more');return}
 var w=$('who'),cp=$('xcap'),vn=$('xvan'),a=w.value,b=cp.value,v=vn.value;w.value=m.from;cp.value='';vn.value='0';
 try{sendBody({body:BACKTXT,c:c,sty:m.st,btn:btn,done:function(){close();setTimeout(function(){cp.value=b;vn.value=v},0)}})}finally{w.value=a;cp.value=b;vn.value=v}}
function pickBack(m,close){close();$('who').value=m.from;style=m.st;styleTab='food';tab(2);sub('write');styleBtns();costUi();toast('Pick a food for '+m.from)}
function backBtn(m,close){
 if(m.mine||!m.dm||!m.from||isMe(m.from)||!ITEMS[m.st])return null;
 var c=cost(BACKTXT)+ST[m.st][2],w=document.createElement('div'),b=document.createElement('button'),o=document.createElement('button');
 w.style.cssText='margin-top:12px;display:flex;flex-direction:column;align-items:center;gap:6px;opacity:0;pointer-events:none;transition:opacity .5s';
 b.type=o.type='button';
 b.style.cssText='border:3px solid #000;border-radius:999px;padding:10px 18px;background:#fff;color:#000;box-shadow:3px 3px 0 #000;font-family:inherit;font-weight:900;font-size:15px;line-height:1.2';
 o.style.cssText='border:0;background:transparent;color:#fff;opacity:.85;text-decoration:underline;font-family:inherit;font-weight:700;font-size:12px;padding:4px 8px';
 b.textContent='\u21A9 Send '+ST[m.st][0]+' back to '+m.from+' \u00B7 '+c+' 🪙';o.textContent='Pick a different food';
 b.onclick=function(e){e.stopPropagation();sendBack(m,b,c,close)};o.onclick=function(e){e.stopPropagation();pickBack(m,close)};
 w.appendChild(b);w.appendChild(o);setTimeout(function(){w.style.opacity=1;w.style.pointerEvents='auto'},1800);return w}
function itemFx(m,done){
 var k=m.st,E=ST[k][0],ended=false,P0=ST[k][2],T=P0>=80?3:P0>=50?2:P0>=30?1:0,LOOP=RM?1:Infinity;
 var o=document.createElement('div');o.id='itemfx';
 o.style.cssText='position:fixed;inset:0;z-index:9400;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 38%,'+CARDCOL[k]+',#1b1a33 78%);overflow:hidden;touch-action:manipulation;color:#fff;font-family:inherit';
 var st=document.createElement('div');st.style.cssText='position:relative;width:290px;height:270px;font-size:110px;line-height:1;text-align:center';
 function el(txt,css){var e=document.createElement('div');e.textContent=txt;e.style.cssText='position:absolute;'+css;st.appendChild(e);return e}
 function A(e,kf,op){return e.animate(kf,op)}
 var C='left:50%;top:50%;transform:translate(-50%,-50%);';
 if(k==='tea'||k==='coffee'){var cup=el(E,'left:50%;top:60%;transform:translate(-50%,-50%);');A(cup,[{transform:'translate(-50%,-50%) rotate(-4deg)'},{transform:'translate(-50%,-56%) rotate(4deg)'}],{duration:1400,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  for(var i=0;i<4;i++){var sm=el(k==='tea'?'🍃':'☁️','font-size:30px;left:'+(36+i*9)+'%;top:34%;opacity:0;');A(sm,[{transform:'translateY(0) scale(.6)',opacity:0},{opacity:.85},{transform:'translateY(-90px) scale(1.2)',opacity:0}],{duration:1900,delay:i*420,iterations:Infinity})}
  0}
 else if(k==='choc'){var bar=el(E,C);A(bar,[{transform:'translate(-50%,-50%) scale(0) rotate(-40deg)'},{transform:'translate(-50%,-50%) scale(1.15) rotate(6deg)'},{transform:'translate(-50%,-50%) scale(1) rotate(0)'}],{duration:700,fill:'forwards',easing:'cubic-bezier(.3,1.6,.5,1)'});
  var w=el('🎁',C+'font-size:110px;');setTimeout(function(){A(w,[{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:'translate(-50%,160px) rotate(28deg)',opacity:0}],{duration:700,fill:'forwards',easing:'ease-in'});for(var j=0;j<6;j++){var sp=el('✨','font-size:28px;left:'+(25+j*10)+'%;top:35%;');A(sp,[{transform:'scale(0)',opacity:1},{transform:'translateY(-40px) scale(1.4)',opacity:0}],{duration:900,delay:j*80,fill:'forwards'})}},1300)}
 else if(k==='cake'){var ck=el(E,'left:50%;top:62%;transform:translate(-50%,-50%);');A(ck,[{transform:'translate(-50%,-50%) scale(0)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:600,fill:'forwards',easing:'cubic-bezier(.3,1.6,.5,1)'});
  var cd=el('🕯️','font-size:54px;left:50%;top:14%;transform:translateX(-50%);');A(cd,[{transform:'translateX(-50%) scale(1,1)'},{transform:'translateX(-50%) scale(1.12,.94)'}],{duration:260,iterations:Infinity,direction:'alternate'});
  0;setTimeout(function(){A(cd,[{opacity:1},{opacity:0}],{duration:400,fill:'forwards'});try{confetti(innerWidth/2,innerHeight/3,90)}catch(e){}el('🎉','font-size:60px;left:8%;top:30%');el('🎉','font-size:60px;right:8%;top:30%')},1900)}
 else if(k==='icecream'){var ic=el(E,'left:50%;top:52%;transform:translate(-50%,-50%);');A(ic,[{transform:'translate(-50%,-300%)'},{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-80%)'},{transform:'translate(-50%,-50%)'}],{duration:1000,fill:'forwards',easing:'ease-in'});
  0;for(var d2=0;d2<3;d2++){var dr=el('💧','font-size:34px;left:'+(54+d2*5)+'%;top:46%;opacity:0;');A(dr,[{transform:'translateY(0)',opacity:0},{opacity:1},{transform:'translateY(110px)',opacity:0}],{duration:1500,delay:1100+d2*500,iterations:Infinity})}}
 else if(k==='biscuit'){var tc=el('🍵','left:50%;top:70%;transform:translate(-50%,-50%);');var bs=el(E,'left:50%;top:18%;transform:translate(-50%,0);font-size:80px;');A(bs,[{transform:'translate(-50%,0)'},{transform:'translate(-50%,130px)'},{transform:'translate(-50%,130px)'},{transform:'translate(-50%,0)'}],{duration:2400,iterations:Infinity,easing:'ease-in-out'});
  0;for(var c2=0;c2<4;c2++){var cr=el('•','font-size:22px;color:#d9a066;left:'+(44+c2*5)+'%;top:48%;opacity:0;');A(cr,[{transform:'translateY(0)',opacity:1},{transform:'translateY(50px)',opacity:0}],{duration:900,delay:1000+c2*120,iterations:Infinity})}}
 else if(k==='juice'){var L=el(E,'left:50%;top:52%;transform:translate(-50%,-50%);font-size:100px;'),R=el('🥤','left:50%;top:52%;transform:translate(-50%,-50%);font-size:100px;');
  A(L,[{transform:'translate(-260%,-50%) rotate(-20deg)'},{transform:'translate(-70%,-50%) rotate(14deg)'},{transform:'translate(-80%,-50%) rotate(8deg)'}],{duration:900,fill:'forwards',easing:'ease-out'});A(R,[{transform:'translate(160%,-50%) rotate(20deg)'},{transform:'translate(-30%,-50%) rotate(-14deg)'},{transform:'translate(-20%,-50%) rotate(-8deg)'}],{duration:900,fill:'forwards',easing:'ease-out'});
  setTimeout(function(){var sp=el('💥','font-size:70px;left:50%;top:30%;transform:translate(-50%,-50%);');A(sp,[{transform:'translate(-50%,-50%) scale(0)',opacity:1},{transform:'translate(-50%,-50%) scale(1.4)',opacity:0}],{duration:700,fill:'forwards'});for(var q=0;q<6;q++){var dd=el('💦','font-size:30px;left:48%;top:34%;');A(dd,[{transform:'translate(0,0)',opacity:1},{transform:'translate('+((q-2.5)*34)+'px,'+(-60-(q%3)*20)+'px)',opacity:0}],{duration:900,fill:'forwards'})}try{confetti(innerWidth/2,innerHeight/3,50)}catch(e){}el('Cheers!','font-family:inherit;font-weight:900;font-size:34px;line-height:1;left:50%;top:6%;transform:translateX(-50%);color:#fff;text-shadow:2px 2px 0 #000;white-space:nowrap')},900);
  0}
 else if(NF[k]){foodFx(k)}
 var hd=document.createElement('div');hd.style.cssText='font-family:inherit;font-weight:800;font-size:15px;line-height:1.3;opacity:.9;margin:4px 0 2px;text-align:center';hd.textContent=ST[k][1]+(m.mine?' sent':' from '+m.from);
 var TN=[['TASTY','#86efac'],['RARE','#60a5fa'],['EPIC','#c084fc'],['LEGENDARY','#ffd60a']][T];
 var ban=document.createElement('div');ban.style.cssText='position:relative;overflow:hidden;margin-bottom:4px;padding:4px 14px;border-radius:999px;background:'+TN[1]+';color:#000;border:3px solid #000;box-shadow:3px 3px 0 #000;font-family:inherit;font-weight:900;font-size:12px;letter-spacing:2px;line-height:1.2;opacity:0';ban.textContent=(T===3?'👑 ':'')+TN[0]+(T===3?' 👑':'');
 var sh=document.createElement('div');sh.style.cssText='position:absolute;top:0;bottom:0;left:0;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent)';ban.appendChild(sh);
 A(ban,[{transform:'scale(0)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:450,fill:'forwards',easing:'cubic-bezier(.3,1.6,.5,1)'});A(sh,[{transform:'translateX(-150%)'},{transform:'translateX(350%)'}],{duration:1600,delay:600,iterations:LOOP});
 var sc=null;if(m.dm||m.out){sc=document.createElement('div');sc.style.cssText='margin-top:10px;padding:8px 18px;border-radius:999px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#000;border:3px solid #000;box-shadow:3px 3px 0 #000;font-family:inherit;font-weight:900;font-size:17px;line-height:1.1;text-align:center;opacity:0';var et=m.mine?0:m.t,eb=evMult(k,et)>1?evAt(et):null;sc.innerHTML='+'+ISC(k,et)+' ⭐ PlayChat score<div style="font-size:11px;font-weight:800;opacity:.75;margin-top:2px">'+(m.mine?'Added to their score':'Added to your score')+(eb?' · '+eb.e+' '+eb.name+' ×'+eb.mult:'')+'</div>';
  A(sc,[{opacity:0,transform:'scale(0) rotate(-14deg)'},{opacity:1,transform:'scale(1.25) rotate(4deg)'},{opacity:1,transform:'scale(1) rotate(0)'}],{duration:750,delay:1100,fill:'forwards',easing:'cubic-bezier(.3,1.6,.5,1)'});
  setTimeout(function(){parts(['⭐','✨','🪙'],10);beep('money')},1250)}
 var tx=document.createElement('div');tx.style.cssText='max-width:300px;margin-top:8px;background:#fff;color:#000;border:3px solid #000;border-radius:14px;padding:8px 12px;font-family:inherit;font-weight:700;font-size:15px;line-height:1.35;text-align:center;word-break:break-word;box-shadow:4px 4px 0 #000';tx.textContent=m.text||'';
 var hint=document.createElement('div');hint.style.cssText='margin-top:12px;font-family:inherit;font-weight:700;font-size:12px;line-height:1;opacity:0;transition:opacity .5s';hint.textContent=(m.dm&&!m.mine)?'Tap to close · this note will disappear':'Tap to close';
 o.appendChild(ban);o.appendChild(hd);o.appendChild(st);if(sc)o.appendChild(sc);if(m.text)o.appendChild(tx);var bkb=backBtn(m,function(){end()});if(bkb)o.appendChild(bkb);o.appendChild(hint);document.body.appendChild(o);
 legend();
 /* ---- legendary layer: god rays, shockwaves, sparkles, bursts, rarity-based shake ---- */
 function ring(c,d){var r=document.createElement('div');r.style.cssText='position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:6px solid '+c+';pointer-events:none;opacity:0';st.insertBefore(r,st.firstChild);A(r,[{transform:'scale(.2)',opacity:.95},{transform:'scale(5.5)',opacity:0}],{duration:1300,delay:d,easing:'ease-out'});setTimeout(function(){r.remove()},2800)}
 function parts(set,n){for(var i=0;i<n;i++){(function(){var p=document.createElement('div'),a=Math.random()*6.283,r=90+Math.random()*190,x=Math.cos(a)*r,y=Math.sin(a)*r;p.textContent=set[i%set.length];p.style.cssText='position:absolute;left:50%;top:50%;font-size:'+(20+Math.random()*26)+'px;pointer-events:none;z-index:3;opacity:0';st.appendChild(p);A(p,[{transform:'translate(-50%,-50%) scale(0)',opacity:1},{transform:'translate(-50%,-50%) translate('+x+'px,'+y+'px) scale(1.2) rotate('+Math.round(Math.random()*360)+'deg)',opacity:1,offset:.6},{transform:'translate(-50%,-50%) translate('+x*1.2+'px,'+(y+70)+'px) scale(.6)',opacity:0}],{duration:1400+Math.random()*600,delay:Math.random()*150,easing:'ease-out'});setTimeout(function(){p.remove()},2300)})()}}
 function rain(set,n){for(var i=0;i<n;i++){(function(){var p=document.createElement('div'),x=Math.random()*100;p.textContent=set[i%set.length];p.style.cssText='position:absolute;left:'+x+'%;top:-50px;font-size:'+(22+Math.random()*26)+'px;pointer-events:none;z-index:4;opacity:0';o.appendChild(p);A(p,[{transform:'translateY(0) rotate(0)',opacity:1},{transform:'translateY('+(innerHeight+100)+'px) rotate('+Math.round(Math.random()*540-270)+'deg)',opacity:1}],{duration:2200+Math.random()*1600,delay:Math.random()*900,easing:'cubic-bezier(.4,0,.8,.6)',fill:'forwards'});setTimeout(function(){p.remove()},4600)})()}}
 function fl(c){var f=document.createElement('div');f.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:5;background:'+c;o.appendChild(f);A(f,[{opacity:.75},{opacity:0}],{duration:700}).onfinish=function(){f.remove()}}
 function legend(){
  var col=SC[k]||'#ffd60a',rays=document.createElement('div');
  rays.style.cssText='position:absolute;left:50%;top:44%;width:900px;height:900px;margin:-450px 0 0 -450px;border-radius:50%;pointer-events:none;opacity:.55;background:repeating-conic-gradient(from 0deg,'+col+'88 0 7deg,transparent 7deg 18deg);-webkit-mask-image:radial-gradient(circle,#000 0,transparent 68%);mask-image:radial-gradient(circle,#000 0,transparent 68%)';
  o.insertBefore(rays,o.firstChild);A(rays,[{transform:'rotate(0)',opacity:0},{opacity:.55,offset:.05},{transform:'rotate(360deg)',opacity:.55}],{duration:16000,iterations:LOOP});
  ring(col,0);if(T>=1)ring('#ffffff',300);if(T>=2)ring('#ffd60a',650);if(T>=3)ring(col,1000);
  if(!NF[k])setTimeout(function(){parts((FX[k]&&FX[k][2])||['✨','⭐'],10)},800);
  setTimeout(function(){try{confetti(innerWidth/2,innerHeight*.35,40+T*35)}catch(e){}},750);
  if(T>=1)setTimeout(function(){rain(['✨','⭐','💫'],10+T*4)},900);
  if(T>=2)setTimeout(function(){fl('#ffd60a');try{confetti(innerWidth*.25,innerHeight*.4,70);confetti(innerWidth*.75,innerHeight*.4,70)}catch(e){}beep('trophy')},1500);
  if(T>=3){setTimeout(function(){fl('#ffffff');if(!RM)A(o,[{transform:'translate(0,0)'},{transform:'translate(-18px,10px)'},{transform:'translate(16px,-12px)'},{transform:'translate(-12px,-8px)'},{transform:'translate(8px,8px)'},{transform:'translate(0,0)'}],{duration:650});rain((NF[k]&&NF[k].b)||['🏆','👑','💎'],26);if(navigator.vibrate)try{navigator.vibrate([60,30,60,30,60,30,300])}catch(e){}},900);setTimeout(function(){beep('royal');try{confetti(innerWidth/2,innerHeight*.3,120)}catch(e){}},2000)}
 }
 /* ---- new fancy foods: entrance + idle loop + orbiting ingredients ---- */
 function foodFx(k2){var f=NF[k2],it=el(E,C+'font-size:120px;z-index:2;'),dur=f.i==='drop'?1000:850;
  var ent={drop:[{transform:'translate(-50%,-420%) scale(.6)'},{transform:'translate(-50%,-50%) scale(1.2,.8)'},{transform:'translate(-50%,-62%) scale(.95,1.08)'},{transform:'translate(-50%,-50%) scale(1)'}],spin:[{transform:'translate(-50%,-50%) scale(0) rotate(-720deg)'},{transform:'translate(-50%,-50%) scale(1.25) rotate(20deg)'},{transform:'translate(-50%,-50%) scale(1) rotate(0)'}],slide:[{transform:'translate(-320%,-50%) rotate(-540deg)'},{transform:'translate(-50%,-50%) rotate(0)'}],rise:[{transform:'translate(-50%,150%) scale(.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1.15)',opacity:1},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],pop:[{transform:'translate(-50%,-50%) scale(0)'},{transform:'translate(-50%,-50%) scale(1.4)'},{transform:'translate(-50%,-50%) scale(1)'}]}[f.i];
  A(it,ent,{duration:dur,fill:'forwards',easing:'cubic-bezier(.3,1.4,.5,1)'});
  var idle={float:[{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-60%)'}],toss:[{transform:'translate(-50%,-50%) rotate(0)'},{transform:'translate(-50%,-130%) rotate(360deg)'}],wob:[{transform:'translate(-50%,-50%) rotate(-7deg)'},{transform:'translate(-50%,-50%) rotate(7deg)'}],pulse:[{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.13)'}],shake:[{transform:'translate(-52%,-50%) rotate(-3deg)'},{transform:'translate(-48%,-50%) rotate(3deg)'}]}[f.d],idur={float:1500,toss:1100,wob:700,pulse:600,shake:110}[f.d];
  A(it,idle,{delay:dur,duration:idur,iterations:LOOP,direction:'alternate',easing:'ease-in-out'});
  var oc=el('','left:50%;top:50%;width:0;height:0;z-index:1;'),n=f.o.length;
  f.o.forEach(function(e,i){var a=i/n*6.2832,r=n>5?132:118,d=document.createElement('div');d.textContent=e;d.style.cssText='position:absolute;font-size:'+(n>5?28:34)+'px;left:'+Math.cos(a)*r+'px;top:'+Math.sin(a)*r+'px;opacity:0';oc.appendChild(d);
   A(d,[{opacity:0,transform:'translate(-50%,-50%) scale(0)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:500,delay:700+i*90,fill:'forwards'});
   if(!RM)A(d,[{transform:'translate(-50%,-50%) rotate(0)'},{transform:'translate(-50%,-50%) rotate(-360deg)'}],{duration:9000,delay:1400,iterations:Infinity})});
  if(!RM)A(oc,[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:9000,delay:1400,iterations:Infinity});
  setTimeout(function(){parts(f.b,10+T*4)},800)}
 setTimeout(function(){hint.style.opacity=.8},1800);
 beep(k);if(navigator.vibrate)try{navigator.vibrate([40,30,80])}catch(e){}
 function end(){if(ended)return;ended=true;o.remove();try{done&&done()}catch(e){}}
 setTimeout(function(){o.onclick=end},1500);setTimeout(end,20000);
}
function fxRun(d,f){if(f[0])d.classList.add(f[0]);if(f[1])flash(f[1]);if(f[2].length)floatE(f[2],f[3],!!f[4]);if(f[5]){confetti(innerWidth*.3,innerHeight*.3,f[5]);confetti(innerWidth*.7,innerHeight*.3,f[5])}if(f[6])shake()}
function playFx(m,d,mine){if(m.st==='poke'){d.classList.add('wob');if(!mine&&navigator.vibrate)try{navigator.vibrate([80,40,80,40,160])}catch(e){}}
   else if(m.st==='plane')d.classList.add('plane');else if(m.st==='spin')d.classList.add('spin');else if(m.st==='ghost')d.classList.add('ghost');else if(m.st==='boom'){d.classList.add('pop');shake()}else if(m.st==='nova'){d.classList.add('spin');nova()}else if(m.st==='rain')floatE(['🌈','☁️','✨','💧'],26,true);else if(m.st==='bubble')floatE(['🫧','💧','✨'],18,false);else if(m.st==='fire'){d.classList.add('pop');floatE(['🔥','🧡','✨'],20,false);flash('#ff5a1f')}else if(m.st==='snow'){d.classList.add('ghost');floatE(['❄️','☃️','✨'],28,true)}else if(m.st==='party'){d.classList.add('spin');[0,250,500].forEach(function(t,k){setTimeout(function(){confetti(innerWidth*(.25+.25*k),innerHeight*.3,70)},t)});floatE(['🎉','🎊','🥳'],14,true)}else if(m.st==='thunder'){d.classList.add('wob');flash('#ffffff');setTimeout(function(){flash('#ffe14d')},200);setTimeout(function(){flash('#ffffff')},420);document.body.animate([{transform:'translate(0,0)'},{transform:'translate(-12px,6px)'},{transform:'translate(10px,-6px)'},{transform:'translate(0,0)'}],{duration:450});if(!mine&&navigator.vibrate)try{navigator.vibrate([40,30,40,30,200])}catch(e){}}else if(m.st==='stars'){d.classList.add('plane');floatE(['🌠','⭐','✨','💫'],24,true)}else if(m.st==='love')floatE(['❤️','💖','💗'],16,false);else if(m.st==='cat'){d.classList.add('wob');floatE(['🐾','🐱','😺','🐟'],22,false)}else if(m.st==='sakura'){floatE(['🌸','🌺','💮','✨'],26,true)}else if(m.st==='skull'){d.classList.add('ghost');flash('#1a1a2e');floatE(['💀','🕸️','🎃','👻'],18,false)}else if(m.st==='money'){floatE(['💰','🪙','💸','🤑'],30,true);confetti(innerWidth/2,innerHeight/3,60)}else if(m.st==='ufo'){d.classList.add('plane');flash('#7cfc00');floatE(['🛸','👽','✨','🌌'],20,true)}else if(m.st==='disco'){d.classList.add('spin');['#ff4fa3','#4aa3ff','#2fc58a','#ffd60a','#9b6bff'].forEach(function(c,k){setTimeout(function(){flash(c)},k*180)});confetti(innerWidth*.3,innerHeight*.3,60);confetti(innerWidth*.7,innerHeight*.3,60);floatE(['🪩','🎶','✨','💃'],18,false)}else if(m.st==='dragon'){d.classList.add('pop');flash('#ff5a1f');shake();floatE(['🐉','🔥','💥'],22,false)}else if(m.st==='galaxy'){d.classList.add('spin');flash('#2b1a6b');floatE(['🌌','🪐','⭐','☄️'],30,true)}else if(FX[m.st])fxRun(d,FX[m.st]);else if(m.st==='pop'){d.classList.add('pop');setTimeout(function(){var r=d.getBoundingClientRect();confetti(r.left+r.width/2,r.top+20)},250)}}
function nova(){flash('#ffe14d');floatE(['🌟','⭐','✨','💫'],45,true);var w=0;[0,250,500,800].forEach(function(t){setTimeout(function(){confetti(innerWidth*(.2+.2*w++),innerHeight*.35,70)},t)});if(navigator.vibrate)try{navigator.vibrate([60,30,60,30,60,30,300])}catch(e){}}
var MUTE=false,AC;
function flash(c){var f=document.createElement('div');f.style.cssText='position:fixed;inset:0;z-index:8;pointer-events:none;background:'+c;document.body.appendChild(f);f.animate([{opacity:.55},{opacity:0}],{duration:600}).onfinish=function(){f.remove()}}
function beep(st){if(MUTE)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var T={tea:[600,700,.3,'sine'],choc:[400,300,.3,'triangle'],cake:[500,1100,.4,'sine'],icecream:[900,1200,.25,'sine'],biscuit:[300,200,.15,'square'],juice:[700,1400,.3,'sine'],pop:[520,880,.15,'sine'],poke:[300,220,.12,'square'],secret:[220,180,.3,'triangle'],plane:[400,900,.5,'sine'],boom:[110,40,.5,'sawtooth'],spin:[300,1300,.6,'sine'],rain:[700,500,.6,'triangle'],love:[660,990,.35,'sine'],ghost:[200,300,.9,'triangle'],bubble:[500,900,.25,'sine'],fire:[250,90,.45,'sawtooth'],snow:[1200,700,.5,'sine'],party:[500,1200,.4,'square'],thunder:[90,40,.6,'sawtooth'],stars:[600,1800,.8,'sine'],cat:[800,500,.2,'triangle'],sakura:[900,1300,.5,'sine'],skull:[150,90,.8,'triangle'],money:[1000,1600,.3,'square'],ufo:[300,1500,.7,'sine'],disco:[400,1400,.5,'square'],dragon:[130,60,.8,'sawtooth'],galaxy:[200,1700,1,'sine'],coffee:[500,350,0.2,'triangle'],cupcake:[700,1000,0.25,'sine'],sun:[600,1100,0.35,'sine'],popcorn:[900,500,0.15,'square'],music:[523,784,0.4,'sine'],flower:[440,880,0.4,'sine'],kiss:[800,1200,0.2,'sine'],fish:[300,800,0.35,'sine'],butterfly:[600,900,0.5,'sine'],heartbreak:[400,120,0.7,'triangle'],camera:[1800,1200,0.1,'square'],ninja:[200,900,0.2,'sawtooth'],frost:[1500,600,0.5,'triangle'],lucky:[700,1100,0.35,'sine'],circus:[500,900,0.3,'square'],moon:[300,500,0.8,'sine'],gift:[500,1300,0.4,'square'],robot:[250,250,0.3,'square'],pirate:[180,120,0.5,'sawtooth'],guitar:[150,500,0.5,'sawtooth'],magic:[800,2000,0.6,'sine'],bat:[120,300,0.7,'triangle'],rocket:[100,1500,0.8,'sawtooth'],dino:[90,50,0.7,'sawtooth'],santa:[700,1000,0.4,'sine'],wave:[150,600,0.8,'sine'],tornado:[200,700,0.9,'triangle'],fireworks:[300,1400,0.5,'square'],meteor:[900,60,0.8,'sawtooth'],unicorn:[600,1800,0.7,'sine'],volcano:[80,40,0.9,'sawtooth'],trophy:[500,1500,0.6,'square'],diamond:[1200,2400,0.7,'sine'],blackhole:[500,40,1,'sine'],royal:[400,1800,0.9,'sine'],nova:[400,2000,1.2,'sine'],sushi:[800,1200,.3,'sine'],ramen:[300,500,.4,'triangle'],pizza:[400,700,.25,'square'],burger:[250,450,.25,'square'],taco:[600,900,.2,'triangle'],donut:[700,1000,.25,'sine'],boba:[500,1100,.3,'sine'],parfait:[800,1500,.4,'sine'],steak:[200,90,.5,'sawtooth'],cocktail:[900,1400,.35,'sine'],fondue:[400,800,.4,'triangle'],champagne:[300,1900,.7,'sawtooth'],lobster:[220,600,.3,'square'],feast:[300,2200,1.1,'sine'],croissant:[650,900,.3,'sine'],tick:[1400,700,.07,'square']}[st],o=AC.createOscillator(),gn=AC.createGain(),t=AC.currentTime;o.type=T[3];o.frequency.setValueAtTime(T[0],t);o.frequency.exponentialRampToValueAtTime(T[1],t+T[2]);gn.gain.setValueAtTime(.15,t);gn.gain.exponentialRampToValueAtTime(.001,t+T[2]);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+T[2])}catch(e){}}
function shake(){flash('#ff8a3d');document.body.animate([{transform:'translate(0,0)'},{transform:'translate(-24px,14px)'},{transform:'translate(22px,-16px)'},{transform:'translate(-18px,-10px)'},{transform:'translate(14px,12px)'},{transform:'translate(-8px,4px)'},{transform:'translate(0,0)'}],{duration:700});confetti(innerWidth/2,innerHeight/3,90);setTimeout(function(){confetti(innerWidth/4,innerHeight/2,50);confetti(innerWidth*.75,innerHeight/2,50)},200);if(navigator.vibrate)try{navigator.vibrate([120,50,200])}catch(e){}}
function floatE(set,n,rain){n*=2;flash(rain?'#4aa3ff':'#ff6fae');for(var i=0;i<n;i++){var d=document.createElement('div');d.className='conf';d.textContent=set[i%set.length];d.style.cssText+='font-size:'+(26+Math.random()*30)+'px;width:auto;height:auto;left:'+Math.random()*innerWidth+'px;top:'+(rain?'-30px':(innerHeight*.6)+'px')+';animation-duration:'+(rain?2.2:1.6)+'s;animation-delay:'+Math.random()*.6+'s;animation-fill-mode:both';d.style.setProperty('--x',(Math.random()*60-30)+'px');d.style.setProperty('--y',rain?(innerHeight+60)+'px':'-'+(innerHeight*.5)+'px');document.body.appendChild(d);setTimeout(function(n){n.remove()},3200,d)}}
var SENT=[];
try{SENT=JSON.parse(localStorage.getItem('pn_sent')||'[]')||[]}catch(e){}
function cost(t){return Array.from(String(t||'').replace(/\s/g,'')).length}
function costUi(){var n=cost($('txt').value),sp=ST[style][2],t=n+sp;$('cost').textContent=ST[style][0]+' '+ST[style][1]+' effect · '+n+(n==1?' letter':' letters')+' + '+sp+' = '+t+' 🪙';$('send').textContent='Send · '+t+' 🪙'}
function sentSave(){try{localStorage.setItem('pn_sent',JSON.stringify(SENT.slice(0,200)))}catch(e){}}
function sentUp(id,to,text,st,c,t,opened){for(var i=0;i<SENT.length;i++)if(SENT[i].id===id){if(opened)SENT[i].o=1;sentSave();return}
 SENT.push({id:id,to:to||'Everyone',x:text,s:st,c:c,t:+new Date(t),o:opened?1:0});SENT.sort(function(a,b){return b.t-a.t});sentSave()}
function sentRender(){var box=$('sentList');box.innerHTML='';
 if(!SENT.length){box.innerHTML='<p class="hint">Notes you send will be listed here with who they went to.</p>';return}
 SENT.forEach(function(m){var d=document.createElement('div');d.className='it';var dm=m.to&&m.to!=='Everyone';
  d.innerHTML='<div class="ic">'+((ST[m.s]||['📤'])[0])+'</div><div class="bd"><div class="tp"><span>To: <b>'+esc(m.to)+'</b>'+(dm?(m.o?' · 🎈 Popped':' · ⏰ Not opened'):'')+'</span><span class="cn">−'+(m.c|0)+' 🪙</span></div><div class="x"></div><div class="tm">'+when(m.t)+'</div></div>';
  var P=parse(m.x||''),x=d.querySelector('.x');if(P.rp)x.appendChild(document.createTextNode('↩ '));if(P.tm){d.querySelector('.ic').textContent='🕒';x.appendChild(document.createTextNode('🕒 Time drop · '+tInfo(P.tm,P.tk).txt))}else if(P.dr){var c=document.createElement('canvas');c.width=c.height=320;c.className='dr';c.style.maxWidth='140px';x.appendChild(c);drawS(c.getContext('2d'),320,P.dr)}else if(P.im){var im=document.createElement('img');im.alt='Card';im.src='data:image/jpeg;base64,'+P.im;im.setAttribute('style','display:block;max-width:140px;border-radius:8px');x.appendChild(im)}else x.appendChild(document.createTextNode(P.text));box.appendChild(d)})}
function sub(p){['write','inbox','sent'].forEach(function(k){$('p-'+k).classList.toggle('on',k===p)});[].forEach.call($('subnav').children,function(b){b.classList.toggle('on',b.dataset.p===p)});renderAll();whoUi()}
[].forEach.call($('subnav').children,function(b){b.onclick=function(){if(b.dataset.p==='inbox')curTh=null;sub(b.dataset.p)}});
$('txt').oninput=costUi;
function whoUi(){var v=($('who').value||'').trim(),h=$('whoh');var every=!v||v.toLowerCase()==='everyone',l=every?'':stkLine(v);h.textContent=every?'👥 Sends to all your chats (each costs coins) · streaks need a friend':'🔒 Only '+v+' will see this note'+(l?' · '+l:'')}
$('who').addEventListener('input',whoUi);whoUi();
/* ---- Recipient search (only people you already chat with) ---- */
(function(){
 var inp=$('who'),box=$('whoSug');var touching=0;
 function contacts(){var a=[],o=$('whoList').options;for(var i=0;i<o.length;i++)if(o[i].value.toLowerCase()!=='everyone')a.push(o[i].value);return a}
 function pick(n){inp.value=n;box.hidden=true;inp.blur();whoUi()}
 function row(n,q){var b=document.createElement('button');b.type='button';var a=document.createElement('span');a.className='sa';a.style.background=n==='Everyone'?'#6228d7':pcol(n);a.textContent=n==='Everyone'?'\uD83D\uDC65':n.charAt(0).toUpperCase();var t=document.createElement('span');t.className='sn';var i=q?n.toLowerCase().indexOf(q):-1;t.innerHTML=i>=0?esc(n.slice(0,i))+'<b>'+esc(n.slice(i,i+q.length))+'</b>'+esc(n.slice(i+q.length)):esc(n);b.appendChild(a);b.appendChild(t);var sx=0,sy=0,mv=false;b.onmousedown=function(e){e.preventDefault()};b.ontouchstart=function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;mv=false;touching=1};b.ontouchmove=function(e){var t=e.touches[0];if(Math.abs(t.clientX-sx)>8||Math.abs(t.clientY-sy)>8)mv=true};b.ontouchend=function(e){setTimeout(function(){touching=0},400);if(!mv){e.preventDefault();pick(n)}};b.ontouchcancel=function(){mv=true;setTimeout(function(){touching=0},400)};b.onclick=function(){pick(n)};return b}
 function show(){var q=inp.value.trim().toLowerCase();if(q==='everyone')q='';var list=contacts().filter(function(n){return !q||n.toLowerCase().indexOf(q)>=0});list.sort(function(a,b){var x=a.toLowerCase().indexOf(q),y=b.toLowerCase().indexOf(q);return (x===0?0:1)-(y===0?0:1)||a.localeCompare(b)});
  box.innerHTML='';if(!q)box.appendChild(row('Everyone',''));list.forEach(function(n){box.appendChild(row(n,q))});
  if(!box.children.length){var e=document.createElement('div');e.className='se';e.textContent='No chats match \u201C'+inp.value.trim()+'\u201D';box.appendChild(e)}
  box.hidden=false}
 inp.addEventListener('focus',function(){inp.select();show()});
 inp.addEventListener('input',show);
 inp.addEventListener('blur',function(){setTimeout(function(){if(touching)return;box.hidden=true;if(!inp.value.trim())inp.value='Everyone';whoUi()},150)});
})();

/* ---- Find friends from phone contacts ---- */
function sha256(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('')})}
function regEmail(){if(!AUTH||!uname)return;var k='pn_reg_'+uname;try{if(localStorage.getItem(k))return}catch(e){}
 sb('rpc/pn_reg_email',{p_dev:DEV}).then(function(){try{localStorage.setItem(k,'1')}catch(e){}}).catch(function(){})}
function loadFriends(){var a=[];try{a=JSON.parse(localStorage.getItem('pn_friends')||'[]')}catch(e){}a.forEach(addWho)}
$('findf').onclick=function(){
 if(!AUTH){toast('Tap Save with Google in your profile to find friends');return}
 if(!uname){toast('Pick your name first');return}
 if(!('contacts' in navigator)||!('ContactsManager' in window)){toast('Your browser cannot open contacts. Try Chrome on Android.');return}
 navigator.contacts.select(['email'],{multiple:true}).then(function(list){
  var emails={};list.forEach(function(c){(c.email||[]).forEach(function(e){e=String(e).trim().toLowerCase();if(e&&e.indexOf('@')>0)emails[e]=1})});
  var arr=Object.keys(emails).slice(0,500);
  if(!arr.length){toast('No email addresses in the contacts you picked');return}
  return Promise.all(arr.map(sha256)).then(function(h){return sb('rpc/pn_match_contacts',{p_hashes:h,p_dev:DEV})}).then(function(rows){
   var names=(rows||[]).map(function(r){return r&&r.name?r.name:r}).filter(function(n){return n&&!isMe(n)});
   var old=[];try{old=JSON.parse(localStorage.getItem('pn_friends')||'[]')}catch(e){}
   names.forEach(function(n){if(old.indexOf(n)<0)old.push(n);addWho(n)});
   try{localStorage.setItem('pn_friends',JSON.stringify(old))}catch(e){}
   toast(names.length?('\uD83C\uDF88 '+names.length+' friend'+(names.length>1?'s':'')+' from your contacts '+(names.length>1?'are':'is')+' on PlayChat'):'None of those contacts are on PlayChat yet');
   if(names.length){var w=$('who');w.focus()}
  })}).catch(function(e){if(e&&e.name==='AbortError')return;toast('Could not check contacts. Try again.')})};

function renderAll(){feed();sentRender();try{ibUi()}catch(e){}}
function post(from,text,st,to,mine){var P=parse(text),c=bodyCost(P)+ST[st][2],myid=nid;if(!stats[from])stats[from]={n:0,p:0};stats[from].n++;stats[from].p+=c;msgs.push({t:new Date(),id:nid++,from:from,mine:!!mine,to:to||(mine?'Everyone':'You'),text:P.text,rp:P.rp,dr:P.dr,tm:P.tm,tk:P.tk,st:st,c:c,open:false,seen:!!mine,fresh:!!mine,col:(mine?hue:'')});renderAll();if(!mine){beep('pop');toast('New message from '+from)}return myid}
var replyTo=null;
function contactList(){var a=[],o=$('whoList').options;for(var i=0;i<o.length;i++)if(o[i].value.toLowerCase()!=='everyone'&&!isMe(o[i].value))a.push(o[i].value);return a}
function loadContacts(){if(!uname)return;sb('rpc/pn_contacts',{p_name:uname}).then(function(rows){(rows||[]).forEach(function(r){addWho(r&&r.name?r.name:r)})}).catch(function(){})}
function sendBody(o){var to=($('who').value||'').trim()||'Everyone',col=hue,btn=o.btn,c=o.c,t=o.body;
 var every=to.toLowerCase()==='everyone',R=every?contactList():[to];
 if(navigator.onLine===false){errToast('You are offline. Connect to the internet to send');return}
 if(!R.length){errToast('No chats yet. Pick a friend in \u201CTo\u201D first');return}
 var tot=c*R.length;if(pts<tot){errToast('Need '+tot+' coins to send to '+R.length+' chat'+(R.length>1?'s':'')+'. Run to earn more');return}
 pts-=tot;if(window.WL)WL.mark(-tot);wal(true);toGame({t:'set',v:pts});btn.disabled=true;
 var ok=0,fail=0,err='',last='';
 var jobs=R.map(function(r){return sb('rpc/pn_send',{p_from:uname,p_dev:DEV,p_to:r,p_body:t,p_style:o.sty,p_coins:c,p_col:col}).then(function(id){ok++;last=r;ingest({id:id,from_name:uname,to_name:r,body:t,style:o.sty,coins:c,col:col},{mine:true})}).catch(function(e){fail++;err=String(e&&e.message||'')})});
 Promise.all(jobs).then(function(){
  if(fail){pts+=c*fail;if(window.WL)WL.mark(c*fail);wal(true);toGame({t:'set',v:pts})}
  if(ok){o.done();replyTo=null;rbar();renderAll();var k=every?'':stkTick(last);toast(every?'Sent to '+ok+' chat'+(ok>1?'s':'')+(fail?' · '+fail+' failed':'')+' \u00B7 \u2212'+c*ok+' coins':'Sent \u00B7 \u2212'+c+' coins'+(k?' \u00B7 '+k:''));bump()}
  else errToast(sendMsg(err,to));
  btn.disabled=false;if(window.WL)setTimeout(WL.pull,400)})}
$('send').onclick=function(){
 if(!uname){toast('Pick a free name first');$('nm').focus();return}
 var t=$('txt').value.trim();if(!t){toast('Type a note in step 2 first, or tap 🕒 Time');return}
 t=t.slice(0,500);var L=cost(t);if(L<1){toast('Add some letters to your note first');return}var c=L+ST[style][2];if(pts<c){errToast('Need '+c+' coins. Run to earn more');return}
 sendBody({body:(replyTo?'[[r:'+replyTo.id+']]':'')+t,c:c,sty:style,btn:$('send'),done:function(){$('txt').value='';costUi()}})};

/* ---- time drop: send the time to keep the streak ---- */
function tInfo(tm,k){var h,mi,dt;if(k){h=k.h;mi=k.m;dt=new Date(k.y,k.mo-1,k.d)}else{var t=new Date(tm);h=t.getHours();mi=t.getMinutes();dt=t}var sc=tm?new Date(tm).getSeconds():0;return{h:h,mi:mi,sec:sc,txs:(h%12||12)+':'+(mi<10?'0':'')+mi+':'+(sc<10?'0':'')+sc+' '+(h<12?'AM':'PM'),txt:(h%12||12)+':'+(mi<10?'0':'')+mi+' '+(h<12?'AM':'PM'),date:dt.toLocaleDateString([],{weekday:'short',day:'numeric',month:'short'})}}
function tPrice(h,m){return String((h%12||12)+''+(m<10?'0':'')+m).split('').reduce(function(a,c){return a+(+c)},0)}
function tPriceUi(){var n=new Date();$('tmp').innerHTML='<b>🕒</b> Time<small style="display:block">'+tPrice(n.getHours(),n.getMinutes())+' 🪙</small>'}
function timeFx(d){[0,140,280].forEach(function(t){setTimeout(function(){beep('tick')},t)});setTimeout(function(){beep('love')},520);var r=d.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,60);if(navigator.vibrate)try{navigator.vibrate([40,30,40,30,120])}catch(e){}}
function timeCard(m,mine){var d=document.createElement('div');d.className='msg tcard go';d.dataset.id=m.id;
 var T=tInfo(m.tm,m.tk),hr=T.h,mi=T.mi,tk='';
 for(var i=0;i<12;i++)tk+='<line x1="60" y1="9" x2="60" y2="'+(i%3?13:17)+'" transform="rotate('+i*30+' 60 60)"/>';
 d.innerHTML='<div class="meta"><span>🕒 <b>'+esc(m.from)+'</b>'+(m.to?' → '+esc(m.to):'')+'</span><span><span class="badge">TIME DROP</span></span></div>'
  +'<div class="tclk"><div class="orb"><i style="top:0;left:50%">✨</i><i style="top:100%;left:50%">⭐</i><i style="top:50%;left:0">💫</i><i style="top:50%;left:100%">✨</i></div>'
  +'<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="face" cx="60" cy="60" r="54"/><g class="tk">'+tk+'</g>'
  +'<g class="hh" style="--a:'+((hr%12)*30+mi*.5)+'deg"><line x1="60" y1="60" x2="60" y2="36" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>'
  +'<g class="mh" style="--a:'+(mi*6)+'deg"><line x1="60" y1="60" x2="60" y2="22" stroke="#7df9ff" stroke-width="3.5" stroke-linecap="round"/></g>'
  +'<g class="sh" style="--a:'+(T.sec*6)+'deg"><line x1="60" y1="68" x2="60" y2="14" stroke="#ff6fae" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="60" cy="60" r="4.5" fill="#ff6fae"/></svg></div>'
  +'<div class="tt">'+T.txs+'</div><div class="td">'+T.date+' · '+(mine?'your time':esc(m.from)+'’s time')+'</div>'
  +'<div class="tf">'+(mine?SI(14)+' Streak kept alive':DUE(14)+' '+esc(m.from)+' is keeping the streak going')+'</div>';
 d.onclick=function(){d.classList.remove('go');void d.offsetWidth;d.classList.add('go');timeFx(d)};
 if(m.fresh){m.fresh=false;setTimeout(function(){timeFx(d)},300)}
 return d}
$('tmb').onclick=function(){
 if(!uname){toast('Pick a free name first');$('nm').focus();return}
 var tw=($('who').value||'').trim();if(!tw||tw.toLowerCase()==='everyone'){toast('Choose a friend in “To” first. Streaks are one-to-one');return}
 var n=new Date(),h=n.getHours(),mi=n.getMinutes(),c=tPrice(h,mi),z=function(x){return (x<10?'0':'')+x};
 if(pts<c){errToast('Need '+c+' coins. Run to earn more');return}
 sendBody({body:'[[k:'+n.getTime()+':'+h+':'+z(mi)+':'+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+']]',c:c,sty:'pop',btn:$('tmb'),done:function(){tPriceUi()}})};
tPriceUi();setInterval(tPriceUi,5000);


/* ---- Instagram-style message list ---- */
var curTh=null,ifilt='all';
function thKey(m){if(m.mine)return(m.to&&m.to!=='Everyone'&&m.to!=='You')?m.to:'Everyone';return(m.dm||m.to==='You')?m.from:'Everyone'}
function thMsgs(){return curTh?msgs.filter(function(m){return thKey(m)===curTh}):msgs.slice()}
function ago(t){var d=(Date.now()-new Date(t))/1000;if(d<60)return 'now';if(d<3600)return Math.floor(d/60)+'m';if(d<86400)return Math.floor(d/3600)+'h';if(d<604800)return Math.floor(d/86400)+'d';return Math.floor(d/604800)+'w'}
function m0(o){return !!o.last.mine}
function msnip(m,pre){var t=m.tm?'🕒 Sent a time drop':m.dr?'🎨 Sent a drawing':(m.st==='secret'&&!m.mine&&!m.open)?'🤫 Sent a secret':String(m.text);t=t.length>34?t.slice(0,34)+'…':t;return(m.mine?'You: ':pre?m.from+': ':'')+t}
function avRing(name,un,sz){var r=document.createElement('div');r.className='rg2'+(un?' un':'');if(sz){r.style.width=r.style.height=sz+'px'}var a=document.createElement('div');a.className='av2';if(name==='Everyone'){a.textContent='👥';a.style.background='#6228d7'}else{a.textContent=name.charAt(0).toUpperCase();a.style.background=pcol(name)}r.appendChild(a);return r}
function openTh(n){curTh=n;sub('inbox')}
var chatTot={};
function fmtC(n){n=n|0;return n>=10000?Math.round(n/1000)+'k':n>=1000?(n/1000).toFixed(1).replace('.0','')+'k':String(n)}
function coinBadge(k){var n=chatTot[k]|0;return n>0?' <span class="cbadge">🪙 '+fmtC(n)+'</span>':''}
function ibUi(){
 try{stkUi()}catch(e){}
 var T={},tot=0;chatTot={};
 msgs.forEach(function(m){if(m.mine)return;var k=thKey(m);chatTot[k]=(chatTot[k]||0)+(m.c|0)});
 msgs.forEach(function(m){var k=thKey(m),o=T[k]||(T[k]={k:k,last:null,un:0});if(!o.last||+m.t>+o.last.t||(+m.t===+o.last.t&&m.id>o.last.id))o.last=m;if(!m.mine&&!m.seen){o.un++;tot++}});
 $('pdot').hidden=!tot;
 var home=$('ib-home'),th=$('ib-thread');home.hidden=!!curTh;th.hidden=!curTh;
 if(curTh){var b=$('thav');b.innerHTML='';b.dataset.k=curTh;b.appendChild(avRing(curTh,0,38).firstChild);$('thname').innerHTML=esc(curTh)+stkBadge(curTh,16)+coinBadge(curTh);$('thstk').textContent=stkLine(curTh);
  $('thwrite').onclick=function(){if(curTh!=='Everyone'){$('who').value=curTh;addWho(curTh)}else $('who').value='Everyone';sub('write');$('txt').focus()};
  $('thback').onclick=function(){curTh=null;renderAll()};return}
 var q=($('isearch').value||'').trim().toLowerCase();
 /* friends row */
 var fr=$('ifriends');fr.innerHTML='';
 var ppl={};msgs.forEach(function(m){var k=m.mine?((m.to&&m.to!=='Everyone'&&m.to!=='You')?m.to:''):m.from;if(!k)return;var o=ppl[k]||(ppl[k]={k:k,last:null,un:0});if(!o.last||m.id>o.last.id)o.last=m;if(!m.mine&&!m.seen)o.un++});
 Object.keys(ppl).map(function(k){return ppl[k]}).sort(function(a,b){return +b.last.t-+a.last.t}).forEach(function(o){if(q&&o.k.toLowerCase().indexOf(q)<0)return;var f=document.createElement('button');f.type='button';f.className='ifi';f.dataset.k=o.k;var bb=document.createElement('div');bb.className='ibub';bb.textContent=o.last.tm?'🕒':o.last.dr?'🎨':String(o.last.text).slice(0,14)||'…';f.appendChild(bb);f.appendChild(avRing(o.k,o.un));var n=document.createElement('div');n.className='nm2';var fs=pStreak(o.k);n.innerHTML=esc(o.k)+stkBadge(o.k,12);f.appendChild(n);if(chatTot[o.k]){var nc=document.createElement('div');nc.className='nc';nc.textContent='🪙 '+fmtC(chatTot[o.k]);f.appendChild(nc)}f.onclick=function(){openTh(o.k)};fr.appendChild(f)});
 fr.hidden=!fr.children.length;
 /* thread list */
 var box=$('ithreads');box.innerHTML='';
 var list=Object.keys(T).map(function(k){return T[k]}).filter(function(o){
  if(q&&o.k.toLowerCase().indexOf(q)<0)return false;
  return ifilt==='all'||(ifilt==='dm'&&o.k!=='Everyone')||(ifilt==='every'&&o.k==='Everyone')||(ifilt==='unread'&&o.un>0)}).sort(function(a,b){return +b.last.t-+a.last.t});
 if(!list.length){box.innerHTML='<p class="hint" style="text-align:center">'+(Object.keys(T).length?'Nothing here.':'No messages yet. Tap ✏️ to send your first note.')+'</p>'}
 list.forEach(function(o){var r=document.createElement('button');r.type='button';r.className='trow'+(o.un?' un':'');r.dataset.k=o.k;r.appendChild(avRing(o.k,o.un));var tx=document.createElement('div');tx.className='tx';var tn=document.createElement('div');tn.className='tn';tn.innerHTML=esc(o.k)+stkBadge(o.k,15)+coinBadge(o.k);var ts=document.createElement('div');ts.className='ts';var m=o.last;ts.textContent=(m.mine?'You: ':o.k==='Everyone'?m.from+': ':'')+(m.tm?'🕒 Time drop':m.dr?'🎨 Drawing':'📝 Note')+' · '+ago(m.t)+((m.mine&&m.out&&m.opened)?' · 🎈 Popped':'');tx.appendChild(tn);tx.appendChild(ts);r.appendChild(tx);if(o.un){var d=document.createElement('span');d.className='udot';r.appendChild(d)}r.onclick=function(){openTh(o.k)};box.appendChild(r)})}
$('isearch').oninput=function(){ibUi()};
[].forEach.call($('ichips').children,function(b){b.onclick=function(){ifilt=b.dataset.f;[].forEach.call($('ichips').children,function(x){x.classList.toggle('on',x===b)});ibUi()}});
$('pacct').onclick=function(){$('pmenu').hidden=!$('pmenu').hidden};
$('pcomp').onclick=function(){$('pmenu').hidden=true;sub('write');if(!uname&&!editNm)return;var i=$('nm');if(editNm){editNm=false;uname=oldNm||uname;profUi();return}editNm=true;oldNm=uname;profUi();i.value=uname;nmStatus('Type a new name (max 8 letters). Tap ✏️ again to cancel',true);setTimeout(function(){try{i.scrollIntoView({block:'center'})}catch(e){}i.focus();i.select()},60)};
document.addEventListener('click',function(e){if(!e.target.closest('#prof'))$('pmenu').hidden=true});

/* body format: [[r:id]] reply marker, [[d:data]] drawing, [[k:ms]] time drop */
var RX=/^\s*(?:\[\[r:(\d+)\]\])?\s*(?:\[\[d:([A-Za-z0-9_.-]*)\]\])?\s*([\s\S]*)$/,B='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',PAL=['#111111','#e63946','#2563eb','#16a34a','#9333ea','#ff8a3d','#ffffff'],DMAX=360;
function dec(q){return q.split('.').map(function(w){var h=B.indexOf(w[0]);if(h<0||h>13)return null;var p=[];for(var i=1;i+1<w.length;i+=2){var x=B.indexOf(w[i]),y=B.indexOf(w[i+1]);if(x<0||y<0)return null;p.push([x,y])}return p.length?{c:h>>1,s:h&1,p:p}:null}).filter(Boolean)}
function enc(S){return S.map(function(k){return B[k.c*2+k.s]+k.p.map(function(a){return B[a[0]]+B[a[1]]}).join('')}).join('.')}
function dlen(S){var n=S.length?S.length-1:0;S.forEach(function(k){n+=1+2*k.p.length});return n}
function inkCoins(n){return Math.max(1,Math.ceil(n/6))}
function parse(b){var m=String(b||'').match(RX),d=m[2]?dec(m[2]):null,tx=m[3],k=/^\[\[k:(\d{10,14})(?::(\d{1,2}):(\d{2}):(\d{4})(\d{2})(\d{2}))?\]\]$/.exec(String(tx).trim()),tm=0,tk=null;if(k&&!d){tm=+k[1];tx='';if(k[2]!=null&&+k[2]<24&&+k[3]<60)tk={h:+k[2],m:+k[3],y:+k[4],mo:+k[5],d:+k[6]}}return{rp:m[1]?+m[1]:0,dr:d&&d.length?d:null,tm:tm,tk:tk,text:tx}}
function bodyCost(P){return P.tm?(P.tk?tPrice(P.tk.h,P.tk.m):5):P.dr?inkCoins(dlen(P.dr)):P.im?8:cost(P.text)}
function smp(p){for(var t=0;t<2;t++){if(p.length<3)return p;var q=[p[0]];for(var i=1;i<p.length-1;i++)q.push([(p[i-1][0]+2*p[i][0]+p[i+1][0])/4,(p[i-1][1]+2*p[i][1]+p[i+1][1])/4]);q.push(p[p.length-1]);p=q}return p}
var dfl=null;function gpf(ev){var r=dcv.getBoundingClientRect();return[(ev.clientX-r.left)/r.width*64-.5,(ev.clientY-r.top)/r.height*64-.5]}function gpq(f){return[Math.max(0,Math.min(63,Math.round(f[0]))),Math.max(0,Math.min(63,Math.round(f[1])))]}
function drawS(g,W,S){var u=W/64;g.clearRect(0,0,W,W);g.lineCap=g.lineJoin='round';S.forEach(function(k){g.strokeStyle=g.fillStyle=PAL[k.c]||'#111';var w=u*(k.s?2.6:1.2);g.lineWidth=w;var p=k.p.map(function(a){return[(a[0]+.5)*u,(a[1]+.5)*u]});p=smp(p);g.beginPath();if(p.length===1){g.arc(p[0][0],p[0][1],w/2,0,6.3);g.fill();return}g.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length-1;i++)g.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.lineTo(p[p.length-1][0],p[p.length-1][1]);g.stroke()})}
function heartBody(){var p=[];for(var i=0;i<=28;i++){var t=i/28*6.2832,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);p.push([Math.round(32+x*1.5),Math.round(30-y*1.5)])}return '[[d:'+enc([{c:1,s:1,p:p}])+']]'}

/* replies */
function find(id){for(var i=0;i<msgs.length;i++)if(msgs[i].id===id)return msgs[i]}
function snip(m){if(m.st==='secret'&&!m.mine&&!m.open)return '🤫 Secret note';return m.tm?'🕒 Time drop':m.dr?'🎨 Drawing':String(m.text).slice(0,40)}
function jump(id){var e=$('list').querySelector('[data-id="'+id+'"]');if(e){e.scrollIntoView({behavior:'smooth',block:'center'});e.classList.add('hl');setTimeout(function(){e.classList.remove('hl')},1200)}}
function fillBody(d,m){var q=d.querySelector('.rq'),t=d.querySelector('.txt');
 if(m.rp){var o=find(m.rp);q.textContent='↩ '+(o?(o.mine?'You':o.from)+': '+snip(o):'an earlier note');q.onclick=function(){jump(m.rp)}}
 if(m.dr){var c=document.createElement('canvas');c.width=c.height=320;c.className='dr';t.appendChild(c);drawS(c.getContext('2d'),320,m.dr)}else t.textContent=m.text}
function rbar(){$('rbar').hidden=!replyTo;if(replyTo)$('rtxt').textContent='↩ Replying to '+replyTo.name+': '+replyTo.sn}
function setReply(m){if(!uname){toast('Pick a free name first');return}
 var to=m.mine?(m.to&&m.to!=='Everyone'&&m.to!=='You'?m.to:'Everyone'):(m.dm?m.from:'Everyone');
 replyTo={id:m.id,name:m.mine?'your note':m.from,sn:snip(m)};$('who').value=to;addWho(to);rbar();sub('write');$('txt').focus();toast('Replying to '+replyTo.name)}
$('rx').onclick=function(){replyTo=null;rbar()};

/* drawing */
var DS=[],dcol=0,dsz=0,dcur=null,dcv=$('dcv'),dg=dcv.getContext('2d');
function dUi(){var n=dlen(DS),ink=n?inkCoins(n):0,st=ST[style][2];$('inkfill').style.width=Math.min(100,n/DMAX*100)+'%';$('dcost').textContent='Ink '+ink+' + style '+st+' = '+(ink+st)+' 🪙';$('dsend').textContent='Send · '+(ink+st)+' 🪙';dcv.style.background=hue||CARDCOL[style]||'#fff';drawS(dg,640,DS)}
Object.keys(ST).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=ST[k][0]+' '+ST[k][1]+' · '+ST[k][2];$('dst').appendChild(o)});
$('dst').onchange=function(){style=this.value;styleBtns();costUi();dUi()};
PAL.forEach(function(c,i){var e=document.createElement('i');e.style.background=c;if(!i)e.className='on';e.onclick=function(){dcol=i;[].forEach.call($('dpal').children,function(x){x.classList.remove('on')});e.classList.add('on')};$('dpal').appendChild(e)});
function gpt(ev){var r=dcv.getBoundingClientRect();return[Math.max(0,Math.min(63,Math.floor((ev.clientX-r.left)/r.width*64))),Math.max(0,Math.min(63,Math.floor((ev.clientY-r.top)/r.height*64)))]}
dcv.onpointerdown=function(ev){ev.preventDefault();try{dcv.setPointerCapture(ev.pointerId)}catch(e){}dfl=gpf(ev);dcur={c:dcol,s:dsz,p:[gpq(dfl)]};DS.push(dcur);dUi()};
dcv.onpointermove=function(ev){if(!dcur)return;var rf=gpf(ev);dfl=[dfl[0]+(rf[0]-dfl[0])*.45,dfl[1]+(rf[1]-dfl[1])*.45];var q=gpq(dfl),l=dcur.p[dcur.p.length-1];if(q[0]===l[0]&&q[1]===l[1])return;dcur.p.push(q);dUi()};
dcv.onpointerup=dcv.onpointercancel=function(){dcur=null};
$('dsz').onclick=function(){dsz=dsz?0:1;this.textContent='Brush: '+(dsz?'thick':'thin')};
$('dundo').onclick=function(){DS.pop();dUi()};$('dclr').onclick=function(){DS=[];dUi()};$('dx').onclick=function(){$('dsheet').hidden=true};
$('draw').onclick=function(){if(!uname){toast('Pick a free name first');$('nm').focus();return}DS=[];$('dst').value=style;$('dto').textContent='To: '+(($('who').value||'').trim()||'Everyone')+(replyTo?' · ↩ replying to '+replyTo.name:'')+' · more lines use more ink';$('dsheet').hidden=false;dUi()};
$('dsend').onclick=function(){if(!DS.length){toast('Draw something first');return}var c=inkCoins(dlen(DS))+ST[style][2];if(pts<c){errToast('Need '+c+' coins. Run to earn more');return}
 sendBody({body:(replyTo?'[[r:'+replyTo.id+']]':'')+'[[d:'+enc(DS)+']]',c:c,sty:style,btn:$('dsend'),done:function(){DS=[];$('dsheet').hidden=true}})};

/* message notifications (while the app is open or recently in the background) */
var NOTIF=false;try{NOTIF=localStorage.getItem('pn_notif')==='1'}catch(e){}
function notifOn(){return NOTIF&&'Notification' in window&&Notification.permission==='granted'}
function ntfUi(){var ok='Notification' in window;try{var nb=$('nbanner');if(nb)nb.hidden=!(ok&&!notifOn()&&Notification.permission==='default')}catch(e){}$('ntf').textContent=!ok?'🔕 Alerts not supported here':notifOn()?'🔔 Message alerts: On':Notification.permission==='denied'?'🔕 Blocked in browser settings':'🔔 Turn on message alerts'}
function notify(title,body,tag){var o={body:body,tag:tag||'pn',renotify:true,icon:'icon-192.png',badge:'icon-192.png',vibrate:[100,50,100]};
 if(navigator.serviceWorker&&navigator.serviceWorker.ready)navigator.serviceWorker.ready.then(function(r){return r.showNotification(title,o)}).catch(function(){try{new Notification(title,o)}catch(e){}});else try{new Notification(title,o)}catch(e){}}
function noteQ(r){if(!notifOn()||!document.hidden)return;var P=parse(r.body),b='Sent a note';notify(r.from_name+' sent you a note',(P.rp?'↩ ':'')+b,'pn-'+r.from_name)}
var VAPID='BMzCCQd_qtSs_Jweevo7wZaLOOf2eaGI0hUdqh2iQyJlRhMZ2oekV8qijSnp_Q0d80ZCfgtulWLh6W3e5jz886k';/* paste your VAPID public key here (see push-setup) */
function u8(k){var p='='.repeat((4-k.length%4)%4),b=atob((k+p).replace(/-/g,'+').replace(/_/g,'/')),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function pushSub(){if(!VAPID||!notifOn()||!uname||!navigator.serviceWorker||!('PushManager' in window))return;
 navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription().then(function(x){return x||r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)})})}).then(function(x){return sb('rpc/pn_push_save',{p_name:uname,p_dev:DEV,p_sub:x.toJSON()})}).catch(function(){})}
function pushOff(){try{sb('rpc/pn_push_off',{p_dev:DEV}).catch(function(){});navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(x){if(x)x.unsubscribe()}).catch(function(){})}catch(e){}}
$('nbanner').onclick=function(){$('ntf').click()};
$('ntf').onclick=function(){if(!('Notification' in window)){toast('Add the app to your home screen to get alerts');return}
 if(notifOn()){NOTIF=false;try{localStorage.setItem('pn_notif','0')}catch(e){}pushOff();ntfUi();toast('Message alerts off');return}
 Notification.requestPermission().then(function(p){if(p==='granted'){NOTIF=true;try{localStorage.setItem('pn_notif','1')}catch(e){}pushSub();toast('Message alerts on');notify('PlayChat','Alerts are on 🎈','pn-test')}else toast('Alerts were not allowed');ntfUi()})};
/* 12-hour streak: one note per 12h window; send in the next 12h (12-24h after the last) to keep it */
var SYM='pip',SYMS=['pip','orbit','spark','swirl','bloom','wave'],MS={3:20,7:50,14:100,30:250,60:500,100:1000},MSL=[3,7,14,30,60,100];
var SART={
 pip:'<circle cx="12" cy="12" r="6.5" fill="#ff6fae"/><circle cx="9.6" cy="9.6" r="1.9" fill="#fff" opacity=".75"/><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3M4.8 4.8l2 2M17.2 17.2l2 2M19.2 4.8l-2 2M6.8 17.2l-2 2" stroke="#ff6fae" stroke-width="1.8" stroke-linecap="round"/>',
 orbit:'<circle cx="12" cy="12" r="4.2" fill="#4aa3ff"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-28 12 12)" fill="none" stroke="#9b6bff" stroke-width="1.8"/><circle cx="19.6" cy="7.6" r="2" fill="#ffcf4a"/>',
 spark:'<path d="M12 1.5l2.4 8.1 8.1 2.4-8.1 2.4-2.4 8.1-2.4-8.1-8.1-2.4 8.1-2.4z" fill="#ffcf4a" stroke="#ff9a3d" stroke-width="1" stroke-linejoin="round"/><circle cx="19.5" cy="4.5" r="1.6" fill="#ff6fae"/>',
 swirl:'<path d="M12 3a9 9 0 1 1-9 9" fill="none" stroke="#25c2b5" stroke-width="2.6" stroke-linecap="round"/><path d="M12 8a4 4 0 1 1-4 4" fill="none" stroke="#9b6bff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="12" r="1.3" fill="#ff6fae"/>',
 bloom:'<g fill="#ff8a3d" opacity=".92"><circle cx="12" cy="6.4" r="4.2"/><circle cx="17.4" cy="10.4" r="4.2"/><circle cx="15.3" cy="16.8" r="4.2"/><circle cx="8.7" cy="16.8" r="4.2"/><circle cx="6.6" cy="10.4" r="4.2"/></g><circle cx="12" cy="12" r="3.2" fill="#ffe14d"/>',
 wave:'<rect x="2" y="2" width="20" height="20" rx="7" fill="#2fc58a"/><path d="M5 10.5q2-3 4 0t4 0 4 0M5 15.5q2-3 4 0t4 0 4 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
 due:'<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="4.5 3.4" stroke-linecap="round"/>'};
function SI(px,id){id=id||SYM;return '<svg width="'+(px||16)+'" height="'+(px||16)+'" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-3px;flex:none">'+SART[id]+'</svg>'}
function DUE(px){return SI(px||14,'due')}
try{SYM=localStorage.getItem('pn_sym')||SYM}catch(e){}if(SYMS.indexOf(SYM)<0)SYM='pip';
function nb(n){for(var i=0;i<MSL.length;i++)if(MSL[i]>n)return MSL[i]+' (+'+MS[MSL[i]]+' 🪙)';return (Math.floor(n/100)+1)*100+' (+1000 🪙)'}
SYMS.forEach(function(y){var b=document.createElement('button');b.type='button';b.dataset.id=y;b.title=y.charAt(0).toUpperCase()+y.slice(1);b.innerHTML=SI(22,y);b.onclick=function(){SYM=y;try{localStorage.setItem('pn_sym',y)}catch(e){}symUi();stkUi()};$('symrow').appendChild(b)});
function symUi(){[].forEach.call($('symrow').children,function(b){b.classList.toggle('on',b.dataset.id===SYM)})}
var STK={n:0,t:0},H12=432e5;try{STK=JSON.parse(localStorage.getItem('pn_streak'))||STK}catch(e){}
function hm(ms){var m=Math.ceil(ms/6e4),h=Math.floor(m/60);return(h?h+'h ':'')+(m%60)+'m'}
/* ---- streaks are one-to-one: both people must send each other a note on the same day ---- */
function dkey(t){var d=new Date(t);return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function msLeft(){var d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d}
function pStreak(name){var D={},nl=String(name).toLowerCase();
 msgs.forEach(function(m){if(thKey(m).toLowerCase()!==nl||nl==='everyone')return;var k=dkey(m.t),o=D[k]||(D[k]={me:0,th:0});if(m.mine)o.me=1;else o.th=1});
 HITS.forEach(function(h){if(h.k.toLowerCase()!==nl)return;var k=dkey(h.t),o=D[k]||(D[k]={me:0,th:0});if(h.mine)o.me=1;else o.th=1});
 var c=new Date();c.setHours(12,0,0,0);var t0=D[dkey(c)]||{},both=!!(t0.me&&t0.th);if(!both)c.setDate(c.getDate()-1);
 var n=0;while(true){var o=D[dkey(c)];if(o&&o.me&&o.th){n++;c.setDate(c.getDate()-1)}else break}
 return{n:n,today:both,me:!!t0.me,th:!!t0.th}}
function allStreaks(){var N={};msgs.forEach(function(m){var k=thKey(m);if(k!=='Everyone')N[k]=1});HITS.forEach(function(h){N[h.k]=1});return Object.keys(N).map(function(k){var q=pStreak(k);q.k=k;return q})}
function stkAward(all){var aw={};try{aw=JSON.parse(localStorage.getItem('pn_sb')||'{}')||{}}catch(e){}var today=dkey(Date.now()),ch=0;
 all.forEach(function(q){if(!q.today||q.n<2||aw[q.k]===today)return;var bn=MS[q.n]||(q.n>100&&q.n%100===0?1000:0);aw[q.k]=today;ch=1;
  if(bn){pts+=bn;wal(true);toGame({t:'set',v:pts})}
  if(bn){toast(q.n+'-day streak with '+q.k+' · +'+bn+' 🪙 bonus!');confetti(innerWidth/2,innerHeight/3,120)}});
 if(ch)try{localStorage.setItem('pn_sb',JSON.stringify(aw))}catch(e){}}
function stkUi(){var all=allStreaks();try{stkAward(all)}catch(e){}
 var live=all.filter(function(q){return q.n>=2}).sort(function(a,b){return b.n-a.n}),best=live.length?live[0].n:0,risk=live.some(function(q){return !q.today});
 
 $('stkbar').innerHTML=live.length?live.map(function(q){return esc(q.k)+' '+(q.today?'':DUE(12))+SI(14)+q.n}).join(' · ')+' · bonus coins at 3 days':SI(14)+' Streaks are with one friend: you both send each other a note (or 🕒 time) every day. Bonus coins at 3 days.'}
function stkTick(to){if(!to||to==='Everyone')return '';var q=pStreak(to);stkUi();if(q.today)return q.n>=2?q.n+'-day streak with '+to:'Day 1 done with '+to;return 'Waiting for '+to+' to send one back today'}
function stkBadge(name,px){if(!name||String(name).toLowerCase()==='everyone')return '';var q=pStreak(name);px=px||14;if(q.n>=1)return ' '+(q.today?'':DUE(px-1)+' ')+SI(px)+' '+q.n;if(q.me)return ' <span style="opacity:.55">'+SI(px)+'</span>';return ''}
function stkLine(name){if(!name||name==='Everyone')return '';var q=pStreak(name);
 if(q.n>=1&&q.today)return q.n+'-day streak · you both sent today ✔';
 if(q.n>=1)return q.n+'-day streak · '+(q.me?'waiting for '+name:'send a note today')+' · '+hm(msLeft())+' left';
 return q.me&&!q.th?'Waiting for '+name+' to reply to start a streak':q.th&&!q.me?name+' sent today · reply to start a streak':'Send each other a note every day to start a streak'}


/* Preview button: only shows on devices opened once with ?preview (turn off with ?preview=off) */
(function(){var on=false;try{var q=new URLSearchParams(location.search).get('preview');if(q==='off')localStorage.removeItem('pn_preview');else if(q!==null)localStorage.setItem('pn_preview','1');on=localStorage.getItem('pn_preview')==='1'}catch(e){}$('demo').hidden=!on;if(!on)$('demo').style.display='none'})();
$('demo').onclick=function(){var DR=0;
 var s=[['Mia','Meet at the park at 5','pop'],['Dev','Poke! New high score?','poke'],['Sam','I got you a gift','secret'],['Mia','Here comes a paper plane','plane'],['Dev','Challenge accepted','plane'],['Mia','Three in a row','poke'],['Sam','Boom, big news','boom'],['Dev','Spinning in to say hi','spin'],['Sam','Rainy day vibes','rain'],['Mia','Sending love','love'],['Dev','You are a legend','nova'],['Dev','[[r:{R}]]I will be there!','poke'],['Mia',heartBody(),'love']];
 s.forEach(function(x,i){setTimeout(function(){var pid=post(x[0],String(x[1]).replace('{R}',DR),x[2]);if(i==0)DR=pid;if(i==3)toast('Senders who use the most coins move to the top')},i*1100)})};
['😂','❤️','🥳','🎉','😮','👀','🙏','🤪'].forEach(function(e){var b=document.createElement('button');b.textContent=e;b.onclick=function(){$('txt').value+=e;$('txt').focus();costUi()};$('emo').appendChild(b)});
['','#f5b82e','#e63946','#2fc58a','#4aa3ff','#ffffff','#ff8a3d'].forEach(function(c){var s=document.createElement('i');s.style.background=c||'conic-gradient(#ff5a4f,#ffcf4a,#2fc58a,#4aa3ff,#9b6bff,#ff5a4f)';s.title=c?'Colour':'Auto colour';if(!c)s.className='on';s.onclick=function(){hue=c;[].forEach.call($('sw').children,function(x){x.classList.remove('on')});s.classList.add('on')};$('sw').appendChild(s)});
if(!RM)for(var i=0;i<16;i++){var bb=document.createElement('span'),z=20+Math.random()*50;bb.style.cssText='left:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;background:'+['#f5b82e','#e63946','#2fc58a','#4aa3ff','#ffffff','#ff8a3d'][i%6]+';animation-duration:'+(12+Math.random()*14)+'s;animation-delay:-'+Math.random()*20+'s;--dx:'+(Math.random()*80-40)+'px';$('bg').appendChild(bb)}
$('snd').onclick=function(){MUTE=!MUTE;this.textContent=MUTE?'🔇':'🔊'};
styleBtns();wal(false);costUi();sentRender();symUi();stkUi();setInterval(stkUi,30000);ntfUi();setTimeout(pushSub,4000);

/* ===== extras: reactions, voice, capsule, vanish, challenge, board, tiers ===== */
var XR={},XE=['🔥','😂','❤️','😮','👏','👍'],XT=Date.now();
function addReact(rx,from){var o=XR[rx.id]||(XR[rx.id]={}),a=o[rx.e]||(o[rx.e]=[]);if(a.indexOf(from)<0)a.push(from)}
function rmReact(id,e,from){var o=XR[id];if(!o||!o[e])return;o[e]=o[e].filter(function(n){return n!==from});if(!o[e].length)delete o[e]}
function xTxt(P,mine){if(P.ux&&P.ux>Date.now()&&!mine)return '⏳';if(P.vo&&!P.text)return '🎤 Voice note';if(P.im&&!P.text)return '🖼️ Card';return P.text}
var _parse=parse;
parse=function(b){var P=_parse(b),t=String(P.text||''),m;
 if((m=/\[\[x:(\d+):([^\]\s]{1,24})\]\]/.exec(t))){P.rx={id:+m[1],e:m[2]};t=t.replace(m[0],'')}
 if((m=/\[\[v:([wm]):([A-Za-z0-9+\/=]+)\]\]/.exec(t))){P.vo={m:m[1],d:m[2]};t=t.replace(m[0],'')}
 if((m=/\[\[i:([A-Za-z0-9+\/=]+)\]\]/.exec(t))){P.im=m[1];t=t.replace(m[0],'')}
 if((m=/\[\[u:(\d{10,14})\]\]/.exec(t))){P.ux=+m[1];t=t.replace(m[0],'')}
 if((m=/\[\[e:(\d{10,14})\]\]/.exec(t))){P.ex=+m[1];t=t.replace(m[0],'')}
 P.text=t;return P};
var _th=thMsgs;thMsgs=function(){var n=Date.now();return _th().filter(function(m){return !(m.ex&&m.ex<=n)})};
var _feed=feed;feed=function(){_feed();try{xdec()}catch(e){}};
function fmtT(t){return new Date(t).toLocaleString([],{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}
function xdec(){var box=$('list'),now=Date.now();[].forEach.call(box.querySelectorAll('.msg[data-id]'),function(d){if(d.classList.contains('newb'))return;var m=find(+d.dataset.id);if(!m)return;
 if(m.ux&&m.ux>now&&!m.mine){d.onclick=null;d.innerHTML='<div class="meta"><span><b>'+esc(m.from)+'</b></span></div><div class="xlock"><b>⏳ Time capsule</b><small>Opens '+fmtT(m.ux)+'</small></div>';return}
 var tags=[];if(m.ux&&m.mine&&m.ux>now)tags.push('⏳ Opens '+fmtT(m.ux));if(m.ex)tags.push('💨 Vanishes in '+hm(m.ex-now));
 if(m.im){var t2=d.querySelector('.txt');if(t2){t2.textContent='';var im=document.createElement('img');im.alt='Card';im.src='data:image/jpeg;base64,'+m.im;im.setAttribute('style','display:block;max-width:100%;max-height:340px;border-radius:12px;margin:2px auto');t2.appendChild(im)}}
 if(m.vo){var t=d.querySelector('.txt');if(t){t.textContent='';var a=document.createElement('audio');a.controls=true;a.preload='none';a.src='data:'+(m.vo.m==='m'?'audio/mp4':'audio/webm')+';base64,'+m.vo.d;a.onclick=function(ev){ev.stopPropagation()};t.appendChild(a)}}
 if(tags.length){var g=document.createElement('div');g.className='xtag';g.textContent=tags.join(' · ');d.appendChild(g)}
 var o=XR[m.id];if(o&&Object.keys(o).length){var cw=document.createElement('div');cw.className='xchips';Object.keys(o).forEach(function(e){var b=document.createElement('button');b.type='button';b.className='xc'+(o[e].indexOf(uname)>=0?' me':'');b.textContent=e+' '+o[e].length;b.onclick=function(ev){ev.stopPropagation();if(o[e].indexOf(uname)<0)sendReact(m,e)};cw.appendChild(b)});d.appendChild(cw)}})}
setInterval(function(){var n=Date.now(),ch=0;msgs.forEach(function(m){if((m.ex&&m.ex>XT&&m.ex<=n)||(m.ux&&m.ux>XT&&m.ux<=n)){ch=1;if(m.raw!==undefined&&m.ux&&m.ux<=n)m.text=m.raw}});XT=n;if(ch)renderAll();chUi()},15000);

/* --- reactions (cost 1 coin, sent as a tiny hidden note) --- */
function sendReact(m,e){if(!uname){toast('Pick a free name first');return}
 var to=m.mine?(m.to&&m.to!=='Everyone'&&m.to!=='You'?m.to:'Everyone'):(m.dm?m.from:'Everyone');
 if(pts<1){toast('Need 1 coin to react. Run to earn more');return}
 var body='[[x:'+m.id+':'+e+']]';pts-=1;if(window.WL)WL.mark(-1);wal(true);toGame({t:'set',v:pts});addReact({id:m.id,e:e},uname);feed();
 sb('rpc/pn_send',{p_from:uname,p_dev:DEV,p_to:to,p_body:body,p_style:'pop',p_coins:1,p_col:hue}).then(function(id){ingest({id:id,from_name:uname,to_name:to,body:body,style:'pop',coins:1,col:hue},{mine:true});toast('Reacted '+e+' · −1 coin')})
 .catch(function(){pts+=1;if(window.WL)WL.mark(1);wal(true);toGame({t:'set',v:pts});rmReact(m.id,e,uname);feed();toast('Could not send the reaction')})}
var xp=document.createElement('div');xp.id='xrpick';xp.hidden=true;document.body.appendChild(xp);
function xEmo(s){s=String(s||'');var seg=null;try{seg=new Intl.Segmenter(undefined,{granularity:'grapheme'})}catch(er){}
 var arr=seg?Array.from(seg.segment(s),function(x){return x.segment}):(s.match(/\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*|[\u{1F1E6}-\u{1F1FF}]{2}/gu)||[]);
 for(var i=0;i<arr.length;i++)if(/\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}]|^[0-9#*]\uFE0F?\u20E3$/u.test(arr[i]))return arr[i].slice(0,24);return ''}
function xRecent(){var r=[];try{r=JSON.parse(localStorage.getItem('pn_xre')||'[]')||[]}catch(er){}return r}
function xList(){var o=[];xRecent().concat(XE).forEach(function(x){if(o.indexOf(x)<0&&o.length<6)o.push(x)});return o}
function xUse(m,x){var r=xRecent().filter(function(y){return y!==x});r.unshift(x);try{localStorage.setItem('pn_xre',JSON.stringify(r.slice(0,24)))}catch(er){}sendReact(m,x)}
/* full emoji set, built from Unicode ranges and filtered to what this phone can draw */
var XCAT=[
['😀','Faces',[[0x1F600,0x1F64F],[0x1F910,0x1F92F],[0x1F970,0x1F97A],[0x1FAE0,0x1FAE8],[0x1F9D0]],['☺️','☹️']],
['👍','People',[[0x1F440,0x1F480],[0x1F485,0x1F487],[0x1F4AA],[0x1F90C],[0x1F90F],[0x1F918,0x1F91F],[0x1F926],[0x1F930,0x1F939],[0x1F9B4,0x1F9B7],[0x1F9D1,0x1F9DF],[0x1FAC0,0x1FAC5],[0x1FAF0,0x1FAF8]],['✌️','☝️','✍️']],
['❤️','Hearts',[[0x1F493,0x1F49F],[0x1F90D,0x1F90E],[0x1F9E1]],['❤️','❣️','❤️‍🔥','❤️‍🩹','♥️']],
['🐶','Nature',[[0x1F300,0x1F32C],[0x1F330,0x1F344],[0x1F400,0x1F43E],[0x1F980,0x1F9AE],[0x1FAB0,0x1FABF]],['☀️','☁️','❄️','☃️','☘️','🕷️','🐿️','🕊️']],
['🍕','Food',[[0x1F32D,0x1F32F],[0x1F345,0x1F37F],[0x1F950,0x1F96F],[0x1F9C0,0x1F9CB],[0x1FAD0,0x1FADB]],['☕','🌶️','🍽️']],
['⚽','Fun',[[0x1F380,0x1F393],[0x1F3A0,0x1F3CA],[0x1F3CF,0x1F3D3],[0x1F3F8,0x1F3FA],[0x1F93A,0x1F94F],[0x1F9E8],[0x1F9FF],[0x1FA80,0x1FA8A]],['🎮','🕹️','🏆','🎖️']],
['🚗','Travel',[[0x1F3E0,0x1F3F0],[0x1F5FA,0x1F5FF],[0x1F680,0x1F6C5],[0x1F6CC],[0x1F6D0,0x1F6D7],[0x1F6DC,0x1F6DF],[0x1F6EB,0x1F6EC],[0x1F6F4,0x1F6FC]],['✈️','🏖️','🏔️','🚘']],
['💡','Things',[[0x1F4A1],[0x1F4B0,0x1F4FF],[0x1F550,0x1F567],[0x231A,0x231B],[0x23E9,0x23F3],[0x1F9E2,0x1F9E7],[0x1F9E9,0x1F9FE],[0x1FA70,0x1FA7C],[0x1FA90,0x1FAAF]],['📷','⏰','⚙️','✉️','✏️','🖊️']],
['✨','Symbols',[[0x2600,0x27BF],[0x2B1B,0x2B1C],[0x2B50],[0x2B55],[0x1F4A2,0x1F4A9],[0x1F4AB,0x1F4AF],[0x1F500,0x1F53D],[0x1F7E0,0x1F7EB]],['✔️','✖️','⚠️','♻️','™️','©️','®️','☢️','☮️','☯️']],
['🏳️','Flags',[],['🏁','🚩','🎌','🏴','🏳️','🏳️‍🌈','🏳️‍⚧️','🏴‍☠️']]];
var XFL='AC AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CP CR CU CV CW CX CY CZ DE DG DJ DK DM DO DZ EA EC EE EG EH ER ES ET EU FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU IC ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TA TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM UN US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ');
var XTONES=['','\u{1F3FB}','\u{1F3FC}','\u{1F3FD}','\u{1F3FE}','\u{1F3FF}'],XTC=['#ffc83d','#f7d9bf','#e5b98f','#c68e5f','#96603a','#5a3a24'],XMEM={},XCV=null,XREF=0;
function xHash(ch){var c=XCV;c.clearRect(0,0,36,36);c.fillText(ch,2,28);var d=c.getImageData(0,0,36,36).data,h=0,n=0;for(var i=3;i<d.length;i+=4){if(d[i]){n++;h=(h*31+i+d[i])|0}}return n?h:0}
function xOk(ch){try{if(XCV===null){var cv=document.createElement('canvas');cv.width=cv.height=36;XCV=cv.getContext('2d',{willReadFrequently:true});XCV.font='28px sans-serif';XCV.textBaseline='alphabetic';if(!xHash('😀'))XCV=false;else XREF=xHash('\u{10FFFE}')}
 if(XCV===false)return true;var h=xHash(ch);return h!==0&&h!==XREF}catch(er){return true}}
function xChars(k){if(XMEM[k])return XMEM[k];var c=XCAT[k],o=[];
 if(c[1]==='Flags'){o=c[3].slice();XFL.forEach(function(cc){o.push(String.fromCodePoint(cc.charCodeAt(0)+127397,cc.charCodeAt(1)+127397))})}
 else{c[2].forEach(function(r){for(var p=r[0],e=r[1]||r[0];p<=e;p++){var ch=String.fromCodePoint(p);if(/\p{Emoji_Presentation}/u.test(ch)&&xOk(ch)&&o.indexOf(ch)<0)o.push(ch)}});
  (c[3]||[]).forEach(function(x){if(o.indexOf(x)<0)o.push(x)})}
 XMEM[k]=o;return o}
xp.onclick=function(ev){ev.stopPropagation()};
function xBig(m){var rc=xRecent(),T=[],cur=0,tone='';try{tone=localStorage.getItem('pn_xtone')||''}catch(er){}
 xp.className='big';xp.style.top='';
 xp.innerHTML='<div class="xtabs"></div><div class="xgrid"></div><div class="xtones"></div><input id="xrin" type="text" maxlength="16" placeholder="Or open your keyboard and tap any emoji…" autocomplete="off">';
 var tb=xp.querySelector('.xtabs'),gr=xp.querySelector('.xgrid'),tn=xp.querySelector('.xtones'),inp=xp.querySelector('#xrin');
 if(rc.length)T.push({i:'🕘',g:function(){return xRecent()}});
 XCAT.forEach(function(c,k){T.push({i:c[0],p:c[1]==='People',g:function(){return xChars(k)}})});
 function toned(ch){if(!tone)return ch;var b=ch.replace(/\uFE0F/g,'');return(Array.from(b).length===1&&/\p{Emoji_Modifier_Base}/u.test(b))?b+tone:ch}
 function show(k){cur=k;tb.innerHTML=T.map(function(t,j){return '<button type="button" data-k="'+j+'"'+(j===k?' class="on"':'')+'>'+t.i+'</button>'}).join('');
  var t=T[k];gr.innerHTML=t.g().map(function(ch){return '<button type="button">'+(t.p?toned(ch):ch)+'</button>'}).join('');gr.scrollTop=0;
  tn.hidden=!t.p;tn.innerHTML=t.p?XTONES.map(function(x,j){return '<button type="button" data-t="'+x+'" style="background:'+XTC[j]+'"'+(x===tone?' class="on"':'')+' aria-label="Skin tone '+j+'"></button>'}).join(''):''}
 tb.onclick=function(ev){var b=ev.target.closest('button');if(b)show(+b.dataset.k)};
 gr.onclick=function(ev){var b=ev.target.closest('button');if(!b)return;xp.hidden=true;xp.className='';xUse(m,b.textContent)};
 tn.onclick=function(ev){var b=ev.target.closest('button');if(!b)return;tone=b.dataset.t||'';try{localStorage.setItem('pn_xtone',tone)}catch(er){}show(cur)};
 inp.oninput=function(){var x=xEmo(inp.value);if(x){inp.blur();xp.hidden=true;xp.className='';xUse(m,x)}else if(inp.value.length>2)inp.value=''};
 show(0)}
function xpick(d){var m=find(+d.dataset.id);if(!m)return;var L=xList();
 xp.className='';
 xp.innerHTML=L.map(function(x){return '<button type="button" class="xq">'+x+'</button>'}).join('')+'<button type="button" class="xmore" aria-label="All emojis">＋</button>';
 [].forEach.call(xp.querySelectorAll('.xq'),function(b,i){b.onclick=function(ev){ev.stopPropagation();xp.hidden=true;xUse(m,L[i])}});
 xp.querySelector('.xmore').onclick=function(ev){ev.stopPropagation();xBig(m)};
 var r=d.getBoundingClientRect();xp.style.top=Math.max(8,r.top-56)+'px';xp.hidden=false;if(navigator.vibrate)try{navigator.vibrate(20)}catch(er){}}
document.addEventListener('click',function(e){if(!e.target.closest('#xrpick'))xp.hidden=true});
(function(){var L=$('list'),tmr=0,sx=0,sy=0,held=false;
 L.addEventListener('pointerdown',function(e){var d=e.target.closest('.msg[data-id]');if(!d||d.classList.contains('newb')||e.target.closest('audio,.xc'))return;held=false;sx=e.clientX;sy=e.clientY;clearTimeout(tmr);tmr=setTimeout(function(){held=true;xpick(d)},480)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(t){L.addEventListener(t,function(){clearTimeout(tmr)})});
 L.addEventListener('pointermove',function(e){if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>10)clearTimeout(tmr)});
 L.addEventListener('click',function(e){if(held){e.stopPropagation();e.preventDefault();held=false}},true);
 L.addEventListener('contextmenu',function(e){if(e.target.closest('.msg[data-id]'))e.preventDefault()})})();

/* --- capsule + vanish markers added to outgoing notes --- */
var _sendBody=sendBody;
sendBody=function(o){var b=String(o.body||'');
 if(b.indexOf('[[k:')<0&&b.indexOf('[[x:')<0){var u=$('xcap').value?new Date($('xcap').value).getTime():0,v=+$('xvan').value||0;
  if(u&&u<=Date.now())u=0;if(u)b+='[[u:'+u+']]';if(v)b+='[[e:'+(Math.max(u,Date.now())+v)+']]';o.body=b;
  var d0=o.done;o.done=function(){d0();$('xcap').value='';$('xvan').value='0'}}
 _sendBody(o)};

/* --- voice notes (max 3 seconds, tiny file) --- */
var REC=null,RCH=[],RT0=0,RTMR=0,VOICE=null;
function mimeP(){var c=[['audio/webm;codecs=opus','w'],['audio/webm','w'],['audio/mp4','m']];if(!window.MediaRecorder)return null;for(var i=0;i<c.length;i++)if(MediaRecorder.isTypeSupported(c[i][0]))return c[i];return null}
function vCost(){return VOICE?VOICE.s*5+ST[style][2]:0}
function vUi(){var b=$('xmic');b.textContent=REC?'⏹ Recording… tap to stop':VOICE?'🎤 Send voice · '+vCost()+' 🪙':'🎤 Record voice';b.classList.toggle('rec',!!REC);$('xdisc').hidden=!VOICE}
function stopRec(){if(REC&&REC.state==='recording')REC.stop()}
$('xdisc').onclick=function(){VOICE=null;vUi()};
$('xmic').onclick=function(){
 if(VOICE){if(!uname){toast('Pick a free name first');return}var c=vCost();if(pts<c){errToast('Need '+c+' coins. Run to earn more');return}
  sendBody({body:(replyTo?'[[r:'+replyTo.id+']]':'')+'[[v:'+VOICE.m+':'+VOICE.d+']]',c:c,sty:style,btn:$('xmic'),done:function(){VOICE=null;vUi()}});return}
 if(REC){stopRec();return}
 var mp=mimeP();if(!mp||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Voice notes are not supported on this browser');return}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){RCH=[];REC=new MediaRecorder(st,{mimeType:mp[0],audioBitsPerSecond:8000});RT0=Date.now();
  REC.ondataavailable=function(e){if(e.data&&e.data.size)RCH.push(e.data)};
  REC.onstop=function(){st.getTracks().forEach(function(t){t.stop()});clearInterval(RTMR);var secs=Math.min(3,Math.max(1,Math.round((Date.now()-RT0)/1000))),fr=new FileReader();
   fr.onload=function(){var d=String(fr.result).split(',')[1]||'';REC=null;if(!d||d.length>12000){toast('Recording too big, try a shorter one');VOICE=null}else VOICE={m:mp[1],d:d,s:secs};vUi()};fr.readAsDataURL(new Blob(RCH,{type:mp[0]}))};
  REC.start();vUi();RTMR=setInterval(function(){if((Date.now()-RT0)>=3000)stopRec()},150)}).catch(function(){toast('Allow the microphone to record a voice note')})};

/* --- daily challenge --- */
var CHL=[{t:'Send a 🕒 time drop',f:function(P){return !!P.tm}},{t:'Send a drawing',f:function(P){return !!P.dr}},{t:'Send a voice note',f:function(P){return !!P.vo}},
 {t:'Send a note with 5 or more words',f:function(P){return String(P.text).trim().split(/\s+/).length>=5}},{t:'Send notes to 2 different friends',f:'two'},
 {t:'Send a time capsule note',f:function(P){return !!P.ux}},{t:'React to a note (hold a note)',f:function(P){return !!P.rx}},{t:'Send a vanishing note',f:function(P){return !!P.ex}}],CHW=15;
function chDay(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)}
function chState(){var s={};try{s=JSON.parse(localStorage.getItem('pn_ch')||'{}')||{}}catch(e){}if(s.d!==chDay())s={d:chDay(),done:0,to:[]};return s}
function chSave(s){try{localStorage.setItem('pn_ch',JSON.stringify(s))}catch(e){}}
function chUi(){var el=$('xchal');if(!el)return;var s=chState(),q=CHL[chDay()%CHL.length];
 el.innerHTML=s.done?'<b>✅ Daily challenge done</b><span>+'+CHW+' 🪙 earned · new one tomorrow</span>':'<b>🎯 Today’s challenge</b><span>'+q.t+(q.f==='two'?' ('+s.to.length+'/2)':'')+' · +'+CHW+' 🪙</span>';el.classList.toggle('done',!!s.done)}
function chalChk(r){var s=chState();if(s.done)return;var q=CHL[chDay()%CHL.length],P=parse(r.body),ok=false;
 if(q.f==='two'){var to=r.to_name;if(to&&to!=='Everyone'&&s.to.indexOf(to)<0)s.to.push(to);ok=s.to.length>=2}else ok=!!q.f(P);
 if(ok){s.done=1;pts+=CHW;wal(true);toGame({t:'set',v:pts});toast('Challenge done · +'+CHW+' 🪙');confetti(innerWidth/2,innerHeight/3,100)}
 chSave(s);chUi()}
var _ing=ingest;ingest=function(r,o){var ok=_ing(r,o);if(ok&&o&&o.mine)try{chalChk(r)}catch(e){}return ok};
(function(){var p=$('p-write'),d=document.createElement('div');d.id='xchal';p.insertBefore(d,p.firstChild);chUi()})();

/* --- weekly board + streak tiers --- */
var _sub=sub;
sub=function(p){$('p-board').classList.remove('on');_sub(p);if(p==='board'){$('p-board').classList.add('on');boardUi()}};
function boardUi(){var wk=Date.now()-7*864e5,S={},N={};msgs.forEach(function(m){if(+m.t<wk)return;S[m.from]=(S[m.from]||0)+(m.c||0);N[m.from]=(N[m.from]||0)+1});
 var rk=Object.keys(S).sort(function(a,b){return S[b]-S[a]||(a<b?-1:1)}).slice(0,10),md=['🥇','🥈','🥉'];
 var st=allStreaks().filter(function(q){return q.n>=1}).sort(function(a,b){return b.n-a.n}).slice(0,5);
 var h='<h3>Top senders this week</h3><p class="hint">Coins used in notes you can see.</p>'+(rk.length?'<ol class="xrank">'+rk.map(function(k,i){return '<li'+(isMe(k)?' class="me"':'')+'><span class="rn">'+(md[i]||(i+1))+'</span><b>'+esc(k)+'</b><span class="rv">'+S[k]+' 🪙 · '+N[k]+' notes</span></li>'}).join('')+'</ol>':'<p class="hint">No notes yet this week.</p>');
 h+='<h3>Longest streaks</h3>'+(st.length?'<ol class="xrank">'+st.map(function(q,i){return '<li><span class="rn">'+(md[i]||(i+1))+'</span><b>'+esc(q.k)+'</b><span class="rv">'+q.n+' days'+stkBadge(q.k,12).replace(/^[\s\S]*?(?= <span class="xtier|$)/,'')+'</span></li>'}).join('')+'</ol>':'<p class="hint">Send a note to a friend every day to start a streak. Tiers: bronze 3 days, silver 7, gold 30.</p>');
 $('xboard').innerHTML=h}
var _sbadge=stkBadge;stkBadge=function(name,px){var s=_sbadge(name,px);if(!name||String(name).toLowerCase()==='everyone')return s;var q=pStreak(name),t=q.n>=30?'gold':q.n>=7?'silver':q.n>=3?'bronze':'';return s+(t?' <span class="xtier '+t+'">'+t+'</span>':'')};
vUi();

/* ================= Swipe viewer, style collection, daily game challenge ================= */
(function(){
var css=document.createElement('style');
css.textContent='#swv,#clv{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;color:#fff;background:linear-gradient(160deg,#1d1b3a,#0e0d22);padding:calc(10px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));touch-action:none}'+
'#clv{overflow-y:auto;touch-action:pan-y}'+
'.xhd{display:flex;align-items:center;gap:10px;font:800 15px -apple-system,BlinkMacSystemFont,sans-serif}.xhd b{flex:1}'+
'.xhd button{border:0;border-radius:999px;width:36px;height:36px;font-size:18px;background:rgba(255,255,255,.15);color:#fff}'+
'#swst{flex:1;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden}'+
'.swc{position:absolute;width:100%;max-width:440px;max-height:100%;overflow:auto;box-sizing:border-box;padding:18px;border:3px solid #000;border-radius:22px;box-shadow:6px 6px 0 #000;color:#000;font:700 1.35rem/1.35 -apple-system,BlinkMacSystemFont,sans-serif;text-align:left;touch-action:none}'+
'.swc .swm{display:flex;justify-content:space-between;gap:8px;font-size:.8rem;font-weight:700;opacity:.8;margin-bottom:10px}'+
'.swc .txt{word-break:break-word}.swc .dr{width:100%;height:auto;display:block}.swc .rq{font-size:.8rem;opacity:.7;margin-bottom:6px}'+
'.swc.swlock .txt{filter:blur(9px)}.swc.swlock:after{content:"Tap to reveal the secret";position:absolute;left:0;right:0;top:50%;text-align:center;font-weight:800;font-size:1rem}'+
'.swb{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:8px}.swb button{border:0;border-radius:999px;padding:10px 16px;font:800 15px -apple-system,BlinkMacSystemFont,sans-serif;background:rgba(255,255,255,.16);color:#fff}'+
'.swb button.pri{background:#ff7a00}.swh{text-align:center;font:600 12px -apple-system,BlinkMacSystemFont,sans-serif;opacity:.65;margin-top:6px}'+
'.xbtns{display:flex;gap:8px;margin:0 0 10px}.xbtns button{flex:1;padding:12px 6px;border-radius:14px;border:2px solid currentColor;background:transparent;color:inherit;font-family:inherit;font-weight:800;font-size:14px;line-height:1.2}'+
'.cbar{height:12px;border-radius:99px;background:rgba(255,255,255,.18);overflow:hidden;margin:10px 0}.cbar i{display:block;height:100%;background:linear-gradient(90deg,#ff7a00,#ffd60a);border-radius:99px;transition:width .5s}'+
'.cbg{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px}.cbg div{flex:0 0 auto;min-width:104px;padding:10px;border-radius:14px;background:rgba(255,255,255,.1);text-align:center;font:700 12px -apple-system,BlinkMacSystemFont,sans-serif}.cbg div b{display:block;font-size:1.5rem}.cbg div.ok{background:rgba(47,197,138,.25)}'+
'.cbg button{margin-top:6px;border:0;border-radius:999px;padding:6px 10px;font-family:inherit;font-weight:800;font-size:12px;line-height:1.2;background:#ff7a00;color:#fff}'+
'.cgr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding-bottom:20px}.cgr button{border:2px solid;border-radius:14px;padding:8px 2px;background:rgba(255,255,255,.08);color:#fff;font:700 11px -apple-system,BlinkMacSystemFont,sans-serif}'+
'.cgr button span{display:block;font-size:1.6rem;line-height:1.2}.cgr button.lk{opacity:.4;filter:grayscale(1)}'+
'#xgdc{margin:0 0 10px;padding:10px 12px;border-radius:14px;border:2px solid var(--p-accent,#ff7a00);font:700 13px -apple-system,BlinkMacSystemFont,sans-serif}#xgdc .cbar{height:9px;background:rgba(128,128,128,.3);margin:6px 0 0}#xgdc.done{opacity:.8}';
document.head.appendChild(css);

/* ---------- Collection ---------- */
var CK='pn_coll';
function cst(){var s={};try{s=JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch(e){}s.u=s.u||{};s.c=s.c||{};return s}
function csave(s){try{localStorage.setItem(CK,JSON.stringify(s))}catch(e){}}
function backfill(){var s=cst(),ch=false;msgs.forEach(function(m){if(m.st&&ST[m.st]&&!s.u[m.st]){s.u[m.st]=1;ch=true}});if(ch)csave(s);return s}
var UNLOCK_COINS=3;
function unlock(k,hist){if(!ST[k])return;var s=cst();if(s.u[k])return;s.u[k]=1;csave(s);
 if(hist||!s.ready)return;
 pts+=UNLOCK_COINS;wal(true);toGame({t:'set',v:pts});toast('📚 New style unlocked: '+ST[k][0]+' '+ST[k][1]+' · +'+UNLOCK_COINS+' 🪙');cUi()}
// the first run only records what you already have, so old notes don't pay out
setTimeout(function(){var s=backfill();if(!s.ready){s.ready=1;csave(s)}cUi()},4000);
var _ing2=ingest;ingest=function(r,o){var ok=_ing2(r,o);if(ok&&r&&r.style)unlock(r.style,!!(o&&o.hist));return ok};
var _ing3=ingest;ingest=function(r,o){var ok=_ing3(r,o);try{if(ok&&r){var q=iscAdd(r);if(q&&!(o&&o.hist))toast('⭐ +'+q+' PlayChat score from '+ST[r.style][1]+(evMult(r.style,r.created_at)>1?' ('+evAt(r.created_at).e+' bonus!)':''))}}catch(e){}return ok};
var _cu3=costUi;costUi=function(){_cu3();try{if(ITEMS[style])$('cost').textContent+=' · +'+ISC(style)+' ⭐ score for them'}catch(e){}};
function badges(){var t=Object.keys(ST).length;return [[5,'🥉','Starter',10],[10,'🥈','Collector',25],[20,'🥇','Stylist',50],[35,'💎','Trendsetter',100],[50,'👑','Legend',200],[t,'🌟','Complete set',500]]}
function rar(p){return p>=90?'Legendary':p>=60?'Epic':p>=30?'Rare':'Common'}
function openColl(){
 var s=backfill(),keys=Object.keys(ST).sort(function(a,b){return ST[a][2]-ST[b][2]}),have=keys.filter(function(k){return s.u[k]}).length,tot=keys.length;
 var v=$('clv');if(v)v.remove();v=document.createElement('div');v.id='clv';
 var h='<div class="xhd"><b>📚 Style collection · '+have+'/'+tot+'</b><button type="button" id="clx" aria-label="Close">✕</button></div><div class="cbar"><i style="width:'+Math.round(have/tot*100)+'%"></i></div><div class="cbg">';
 badges().forEach(function(b){var done=have>=b[0],cl=!!s.c[b[0]];h+='<div class="'+(cl?'ok':'')+'"><b>'+b[1]+'</b>'+b[2]+'<br>'+b[0]+' styles'+(cl?'<br>✓ claimed':done?'<br><button type="button" data-b="'+b[0]+'">Claim +'+b[3]+' 🪙</button>':'<br>🔒 '+(b[0]-have)+' to go')+'</div>'});
 h+='</div><p class="swh" style="margin:0 0 8px;text-align:left">Send or receive a style to unlock it · +'+UNLOCK_COINS+' 🪙 each new one. Tap an unlocked style to use it.</p><div class="cgr">';
 keys.forEach(function(k){var u=!!s.u[k];h+='<button type="button" data-k="'+k+'" class="'+(u?'':'lk')+'" style="border-color:'+SC[k]+'"><span>'+(u?ST[k][0]:'🔒')+'</span>'+(u?ST[k][1]:'???')+'<br>'+ST[k][2]+' 🪙<br><small style="opacity:.7">'+rar(ST[k][2])+'</small></button>'});
 v.innerHTML=h+'</div>';document.body.appendChild(v);
 $('clx').onclick=function(){v.remove()};
 [].forEach.call(v.querySelectorAll('[data-b]'),function(b){b.onclick=function(){var n=+b.dataset.b,B=badges().filter(function(x){return x[0]===n})[0],s2=cst();if(s2.c[n])return;s2.c[n]=1;csave(s2);pts+=B[3];wal(true);toGame({t:'set',v:pts});toast(B[1]+' '+B[2]+' badge · +'+B[3]+' 🪙');confetti(innerWidth/2,innerHeight/3,100);openColl()}});
 [].forEach.call(v.querySelectorAll('[data-k]'),function(b){b.onclick=function(){var k=b.dataset.k;if(!s.u[k]){toast('Send or receive a '+ST[k][1]+' note to unlock it');return}v.remove();style=k;tab(2);sub('write');styleBtns();costUi();toast(ST[k][0]+' '+ST[k][1]+' selected')}})}
function cUi(){var b=$('xcoll');if(!b)return;var s=cst(),n=Object.keys(ST).filter(function(k){return s.u[k]}).length,can=badges().some(function(x){return n>=x[0]&&!s.c[x[0]]});b.textContent='📚 Collection '+n+'/'+Object.keys(ST).length+(can?' 🎁':'')}

/* ---------- Swipe viewer ---------- */
function swItems(){var r=msgs.filter(function(m){return !m.mine&&!m.tm&&!m.vo&&!m.im&&ST[m.st]&&!(ITEMS[m.st]&&m.dm)});
 var un=r.filter(function(m){return !m.seen}).sort(function(a,b){return a.id-b.id}),rd=r.filter(function(m){return m.seen}).sort(function(a,b){return b.id-a.id});return un.concat(rd)}
function openSwipe(){
 var L=swItems();if(!L.length){toast('No notes to swipe yet');return}
 var i=-1,cur=null,busy=false,newSeen=0,v=document.createElement('div');v.id='swv';
 v.innerHTML='<div class="xhd"><b id="swn"></b><button type="button" id="swx" aria-label="Close">✕</button></div><div id="swst"></div><div class="swb"><button type="button" id="swr" class="pri">↩ Reply</button><button type="button" data-e="❤️">❤️</button><button type="button" data-e="😂">😂</button><button type="button" data-e="🔥">🔥</button></div><div class="swh">Swipe up for the next note · down to go back</div>';
 document.body.appendChild(v);var st=$('swst');
 function close(){document.removeEventListener('keydown',key);v.remove();renderAll()}
 function card(m){var c=document.createElement('div');c.className='swc msg';c.style.background=CARDCOL[m.st]||'#fff';
  c.innerHTML='<div class="swm"><span>'+ST[m.st][0]+' <b>'+esc(m.from)+'</b></span><span>'+when(m.t)+'</span></div><div class="rq"></div><div class="txt"></div>';
  fillBody(c,m);if(m.st==='secret'&&!m.open){c.classList.add('swlock');c.onclick=function(ev){m.open=true;c.classList.remove('swlock');confetti(ev.clientX,ev.clientY)}}return c}
 function endCard(){var c=document.createElement('div');c.className='swc';c.style.background='#fff';c.style.textAlign='center';
  var bonus=0;if(newSeen>=3){bonus=3;pts+=bonus;wal(true);toGame({t:'set',v:pts})}
  c.innerHTML='<div style="font-size:3rem">🎉</div><div>You are all caught up</div>'+(bonus?'<div style="font-size:1rem;margin-top:8px">+'+bonus+' 🪙 for reading '+newSeen+' new notes</div>':'')+'<div style="font-size:.9rem;opacity:.7;margin-top:8px">Send a note back to keep your streak going</div>';return c}
 function show(n,dir){if(busy)return;
  if(n<0){if(cur)cur.animate([{translate:'0 0'},{translate:'0 14px'},{translate:'0 0'}],{duration:200});return}
  busy=true;var old=cur,isEnd=n>=L.length,m=isEnd?null:L[n],c=isEnd?endCard():card(m);i=n;
  st.appendChild(c);
  if(!RM&&c.animate)c.animate([{translate:'0 '+(dir*70)+'vh',opacity:.3},{translate:'0 0',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
  if(old){if(!RM&&old.animate){var a=old.animate([{translate:old.style.translate||'0 0',opacity:1},{translate:'0 '+(-dir*70)+'vh',opacity:0}],{duration:240,fill:'forwards'});a.onfinish=function(){old.remove()}}else old.remove()}
  cur=c;
  $('swn').textContent=isEnd?'Done':(n+1)+' / '+L.length+(m.seen?'':' · NEW');
  if(m){if(!m.seen){newSeen++;m.seen=true;if(m.dm)sb('rpc/pn_open',{p_id:m.id,p_dev:DEV}).catch(function(){})}
   m.fresh=false;beep(m.st);try{playFx(m,c,false)}catch(e){}
   if(m.st!=='ghost'&&m.st!=='boom')setTimeout(function(){if(cur!==c)return;var r=c.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,40)},500)}
  setTimeout(function(){busy=false},260)}
 function go(d){if(i+d>L.length)return;show(i+d,d)}
 var y0=0,dy=0,drag=false;
 st.addEventListener('touchstart',function(e){if(busy)return;y0=e.touches[0].clientY;dy=0;drag=true},{passive:true});
 st.addEventListener('touchmove',function(e){if(!drag)return;dy=e.touches[0].clientY-y0;if(cur)cur.style.translate='0 '+(dy*.6)+'px'},{passive:true});
 st.addEventListener('touchend',function(){if(!drag)return;drag=false;if(dy<-70)go(1);else if(dy>70)go(-1);else if(cur)cur.style.translate='';dy=0});
 st.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)>30)go(e.deltaY>0?1:-1)},{passive:true});
 function key(e){if(e.key==='ArrowDown'||e.key==='ArrowRight')go(1);else if(e.key==='ArrowUp'||e.key==='ArrowLeft')go(-1);else if(e.key==='Escape')close()}
 document.addEventListener('keydown',key);
 $('swx').onclick=close;
 $('swr').onclick=function(){var m=L[i];if(!m)return;close();setReply(m)};
 [].forEach.call(v.querySelectorAll('[data-e]'),function(b){b.onclick=function(){var m=L[i];if(m)sendReact(m,b.dataset.e)}});
 show(0,1)}

/* ---------- Buttons in the inbox ---------- */
function ensureBtns(){var home=$('ib-home');if(!home||$('xsw'))return;var d=document.createElement('div');d.className='xbtns';
 d.innerHTML='<button type="button" id="xsw" style="width:100%">▶ Swipe notes</button>';
 var ref=$('ithreads');home.insertBefore(d,ref);$('xsw').onclick=openSwipe}
function swUi(){ensureBtns();var b=$('xsw');if(!b)return;var n=swItems().filter(function(m){return !m.seen}).length;b.textContent='▶ Swipe notes'+(n?' ('+n+' new)':'');cUi()}
var _ib2=ibUi;ibUi=function(){_ib2.apply(this,arguments);try{swUi()}catch(e){}};
setTimeout(function(){try{swUi()}catch(e){}},500);

/* ---------- Daily game challenge ---------- */
var GOALS=[40,60,80,100],GK='pn_gdc';
function gst(){var s={};try{s=JSON.parse(localStorage.getItem(GK)||'{}')||{}}catch(e){}var d=chDay();if(s.d!==d)s={d:d,got:0,done:0,streak:s.streak||0,last:s.last||0};return s}
function gsave(s){try{localStorage.setItem(GK,JSON.stringify(s))}catch(e){}}
function gui(){var v=$('v1');if(!v)return;var el=$('xgdc');if(!el){el=document.createElement('div');el.id='xgdc';v.insertBefore(el,v.firstChild)}
 var s=gst(),g=GOALS[chDay()%GOALS.length],rw=Math.round(g/2)+Math.min(s.streak+(s.last===chDay()-1?1:0),7)*2;
 var strk=s.last===chDay()?s.streak:(s.last===chDay()-1?s.streak:0);
 el.className=s.done?'done':'';
 el.innerHTML=s.done?'<b>✅ Daily game challenge done</b> · come back tomorrow'+(strk?' · 🔥 '+strk+' day streak':''):'<b>🎮 Daily game challenge</b> · earn '+g+' 🪙 in games · +'+rw+' 🪙'+(strk?' · 🔥 '+strk:'')+'<div class="cbar"><i style="width:'+Math.min(100,Math.round(s.got/g*100))+'%"></i></div><small>'+Math.min(s.got,g)+' / '+g+'</small>'}
window.gdcAdd=function(n){var s=gst();if(s.done||!(n>0))return;var g=GOALS[chDay()%GOALS.length];s.got+=n;
 if(s.got>=g){s.done=1;var d=chDay();s.streak=s.last===d-1?s.streak+1:1;s.last=d;var rw=Math.round(g/2)+Math.min(s.streak,7)*2;gsave(s);
  pts+=rw;wal(true);toGame({t:'set',v:pts});toast('🎮 Daily game challenge done · +'+rw+' 🪙');confetti(innerWidth/2,innerHeight/3,100)}
 else gsave(s);gui()};
gui();setInterval(gui,60000);
})();


/* ================= Hits: one-tap "thinking of you" that keeps streaks alive ================= */
(function(){
var hc=document.createElement('style');
hc.textContent='.hitb{display:inline-block;margin-left:8px;padding:3px 10px;border-radius:999px;background:#ff7a00;color:#fff;font:800 12px -apple-system,BlinkMacSystemFont,sans-serif;vertical-align:middle;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;white-space:nowrap}'+
'.hitb:active,.hitb.pr{transform:scale(.88)}.hitb.big{padding:7px 14px;font-size:15px;box-shadow:0 3px 0 rgba(0,0,0,.35)}'+
'#thhits{margin:8px 0 10px;padding:10px 12px;border-radius:14px;border:2px solid var(--p-accent,#ff7a00);font:700 13px -apple-system,BlinkMacSystemFont,sans-serif}'+
'#thhits .cbar{height:9px;background:rgba(128,128,128,.3);margin:6px 0 4px}.hfx{position:fixed;z-index:9500;pointer-events:none;font-size:26px}';
document.head.appendChild(hc);

var TIERS=[[0,'👋','Just met'],[25,'🙂','Friends'],[100,'😎','Close'],[300,'💖','Besties'],[1000,'🔥','Inseparable']];
var PEND={},FL={},FT={},FAIL={},holding=0,HC=0,HB=/^\[\[h:(\d{1,3})\]\]$/;
try{HC=parseInt(localStorage.getItem('pn_hc')||'0',10)||0}catch(e){}
var HID={};
function tierOf(n){var t=TIERS[0],nx=null;for(var i=0;i<TIERS.length;i++){if(n>=TIERS[i][0])t=TIERS[i];else{nx=TIERS[i];break}}return{t:t,nx:nx}}
function sums(k){var nl=String(k).toLowerCase(),me=0,th=0;HITS.forEach(function(h){if(h.k.toLowerCase()!==nl)return;if(h.mine)me+=h.n;else th+=h.n});me+=PEND[k]||0;return{me:me,th:th,all:me+th}}

/* receiving + our own confirmed hits arrive through ingest as [[h:n]] bodies */
function hitIngest(r,o,n){o=o||{};var id=r.id;if(seenIds[id])return false;seenIds[id]=1;
 if(id>maxId){maxId=id;try{localStorage.setItem('pn_last',String(id))}catch(e){}}
 var mine=!!o.mine||isMe(r.from_name),to=r.to_name||'Everyone';
 if(to==='Everyone'||(!mine&&!isMe(to)))return false;
 var k=mine?to:r.from_name;if(HID[id])return true;HID[id]=1;
 HITS.push({id:id,k:k,mine:mine,n:n,t:r.created_at?new Date(r.created_at):new Date()});
 if(!mine){addWho(k);if(!o.hist){toast('👊 '+k+' hit you'+(n>1?' ×'+n:''));if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}}}
 hUi();return true}
var _ing3=ingest;ingest=function(r,o){var m=r&&HB.exec(String(r.body||''));return m?hitIngest(r,o,+m[1]):_ing3(r,o)};

function burst(el,ev){if(RM)return;var r=el.getBoundingClientRect(),x=ev&&ev.clientX?ev.clientX:r.left+r.width/2,y=ev&&ev.clientY?ev.clientY:r.top;
 var d=document.createElement('div');d.className='hfx';d.textContent=['👊','💥','✨','⚡'][Math.floor(Math.random()*4)];d.style.left=(x-12+(Math.random()*30-15))+'px';d.style.top=(y-20)+'px';document.body.appendChild(d);
 d.animate([{transform:'translateY(0) scale(.7)',opacity:1},{transform:'translateY(-70px) scale(1.2)',opacity:0}],{duration:600,easing:'ease-out'}).onfinish=function(){d.remove()}}

function hit(k,el,ev){
 if(!uname){toast('Pick a free name first');return}
 var before=sums(k).all;PEND[k]=(PEND[k]||0)+1;
 burst(el,ev);if(navigator.vibrate)try{navigator.vibrate(8)}catch(e){}
 var a=tierOf(before).t,b=tierOf(before+1).t;
 if(a!==b){toast(b[1]+' You and '+k+' are now '+b[2]+'!');confetti(innerWidth/2,innerHeight/3,80)}
 hUi();clearTimeout(FT[k]);FT[k]=setTimeout(function(){flush(k)},1200);if(PEND[k]>=90)flush(k)}

function flush(k){var n=Math.min(PEND[k]||0,99);if(!n||FL[k])return;FL[k]=1;PEND[k]-=n;
 var body='[[h:'+n+']]';
 sb('rpc/pn_send',{p_from:uname,p_dev:DEV,p_to:k,p_body:body,p_style:'pop',p_coins:HC,p_col:hue}).then(function(id){
  FL[k]=0;FAIL[k]=0;ingest({id:id,from_name:uname,to_name:k,body:body,style:'pop',coins:HC,col:hue},{mine:true});if(HC>0){pts=Math.max(0,pts-HC);if(window.WL)WL.mark(-HC);wal(true);toGame({t:'set',v:pts})}
  if(PEND[k])flush(k);else if(!holding){try{stkUi()}catch(e){}renderAll()}
 }).catch(function(err){FL[k]=0;
  if(HC===0&&/coin|cost/i.test(String(err&&err.message||err))){HC=1;try{localStorage.setItem('pn_hc','1')}catch(e){}PEND[k]+=n;flush(k);return}
  FAIL[k]=(FAIL[k]||0)+1;
  if(FAIL[k]>=3){PEND[k]=0;FAIL[k]=0;toast(sendErr(err));hUi();return}
  PEND[k]+=n;setTimeout(function(){flush(k)},4000)})}

function bind(el,k){
 var tm=null,iv=null;
 function stop(){clearTimeout(tm);clearInterval(iv);tm=iv=null;holding=0;el.classList.remove('pr')}
 el.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();holding=1;el.classList.add('pr');hit(k,el,e);
  tm=setTimeout(function(){iv=setInterval(function(){if(!el.isConnected){stop();return}hit(k,el)},110)},350)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){el.addEventListener(ev,stop)});
 el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation()});
 el.addEventListener('contextmenu',function(e){e.preventDefault()})}
document.addEventListener('pointerup',function(){holding=0},true);

function mk(k,big){var s=document.createElement('span');s.className='hitb'+(big?' big':'');s.setAttribute('role','button');s.setAttribute('aria-label','Hit '+k+' (hold to keep hitting)');s.dataset.k=k;s.textContent='👊 '+fmtC(sums(k).all);bind(s,k);return s}

function hUi(){
 [].forEach.call(document.querySelectorAll('.hitb'),function(b){var t='👊 '+fmtC(sums(b.dataset.k).all);if(b.textContent!==t)b.textContent=t});
 var p=$('thhits');if(p&&curTh&&curTh!=='Everyone'){var s=sums(curTh),ti=tierOf(s.all),pc=ti.nx?Math.round((s.all-ti.t[0])/(ti.nx[0]-ti.t[0])*100):100;
  p.innerHTML='<b>'+ti.t[1]+' '+ti.t[2]+'</b> · 👊 '+s.all+' hits <small style="font-weight:600;opacity:.75">(you '+s.me+' · '+esc(curTh)+' '+s.th+')</small><div class="cbar"><i style="width:'+pc+'%"></i></div><small style="font-weight:600;opacity:.75">'+(ti.nx?(ti.nx[0]-s.all)+' more hits to '+ti.nx[1]+' '+ti.nx[2]:'Maximum closeness reached')+' · hold the button to keep hitting · hits keep your streak alive</small>'}}

function place(){
 [].forEach.call(document.querySelectorAll('#ithreads .trow'),function(r){var k=r.dataset.k;if(!k||k==='Everyone'||r.querySelector('.hitb'))return;var tn=r.querySelector('.tn');if(tn)tn.appendChild(mk(k,false))});
 if(curTh&&curTh!=='Everyone'){var n=$('thname');if(n&&!n.querySelector('.hitb'))n.appendChild(mk(curTh,true));
  var th=$('ib-thread'),p=$('thhits');if(!p&&th){p=document.createElement('div');p.id='thhits';var hd=th.querySelector('.thh');hd.parentNode.insertBefore(p,hd.nextSibling)}}
 else{var q=$('thhits');if(q)q.remove()}
 hUi()}
var _ib4=ibUi;ibUi=function(){_ib4.apply(this,arguments);try{place()}catch(e){}};
setTimeout(function(){try{place()}catch(e){}},600);
})();

/* expose app internals to gifts.js (getters keep uname/pts current) */
try{Object.defineProperties(window,{
 $:{get:function(){return $},configurable:true},
 toast:{get:function(){return toast},configurable:true},
 esc:{get:function(){return esc},configurable:true},
 sb:{get:function(){return sb},configurable:true},
 ST:{get:function(){return ST},configurable:true},
 sendBody:{get:function(){return sendBody},configurable:true},
 DEV:{get:function(){return DEV},configurable:true},
 wal:{get:function(){return wal},configurable:true},
 toGame:{get:function(){return toGame},configurable:true},
 confetti:{get:function(){return confetti},configurable:true},
 uname:{get:function(){return uname},configurable:true},
 tab:{get:function(){return tab},configurable:true},
 sub:{get:function(){return sub},configurable:true},
 addWho:{get:function(){return addWho},configurable:true},
 pts:{get:function(){return pts},set:function(v){pts=v},configurable:true}
})}catch(e){}
try{window.PCItemScore={total:iscTotal,of:ISC,bonus:iscBonus};setTimeout(function(){try{evHello()}catch(e){}},2500)}catch(e){}
})();
