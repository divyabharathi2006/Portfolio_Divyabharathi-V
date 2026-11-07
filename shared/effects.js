/* Shared effects engine. Selector-driven: no per-element markup needed.
   Effects: scroll progress, scroll reveal (staggered), count-up numbers, text scramble,
   typewriter, magnetic buttons, 3D tilt, click ripple, cursor spotlight, mouse + scroll
   parallax, marquee, glitch hover, nav hide-on-scroll, dynamic content re-scan. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const cs = getComputedStyle(root);
  const accent = (cs.getPropertyValue('--red') || cs.getPropertyValue('--blue') || '#ff4a3d').trim();
  root.style.setProperty('--fx-accent', accent);
  root.style.setProperty('--fx-glow', `color-mix(in srgb, ${accent} 20%, transparent)`);
  root.classList.add('fx');

  const SEL = {
    reveal: 'section h2,.lead,.sub,.eyebrow,.stats>div,.list div,.grid>*,.card,.flag,.contact>*,.fgrid>div,.side article,.about>*,.mini>div,.nums>div,.hero .mono,.hero h1,.hero .name,.hero .hi,.btns,.hero .b,.quote,.filters,.legal,footer h2,footer .b',
    count: '.stats b,.nums b,.mini b',
    scramble: '.eyebrow,.card .k,.hero .mono:not(.role),.tag.mono',
    type: '.role',
    magnet: '.btn,.b,.cta-top,.mail,.go',
    ripple: 'button,.btn,.b,.mail,.go,.cta-top',
    tilt: '.card,.photo,.flag',
    glitch: '.name',
  };
  const GLYPHS = '!<>-_\\/[]{}=+*^?#01';
  const ease = t => 1 - Math.pow(1 - t, 3);
  const hoverOK = matchMedia('(hover: hover)').matches;

  /* ---------- Scroll progress bar + spotlight + marquee scaffolding ---------- */
  const bar = Object.assign(document.createElement('div'), { className: 'fx-bar' });
  const glow = Object.assign(document.createElement('div'), { className: 'fx-glow' });
  document.body.append(bar, glow);

  const meta = document.querySelector('meta[name="fx-marquee"]');
  if (meta) {
    const anchor = document.querySelector(meta.dataset.after);
    if (anchor) {
      const items = meta.content.split('|').map(t => `<span>${t}</span>`).join('');
      const m = Object.assign(document.createElement('div'), { className: 'fx-marquee' });
      m.setAttribute('aria-hidden', 'true');
      m.innerHTML = `<div class="t">${items}${items}</div>`;
      anchor.insertAdjacentElement('afterend', m);
    }
  }

  /* ---------- Per-element effects ---------- */
  function countUp(el) {
    const txt = el.textContent.trim();
    const m = txt.match(/^(\D*)(\d+)(.*)$/);
    if (!m || txt.length > 9) return;
    const [, pre, num, post] = m, end = +num, pad = num.length, t0 = performance.now(), dur = 1400;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = pre + String(Math.round(end * ease(p))).padStart(pad, '0') + post;
      if (p < 1) requestAnimationFrame(tick); else el.textContent = txt;
    };
    requestAnimationFrame(tick);
  }

  function textNodes(el) {
    const out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (w.currentNode.nodeValue.trim()) out.push([w.currentNode, w.currentNode.nodeValue]);
    return out;
  }

  function scramble(el) {
    const nodes = textNodes(el); let f = 0;
    const t = setInterval(() => {
      f++;
      nodes.forEach(([n, s]) => {
        n.nodeValue = [...s].map((c, i) => c === ' ' || i < (f * s.length) / 18 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join('');
      });
      if (f >= 18) { clearInterval(t); nodes.forEach(([n, s]) => (n.nodeValue = s)); }
    }, 35);
  }

  function typewrite(el) {
    const nodes = textNodes(el); nodes.forEach(([n]) => (n.nodeValue = ''));
    el.classList.add('fx-caret');
    let ni = 0, ci = 0;
    const t = setInterval(() => {
      if (ni >= nodes.length) { clearInterval(t); setTimeout(() => el.classList.remove('fx-caret'), 1500); return; }
      const [n, s] = nodes[ni]; n.nodeValue = s.slice(0, ++ci);
      if (ci >= s.length) { ni++; ci = 0; }
    }, 38);
  }

  const mags = [];
  function tilt(el) {
    const max = el.classList.contains('flag') ? 2 : 8;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transition = 'transform .1s, border-color .2s';
      el.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) scale(1.015)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .7s var(--e), border-color .2s';
      el.style.transform = '';
    });
  }

  function ripple(el) {
    el.classList.add('fx-rip');
    el.addEventListener('pointerdown', e => {
      const r = el.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2;
      const d = Object.assign(document.createElement('span'), { className: 'rp' });
      Object.assign(d.style, { width: s + 'px', height: s + 'px', left: e.clientX - r.left + 'px', top: e.clientY - r.top + 'px' });
      el.appendChild(d); setTimeout(() => d.remove(), 650);
    });
  }

  /* ---------- Reveal observer ---------- */
  const io = new IntersectionObserver(entries => {
    let n = 0;
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; io.unobserve(el);
      el.style.transitionDelay = n++ * 80 + 'ms';
      el.classList.add('fx-in');
      onIn(el);
      // once finished, drop the reveal classes so hover transitions on the element return to normal
      setTimeout(() => { el.classList.remove('fx-r', 'fx-in'); el.style.transitionDelay = ''; }, 1400 + n * 80);
    });
  }, { threshold: .12 });

  function onIn(el) {
    if (el.matches(SEL.count)) countUp(el);
    if (el.matches(SEL.scramble)) scramble(el);
    if (el.matches(SEL.type)) typewrite(el);
  }

  const SWARM = !!document.querySelector('meta[name="swarm"]');
  function scan() {
    if (!SWARM) $(SEL.reveal).forEach(el => { if (el.__fxr) return; el.__fxr = 1; el.classList.add('fx-r'); io.observe(el); });
    // children that are not in the reveal list but need on-view effects (e.g. stat numbers, role line)
    if (!SWARM) $(SEL.count + ',' + SEL.type + ',' + SEL.scramble).forEach(el => { if (el.__fxr) return; el.__fxr = 1; io.observe(el); });
    $(SEL.magnet).forEach(el => { if (el.__fxm || !hoverOK) return; el.__fxm = 1; el.classList.add('fx-mag'); mags.push(el); });
    $(SEL.ripple).forEach(el => { if (!el.__fxp) { el.__fxp = 1; ripple(el); } });
    if (hoverOK) $(SEL.tilt).forEach(el => { if (!el.__fxt) { el.__fxt = 1; tilt(el); } });
    $(SEL.glitch).forEach(el => { el.classList.add('fx-glitch'); el.dataset.text = el.textContent; });
  }
  scan();
  let pending = 0;
  new MutationObserver(() => { if (!pending) pending = requestAnimationFrame(() => { pending = 0; scan(); }); })
    .observe(document.body, { childList: true, subtree: true });

  /* ---------- Pointer, scroll, parallax loop ---------- */
  const nav = document.querySelector('body > nav') || document.querySelector('body > header:not(.hero)');
  if (nav) nav.classList.add('fx-nav');
  const knot = $('.knot')[0], word = $('.bg-word')[0], photo = $('.photo')[0];
  let mx = 0, my = 0, tx = 0, ty = 0, px = innerWidth / 2, py = innerHeight / 2, gx = px, gy = py, lastY = scrollY;

  addEventListener('pointermove', e => {
    px = e.clientX; py = e.clientY;
    tx = px / innerWidth * 2 - 1; ty = py / innerHeight * 2 - 1;
    for (const m of mags) {
      const r = m.getBoundingClientRect(), dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < Math.max(r.width, r.height) * .9 + 40;
      m.style.transform = near ? `translate(${dx * .25}px,${dy * .35}px)` : '';
    }
  }, { passive: true });

  addEventListener('scroll', () => {
    const y = scrollY;
    if (nav) nav.classList.toggle('fx-hide', y > 240 && y > lastY);
    lastY = y;
  }, { passive: true });

  (function loop() {
    mx += (tx - mx) * .06; my += (ty - my) * .06;
    gx += (px - gx) * .12; gy += (py - gy) * .12;
    glow.style.transform = `translate(${gx}px,${gy}px)`;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    bar.style.scale = `${max > 0 ? y / max : 0} 1`;
    if (knot) knot.style.translate = `${mx * 22}px ${my * 18 - y * .08}px`;
    if (word) word.style.translate = `0 ${y * .25}px`;
    if (photo) photo.style.translate = `${mx * -12}px ${my * -12}px`;
    requestAnimationFrame(loop);
  })();
})();
