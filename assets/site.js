{
  // Company WhatsApp number: digits only, with country code, e.g. "9715XXXXXXXX".
  const WHATSAPP = "";

  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  document.documentElement.classList.add('js');
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  // mobile menu
  const menu = $('#menu'), links = $('#links');
  menu.addEventListener('click', () => { const o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); menu.setAttribute('aria-expanded', false); } });

  // WhatsApp links
  if (WHATSAPP) for (const a of $$('[data-wa]')) { a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello Pro-Forward, I would like to discuss an installation project.')}`; a.target = '_blank'; a.rel = 'noopener'; }

  // marquee
  const mt = $('#mtrack');
  if (mt) { const items = mt.innerHTML; mt.innerHTML = items.repeat(4); }

  // contact form (preview: not connected to an inbox)
  const form = $('#form');
  if (form) {
    const msg = $('#fmsg');
    const pre = new URLSearchParams(location.search).get('service');
    if (pre) for (const o of $('#f-service').options) if (o.value === pre) o.selected = true;
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      for (const el of $$('[required]', form)) {
        const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
        el.classList.toggle('err', bad); el.setAttribute('aria-invalid', bad); if (bad) ok = false;
      }
      msg.classList.remove('on'); void msg.offsetWidth; msg.classList.add('on');
      msg.textContent = ok ? 'Thank you. This form is not yet connected to an inbox. Once it is, your enquiry will go straight to the Pro-Forward team.' : 'Please complete the highlighted fields.';
    });
    form.addEventListener('input', e => { if (e.target.classList.contains('err') && e.target.value.trim()) e.target.classList.remove('err'); });
  }

  // project filters
  const chips = $$('.chip');
  for (const c of chips) c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', x === c));
    const f = c.dataset.f;
    for (const p of $$('.pcard')) p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f);
  });

  // scroll: progress bar, header, back to top
  const prog = $('#prog'), hdr = $('#hdr'), totop = $('#totop');
  const onScroll = () => { const y = scrollY, h = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`; hdr.classList.toggle('sc', y > 10); totop.classList.toggle('on', y > 700); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // reveal on scroll
  const targets = $$('.rv, .track');
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => reveal.observe(el));
  } else targets.forEach(el => el.classList.add('in'));

  // isometric scene on the home page, assembled piece by piece
  const s = $('#scene');
  if (s) {
    const K = 0.866, U = 20;
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    const pt = (x, y, z) => { const X = (x - y) * K * U, Y = (x + y) * 0.5 * U - z * U; minX = Math.min(minX, X); maxX = Math.max(maxX, X); minY = Math.min(minY, Y); maxY = Math.max(maxY, Y); return [X, Y]; };
    const P = (x, y, z) => pt(x, y, z).map(v => v.toFixed(1)).join(',');
    const poly = (pts, f, extra = '') => `<polygon points="${pts.map(p => P(...p)).join(' ')}" fill="${f}" ${extra}/>`;
    const box = (x, y, z, w, d, h, c, extra = '') => { const t = z + h, X = x + w, Y = y + d; return poly([[x, Y, z], [X, Y, z], [X, Y, t], [x, Y, t]], c[1], extra) + poly([[X, y, z], [X, Y, z], [X, Y, t], [X, y, t]], c[2], extra) + poly([[x, y, t], [X, y, t], [X, Y, t], [x, Y, t]], c[0], extra); };
    const line = (a, b, st, extra = '') => { const [x1, y1] = pt(...a), [x2, y2] = pt(...b); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${st}" ${extra}/>`; };
    const WH = ['var(--t1)', 'var(--t2)', 'var(--t3)'], BK = ['var(--k1)', 'var(--k2)', 'var(--k3)'], SC = ['var(--s1)', 'var(--s2)', 'var(--s3)'], OR = ['#F7B042', '#EE7A26', '#D84E1C'], FL = ['var(--f1)', 'var(--f2)', 'var(--f3)'];
    const parts = [];
    const add = (svg, d) => parts.push(`<g class="pc" style="--d:${d}s">${svg}</g>`);
    const chair = (x, y, back) => back === 'n' ? box(x, y, 0.95, 0.95, 0.14, 1.1, BK) + box(x + 0.38, y + 0.4, 0, 0.18, 0.18, 0.85, BK) + box(x, y + 0.1, 0.85, 0.95, 0.85, 0.15, BK) : box(x + 0.38, y + 0.3, 0, 0.18, 0.18, 0.85, BK) + box(x, y, 0.85, 0.95, 0.85, 0.15, BK) + box(x, y + 0.85, 0.95, 0.95, 0.14, 1.1, BK);
    let g = box(0, 0, -0.4, 19, 11, 0.4, FL);
    for (let i = 1; i < 19; i++) g += line([i, 0, 0], [i, 11, 0], 'var(--grid)', 'stroke-width="1"');
    for (let j = 1; j < 11; j++) g += line([0, j, 0], [19, j, 0], 'var(--grid)', 'stroke-width="1"');
    add(g, 0.1);
    add(poly([[1.5, 2.6, 0], [11.5, 2.6, 0], [11.5, 6.8, 0], [1.5, 6.8, 0]], 'none', 'class="guide" stroke="#EE7A26" stroke-width="2" stroke-dasharray="7 5"'), 0.35);
    g = ''; for (let i = 0; i < 4; i++) { g += box(1 + i * 1.5, 0.3, 0, 1.45, 1, 2.3, WH); g += line([1.75 + i * 1.5, 1.3, 0.3], [1.75 + i * 1.5, 1.3, 2.1], 'var(--t3)', 'stroke-width="1.5"'); }
    add(g, 0.5);
    add(box(14, 0.6, 0, 3.4, 3, 0.25, BK) + box(14, 0.6, 0.25, 3.4, 3, 4.2, OR) + poly([[14.5, 3.6, 0.5], [16.9, 3.6, 0.5], [16.9, 3.6, 4.0], [14.5, 3.6, 4.0]], 'rgba(255,255,255,.42)', 'stroke="#fff" stroke-opacity=".7" stroke-width="1.5"') + line([15.7, 3.6, 0.5], [15.7, 3.6, 4.0], 'rgba(255,255,255,.8)', 'stroke-width="1.5"') + box(14, 0.6, 4.45, 3.4, 3, 0.2, BK), 0.65);
    g = ''; for (const x of [3, 6, 9]) g += chair(x, 1.75, 'n');
    add(g, 1.5);
    g = ''; for (const x of [2, 5, 8, 11]) g += box(x - 0.08, 3.15, 0, 0.16, 3.0, 1.5, BK);
    add(g + box(2, 4.55, 1.15, 9, 0.2, 0.18, BK), 0.8);
    g = ''; for (const x of [2, 5, 8]) g += box(x, 3, 1.5, 3, 1.6, 0.12, WH);
    add(g, 0.95);
    g = ''; for (const x of [2, 5, 8]) g += box(x + 1.4, 3.95, 1.62, 0.18, 0.18, 0.35, BK) + box(x + 1.0, 4.1, 1.85, 1.0, 0.08, 0.65, BK);
    for (const x of [2, 5, 8]) g += box(x + 0.05, 4.6, 1.62, 2.9, 0.1, 0.9, SC);
    add(g, 1.25);
    add(box(2, 4.7, 1.5, 3, 1.6, 0.12, WH) + box(5, 4.7, 1.5, 3, 1.6, 0.12, WH), 1.1);
    g = ''; for (const x of [2, 5]) g += box(x + 1.4, 4.95, 1.62, 0.18, 0.18, 0.35, BK) + box(x + 1.0, 4.85, 1.85, 1.0, 0.08, 0.65, BK);
    add(g, 1.4);
    g = ''; for (const [x, y] of [[8, 6.3], [11, 6.3], [11, 4.7]]) g += line([x, y, 1.5], [x, y, 2.9], '#EE7A26', 'class="guide" stroke-width="1.8" stroke-dasharray="4 4"');
    add(g + poly([[8, 4.7, 1.5], [11, 4.7, 1.5], [11, 6.3, 1.5], [8, 6.3, 1.5]], 'none', 'class="guide" stroke="#EE7A26" stroke-width="2" stroke-dasharray="4 4"'), 1.6);
    add(`<g id="drop">${box(8, 4.7, 2.9, 3, 1.6, 0.12, WH, 'stroke="#EE7A26" stroke-width="1.5"')}</g>`, 1.75);
    g = ''; for (const x of [3, 6]) g += chair(x, 6.75, 's');
    add(g + box(12.6, 7.2, 0, 1.2, 2.4, 1.5, WH) + box(12.6, 7.2, 1.5, 1.2, 2.4, 0.06, BK), 1.55);
    const chev = (x, y, h, c) => poly([[x, y, 0], [x + h * 0.85, y, h / 2], [x, y, h]], c);
    add(chev(15.3, 7.5, 2.4, '#D84E1C') + chev(14.7, 7.5, 2.4, '#EE7A26') + chev(14.1, 7.5, 2.4, '#F7B042'), 1.9);
    s.innerHTML = parts.join('');
    const pad = 14;
    s.setAttribute('viewBox', `${(minX - pad).toFixed(0)} ${(minY - pad - 30).toFixed(0)} ${(maxX - minX + pad * 2).toFixed(0)} ${(maxY - minY + pad * 2 + 30).toFixed(0)}`);
  }

  // start the opening sequence (hero lines, scene, page title mark)
  const first = $('.hero, .phero');
  if (first) requestAnimationFrame(() => requestAnimationFrame(() => { first.classList.add('go'); $$('.rv', first).forEach(el => el.classList.add('in')); }));
}
