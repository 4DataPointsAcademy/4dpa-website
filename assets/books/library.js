/* 4DPA Books & Guides: nav, category filter, book details, free guide requests, library film, mobile shortcut bar, conversion events. */
(function () {
  document.body.classList.remove('no-js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var DATA = JSON.parse($('#lib-data').textContent);
  var LEAD_URL = 'https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/website-lead';
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Analytics: GA4-style events through the Google tag (track.js) plus Meta custom events.
  // Clicks are never counted as purchases; purchases are recorded on the checkout confirmation.
  var META_STD = { view_item: 'ViewContent', begin_checkout: 'InitiateCheckout' };
  function ev(name, params) {
    params = params || {};
    try { if (window.gtag) gtag('event', name, params); } catch (e) {}
    try {
      if (!window.fbq) return;
      if (META_STD[name]) fbq('track', META_STD[name], { value: params.value, currency: params.currency, content_ids: (params.items || []).map(function (i) { return i.item_id; }), content_type: 'product' });
      else if (name !== 'guide_request') fbq('trackCustom', name, params); // guide requests are sent to Meta as the standard Lead by dpaLead()
    } catch (e) {}
  }
  var UTM = (function () {
    var q = new URLSearchParams(location.search), o = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'].forEach(function (k) { if (q.get(k)) o[k] = q.get(k).slice(0, 120); });
    try { if (Object.keys(o).length) sessionStorage.setItem('dpa_utm', JSON.stringify(o)); else o = JSON.parse(sessionStorage.getItem('dpa_utm') || '{}'); } catch (e) {}
    return o;
  })();

  // Nav
  var nav = $('#vnav'), mb = $('#vmenu-btn');
  function onScroll() { nav.classList.toggle('solid', scrollY > 40 || nav.classList.contains('open')); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  mb.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; onScroll();
  });
  $$('#vmenu a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); mb.textContent = 'Menu'; onScroll(); }); });

  // Category filter
  var status = $('#filter-status');
  $$('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filter, n = 0;
      $$('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $$('.lbook').forEach(function (c) { var on = f === 'all' || c.dataset.cat === f; c.hidden = !on; if (on) n++; });
      status.textContent = 'Showing ' + n + (n === 1 ? ' book' : ' books');
      ev('book_filter', { category: f });
    });
  });

  // Dialog helpers (native <dialog> with focus return)
  var lastFocus = null;
  function openDlg(d) { lastFocus = document.activeElement; if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute('open', ''); }
  function closeDlg(d) { if (d.close) d.close(); else d.removeAttribute('open'); }
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-close]')) closeDlg(d); });
    d.addEventListener('close', function () { if (lastFocus && lastFocus.focus) lastFocus.focus(); });
  });

  // Book details
  var bd = $('#bd');
  function showBook(k) {
    var b = DATA.books[k]; if (!b) return;
    $('#bd-img').src = b.img; $('#bd-img').alt = b.t + ' cover';
    $('#bd-cat').textContent = b.c; $('#bd-title').textContent = b.t; $('#bd-desc').textContent = b.d; $('#bd-who').textContent = b.w;
    var ul = $('#bd-inside'); ul.innerHTML = '';
    b.i.forEach(function (x) { var li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
    var hasPg = !!b.pg; $('#bd-pg-l').hidden = !hasPg; $('#bd-pg').hidden = !hasPg; $('#bd-pg').textContent = hasPg ? b.pg + ' pages' : '';
    var buy = $('#bd-buy'); buy.href = b.u; buy.textContent = 'Buy Digital Edition — $' + b.p;
    buy.dataset.buy = k; buy.dataset.price = b.p; buy.dataset.name = b.n; buy.dataset.from = 'details';
    openDlg(bd); bd.scrollTop = 0;
    ev('view_item', { currency: 'USD', value: +b.p, items: [{ item_id: k, item_name: b.n, item_category: b.c, price: +b.p }] });
  }

  // Checkout and referral clicks (begin_checkout = click to checkout, not a purchase)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-buy],[data-bundle]');
    if (a) {
      var id = a.dataset.buy || a.dataset.bundle, kind = a.dataset.buy ? 'book' : 'bundle';
      ev('begin_checkout', { currency: 'USD', value: +a.dataset.price, items: [{ item_id: id, item_name: a.dataset.name, item_category: kind, price: +a.dataset.price }], placement: a.dataset.from || 'card' });
      try { if (window.gtag) gtag('event', kind === 'book' ? 'book_checkout_click' : 'bundle_checkout_click', { item_id: id, value: +a.dataset.price, currency: 'USD' }); } catch (x) {}
      return;
    }
    var r = e.target.closest('[data-ref]');
    if (r) {
      var to = r.dataset.ref;
      ev(to === 'empire' ? 'empire_referral_click' : (to === 'mentorship' || to === 'multifamily') ? 'course_referral_click' : 'program_referral_click', { destination: to, placement: r.dataset.refFrom || '' });
      return;
    }
    var bk = e.target.closest('[data-book]');
    if (bk) { e.preventDefault(); showBook(bk.dataset.book); return; }
    var g = e.target.closest('[data-get]');
    if (g) { e.preventDefault(); openGuide(g.dataset.get); return; }
  });
  var bio = $('#bio-more');
  if (bio) bio.addEventListener('toggle', function () { if (bio.open) ev('author_bio_open', {}); });

  // Free guide requests
  var gm = $('#gm'), form = $('#gm-form'), err = $('#gm-err'), cur = null, me = null, sent = {};
  function el(id) { return document.getElementById(id); }
  function btn() { return form.querySelector('.go'); }
  function showForm() { el('gm-form-wrap').hidden = false; el('gm-ok').hidden = true; err.style.display = 'none'; btn().disabled = false; btn().textContent = 'Send Me the Guide'; }
  function openGuide(id) {
    cur = id; var g = DATA.guides[id];
    el('gm-cover').src = g.c; el('gm-cover').alt = g.t + ' cover'; el('gm-title').textContent = g.t;
    ev('guide_form_open', { guide: id });
    if (sent[id]) { success(id); openDlg(gm); return; }
    showForm(); openDlg(gm);
    if (me) { btn().disabled = true; btn().textContent = 'Sending...'; submit(id, me).then(function () { success(id); }).catch(showForm); return; }
    setTimeout(function () { el('gm-fn').focus(); }, 30);
  }
  function success(id) {
    var g = DATA.guides[id];
    el('gm-form-wrap').hidden = true; el('gm-ok').hidden = false;
    el('gm-ok-title').textContent = g.t; el('gm-ok-email').textContent = me ? me.email : 'your inbox';
    var dl = el('gm-dl'); dl.href = g.u; dl.onclick = function () { ev('guide_download', { guide: id }); };
    el('gm-next').innerHTML = g.n;
    var list = el('gm-more-list'); list.innerHTML = '';
    Object.keys(DATA.guides).forEach(function (k) {
      if (k === id) return;
      var row = document.createElement('div'); row.className = 'it';
      var s = document.createElement('span'); s.textContent = DATA.guides[k].t;
      var b = document.createElement('button'); b.type = 'button';
      if (sent[k]) { b.textContent = 'Sent ✓'; b.disabled = true; } else b.textContent = 'Send it';
      b.setAttribute('aria-label', 'Send ' + DATA.guides[k].t);
      b.addEventListener('click', function () {
        b.disabled = true; b.textContent = 'Sending...';
        submit(k, me).then(function () { b.textContent = 'Sent ✓'; }).catch(function () { b.disabled = false; b.textContent = 'Try again'; });
      });
      row.appendChild(s); row.appendChild(b); list.appendChild(row);
    });
    setTimeout(function () { el('gm-ok-h').focus(); }, 30);
  }
  function submit(id, d) {
    var g = DATA.guides[id];
    var src = ['Source: Books & Guides page (' + location.pathname + ')', 'Guide requested: ' + g.t];
    Object.keys(UTM).forEach(function (k) { src.push(k + ': ' + UTM[k]); });
    if (document.referrer) src.push('Referrer: ' + document.referrer.slice(0, 200));
    return fetch(LEAD_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ first_name: d.first_name, last_name: '', email: d.email, phone: d.phone, interest: g.i, message: src.join('\n'),
        sms_customer_care: d.cc, sms_marketing: d.mk, page: location.pathname, hp: d.hp })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok) throw new Error(j.message || 'failed');
        sent[id] = true;
        ev('guide_request', { guide: id, guide_name: g.t });
        try { if (window.dpaLead) dpaLead(g.i); } catch (e) {}
      });
    });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); err.style.display = 'none';
    var f = form.elements;
    var d = { first_name: f.first_name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(), cc: f.sms_customer_care.checked, mk: f.sms_marketing.checked, hp: f.hp.value };
    function bad(m, field) { err.textContent = m; err.style.display = 'block'; if (field) { if (field === f.phone) el('gm-ph').open = true; field.focus(); field.setAttribute('aria-invalid', 'true'); } }
    [f.first_name, f.email, f.phone].forEach(function (x) { x.removeAttribute('aria-invalid'); });
    if (!d.first_name) return bad('Please enter your first name.', f.first_name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return bad('Please enter a valid email address.', f.email);
    var digits = d.phone.replace(/\D/g, '');
    if (d.phone && digits.length < 10) return bad('Please check your mobile number, or leave it blank.', f.phone);
    if ((d.cc || d.mk) && !d.phone) return bad('Add a mobile number to receive text messages, or uncheck the text boxes.', f.phone);
    if (!d.phone) { d.cc = false; d.mk = false; }
    btn().disabled = true; btn().textContent = 'Sending...';
    submit(cur, d).then(function () { me = d; success(cur); }).catch(function () {
      btn().disabled = false; btn().textContent = 'Send Me the Guide';
      bad('Sorry, that didn’t go through. Please try again, or text 702-710-8030.');
    });
  });

  // Library film: plays once by itself, muted, then rests on the photo of the seven books.
  // Reduced motion, or a browser that blocks autoplay, gets the photo and a Watch button.
  (function () {
    var v = $('#lh-film'), b = $('#film-btn'), sec = $('.lh');
    if (!v || !b) return;
    var stopped = false, ended = false, shots = [[0, 'doors'], [3.7, 'hall'], [7, 'shelf'], [10, 'rooms'], [13, 'books']];
    function label(t) { b.textContent = t; }
    function shot() {
      var t = v.currentTime, n = 'doors';
      shots.forEach(function (x) { if (t >= x[0]) n = x[1]; });
      if (v.dataset.shot !== n) v.dataset.shot = n;
    }
    function load() {
      if (v.src) return;
      var m = matchMedia('(max-width:700px)').matches;
      v.src = m ? v.dataset.srcM : v.dataset.src;
    }
    function play() {
      load(); v.hidden = false; v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(function (err) {
        if (err && err.name === 'AbortError') return;
        fallback();
      });
    }
    function fallback() { v.hidden = true; stopped = true; label('Watch the library tour (0:19)'); }
    v.dataset.shot = 'doors';
    v.addEventListener('timeupdate', shot);
    v.addEventListener('seeked', shot);
    v.addEventListener('playing', function () { v.classList.remove('done'); label('Pause the video'); });
    v.addEventListener('error', fallback);
    v.addEventListener('ended', function () { ended = true; v.classList.add('done'); label('Replay the library tour'); });
    b.addEventListener('click', function () {
      if (!v.paused && !v.ended) { stopped = true; v.pause(); label('Play the video'); return; }
      ev('library_tour_open', {});
      stopped = false;
      if (ended) { ended = false; v.currentTime = 0; }
      play();
      if (sec.getBoundingClientRect().top < -40) sec.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
    });
    if (REDUCED) { stopped = true; return; }
    label('Pause the video');
    if (!('IntersectionObserver' in window)) { play(); return; }
    // Waits for the film to be on screen, and rests while it is scrolled away
    new IntersectionObserver(function (es) {
      var seen = es[es.length - 1].isIntersecting;
      if (stopped || ended) return;
      if (seen) play(); else if (!v.paused) v.pause();
    }, { threshold: 0.2 }).observe(v);
  })();

  // Mobile shortcut bar: shows after the hero, hides near the guides section and the footer
  var bar = $('#lbar'), hero = $('.lh'), foot = $('.vfoot');
  if (bar && 'IntersectionObserver' in window) {
    var heroVis = true, footVis = false;
    var upd = function () { bar.classList.toggle('show', !heroVis && !footVis); };
    new IntersectionObserver(function (es) { heroVis = es[0].isIntersecting; upd(); }, { threshold: 0.1 }).observe(hero);
    new IntersectionObserver(function (es) { footVis = es[0].isIntersecting; upd(); }).observe(foot);
  }

  // Deep links: #guide-xyz opens nothing automatically; ?guide=dp4 opens the request form (for ads and social links)
  var q = new URLSearchParams(location.search).get('guide');
  if (q && DATA.guides[q]) { var t = document.getElementById('guides'); if (t) t.scrollIntoView(); openGuide(q); }
})();
