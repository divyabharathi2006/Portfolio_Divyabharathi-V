/* swarm.js - "Rebuilt by N agents" page-rebuild overlay.
   Scan -> agent swarm drags out blue wireframe boxes, fills each layer (typing, image placeholders,
   number flicker, red conflicts, snap guides) -> summary HUD with Continue / Replay.
   Config: window.SWARM_CONFIG = { maxAgents, maxActive, scan, camera, blue, red, colors } (set before this script). */
(() => {
  const html = document.documentElement;
  const release = () => html.classList.remove('sw-pre');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return release();

  const CFG = Object.assign({
    maxAgents: 48, maxActive: 14, scan: 2.4, camera: true, blue: '#2f6bff', red: '#ff3b3b',
    colors: ['#ffffff', '#ff7a9c', '#ffd166', '#4ecdc4', '#b388ff', '#7bed9f', '#ff9f43', '#6ea8ff'],
  }, window.SWARM_CONFIG || {});
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - Math.pow(1 - t, 3);

  const css = `
html.sw-pre body{visibility:hidden}
.sw-h{opacity:0!important}
.sw-fade{transition:opacity .45s ease!important}
.sw-blur{filter:blur(1.3px)}
.sw-ui{position:fixed;inset:0;pointer-events:none;z-index:2147483000;overflow:hidden;font:600 11px/1 system-ui,-apple-system,sans-serif;transition:opacity .5s}
.sw-ui.out{opacity:0}
.sw-trail{position:absolute;inset:0;width:100%;height:100%}
.sw-c{position:absolute;left:0;top:0;transform-origin:3px 2px;will-change:transform}
.sw-c svg{display:block;width:18px;height:18px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}
.sw-tile{position:absolute;width:28px;height:28px;margin:-14px;border-radius:8px;background:#34363e;box-shadow:0 0 0 1px rgba(255,255,255,.08);display:grid;place-items:center;transition:opacity .4s,scale .4s}
.sw-tile.off{opacity:0;scale:.4}
.sw-tile::after{content:"";width:10px;height:10px;border:2px solid #8a8d99;border-radius:3px;animation:swp 1.2s ease-in-out infinite}
@keyframes swp{50%{scale:.7;opacity:.5}}
.sw-box{position:absolute;left:0;top:0;box-sizing:border-box;border:1.5px solid var(--bc);background:color-mix(in srgb,var(--bc) 7%,transparent);transition:opacity .3s}
.sw-box.red{--bc:var(--sw-red)}
.sw-box.ph{background:rgba(130,140,160,.5)}
.sw-box i{position:absolute;width:7px;height:7px;background:#fff;border:1.5px solid var(--bc);box-sizing:border-box}
.sw-box i:nth-child(1){left:-5px;top:-5px}.sw-box i:nth-child(2){right:-5px;top:-5px}
.sw-box i:nth-child(3){left:-5px;bottom:-5px}.sw-box i:nth-child(4){right:-5px;bottom:-5px}
.sw-box em{position:absolute;left:50%;top:100%;margin-top:6px;translate:-50% 0;background:var(--bc);color:#fff;font:600 10px/1 system-ui,sans-serif;font-style:normal;padding:3px 6px;border-radius:4px;white-space:nowrap}
.sw-box.drag::before{content:"+";position:absolute;left:-4px;top:-14px;color:#fff;font:700 14px/1 monospace}
.sw-caret{position:absolute;left:0;top:0;width:2px;background:var(--sw-blue);box-shadow:0 0 6px var(--sw-blue)}
.sw-guide{position:absolute;top:0;bottom:0;width:1px;background:var(--sw-red)}
.sw-ghost{position:absolute;left:0;top:0;white-space:nowrap}
.sw-ghost.sel{background:rgba(47,107,255,.85);color:#fff!important}
.sw-hud{position:absolute;left:50%;bottom:22px;translate:-50% 0;display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;background:rgba(22,22,26,.92);backdrop-filter:blur(14px);box-shadow:0 0 0 1px rgba(255,255,255,.08),0 10px 30px rgba(0,0,0,.5);color:#fff;pointer-events:auto;white-space:nowrap}
.sw-av{display:flex;padding-right:4px}.sw-av b{width:14px;height:14px;border-radius:50%;margin-right:-4px;box-shadow:0 0 0 2px #16161a}
.sw-bar{width:90px;height:2px;background:rgba(255,255,255,.18);border-radius:2px;overflow:hidden}
.sw-bar b{display:block;height:100%;background:#2f9bff;transform-origin:0 0;scale:0 1}
.sw-hud button{all:unset;cursor:pointer;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,.12);font:inherit;color:#fff}
.sw-hud button:hover{background:rgba(255,255,255,.22)}
.sw-hud button.on{background:rgba(47,155,255,.38)}
.sw-hud button.go{background:#2f9bff}
.sw-hud button:focus-visible{outline:2px solid #6ea8ff}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  let ui, cv, ctx, hud, hudTxt, hudBar, tile, vw, vh;
  let layers = [], queue = [], active = [], agents = [], lefts = [];
  let phase = 'idle', st = 0, last = 0, speed = 1, camera = CFG.camera, built = 0, real = 0, elapsed = 0;
  let raf = 0, camT = 0, scrollCur = 0, hudT = 0, N = 0, N0 = 0;

  /* ---------- collecting layers ---------- */
  const alpha = c => {
    const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return c === 'transparent' ? 0 : 1;
    const p = m[1].split(/[ ,\/]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1;
  };
  const hasBox = cs =>
    alpha(cs.backgroundColor) > .04 || cs.backgroundImage !== 'none' ||
    (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && alpha(cs.borderTopColor) > .04) ||
    (parseFloat(cs.borderBottomWidth) > 0 && cs.borderBottomStyle !== 'none' && alpha(cs.borderBottomColor) > .04);

  function collect() {
    const SKIP = /^(script|style|link|meta|br|noscript|path|g|defs|use|circle|ellipse|rect|line|polygon|polyline|tspan|text)$/;
    const cand = [];
    document.body.querySelectorAll('*').forEach((el, idx) => {
      const tag = el.tagName.toLowerCase();
      if (SKIP.test(tag) || el.closest('.sw-ui,.fx-bar,.fx-glow')) return;
      if (el.closest('.fx-marquee') && !el.classList.contains('fx-marquee')) return;
      if (tag !== 'svg' && el.closest('svg')) return;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const r = el.getBoundingClientRect(); if (r.width < 6 || r.height < 6) return;
      let kind = null;
      if (/^(img|svg|canvas|video|picture)$/.test(tag)) kind = 'media';
      else if ([...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) kind = 'text';
      else if (hasBox(cs) || tag === 'input' || tag === 'textarea') kind = 'box';
      if (kind) cand.push({ el, kind, idx, top: r.top + scrollY, left: r.left + scrollX });
    });
    const textEls = [...new Set(cand.filter(c => c.kind === 'text').map(c => c.el))];
    const INLINE = /^(span|b|strong|em|i|small|mark|code|u|s)$/;
    const out = cand.filter(c => !(INLINE.test(c.el.tagName.toLowerCase()) && textEls.some(t => t !== c.el && t.contains(c.el))));
    const map = new Map(out.map(c => [c.el, c]));
    out.forEach(c => { let p = c.el.parentElement; while (p && !map.has(p)) p = p.parentElement; c.parent = p ? map.get(p) : null; c.done = false; });
    return out.sort((a, b) => a.top - b.top || a.idx - b.idx);
  }

  /* ---------- UI ---------- */
  function buildUI() {
    vw = innerWidth; vh = innerHeight;
    ui = document.createElement('div'); ui.className = 'sw-ui'; ui.setAttribute('aria-hidden', 'false');
    ui.style.setProperty('--sw-blue', CFG.blue); ui.style.setProperty('--sw-red', CFG.red); ui.style.setProperty('--bc', CFG.blue);
    cv = Object.assign(document.createElement('canvas'), { className: 'sw-trail' }); ui.appendChild(cv);
    tile = Object.assign(document.createElement('div'), { className: 'sw-tile' });
    tile.style.cssText = `left:${vw / 2}px;top:${vh / 2}px`; ui.appendChild(tile);
    hud = Object.assign(document.createElement('div'), { className: 'sw-hud' });
    hud.setAttribute('role', 'toolbar'); hud.setAttribute('aria-label', 'Page rebuild');
    hud.addEventListener('click', e => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'tour') { camera = !camera; renderHud(); }
      else if (a === 'speed') { speed = speed === 1 ? 2 : speed === 2 ? 4 : 1; renderHud(); }
      else if (a === 'x') skipAll();
      else if (a === 'go') cont();
      else if (a === 'replay') replay();
    });
    ui.appendChild(hud); document.body.appendChild(ui);
    sizeCanvas();
  }
  function sizeCanvas() {
    vw = innerWidth; vh = innerHeight; const d = devicePixelRatio || 1;
    cv.width = vw * d; cv.height = vh * d; ctx = cv.getContext('2d'); ctx.scale(d, d);
    ctx.lineWidth = 2; ctx.setLineDash([3, 4]); ctx.lineCap = 'round';
  }
  function renderHud() {
    const done = phase === 'done';
    const av = phase === 'build' ? `<span class="sw-av">${agents.slice(0, 5).map(a => `<b style="background:${a.c}"></b>`).join('')}</span>` : '';
    hud.innerHTML = `${av}<span class="t"></span><span class="sw-bar"><b></b></span>` + (done
      ? `<button class="go" data-a="go">Continue</button><button data-a="replay">Replay</button><button data-a="x" aria-label="Close">✕</button>`
      : `<button data-a="tour" class="${camera ? 'on' : ''}" aria-pressed="${camera}">Tour</button><button data-a="speed">${speed}x</button><button data-a="x" aria-label="Skip">✕</button>`);
    hudTxt = hud.querySelector('.t'); hudBar = hud.querySelector('.sw-bar b'); updateHud();
  }
  function updateHud() {
    if (phase === 'scan') { hudTxt.textContent = 'Scanning page…'; hudBar.style.scale = clamp(st / CFG.scan, 0, 1) + ' 1'; }
    else if (phase === 'build') { hudTxt.textContent = `${agents.length} agents · ${built} / ${layers.length} layers`; hudBar.style.scale = built / layers.length + ' 1'; }
    else { hudTxt.textContent = `Rebuilt by ${agents.length} agents in ${elapsed.toFixed(1)}s`; hudBar.style.scale = '1 1'; }
  }

  /* ---------- agents ---------- */
  function spawnAgent(initial) {
    const i = agents.length, c = CFG.colors[i % CFG.colors.length];
    const a = { i, c, x: initial ? vw / 2 + rand(-260, 260) : rand(0, vw), y: initial ? vh / 2 + rand(-180, 180) : vh + 24,
      vx: 0, vy: 0, px: 0, py: 0, rot: 0, size: 12, state: initial ? 'flock' : 'idle', wt: 0, wx: 0, wy: 0, job: null };
    a.px = a.x; a.py = a.y;
    a.el = Object.assign(document.createElement('div'), { className: 'sw-c' });
    a.el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 2l17 8-7 2-2 7z" fill="${c}" stroke="#000" stroke-opacity=".35" stroke-width="1" stroke-linejoin="round"/></svg>`;
    ui.appendChild(a.el); agents.push(a); return a;
  }
  function stepAgent(a, dt) {
    let tx = a.x, ty = a.y, k = 10;
    if (a.state === 'flock') {
      const g = a.i % 4, R = 70 + ((a.i * 37) % 90), ang = st * (.5 + .12 * g) + g * 1.57 + a.i * .35;
      tx = vw / 2 + Math.cos(ang) * R * (1 + .25 * Math.sin(st * .9 + a.i)); ty = vh / 2 + Math.sin(ang * 1.3) * R * .7; k = 22;
    } else if (a.state === 'work' && a.job?.tip) { [tx, ty] = a.job.tip; k = 150; }
    else if (a.state === 'help' && a.job?.htip) { [tx, ty] = a.job.htip; k = 90; }
    else {
      a.wt -= dt; if (a.wt <= 0) { a.wx = rand(vw * .05, vw * .95); a.wy = rand(vh * .1, vh * .85); a.wt = rand(.7, 1.8); }
      tx = a.wx; ty = a.wy;
    }
    tx = clamp(tx, 4, vw - 4); ty = clamp(ty, 4, vh - 4);
    a.px = a.x; a.py = a.y;
    const n = Math.ceil(dt / .016), h = dt / n, c = 2 * Math.sqrt(k);
    for (let s = 0; s < n; s++) {
      a.vx += (k * (tx - a.x) - c * a.vx) * h; a.vy += (k * (ty - a.y) - c * a.vy) * h;
      a.x += a.vx * h; a.y += a.vy * h;
    }
    const sp = Math.hypot(a.vx, a.vy), working = a.state === 'work' || a.state === 'help';
    const rt = working ? 0 : sp > 40 ? Math.atan2(a.vy, a.vx) * 57.3 + 135 : a.rot;
    a.rot += ((((rt - a.rot + 180) % 360) + 360) % 360 - 180) * Math.min(1, dt * 10);
    a.size = lerp(a.size, working ? 18 : 12, Math.min(1, dt * 8));
    a.el.style.transform = `translate(${a.x}px,${a.y}px) rotate(${a.rot}deg) scale(${a.size / 18})`;
    if (sp > 90) { ctx.beginPath(); ctx.strokeStyle = a.c; ctx.moveTo(a.px, a.py); ctx.lineTo(a.x, a.y); ctx.stroke(); }
  }

  /* ---------- jobs ---------- */
  const mkBox = red => {
    const b = Object.assign(document.createElement('div'), { className: 'sw-box' + (red ? ' red' : ''), innerHTML: '<i></i><i></i><i></i><i></i><em></em>' });
    b.style.setProperty('--bc', red ? CFG.red : CFG.blue); ui.appendChild(b); return b;
  };
  const place = (b, x, y, w, h) => { b.style.transform = `translate(${x}px,${y}px)`; b.style.width = Math.max(0, w) + 'px'; b.style.height = Math.max(0, h) + 'px'; };

  function startJob(c, a) {
    const txt = c.kind === 'text' ? c.el.textContent.trim() : '';
    const j = { c, a, el: c.el, t: 0, phase: 'travel', box: mkBox(), chars: txt.length, txt, extra: [], helper: null, ghosts: [], tip: null };
    j.num = c.kind === 'text' && txt.length <= 8 && /\d/.test(txt);
    j.box.classList.add('drag');
    a.state = 'work'; a.job = j; active.push(j); return j;
  }

  function beginFill(j, r) {
    const { c, el } = j; j.phase = 'fill'; j.t = 0; j.box.classList.remove('drag');
    if (c.kind === 'text' && !j.num) {
      j.dur = Math.min(1.6, .3 + j.chars * .014);
      const cs = getComputedStyle(el); j.lh = parseFloat(cs.lineHeight) || r.height;
      j.lines = Math.max(1, Math.round(r.height / j.lh));
      el.style.clipPath = 'inset(0 100% 100% 0)'; el.classList.add('sw-blur'); el.classList.remove('sw-h');
      j.caret = Object.assign(document.createElement('div'), { className: 'sw-caret' }); ui.appendChild(j.caret);
    } else if (j.num) {
      j.dur = .9; j.box.classList.add('red');
      const cs = getComputedStyle(el);
      for (let k = 0; k < 3; k++) {
        const g = Object.assign(document.createElement('div'), { className: 'sw-ghost' + (k === 0 ? ' sel' : '') });
        g.style.cssText = `font:${cs.font};color:${cs.color};letter-spacing:${cs.letterSpacing};opacity:${k === 0 ? 1 : .55 / k}`;
        ui.appendChild(g); j.ghosts.push(g);
      }
    } else if (c.kind === 'media') { j.dur = .8; j.box.classList.add('ph'); }
    else j.dur = .35;
    // conflict: a second agent jumps in with stacked red boxes
    const idle = agents.filter(x => x.state === 'idle');
    if (!j.num && idle.length && Math.random() < .15) {
      j.helper = idle[0]; idle[0].state = 'help'; idle[0].job = j;
      for (let k = 0; k < 2; k++) j.extra.push({ b: mkBox(true), dx: rand(-10, 10), dy: rand(-8, 8), dw: rand(-12, 16), dh: rand(-6, 10) });
    }
    // snap guide when aligned with an earlier layer
    if (lefts.some(l => Math.abs(l - r.left) < 2) && Math.random() < .4) {
      const g = Object.assign(document.createElement('div'), { className: 'sw-guide' }); g.style.left = r.left + 'px';
      ui.appendChild(g); setTimeout(() => g.remove(), 700);
    }
  }

  function reveal(el) { el.classList.add('sw-fade'); el.classList.remove('sw-h'); setTimeout(() => el.classList.remove('sw-fade'), 600); }

  function updateJob(j, dt) {
    const r = j.el.getBoundingClientRect(); j.t += dt;
    const { box } = j;
    if (j.phase === 'travel') {
      j.tip = [r.left, r.top]; place(box, r.left, r.top, 0, 0);
      if (Math.hypot(j.a.x - r.left, j.a.y - r.top) < 26 || j.t > .7) { j.phase = 'drag'; j.t = 0; }
    } else if (j.phase === 'drag') {
      const p = ease(clamp(j.t / .32, 0, 1)), w = r.width * p, h = r.height * p;
      place(box, r.left, r.top, w, h); j.tip = [r.left + w, r.top + h];
      box.lastChild.textContent = `${Math.round(w)} × ${Math.round(h)}`;
      if (p >= 1) beginFill(j, r);
    } else if (j.phase === 'fill') {
      const p = clamp(j.t / j.dur, 0, 1);
      place(box, r.left, r.top, r.width, r.height);
      j.tip = [r.right - 4, r.bottom - 2];
      if (j.caret) {
        const W = r.width, H = r.height, L = j.lines, q = p * L, full = Math.min(L - 1, Math.floor(q)), x = (q - full) * W;
        const y1 = full * H / L, y2 = (full + 1) * H / L;
        el_clip(j.el, W, H, x, y1, y2);
        place(j.caret, r.left + x, r.top + y1, 2, H / L); j.caret.style.width = '2px'; j.caret.style.height = H / L + 'px';
        j.tip = [r.left + x, r.top + y2];
      }
      if (j.num) {
        j.ghosts.forEach((g, k) => {
          if (!g._n || j.t - g._n > .1) { g._n = j.t; g.textContent = j.txt.replace(/\d/g, () => (Math.random() * 10) | 0); }
          g.style.transform = `translate(${r.left}px,${r.top - k * 7}px)`;
        });
      }
      j.extra.forEach(x => place(x.b, r.left + x.dx, r.top + x.dy, r.width + x.dw, r.height + x.dh));
      if (j.helper) j.htip = [r.right - 6, r.bottom + 4];
      if (p >= 1) {
        if (j.caret) { j.el.style.clipPath = ''; j.el.classList.remove('sw-blur'); j.caret.remove(); }
        else { if (j.ghosts.length) { j.ghosts.forEach(g => g.remove()); j.box.classList.remove('red'); } reveal(j.el); box.classList.remove('ph'); }
        j.phase = 'hold'; j.t = 0;
      }
    } else if (j.phase === 'hold') {
      place(box, r.left, r.top, r.width, r.height);
      if (j.t > .18) endJob(j, r);
    }
  }
  function el_clip(el, W, H, x, y1, y2) {
    el.style.clipPath = `polygon(0 0,${W}px 0,${W}px ${y1}px,${x}px ${y1}px,${x}px ${y2}px,0 ${y2}px)`;
  }
  function endJob(j, r) {
    j.c.done = true; built++; lefts.push(r.left);
    active.splice(active.indexOf(j), 1);
    j.a.state = 'idle'; j.a.job = null;
    if (j.helper) { j.helper.state = 'idle'; j.helper.job = null; }
    const dead = [j.box, ...j.extra.map(x => x.b)]; dead.forEach(b => (b.style.opacity = 0)); setTimeout(() => dead.forEach(b => b.remove()), 320);
  }

  /* ---------- lifecycle ---------- */
  function start() {
    release(); scrollTo(0, 0);
    layers = collect(); layers.forEach(c => c.el.classList.add('sw-h'));
    html.style.scrollBehavior = 'auto';
    buildUI();
    N = clamp(Math.round(layers.length / 3), 10, CFG.maxAgents); N0 = Math.round(N * .4);
    agents = []; queue = []; active = []; lefts = []; built = 0; st = 0; real = 0; phase = 'scan'; camT = scrollCur = 0;
    for (let i = 0; i < N0; i++) spawnAgent(true);
    renderHud(); last = performance.now(); raf = requestAnimationFrame(tick);
  }
  function beginBuild() {
    phase = 'build'; tile.classList.add('off'); queue = layers.slice(); real = 0;
    agents.forEach(a => (a.state = 'idle')); renderHud();
  }
  function finish() { phase = 'done'; elapsed = real; renderHud(); }

  function tick(now) {
    raf = requestAnimationFrame(tick);
    const rdt = Math.min(.05, (now - last) / 1000); last = now; const dt = rdt * speed; st += dt;
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(0, 0, vw, vh); ctx.globalCompositeOperation = 'source-over';
    if (phase === 'scan' && st >= CFG.scan) beginBuild();
    if (phase === 'build') {
      real += rdt;
      const want = Math.round(lerp(N0, N, clamp(built / (layers.length * .55), 0, 1)));
      while (agents.length < want) spawnAgent(false);
      while (active.length < CFG.maxActive) {
        const idle = agents.filter(a => a.state === 'idle'); if (!idle.length) break;
        const qi = queue.findIndex((c, i) => i < 40 && (!c.parent || c.parent.done)); if (qi < 0) break;
        const c = queue.splice(qi, 1)[0], r = c.el.getBoundingClientRect();
        idle.sort((p, q) => Math.hypot(p.x - r.left, p.y - r.top) - Math.hypot(q.x - r.left, q.y - r.top));
        startJob(c, idle[0]);
      }
      [...active].forEach(j => updateJob(j, dt));
      if (camera) {
        const heads = active.map(j => j.c.top); if (queue[0]) heads.push(queue[0].top);
        if (heads.length) { const want2 = clamp(Math.min(...heads) - vh * .3, 0, document.documentElement.scrollHeight - vh); if (want2 > camT) camT = want2; }
      }
      if (!queue.length && !active.length) finish();
    }
    if (Math.abs(camT - scrollCur) > .5) { scrollCur += (camT - scrollCur) * Math.min(1, rdt * 4); scrollTo(0, scrollCur); }
    agents.forEach(a => stepAgent(a, dt));
    if (now - hudT > 100 && phase !== 'done') { hudT = now; updateHud(); }
  }

  function revealAll() {
    layers.forEach(c => { c.el.classList.remove('sw-h', 'sw-blur', 'sw-fade'); c.el.style.clipPath = ''; });
  }
  function destroy() { cancelAnimationFrame(raf); ui && ui.remove(); html.style.scrollBehavior = ''; removeEventListener('resize', onResize); }
  function skipAll() { revealAll(); destroy(); dispatchEvent(new Event('sw:done')); }
  function cont() {
    ui.classList.add('out'); html.style.scrollBehavior = 'smooth'; scrollTo(0, 0);
    setTimeout(() => { destroy(); dispatchEvent(new Event('sw:done')); }, 600);
  }
  function replay() {
    cancelAnimationFrame(raf); ui.remove(); revealAll();
    layers.forEach(c => (c.done = false)); setTimeout(start, 50);
  }
  const onResize = () => { if (ui) sizeCanvas(); };
  addEventListener('resize', onResize);
  addEventListener('keydown', e => { if (e.key === 'Escape' && ui && ui.isConnected) skipAll(); });
  window.Swarm = { replay, skip: skipAll };

  const loaded = new Promise(r => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })))
    .then(() => (document.fonts ? document.fonts.ready : 0));
  Promise.race([loaded, new Promise(r => setTimeout(r, 2500))]).then(start);
})();
