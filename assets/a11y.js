/* Accessibility layer (WCAG 2.2 AA): skip link, and a pause button on every video that starts by itself. */
(function(){
  var d=document;
  // Skip link, if the page doesn't already have one
  var main=d.querySelector('main,[role=main]');
  if(main&&!d.querySelector('.skip,.a11y-skip')){
    if(!main.id)main.id='main-content';
    if(!main.hasAttribute('tabindex'))main.setAttribute('tabindex','-1');
    main.style.outline='none';
    var a=d.createElement('a');a.className='a11y-skip';a.href='#'+main.id;a.textContent='Skip to main content';
    d.body.insertBefore(a,d.body.firstChild);
  }
  // Pause button (WCAG 2.2.2): anything that moves on its own for more than 5 seconds. One button per section.
  function auto(v){return !v.controls&&v.muted&&!(v.duration&&v.duration<=5&&!v.loop)}
  function own(v){
    if(!auto(v))return;
    var box=v.closest('section,header,.hero,#stage')||v.parentElement;
    if(box.a11yPause){box.a11yPause();return}
    // Leave pages alone that already have their own pause button
    if([].some.call(d.querySelectorAll('button'),function(n){return !n.classList.contains('a11y-pause')&&/pause|play background/i.test((n.getAttribute('aria-label')||'')+' '+n.textContent)}))return;
    if(getComputedStyle(box).position==='static')box.style.position='relative';
    var b=d.createElement('button'),held=false;b.type='button';b.className='a11y-pause';
    b.innerHTML='<svg class="pa" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg><svg class="pl" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';
    function vids(){return [].filter.call(box.querySelectorAll('video'),auto)}
    function paint(){
      var vs=vids(),on=vs.some(function(x){return !x.paused}),done=!on&&!held&&vs.some(function(x){return x.ended});
      b.style.display=done?'none':'';b.classList.toggle('off',!on);
      b.setAttribute('aria-label',on?'Pause background video':'Play background video');
    }
    // Sit at the right edge of what the visitor sees first, in a spot that covers no text or buttons
    function place(){
      var r=box.getBoundingClientRect(),top=r.top+(window.pageYOffset||0),small=innerWidth<=760,h=box.offsetHeight-58;
      var y=top<innerHeight*.5?Math.min(h,innerHeight-top-44-(small?84:14)):h,start=y;
      var busy=[].filter.call(d.querySelectorAll('a,button,h1,h2,h3,p,input,small,li'),function(n){return n!==b&&!n.closest('.a11y-skip')&&n.offsetParent!==null}).map(function(n){
        var q=n.getBoundingClientRect(),t=q;
        if(/^(H\d|P|SMALL|LI)$/.test(n.tagName)){var g=d.createRange();g.selectNodeContents(n);t=g.getBoundingClientRect()}
        return {t:t.top-r.top,b:t.bottom-r.top,x:t.right-r.left};
      }).filter(function(q){return q.b>q.t&&q.x>box.offsetWidth-64});
      function clear(v){return !busy.some(function(q){return v<q.b+4&&v+44>q.t-4})}
      while(y>60&&!clear(y))y-=6;
      if(y<=60)y=start;
      b.style.top=y+'px';b.style.bottom='auto';
    }
    var stopped=[];
    b.addEventListener('click',function(e){
      e.stopPropagation();
      if(vids().some(function(x){return !x.paused})){held=true;stopped=vids().filter(function(x){return !x.paused});stopped.forEach(function(x){x.pause()})}
      else{held=false;(stopped.length?stopped:vids().slice(0,1)).forEach(function(x){var p=x.play();if(p&&p.catch)p.catch(function(){})})}
      paint();
    });
    // The page's own Replay button still works after a pause
    box.addEventListener('click',function(e){if(!b.contains(e.target))held=false},true);
    ['play','playing','pause','ended'].forEach(function(n){box.addEventListener(n,function(e){if(n==='play'&&held&&auto(e.target))e.target.pause();paint()},true)});
    box.a11yPause=paint;box.appendChild(b);place();paint();addEventListener('resize',place);setTimeout(place,1200);
  }
  d.addEventListener('playing',function(e){if(e.target.tagName==='VIDEO')own(e.target)},true);
  [].forEach.call(d.querySelectorAll('video'),function(v){if(!v.paused)own(v)});
})();
