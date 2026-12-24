// Service pages: the moving parts they share with the homepage (iris, reviews, photo viewer, focus-frame pointer) and the same inquiry form.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, LIVE = /(^|\.)nokaphotography\.com$/.test(location.hostname);

  // dated notes, such as the 2027 pricing one, remove themselves
  $$('[data-until]').forEach(n => { if (new Date() >= new Date(n.dataset.until + 'T00:00:00')) n.remove(); });

  // the little iris in the header, and photographs that open like one
  { let d = 'M22 0A22 22 0 1 1-22 0A22 22 0 1 1 22 0'; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, b = a + 1.15; d += `M${19 * Math.cos(a)} ${19 * Math.sin(a)}L${22 * Math.cos(b)} ${22 * Math.sin(b)}`; } $('.toy path').setAttribute('d', d); }
  const blades = (x, y, r, turn = 0) => `polygon(${[...Array(8)].map((_, k) => { const a = k * Math.PI / 4 + turn; return `${x + r * Math.cos(a)}px ${y + r * Math.sin(a)}px`; })})`;
  const openUp = el => { const w = el.clientWidth, h = el.clientHeight, R = Math.hypot(w, h) / 2 / Math.cos(Math.PI / 8) + 2; el.animate([{ clipPath: blades(w / 2, h / 2, Math.min(w, h) * .12, 1.2) }, { clipPath: blades(w / 2, h / 2, R) }], { duration: 850, easing: 'cubic-bezier(.3,.1,.2,1)' }); };
  if (!calm) {
    openUp($('.open picture'));
    const io = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); openUp(e.target); } }), { threshold: .2 });
    $$('.work button').forEach(b => io.observe(b));
  }

  // the header takes the colour of the inquiry section while it is over it
  const bar = $('.bar'), send = $('.send');
  const tint = () => { const r = send.getBoundingClientRect(), on = r.top < 40 && r.bottom > 40; bar.classList.add('past'); bar.style.setProperty('--bb', on ? 'var(--pg)' : '#fff'); bar.style.setProperty('--bc', on ? 'var(--on)' : '#000'); };
  addEventListener('scroll', tint, { passive: true }); tint();

  // reviews: swipe, or press a name
  const said = $('.said'), who = $('.who');
  $$('li', said).forEach((li, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = $('footer', li).textContent; b.onclick = () => said.scrollTo({ left: i * said.clientWidth, behavior: calm ? 'auto' : 'smooth' }); who.append(b); });
  const mark = () => [...who.children].forEach((b, i) => b.setAttribute('aria-current', i === Math.round(said.scrollLeft / said.clientWidth)));
  said.addEventListener('scroll', mark, { passive: true }); mark();

  // photo viewer
  const v = document.createElement('dialog'), shots = $$('.work button'); let from; v.className = 'viewer'; v.setAttribute('aria-label', $('h1').textContent);
  v.innerHTML = '<header><p></p><button type="button" data-x>Close</button></header><ul tabindex="0"></ul><footer><span><button type="button" data-d="-1">Previous</button> <button type="button" data-d="1">Next</button></span><a href="#inquire"></a></footer>';
  $('p', v).textContent = $('#h-g').textContent; $('a', v).textContent = $('.open .solid').textContent; document.body.append(v);
  const list = $('ul', v);
  list.append(...shots.map(b => { const li = document.createElement('li'), i = $('img', b).cloneNode(); li.style.aspectRatio = i.getAttribute('width') + '/' + i.getAttribute('height'); i.style.objectPosition = ''; if (i.srcset) i.sizes = '(max-width:700px) 100vw, 60vh'; li.append(i); return li; }));
  const step = d => list.scrollBy({ left: d * (list.children[0].offsetWidth + 20), behavior: calm ? 'auto' : 'smooth' });
  shots.forEach((b, n) => b.addEventListener('click', () => { from = b; v.showModal(); const at = list.children[n]; list.scrollTo({ left: at.offsetLeft - (list.clientWidth - at.offsetWidth) / 2 * (n > 0), behavior: 'instant' }); }));
  v.addEventListener('click', e => { if (e.target.closest('[data-x],a')) v.close(); const d = e.target.closest('[data-d]'); if (d) step(+d.dataset.d); });
  v.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } });
  v.addEventListener('close', () => from?.focus({ preventScroll: true }));

  // inquiry form: the same Netlify form as the homepage
  document.addEventListener('click', e => { const a = e.target.closest('[data-session]'); if (a) $('#f-session').value = a.dataset.session; });
  const form = $('#inquiryForm'), out = $('#formStatus');
  const RULES = { name: 'Add your name.', email: 'Add an email like name@example.com.', phone: 'Add a phone number with area code.', session: 'Pick the closest one, or "Not sure yet".', message: 'Tell me a little about your idea.' };
  const check = n => {
    const el = form.elements[n], ok = !!el.value.trim() && el.checkValidity() && (n !== 'phone' || el.value.replace(/\D/g, '').length >= 10);
    el.setAttribute('aria-invalid', !ok); $('.field__err', el.closest('.field')).textContent = ok ? '' : RULES[n]; return ok;
  };
  form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = Object.keys(RULES).filter(n => !check(n));
    if (bad.length) return form.elements[bad[0]].focus();
    if (!LIVE) { out.textContent = 'This is a preview, so nothing was sent. On the live site this goes straight to Zach.'; return; }
    const body = new URLSearchParams(new FormData(form));
    try {
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      if (!r.ok) throw 0;
      form.reset(); out.textContent = 'Sent. I’ll be in touch soon.';
    } catch { location.href = 'mailto:nokaphotographyllc@gmail.com?subject=Session%20inquiry&body=' + encodeURIComponent([...body].filter(([k, v]) => v && !/form-name|subject|website/.test(k)).map(p => p.join(': ')).join('\n')); }
  });

  // the autofocus frame: follows the pointer, locks red onto whatever can be pressed
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calm) {
    const c = document.createElement('div'); c.className = 'cur'; c.innerHTML = '<i></i><i></i><i></i><i></i>'; document.body.append(c);
    const I = [...c.children]; let mx = 0, my = 0, el = null, now = null, goal, raf = 0, last = 0;
    const run = t => { const dt = Math.min(50, t - last || 16); last = t; let far = 0; now = now.map((v, i) => { const d = goal[i] - v; far = Math.max(far, Math.abs(d)); return Math.abs(d) < .1 ? goal[i] : v + d * (1 - Math.exp(-dt / 55)); });
      const [l, t0, r, b] = now; [[l, t0], [r - 13, t0], [r - 13, b - 13], [l, b - 13]].forEach(([x, y], i) => { I[i].style.left = x + 'px'; I[i].style.top = y + 'px'; }); raf = far < .1 ? 0 : requestAnimationFrame(run); };
    const aim = () => { const k = el?.isConnected && el.getBoundingClientRect(); c.classList.toggle('lock', !!k); const p = el?.matches('.work button') ? -22 : 7;
      goal = k ? [k.left - p, k.top - p, k.right + p, k.bottom + p] : [mx - 24, my - 24, mx + 24, my + 24]; now ??= [...goal]; if (!raf) { last = 0; raf = requestAnimationFrame(run); } };
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; el = e.target.closest?.('a,button'); c.classList.toggle('on', !e.target.closest?.('.form,.viewer')); aim(); });
    addEventListener('scroll', () => { if (now) { el = document.elementFromPoint(mx, my)?.closest('a,button'); aim(); } }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => c.classList.remove('on'));
  }
})();
