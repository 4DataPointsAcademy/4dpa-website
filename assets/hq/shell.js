/* 4DPA shared header behavior: dropdowns (hover, click, keyboard), mobile menu, current-section highlight. */
(function(){
  var hn=document.getElementById('hn'); if(!hn) return;
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var mb=$('#hn-mb');
  if(mb) mb.addEventListener('click',function(){var o=hn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'});
  $$('#hn-mob a').forEach(function(a){a.addEventListener('click',function(){hn.classList.remove('open');if(mb){mb.setAttribute('aria-expanded','false');mb.textContent='Menu'}})});
  var tg=$$('.hn-t'), closeT;
  function dd(b){return document.getElementById(b.getAttribute('aria-controls'))}
  function closeAll(ex){tg.forEach(function(b){if(b!==ex){b.setAttribute('aria-expanded','false');dd(b).classList.remove('on')}})}
  function openDD(b){closeAll(b);b.setAttribute('aria-expanded','true');dd(b).classList.add('on')}
  tg.forEach(function(b){
    var li=b.parentNode;
    b.addEventListener('click',function(){b.getAttribute('aria-expanded')==='true'?closeAll():openDD(b)});
    li.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover)').matches){clearTimeout(closeT);openDD(b)}});
    li.addEventListener('mouseleave',function(){if(matchMedia('(hover:hover)').matches){closeT=setTimeout(function(){closeAll()},160)}});
    li.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();b.focus()}});
    li.addEventListener('focusout',function(e){if(!li.contains(e.relatedTarget)){b.setAttribute('aria-expanded','false');dd(b).classList.remove('on')}});
  });
  document.addEventListener('click',function(e){if(!e.target.closest('.hn-menu'))closeAll()});
  /* highlight the section the visitor is in */
  var p=location.pathname.replace(/^\/preview\/v2/,'');
  tg.forEach(function(b){$$('a',dd(b)).forEach(function(a){var h=a.getAttribute('href').split('#')[0];if(h.length>1&&h===p)b.classList.add('cur')})});
})();
