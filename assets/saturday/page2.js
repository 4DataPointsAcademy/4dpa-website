(function(){
var H=document.documentElement,$=function(q,c){return(c||document).querySelector(q)},$$=function(q,c){return[].slice.call((c||document).querySelectorAll(q))},MV=H.classList.contains('mv');
/* dates */
var D=['2027-01-16','2027-01-30','2027-02-13','2027-02-27','2027-03-13','2027-03-27','2027-04-24'];
function st(d){return new Date(d+'T'+(d>='2027-03-14'?'17':'18')+':00:00Z')}
function fmt(d,o){return st(d).toLocaleDateString('en-US',Object.assign({timeZone:'America/Los_Angeles'},o||{weekday:'long',month:'long',day:'numeric',year:'numeric'}))}
var UP=D.filter(function(d){return st(d).getTime()+18e5>Date.now()}),f=$('#sf'),E=f.elements,err=$('.err',f),tix=$('#tix'),freed=false;
var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
if(UP[0])$$('[data-next]').forEach(function(n){n.textContent=fmt(UP[0])});
UP.forEach(function(d,i){var l=document.createElement('label'),loc=/Los_Angeles/.test(tz)?'10:00 AM Pacific':st(d).toLocaleTimeString([],{hour:'numeric',minute:'2-digit',timeZoneName:'short'})+' for you';l.className='tk1';
 l.innerHTML='<input type="radio" name="session" form="sf"><span class="t"><span class="m"></span><span class="d"></span><span class="l"></span><span class="z"><b>Free seat</b><span></span></span></span>';
 var r=$('input',l);r.value=d;r.setAttribute('aria-label',fmt(d)+', '+loc);if(!i)r.checked=true;$('.m',l).textContent=fmt(d,{month:'long',year:'numeric'});$('.d',l).textContent=fmt(d,{day:'numeric'});$('.z span',l).textContent=loc;tix.appendChild(l)});
function pick(){$$('.tk1').forEach(function(l){l.classList.toggle('sel',$('input',l).checked)});$('#pk').textContent=v('session')?fmt(v('session')):''}
tix.addEventListener('change',pick);
/* form */
function v(k){var x=E[k];return String((x&&x.value)||'').trim()}
function bad(m,el){err.textContent=m;err.style.display='block';if(el&&el.focus)el.focus();return false}
function step(k){$('#s1').hidden=k!=1;$('#s2').hidden=k!=2;$$('.prog i',f)[1].classList.toggle('on',k==2);$('#pt').textContent='Step '+k+' of 2';err.style.display='none';f.scrollIntoView({block:'start',behavior:MV?'smooth':'auto'})}
function one(){if(!v('first_name'))return bad('Please enter your first name.',E.first_name);if(!v('last_name'))return bad('Please enter your last name.',E.last_name);if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')))return bad('Please enter an email like name@company.com. That’s where your link goes.',E.email);if(v('phone').replace(/\D/g,'').length<10)return bad('Please enter your cell phone with area code.',E.phone);return true}
var API='https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/saturday-register',hold='',resumed=false,u=new URLSearchParams(location.search),src=u.get('utm_source')||u.get('s')||'';
function send(p,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||25000);return fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p),signal:c.signal}).then(function(r){return r.json().catch(function(){return{}}).then(function(d){if(!r.ok||!d.ok)throw new Error(d.message||'');return d})}).finally(function(){clearTimeout(t)})}
function seatMsg(on){var h=$('#held');h.hidden=!on;if(on)h.textContent='Your seat is held for '+fmt(v('session'))+'.'}
function two(on){seatMsg(on);step(2);$('#lg2').focus({preventScroll:true})}
/* the seat is held here; if saving fails, the questions still open and the last button sends everything */
$('#nx').onclick=function(){if(!one())return;var b=this;if(b.disabled)return;b.disabled=true;b.textContent='Holding your seat...';
 send({step:'hold',hold:hold,session:v('session'),first_name:v('first_name'),last_name:v('last_name'),email:v('email'),phone:v('phone'),hp:v('hp'),page:location.pathname,source:src},9000).then(function(d){hold=d.hold||'';two(!!hold)}).catch(function(){two(false)}).finally(function(){b.disabled=false;b.textContent='Hold My Free Seat'})};
$('#bk').onclick=function(){step(1)};pick();
if(/^[0-9a-f-]{36}$/.test(u.get('finish')||'')){var tk0=u.get('finish');history.replaceState(null,'',location.pathname);
 send({step:'resume',hold:tk0}).then(function(d){hold=tk0;resumed=true;$$('.tk1 input').forEach(function(r){if(r.value===d.session)r.checked=true});pick();$('#bk').hidden=true;two(true);$('#held').textContent='Welcome back, '+d.first_name+'. Your seat is held for '+fmt(v('session'))+'.'}).catch(function(){$('#register').scrollIntoView()})}
/* the area they tapped on the machine starts their answer */
$$('.mine').forEach(function(a){a.addEventListener('click',function(){var t=E.bottleneck,x=$$('.mine').map(function(m){return m.dataset.area+': '});if(!t.value.trim()||x.indexOf(t.value)>-1)t.value=a.dataset.area+': '})});
f.addEventListener('submit',function(e){e.preventDefault();err.style.display='none';
 if($('#s2').hidden){$('#nx').click();return}if(!resumed&&!one()){step(1);one();return}
 if(v('business').length<2)return bad('Tell me what your business or idea is.',E.business);
 if(!v('stage'))return bad('Pick where you are today.',E.stage[0]);if(!v('revenue'))return bad('Pick what it brings in a month.',E.revenue[0]);
 if(v('bottleneck').length<3)return bad('Tell me what’s holding it back.',E.bottleneck);if(!v('timeline'))return bad('Pick how soon you want it fixed.',E.timeline[0]);if(!v('budget'))return bad('Pick what you could put into the business.',E.budget[0]);
 var b=$('#sb');b.disabled=true;b.textContent='Saving...';var p={hold:hold,page:location.pathname,hp:v('hp'),sms_customer_care:E.sms_customer_care.checked,sms_marketing:E.sms_marketing.checked,source:src};
 ['session','first_name','last_name','email','phone','business','stage','revenue','bottleneck','timeline','budget'].forEach(function(k){p[k]=v(k)});
 send(p)
 .then(function(){$('#s2').hidden=true;$('.prog',f).hidden=true;$('.ok',f).hidden=false;$('#okd').textContent=fmt(p.session);tix.inert=true;
  var a=st(p.session),z=new Date(a.getTime()+54e5),x=function(t){return t.toISOString().replace(/[-:]|\.\d+/g,'')};
  $('#gcal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Free Business Workshop with Odis')+'&dates='+x(a)+'/'+x(z)+'&details='+encodeURIComponent('Your Google Meet link is in your confirmation email from 4 Data Points Academy.');
  if(window.dpaLead)window.dpaLead('Saturday Business Workshop');free();(innerWidth<901?$('.rb .host'):f).scrollIntoView({block:innerWidth<901?'center':'start',behavior:MV?'smooth':'auto'})})
 .catch(function(x){b.disabled=false;b.textContent='Send My Link';bad((x.message?x.message+' ':'')+'If it still won’t go through, text 702-710-8030.')})});
function free(){freed=performance.now()||1;$('#cap').textContent='There it goes.'}window.__free=free;
/* montage */
var mo=$('#mont'),pp=$('.pp'),held=!MV;function lab(){pp.textContent=mo.paused?'Play':'Pause';pp.setAttribute('aria-label',mo.paused?'Play video':'Pause video')}
pp.onclick=function(){if(!mo.src)mo.src=mo.dataset.src;held=!mo.paused;mo.paused?mo.play():mo.pause()};mo.onplay=mo.onpause=lab;lab();
if('IntersectionObserver'in window)new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!held){if(!mo.src)mo.src=mo.dataset.src;mo.play().catch(function(){})}}else mo.pause()},{threshold:.1}).observe(mo);
if(!MV){$('#ndl').style.transform='rotate(120deg)';$('#rd').textContent='90';$$('#arcs path').forEach(function(p){p.style.strokeDashoffset=0});return}
/* scroll motion */
var c01=function(x){return Math.max(0,Math.min(1,x))},ss=function(x){x=c01(x);return x*x*(3-2*x)},band=function(p,a,b,w){return ss((p-a)/w)*(1-ss((p-b+w)/w))};
var W=[];(function w(nd){[].slice.call(nd.childNodes).forEach(function(c){var fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(t));return}var s=document.createElement('span');s.className='w';s.textContent=t;fr.appendChild(s);W.push(s)});nd.replaceChild(fr,c)})})($('#say'));
var story=$('#story'),vh=$('.lead .vh'),ga=$$('.ga'),gz=$('.gauge'),gl=$$('.gt li'),arcs=$$('#arcs path'),dv=$('.dv'),big=$('.big'),bps=$$('.bp'),od=$('.odis'),P0=0,sel=-1,pk8=$('#pk8'),gb=$$('.g8 button');
function choose(i){sel=i;pk8.classList.toggle('sel',i>=0);ga.forEach(function(g,k){g.classList.toggle('on',k===i)});gb.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)})}
gb.forEach(function(b,i){b.onclick=function(){choose(sel===i?-1:i)}});
function show(el,o,y){el.style.opacity=o.toFixed(3);el.style.visibility=o>.01?'visible':'hidden';el.style.transform='translateY('+(y||0).toFixed(1)+'px)'}
function pad(){$('.words').style.setProperty('--wp',$('.vh h1').getBoundingClientRect().left+'px')}
function onS(){var h=innerHeight,r=story.getBoundingClientRect();
 if(r.top>-h&&r.top<h)vh.style.setProperty('--dim',ss(1-r.top/h).toFixed(3));
 if(H.classList.contains('live')&&r.top<h&&r.bottom>0){P0=-r.top/h;
  var o=1-ss((P0-.42)/.2);show($('#say'),o,(1-o)*-40);var k=Math.round(c01((P0+.6)/.75)*W.length);W.forEach(function(s,i){s.classList.toggle('lit',i<k)});
  o=band(P0,.62,1.22,.18);show($('.jam'),o,(1-o)*(P0<.95?40:-40));o=ss((P0-1.2)/.2);show(pk8,o,(1-o)*40)}
 r=gz.getBoundingClientRect();if(r.top<h&&r.bottom>0){var q=c01((-r.top+h*.35)/(r.height-h+h*.2)),m=90*q;$('#ndl').style.transform='rotate('+(-120+240*q).toFixed(2)+'deg)';$('#rd').textContent=Math.round(m);[[0,60],[60,80],[80,90]].forEach(function(s,i){arcs[i].style.strokeDashoffset=(1.02*(1-c01((m-s[0])/(s[1]-s[0])))).toFixed(3);gl[i].classList.toggle('on',m>=s[0]-.01&&(m<s[1]||i==2))})}
 r=dv.getBoundingClientRect();if(r.top<h&&r.bottom>0){q=ss((h-r.top)/(h*.85));var s0=innerWidth<901?16:32;dv.style.setProperty('--dx',(s0*(1-q)).toFixed(2)+'%');dv.style.setProperty('--dr',(14*(1-q)).toFixed(1)+'px');dv.style.setProperty('--ds',(1.16-.16*q).toFixed(3));dv.style.setProperty('--dc',c01((q-.75)*4).toFixed(2))}
 r=od.getBoundingClientRect();if(r.top<h&&r.bottom>0&&innerWidth>900)big.style.setProperty('--bx',((r.top/h)*-9).toFixed(2)+'%');
 bps.forEach(function(b){var r=b.getBoundingClientRect();if(r.top<h&&r.bottom>0)b.style.setProperty('--bp',(-r.top/h*9).toFixed(2)+'deg')})}
var tk;addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(function(){tk=0;onS()})},{passive:true});addEventListener('resize',function(){pad();onS()});
/* buttons lean toward the mouse */
if(matchMedia('(hover:hover) and (pointer:fine)').matches)$$('.vh .btn-ch,.fin .btn,.end .btn').forEach(function(b){b.classList.add('mag');b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.16).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});
/* the machine */
var gl2=null;try{gl2=!!document.createElement('canvas').getContext('webgl2')}catch(e){}
if(gl2){H.classList.add('live')}pad();onS();if(!gl2)return;
var hosts=$$('.host'),M=null,cv,cur=null,S=null,th=0,sp=1,mx=0,my=0,last=0,slow=0,dpr=1,loading=false;
function load(){if(loading)return;loading=true;cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.addEventListener('webglcontextlost',function(e){e.preventDefault();M=null;cv.classList.remove('on')});
 import('/assets/saturday/machine2.js?v='+(($('script[src*="saturday/page2.js"]').src.split('v=')[1])||'1')).then(function(m){dpr=Math.min(devicePixelRatio||1,innerWidth<901?1.5:1.5);M=m.create(cv,{small:innerWidth<901});M.compile();requestAnimationFrame(loop)}).catch(function(e){console.warn('machine',e)})}
if(document.readyState==='complete')setTimeout(load,600);else addEventListener('load',function(){setTimeout(load,900)});addEventListener('scroll',load,{passive:true,once:true});
addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
var T16=Math.tan(16*Math.PI/180);
function gear(i,asp,nar){var p=M.P[i],R=M.R[i];return nar?{x:p[0],y:p[1],d:(R+.35)/(T16*Math.min(.98,asp*1.02)),ox:0,oy:.4,tx:i%2?.26:-.26,ty:.1}:{x:p[0],y:p[1],d:Math.min(15,(R+.5)/T16/.74/Math.min(1,asp/1.25)),ox:.44,oy:0,tx:i%2?.34:-.3,ty:i%3?-.14:.16}}
function mix(a,b,t){var o={};for(var k in a)o[k]=a[k]+(b[k]-a[k])*t;return o}
function target(mode,asp,now){var nar=innerWidth<901,o,run=nar?{x:-1.6,y:.2,d:17,ox:0,oy:.2,tx:-.24,ty:-.12}:{x:1.2,y:.2,d:Math.min(23,Math.max(18.5,10.6/(T16*asp))),ox:.16,oy:0,tx:-.3,ty:-.15},jam={x:-2.35,y:-1.55,d:nar?8.2:6.4,ox:nar?0:.4,oy:nar?.36:0,tx:.24,ty:-.26};
 if(mode=='story'){var wide=nar?{x:.6,y:-.2,d:19,ox:0,oy:.42,tx:-.12,ty:-.1}:{x:0,y:.2,d:Math.min(24,Math.max(20,11.4/(T16*asp))),ox:.2,oy:.12,tx:-.2,ty:-.12},g=sel>=0&&P0>1.15;
  o=g?gear(sel,asp,nar):mix(mix(run,jam,ss((P0-.4)/.4)),wide,ss((P0-1.12)/.35));if(g&&!nar)o.oy=.1;return[o,g?1:0,g?sel:fgi,P0<.6?1:0,P0<.55?0:1,1]}
 if(mode=='end')return[nar?{x:-1.5,y:-.6,d:15,ox:0,oy:.25,tx:.2,ty:-.2}:{x:.6,y:.4,d:Math.min(22,Math.max(16.5,9.6/(T16*asp))),ox:0,oy:.12,tx:.26,ty:-.24},0,2,1,0,1];
 var fr2=freed?ss((now-freed)/2600):0;return[mix({x:-2.3,y:-1.7,d:nar?7:8,ox:.1,oy:nar?.1:.05,tx:-.3,ty:-.2},{x:-3.2,y:-.2,d:nar?11:13.5,ox:.1,oy:.05,tx:-.24,ty:-.14},fr2),0,2,freed?1.5:0,1,1]}
var foc=0,bolt=0,fgi=2;
function loop(now){requestAnimationFrame(loop);if(!M||document.hidden)return;var best=null,ba=0,h=innerHeight;hosts.forEach(function(x){var r=x.getBoundingClientRect(),a=Math.min(r.bottom,h)-Math.max(r.top,0);if(a>ba){ba=a;best=x}});if(!best||ba<8){last=now;return}
 var dt=Math.min(.05,(now-last)/1000||.016);if(last&&now-last>30&&now-last<200)slow++;else slow=Math.max(0,slow-.5);last=now;
 if(slow>40&&dpr>.8){dpr=Math.max(.8,dpr*.8);slow=0;cur=null}
 var w=best.clientWidth,hh=best.clientHeight,ch=best!==cur||cv._w!=w||cv._h!=hh;if(ch){if(best!==cur){S=null;best.appendChild(cv);$$('.words,.cap').forEach(function(){})}cur=best;cv._w=w;cv._h=hh;M.size(w,hh,dpr);var cp=$('.cap',best);if(cp)best.appendChild(cp)}
 var t=target(best.dataset.mode,w/hh,now),o=t[0],k=1-Math.exp(-dt*(best.dataset.mode=='story'&&P0>1.4?3.6:7));if(!S)S=o,foc=t[1];else for(var z in o)S[z]+=(o[z]-S[z])*k;S=Object.assign({},S);foc+=(t[1]-foc)*(1-Math.exp(-dt*5));fgi=t[2];
 var fr=freed&&best.dataset.mode=='form';sp+=(t[3]-sp)*(1-Math.exp(-dt*(t[3]?1.6:5)));th+=sp*dt*.34;
 var strain=sp<.06?Math.max(0,Math.sin(now/1000*1.9))*Math.sin(now/1000*31)*.0035:0;
 M.draw(Object.assign({},S,{tx:S.tx+mx*.12,ty:S.ty+my*.1,th:th+strain,focus:foc,i:fgi,bolt:fr?c01((now-freed)/900):(t[4]&&!(freed)?0:1)}));if(!cv.classList.contains('on'))cv.classList.add('on')}
$('#pin').addEventListener('click',function(e){if(!M||P0<1.3||e.target.closest('a,button'))return;var r=cv.getBoundingClientRect(),i=M.pick((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);if(i>=0)choose(i)});
window.__pick=choose;window.__m=function(){return{M:!!M,P0:P0,S:S,sp:sp,dpr:dpr,mode:cur&&cur.dataset.mode}};
})();
