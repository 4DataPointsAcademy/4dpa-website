/* The Picture of Us: scroll story. One animation frame per scroll, transform and opacity only where possible. */
(function(){
  var d=document,H=d.documentElement,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
  var R=matchMedia('(prefers-reduced-motion: reduce)').matches,SAVE=!!(navigator.connection&&navigator.connection.saveData);
  var small=matchMedia('(max-width:760px), (max-width:1024px) and (orientation:portrait)');
  var fx=H.classList.contains('fx');
  // Menu
  var nav=$('#vnav'),mb=$('#vmenu-btn');
  function menu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';tick()}
  mb.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}});
  $$('#vmenu a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
  // Films load after the page, and only when wanted
  function play(v,src){v.src=src;var p=v.play();if(p&&p.catch)p.catch(function(){})}
  var film=$('#film'),prints=$('#prints');
  if(!R&&!SAVE){
    addEventListener('load',function(){play(film,small.matches?film.dataset.mob:film.dataset.desk)});
    new IntersectionObserver(function(e,o){if(e[0].isIntersecting){play(prints,prints.dataset.src);o.disconnect()}},{rootMargin:'400px'}).observe(prints);
  }
  // Checks draw themselves, gentle reveals
  if('IntersectionObserver' in window){var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.inc li').forEach(function(x){ro.observe(x)})}
  // Words that light up
  var say=$('.say'),words=[];
  if(fx){say.innerHTML=say.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');words=$$('.w',say)}
  var clamp=function(v){return Math.max(0,Math.min(1,v))},L=function(a,b,t){return a+(b-a)*t},E=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},sm=function(t){return t*t*(3-2*t)};
  var hero=$('.hero'),stage=$('.stage'),fw=$('.film'),fv=$('.film .v'),card=$('.cardb'),hin=$('.h-in'),shade=$('.shade'),after=$('.after'),ai=$('.ai');
  var two=$('.two'),pa=$('.pa'),pb=$('.pb'),fogs=$$('.pair .fog'),pic=$('.pb img'),steps=$$('.steps p'),c1=$('.pb .c1'),c2=$('.pb .c2');
  var lis=$$('.dl li'),pile=$$('.pile .print'),vimg=$('.vimg img'),big=$('.dra .big'),close=$('.close'),sticky=$('#vsticky'),prog=$('.prog'),foot=$('.vfoot');
  var last=0;
  function prgs(el){var r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
  function heroTick(){
    var W=stage.clientWidth,Hh=stage.clientHeight,m=small.matches,p=prgs(hero),t=E(clamp((p-.04)/.6));
    var vh=m?Hh*.64:Hh,sq=!m&&W/Hh<1.4,S=m?Math.min(vh*.92,W*.92):Math.min(Hh*.86,W*(sq?.66:.5)),fx0=m?W*.5:W*.66,fy0=m?vh*.5:S/2+Hh*.02;
    var x=L(0,fx0-S/2,t),y=L(0,fy0-S/2,t),w=L(W,S,t),h=L(vh,S,t);
    var b=S*.055*t,bb=S*.2*t,scale=L(1,m?.74:sq?.7:.78,t),tx=m?W*.5:W*(sq?.7:.72),ty=m?Hh*.37:Hh*.5;
    var cx=x+w/2,cy=y+h/2+(bb-b)/2;
    fv.style.clipPath='inset('+y.toFixed(1)+'px '+(W-x-w).toFixed(1)+'px '+(vh-y-h).toFixed(1)+'px '+x.toFixed(1)+'px)';
    card.style.opacity=t>0?1:0;card.style.left=(x-b)+'px';card.style.top=(y-b)+'px';card.style.width=(w+2*b)+'px';card.style.height=(h+b+bb)+'px';
    card.firstElementChild.style.height=bb+'px';card.firstElementChild.style.opacity=clamp((t-.75)/.25);
    fw.style.transformOrigin=cx+'px '+cy+'px';
    fw.style.transform='translate('+((tx-cx)*t).toFixed(1)+'px,'+((ty-cy)*t).toFixed(1)+'px) rotate('+(-4*t).toFixed(2)+'deg) scale('+scale.toFixed(4)+')';
    var o=1-clamp(p/.2);
    hin.style.opacity=o;hin.style.transform='translateY('+(-60*(1-o)).toFixed(1)+'px)';hin.style.visibility=o<.02?'hidden':'';
    shade.style.opacity=1-clamp((p-.05)/.25);ai.style.opacity=o;
    var a=clamp((p-.5)/.16);after.style.opacity=a;after.style.visibility=a>.02?'visible':'hidden';after.style.transform='translateY('+(30*(1-a)).toFixed(1)+'px)';
    var pz=$('.hero .a11y-pause');if(pz){pz.style.opacity=o;pz.style.visibility=o<.02?'hidden':''}
  }
  function twoTick(){
    var p=prgs(two),W=pa.parentElement.clientWidth,j=sm(clamp((p-.3)/.28)),dv=clamp((p-.55)/.3),off=Math.min(W*.24,170),m=small.matches?.72:1;
    var i1=sm(clamp(p/.1+.55)),i2=sm(clamp((p-.1)/.14));
    pa.style.transform='translate('+(L(-off,0,j)).toFixed(1)+'px,'+(L(-34,0,j)).toFixed(1)+'px) rotate('+L(-9,-3,j).toFixed(2)+'deg) scale('+(L(.86,1,i1)*m).toFixed(3)+')';
    pa.style.opacity=i1;
    pb.style.transform='translate('+(L(off,0,j)+(1-i2)*160).toFixed(1)+'px,'+(L(34,0,j)).toFixed(1)+'px) rotate('+L(8,2.5,j).toFixed(2)+'deg) scale('+L(m,1.12*(small.matches?.94:1),j).toFixed(3)+')';
    pb.style.opacity=i2;
    fogs[1].style.opacity=1-sm(dv);
    pic.style.filter=dv<1?'saturate('+L(.15,1,dv).toFixed(2)+') brightness('+L(1.35,1,dv).toFixed(2)+') contrast('+L(.7,1,dv).toFixed(2)+') sepia('+L(.5,0,dv).toFixed(2)+')':'none';
    c1.style.opacity=1-clamp((p-.4)/.12);c2.style.opacity=clamp((p-.6)/.14);
    var k=p<.12?0:p<.42?1:2;steps.forEach(function(s,i){s.classList.toggle('on',i===k)});
  }
  function tick(){
    var y=scrollY,vh=innerHeight;
    prog.style.transform='scaleX('+(y/Math.max(1,H.scrollHeight-vh)).toFixed(4)+')';
    nav.classList.toggle('solid',y>vh*.9||nav.classList.contains('open'));
    if(Math.abs(y-last)>6){nav.classList.toggle('up',y>last&&y>vh*.6);last=y}
    var cr=close.getBoundingClientRect(),fr=foot.getBoundingClientRect();
    sticky.classList.toggle('show',hero.getBoundingClientRect().bottom<vh&&!(cr.top<vh*.8)&&fr.top>vh);
    if(!fx)return;
    if(hero.getBoundingClientRect().bottom>-50)heroTick();
    var r=two.getBoundingClientRect();if(r.top<vh&&r.bottom>0)twoTick();
    r=say.getBoundingClientRect();var k=Math.round(clamp((vh*.88-r.top)/(r.height+vh*.3))*words.length);words.forEach(function(w,i){w.classList.toggle('lit',i<k)});
    var cur=0;lis.forEach(function(l,i){var b=l.getBoundingClientRect();if(b.top<vh*.56)cur=i});
    lis.forEach(function(l,i){l.classList.toggle('on',i===cur)});pile.forEach(function(q,i){q.classList.toggle('dn',i<=cur)});
    r=vimg.parentElement.getBoundingClientRect();if(r.top<vh&&r.bottom>0)vimg.style.transform='translateY('+(-(r.top)*.09).toFixed(1)+'px)';
    r=big.parentElement.getBoundingClientRect();if(r.top<vh&&r.bottom>0)big.style.transform='translateX('+(-clamp((vh-r.top)/(vh+r.height))*(small.matches?46:36)).toFixed(2)+'%)';
  }
  if(!fx)pile.forEach(function(q){q.classList.add('dn')});
  var q=false;addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(function(){q=false;tick()})}},{passive:true});
  addEventListener('resize',tick);addEventListener('load',tick);tick();
})();

/* Wait list */
(function(){
  var f=document.getElementById('wl');if(!f)return;var err=f.querySelector('.form-err'),v=function(n){return f.elements[n].value.trim()};
  function bad(m,n){err.textContent=m;err.style.display='block';if(n){f.elements[n].setAttribute('aria-invalid','true');f.elements[n].focus()}}
  f.addEventListener('submit',function(e){
    e.preventDefault();err.style.display='none';[].forEach.call(f.elements,function(x){x.removeAttribute('aria-invalid')});
    var ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,ph=v('phone').replace(/\D/g,'').length,c=f.elements.sms_customer_care.checked,m=f.elements.sms_marketing.checked;
    if(!v('first_name'))return bad('Please enter your first name.','first_name');
    if(!ok.test(v('email')))return bad('Please enter your email, like name@example.com.','email');
    if((c||m||ph)&&ph<10)return bad(ph?'Please check your mobile number.':'Please add your mobile number, or uncheck the text message boxes.','phone');
    if(!v('partner_first_name'))return bad('Please enter your partner’s first name.','partner_first_name');
    if(!ok.test(v('partner_email')))return bad('Please enter your partner’s email, like name@example.com.','partner_email');
    if(v('email').toLowerCase()===v('partner_email').toLowerCase())return bad('Please use two different email addresses, so each intake stays private.','partner_email');
    var b=f.querySelector('button'),t=b.textContent;b.disabled=true;b.textContent='Sending…';
    var o={action:'join',page:location.pathname,sms_customer_care:c,sms_marketing:m};['first_name','last_name','email','phone','partner_first_name','partner_last_name','partner_email','hp'].forEach(function(n){o[n]=v(n)});
    fetch('https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/picture-of-us',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).then(function(r){return r.json()}).then(function(d){
      if(!d.ok)throw new Error(d.message);
      var p=v('partner_first_name'),box=document.getElementById('fcard');box.innerHTML='<h2 class="h2" tabindex="-1">You’re both on the list.</h2><p class="m1"></p><p style="margin-top:14px">If an email doesn’t show up in a few minutes, look in Promotions or Spam.</p>';
      box.querySelector('.m1').textContent='Check your email. You and '+p+' each have your own private intake waiting.';
      if(d.preview){var q=document.createElement('div');q.className='pv';q.textContent='Preview only: no emails were sent. These are the two private links they would get.';[['Your intake',d.preview.you],[p+'’s intake',d.preview.partner]].forEach(function(x){var a=document.createElement('a');a.href=x[1];a.target='_blank';a.rel='noopener';a.textContent=x[0];q.appendChild(a)});box.appendChild(q)}
      box.querySelector('h2').focus();
    }).catch(function(e){b.disabled=false;b.textContent=t;bad(e.message&&!/fetch|JSON|Load/i.test(e.message)?e.message:'That didn’t go through. Please try again, or call 702-710-8030.')});
  });
})();
