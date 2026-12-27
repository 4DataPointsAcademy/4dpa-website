{
  // Opening film: plays once, then holds on the morning with a gentle loop
  const film = document.getElementById('film');
  if (film) {
    const v = film.querySelector('video'), pz = document.getElementById('pz');
    const LOOP = 17.2917;
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches || matchMedia('(min-width:861px)').matches || navigator.connection?.saveData;
    let held = false, inView = true;
    const settle = () => {};
    if (still) { v.preload = 'none'; v.poster = 'assets/film/morning.jpg'; film.classList.add('still'); }
    else {
      v.addEventListener('playing', () => { pz.textContent = 'Pause film'; });
      v.addEventListener('pause', () => { if (!v.ended) pz.textContent = 'Play film'; });
      v.addEventListener('ended', () => { v.currentTime = LOOP; if (!held) v.play().catch(settle); });
      v.addEventListener('error', settle, true);
      // If the browser paused the film on its own, pick it back up
      setInterval(() => { if (v.paused && !held && inView && !document.hidden) v.play().catch(settle); }, 2500);
      pz.onclick = () => { held = !v.paused; held ? v.pause() : v.play().catch(settle); };
      document.getElementById('rp').onclick = () => { held = false; v.currentTime = 0; v.play().catch(settle); };
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (held) return; e.isIntersecting ? v.play().catch(settle) : v.pause(); }, { threshold: .15 }).observe(v);
    }
  }
  // Words light up as the line moves up the screen
  const lit = document.querySelector('.lit');
  if (lit && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const words = [...lit.querySelectorAll('span')];
    const draw = () => {
      const r = lit.getBoundingClientRect(), h = innerHeight;
      const p = (h * .88 - r.top) / (h * .5 + r.height * .35);
      words.forEach((w, i) => w.classList.toggle('on', p * words.length > i));
    };
    addEventListener('scroll', draw, { passive: true });
    addEventListener('resize', draw);
    draw();
  }
  // Choose a format, see the stores that carry it
  document.querySelectorAll('[data-pick]').forEach(k => {
    const show = () => { const f = k.querySelector('input:checked').value; k.querySelectorAll('li').forEach(li => { li.hidden = !li.dataset.f.split(' ').includes(f); }); };
    k.addEventListener('change', show); show();
  });
  const buy = document.getElementById('buy');
  if (buy?.showModal) {
    document.querySelectorAll('[data-buy]').forEach(a => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); buy.showModal(); }));
    buy.addEventListener('click', e => { if (e.target === buy) buy.close(); });
  }
  // Phone menu
  const mn = document.querySelector('.mn'), nv = document.getElementById('nav');
  if (mn) {
    const set = o => { nv.classList.toggle('open', o); mn.setAttribute('aria-expanded', o); mn.textContent = o ? 'Close' : 'Menu'; };
    mn.onclick = () => set(!nv.classList.contains('open'));
    addEventListener('keydown', e => { if (e.key === 'Escape' && nv.classList.contains('open')) { set(false); mn.focus(); } });
    document.addEventListener('click', e => { if (!e.target.closest('.hd')) set(false); });
  }
  // Forms: check the fields, then send them to Edith's account. Each form has its own address.
  const HOOK = 'https://services.leadconnectorhq.com/hooks/XQBKp0jpczp8IMWWAH62/webhook-trigger/';
  const FLOWS = {
    'book-readers': 'd4754e80-ba93-5037-8d4e-744e207db815',
    events: 'd4e2d250-d396-5278-a638-5a84b4a380fb',
    speaking: 'f7e5f901-138f-5bb9-a2d9-83210453e8ba',
    media: 'a9b9fb0b-93d0-5013-af62-156af6d51c43',
    'reader-note': 'a65efed1-7fa7-5a85-bcc0-e53257dbd1e0',
    general: 'ef99a09f-59a6-5a3b-a61c-2a712b5b5762'
  };
  const NAMES = { first: 'name', org: 'organization', how: 'format', fee: 'budget', msg: 'message', out: 'outlet', due: 'deadline' };
  const NOTES = { 'book-readers': 'Watch your inbox for a welcome email.', events: 'We’ll email you when there’s a date near you.', speaking: 'We’ll reply by email.', media: 'We’ll reply by email.', 'reader-note': 'It won’t be published or used for marketing.', general: 'We’ll reply by email.' };
  document.querySelectorAll('form[data-flow]').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault();
    if (f.dataset.busy) return;
    let first;
    f.querySelectorAll('[required]').forEach(i => {
      const er = document.getElementById(i.id + '-e');
      const bad = i.type === 'checkbox' ? !i.checked
        : i.type === 'email' ? !/^\S+@\S+\.\S+$/.test(i.value.trim()) : !i.value.trim();
      er.textContent = bad ? er.dataset.m : '';
      i.setAttribute('aria-invalid', bad);
      if (bad && !first) first = i;
    });
    if (first) return first.focus();
    const flow = f.dataset.flow, data = {};
    f.querySelectorAll('input,select,textarea').forEach(i => {
      const k = i.id.replace(/^[a-z]-/, '');
      if (k === 'for' || i.closest('[data-when][hidden]')) return;
      data[NAMES[k] || k] = i.type === 'checkbox' ? (i.checked ? 'Yes' : 'No')
        : i.tagName === 'SELECT' ? (i.value ? i.selectedOptions[0].textContent : 'Not given') : i.value.trim() || 'Not given';
    });
    data.page = location.pathname; data.submittedAt = new Date().toLocaleString('en-US', { timeZone: 'America/Chicago', dateStyle: 'medium', timeStyle: 'short' }) + ' Central';
    const btn = f.querySelector('button[type=submit]'), label = btn.textContent;
    f.querySelector('.fail')?.remove();
    f.dataset.busy = 1; btn.disabled = true; btn.textContent = 'Sending…';
    try {
      const stop = new AbortController(), t = setTimeout(() => stop.abort(), 15000);
      const res = await fetch(HOOK + FLOWS[flow], { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: stop.signal });
      clearTimeout(t);
      if (!res.ok) throw new Error(res.status);
    } catch {
      delete f.dataset.busy; btn.disabled = false; btn.textContent = label;
      const no = document.createElement('p');
      no.className = 'er fail'; no.setAttribute('role', 'alert');
      no.append('That didn’t go through. Please try again, or email ');
      const m = document.createElement('a'); m.href = 'mailto:info@edithperlin.com'; m.textContent = 'info@edithperlin.com';
      no.append(m, '.'); btn.after(no);
      return;
    }
    const ok = document.createElement('p');
    ok.className = 'ok'; ok.tabIndex = -1; ok.setAttribute('role', 'status');
    const b = document.createElement('b'); b.textContent = f.dataset.thanks || 'Thank you.';
    if (f.id === 'contact') {
      ok.classList.add('sent');
      ok.innerHTML = '<span class="env" aria-hidden="true" style="display:block"><span class="bk0"></span><span class="ltr"></span><span class="fr"></span><span class="fl0"></span></span>';
      const m = document.createElement('span'); m.className = 'msg'; m.style.display = 'block';
      m.append(b, NOTES[flow]); ok.append(m);
    } else ok.append(b, NOTES[flow]);
    f.replaceWith(ok); ok.focus();
  }));
  // Contact form: the reason chosen decides which workflow it goes to
  const why = document.getElementById('c-for');
  if (why) {
    const f = why.form, set = () => {
      f.dataset.flow = why.value === 'media' ? 'media' : why.value === 'reader' ? 'reader-note' : 'general';
      f.querySelectorAll('[data-when]').forEach(e => { e.hidden = e.dataset.when !== why.value; });
    };
    const q = new URLSearchParams(location.search).get('for');
    if (q && why.querySelector('option[value="' + CSS.escape(q) + '"]')) why.value = q;
    why.addEventListener('change', set); set();
  }
  // Scroll scenes: each one gets --p, a number from 0 to 1, and the CSS does the rest
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = n => Math.min(1, Math.max(0, n));
  const root = document.documentElement, hd = document.querySelector('.hd');
  const scenes = [...document.querySelectorAll('[data-p]')].map(el => ({ el, kind: el.dataset.p, steps: [...el.querySelectorAll('.steps p')] }));
  const books = [...document.querySelectorAll('[data-book]')].map(el => ({ el, b: el.firstElementChild, mx: 0, my: 0, spin: 0 }));
  let was = scrollY;
  const place = k => {
    const r = k.el.getBoundingClientRect(), h = innerHeight;
    if (r.bottom < -h || r.top > 2 * h) return;
    const s = clamp((h - r.top) / (h + r.height));
    k.b.style.setProperty('--ry', (k.el.classList.contains('drag') ? -28 + s * 10 + k.spin : -56 + s * 66 + k.spin) + k.mx * 16 + 'deg');
    k.b.style.setProperty('--rx', 5 - k.my * 9 + 'deg');
  };
  const scene = () => {
    const h = innerHeight, y = scrollY;
    root.style.setProperty('--read', clamp(y / Math.max(1, root.scrollHeight - h)).toFixed(4));
    if (hd && Math.abs(y - was) > 6) { hd.classList.toggle('up', y > was && y > 320 && !hd.querySelector('.open')); was = y; }
    if (calm) return;
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > h + 80) continue;
      const p = clamp(s.kind === 'pin' ? -r.top / (r.height - h) : s.kind === 'read' ? (h * .62 - r.top) / r.height : (h - r.top) / (h + r.height));
      s.el.style.setProperty('--p', p.toFixed(4));
      if (s.steps.length) { const n = Math.min(s.steps.length - 1, Math.floor(p * s.steps.length * 1.02)); s.steps.forEach((e, i) => { e.classList.toggle('on', i === n); e.classList.toggle('was', i < n); }); }
    }
    books.forEach(place);
  };
  let due = 0;
  const ask = () => { if (!due) due = requestAnimationFrame(() => { due = 0; scene(); }); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', scene); scene();
  // The book follows the pointer, and on the book page you can turn it by hand
  if (!calm) books.forEach(k => {
    if (k.el.classList.contains('drag')) {
      let x0 = null, from = 0;
      k.el.addEventListener('pointerdown', e => { x0 = e.clientX; from = k.spin; k.el.classList.add('held'); k.el.setPointerCapture(e.pointerId); });
      k.el.addEventListener('pointermove', e => { if (x0 !== null) { k.spin = Math.max(-62, Math.min(82, from + (e.clientX - x0) * .45)); place(k); } });
      const end = () => { x0 = null; k.el.classList.remove('held'); };
      k.el.addEventListener('pointerup', end); k.el.addEventListener('pointercancel', end);
    } else if (matchMedia('(hover:hover)').matches) k.el.closest('section').addEventListener('pointermove', e => { k.mx = e.clientX / innerWidth - .5; k.my = e.clientY / innerHeight - .5; place(k); });
  });
}
