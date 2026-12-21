/* Empire implementation form + checklist */
(function () {
  var API = window.EI_API || 'https://qqiqvxtbeswxnzqxcrye.supabase.co/functions/v1/empire-implementation';
  var S = JSON.parse(document.getElementById('spec').textContent), KEY = 'empire-implementation-v1';
  var $ = function (i) { return document.getElementById(i); }, el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var A = {}, cur = 0, top_ = 0, token = new URLSearchParams(location.search).get('c');
  function post(b) { return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok || !d.ok) { var e = new Error(d.message || ''); e.key = d.key; throw e; } return d; }); }); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ a: A, c: cur, t: top_, d: Date.now() })); } catch (e) {} }

  /* ---------- checklist ---------- */
  function showList(d) {
    $('form').hidden = true; $('bar').hidden = true; $('list').hidden = false;
    $('h1').textContent = d.first_name + ', here’s your checklist.'; $('sub').textContent = 'These are the things only you can do. Check them off as you go, and we’ll handle the rest.';
    document.title = 'Your Empire Checklist | 4 Data Points Academy';
    var y = $('you'), u = $('us'), done = d.done; y.textContent = ''; u.textContent = '';
    function count() { var n = d.items.filter(function (i) { return i.who === 'you'; }); var k = n.filter(function (i) { return done.indexOf(i.id) > -1; }).length; $('cnt').textContent = k === n.length ? 'You’re all done. We’ll take it from here.' : k + ' of ' + n.length + ' done'; }
    $('need').textContent = d.missing.length ? 'We can’t start building until we have your ' + d.missing.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.' : 'You gave us what we need to start. We’re on it.';
    d.items.forEach(function (i) {
      if (i.who === 'us') { var li = el('li'); li.appendChild(el('b', '', i.t)); li.appendChild(el('span', '', i.d)); return u.appendChild(li); }
      var l = el('li', (i.first ? 'first ' : '') + (done.indexOf(i.id) > -1 ? 'on' : '')), lb = el('label'), c = el('input'), t = el('div'); c.type = 'checkbox'; c.checked = done.indexOf(i.id) > -1;
      t.appendChild(el('b', '', i.t)); t.appendChild(el('span', '', i.d)); if (i.u) { var k = el('span', 'lk'); i.u.forEach(function (x, j) { if (j) k.appendChild(document.createTextNode('  ·  ')); var an = el('a', '', x[0]); an.href = x[1]; an.target = '_blank'; an.rel = 'noopener'; k.appendChild(an); }); t.appendChild(k); } lb.appendChild(c); lb.appendChild(t); l.appendChild(lb); y.appendChild(l);
      c.addEventListener('change', function () { var want = c.checked; l.classList.toggle('on', want); post({ action: 'toggle', token: token, id: i.id, done: want }).then(function (r) { done = r.done; count(); $('lerr').hidden = true; }).catch(function () { c.checked = !want; l.classList.toggle('on', !want); $('lerr').hidden = false; }); });
    });
    count();
  }
  function load() {
    $('form').hidden = true; $('bar').hidden = true; $('h1').textContent = 'Opening your checklist.'; $('sub').textContent = '';
    post({ action: 'view', token: token }).then(showList).catch(function (e) { $('h1').textContent = 'We couldn’t open that checklist.'; $('sub').textContent = (e.message ? '' : 'Check your connection and try again. ') + 'Use the link in your email, or call 702-710-8030 and we’ll send it again.'; });
  }
  if (token) return load();

  /* ---------- form ---------- */
  function shown(f) { return (!f.w || f.w.v.indexOf(A[f.w.k]) > -1) && (!f.nw || f.nw.v.indexOf(A[f.nw.k]) < 0); }
  var boxes = {}, files = null;
  function build() {
    S.forEach(function (st, n) {
      var sec = el('section', 'st'); sec.hidden = true; sec.id = 's' + n; var h = el('h2', '', st.t); h.tabIndex = -1; sec.appendChild(h); sec.appendChild(el('p', 'in', st.i)); var fs = el('div', 'fs'); sec.appendChild(fs);
      st.f.forEach(function (f) {
        var grp = /pick|checks|cards/.test(f.t), q = el(grp ? 'fieldset' : 'div', 'q' + (f.half ? ' half' : '')), id = 'f-' + f.k, lb = el(grp ? 'legend' : 'label', '', f.l);
        if (!grp) lb.htmlFor = id; if (!f.req) { lb.appendChild(document.createTextNode(' ')); lb.appendChild(el('span', 'op', f.t === 'checks' ? '(choose any)' : '(optional)')); } q.appendChild(lb);
        if (f.h) { var sm = el('small', '', f.h); sm.id = id + '-h'; q.appendChild(sm); }
        var e;
        if (grp) {
          e = el('div', 'ops' + (f.t === 'cards' ? ' cards' : ''));
          f.o.forEach(function (o) {
            var v = Array.isArray(o) ? o[0] : o, l = el('label'), i = el('input'), s = el('span'); i.type = f.t === 'checks' ? 'checkbox' : 'radio'; i.name = id; i.value = v; if (f.req) i.setAttribute('aria-describedby', id + '-e');
            if (Array.isArray(o)) { var em = el('em'); em.appendChild(el('b', '', o[0])); em.appendChild(el('u', '', o[1])); s.appendChild(em); } else s.textContent = v;
            i.checked = f.t === 'checks' ? (A[f.k] || []).indexOf(v) > -1 : A[f.k] === v;
            i.addEventListener('change', function () { if (f.t === 'checks') { A[f.k] = [].slice.call(e.querySelectorAll('input:checked')).map(function (x) { return x.value; }); } else A[f.k] = v; ok(f); vis(); save(); });
            l.appendChild(i); l.appendChild(s); e.appendChild(l);
          });
        } else {
          e = el(f.t === 'area' ? 'textarea' : f.t === 'select' ? 'select' : 'input'); e.id = id; e.name = f.k;
          if (f.t === 'select') { e.appendChild(new Option('Choose one', '')); f.o.forEach(function (o) { e.appendChild(new Option(o, o)); }); }
          else if (f.t !== 'area') e.type = f.t; if (f.ph) e.placeholder = f.ph; if (f.ac) e.autocomplete = f.ac; if (f.t === 'area') e.maxLength = 4000; else if (/text|tel|email/.test(f.t)) e.maxLength = 400;
          if (f.t === 'file') { e.multiple = true; e.accept = 'image/png,image/jpeg,image/webp,image/gif,application/pdf'; files = e; } else e.value = A[f.k] || '';
          e.setAttribute('aria-describedby', (f.h ? id + '-h ' : '') + id + '-e');
          e.addEventListener('input', function () { if (f.t === 'file') return ok(f); A[f.k] = e.value; if (boxes[f.k].classList.contains('bad')) test(f); save(); });
        }
        q.appendChild(e); var er = el('div', 'er'); er.id = id + '-e'; er.setAttribute('role', 'alert'); q.appendChild(er); boxes[f.k] = q; fs.appendChild(q);
      });
      if (n === S.length - 1) { var c = el('label', 'cs'), ci = el('input'); ci.type = 'checkbox'; ci.id = 'care'; c.appendChild(ci); var sp = el('span'); sp.appendChild(document.createTextNode($('care-t').textContent + ' (optional) ')); c.appendChild(sp); fs.appendChild(c); }
      $('steps').appendChild(sec);
      var li = el('li'), b = el('button'), k = el('i', '', n + 1); b.type = 'button'; b.appendChild(k); b.appendChild(document.createTextNode(st.s)); b.addEventListener('click', function () { if (n < cur || (n <= top_ && check(cur))) go(n); }); li.appendChild(b); $('rail').appendChild(li);
    });
  }
  function vis() { S.forEach(function (st) { st.f.forEach(function (f) { boxes[f.k].hidden = !shown(f); }); }); }
  function err(f, m) { var b = boxes[f.k]; b.classList.add('bad'); b.querySelector('.er').textContent = m; [].forEach.call(b.querySelectorAll('input,select,textarea'), function (x) { x.setAttribute('aria-invalid', 'true'); }); return false; }
  function ok(f) { var b = boxes[f.k]; b.classList.remove('bad'); [].forEach.call(b.querySelectorAll('[aria-invalid]'), function (x) { x.removeAttribute('aria-invalid'); }); return true; }
  function test(f) {
    if (!shown(f)) return ok(f);
    if (f.t === 'file') { var l = [].slice.call(files.files || []); if (l.length > 5) return err(f, 'Choose up to 5 files.'); if (l.some(function (x) { return x.size > 4194304; })) return err(f, 'Each file needs to be 4 MB or smaller. For bigger ones, share a link below.'); if (l.some(function (x) { return !/^(image\/(png|jpeg|webp|gif)|application\/pdf)$/.test(x.type); })) return err(f, 'Use PNG, JPG, WebP, GIF or PDF files.'); return ok(f); }
    var v = String(A[f.k] || '').trim();
    if (f.req && !v) return err(f, f.o ? 'Choose one to continue.' : 'This one’s needed. “Not sure” is fine.'.replace('“Not sure” is fine.', /name|email|phone/.test(f.k) ? '' : '“Not sure yet” is fine.').trim());
    if (v && f.t === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return err(f, 'Enter a valid email, like name@company.com.');
    if (v && f.t === 'tel' && v.replace(/\D/g, '').length < 10) return err(f, 'Enter the full 10-digit number.');
    return ok(f);
  }
  function check(n) { var bad = S[n].f.filter(function (f) { return !test(f); }); if (bad.length) { var t = boxes[bad[0].k]; t.querySelector('input,select,textarea').focus({ preventScroll: true }); t.scrollIntoView({ block: 'center' }); } return !bad.length; }
  function go(n, quiet) {
    cur = n; top_ = Math.max(top_, n); S.forEach(function (_, i) { $('s' + i).hidden = i !== n; });
    [].forEach.call($('rail').querySelectorAll('button'), function (b, i) { b.className = i === n ? 'now' : i <= top_ && i !== n ? 'did' : ''; b.disabled = i > top_; if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    $('pt').textContent = 'Step ' + (n + 1) + ' of ' + S.length; $('ps').textContent = S[n].s; $('pb').style.width = (n + 1) / S.length * 100 + '%';
    $('back').hidden = !n; $('next').textContent = n === S.length - 1 ? 'Get My Checklist' : 'Continue'; $('ferr').hidden = true; save();
    if (!quiet) { window.scrollTo({ top: $('bar').offsetTop, behavior: 'auto' }); $('s' + n).querySelector('h2').focus({ preventScroll: true }); }
  }
  function read(f) { return new Promise(function (y, n) { var r = new FileReader(); r.onload = function () { y({ type: f.type, data: r.result }); }; r.onerror = n; r.readAsDataURL(f); }); }
  try { var old = JSON.parse(localStorage.getItem(KEY) || 'null'); if (old && Date.now() - old.d < 30 * 864e5) { A = old.a || {}; top_ = Math.min(old.t || 0, S.length - 1); cur = Math.min(old.c || 0, top_); if (Object.keys(A).length) $('wb').hidden = false; } } catch (e) {}
  build(); vis(); go(cur, true);
  $('over').addEventListener('click', function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); });
  $('back').addEventListener('click', function () { go(cur - 1); });
  $('f').addEventListener('submit', function (e) {
    e.preventDefault(); if (!check(cur)) return; if (cur < S.length - 1) return go(cur + 1);
    for (var i = 0; i < S.length; i++) if (S[i].f.some(function (f) { return !test(f); })) { go(i); check(i); return; }
    var n = $('next'); n.disabled = true; n.textContent = 'Sending...'; $('ferr').hidden = true;
    Promise.all([].slice.call(files.files || []).map(read)).then(function (fl) { return post({ action: 'submit', answers: A, files: fl, sms_customer_care: $('care').checked, hp: $('hp').value }); })
      .then(function (d) { if (!d.token) throw new Error(''); token = d.token; try { localStorage.removeItem(KEY); history.replaceState(null, '', location.pathname + '?c=' + token); } catch (x) {} return post({ action: 'view', token: token }).then(function (v) { showList(v); window.scrollTo(0, 0); $('h1').focus(); }); })
      .catch(function (x) { n.disabled = false; n.textContent = 'Get My Checklist'; $('ferr').textContent = (x.message || 'It didn’t send. Your answers are saved on this device, so try again.') + ' If you’re stuck, call or text 702-710-8030.'; $('ferr').hidden = false; });
  });
})();
