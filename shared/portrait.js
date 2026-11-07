/* Decrypts window.__PORTRAIT (shared/portrait.enc.js) in memory and paints it on <canvas data-portrait>.
   No image file exists in the project; the picture only appears in the browser on an allowed hostname.
   Hostnames are matched by suffix: a build that allows "github.io" also covers "name.github.io". */
(async () => {
  const P = window.__PORTRAIT, cv = document.querySelector('canvas[data-portrait]');
  const warn = m => console.warn('[portrait] ' + m);
  if (!cv) return;
  if (!P) return warn('shared/portrait.enc.js did not load. Check that the shared/ folder was uploaded and the path is correct.');
  if (!(window.crypto && crypto.subtle)) return warn('Web Crypto unavailable: open the site over https:// (or localhost / a local file).');
  const PEPPER = 'dv-portrait-v1', te = new TextEncoder();
  const u8 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const host = location.hostname || 'file';
  const parts = host.split('.');
  const cands = [host];
  for (let i = 1; i < parts.length - 1; i++) cands.push(parts.slice(i).join('.'));   // a.b.c -> b.c
  let bytes = null;
  try {
    for (const c of cands) {
      const hid = [...new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(c + P.s)))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
      const w = P.w[hid]; if (!w) continue;
      try {
        const [wiv, wct] = w.split('.').map(u8);
        const base = await crypto.subtle.importKey('raw', te.encode(c + PEPPER), 'PBKDF2', false, ['deriveKey']);
        const wk = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: u8(P.s), iterations: P.n, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        const key = await crypto.subtle.importKey('raw', await crypto.subtle.decrypt({ name: 'AES-GCM', iv: wiv }, wk, wct), 'AES-GCM', false, ['decrypt']);
        bytes = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8(P.i) }, key, u8(P.d)); break;
      } catch (e) { /* try next candidate */ }
    }
    if (!bytes) return warn('hostname "' + host + '" is not allowed for this build. Re-run tools/encrypt_image.py with --hosts ' + host);
    const blob = new Blob([bytes], { type: P.m });
    let bmp;
    try { bmp = await createImageBitmap(blob); }
    catch (e) {                                                  // older browsers: decode through a temporary object URL
      bmp = await new Promise((res, rej) => { const u = URL.createObjectURL(blob), im = new Image(); im.onload = () => { URL.revokeObjectURL(u); res(im); }; im.onerror = rej; im.src = u; });
    }
    const bw = bmp.width || bmp.naturalWidth, bh = bmp.height || bmp.naturalHeight;
    window.__PORTRAIT = null;
    const box = cv.parentElement;
    const draw = () => {
      const d = devicePixelRatio || 1, W = box.clientWidth || 300, H = box.clientHeight || 400;
      cv.width = W * d; cv.height = H * d;
      const r = W / H; let sw = bw, sh = sw / r;
      if (sh > bh) { sh = bh; sw = sh * r; }
      cv.getContext('2d').drawImage(bmp, (bw - sw) * .5, (bh - sh) * .15, sw, sh, 0, 0, cv.width, cv.height);
    };
    draw(); addEventListener('resize', draw); box.classList.add('ready');
    ['contextmenu', 'dragstart', 'selectstart'].forEach(ev => box.addEventListener(ev, e => e.preventDefault()));
  } catch (e) { warn('could not decrypt/draw the portrait: ' + e.message); }
})();
