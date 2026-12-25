/* Private intake. Answers stay in memory until sent: no storage, no analytics on this page. */
(function(){
  var U='https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/picture-of-us',$=function(i){return document.getElementById(i)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  var tok=location.hash.slice(1),f=$('f'),steps=all('.step'),n=0,dirty=false,err=f.querySelector('.form-err');
  function api(b){return fetch(U,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json()})}
  function show(i){['load','start','f','done','bad'].forEach(function(x){$(x).hidden=x!==i})}
  function bad(m){$('bad').querySelector('p').textContent=m;show('bad')}
  function names(d){all('.n1').forEach(function(e){e.textContent=d.first_name});var p=d.partner||'your partner';all('.pn').forEach(function(e){e.textContent=p});all('.q label:not(.opts label),.q legend,.hint').forEach(function(e){if(e.children.length)return;e.textContent=e.textContent.replace(/\{p\}/g,p).replace(/^your/,'Your')})}
  function go(k){n=k;steps.forEach(function(s,i){s.hidden=i!==n});$('pt').textContent='Part '+(n+1)+' of '+steps.length;f.querySelector('.bar i').style.width=((n+1)/steps.length*100)+'%';$('back').style.visibility=n?'visible':'hidden';$('next').textContent=n===steps.length-1?'Send My Answers':'Next';$('agree').hidden=n!==steps.length-1;err.style.display='none';scrollTo(0,0);steps[n].querySelector('h2').focus({preventScroll:true})}
  if(!tok)bad('Please open it again from the email we sent you.');
  else api({action:'open',token:tok}).then(function(d){if(!d.ok)return bad(d.message);names(d);show(d.done?'done':'start')}).catch(function(){bad('We couldn’t reach the server. Check your connection and reload the page.')});
  $('go').onclick=function(){show('f');go(0)};$('back').onclick=function(){go(n-1)};
  f.addEventListener('input',function(){dirty=true});
  addEventListener('beforeunload',function(e){if(dirty){e.preventDefault();e.returnValue=''}});
  f.addEventListener('submit',function(e){
    e.preventDefault();if(n<steps.length-1)return go(n+1);
    function no(m){err.textContent=m;err.style.display='block'}
    if(!f.elements.agree.checked)return no('Please check the box above so we know you’ve read the notice.');
    var a={};new FormData(f).forEach(function(v,k){if(k!=='agree'&&v.trim())a[k]=v});
    if(!Object.keys(a).length)return no('Please answer at least one question before you send it.');
    var b=$('next');b.disabled=true;b.textContent='Sending…';
    api({action:'submit',token:tok,agree:true,answers:a}).then(function(d){if(!d.ok)throw new Error(d.message);dirty=false;f.reset();show('done');scrollTo(0,0);$('done').querySelector('h1').focus()}).catch(function(x){b.disabled=false;b.textContent='Send My Answers';no(x.message&&!/fetch|JSON|Load/i.test(x.message)?x.message:'That didn’t go through. Your answers are still here, so please try again.')});
  });
})();
