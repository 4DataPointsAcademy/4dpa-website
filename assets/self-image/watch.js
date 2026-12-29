(function(){
var $=function(q,c){return(c||document).querySelector(q)},$$=function(q,c){return[].slice.call((c||document).querySelectorAll(q))},L=SI.lessons,A='/assets/self-image/',API='https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/self-image';
var u=new URLSearchParams(location.search),w=u.get('w')||'',ST={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var ok=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;if(!ok.test(w))w=ST.get('si-watch')||'';
function gate(){document.body.classList.add('gated');$('#gate').hidden=false}
if(!ok.test(w))return gate();ST.set('si-watch',w);if(ST.get('si-watch')===w&&u.get('w'))history.replaceState(null,'',location.pathname);
function call(p){p.watch=w;return fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p),keepalive:true}).then(function(r){return r.json().then(function(d){d.status=r.status;return d})})}
var v=$('#v'),nx=$('#nx'),n=0,done=[],sent={},af=$('#af'),answered=false;
function paint(){$$('#list button').forEach(function(b,i){b.classList.toggle('dn',done.indexOf(i)>-1);if(i===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');b.setAttribute('aria-label',L[i].t+(done.indexOf(i)>-1?', watched':''))});$('#cnt').textContent=done.length===7?'You’ve watched all seven.':done.length?done.length+' of 7 watched':'Seven videos, about 34 minutes'}
function open(i,play){n=i;nx.hidden=true;v.controls=true;v.poster=A+'l'+i+'.jpg?v='+SI.v;var o=$('#tr'),t=document.createElement('track');t.id='tr';t.kind='captions';t.srclang='en';t.label='English';t.default=true;t.src=A+'l'+i+'.vtt?v='+SI.v;o.replaceWith(t);v.src=A+'l'+i+'.mp4';
 var at=parseFloat(ST.get('si-at-'+i)||0);v.onloadedmetadata=function(){if(t.track)t.track.mode='showing';if(at>5&&at<v.duration-10)v.currentTime=at};
 if(play)v.play().catch(function(){});
 $('#kk').textContent=L[i].k;$('#nt-h').textContent=L[i].t;var last=i===6;$('#qs').hidden=last;af.hidden=!last;
 if(!last)$$('#qs .f').forEach(function(f,k){$('span',f).textContent=L[i].q[k];var a=$('textarea',f),key='si-n-'+i+'-'+k;a.value=ST.get(key)||'';a.oninput=function(){ST.set(key,a.value)}});paint()}
function mark(){if(done.indexOf(n)<0){done.push(n);var i=n;(function go(tr){call({step:'progress',lesson:i,done:true}).catch(function(){if(tr)setTimeout(function(){go(tr-1)},4000)})})(3)}paint()}
v.addEventListener('play',function(){nx.hidden=true;if(!sent[n]){sent[n]=1;call({step:'progress',lesson:n}).catch(function(){sent[n]=0})}});
var lt=0;v.addEventListener('timeupdate',function(){var t=v.currentTime;if(Math.abs(t-lt)>4){lt=t;ST.set('si-at-'+n,t)}if(v.duration&&t>v.duration*.92)mark()});
v.addEventListener('ended',function(){mark();ST.set('si-at-'+n,0);if(document.fullscreenElement)document.exitFullscreen();var l=n===6,p=$('p',nx);p.textContent=l?'Now write your three lines.':'Next: '+L[n+1].t;$('#go').textContent=l?'Name My Pattern':'Play the Next One';nx.hidden=false;v.controls=false;$('#go').focus({preventScroll:true})});
$('#go').onclick=function(){if(n===6){nx.hidden=true;v.controls=true;af.scrollIntoView({block:'center',behavior:'smooth'})}else open(n+1,true)};$('#again').onclick=function(){nx.hidden=true;v.controls=true;v.currentTime=0;v.play()};
$$('#list button').forEach(function(b,i){b.onclick=function(){open(i,true);if(innerWidth<901)$('.scr').scrollIntoView({block:'start',behavior:'smooth'})}});
af.addEventListener('submit',function(e){e.preventDefault();var er=$('.err',af),b=$('button[type=submit]',af),E=af.elements,p=E.pattern.value,ac=E.action.value.trim();er.style.display='none';
 function bad(m){er.textContent=m;er.style.display='block'}if(!p)return bad('Pick the pattern that costs you the most.');if(ac.length<3){E.action.focus();return bad('Write one action you’ll take this week.')}
 b.disabled=true;b.textContent='Saving...';call({step:'answers',pattern:p,shows_up:E.shows_up.value,action:ac}).then(function(d){if(!d.ok)throw 0;$('fieldset',af).hidden=true;$('#ow').textContent=p+'. Your one action: '+ac;$('.ok',af).hidden=false}).catch(function(){b.disabled=false;b.textContent='Save My Pattern';bad('It didn’t save. Please try again.')})});
open(0);
call({step:'resume'}).then(function(d){if(d.status===404||d.status===400)return gate();if(!d.ok)return;done=d.done||[];if(d.first_name)$('#hi').textContent=done.length?'Welcome back, '+d.first_name+'.':'Glad you’re here, '+d.first_name+'.';
 if(d.pattern)$$('[name=pattern]',af).forEach(function(r){r.checked=r.value===d.pattern});var i=0;while(i<6&&done.indexOf(i)>-1)i++;if(done.length===7)i=0;if(i&&v.paused)open(i);else paint()}).catch(function(){});
})();
