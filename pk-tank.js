async function amArtFromPng(src, name) {
  let im = src;
  if (typeof src === 'string' || (typeof Blob !== 'undefined' && src instanceof Blob)) {
    const u = typeof src === 'string' ? src : URL.createObjectURL(src);
    im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('讀不到圖片')); i.src = u; });
    if (typeof src !== 'string') URL.revokeObjectURL(u);
    if (!name) name = typeof src === 'string' ? src.split('/').pop() : (src.name || '圖片');
  }
  const W0 = im.naturalWidth || im.width, H0 = im.naturalHeight || im.height, k = Math.min(1, 2048 / Math.max(W0, H0));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W0 * k)); c.height = Math.max(1, Math.round(H0 * k));
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  name = name || '圖片';
  return { v: 1, id: 'file:' + name, name, src: 'png', kind: 'image', w: c.width, h: c.height,
    layers: [{ id: 'L0', name, part: '', side: '', x: 0, y: 0, w: c.width, h: c.height, img: c, op: 1, hid: false, group: '', frames: null }], meta: {} };
}
async function amArtBytes(src) {
  if (src instanceof Uint8Array) return src;
  if (src instanceof ArrayBuffer) return new Uint8Array(src);
  if (typeof src === 'string') { const r = await fetch(src); if (!r.ok) throw new Error('讀不到檔案：' + src); return new Uint8Array(await r.arrayBuffer()); }
  if (src && typeof src.arrayBuffer === 'function') return new Uint8Array(await src.arrayBuffer());
  throw new Error('不認得的檔案來源');
}
function amArtCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; }
function amArtFrameIdx(L, t) {
  const F = L.frames; if (!F || !F.length) return -1;
  let tot = 0; for (const f of F) tot += Math.max(1, +f.dur || 0);
  let r = ((+t || 0) % tot + tot) % tot;
  for (let i = 0; i < F.length; i++) { r -= Math.max(1, +F[i].dur || 0); if (r < 0) return i; }
  return F.length - 1;
}
function amArtFlat(art, t) {
  if (!art || !Array.isArray(art.layers)) throw new Error('不是素材包');
  const use = art.layers.map(L => { if (L.hid || !(L.op > 0)) return null; const fi = amArtFrameIdx(L, t); return { L, fi, img: fi >= 0 ? L.frames[fi].img : L.img }; });
  const key = art.w + 'x' + art.h + '|' + use.map(u => u ? [u.L.x, u.L.y, u.L.w, u.L.h, u.L.op, u.fi].join(',') : '-').join(';'), imgs = use.map(u => u && u.img);
  const old = AM_ART_FLAT.get(art); if (old && old.key === key && old.imgs.every((im, i) => im === imgs[i])) return old.c;
  const c = old ? old.c : amArtCanvas(art.w, art.h); c.width = art.w; c.height = art.h; const x = c.getContext('2d');
  x.clearRect(0, 0, c.width, c.height);
  for (const u of use) if (u && u.img) { x.globalAlpha = Math.min(1, u.L.op); x.drawImage(u.img, u.L.x, u.L.y, u.L.w, u.L.h); }
  x.globalAlpha = 1; AM_ART_FLAT.set(art, { key, imgs, c }); return c;
}
function amArtPack(art) {
  if (!art || !Array.isArray(art.layers)) throw new Error('不是素材包');
  const url = im => { if (typeof im === 'string') return im; if (im && typeof im.toDataURL === 'function') return im.toDataURL('image/png'); const c = amArtCanvas(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); return c.toDataURL('image/png'); };
  return { v: 1, id: art.id, name: art.name, src: art.src, kind: art.kind, w: art.w, h: art.h,
    layers: art.layers.map(L => ({ id: L.id, name: L.name, part: L.part || '', side: L.side || '', x: L.x, y: L.y, w: L.w, h: L.h, img: url(L.img), op: L.op == null ? 1 : L.op, hid: !!L.hid, group: L.group || '',
      frames: L.frames ? L.frames.map(f => ({ img: url(f.img), dur: f.dur })) : null })),
    meta: JSON.parse(JSON.stringify(art.meta || {})) };
}
async function amArtUnpack(json) {
  let o = json; if (typeof o === 'string') { try { o = JSON.parse(o); } catch (e) { throw new Error('素材包不是正確的 JSON'); } }
  if (!o || o.v !== 1 || !Array.isArray(o.layers)) throw new Error('不是第 1 版的素材包');
  const load = u => new Promise((ok, no) => { if (typeof u !== 'string' || !u.startsWith('data:image/')) return no(new Error('素材包裡的圖片格式不對')); const i = new Image(); i.onload = () => { const c = amArtCanvas(i.naturalWidth, i.naturalHeight); c.getContext('2d').drawImage(i, 0, 0); ok(c); }; i.onerror = () => no(new Error('素材包裡的圖片讀不出來')); i.src = u; });
  const layers = await Promise.all(o.layers.map(async L => ({ id: L.id, name: L.name, part: L.part || '', side: L.side || '', x: +L.x || 0, y: +L.y || 0, w: +L.w, h: +L.h, img: await load(L.img), op: L.op == null ? 1 : +L.op, hid: !!L.hid, group: L.group || '',
    frames: Array.isArray(L.frames) ? await Promise.all(L.frames.map(async f => ({ img: await load(f.img), dur: +f.dur || 0 }))) : null })));
  return { v: 1, id: o.id, name: o.name, src: o.src, kind: o.kind, w: +o.w, h: +o.h, layers, meta: o.meta || {} };
}
async function amGifNative(u8) {
  const dec = new ImageDecoder({ data: u8, type: 'image/gif' });
  try {
    const go = (async () => { await dec.tracks.ready; const n = dec.tracks.selectedTrack.frameCount, out = [];
      for (let i = 0; i < n; i++) { const { image } = await dec.decode({ frameIndex: i }); const c = amArtCanvas(image.displayWidth, image.displayHeight); c.getContext('2d').drawImage(image, 0, 0); out.push({ img: c, dur: amGifDur((image.duration || 0) / 1000) }); image.close(); }
      return out; })();
    return await Promise.race([go, new Promise((_, no) => setTimeout(() => no(new Error('解碼逾時')), 15000))]);
  } finally { try { dec.close(); } catch (e) { } }
}
function amGifLzw(d, min, n) {
  const out = new Uint8Array(n), clear = 1 << min, eoi = clear + 1, pre = new Int16Array(4096), suf = new Uint8Array(4096), stk = new Uint8Array(4097);
  for (let i = 0; i < clear; i++) suf[i] = i;
  let size = min + 1, mask = (1 << size) - 1, next = eoi + 1, old = -1, first = 0, bits = 0, acc = 0, op = 0, dp = 0;
  while (op < n) {
    while (bits < size) { if (dp >= d.length) return out; acc |= d[dp++] << bits; bits += 8; }
    let code = acc & mask; acc >>>= size; bits -= size;
    if (code === clear) { size = min + 1; mask = (1 << size) - 1; next = eoi + 1; old = -1; continue; }
    if (code === eoi) break;
    if (old === -1) { if (code >= clear) throw new Error('GIF 的壓縮資料壞掉了'); out[op++] = suf[code]; old = first = code; continue; }
    const inC = code; let sp = 0;
    if (code > next) throw new Error('GIF 的壓縮資料壞掉了');
    if (code === next) { stk[sp++] = first; code = old; }
    while (code >= clear) { if (sp >= 4096) throw new Error('GIF 的壓縮資料壞掉了'); stk[sp++] = suf[code]; code = pre[code]; }
    first = suf[code]; stk[sp++] = first;
    while (sp > 0 && op < n) out[op++] = stk[--sp];
    if (next < 4096) { pre[next] = old; suf[next] = first; next++; if (next === mask + 1 && size < 12) { size++; mask = (1 << size) - 1; } }
    old = inC;
  }
  return out;
}
function amGifDecode(u8) {
  let p = 0; const rd = () => { if (p >= u8.length) throw new Error('GIF 檔案不完整'); return u8[p++]; }, r16 = () => rd() | rd() << 8;
  const tab = n => { if (p + 3 * n > u8.length) throw new Error('GIF 檔案不完整'); const t = u8.subarray(p, p + 3 * n); p += 3 * n; return t; };
  const skip = () => { for (let n = rd(); n; n = rd()) { p += n; if (p > u8.length) throw new Error('GIF 檔案不完整'); } };
  if (String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) !== 'GIF8') throw new Error('不是 GIF 檔');
  p = 6; const W = r16(), H = r16(), pk = rd(); rd(); rd(); if (!W || !H) throw new Error('GIF 沒有畫布尺寸');
  const gct = pk & 0x80 ? tab(2 << (pk & 7)) : null, buf = new Uint8ClampedArray(W * H * 4), out = [];
  let g = { disp: 0, delay: 0, ti: -1 };
  for (;;) {
    if (p >= u8.length) break; const b = rd();
    if (b === 0x3B) break;
    if (b === 0x21) { const lb = rd(); if (lb === 0xF9) { const n = rd(), f = rd(), dl = r16(), ti = rd(); p += n - 4; skip(); g = { disp: (f >> 2) & 7, delay: dl * 10, ti: f & 1 ? ti : -1 }; } else skip(); continue; }
    if (b !== 0x2C) throw new Error('GIF 格式不對');
    const ix = r16(), iy = r16(), iw = r16(), ih = r16(), ip = rd(), ct = ip & 0x80 ? tab(2 << (ip & 7)) : gct, min = rd();
    if (!ct) throw new Error('GIF 沒有色盤'); if (min < 2 || min > 11) throw new Error('GIF 的壓縮資料壞掉了');
    const parts = []; let len = 0; for (let n = rd(); n; n = rd()) { if (p + n > u8.length) throw new Error('GIF 檔案不完整'); parts.push(u8.subarray(p, p + n)); p += n; len += n; }
    const data = new Uint8Array(len); { let o = 0; for (const q of parts) { data.set(q, o); o += q.length; } }
    const idx = amGifLzw(data, min, iw * ih), keep = g.disp === 3 ? buf.slice() : null;
    const rows = []; if (ip & 0x40) { for (const [s, st] of [[0, 8], [4, 8], [2, 4], [1, 2]]) for (let y = s; y < ih; y += st) rows.push(y); } else for (let y = 0; y < ih; y++) rows.push(y);
    for (let r = 0; r < ih; r++) { const y = iy + rows[r]; if (y >= H) continue; for (let x = 0; x < iw; x++) { const X = ix + x; if (X >= W) continue; const c = idx[r * iw + x]; if (c === g.ti || 3 * c + 2 >= ct.length) continue; const o = (y * W + X) * 4; buf[o] = ct[3 * c]; buf[o + 1] = ct[3 * c + 1]; buf[o + 2] = ct[3 * c + 2]; buf[o + 3] = 255; } }
    const cv = amArtCanvas(W, H); cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(buf), W, H), 0, 0); out.push({ img: cv, dur: amGifDur(g.delay) });
    if (g.disp === 2) { for (let y = iy; y < Math.min(H, iy + ih); y++) buf.fill(0, (y * W + ix) * 4, (y * W + Math.min(W, ix + iw)) * 4); } else if (keep) buf.set(keep);
    g = { disp: 0, delay: 0, ti: -1 };
  }
  if (!out.length) throw new Error('GIF 裡沒有任何一格');
  return out;
}
async function amArtFromGif(src, name, opt) {
  const u8 = await amArtBytes(src);
  if (u8.length < 13 || String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) !== 'GIF8') throw new Error('不是 GIF 檔');
  let fr = null;
  if (!(opt && opt.noNative) && typeof ImageDecoder !== 'undefined') { try { fr = await amGifNative(u8); if (!fr.length) fr = null; } catch (e) { fr = null; } }
  if (!fr) fr = amGifDecode(u8);
  const W0 = fr[0].img.width, H0 = fr[0].img.height, k = Math.min(1, 2048 / Math.max(W0, H0)), W = Math.max(1, Math.round(W0 * k)), H = Math.max(1, Math.round(H0 * k));
  if (k < 1) fr = fr.map(f => { const c = amArtCanvas(W, H); c.getContext('2d').drawImage(f.img, 0, 0, W, H); return { img: c, dur: f.dur }; });
  name = name || (typeof src === 'string' ? src.split('/').pop() : (src && src.name) || '動態圖');
  return { v: 1, id: 'file:' + name, name, src: 'gif', kind: 'image', w: W, h: H,
    layers: [{ id: 'L0', name, part: '', side: '', x: 0, y: 0, w: W, h: H, img: fr[0].img, op: 1, hid: false, group: '', frames: fr.length > 1 ? fr : null }], meta: {} };
}
function amArtParse(name, inh) { const o = lookParse(name, { pt: inh.pt }); return { pt: o.pt, anchor: o.anchor }; }
function amArtPartOf(pt, name) {
  if (pt && LOOK_PART_PRESET.some(p => p[0] === pt.key)) { const [b, sd] = pt.key.split('_'); return { part: b === 'fx' ? 'other' : b, side: sd === 'near' || sd === 'far' ? sd : '' }; }
  const T = amPartTok(pt ? { n: pt.n, k: pt.key } : { n: String(name || '') }), zh = T.zh, en = T.en;
  const side = /遠|後/.test(zh) || en.includes('far') ? 'far' : /近|前/.test(zh) || en.includes('near') ? 'near' : '';
  if (/眼/.test(zh) || en.includes('eye') || en.includes('eyes')) return { part: 'eye', side };
  if (/飾品|配件/.test(zh) || en.includes('acc')) return { part: 'acc', side };
  const i = amC3Cat(pt ? { n: pt.n, k: pt.key } : { n: String(name || '') }).i; const kd = ['wing', 'wing', 'ear', 'leg', 'tail', 'other', 'head', 'body'][i];
  return kd ? { part: kd, side } : { part: '', side: '' };
}
async function amArtFromPsd(src, name) {
  const u8 = await amArtBytes(src);
  if (u8.length < 26 || String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) !== '8BPS') throw new Error('不是 PSD 檔');
  const ag = await psdLib(); let psd;
  try { psd = ag.readPsd(u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength), { skipThumbnail: true, skipCompositeImageData: true }); } catch (e) { throw new Error('PSD 讀不出來：' + (e && e.message || e)); }
  if (!psd.width || !psd.height) throw new Error('PSD 沒有畫布尺寸');
  const k = Math.min(1, 2048 / Math.max(psd.width, psd.height)), W = Math.max(1, Math.round(psd.width * k)), H = Math.max(1, Math.round(psd.height * k)), layers = [], anchors = [];
  const walk = (arr, inh, hid, op, path) => { for (const ly of arr || []) {
    const pr = amArtParse(ly.name, inh), h = hid || !!ly.hidden, o = op * (ly.opacity == null ? 1 : ly.opacity), nm = String(ly.name || (ly.children ? '群組' : '圖層'));
    if (ly.children) { walk(ly.children, { pt: pr.pt }, h, o, (path ? path + ' › ' : '') + nm); continue; }
    if (!ly.canvas || !ly.canvas.width || !ly.canvas.height) continue;
    if (pr.anchor) { anchors.push({ name: pr.anchor, x: ((ly.left || 0) + ly.canvas.width / 2) * k, y: ((ly.top || 0) + ly.canvas.height / 2) * k, group: path }); continue; }
    const cv0 = lookBakeMask(ly.canvas, ly), w = Math.max(1, Math.round(cv0.width * k)), hh = Math.max(1, Math.round(cv0.height * k));
    let cv = cv0; if (k < 1) { cv = amArtCanvas(w, hh); cv.getContext('2d').drawImage(cv0, 0, 0, w, hh); }
    const ps = amArtPartOf(lookPart(pr.pt), nm + ' ' + path);
    layers.push({ id: 'L' + layers.length, name: nm, part: ps.part, side: ps.side, x: Math.round((ly.left || 0) * k), y: Math.round((ly.top || 0) * k), w, h: hh, img: cv, op: o, hid: h, group: path, frames: null });
  } };
  walk(psd.children, { pt: '' }, false, 1, '');
  if (!layers.length) throw new Error('PSD 裡沒有可用的圖層');
  name = name || (typeof src === 'string' ? src.split('/').pop() : (src && src.name) || 'PSD');
  return { v: 1, id: 'file:' + name, name, src: 'psd', kind: 'image', w: W, h: H, layers, meta: anchors.length ? { anchors } : {} };
}
function amItems(env) {
  'use strict';
  const cl = (v, a, b) => v < a ? a : v > b ? b : v;

   
  function step3(ITEMS, dt, A) {
    const ax = A[0], ay = A[1], az = A[2], t = env.time(), GRAV = env.grav;
    for (const o of ITEMS) { const r = env.radius(o), p = o.p, v = o.v; if (o.held) continue;
      const hs = env.surf(p[0], p[2]), fl = env.floor(r);
      if (o.state === 'air') {   v[1] -= GRAV * dt; if (p[1] - r * .3 < hs) { o.state = 'water'; env.splash(p[0], p[2], -cl(.02 + Math.abs(v[1]) * .02, 0, .07) * (r / .11), 2.2); v[0] *= .4; v[1] *= .3; v[2] *= .4; } }
      else {
        const s = env.slope(p[0], p[2]), R = env.right();
        if (o.mode === 'float' || o.mode === 'lay') {   const ty = hs + (o.mode === 'float' ? r * .22 : .006);
          v[1] += ((ty - p[1]) * 60 - v[1] * 9) * dt; v[0] += (-s[0] * 5 + ax * .6 + Math.sin(t * .31 + o.ph) * .02) * dt; v[2] += (-s[1] * 5 + az * .6 + Math.cos(t * .27 + o.ph * 1.7) * .02) * dt;
          const k = Math.exp(-1.3 * dt); v[0] *= k; v[2] *= k;
          if (o.mode === 'float') o.ang += ((-(s[0] * R[0] + s[1] * R[1]) * 1.6 + Math.sin(t * 1.3 + o.ph) * .05) - o.ang) * Math.min(1, dt * 6); else o.yaw += (Math.sin(t * .2 + o.ph) * .15 + (v[0] - v[2]) * .8) * dt; }
        else if (o.mode === 'den') {  
          const den = o.den > 0 ? o.den : 1, sub = cl((hs - (p[1] - r)) / (2 * r), 0, 1), gs = 1 - sub * (1 / den) * 1.05, sk = 1.5 + 3.5 * (1 - sub);
          v[1] += (-GRAV * gs + ay * .5) * dt; v[0] += (ax * .8 - s[0] * sk) * dt; v[2] += (az * .8 - s[1] * sk) * dt; const k = Math.exp(-1.1 * dt); v[0] *= k; v[2] *= k; v[1] *= Math.exp(-dt * (.5 + sub * 5));
          if (den > 1.05) o.ang -= (v[0] * R[0] + v[2] * R[1]) / r * dt * env.grip(o, fl); else o.ang += ((-(s[0] * R[0] + s[1] * R[1]) * 1.6 + Math.sin(t * 1.3 + o.ph) * .05) - o.ang) * Math.min(1, dt * 6); }
        else if (o.mode === 'roll') {   v[1] += (-GRAV * .4 + ay * .5) * dt; v[0] += (ax * 1.1 - s[0] * 1.5) * dt; v[2] += (az * 1.1 - s[1] * 1.5) * dt; const k = Math.exp(-.9 * dt); v[0] *= k; v[2] *= k; v[1] *= Math.exp(-2 * dt);
          o.ang -= (v[0] * R[0] + v[2] * R[1]) / r * dt * env.grip(o, fl); }
        else {  
          const f = [Math.sin(p[2] * 3.1 + t * .5 + o.ph) * .16 + Math.sin(t * .23 + o.ph * 2) * .08, Math.sin(p[0] * 2.3 + t * .4 + o.ph * 1.3) * .07, Math.cos(p[0] * 2.7 - t * .45 + o.ph) * .16 + Math.cos(t * .19 + o.ph) * .08];
          f[1] += ((fl + (hs - r - fl) * (.25 + .6 * (o.ph / 6.2832))) - p[1]) * .9;
          for (let k = 0; k < 3; k++) v[k] += ((f[k] - v[k]) * 1.6 + [ax, ay * .3, az][k] * .5) * dt; v[0] -= s[0] * dt; v[2] -= s[1] * dt;
          o.ang += ((Math.sin(t * .7 + o.ph) * .22 - (v[0] * R[0] + v[2] * R[1]) * .9) - o.ang) * Math.min(1, dt * 3); }
      }
      for (let k = 0; k < 3; k++) p[k] += v[k] * dt;
      env.confine(o, r, fl);
       
      if (o.state === 'water' && o.mode === 'drift') { const top = env.surf(p[0], p[2]) - r * .9; if (p[1] > top && top > fl) { p[1] += (top - p[1]) * Math.min(1, dt * 8); if (v[1] > 0) v[1] *= .5; } }
    }
     
    for (let i = 0; i < ITEMS.length; i++) for (let j = i + 1; j < ITEMS.length; j++) { const a = ITEMS[i], b = ITEMS[j]; if (a.held || b.held || a.state === 'air' || b.state === 'air' || (a.mode === 'lay') !== (b.mode === 'lay')) continue;
      const dx = b.p[0] - a.p[0], dy = b.p[1] - a.p[1], dz = b.p[2] - a.p[2], rr = (env.radius(a) + env.radius(b)) * .8, l = Math.hypot(dx, dy, dz); if (l >= rr || l < 1e-5) continue;
      const k = (rr - l) / l * .5, e = a.mode === 'lay' ? [dx * k, 0, dz * k] : [dx * k, dy * k, dz * k]; for (let q = 0; q < 3; q++) { a.p[q] -= e[q]; b.p[q] += e[q]; a.v[q] -= e[q] * 4; b.v[q] += e[q] * 4; } }
  }

   
  function step2(ITEMS, dt, G) {
    const j = env.visc();
    for (const o of ITEMS) { if (o.held) continue; const r = env.radius(o);
       
      const F = env.fluid(o, r, dt), sub = F.sub; o.vx += F.kx; o.vy += F.ky;
       
      const md = env.mode ? env.mode(o) : o.mode || 'den', den = md === 'den' ? o.den : md === 'roll' ? 3 : md === 'drift' ? 1.05 : .5;
      const gs = 1 - sub * (1 / den) * 1.05; o.vx += G[0] * gs * dt; o.vy += G[1] * gs * dt;
      if (md === 'float' || md === 'lay') { if (Math.hypot(G[0], G[1]) > 1e-6) o.w += Math.sin(Math.atan2(-G[0], G[1]) - o.a) * 10 * sub * dt; }
      else if (md === 'drift') { const t = env.time ? env.time() : 0, ph = (o.ph != null ? o.ph : (o.z || 0) * 6.2832); o.vx += ((Math.sin(o.y * 9 + t * .5 + ph) * .16 + Math.sin(t * .23 + ph * 2) * .08) - o.vx) * 1.6 * sub * dt; o.vy += ((Math.cos(o.x * 9 - t * .45 + ph) * .12) - o.vy) * 1.6 * sub * dt; }
      const dr = Math.exp(-dt * (.5 + sub * (3 + 9 * j))); o.vx *= dr; o.vy *= dr; o.w *= Math.exp(-dt * (.8 + sub * (2 + 6 * j))); o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.w * dt;
       
      const W = env.wall(o, r); if (W) { const m = W.m, nx = W.nx, ny = W.ny; o.x -= nx * m; o.y -= ny * m; const vn = o.vx * nx + o.vy * ny; if (vn < 0) { o.vx -= 1.3 * vn * nx; o.vy -= 1.3 * vn * ny; } const vt = -o.vx * ny + o.vy * nx; o.w += (vt / r - o.w) * Math.min(1, dt * 14); o.vx *= 1 - Math.min(1, dt * 2.5); o.vy *= 1 - Math.min(1, dt * 2.5); } }
     
    const reach = env.reach || ((a, b) => env.radius(a) + env.radius(b));
    for (let a = 0; a < ITEMS.length; a++) for (let b = a + 1; b < ITEMS.length; b++) { const A = ITEMS[a], B = ITEMS[b]; if (A.held || B.held) continue; const dx = B.x - A.x, dy = B.y - A.y, dl = Math.hypot(dx, dy) || 1e-4, mn = reach(A, B) * .72; if (dl < mn) { const p = (mn - dl) * .5, nx = dx / dl, ny = dy / dl; A.x -= nx * p; A.y -= ny * p; B.x += nx * p; B.y += ny * p; const rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny; if (rv < 0) { A.vx += rv * nx * .55; A.vy += rv * ny * .55; B.vx -= rv * nx * .55; B.vy -= rv * ny * .55; } } }
  }

  return { dim: env.dim, step: env.dim === 2 ? step2 : step3, MODES: env.dim === 2 ? ['den', 'float', 'roll', 'drift'] : ['float', 'lay', 'roll', 'drift', 'den'] };
}
function amTank(cv, opt) {
  opt = opt || {};
  const N = opt.embed && opt.embed.vol && +opt.embed.N === 32 ? 32 : 64,   MN = 128, FOV = 32 * Math.PI / 180, TH = Math.tan(FOV / 2), GRAV = 3;
  const MODES = ['float', 'lay', 'roll', 'drift', 'den'],   FORMS = ['rect', 'round', 'ellipse', 'sphere', 'image', 'bag'];  
  

  const CF = { place: 'up', sel: 'poly', quad: [.25, .25, .75, .25, .75, .75, .25, .75], wand: null, persp: false, back: [.33, .33, .67, .33, .67, .67, .33, .67], rev: null, depth: .7, form: 'rect', ssel: 'alpha', squad: [.1, .1, .9, .1, .9, .9, .1, .9], swand: null, w: 1.7, d: 1.7, h: .55, level: .8,
    color: '#2b86d6', dens: 1.6, wave: 1, calm: .5, pool: 'split',   pullMax: 1, tipMax: 1,   glide: .5,   caus: 1, isz: 1, drop: 'float', inner: 'auto', wallColor: '#dfe6ea', floorColor: '#3d7fc8',
    glass: 0, wallMat: 'plain', wallT: 0,     filmFrost: .08, filmShine: 1,   filmMat: '',   filmHue: 0, filmSat: 1, filmCon: 1, filmFreq: 1,   filmFold: .02, filmFoldN: 4,   bagStyle: 'center', freeHold: false, rough: .45, floorMode: 'solid', liquid: 'water', lqRough: .25, tension: .3, ambient: 'none', ambK: 1, light: 'day', lightK: 1, lightColor: '', neonA: '#ff2bbb', neonB: '#1abbff', void: false, voidColor: '#061024', voidKind: 'galaxy', voidFloor: false, bg: '#eef1f4', base: false,   zoom: 1, yaw: null, pitch: null, items: [], scene: [] };
   
  const EMB = opt.embed ? Object.assign({ size: 768 }, opt.embed === true ? {} : opt.embed) : null;
  

  const VOL = EMB && EMB.vol ? { W: Math.max(16, Math.round(+EMB.W || +EMB.size || 512)), H: Math.max(16, Math.round(+EMB.H || +EMB.size || 512)), box: { dw: 1, dh: 1, dd: 1 }, k: 1.7, cam: null, grab: null, G: null, out: [] } : null;
   
  const QL = { scale: 1, step: 1, caus: 1, foam: 1, still: false, fc: 0, acc: 0, hold: false, lazy: false, wake: 0, skip: 0 };
   
  const GS = { tap: true, shake: true, turn: true, grab: true, tilt: true, zoom: true };
   
  const SCN = VOL ? { on: false, open: false, K: null, tx: new WeakMap(), rt: null, bP: null, bT: null, sig: 0, tint: null, n: 0, up: 0 } : null;
  const gl = cv.getContext('webgl', EMB ? { alpha: true, antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: true } : { alpha: false, antialias: true, preserveDrawingBuffer: true });
  if (!gl) throw new Error('這個瀏覽器不支援 WebGL');
  let ART = null, SHAPE = null, dead = false, raf = 0, DPR = 1, PAD = 0, MASK = null, LOST = false;  
  const WALL = { floor: null, back: null, side: null };           
  const ITEMS = [], SCENE = [];
  const ST = { t: 0, yaw: .6, pitch: .42, vy: 0, vp: 0, O: [0, 0, 0], Ov: [0, 0, 0], Ot: [0, 0, 0], A: [0, 0, 0], gy: [0, 0], manual: false };
  const SIM = { h: new Float32Array(N * N), v: new Float32Array(N * N), amb: 0, l: new Float32Array(N * N) }, HR = new Float32Array(N * N), BG = new Float32Array(N * N), DF = new Float32Array(N * N).fill(1), FO = new Float32Array(N * N), SP = [];    
  const hex = s => { const n = parseInt(String(s || '#000').slice(1), 16) || 0; return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
   
  const hexOk = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s), NEON = { a: [1.5, .25, 1.1], b: [.15, 1.1, 1.5] }, NEOND = { neonA: '#ff2bbb', neonB: '#1abbff' }, GLOWC = [.3, 1, .85];
  const neonV = k => hexOk(CF[k]) && CF[k].toLowerCase() !== NEOND[k] ? hex(CF[k]).map(v => v * 1.5) : NEON[k === 'neonA' ? 'a' : 'b'], ltC = LT => hexOk(CF.lightColor) ? hex(CF.lightColor) : (LT.m === 2 ? GLOWC : LT.c);
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const mode = () => ART ? (CF.place === 'flat' ? 'flat' : 'up') : 'cube';

   
  const GEO = { w: .85, d: .85, H: .55, L: .44, card: null, uv: [0, 0, 1, 1] };
  

  const MK = { on: false, ax: 'xz', sd: new Float32Array(MN * MN), tex: null, segs: [], act: new Uint8Array(N * N).fill(1), best: [.5, .5], geo: [] };
  let SV = new Float32Array(4 * (N - 1) * 6 * 7); const SVN = [0, 0], GLS = { buf: null, n: 0 };
   
  const PL = { nc: 1, c: new Int16Array(N * N), cu: null, cv: null, cg: null, lim: null, inv: null, sum: null }, poolOn = () => PL.nc > 1 && CF.pool !== 'one';

   
  function wand(art, w) {
    if (!art || !w) return null; const seeds = [w].concat(Array.isArray(w.more) ? w.more : []), key = seeds.map(q => [q.u, q.v, q.tol].map(v => (+v).toFixed(4)).join('|')).join(';'); if (art.__wk === key) return art.__wm;
    const k = Math.min(1, 256 / Math.max(art.w, art.h)), W = Math.max(2, Math.round(art.w * k)), H = Math.max(2, Math.round(art.h * k)), c = mkc(W, H), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(art.layers[0].img, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H); let s = 0, T = 0;
    const near = q => Math.max(Math.abs(d[q * 4] - d[s]), Math.abs(d[q * 4 + 1] - d[s + 1]), Math.abs(d[q * 4 + 2] - d[s + 2]), Math.abs(d[q * 4 + 3] - d[s + 3])) <= T;
    const flood = (st, ok, val) => { while (st.length) { const p = st.pop(), px = p % W, py = (p - px) / W; if (px && ok(p - 1)) { m[p - 1] = val; st.push(p - 1); } if (px < W - 1 && ok(p + 1)) { m[p + 1] = val; st.push(p + 1); } if (py && ok(p - W)) { m[p - W] = val; st.push(p - W); } if (py < H - 1 && ok(p + W)) { m[p + W] = val; st.push(p + W); } } };
    for (const q of seeds) {   const sx = cl(Math.floor(q.u * W), 0, W - 1), sy = cl(Math.floor(q.v * H), 0, H - 1); s = (sy * W + sx) * 4; T = cl(q.tol == null ? .18 : q.tol, 0, 1) * 255; if (!m[sy * W + sx]) { m[sy * W + sx] = 1; flood([sy * W + sx], p => !m[p] && near(p), 1); } }
    const bd = []; for (let i = 0; i < W; i++) { bd.push(i, (H - 1) * W + i); } for (let j = 0; j < H; j++) { bd.push(j * W, j * W + W - 1); }
    const st = []; for (const p of bd) if (!m[p]) { m[p] = 2; st.push(p); } flood(st, q => !m[q], 2);
    let x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0; for (let p = 0; p < W * H; p++) { m[p] = m[p] === 2 ? 0 : 1; if (m[p]) { const px = p % W, py = (p - px) / W; n++; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; } }
    art.__wk = key; return art.__wm = n < 9 || x1 - x0 < 2 || y1 - y0 < 2 ? null : { W, H, m, px: [x0, y0, x1 + 1, y1 + 1], bbox: [x0 / W, y0 / H, (x1 + 1) / W, (y1 + 1) / H] };
  }
  const wandCanvas = wm => { const c = mkc(wm.W, wm.H), x = c.getContext('2d'), im = x.createImageData(wm.W, wm.H); for (let p = 0; p < wm.W * wm.H; p++) { im.data[p * 4] = 57; im.data[p * 4 + 1] = 160; im.data[p * 4 + 2] = 255; im.data[p * 4 + 3] = wm.m[p] ? 255 : 0; } x.putImageData(im, 0, 0); return c; };
   
  const LIGHTS = { day: { a: [1, 1, 1], m: 0 }, tyndall: { a: [.4, .53, .72], m: 0, c: [.7, .92, 1], d: [.45, -1, .25], s: 1.15 }, sunset: { a: [1.05, .68, .5], m: 0, c: [1, .5, .2], d: [.9, -.55, .2], s: .8 }, moon: { a: [.38, .5, .85], m: 0, c: [.55, .7, 1], d: [-.3, -1, .15], s: .55 }, neon: { a: [.9, .9, .9], m: 1 }, glow: { a: [.35, .45, .6], m: 2 }, spot: { a: [.8, .8, .8], m: 3, c: [1, .97, .88], d: [0, -1, 0], s: .7 } };
  const glassOn = () => CF.wallMat === 'glass' && CF.glass > 0;
  const WT = () => CF.wallMat === 'glass' && CF.wallT > 0 && !ART && CF.form === 'rect' ? cl(+CF.wallT || 0, 0, .2) * 2 * GEO.w : 0;  
  const filmOn = () => CF.wallMat === 'film';  
  const foldOn = () => filmOn() && !RV.on && (!MK.on || MK.ax === 'xz') && CF.filmFold > 0;  
   
  const VKINDS = ['galaxy', 'stars', 'nebula', 'planet'];  
  const freeOn = () => CF.wallMat === 'none' && !ART && !CF.freeHold;
   
  const holdOn = () => CF.wallMat === 'none' && !ART && !!CF.freeHold;
   
  const OC = () => BL.sess ? [ST.O[0], 0, ST.O[2]] : ST.O;  
  const selOf = () => mode() === 'cube' ? { art: SHAPE, sel: CF.ssel, quad: CF.squad, wand: CF.swand } : { art: ART, sel: CF.sel, quad: CF.quad, wand: CF.wand };
  function region() { const o = selOf(); if (o.sel === 'mask' && MASK && mode() !== 'cube') return MASK.bbox; if (o.sel === 'alpha') return [0, 0, 1, 1]; if (o.sel === 'wand') { const wm = wand(o.art, o.wand); if (wm) return wm.bbox; } const q = o.quad; let u0 = 1, v0 = 1, u1 = 0, v1 = 0; for (let i = 0; i < q.length; i += 2) { u0 = Math.min(u0, q[i]); u1 = Math.max(u1, q[i]); v0 = Math.min(v0, q[i + 1]); v1 = Math.max(v1, q[i + 1]); } return [u0, v0, u1, v1]; }
   
  function shapeDraw(x, S) {
    const m = mode(), o = selOf(); x.fillStyle = '#fff'; x.beginPath();
    if (PJ.on) { x.rect(0, 0, S, S); x.fill(); return; }
    if (m === 'cube' && !(CF.form === 'image' && SHAPE)) { const f = CF.form;
      if (f === 'ellipse' || (f === 'sphere' && freeOn())) x.ellipse(S / 2, S / 2, S / 2, S / 2, 0, 0, 7);
      else if (f === 'round') { const r = S * .22; x.moveTo(r, 0); x.arcTo(S, 0, S, S, r); x.arcTo(S, S, 0, S, r); x.arcTo(0, S, 0, 0, r); x.arcTo(0, 0, S, 0, r); }
      else if (holdOn()) {   const rho = Math.min(GEO.w, GEO.d) * cl(.12 + .8 * cl(CF.tension, 0, 1), .12, .96), rx = rho / (2 * GEO.w) * S, ry = rho / (2 * GEO.d) * S, P = Math.PI; x.ellipse(S - rx, ry, rx, ry, 0, -P / 2, 0); x.ellipse(S - rx, S - ry, rx, ry, 0, 0, P / 2); x.ellipse(rx, S - ry, rx, ry, 0, P / 2, P); x.ellipse(rx, ry, rx, ry, 0, P, P * 1.5); x.closePath(); }
      else x.rect(0, 0, S, S);
      x.fill(); return; }
    if (o.sel === 'alpha') {  
      const L = flatOf(o.art), t = mkc(S, S), tx = t.getContext('2d', { willReadFrequently: true }); tx.drawImage(L.img, 0, 0, S, S); const im = tx.getImageData(0, 0, S, S), d = im.data; let tr = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) tr++;
      for (let i = 0; i < d.length; i += 4) { const a = tr > S * S * .01 ? d[i + 3] : (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11 < 128 ? 255 : 0); d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = a; } tx.putImageData(im, 0, 0); x.drawImage(t, 0, 0); return; }
    const b = region(), bw = b[2] - b[0], bh = b[3] - b[1];
    if (o.sel === 'mask' && MASK) { x.imageSmoothingEnabled = true; x.drawImage(MASK.c, b[0] * MASK.c.width, b[1] * MASK.c.height, bw * MASK.c.width, bh * MASK.c.height, 0, 0, S, S); return; }  
    if (o.sel === 'wand') { const wm = wand(o.art, o.wand); if (wm) { x.imageSmoothingEnabled = true; x.drawImage(wandCanvas(wm), wm.px[0], wm.px[1], wm.px[2] - wm.px[0], wm.px[3] - wm.px[1], 0, 0, S, S); return; } }
    if (o.sel === 'ellipse') x.ellipse(S / 2, S / 2, S / 2, S / 2, 0, 0, 7);
    else { const q = o.quad; for (let i = 0; i < q.length; i += 2) x[i ? 'lineTo' : 'moveTo']((q[i] - b[0]) / bw * S, (q[i + 1] - b[1]) / bh * S); x.closePath(); }
    x.fill();
  }
  const sdAt = (u, v) => { if (!MK.on) return Math.min(u, v, 1 - u, 1 - v); if (u < 0 || v < 0 || u > 1 || v > 1) return -.1; const fx = cl(u * MN - .5, 0, MN - 1.001), fy = cl(v * MN - .5, 0, MN - 1.001), i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, s = MK.sd, k = j * MN + i; return (s[k] * (1 - a) + s[k + 1] * a) * (1 - b) + (s[k + MN] * (1 - a) + s[k + MN + 1] * a) * b; };
  const m2w = (u, v) => MK.ax === 'xz' ? [-GEO.w + u * 2 * GEO.w, 0, -GEO.d + v * 2 * GEO.d] : [-GEO.w + u * 2 * GEO.w, GEO.H - v * GEO.H, 0];
  function strip(a0, a1, k) { const S = MK.segs, V = new Float32Array(S.length * 30); let o = 0; const put = (p, s) => { V[o++] = p[0]; V[o++] = p[1]; V[o++] = p[2]; V[o++] = s; V[o++] = 0; };
    for (const s of S) { const A = m2w(s[0], s[1]), B = m2w(s[2], s[3]), sh = cl(.8 + .2 * (s[4] * .55 + s[5] * .83) * (k === 'wall' ? -1 : 1), .55, 1); let q;
      if (MK.ax === 'xz') q = [[A[0], a1, A[2]], [B[0], a1, B[2]], [B[0], a0, B[2]], [A[0], a0, A[2]]]; else q = [[A[0], A[1], a0], [B[0], B[1], a0], [B[0], B[1], a1], [A[0], A[1], a1]];
      for (const i of [0, 1, 2, 0, 2, 3]) put(q[i], sh); }
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW); return { buf, n: S.length * 6, k }; }
  function buildMask() {
    const m = mode(), n = MN, P = n + 2, c = mkc(n, n), x = c.getContext('2d', { willReadFrequently: true }); MK.ax = m === 'up' ? 'xy' : 'xz'; shapeDraw(x, n);
    const d = x.getImageData(0, 0, n, n).data, B = new Uint8Array(P * P), cov = new Float32Array(P * P); let all = true, any = false;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = d[(j * n + i) * 4 + 3] / 255, k = (j + 1) * P + i + 1; cov[k] = a; B[k] = a > .5 ? 1 : 0; if (a < .98) all = false; if (a > .5) any = true; }
    if (!any) { for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) { B[j * P + i] = 1; cov[j * P + i] = 1; } all = true; }
    const dt = val => { const D = new Float32Array(P * P), big = 1e6; for (let k = 0; k < P * P; k++) D[k] = B[k] === val ? 0 : big;
      for (let j = 0; j < P; j++) for (let i = 0; i < P; i++) { const k = j * P + i; let v = D[k]; if (i) v = Math.min(v, D[k - 1] + 1); if (j) { v = Math.min(v, D[k - P] + 1); if (i) v = Math.min(v, D[k - P - 1] + 1.4142); if (i < P - 1) v = Math.min(v, D[k - P + 1] + 1.4142); } D[k] = v; }
      for (let j = P - 1; j >= 0; j--) for (let i = P - 1; i >= 0; i--) { const k = j * P + i; let v = D[k]; if (i < P - 1) v = Math.min(v, D[k + 1] + 1); if (j < P - 1) { v = Math.min(v, D[k + P] + 1); if (i < P - 1) v = Math.min(v, D[k + P + 1] + 1.4142); if (i) v = Math.min(v, D[k + P - 1] + 1.4142); } D[k] = v; } return D; };
    const dO = dt(0), dI = dt(1), S = new Float32Array(P * P); for (let k = 0; k < P * P; k++) { S[k] = B[k] ? dO[k] - .5 : -(dI[k] - .5); if (cov[k] > .02 && cov[k] < .98) S[k] = cov[k] - .5; }
    const bytes = new Uint8Array(n * n); let best = -1; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const s = S[(j + 1) * P + i + 1] / n; MK.sd[j * n + i] = s; bytes[j * n + i] = cl(Math.round(128 + s / .125 * 127), 0, 255); if (s > best) { best = s; MK.best = [(i + .5) / n, (j + .5) / n]; } }
    MK.on = !all; if (!MK.tex) MK.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, MK.tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, n, n, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
     
    const segs = MK.segs = []; if (MK.on) for (let j = 0; j < P - 1; j++) for (let i = 0; i < P - 1; i++) { const a = S[j * P + i], b = S[j * P + i + 1], c2 = S[(j + 1) * P + i + 1], e = S[(j + 1) * P + i], pts = [], u = (i - .5) / n, v = (j - .5) / n, s = 1 / n;
      if ((a > 0) !== (b > 0)) pts.push(u + s * a / (a - b), v); if ((b > 0) !== (c2 > 0)) pts.push(u + s, v + s * b / (b - c2)); if ((e > 0) !== (c2 > 0)) pts.push(u + s * e / (e - c2), v + s); if ((a > 0) !== (e > 0)) pts.push(u, v + s * a / (a - e));
      const gu = -((b + c2) - (a + e)), gv = -((c2 + e) - (a + b)), gn = Math.hypot(gu, gv) || 1; for (let k = 0; k + 3 < pts.length; k += 4) segs.push([pts[k], pts[k + 1], pts[k + 2], pts[k + 3], gu / gn, gv / gn]); }
    { const e = 2.5 / n; for (const g of segs) { const u = (g[0] + g[2]) / 2, v = (g[1] + g[3]) / 2, gu = -(sdAt(u + e, v) - sdAt(u - e, v)), gv = -(sdAt(u, v + e) - sdAt(u, v - e)), l = Math.hypot(gu, gv); if (l > 1e-6) { g[4] = gu / l; g[5] = gv / l; } } }
     
    const vL = 1 - GEO.L / GEO.H; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) MK.act[j * N + i] = !MK.on ? 1 : (MK.ax === 'xz' ? sdAt(i / (N - 1), j / (N - 1)) : sdAt(i / (N - 1), vL)) > -.004 ? 1 : 0;
    if (RV.on) { const RL = profR(GEO.L) * .99; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) MK.act[j * N + i] = Math.hypot((i / (N - 1) * 2 - 1) * GEO.w, (j / (N - 1) * 2 - 1) * GEO.d / zkAt(GEO.L)) < RL ? 1 : 0; }
    for (let k = 0; k < N * N; k++) if (!MK.act[k]) SIM.h[k] = SIM.v[k] = 0;
    {   const A = MK.act, C = PL.c.fill(-1), st = []; let nc = 0;
      for (let k0 = 0; k0 < N * N; k0++) { if (!A[k0] || C[k0] >= 0) continue; C[k0] = nc; st.push(k0);
        while (st.length) { const k = st.pop(), i = k % N; if (i && A[k - 1] && C[k - 1] < 0) { C[k - 1] = nc; st.push(k - 1); } if (i < N - 1 && A[k + 1] && C[k + 1] < 0) { C[k + 1] = nc; st.push(k + 1); } if (k >= N && A[k - N] && C[k - N] < 0) { C[k - N] = nc; st.push(k - N); } if (k < N * N - N && A[k + N] && C[k + N] < 0) { C[k + N] = nc; st.push(k + N); } } nc++; }
      PL.nc = nc; if (nc > 1) { const lo = new Float64Array(nc).fill(1e9), hi = new Float64Array(nc).fill(-1e9), su = new Float64Array(nc), sv = new Float64Array(nc), cn = new Float64Array(nc); for (let k = 0; k < N * N; k++) if (A[k]) { const c = C[k], i = k % N; su[c] += i; sv[c] += (k / N) | 0; cn[c]++; if (i < lo[c]) lo[c] = i; if (i > hi[c]) hi[c] = i; }
        PL.cu = new Float64Array(nc); PL.cv = new Float64Array(nc); PL.cg = new Float64Array(nc); PL.lim = new Float64Array(nc); PL.inv = new Float64Array(nc); PL.sum = new Float64Array(nc);
        for (let c = 0; c < nc; c++) { const wd = hi[c] - lo[c] + 1; PL.cu[c] = su[c] / cn[c] / (N - 1); PL.cv[c] = sv[c] / cn[c] / (N - 1); PL.inv[c] = 1 / cn[c]; PL.cg[c] = cl(.3 * N / wd, 1, 4); PL.lim[c] = Math.max(.012, .25 * wd / (N - 1) * 2 * GEO.w); } } }
    

    { const A = MK.act, NR = MK.near || (MK.near = new Int32Array(N * N)); let q = []; for (let k = 0; k < N * N; k++) { NR[k] = A[k] ? k : -1; if (A[k]) q.push(k); }
      while (q.length) { const nq = []; for (const k of q) { const i = k % N, j = (k / N) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const ii = i + a, jj = j + b; if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue; const kk = jj * N + ii; if (NR[kk] < 0) { NR[kk] = NR[k]; nq.push(kk); } } } q = nq; }
      for (let k = 0; k < N * N; k++) if (NR[k] < 0) NR[k] = k; }
     
    for (const g of MK.geo) gl.deleteBuffer(g.buf); MK.geo = [];
    if (MK.on) { if (m === 'cube') MK.geo.push(strip(-.06, -.027, 'slabA'), strip(-.027, 0, 'slabB')); else MK.geo.push(m === 'up' ? strip(-GEO.d, GEO.d, 'wall') : strip(0, GEO.H, 'wall')); }
    if (SV.length < segs.length * 42) SV = new Float32Array(segs.length * 42);
    {  
      const V = [], w = GEO.w, d = GEO.d, H = GEO.H, q4 = (A, B, C, D, nx, nz) => { for (const P of [A, B, C, A, C, D]) V.push(P[0], P[1], P[2], nx, 0, nz, 0); };
      if (m === 'cube' && RV.bag) {  
        const SG = 64, RN = 40, zk = RV.zk, e = H / 300, dR = y => { const y0 = Math.max(0, y - e), y1 = Math.min(H, y + e); return (profR(y1) - profR(y0)) / (y1 - y0); }, dZ = y => { const y0 = Math.max(0, y - e), y1 = Math.min(H, y + e); return (profR(y1) * zkAt(y1) - profR(y0) * zkAt(y0)) / (y1 - y0); }, pt = (a, t) => { const y = t * H, R = profR(y) * .995, Z = R * zkAt(y), c = Math.cos(a), sn = Math.sin(a), nx = Z * c, ny = -(Z * dR(y) * c * c + R * dZ(y) * sn * sn), nz = R * sn, l = Math.hypot(nx, ny, nz) || 1; return [R * c, y, Z * sn, nx / l, ny / l, nz / l, 0]; };  
        for (let a = 0; a < SG; a++) for (let g = 0; g < RN; g++) { const a0 = a / SG * 6.2832, a1 = (a + 1) / SG * 6.2832, t0 = g / RN, t1 = (g + 1) / RN; for (const Q of [pt(a0, t1), pt(a0, t0), pt(a1, t1), pt(a1, t1), pt(a0, t0), pt(a1, t0)]) V.push(...Q); }
        const SW = Math.min(.07, w * .12), K = 60, ed = k => { const y = k / K * H, R = profR(y), s = dR(y), l = Math.hypot(1, s); return [R, y, R + SW / l, Math.max(0, y - s / l * SW)]; };
        for (const sg of [1, -1]) for (let k = 0; k < K; k++) { const A = ed(k), B = ed(k + 1); for (const Q of [[A[0], A[1], 1], [A[2], A[3], 2], [B[0], B[1], 1], [B[0], B[1], 1], [A[2], A[3], 2], [B[2], B[3], 2]]) V.push(sg * Q[0], Q[1], 0, 0, 0, 1, Q[2]); } }
      else if (m === 'cube' && RV.ball) {  
        const SG = 48, RN = 26, top = GEO.L > H * .9 ? 1 : .88, pt = (a, t) => { const y = t * H, R = profR(y) * .995, c = Math.cos(a), sn = Math.sin(a), ny = (2 * t - 1) * w / (H / 2); const l = Math.hypot(Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)), ny) || 1, nh = Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) / l; return [R * c, y, R * sn, c * nh, ny / l, sn * nh, 0]; };
        for (let a = 0; a < SG; a++) for (let g = 0; g < RN; g++) { const a0 = a / SG * 6.2832, a1 = (a + 1) / SG * 6.2832, t0 = g / RN * top, t1 = (g + 1) / RN * top; for (const Q of [pt(a0, t1), pt(a0, t0), pt(a1, t1), pt(a1, t1), pt(a0, t0), pt(a1, t0)]) V.push(...Q); } }
      else if (m === 'cube' && !MK.on) {   const e = .002, FN = filmOn() ? N - 1 : 1; for (let i = 0; i < FN; i++) { const x0 = -w + 2 * w * (i / FN), x1 = -w + 2 * w * ((i + 1) / FN), z0 = -d + 2 * d * (i / FN), z1 = -d + 2 * d * ((i + 1) / FN);
          q4([x0, H, d + e], [x1, H, d + e], [x1, 0, d + e], [x0, 0, d + e], 0, 1); q4([x1, H, -d - e], [x0, H, -d - e], [x0, 0, -d - e], [x1, 0, -d - e], 0, -1); q4([-w - e, H, z0], [-w - e, H, z1], [-w - e, 0, z1], [-w - e, 0, z0], -1, 0); q4([w + e, H, z1], [w + e, H, z0], [w + e, 0, z0], [w + e, 0, z1], 1, 0); }
          if (WT() > 0) {   const t = WT(), X = w + t, Z = d + t, up = (A, B, C, D) => { for (const P of [A, B, C, A, C, D]) V.push(P[0], P[1], P[2], 0, 1, 0, 0); };
            q4([-X, H, Z], [X, H, Z], [X, 0, Z], [-X, 0, Z], 0, 1); q4([X, H, -Z], [-X, H, -Z], [-X, 0, -Z], [X, 0, -Z], 0, -1); q4([-X, H, -Z], [-X, H, Z], [-X, 0, Z], [-X, 0, -Z], -1, 0); q4([X, H, Z], [X, H, -Z], [X, 0, -Z], [X, 0, Z], 1, 0);
            up([-X, H, d], [X, H, d], [X, H, Z], [-X, H, Z]); up([-X, H, -Z], [X, H, -Z], [X, H, -d], [-X, H, -d]); up([-X, H, -d], [-w, H, -d], [-w, H, d], [-X, H, d]); up([w, H, -d], [X, H, -d], [X, H, d], [w, H, d]); } }
      else if (m === 'cube') for (const g of segs) { const A = m2w(g[0], g[1]), B = m2w(g[2], g[3]), nl = Math.hypot(g[4] / w, g[5] / d) || 1; q4([A[0], H, A[2]], [B[0], H, B[2]], [B[0], 0, B[2]], [A[0], 0, A[2]], g[4] / w / nl, g[5] / d / nl); }
      else if (m === 'up' && !PJ.on) q4([-w, H, d + .001], [w, H, d + .001], [w, 0, d + .001], [-w, 0, d + .001], 0, 1);
      if (!GLS.buf) GLS.buf = gl.createBuffer(); GLS.n = V.length / 7; gl.bindBuffer(gl.ARRAY_BUFFER, GLS.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); }
  }
  

  const PJ = { on: false, p1: [1, 0, 0, 0], p2: [0, 1, 0, 0], p3: [0, 0, 0, 1], Mi: null, eye: [0, 0, 5], F: [0, 0, -1], wr: [1, 2], nq: [0, 0, 1, 0, 1, 1, 0, 1], ia: 1, pu: 1, kpx: 1, left: 0, top: 0, bg: new Float32Array(16) };
  function sortQuad(q, ia) { const P = [0, 1, 2, 3].map(i => [q[i * 2], q[i * 2 + 1]]), cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, cy = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4; return P.sort((a, b) => Math.atan2(a[1] - cy, (a[0] - cx) * ia) - Math.atan2(b[1] - cy, (b[0] - cx) * ia)); }    
  function pjSet(p1, p2, p3, pts) { const k = p3[3]; if (!(Math.abs(k) > 1e-9)) return false; p1 = p1.map(v => v / k); p2 = p2.map(v => v / k); p3 = p3.map(v => v / k);
    const ws = pts.map(P => p3[0] * P[0] + p3[1] * P[1] + p3[2] * P[2] + 1); if (!(Math.min(...ws) > .05)) return false;
    const M = [p1, p2, p3], det = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]); if (!(Math.abs(det) > 1e-9)) return false;
    const Mi = [[(M[1][1] * M[2][2] - M[1][2] * M[2][1]) / det, (M[0][2] * M[2][1] - M[0][1] * M[2][2]) / det, (M[0][1] * M[1][2] - M[0][2] * M[1][1]) / det], [(M[1][2] * M[2][0] - M[1][0] * M[2][2]) / det, (M[0][0] * M[2][2] - M[0][2] * M[2][0]) / det, (M[0][2] * M[1][0] - M[0][0] * M[1][2]) / det], [(M[1][0] * M[2][1] - M[1][1] * M[2][0]) / det, (M[0][1] * M[2][0] - M[0][0] * M[2][1]) / det, (M[0][0] * M[1][1] - M[0][1] * M[1][0]) / det]];
    const p4 = [p1[3], p2[3], 1], eye = Mi.map(r => -(r[0] * p4[0] + r[1] * p4[1] + r[2] * p4[2])), fl = Math.hypot(p3[0], p3[1], p3[2]) || 1; if (!eye.every(Number.isFinite)) return false;
    Object.assign(PJ, { on: true, p1, p2, p3, Mi, eye, F: [p3[0] / fl, p3[1] / fl, p3[2] / fl], wr: [Math.min(...ws), Math.max(...ws)] }); return true; }
  

  const RV = { on: false, prof: new Float32Array(64).fill(.8), tex: null, R1: .8, R2: .8 };
   
  let BAGSW = .4, BAGSG = 13.2 * .35;  
  const zkAt = y => RV.zf ? RV.zk * RV.zf(y) : RV.zk;
  const profR = y => { const t = cl(y / GEO.H, 0, 1) * 63, i = Math.min(62, t | 0), a = t - i; return RV.prof[i] * (1 - a) + RV.prof[i + 1] * a; };
  function solveRev() {
    RV.on = false; const r = CF.rev; if (!ART || CF.persp !== 'rev' || !r || !r.top || !r.bot) return false;
    const ia = ART.w / ART.h, f = 1.9, c1 = [r.top[0] * ia, r.top[1]], c2 = [r.bot[0] * ia, r.bot[1]], a1 = Math.max(.004, r.top[2] * ia), b1 = r.top[3], a2 = Math.max(.004, r.bot[2] * ia), b2 = r.bot[3];
    const dx = c2[0] - c1[0], dy = c2[1] - c1[1], dl = Math.hypot(dx, dy); if (dl < .01) return false;
    const rho = Math.atan2(-dx, dy), mids = (r.prof || []).filter(m => m[0] > .02 && m[0] < .98), amax = Math.max(a1, a2, ...mids.map(m => m[1] * ia)), R1 = .8 * a1 / amax;
    let th = Math.asin(cl((b1 / a1 + b2 / a2) / 2, .03, .97)), sn, cs, H, D, R2 = R1 * a2 / a1;
    for (let it = 0; it < 4; it++) { sn = Math.sin(th); cs = Math.max(.12, Math.cos(th)); H = dl / (a1 / R1 * cs); D = f * R1 / a1 + H / 2 * sn;
      for (let k = 0; k < 8; k++) { const zt = D - H / 2 * sn, zb = D + H / 2 * sn; H = 2 * dl / (f * cs * (1 / zt + 1 / zb)); D = f * R1 / a1 + H / 2 * sn; R2 = a2 * (D + H / 2 * sn) / f; }
       
      const yi = zz => f * (H / 2 * cs + zz * sn) / (H / 2 * sn + D - zz * cs), bm = Math.abs(yi(R2) - yi(-R2)) / 2; if (!(bm > 1e-6)) break; th = Math.asin(cl(Math.sin(th) * b2 / bm, .03, .97)); }
    sn = Math.sin(th); cs = Math.max(.12, Math.cos(th));
    if (!(H > .01 && D > 0 && Number.isFinite(H + D + R2))) return false;
    const zt = D - H / 2 * sn, zb = D + H / 2 * sn, yi1 = -f * (H / 2) * cs / zt, yi2 = f * (H / 2) * cs / zb, cp = [[0, R2], [H, R1]];
    for (const m of mids) { const yi = yi1 + m[0] * (yi2 - yi1), q = yi * D / (yi * sn - f * cs), y = q + H / 2, z = D - q * sn; if (y > H * .02 && y < H * .98) cp.push([y, Math.max(.01, m[1] * ia * z / f)]); } cp.sort((a, b) => a[0] - b[0]);
     
    const n = cp.length, tg = cp.map((c, i) => i === 0 ? (cp[1][1] - c[1]) / (cp[1][0] - c[0]) : i === n - 1 ? (c[1] - cp[i - 1][1]) / (c[0] - cp[i - 1][0]) : (cp[i + 1][1] - cp[i - 1][1]) / (cp[i + 1][0] - cp[i - 1][0])); let Rmax = 0, sg = 0;
    for (let k = 0; k < 64; k++) { const y = k / 63 * H; while (sg < n - 2 && y > cp[sg + 1][0]) sg++; const A = cp[sg], B = cp[sg + 1], hh = B[0] - A[0] || 1, t = cl((y - A[0]) / hh, 0, 1), t2 = t * t, t3 = t2 * t;
      const v = (2 * t3 - 3 * t2 + 1) * A[1] + (t3 - 2 * t2 + t) * hh * tg[sg] + (-2 * t3 + 3 * t2) * B[1] + (t3 - t2) * hh * tg[sg + 1]; RV.prof[k] = Math.max(.01, n > 2 ? v : A[1] + (B[1] - A[1]) * t); Rmax = Math.max(Rmax, RV.prof[k]); }
    const E = [0, H / 2 + D * sn, D * cs], Fw = [0, -sn, -cs], Rt = [1, 0, 0], Up = [0, cs, -sn], cr = Math.cos(rho), sr = Math.sin(rho), tx = c1[0] + sr * yi1, ty = c1[1] - cr * yi1;
    const row = v => [v[0], v[1], v[2], -(v[0] * E[0] + v[1] * E[1] + v[2] * E[2])], v1 = [0, 1, 2].map(i => f * (cr * Rt[i] + sr * Up[i]) + tx * Fw[i]), v2 = [0, 1, 2].map(i => f * (sr * Rt[i] - cr * Up[i]) + ty * Fw[i]);
    const pts = []; for (const x of [-Rmax, Rmax]) for (const y of [0, H]) for (const z of [-Rmax, Rmax]) pts.push([x, y, z]);
    if (!pjSet(row(v1), row(v2), row(Fw), pts)) return false;
    Object.assign(PJ, { ia, pu: a1 / R1, nq: [0, 0, 1, 0, 1, 1, 0, 1] }); GEO.w = GEO.d = Rmax; GEO.H = H; GEO.card = null; GEO.uv = [0, 0, 1, 1]; RV.on = true; RV.R1 = R1; RV.R2 = R2;
    const bytes = new Uint8Array(64); for (let k = 0; k < 64; k++) bytes[k] = cl(Math.round(RV.prof[k] / Rmax * 255), 0, 255);
    if (!RV.tex) RV.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, RV.tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 64, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (SV.length < 48 * 14 * 42) SV = new Float32Array(48 * 14 * 42); return true;
  }
  function solveBox() {
    PJ.on = false; if (!ART || !CF.persp || CF.persp === 'rev' || CF.quad.length !== 8 || !CF.back || CF.back.length !== 8) return false;
    const ia = ART.w / ART.h, n = sortQuad(CF.quad, ia), b = sortQuad(CF.back, ia), up = CF.place !== 'flat', len = (a, c) => Math.hypot((a[0] - c[0]) * ART.w, (a[1] - c[1]) * ART.h);
    const wpx = (len(n[0], n[1]) + len(n[3], n[2])) / 2, hpx = (len(n[0], n[3]) + len(n[1], n[2])) / 2, sc = 1.6 / Math.max(wpx, hpx, 1), w = wpx * sc / 2, H = up ? hpx * sc : CF.depth, d = up ? CF.depth / 2 : hpx * sc / 2;
    const X = up ? [[-w, H, d], [w, H, d], [w, 0, d], [-w, 0, d], [-w, H, -d], [w, H, -d], [w, 0, -d], [-w, 0, -d]] : [[-w, H, -d], [w, H, -d], [w, H, d], [-w, H, d], [-w, 0, -d], [w, 0, -d], [w, 0, d], [-w, 0, d]], U = n.concat(b).map(q => [q[0] * ia, q[1]]);
     
    const A = Array.from({ length: 11 }, () => new Float64Array(12)), row = (r, v) => { for (let i = 0; i < 11; i++) { for (let j = 0; j < 11; j++) A[i][j] += r[i] * r[j]; A[i][11] += r[i] * v; } };
    X.forEach((P, i) => { const [x, y, z] = P, [u, v] = U[i], k = i < 4 ? 8 : 1;   row([x, y, z, 1, 0, 0, 0, 0, -u * x, -u * y, -u * z].map(a => a * k), u * k); row([0, 0, 0, 0, x, y, z, 1, -v * x, -v * y, -v * z].map(a => a * k), v * k); });
    for (let i = 0; i < 11; i++) A[i][i] += 1e-10;
    for (let c = 0; c < 11; c++) { let b2 = c; for (let r = c + 1; r < 11; r++) if (Math.abs(A[r][c]) > Math.abs(A[b2][c])) b2 = r; if (Math.abs(A[b2][c]) < 1e-14) return false; [A[c], A[b2]] = [A[b2], A[c]]; for (let r = 0; r < 11; r++) if (r !== c) { const f = A[r][c] / A[c][c]; if (f) for (let k = c; k < 12; k++) A[r][k] -= f * A[c][k]; } }
    const q = A.map((r, i) => r[11] / r[i]); if (!q.every(Number.isFinite)) return false;
    if (!pjSet([q[0], q[1], q[2], q[3]], [q[4], q[5], q[6], q[7]], [q[8], q[9], q[10], 1], X)) return false;
    Object.assign(PJ, { nq: [].concat(...n), ia, pu: (wpx / ART.h) / (2 * w) });
    GEO.w = w; GEO.H = H; GEO.d = d; GEO.card = null; GEO.uv = [0, 0, 1, 1]; return true;
  }
  function layout() {
    const m = mode();
    RV.on = RV.ball = RV.bag = false; RV.zf = null; RV.zk = 1;   RV.rg = 14; if (solveRev() || solveBox()) { GEO.L = cl(CF.level, .05, 1) * GEO.H * (m === 'flat' ? .97 : 1); buildMask(); return; }
    if (m === 'cube') { GEO.w = CF.w / 2; GEO.d = CF.d / 2; GEO.H = CF.h; GEO.card = null; GEO.uv = [0, 0, 1, 1];
      if (CF.form === 'sphere' && freeOn()) GEO.d = GEO.w;  
      else if (CF.form === 'sphere') {  
        const HK = holdOn() ? Math.cbrt(cl(CF.level, .05, 1)) : 1,   R = CF.w / 2 * HK, bytes = new Uint8Array(64); GEO.d = GEO.w = R; GEO.H = CF.h * HK; for (let k = 0; k < 64; k++) { const t = k / 63 * 2 - 1; RV.prof[k] = Math.max(.012, R * Math.sqrt(Math.max(0, 1 - t * t))); bytes[k] = cl(Math.round(RV.prof[k] / R * 255), 0, 255); }
        RV.on = RV.ball = true; RV.R1 = RV.R2 = .012; RV.rg = 30; if (!RV.tex) RV.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, RV.tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 64, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
        for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); if (SV.length < 48 * 30 * 42) SV = new Float32Array(48 * 30 * 42); }
      if (CF.form === 'bag') {  
        const R = CF.w / 2, bytes = new Uint8Array(128), HG = CF.bagStyle === 'hang'; RV.zk = cl(CF.d / CF.w, .15, 1) * (HG ? .62 : .5); GEO.w = R; GEO.d = R * RV.zk; GEO.H = CF.h; if (HG) { const H0 = CF.h; RV.zf = y => { const t = cl((y / H0 - .12) / .78, 0, 1); return 1 - .52 * t * t * (3 - 2 * t); }; }   for (let k = 0; k < 64; k++) { const t = k / 63 * 2 - 1; RV.prof[k] = Math.max(.012, R * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(t), t < 0 ? 10 : 4)))); bytes[2 * k] = cl(Math.round(RV.prof[k] / R * 255), 0, 255); bytes[2 * k + 1] = cl(Math.round((RV.zf ? RV.zf(k / 63 * CF.h) : 1) * 255), 0, 255);   }
        RV.on = RV.bag = true; RV.R1 = RV.R2 = .012; RV.rg = 30; if (!RV.tex) RV.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, RV.tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE_ALPHA, 64, 1, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, bytes);
        for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); if (SV.length < 48 * 30 * 42) SV = new Float32Array(48 * 30 * 42); }
      if (CF.form === 'image' && SHAPE) { const b = region(), a = Math.max(.05, (b[3] - b[1]) * SHAPE.h) / Math.max(.05, (b[2] - b[0]) * SHAPE.w), mx = Math.max(CF.w, CF.d) / 2; if (a > 1) { GEO.d = mx; GEO.w = mx / a; } else { GEO.w = mx; GEO.d = mx * a; } } }
    else {
      const b = region(), u0 = b[0], v0 = b[1], rw = Math.max(4, (b[2] - u0) * ART.w), rh = Math.max(4, (b[3] - v0) * ART.h), s = 1.6 / Math.max(rw, rh), cw = ART.w * s, ch = ART.h * s;
      GEO.w = rw * s / 2;
      if (m === 'up') { GEO.H = rh * s; GEO.d = CF.depth / 2; const x0 = -GEO.w - u0 * cw, y1 = GEO.H + v0 * ch, z = GEO.d + .002;
        GEO.card = { P: [[x0, y1, z], [x0 + cw, y1, z], [x0 + cw, y1 - ch, z], [x0, y1 - ch, z]], c: [x0 + cw / 2, y1 - ch / 2, z], cw, ch }; }
      else { GEO.d = rh * s / 2; GEO.H = CF.depth; const x0 = -GEO.w - u0 * cw, z0 = -GEO.d - v0 * ch, y = GEO.H + .002;
        GEO.card = { P: [[x0, y, z0], [x0 + cw, y, z0], [x0 + cw, y, z0 + ch], [x0, y, z0 + ch]], c: [x0 + cw / 2, y, z0 + ch / 2], cw, ch }; }
      GEO.uv = [u0, v0, b[2] - u0, b[3] - v0];
    }
    GEO.L = cl(CF.level, .05, 1) * GEO.H * (m === 'flat' ? .97 : 1); if (RV.ball && holdOn()) GEO.L = GEO.H;
    buildMask(); if (VOL) volGeo();
  }
  function viewLimits() { const m = mode(); return m === 'cube' ? { y: null, p: [.03, 1.45], dy: .6, dp: .42 } : m === 'up' ? { y: [-.6, .6], p: [-.4, .5], dy: 0, dp: .04 } : { y: [-.55, .55], p: [.85, 1.555], dy: 0, dp: 1.3 }; }
  function resetView() { const v = viewLimits(); ST.yaw = CF.yaw != null ? CF.yaw : v.dy; ST.pitch = CF.pitch != null ? CF.pitch : v.dp; clampView(); ST.vy = ST.vp = 0; }
  function clampView() { const v = viewLimits(); if (v.y) ST.yaw = cl(ST.yaw, v.y[0], v.y[1]); ST.pitch = cl(ST.pitch, v.p[0], v.p[1]); }

   
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const CAM = { eye: [0, 1, 3], R: [1, 0, 0], U: [0, 1, 0], F: [0, 0, -1], dist: 3, mvp: new Float32Array(16), asp: 1, off: 0 };
  function camera() {
    if (VOL) return volCam();
    if (PJ.on) {  
      const cw = EMB ? cv.width : cv.clientWidth || 1, ch = EMB ? cv.height : cv.clientHeight || 1, aw = EMB ? cw : Math.max(50, cw - PAD), ia = PJ.ia, kpx = EMB ? Math.min(aw / ia, ch) : Math.min(aw / ia, ch) * .94 * cl(CF.zoom, .4, 3), F = PJ.F, R = norm(cross(F, Math.abs(F[1]) > .95 ? [0, 0, -1] : [0, 1, 0])), U = cross(R, F);
      const left = (aw - ia * kpx) / 2 + (EMB ? 0 : dot(ST.O, R) * PJ.pu * kpx), top = (ch - kpx) / 2 - (EMB ? 0 : dot(ST.O, U) * PJ.pu * kpx), su = kpx * 2 / cw, ou = left * 2 / cw - 1, sv = -kpx * 2 / ch, ov = 1 - top * 2 / ch, n = PJ.wr[0] * .3, f = PJ.wr[1] * 3, A = (f + n) / (f - n), B = -2 * f * n / (f - n), p1 = PJ.p1, p2 = PJ.p2, p3 = PJ.p3, M = CAM.mvp;
      for (let c = 0; c < 4; c++) { M[c * 4] = su * p1[c] + ou * p3[c]; M[c * 4 + 1] = sv * p2[c] + ov * p3[c]; M[c * 4 + 2] = A * p3[c] + (c === 3 ? B : 0); M[c * 4 + 3] = p3[c]; }
      PJ.bg.set([su, 0, 0, 0, 0, sv, 0, 0, 0, 0, 0, 0, ou, ov, 0, 1]); PJ.kpx = kpx; PJ.left = left; PJ.top = top;
      CAM.eye = PJ.eye; CAM.F = F; CAM.R = R; CAM.U = U; CAM.asp = cw / ch; CAM.off = 0; CAM.dist = Math.hypot(PJ.eye[0], PJ.eye[1] - GEO.H / 2, PJ.eye[2]); return; }
    const m = mode(), asp0 = cv.width / Math.max(1, cv.height), EC = !!EMB && m !== 'cube',   pr = EMB ? 0 : cl(PAD / Math.max(1, cv.clientWidth), 0, .6), asp = asp0 * (1 - pr); CAM.asp = asp0; CAM.off = -pr;
    let tg = m === 'cube' ? [0, GEO.H * .4, 0] : GEO.card.c.slice();
    let dist = m === 'cube' ? Math.hypot(GEO.w + WT(), GEO.H * .6, GEO.d + WT())   * 1.12 / (TH * Math.min(1, asp)) : Math.max(GEO.card.ch / 2 / TH, GEO.card.cw / 2 / (TH * asp)) * (EC ? 1 : 1.12);
    if (!EC) dist /= cl(CF.zoom, .4, 3); CAM.dist = dist;
    const cp = EC ? 1 : Math.cos(ST.pitch), sp = EC ? 0 : Math.sin(ST.pitch), dir = EC ? [0, 0, 1] : [cp * Math.sin(ST.yaw), sp, cp * Math.cos(ST.yaw)];
     
    const oc = EC ? [0, 0, 0] : OC(), eye = sub(add(tg, mul(dir, dist)), oc); tg = sub(tg, oc);
    const F = norm(sub(tg, eye)); let R = norm(cross(F, [0, 1, 0])), U = cross(R, F); CAM.Rh = R;
    if (ST.th) {   const c = Math.cos(ST.th), s = Math.sin(ST.th), R2 = add(mul(R, c), mul(U, s)), U2 = add(mul(U, c), mul(R, -s)); R = R2; U = U2; }
    CAM.eye = eye; CAM.F = F; CAM.R = R; CAM.U = U;
    const n = Math.max(.05, dist * .05), f = dist * 6, t = 1 / TH, M = CAM.mvp;
    const V = [R[0], U[0], -F[0], 0, R[1], U[1], -F[1], 0, R[2], U[2], -F[2], 0, -dot(R, eye), -dot(U, eye), dot(F, eye), 1];
    const P = [t / asp0, 0, 0, 0, 0, t, 0, 0, -CAM.off, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0];
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += P[k * 4 + r] * V[c * 4 + k]; M[c * 4 + r] = s; }
  }
  

  const v2t = p => [(p[0] - VOL.box.dw / 2) * VOL.k, p[1] * VOL.k, (VOL.box.dd / 2 - p[2]) * VOL.k], t2v = (p, o) => { o[0] = p[0] / VOL.k + VOL.box.dw / 2; o[1] = p[1] / VOL.k; o[2] = VOL.box.dd / 2 - p[2] / VOL.k; return o; };
  function volBox(b) { b = b || {}; for (const q of ['dw', 'dh', 'dd']) if (b[q] > 0) VOL.box[q] = +b[q]; if (b.mul > 0) VOL.mul = +b.mul;   VOL.k = 1.7 * (VOL.mul || 1) / VOL.box.dw; CF.w = VOL.box.dw * VOL.k; CF.d = VOL.box.dd * VOL.k; CF.h = VOL.box.dh * VOL.k; CF.form = 'rect'; CF.place = 'up'; VOL.cam0 = null; }
  const volCfg = c => { c = Object.assign({}, c); for (const k of ['place', 'sel', 'quad', 'wand', 'persp', 'back', 'rev', 'depth', 'form', 'ssel', 'squad', 'swand', 'w', 'd', 'h', 'freeHold', 'bagStyle', 'void', 'yaw', 'pitch', 'zoom', 'pool']) delete c[k]; if (c.wallMat === 'bag' || c.wallMat === 'none') c.wallMat = 'plain';   return c; };
  function volCam() { const B = VOL.box, W = VOL.W, H = VOL.H, c = VOL.cam || VOL.cam0 || (VOL.cam0 = { pos: [B.dw / 2, B.dh * .55, -2.4 * Math.max(B.dw, B.dh)], f: [0, 0, 1], r: [1, 0, 0], u: [0, 1, 0], F: H * 1.7, s: 1, cx0: W / 2, cy0: H * .45 });  
    const eye = v2t(c.pos), R = [c.r[0], c.r[1], -c.r[2]], U = [c.u[0], c.u[1], -c.u[2]], F = [c.f[0], c.f[1], -c.f[2]], t = WT() + .05, X = GEO.w + t, Z = GEO.d + t, Y1 = GEO.H * 1.15 + .05; let zn = 1e9, zf = -1e9;
    for (let q = 0; q < 8; q++) { const z = ((q & 1 ? X : -X) - eye[0]) * F[0] + ((q & 2 ? Y1 : -.05) - eye[1]) * F[1] + ((q & 4 ? Z : -Z) - eye[2]) * F[2]; if (z < zn) zn = z; if (z > zf) zf = z; }  
    const dc = Math.hypot(eye[0], eye[1] - GEO.H / 2, eye[2]), n = Math.max(zn * .5, dc * .05, 1e-3), f = Math.max(zf * 2, n * 4), A = (f + n) / (f - n), Bz = -2 * f * n / (f - n), sF = (c.s == null ? 1 : c.s) * c.F, a = 2 * c.cx0 / W - 1, b = 2 * sF / W, cc = 1 - 2 * c.cy0 / H, e = 2 * sF / H, M = CAM.mvp, eF = dot(eye, F), eR = dot(eye, R), eU = dot(eye, U);
    for (let j = 0; j < 3; j++) { M[j * 4] = a * F[j] + b * R[j]; M[j * 4 + 1] = cc * F[j] + e * U[j]; M[j * 4 + 2] = A * F[j]; M[j * 4 + 3] = F[j]; }
    M[12] = -(a * eF + b * eR); M[13] = -(cc * eF + e * eU); M[14] = -A * eF + Bz; M[15] = -eF;
    CAM.eye = eye; CAM.F = F; CAM.R = R; CAM.U = U; CAM.Rh = R; CAM.dist = dc; CAM.asp = W / H; CAM.off = 0; CAM.zA = A; CAM.zB = Bz; }
   
  function ray(px, py) { const r = EMB ? { left: 0, top: 0, width: cv.width, height: cv.height }   : cv.getBoundingClientRect(); if (PJ.on) { const x = (px - r.left - PJ.left) / PJ.kpx, y = (py - r.top - PJ.top) / PJ.kpx, D = PJ.Mi.map(m => m[0] * x + m[1] * y + m[2]), sg = dot(D, PJ.F) < 0 ? -1 : 1; return { o: PJ.eye, d: norm(mul(D, sg)) }; } const  nx = ((px - r.left) / r.width * 2 - 1 - CAM.off) * CAM.asp * TH, ny = (1 - (py - r.top) / r.height * 2) * TH;
    return { o: CAM.eye, d: norm(add(CAM.F, add(mul(CAM.R, nx), mul(CAM.U, ny)))) }; }
  function hitBox(rw, lo, hi) { let tn = 0, tf = 1e9; for (let k = 0; k < 3; k++) { const inv = 1 / (rw.d[k] || 1e-9); let a = (lo[k] - rw.o[k]) * inv, b = (hi[k] - rw.o[k]) * inv; if (a > b) [a, b] = [b, a]; tn = Math.max(tn, a); tf = Math.min(tf, b); } return tf > tn ? tn : -1; }
  function hitSurface(rw) { if (Math.abs(rw.d[1]) < 1e-5) return null; const t = (GEO.L - rw.o[1]) / rw.d[1]; if (t <= 0) return null; const x = rw.o[0] + rw.d[0] * t, z = rw.o[2] + rw.d[2] * t; return Math.abs(x) <= GEO.w && Math.abs(z) <= GEO.d ? [x, z] : null; }

   
  const bil = (h, x, z) => { const gx = cl((x / (2 * GEO.w) + .5) * (N - 1), 0, N - 1.001), gz = cl((z / (2 * GEO.d) + .5) * (N - 1), 0, N - 1.001), i = gx | 0, j = gz | 0, a = gx - i, b = gz - j, k = j * N + i; return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + N] * (1 - a) + h[k + N + 1] * a) * b; };
  const hAt = (x, z) => bil(SIM.h, x, z) * (BG.free ? bil(DF, x, z) : 1) + (BG.on ? bil(BG, x, z) : 0);
   
  function bulge() { const T2 = Math.max(holdOn() ? .5 : 0,   Math.max(0, cl(CF.tension, 0, 1) - .3) / .7), MT = CF.liquid === 'metal', RL = RV.on ? profR(GEO.L) : 0, FR = freeOn(), key = [T2, MT, FR, FR ? CF.tension + CF.form : 0, GEO.w, GEO.d, GEO.L, RL, MK.on ? MK.segs.length : 0, MK.act.length && MK.act.reduce((a, b) => a + b, 0)].join() + (poolOn() ? ',p' + PL.nc : ''); if (BG.key === key) return; BG.key = key; BG.on = T2 > 0 || FR; BG.free = FR; BG.fill(0); DF.fill(1); if (!BG.on) return;
    if (FR) {  
      const m = Math.min(GEO.w, GEO.d), ball = CF.form === 'sphere', R = ball ? m : cl(GEO.L * (.35 + 1.5 * cl(CF.tension, 0, 1)), .03, m * .95);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i; if (!MK.act[k]) { DF[k] = 0; BG[k] = -GEO.L; continue; } const u = i / (N - 1), v = j / (N - 1); let dd;
        if (MK.on) dd = Math.max(0, sdAt(u, v)) * 2 * m; else { const qx = Math.max(R - Math.min(u, 1 - u) * 2 * GEO.w, 0), qz = Math.max(R - Math.min(v, 1 - v) * 2 * GEO.d, 0); dd = R - Math.hypot(qx, qz); }
        const q = cl(1 - dd / R, 0, 1), pr = dd <= 0 ? 0 : Math.sqrt(1 - q * q); DF[k] = pr; BG[k] = -GEO.L * (1 - pr); } return; }
    const m = RV.on ? RL * zkAt(GEO.L) : Math.min(GEO.w, GEO.d), R = Math.max(1e-4, T2 * .42 * m), D = Math.min(R * .55, GEO.L * .45) * (MT ? 1 : .3);   let sm = 0, n = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i; if (!MK.act[k]) continue; const u = i / (N - 1), v = j / (N - 1), dd = RV.on ? Math.max(0, RL - Math.hypot((u * 2 - 1) * GEO.w, (v * 2 - 1) * GEO.d / zkAt(GEO.L))) * zkAt(GEO.L) : MK.on ? Math.max(0, sdAt(u, v)) * 2 * m : Math.min(u * 2 * GEO.w, (1 - u) * 2 * GEO.w, v * 2 * GEO.d, (1 - v) * 2 * GEO.d), q = cl(1 - dd / R, 0, 1); BG[k] = -D * (1 - Math.sqrt(1 - q * q)); sm += BG[k]; n++; }
    if (poolOn()) {   const C = PL.c, S = PL.sum.fill(0); for (let k = 0; k < N * N; k++) if (MK.act[k]) S[C[k]] += BG[k]; for (let k = 0; k < N * N; k++) if (MK.act[k]) BG[k] -= S[C[k]] * PL.inv[C[k]]; return; }
    sm /= n || 1; for (let k = 0; k < N * N; k++) if (MK.act[k]) BG[k] -= sm; }
  

  const FTH = [.8, .9, 1.6, 300];  
  function froth(dt) { const h = SIM.h, LP = SIM.l, A = MK.act, FR = BG.free, W = holdOn() ? 0 : Math.min(1, cl(CF.wave, 0, 2.5)), dx = 2 * GEO.w / (N - 1), dz = 2 * GEO.d / (N - 1), dec = Math.exp(-dt * 1.6);
    for (let k = 0; k < N * N; k++) FO[k] = A[k] ? FO[k] * dec : 0;
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const k = j * N + i; if (!A[k]) continue; const df = FR ? DF[k] : 1, c = h[k];
      const sx = ((A[k + 1] ? h[k + 1] : c) - (A[k - 1] ? h[k - 1] : c)) / (2 * dx) * df, sz = ((A[k + N] ? h[k + N] : c) - (A[k - N] ? h[k - N] : c)) / (2 * dz) * df, sl = Math.hypot(sx, sz);
      const e = cl((sl - FTH[0]) / FTH[0], 0, 1) * (LP[k] < 0 ? 1 : .25) * W; if (!(e > 0)) continue; FO[k] = Math.max(FO[k], Math.min(1, e * FTH[2]));   } }
  

  const BL = { on: false, key: '', NU: 96, NV: 49, LM: 12, n: 168, rip: 0, c: [0, 0, 0], Ru: 1, lift: 0, T: [0, 0, 0], M: new Float32Array(16), s: 0, kap: 0, gam: 0, K: { g: 1.5, nl: 1, lim: .7, cap: 3, pull: 1.1, srnd: .8,   lean: 1, leanMax: 1.1, glob: [.35, .8], sig: [.85, 1.6], dmax: [1.25, .42], soft: [1.7, .8], sharp: [1.3, .28],     gath: .35,       loss: .25, w1: 1, w1min: 3, z1: .9, keep: .6, w1h: 2.2, cgap: 50, cmin: .35, pin: 0, tail: .85, tp: [4, 10], rnd: [9, 2] }   }, SHP = new Float64Array(169), SHN = new Float64Array(169);
  { const fac = n => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }; for (let l = 0; l <= 12; l++) for (let m = 0; m <= l; m++) SHN[l * 13 + m] = Math.sqrt((2 * l + 1) / (4 * Math.PI) * fac(l - m) / fac(l + m)); }
   
  function shAll(x, y, z, out, o) { const LM = BL.LM, ct = cl(y, -1, 1), st = Math.sqrt(Math.max(0, 1 - ct * ct)), ps = Math.atan2(z, x), P = SHP; let k = o;
    for (let m = 0; m <= LM; m++) { let pmm = 1; for (let i = 1; i <= m; i++) pmm *= -(2 * i - 1) * st; P[m * 13 + m] = pmm; if (m < LM) P[(m + 1) * 13 + m] = ct * (2 * m + 1) * pmm; for (let l = m + 2; l <= LM; l++) P[l * 13 + m] = ((2 * l - 1) * ct * P[(l - 1) * 13 + m] - (l + m - 1) * P[(l - 2) * 13 + m]) / (l - m); }
    for (let l = 1; l <= LM; l++) for (let m = -l; m <= l; m++) { const am = Math.abs(m), nn = SHN[l * 13 + am] * P[l * 13 + am]; out[k++] = m === 0 ? nn : m > 0 ? nn * Math.SQRT2 * Math.cos(am * ps) : nn * Math.SQRT2 * Math.sin(am * ps); } }
  function blobBuild() { const SS = freeOn() && mode() === 'cube'; if (!((holdOn() || SS) && mode() === 'cube')) { BL.on = BL.sess = false; BL.key = ''; return; } BL.sess = SS;
    const ten = cl(CF.tension, 0, 1), key = [CF.form, GEO.w, GEO.d, GEO.H, GEO.L, ten, MK.on ? MK.segs.length : 0, SS ? 's' + CF.liquid : ''].join(); BL.on = true; if (key === BL.key) return; BL.key = key;
    const n = BL.n, NU = BL.NU, NV = BL.NV, NVT = NU * NV; if (!BL.a) { BL.a = new Float64Array(n); BL.v = new Float64Array(n); BL.l = new Float64Array(n); BL.om2 = new Float64Array(n); BL.be = new Float64Array(n); BL.C = new Float64Array(n * n); BL.PX = [new Float64Array(n), new Float64Array(n), new Float64Array(n)]; BL.pa = new Float64Array(n); BL.pv = new Float64Array(n); BL.F = new Float64Array(n);
      BL.B = new Float32Array(NVT * n); BL.dir = new Float32Array(NVT * 3); BL.r0 = new Float32Array(NVT); BL.P = new Float32Array(NVT * 3); BL.V = new Float32Array(NVT * 6); BL.I = new Uint16Array((NV - 1) * NU * 6); BL.rho = new Float32Array(256); BL.e = new Float32Array(NVT); BL.g = new Float32Array(NVT); BL.wq = new Float32Array(NVT); BL.rr = new Float32Array(NVT); BL.bs = new Uint8Array(NVT); BL.sh = new Float32Array(NU); BL.SV = new Float32Array((NU * 4 + 1) * 5); BL.SI = new Uint16Array(NU * 3 * 6 + NU * 3);
      let k = 0; for (let l = 1; l <= BL.LM; l++) for (let m = -l; m <= l; m++) BL.l[k++] = l; k = 0; for (let j = 0; j < NV - 1; j++) for (let i = 0; i < NU; i++) { const p0 = j * NU + i, p1 = j * NU + (i + 1) % NU, p2 = p0 + NU, p3 = p1 + NU; BL.I[k++] = p0; BL.I[k++] = p2; BL.I[k++] = p1; BL.I[k++] = p1; BL.I[k++] = p2; BL.I[k++] = p3; }
       
      const Y = new Float64Array(n), QY = 64, QP = 128, wq = (2 / QY) * (2 * Math.PI / QP), cap = -Math.cos(.5); for (let jy = 0; jy < QY; jy++) { const y = -1 + (jy + .5) * 2 / QY, st = Math.sqrt(1 - y * y); for (let ip = 0; ip < QP; ip++) { const ps = (ip + .5) * 2 * Math.PI / QP, x = st * Math.cos(ps), z = st * Math.sin(ps); shAll(x, y, z, Y, 0);
        for (let i = 0; i < n; i++) { BL.PX[0][i] += wq * x * Y[i]; BL.PX[1][i] += wq * y * Y[i]; BL.PX[2][i] += wq * z * Y[i]; } if (y < cap) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) BL.C[i * n + j] += wq * Y[i] * Y[j]; } } }
     
    const f = CF.form, a = GEO.w, c = GEO.d, b = (RV.ball ? GEO.H : GEO.L) / 2, pe = 2 + 6 * (1 - ten) * (1 - ten), p = f === 'sphere' || f === 'ellipse' ? 2 : f === 'round' ? Math.min(4, pe) : pe, q = f === 'sphere' ? 2 : pe;
    for (let t = 0; t < 256; t++) { const th = t / 256 * 2 * Math.PI, cx = Math.cos(th), sz = Math.sin(th); let r = Math.pow(Math.pow(Math.abs(cx / a), p) + Math.pow(Math.abs(sz / c), p), -1 / p);
      if (f === 'image' && MK.on && MK.ax === 'xz') { let rr = 0; const mx = Math.hypot(a, c); for (let q2 = 1; q2 <= 96; q2++) { const R = mx * q2 / 96, gi = Math.round((R * cx / (2 * a) + .5) * (N - 1)), gj = Math.round((R * sz / (2 * c) + .5) * (N - 1)); if (gi < 0 || gj < 0 || gi >= N || gj >= N || !MK.act[gj * N + gi]) break; rr = R; } r = Math.max(.05 * Math.min(a, c), rr); } BL.rho[t] = r; }
    if (f === 'image') { const t0 = BL.rho.slice(); for (let t = 0; t < 256; t++) { let sm = 0; for (let d = -4; d <= 4; d++) sm += t0[(t + d + 256) % 256]; BL.rho[t] = sm / 9; } }
    BL.rOf = (x, y, z) => { const tt = (Math.atan2(z, x) / (2 * Math.PI) + 1) % 1 * 256, t0 = Math.floor(tt) % 256, fr = tt - Math.floor(tt), ro = BL.rho[t0] * (1 - fr) + BL.rho[(t0 + 1) % 256] * fr; return Math.pow(Math.pow(Math.hypot(x, z) / ro, q) + Math.pow(Math.abs(y) / b, q), -1 / q); };
    BL.lift = b * .22; BL.c = [0, b, 0]; BL.Ru = Math.cbrt(a * c * b); let fl = 0;
    if (SS) { 

      const L = GEO.L, mt = CF.liquid === 'metal', kp = mt ? .45 + .4 * ten : cl(-.7 + 1.5 * ten, -.7, .8), Rr = L / (1 + kp), yr = kp * Rr, s0 = kp < 0 ? Math.sqrt(1 - kp * kp) : 1, yp = L * .45, tmx = Math.hypot(a, c) * 1.6 + L; let mn = 1e9; for (let t = 0; t < 256; t++) mn = Math.min(mn, BL.rho[t]); const Rh = Math.min(Rr, mn / s0);
      const ins = (x, y, z) => { if (y < 0 || y > L) return false; const tt = (Math.atan2(z, x) / (2 * Math.PI) + 1) % 1 * 256, t0 = Math.floor(tt) % 256, fr = tt - Math.floor(tt), ro = BL.rho[t0] * (1 - fr) + BL.rho[(t0 + 1) % 256] * fr, u = (y - yr) / Rr; return Math.hypot(x, z) <= ro * (1 - Rh / mn * (s0 - Math.sqrt(Math.max(0, 1 - u * u)))); };  
      BL.rOf = (x, y, z) => { let lo = 0, hi = tmx; for (let q2 = 0; q2 < 26; q2++) { const m = (lo + hi) / 2; if (ins(x * m, yp + y * m, z * m)) lo = m; else hi = m; } return lo; };  
      BL.lift = 0; BL.c = [0, yp, 0]; BL.Ru = Math.cbrt(a * c * L / 2); fl = cl(1 - L / Math.min(a, c), 0, .8);  
       
      BL.J0 = Math.round((NV - 1) * .3); BL.phc = new Float32Array(NU); for (let i = 0; i < NU; i++) { const th = i / NU * 2 * Math.PI, cx = Math.cos(th), sz = Math.sin(th); let lo = 0, hi = tmx; for (let q2 = 0; q2 < 26; q2++) { const m = (lo + hi) / 2; if (ins(cx * m, 1e-5 * L, sz * m)) lo = m; else hi = m; } BL.phc[i] = Math.atan2(-yp, Math.max(lo, 1e-4)); } }
    for (let j = 0; j < NV; j++) { let ph = -Math.PI / 2 + Math.PI * j / (NV - 1), dph = Math.PI / (NV - 1); for (let i = 0; i < NU; i++) { if (SS) { const J0 = BL.J0, pc = BL.phc[i], H2 = Math.PI / 2; if (j < J0) { ph = -H2 + (pc + H2) * j / J0; dph = (pc + H2) / J0; } else { const t = (j - J0) / (NV - 1 - J0); ph = pc + (H2 - pc) * ((1 - fl) * t + fl * t * t); dph = (H2 - pc) * ((1 - fl) + 2 * fl * t) / (NV - 1 - J0); } } const th = i / NU * 2 * Math.PI, k = j * NU + i, x = Math.cos(ph) * Math.cos(th), y = Math.sin(ph), z = Math.cos(ph) * Math.sin(th); BL.dir[k * 3] = x; BL.dir[k * 3 + 1] = y; BL.dir[k * 3 + 2] = z; BL.r0[k] = BL.rOf(x, y, z); BL.rr[k] = BL.r0[k] / BL.Ru; BL.wq[k] = Math.cos(ph) * dph * (2 * Math.PI / NU); BL.bs[k] = SS ? (j < BL.J0 ? 1 : j === BL.J0 ? 2 : 0) : 0;   shAll(x, y, z, BL.B, k * n); } }
    { let s3 = 0; for (let k = 0; k < NVT; k++) s3 += BL.wq[k] * BL.r0[k] * BL.r0[k] * BL.r0[k]; BL.v3 = s3; let sw = 0; for (let k = 0; k < NVT; k++) sw += BL.wq[k]; BL.Rm = Math.cbrt(s3 / sw); BL.rb = BL.rb && BL.rb.length === NVT ? BL.rb : new Float32Array(NVT); BL.rnd = 0; BL.vol0 = 0; BL.gk = -1; }  
    BL.a.fill(0); BL.v.fill(0); blobPhys(); }
  function blobPhys() { const ten = cl(CF.tension, 0, 1), mt = CF.liquid === 'metal', R = BL.Ru * .05, sig = (mt ? .54 : .24) * Math.max(.03, ten), rho = mt ? 13534 : 1000, s = sig / (rho * R * R * R), nu = 1e-6 * Math.pow(10, 5 * cl(CF.calm, 0, 1));
    BL.s = s; BL.kap = 340 * s * BL.K.pin;   BL.gam = BL.kap * (.1 + .6 * cl(CF.calm, 0, 1)) / Math.sqrt(4 * s);  
    for (let i = 0; i < BL.n; i++) { const l = BL.l[i]; BL.om2[i] = l * (l - 1) * (l + 2) * s; BL.be[i] = (l - 1) * (2 * l + 1) * nu / (R * R) + BL.K.loss; if (l === 1) { const w1 = Math.max(BL.K.w1min, BL.K.w1 * Math.sqrt(8 * s)) * (!ST.rel && ST.auto == null ? BL.K.w1h : 1);   BL.om2[i] = w1 * w1; BL.be[i] = BL.K.loss + BL.K.z1 * w1; }     } }
  function blobStep(dt, A) { blobBuild(); if (!BL.on) return; if (BL.sess) A = [A[0], 0, A[2]];   blobPhys(); dt = Math.min(dt, .05); const n = BL.n, a = BL.a, v = BL.v, C = BL.C, pa = BL.pa, pv = BL.pv, F = BL.F, W = cl(CF.wave, 0, 2.5), PX = BL.PX;
    const K = BL.K, G = K.g * W / BL.Ru, LIM = K.lim; for (let i = 0; i < n; i++) F[i] = -(A[0] * PX[0][i] + A[1] * PX[1][i] + A[2] * PX[2][i]) * G; 

    const HY = BL.sess && ST.rel && ST.auto == null && PT.tank && PT.tank.coast;   if ((!ST.rel || HY) && ST.auto == null && K.keep > 0) { const kT = BL.Ru * 3 / (4 * Math.PI), O0 = ST.O0 || [0, 0, 0], d0 = [ST.O[0] - O0[0], ST.O[1] - O0[1], ST.O[2] - O0[2]]  , Dl = Math.hypot(d0[0], d0[1], d0[2]), Dm = 1.5 * LIM * BL.Ru / K.keep, ds = Dl > 1e-9 ? Dm * Math.tanh(Dl / Dm) / Dl : 1, D = [d0[0] * ds, d0[1] * ds, d0[2] * ds];   for (let k = 0; k < 3; k++) { if (HY && k !== 1) continue; let N = 0; for (let i = 0; i < 3; i++) N += PX[k][i] * PX[k][i]; if (N < 1e-12) continue; const c = K.keep * D[k] / (kT * N); for (let i = 0; i < 3; i++) F[i] -= BL.om2[i] * c * PX[k][i]; } }  
    

    const NLK = BL.sess ? cl(GEO.L / Math.min(GEO.w, GEO.d) * 1.2 - .2, 0, 1) : 1;   if (K.nl > 0 && NLK > 0 && (A[0] || A[1] || A[2])) { const B = BL.B, E = BL.e, g = BL.g, D = BL.dir, NVT = BL.NU * BL.NV; for (let k = 0; k < NVT; k++) { let e = 0; const o = k * n; for (let i = 0; i < n; i++) e += B[o + i] * a[i]; e = LIM * Math.tanh(e / LIM); E[k] = e; g[k] = BL.wq[k] * (A[0] * D[k * 3] + A[1] * D[k * 3 + 1] + A[2] * D[k * 3 + 2]) * (BL.rr[k] * (1 + e) - 1) * G * K.nl * NLK; }
      for (let k = 0; k < NVT; k++) { const gk = g[k]; if (gk === 0) continue; const o = k * n; for (let i = 0; i < n; i++) F[i] -= gk * B[o + i]; } }
     
    const LMX = BL.LM, wm = Math.sqrt(BL.om2[n - 1] + LMX * BL.kap * 1.2 + 1), rm0 = LMX * BL.gam * 1.2, ns = cl(Math.ceil(dt * Math.max(wm * 4, rm0 * 3)), 1, 400), h = dt / ns, gam = Math.min(BL.gam, .4 / h / (LMX * 1.2)), kw = Math.min(1, .25 / (wm * h) / (wm * h)), ex = BL.ex || (BL.ex = new Float64Array(n)); for (let i = 0; i < n; i++) ex[i] = Math.exp(-2 * BL.be[i] * h);  
    const PIN = BL.kap > 0; if (!PIN) { pa.fill(0); pv.fill(0); } for (let q = 0; q < ns; q++) { if (PIN) for (let i = 0; i < n; i++) { let sa = 0, sv = 0; const o = i * n; for (let j = 0; j < n; j++) { sa += C[o + j] * a[j]; sv += C[o + j] * v[j]; } pa[i] = sa; pv[i] = sv; }
      for (let i = 0; i < n; i++) { v[i] = (v[i] + (F[i] - (BL.om2[i] * a[i] + BL.l[i] * BL.kap * pa[i]) * kw - BL.l[i] * gam * pv[i]) * h) * ex[i]; a[i] += v[i] * h; } }
    let ok = true; for (let i = 0; i < n; i++) if (!Number.isFinite(a[i]) || !Number.isFinite(v[i])) ok = false; if (!ok) { a.fill(0); v.fill(0); BL.bad = (BL.bad || 0) + 1; }
    { let e = 0; for (let i = 3; i < n; i++) e += a[i] * a[i]; if (e > BL.K.cap) { const k = Math.sqrt(BL.K.cap / e); for (let i = 3; i < n; i++) { a[i] *= k; v[i] *= k; } } }    
    { let p = 0; for (let i = 0; i < n; i++) if (BL.l[i] >= 5) p += v[i] * v[i]; const tg = cl(Math.sqrt(p) * .9 - .03, 0, 1);   BL.rip += (tg - BL.rip) * Math.min(1, dt * (tg > BL.rip ? 12 : 2.5)); if (BL.rip < 1e-4) BL.rip = 0; }  
    const kT = BL.Ru * 3 / (4 * Math.PI); for (let k = 0; k < 3; k++) { let t = 0; for (let i = 0; i < n; i++) t += a[i] * PX[k][i]; BL.T[k] = LIM * BL.Ru * Math.tanh(t * kT / (LIM * BL.Ru)); } if (BL.sess) {   BL.up = Math.max(0, -BL.T[1]); BL.T[1] = 0; } else BL.up = 0;  
    { const m = cl(Math.hypot(BL.T[0], BL.sess ? BL.up : BL.T[1], BL.T[2]) / (LIM * BL.Ru), 0, 1),   tg = cl(m * 2.5, 0, 1), R2 = BL.K.rnd; BL.rnd += (tg - BL.rnd) * Math.min(1, dt * (tg > BL.rnd ? R2[0] : R2[1])); if (BL.rnd < 1e-4) BL.rnd = 0; }  
    for (const o of ITEMS) { if (o.held) continue; if (BL.sess && BL.pf) { sessKeep(o); continue; } const c = BL.c, dx = o.p[0] - c[0], dy = o.p[1] - c[1], dz = o.p[2] - c[2], rr = Math.hypot(dx, dy, dz); if (rr < 1e-6) continue; const rm = Math.max(.02, BL.rOf(dx / rr, dy / rr, dz / rr) * .86 - rOf(o) * .4); if (rr > rm) { const k = rm / rr; o.p[0] = c[0] + dx * k; o.p[1] = c[1] + dy * k; o.p[2] = c[2] + dz * k; o.v[0] *= .9; o.v[1] *= .9; o.v[2] *= .9; } } }
   
  function blobPoke(x, y, z, imp) { if (!BL.on) return; const Y = BL.pa; shAll(x, y, z, Y, 0); for (let i = 0; i < BL.n; i++) { const l = BL.l[i]; BL.v[i] -= imp * l * Y[i] * Math.exp(-l * (l + 1) * .015); } }
  function blobRay(rw, imp) { if (!BL.on) return false; let best = -1, bd = 1e9; const P = BL.P; for (let k = 0; k < BL.NU * BL.NV; k++) { const vx = P[k * 3] - rw.o[0], vy = P[k * 3 + 1] - rw.o[1], vz = P[k * 3 + 2] - rw.o[2], t = vx * rw.d[0] + vy * rw.d[1] + vz * rw.d[2], d = Math.hypot(vx - rw.d[0] * t, vy - rw.d[1] * t, vz - rw.d[2] * t) + t * .02; if (t > 0 && d < bd) { bd = d; best = k; } }
    if (best < 0 || bd > .12 + CAM.dist * .02 + 1) return false; const k = best, vx = P[k * 3] - rw.o[0], vy = P[k * 3 + 1] - rw.o[1], vz = P[k * 3 + 2] - rw.o[2], t = vx * rw.d[0] + vy * rw.d[1] + vz * rw.d[2]; if (Math.hypot(vx - rw.d[0] * t, vy - rw.d[1] * t, vz - rw.d[2] * t) > .12) return false; blobPoke(BL.dir[k * 3], BL.dir[k * 3 + 1], BL.dir[k * 3 + 2], imp); return true; }
   
  function blobMesh() { const n = BL.n, NU = BL.NU, NV = BL.NV, a = BL.a, B = BL.B, P = BL.P, V = BL.V, c = BL.c, ly = BL.lift, LIM = BL.K.lim; let s3 = 0;
    

    const T = BL.T, tl = Math.hypot(T[0], T[1], T[2]), tm = cl(tl / (LIM * BL.Ru), 0, 1), tk = BL.sess ? 0 : BL.K.tail * tm,   tp = BL.K.tp[0] + BL.K.tp[1] * tm, tx = tl > 1e-9 ? -T[0] / tl : 0, ty = tl > 1e-9 ? -T[1] / tl : 0, tz = tl > 1e-9 ? -T[2] / tl : 0, rw = BL.rnd * (BL.sess ? BL.K.srnd * cl(GEO.L / Math.min(GEO.w, GEO.d) * 2 - 1, 0, 1) : 1),   Rm = BL.Rm, D = BL.dir, rb = BL.rb;
    for (let k = 0; k < NU * NV; k++) { let e = 0; const o = k * n; for (let i = 3; i < n; i++) e += B[o + i] * a[i]; e = LIM * Math.tanh(e / LIM); const g = tk > 0 ? tk * Math.pow(Math.max(0, (1 + D[k * 3] * tx + D[k * 3 + 1] * ty + D[k * 3 + 2] * tz) * .5), tp) : 0, b = BL.r0[k] + (Rm - BL.r0[k]) * rw, r3 = b * (1 + e) * (1 + g); rb[k] = r3; BL.e[k] = e; s3 += BL.wq[k] * r3 * r3 * r3; }
    const sc = s3 > 0 ? Math.cbrt(BL.v3 / s3) : 1;  
    for (let k = 0; k < NU * NV; k++) { const r = rb[k] * sc; P[k * 3] = c[0] + T[0] + BL.dir[k * 3] * r; P[k * 3 + 1] = c[1] + T[1] + ly + BL.dir[k * 3 + 1] * r; P[k * 3 + 2] = c[2] + T[2] + BL.dir[k * 3 + 2] * r; }
    if (BL.sess) blobSess();
    for (const j of [0, NV - 1]) { let sx = 0, sy = 0, sz = 0; for (let i = 0; i < NU; i++) { const k = (j === 0 ? 1 : NV - 2) * NU + i; sx += P[k * 3]; sy += P[k * 3 + 1]; sz += P[k * 3 + 2]; } const k0 = j * NU, dy = P[k0 * 3 + 1] - sy / NU; for (let i = 0; i < NU; i++) { const k = k0 + i; P[k * 3] = sx / NU; P[k * 3 + 2] = sz / NU; P[k * 3 + 1] = sy / NU + dy; } }  
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = j * NU + i, o = k * 6; let nx, ny, nz; if (j === 0 || j === NV - 1) { nx = 0; ny = j ? 1 : -1; nz = 0; const k1 = (j ? NV - 2 : 1) * NU, kx0 = k1, kx1 = k1 + NU / 2, kz0 = k1 + NU / 4, kz1 = k1 + 3 * NU / 4, sg = j ? 1 : -1, rr = Math.max(1e-4, Math.hypot(P[kx0 * 3] - P[kx1 * 3], P[kx0 * 3 + 2] - P[kx1 * 3 + 2])); nx = -sg * (P[kx0 * 3 + 1] - P[kx1 * 3 + 1]) / rr * sg; nz = -sg * (P[kz0 * 3 + 1] - P[kz1 * 3 + 1]) / rr * sg; }
      else { const kl = j * NU + (i + NU - 1) % NU, kr = j * NU + (i + 1) % NU, kd = BL.sess && BL.bs[k] === 2 ? k : k - NU, ku = k + NU, ax = P[kr * 3] - P[kl * 3], ay = P[kr * 3 + 1] - P[kl * 3 + 1], az = P[kr * 3 + 2] - P[kl * 3 + 2], bx = P[ku * 3] - P[kd * 3], by = P[ku * 3 + 1] - P[kd * 3 + 1], bz = P[ku * 3 + 2] - P[kd * 3 + 2]; nx = by * az - bz * ay; ny = bz * ax - bx * az; nz = bx * ay - by * ax; if (!BL.sess && nx * BL.dir[k * 3] + ny * BL.dir[k * 3 + 1] + nz * BL.dir[k * 3 + 2] < 0) { nx = -nx; ny = -ny; nz = -nz; }   }
      if (BL.sess && BL.bs[k] === 1) { nx = nz = 0; ny = -1; } const L = Math.hypot(nx, ny, nz) || 1; V[o] = P[k * 3]; V[o + 1] = P[k * 3 + 1]; V[o + 2] = P[k * 3 + 2]; V[o + 3] = nx / L; V[o + 4] = ny / L; V[o + 5] = nz / L; }
    const M = CAM.mvp, W = BL.M; for (let r = 0; r < 4; r++) { W[r] = M[r]; W[4 + r] = M[4 + r]; W[8 + r] = M[8 + r]; W[12 + r] = M[r] * T[0] + M[4 + r] * (T[1] + ly) + M[8 + r] * T[2] + M[12 + r]; } }
  

  function meshVol(P, I, cx, cy, cz) { let vol = 0; for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, d = I[t + 2] * 3, ax = P[a] - cx, ay = P[a + 1] - cy, az = P[a + 2] - cz, bx = P[b] - cx, by = P[b + 1] - cy, bz = P[b + 2] - cz, dx = P[d] - cx, dy = P[d + 1] - cy, dz = P[d + 2] - cz; vol += ax * (by * dz - bz * dy) + ay * (bz * dx - bx * dz) + az * (bx * dy - by * dx); } return Math.abs(vol) / 6; }
  function blobSess() { const P = BL.P, NU = BL.NU, NV = BL.NV, NT = NU * NV, L = GEO.L, cx = BL.c[0] + BL.T[0], cz = BL.c[2] + BL.T[2], bs = BL.bs, ten = cl(CF.tension, 0, 1), mt = CF.liquid === 'metal', K = BL.K;
    

    

    let up = Math.min((BL.up || 0) / K.keep, L * K.pull), hx = -BL.T[0] * K.lean, hz = -BL.T[2] * K.lean; { const hl = Math.hypot(hx, hz), hm = K.leanMax * (L + up); if (hl > hm) { hx *= hm / hl; hz *= hm / hl; } }
    

    const st = mt ? .3 + .7 * ten : ten, mx = a => a[0] + (a[1] - a[0]) * st, glob = mx(K.glob), dm = L * mx(K.dmax) * cl(+CF.pullMax || 1, .2, 1.5); { const cm = mx(K.soft), dl = Math.hypot(up, hx, hz) * cm;   if (dl > 1e-9) { const k = cm * dm * Math.tanh(dl / dm) / dl; up *= k; hx *= k; hz *= k; } }
    const gk = BL.gk >= 0 && BL.gk < NT && !bs[BL.gk] ? BL.gk : NT - 1, gx = P[gk * 3], gy = Math.max(P[gk * 3 + 1], .35 * L), gz = P[gk * 3 + 2], hl = Math.hypot(hx, hz), sg = Math.max(mx(K.sig) * Math.max(Math.min(GEO.w, GEO.d), L), (1 - glob) * Math.hypot(up, hl) / (mx(K.sharp) * cl(+CF.tipMax || 1, .2, 1.5))), sy = 1 + K.gath * Math.min(1, hl / L), tq = Math.hypot(up, hx, hz) / L, nt = Math.min(.5, tq * (mt ? .3 : .5 - .2 * ten)), on = tq > 1e-5, sm = BL.sm || (BL.sm = new Float32Array(NT));
    if (!BL.vol0) {   const Q = new Float32Array(NT * 3); for (let k = 0; k < NT; k++) { Q[k * 3] = BL.dir[k * 3] * BL.r0[k]; Q[k * 3 + 1] = bs[k] ? 0 : Math.max(0, BL.c[1] + BL.dir[k * 3 + 1] * BL.r0[k]); Q[k * 3 + 2] = BL.dir[k * 3 + 2] * BL.r0[k]; } BL.vol0 = meshVol(Q, BL.I, 0, BL.c[1], 0); }
    for (let k = 0; k < NT; k++) { const o = k * 3; let y = P[o + 1]; if (bs[k] || y < 0) y = 0; sm[k] = 0; if (on && y > 0) { const dx = P[o] - gx, dy = y - gy, dz = P[o + 2] - gz, yn = Math.min(1, y / gy), wy = yn * yn * (3 - 2 * yn), w = wy * (glob + (1 - glob) / (1 + (dx * dx + dy * dy + dz * dz) / (sg * sg))), sn = Math.min(1, y / L), f = 1 - nt * sn * sn * (3 - 2 * sn), ax = cx + hx * wy * glob;  
        P[o] = ax + (P[o] - cx) * f + hx * (w - wy * glob); P[o + 2] = cz + hz * wy * glob + (P[o + 2] - cz) * f + hz * (w - wy * glob); y = y * sy + up * w; sm[k] = w; } P[o + 1] = y; }
     
    const pf = BL.pf || (BL.pf = new Float32Array(NV * 4)), rc = BL.rc || (BL.rc = new Float32Array(NV * 2)); for (let j = 0; j < NV; j++) { let sx = 0, sz = 0; for (let i = 0; i < NU; i++) { const k = (j * NU + i) * 3; sx += P[k]; sz += P[k + 2]; } rc[j * 2] = j < BL.J0 ? cx : sx / NU; rc[j * 2 + 1] = j < BL.J0 ? cz : sz / NU; }
    const vv = meshVol(P, BL.I, cx, L * .3, cz), s = vv > 1e-9 ? cl(Math.sqrt(BL.vol0 / vv), .5, 1.6) : 1; for (let k = 0; k < NT; k++) { const o = k * 3, j = (k / NU) | 0, ax = rc[j * 2], az = rc[j * 2 + 1]; P[o] = ax + (P[o] - ax) * s; P[o + 2] = az + (P[o + 2] - az) * s; }
    if (on) {   const ex = gx + hx - P[gk * 3], ez = gz + hz - P[gk * 3 + 2], el = Math.hypot(ex, ez), em = .6 * Math.max(GEO.w, GEO.d), ek = el > em ? em / el : 1; for (let k = 0; k < NT; k++) { const w = sm[k]; if (w > 0) { P[k * 3] += ex * ek * w; P[k * 3 + 2] += ez * ek * w; } } for (let j = BL.J0; j < NV; j++) { let sx = 0, sz = 0; for (let i = 0; i < NU; i++) { const k = (j * NU + i) * 3; sx += P[k]; sz += P[k + 2]; } rc[j * 2] = sx / NU; rc[j * 2 + 1] = sz / NU; } }
     
    let top = 0; for (let j = BL.J0; j < NV; j++) { let ys = 0, rm = 1e9; const ax = rc[j * 2], az = rc[j * 2 + 1]; for (let i = 0; i < NU; i++) { const k = j * NU + i, r = Math.hypot(P[k * 3] - ax, P[k * 3 + 2] - az); ys += P[k * 3 + 1]; if (r < rm) rm = r; } pf[j * 4] = ys / NU; pf[j * 4 + 1] = ax - cx; pf[j * 4 + 2] = az - cz; pf[j * 4 + 3] = rm; if (ys / NU > top) top = ys / NU; }
    BL.top = top; BL.cen = [cx + hx * .4, BL.c[1] * sy + up * .3, cz + hz * .4];  
     
    const sh = BL.sh; sh.fill(0); for (let k = 0; k < NT; k++) { const r = Math.hypot(P[k * 3] - cx, P[k * 3 + 2] - cz), i = k % NU; if (r > sh[i]) sh[i] = r; } }
   
  function sessKeep(o) { const pf = BL.pf; if (!pf || !(BL.top > 0)) return; const r = rOf(o), p = o.p, NV = BL.NV, J0 = BL.J0; p[1] = cl(p[1], Math.min(r * .5, BL.top * .3), Math.max(BL.top - r * .6, BL.top * .5)); let j = J0; while (j < NV - 2 && pf[(j + 1) * 4] < p[1]) j++;
    const y0 = pf[j * 4], y1 = pf[(j + 1) * 4], t = y1 > y0 ? cl((p[1] - y0) / (y1 - y0), 0, 1) : 0, ax = pf[j * 4 + 1] * (1 - t) + pf[(j + 1) * 4 + 1] * t, az = pf[j * 4 + 2] * (1 - t) + pf[(j + 1) * 4 + 2] * t, R = Math.max(.01, (pf[j * 4 + 3] * (1 - t) + pf[(j + 1) * 4 + 3] * t) * .86 - r * .4), dx = p[0] - BL.c[0] - ax, dz = p[2] - BL.c[2] - az, d = Math.hypot(dx, dz); if (d > R) { const k = R / d; p[0] = BL.c[0] + ax + dx * k; p[2] = BL.c[2] + az + dz * k; o.v[0] *= .9; o.v[2] *= .9; } }
   
  function blobPick(rw) { let best = -1, bd = 1e9; const P = BL.P; for (let k = 0; k < BL.NU * BL.NV; k++) { if (BL.bs[k]) continue; const vx = P[k * 3] - rw.o[0], vy = P[k * 3 + 1] - rw.o[1], vz = P[k * 3 + 2] - rw.o[2], t = vx * rw.d[0] + vy * rw.d[1] + vz * rw.d[2], d = Math.hypot(vx - rw.d[0] * t, vy - rw.d[1] * t, vz - rw.d[2] * t) + t * .02; if (t > 0 && d < bd) { bd = d; best = k; } } return best; }
  function blobHit(rw) { const k = blobPick(rw); if (k < 0) return false; const P = BL.P, vx = P[k * 3] - rw.o[0], vy = P[k * 3 + 1] - rw.o[1], vz = P[k * 3 + 2] - rw.o[2], t = vx * rw.d[0] + vy * rw.d[1] + vz * rw.d[2]; return Math.hypot(vx - rw.d[0] * t, vy - rw.d[1] * t, vz - rw.d[2] * t) < .06 * Math.max(GEO.w, GEO.d, GEO.L); }
  function blobVol() { if (!BL.on) return 0; blobMesh(); if (BL.sess) return meshVol(BL.P, BL.I, BL.c[0] + BL.T[0], GEO.L * .3, BL.c[2] + BL.T[2]); const P = BL.P, I = BL.I, c = [BL.c[0], BL.c[1] + BL.lift, BL.c[2]]; let vol = 0; for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, d = I[t + 2] * 3, ax = P[a] - c[0], ay = P[a + 1] - c[1], az = P[a + 2] - c[2], bx = P[b] - c[0], by = P[b + 1] - c[1], bz = P[b + 2] - c[2], dx = P[d] - c[0], dy = P[d + 1] - c[1], dz = P[d + 2] - c[2]; vol += ax * (by * dz - bz * dy) + ay * (bz * dx - bx * dz) + az * (bx * dy - by * dx); } return Math.abs(vol) / 6; }
  const cM = () => BL.on ? BL.M : CAM.mvp;  
  function slope(x, z) { const e = GEO.w * 2 / N; return [(hAt(x + e, z) - hAt(x - e, z)) / (2 * e), (hAt(x, z + e) - hAt(x, z - e)) / (2 * e)]; }
  function poke(x, z, amt, rad) { const gx = (x / (2 * GEO.w) + .5) * (N - 1), gz = (z / (2 * GEO.d) + .5) * (N - 1), R = rad || 2.5, r = Math.ceil(R * 2);
    const pc = poolOn() ? PL.c[MK.near[cl(Math.round(gz), 0, N - 1) * N + cl(Math.round(gx), 0, N - 1)]] : -1;  
    for (let j = Math.max(0, Math.floor(gz - r)); j <= Math.min(N - 1, Math.ceil(gz + r)); j++) for (let i = Math.max(0, Math.floor(gx - r)); i <= Math.min(N - 1, Math.ceil(gx + r)); i++) if (MK.act[j * N + i] && (pc < 0 || PL.c[j * N + i] === pc)) { const q = ((i - gx) ** 2 + (j - gz) ** 2) / (R * R); SIM.h[j * N + i] += amt * Math.exp(-q); } }
  

  function zCalm() { const A = MK.act, n = cl(Math.round(1 / (RV.zk * RV.zk)), 1, 10), K = .25; for (let p = 0; p < n; p++) for (const f of [SIM.h, SIM.v]) for (let i = 0; i < N; i++) for (let j = 0; j < N - 1; j++) { const a = j * N + i, b = a + N; if (A[a] && A[b]) { const d = (f[b] - f[a]) * K; f[a] += d; f[b] -= d; } } }
  function simStep(dt, ax, az) {
    const h = SIM.h, v = SIM.v, A = MK.act, C2 = 58 * 58, K = .6 * CF.wave * (1 + 1.4 * (ST.vio || 0)), dmp = Math.exp(-(.25 + CF.calm * 2.2) * dt), lo = -GEO.L + .01, hi = RV.on ? Math.max(.0005, GEO.H * .995 - GEO.L) : Math.max(.02, GEO.H * (VOL && VOL.cap ? VOL.cap : 1.12)   - GEO.L),   SW = CF.ambient === 'swell' && !QL.still   ? CF.ambK : 0, FRE = BG.free, TS = Math.max(0, cl(CF.tension, 0, 1) - .3), NU = 20 * TS * TS, LP = SIM.l;    
    if (poolOn()) {   const C = PL.c, cu = PL.cu, cv = PL.cv, cg = PL.cg, LM = PL.lim, S = PL.sum.fill(0), IV = PL.inv;
      for (let j = 0; j < N; j++) { const V = j / (N - 1);
        for (let i = 0; i < N; i++) { const k = j * N + i; if (!A[k]) continue; const c = h[k], cc = C[k];
          const lap = (i && A[k - 1] ? h[k - 1] : c) + (i < N - 1 && A[k + 1] ? h[k + 1] : c) + (j && A[k - N] ? h[k - N] : c) + (j < N - 1 && A[k + N] ? h[k + N] : c) - 4 * c; LP[k] = lap;
          const df = FRE ? DF[k] : 1;
          v[k] = (v[k] + (C2 * (FRE ? Math.max(.06, df) : 1) * lap + (ax * (i / (N - 1) - cu[cc]) + az * (V - cv[cc])) * K * cg[cc] + (SW ? SW * (1.5 * Math.sin(i * .172 + j * .094 - ST.t * 2.2) + 1.8 * Math.sin(i * .3 - j * .093 - ST.t * 3.1 + 1.7)) : 0)) * dt) * dmp * (FRE ? 1 - Math.min(.9, (1 - df) * (1 - df) * 40 * dt) : 1); } }
      for (let k = 0; k < N * N; k++) if (A[k]) { const cc = C[k], L = LM[cc]; h[k] = cl(h[k] + (v[k] + NU * LP[k]) * dt, Math.max(lo, -L), Math.min(hi, L)); S[cc] += h[k]; }
      for (let k = 0; k < N * N; k++) if (A[k]) h[k] -= S[C[k]] * IV[C[k]];    
      return; }
    for (let j = 0; j < N; j++) { const Z = j / (N - 1) - .5;
      for (let i = 0; i < N; i++) { const k = j * N + i; if (!A[k]) continue; const c = h[k];
        const lap = (i && A[k - 1] ? h[k - 1] : c) + (i < N - 1 && A[k + 1] ? h[k + 1] : c) + (j && A[k - N] ? h[k - N] : c) + (j < N - 1 && A[k + N] ? h[k + N] : c) - 4 * c; LP[k] = lap;
        const df = FRE ? DF[k] : 1;
        v[k] = (v[k] + (C2 * (FRE ? Math.max(.06, df) : 1) * lap + (ax * (i / (N - 1) - .5) + az * Z) * K + (SW ? SW * (1.5 * Math.sin(i * .172 + j * .094 - ST.t * 2.2) + 1.8 * Math.sin(i * .3 - j * .093 - ST.t * 3.1 + 1.7)) : 0)) * dt) * dmp * (FRE ? 1 - Math.min(.9, (1 - df) * (1 - df) * 40 * dt) : 1); } }
    let m = 0, n = 0; for (let k = 0; k < N * N; k++) if (A[k]) { h[k] = cl(h[k] + (v[k] + NU * LP[k]) * dt, lo, hi); m += h[k]; n++; } m /= n || 1;
    for (let k = 0; k < N * N; k++) if (A[k]) h[k] -= m;             
    if (VOL && VOL.cap) for (let k = 0; k < N * N; k++) if (A[k] && h[k] > hi) h[k] = hi;  
  }

   
  function texOf(layer) { if (layer.frames && layer.frames.length > 1 && typeof amArtFrameIdx === 'function') return texOf(layer.frames[amArtFrameIdx(layer, ST.t * 1000)]);   if (layer.__tx && layer.__gl === gl) return layer.__tx; const t = gl.createTexture(), au = gl.getParameter(gl.ACTIVE_TEXTURE); gl.activeTexture(gl.TEXTURE0);   gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, layer.img); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.activeTexture(au); layer.__tx = t; layer.__gl = gl; return t; }
  function flatOf(art) { if (art.layers.length === 1) return art.layers[0]; if (art.__flat) return art.__flat; const c = mkc(art.w, art.h), x = c.getContext('2d');
    for (const l of art.layers) if (!l.hid) { x.globalAlpha = l.op == null ? 1 : l.op; x.drawImage(l.img, l.x, l.y, l.w, l.h); } return art.__flat = { img: c, w: art.w, h: art.h }; }
  const rOf = o => .11 * CF.isz * (o.size || 1);
   
  

  const bagFit = (y, ux, uz, kr) => { let m = 1e9; for (let i = -4; i <= 4; i++) { const dy = kr * i / 4, yy = y + dy; if (yy < 0) { m = Math.min(m, -1); continue; } const zk = zkAt(Math.min(yy, GEO.H)), w = Math.sqrt(Math.max(0, kr * kr - dy * dy)) * Math.sqrt(ux * ux + uz * uz / (zk * zk)); m = Math.min(m, (yy > GEO.H ? 0 : profR(yy)) - w); } return m; };
  const bagDir = p => { const rr = Math.hypot(p[0], p[2] / zkAt(p[1])); return [rr, rr > 1e-6 ? p[0] / rr : 1, rr > 1e-6 ? p[2] / zkAt(p[1]) / rr : 0]; };
    const bagGap = (o, k) => { const [rr, ux, uz] = bagDir(o.p); return bagFit(o.p[1], ux, uz, rOf(o) * (k || 1)) - rr; };
  function bagPush(o, r) { const p = o.p, kr = r * .85, top = GEO.H - Math.min(kr, GEO.H * .2); const [rr, ux, uz] = bagDir(p);
    p[1] = Math.min(p[1], top); for (let q = 0; q < 24 && bagFit(p[1], ux, uz, kr) < 0 && p[1] < top; q++) { p[1] = Math.min(top, p[1] + kr * .1); if (o.v[1] < 0) o.v[1] = 0; }  
    const R = Math.max(0, bagFit(p[1], ux, uz, kr)); if (rr > R) { const zk = zkAt(p[1]), k = R / rr; let nx = ux, nz = uz / zk; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; const vn = o.v[0] * nx + o.v[2] * nz; p[0] *= k; p[2] *= k; if (vn > 0) { o.v[0] -= 1.4 * vn * nx; o.v[2] -= 1.4 * vn * nz; } } }
  function maskPush(o, r) { if (RV.bag && r > .01) return bagPush(o, r);   if (RV.on) { if (RV.ball || RV.bag) o.p[1] = Math.min(o.p[1], GEO.H - Math.min(r, GEO.H * .2));   const p = o.p, R = Math.max(0, profR(p[1]) - Math.min(r * .8, profR(p[1]) * .6)), zk = zkAt(p[1]), rr = Math.hypot(p[0], p[2] / zk); if (rr > R) { const k = rr > 1e-6 ? R / rr : 0; let nx = rr > 1e-6 ? p[0] / rr : 0, nz = rr > 1e-6 ? p[2] / zk / rr : 0; if (zk !== 1) {   nz /= zk; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; } const vn = o.v[0] * nx + o.v[2] * nz; p[0] *= k; p[2] *= k; if (vn > 0) { o.v[0] -= 1.4 * vn * nx; o.v[2] -= 1.4 * vn * nz; } } return; } if (BG.free && !MK.on) {   const p = o.p; for (let q = 0; q < 12 && bil(DF, p[0], p[2]) < .45; q++) { p[0] *= .96; p[2] *= .96; o.v[0] *= .8; o.v[2] *= .8; } return; } if (!MK.on) return; const xy = MK.ax === 'xy', su = 2 * GEO.w, sv = xy ? GEO.H : 2 * GEO.d, p = o.p, u = p[0] / su + .5, v = xy ? 1 - p[1] / GEO.H : p[2] / sv + .5, sc = (su + sv) / 2, m = Math.min(r * .8, sc * .2), s = sdAt(u, v) * sc; if (s >= m) return;
    const e = 1.5 / MN; let gu = (sdAt(u + e, v) - sdAt(u - e, v)) / su, gv = (sdAt(u, v + e) - sdAt(u, v - e)) / sv; if (Math.hypot(gu, gv) < 1e-6) { const b = m2w(MK.best[0], MK.best[1]); gu = b[0] - p[0]; gv = xy ? -(b[1] - p[1]) : b[2] - p[2]; } const L2 = Math.hypot(gu, gv) || 1; gu /= L2; gv /= L2;
    const k = Math.min(.06, m - s), a2 = xy ? 1 : 2, sg = xy ? -1 : 1; p[0] += gu * k; p[a2] += sg * gv * k; const vn = o.v[0] * gu + o.v[a2] * sg * gv; if (vn < 0) { o.v[0] -= 1.4 * vn * gu; o.v[a2] -= 1.4 * vn * sg * gv; } }
  function spot() { if (RV.on) { const y = Math.min(GEO.H * .95, GEO.L + .12), a = Math.random() * 6.2832, rr = Math.random() * .6 * profR(y); return [Math.cos(a) * rr, y, Math.sin(a) * rr * zkAt(y)]; } let u = .15 + Math.random() * .7, v = .15 + Math.random() * .7; if (MK.on) { let ok = false; for (let k = 0; k < 50 && !ok; k++) { u = .1 + Math.random() * .8; v = .1 + Math.random() * .8; ok = sdAt(u, v) > .05; } if (!ok) [u, v] = MK.best; }
    const p = m2w(u, v); if (MK.ax === 'xz') p[1] = mode() === 'up' ? GEO.H * .94 : GEO.H + .25 + Math.random() * .3; else p[2] = (Math.random() - .5) * GEO.d * 1.4; return p; }
  function addItem(art, o) { o = o || {}; const L = flatOf(art), m = Math.max(L.img.width, L.img.height);
    const it = { art, L, ax: L.img.width / m, ay: L.img.height / m, size: o.size || 1, den: o.den > 0 ? +o.den : .6, mode: MODES.includes(o.mode) ? o.mode : CF.drop, state: 'air', ang: isFinite(+o.ang) ? +o.ang : 0, yaw: o.yaw != null && isFinite(+o.yaw) ? +o.yaw : Math.random() * 6.28  , ph: Math.random() * 6.28, p: Array.isArray(o.p) && o.p.length === 3 && o.p.every(v => isFinite(+v)) ? o.p.map(Number) : spot(), v: [0, 0, 0] };
    it.state = it.p[1] > GEO.L ? 'air' : 'water'; ITEMS.push(it); changed(); return ITEMS.length - 1; }
  

  const IT = amItems({ dim: 3, get grav() { return GRAV; }, time: () => ST.t, radius: o => rOf(o), surf: (x, z) => GEO.L + hAt(x, z), slope: (x, z) => slope(x, z), splash: (x, z, a, r) => poke(x, z, a, r), floor: r => Math.min(r, GEO.H * .45), right: () => [CAM.R[0], CAM.R[2]], grip: (o, fl) => o.p[1] <= fl + .01 || MK.ax === 'xy' ? 1 : .2,
    confine(o, r, fl) { const w = GEO.w, d = GEO.d, p = o.p, v = o.v;
      const rx = Math.min(r * .8, w * .9), rz = Math.min(r * .8, d * .9);
      if (p[0] < -w + rx) { p[0] = -w + rx; v[0] = Math.abs(v[0]) * .4; } if (p[0] > w - rx) { p[0] = w - rx; v[0] = -Math.abs(v[0]) * .4; }
      if (p[2] < -d + rz) { p[2] = -d + rz; v[2] = Math.abs(v[2]) * .4; } if (p[2] > d - rz) { p[2] = d - rz; v[2] = -Math.abs(v[2]) * .4; }
      if (p[1] < fl) { p[1] = fl; if (v[1] < 0) v[1] = -v[1] * .25; }
      if (VOL && p[1] > GEO.H - r * .5) { p[1] = GEO.H - r * .5; if (v[1] > 0) v[1] = 0; }  
      if (o.state === 'water' || MK.ax === 'xy' || RV.on) maskPush(o, r); } });
  function itemsStep(dt, ax, ay, az) { IT.step(ITEMS, dt, [ax, ay, az]); if (RV.bag) for (const o of ITEMS) if (!o.held && o.state !== 'air') bagPush(o, rOf(o));   }

   
  function step(dt) { if (ST.auto != null) { const b = BL.on ? (ST.aO || (ST.aO = BL.sess ? [ST.O[0], 0, ST.O[2]] : ST.O.slice())) : [0, 0, 0];   ST.Ot = [b[0] + Math.sin((ST.t - ST.auto) * 2.0944) * .12, b[1], b[2]]; } else ST.aO = null;  
    ST.t += dt;
    if (!PT.orbit) { ST.yaw += ST.vy * dt; ST.pitch += ST.vp * dt; const k = Math.exp(-3 * dt); ST.vy *= k; ST.vp *= k; clampView(); }
    const A = [0, 0, 0];
    if (BL.on && PT.tank && !PT.tank.coast && !ST.rel && PT.tank.pv && PT.tank.lt != null) { 

      const tk = PT.tank, sp = Math.hypot(tk.pv[0], BL.sess ? 0 : tk.pv[1], tk.pv[2]);   if (sp > BL.K.cmin && performance.now() - tk.lt > BL.K.cgap && !(BL.sess && ST.Ot[1] > .05 * GEO.L)) {   tk.coast = true; ST.rel = true; ST.Vw = tk.pv.slice(); if (BL.sess) ST.Vw[1] = 0; ST.wasRel = false; cv.classList.remove('drag');   } }
    if (BL.on && ST.rel && ST.auto == null) {  
      if (!ST.wasRel) {  
        const V = ST.Vw || [0, 0, 0]; if (Math.hypot(V[0], V[1], V[2]) > Math.hypot(ST.Ov[0], ST.Ov[1], ST.Ov[2])) ST.Ov = V.slice(); }
      const tau = .05 * Math.pow(30, cl(CF.glide, 0, 1)), kd = Math.exp(-dt / tau); for (let k = 0; k < 3; k++) { if (k === 1 && BL.sess) {   A[1] = ((PT.tank && PT.tank.coast ? ST.Ot[1] : 0) - ST.O[1]) * 90 - ST.Ov[1] * 9;   ST.Ov[1] += A[1] * dt; ST.O[1] += ST.Ov[1] * dt; continue; } const v1 = ST.Ov[k] * kd; A[k] = (v1 - ST.Ov[k]) / Math.max(dt, 1e-5); ST.O[k] += (ST.Ov[k] + v1) * .5 * dt; ST.Ov[k] = Math.abs(v1) < 1e-5 ? 0 : v1; } }
    else { const V = ST.Vw || (ST.Vw = [0, 0, 0]), kv = 1 - Math.exp(-dt / .12); for (let k = 0; k < 3; k++) { A[k] = (ST.Ot[k] - ST.O[k]) * 140 - ST.Ov[k] * 15; ST.Ov[k] += A[k] * dt; ST.O[k] += ST.Ov[k] * dt; V[k] += (ST.Ov[k] - V[k]) * kv; } } if (BL.sess && ST.O[1] < 0) { ST.O[1] = 0; if (ST.Ov[1] < 0) ST.Ov[1] = 0; } ST.wasRel = !!(BL.on && ST.rel && ST.auto == null); if (ST.wasRel && ST.Vw) ST.Vw[0] = ST.Vw[1] = ST.Vw[2] = 0; ST.A = A;
    ST.vio = Math.max((ST.vio || 0) * Math.exp(-dt * 1.5), cl((Math.hypot(A[0], A[2]) - 9) / 30, 0, 1), ST.stir || 0  );  
     
    if (RV.bag && !PJ.on) { const Rh = CAM.Rh || [1, 0, 0], aR = A[0] * Rh[0] + A[2] * Rh[2]; ST.thv = (ST.thv || 0) + (-38 * (ST.th || 0) - 4.2 * (ST.thv || 0) + aR * BAGSW) * dt;   ST.th = cl((ST.th || 0) + ST.thv * dt, -.9, .9); } else if (ST.th || ST.thv) ST.th = ST.thv = 0;
    const g = ST.gy, SW = ST.th ? GRAV * Math.tan(ST.th) * BAGSG * (.6 / Math.max(.05, .6 * CF.wave * (1 + 1.4 * (ST.vio || 0)))) * (GEO.w / .75) : 0,   RH = CAM.Rh || CAM.R; let ax = -A[0] + (CAM.R[0] * g[0] - CAM.F[0] * g[1]) * 5, az = -A[2] + (CAM.R[2] * g[0] - CAM.F[2] * g[1]) * 5; const ay = -A[1]; if (SW) { ax += RH[0] * SW; az += RH[2] * SW; }  
    for (let n = Math.max(1, Math.ceil(dt * 120)), i = 0; i < n; i++) simStep(dt / n, ax, az * RV.zk);   if (RV.zk !== 1) zCalm();
    froth(dt); blobStep(dt, A);
    if (ST.vio > .2 && CF.wave > 0) {  
      const n = Math.round(ST.vio * 5), a = 1.1 * Math.min(1.5, CF.wave) * ST.vio, v = SIM.v; for (let q = 0; q < n; q++) for (const sg of [1, -1]) { const ci = 3 + Math.random() * (N - 7), cj = 3 + Math.random() * (N - 7), R = 1.5 + Math.random() * 2;
        for (let j = Math.max(0, Math.floor(cj - 2 * R)); j <= Math.min(N - 1, Math.ceil(cj + 2 * R)); j++) for (let i = Math.max(0, Math.floor(ci - 2 * R)); i <= Math.min(N - 1, Math.ceil(ci + 2 * R)); i++) if (MK.act[j * N + i]) v[j * N + i] += sg * a * Math.exp(-((i - ci) ** 2 + (j - cj) ** 2) / (R * R)); } }
    SIM.amb -= dt; if (SIM.amb < 0 && CF.wave > 0 && !QL.still) { SIM.amb = .25 + Math.random() * .5; poke((Math.random() * 2 - 1) * GEO.w, (Math.random() * 2 - 1) * GEO.d, (Math.random() - .5) * .012 * CF.wave, 2 + Math.random() * 2); }
    if ((CF.ambient === 'ripple' || CF.ambient === 'rain') && CF.ambK > 0 && !QL.still) { const rn = CF.ambient === 'rain'; SIM.amb2 = (SIM.amb2 || 0) - dt; if (SIM.amb2 < 0) { SIM.amb2 = rn ? .04 + Math.random() * .08 : .5 + Math.random() * .9; poke((Math.random() * 2 - 1) * GEO.w * .92, (Math.random() * 2 - 1) * GEO.d * .92, -(rn ? .016 : .05) * CF.ambK, rn ? 1.3 : 2.2); } }
    itemsStep(dt, ax, ay, az);
  }

   
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const prog = (vs, fs, attrs, names) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = { p }; for (const n of names) u[n] = gl.getUniformLocation(p, n); return u; };
  const CAUS = `float caus(vec2 uv,float t){vec2 p=mod(uv*6.2831853,6.2831853)-250.;vec2 i=p;float c=1.;
    for(int n=0;n<3;n++){float tt=t*(1.-3.5/float(n+1));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/.005),p.y/(cos(i.y+tt)/.005)));}
    c/=3.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
    `;
  

  const LGL = 'uniform sampler2D uLt;uniform vec2 uCo;uniform float uLs,uTi;uniform vec3 uL,uLw;uniform vec4 uLp;\n', LGN = ['uLt', 'uCo', 'uLs', 'uTi', 'uL', 'uLw', 'uLp'];
  const LP0 = 'max(-.3,caus(uq*vec2(1.,uWb.z/uWb.x)*1.3+vec2(.13,.07),uTime*.55)*.9+(texture2D(uC,clamp(uq,0.,1.)).r-.5)*1.6)';
  const LPAT = 'float lin(vec2 uq){vec2 e=min(uq,1.-uq);return smoothstep(-.01,.03,min(e.x,e.y));}float lpat(vec2 uq){return ' + LP0 + '*lin(uq);}\n';
  const LPATM = 'float lin(vec2 uq){vec2 e=min(uq,1.-uq);float k=smoothstep(-.01,.03,min(e.x,e.y));if(uMk>.5)k*=smoothstep(0.,.02,msd(vec3((uq.x-.5)*2.*uWb.x,uWb.y,(uq.y-.5)*2.*uWb.z)));return k;}float lpat(vec2 uq){return ' + LP0 + '*lin(uq);}float lmap(vec2 uq){return (texture2D(uLt,clamp(uq,0.,1.)).r*3.3-.3)*lin(uq);}\n';
  const LSUN = 'vec3 lsun(vec3 P){return uLp.w>.5?normalize(uLp.xyz-P):uL;}\n';
  const LENT = 'vec3 lent(vec3 P,float dep){if(uLp.w<.5)return vec3(P.xz+uCo*dep,uLs);vec2 q=P.xz;float pl=1.,hs=max(uLp.y-(P.y+dep),.05);for(int i=0;i<3;i++){vec2 r=q-uLp.xz;float r2=dot(r,r),s2=r2/(r2+hs*hs)/1.7689,cr=sqrt(1.-s2);q=P.xz-r/max(sqrt(r2),1e-5)*(sqrt(s2)/cr)*dep;pl=1./cr;}return vec3(q,pl/1.1124);}float lslope(vec2 q,float ys){return length(q-uLp.xz)/max(uLp.y-ys,.05);}\n';
  const FRW = 'float frW(float ci){float s2=1.7689*(1.-ci*ci);if(s2>=1.)return 1.;float ct=sqrt(1.-s2),rs=(1.33*ci-ct)/(1.33*ci+ct),rp=(ci-1.33*ct)/(ci+1.33*ct);return .5*(rs*rs+rp*rp);}\n';
   
  const MSD = `uniform sampler2D uK,uPf;uniform float uMk,uZf;uniform vec3 uMB;
    float msd(vec3 P){if(uMk<.5)return 1.;if(uMk>2.5){if(P.y<-.001||P.y>uMB.z)return -.1;return clamp((texture2D(uPf,vec2(P.y/uMB.z*(63./64.)+.5/64.,.5)).r*uMB.x-length(vec2(P.x,P.z*(uMB.x/uMB.y)/(uZf>.5?max(texture2D(uPf,vec2(P.y/uMB.z*(63./64.)+.5/64.,.5)).a,.05):1.))))/(2.*uMB.x),-.125,.125);}vec2 q=vec2(P.x/(2.*uMB.x)+.5,uMk<1.5?P.z/(2.*uMB.y)+.5:1.-P.y/uMB.z);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return -.1;return (texture2D(uK,q).r-.5)*.25;}
    `;
   
  const PRJ = `uniform vec4 uP1,uP2,uP3;uniform vec2 uQ[4];uniform float uQon;
    vec2 puv(vec3 P){vec4 X=vec4(P,1.);return vec2(dot(uP1,X),dot(uP2,X))/dot(uP3,X);}
    float qsd(vec2 a,vec2 b,vec2 p){return (b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);}
    bool qout(vec3 P){if(uQon<.5)return false;vec2 p=puv(P);float a=qsd(uQ[0],uQ[1],p),b=qsd(uQ[1],uQ[2],p),c=qsd(uQ[2],uQ[3],p),e=qsd(uQ[3],uQ[0],p);return !((a>=0.&&b>=0.&&c>=0.&&e>=0.)||(a<=0.&&b<=0.&&c<=0.&&e<=0.));}
    `;
   
  const WSF = `uniform sampler2D uHt;uniform float uHo,uHk;uniform vec2 uHr;uniform vec3 uWb;
    float wsurf(vec3 P){vec2 g=clamp(P.xz/(2.*uWb.xz)+.5,0.,1.)*63.;return uWb.y+(texture2D(uHt,(g+.5)/64.).r-uHo)*uHk;}
    float inw(vec3 Q){return smoothstep(-.002,.002,wsurf(Q)-Q.y)*(uMk<.5?1.:smoothstep(-.004,.004,msd(Q)));}
    `;
  

  const DRV = gl.getExtension('OES_standard_derivatives') ? '#extension GL_OES_standard_derivatives : enable\n#define DRV 1\n' : '';
   
  const VOIDGL = `    float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
    vec3 vbase(vec3 P){return mix(uVc*.7+uFog*.5,uVc*.55+uFog*.04,clamp(1.-P.y/max(uWb.y,.01),0.,1.));}
    float h1(float x){return fract(sin(x*127.1)*43758.5453);}
    float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(1.,0.);
      return mix(mix(mix(h3(i),h3(i+e.xyy),f.x),mix(h3(i+e.yxy),h3(i+e.xxy),f.x),f.y),mix(mix(h3(i+e.yyx),h3(i+e.xyx),f.x),mix(h3(i+e.yxx),h3(i+e.xxx),f.x),f.y),f.z);}
    float fb(vec3 p){return n3(p)*.53+n3(p*2.03+7.1)*.27+n3(p*4.1+13.7)*.13+n3(p*8.3+3.)*.07;}
    /* 深處：一條斜斜穿過魚缸的銀河（星雲的雲氣＋暗的塵埃帶），加上六層遠近不同、大小亮度不一的星塵；銀河裡星星比較密 */
    vec3 vcol2(vec3 P,vec3 d){vec3 col=vbase(P)*mix(.5,1.25,smoothstep(-.6,.5,d.y));
      vec3 q=(P-vec3(0.,uWb.y*.45,0.))*.9+d*.5+vec3(uTime*.004,0.,0.);
      float b=dot(q,vec3(.6,.75,.3))+(fb(q*1.4+2.)-.5)*.9,band=exp(-b*b*2.6);if(uVt>.5&&uVt<1.5)band=0.;else if(uVt>1.5&&uVt<2.5)band=.6+.4*band;else if(uVt>2.5)band*=.5; /* 星海：沒有銀河；星雲：到處都是雲氣；星球：銀河淡一點 */
      float cl=fb(q*2.3+5.),ln=fb(q*4.6+11.),hue=fb(q*1.2+9.);
      float neb=band*smoothstep(.32,.72,cl),dk=band*smoothstep(.5,.72,ln);
      vec3 nc=mix(mix(vec3(.2,.42,.95),vec3(.5,.28,.9),smoothstep(.35,.6,hue)),vec3(1.,.5,.62),smoothstep(.5,.75,cl)*smoothstep(.35,.65,hue));
      nc=mix(nc,uVc*3.+uFog*.4,.25);col+=nc*neb*.95*(1.-dk*.8)+band*.1*nc;col*=1.-dk*.35;
      float thr=mix(.7,.22,band)+dk*.2;if(uVt>.5&&uVt<1.5)thr=.36;vec3 st=vec3(0.);
      for(int i=0;i<6;i++){float fi=float(i);vec3 s=(P+d*(1.1+fi*1.5))*(5.+fi*3.4)+vec3(0.,uTime*.02*(1.+fi*.2),fi*17.),c=floor(s),f=fract(s)-.5;
        float r=h3(c),big=pow(h3(c+9.1),9.);
        float a=step(thr,r)*smoothstep(.085+.2*big,0.,length(f+(vec3(h3(c+1.3),h3(c+2.7),h3(c+4.1))-.5)*.7));
        st+=a*(.35+.65*h3(c+5.5)+big*1.5)*(.8+.2*sin(uTime*(1.+r*3.)+r*40.))*mix(vec3(.75,.85,1.),vec3(1.,.82,.9),h3(c+7.7));}
      col=col+st*1.25+band*band*pow(n3(q*38.),3.)*.5*nc;
      if(uVt>2.5){ /* 很近的大星球：在魚缸正下方偏一邊，大到只看得到一段弧；有條紋和風暴的氣體行星，慢慢自轉，一半在陰影裡，邊緣一圈大氣的光，外面一圈斜的星環 */
        vec3 C=vec3(uWb.x*.6,-3.2,-uWb.z*1.5),ax=normalize(vec3(.5,.8,.3)),oc=uCam-C;float R=3.3,bq=dot(oc,d),cq=dot(oc,oc)-R*R,D=bq*bq-cq,tp=-1.;
        vec3 Ls=normalize(vec3(-.8,.15,.55));
        if(D>0.){tp=-bq-sqrt(D);}
        float tr=-dot(oc,ax)/(dot(d,ax)+1e-5);vec3 rp=oc+d*tr;float rr=length(rp)/R,ra=0.;
        if(tr>0.&&rr>1.45&&rr<2.){ra=.6*(.3+.7*n3(vec3(rr*40.,0.,0.)))*smoothstep(1.45,1.5,rr)*smoothstep(2.,1.92,rr)*(.4+.6*step(.05,abs(rr-1.74)));vec3 sh=rp-Ls*dot(rp,Ls);if(dot(rp,Ls)<0.&&length(sh)<R)ra*=.12;} /* 星環落在行星的影子裡 */
        vec3 rc=mix(vec3(.82,.74,.62),vec3(.6,.55,.6),n3(vec3(rr*17.,3.,0.)))*.75;
        if(tp>0.){vec3 n=(oc+d*tp)/R;float an=uTime*.06,ca=cos(an),sa=sin(an);vec3 e1=normalize(cross(ax,vec3(0.,0.,1.))),e2=cross(ax,e1);float y=dot(n,ax),x1=dot(n,e1),z1=dot(n,e2);vec3 pr=vec3(x1*ca-z1*sa,y,x1*sa+z1*ca);
          float tb=fb(pr*vec3(2.2,1.,2.2)+3.)-.5,bd=sin(pr.y*17.+tb*5.)*.5+.5,st2=smoothstep(.62,.8,n3(pr*vec3(3.,7.,3.)+11.))*smoothstep(.5,.1,abs(pr.y+.25));
          vec3 pc=mix(vec3(.8,.5,.28),vec3(.3,.17,.2),bd);pc=mix(pc,vec3(.95,.8,.6),smoothstep(.5,.75,fb(pr*vec3(1.5,9.,1.5)+7.))*.8);pc=mix(pc,vec3(.75,.3,.22),st2*.8);pc=mix(pc,pc*(uVc*2.5+uFog*.6+.35),.3);
          float df=dot(n,Ls),lit=smoothstep(-.1,.45,df),rim=pow(1.-max(dot(n,-d),0.),3.5);
          vec3 pl=pc*(.03+lit*1.05)+mix(vec3(.35,.55,1.),vec3(1.,.7,.5),smoothstep(.2,-.1,df))*rim*(.25+.75*lit)*.9;
          if(ra>0.&&tr<tp)pl=mix(pl,rc*(.4+.6*smoothstep(-.2,.3,dot(normalize(rp),Ls)+.4)),ra*.85);col=pl;}
        else{float bb=sqrt(max(cq-bq*bq,0.))-R;if(bq<0.)col+=vec3(.35,.5,1.)*exp(-max(bb,0.)*5.)*.28;if(ra>0.)col=mix(col,rc,ra*.85);}}
      return col;}
    vec3 vcol(vec3 P){return vcol2(P,normalize(P-uCam));}`;
  const PO = VOL ? null   : prog(`attribute vec3 aP;attribute vec2 aU;uniform mat4 uM;varying vec3 vP;varying vec2 vU;void main(){vP=aP;vU=aU;gl_Position=uM*vec4(aP,1.);}`,
    DRV + `precision highp float;varying vec3 vP;varying vec2 vU;uniform sampler2D uT,uC;uniform vec4 uCol,uUvR,uReg;uniform float uUseT,uDens,uCa,uHole,uSh,uTime,uFo,uFk,uClip,uVs,uPr,uVd,uVk,uVt,uMt,uRg,uLm,uLo,uLk;uniform vec3 uCam,uFog,uShB,uVc,uNm,uLa,uLc,uLd,uNa,uNb,uGc;uniform vec4 uMir;
    ${CAUS}${MSD}${WSF}${PRJ}${LGL}${LPATM}${LENT}
    ${VOIDGL}
    /* 光束的明暗圖樣（進水點 q、離水面多深 dep）：大塊的「光從哪幾個口子進來」（gobo，越深越散開）× 細節。
       第 236 版：細節不再是另一張雜訊，改取光的地圖（就是缸底光紋的那個圖樣，越深越糊照舊）——光束、光斑、光紋是同一道光 */
    float gobo(vec2 q,float dep){q/=(1.+dep*.3);return smoothstep(.36,.68,n3(vec3(q*vec2(2.1,1.5)+3.,uTime*.05)))*smoothstep(.42,.78,n3(vec3(q*vec2(6.5,4.2)+7.,uTime*.11)))*2.4;}
    float shaft(vec2 q,float dep){return gobo(q,dep)*(.45+1.1*mix(.5,clamp(.42+.5*lmap(q/(2.*uWb.xz)+.5),0.,1.3),exp(-dep*1.4)));}
    vec3 lit(vec3 P){vec3 a=uLa;
      if(uLm<.5&&uLk>0.&&dot(uLc,uLc)>0.){float sf=wsurf(P);if(P.y<sf&&abs(P.x)<uWb.x+.02&&abs(P.z)<uWb.z+.02){float dep=sf-P.y;vec3 le=lent(P,dep);a+=uLc*uTi*shaft(le.xy,dep)*exp(-dep*.7*le.z)*.6;}} /* 光束照到的地方有光斑 */
      if(uLm>.5&&uLm<1.5)a*=mix(uNa,uNb,smoothstep(-1.,1.,P.x/uWb.x+sin(P.y*3.+uTime*.6)*.25));
      else if(uLm>1.5&&uLm<2.5)a+=uGc*uLk*exp(-max(P.y,0.)*2.5)*(.8+.2*sin(uTime*1.3+P.x*4.));
      else if(uLm>2.5){float sf=wsurf(P),k=.6*min(uWb.x,uWb.z),sl=P.y<sf&&abs(P.x)<uWb.x+.02&&abs(P.z)<uWb.z+.02?lslope(lent(P,sf-P.y).xy,sf):lslope(P.xz,P.y);a*=mix(.3,1.7,smoothstep(k,k*.5,sl));} /* 聚光燈的光錐：這條光在空氣裡的斜率；水裡的點先回推到進水點（進水後光錐會變窄） */
      return a;}
    vec2 slab(vec3 d,float y0,float y1){vec3 inv=1./d,t0=(vec3(-uWb.x,y0,-uWb.z)-uCam)*inv,t1=(vec3(uWb.x,y1,uWb.z)-uCam)*inv,a=min(t0,t1),b=max(t0,t1);return vec2(max(max(a.x,a.y),max(a.z,0.)),min(min(b.x,b.y),min(b.z,1.)));}
    float wlen(vec3 P){vec3 d=P-uCam;d+=step(abs(d),vec3(1e-5))*2e-5;float ld=length(d),s=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
      if(uMk<.5){vec2 a=slab(d,0.,uWb.y+uHr.x);float len=max(0.,a.y-a.x)*ld;vec2 b=slab(d,uWb.y+uHr.x,uWb.y+uHr.y);if(b.y>b.x){for(int i=0;i<8;i++)s+=inw(uCam+d*mix(b.x,b.y,(float(i)+j)/8.));len+=(b.y-b.x)*ld*s/8.;}return len;}
      vec2 a=slab(d,0.,uWb.y+uHr.y);if(a.y<=a.x)return 0.;for(int i=0;i<16;i++)s+=inw(uCam+d*mix(a.x,a.y,(float(i)+j)/16.));return (a.y-a.x)*ld*s/16.;}
    void main(){
      if(uSh>.5){float al;if(uMk>.5&&uMk<1.5)al=smoothstep(-.085,.03,msd(vec3(vP.x,0.,vP.z)));else{vec2 q=abs(vP.xz)-uShB.xy;float e=length(max(q,0.))+min(max(q.x,q.y),0.);al=1.-smoothstep(-uShB.z*.4,uShB.z,e);}gl_FragColor=vec4(.16,.22,.34,.3*al);return;}
      if(qout(vP))discard;vec3 ab=(1.03-uFog)*uDens;
      if(uFo>5.5){ /* 光束（丁達爾效應）：沿著視線在水裡取樣，每一點回推「這道光是從水面哪裡射進來的」，那裡亮這一點就亮 */
        vec3 d=vP-uCam;d+=step(abs(d),vec3(1e-5))*2e-5;vec2 a=slab(d,0.,uWb.y+uHr.y);if(a.y<=a.x)discard;float s=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        for(int i=0;i<20;i++){vec3 p=uCam+d*mix(a.x,a.y,(float(i)+j)/20.);float dep=max(wsurf(p)-p.y,0.);vec3 le=lent(p,dep);vec2 q=le.xy;
          float r=shaft(q,dep);
          if(uLm>2.5){float k=.6*min(uWb.x,uWb.z);r=(.35+r)*smoothstep(k,k*.5,lslope(q,p.y+dep));}
          s+=inw(p)*r*exp(-dep*.85*le.z);}
        gl_FragColor=vec4(uLc*uTi*(1.-exp(-s*(a.y-a.x)*length(d)/20.*1.5))*.85,1.);return;}
      if(uFo>.5){float l=wlen(vP);if(uFo>2.5){if(uFo>3.5&&uClip>.5&&msd(vP)<0.)discard;
        if(uFo>4.5){vec3 dd=normalize(vP-uCam);gl_FragColor=vec4(mix(uVc*.5+uFog*.5,uVc*.2,clamp(smoothstep(1.25,.15,length(vP.xz/uWb.xz))*.9+.1*abs(dd.y),0.,1.)),1.);return;} /* 無底：越靠中間越暗 */
        gl_FragColor=uFo>3.5?vec4(vcol(vP)*.5,1.):vec4(vcol(vP),1.-exp(-l*uVk*7.));return;}gl_FragColor=uFo<1.5?vec4(exp(-ab*l),1.):vec4(uFog*(1.-exp(-uDens*l))*.2,1.);return;}
      if(uMir.w>.5){vec3 dd=vP-uCam;float t=uMir.x<.5?(uMir.y-uCam.x)/dd.x:(uMir.y-uCam.z)/dd.z;if(t<=0.||t>=1.)discard;vec3 Hh=uCam+dd*t;float oo=uMir.x<.5?abs(Hh.z)-uWb.z:abs(Hh.x)-uWb.x;if(oo>0.||Hh.y<0.||Hh.y>wsurf(Hh))discard;}
      if(uHole>.5){vec2 r=(vU-uReg.xy)/uReg.zw;if(r.x>0.&&r.y>0.&&r.x<1.&&r.y<1.&&(uMk<.5||texture2D(uK,r).r>.5))discard;}
      if(uClip>.5&&msd(vP)<0.)discard;
      vec4 c=uCol;if(uPr>.5)c*=texture2D(uT,puv(vP));else if(uUseT>.5)c*=texture2D(uT,uUvR.xy+vU*uUvR.zw);if(uVs>.5)c.rgb*=vU.x;if(c.a<.02)discard;
      if(uMt>.5){ /* 金屬：髮絲紋（沿著水平方向的細紋把反光拉成一條）、上亮下暗的環境反光、一道拉長的高光 */
        vec3 V=normalize(uCam-vP);
#ifdef DRV
        vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));
#else
        vec3 N=uNm;
#endif
        if(dot(N,V)<0.)N=-N;vec3 T=abs(N.y)>.9?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),N)),B=cross(N,T);
        float ac=dot(vP,B),g=(h1(floor(ac*260.))+h1(floor(ac*97.)+31.)+h1(floor(ac*31.)+7.))/3.-.5+(n3(vec3(dot(vP,T)*3.,ac*140.,0.))-.5)*.6;
        vec3 Nn=normalize(N+B*g*uRg*.16),R=reflect(-V,Nn);
        float env=mix(.42,1.02,smoothstep(-.7,.7,R.y))+.3*(1.-uRg*.7)*smoothstep(.6,.95,sin(dot(R.xz,vec2(4.2,2.6))+R.y*2.)*.5+.5);
        vec3 Ld=normalize(vec3(.35,.8,.45)),L2=normalize(vec3(-.25,.45,.85)),Hh=normalize(Ld+V);float th=dot(Hh,B),nh=max(dot(Nn,Hh),0.);
        float sp=pow(nh,mix(220.,24.,uRg))*mix(1.2,.4,uRg)+exp(-th*th*mix(400.,40.,uRg))*max(dot(N,Ld),0.)*.25*uRg+pow(max(dot(R,L2),0.),mix(40.,5.,uRg))*mix(.55,.3,uRg);
        c.rgb=c.rgb*env*(1.+g*uRg*.22)+sp*(c.rgb*.6+.4)+pow(1.-max(dot(N,V),0.),5.)*.25;}
      if(uLo>.5)c.rgb*=lit(vP);
      float sf=wsurf(vP),inW=step(abs(vP.x),uWb.x+.02)*step(abs(vP.z),uWb.z+.02)*step(vP.y,sf)*step(-.001,vP.y)*step(-.01,msd(vP));
      float dep=clamp(sf-vP.y,0.,2.);vec3 le=lent(vP,dep); /* 這一點的光從水面哪裡進來、在水裡走了多長 */
      float ca=lpat(le.xy/(2.*uWb.xz)+.5)*uTi;
      c.rgb*=1.+inW*uCa*ca*exp(-dep*1.1*le.z);
      c.rgb*=exp(-ab*dep*le.z*.5*inW*uFk);
      float l=wlen(vP)*uFk;if(uVd>.5)c.rgb=mix(c.rgb*exp(-ab*l),vbase(vP),1.-exp(-uDens*l*.9));else c.rgb=c.rgb*exp(-ab*l)+uFog*(1.-exp(-uDens*l))*.2;
      gl_FragColor=c;}`, ['aP', 'aU'], ['uM', 'uT', 'uC', 'uK', 'uHt', 'uHo', 'uHk', 'uHr', 'uCol', 'uUvR', 'uReg', 'uUseT', 'uDens', 'uCa', 'uHole', 'uSh', 'uTime', 'uFo', 'uFk', 'uClip', 'uVs', 'uCam', 'uWb', 'uFog', 'uShB', 'uMk', 'uMB', 'uZf', 'uPr', 'uP1', 'uP2', 'uP3', 'uQ', 'uQon', 'uPf', 'uVd', 'uVk', 'uVt', 'uVc', 'uMir', 'uMt', 'uRg', 'uNm', 'uLm', 'uLo', 'uLk', 'uLa', 'uLc', 'uLd', 'uNa', 'uNb', 'uGc']);
   
  

  const FOLDGL = `uniform float uWr,uWn;
    float fF(float x){return .6*sin(x+1.7*sin(x*.37+1.3))+.4*sin(x*2.3+2.1+sin(x*.71));}
    /* 這一點在牆上的位置：vec3(沿著牆走的座標, 相位, 淡出)。方盒照 n（牆的水平法線）決定是哪一面，其他形狀照角度 */
    vec3 fPar(vec3 P,vec2 n){if(uMk<.5){if(abs(n.x)>.5)return vec3(P.z,sign(n.x)*1.3,smoothstep(0.,.1,uMB.y-abs(P.z)));return vec3(P.x,sign(n.y)*2.9+.7,smoothstep(0.,.1,uMB.x-abs(P.x)));}
      float th=atan(P.z/uMB.y,P.x/uMB.x);return vec3(th*(uMB.x+uMB.y)*.5,0.,smoothstep(0.,.25,3.14159-abs(th)));}
    /* 上緣（高度＝缸高）那裡往外推多少 */
    float fW(vec3 q){return uWr*fF(6.2832*uWn*q.x+q.y)*q.z;}
    /* 法線要扣掉的量（N＝牆原本的法線） */
    vec3 fNrm(vec3 P,vec3 N){vec3 T=uMk<.5?(abs(N.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.)):normalize(vec3(-N.z,0.,N.x)+vec3(1e-5,0.,0.));float e=.004,w0=fW(fPar(P,N.xz)),ws=(fW(fPar(P+T*e,N.xz))-fW(fPar(P-T*e,N.xz)))/(2.*e);
      return T*ws*clamp(P.y/uMB.z,0.,1.)+vec3(0.,w0/uMB.z,0.);}
  `;
  const PW = prog(`attribute vec3 aP;attribute vec3 aN;attribute float aE;uniform mat4 uM;uniform float uTop,uMk;uniform vec3 uMB;varying vec3 vP,vN;varying float vE;${FOLDGL}
    void main(){vP=aP;vN=aN;vE=aE;vec3 P=aP;
      if(uWr>0.){float u=clamp(P.y/uMB.z,0.,1.);bool top=uTop>.5&&uTop<1.5;
        if(uMk<.5){if(top){ /* 水面：靠邊的兩成跟著缸壁推，邊上的點剛好和側面的上緣同一個位置 */
            float wx=clamp((abs(P.x)/uMB.x-.8)/.2,0.,1.),wz=clamp((abs(P.z)/uMB.y-.8)/.2,0.,1.),sx=sign(aP.x),sz=sign(aP.z);
            P.x+=sx*wx*u*fW(fPar(aP,vec2(sx,0.)));P.z+=sz*wz*u*fW(fPar(aP,vec2(0.,sz)));}
          else if(abs(aN.x)>.5)P.x+=sign(aN.x)*u*fW(fPar(aP,aN.xz));else P.z+=sign(aN.z)*u*fW(fPar(aP,aN.xz));}
        else{vec2 dr=normalize(vec2(P.x/(uMB.x*uMB.x),P.z/(uMB.y*uMB.y))+vec2(1e-6,0.));float wt=top?clamp((length(P.xz/uMB.xy)-.7)/.3,0.,1.):1.;P.xz+=dr*wt*u*fW(fPar(aP,dr));}}
      gl_Position=uM*vec4(P,1.);}`,
    `precision highp float;varying vec3 vP,vN;varying float vE;uniform sampler2D uS,uC;uniform mat4 uM;uniform vec2 uRes;uniform vec3 uCam,uFog,uR,uU,uWb;uniform float uTop,uTime,uCa,uBk,uGl,uLq,uLr,uTn,uFf,uBg,uBs,uFm;uniform vec4 uIr;uniform vec3 uLa;${amFilm.GLSL}
    float menv(vec3 R,float rg){return mix(.28,1.05,smoothstep(-.4,.75,R.y))+.45*(1.-rg*.7)*smoothstep(.6,.95,sin(dot(R.xz,vec2(4.2,2.6))+R.y*2.)*.5+.5)+.3*(1.-rg)*smoothstep(.5,.9,sin(R.x*9.-R.z*7.)*.5+.5);}
    ${CAUS}${MSD}${PRJ}${FOLDGL}${LGL}${LPATM}${LSUN}${FRW}
    void main(){vec2 suv=gl_FragCoord.xy/uRes;vec3 V=normalize(uCam-vP),N=normalize(vN);vec3 fd=vec3(0.);if(uWr>0.&&(uTop<.5||uTop>2.5)){fd=fNrm(vP,N);if(uTop<.5)N=normalize(N-fd);} /* 第 31 輪：膜有皺摺時，水的側面也照皺摺的方向反光 */float md=msd(vP),al=smoothstep(-.001,.004,md);bool ms=uLq>.5&&uTop<.5&&uMk>.5&&uMk<2.5; /* 金屬液體沿輪廓的側面：剛好在遮罩邊界上，透明度會忽高忽低變成直條紋 → 一律不透明 */
      if(ms)al=1.;if(uTop>.5&&uTop<1.5)al*=1.-smoothstep(.8,.985,vE);if(uTop<.5&&uMk>2.5){al=1.;float e=uMB.z/64.,r0=texture2D(uPf,vec2((vP.y-e)/uMB.z*(63./64.)+.5/64.,.5)).r,r1=texture2D(uPf,vec2((vP.y+e)/uMB.z*(63./64.)+.5/64.,.5)).r;N=normalize(vec3(N.x,-(r1-r0)*uMB.x/(2.*e),N.z));if(uMk>3.5){float hh=uMB.z*.5;N=normalize(vec3(vP.x/(uMB.x*uMB.x),(vP.y-hh)/(hh*hh),vP.z/(uMB.x*uMB.x)));}} /* 旋轉容器（球）：側面本來就貼著容器壁；法線照輪廓的斜率，球才有球的明暗 */if((uTop<1.5&&al<=0.)||qout(vP))discard;
      if(uTop>2.5){ /* 膜（第 30 輪）：軟的透明膜當缸壁——微微鼓（只改法線，輪廓與水的形狀不變）、從上緣垂下來的細皺摺、整片不平；反光與霧面用共用的 amFilm 算式（uGl＝反光強度、uFf＝霧面） */
        if(uBg>.5&&vE>.5){ /* 充氣袋的封邊（第 33 輪）：平的、比較不透明，有壓紋，內外緣各一條亮線 */
          { /* 第 37 輪：封邊用回第 33～35 輪的（使用者決定兩種鼓法都用原本的；第 36 輪重畫的那種拿掉了，備份在 amtank.js.v37b-before-seam）：斜紋壓紋、內外緣各一條亮線 */ float u=vE-1.,em=.5+.5*sin((vP.x+vP.y)*85.);vec3 Nf=normalize(vec3((em-.5)*.25,0.,V.z<0.?-1.:1.)),Rw=reflect(-V,Nf),Rv=vec3(dot(Rw,uR),dot(Rw,uU),dot(Rw,cross(uR,uU)));
            float a=.3+uFf*.5+.07*em+.05*(.5+.5*sin(u*3.1416*7.))+.14*smoothstep(.8,1.,u)+.12*smoothstep(.15,0.,u)+amfSpec(Rv)*uGl*.5;vec3 fc=AMF_COL;if(uFm>.5){vec4 mt=amfMat(uFm,abs(dot(Nf,V)),Rv,vP.xy/(2.*uMB.x),amfSpec(Rv)*uGl,uIr);fc=mix(fc,mt.rgb,.6);a+=mt.a*.5;} /* 第 39 輪：膜的質感（共用的 amfMat），封邊只套一部分 */gl_FragColor=vec4(fc,clamp(a,0.,.92));return;}
          }
        if(uBg>.5&&uBs<.5){ /* 第 37 輪：uBs＝1 時不走這一段，改走下面一般膜的畫法（＝第 33～35 輪的樣子） */ /* 第 36 輪：充氣袋的袋身重寫——像充了氣的透明塑膠袋：整片很平順（反光才連成一片），從封邊往裡面有一條條又細又利的張力紋，斜看的邊緣比較厚、比較白、帶一點冷色，一道細長的燈條反光 */
          float sg=dot(N,V)<0.?-1.:1.,hh=uMB.z*.5,sd=clamp(abs(vP.z)/uMB.y,0.,1.),ang=atan(vP.y-hh,vP.x);vec2 q=vP.xy;
          vec2 g=(vec2(amfN(q*2.6+3.),amfN(q*2.6+17.))-.5)*.2+(vec2(amfN(q*9.+5.),amfN(q*9.+23.))-.5)*.05;
          float sf=exp(-sd/.3),ph=ang*20.+amfN(q*2.2)*5.,c1=sin(ph),c2=sin(ph*2.7+1.7+amfN(q*5.)*3.),rd=sign(c1)*pow(abs(c1),.3)*.75+sign(c2)*pow(abs(c2),.4)*.3;
          g+=vec2(-sin(ang),cos(ang))*rd*sf*.55;
          vec3 Nb=normalize(N+vec3(g.x,g.y,0.)*(.35+.65*abs(N.z))+vec3(0.,0.,g.x*.5)*abs(N.x))*sg;float cs=max(dot(Nb,V),0.),fr=pow(1.-cs,1.6);
          vec3 Rw=reflect(-V,Nb),Rv=vec3(dot(Rw,uR),dot(Rw,uU),dot(Rw,cross(uR,uU)));float bk=sg<0.?.5:1.;
          float pane=smoothstep(.03,.07,abs(fract(Rv.x*3.5+.5)-.5))*smoothstep(.03,.07,abs(fract(Rv.y*3.5)-.5));
          float sp=amfSpec(Rv)+amfBox(Rv,vec3(-.8,.15,.55),.965,.992)*.8+amfBox(Rv,vec3(.3,.85,.35),.93,.99)*.35+amfBox(Rv,vec3(-.35,.4,.85),.8,.88)*pane*.4+amfBox(Rv,vec3(.55,-.1,.83),.9,.95)*.22; /* 多一道左邊的細燈條、上面一片頂光、正面一大片有窗格的柔光、右邊一片淡的補光 */
          float edge=pow(fr,1.25),lit=max(dot(vec2(dot(Nb,uR),dot(Nb,uU)),normalize(vec2(-.6,.8))),0.)*.1;
          float a=(sg<0.?amfVeilBack(uFf):amfVeil(fr,uFf))+edge*.34*bk+((sp+amfCrease(fr)*(.5+.5*sin(ang*3.)))*uGl+lit)*bk+smoothstep(.75,1.,abs(c1))*sf*.1*bk;
          vec3 c=mix(AMF_COL,vec3(.66,.76,.9),smoothstep(.3,.95,fr)*.55*(1.-clamp(sp,0.,1.)));
          if(uFm>.5){vec4 mt=amfMat(uFm,cs,Rv,q/(2.*uMB.x),sp*uGl,uIr);c=mix(mt.rgb,AMF_COL,clamp(sp*uGl,0.,1.));a+=mt.a*bk;} /* 第 39 輪：膜的質感（共用的 amfMat）；反光的地方維持白色 */
          gl_FragColor=vec4(c,clamp(a,0.,.93));return;}
        float sg=dot(N,V)<0.?-1.:1.,yy=clamp(vP.y/uMB.z*2.-1.,-1.,1.);vec3 T=normalize(cross(vec3(0.,1.,0.),N)+vec3(1e-5,0.,0.));
        float s=uMk<.5?dot(vP,T):atan(vP.z,vP.x)*.8,sx=uMk<.5?clamp(s/max(dot(vec3(uMB.x,0.,uMB.y),abs(T)),1e-3),-1.,1.):0.;vec2 q=vec2(s,vP.y);
        float hang=exp(-(uMB.z-vP.y)/(uMB.z*.5)),cr=sin(s*34.+amfN(q*5.)*6.)+.4*sin(s*71.+amfN(q*11.)*5.);
        vec2 g=vec2(sx*abs(sx)*.6+cr*hang*(uWr>0.?.1:.3)+(amfN(q*7.+3.)-.5)*.35+(amfN(q*2.3+9.)-.5)*.7,yy*abs(yy)*.5+(amfN(q*7.+17.)-.5)*.35+(amfN(q*2.3+31.)-.5)*.7);
        if(uBg>.5){ /* 充氣袋：封邊旁邊放射狀的細皺摺（離封邊越遠越淡） */ float sf=exp(-abs(vP.z)/uMB.y/.3),ang=atan(vP.y-uMB.z*.5,vP.x),c2=sin(ang*16.+amfN(vP.xy*7.)*6.)+.4*sin(ang*37.+amfN(vP.xy*15.)*5.);g+=vec2(c2,c2*.6)*sf*.22;}
        vec3 Nb=normalize(N+T*g.x+vec3(0.,g.y,0.)-fd)*sg; /* fd＝真的皺摺造成的法線變化（第 31 輪） */float fr=pow(1.-max(dot(Nb,V),0.),1.6);
        vec3 Rw=reflect(-V,Nb),Rv=vec3(dot(Rw,uR),dot(Rw,uU),dot(Rw,cross(uR,uU)));
        float bk=sg<0.?.55:1.; /* 遠的那幾面（從裡面看到的）淡一點 */
        float rim=smoothstep(uMB.z-.03,uMB.z-.006,vP.y)*(1.-uBg),edge=uMk<.5?smoothstep(.02,.003,max(uMB.x-abs(vP.x),uMB.y-abs(vP.z))):0.;
        float lit=max(dot(vec2(dot(Nb,uR),dot(Nb,uU)),normalize(vec2(-.6,.8))),0.)*.12; /* 鼓起來的明暗：朝左上的那一面亮 */
        float a=(sg<0.?amfVeilBack(uFf):amfVeil(fr,uFf))+((amfSpec(Rv)+amfCrease(fr)*(.5+.5*sin(s*3.)))*uGl+lit)*bk+rim*.28+edge*.2;
        vec3 fc=AMF_COL;if(uFm>.5){float spv=amfSpec(Rv)*uGl;vec4 mt=amfMat(uFm,max(dot(Nb,V),0.),Rv,q/(2.*uMB.x),spv,uIr);fc=mix(mt.rgb,AMF_COL,clamp(spv,0.,1.));a+=mt.a*bk;} /* 第 39 輪：膜的質感（共用的 amfMat）；反光的地方維持白色 */
        if(uMk>1.5&&uMk<2.5)a*=al;gl_FragColor=vec4(fc,clamp(a,0.,.92));return;}
      if(uTop>1.5){ /* 玻璃缸壁：越斜越亮、幾道會跟著視角滑動的斜向反光、上緣與直角邊一條亮邊 */
        float cs=abs(dot(N,V)),F=.03+.97*pow(1.-cs,4.);vec3 Rf=reflect(-V,N*sign(dot(N,V)));
        float st=smoothstep(.7,.92,sin((vP.x+vP.z)*2.3+vP.y*1.4+dot(V.xz,vec2(3.1,2.3))+Rf.y)*.5+.5)+.5*smoothstep(.85,.97,sin((vP.x-vP.z)*5.1+vP.y*3.+dot(V.xz,vec2(-2.,4.)))*.5+.5);
        float rim=smoothstep(uMB.z-.02,uMB.z-.004,vP.y),edge=uMk<.5?smoothstep(.014,.002,max(uMB.x-abs(vP.x),uMB.y-abs(vP.z))):0.;
        float a=(F*.34+st*.09*(.35+F)+rim*.3+edge*.22)*uGl;if(uMk>1.5&&uMk<2.5)a*=al;gl_FragColor=vec4(vec3(.97,.99,1.),clamp(a,0.,.9));return;}
      if(uTop>.5){vec2 q=vP.xz*9.;float t=uTime;
        vec2 f=vec2(cos(q.x*1.7+t*1.3)+cos(q.x*.9-q.y*1.3+t*.9)+cos(q.x*3.1+q.y*2.3-t*1.7)*.5,cos(q.y*1.9-t*1.1)+cos(q.y*.8+q.x*1.2+t)+cos(q.y*3.3-q.x*2.1+t*1.5)*.5);
        N=normalize(N+vec3(f.x,0.,f.y)*.04*clamp(1.6-2.*uTn,0.,1.6)); /* 表面張力大：細碎的小波紋被拉平 */
        bool un=uCam.y<vP.y;if(un)N=-N;float cs=max(dot(N,V),0.);
        if(uLq>.5){ /* 金屬液體（水銀、熔金）：不透明，只有反光；波浪會把反光扭來扭去 */
          float ka=mix(mix(5.,2.,uLr),1.,smoothstep(.3,.7,uTn)); /* 張力大時水面本身就是圓弧，不再把傾斜放大，不然圓邊會花掉 */
          vec3 Nm=normalize(vec3(N.x*ka,N.y,N.z*ka)),Rm=reflect(-V,Nm);Rm.y=abs(Rm.y);vec3 Lm=normalize(vec3(.35,.8,.45));float nm=max(dot(Nm,normalize(Lm+V)),0.);
          vec3 cm=uFog*menv(Rm,mix(1.,uLr,Nm.y*Nm.y*Nm.y))*uLa+ /* 斜的地方（圓弧邊）不要條紋反光，只留漸層 */(pow(nm,mix(500.,30.,uLr))*mix(1.6,.5,uLr)+pow(1.-max(dot(Nm,V),0.),5.)*.3)*(uFog*.4+.6)*uLa;gl_FragColor=vec4(cm,al);return;}
        vec3 D=N-vec3(0.,un?-1.:1.,0.);vec2 off=vec2(dot(D,uR),dot(D,uU))*.085;float ol=length(off);if(ol>.045)off*=.045/ol; /* 浪很陡時折射不要偏太遠，不然水面會變成一塊一塊亂跳的色塊 */
        vec3 col=texture2D(uS,suv+off).rgb;
        float F=.02+.98*pow(1.-cs,5.);vec3 Rf=reflect(-V,N);
        if(un){ /* 第 236 版：從水面下往上看。穿出去的那一邊＝原本折射的畫面＋光源透過水面的亮斑；反射回來的那一邊＝把水裡的景象鏡射回來
                  （反射線打到缸壁或缸底的那一點在畫面上的位置——畫面上的近似，波紋只用一半去扭，全用倒影會碎掉）。比例照菲涅耳公式 */
          float Fr=frW(cs);vec3 Ta=refract(-V,N,1.33);float gs=dot(Ta,Ta)>0.?max(dot(Ta,lsun(vP)),0.):0.;vec3 thr=col+uLw*uTi*(pow(gs,260.)*2.2+pow(gs,24.)*.22);
          vec3 Rd=reflect(-V,normalize(mix(vec3(0.,-1.,0.),N,.5)));Rd.y=-abs(Rd.y)-1e-4;vec3 tv=(vec3(sign(Rd.x)*uWb.x,0.,sign(Rd.z)*uWb.z)-vP)/(Rd+step(abs(Rd),vec3(1e-5))*2e-5);
          vec4 pc=uM*vec4(vP+Rd*min(tv.y,min(tv.x,tv.z))*.985,1.);col=mix(thr,texture2D(uS,clamp(pc.xy/pc.w*.5+.5,.002,.998)).rgb,Fr);}
        else{vec3 sky=mix(vec3(.78,.87,.97),vec3(1.),smoothstep(.2,.9,Rf.y))*uLa;col=mix(col,sky,F*.38);
          vec3 Ld=lsun(vP);float nh=max(dot(N,normalize(Ld+V)),0.);col+=pow(nh,300.)*.9+pow(nh,40.)*.04; /* 高光的方向＝光系統的光源 */
          vec2 cu=vP.xz/(2.*uWb.xz)+.5;float ln=max(0.,lpat(cu))*.9*uTi;col+=ln*.13*uCa;}
        {vec2 cf=vP.xz/(2.*uWb.xz)+.5;float fo=texture2D(uC,cf).a;if(fo>.02){vec2 fq=cf*vec2(1.,uWb.z/uWb.x);float fn=caus(fq*4.+3.,uTime*.45)*.65+caus(fq*11.+7.,uTime*.7)*.5;col=mix(col,vec3(.94,.97,1.)*uLa,smoothstep(.3,.8,fo*(.35+fn))*.85);}} /* 白沫：一絲一絲、網狀的白（最濃的地方也看得到底下的水），慢慢散掉 */
        gl_FragColor=vec4(col,al);}
      else{float cs=abs(dot(N,V)),F=.02+.98*pow(1.-cs,5.),men=smoothstep(.035*(.4+2.*uTn),0.,vE);
        if(uLq>.5){ /* 金屬液體的側面：平滑的漸層（上亮下暗）＋一道柔和的高光＋上緣一條亮邊。不用水面那種條紋反光，不然平的面會變成一條一條 */
          vec3 Ns=N*sign(dot(N,V));if(uMk>.5&&uMk<2.5){vec3 Nr=normalize(vec3(vP.x/(uMB.x*uMB.x),0.,vP.z/(uMB.y*uMB.y)));Ns=Nr*sign(dot(Nr,V));F=.02+.98*pow(1.-abs(dot(Ns,V)),5.);} /* 沿輪廓的側面是一小段一小段的，法線有稜角，高光會變成直條紋 → 改用從中心往外的平滑方向 */
          if(uMk>3.5){ /* 液體球：整顆是曲面，用反光球的畫法（上亮下暗的環境＋幾道反光＋亮點） */
            vec3 Rb=reflect(-V,Ns);float nb=max(dot(Ns,normalize(normalize(vec3(.35,.8,.45))+V)),0.);
            vec3 cb=uFog*(mix(.3,1.05,smoothstep(-.6,.7,Rb.y))+.25*(1.-uLr)*smoothstep(.6,.95,sin(Rb.x*3.-Rb.z*2.+Rb.y*4.)*.5+.5))+(pow(nb,mix(300.,24.,uLr))*mix(1.4,.45,uLr)+pow(1.-max(dot(Ns,V),0.),4.)*.35)*(uFog*.4+.6);gl_FragColor=vec4(cb*uLa,al);return;}
          vec3 Rs=reflect(-V,Ns);float g=clamp(vP.y/max(uMB.z,.001),0.,1.);
          float sh=pow(max(dot(Ns,normalize(normalize(vec3(.55,.3,.6))+V)),0.),mix(48.,5.,uLr))*mix(.5,.16,uLr);
          vec3 cs2=uFog*mix(.52,.98,smoothstep(-.9,.5,Rs.y))*mix(.74,1.,g*g)*mix(.72,1.,uBk)+(sh+men*.2+F*.14)*(uFog*.4+.6);gl_FragColor=vec4(cs2*uLa,al);return;}
        gl_FragColor=vec4(vec3(1.),(.01+F*.3+men*men*.16)*uBk*al);}}`, ['aP', 'aN', 'aE'], ['uM', 'uS', 'uC', 'uK', 'uRes', 'uCam', 'uFog', 'uR', 'uU', 'uWb', 'uTop', 'uTime', 'uCa', 'uBk', 'uMk', 'uMB', 'uZf', 'uP1', 'uP2', 'uP3', 'uQ', 'uQon', 'uPf', 'uGl', 'uLq', 'uLr', 'uLa', 'uTn', 'uFf', 'uFm', 'uIr', 'uWr', 'uWn', 'uBg', 'uBs']);
  const prjU = (P, on) => { const a = PJ.ia; gl.uniform4f(P.uP1, PJ.p1[0] / a, PJ.p1[1] / a, PJ.p1[2] / a, PJ.p1[3] / a); gl.uniform4fv(P.uP2, PJ.p2); gl.uniform4fv(P.uP3, PJ.p3); const q = PJ.nq, cx = (q[0] + q[2] + q[4] + q[6]) / 4, cy = (q[1] + q[3] + q[5] + q[7]) / 4; gl.uniform2fv(P.uQ, q.map((v, i) => (i % 2 ? cy : cx) + (v - (i % 2 ? cy : cx)) * 1.004)); gl.uniform1f(P.uQon, on ? 1 : 0); };

  const QB = gl.createBuffer(), WB = gl.createBuffer(), WI = gl.createBuffer(), SB = gl.createBuffer();
  { const ix = new Uint16Array((N - 1) * (N - 1) * 6); let k = 0; for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i; ix[k++] = a; ix[k++] = a + N; ix[k++] = a + 1; ix[k++] = a + 1; ix[k++] = a + N; ix[k++] = a + N + 1; }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, WI); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); }
  const WV = new Float32Array(N * N * 7), CT = gl.createTexture(), CD = new Uint8Array(N * N * 2),   HT = gl.createTexture(), HB = new Uint8Array(N * N), HF = !!(gl.getExtension('OES_texture_float') && gl.getExtension('OES_texture_float_linear')), HRG = [0, 0];
   
  const LGT = { co: [0, 0], ls: 1, ti: 1, L: [0, 1, 0], lw: [1, 1, 1], lp: [0, 0, 0, 0], map: false }, LMN = 256; let LMP = null;
  function lightCalc() { const LT = LIGHTS[CF.light] || LIGHTS.day, LK = cl(CF.lightK, 0, 2), D0 = [-.35, -.8, -.45]  , n1 = 1.33;
    const calc = d => { const n = Math.hypot(d[0], d[1], d[2]), L = [-d[0] / n, -d[1] / n, -d[2] / n], ci = Math.max(L[1], .02), si = Math.sqrt(1 - ci * ci), sr = si / n1  , cr = Math.sqrt(1 - sr * sr);
      const rs = (ci - n1 * cr) / (ci + n1 * cr), rp = (n1 * ci - cr) / (n1 * ci + cr), F = (rs * rs + rp * rp) / 2;  
      return { L, co: [L[0] / n1 / cr, L[2] / n1 / cr], path: 1 / cr, tin: (1 - F) * ci   }; };
    const pt = LT.m === 3, a = calc(pt ? [0, -1, 0] : LT.d || D0), b = calc(D0), LM = Math.min(1, LK);
    LGT.L = a.L; LGT.co = a.co; LGT.ls = a.path / b.path; LGT.ti = a.tin / b.tin;  
    LGT.lw = LT.c ? ltC(LT).map(v => v * LM * (LT.s || 1)) : LT.m ? [0, 0, 0] : [1, .98, .92];  
    LGT.lp = pt ? [0, GEO.H + 2 / 3, 0, 1] : [0, 0, 0, 0];  
    LGT.map = VOL ? SCN.on && ((!!LT.s && LK > 0) || (CF.caus * QL.caus > 0 && CF.liquid !== 'metal'))   : !!LT.s && LK > 0;   }
  function lightBake() { if (!LGT.map) return; const wb = wbox();
    if (!LMP) { LMP = { t: gl.createTexture(), f: gl.createFramebuffer(), b: gl.createBuffer() }; gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, LMP.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, LMN, LMN, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, LMP.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, LMP.t, 0); gl.bindBuffer(gl.ARRAY_BUFFER, LMP.b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      LMP.P = prog('attribute vec2 aP;varying vec2 vU;void main(){vU=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}', `precision highp float;varying vec2 vU;uniform sampler2D uC;uniform float uTime;uniform vec3 uWb;${CAUS}${LPAT}
        void main(){gl_FragColor=vec4(vec3(clamp((lpat(vU)+.3)/3.3,0.,1.)),1.);}`, ['aP'], ['uC', 'uTime', 'uWb']); }
    const P = LMP.P; gl.bindFramebuffer(gl.FRAMEBUFFER, LMP.f); gl.viewport(0, 0, LMN, LMN); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(false); gl.useProgram(P.p); gl.uniform1f(P.uTime, ST.t); gl.uniform3fv(P.uWb, wb); gl.uniform1i(P.uC, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT);
    gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.bindBuffer(gl.ARRAY_BUFFER, LMP.b); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enableVertexAttribArray(1); gl.enable(gl.BLEND); gl.depthMask(true); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); }
  function lightU(P) { const U = P.uLG || (P.uLG = LGN.map(k => gl.getUniformLocation(P.p, k))); gl.uniform1i(U[0], 6); gl.uniform2fv(U[1], LGT.co); gl.uniform1f(U[2], LGT.ls); gl.uniform1f(U[3], LGT.ti); gl.uniform3fv(U[4], LGT.L); gl.uniform3fv(U[5], LGT.lw); gl.uniform4fv(U[6], LGT.lp); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, LGT.map && LMP ? LMP.t : WHITE); gl.activeTexture(gl.TEXTURE0); }
  const WHITE = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, WHITE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
  let FB = null;
  function fbo() { if (FB && FB.w === cv.width && FB.h === cv.height) return; if (FB) { gl.deleteFramebuffer(FB.f); gl.deleteTexture(FB.t); gl.deleteRenderbuffer(FB.r); }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, cv.width, cv.height);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); FB = { f, t, r, w: cv.width, h: cv.height }; }
  function fit() { if (VOL) {   DPR = 1; const w = Math.max(8, Math.round(VOL.W * QL.scale)), h = Math.max(8, Math.round(VOL.H * QL.scale)) * (SCN.on ? 1 : 3)  ; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return; } if (EMB) {   DPR = 1; const a = ART && mode() !== 'cube' ? ART.w / Math.max(1, ART.h) : 1, S = Math.max(16, Math.min(2048, Math.round(EMB.size * QL.scale))), w = a >= 1 ? S : Math.max(2, Math.round(S * a)), h = a >= 1 ? Math.max(2, Math.round(S / a)) : S; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return; } DPR = Math.min(2, window.devicePixelRatio || 1) * QL.scale  ; const w = Math.max(2, Math.round(cv.clientWidth * DPR)), h = Math.max(2, Math.round(cv.clientHeight * DPR)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; QL.wake = performance.now() + 400; } }

   
  const wbox = () => [GEO.w - .004, GEO.L, GEO.d - .004], mkU = () => RV.on ? (RV.ball ? 4 : 3) : MK.on ? (MK.ax === 'xz' ? 1 : 2) : 0;
  const QV = new Float32Array(30), UV0 = [0, 0, 1, 0, 1, 1, 0, 1];
  function mat(o) { const c = o.col || [1, 1, 1, 1]; gl.uniform4f(PO.uCol, c[0], c[1], c[2], c[3] == null ? 1 : c[3]); gl.uniform1f(PO.uUseT, o.tex && !o.pj ? 1 : 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.tex || WHITE);
    const r = o.uvR || [0, 0, 1, 1]; gl.uniform4f(PO.uUvR, r[0], r[1], r[2], r[3]); gl.uniform1f(PO.uHole, o.hole ? 1 : 0); gl.uniform1f(PO.uSh, o.shadow ? 1 : 0); gl.uniform1f(PO.uFo, o.fog || 0); gl.uniform1f(PO.uFk, o.fk == null ? 1 : o.fk); gl.uniform1f(PO.uCa, o.noCa ? 0 : CF.caus); gl.uniform1f(PO.uClip, o.clip ? 1 : 0); gl.uniform1f(PO.uPr, o.pj ? 1 : 0); { const mr = o.mir; gl.uniform4f(PO.uMir, mr ? mr[0] : 0, mr ? mr[1] : 0, 0, mr ? 1 : 0); } gl.uniform1f(PO.uVs, o.vs ? 1 : 0); gl.uniform1f(PO.uMt, o.mt ? 1 : 0); gl.uniform1f(PO.uLo, o.noLt || o.shadow ? 0 : 1); }
  function quad(P, o) { o = o || {}; const uv = o.uv || UV0, ix = [0, 1, 2, 0, 2, 3]; for (let k = 0; k < 6; k++) { const i = ix[k]; QV[k * 5] = P[i][0]; QV[k * 5 + 1] = P[i][1]; QV[k * 5 + 2] = P[i][2]; QV[k * 5 + 3] = uv[i * 2]; QV[k * 5 + 4] = uv[i * 2 + 1]; }
    gl.bindBuffer(gl.ARRAY_BUFFER, QB); gl.bufferData(gl.ARRAY_BUFFER, QV, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12); mat(o); if (o.mt) { const n = norm(cross(sub(P[1], P[0]), sub(P[3], P[0]))); gl.uniform3f(PO.uNm, n[0], n[1], n[2]); } gl.drawArrays(gl.TRIANGLES, 0, 6); }
  

  function lrot(Q, r, x0, x1, y0, y1, z) { const R = Math.PI / 180, cr = Math.cos((+r.rl || 0) * R), sr = Math.sin((+r.rl || 0) * R), cp = Math.cos((+r.pt || 0) * R), sp = Math.sin((+r.pt || 0) * R), cy = Math.cos((+r.yw || 0) * R), sy = Math.sin((+r.yw || 0) * R),
      px = x0 + (r.u == null ? .5 : +r.u) * (x1 - x0), py = y1 - (r.v == null ? 1 : +r.v) * (y1 - y0);
    return Q.map(q => { const dx = q[0] - px, dy = q[1] - py, x = dx * cr + dy * sr, y = -dx * sr + dy * cr, z2 = y * sp; return [px + x * cy - z2 * sy, py + y * cp, z - (x * sy + z2 * cy)]; }); }
  function drawGeo(k, o) { for (const g of MK.geo) if (g.k === k && g.n) { gl.bindBuffer(gl.ARRAY_BUFFER, g.buf); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12); mat(Object.assign({ vs: 1 }, o)); gl.drawArrays(gl.TRIANGLES, 0, g.n); } }
  const shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k, 1];
  function drawScene() {
    const m = mode(), w = GEO.w, d = GEO.d, H = GEO.H, bg = hex(CF.bg), wb = wbox(), fog = hex(CF.color), M = MK.on;
    gl.clearColor(bg[0], bg[1], bg[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(PO.p); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniformMatrix4fv(PO.uM, false, CAM.mvp); gl.uniform3fv(PO.uCam, CAM.eye); gl.uniform3fv(PO.uWb, wb); gl.uniform3fv(PO.uFog, fog); gl.uniform1f(PO.uDens, CF.dens); gl.uniform1f(PO.uTime, ST.t); gl.uniform1f(PO.uMk, mkU()); gl.uniform3f(PO.uMB, w, d, H); gl.uniform1f(PO.uZf, RV.zf ? 1 : 0); gl.uniform4fv(PO.uReg, GEO.uv);
    lightU(PO); gl.uniform1i(PO.uT, 0); gl.uniform1i(PO.uC, 1); gl.uniform1i(PO.uK, 2); gl.uniform1i(PO.uHt, 3); gl.uniform1i(PO.uPf, 4); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, RV.tex || WHITE); gl.uniform1f(PO.uHo, HF ? 0 : 128 / 255); gl.uniform1f(PO.uHk, HF ? 1 : 255 / 254); gl.uniform2f(PO.uHr, HRG[0], HRG[1]); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, HT); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, MK.tex);
    const fc = hex(CF.floorColor), wc = hex(CF.wallColor), img = ART ? texOf(ART.layers[0]) : null, MT = CF.wallMat === 'metal',   inner = CF.inner === 'auto' ? (MT ? 'color' : 'img') : CF.inner, WS = CF.inner !== 'auto' || MT, mc = c => MT ? { col: c, mt: 1 } : { col: c };
    const wt = k => WALL[k] ? texOf(flatOf(WALL[k])) : null, cq = o => Object.assign({ clip: M }, o);
    const F = [[-w, 0, -d], [w, 0, -d], [w, 0, d], [-w, 0, d]], Bk = [[-w, H, -d], [w, H, -d], [w, 0, -d], [-w, 0, -d]], Lf = [[-w, H, d], [-w, H, -d], [-w, 0, -d], [-w, 0, d]], Rt = [[w, H, -d], [w, H, d], [w, 0, d], [w, 0, -d]], Fr = [[w, H, d], [-w, H, d], [-w, 0, d], [w, 0, d]], Ce = [[-w, H, d], [w, H, d], [w, H, -d], [-w, H, -d]];
    const LT = LIGHTS[CF.light] || LIGHTS.day, LK = cl(CF.lightK, 0, 2), LA = LT.a.map(v => 1 + (v - 1) * Math.min(1, LK)), LC = (LT.c ? ltC(LT) : [0, 0, 0]).map(v => v * (LT.s || 0) * LK), FM = CF.floorMode === 'none' && m !== 'cube' ? 'deep' : CF.floorMode;
    prjU(PO, false); const VD = !!CF.void, fl = o => FM === 'solid' ? o : { fog: VD ? 4 : 5, clip: o.clip };   { const vc = hex(CF.voidColor); gl.uniform1f(PO.uVd, VD ? 1 : 0); gl.uniform1f(PO.uVt, VKINDS.indexOf(CF.voidKind) > 0 ? VKINDS.indexOf(CF.voidKind) : 0); gl.uniform3f(PO.uVc, vc[0], vc[1], vc[2]); gl.uniform1f(PO.uVk, 18 / (w + d)); gl.uniform1f(PO.uRg, cl(CF.rough, 0, 1)); gl.uniform3f(PO.uNm, 0, 0, 1);
      gl.uniform3fv(PO.uLa, LA); gl.uniform1f(PO.uLm, LT.m); gl.uniform1f(PO.uLk, LK); gl.uniform3f(PO.uLc, LC[0], LC[1], LC[2]); gl.uniform3fv(PO.uNa, neonV('neonA')); gl.uniform3fv(PO.uNb, neonV('neonB')); gl.uniform3fv(PO.uGc, LT.m === 2 ? ltC(LT) : GLOWC); { const dn = norm(LT.d || [0, -1, 0]); gl.uniform3f(PO.uLd, dn[0], dn[1], dn[2]); } }
    if (PJ.on) {  
      gl.disable(gl.DEPTH_TEST); gl.uniformMatrix4fv(PO.uM, false, PJ.bg); quad([[0, 0, 0], [PJ.ia, 0, 0], [PJ.ia, 1, 0], [0, 1, 0]], { tex: img, noCa: 1, fk: 0, noLt: 1 }); gl.enable(gl.DEPTH_TEST); gl.uniformMatrix4fv(PO.uM, false, CAM.mvp); gl.uniform1f(PO.uQon, RV.on ? 0 : 1);
      const pw = (k, sh) => wt(k) ? { tex: wt(k) } : CF.inner === 'color' || (MT && CF.inner === 'auto') ? mc(shade(wc, sh)) : { tex: img, pj: 1 };
      if (VD) { if (CF.voidFloor) quad(F, fl(Object.assign({ clip: RV.on }, pw('floor', .92)))); } else if (RV.on) quad(F, fl(Object.assign({ clip: 1 }, pw('floor', .92)))); else {
      quad(F, fl(pw('floor', .92))); quad(Bk, pw('back', .8)); quad(Lf, pw('side', .7)); quad(Rt, pw('side', .74)); if (m === 'up') quad(Ce, pw('x', .6)); else quad(Fr, pw('back', .7)); }
    } else if (m === 'cube' && BL.on) {  
       
      if (BL.sess && !VD) drawSessShadow();  
      gl.uniformMatrix4fv(PO.uM, false, BL.M);
    } else if (m === 'cube') {
      if (!VD) { const gy = -.07 - Math.max(0, ST.O[1]); gl.depthMask(false); if (RV.ball) gl.uniform3f(PO.uShB, .02, .02, w * .95 + Math.max(0, ST.O[1]) * .5); else if (RV.bag) gl.uniform3f(PO.uShB, Math.max(.02, w * .8 - d), .02, d * 1.15 + Math.max(0, ST.O[1]) * .5);   else gl.uniform3f(PO.uShB, w * .96, d * .96, .22 + Math.max(0, ST.O[1]) * .5);
      quad([[-9, gy, -9], [9, gy, -9], [9, gy, 9], [-9, gy, 9]], { shadow: 1 }); gl.depthMask(true); }
      if (CF.base && !VD && FM === 'solid' && !RV.on) { const b = -.06, c0 = [.97, .98, .99, 1], c1 = [.72, .86, .93, 1];
        if (M) { drawGeo('slabA', { col: c0, noCa: 1 }); drawGeo('slabB', { col: c1, noCa: 1 }); }
        else { const st = (y0, y1, c) => { quad([[-w, y1, d], [w, y1, d], [w, y0, d], [-w, y0, d]], { col: c, noCa: 1 }); quad([[w, y1, -d], [-w, y1, -d], [-w, y0, -d], [w, y0, -d]], { col: shade(c, .93), noCa: 1 }); quad([[-w, y1, -d], [-w, y1, d], [-w, y0, d], [-w, y0, -d]], { col: shade(c, .9), noCa: 1 }); quad([[w, y1, d], [w, y1, -d], [w, y0, -d], [w, y0, d]], { col: shade(c, .96), noCa: 1 }); }; st(b, b * .45, c0); st(b * .45, 0, c1); }
        quad([[-w, b, -d], [w, b, -d], [w, b, d], [-w, b, d]], cq({ col: shade(c0, .8), noCa: 1 })); }
      gl.uniformMatrix4fv(PO.uM, false, cM());
      if (RV.on) { } else if (FM === 'deep') quad(F, fl(cq({}))); else if (FM === 'solid' && (!VD || CF.voidFloor)) quad(F, cq(wt('floor') ? { tex: wt('floor') } : mc([fc[0], fc[1], fc[2], 1])));
      if (MT && !M && !VD && !RV.on) {   const e = CAM.eye; if (e[2] > -d && !wt('back')) quad(Bk, mc(shade(wc, .8))); if (e[2] < d && !wt('back')) quad(Fr, mc(shade(wc, .8))); if (e[0] > -w && !wt('side')) quad(Lf, mc(shade(wc, .72))); if (e[0] < w && !wt('side')) quad(Rt, mc(shade(wc, .76))); }
      if (!M && !VD && !RV.on) { if (wt('back')) quad(Bk, { tex: wt('back') }); if (wt('side')) { quad(Lf, { tex: wt('side') }); quad(Rt, { tex: wt('side') }); } }
    } else {
      const reg = { tex: img, uvR: GEO.uv };
      if (VD) { if (CF.voidFloor) quad(F, fl(cq(wt('floor') ? { tex: wt('floor') } : mc(shade(wc, .92))))); }
      else if (m === 'up') { quad(Bk, cq(wt('back') ? { tex: wt('back') } : inner === 'img' ? reg : mc(shade(wc, .8)))); if (!M) { if (WS || wt('floor') || FM !== 'solid') quad(F, fl(wt('floor') ? { tex: wt('floor') } : mc(shade(wc, .92)))); if (WS) quad(Ce, mc(shade(wc, .6))); } }
      else { quad(F, fl(cq(wt('floor') ? { tex: wt('floor') } : inner === 'img' ? reg : mc(shade(wc, .95))))); if (!M && (WS || wt('back'))) { quad(Bk, wt('back') ? { tex: wt('back') } : mc(shade(wc, .78))); quad(Fr, wt('back') ? { tex: wt('back') } : mc(shade(wc, .7))); } }
      if (VD) { } else if (M) { if (WS) drawGeo('wall', Object.assign(mc(shade(wc, .86)), { noCa: 1 })); } else if (WS || wt('side')) { quad(Lf, wt('side') ? { tex: wt('side') } : mc(shade(wc, .7))); quad(Rt, wt('side') ? { tex: wt('side') } : mc(shade(wc, .74))); }
      quad(GEO.card.P, { tex: img, hole: 1, noCa: 1, noLt: 1 });
    }
    if (!BL.on) {  
      const x = wb[0] + .008, y = wb[1] + HRG[1] + .004, z = wb[2] + .008, e = CAM.eye, B = -.004; gl.depthMask(false);
      if (VD && m !== 'cube' && !PJ.on) {  
        const Y = H, o = { fog: 4 }; quad([[-x, Y, -z], [x, Y, -z], [x, B, -z], [-x, B, -z]], o); quad([[-x, Y, -z], [-x, Y, z], [-x, B, z], [-x, B, -z]], o); quad([[x, Y, -z], [x, Y, z], [x, B, z], [x, B, -z]], o); quad([[-x, B, -z], [x, B, -z], [x, B, z], [-x, B, z]], o); quad([[-x, Y, -z], [x, Y, -z], [x, Y, z], [-x, Y, z]], o); if (m === 'flat') quad([[-x, Y, z], [x, Y, z], [x, B, z], [-x, B, z]], o); }
       
      for (const pass of VD ? [3] : [1, 2]) { if (pass === 1) gl.blendFunc(gl.ZERO, gl.SRC_COLOR); else if (pass === 2) gl.blendFunc(gl.ONE, gl.ONE); const o = { fog: pass };
        if (e[2] > -z) quad([[-x, y, -z], [x, y, -z], [x, B, -z], [-x, B, -z]], o); if (e[2] < z) quad([[-x, y, z], [x, y, z], [x, B, z], [-x, B, z]], o);
        if (e[0] > -x) quad([[-x, y, -z], [-x, y, z], [-x, B, z], [-x, B, -z]], o); if (e[0] < x) quad([[x, y, -z], [x, y, z], [x, B, z], [x, B, -z]], o);
        if (e[1] > B) quad([[-x, B, -z], [x, B, -z], [x, B, z], [-x, B, z]], o); if (e[1] < y) quad([[-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z]], o); }
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(true); }
     
    const L = [];
    for (const s of SCENE) { const art = s.art, k = 2 * w / art.w, z = cl(s.z, -1, 1) * d * .97, n = art.layers.length;   const flr = (tex, xa, xb, y, a) => L.push({ P: [[xa, y, -d * .995], [xb, y, -d * .995], [xb, y, d * .995], [xa, y, d * .995]], tex, c: [0, y, 0], a, fl: 1 }), fk = Math.min(1, (s.size || 1) / .9); if (art.floor && art.floor.img) flr(texOf(art.floor), -w * .995 * fk, w * .995 * fk, .004, 1);
      art.layers.forEach((l, i) => { if (l.hid) return; if (l.floor) { if (!(art.floor && art.floor.img)) { const sz = s.size || 1, x0 = (l.x - art.w / 2) * k * sz; flr(texOf(l), x0, x0 + l.w * k * sz, .004 + i * .0005, l.op == null ? 1 : l.op); } return; }   const sz = s.size || 1, zz = l.z != null ? cl(l.z + (s.grp ? +s.z || 0 : 0)  , -1, 1) * d * .97 : n > 1 ? cl(z + (i / (n - 1) - .5) * (s.spread == null ? .6 : s.spread) * 2 * d, -d * .97, d * .97) : z, x0 = (l.x - art.w / 2) * k * sz, y1 = (art.h - l.y) * k * sz + (s.y || 0), x1 = x0 + l.w * k * sz, y0 = y1 - l.h * k * sz;
        const P = l.rot ? lrot([[x0, y1, zz], [x1, y1, zz], [x1, y0, zz], [x0, y0, zz]], l.rot, x0, x1, y0, y1, zz) : null;
      L.push(P ? { P, tex: texOf(l), c: [(P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2, (P[0][2] + P[2][2]) / 2], a: l.op == null ? 1 : l.op } : { P: [[x0, y1, zz], [x1, y1, zz], [x1, y0, zz], [x0, y0, zz]], tex: texOf(l), c: [(x0 + x1) / 2, (y0 + y1) / 2, zz], a: l.op == null ? 1 : l.op }); }); }
    for (const o of ITEMS) { const r = rOf(o), hw = r * o.ax, hh = r * o.ay, p = o.p; let X, Y;
      if (o.mode === 'lay' && o.state === 'water' && !o.held) { const s = slope(p[0], p[2]), c = Math.cos(o.yaw), sn = Math.sin(o.yaw); X = [c * hw, (s[0] * c + s[1] * sn) * hw, sn * hw]; Y = [sn * hh, (s[0] * sn - s[1] * c) * hh, -c * hh]; }
      else { const c = Math.cos(o.ang), sn = Math.sin(o.ang); X = add(mul(CAM.R, c * hw), mul(CAM.U, sn * hw)); Y = add(mul(CAM.R, -sn * hh), mul(CAM.U, c * hh)); }
      L.push({ P: [add(sub(p, X), Y), add(add(p, X), Y), sub(add(p, X), Y), sub(sub(p, X), Y)], tex: texOf(o.L), c: p, a: 1, fk: .6 }); }
    L.sort((a, b) => (b.fl || 0) - (a.fl || 0)   || dot(sub(b.c, CAM.eye), CAM.F) - dot(sub(a.c, CAM.eye), CAM.F));
    const GM = glassOn() && m === 'cube', MM = MT && !PJ.on;  
    if ((GM || MM) && !M && !VD && !RV.on) {  
      const e = CAM.eye, a = GM ? Math.min(.5, .34 * CF.glass) : .5 * (1 - .7 * cl(CF.rough, 0, 1)), W4 = [[0, w, e[0] < w && !(MM && wt('side'))], [0, -w, e[0] > -w && !(MM && wt('side'))], [2, d, e[2] < d && !(MM && wt('back'))], [2, -d, e[2] > -d && !(MM && (wt('back') || (m === 'up' && inner === 'img')))]]; gl.depthMask(false); if (MM) gl.disable(gl.DEPTH_TEST);
      for (const [ax, pos, on] of W4) if (on) for (const q of L) quad(q.P.map(P => { const R = P.slice(); R[ax] = 2 * pos - R[ax]; return R; }), { tex: q.tex, col: [1, 1, 1, q.a * a], noCa: 1, mir: [ax, pos] });
      if (MM) gl.enable(gl.DEPTH_TEST); gl.depthMask(true); }
    for (const q of L) quad(q.P, { tex: q.tex, col: q.col ? [q.col[0], q.col[1], q.col[2], q.a] : [1, 1, 1, q.a], fk: q.fk });
    if (LT.s && LK > 0 && CF.liquid !== 'metal' && !BL.on) {  
      const x = wb[0] - .002, y = wb[1] + HRG[1], z = wb[2] - .002, e = CAM.eye, B = .001, o = { fog: 6 }; gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE);
      if (e[2] > -z) quad([[-x, y, -z], [x, y, -z], [x, B, -z], [-x, B, -z]], o); if (e[2] < z) quad([[-x, y, z], [x, y, z], [x, B, z], [-x, B, z]], o); if (e[0] > -x) quad([[-x, y, -z], [-x, y, z], [-x, B, z], [-x, B, -z]], o); if (e[0] < x) quad([[x, y, -z], [x, y, z], [x, B, z], [x, B, -z]], o);
      if (e[1] > B) quad([[-x, B, -z], [x, B, -z], [x, B, z], [-x, B, z]], o); if (e[1] < y) quad([[-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z]], o);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
  }
   
  const PSH = VOL ? null : prog('attribute vec3 aP;attribute vec2 aU;uniform mat4 uM;varying float vA;void main(){vA=aU.x;gl_Position=uM*vec4(aP,1.);}', 'precision mediump float;varying float vA;void main(){gl_FragColor=vec4(.16,.22,.34,.3*vA*vA*(3.-2.*vA));}', ['aP', 'aU'], ['uM']), SHB = gl.createBuffer(), SHI = gl.createBuffer();
  function drawSessShadow() { const NU = BL.NU, V = BL.SV, I = BL.SI, sh = BL.sh, cx = BL.c[0] + BL.T[0], cz = BL.c[2] + BL.T[2], AL = [1, 1, .71, 0], hk = Math.min(GEO.L, .7), e = .1 + .22 * hk, lx = -.35 * hk * .45, lz = -.45 * hk * .45;   let o = 0;
    for (let g = 0; g < 4; g++) for (let i = 0; i < NU; i++) { const th = i / NU * 2 * Math.PI, r = (sh[(i + NU - 1) % NU] + 2 * sh[i] + sh[(i + 1) % NU]) / 4, R = [r * .5, Math.max(r * .5, r - e * .4), r, r + e][g]; V[o++] = cx + lx + Math.cos(th) * R; V[o++] = -.003; V[o++] = cz + lz + Math.sin(th) * R; V[o++] = AL[g]; V[o++] = 0; }
    V[o++] = cx + lx; V[o++] = -.003; V[o++] = cz + lz; V[o++] = 1; V[o++] = 0;  
    if (!BL.SIok) { let k = 0; for (let g = 0; g < 3; g++) for (let i = 0; i < NU; i++) { const p0 = g * NU + i, p1 = g * NU + (i + 1) % NU, p2 = p0 + NU, p3 = p1 + NU; I[k++] = p0; I[k++] = p2; I[k++] = p1; I[k++] = p1; I[k++] = p2; I[k++] = p3; } for (let i = 0; i < NU; i++) { I[k++] = NU * 4; I[k++] = i; I[k++] = (i + 1) % NU; } BL.SIok = true; }
    gl.useProgram(PSH.p); gl.uniformMatrix4fv(PSH.uM, false, CAM.mvp); gl.depthMask(false); gl.bindBuffer(gl.ARRAY_BUFFER, SHB); gl.bufferData(gl.ARRAY_BUFFER, V, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, SHI); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.DYNAMIC_DRAW); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(true); gl.useProgram(PO.p); }
  function buildWater() {
    const w = GEO.w - .004, d = GEO.d - .004, L = GEO.L, h = HR, A = MK.act, dx = 2 * w / (N - 1), dz = 2 * d / (N - 1), t = ST.t, sw = QL.still ? 0 : .0035 * CF.wave, CHP = .085 * Math.min(1.5, CF.wave); let lo = 1e9, hi = -1e9; bulge();
     
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, x = i * dx, z = j * dz; let v = SIM.h[k] * DF[k] + BG[k];
      if (!A[k]) {  
        if (BG.free) v = -L; else { let sm = 0, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const ii = i + a, jj = j + b; if (ii >= 0 && jj >= 0 && ii < N && jj < N && A[jj * N + ii]) { sm += SIM.h[jj * N + ii] + BG[jj * N + ii]; n++; } }
          if (n) v = sm / n;   else { const q = MK.near ? MK.near[k] : k; v = SIM.h[q] + BG[q]; } } }
      h[k] = v + (Math.sin(x * 3.1 + t * .9) + Math.sin(z * 2.7 - t * .7 + 1.3) + Math.sin((x + z) * 2.2 + t * .6) * .7) * sw * DF[k]; if (BG.free && h[k] < -L) h[k] = -L; if (RV.on && h[k] > GEO.H - L - .002) h[k] = GEO.H - L - .002; }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, o = k * 7, im = i ? i - 1 : 0, ip = i < N - 1 ? i + 1 : i, jm = j ? j - 1 : 0, jp = j < N - 1 ? j + 1 : j;
      const nx = -(h[j * N + ip] - h[j * N + im]) / ((ip - im) * dx), nz = -(h[jp * N + i] - h[jm * N + i]) / ((jp - jm) * dz);
      const sg = Math.hypot(nx, nz), st = cl((sg - .3) / 1.1, 0, 1), ef = !A[k] || !A[j * N + Math.max(0, i - 3)] || !A[j * N + Math.min(N - 1, i + 3)] || !A[Math.max(0, j - 3) * N + i] || !A[Math.min(N - 1, j + 3) * N + i] ? 0 : Math.min(1, Math.min(i, N - 1 - i, j, N - 1 - j) / 4), cc = Math.min(CHP * st * st * (3 - 2 * st) * ef, 1.3 * (RV.zk !== 1 ? Math.min(dx, dz) : dx) / (sg + 1e-6));    
      WV[o] = -w + i * dx - nx * cc; WV[o + 1] = L + h[k]; WV[o + 2] = -d + j * dz - nz * cc; WV[o + 3] = nx; WV[o + 4] = 1; WV[o + 5] = nz; WV[o + 6] = 1 - DF[k];  
      const c0 = h[k], lap = (A[j * N + im] ? h[j * N + im] : c0) + (A[j * N + ip] ? h[j * N + ip] : c0) + (A[jm * N + i] ? h[jm * N + i] : c0) + (A[jp * N + i] ? h[jp * N + i] : c0) - 4 * c0; CD[k * 2] = A[k] ? cl(128 - lap * 9000, 0, 255) : 128; CD[k * 2 + 1] = cl(Math.round(FO[k] * 255), 0, 255); if (h[k] < lo) lo = h[k]; if (h[k] > hi) hi = h[k]; }
    HRG[0] = Math.max(lo - .003, -L); HRG[1] = hi + .003;
    if (VOL && !SCN.on) gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);   else { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, HT); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); if (HF) gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, N, N, 0, gl.LUMINANCE, gl.FLOAT, h); else { for (let k = 0; k < N * N; k++) HB[k] = cl(Math.round(128 + h[k] * 254), 0, 255); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, N, N, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, HB); }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE_ALPHA, N, N, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, CD);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.activeTexture(gl.TEXTURE0);
    let o = 0; const put = (x, y, z, nx, nz, e) => { SV[o++] = x; SV[o++] = y; SV[o++] = z; SV[o++] = nx; SV[o++] = 0; SV[o++] = nz; SV[o++] = e; };
    const band = (a, b, nx, nz) => { put(a[0], a[1], a[2], nx, nz, 0); put(a[0], 0, a[2], nx, nz, a[1]); put(b[0], b[1], b[2], nx, nz, 0); put(b[0], b[1], b[2], nx, nz, 0); put(a[0], 0, a[2], nx, nz, a[1]); put(b[0], 0, b[2], nx, nz, b[1]); };
    if (RV.on) {  
      const SEG = 48, RG = RV.rg || 14, kk = .985, ZK = zkAt(L), RL = profR(L) * kk, top = (c, sn) => {  
        const f = r => profR(cl(L + bil(h, r * c, r * sn * ZK), 0, GEO.H)) * kk - r; let r1 = GEO.w, r0 = r1; for (let q = 1; q <= 16; q++) { r0 = GEO.w * (1 - q / 16); if (f(r0) >= 0) break; r1 = r0; }
        for (let q = 0; q < 8; q++) { const m = (r0 + r1) / 2; if (f(m) >= 0) r0 = m; else r1 = m; } return cl(L + bil(h, r0 * c, r0 * sn * ZK), .001, GEO.H); }, P = (c, sn, y) => { const R = profR(y) * kk; return [R * c, y, R * sn * zkAt(y)]; }, pv = (Q, c, sn, e) => { if (ZK !== 1) { const l = Math.hypot(c, sn / ZK); put(Q[0], Q[1], Q[2], c / l, sn / ZK / l, e); } else put(Q[0], Q[1], Q[2], c, sn, e); };
      for (let a = 0; a < SEG; a++) { const f0 = a / SEG * 6.2832, f1 = (a + 1) / SEG * 6.2832, c0 = Math.cos(f0), s0 = Math.sin(f0), c1 = Math.cos(f1), s1 = Math.sin(f1), t0 = top(c0, s0), t1 = top(c1, s1);
        for (let g = 0; g < RG; g++) { const u0 = g / RG, u1 = (g + 1) / RG, A0 = P(c0, s0, t0 * u0), A1 = P(c0, s0, t0 * u1), B0 = P(c1, s1, t1 * u0), B1 = P(c1, s1, t1 * u1);
          pv(A1, c0, s0, t0 * (1 - u1)); pv(A0, c0, s0, t0 * (1 - u0)); pv(B1, c1, s1, t1 * (1 - u1)); pv(B1, c1, s1, t1 * (1 - u1)); pv(A0, c0, s0, t0 * (1 - u0)); pv(B0, c1, s1, t1 * (1 - u0)); } }
      SVN[0] = 0; SVN[1] = o / 7;
    } else if (MK.on && MK.ax === 'xz') {  
      const e = CAM.eye, pts = MK.segs.map(s => { const A2 = [-w + s[0] * 2 * w, 0, -d + s[1] * 2 * d], B2 = [-w + s[2] * 2 * w, 0, -d + s[3] * 2 * d]; A2[1] = L + bil(h, A2[0], A2[2]); B2[1] = L + bil(h, B2[0], B2[2]); const nl = Math.hypot(s[4] / w, s[5] / d) || 1, nx = s[4] / w / nl, nz = s[5] / d / nl; return { A: A2, B: B2, nx, nz, f: (e[0] - A2[0]) * nx + (e[2] - A2[2]) * nz > 0 }; });
      for (const p of pts) if (!p.f) band(p.A, p.B, p.nx, p.nz); SVN[0] = o / 7; for (const p of pts) if (p.f) band(p.A, p.B, p.nx, p.nz); SVN[1] = o / 7;
    } else {  
      const edge = (f, nx, nz) => { for (let i = 0; i < N - 1; i++) band(f(i), f(i + 1), nx, nz); };
      edge(i => [-w + i * dx, L + h[i], -d], 0, -1); edge(i => [-w + i * dx, L + h[(N - 1) * N + i], d], 0, 1); edge(i => [-w, L + h[i * N], -d + i * dz], -1, 0); edge(i => [w, L + h[i * N + N - 1], -d + i * dz], 1, 0); SVN[0] = -1; SVN[1] = o / 7; }
  }
  function drawWater() {
    const wb = wbox(), fog = hex(CF.color), E = (N - 1) * 6;
    gl.useProgram(PW.p); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); gl.depthMask(false);
    gl.uniformMatrix4fv(PW.uM, false, cM()); gl.uniform3fv(PW.uCam, CAM.eye); gl.uniform3fv(PW.uFog, fog); gl.uniform3fv(PW.uR, CAM.R); gl.uniform3fv(PW.uU, CAM.U); gl.uniform3fv(PW.uWb, wb); gl.uniform2f(PW.uRes, cv.width, cv.height); gl.uniform1f(PW.uTime, ST.t); gl.uniform1f(PW.uWr, foldOn() ? cl(CF.filmFold, 0, .06) : 0); gl.uniform1f(PW.uWn, cl(CF.filmFoldN, .5, 8)); gl.uniform1f(PW.uBg, RV.bag ? 1 : 0); gl.uniform1f(PW.uBs, CF.bagStyle === 'hang' ? 1 : 0); gl.uniform1f(PW.uCa, CF.caus); gl.uniform1f(PW.uMk, mkU()); gl.uniform3f(PW.uMB, GEO.w, GEO.d, GEO.H); gl.uniform1f(PW.uZf, RV.zf ? 1 : 0); { const LT = LIGHTS[CF.light] || LIGHTS.day, LK = Math.min(1, cl(CF.lightK, 0, 2)); gl.uniform3fv(PW.uLa, LT.a.map(v => 1 + (v - 1) * LK)); gl.uniform1f(PW.uLq, CF.liquid === 'metal' ? 1 : 0); gl.uniform1f(PW.uTn, cl(CF.tension, 0, 1)); gl.uniform1f(PW.uLr, cl(CF.lqRough, 0, 1)); }
    prjU(PW, PJ.on && !RV.on); gl.uniform1i(PW.uPf, 4); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, RV.tex || WHITE); gl.uniform1i(PW.uS, 0); gl.uniform1i(PW.uK, 2); gl.uniform1i(PW.uC, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, MK.tex); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, FB.t); lightU(PW);
    const ptr = () => { gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24); };
    const nr = [[0, 0, -1, 0, 0, -wb[2]], [0, 0, 1, 0, 0, wb[2]], [-1, 0, 0, -wb[0], 0, 0], [1, 0, 0, wb[0], 0, 0]], front = nr.map(n => (CAM.eye[0] - n[3]) * n[0] + (CAM.eye[2] - n[5]) * n[2] > 0);
    const sides = f => { gl.uniform1f(PW.uTop, 0); gl.uniform1f(PW.uBk, f ? 1 : .4); gl.bindBuffer(gl.ARRAY_BUFFER, SB); ptr();
      if (SVN[0] < 0) { for (let k = 0; k < (MK.on ? 2 : 4); k++) if (front[k] === f) gl.drawArrays(gl.TRIANGLES, k * E, E); } else if (f) { if (SVN[1] > SVN[0]) gl.drawArrays(gl.TRIANGLES, SVN[0], SVN[1] - SVN[0]); } else if (SVN[0] > 0) gl.drawArrays(gl.TRIANGLES, 0, SVN[0]); };
    gl.bindBuffer(gl.ARRAY_BUFFER, SB); gl.bufferData(gl.ARRAY_BUFFER, SV, gl.DYNAMIC_DRAW); sides(false);
    const OPQ = RV.on && CF.liquid === 'metal'; if (OPQ) gl.depthMask(true);  
    gl.uniform1f(PW.uTop, 1); gl.bindBuffer(gl.ARRAY_BUFFER, WB); gl.bufferData(gl.ARRAY_BUFFER, WV, gl.DYNAMIC_DRAW); ptr(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, WI); gl.drawElements(gl.TRIANGLES, (N - 1) * (N - 1) * 6, gl.UNSIGNED_SHORT, 0);
    sides(true); if (OPQ) gl.depthMask(false);
    if (glassOn() && GLS.n) { gl.uniform1f(PW.uTop, 2); gl.uniform1f(PW.uGl, CF.glass); gl.uniform1f(PW.uBk, 1); gl.bindBuffer(gl.ARRAY_BUFFER, GLS.buf); ptr(); gl.drawArrays(gl.TRIANGLES, 0, GLS.n); }
    if (filmOn() && GLS.n) { gl.uniform1f(PW.uTop, 3); gl.uniform1f(PW.uGl, cl(CF.filmShine, 0, 2)); gl.uniform1f(PW.uFf, cl(CF.filmFrost, 0, .8)); gl.uniform1f(PW.uFm, Math.max(0, amFilm.matId(CF.filmMat))); gl.uniform4fv(PW.uIr, amFilm.irOf(amFilm.fromTank(CF))); gl.uniform1f(PW.uBk, 1); gl.bindBuffer(gl.ARRAY_BUFFER, GLS.buf); ptr(); gl.drawArrays(gl.TRIANGLES, 0, GLS.n); }
    gl.depthMask(true); gl.disableVertexAttribArray(2);
  }
   
  const PB = VOL ? null : prog('attribute vec3 aP;attribute vec3 aN;uniform mat4 uM;varying vec3 vP,vN;void main(){vP=aP;vN=aN;gl_Position=uM*vec4(aP,1.);}',
    'precision highp float;varying vec3 vP,vN;uniform mat4 uM;uniform sampler2D uS;uniform vec2 uRes;uniform vec3 uCam,uFog,uR,uU,uLa,uVc,uWb,uBgc,uCen;uniform float uDens,uLq,uLr,uRad,uVd,uVt,uTime,uRip;' + VOIDGL + `
    /* 水體四周的環境（照在水面上、也透過水體被看到）：上亮下暗、地平線一條暗帶、幾塊暗的板子、一個大柔光箱、一條直的燈、一扇窗。水本身沒有顏色，看起來像水全靠它反射和折射了什麼 */
    vec3 env(vec3 d){float az=atan(d.z,d.x),y=d.y;vec3 c=mix(uBgc*.62,uBgc*1.06,smoothstep(-.7,.45,y));
      c*=1.-.3*smoothstep(.1,0.,abs(y+.08))*(.6+.4*sin(az*3.+1.));
      c*=1.-.32*smoothstep(.4,.2,abs(sin(az*1.5+.7)))*smoothstep(-.2,.4,y)*smoothstep(.95,.6,y);
      float sb=smoothstep(.8,.9,dot(d,normalize(vec3(-.45,.75,.5)))),s2=smoothstep(.9,.95,dot(d,normalize(vec3(.7,.35,.6)))),st=smoothstep(.985,.995,dot(normalize(vec3(d.x,0.,d.z)+1e-5),normalize(vec3(.8,0.,-.6))))*smoothstep(-.1,0.,y)*smoothstep(.7,.6,y);
      return c+(sb*1.1+s2*.5+st*.7)*uLa;}
    vec2 proj(vec3 p){vec4 c=uM*vec4(p,1.);return c.xy/c.w*.5+.5;}
    void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);
      if(uRip>.001){vec3 q=vP*13.,a1=vec3(.62,.51,.6),a2=vec3(-.7,.3,.65),a3=vec3(.2,-.85,.48),a4=vec3(-.35,-.55,-.76),a5=vec3(.9,-.1,-.42);float t=uTime*4.;vec3 w=a1*cos(dot(q,a1)+t)+a2*cos(dot(q,a2)*1.3-t*1.2)+a3*cos(dot(q,a3)*1.7+t*.8)+a4*.6*cos(dot(q,a4)*2.3-t*1.5)+a5*.6*cos(dot(q,a5)*2.9+t*1.1);N=normalize(N+uRip*.045*(w-N*dot(w,N)));}
      float cs=max(dot(N,V),0.),F=.02+.98*pow(1.-cs,5.);vec3 L1=normalize(vec3(.35,.8,.45)),Rf=reflect(-V,N);float n1=max(dot(N,normalize(L1+V)),0.);
      if(uLq>.5){vec3 c=uFog*(mix(.3,1.05,smoothstep(-.6,.7,Rf.y))+.25*(1.-uLr)*smoothstep(.6,.95,sin(Rf.x*3.-Rf.z*2.+Rf.y*4.)*.5+.5))+(pow(n1,mix(300.,24.,uLr))*mix(1.4,.45,uLr)+pow(1.-cs,4.)*.35)*(uFog*.4+.6);gl_FragColor=vec4(c*uLa,1.);return;}
      /* 光進水體折一次（折射率 1.33）、穿過去、出水體再折一次。出口用「和入口同一顆球」來估（半徑＝這一點到水體中心的距離）。整顆水就是一個很厚的透鏡，所以後面的景象在裡面是上下左右顛倒的 */
      vec3 d1=refract(-V,N,.752);float Rl=max(distance(vP,uCen),.05),t=2.*Rl*max(dot(d1,-N),0.);vec3 P2=vP+d1*t,N2=normalize(P2-(vP-N*Rl)),d2=refract(d1,-N2,1.33);if(dot(d2,d2)<.01)d2=reflect(d1,-N2);
      vec3 far=uVd>.5?vcol2(P2,d2):env(d2);vec2 u2=proj(P2+d2*1.2);
      if(uVd<.5&&u2.x>0.&&u2.x<1.&&u2.y>0.&&u2.y<1.){vec3 s2=texture2D(uS,u2).rgb;far=mix(far,s2,smoothstep(.03,.12,distance(s2,uBgc)));} /* 水體後面的東西（影子…）：顛倒的 */
      vec3 s1=texture2D(uS,clamp(proj(vP+d1*t*.5),.002,.998)).rgb;vec3 col=mix(far,s1,smoothstep(.03,.12,distance(s1,uBgc))); /* 水體裡面的東西：只折一次，不顛倒、看起來大一點 */
      col*=exp(-(1.-uFog)*uDens*t*(uVd>.5?.12:.9));if(uVd>.5)col*=1.5; /* 水的顏色：光在水裡走多長就吸收多少 */
      col=mix(col,env(Rf)*(uVd>.5?.6:1.),F)+pow(n1,400.)*1.3*uLa;gl_FragColor=vec4(col,1.);}`,
    ['aP', 'aN'], ['uM', 'uS', 'uRes', 'uCam', 'uFog', 'uR', 'uU', 'uLa', 'uDens', 'uLq', 'uLr', 'uRad', 'uVd', 'uVt', 'uVc', 'uWb', 'uBgc', 'uTime', 'uCen', 'uRip']), BVB = gl.createBuffer(), BIB = gl.createBuffer();
  function drawBlob() { const LT = LIGHTS[CF.light] || LIGHTS.day, LK = Math.min(1, cl(CF.lightK, 0, 2));
    gl.useProgram(PB.p); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW); gl.depthMask(true);
    gl.uniformMatrix4fv(PB.uM, false, CAM.mvp); gl.uniform3fv(PB.uCam, CAM.eye); gl.uniform3fv(PB.uFog, hex(CF.color)); gl.uniform3fv(PB.uR, CAM.R); gl.uniform3fv(PB.uU, CAM.U); gl.uniform3fv(PB.uLa, LT.a.map(v => 1 + (v - 1) * LK)); gl.uniform2f(PB.uRes, cv.width, cv.height);
    gl.uniform1f(PB.uDens, CF.dens); gl.uniform1f(PB.uLq, CF.liquid === 'metal' ? 1 : 0); gl.uniform1f(PB.uLr, cl(CF.lqRough, 0, 1)); gl.uniform1f(PB.uRad, BL.Ru); if (BL.sess && BL.cen) gl.uniform3f(PB.uCen, BL.cen[0], BL.cen[1], BL.cen[2]); else gl.uniform3f(PB.uCen, BL.c[0] + BL.T[0], BL.c[1] + BL.lift + BL.T[1], BL.c[2] + BL.T[2]); gl.uniform1f(PB.uRip, BL.rip * Math.min(1, cl(CF.wave, 0, 2.5)));
    gl.uniform1f(PB.uVd, CF.void ? 1 : 0); gl.uniform1f(PB.uVt, Math.max(0, VKINDS.indexOf(CF.voidKind))); gl.uniform3fv(PB.uVc, hex(CF.voidColor)); gl.uniform3f(PB.uWb, GEO.w, BL.sess ? GEO.L : BL.c[1] * 2, GEO.d); gl.uniform3fv(PB.uBgc, hex(CF.bg)); gl.uniform1f(PB.uTime, ST.t);
    gl.uniform1i(PB.uS, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, FB.t);
    gl.bindBuffer(gl.ARRAY_BUFFER, BVB); gl.bufferData(gl.ARRAY_BUFFER, BL.V, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, BIB); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, BL.I, gl.STATIC_DRAW); gl.drawElements(gl.TRIANGLES, BL.I.length, gl.UNSIGNED_SHORT, 0); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); }
  

  const PV = !VOL ? null : prog('attribute vec3 aP;attribute vec3 aN;uniform mat4 uM;varying vec3 vP,vN;void main(){vP=aP;vN=aN;gl_Position=uM*vec4(aP,1.);}',
    `precision highp float;varying vec3 vP,vN;uniform sampler2D uC,uS;uniform mat4 uM;uniform vec2 uRes;uniform vec3 uCam,uFog,uWb,uLa,uCol,uR,uU;uniform float uTime,uCa,uLq,uLr,uTn,uFoam,uKind,uRg,uRf;
    float menv(vec3 R,float rg){return mix(.28,1.05,smoothstep(-.4,.75,R.y))+.45*(1.-rg*.7)*smoothstep(.6,.95,sin(dot(R.xz,vec2(4.2,2.6))+R.y*2.)*.5+.5)+.3*(1.-rg)*smoothstep(.5,.9,sin(R.x*9.-R.z*7.)*.5+.5);}
    ${CAUS}${LGL}${LPAT}${LSUN}${FRW}
    void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);
      if(uKind>.5){ /* 金屬缸壁（簡化的髮絲紋金屬：上亮下暗的環境反光＋一道高光） */
        if(dot(N,V)<0.)N=-N;vec3 T=abs(N.y)>.9?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),N)),B=cross(N,T);float ac=dot(vP,B),g=fract(sin(floor(ac*260.)*127.1)*43758.5453)*.6+fract(sin(floor(ac*97.)*311.7)*43758.5453)*.4-.5;
        vec3 Nn=normalize(N+B*g*uRg*.16),R=reflect(-V,Nn);float env=mix(.42,1.02,smoothstep(-.7,.7,R.y)),nh=max(dot(Nn,normalize(normalize(vec3(.35,.8,.45))+V)),0.);
        vec3 c=uCol*env*(1.+g*uRg*.22)+pow(nh,mix(220.,24.,uRg))*mix(1.2,.4,uRg)*(uCol*.6+.4)+pow(1.-max(dot(N,V),0.),5.)*.25;gl_FragColor=vec4(clamp(c*uLa,0.,1.),1.);return;}
      vec2 q=vP.xz*9.;float t=uTime;
      vec2 f=vec2(cos(q.x*1.7+t*1.3)+cos(q.x*.9-q.y*1.3+t*.9)+cos(q.x*3.1+q.y*2.3-t*1.7)*.5,cos(q.y*1.9-t*1.1)+cos(q.y*.8+q.x*1.2+t)+cos(q.y*3.3-q.x*2.1+t*1.5)*.5);
      N=normalize(N+vec3(f.x,0.,f.y)*.04*clamp(1.6-2.*uTn,0.,1.6));
      bool un=uCam.y<vP.y;if(un)N=-N;float cs=max(dot(N,V),0.);
      if(uLq>.5){float ka=mix(mix(5.,2.,uLr),1.,smoothstep(.3,.7,uTn));
        vec3 Nm=normalize(vec3(N.x*ka,N.y,N.z*ka)),Rm=reflect(-V,Nm);Rm.y=abs(Rm.y);vec3 Lm=normalize(vec3(.35,.8,.45));float nm=max(dot(Nm,normalize(Lm+V)),0.);
        vec3 cm=uFog*menv(Rm,mix(1.,uLr,Nm.y*Nm.y*Nm.y))*uLa+(pow(nm,mix(500.,30.,uLr))*mix(1.6,.5,uLr)+pow(1.-max(dot(Nm,V),0.),5.)*.3)*(uFog*.4+.6)*uLa;gl_FragColor=vec4(clamp(cm,0.,1.),1.);return;}
      float F=.02+.98*pow(1.-cs,5.),a;vec3 col;vec4 s0=vec4(0.);
      if(uRf>.5){ /* 第 239 版（場景模式）：和魚缸工具的水面同一個算法——透過水面看到的是已經畫好的場景往旁邊偏一點（折射） */vec3 D=N-vec3(0.,un?-1.:1.,0.);vec2 off=vec2(dot(D,uR),dot(D,uU))*.085;float ol=length(off);if(ol>.045)off*=.045/ol;s0=texture2D(uS,gl_FragCoord.xy/uRes+off);}
      if(un&&uRf>.5){ /* 從水面下往上看：穿出去的＝折射的畫面＋光源的亮斑；反射回來的＝水裡的景象鏡射（反射線打到缸壁或缸底那一點在畫面上的位置），比例照菲涅耳公式 */
        float Fr=frW(cs);vec3 Ta=refract(-V,N,1.33);float gs=dot(Ta,Ta)>0.?max(dot(Ta,lsun(vP)),0.):0.;vec3 gl2=uLw*uTi*(pow(gs,260.)*2.2+pow(gs,24.)*.22);
        vec3 Rd=reflect(-V,normalize(mix(vec3(0.,-1.,0.),N,.5)));Rd.y=-abs(Rd.y)-1e-4;vec3 tv=(vec3(sign(Rd.x)*uWb.x,0.,sign(Rd.z)*uWb.z)-vP)/(Rd+step(abs(Rd),vec3(1e-5))*2e-5);
        vec4 pc=uM*vec4(vP+Rd*min(tv.y,min(tv.x,tv.z))*.985,1.),mr=texture2D(uS,clamp(pc.xy/pc.w*.5+.5,.002,.998));col=mix(s0.rgb+gl2,mr.rgb,Fr);a=mix(max(s0.a,max(gl2.r,max(gl2.g,gl2.b))),mr.a,Fr);}
      else if(un){ /* 第 236 版：從水面下往上看。引擎這邊沒有場景：穿出去的那一邊＝透明＋光源透過水面的亮斑；反射回來的那一邊先畫成帶水色的鏡面（真的倒影要宿主照 Fr 畫） */
        float Fr=frW(cs);vec3 Ta=refract(-V,N,1.33);float gs=dot(Ta,Ta)>0.?max(dot(Ta,lsun(vP)),0.):0.;vec3 Rd=reflect(-V,N);
        a=Fr*.62;col=(uFog*.55+.12)*mix(1.15,.7,clamp(-Rd.y,0.,1.))*uLa*a+uLw*uTi*(pow(gs,260.)*2.2+pow(gs,24.)*.22)*(1.-Fr);a=max(a,max(col.r,max(col.g,col.b)));}
      else{vec3 Rf=reflect(-V,N),sky=mix(vec3(.78,.87,.97),vec3(1.),smoothstep(.2,.9,Rf.y))*uLa;a=mix(s0.a,1.,F*.38);col=mix(s0.rgb,sky,F*.38);
        vec3 Ld=lsun(vP);float nh=max(dot(N,normalize(Ld+V)),0.),ad=pow(nh,300.)*.9+pow(nh,40.)*.04;
        vec2 cu=vP.xz/(2.*uWb.xz)+.5;float ln=max(0.,lpat(cu))*.9*uTi;ad+=ln*.13*uCa;col+=ad;a=max(a,max(col.r,max(col.g,col.b)));}
      {vec2 cf=vP.xz/(2.*uWb.xz)+.5;float fo=texture2D(uC,cf).a*uFoam;if(fo>.02){vec2 fq=cf*vec2(1.,uWb.z/uWb.x);float fn=caus(fq*4.+3.,uTime*.45)*.65+caus(fq*11.+7.,uTime*.7)*.5,k=smoothstep(.3,.8,fo*(.35+fn))*.85;col=col*(1.-k)+vec3(.94,.97,1.)*uLa*k;a=a*(1.-k)+k;}}
      a=clamp(a,0.,1.);gl_FragColor=vec4(min(col,vec3(a)),a);}`, ['aP', 'aN'], ['uM', 'uC', 'uCam', 'uFog', 'uWb', 'uLa', 'uCol', 'uTime', 'uCa', 'uLq', 'uLr', 'uTn', 'uFoam', 'uKind', 'uRg', 'uS', 'uRes', 'uR', 'uU', 'uRf']);
   
  function volGeo() { const G = VOL.G || (VOL.G = { buf: gl.createBuffer(), walls: [] }), V = [], w = GEO.w, d = GEO.d, H = GEO.H, e = .002, FN = filmOn() ? N - 1 : 1, t = WT(), X = w + t, Z = d + t;
    const q4 = (A, B, C, D, nx, ny, nz) => { for (const P of [A, B, C, A, C, D]) V.push(P[0], P[1], P[2], nx, ny, nz, 0); }, wall = (k, fn) => { const s = V.length / 7; fn(); G.walls.push({ k, s, n: V.length / 7 - s }); }, cols = fn => { for (let i = 0; i < FN; i++) fn(i / FN, (i + 1) / FN); }; G.walls = [];
    wall('front', () => { cols((a, b) => { const x0 = -w + 2 * w * a, x1 = -w + 2 * w * b; q4([x0, H, d + e], [x1, H, d + e], [x1, 0, d + e], [x0, 0, d + e], 0, 0, 1); }); if (t > 0) { q4([-X, H, Z], [X, H, Z], [X, 0, Z], [-X, 0, Z], 0, 0, 1); q4([-X, H, d], [X, H, d], [X, H, Z], [-X, H, Z], 0, 1, 0); } });
    wall('back', () => { cols((a, b) => { const x0 = -w + 2 * w * a, x1 = -w + 2 * w * b; q4([x1, H, -d - e], [x0, H, -d - e], [x0, 0, -d - e], [x1, 0, -d - e], 0, 0, -1); }); if (t > 0) { q4([X, H, -Z], [-X, H, -Z], [-X, 0, -Z], [X, 0, -Z], 0, 0, -1); q4([-X, H, -Z], [X, H, -Z], [X, H, -d], [-X, H, -d], 0, 1, 0); } });
    wall('left', () => { cols((a, b) => { const z0 = -d + 2 * d * a, z1 = -d + 2 * d * b; q4([-w - e, H, z0], [-w - e, H, z1], [-w - e, 0, z1], [-w - e, 0, z0], -1, 0, 0); }); if (t > 0) { q4([-X, H, -Z], [-X, H, Z], [-X, 0, Z], [-X, 0, -Z], -1, 0, 0); q4([-X, H, -d], [-w, H, -d], [-w, H, d], [-X, H, d], 0, 1, 0); } });
    wall('right', () => { cols((a, b) => { const z0 = -d + 2 * d * a, z1 = -d + 2 * d * b; q4([w + e, H, z1], [w + e, H, z0], [w + e, 0, z0], [w + e, 0, z1], 1, 0, 0); }); if (t > 0) { q4([X, H, Z], [X, H, -Z], [X, 0, -Z], [X, 0, Z], 1, 0, 0); q4([w, H, -d], [X, H, -d], [X, H, d], [w, H, d], 0, 1, 0); } });
    gl.bindBuffer(gl.ARRAY_BUFFER, G.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); }
  const volFront = k => k === 'front' ? CAM.eye[2] > GEO.d : k === 'back' ? CAM.eye[2] < -GEO.d : k === 'left' ? CAM.eye[0] < -GEO.w : CAM.eye[0] > GEO.w;  
  function volDraw() { SCN.on = false; SCN.open = false; fit(); camera(); buildWater(); lightCalc(); const W = cv.width, H = cv.height / 3, wb = wbox(), LT = LIGHTS[CF.light] || LIGHTS.day, LK = Math.min(1, cl(CF.lightK, 0, 2)), LA = LT.a.map(v => 1 + (v - 1) * LK), G = VOL.G, mt = CF.wallMat === 'metal', gs = glassOn(), fm = filmOn();
    const ptr = () => { gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24); };
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H * 3); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2);
    gl.useProgram(PV.p); gl.uniformMatrix4fv(PV.uM, false, CAM.mvp); gl.uniform3fv(PV.uCam, CAM.eye); gl.uniform3fv(PV.uFog, hex(CF.color)); gl.uniform3fv(PV.uWb, wb); gl.uniform3fv(PV.uLa, LA); gl.uniform3fv(PV.uCol, hex(CF.wallColor)); gl.uniform1f(PV.uTime, ST.t); gl.uniform1f(PV.uCa, CF.caus * QL.caus); gl.uniform1f(PV.uLq, CF.liquid === 'metal' ? 1 : 0); gl.uniform1f(PV.uLr, cl(CF.lqRough, 0, 1)); gl.uniform1f(PV.uTn, cl(CF.tension, 0, 1)); gl.uniform1f(PV.uFoam, QL.foam); gl.uniform1f(PV.uRg, cl(CF.rough, 0, 1)); gl.uniform1i(PV.uC, 1); gl.uniform1f(PV.uRf, 0); gl.uniform1i(PV.uS, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, WHITE); lightU(PV);
      gl.viewport(0, 2 * H, W, H); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(PV.uKind, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, WB); gl.bufferData(gl.ARRAY_BUFFER, WV, gl.DYNAMIC_DRAW); ptr(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, WI); gl.drawElements(gl.TRIANGLES, (N - 1) * (N - 1) * 6, gl.UNSIGNED_SHORT, 0);
      gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    if (G && (mt || gs || fm)) { gl.bindBuffer(gl.ARRAY_BUFFER, G.buf);
      if (mt) gl.uniform1f(PV.uKind, 1);  
      else {   gl.useProgram(PW.p); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniformMatrix4fv(PW.uM, false, CAM.mvp); gl.uniform3fv(PW.uCam, CAM.eye); gl.uniform3fv(PW.uFog, hex(CF.color)); gl.uniform3fv(PW.uR, CAM.R); gl.uniform3fv(PW.uU, CAM.U); gl.uniform3fv(PW.uWb, wb); gl.uniform2f(PW.uRes, W, H); gl.uniform1f(PW.uTime, ST.t); gl.uniform1f(PW.uWr, foldOn() ? cl(CF.filmFold, 0, .06) : 0); gl.uniform1f(PW.uWn, cl(CF.filmFoldN, .5, 8)); gl.uniform1f(PW.uBg, 0); gl.uniform1f(PW.uBs, 0); gl.uniform1f(PW.uCa, CF.caus); gl.uniform1f(PW.uMk, 0); gl.uniform3f(PW.uMB, GEO.w, GEO.d, GEO.H); gl.uniform1f(PW.uZf, 0); gl.uniform3fv(PW.uLa, LA); gl.uniform1f(PW.uLq, CF.liquid === 'metal' ? 1 : 0); gl.uniform1f(PW.uTn, cl(CF.tension, 0, 1)); gl.uniform1f(PW.uLr, cl(CF.lqRough, 0, 1)); gl.uniform1f(PW.uBk, 1);
        prjU(PW, false); gl.uniform1i(PW.uPf, 4); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, WHITE); gl.uniform1i(PW.uS, 0); gl.uniform1i(PW.uK, 2); gl.uniform1i(PW.uC, 1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, MK.tex || WHITE); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, WHITE);
        if (fm) { gl.uniform1f(PW.uTop, 3); gl.uniform1f(PW.uGl, cl(CF.filmShine, 0, 2)); gl.uniform1f(PW.uFf, cl(CF.filmFrost, 0, .8)); gl.uniform1f(PW.uFm, Math.max(0, amFilm.matId(CF.filmMat))); gl.uniform4fv(PW.uIr, amFilm.irOf(amFilm.fromTank(CF))); } else { gl.uniform1f(PW.uTop, 2); gl.uniform1f(PW.uGl, CF.glass); } }
      ptr(); for (const fr of [false, true]) { gl.viewport(0, fr ? 0 : H, W, H); for (const q of G.walls) if (q.n && volFront(q.k) === fr && !(mt && fr)) gl.drawArrays(gl.TRIANGLES, q.s, q.n); } }
    gl.depthMask(true); gl.disableVertexAttribArray(2); }
  

  function scProg() { if (SCN.K) return SCN.K; const NN = N.toFixed(1), N1 = (N - 1).toFixed(1);
    SCN.K = prog('attribute vec4 aP;attribute vec3 aT;uniform vec4 uZk;varying vec3 vT;varying float vW;void main(){vT=aT;vW=aP.w*uZk.x;gl_Position=vec4(aP.xy*uZk.x,uZk.w>.5?vW:uZk.y*vW+uZk.z,vW);}',
      `precision highp float;varying vec3 vT;varying float vW;uniform sampler2D uS,uC,uHt;uniform vec2 uZ,uO,uRes,uHr;uniform vec4 uCs;uniform vec3 uMul,uCam,uCf,uCr,uCu,uWb,uFog,uLa,uLc,uNa,uNb,uGc;uniform float uMode,uSig,uCa,uTime,uHo,uHk,uLm,uLk;
      ${CAUS}${LGL}${LPAT}float lmap(vec2 uq){return (texture2D(uLt,clamp(uq,0.,1.)).r*3.3-.3)*lin(uq);}
      ${LENT}
      float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
      float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(1.,0.);
        return mix(mix(mix(h3(i),h3(i+e.xyy),f.x),mix(h3(i+e.yxy),h3(i+e.xxy),f.x),f.y),mix(mix(h3(i+e.yyx),h3(i+e.xyx),f.x),mix(h3(i+e.yxx),h3(i+e.xxx),f.x),f.y),f.z);}
      float wsurf(vec3 P){vec2 g=clamp(P.xz/(2.*uWb.xz)+.5,0.,1.)*${N1};return uWb.y+(texture2D(uHt,(g+.5)/${NN}).r-uHo)*uHk;}
      float inw(vec3 Q){return smoothstep(-.002,.002,wsurf(Q)-Q.y);}
      float gobo(vec2 q,float dep){q/=(1.+dep*.3);return smoothstep(.36,.68,n3(vec3(q*vec2(2.1,1.5)+3.,uTime*.05)))*smoothstep(.42,.78,n3(vec3(q*vec2(6.5,4.2)+7.,uTime*.11)))*2.4;}
      float shaft(vec2 q,float dep){return gobo(q,dep)*(.45+1.1*mix(.5,clamp(.42+.5*lmap(q/(2.*uWb.xz)+.5),0.,1.3),exp(-dep*1.4)));}
      vec3 lit(vec3 P){vec3 a=uLa;
        if(uLm<.5&&uLk>0.&&dot(uLc,uLc)>0.){float sf=wsurf(P);if(P.y<sf&&abs(P.x)<uWb.x+.02&&abs(P.z)<uWb.z+.02){float dep=sf-P.y;vec3 le=lent(P,dep);a+=uLc*uTi*shaft(le.xy,dep)*exp(-dep*.7*le.z)*.6;}}
        if(uLm>.5&&uLm<1.5)a*=mix(uNa,uNb,smoothstep(-1.,1.,P.x/uWb.x+sin(P.y*3.+uTime*.6)*.25));
        else if(uLm>1.5&&uLm<2.5)a+=uGc*uLk*exp(-max(P.y,0.)*2.5)*(.8+.2*sin(uTime*1.3+P.x*4.));
        else if(uLm>2.5){float sf=wsurf(P),k=.6*min(uWb.x,uWb.z),sl=P.y<sf&&abs(P.x)<uWb.x+.02&&abs(P.z)<uWb.z+.02?lslope(lent(P,sf-P.y).xy,sf):lslope(P.xz,P.y);a*=mix(.3,1.7,smoothstep(k,k*.5,sl));}
        return a;}
      vec2 slab(vec3 d,float y0,float y1){vec3 inv=1./d,t0=(vec3(-uWb.x,y0,-uWb.z)-uCam)*inv,t1=(vec3(uWb.x,y1,uWb.z)-uCam)*inv,a=min(t0,t1),b=max(t0,t1);return vec2(max(max(a.x,a.y),max(a.z,0.)),min(min(b.x,b.y),min(b.z,1.)));}
      float wlen(vec3 P){vec3 d=P-uCam;d+=step(abs(d),vec3(1e-5))*2e-5;float ld=length(d),s=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        vec2 a=slab(d,0.,uWb.y+uHr.x);float len=max(0.,a.y-a.x)*ld;vec2 b=slab(d,uWb.y+uHr.x,uWb.y+uHr.y);if(b.y>b.x){for(int i=0;i<8;i++)s+=inw(uCam+d*mix(b.x,b.y,(float(i)+j)/8.));len+=(b.y-b.x)*ld*s/8.;}return len;}
      void main(){vec4 c;vec2 sc=gl_FragCoord.xy/uRes;
        if(uMode<.5){vec2 p=vT.xy/vT.z-uO;if(p.x<0.||p.y<0.||p.x>uZ.x||p.y>uZ.y)discard;c=texture2D(uS,p/uZ);if(c.a<.004)discard;c.rgb*=uMul;}
        else if(uMode<1.5||uMode>3.5)c=vec4(0.);
        else{c=texture2D(uS,vec2(sc.x,1.-sc.y));if(c.a<.004)discard;if(uMode>2.5){gl_FragColor=c;return;}} /* 畫面座標的圖：2＝生物（照牠那個深度上色）、3＝線條（原樣疊上去） */
        vec3 P=uCam+vW*(uCf+(sc.x-uCs.x)*uCs.z*uCr-((1.-sc.y)-uCs.y)*uCs.w*uCu); /* 這個像素在缸裡的位置（魚缸座標） */
        if(uMode>3.5){ /* 光束（丁達爾效應）：和魚缸工具同一個迴圈 */
          vec3 d=P-uCam;d+=step(abs(d),vec3(1e-5))*2e-5;vec2 a=slab(d,0.,uWb.y+uHr.y);if(a.y<=a.x)discard;float s=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
          for(int i=0;i<20;i++){vec3 p=uCam+d*mix(a.x,a.y,(float(i)+j)/20.);float dep=max(wsurf(p)-p.y,0.);vec3 le=lent(p,dep);vec2 q=le.xy;float r=shaft(q,dep);
            if(uLm>2.5){float k=.6*min(uWb.x,uWb.z);r=(.35+r)*smoothstep(k,k*.5,lslope(q,p.y+dep));}
            s+=inw(p)*r*exp(-dep*.85*le.z);}
          vec3 o=uLc*uTi*(1.-exp(-s*(a.y-a.x)*length(d)/20.*1.5))*.85;gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)));return;}
        if(uMode<.5||uMode>1.5){c.rgb*=lit(P);
          float sf=wsurf(P),inW=step(abs(P.x),uWb.x+.02)*step(abs(P.z),uWb.z+.02)*step(P.y,sf)*step(-.001,P.y),dep=clamp(sf-P.y,0.,2.);vec3 le=lent(P,dep);
          c.rgb*=1.+inW*uCa*lmap(le.xy/(2.*uWb.xz)+.5)*uTi*exp(-dep*1.1*le.z);}
        float T=exp(-uSig*wlen(P));vec3 fg=uFog*uLa;
        if(uMode>.5&&uMode<1.5)c=vec4(fg*(1.-T),1.-T);else c.rgb=c.rgb*T+fg*c.a*(1.-T);
        gl_FragColor=vec4(min(c.rgb,vec3(1.)),c.a);}`, ['aP', 'aT'], ['uZk', 'uS', 'uC', 'uHt', 'uZ', 'uO', 'uRes', 'uHr', 'uCs', 'uMul', 'uCam', 'uCf', 'uCr', 'uCu', 'uWb', 'uFog', 'uLa', 'uLc', 'uNa', 'uNb', 'uGc', 'uMode', 'uSig', 'uCa', 'uTime', 'uHo', 'uHk', 'uLm', 'uLk']);
    SCN.bP = gl.createBuffer(); SCN.bT = gl.createBuffer(); SCN.q = new Float32Array(24); SCN.qt = new Float32Array(18); return SCN.K; }
   
  function scTex(c, px, same, force) { let e = SCN.tx.get(c); if (e && (e.w !== c.width || e.h !== c.height)) { gl.deleteTexture(e.t); e = null; }
    const fl = px ? gl.NEAREST : gl.LINEAR, par = () => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, fl); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, fl); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
    gl.activeTexture(gl.TEXTURE0);
    if (!e) { e = { t: gl.createTexture(), w: c.width, h: c.height, px: !!px, f: -1 }; SCN.tx.set(c, e); gl.bindTexture(gl.TEXTURE_2D, e.t); par(); } else { gl.bindTexture(gl.TEXTURE_2D, e.t); if (e.px !== !!px) { par(); e.px = !!px; } }
    if (e.f < 0 || force || (!c.__tx && e.f !== SCN.n && !same)) {   if (c.__shed && typeof amTxBack === 'function') amTxBack(c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); SCN.up++; if (c.__txs && typeof amTxShedVia === 'function') { amTxShedVia(c, px); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, e.t); }   if (c.__tx && !c.__shed && typeof amTxPoke === 'function') amTxPoke(c); } e.f = SCN.n; return e; }
  function scState() { const K = SCN.K; gl.useProgram(K.p); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.ALWAYS); gl.depthMask(true); }
  function scDraw(P, T, n) { gl.bindBuffer(gl.ARRAY_BUFFER, SCN.bP); gl.bufferData(gl.ARRAY_BUFFER, P, gl.STREAM_DRAW); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, SCN.bT); gl.bufferData(gl.ARRAY_BUFFER, T, gl.STREAM_DRAW); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, n); }
   
  function scFace(Q) { const M = CAM.mvp, q = SCN.q, k = VOL.k, ix = [0, 1, 2, 0, 2, 3]; for (let i = 0; i < 6; i++) { const p = Q[ix[i]], w = M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15]; q[i * 4] = (M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]) / k; q[i * 4 + 1] = (M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]) / k; q[i * 4 + 2] = 0; q[i * 4 + 3] = w / k; } scDraw(q, SCN.qt, 6); }
  function scFaces(back) { const wb = wbox(), x = wb[0] - .002, y = wb[1] + HRG[1], z = wb[2] - .002, e = CAM.eye, B = .001, t = (c, Q) => { if (!back || c) scFace(Q); };
    t(e[2] > -z, [[-x, y, -z], [x, y, -z], [x, B, -z], [-x, B, -z]]); t(e[2] < z, [[-x, y, z], [x, y, z], [x, B, z], [-x, B, z]]); t(e[0] > -x, [[-x, y, -z], [-x, y, z], [-x, B, z], [-x, B, -z]]); t(e[0] < x, [[x, y, -z], [x, y, z], [x, B, z], [x, B, -z]]);
    t(e[1] > B, [[-x, B, -z], [x, B, -z], [x, B, z], [-x, B, z]]); t(e[1] < y, [[-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z]]); }
  const volPtr = () => { gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24); };
  function scBegin(o) { if (!VOL || dead || LOST) return false; o = o || {}; if (!SCN.on) { SCN.on = true; } fit(); camera(); buildWater(); lightCalc(); lightBake(); const K = scProg(), W = cv.width, H = cv.height, c = VOL.cam || VOL.cam0, wb = wbox(), sF = (c.s == null ? 1 : c.s) * c.F;
    const LT = LIGHTS[CF.light] || LIGHTS.day, LK = cl(CF.lightK, 0, 2), LA = LT.a.map(v => 1 + (v - 1) * Math.min(1, LK)), LC = (LT.c ? ltC(LT) : [0, 0, 0]).map(v => v * (LT.s || 0) * LK);
    SCN.n++; SCN.open = true; SCN.sig = Math.max(0, +o.sig || 0) / VOL.k; SCN.tint = hex(o.tint || CF.color); SCN.LA = LA; SCN.beam = !!(LT.s && LK > 0 && CF.liquid !== 'metal');
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.disable(gl.SCISSOR_TEST); gl.colorMask(true, true, true, true); gl.depthMask(true); { const b = o.bg && hexOk(o.bg) ? hex(o.bg) : null;   gl.clearColor(b ? b[0] : 0, b ? b[1] : 0, b ? b[2] : 0, b ? 1 : 0); } gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.clearColor(0, 0, 0, 0);
     
    if (CF.wallMat === 'metal' && VOL.G) { gl.useProgram(PV.p); scPV(LA); gl.uniform1f(PV.uKind, 1); gl.uniform1f(PV.uRf, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); gl.bindBuffer(gl.ARRAY_BUFFER, VOL.G.buf); volPtr(); for (const q of VOL.G.walls) if (q.n && !volFront(q.k)) gl.drawArrays(gl.TRIANGLES, q.s, q.n); }
    scState(); const A = CAM.zA, B = CAM.zB;
    gl.uniform4f(K.uZk, VOL.k, A, B, 0); gl.uniform2f(K.uRes, W, H); gl.uniform4f(K.uCs, c.cx0 / VOL.W, c.cy0 / VOL.H, VOL.W / sF, VOL.H / sF); gl.uniform3fv(K.uCam, CAM.eye); gl.uniform3fv(K.uCf, CAM.F); gl.uniform3fv(K.uCr, CAM.R); gl.uniform3fv(K.uCu, CAM.U); gl.uniform3fv(K.uWb, wb);
    gl.uniform3fv(K.uFog, SCN.tint); gl.uniform1f(K.uSig, SCN.sig); gl.uniform1f(K.uCa, CF.liquid === 'metal' ? 0 : CF.caus * QL.caus); gl.uniform1f(K.uTime, ST.t); gl.uniform1f(K.uHo, HF ? 0 : 128 / 255); gl.uniform1f(K.uHk, HF ? 1 : 255 / 254); gl.uniform2f(K.uHr, HRG[0], HRG[1]);
    gl.uniform3fv(K.uLa, LA); gl.uniform1f(K.uLm, LT.m); gl.uniform1f(K.uLk, LK); gl.uniform3f(K.uLc, LC[0], LC[1], LC[2]); gl.uniform3fv(K.uNa, neonV('neonA')); gl.uniform3fv(K.uNb, neonV('neonB')); gl.uniform3fv(K.uGc, LT.m === 2 ? ltC(LT) : GLOWC); gl.uniform3f(K.uMul, 1, 1, 1);
    lightU(K); gl.uniform1i(K.uS, 0); gl.uniform1i(K.uC, 1); gl.uniform1i(K.uHt, 3); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, HT); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT); gl.activeTexture(gl.TEXTURE0);
     
    if (SCN.sig > 0) { gl.uniform1f(K.uMode, 1); gl.depthMask(false); gl.bindTexture(gl.TEXTURE_2D, WHITE); scFaces(false); gl.depthMask(true); }
    gl.uniform1f(K.uMode, 0); return true; }
   
  function scCard(tex, P, T, n, ox, oy, px, mul, same, mesh) { if (!SCN.open || !tex || !tex.width) return; const K = SCN.K; gl.uniform1f(K.uMode, 0); scTex(tex, px, same); gl.uniform2f(K.uZ, tex.width, tex.height); gl.uniform2f(K.uO, ox || 0, oy || 0); const m = mul || [1, 1, 1]; gl.uniform3f(K.uMul, m[0], m[1], m[2]);
    if (mesh) {   gl.uniform4f(K.uZk, VOL.k, CAM.zA, CAM.zB, 1); gl.colorMask(false, false, false, false); scDraw(P, T, n); gl.colorMask(true, true, true, true); gl.uniform4f(K.uZk, VOL.k, CAM.zA, CAM.zB, 0); gl.depthFunc(gl.LESS); gl.drawArrays(gl.TRIANGLES, 0, n); gl.depthFunc(gl.ALWAYS); } else scDraw(P, T, n); }
   
  function scImage(c, P, raw) { if (!SCN.open || !c || !c.width) return; const K = SCN.K; gl.uniform1f(K.uMode, raw ? 3 : 2); scTex(c, true, false, true); gl.uniform3f(K.uMul, 1, 1, 1); if (raw) gl.depthMask(false); scDraw(P, SCN.qt, 6); if (raw) gl.depthMask(true); gl.uniform1f(K.uMode, 0); }
  function scPV(LA) { gl.uniformMatrix4fv(PV.uM, false, CAM.mvp); gl.uniform3fv(PV.uCam, CAM.eye); gl.uniform3fv(PV.uFog, SCN.tint || hex(CF.color)); gl.uniform3fv(PV.uWb, wbox()); gl.uniform3fv(PV.uLa, LA); gl.uniform3fv(PV.uCol, hex(CF.wallColor)); gl.uniform1f(PV.uTime, ST.t); gl.uniform1f(PV.uCa, CF.caus * QL.caus); gl.uniform1f(PV.uLq, CF.liquid === 'metal' ? 1 : 0); gl.uniform1f(PV.uLr, cl(CF.lqRough, 0, 1)); gl.uniform1f(PV.uTn, cl(CF.tension, 0, 1)); gl.uniform1f(PV.uFoam, QL.foam); gl.uniform1f(PV.uRg, cl(CF.rough, 0, 1)); gl.uniform1i(PV.uC, 1); gl.uniform1i(PV.uS, 0); gl.uniform2f(PV.uRes, cv.width, cv.height); gl.uniform3fv(PV.uR, CAM.R); gl.uniform3fv(PV.uU, CAM.U); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT); gl.activeTexture(gl.TEXTURE0); lightU(PV); }
  function scPW(LA) { const wb = wbox(); gl.useProgram(PW.p); gl.uniformMatrix4fv(PW.uM, false, CAM.mvp); gl.uniform3fv(PW.uCam, CAM.eye); gl.uniform3fv(PW.uFog, hex(CF.color)); gl.uniform3fv(PW.uR, CAM.R); gl.uniform3fv(PW.uU, CAM.U); gl.uniform3fv(PW.uWb, wb); gl.uniform2f(PW.uRes, cv.width, cv.height); gl.uniform1f(PW.uTime, ST.t); gl.uniform1f(PW.uWr, foldOn() ? cl(CF.filmFold, 0, .06) : 0); gl.uniform1f(PW.uWn, cl(CF.filmFoldN, .5, 8)); gl.uniform1f(PW.uBg, 0); gl.uniform1f(PW.uBs, 0); gl.uniform1f(PW.uCa, CF.caus); gl.uniform1f(PW.uMk, 0); gl.uniform3f(PW.uMB, GEO.w, GEO.d, GEO.H); gl.uniform1f(PW.uZf, 0); gl.uniform3fv(PW.uLa, LA); gl.uniform1f(PW.uLq, CF.liquid === 'metal' ? 1 : 0); gl.uniform1f(PW.uTn, cl(CF.tension, 0, 1)); gl.uniform1f(PW.uLr, cl(CF.lqRough, 0, 1)); gl.uniform1f(PW.uBk, 1);
    prjU(PW, false); gl.uniform1i(PW.uPf, 4); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, WHITE); gl.uniform1i(PW.uS, 0); gl.uniform1i(PW.uK, 2); gl.uniform1i(PW.uC, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CT); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, MK.tex || WHITE); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, WHITE); lightU(PW); }
  function scEnd() { if (!SCN.open) return false; SCN.open = false; const K = SCN.K, W = cv.width, H = cv.height, LA = SCN.LA, G = VOL.G, mt = CF.wallMat === 'metal', gs = glassOn(), fm = filmOn(), E = (N - 1) * 6, metal = CF.liquid === 'metal';
    if (SCN.beam) {   gl.uniform1f(K.uMode, 4); gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE); gl.bindTexture(gl.TEXTURE_2D, WHITE); scFaces(true); gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
     
    let R = SCN.rt; if (!R || R.w !== W || R.h !== H) { if (R) gl.deleteTexture(R.t); R = SCN.rt = { t: gl.createTexture(), w: W, h: H }; gl.bindTexture(gl.TEXTURE_2D, R.t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 0, 0, W, H, 0); } else { gl.bindTexture(gl.TEXTURE_2D, R.t); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, W, H); }
    gl.enableVertexAttribArray(2); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
     
    const nr = [[0, 0, -1, 0, 0, -GEO.d], [0, 0, 1, 0, 0, GEO.d], [-1, 0, 0, -GEO.w, 0, 0], [1, 0, 0, GEO.w, 0, 0]], front = nr.map(n => (CAM.eye[0] - n[3]) * n[0] + (CAM.eye[2] - n[5]) * n[2] > 0);
    const sides = f => { if (metal) return; scPW(LA); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(PW.uTop, 0); gl.uniform1f(PW.uBk, f ? 1 : .4); gl.bindBuffer(gl.ARRAY_BUFFER, SB); volPtr(); for (let k = 0; k < 4; k++) if (front[k] === f) gl.drawArrays(gl.TRIANGLES, k * E, E); };
    gl.bindBuffer(gl.ARRAY_BUFFER, SB); gl.bufferData(gl.ARRAY_BUFFER, SV, gl.DYNAMIC_DRAW); sides(false);
     
    gl.useProgram(PV.p); scPV(LA); gl.uniform1f(PV.uKind, 0); gl.uniform1f(PV.uRf, 1); gl.bindTexture(gl.TEXTURE_2D, R.t); gl.disable(gl.BLEND); gl.depthMask(true); gl.bindBuffer(gl.ARRAY_BUFFER, WB); gl.bufferData(gl.ARRAY_BUFFER, WV, gl.DYNAMIC_DRAW); volPtr(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, WI); gl.drawElements(gl.TRIANGLES, (N - 1) * (N - 1) * 6, gl.UNSIGNED_SHORT, 0); gl.enable(gl.BLEND); gl.depthMask(false);
    sides(true);
     
    if (G && !mt && (gs || fm)) { scPW(LA); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); if (fm) { gl.uniform1f(PW.uTop, 3); gl.uniform1f(PW.uGl, cl(CF.filmShine, 0, 2)); gl.uniform1f(PW.uFf, cl(CF.filmFrost, 0, .8)); gl.uniform1f(PW.uFm, Math.max(0, amFilm.matId(CF.filmMat))); gl.uniform4fv(PW.uIr, amFilm.irOf(amFilm.fromTank(CF))); } else { gl.uniform1f(PW.uTop, 2); gl.uniform1f(PW.uGl, CF.glass); }
      gl.bindBuffer(gl.ARRAY_BUFFER, G.buf); volPtr(); for (const fr of [false, true]) { if (fr) gl.disable(gl.DEPTH_TEST); for (const q of G.walls) if (q.n && volFront(q.k) === fr) gl.drawArrays(gl.TRIANGLES, q.s, q.n); } }
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disableVertexAttribArray(2); return true; }
   
  let EB = null, PE = null;
   
  let PC = null;
  function embCopy(o) { if (!PC) { PC = prog('attribute vec2 aP;varying vec2 vU;void main(){vU=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}', 'precision mediump float;varying vec2 vU;uniform sampler2D uS;void main(){gl_FragColor=texture2D(uS,vU);}', ['aP'], ['uS']); PC.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, PC.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, o.f); gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND); gl.useProgram(PC.p); gl.bindBuffer(gl.ARRAY_BUFFER, PC.buf); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, FB.t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.uniform1i(PC.uS, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.enableVertexAttribArray(1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
  function embFbo() { if (EB && EB.w === cv.width && EB.h === cv.height && EB.fr === FB.r) return; if (EB) for (const o of [EB.a, EB.b]) { gl.deleteFramebuffer(o.f); gl.deleteTexture(o.t); }
    const mk = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, FB.r); return { f, t }; };
    EB = { a: mk(), b: mk(), w: cv.width, h: cv.height, fr: FB.r }; gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  function embJoin() { if (!PE) { PE = prog('attribute vec2 aP;varying vec2 vU;void main(){vU=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}', 'precision mediump float;varying vec2 vU;uniform sampler2D uB,uW;void main(){vec3 b=texture2D(uB,vU).rgb,w=texture2D(uW,vU).rgb;vec3 d=w-b;float a=clamp(1.-max(d.r,max(d.g,d.b)),0.,1.);gl_FragColor=vec4(min(b,vec3(a)),a);}', ['aP'], ['uB', 'uW']); PE.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, PE.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.useProgram(PE.p); gl.bindBuffer(gl.ARRAY_BUFFER, PE.buf); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, EB.b.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, EB.a.t); gl.uniform1i(PE.uB, 0); gl.uniform1i(PE.uW, 1); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  function render() {
    if (dead) return; if (VOL) return volDraw(); fit(); fbo(); camera(); blobBuild(); if (BL.on) blobMesh(); buildWater(); lightCalc(); lightBake(); gl.viewport(0, 0, cv.width, cv.height);
    if (EMB) { embFbo(); const keep = CF.bg; for (const [c, o] of [['#000000', EB.a], ['#ffffff', EB.b]]) { CF.bg = c; gl.viewport(0, 0, cv.width, cv.height); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.f); drawScene(); embCopy(o); if (BL.on) drawBlob(); else drawWater(); } CF.bg = keep; embJoin(); return; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.f); drawScene();           
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); drawScene(); if (BL.on) drawBlob(); else drawWater();
  }

   
  const PT = { m: new Map(), orbit: null, grab: null, tank: null, down: null };
  const inTank = rw => hitBox(rw, [-GEO.w, mode() === 'cube' ? -.06 : 0, -GEO.d], [GEO.w, GEO.H, GEO.d]) >= 0;
  function pickItem(rw) { let best = -1, bt = 1e9; ITEMS.forEach((o, i) => { const v = sub(o.p, rw.o), t = dot(v, rw.d), q = sub(v, mul(rw.d, t)); if (t > 0 && Math.hypot(q[0], q[1], q[2]) < rOf(o) * 1.15 && t < bt) { bt = t; best = i; } }); return best; }
  const wpp = () => PJ.on ? 1 / (PJ.pu * PJ.kpx) : 2 * CAM.dist * TH / Math.max(1, cv.clientHeight);
  

  function bagDepth(rw) { const t0 = Math.max(0, hitBox(rw, [-GEO.w, 0, -GEO.d], [GEO.w, GEO.H, GEO.d])), L = 2 * Math.hypot(GEO.w, GEO.d, GEO.H); let m = -1; for (let i = 0; i <= 40; i++) { const t = t0 + i / 40 * L, x = rw.o[0] + rw.d[0] * t, y = rw.o[1] + rw.d[1] * t, z = rw.o[2] + rw.d[2] * t; if (y < 0 || y > GEO.H) continue; m = Math.max(m, 1 - Math.hypot(x, z / zkAt(y)) / Math.max(1e-4, profR(y))); } return m; }
  const BAGEDGE = .3, bagEdge = rw => RV.bag && bagDepth(rw) < BAGEDGE;
  function onDown(e) {
    if (e.pointerType === 'touch' && GS.tilt) gyroAsk(); QL.wake = performance.now() + 1500;
    PT.m.set(e.pointerId, [e.clientX, e.clientY]); try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    PT.down = { x: e.clientX, y: e.clientY, t: performance.now() }; cv.classList.add('drag');
    if (PT.m.size > 1 || e.shiftKey || e.button === 2) { release(); if (GS.turn) PT.orbit = { x: e.clientX, y: e.clientY }; return; }
    const rw = ray(e.clientX, e.clientY), i = GS.grab ? pickItem(rw) : -1;
    if (i >= 0) { const o = ITEMS[i]; o.held = true; PT.grab = { o, dep: dot(sub(o.p, CAM.eye), CAM.F), lt: performance.now() }; return; }
    if (GS.turn && RV.bag && !PJ.on && inTank(rw) && bagEdge(rw)) { PT.orbit = { x: e.clientX, y: e.clientY }; return; }  
    if (inTank(rw) || (BL.sess && blobHit(rw))) { PT.inT = true; if (!GS.shake) return;   PT.tank = { x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY }; if (BL.on) { ST.O0 = ST.O.slice(); ST.Ot = ST.O.slice(); if (BL.sess) { ST.O0[1] = 0;   if (!(ST.O[1] > .02)) BL.gk = blobPick(rw);   } }   ST.rel = false; return; }
    if (GS.turn) PT.orbit = { x: e.clientX, y: e.clientY };
  }
  function onMove(e) {
    const had = PT.m.has(e.pointerId); if (had) { PT.m.set(e.pointerId, [e.clientX, e.clientY]); QL.wake = performance.now() + 1500; }
    if (!had) { if (RV.bag || cv.style.cursor) { const rw0 = ray(e.clientX, e.clientY), c = GS.turn && RV.bag && inTank(rw0) && bagEdge(rw0) ? 'all-scroll' : ''; if (cv.style.cursor !== c) cv.style.cursor = c; }   if (!GS.tap) return;   QL.wake = performance.now() + 1500; if (BL.on) { blobRay(ray(e.clientX, e.clientY), .05 * CF.wave); return; } const s = hitSurface(ray(e.clientX, e.clientY)); if (s && inTank(ray(e.clientX, e.clientY))) poke(s[0], s[1], -.004 * CF.wave, 1.6); return; }
    if (PT.grab) { const g = PT.grab, o = g.o, rw = ray(e.clientX, e.clientY), r = rOf(o), np = add(rw.o, mul(rw.d, g.dep / dot(rw.d, CAM.F)));
      np[0] = cl(np[0], -GEO.w + r * .8, GEO.w - r * .8); np[2] = cl(np[2], -GEO.d + r * .8, GEO.d - r * .8); np[1] = cl(np[1], Math.min(r, GEO.H * .45), mode() === 'up' || RV.on ? GEO.H - .02 : GEO.H + .7);
      const now = performance.now(), dt = Math.max(.008, (now - g.lt) / 1000); g.lt = now; for (let k = 0; k < 3; k++) { o.v[k] = o.v[k] * .5 + (np[k] - o.p[k]) / dt * .5; o.v[k] = cl(o.v[k], -4, 4); }
      const wasUnder = o.p[1] < GEO.L, under = np[1] < GEO.L; if (wasUnder !== under) poke(np[0], np[2], -.03, 2); else if (under && np[1] > GEO.L - r * 2) poke(np[0], np[2], -.006, 1.6); o.p = np; if (under || MK.ax === 'xy' || RV.on) maskPush(o, r); return; }
     
    const dvec = (dx, dy) => { if (!BL.sess || dy <= 0) return add(mul(CAM.R, dx), mul(CAM.U, dy)); const U = CAM.U, t = cl((U[1] - .6) / .25, 0, 1), w = 1 - t * t * (3 - 2 * t); return add(mul(CAM.R, dx), [U[0] * dy * w, U[1] * dy, U[2] * dy * w]); };
    if (PT.tank) { const k = wpp(), dx = (e.clientX - PT.tank.x) * k, dy = -(e.clientY - PT.tank.y) * k, v = dvec(dx, dy), l = Math.hypot(v[0], v[1], v[2]), s = l > .9 ? .9 / l : 1;
      if (BL.on) { const tk = PT.tank, now = performance.now();
        if (tk.coast) {   tk.coast = false; cv.classList.add('drag'); tk.x = e.clientX; tk.y = e.clientY; tk.lt = now; tk.lx = e.clientX; tk.ly = e.clientY; tk.pv = [0, 0, 0]; ST.O0 = ST.O.slice(); ST.Ot = ST.O.slice(); if (BL.sess) ST.O0[1] = 0; ST.Ov = ST.Ov.map(x => x * .3); ST.rel = false; return; }
        if (tk.lt != null) { const dtp = Math.max(.004, (now - tk.lt) / 1000), px = (e.clientX - tk.lx) * k / dtp, py = -(e.clientY - tk.ly) * k / dtp, pv = dvec(px, py), q = tk.pv || [0, 0, 0]; tk.pv = [q[0] * .5 + pv[0] * .5, q[1] * .5 + pv[1] * .5, q[2] * .5 + pv[2] * .5]; } tk.lt = now; tk.lx = e.clientX; tk.ly = e.clientY;  
        const o0 = ST.O0 || [0, 0, 0]; ST.Ot = [o0[0] + v[0], BL.sess ? cl(o0[1] + v[1], 0, GEO.L * BL.K.pull) : o0[1] + v[1], o0[2] + v[2]]; return; }  
      ST.Ot = [v[0] * s, mode() === 'cube' ? Math.max(0, v[1] * s) : v[1] * s, v[2] * s]; return; }
    if (PT.orbit && !PJ.on) { const o = PT.orbit; let x = e.clientX, y = e.clientY; if (PT.m.size > 1) { x = 0; y = 0; for (const v of PT.m.values()) { x += v[0]; y += v[1]; } x /= PT.m.size; y /= PT.m.size; if (o.multi !== PT.m.size) { o.x = x; o.y = y; o.multi = PT.m.size; } }
      const dy = -(x - o.x) * .008, dp = (y - o.y) * .006; o.x = x; o.y = y; ST.yaw += dy; ST.pitch += dp; ST.vy = ST.vy * .6 + dy * 60 * .4; ST.vp = ST.vp * .6 + dp * 60 * .4; clampView(); }
  }
  function release() { if (PT.grab) { const o = PT.grab.o; o.held = false; o.state = o.p[1] - rOf(o) * .3 > GEO.L + hAt(o.p[0], o.p[2]) ? 'air' : 'water'; PT.grab = null; } if (PT.tank) { PT.tank = null; ST.Ot = BL.on ? ST.O.slice() : [0, 0, 0]; ST.rel = true; } if (PT.orbit) { PT.orbit = null; CF.yaw = ST.yaw; CF.pitch = ST.pitch; changed(); } }
  function onUp(e) {
    if (!PT.m.has(e.pointerId)) return; PT.m.delete(e.pointerId); const d = PT.down, tap = d && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6 && performance.now() - d.t < 350, wasTank = !!PT.tank || !!PT.inT; QL.wake = performance.now() + 1500;
    if (PT.m.size === 0) { release(); PT.inT = false; cv.classList.remove('drag'); } else if (PT.orbit) PT.orbit.multi = 0;
    if (tap && wasTank && GS.tap) splash(e.clientX, e.clientY, .035);
  }
  function splash(px, py, amt) { const rw = ray(px, py); if (BL.on) { blobRay(rw, amt * 10 * Math.max(.3, CF.wave)); return; } let s = hitSurface(rw); if (!s) { const t = hitBox(rw, [-GEO.w, 0, -GEO.d], [GEO.w, GEO.H, GEO.d]); if (t < 0) return; s = [cl(rw.o[0] + rw.d[0] * t, -GEO.w, GEO.w), cl(rw.o[2] + rw.d[2] * t, -GEO.d, GEO.d)]; } poke(s[0], s[1], -amt * Math.max(.3, CF.wave), 2.4); }
  const onDbl = e => { if (GS.tap) splash(e.clientX, e.clientY, .09); }, onWheel = e => { if (!GS.zoom) return; e.preventDefault(); QL.wake = performance.now() + 1500; CF.zoom = cl(CF.zoom * Math.exp(-e.deltaY * .0012), .4, 3); changed(); }, noMenu = e => e.preventDefault();
  if (!EMB) { cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp); cv.addEventListener('dblclick', onDbl); cv.addEventListener('wheel', onWheel, { passive: false }); cv.addEventListener('contextmenu', noMenu); }
   
  let GASK = false, B0 = null; const onGyro = e => { if (e.gamma == null || e.beta == null || !GS.tilt) return; if (B0 == null) B0 = e.beta; ST.gy = [cl(e.gamma / 40, -1, 1), cl((e.beta - B0) / 40, -1, 1)]; };
  function gyroAsk() { if (GASK) return; GASK = true; const D = window.DeviceOrientationEvent; if (!D) return; const on = () => addEventListener('deviceorientation', onGyro); if (typeof D.requestPermission === 'function') D.requestPermission().then(r => { if (r === 'granted') on(); }).catch(() => { }); else on(); }

   
  let CT_ = 0; function changed() { if (!opt.onCfg) return; clearTimeout(CT_); CT_ = setTimeout(() => { if (!dead) opt.onCfg(getCfg()); }, 250); }
  function getCfg() { const c = JSON.parse(JSON.stringify(CF)); c.items = ITEMS.map(o => ({ id: o.art.id, mode: o.mode, size: o.size, den: o.den })); c.scene = SCENE.map(s => ({ id: s.art.id, z: s.z, size: s.size || 1 })); return c; }
  let PFORM = 'rect';  
  function setCfg(c, quiet) { if (!c) return; if (VOL) c = volCfg(c);  
     
    if (c.wallMat === 'bag') { if (CF.form !== 'bag') PFORM = CF.form; c = Object.assign({}, c, { form: 'bag', wallMat: 'film' }); } else if (c.wallMat !== undefined && c.form === undefined && CF.form === 'bag') c = Object.assign({}, c, { form: PFORM }); else if (c.form === 'bag' && CF.form !== 'bag') PFORM = CF.form;
    const geo = ['place', 'sel', 'quad', 'wand', 'persp', 'back', 'rev', 'depth', 'form', 'ssel', 'squad', 'swand', 'w', 'd', 'h', 'level', 'wallMat', 'freeHold', 'bagStyle', 'wallT'].some(k => c[k] !== undefined && JSON.stringify(c[k]) !== JSON.stringify(CF[k])) || (c.tension !== undefined && c.tension !== CF.tension && (c.wallMat || CF.wallMat) === 'none' && (c.freeHold !== undefined ? c.freeHold : CF.freeHold)),   pl = c.place != null && c.place !== CF.place;
    if (c.wallMat === undefined && c.glass !== undefined) {   if (c.glass > 0 && CF.wallMat === 'plain') c = Object.assign({}, c, { wallMat: 'glass' }); else if (!(c.glass > 0) && CF.wallMat === 'glass') c = Object.assign({}, c, { wallMat: 'plain' }); }
    for (const k in c) if (k in CF && k !== 'items' && k !== 'scene') CF[k] = c[k]; if (CF.wallMat === 'glass' && !(CF.glass > 0)) CF.glass = .8; if (!FORMS.includes(CF.form) || (CF.form === 'image' && !SHAPE)) CF.form = 'rect'; if (CF.bagStyle !== 'hang') CF.bagStyle = 'center'; if (CF.pool !== 'one') CF.pool = 'split'; if (typeof CF.filmMat !== 'string' || !(CF.filmMat in amFilm.MATS)) CF.filmMat = '';   if (CF.form === 'bag') CF.wallMat = 'film';  
    if (geo) { layout(); keepIn(); } if (pl) { CF.yaw = CF.pitch = null; resetView(); } else if (c.yaw != null || c.pitch != null) resetView(); if (!quiet) changed(); }
  function keepIn() { for (const o of ITEMS) { const r = rOf(o); o.p[0] = cl(o.p[0], -GEO.w + r * .8, GEO.w - r * .8); o.p[2] = cl(o.p[2], -GEO.d + r * .8, GEO.d - r * .8); if (MK.ax === 'xy') o.p[1] = cl(o.p[1], 0, GEO.H); for (let k = 0; k < 30; k++) maskPush(o, r); } }
  function setArt(art) { if (VOL) return;   ART = art && art.layers && art.layers.length ? art : null; CF.yaw = CF.pitch = null; SIM.h.fill(0); SIM.v.fill(0); layout(); resetView(); keepIn(); for (const o of ITEMS) if (o.p[1] > GEO.H) o.state = 'air'; changed(); }
  function loop(t) { if (dead) return; raf = requestAnimationFrame(loop); if (ST.manual) return; if (QL.hold) { loop.l = t; return; }   let dt = Math.min(.05, (t - (loop.l || t)) / 1000); loop.l = t;
    if (QL.step > 1) {   QL.acc += dt; if (++QL.fc % QL.step) return; dt = QL.acc; QL.acc = 0; for (; dt > .05; dt -= .05) step(.05); }
     
    if (QL.lazy && t > QL.wake && !PT.m.size && Math.abs(ST.vy) + Math.abs(ST.vp) < 1e-3 && api.idle()) { QL.skip++; return; }
    step(dt); render(); }
  const api = {
    setArt, getArt: () => ART, setCfg, getCfg,
    

    setMask: (src, o) => { o = o || {}; if (!src) { MASK = null; if (CF.sel === 'mask') CF.sel = 'alpha'; } else { const im = src.layers ? flatOf(src).img : src, A = ART || { w: im.width, h: im.height }, k = Math.min(1, 512 / Math.max(A.w, A.h)), W = Math.max(2, Math.round(A.w * k)), H = Math.max(2, Math.round(A.h * k)), c = mkc(W, H), x = c.getContext('2d', { willReadFrequently: true }), r = o.rect || [0, 0, 1, 1];
        x.drawImage(im, r[0] * W, r[1] * H, (r[2] - r[0]) * W, (r[3] - r[1]) * H); const d = x.getImageData(0, 0, W, H), a = d.data; let tr = 0; for (let i = 3; i < a.length; i += 4) if (a[i] < 250) tr++; const al = o.mode ? o.mode === 'alpha' : tr > W * H * .01;   let x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (let i = 0, q = 0; i < a.length; i += 4, q++) { let v = al ? a[i + 3] : (a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11 < 128 ? 255 : 0); if (o.inv) v = 255 - v; a[i] = a[i + 1] = a[i + 2] = 255; a[i + 3] = v; if (v > 127) { const px = q % W, py = (q - px) / W; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; } }
        if (x1 - x0 < 2 || y1 - y0 < 2) { MASK = null; if (CF.sel === 'mask') CF.sel = 'alpha'; } else { x.putImageData(d, 0, 0); MASK = { c, bbox: [x0 / W, y0 / H, (x1 + 1) / W, (y1 + 1) / H] }; CF.sel = 'mask'; } }
      layout(); keepIn(); changed(); return !!MASK; },
    hasMask: () => !!MASK,
     
    pools: () => ({ nc: PL.nc, on: poolOn() }),
     
    embed: !!EMB, cv,
    frame: dt => { if (dead) return; dt = Math.min(.05, Math.max(0, +dt || 0)); if (QL.step > 1) {   QL.acc += dt; if (++QL.fc % QL.step) { if (VOL) render(); return; } dt = QL.acc; QL.acc = 0; for (; dt > .05; dt -= .05) step(.05); } step(dt); render(); },    
    embedRect: () => [0, 0, 1, 1],                                                           
    embedUnder: () => false,                                                                 
    push: (x, y) => { ST.Ov[0] += +x || 0; ST.Ov[1] += +y || 0; if (VOL) {   const m = 1, l = Math.hypot(ST.Ov[0], ST.Ov[1]); if (l > m) { ST.Ov[0] *= m / l; ST.Ov[1] *= m / l; } } },                              
    tap: (u, v, amt, rad) => { if (VOL) {   poke((u - VOL.box.dw / 2) * VOL.k, (VOL.box.dd / 2 - v) * VOL.k, -(amt == null ? .035 : amt) * Math.max(.3, CF.wave), rad > 0 ? +rad : 2.4); return; } const r = EMB ? { left: 0, top: 0, width: cv.width, height: cv.height } : cv.getBoundingClientRect(); splash(r.left + u * r.width, r.top + v * r.height, amt == null ? 1 : amt); },       
    

    step: dt => { if (!dead) step(Math.min(.05, Math.max(0, +dt || 0))); }, draw: () => { if (!dead) render(); },
    vol: !!VOL,
     
    scBegin: o => { try { return scBegin(o); } catch (e) { console.warn(e); return false; } }, tilt: (gx, gz) => { ST.gy = [cl(+gx || 0, -1, 1), cl(+gz || 0, -1, 1)]; },   cap: k => { if (VOL) VOL.cap = k > 0 ? cl(+k, .3, 1.12) : 0; }, stir: v => { ST.stir = cl(+v || 0, 0, 1); }  , scCard: (tex, P, T, n, ox, oy, px, mul, same, mesh) => scCard(tex, P, T, n, ox, oy, px, mul, same, mesh), scImage: (c, P, raw) => scImage(c, P, raw), scEnd: () => scEnd(), scStat: () => SCN ? { n: SCN.n, up: SCN.up, on: SCN.on } : null,
    setCam: c => { if (VOL && c && !dead) { VOL.cam = c; camera(); } },                          
    setBox: b => { if (VOL && !dead) { volBox(b); layout(); keepIn(); } },                        
    rect: k => { if (k === 'all') return [0, 0, cv.width, cv.height]; const i = VOL ? ['surf', 'glassBack', 'glassFront'].indexOf(k) : 0, h = cv.height / (VOL ? 3 : 1); return i < 0 ? null : [0, i * h, cv.width, h]; },    
     
    shake: v => { if (dead || BL.on) return; if (!v) { ST.Ot = [0, 0, 0]; ST.rel = true; return; } const k = VOL ? VOL.k : 1, a = [(+v[0] || 0) * k, (+v[1] || 0) * k, (VOL ? -1 : 1) * (+v[2] || 0) * k], l = Math.hypot(a[0], a[1], a[2]), s = l > .9 ? .9 / l : 1; ST.Ot = [a[0] * s, Math.max(0, a[1] * s), a[2] * s]; ST.rel = false; },
    surfY: (x, z) => VOL ? (GEO.L + hAt((x - VOL.box.dw / 2) * VOL.k, (VOL.box.dd / 2 - z) * VOL.k)) / VOL.k : null,    
    

    light: () => { if (!VOL || dead) return null; lightCalc(); return { dir: [LGT.L[0], LGT.L[1], -LGT.L[2]], co: [LGT.co[0], -LGT.co[1]], ls: LGT.ls, ti: LGT.ti, color: LGT.lw.slice(), point: LGT.lp[3] ? t2v(LGT.lp, [0, 0, 0]) : null }; },
     
    itemsScene: () => { const O = VOL ? VOL.out : []; if (!VOL) return O; O.length = ITEMS.length; for (let i = 0; i < ITEMS.length; i++) { const o = ITEMS[i], q = O[i] || (O[i] = { c: [0, 0, 0] }), r = rOf(o) / VOL.k; t2v(o.p, q.c); q.hw = r * o.ax; q.hh = r * o.ay; q.state = o.state; q.id = o.art.id; q.ang = o.ang; q.mode = o.mode; q.held = !!o.held; } return O; },
     
    pickItem: (o, d) => VOL ? pickItem({ o: v2t(o), d: norm([d[0], d[1], -d[2]]) }) : -1,
    holdItem: (i, p) => { const o = VOL && ITEMS[i]; if (!o) return false; if (!VOL.grab || VOL.grab.o !== o) { if (VOL.grab) VOL.grab.o.held = false; o.held = true; VOL.grab = { o, lt: performance.now() }; }
      const g = VOL.grab, r = rOf(o), np = v2t(p); np[0] = cl(np[0], -GEO.w + r * .8, GEO.w - r * .8); np[2] = cl(np[2], -GEO.d + r * .8, GEO.d - r * .8); np[1] = cl(np[1], Math.min(r, GEO.H * .45), GEO.H - r * .5);
      const now = performance.now(), dt = Math.max(.008, (now - g.lt) / 1000); g.lt = now; for (let k = 0; k < 3; k++) { o.v[k] = o.v[k] * .5 + (np[k] - o.p[k]) / dt * .5; o.v[k] = cl(o.v[k], -4, 4); }
      const wasUnder = o.p[1] < GEO.L, under = np[1] < GEO.L; if (wasUnder !== under) poke(np[0], np[2], -.03, 2); else if (under && np[1] > GEO.L - r * 2) poke(np[0], np[2], -.006, 1.6); o.p = np; return true; },
    dropItem: () => { if (!VOL || !VOL.grab) return; const o = VOL.grab.o; o.held = false; o.state = o.p[1] - rOf(o) * .3 > GEO.L + hAt(o.p[0], o.p[2]) ? 'air' : 'water'; VOL.grab = null; },
     
    idle: () => { if (dead) return true; if (BL.on || ITEMS.length || (CF.wave > 0 && !QL.still) || (CF.ambient !== 'none' && CF.ambK > 0 && !QL.still)) return false; const e = GEO.H * 1e-4; if (Math.hypot(ST.Ot[0] - ST.O[0], ST.Ot[1] - ST.O[1], ST.Ot[2] - ST.O[2]) > e || Math.hypot(ST.Ov[0], ST.Ov[1], ST.Ov[2]) > e || (ST.vio || 0) > .01) return false; for (let k = 0; k < N * N; k++) if (MK.act[k] && (Math.abs(SIM.h[k]) > e || Math.abs(SIM.v[k]) > e || FO[k] > .004)) return false; return true; },
    lost: () => LOST || gl.isContextLost(),                                                    
     
     
    quality: q => { if (q) { QL.wake = performance.now() + 400; if (q.hold != null) QL.hold = !!q.hold; if (q.lazy != null) QL.lazy = !!q.lazy; if (q.scale > 0) QL.scale = cl(+q.scale, .25, 1); if (q.step > 0) QL.step = cl(Math.round(q.step), 1, 4); if (q.caus != null) QL.caus = cl(+q.caus, 0, 1); if (q.foam != null) QL.foam = cl(+q.foam, 0, 1); if (q.still != null) QL.still = !!q.still; } return { scale: QL.scale, step: QL.step, N, caus: QL.caus, foam: QL.foam, still: QL.still, onePass: false, hold: QL.hold, lazy: QL.lazy, skip: QL.skip }; },
     
    gest: o => { if (o) { for (const k in GS) if (o[k] != null) GS[k] = !!o[k]; release(); PT.inT = false; if (!GS.tilt) ST.gy = [0, 0]; if (!GS.turn && cv.style.cursor) cv.style.cursor = ''; QL.wake = performance.now() + 400; } return Object.assign({}, GS); },
    addItem, removeItem: i => { ITEMS.splice(i, 1); changed(); }, clearItems: () => { ITEMS.length = 0; changed(); }, items: () => ITEMS.map(o => ({ name: o.art.name, mode: o.mode, size: o.size, den: o.den, state: o.state, p: o.p.slice(), ang: o.ang, yaw: o.yaw })),
    setItem: (i, c) => { const o = ITEMS[i]; if (!o) return; if (MODES.includes(c.mode)) { o.mode = c.mode; if (o.state === 'water') o.v[1] += .01; } if (c.size) o.size = c.size; if (c.den > 0) o.den = Math.max(.2, Math.min(4, +c.den));   if (Array.isArray(c.p) && c.p.length === 3 && c.p.every(v => isFinite(+v))) { o.p = c.p.map(Number); o.v = [0, 0, 0]; o.state = o.p[1] > GEO.L ? 'air' : 'water'; } if (c.ang != null && isFinite(+c.ang)) o.ang = +c.ang; if (c.yaw != null && isFinite(+c.yaw)) o.yaw = +c.yaw; changed(); },
    addScene: (art, o) => { SCENE.push(Object.assign({ art, z: -.5, size: 1 }, o || {})); changed(); return SCENE.length - 1; }, setScene: (i, c) => { if (SCENE[i]) Object.assign(SCENE[i], c); changed(); }, removeScene: i => { SCENE.splice(i, 1); changed(); }, clearScene: () => { SCENE.length = 0; changed(); }, scene: () => SCENE.map(s => Object.assign({ name: s.art.name, z: s.z, size: s.size || 1, y: s.y || 0   }, s.spread == null ? null : { spread: s.spread }, s.grp ? { grp: 1 } : null)),
    resetView: () => { CF.yaw = CF.pitch = null; CF.zoom = 1; ST.O = [0, 0, 0]; ST.Ov = [0, 0, 0]; ST.Ot = [0, 0, 0]; ST.O0 = [0, 0, 0]; ST.Vw = [0, 0, 0]; resetView(); changed(); },
    setPad: px => { PAD = px || 0; },
    setWall: (k, art) => { if (k in WALL) WALL[k] = art || null; },
     
    arts: () => ({ items: ITEMS.map(o => o.art), scene: SCENE.map(s => s.art), walls: Object.assign({}, WALL), shape: SHAPE }),
     
    setShape: art => { if (VOL) return; SHAPE = art && art.layers && art.layers.length ? art : null; SHAPE && (SHAPE.__flat = null); if (SHAPE) CF.form = 'image'; else if (CF.form === 'image') CF.form = 'rect'; layout(); keepIn(); changed(); },
     
    editArt: () => mode() === 'cube' ? SHAPE : ART,
    wandPreview: (u, v, tol, more) => { const wm = wand(mode() === 'cube' ? SHAPE : ART, { u, v, tol, more }); return wm ? { canvas: wandCanvas(wm), bbox: wm.bbox.slice() } : null; },
    poke, mode,
    exportPng: () => new Promise(ok => { render(); cv.toBlob(ok, 'image/png'); }),
     
    exportMatte: () => { const keep = CF.bg, rd = c => { CF.bg = c; render(); const d = new Uint8Array(cv.width * cv.height * 4); gl.readPixels(0, 0, cv.width, cv.height, gl.RGBA, gl.UNSIGNED_BYTE, d); return d; }, b = rd('#000000'), w = rd('#ffffff'); CF.bg = keep; render(); return amExport.matte(b, w, cv.width, cv.height, true); },
     
    exportFrames: async o => { o = o || {}; const fps = o.fps || 15, sec = 3, s = Math.min(cv.width, cv.height), cx = (cv.width - s) >> 1, cy = (cv.height - s) >> 1, W = Math.min(o.size || 360, s), sc = mkc(W, W), sx = sc.getContext('2d', { willReadFrequently: true }), was = ST.manual, sub = 4, frames = [], msg = o.msg || (() => {}); ST.manual = true; ST.auto = ST.t;
      try { for (let k = 0; k < fps * sec * 2; k++) { for (let i = 0; i < sub; i++) step(1 / fps / sub); if (k < fps * sec) { if (k % 8 == 0) { msg('GIF：準備中…'); await amExport.tick(); } continue; } render(); sx.drawImage(cv, cx, cy, s, s, 0, 0, W, W); frames.push(sx.getImageData(0, 0, W, W)); if (k % 4 == 0) { msg('GIF：錄製 ' + (k - fps * sec + 1) + '／' + fps * sec); await amExport.tick(); } } }
      finally { ST.auto = null; ST.Ot = [0, 0, 0]; ST.manual = was; } return { frames, fps, w: W, h: W }; },
    exportGif: async o => { const F = await api.exportFrames(o); return amExport.gif(F.frames, F.fps, (o && o.msg) || (() => {})); },
    exportVideo: async o => { o = o || {}; const s = Math.min(cv.width, cv.height); try { return await amExport.video({ canvas: cv, crop: [(cv.width - s) >> 1, (cv.height - s) >> 1, s, s], sec: o.sec || 6, start: () => { ST.auto = ST.t; }, onSec: k => o.msg && o.msg('影片：錄製中，還有 ' + k + ' 秒') }); } finally { ST.auto = null; ST.Ot = [0, 0, 0]; } },
    destroy: () => { dead = true; cancelAnimationFrame(raf); clearTimeout(CT_); cv.removeEventListener('pointerdown', onDown); cv.removeEventListener('pointermove', onMove); cv.removeEventListener('pointerup', onUp); cv.removeEventListener('pointercancel', onUp); cv.removeEventListener('dblclick', onDbl); cv.removeEventListener('wheel', onWheel); cv.removeEventListener('contextmenu', noMenu); removeEventListener('deviceorientation', onGyro); cv.removeEventListener('webglcontextlost', onLost);
      const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); },
    _: { LGT, lightTex: () => LGT.map && LMP ? LMP.t : null, zkAt, bagGap, swing: (a, b) => { if (a != null) BAGSW = a; if (b != null) BAGSG = b; return [BAGSW, BAGSG]; }, bagDepthAt: (x, y) => bagDepth(ray(x, y)), BL, blobVol, blobPoke, holdOn, rim: () => { const o = []; if (RV.on) for (let q = 0; q < SVN[1] * 7; q += 7) if (SV[q + 6] === 0) o.push([SV[q], SV[q + 1], SV[q + 2]]); return o; }, FO, SP, FTH, DF, BG, HR, ST, SIM, GEO, CAM, ITEMS, CF, PT, MK, PJ, RV, GLS, profR, step, render, hAt, sdAt, ray, N, poke, PL, simStep }
  };
  if (opt.pad) PAD = opt.pad;
  const onLost = () => { LOST = true; if (!dead && typeof opt.onLost === 'function') opt.onLost(); }; cv.addEventListener('webglcontextlost', onLost);  
  const cfg0 = VOL && opt.cfg ? volCfg(opt.cfg) : opt.cfg;
  if (cfg0) { for (const k in cfg0) if (k in CF && k !== 'items' && k !== 'scene') CF[k] = cfg0[k]; if (!FORMS.includes(CF.form) || CF.form === 'image') CF.form = 'rect'; if (cfg0.wallMat === undefined && CF.glass > 0) CF.wallMat = 'glass'; if (CF.pool !== 'one') CF.pool = 'split'; }
  ART = !VOL && opt.art && opt.art.layers && opt.art.layers.length ? opt.art : null; if (VOL) volBox(EMB.box); layout(); resetView(); fit(); camera();
  if (!EMB) raf = requestAnimationFrame(loop);
  return api;
}
function amCandy(cv, opt) {
  opt = opt || {}; const OFF = []; let DEAD = false, RAF = 0, ART = null; const xMsg = t => { opt.msg && opt.msg(t); };
  const G=320,SDR=.12,HZ=.2,GMAX=14;
   
  const EMB=opt.embed?Object.assign({size:512},opt.embed===true?{}:opt.embed):null,EXT=[0,0];
  const GLO=EMB?{alpha:true,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:true}:{alpha:false,antialias:false,preserveDrawingBuffer:true};let GL2=true,gl=cv.getContext('webgl2',GLO);if(!gl){GL2=false;gl=cv.getContext('webgl',GLO);}
  const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  const loadImg=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('讀不到 '+u));i.src=u;});
  const CF={wh:.55,puff:1.2,simp:.1,seal:.013,op:.9,frost:.08,shine:1,fmat:'',fhue:0,fsat:1,fcon:1,ffreq:1,   liq:.35,lc:[1,.56,.77],la:.55,jel:.7,lm:'water',lr:.25,ten:.3,  isz:1,im:'den', back:'same',txt:'',tside:'front',tx:.5,ty:.8,tsz:.11,tc:'#2b6fd6',tb:'white',tbc:'#ffe14d',rspin:false};
   
   
  function dist(m,edge){const n=G*G,d=new Float32Array(n),B=1e6,E=edge?1:B;for(let i=0;i<n;i++)d[i]=m[i]?B:0;const a=1,b=1.4142;
    for(let y=0;y<G;y++)for(let x=0;x<G;x++){const i=y*G+x;if(!d[i])continue;let v=d[i];if(x>0)v=Math.min(v,d[i-1]+a);else v=Math.min(v,E);if(y>0){v=Math.min(v,d[i-G]+a);if(x>0)v=Math.min(v,d[i-G-1]+b);if(x<G-1)v=Math.min(v,d[i-G+1]+b);}else v=Math.min(v,E);d[i]=v;}
    for(let y=G-1;y>=0;y--)for(let x=G-1;x>=0;x--){const i=y*G+x;if(!d[i])continue;let v=d[i];if(x<G-1)v=Math.min(v,d[i+1]+a);else v=Math.min(v,E);if(y<G-1){v=Math.min(v,d[i+G]+a);if(x>0)v=Math.min(v,d[i+G-1]+b);if(x<G-1)v=Math.min(v,d[i+G+1]+b);}else v=Math.min(v,E);d[i]=v;}
    return d;}
  const BAG={img:null,rect:[0,0,1,1],sd:null,h:null,pts:null,tA:null,tN:null,tP:null};
  function tex(t,src,w,h,lin){gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(src instanceof Uint8Array)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    const f=lin===false?gl.NEAREST:gl.LINEAR;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
  function buildBag(){const im=BAG.mshape||BAG.shape||BAG.img; if(!im)return;
      const box=Math.max(.3,1-2*(CF.simp+CF.seal+.015+.012)),s=box/Math.max(im.width,im.height),w=im.width*s,h=im.height*s,x0=(1-w)/2,y0=(1-h)/2;BAG.rect=[x0,y0,w,h];BAG.box=box;
    const c=mkc(G,G),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,x0*G,y0*G,w*G,h*G);const d=x.getImageData(0,0,G,G).data,n=G*G;
    const S=new Uint8Array(n),nS=new Uint8Array(n);for(let i=0;i<n;i++){S[i]=d[i*4+3]>50?1:0;nS[i]=1-S[i];}
     
     const R=CF.simp*G,pad=(CF.seal+.015)*G,D1=dist(nS,0),M1=new Uint8Array(n);for(let i=0;i<n;i++)M1[i]=D1[i]<R+pad?1:0;
     for(let k=0;k<G;k++)M1[k]=M1[n-1-k]=M1[k*G]=M1[k*G+G-1]=0;
    const D2=dist(M1,1),bag=new Uint8Array(n),nb=new Uint8Array(n);for(let i=0;i<n;i++){bag[i]=D2[i]>R?1:0;nb[i]=1-bag[i];}
    const Di=dist(bag,1),Do=dist(nb,0),sd=new Float32Array(n);for(let i=0;i<n;i++)sd[i]=(bag[i]?Di[i]-.5:-(Do[i]-.5))/G;
     for(let k=0;k<5;k++){const t=sd.slice();for(let y=1;y<G-1;y++)for(let X=1;X<G-1;X++){const i=y*G+X;sd[i]=(t[i]*4+t[i-1]+t[i+1]+t[i-G]+t[i+G])/8;}}
    BAG.sd=sd;buildHeight();}
   
  function buildHeight(){const sd=BAG.sd,n=G*G,w=CF.seal,I=new Uint8Array(n);for(let i=0;i<n;i++)I[i]=sd[i]>w?1:0;
    const P=new Float32Array(n),om=1.86;for(let it=0;it<280;it++)for(let y=1;y<G-1;y++)for(let x=1;x<G-1;x++){const i=y*G+x;if(!I[i])continue;P[i]+=om*((P[i-1]+P[i+1]+P[i-G]+P[i+G]+1)/4-P[i]);}
    

    const BULGE=.8,hk=BULGE*2/G/HZ;const h=new Float32Array(n);for(let i=0;i<n;i++)h[i]=I[i]?Math.min(1,hk*Math.sqrt(P[i])):0;
    for(let k=0;k<2;k++){const t=h.slice();for(let y=1;y<G-1;y++)for(let x=1;x<G-1;x++){const i=y*G+x;if(I[i])h[i]=(t[i]*4+t[i-1]+t[i+1]+t[i-G]+t[i+G])/8;}}
    BAG.h=h;const a=new Uint8Array(n*4),nm=new Uint8Array(n*4);
    for(let y=0;y<G;y++)for(let x=0;x<G;x++){const i=y*G+x,xm=Math.max(0,x-1),xp=Math.min(G-1,x+1),ym=Math.max(0,y-1),yp=Math.min(G-1,y+1);
      const gx=(h[y*G+xp]-h[y*G+xm])*G/(xp-xm),gy=(h[yp*G+x]-h[ym*G+x])*G/(yp-ym);const e=v=>Math.max(0,Math.min(255,Math.round((v/GMAX*.5+.5)*255)));
      a[i*4]=Math.round(h[i]*255);a[i*4+2]=Math.max(0,Math.min(255,Math.round((sd[i]/(2*SDR)+.5)*255)));a[i*4+3]=255;nm[i*4]=e(gx);nm[i*4+1]=e(gy);nm[i*4+3]=255;}
    tex(BAG.tA,a,G,G);tex(BAG.tN,nm,G,G);
     const pts=[];for(let y=2;y<G;y+=3)for(let x=2;x<G;x+=3){const i=y*G+x;if(I[i])pts.push([(x+.5)/G-.5,(y+.5)/G-.5,h[i]]);}BAG.pts=pts;fluidReset();}
  const sdAt=(x,y)=>{const fx=Math.max(0,Math.min(G-1.001,x*G-.5)),fy=Math.max(0,Math.min(G-1.001,y*G-.5)),i=fx|0,j=fy|0,a=fx-i,b=fy-j,s=BAG.sd,k=j*G+i;return (s[k]*(1-a)+s[k+1]*a)*(1-b)+(s[k+G]*(1-a)+s[k+G+1]*a)*b;};
  const hAt=(x,y)=>{const i=Math.max(0,Math.min(G-1,x*G|0)),j=Math.max(0,Math.min(G-1,y*G|0));return BAG.h[j*G+i];};
   
  const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS=`precision highp float;
  uniform vec2 uRes,uC,uTilt,uLg;uniform float uBgM,uYaw;uniform sampler2D uQ,uL;float SG=1.;uniform vec4 uIr;uniform float uSz,uTh,uSeal,uPuff,uOp,uWh,uFrost,uShine,uFm,uLv,uT,uLon,uDpr,uMt,uMr,uOne;uniform vec4 uPr,uLq;uniform sampler2D uA,uN,uP,uK,uW,uF;
  /* 第 30 輪：膜的反光與霧面算式搬到共用的 amFilm（../shared/amfilm.js），魚缸的缸壁材質「膜」用同一份；uShine＝反光強度（1＝原本的樣子） */${amFilm.GLSL}
  float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
  float sdf(vec2 p){if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)return -${SDR.toFixed(3)};return (texture2D(uA,p).b-.5)*${(2*SDR).toFixed(3)};}
  /* 印刷：正面 uP；背面 uQ（已經照背面看的方向翻好，取同一個實際位置） */vec4 prt(vec2 u){return SG>0.?texture2D(uP,u):texture2D(uQ,u);}
  /* 文字標籤：不透明，不受圖案透明度與淺色透明影響（左半是正面、右半是背面） */vec4 lab(vec2 u){return texture2D(uL,vec2(clamp(u.x,.002,.998)*.5+(SG>0.?0.:.5),u.y));}
  float hgt(vec2 p){return texture2D(uA,clamp(p,0.,1.)).r*uPuff;}
  /* 假的攝影棚：上亮下暗、左上一大片柔光、右邊一條窗光 */
  float box(vec3 r,vec3 d,float a,float b){return smoothstep(a,b,dot(r,normalize(d)));}
  /* 背景：藍色漸層＋淡淡的圓點（透過包看時會被折射推歪，才看得出是透明的） */vec3 bgc(vec2 f){if(uBgM>0.5)return vec3(uBgM-1.);vec2 u=f/uRes;vec3 c=mix(vec3(.56,.72,.90),vec3(.78,.88,.97),u.y)+(.5-length(u-.5))*.08;vec2 d=fract(f/(uSz*.045))-.5;c+=smoothstep(.2,.14,length(d))*.05;return c;}
  void main(){vec2 f=gl_FragCoord.xy;vec2 q=(vec2(f.x,uRes.y-f.y)-uC)/uSz;float c=cos(uTh),s=sin(uTh);q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);q.y/=cos(uTilt.y);float cph=cos(-uYaw),sph=sin(-uYaw),xs=q.x;float cq=(cph<0.?-1.:1.)*max(abs(cph),.08);/* p＝視線穿過包的中間平面的那一點（裡面的液體、小物件畫在這個平面上） */vec2 p=vec2(xs/cq,q.y)+.5;
   vec3 col=bgc(f);/* 第 235 版：tr＝背景還透得過來多少（黑底時 col＝包自己的顏色；白底的結果＝col＋tr）。合成模式用它一遍就算出透明度，不用黑底白底各畫一次 */float tr=1.;
   /* 落在桌面上的影子：透明的包，影子淡，邊緣一圈比較亮（聚光） */float ss=sdf(p-vec2(.022,.03)-uTilt*.03);col*=1.-smoothstep(-.03,.02,ss)*.13;tr*=1.-smoothstep(-.03,.02,ss)*.13;col+=smoothstep(.0,.03,ss)*smoothstep(.09,.03,ss)*.035;
   float aa=1.6/uSz;
   /* 真的厚度：視線從前面斜斜穿進來，一步步往下找第一個碰到的膜（前面鼓起的那層；沒碰到再找後面那層）。斜看時看得到鼓起的側面，輪廓也跟著變 */
   /* 可以轉一整圈（2026-11-11）：視線在包的座標裡是一條斜線（繞直立軸轉 uYaw），從前往後一步步找第一個碰到的膜；碰到 z>0 是正面那層、z<0 是背面那層。轉到側面時看到的是鼓起的厚度 */
   float zt=${HZ}*uPuff*1.02;float Lr=.5*abs(sph)+zt*abs(cph)+.02;float hitf=0.,zh=0.,tp=Lr,zpv=0.,Fpv=-1.;vec2 pf=p;
   for(int i=0;i<=72;i++){float t=Lr-2.*Lr*float(i)/72.;float x=xs*cph-t*sph,z=xs*sph+t*cph;vec2 a=vec2(x+.5,q.y+uTilt.y*z+.5);float F=sdf(a)>0.?hgt(a)*${HZ}:-1.;
    if(abs(z)<=F){float lo=t,hi=tp;for(int k=0;k<6;k++){float m=(lo+hi)*.5;float zm=xs*sph+m*cph;vec2 b=vec2(xs*cph-m*sph+.5,q.y+uTilt.y*zm+.5);float Fb=sdf(b)>0.?hgt(b)*${HZ}:-1.;if(abs(zm)<=Fb)lo=m;else hi=m;}
     zh=xs*sph+lo*cph;pf=vec2(xs*cph-lo*sph+.5,q.y+uTilt.y*zh+.5);hitf=1.;SG=abs(zh)>1e-4?sign(zh):(cph>=0.?1.:-1.);break;}
    if(i>0&&F>=0.&&Fpv>=0.&&zpv*z<=0.){zh=0.;pf=a;hitf=1.;SG=cph>=0.?1.:-1.;break;}tp=t;zpv=z;Fpv=F;}
   float sd=hitf>.5?sdf(pf):-1.;float inb=hitf>.5?smoothstep(0.,aa,sd):0.;
   if(inb>0.){vec3 base=col;float trb=tr;float shd=col.r/max(bgc(f).r,.01);float w=uSeal;float inf=smoothstep(w-aa,w+aa*2.,sd);
    /* 視角：前面那層膜離中間 h，斜著看時往旁邊錯開 */float h0=hgt(p);float hf=hgt(pf);float kin=smoothstep(w,w+aa*2.,sdf(p));vec2 pb=p-uTilt*h0*${(HZ*.7).toFixed(3)};
    vec2 g=(texture2D(uN,clamp(pf,0.,1.)).rg-.5)*${(2*GMAX).toFixed(1)}*uPuff*${HZ};
    /* 封邊旁邊放射狀的細皺摺＋整片膜的不平 */float gn=length(g);vec2 gd=gn>1e-3?g/gn:vec2(0.,1.);float ang=atan(gd.y,gd.x);float fade=exp(-max(0.,sdf(pf)-w)/.045)*inf;
    float cr=sin(ang*16.+vn(pf*7.)*6.)+.4*sin(ang*37.+vn(pf*15.)*5.);g+=vec2(-gd.y,gd.x)*cr*fade*.22;g+=(vec2(vn(pf*9.+3.),vn(pf*9.+17.))-.5)*.35*inf;
    vec3 Nb=vec3(-g.x,g.y,SG);vec3 N=normalize(vec3(Nb.x*cph+Nb.z*sph,Nb.y,abs(-Nb.x*sph+Nb.z*cph)));/* 透過鼓起的膜看到的背景：被折射推歪、邊緣壓暗 */tr+=col.r*inf;col=mix(col,bgc(f+vec2(g.x,-g.y)*uSz*.05)*shd,inf);vec3 R=reflect(vec3(0.,0.,-1.),N);R.xy+=vec2(uTilt.x,-uTilt.y)*1.6;R=normalize(R);float fr=pow(1.-N.z,1.6);col*=1.-inf*(fr*.30+.16*exp(-max(0.,sd-w)/.018));tr*=1.-inf*(fr*.30+.16*exp(-max(0.,sd-w)/.018));
    /* 後面那層膜：淡淡一層＋自己的反光 */col=mix(col,vec3(.9,.95,1.),amfVeilBack(uFrost)*inf);tr*=1.-amfVeilBack(uFrost)*inf;
    vec2 gb=(texture2D(uN,clamp(pb,0.,1.)).rg-.5)*${(2*GMAX).toFixed(1)}*uPuff*${HZ};vec3 Rb=normalize(reflect(vec3(0.,0.,-1.),normalize(vec3(gb.x,-gb.y,1.)))+vec3(uTilt.x,-uTilt.y,0.)*1.6);col+=amfSpecBack(Rb)*uShine*inf;if(uFm>.5){vec4 mb=amfMat(uFm,.85,Rb,pb,0.,uIr);col=mix(col,mb.rgb,mb.a*.5*inf);tr*=1.-mb.a*.5*inf;} /* 第 39 輪：膜的質感（共用的 amfMat），後面那層淡一點 */
    /* 液體：粒子當成一顆顆球，算出朝觀眾那一面的深度（zf）與背面的深度（zb），抹平成連續的表面。法線來自這個表面的起伏；厚度＝zf−zb，越厚顏色越濃 */
    vec4 F=texture2D(uF,clamp(p,0.,1.));float e=2./512.;vec4 Fa=texture2D(uF,p+vec2(e,0.)),Fb=texture2D(uF,p-vec2(e,0.)),Fc=texture2D(uF,p+vec2(0.,e)),Fd=texture2D(uF,p-vec2(0.,e));
    float fl=smoothstep(.40,.56,F.b);float Tk=max(0.,F.r+F.g-2.);vec2 gz=vec2(Fa.r-Fb.r,Fc.r-Fd.r)/(2.*e),gc=vec2(Fa.b-Fb.b,Fc.b-Fd.b)/(2.*e);
    /* 表面的方向：深度的起伏＋靠近液體邊緣時往外倒（圓滾滾的邊） */vec2 gq=gz*.9+gc*.05*(1.-smoothstep(.56,.95,F.b));vec3 Nl=normalize(vec3(-gq.x,gq.y,1.));vec3 Rl=reflect(vec3(0.,0.,-1.),Nl);Rl.xy+=vec2(uTilt.x,-uTilt.y)*1.2;Rl=normalize(Rl);float frl=pow(1.-Nl.z,2.);
    float ab=1.-exp(-Tk*16.);vec3 lq=uLq.rgb*(1.12-.3*ab);lq=mix(lq,lq*lq*.9,frl*.7);/* 金屬液體（水銀、熔金）：不透明，顏色來自反光（上亮下暗的環境＋幾道反光），粗糙度越大越霧 */if(uMt>.5){float ev=mix(.34,1.1,smoothstep(-.5,.7,Rl.y))+.32*(1.-uMr)*smoothstep(.55,.9,sin(Rl.x*6.-Rl.y*4.+1.)*.5+.5);lq=uLq.rgb*ev*(1.-.25*frl);col=mix(col,lq,fl);tr*=1.-fl;}else{col=mix(col,lq,fl*min(1.,(.45+.55*ab)*uLq.a*1.7));tr*=1.-fl*min(1.,(.45+.55*ab)*uLq.a*1.7);}
    /* 裡面的小物件：透過鼓起的膜看，位置會被折射稍微推開；泡在液體裡的染上液體的顏色 */vec4 k=texture2D(uK,clamp(p+N.xy*.012*hf,0.,1.));col=mix(col,k.rgb/max(k.a,.001),k.a*kin);col=mix(col,lq,fl*k.a*(uMt>.5?.75:uLq.a*.5));tr*=(1.-k.a*kin)*(1.-fl*k.a*(uMt>.5?.75:uLq.a*.5));
    /* 液體表面的光澤：一大一小兩個亮點、邊緣一圈亮（像油裡的著色水珠） */col+=fl*(uMt>.5?mix(1.5,.5,uMr):1.)*(box(Rl,vec3(-.5,.62,.6),.9,.965)*.75+box(Rl,vec3(.62,.25,.74),.955,.99)*.45+smoothstep(.5,.95,frl)*.16);
    /* 印在前面那層膜上的圖案 */vec2 pu=(pf-uPr.xy)/uPr.zw;if(pu.x>0.&&pu.y>0.&&pu.x<1.&&pu.y<1.){vec4 pr=prt(pu);/* 圖案淺色的地方當成比較透明的膜，線條和深色照圖案透明度 */float wh=smoothstep(.62,.95,min(pr.r,min(pr.g,pr.b)));col=mix(col,pr.rgb,pr.a*uOp*mix(1.,uWh,wh));vec4 lb=lab(pu);col=mix(col,lb.rgb,lb.a);tr*=(1.-pr.a*uOp*mix(1.,uWh,wh))*(1.-lb.a);}
    /* 前面那層膜：斜的地方泛白、兩盞燈的反光、轉折處一條銳利的亮線 */if(uFm>.5){vec4 mt=amfMat(uFm,N.z,R,pf,amfSpec(R)*uShine,uIr);col=mix(col,mt.rgb,clamp(amfVeil(fr,uFrost)+mt.a,0.,1.)*inf);tr*=1.-clamp(amfVeil(fr,uFrost)+mt.a,0.,1.)*inf;}else{col=mix(col,AMF_COL,amfVeil(fr,uFrost)*inf);tr*=1.-amfVeil(fr,uFrost)*inf;} /* 第 39 輪：選了質感時，膜的顏色與不透明度照共用的 amfMat *//* 鼓起來的明暗：朝左上的那一面亮、朝右下的暗 */col+=inf*dot(N.xy,normalize(vec2(-.6,.8)))*.2;
    float sp=amfSpec(R)*uShine;col+=sp*inf;
    col+=amfCrease(fr)*uShine*inf*(.5+.5*sin(ang*3.+uTilt.x*9.));
    /* 封邊：兩層膜壓在一起的平邊，壓紋、內緣一條暗線一條亮線 */float sl=(1.-inf);float u=clamp(sd/w,0.,1.);vec3 se=mix(base,vec3(.97,.985,1.),.2+uFrost*.5);float trs=trb*(.8-uFrost*.5);if(uFm>.5){vec4 ms=amfMat(uFm,N.z,R,pf,0.,uIr);se=mix(se,ms.rgb,.2+ms.a*.5);trs*=.8-ms.a*.5;}
    vec2 pu2=(pf-uPr.xy)/uPr.zw;if(pu2.x>0.&&pu2.y>0.&&pu2.x<1.&&pu2.y<1.){vec4 pr=prt(pu2);float wh=smoothstep(.62,.95,min(pr.r,min(pr.g,pr.b)));se=mix(se,pr.rgb,pr.a*uOp*mix(1.,uWh,wh));vec4 lb=lab(pu2);se=mix(se,lb.rgb,lb.a);trs*=(1.-pr.a*uOp*mix(1.,uWh,wh))*(1.-lb.a);}
    se+=(.5+.5*sin(u*3.1416*7.))*.045+smoothstep(.75,1.,u)*.10-smoothstep(.9,1.,u)*.16+smoothstep(.12,0.,u)*.14;se+=(.5+.5*sin(dot(p,vec2(9.,6.))+uTilt.x*14.-uTilt.y*9.))*.07;
    col=mix(col,se,sl);col=mix(base,col,inb);tr=mix(trb,mix(tr,trs,sl),inb);}
   if(uOne>.5){/* 合成模式一遍畫完：和「黑底、白底各畫一次再相減」同一個算式（b＝黑底、w＝白底） */vec3 b=clamp(col,0.,1.),w=clamp(col+tr,0.,1.),d=w-b;float a=clamp(1.-max(d.r,max(d.g,d.b)),0.,1.);gl_FragColor=vec4(min(b,vec3(a)),a);}else gl_FragColor=vec4(col,1.);}`;
  function prog(){const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;};
    const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));gl.useProgram(p);
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    const U={};U._p=p;U._a=a;U._b=b;for(const n of ['uRes','uC','uTilt','uLg','uSz','uTh','uSeal','uPuff','uOp','uWh','uFrost','uShine','uFm','uIr','uLv','uT','uLon','uPr','uLq','uA','uN','uP','uK','uW','uF','uBgM','uYaw','uQ','uL','uMt','uMr','uOne'])U[n]=gl.getUniformLocation(p,n);return U;}
  const U=prog();
   
  const FS_N=512,FP=(()=>{const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;};
    const mk=(vs,fs)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p;};
    const p=mk('attribute vec3 a;uniform vec2 uTilt;uniform float uPs;varying float vz;void main(){vz=a.z;gl_Position=vec4((a.xy-uTilt*a.z)*2.-1.,0.,1.);gl_PointSize=uPs;}','precision highp float;uniform float uR;varying float vz;void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);if(r>1.)discard;float hz=sqrt(1.-r)*uR;gl_FragColor=vec4(vz+hz+1.,hz-vz+1.,1.,1.);}');
    const bl=mk('attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}','precision highp float;uniform sampler2D uS;uniform vec2 uD;void main(){vec2 u=gl_FragCoord.xy/'+FS_N+'.;vec2 z=vec2(0.);float w=0.,W=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/13.);vec4 t=texture2D(uS,u+uD*float(i));z+=t.rg*g*t.b;w+=g*t.b;W+=g;}gl_FragColor=vec4(w>1e-4?z/w:vec2(0.),w/W,1.);}');
     let itf=gl.RGBA,type=gl.UNSIGNED_BYTE,MAX=0,fine=false;
    if(GL2){MAX=gl.MAX;if(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')){itf=gl.RGBA16F;type=gl.HALF_FLOAT;fine=true;}}
    else{const mm=gl.getExtension('EXT_blend_minmax');if(mm)MAX=mm.MAX_EXT;const hf=gl.getExtension('OES_texture_half_float');if(hf&&gl.getExtension('EXT_color_buffer_half_float')&&gl.getExtension('OES_texture_half_float_linear')){type=hf.HALF_FLOAT_OES;fine=true;}}
    const tg=()=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,itf,FS_N,FS_N,0,gl.RGBA,type,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{t,fb,ok};};
    let A=tg(),B=tg();if(!A.ok){itf=gl.RGBA;type=gl.UNSIGNED_BYTE;fine=false;A=tg();B=tg();}
    const ul=(q,n)=>gl.getUniformLocation(q,n);return{p,bl,A,B,MAX,fine,buf:gl.createBuffer(),uT:ul(p,'uTilt'),uPs:ul(p,'uPs'),uR:ul(p,'uR'),uS:ul(bl,'uS'),uD:ul(bl,'uD')};})();
  const FLUID_FINE=FP.fine&&!!FP.MAX;
  function drawFluid(){const n=FL.n;gl.bindFramebuffer(gl.FRAMEBUFFER,FP.A.fb);gl.viewport(0,0,FS_N,FS_N);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    if(n&&FP.MAX){const R=FL.s*1.35;gl.useProgram(FP.p);gl.bindBuffer(gl.ARRAY_BUFFER,FP.buf);gl.bufferData(gl.ARRAY_BUFFER,FL.x.subarray(0,n*3),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.uniform2f(FP.uT,ST.tilt[0],ST.tilt[1]);gl.uniform1f(FP.uPs,R*2*FS_N);gl.uniform1f(FP.uR,R);
      gl.enable(gl.BLEND);gl.blendEquation(FP.MAX);gl.blendFunc(gl.ONE,gl.ONE);gl.drawArrays(gl.POINTS,0,n);gl.blendEquation(gl.FUNC_ADD);gl.disable(gl.BLEND);
      gl.useProgram(FP.bl);gl.bindBuffer(gl.ARRAY_BUFFER,U._b);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.activeTexture(gl.TEXTURE5);gl.uniform1i(FP.uS,5);const st=1.8/FS_N;
      for(let k=0;k<4;k++){const src=k%2?FP.B:FP.A,dst=k%2?FP.A:FP.B;gl.bindFramebuffer(gl.FRAMEBUFFER,dst.fb);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform2f(FP.uD,k%2?0:st,k%2?st:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(U._p);gl.bindBuffer(gl.ARRAY_BUFFER,U._b);gl.enableVertexAttribArray(U._a);gl.vertexAttribPointer(U._a,2,gl.FLOAT,false,0,0);}
  for(const k of ['tA','tN','tP','tQ','tL'])BAG[k]=gl.createTexture();const tK=gl.createTexture(),tW=gl.createTexture();
   
  const KS=512,kc=mkc(KS,KS),kx=kc.getContext('2d');
  const ST={x:0,y:0,vx:0,vy:0,ax:0,ay:0,th:0,om:0,tilt:[0,0],tt:[0,0],drag:null,home:[0,0],sz:500,ge:[0,3],phi:Math.PI/2,dphi:0,lv:0,wave:new Float32Array(32),wv:new Float32Array(32),t:0};
  const ITEMS=[];const GRAV=3.2,IMODES=['den','float','roll','drift'];
  function addItem(img,r,src){ src=src||{};for(let k=0;k<60;k++){const x=.2+Math.random()*.6,y=.2+Math.random()*.6;if(sdAt(x,y)-CF.seal>r*.9){ITEMS.push(Object.assign({img,x,y,vx:0,vy:0,a:Math.random()*6.28,w:0,r0:r,den:.75+Math.random()*.6,z:Math.random()},src));return;}}
    ITEMS.push(Object.assign({img,x:.5,y:.5,vx:0,vy:0,a:0,w:0,r0:r,den:1,z:Math.random()},src));}
  function bead(col){const c=mkc(64,64),x=c.getContext('2d');const g=x.createRadialGradient(24,22,3,32,32,30);g.addColorStop(0,'#fff');g.addColorStop(.35,col);g.addColorStop(1,col);x.fillStyle=g;x.beginPath();x.arc(32,32,29,0,7);x.fill();x.globalAlpha=.25;x.strokeStyle='#345';x.lineWidth=2;x.stroke();return c;}
   
  const FMAX=2600,FL={n:0,x:new Float32Array(FMAX*3),p:new Float32Array(FMAX*3),v:new Float32Array(FMAX*3),rho:new Float32Array(FMAX),rhn:new Float32Array(FMAX),s:.02,h:.045,pi:new Int32Array(90000),pj:new Int32Array(90000),np:0,head:null,next:new Int32Array(FMAX),proj:new Float32Array(FMAX*3)};
   
  function fluidReset(){if(!BAG.h)return;let vol=0,cells=[];for(let i=0;i<G*G;i++)if(BAG.h[i]>.02){vol+=BAG.h[i];cells.push(i);}vol*=HZ*CF.puff*1.7/(G*G);const lv=vol*CF.liq;if(!(lv>0)||!cells.length){FL.n=0;return;}
    let s=Math.cbrt(lv/1500);s=Math.max(.011,Math.min(.03,s));const n=Math.min(FMAX,Math.round(lv/(s*s*s)));FL.s=s;FL.h=s*2.2;const X=FL.x;
    for(let i=0;i<n;i++){const c=cells[Math.random()*cells.length|0],H=BAG.h[c]*HZ*CF.puff;X[3*i]=((c%G)+Math.random())/G;X[3*i+1]=((c/G|0)+Math.random())/G;X[3*i+2]=(Math.random()*1.7-.7)*H;}FL.v.fill(0);FL.n=n;}
  function fluidStep(dt,g){const n=FL.n;if(!n)return;const X=FL.x,V=FL.v,P=FL.p,h=FL.h,ih=1/h,j=CF.jel,TN=.4+2*Math.max(0,Math.min(1,CF.ten)); 
    for(let i=0;i<n;i++){V[3*i]+=g[0]*dt;V[3*i+1]+=g[1]*dt;V[3*i+2]+=g[2]*dt;}
     const cx=Math.ceil(ih)+2,cz=Math.ceil(.7*ih)+2,nc=cx*cx*cz;if(!FL.head||FL.head.length<nc)FL.head=new Int32Array(nc);const head=FL.head,next=FL.next;head.fill(-1,0,nc);
    const ci=new Int32Array(n);for(let i=0;i<n;i++){const a=Math.max(0,Math.min(cx-1,X[3*i]*ih|0)),b=Math.max(0,Math.min(cx-1,X[3*i+1]*ih|0)),c=Math.max(0,Math.min(cz-1,(X[3*i+2]+.35)*ih|0)),k=(c*cx+b)*cx+a;ci[i]=k;next[i]=head[k];head[k]=i;}
    let np=0;const PI=FL.pi,PJ=FL.pj,h2=h*h,mxp=PI.length;for(let i=0;i<n;i++){const k=ci[i],a=k%cx,b=(k/cx|0)%cx,c=k/(cx*cx)|0;for(let dc=-1;dc<=1;dc++){const C=c+dc;if(C<0||C>=cz)continue;for(let db=-1;db<=1;db++){const B=b+db;if(B<0||B>=cx)continue;for(let da=-1;da<=1;da++){const A=a+da;if(A<0||A>=cx)continue;
      for(let q=head[(C*cx+B)*cx+A];q>=0;q=next[q]){if(q<=i)continue;const dx=X[3*q]-X[3*i],dy=X[3*q+1]-X[3*i+1],dz=X[3*q+2]-X[3*i+2];if(dx*dx+dy*dy+dz*dz<h2&&np<mxp){PI[np]=i;PJ[np]=q;np++;}}}}}}
     const sg=1.5+38*j,be=.4+3*j;for(let k=0;k<np;k++){const a=PI[k]*3,b=PJ[k]*3;let dx=X[b]-X[a],dy=X[b+1]-X[a+1],dz=X[b+2]-X[a+2];const r=Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-9;dx/=r;dy/=r;dz/=r;const u=(V[a]-V[b])*dx+(V[a+1]-V[b+1])*dy+(V[a+2]-V[b+2])*dz;if(u>0){let I=dt*(1-r*ih)*(sg*u+be*u*u)*.5;if(I>u*.5)I=u*.5;V[a]-=I*dx;V[a+1]-=I*dy;V[a+2]-=I*dz;V[b]+=I*dx;V[b+1]+=I*dy;V[b+2]+=I*dz;}}
    for(let i=0;i<n*3;i++){P[i]=X[i];X[i]+=V[i]*dt;}
     const rho=FL.rho,rhn=FL.rhn;rho.fill(0,0,n);rhn.fill(0,0,n);for(let k=0;k<np;k++){const a=PI[k]*3,b=PJ[k]*3,dx=X[b]-X[a],dy=X[b+1]-X[a+1],dz=X[b+2]-X[a+2],r=Math.sqrt(dx*dx+dy*dy+dz*dz);if(r>=h)continue;const q=1-r*ih,q2=q*q;rho[PI[k]]+=q2;rho[PJ[k]]+=q2;rhn[PI[k]]+=q2*q;rhn[PJ[k]]+=q2*q;}
    const K=46,KN=70,R0=3.4,d2=dt*dt;for(let k=0;k<np;k++){const i=PI[k],jj=PJ[k],a=i*3,b=jj*3;let dx=X[b]-X[a],dy=X[b+1]-X[a+1],dz=X[b+2]-X[a+2];const r=Math.sqrt(dx*dx+dy*dy+dz*dz);if(r>=h||r<1e-7)continue;const q=1-r*ih;let D=d2*(K*(rho[i]+rho[jj]-2*R0)*q+KN*(rhn[i]+rhn[jj])*q*q)*.25; if(D<0)D*=2.2*TN;if(D>h*.25)D=h*.25;else if(D<-h*(.12+.1*TN))D=-h*(.12+.1*TN);D/=r;X[a]-=dx*D;X[a+1]-=dy*D;X[a+2]-=dz*D;X[b]+=dx*D;X[b+1]+=dy*D;X[b+2]+=dz*D;}
     {let cx0=0,cy0=0,cz0=0,cn=0;for(let i=0;i<n;i++)if(rho[i]>R0*.7){cx0+=X[3*i];cy0+=X[3*i+1];cz0+=X[3*i+2];cn++;}if(cn>8){cx0/=cn;cy0/=cn;cz0/=cn;const lim=R0*.55,pull=d2*GRAV*9*TN;for(let i=0;i<n;i++){if(rho[i]>=lim)continue;const a=i*3,dx=cx0-X[a],dy=cy0-X[a+1],dz=cz0-X[a+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-6,f=pull*(1-rho[i]/lim)/l;X[a]+=dx*f;X[a+1]+=dy*f;X[a+2]+=dz*f;}}}
     const w=CF.seal+.006,e=.004,pz=HZ*CF.puff,rad=FL.s*.3;for(let i=0;i<n;i++){const a=i*3;let x=X[a],y=X[a+1];const m=sdAt(x,y)-w;if(m<0){let nx=sdAt(x+e,y)-sdAt(x-e,y),ny=sdAt(x,y+e)-sdAt(x,y-e);const nl=Math.hypot(nx,ny)||1;x-=nx/nl*m;y-=ny/nl*m;X[a]=x;X[a+1]=y;}
      const H=hAt(x,y)*pz,zf=Math.max(0,H-rad),zb=-Math.max(0,H*.7-rad);if(X[a+2]>zf)X[a+2]=zf;else if(X[a+2]<zb)X[a+2]=zb;}
    const vm=h*.45/dt,idt=1/dt;for(let i=0;i<n*3;i++){let v=(X[i]-P[i])*idt;V[i]=v>vm?vm:v<-vm?-vm:v;}}
  

  const IT=amItems({dim:2,time:()=>ST.t,mode:o=>IMODES.includes(CF.im)?CF.im:'den', radius:o=>o.r0*CF.isz,visc:()=>CF.jel,reach:(A,B)=>(A.r0+B.r0)*CF.isz,
    fluid(o,r,dt){const n=FL.n,X=FL.x,rr=r*1.5,r2=rr*rr,ri=r*.8;let cnt=0,fx=0,fy=0;
      for(let i=0;i<n;i++){const dx=X[3*i]-o.x,dy=X[3*i+1]-o.y,d2=dx*dx+dy*dy;if(d2>r2)continue;cnt++;const dz=X[3*i+2],d3=Math.sqrt(d2+dz*dz);if(d3<ri&&d3>1e-5){const pu=(ri-d3)/d3*.5;X[3*i]+=dx*pu;X[3*i+1]+=dy*pu;X[3*i+2]+=dz*pu;fx-=dx*pu;fy-=dy*pu;}}
      const T=Math.min(2*r,hAt(o.x,o.y)*HZ*CF.puff*1.7),need=Math.max(3,.5*Math.PI*r2*T/(FL.s*FL.s*FL.s)),sub=Math.min(1,cnt/need),mr=Math.min(.5,Math.pow(FL.s/r,3)*.3)/dt;return{sub,kx:fx*mr,ky:fy*mr};},
     wall(o,r){const w=CF.seal,e=.004,m=sdAt(o.x,o.y)-w-r*.75;if(!(m<0))return null;let nx=sdAt(o.x+e,o.y)-sdAt(o.x-e,o.y),ny=sdAt(o.x,o.y+e)-sdAt(o.x,o.y-e);const nl=Math.hypot(nx,ny)||1;return{m,nx:nx/nl,ny:ny/nl};}});
  function step(dt){const S=ST;S.t+=dt;
     const tx=S.drag?S.drag.x:S.home[0],ty=S.drag?S.drag.y:S.home[1],k=S.drag?220:40,cd=S.drag?22:9;const ax=k*(tx-S.x)-cd*S.vx,ay=k*(ty-S.y)-cd*S.vy;S.vx+=ax*dt;S.vy+=ay*dt;S.x+=S.vx*dt;S.y+=S.vy*dt;S.ax+=(ax-S.ax)*Math.min(1,dt*30);S.ay+=(ay-S.ay)*Math.min(1,dt*30);
    const aX=S.ax/S.sz+EXT[0],aY=S.ay/S.sz+EXT[1];if(EXT[0]||EXT[1]){const kd=Math.exp(-dt*6);EXT[0]=Math.abs(EXT[0])<1e-4?0:EXT[0]*kd;EXT[1]=Math.abs(EXT[1])<1e-4?0:EXT[1]*kd;} S.om+=(-38*S.th-4.2*S.om-aX*2.6)*dt;S.th+=S.om*dt;S.th=Math.max(-1.2,Math.min(1.2,S.th));if(EMB){S.th=0;S.om=0;} 
    for(let i=0;i<2;i++)S.tilt[i]+=(S.tt[i]-S.tilt[i])*Math.min(1,dt*9);
     let gx=-aX+Math.sin(S.tilt[0])*GRAV*1.1,gy=GRAV*Math.cos(S.tilt[1]*.8)-aY;const c=Math.cos(S.th),s=Math.sin(S.th);S.ge=[c*gx+s*gy,-s*gx+c*gy];
     const j=CF.jel;fluidStep(dt,[S.ge[0],S.ge[1],Math.sin(S.tilt[1])*GRAV*.5]);
     IT.step(ITEMS,dt,S.ge);}
   
  const itemImg=o=>{const L=o.art&&o.art.layers.length===1?o.art.layers[0]:null;return L&&L.frames&&L.frames.length>1&&typeof amArtFrameIdx==='function'?L.frames[amArtFrameIdx(L,ST.t*1000)].img:o.img;};
  function drawItems(){kx.clearRect(0,0,KS,KS);const L=[...ITEMS].sort((a,b)=>a.z-b.z);for(const o of L){const r=o.r0*CF.isz*KS,im=itemImg(o),s=2.2*r/Math.max(im.width,im.height);kx.save();kx.translate(o.x*KS,o.y*KS);kx.rotate(o.a);kx.shadowColor='rgba(40,60,90,.28)';kx.shadowBlur=r*.35;kx.shadowOffsetY=r*.12;kx.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);kx.restore();}
    gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,tK);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,kc);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
   
  let DPR=1;function fit(){if(EMB){ DPR=1;const s=Math.max(16,Math.min(2048,Math.round(EMB.size*QL.scale)));if(cv.width!==s||cv.height!==s){cv.width=s;cv.height=s;}gl.viewport(0,0,s,s);ST.sz=s*(BAG.box||.9)/.9;ST.home=[s/2,s/2];ST.x=s/2;ST.y=s/2;return;}const d0=DPR;DPR=Math.min(2,window.devicePixelRatio||1)*QL.scale ;const w=cv.clientWidth,h=cv.clientHeight;cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);gl.viewport(0,0,cv.width,cv.height);const pan=opt.pad?+opt.pad()||0:0; ST.sz=Math.min(w-pan,h)*.98*DPR;ST.home=[(w-pan)/2*DPR,h/2*DPR];if(!ST.x){ST.x=ST.home[0];ST.y=ST.home[1];}else if(QL.rs&&d0>0&&d0!==DPR){ ST.x*=DPR/d0;ST.y*=DPR/d0;}QL.rs=0;QL.wake=performance.now()+400;}
  let BGM=0; 
  const QL={scale:1,step:1,onePass:true,fc:0,acc:0,hold:false,lazy:false,wake:0,skip:0,rs:0,sub:0};let IDLE=()=>false;  
  function render(){const S=ST;drawFluid();drawItems();const wb=new Uint8Array(32*4);for(let i=0;i<32;i++){wb[i*4]=Math.max(0,Math.min(255,Math.round((S.wave[i]/.4+.5)*255)));wb[i*4+3]=255;}gl.activeTexture(gl.TEXTURE4);tex(tW,wb,32,1);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,BAG.tA);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,BAG.tN);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,BAG.tP);
    gl.uniform1i(U.uA,0);gl.uniform1i(U.uN,1);gl.uniform1i(U.uP,2);gl.uniform1i(U.uK,3);gl.uniform1i(U.uW,4);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,FP.A.t);gl.uniform1i(U.uF,5);gl.uniform2f(U.uRes,cv.width,cv.height);gl.uniform2f(U.uC,EMB?cv.width/2:S.x,EMB?cv.height/2:S.y);gl.uniform1f(U.uSz,EMB?cv.width:S.sz*.9/(BAG.box||.9));gl.uniform1f(U.uTh,S.th);gl.uniform2f(U.uTilt,S.tilt[0],S.tilt[1]);
    gl.uniform2f(U.uLg,S.lg?S.lg[0]:0,S.lg?S.lg[1]:1);gl.uniform1f(U.uLv,S.lv);gl.uniform1f(U.uLon,CF.liq>0?1:0);gl.uniform1f(U.uSeal,CF.seal);gl.uniform1f(U.uPuff,CF.puff);gl.uniform1f(U.uOp,CF.op);gl.uniform1f(U.uWh,CF.wh);gl.uniform1f(U.uFrost,CF.frost);gl.uniform1f(U.uShine,CF.shine);gl.uniform1f(U.uFm,Math.max(0,amFilm.matId(CF.fmat)));gl.uniform4fv(U.uIr,amFilm.irOf(amFilm.fromCandy(CF)));gl.uniform1f(U.uT,S.t);gl.uniform4f(U.uPr,...BAG.rect);gl.uniform4f(U.uLq,...CF.lc,CF.la);gl.uniform1f(U.uMt,CF.lm==='metal'?1:0);gl.uniform1f(U.uMr,CF.lr);gl.uniform1f(U.uBgM,BGM);gl.uniform1f(U.uYaw,S.tilt[0]+S.yaw);gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,BAG.tQ);gl.uniform1i(U.uQ,6);gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,BAG.tL);gl.uniform1i(U.uL,7);
    if(EMB&&QL.onePass){ gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.uniform1f(U.uBgM,1);gl.uniform1f(U.uOne,1);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.uniform1f(U.uOne,0);return;}
    if(EMB){ embFbo();for(const [m,o] of [[1,EB.a],[2,EB.b]]){gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.uniform1f(U.uBgM,m);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(PE.p);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,EB.b.t);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,EB.a.t);gl.uniform1i(PE.uB,0);gl.uniform1i(PE.uW,1);gl.uniform2f(PE.uR,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.useProgram(U._p);return;}
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
  let EB=null,PE=null;
  function embFbo(){if(!PE){const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D uB,uW;uniform vec2 uR;void main(){vec2 u=gl_FragCoord.xy/uR;vec3 b=texture2D(uB,u).rgb,w=texture2D(uW,u).rgb;vec3 d=w-b;float a=clamp(1.-max(d.r,max(d.g,d.b)),0.,1.);gl_FragColor=vec4(min(b,vec3(a)),a);}'));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));PE={p,uB:gl.getUniformLocation(p,'uB'),uW:gl.getUniformLocation(p,'uW'),uR:gl.getUniformLocation(p,'uR')};}
    if(EB&&EB.w===cv.width&&EB.h===cv.height)return;if(EB)for(const o of [EB.a,EB.b]){gl.deleteFramebuffer(o.f);gl.deleteTexture(o.t);}
    const mk=()=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cv.width,cv.height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{f,t};};
    EB={a:mk(),b:mk(),w:cv.width,h:cv.height};gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,BAG.tA);}
  let last=0,AUTO=null,lastY=0;const dt0=t=>{const d=Math.min(.05,(t-lastY)/1000||0);lastY=t;return d;};function loop(t){if(DEAD)return;RAF=requestAnimationFrame(loop);if(ST.manual)return;if(AUTO)autoMove((t-AUTO.t0)/1000);else if(SPIN)setYaw(ST.yaw+dt0(t)*.9,1);else if(Math.abs(VYAW)>.05){const d=dt0(t);setYaw(ST.yaw+VYAW*d);VYAW*=Math.pow(.12,d);}else if(YAWT!=null){const d=YAWT-ST.yaw;if(Math.abs(d)<.01){setYaw(YAWT);YAWT=null;}else setYaw(ST.yaw+d*(1-Math.exp(-dt0(t)*7)),1);}else dt0(t);let dt=Math.min(.05,(t-last)/1000||.016);last=t;
    if(QL.hold)return; 
    if(QL.step>1){ QL.acc+=dt;if(++QL.fc%QL.step)return;dt=Math.min(.2,QL.acc);QL.acc=0;}
     
    if(QL.lazy&&t>QL.wake&&!PTS.size&&!AUTO&&!SPIN&&YAWT==null&&!(Math.abs(VYAW)>.05)&&BAG.sd&&IDLE()){QL.skip++;return;}
     
    let n=Math.max(1,Math.round(dt/.006));const hs=dt/n;if(QL.sub>0&&n>QL.sub)n=QL.sub;for(let i=0;i<n;i++)step(hs);render();}
   
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*DPR,(e.clientY-r.top)*DPR];};let grab=null;
   
  const PTS=new Map();let rot=null;const avgX=()=>{let s=0;for(const v of PTS.values())s+=v[0];return s/Math.max(1,PTS.size);};
  const LIS=(...a)=>{if(!EMB)cv.addEventListener(...a);}; 
   
  const GS={shake:true,turn:true,flip:true,tilt:true};
  LIS('contextmenu',e=>e.preventDefault());
   
  function onBag(x,y){if(!BAG.sd)return true;const S=ST,sz=S.sz*.9/(BAG.box||.9);let qx=(x-S.x)/sz,qy=(y-S.y)/sz;const c=Math.cos(S.th),s=Math.sin(S.th);[qx,qy]=[c*qx+s*qy,-s*qx+c*qy];qy/=Math.cos(S.tilt[1]);const cy=Math.cos(S.tilt[0]+S.yaw);
    if(Math.abs(cy)<.18)return Math.abs(qx)<.12&&Math.abs(qy)<.5;const px=qx/cy+.5,py=qy+.5;return px>0&&py>0&&px<1&&py<1&&sdAt(px,py)>-.02;}
  

  function bagZone(x,y){if(!BAG.sd)return 1;const S=ST,sz=S.sz*.9/(BAG.box||.9);let qx=(x-S.x)/sz,qy=(y-S.y)/sz;const c=Math.cos(S.th),s=Math.sin(S.th);[qx,qy]=[c*qx+s*qy,-s*qx+c*qy];qy/=Math.cos(S.tilt[1]);const cy=Math.cos(S.tilt[0]+S.yaw);
    if(Math.abs(cy)<.18)return Math.abs(qx)<.12&&Math.abs(qy)<.5?2:0;const px=qx/cy+.5,py=qy+.5;if(!(px>0&&py>0&&px<1&&py<1))return 0;const d=sdAt(px,py);return d>-.02?(d<Math.max(.024,CF.seal+.014)?2:1):0;}
   let TAP0=null,VYAW=0;
  function flip(){VYAW=0;YAWT=(YAWT!=null?YAWT:ST.yaw)+Math.PI;}
  LIS('pointerdown',e=>{const [x,y]=pt(e);PTS.set(e.pointerId,[x,y]);cv.setPointerCapture(e.pointerId);cv.classList.add('drag');YAWT=null;
    VYAW=0;e.__d0=[x,y];DOWN={x,y,t:performance.now()};
    QL.wake=performance.now()+1500;const zn=bagZone(x,y); 
    if(PTS.size>=2||e.shiftKey||e.button===2||zn===0||(zn===2&&GS.turn)){grab=null;ST.drag=null;rot=GS.turn?{x:avgX(),y0:ST.yaw,lx:avgX(),lt:e.timeStamp,v:0}:null;return;}
    if(!GS.shake)return;grab=[x-ST.x,y-ST.y];ST.drag={x:ST.x,y:ST.y};});
  let LOCK=false,DOWN=null;
  LIS('pointermove',e=>{const [x,y]=pt(e);if(PTS.has(e.pointerId))PTS.set(e.pointerId,[x,y]);
    if(rot){const ax=avgX(),now=e.timeStamp,k=Math.PI/Math.max(200,ST.sz*.7);setYaw(rot.y0+(ax-rot.x)*k);const dt=(now-rot.lt)/1000;if(dt>0){rot.v=rot.v*.6+((ax-rot.lx)*k/dt)*.4;rot.lx=ax;rot.lt=now;}return;}
    if(!grab&&!rot&&e.pointerType==='mouse'){const c=GS.turn&&bagZone(x,y)===2?'ew-resize':'';if(cv.style.cursor!==c)cv.style.cursor=c;} 
    if(grab){ST.drag={x:x-grab[0],y:y-grab[1]};}else if(!LOCK&&!GYRO&&GS.tilt&&e.pointerType==='mouse'){ST.tt=[Math.max(-1,Math.min(1,(x-ST.home[0])/(cv.width*.5)))*.5,Math.max(-1,Math.min(1,(y-ST.home[1])/(cv.height*.5)))*.38];}});
  const up=e=>{if(e.pointerType==='touch'&&GS.tilt)gyroAsk();QL.wake=performance.now()+1500;
     if(DOWN&&PTS.size===1){const [x,y]=pt(e),now=performance.now();if(Math.hypot(x-DOWN.x,y-DOWN.y)<12*DPR&&now-DOWN.t<350){if(TAP0&&now-TAP0.t<320&&Math.hypot(x-TAP0.x,y-TAP0.y)<40*DPR){TAP0=null;if(GS.flip)flip();}else TAP0={x,y,t:now};}else TAP0=null;}
     if(rot&&PTS.size===1&&e.timeStamp-rot.lt<250)VYAW=Math.max(-12,Math.min(12,rot.v));
    PTS.delete(e.pointerId);if(!PTS.size){grab=null;rot=null;DOWN=null;ST.drag=null;cv.classList.remove('drag');}else if(rot&&GS.turn)rot={x:avgX(),y0:ST.yaw,lx:avgX(),lt:e.timeStamp,v:0};};
  LIS('pointerup',up);LIS('pointercancel',up);LIS('pointerleave',()=>{if(!grab&&!LOCK&&!GYRO)ST.tt=[0,0];});
   
  let GYRO=false,GASK=false,B0=null;
  function gyroOn(){const fn=e=>{if(e.gamma==null||e.beta==null)return;if(B0==null)B0=e.beta;if(!GS.tilt)return;GYRO=true;if(LOCK)return;const cl=v=>Math.max(-1,Math.min(1,v));ST.tt=[cl(e.gamma/35)*.5,cl((e.beta-B0)/35)*.38];};addEventListener('deviceorientation',fn);OFF.push(()=>removeEventListener('deviceorientation',fn));}
  function gyroAsk(){if(GASK)return;GASK=true;const D=window.DeviceOrientationEvent;if(!D)return;if(typeof D.requestPermission==='function')D.requestPermission().then(r=>{if(r==='granted')gyroOn();}).catch(()=>{});else gyroOn();}
  let SRC0=null,MSRC=null,CROP=[0,0,1,1]; 
  async function setImage(im){SRC0=im; {const k=Math.min(1,1400/Math.max(im.width,im.height)),w=Math.round(im.width*k),h=Math.round(im.height*k),c=mkc(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);let mc=null,d;
      if(MSRC){mc=mkc(w,h);const mx=mc.getContext('2d',{willReadFrequently:true}),r=MSRC.rect||[0,0,1,1];mx.drawImage(MSRC.im,r[0]*w,r[1]*h,(r[2]-r[0])*w,(r[3]-r[1])*h);const md=mx.getImageData(0,0,w,h),a=md.data;let tr=0;for(let i=3;i<a.length;i+=4)if(a[i]<250)tr++;const al=MSRC.mode?MSRC.mode==='alpha':tr>w*h*.01;let any=0;for(let i=0;i<a.length;i+=4){let v=al?a[i+3]:(a[i]*.3+a[i+1]*.59+a[i+2]*.11<128?255:0);if(MSRC.inv)v=255-v;a[i]=a[i+1]=a[i+2]=255;a[i+3]=v;if(v>127)any++;}if(any>8){mx.putImageData(md,0,0);d=a;}else mc=null;}
      if(!mc)d=x.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++)if(d[(Y*w+X)*4+3]>30){if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;}
      if(x1<0){x0=0;y0=0;x1=w-1;y1=h-1;}const o=mkc(x1-x0+1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);im=o;CROP=[x0/w,y0/h,(x1+1)/w,(y1+1)/h];if(mc){const ms=mkc(x1-x0+1,y1-y0+1);ms.getContext('2d').drawImage(mc,-x0,-y0);BAG.mshape=ms;}else BAG.mshape=null;}BAG.img=im;buildPrint();buildBag();if(EMB)fit();}
  if(!EMB){addEventListener('resize',fit);OFF.push(()=>removeEventListener('resize',fit));}
   
  ST.yaw=0;let SPIN=false,YAWT=null,BACKIMG=null;
   
  function setYaw(v){ST.yaw=v;opt.onYaw&&opt.onYaw(Math.round(((v*180/Math.PI)%360+540)%360-180));}
   
  function drawLabel(x,W,H){const t=(CF.txt||'').replace(/\s+$/,'');if(!t)return;const L=t.split('\n'),fs=Math.max(8,CF.tsz*Math.min(W,H)*1.6),lh=fs*1.12;
    x.save();x.font=`900 ${fs}px "Arial Rounded MT Bold","PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`;x.textAlign='center';x.textBaseline='middle';
    const w=Math.max(...L.map(l=>x.measureText(l).width)),th=lh*L.length,cx=CF.tx*W,cy=CF.ty*H;
    if(CF.tb!=='none'){const px=fs*.38,py=fs*.22,r=fs*.42,X=cx-w/2-px,Y=cy-th/2-py,BW=w+px*2,BH=th+py*2;x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+BW,Y,X+BW,Y+BH,r);x.arcTo(X+BW,Y+BH,X,Y+BH,r);x.arcTo(X,Y+BH,X,Y,r);x.arcTo(X,Y,X+BW,Y,r);x.closePath();
      x.fillStyle=CF.tb==='white'?'#ffffff':CF.tbc;x.fill();x.lineWidth=Math.max(1,fs*.06);x.strokeStyle='rgba(0,0,0,.12)';x.stroke();}
    L.forEach((l,i)=>{const y=cy-th/2+lh*(i+.5);if(CF.tb==='none'){x.lineJoin='round';x.lineWidth=fs*.22;x.strokeStyle='#fff';x.strokeText(l,cx,y);}x.fillStyle=CF.tc;x.fillText(l,cx,y);});x.restore();}
  

  const flipC=c=>{const o=mkc(c.width,c.height),x=o.getContext('2d');x.scale(-1,1);x.drawImage(c,-c.width,0);return o;};
  let SHAPE_K='';
  function buildPrint(o){const im=BAG.img;if(!im)return;const W=im.width,H=im.height;
    const vb=mkc(W,H),vx=vb.getContext('2d');
    if(CF.back==='same'){vx.save();vx.scale(-1,1);vx.drawImage(im,-W,0);vx.restore();}
    else if(CF.back==='upload'&&BACKIMG){const k=Math.min(W/BACKIMG.width,H/BACKIMG.height),w=BACKIMG.width*k,h=BACKIMG.height*k;vx.drawImage(BACKIMG,(W-w)/2,(H-h)/2,w,h);}
    const lf=mkc(W,H),lv=mkc(W,H);if(CF.tside!=='back')drawLabel(lf.getContext('2d'),W,H);if(CF.tside!=='front')drawLabel(lv.getContext('2d'),W,H);const lb=flipC(lv);
    const L2=mkc(W*2,H),lx=L2.getContext('2d');lx.drawImage(lf,0,0);lx.drawImage(lb,W,0);
    gl.activeTexture(gl.TEXTURE2);tex(BAG.tP,im);gl.activeTexture(gl.TEXTURE6);tex(BAG.tQ,flipC(vb));gl.activeTexture(gl.TEXTURE7);tex(BAG.tL,L2);gl.activeTexture(gl.TEXTURE0);
    const k=(CF.txt||'').trim()?[CF.txt,CF.tside,CF.tx,CF.ty,CF.tsz,CF.tb].join('|'):'';if(k!==SHAPE_K){SHAPE_K=k;if(k){const sh=mkc(W,H),sx=sh.getContext('2d');sx.drawImage(im,0,0);sx.drawImage(lf,0,0);sx.drawImage(lb,0,0);BAG.shape=sh;}else BAG.shape=null;if(o&&o.bag)reshape();}}
  let RSH=0;function reshape(){clearTimeout(RSH);RSH=setTimeout(()=>buildBag(),250);}

   
   
  const saveBlob=amExport.saveBlob,stamp=amExport.stamp;
  function setLock(v){LOCK=!!v;opt.onLock&&opt.onLock(LOCK);}
   
  const AUTO_T=3;
  let AUTO_Y0=0;function autoMove(t){const w=t*6.2832/AUTO_T,S=ST;if(CF.rspin)setYaw(AUTO_Y0+w,1);S.drag={x:S.home[0]+Math.sin(w)*S.sz*.16,y:S.home[1]-S.sz*.03+Math.sin(w*2)*S.sz*.04};if(!LOCK)S.tt=[Math.sin(w+1)*.28,Math.cos(w)*.12];}
   
  function cropBox(){const s=Math.min(cv.width,cv.height,Math.round(ST.sz*1.25));const x=Math.max(0,Math.min(cv.width-s,Math.round(ST.home[0]-s/2))),y=Math.max(0,Math.min(cv.height-s,Math.round(ST.home[1]-s/2)));return[x,y,s,s];}
   
  function snapMatte(){const W=cv.width,H=cv.height;const rd=m=>{BGM=m;render();const d=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,d);return d;};const b=rd(1),w=rd(2);BGM=0;render();
   return amExport.matte(b,w,W,H,true);}
  const tick=()=>new Promise(r=>setTimeout(r,0));
   
   
  async function makeGif(o){const F=await makeFrames(o);return amExport.gif(F.frames,F.fps,xMsg);}
  async function makeFrames(o){o=o||{};AUTO_Y0=ST.yaw;const fps=o.fps||15,T=AUTO_T,side=o.size||320;const [cx,cy,cw,ch]=cropBox();const W=Math.min(side,cw),H=Math.round(W*ch/cw);
   const was=ST.manual;ST.manual=1;const sub=10,dt=1/fps/sub;let t=0;const run=n=>{for(let i=0;i<n;i++){autoMove(t);step(dt);t+=dt;}};
   xMsg('GIF：準備中…');for(let k=0;k<fps;k++){run(sub);if(k%5==0)await tick();}t=0;
   const sc=mkc(W,H),sx=sc.getContext('2d',{willReadFrequently:true});const frames=[];
   for(let k=0;k<fps*T;k++){run(sub);render();sx.drawImage(cv,cx,cy,cw,ch,0,0,W,H);frames.push(sx.getImageData(0,0,W,H));if(k%4==0){xMsg('GIF：錄製 '+(k+1)+'／'+fps*T);await tick();}}
   ST.drag=null;ST.manual=was;if(CF.rspin)setYaw(AUTO_Y0);if(!LOCK)ST.tt=[0,0];
   return{frames,fps,w:W,h:H};}
   
  async function recVideo(o){o=o||{};AUTO_Y0=ST.yaw;try{return await amExport.video({canvas:cv,crop:cropBox(),sec:o.sec||AUTO_T*2,start:()=>{AUTO={t0:performance.now()};},onSec:k=>xMsg('影片：錄製中，還有 '+k+' 秒')});}
   finally{AUTO=null;ST.drag=null;if(CF.rspin)setYaw(AUTO_Y0);if(!LOCK)ST.tt=[0,0];}}
   
  const artImg = a => a.layers.length === 1 ? a.layers[0].img : (() => { const c = mkc(a.w, a.h), x = c.getContext('2d'); for (const l of a.layers) if (!l.hid) { x.globalAlpha = l.op == null ? 1 : l.op; x.drawImage(l.img, l.x, l.y, l.w, l.h); } return c; })();
  const KEYS = Object.keys(CF), changed = () => { opt.onCfg && opt.onCfg(getCfg()); };
  const getCfg = () => JSON.parse(JSON.stringify(CF));
   
  function setCfg(c, quiet) { c = c || {}; const ch = k => k in c && JSON.stringify(c[k]) !== JSON.stringify(CF[k]), bag = ['simp', 'seal'].some(ch), fl = ch('liq'), prB = ['txt', 'tside', 'tx', 'ty', 'tsz', 'tb'].some(ch), pr = ['back', 'tc', 'tbc'].some(ch);
    for (const k of KEYS) if (k in c) CF[k] = k === 'lc' && typeof c.lc === 'string' ? amLiquid.hexRgb(c.lc) : c[k];
    if (typeof CF.fmat !== 'string' || !(CF.fmat in amFilm.MATS)) CF.fmat = '';  
    if (BAG.img) { if (prB) buildPrint({ bag: 1 }); else if (pr) buildPrint(); if (bag) buildBag(); else if (fl) fluidReset(); } if (!quiet) changed(); }
  let STARTED = false; const start = () => { if (!STARTED && !DEAD && !EMB) { STARTED = true; RAF = requestAnimationFrame(loop); } };
  async function setArt(a) { ART = a && a.layers && a.layers.length ? a : null; if (!ART) return; await setImage(artImg(ART)); start(); }
   
  let LQ = null; function setLiquid(l, keep) { LQ = amLiquid.norm(l); setCfg(amLiquid.toCandy(LQ, keep)); }
  const getLiquid = () => amLiquid.fromCandy(CF, LQ);
  

  function pack() { const url = im => { const c = mkc(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); return c.toDataURL('image/png'); }, seen = new Map(), arts = [], aix = new Map();
    const items = ITEMS.map(it => { const o = { x: it.x, y: it.y, r: it.r0, a: it.a, den: it.den, z: it.z };
      if (it.bead) o.bead = it.bead; else if (it.art) { if (!aix.has(it.art)) { aix.set(it.art, arts.length); arts.push(amArtPack(it.art)); } o.art = aix.get(it.art); }
      else { if (!seen.has(it.img)) seen.set(it.img, url(it.img)); o.u = seen.get(it.img); } return o; });
    return { v: 2, img: url(BAG.img), items, arts, cf: getCfg(), back: BACKIMG ? url(BACKIMG) : null, yaw: ST.yaw }; }
  async function load(E) { Object.assign(CF, E.cf); if (E.back) BACKIMG = await loadImg(E.back); if (E.yaw) setYaw(E.yaw); await setImage(await loadImg(E.img)); const cache = {}; ITEMS.length = 0;
    const arts = await Promise.all((E.arts || []).map(a => amArtUnpack(a))), beads = {};
    for (const it of E.items) { let im, src = {};
      if (it.bead) { im = beads[it.bead] || (beads[it.bead] = bead(it.bead)); src = { bead: it.bead }; } else if (it.art != null && arts[it.art]) { im = artImg(arts[it.art]); src = { art: arts[it.art] }; } else im = cache[it.u] || (cache[it.u] = await loadImg(it.u));
      ITEMS.push(Object.assign({ img: im, x: it.x, y: it.y, vx: 0, vy: 0, a: it.a, w: 0, r0: it.r, den: it.den, z: it.z }, src)); } fluidReset(); start(); changed(); }
  let LOST = false; const onLost = () => { LOST = true; if (!DEAD && typeof opt.onLost === 'function') opt.onLost(); }; cv.addEventListener('webglcontextlost', onLost); OFF.push(() => cv.removeEventListener('webglcontextlost', onLost));  
  function destroy() { DEAD = true; cancelAnimationFrame(RAF); clearTimeout(RSH); for (const f of OFF) f(); OFF.length = 0; const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); }
  fit(); if (opt.cfg) setCfg(opt.cfg, true); if (opt.art) setArt(opt.art);
  return { setArt, art: () => ART, setCfg, getCfg, setLiquid, getLiquid, destroy, pack, load,
    

    setMask: async (src, o) => { o = o || {}; MSRC = src ? { im: src.layers ? artImg(src) : src, rect: o.rect || null, inv: !!o.inv, mode: o.mode || '' } : null; if (SRC0) await setImage(SRC0); return !!BAG.mshape; },
    hasMask: () => !!BAG.mshape,
     
    embed: !!EMB, cv,
    frame: dt => { if (DEAD || !BAG.sd) return; let d = Math.min(.05, Math.max(0, +dt || .016)); if (QL.step > 1) {   QL.acc += d; if (++QL.fc % QL.step) return; d = Math.min(.2, QL.acc); QL.acc = 0; } const n = Math.max(1, Math.round(d / .006)); for (let i = 0; i < n; i++) step(d / n); render(); },
     
    step: dt => { if (DEAD || !BAG.sd) return; const d = Math.min(.05, Math.max(0, +dt || .016)), n = Math.max(1, Math.round(d / .006)); for (let i = 0; i < n; i++) step(d / n); }, draw: () => { if (!DEAD && BAG.sd) render(); },
     
    idle: IDLE = () => { if (DEAD || !BAG.sd) return true; const S = ST; if (S.drag || EXT[0] || EXT[1] || Math.abs(S.th) > 1e-4 || Math.abs(S.om) > 1e-3 || Math.hypot(S.vx, S.vy) > .05 || Math.hypot(S.x - S.home[0], S.y - S.home[1]) > .05 || Math.abs(S.tt[0] - S.tilt[0]) + Math.abs(S.tt[1] - S.tilt[1]) > 1e-4) return false;
      const V = FL.v, e = 2e-3; for (let i = 0, n = FL.n * 3; i < n; i++) if (V[i] > e || V[i] < -e) return false; for (const o of ITEMS) { if (Math.hypot(o.vx, o.vy) > e || Math.abs(o.w) > .01) return false; const L = o.art && o.art.layers.length === 1 ? o.art.layers[0] : null; if (L && L.frames && L.frames.length > 1) return false; } return true; },
    lost: () => LOST || gl.isContextLost(),
     
    quality: q => { if (q) { QL.wake = performance.now() + 400; if (q.hold != null) QL.hold = !!q.hold; if (q.lazy != null) QL.lazy = !!q.lazy; if (q.sub != null) QL.sub = Math.max(0, Math.min(8, Math.round(+q.sub) || 0)); if (q.scale > 0) { const s = Math.max(.25, Math.min(1, +q.scale)); if (s !== QL.scale) { QL.scale = s; QL.rs = 1; fit(); } } if (q.step > 0) QL.step = Math.max(1, Math.min(4, Math.round(q.step))); if (q.onePass != null) QL.onePass = !!q.onePass; } return { scale: QL.scale, step: QL.step, onePass: QL.onePass, hold: QL.hold, lazy: QL.lazy, skip: QL.skip, sub: QL.sub }; },
     
    gest: o => { if (o) { for (const k in GS) if (o[k] != null) GS[k] = !!o[k]; grab = null; rot = null; ST.drag = null; if (!GS.tilt && !LOCK) ST.tt = [0, 0]; if (!GS.turn && cv.style.cursor) cv.style.cursor = ''; QL.wake = performance.now() + 400; } return Object.assign({}, GS); },
    embedRect: () => { const r = BAG.rect, W = r[2] / Math.max(1e-6, CROP[2] - CROP[0]), H = r[3] / Math.max(1e-6, CROP[3] - CROP[1]), u0 = r[0] - CROP[0] * W, v0 = r[1] - CROP[1] * H; return [u0, v0, u0 + W, v0 + H]; },  
    embedUnder: () => !!BAG.mshape,
    push: (x, y) => { EXT[0] += +x || 0; EXT[1] += +y || 0; },  
    tap: (u, v, amt) => { EXT[0] += (u - .5) * 4 * (amt == null ? 1 : amt); EXT[1] -= 2 * (amt == null ? 1 : amt); },  
    addItem: (a, r) => addItem(artImg(a), r || .045, { art: a }), addBead: (col, r) => addItem(bead(col), r || .028, { bead: col }), clearItems: () => { ITEMS.length = 0; },
    setBack: a => { BACKIMG = a ? (a.layers ? artImg(a) : a) : null; if (BAG.img) buildPrint(); },
    setYaw: deg => { YAWT = null; setYaw(deg * Math.PI / 180); }, flip, setSpin: v => { SPIN = !!v; YAWT = null; }, setLock, locked: () => LOCK,
    exportMatte: snapMatte, exportPng: async () => { const c = snapMatte(); return c ? new Promise(o => c.toBlob(o, 'image/png')) : null; }, exportGif: makeGif, exportFrames: makeFrames, exportVideo: recVideo,
    fluidFine: FLUID_FINE,
    _: { ST, CF, ITEMS, FL, BAG, step, render, buildBag, fluidReset, buildPrint, setYaw, onBag, bagZone, fit } };
}
function amScWaterOn(SC,W){if(!SC)return;if(!W||W.off){SC.wat=W&&W.off?{off:1}:null; amScWEngKill(SC);return;}const tb=SC.V.tb;const Yw=Math.max(.02*tb.dh,Math.min(tb.dh,+W.Yw||0));
 SC.wat={Yw,fog:Math.max(0,Math.min(1,+W.fog||0)),tint:/^#[0-9a-f]{6}$/i.test(W.tint||'')?W.tint:'#3a7bd5',refl:W.refl!=null?+W.refl:.6,line:W.line!=null?+W.line:.85,light:W.light||[232,242,255],
   eng:W.eng||null,wall:W.wall||null,metal:!!(W.eng&&W.eng.liquid==='metal')};amScWEngSync(SC);}
function amScWaterNeed(SC){const W=SC&&SC.wat;if(!W)return false;if(W.off)return!!SC.V.C.water; if(SC.we&&SC.we.T)return true; const Cw=SC.V.C.water;return W.fog>0||!(Cw&&Math.abs(Cw.Yw-W.Yw)<1e-6&&SC.V.Ks[0]&&SC.V.Ks[0].waterT)||(Cw&&Cw.line!==W.line);}
function amScWaterStrip(x,pj,src,dw,dd,Yw,za,zb){if(!src)return;const cutF=za>1e-6,cutB=zb<dd-1e-6;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;
 if(cutF||cutB){const mid=pj([dw/2,Yw,(za+zb)/2]);const half=z=>{const p1=pj([0,Yw,z]),p2=pj([dw,Yw,z]);let dx=p2[0]-p1[0],dy=p2[1]-p1[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;let nx=-dy,ny=dx;if((mid[0]-p1[0])*nx+(mid[1]-p1[1])*ny<0){nx=-nx;ny=-ny;}const G=AM_SCW.big;
   x.beginPath();x.moveTo(p1[0]-dx*G,p1[1]-dy*G);x.lineTo(p2[0]+dx*G,p2[1]+dy*G);x.lineTo(p2[0]+dx*G+nx*G,p2[1]+dy*G+ny*G);x.lineTo(p1[0]-dx*G+nx*G,p1[1]-dy*G+ny*G);x.closePath();x.clip();};
  if(cutF)half(za);if(cutB)half(zb);}
  if(src.cv)x.drawImage(src.cv,src.r[0],src.r[1],src.r[2],src.r[3],0,0,x.canvas.width,x.canvas.height);else x.drawImage(src,0,0);x.restore();}
function amScWaterOut(SC,K,it,Yw){if(it.k==='floor')return false;if(it.k!=='wl')return true;const l=K.layers[it.i],tb=SC.V.tb;if(!l||!l.c)return false;const b=l.bb;if(!b||!(b[2]>=b[0]))return true;
 const top=tb.E-(b[1]-tb.hz)*(l.Z+tb.D)/tb.F;return top>Yw-1e-6;}
function amScWaterZ(SC,K,it){const C=SC.V.C,tb=SC.V.tb;let z=it.k==='wl'?(K.layers[it.i]||{}).Z:it.k==='ind'?C.Zc:it.k==='fx'?(C.Zfx||{})[it.b]:null;if(z==null||!isFinite(z))z=tb.dd;return Math.max(0,Math.min(tb.dd,z));}
function amScWaterSrc(SC,K,cam,W,useK){const C=SC.V.C,tb=SC.V.tb,dw=tb.dw,dd=tb.dd,Yw=W.Yw;const c=SC._wsrc&&SC._wsrc.width===C.W&&SC._wsrc.height===C.H?SC._wsrc:(SC._wsrc=rmCanvas(C.W,C.H));const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);
 const wq=[[0,Yw,0],[dw,Yw,0],[dw,Yw,dd],[0,Yw,dd]];
 if(useK&&K.waterT){const g=amGL(C.W,C.H);if(!g)return null;amGLCard(g,K.waterT,0,0,wq,tb,cam,C.px,C.W,C.H);q.drawImage(g.cv,0,0);return c;}
 if(cam.pos[1]<Yw)return null; const pj=P=>amV3Proj(cam,P);const f=pj([dw/2,Yw,0]),b=pj([dw/2,Yw,dd]);const g=q.createLinearGradient(f[0],f[1],b[0],b[1]);const L=W.light,cs=a=>`rgba(${L[0]},${L[1]},${L[2]},${(a*W.refl).toFixed(3)})`;g.addColorStop(0,cs(.1));g.addColorStop(1,cs(.55));
 q.fillStyle=g;q.beginPath();wq.forEach((w,k)=>{const p=pj(w);if(k)q.lineTo(p[0],p[1]);else q.moveTo(p[0],p[1]);});q.closePath();q.fill();return c;}
function amScWaterCompose(SC,x,K,cam){if(SC.wat&&SC.wat.off){amV3Compose(x,{...SC.V.C,water:null},{...K,waterT:null},SC.V.tb,cam);return null;} {const r=amScWEngScene(SC,x,K,cam);if(r)return r;}const V=SC.V,C=V.C,tb=V.tb,W=SC.wat,dw=tb.dw,dd=tb.dd,Yw=W.Yw,seq=C.seq||[],n=seq.length;const below=cam.pos[1]<Yw;
  const E=amScWEngSrc(SC,cam);
 const Cw={...C,water:{Yw,below,line:W.line,light:W.light}},Kw=E?{...K,waterT:null,reflT:null}:{...K,waterT:null};const Cw0=C.water;const useK=!!(Cw0&&Math.abs(Cw0.Yw-Yw)<1e-6&&K.waterT);
 const pj=P=>amV3Proj(cam,P),cp=cam.pos;const tmp=SC._wtmp&&SC._wtmp.width===C.W&&SC._wtmp.height===C.H?SC._wtmp:(SC._wtmp=rmCanvas(C.W,C.H));
 const sig=W.metal?AM_SCW.metal/dd:W.fog*AM_SCW.fogK/dd,col=W.tint,hard=!!C.px;const box=(zf,zb)=>{if(sig>0)amScWaterSlab(x,pj,cp,{dw,yb:0,Yw,zf,zb,sig,col},tmp,hard);};
 const src=E?{cv:E.cv,r:E.surf}:amScWaterSrc(SC,K,cam,W,useK);const strip=(za,zb)=>amScWaterStrip(x,pj,src,dw,dd,Yw,za,zb);
 const firstWl=seq.findIndex(it=>it.k==='wl');const seg=(from,to)=>amV3Compose(x,Cw,Kw,tb,cam,{from,to,th:firstWl>=from&&firstWl<to?1:0});
 amV3Compose(x,Cw,Kw,tb,cam,{pre:1,from:0,to:0});if(E)amScWEngPaint(x,E,'back');
  const f=seq.findIndex(it=>it.k==='floor');let s0=0,zPrev=dd,stripB=dd,st={box:0,strip:0,seg:1};
 if(f>=0){seg(0,f+1);st.seg++;s0=f+1;let zg=dd;for(let i=0;i<f;i++)zg=Math.min(zg,amScWaterZ(SC,K,seq[i]));zPrev=zg;if(zg<dd){box(zg,dd);st.box++;}}
 const merge=dd*AM_SCW.merge;
 for(let s=s0;s<n;s++){const it=seq[s];let z=Math.min(zPrev,amScWaterZ(SC,K,it));const cut=below||amScWaterOut(SC,K,it,Yw);
  if(zPrev-z>=merge||(cut&&stripB-z>=merge)){if(below&&cut&&stripB>z){strip(z,stripB);stripB=z;st.strip++;}if(zPrev-z>=merge){box(z,zPrev);st.box++;zPrev=z;}if(!below&&cut&&stripB>z){strip(z,stripB);stripB=z;st.strip++;}}
  seg(s,s+1);st.seg++;}
 if(below){if(stripB>0){strip(0,stripB);st.strip++;}if(zPrev>0){box(0,zPrev);st.box++;}}else{if(zPrev>0){box(0,zPrev);st.box++;}if(stripB>0){strip(0,stripB);st.strip++;}}
 amV3Compose(x,Cw,Kw,tb,cam,{post:1,from:n,to:n});if(E)amScWEngPaint(x,E,'front');st.eng=!!E;SC.wst=st;return st;}
function amScInTank(SC,X,Y){const V=SC&&SC.V;if(!V)return false;const c=SC.cam||V.cams[SC.i||0],tb=V.tb;const P=[];for(const x of [0,tb.dw])for(const y of [0,tb.dh])for(const z of [0,tb.dd]){const p=amV3Proj(c,[x,y,z]);P.push([p[0],p[1]]);}
 P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
 const h=lo.slice(0,-1).concat(up.slice(0,-1));for(let i=0;i<h.length;i++){const a=h[i],b=h[(i+1)%h.length];if(cr(a,b,[X,Y])<0)return false;}return h.length>2;}
function amShWdCode(){return String(AMSH.src||'').startsWith('hab:')?AMSH.src.slice(4):'';}
function amShWdInit(code){const has=amMatHasWater(code),T=has?null:amSurfGet(amMatDef('water'));const tv=k=>{const at=AM_MATF.at.water[k];if(at==='p')return amMatPv('water','calm',T.p,k);if(at==='e')return T.e&&T.e[k]!=null?T.e[k]:AM_MATF.def.water[k];if(at==='eng')return T.e&&T.e.eng&&T.e.eng[k]!=null?T.e.eng[k]:AM_MATF.def.water[k];return AM_MATF.def.water[k];};
 const v=k=>has?amMatVal(code,'water',k):tv(k);const D={on:has,grp:has?amSurfUse(code,'water'):amMatDef('water'),solo:has&&amMatSrc(code,'water').solo,own:{level:v('level'),dep:has?amMatVal(code,'water','dep'):null,deep:has?amMatVal(code,'water','deep'):'rise',caus:v('caus'),light:v('light'),lightK:v('lightK'),amb:v('amb'),ambK:v('ambK')},sh:{tint:v('tint'),liquid:v('liquid')},
  wall:{type:amMatVal(code,'wall','type'),solo:amMatSrc(code,'wall').solo,refl:amMatVal(code,'wall','refl'),tint:amMatVal(code,'wall','tint')}};AM_SHWD.sh.forEach(([k])=>{D.sh[k]=v(k);});AM_SHWE.eng.forEach(([k])=>{D.sh[k]=v(k);});return D;}
function amShWdSurf(D){const lv=D.own.level,dep=D.own.dep==null?lv:D.own.dep;if(!(dep>lv)||D.own.deep==='dig')return{surf:lv,top:false};return{surf:Math.min(dep,AM_MATF.top),top:dep>AM_MATF.top};}
function amShWdPreview(){const S=AMSH.sc;if(!S||!S.wd)return;const D=S.wd,SC=S.SC,tb=SC.V.tb,Cw=SC.V.C.water;
 if(!D.on){amScWaterOn(SC,Cw?{off:1}:null);if(Cw)SC.wat={off:1};return;}amScWaterOn(SC,{Yw:amShWdSurf(D).surf*tb.dh,fog:D.sh.fog,tint:D.sh.tint,refl:D.sh.refl,line:D.sh.line,light:Cw?Cw.light:null,eng:amShWdEng(D),wall:amShWdWall(D)});}
function amShWdEng(D){const o={caus:D.own.caus,light:D.own.light,lightK:D.own.lightK,amb:D.own.amb,ambK:D.own.ambK,liquid:D.sh.liquid==='metal'?'metal':'water'};AM_SHWE.eng.forEach(([k])=>{o[k]=D.sh[k];});return o;}
function amShWdWall(D){const code=amShWdCode(); const sv=amMatSrc(code,'wall');const w=!D.wall.solo&&sv.solo?amSurfEng(amMatGrp(code,'wall')):amMatTankWall(code);if(D.wall.type==='plain')return{wallMat:'plain'};if(w.wallMat==='plain')return{...w,wallMat:'glass',glass:+w.glass>0?w.glass:.8};return w;}
function amShWdKey(code){return'amShWd:'+code;}
function amShWdDraftPut(){const S=AMSH.sc,code=amShWdCode();if(!S||!S.wd||!code)return;try{localStorage.setItem(amShWdKey(code),JSON.stringify({v:1,base:amShWdSig(code),wd:S.wd}));}catch(e){}}
function amShWdDraftDrop(code){try{localStorage.removeItem(amShWdKey(code));}catch(e){}}
function amShWdSig(code){const hc=rmCfg().hab[code]||{};return JSON.stringify([hc.surf||null,hc.wat3||null,hc.wall3||null]);}
function amShWdDraftGet(code){try{const o=JSON.parse(localStorage.getItem(amShWdKey(code))||'null');if(o&&o.v===1&&o.wd&&o.wd.own&&o.wd.sh&&o.wd.wall&&o.base===amShWdSig(code))return o.wd;}catch(e){}return null;}
function amShWdMount(S){const code=amShWdCode();if(!code||!S)return;const d0=amShWdDraftGet(code),d=d0&&amShWdFix(d0,code);S.wd=d||amShWdInit(code);S.wdDraft=!!d;if(d)S.wdMsg='這是上次還沒套用的調整（只存在這個瀏覽器）；按「套用到棲息地」才寫進棲息地。';if(S.wd.on||d)amShWdPreview();if(typeof amShSvRender==='function')amShSvRender();}
function amShWdFix(d,code){const I=amShWdInit(code);for(const g of ['own','sh','wall'])for(const k in I[g])if(!(k in d[g]))d[g][k]=I[g][k];return d;}
function amShWdOpen(tab){const S=AMSH.sc;if(!S)return;if(AMSH.T||(AMSH.ly&&AMSH.ly.cur>=0)){amShLyStash();amShLyDraftPut();amShScFreezeCur();amShLyRender();}amShScPopHide();S.wdTab=tab||'water';if(!S.wd)S.wd=amShWdInit(amShWdCode());if(tab==='add'&&!S.wd.on){S.wd.on=true;S.wdTab='water';amShWdPreview();}amShWdBody();}
function amShWdBody(){const S=AMSH.sc,body=AMSH.el&&AMSH.el.querySelector('[data-amshbody]');if(!S||!body||!S.wd)return;AMSH.rows=null;const D=S.wd,code=amShWdCode(),tab=S.wdTab||'water';
 const rng=(g,k,n,a,b,s,v)=>`<label class="amsh-r row amsh-wdr"><span>${H(n)}</span><input type="range" data-amshwd="${g}|${k}" min="${a}" max="${b}" step="${s}" value="${v}"><span class="tiny amsh-wdv">${amSlFmt(+v,s)}</span></label>`;
 const grp=amSurfGet(D.grp),gN=grp?grp.n:'';const link=(solo,G,kind)=>solo?`<p class="tiny"><b>這個棲息地自己的</b>（從「${H(G?G.n:'')}」複製）<button type="button" class="g mini" data-amshwdb="unsolo|${kind}">回到共用</button></p>`:
  `<p class="tiny">${G&&G.builtin?`連到內建「${H(G.n)}」：下面共用的欄位改了，套用時會變成這個棲息地自己的（從「${H(G.n)}」複製）`:`連到「${H(G?G.n:'')}」：這組有 ${G?amSurfUsers(G).length:0} 個棲息地在用，共用的欄位改了會一起變`}<button type="button" class="g mini" data-amshwdb="solo|${kind}">只改這個棲息地</button></p>`;
 const tabs=`<div class="row amsh-wdtabs"><button type="button" class="${tab==='water'?'b':'g'} mini" data-amshwdb="tab|water">水</button><button type="button" class="${tab==='wall'?'b':'g'} mini" data-amshwdb="tab|wall">缸壁</button><button type="button" class="g mini" data-amshwdb="close">完成</button></div>`;
 let h='';if(tab==='water'){if(!D.on)h=`<p class="tiny">這個棲息地還沒有水。</p><button type="button" class="b mini" data-amshwdb="on">加水</button>`;else{const Y=amShWdSurf(D);
  h=`<div class="chrh">這個棲息地自己的</div>${rng('own','level','水位',.3,1,.01,D.own.level)}${rng('own','dep','水深',0,1.3,.01,D.own.dep==null?D.own.level:D.own.dep)}
  <label class="amsh-r row"><span>光系統</span><select data-amshwd="own|light" title="照在這個棲息地的光：和魚缸工具同一套（光束、光斑、光紋的方向與顏色）">${AM_SHLT.map(([k,n])=>`<option value="${k}"${(D.own.light||'day')===k?' selected':''}>${n}</option>`).join('')}</select></label>
  <label class="amsh-r row"><span>水面效果</span><select data-amshwd="own|amb" title="水面自己一直有的動態：和魚缸工具的「水面效果」同一套。無＝被碰到、晃動時才有波動">${AM_SHAMB.map(([k,n])=>`<option value="${k}"${(D.own.amb||'none')===k?' selected':''}>${n}</option>`).join('')}</select></label>
  ${AM_SHWE.own.map(r=>amShWdEngRow('own',r,D.own[r[0]])).join('')}
  <label class="amsh-r row"><span>比地面深時</span><select data-amshwd="own|deep"><option value="rise"${D.own.deep!=='dig'?' selected':''}>水面往上升</option><option value="dig"${D.own.deep==='dig'?' selected':''}>往下挖</option></select></label>
  <p class="tiny muted" data-amshwdtop>${Y.top?'<b>已經到缸頂</b>（水面最高到缸高的 98%）。':''}${D.own.deep==='dig'&&(D.own.dep||0)>D.own.level?'往下挖的坑之後才畫得出來（第 5 段）；現在只看得到水位。':''}</p>
  <div class="chrh">共用的</div>${link(D.solo,grp,'water')}${AM_SHWD.sh.map(([k,n,a,b,s])=>rng('sh',k,n,a,b,s,D.sh[k])).join('')}<label class="amsh-r row"><span>水色</span><input type="color" data-amshwd="sh|tint" value="${H(D.sh.tint)}"></label>
  <div class="chrh">水的動態（共用）</div><label class="amsh-r row"><span>液體種類</span><select data-amshwd="sh|liquid"><option value="water"${D.sh.liquid!=='metal'?' selected':''}>水</option><option value="metal"${D.sh.liquid==='metal'?' selected':''}>金屬液體（不透明）</option></select></label>
  ${AM_SHWE.eng.filter(r=>r[0]!=='lqRough'||D.sh.liquid==='metal').map(r=>amShWdEngRow('sh',r,D.sh[r[0]])).join('')}<p class="tiny muted">${amShWdEngNote()}</p>
  <div class="row" style="gap:6px;margin-top:6px"><button type="button" class="g mini" data-amshwdb="off" title="這個棲息地不要整缸的水（套用後才會寫入）">拿掉水</button></div>`;}}
 else{const G=amMatGrp(code,'wall');h=`<p class="tiny muted">尺寸與厚度照棲息地缸體（到動畫工作室改）。${ D.on?'種類（玻璃／不反光）在這裡馬上換掉引擎畫的玻璃；':'還沒加水：引擎畫的玻璃要加水之後才看得到，種類（玻璃／不反光）套用之後在動畫工作室與養殖艙生效；'}側面倒影、玻璃色是動畫工作室的畫法，套用之後重新載入場景才看得到。魚缸的反光、膜這些光學特性照連到的那一組（之後再放進來）。</p>
  <div class="chrh">共用的</div>${link(D.wall.solo,G,'wall')}<label class="amsh-r row"><span>種類</span><select data-amshwd="wall|type"><option value="glass"${D.wall.type==='glass'?' selected':''}>玻璃（側面倒影）</option><option value="plain"${D.wall.type==='plain'?' selected':''}>不反光</option></select></label>
  ${D.wall.type==='glass'?AM_SHWD.wall.map(([k,n,a,b,s])=>rng('wall',k,n,a,b,s,D.wall[k])).join(''):''}`;}
 body.innerHTML=`<div class="amsh-wd"><div class="amsh-sccur"><div><b>整缸</b>：棲息地 ${H(code)}${D.on?'・'+H(D.solo?'這個棲息地自己的水':'「'+gN+'」'):''}</div></div>${tabs}${h}
  <div class="row" style="gap:6px;margin-top:10px;align-items:center">${S.wdDraft?'<button type="button" class="g mini" data-amshwdb="drop" title="回到棲息地現在的樣子">放棄這些調整</button>':''}<span class="tiny muted">${S.wdMsg?H(S.wdMsg): '這裡的調整是草稿；按最上面的「套用到棲息地」才寫進棲息地。套用後動畫工作室、養殖艙看得到水位、水面與混濁度的染色（公開頁先只有水面）。'}</span></div></div>`;}
function amShWdStuDirty(){return typeof STUS!=='undefined'&&STUS.dirty;}
function amShWdWrite(code,D){const auto=[];
 if(!D.on){if(amMatHasWater(code))amSurfSet(code,'water','');}
 else{if(!amMatHasWater(code)){amMatSeed(code,'water');if(D.grp&&D.grp!==amMatDef('water')&&amSurfGet(D.grp))amSurfSet(code,'water',D.grp);}
  if(D.solo&&!amMatSrc(code,'water').solo)amMatSolo(code,'water');if(!D.solo&&amMatSrc(code,'water').solo)amMatUnsolo(code,'water');
  ['level','dep','deep','caus','light','lightK','amb','ambK'].forEach(k=>{let v=D.own[k]; if(k==='amb'){amMatSetOwn(code,'water','amb',v&&v!=='none'?v:null);return;}if((k==='caus'||k==='light'||k==='lightK'||k==='ambK')&&v==null)return;amMatSetOwn(code,'water',k,k==='dep'&&v!=null&&Math.abs(v-D.own.level)<1e-9?null:v);});
  for(const k in D.sh){const cur=amMatVal(code,'water',k);if(cur!==D.sh[k]&&!(typeof cur==='number'&&Math.abs(cur-D.sh[k])<1e-9)){const r=amMatSetShared(code,'water',k,D.sh[k]);if(r.solo)auto.push('水');}}}
 const W=D.wall;if(W.solo&&!amMatSrc(code,'wall').solo)amMatSolo(code,'wall');if(!W.solo&&amMatSrc(code,'wall').solo)amMatUnsolo(code,'wall');
 if(W.type!==amMatVal(code,'wall','type')){const r=amMatSetShared(code,'wall','type',W.type);if(r.solo)auto.push('缸壁');}
 if(W.type==='glass')['refl','tint'].forEach(k=>{const cur=amMatVal(code,'wall',k);if(cur!=null&&Math.abs(cur-W[k])>1e-9){const r=amMatSetShared(code,'wall',k,W[k]);if(r.solo)auto.push('缸壁');}});
 return[...new Set(auto)];}
async function amShWdApply(){const S=AMSH.sc,code=amShWdCode();if(!S||!code)return;if(!S.wd)S.wd=amShWdInit(code);
  const r=amShHabCommit(code,S.wd);
 if(r.same){S.wdMsg='沒有改變。';amShWdDraftDrop(code);S.wdDraft=false;if(S.wdTab)amShWdBody();amShMsg('沒有改變。');return;}amShWdDraftDrop(code);
  amShLyDraftPut();await amShMount();}
function amShWdWire(el){
 el.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-amshwdb]');if(!b||!el.contains(b))return;const S=AMSH.sc;if(!S)return;const [a,x]=b.dataset.amshwdb.split('|');
  if(a==='open'){amShWdOpen(x);return;}if(a==='tab'){S.wdTab=x;amShWdBody();return;}if(a==='close'){amShScIdle();return;}if(a==='apply'){amShSvApply();return;}
  const D=S.wd;if(!D)return;S.wdMsg='';
  if(a==='drop'){const code=amShWdCode();amShWdDraftDrop(code);S.wd=amShWdInit(code);S.wdDraft=false;if(S.wd.on)amShWdPreview();else amScWaterOn(S.SC,null);amShWdBody();return;}
  S.wdDraft=true;if(a==='on'){D.on=true;amShWdPreview();amShWdBody();amShWdDraftPut();return;}if(a==='off'){D.on=false;amShWdPreview();amShWdBody();amShWdDraftPut();return;}
  if(a==='solo'){if(x==='wall')D.wall.solo=true;else D.solo=true;amShWdBody();amShWdDraftPut();return;}
  if(a==='unsolo'){const code=amShWdCode();if(x==='wall'){D.wall.solo=false;const G=amMatGrp(code,'wall');if(G){D.wall.type=G.type;const p=amSurfP(G);D.wall.refl=p.refl;D.wall.tint=p.tint;} amShWdPreview();}else{D.solo=false;const G=amSurfGet(D.grp);if(G){const p=amSurfP(G);['tint',...AM_SHWD.sh.map(r=>r[0])].forEach(k=>{D.sh[k]=AM_MATF.at.water[k]==='p'?p[k]:(G.e&&G.e[k]!=null?G.e[k]:AM_MATF.def.water[k]);});
    ['liquid',...AM_SHWE.eng.map(r=>r[0])].forEach(k=>{const at=AM_MATF.at.water[k],e=G.e||{};const v=at==='eng'?(e.eng||{})[k]:e[k];D.sh[k]=v!=null?v:AM_MATF.def.water[k];});}amShWdPreview();}amShWdBody();amShWdDraftPut();return;}});
 const inp=e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.amshwd)return;const S=AMSH.sc;if(!S||!S.wd)return;const [g,k]=t.dataset.amshwd.split('|');const D=S.wd,v=t.type==='range'?+t.value:t.value;S.wdMsg='';
  if(g==='own')D.own[k]=k==='deep'?(v==='dig'?'dig':'rise'):v;else if(g==='sh')D.sh[k]=v;else if(g==='wall')D.wall[k]=v;
  const lab=t.parentNode&&t.parentNode.querySelector('.amsh-wdv');if(lab)lab.textContent=amSlFmt(+v,+t.step||.01);amShWdPreview();
  S.wdDraft=true;if(e.type==='change'){amShWdDraftPut();if(t.tagName==='SELECT'||k==='dep'||k==='level')amShWdBody();}};
  
 el.addEventListener('input',inp);el.addEventListener('change',inp);}
function amScWEngCfg(SC){const W=SC.wat,tb=SC.V.tb,e=W.eng||{},o={level:Math.max(.02,Math.min(1,W.Yw/tb.dh)),color:W.tint,liquid:e.liquid==='metal'?'metal':'water'};
 for(const k in AM_SCWE.key){const v=e[k],q=AM_SCWE.key[k];o[q]=v!=null&&v!==''&&isFinite(+v)?+v:AM_SCWE.def[q];}
  o.light=typeof e.light==='string'&&e.light?e.light:'day';o.lightK=e.lightK!=null&&e.lightK!==''&&isFinite(+e.lightK)?+e.lightK:1;
  o.ambient=AM_SCWE.amb.includes(e.amb)?e.amb:'none';o.ambK=e.ambK!=null&&e.ambK!==''&&isFinite(+e.ambK)?Math.max(0,Math.min(2,+e.ambK)):1;
 Object.assign(o,W.wall||(SC.code&&typeof amMatTankWall==='function'?amMatTankWall(SC.code):{wallMat:'glass',glass:.8}));o.wallT=tb.tw>0&&tb.dw>0?tb.tw/tb.dw:0;return o;}
function amScWEngWant(SC){return!!(SC&&!SC.dead&&SC.V&&SC.wat&&!SC.wat.off);}
function amScWEngSync(SC){if(!amScWEngWant(SC)){amScWEngKill(SC);return;}const we=SC.we;if(!we||!we.T)return;const cfg=amScWEngCfg(SC),key=JSON.stringify(cfg);if(key===we.key)return;
 try{we.T.setCfg(cfg);we.key=key;we.dirty=true;}catch(err){console.warn(err);}}
function amScWEngMake(SC){if(!amScWEngWant(SC)||SC.we)return null;const tb=SC.V.tb;let T=null;
 if(amScEngN(SC)>=AM_SC.gl){SC.we={T:null,fail:'引擎的數量到上限了'};return null;}
 try{const cfg=amScWEngCfg(SC);T=amTank(document.createElement('canvas'),{embed:{vol:true,W:SC.W,H:SC.H,box:{dw:tb.dw,dh:tb.dh,dd:tb.dd,mul:tb.dw}},cfg,onLost:()=>amScWEngLost(SC,T)});
  if(T.cap)T.cap(AM_SCWE.cap);SC.we={T,key:JSON.stringify(cfg),dirty:true,moved:false,ck:'',ms:null,dms:null,draws:0,steps:0,cur:true};}
 catch(err){console.warn(err);if(T)try{T.destroy();}catch(_){}SC.we={T:null,fail:String(err&&err.message||err)};return null;}
 if(SC.dead){amScWEngKill(SC);return null;}return SC.we;}
function amScWEngLost(SC,T){const we=SC&&SC.we;if(!we||we.T!==T)return;try{T.destroy();}catch(e){}SC.we={T:null,fail:'WebGL 被瀏覽器收走了'};}
function amScWEngKill(SC){const we=SC&&SC.we;if(!we)return;SC.we=null;if(we.T)try{we.T.destroy();}catch(e){console.warn(e);}}
function amScWEngSrc(SC,cam){const we=SC.we,T=we&&we.T;if(!T||!cam)return null;try{if(T.lost&&T.lost()){amScWEngLost(SC,T);return null;}}catch(e){}
 const ck=cam.pos.join()+'|'+cam.f.join()+'|'+cam.r.join()+'|'+cam.s+'|'+cam.F+'|'+cam.cx0+'|'+cam.cy0;
 if(we.dirty||we.moved||ck!==we.ck){const t0=performance.now();try{T.setCam(cam);T.draw();}catch(err){console.warn(err);amScWEngLost(SC,T);return null;}
  const t=performance.now()-t0;we.dms=we.dms==null?t:we.dms+(t-we.dms)*.2;we.ck=ck;we.dirty=we.moved=false;we.draws++;}
 return{cv:T.cv,surf:T.rect('surf'),back:T.rect('glassBack'),front:T.rect('glassFront')};}
function amScWEngScene(SC,x,K,cam){const we=SC.we,T=we&&we.T;if(!T||!T.scBegin||!cam||!SC.wat||SC.wat.off)return null;try{if(T.lost&&T.lost()){amScWEngLost(SC,T);return null;}}catch(e){}
 const V=SC.V,C=V.C,tb=V.tb,W=SC.wat,dd=tb.dd,Wd=C.W,Hd=C.H,seq=C.seq||[],n=seq.length,g=amGL(Wd,Hd);if(!g)return null;const t0=performance.now();
 const Cw={...C,water:{Yw:W.Yw,below:cam.pos[1]<W.Yw,line:0,light:W.light}},Kw={...K,waterT:null,reflT:null};
 const sig=W.metal?AM_SCW.metal/dd:W.fog*AM_SCW.fogK/dd;
 const ov=SC._ov&&SC._ov.width===Wd&&SC._ov.height===Hd?SC._ov:(SC._ov=rmCanvas(Wd,Hd)),oq=ov.getContext('2d');let ovN=0;
  
 const full=z=>{const P=new Float32Array(24),cf=cam.f,cr=cam.r,cu=cam.u,sF=cam.s*cam.F,zm=(tb.dw/2-cam.pos[0])*cf[0]+(tb.dh/2-cam.pos[1])*cf[1]+(dd/2-cam.pos[2])*cf[2];[[0,0],[Wd,0],[Wd,Hd],[0,0],[Wd,Hd],[0,Hd]].forEach(([u,v],i)=>{let zc=zm;if(z!=null){const dx=(u-cam.cx0)/sF,dy=-(v-cam.cy0)/sF,dz=cf[2]+dx*cr[2]+dy*cu[2];zc=Math.abs(dz)>1e-6?(z-cam.pos[2])/dz:zm;if(!(zc>0))zc=zm;}P[i*4]=(2*u/Wd-1)*zc;P[i*4+1]=(1-2*v/Hd)*zc;P[i*4+3]=zc;});return P;};
 const flush=()=>{if(!ovN)return;ovN=0;T.scImage(ov,full(null),true);oq.setTransform(1,0,0,1,0,0);oq.clearRect(0,0,Wd,Hd);};
  
 const st=[];const stub={canvas:x?x.canvas:null,globalAlpha:1,fillStyle:'#000',imageSmoothingEnabled:x?x.imageSmoothingEnabled:!C.px,save(){st.push(this.globalAlpha);},restore(){if(st.length)this.globalAlpha=st.pop();},
  fillRect(a,b,c,d){x.fillStyle=this.fillStyle;x.fillRect(a,b,c,d);},drawImage(src){if(src===g.cv)return;oq.globalAlpha=this.globalAlpha;oq.drawImage.apply(oq,arguments);oq.globalAlpha=1;ovN++;},setTransform(){},clearRect(){}};
 const sink=(tex,P,Tc,nv,ox,oy,px,mul,same,mesh)=>{flush();T.scCard(tex,P,Tc,nv,ox,oy,px,mul,same,mesh);};
 const tmp=SC._wtmp&&SC._wtmp.width===Wd&&SC._wtmp.height===Hd?SC._wtmp:(SC._wtmp=rmCanvas(Wd,Hd));
 const firstWl=seq.findIndex(it=>it.k==='wl');let ok=false,segs=0;
  const ck=cam.pos.join()+'|'+cam.f.join()+'|'+cam.r.join()+'|'+cam.s+'|'+cam.F+'|'+cam.cx0+'|'+cam.cy0+'|'+sig+'|'+W.tint;let live=false;for(const e of SC.live.values())if(e.T){live=true;break;}
 const paint=()=>{x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(T.cv,0,0,T.cv.width,T.cv.height,0,0,Wd,Hd);x.restore();amV3Compose(x,Cw,Kw,tb,cam,{post:1,from:n,to:n});};
 if(we.scK===K&&we.sck===ck&&!we.dirty&&!we.moved&&!live&&T.scStat&&T.scStat().on){if(C.bg){x.fillStyle=C.bg;x.fillRect(0,0,Wd,Hd);}paint();return SC.wst;}
 const ind=(s)=>{flush();g.sink=null;const q=tmp.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,Wd,Hd);q.imageSmoothingEnabled=!C.px;amV3Compose(q,Cw,Kw,tb,cam,{from:s,to:s+1});g.sink=sink;T.scImage(tmp,full(C.Zc),false);segs++;};
 try{T.setCam(cam);if(!T.scBegin({sig,tint:W.tint,bg:null}))return null;g.sink=sink;
  amV3Compose(stub,Cw,Kw,tb,cam,{pre:1,from:0,to:0});
  let a=0;const run=(from,to)=>{if(to>from){amV3Compose(stub,Cw,Kw,tb,cam,{from,to,th:firstWl>=from&&firstWl<to?1:0});segs++;}};
  for(let s=0;s<n;s++)if(seq[s].k==='ind'){run(a,s);a=s+1;ind(s);}
  run(a,n);flush();g.sink=null;ok=T.scEnd();}
 catch(err){console.warn(err);g.sink=null;amScWEngLost(SC,T);return null;}
 finally{g.sink=null;}
 if(!ok)return null;
 paint();
 const t=performance.now()-t0;we.dms=we.dms==null?t:we.dms+(t-we.dms)*.2;we.dirty=we.moved=false;we.draws++;we.scK=K;we.sck=ck;return SC.wst={box:0,strip:0,seg:segs+2,eng:true,scene:true};}
function amScWEngPaint(x,E,k){const r=E[k];if(!r)return;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(E.cv,r[0],r[1],r[2],r[3],0,0,x.canvas.width,x.canvas.height);x.restore();}
function amScTapWater(SC,X,Y,amt,rad){const we=SC&&SC.we,W=SC&&SC.wat;if(!we||!we.T||!W||W.off)return null;const c=SC.cam||SC.V.cams[SC.i||0],tb=SC.V.tb;
 const dx=(X-c.cx0)/(c.s*c.F),dy=-(Y-c.cy0)/(c.s*c.F),d=[c.f[0]+dx*c.r[0]+dy*c.u[0],c.f[1]+dx*c.r[1]+dy*c.u[1],c.f[2]+dx*c.r[2]+dy*c.u[2]];if(Math.abs(d[1])<1e-9)return null;
 const t=(W.Yw-c.pos[1])/d[1];if(!(t>0))return null;const x=c.pos[0]+t*d[0],z=c.pos[2]+t*d[2];if(x<0||x>tb.dw||z<0||z>tb.dd)return null;
 try{we.T.tap(x,z,amt, rad);we.moved=true;}catch(e){console.warn(e);return null;}return[x,z];}
function amScEngN(SC){return amScLiveN(SC)+(SC&&SC.we&&SC.we.T?1:0);}
function amScEngMem(SC){let b=0;const f=T=>{const c=T&&T.cv;if(c)b+=c.width*c.height*8;};if(SC.we)f(SC.we.T);for(const e of SC.live.values())f(e.T);return b;}
function amScMemCap(){const m=(typeof navigator!=='undefined'&&+navigator.deviceMemory)||8;return(m<=2?48:m<=4?96:256)*1048576;}
function amScPri(SC,e){return e===SC.we?0:e.cur?1:2;}
function amScStep(SC,st,d){if(amScWEngWant(SC)&&!SC.we&&st.n>=1&&!SC.weQ){SC.weQ=setTimeout(()=>{SC.weQ=0;amScWEngMake(SC);},0);}
 const list=[];if(SC.we&&SC.we.T)list.push(SC.we);for(const e of SC.live.values())if(e.T)list.push(e);if(!list.length)return;list.sort((a,b)=>amScPri(SC,a)-amScPri(SC,b));
 const B=AM_SC.budget,base=Math.max(0,(st.ms||0)-(st.eng||0));let used=0;
 for(const e of list){const T=e.T,p=amScPri(SC,e);let idle=false;try{idle=!!(T.idle&&T.idle());}catch(_){}if(idle){e.held=0;continue;}
  if(p>=2&&base+used+(e.ms==null?2:e.ms)>B){e.held=(e.held||0)+1;continue;}
  const t0=performance.now();try{if(e===SC.we){T.step(d);e.moved=true;}else T.frame(d);}catch(err){console.warn(err);}const t=performance.now()-t0;e.ms=e.ms==null?t:e.ms+(t-e.ms)*.2;used+=t;e.held=0;e.steps=(e.steps||0)+1;}
 st.eng=(st.eng||0)+(used-(st.eng||0))*.1;}
function amScStepHold(SC){}
function amShScRoom(S,c,extra){const SC=S.SC,st=S.run;if(amScEngN(SC)+(extra||0)>=AM_SC.gl)return false;if(amScEngMem(SC)+640*480*8>amScMemCap())return false;
 const now=performance.now();S.recent=(S.recent||[]).filter(r=>now-r.t<1500);const pend=S.recent.reduce((a,r)=>a+r.c,0);
 return((st&&st.ms)||0)+pend+(c==null?4:c)<=AM_SC.budget;}
function amShScRecent(S,c){(S.recent=S.recent||[]).push({t:performance.now(),c:c||0});}
function amShScVictim(S,not){const L=AMSH.ly;if(!L)return null;for(let i=L.nodes.length-1;i>=0;i--){const lid=amShScLid(L.nodes[i]),e=lid&&S.SC.live.get(lid);if(e&&e.T&&!e.cur&&e.T!==AMSH.T&&lid!==not)return e;}return null;}
function amShScHold(S,lid){const T=amScFreeze(S.SC,lid);if(T)try{T.destroy();}catch(e){console.warn(e);}(S.hold=S.hold||new Set()).add(String(lid));amShScHoldNote(S);}
async function amShScWake(S,lid,force){lid=String(lid);const L=AMSH.ly,ni=amShScNodeAt(lid);if(!L||ni<0||ni===L.cur||S.waking)return false;const n=L.nodes[ni];
 if(!amShScRoom(S,null)){if(!force)return false;const v=amShScVictim(S,lid);if(!v)return false;amShScHold(S,v.lid);}
 S.waking=true;try{const r=await amShScMake(n,false,()=>AMSH.sc===S&&AMSH.ly===L&&L.nodes[ni]===n&&L.cur!==ni);if(!r)return false;S.hold&&S.hold.delete(lid);amShScRecent(S,4);amShScHoldNote(S);return true;}
 finally{S.waking=false;}}
function amShScSched(S){if(AMSH.sc!==S)return;const st=S.run;if(!st||!S.SC||S.SC.dead)return;const now=performance.now(),B=AM_SC.budget;
 if(st.ms>B){S.ovT=S.ovT||now;S.unT=0;}else if(st.ms<B*.75){S.unT=S.unT||now;S.ovT=0;}else{S.ovT=0;S.unT=0;}
 if(S.ovT&&now-S.ovT>AM_SCWE.over&&now-(S.cool||0)>AM_SCWE.cool){const v=amShScVictim(S);if(v){amShScHold(S,v.lid);S.cool=now;S.ovT=0;}}
 else if(S.unT&&now-S.unT>AM_SCWE.under&&now-(S.cool||0)>AM_SCWE.wake&&S.hold&&S.hold.size&&!S.baking&&!S.waking&&!S.drag){S.cool=now;S.unT=0;amShScWake(S,[...S.hold][0]);}}
function amShScHoldNote(S){const el=AMSH.el&&AMSH.el.querySelector('[data-amshschold]');if(!el)return;const L=AMSH.ly,ks=[...(S.hold||[])].filter(k=>amShScNodeAt(k)>=0);
 el.textContent=ks.length?'為了不卡頓，這幾個先停著（點一下＝換它動）：'+ks.map(k=>{const n=L.nodes[amShScNodeAt(k)];return(n.on||[]).map(amShScName).join('＋');}).join('、'):'';el.hidden=!ks.length;}
function amShWdEngRow(g,r,v){const [k,n,a,b,s,d,tip]=r,u=v==null||v===''?d:+v;
 return`<label class="amsh-r row amsh-wdr" title="${H(tip||'')}"><span>${H(n)}</span><input type="range" data-amshwd="${g}|${k}" min="${a}" max="${b}" step="${s}" value="${u}"><span class="tiny amsh-wdv">${amSlFmt(+u,s)}${v==null?'（預設）':''}</span></label>`;}
function amShWdEngNote(){const SC=AMSH.sc&&AMSH.sc.SC,we=SC&&SC.we;const st=!we?'水的引擎建立中…':we.T?'水面、缸壁的玻璃由魚缸引擎即時畫（拖曳轉視角水會晃，點水面起漣漪）。':'水的引擎沒辦法用（'+we.fail+'），先用靜態的水面。';
 return st+'光紋是這個棲息地自己的；液體種類、晃動、平靜、密度、表面粗糙、表面張力跟著連到的那一組（共用）。動畫工作室、養殖艙、公開頁照舊用工作室的水面。';}
;GH_PK["tank"].ok=1;