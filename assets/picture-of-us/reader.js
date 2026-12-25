/* Dr. Alfred's reading page. The sign-in lives in memory only: closing or reloading the page signs out. No analytics here. */
(function(){
  var B='https://qqiqvxtbeswxnzqxcrye.supabase.co',K='sb_publishable__iUqpluPjFxVEUE4s5mczQ_C4BxN-KM',$=function(i){return document.getElementById(i)},tok='',cur='',idle;
  var Q=JSON.parse($('qs').textContent);
  function el(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
  function show(i){['in','ls','cp'].forEach(function(x){$(x).hidden=x!==i});scrollTo(0,0);var h=$(i).querySelector('h1[tabindex]');if(h)h.focus({preventScroll:true})}
  function err(b,m){var e=$(b).querySelector('.form-err');e.textContent=m||'';e.style.display=m?'block':'none'}
  function out(m){tok='';cur='';$('rows').textContent='';$('ans').textContent='';$('cn').textContent='';show('in');err('in',m)}
  function wake(){clearTimeout(idle);if(tok)idle=setTimeout(function(){out('You were signed out after 20 minutes without activity.')},1200000)}
  ['click','keydown','scroll'].forEach(function(n){addEventListener(n,wake,{passive:true})});
  function api(b){return fetch(B+'/functions/v1/picture-of-us-reader',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(d){if(r.status===401){out('Please sign in again.');throw new Error('')}if(!d.ok)throw new Error(d.message||'That didn’t work. Please try again.');return d})})}
  function msg(x){return /fetch|JSON|Load|network/i.test(x.message)?'We couldn’t connect. Please try again.':x.message}
  function day(s){return new Date(s).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}
  $('si').addEventListener('submit',function(e){
    e.preventDefault();var f=this,b=f.querySelector('button');err('in');if(!f.email.value.trim()||!f.password.value)return err('in','Please enter your email and password.');b.disabled=true;b.textContent='Signing in…';
    fetch(B+'/auth/v1/token?grant_type=password',{method:'POST',headers:{'Content-Type':'application/json',apikey:K},body:JSON.stringify({email:f.email.value.trim(),password:f.password.value})}).then(function(r){return r.json()}).then(function(d){f.password.value='';if(!d.access_token)throw new Error('That email and password don’t match. Please try again.');tok=d.access_token;wake();return list()}).catch(function(x){tok='';show('in');err('in',msg(x))}).then(function(){b.disabled=false;b.textContent='Sign In'});
  });
  function list(){return api({action:'list'}).then(function(d){
    var R=$('rows');R.textContent='';if(!d.couples.length)R.appendChild(el('p','No couples yet. They’ll show up here as soon as they join the wait list.'));
    d.couples.forEach(function(c){
      var w=el('div',null,'rw'),l=el('div'),names=c.people.map(function(p){return p.name}).join(' and ');l.appendChild(el('h2',names));if(c.practice)l.appendChild(el('span','Practice sign-up','pr'));
      l.appendChild(el('p','Joined '+day(c.joined)+'. '+c.people.map(function(p){return p.name.split(' ')[0]+(p.finished?(p.has_answers?' has finished':'’s answers were deleted'):' hasn’t finished yet')}).join(', ')+'.'));w.appendChild(l);
      if(c.people.some(function(p){return p.has_answers})){var b=el('button','Read Answers','btn btn-w');b.type='button';b.setAttribute('aria-label','Read answers from '+names);b.onclick=function(){open(c.id,names)};w.appendChild(b)}
      R.appendChild(w)});
    err('ls');show('ls')})}
  function open(id,names){err('ls');api({action:'open',couple:id}).then(function(d){
    cur=id;$('cn').textContent=names;var A=$('ans');A.textContent='';
    Q.forEach(function(q){var s=el('section',null,'qa2'),g=el('div');s.appendChild(el('h2',q[1]));d.people.forEach(function(p){var x=el('div'),v=p.answers&&p.answers[q[0]];x.appendChild(el('b',p.name));x.appendChild(el('p',v||(p.finished?'Skipped':'Hasn’t finished yet'),v?'':'no'));g.appendChild(x)});s.appendChild(g);A.appendChild(s)});
    $('dc').hidden=true;$('dl').hidden=false;err('cp');show('cp')}).catch(function(x){err('ls',msg(x))})}
  $('so').onclick=function(){fetch(B+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:K,Authorization:'Bearer '+tok}}).catch(function(){});out()};
  $('bk').onclick=function(){$('ans').textContent='';list().catch(function(x){err('cp',msg(x))})};
  $('dl').onclick=function(){this.hidden=true;$('dc').hidden=false;$('dn').focus()};$('dn').onclick=function(){$('dc').hidden=true;$('dl').hidden=false;$('dl').focus()};
  $('dy').onclick=function(){var b=this;b.disabled=true;api({action:'delete',couple:cur}).then(function(){$('ans').textContent='';return list()}).catch(function(x){err('cp',msg(x))}).then(function(){b.disabled=false})};
})();
