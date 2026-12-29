(function(){
var H=document.documentElement,$=function(q,c){return(c||document).querySelector(q)},$$=function(q,c){return[].slice.call((c||document).querySelectorAll(q))},MV=H.classList.contains('mv');
var f=$('#sf'),E=f.elements,err=$('.err',f),u=new URLSearchParams(location.search),src=u.get('utm_source')||u.get('s')||'';
var API='https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/self-image';
/* already signed up in this browser */
var sv='';try{sv=localStorage.getItem('si-watch')||''}catch(e){}
if(/^[0-9a-f-]{36}$/.test(sv))$$('.hx .btn,.vnav a.btn').forEach(function(a){a.href=SI.watch+'?w='+sv;a.firstChild.textContent='Keep Watching '});
/* circle one */
var T=$$('[role=tab]');
function sel(i,fo){T.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1;$('#pn'+k).hidden=k!==i});if(fo)T[i].focus()}
T.forEach(function(t,i){t.onclick=function(){sel(i);if(innerWidth<901)$('.pg').scrollIntoView({block:'nearest',behavior:MV?'smooth':'auto'})};t.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();sel((i+d+T.length)%T.length,1)}}});
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();if(!$('[aria-selected=true]'))sel(2)}},{threshold:.4});io.observe($('.nm5'))}else sel(2);
$$('[data-pick]').forEach(function(a){a.addEventListener('click',function(){$$('[name=pattern]',f).forEach(function(r){r.checked=r.value===a.dataset.pick})})});
/* sign up */
function v(k){var x=E[k];return String((x&&x.value)||'').trim()}
function bad(m,el){err.textContent=m;err.style.display='block';if(el)el.focus();return false}
var tx=$('#tx');tx.style.display='none';E.phone.addEventListener('input',function(){var on=v('phone').replace(/\D/g,'').length>=7;tx.hidden=!on;tx.style.display=on?'grid':'none'});
f.addEventListener('submit',function(e){e.preventDefault();err.style.display='none';
 if(!v('first_name'))return bad('Please enter your first name.',E.first_name);if(!v('last_name'))return bad('Please enter your last name.',E.last_name);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')))return bad('Please enter an email like name@company.com.',E.email);
 if(v('phone')&&v('phone').replace(/\D/g,'').length<10)return bad('Please add your area code, or leave the phone number blank.',E.phone);
 var b=$('#sb');b.disabled=true;b.textContent='Opening...';var c=new AbortController(),t=setTimeout(function(){c.abort()},25000);
 fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},signal:c.signal,body:JSON.stringify({step:'join',first_name:v('first_name'),last_name:v('last_name'),email:v('email'),phone:v('phone'),pattern:v('pattern'),hp:v('hp'),page:location.pathname,source:src,sms_customer_care:E.sms_customer_care.checked,sms_marketing:E.sms_marketing.checked})})
 .then(function(r){return r.json()}).then(function(d){if(!d.ok||!d.watch)throw new Error(d.message||'');try{localStorage.setItem('si-watch',d.watch)}catch(e){}if(window.dpaLead)window.dpaLead('Free Self-Image Workshop');location.href=SI.watch+'?w='+d.watch})
 .catch(function(x){b.disabled=false;b.textContent='Start Watching';bad((x.name==='Error'&&x.message?x.message+' ':'It didn’t go through. ')+'Please try again, or text 702-710-8030.')}).finally(function(){clearTimeout(t)})});
if(!MV)return;
/* the dial: a needle on a spring. $0 is -120 degrees, $250K is +120, his number is +24. */
var lead=$('#lead'),nd=$('#nd'),mk=$('#mk'),hx=$('.hx'),ln=$$('.ln'),wd=$('#wd'),fr=$('#frm'),SET=24,HI=52,a=SET,av=0,m=SET,held=false,t0=performance.now(),last=t0,vis=true;
var rw=$('.circ .wrap');function pad(){H.style.setProperty('--wp',(rw.getBoundingClientRect().left+parseFloat(getComputedStyle(rw).paddingLeft))+'px')}
pad();addEventListener('resize',pad);
var c01=function(x){return Math.max(0,Math.min(1,x))},ss=function(x){x=c01(x);return x*x*(3-2*x)};
/* hero, then five lines */
var B=[[0,.1],[.13,.27],[.30,.42],[.45,.60],[.63,.79],[.82,1.1]];
function show(el,p,b,first){var o=(first?1:ss((p-b[0])/.03))*(1-ss((p-b[1])/.03));el.style.opacity=o;el.style.visibility=o<.02?'hidden':'visible';el.style.transform='translateY('+((first||p>b[1]?-1:1)*(1-o)*26).toFixed(1)+'px)'}
var pb=$('#push');function dn(e){held=true;try{pb.setPointerCapture(e.pointerId)}catch(x){}}function up(){held=false}
pb.addEventListener('pointerdown',dn);['pointerup','pointercancel','lostpointercapture','blur'].forEach(function(n){pb.addEventListener(n,up)});pb.addEventListener('contextmenu',function(e){e.preventDefault()});
pb.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();held=true}});pb.addEventListener('keyup',up);
function tick(now){if(vis){var dt=Math.min(.04,(now-last)/1000),r=lead.getBoundingClientRect(),p=c01(-r.top/(r.height-innerHeight)),tg=SET,mt=SET,k=60,s=(now-t0)/1000;
 show(hx,p,B[0],true);ln.forEach(function(l,i){show(l,p,B[i+1])});
 if(p<.12){var q=(s%6.5);tg=q<1?SET-10:q<3.1?SET+30*ss((q-1)/1.6):SET;k=q>3.1?90:34}
 else if(p<.29){tg=-70+94*ss((p-.13)/.1);k=80}
 else if(p<.44){tg=SET+34*Math.sin(Math.PI*c01((p-.3)/.13));k=80}
 else if(p<.62){tg=SET;k=60}
 else if(p<.81){tg=held?96:SET;k=held?16:130}
 else{mt=SET+(HI-SET)*ss((p-.84)/.1);tg=mt;k=40}
 av+=((tg-a)*k-av*2*Math.sqrt(k)*.42)*dt;a+=av*dt;if(a>118){a=118;av=0}if(a<-119){a=-119;av=0}m+=(mt-m)*Math.min(1,dt*9);
 nd.style.transform='rotate('+a.toFixed(2)+'deg)';mk.style.transform='rotate('+m.toFixed(2)+'deg)'}
 last=now;var g=fr.getBoundingClientRect();if(g.top<innerHeight&&g.bottom>0)fr.style.setProperty('--tilt',(-3.2*(1-ss((innerHeight-g.top)/(innerHeight*.9)))).toFixed(2)+'deg');requestAnimationFrame(tick)}
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(lead);requestAnimationFrame(tick);
})();
