(function(){
var C=window.ASSESS,Q=C.q,A={},at=0,step=0,busy=false,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(i){return document.getElementById(i)},root=$('as'),pic=$('pic'),stage=root.querySelector('.stage'),W=[].slice.call(pic.querySelectorAll('.w')),f=$('ea-form'),err=f.querySelector('.err');
var B=pic.dataset.b.split(',').map(Number),AR=+pic.dataset.ar;
W.forEach(function(w,i){w.style.setProperty('--i',i)});
function cnt(x){return Q.filter(function(q){return A[q[0]]===x}).length}
// place the photo so the building is always whole: right side on a computer, across the top on a phone
function fit(quick){var hd=document.getElementById('hn');root.style.setProperty('--hh',(hd?hd.offsetHeight:0)+'px');
  var m=innerWidth<=860,vw=root.clientWidth,bw=B[2]-B[0],bh=B[3]-B[1],w,x,y,mode=root.dataset.m;
  // the photo is wide: building on the right, skyline on the left. B[0] is the building's left edge.
  if(m){var ph=Math.round(innerHeight*(mode==='form'?.24:mode==='done'?.42:mode==='open'?.4:.38)),ih=mode==='form'?ph*1.35:ph*1.06;w=Math.max(ih*AR,vw/bw*.72);ih=w/AR;x=vw-w;y=mode==='form'?-ih*.08:Math.min(0,ph*1.02-ih);root.style.setProperty('--ph',ph+'px')}
  else{var h=stage.clientHeight;w=Math.max(vw,h*AR)*(mode==='mid'?1.04:1);x=vw-w;y=Math.max(h-w/AR,-B[1]*.5*w/AR)}
  if(quick)pic.classList.add('now');pic.style.width=w+'px';pic.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';if(quick){pic.offsetWidth;pic.classList.remove('now')}}
function mode(m){root.dataset.m=m;fit()}
function wet(){pic.style.setProperty('--wet',((cnt('yes')+cnt('sort')*.35)/12).toFixed(3))}
function paint(now,flick){W.forEach(function(w,i){var x=A[Q[i][0]];if(x)w.setAttribute('data-a',x);else w.removeAttribute('data-a');if(i===now)w.setAttribute('data-now','');else w.removeAttribute('data-now');w.classList.toggle('on',i===flick&&x==='yes')});wet()}
function show(n){['open','q','mid'].forEach(function(k){$(k).hidden=k!==n});f.hidden=n!=='form'}
// opening: the lights are on, then the building goes dark
function opening(){if(RM||sessionStorage.getItem('as-open'))return;try{sessionStorage.setItem('as-open',1)}catch(e){}
  W.forEach(function(w){w.setAttribute('data-a','yes')});pic.style.setProperty('--wet',1);var o=[10,5,3,8,0,11,6,1,9,4,2,7];
  o.forEach(function(i,k){setTimeout(function(){if(root.dataset.m!=='open')return;W[i].removeAttribute('data-a');pic.style.setProperty('--wet',(11-k)/12)},700+k*105)})}
var opts=[].slice.call($('ans').children);
function ask(i,focus){at=i;$('qn').textContent='Question '+(i+1)+' of 12';$('qt').textContent=Q[i][1];$('qh').textContent=Q[i][2];opts.forEach(function(b){b.setAttribute('aria-pressed',A[Q[i][0]]===b.dataset.v)});paint(i);if(focus)$('qt').focus({preventScroll:true})}
function begin(){show('q');mode('q');ask(0,true);if(innerWidth<=860)scrollTo({top:0,behavior:RM?'auto':'smooth'})}
$('go').addEventListener('click',begin);
$('ans').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||busy)return;busy=true;var v=b.dataset.v;A[Q[at][0]]=v;opts.forEach(function(x){x.setAttribute('aria-pressed',x===b)});paint(at,at);
  setTimeout(function(){busy=false;if(at<11)ask(at+1,true);else middle()},RM?120:v==='yes'?620:380)});
$('back').addEventListener('click',function(){if(at>0)ask(at-1,true);else{show('open');mode('open');paint(-1);$('go').focus()}});
function head(){var n=cnt('no'),s=cnt('sort');return n?'You said no to '+n+' of 12.':s?'You said sort of to '+s+' of 12.':'Every light is on.'}
function middle(){show('mid');mode('mid');paint(-1);$('mt').textContent=head();$('mp').textContent=cnt('no')?'That\u2019s what\u2019s dark. Tell me a little about the business so I know which lights to turn on first.':cnt('sort')?'Those are the dim lights. Tell me a little about the business so I know where to start.':'I don\u2019t see that often. Tell me about the business and what\u2019s still slowing you down.';$('mt').focus({preventScroll:true});if(innerWidth<=860)scrollTo({top:0,behavior:RM?'auto':'smooth'})}
$('redo').addEventListener('click',begin);
$('cont').addEventListener('click',function(){show('form');mode('form');go(0)});
var S=[].slice.call(f.querySelectorAll('.st'));
function go(i){step=i;S.forEach(function(s,k){s.hidden=k!==i});err.textContent='';$('sn').textContent='Step '+(i+1)+' of 5';var b=f.querySelector('.bar');b.setAttribute('aria-valuenow',i+1);b.firstChild.style.transform='scaleX('+(i+1)/5+')';$('sx').textContent=i<4?'Next':'Show me my building';f.scrollTop=0;S[i].querySelector('legend').focus({preventScroll:true});scrollTo({top:0,behavior:RM?'auto':'smooth'})}
$('sb').addEventListener('click',function(){if(step)go(step-1);else{show('mid');mode('mid')}});
function v(n){return String((f.elements[n]&&f.elements[n].value)||'').trim()}
function fail(m,n){err.textContent=m;f.elements[n].focus();return false}
function ok(i){
  if(i===0){if(!v('business_name'))return fail('Enter your business name. No name yet? Type "not yet."','business_name');if(!v('industry'))return fail('Tell me what kind of business it is.','industry');if(!v('stage'))return fail('Choose where you are with it.','stage')}
  if(i===2&&v('bottleneck').length<5)return fail('Tell me the biggest thing in your way. One sentence is fine.','bottleneck');
  if(i===4){if(!v('first_name'))return fail('Enter your first name.','first_name');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')))return fail('Enter a valid email, like name@company.com.','email');if(v('phone').replace(/\D/g,'').length<10)return fail('Enter your mobile number with the area code.','phone')}
  return true}
function el(t,x,p){var n=document.createElement(t);if(x!=null)n.textContent=x;if(p)p.appendChild(n);return n}
function done(){var n=cnt('no'),s=cnt('sort'),idea=/^Idea/.test(v('stage'));
  $('rh').textContent=n||s?head()+' That\u2019s what I build.':'Every light is on. Nice work.';
  $('rp').textContent=!n&&!s?'I\u2019ll start with what you told me is slowing you down, '+v('first_name')+'.':idea?'You haven\u2019t opened yet, '+v('first_name')+', so nobody expects all of this. I\u2019ll tell you which lights to turn on first.':'You may not need every one, '+v('first_name')+'. Here\u2019s what I\u2019d put behind the dark glass.';
  var l=$('rl');l.textContent='';['no','sort'].forEach(function(k){Q.forEach(function(q){if(A[q[0]]!==k)return;var li=el('li',null,l),b=el('b',q[3],li);if(k==='sort')el('small',' (you said sort of)',b);el('span',q[4],li)})});
  var hr=12;try{hr=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',hourCycle:'h23'}).format(new Date()))}catch(e){}
  $('ro').textContent=(hr>=8&&hr<20?'Give us about an hour to go through your answers'+(v('website')?' and your website':'')+' and brainstorm.':'We\u2019ll start on it in the morning. Give us about an hour then to go through your answers'+(v('website')?' and your website':'')+' and brainstorm.')+' I look over every recommendation myself. Then I\u2019ll reach out and tell you what I\u2019d fix first. A confirmation is on its way to '+v('email')+'.';
  if(C.preview)root.querySelector('.rv').textContent='(Preview: nothing was sent and no email went out.)';
  show('');$('res').hidden=false;mode('done');paint(-1);scrollTo({top:0,behavior:'auto'});$('rh').focus({preventScroll:true})}
f.addEventListener('submit',function(e){e.preventDefault();if(!ok(step))return;if(step<4)return go(step+1);if(C.preview)return done();
  var btn=$('sx');btn.disabled=true;btn.textContent='Sending...';
  var body={checks:A,lead_sources:[].slice.call(f.querySelectorAll('input[name=lead_sources]:checked')).map(function(i){return i.value}),sms_customer_care:f.elements.sms_customer_care.checked,sms_marketing:f.elements.sms_marketing.checked,page:location.pathname,hp:v('hp')};
  'first_name last_name email phone business_name stage industry website google_profile socials revenue hours bottleneck handoff tried ideal_customer goal timing budget heard'.split(' ').forEach(function(k){body[k]=v(k)});
  fetch('https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/empire-assessment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
   .then(function(r){return r.json().catch(function(){return{}}).then(function(d){if(!r.ok||!d.ok)throw new Error(d.message||'failed')})})
   .then(function(){if(window.dpaLead)window.dpaLead('Empire free assessment');done()})
   .catch(function(x){btn.disabled=false;btn.textContent='Show me my building';err.textContent=(x&&x.message&&x.message!=='failed'?x.message+' ':'')+'If it still won\u2019t send, call or text 702-710-8030.'})});
try{var p=new URLSearchParams(location.search),i=p.get('industry'),h={ig:'Instagram',instagram:'Instagram',fb:'Facebook',facebook:'Facebook',tiktok:'TikTok',tt:'TikTok',linkedin:'LinkedIn',email:'An email or text from Odis',text:'An email or text from Odis'}[(p.get('from')||'').toLowerCase()];if(i)f.elements.industry.value=i.slice(0,80);if(h)f.elements.heard.value=h}catch(e){}
fit(true);addEventListener('resize',function(){fit(true)});try{opening()}catch(e){}
})();
