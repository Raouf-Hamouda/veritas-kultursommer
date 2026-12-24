/* The open call is one page: the page "Take part" of the main site with an opening of its own, and the Park from the air under it.
   The houses have no pages of their own here, so they are shown and lead nowhere. */
(() => {
const V = window.VAC, { PAGE } = V.site, part = PAGE.part; if (!document.querySelector('.call9')) return;
PAGE.part = () => { part(); opening(); const air = V.site.$('.visit1 .air'); V.air(air, ['4', '2', '7', '13', '110', 'tower']); V.site.$$('a', air).forEach(a => a.removeAttribute('href')); };
const opening = () => {
const { S, clamp, lerp, seg, ease } = V, { mar, ink, dial, $, $$, calm, now, smooth: io, HEAD, skyHead, IDS } = V.site, K = '#000000', FREE = 13, D = [...IDS, 'free'];

/* ---- the day over the Park. The figures stand on the path of the sun; where the sun is, a figure is large and says its name.
   One journey from sunrise to evening, then the light rests at the free place. A pointer moves the sun ---- */
const day = { u: 0, to: FREE, done: false, t0: 0, last: 0, i: -1 }, hourAt = u => lerp(6.5, 20.7, clamp(u / FREE)), START = 1.15, STEP = .6;
const openEl = $('.open'), links = $$('.arc a'), nameEl = $('.arc .says'), names = links.map(a => a.textContent), h1 = $('.open h1');
const tour = el => { const x = (el - START) / STEP; if (x <= 0) return 0; if (x >= FREE) return FREE; const i = Math.floor(x); return i + io(clamp((x - i - .16) / .84)); };
const step = () => { const n = now(), dt = Math.min(.05, n - day.last); day.last = n; if (calm) { day.u = day.to; return; } if (!day.t0) day.t0 = n; if (!day.done) { day.u = tour(n - day.t0); if (day.u >= FREE) day.done = true; return; } const d = (day.to - day.u) * (1 - Math.exp(-dt * 7)), top = 16 * dt; day.u += clamp(d, -top, top); };
const plan = (W, H, u, foot) => { const M = mar(W), top = HEAD(), free = foot - top, at = [];
  day.rows = W < 720 || W < H * 1.25; if (day.rows) { const lab = 50, gap = W * .024, fit = [5, 7].map(n => { const m = Math.ceil(14 / n); return { n, m, r: Math.min((W - 2 * M - gap * (n - 1)) / (2 * n), (free - lab - 26 - gap * (m - 1)) / (2 * m)) }; }), { n, m, r } = fit[0].r >= fit[1].r * 1.12 ? fit[0] : fit[1], g = (W - 2 * M - 2 * r * n) / (n - 1), rg = Math.min(g, W * .036), hh = 2 * m * r + (m - 1) * rg, y0 = top + Math.max(8, (free - lab - hh) * .5) + r; for (let i = 0; i < 14; i++) { const near = Math.max(0, 1 - Math.abs(i - u)); at.push({ x: M + r + (i % n) * (2 * r + g), y: y0 + (i / n | 0) * (2 * r + rg), r: r * (1 + .17 * io(near)), near }); } return { at, M, lab: { x: M, y: y0 - r + hh + 14 } }; }
  const lab = clamp(W * .03, 40, 58), gap0 = clamp(W * .008, 8, 16), G = 2.35, bell = x => { x = Math.abs(x) / 2; return x >= 1 ? 0 : Math.cos(x * Math.PI / 2) ** 2; }, g = Array.from({ length: 14 }, (_, i) => 1 + (G - 1) * bell(i - u)), sum = g.reduce((a, b) => a + b, 0), r0 = Math.min((W - 2 * M - 13 * gap0) / (2 * sum), (free - lab - 20) / (2 * G) * .86), gap = (W - 2 * M - 2 * r0 * sum) / 13, rm = r0 * G, low = foot - lab - rm, arc = clamp(low - rm - top - 6, 0, free * .4); let x = M;
  for (let i = 0; i < 14; i++) { const r = r0 * g[i]; x += r; at.push({ x, y: low - Math.sin((x - M) / (W - 2 * M) * Math.PI) * arc, r, near: Math.max(0, 1 - Math.abs(i - u)) }); x += r + gap; } return { at, M }; };
V.piece('site.arc', { fluid: true, w: 1440, h: 668, dur: 3600, live: true, still: 6, draw(s, t) { const W = s.w, H1 = s.h, H = Math.min(H1, openEl.offsetHeight || H1); step(); const u = day.u, h = hourAt(u), P = plan(W, H, u, H - h1.offsetHeight), el = calm ? 9 : now() - day.t0; V.glows(s, [{ box: [0, 0, W, H], see: [0, 0, W, H1], l: V.skyLight(h, 0, 1), t: 0 }], { foot: [H * .985, lerp(H, H1, .8), 'white'], bow: -W * .008 }); s.sk = { h, y0: 0, y1: H };
  P.at.forEach((q, i) => { const p = ease.back(seg(el, .35 + i * .045, 1 + i * .045)), R = q.r * p; if (R < 1) return; if (i === FREE) { dial(s, q.x, q.y, R, t, y => ink(h, y / H), q.near); return; } s.flat(S.disc(q.x, q.y, R), K); s.clip(S.disc(q.x, q.y, R), () => s.group([1, 0, 0, 1, q.x - R, q.y - R], () => V.fig[D[i]](s, 2 * R, 2 * R, t + (i === 9 ? -5 : i * 1.7), {}))); });
  show(P, u, h, W, H); } });
const show = (P, u, h, W, H) => { P.at.forEach((q, i) => { links[i].style.transform = `translate(${(q.x - 50).toFixed(1)}px,${(q.y - 50).toFixed(1)}px) scale(${(q.r / 50).toFixed(3)})`; });
  const i = Math.round(u), q = P.at[i], k = clamp(1.6 - 3.2 * Math.abs(u - i)) * (calm ? 1 : seg(now() - day.t0, .8, 1.2)) * (P.at[0].r < 8 ? 0 : 1); if (i !== day.i || day.W !== W) { day.i = i; day.W = W; nameEl.textContent = names[i]; day.w = nameEl.offsetWidth; }
  const x = P.lab ? P.lab.x : clamp(q.x - day.w / 2, P.M, W - P.M - day.w), y = P.lab ? P.lab.y : q.y + q.r + 13; nameEl.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; nameEl.style.opacity = k.toFixed(2); nameEl.style.color = ink(h, (y + 12) / H); skyHead(h, H); };
let back = 0; const hold = u => { clearTimeout(back); day.done = true; day.to = clamp(u, 0, FREE); }, rest = () => { clearTimeout(back); back = setTimeout(() => { day.to = FREE; }, 1100); };
openEl.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || day.rows) return; const b = openEl.getBoundingClientRect(), y = e.clientY - b.top, W = b.width, M = mar(W); if (y < HEAD() || y > b.height - h1.offsetHeight) return rest(); hold((e.clientX - b.left - M) / (W - 2 * M) * 14 - .5); });
openEl.addEventListener('pointerleave', rest);
links.forEach((a, i) => { a.addEventListener('pointerenter', e => { if (day.rows && e.pointerType === 'mouse') hold(i); }); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) hold(i); }); a.addEventListener('blur', rest); });
};
})();
;window.VACV&&VACV('242259',document.currentScript);
