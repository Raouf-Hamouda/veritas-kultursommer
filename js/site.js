/* VERITAS Kultursommer, the open call: the four lights of this page, and what the page does. How light is drawn stands in light.js. */
(() => {
const V = window.VAC, { S, clamp, lerp, seg, ease, wrap } = V, F = V.fig, K = '#000000', W0 = '#ffffff';
const root = document.documentElement, DE = root.lang === 'de'; V.LANG = root.lang;
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], two = (en, de) => DE ? de : en;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, now = () => performance.now() / 1000;
let ready = false; const again = q => { if (ready) V.redraw($(q)); };
const io = x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const D = V.DISC.map(d => d.id), FREE = 13, mar = W => clamp(W * .028, 20, 48);
const ink = (h, q) => V.hex2lab(V.skyHex(h, clamp(q)))[0] > .62 ? K : W0;
/* the free place: the twelve marks of the clock, lit one after the other */
const dial = (s, x, y, R, t, col, on = 0) => { for (let k = 0; k < 12; k++) { const g = Math.max(0, Math.cos((k / 12 - t / 6) * Math.PI * 2)) ** 3, d = V.mark(k, x, y, R, .24, .085); if (col) s.flat(d, col(y - Math.cos(k * Math.PI / 6) * R), null, null, lerp(.4 + .6 * g, 1, on)); else s.lit(d, { l: [0, y + R, 0, y - R], a: .34 + .66 * g }); } };
const figure = (s, i, w, h, t) => { if (i < FREE) return F[D[i]](s, w, h, t, {}); dial(s, w / 2, h / 2, Math.min(w, h) * .36, t); };

/* ---- 1. the day over the Park. The figures stand on the path of the sun; where the sun is, a figure is large and says its name.
   One journey from sunrise to evening, then the light rests at the free place. A pointer moves the sun. ---- */
const day = { u: 0, to: FREE, hand: false, done: false, t0: 0, last: 0, i: -1, P: null };
const hourAt = u => lerp(6.5, 20.7, clamp(u / FREE)), START = 1.15, STEP = .6;
const openEl = $('.open'), links = $$('.arc a'), nameEl = $('.arc .name'), names = links.map(a => a.textContent), h1 = $('.open h1');
const tour = el => { const x = (el - START) / STEP; if (x <= 0) return 0; if (x >= FREE) return FREE; const i = Math.floor(x); return i + io(clamp((x - i - .16) / .84)); };
const step = () => { const n = now(), dt = Math.min(.05, n - day.last); day.last = n; if (calm) { day.u = day.to; return; } if (!day.t0) day.t0 = n; if (!day.done) { day.u = tour(n - day.t0); if (day.u >= FREE) day.done = true; return; } const d = (day.to - day.u) * (1 - Math.exp(-dt * 7)), top = 16 * dt; day.u += clamp(d, -top, top); };
const HEAD = () => innerWidth <= 860 ? 64 : 76;
const plan = (W, H, u, foot) => { const M = mar(W), top = HEAD(), free = foot - top, at = [];
  day.rows = W < 720 || W < H * 1.25; if (day.rows) { const lab = 44, gap = W * .024, fit = [5, 7].map(n => { const m = Math.ceil(14 / n); return { n, m, r: Math.min((W - 2 * M - gap * (n - 1)) / (2 * n), (free - lab - 26 - gap * (m - 1)) / (2 * m)) }; }), { n, m, r } = fit[0].r >= fit[1].r * 1.12 ? fit[0] : fit[1], g = (W - 2 * M - 2 * r * n) / (n - 1), rg = Math.min(g, W * .036), hh = 2 * m * r + (m - 1) * rg, y0 = top + Math.max(8, (free - lab - hh) * .5) + r; for (let i = 0; i < 14; i++) { const near = Math.max(0, 1 - Math.abs(i - u)); at.push({ x: M + r + (i % n) * (2 * r + g), y: y0 + (i / n | 0) * (2 * r + rg), r: r * (1 + .17 * io(near)), near }); } return { at, M, lab: { x: M, y: y0 - r + hh + 20 } }; }
  const lab = clamp(W * .03, 40, 58), gap0 = clamp(W * .008, 8, 16), G = 2.35, bell = x => { x = Math.abs(x) / 2; return x >= 1 ? 0 : Math.cos(x * Math.PI / 2) ** 2; }, g = Array.from({ length: 14 }, (_, i) => 1 + (G - 1) * bell(i - u)), sum = g.reduce((a, b) => a + b, 0), r0 = Math.min((W - 2 * M - 13 * gap0) / (2 * sum), (free - lab - 20) / (2 * G) * .86), gap = (W - 2 * M - 2 * r0 * sum) / 13, rm = r0 * G, low = foot - lab - rm, arc = clamp(low - rm - top - 6, 0, free * .4); let x = M;
  for (let i = 0; i < 14; i++) { const r = r0 * g[i]; x += r; at.push({ x, y: low - Math.sin((x - M) / (W - 2 * M) * Math.PI) * arc, r, near: Math.max(0, 1 - Math.abs(i - u)) }); x += r + gap; } return { at, M }; };
V.piece('site.arc', { fluid: true, w: 1440, h: 776, dur: 3600, live: true, still: 6, draw(s, t, o) { const W = s.w, H = s.h; if (o.u === undefined) step(); const u = o.u ?? day.u, h = hourAt(u), foot = H - (o.title ?? h1.offsetHeight), P = plan(W, H, u, foot), el = o.u !== undefined || calm ? 9 : now() - day.t0; s.sky(h);
  P.at.forEach((q, i) => { const p = ease.back(seg(el, .35 + i * .045, 1 + i * .045)), R = q.r * p; if (R < 1) return; if (i === FREE) { dial(s, q.x, q.y, R, t, y => ink(h, y / H), q.near); return; } s.flat(S.disc(q.x, q.y, R), K); s.clip(S.disc(q.x, q.y, R), () => s.group([1, 0, 0, 1, q.x - R, q.y - R], () => F[D[i]](s, 2 * R, 2 * R, t + (i === 9 ? -5 : i * 1.7), {}))); });
  if (o.u === undefined) show(P, u, h, W, H); } });
const show = (P, u, h, W, H) => { P.at.forEach((q, i) => { links[i].style.transform = `translate(${(q.x - 50).toFixed(1)}px,${(q.y - 50).toFixed(1)}px) scale(${(q.r / 50).toFixed(3)})`; });
  const i = Math.round(u), hue = V.skyHex(h, 0); if (hue !== day.top) { day.top = hue; if (i !== day.i && !bar.classList.contains('on')) tint(hue); }
  const q = P.at[i], k = clamp(1.6 - 3.2 * Math.abs(u - i)) * (calm ? 1 : seg(now() - day.t0, .8, 1.2)); if (i !== day.i) { day.i = i; nameEl.textContent = names[i]; day.w = nameEl.offsetWidth; } if (day.W !== W) { day.W = W; day.w = nameEl.offsetWidth; }
  const x = P.lab ? P.lab.x : clamp(q.x - day.w / 2, P.M, W - P.M - day.w), y = P.lab ? P.lab.y : q.y + q.r + 13; nameEl.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; nameEl.style.opacity = k.toFixed(2); nameEl.style.color = ink(h, (y + 12) / H);
  const c = ink(h, 38 / H); if (c !== day.c) { day.c = c; root.style.setProperty('--sky', c); root.style.setProperty('--sky-off', c === K ? '#fff' : '#000'); } };
/* the frame of the browser on a phone takes the colour of the top edge */
const bar = $('.head'), meta = $('meta[name=theme-color]'), tint = c => { if (c && meta.content !== c) meta.content = c; };
let back = 0; const hold = u => { clearTimeout(back); day.done = true; day.to = clamp(u, 0, FREE); }, rest = () => { clearTimeout(back); back = setTimeout(() => { day.to = FREE; }, 1100); };
openEl.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || day.rows) return; const b = openEl.getBoundingClientRect(), y = e.clientY - b.top, W = b.width, M = mar(W); if (y < HEAD() || y > b.height - h1.offsetHeight) return rest(); hold((e.clientX - b.left - M) / (W - 2 * M) * 14 - .5); });
openEl.addEventListener('pointerleave', rest);
links.forEach((a, i) => { a.addEventListener('pointerenter', e => { if (day.rows && e.pointerType === 'mouse') hold(i); }); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) hold(i); }); a.addEventListener('blur', rest); });

/* ---- 2. the window beside the list. The next figure opens out of the middle of the last one ---- */
const win = { i: 0, was: 0, t0: -9 };
V.piece('site.win', { fluid: true, w: 560, h: 620, dur: 3600, live: true, still: 6, draw(s, t, o) { const W = s.w, H = s.h, k = calm || o.i !== undefined ? 1 : seg(now() - win.t0, 0, .8), i = o.i ?? win.i, g = 8; s.rect(0, 0, W, H, K); if (k < 1) { figure(s, win.was, W, H, t); s.flush(); } if (k > 0) { const q = io(k), y0 = lerp(H / 2, 0, q), y1 = lerp(H / 2, H, q); if (k < 1) s.rect(0, y0 - g, W, y1 - y0 + 2 * g, K); s.clip(S.rect(0, y0, W, y1 - y0), () => { figure(s, i, W, H, t); s.flush(); }); } } });
const items = $$('.list li'), said = $('.win p'), turn = i => { if (i === win.i && said.textContent) return; if (i !== win.i) { win.was = win.i; win.i = i; win.t0 = now(); } items.forEach((l, j) => l.classList.toggle('on', j === i)); said.textContent = $('p', items[i]).textContent; if (calm) again('.win canvas'); };
items.forEach((l, i) => { const a = $('a', l); a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { win.hand = true; turn(i); } }); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { win.hand = true; turn(i); } }); a.addEventListener('blur', () => { win.hand = false; }); });
$('.list').addEventListener('pointerleave', () => { win.hand = false; });
/* while the page moves, the line that is being read is the one in the window */
const reading = () => { if (win.hand) return; const b = $('.list').getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return;
  if (innerWidth > 860) { const top = HEAD() + 8; return turn(Math.min(13, Math.floor(clamp((top - b.top) / (top + b.height - innerHeight * .5)) * 14))); }
  const y = $('.win').getBoundingClientRect().bottom + 70; let n = 0, m = 1e9; items.forEach((l, i) => { const d = Math.abs(l.getBoundingClientRect().top + 24 - y); if (d < m) { m = d; n = i; } }); turn(n); };

/* ---- 3. the poster beside the letter: the sheet of the festival with the name that is being written ---- */
const HOURS = [18, 16.4, 11.5, 20.5, 21.25, 19.5, 15.5, 19, 20, 22.4, 14, 17, 10, 20.7], WHOLE = { 4: 1, 9: 1, 13: 1 }, FOOT = 152, GAP = 14, SH = 1414;
const LIT = {}, evLight = h => LIT[h] ??= (() => { const L = q => V.hex2lab(V.skyHex(h, q))[0]; let up = 1, pale = 1; for (let q = 1; q >= 0; q -= .01) { if (L(q) > .62) up = q; if (L(q) > .8) pale = q; } return { day: up <= .4, up, pale, c: up <= .4 ? K : W0 }; })();
const bill = { i: 0, was: 0, t0: -9, y0: 700, hb: 300, base: 250, fy: 700, fhb: 300, fbase: 250 };
const opened = (i, y0, hb) => { const L = SH - FOOT, up = y0 >= L - y0 - hb, w = WHOLE[i]; return { up, a0: y0 < SH * .14 || w && !up ? 0 : y0, a1: L - y0 - hb < SH * .2 || w && up ? SH : y0 + hb }; };
const skyOf = (s, i, a0, y0, base, a) => { const l = evLight(HOURS[i]), len = SH - a0, at = y => clamp((y - a0) / len), via = l.day ? [[0, l.up], [1, 1]] : [[0, 0], [at(y0 + base), l.up * .97], [Math.min(.97, at(SH - FOOT * .8)), l.pale], [1, Math.min(1, l.pale + (1 - l.pale) * .9)]]; s.lit(S.rect(0, 0, 1000, SH), { r: HOURS[i], l: [0, a0, 0, SH], via, a }); s.flush(); };
const figOf = (s, i, y0, hb, t) => { const L = SH - FOOT; if (!WHOLE[i]) return figure(s, i, 1000, L, t); const up = y0 >= L - y0 - hb, y = up ? 0 : y0 + hb + GAP, hh = up ? y0 - GAP : L - y; s.clip(S.rect(0, y, 1000, hh), () => s.group([1, 0, 0, 1, 0, y], () => figure(s, i, 1000, hh, t))); };
V.piece('site.bill', { w: 1000, h: SH, dur: 3600, live: true, still: 6, draw(s, t) { const B = bill, k = calm ? 1 : seg(now() - B.t0, 0, .85), q = io(k), y0 = lerp(B.fy, B.y0, q), hb = lerp(B.fhb, B.hb, q), base = lerp(B.fbase, B.base, q), same = B.i === B.was, a = opened(B.was, B.fy, B.fhb), b = opened(B.i, B.y0, B.hb), a0 = lerp(a.a0, b.a0, q), a1 = lerp(a.a1, b.a1, q), mix = io(clamp((k - .2) / .6)), low = SH - FOOT, cut = [];
  if (!same && mix < 1) skyOf(s, B.was, a0, y0, base); if (same || mix > 0) skyOf(s, B.i, a0, y0, base, same ? 1 : mix);
  if (a0 > GAP) cut.push([0, a0 - GAP]); if (a1 < low - 2 * GAP) cut.push([a1 + GAP, low - GAP]);
  if (cut.length) s.clip(cut.map(([u, v]) => S.rect(0, u, 1000, v - u)).join(''), () => { s.rect(0, 0, 1000, SH, K); if (same || k >= 1) figOf(s, B.i, y0, hb, t); else { figOf(s, B.was, B.fy, B.fhb, t); s.flush(); const c = y0 + hb / 2, u = lerp(c, 0, q), v = lerp(c, SH, q); s.rect(0, u - 14, 1000, v - u + 28, K); s.clip(S.rect(0, u, 1000, v - u), () => { figOf(s, B.i, B.y0, B.hb, t); s.flush(); }); } s.flush(); });
  s.flush(); if (a0 > GAP) s.rect(0, a0 - GAP, 1000, GAP, K); if (a1 < low - 2 * GAP) { s.rect(0, a1, 1000, GAP, K); s.rect(0, low - GAP, 1000, GAP, K); } } });
/* a name in lines, each cut to the width of the sheet: the fewest lines whose letters are large enough */
const pen = document.createElement('canvas').getContext('2d'), size = {}, measure = l => size[l] ??= (() => { pen.font = '400 200px VAC'; const m = pen.measureText(l); return { l: m.actualBoundingBoxLeft / 200, w: (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 200, up: Math.max(0, m.actualBoundingBoxAscent / 200 - .73), down: Math.max(0, m.actualBoundingBoxDescent / 200 - .02) }; })();
const lines = (str, w = 920, room = 520, max = 300, gap = 18) => { const U = str.trim().toLocaleUpperCase(DE ? 'de' : 'en').split(/\s+/).flatMap(q => q.split(/(?<=.-)(?=.)/)).slice(0, 7), n = U.length, all = []; for (let m = 0; m < 1 << (n - 1); m++) { const L = [U[0]]; for (let i = 1; i < n; i++) if (m >> (i - 1) & 1) L.push(U[i]); else L[L.length - 1] += (L[L.length - 1].endsWith('-') ? '' : ' ') + U[i]; if (L.length > 4) continue; const z = L.map(l => { const q = measure(l), fz = Math.min(w / q.w, max / .7); return { l, fz, cap: fz * .7, up: q.up * fz, down: q.down * fz, x: q.l * fz }; }); all.push({ z, k: L.length, lo: Math.min(...z.map(q => q.cap)), h: z.reduce((a, q, i) => a + q.cap + (i ? gap + q.up + z[i - 1].down : 0), 0), rise: z[0].up, fall: z.at(-1).down }); }
  const by = {}; for (const q of all) if (!by[q.k] || q.lo > by[q.k].lo) by[q.k] = q; const fit = Object.values(by).filter(q => q.h <= room); return fit.find(q => q.lo >= 92) || fit.sort((a, b) => b.lo - a.lo)[0] || all.sort((a, b) => a.h - b.h)[0]; };

/* ---- 4. the last light ---- */
V.piece('site.end', { fluid: true, w: 1440, h: 240, dur: 3600, live: true, still: 0, rest: () => true, draw(s) { s.sky(21.3); } });

/* ---- the letter ---- */
const form = $('.letter'), f = form.elements, who = $('.bill .who'), facts = $$('.bill .facts span'), band = $('.bill .band'), note = $('.letter .note'), first = note.textContent, MAIL = 'contact@veritas-park.eu';
const setBill = () => { const L = lines(f.name.value.trim() || who.dataset.empty), i = f.field.selectedIndex, z = 74, cz = 53, pad = 38, d1 = Math.max(31, L.rise ? L.rise + 20 : 0), hb = pad + cz + d1 + L.h + Math.max(40, L.fall + 16), base = pad + cz + d1 + L.h, y0 = lerp(0, SH - FOOT - hb, clamp((HOURS[i] - 10) / 13)), B = bill, k = io(calm ? 1 : seg(now() - B.t0, 0, .85));
  if (i !== B.i || Math.abs(y0 - B.y0) > .5 || Math.abs(hb - B.hb) > .5) { B.fy = lerp(B.fy, B.y0, k); B.fhb = lerp(B.fhb, B.hb, k); B.fbase = lerp(B.fbase, B.base, k); B.was = B.i; B.i = i; B.y0 = y0; B.hb = hb; B.base = base; B.t0 = B.set ? now() : -9; if (!B.set) { B.set = true; B.was = i; B.fy = y0; B.fhb = hb; B.fbase = base; } }
  who.textContent = ''; L.z.forEach((q, j) => { const e = document.createElement('span'); e.textContent = q.l; e.style.cssText = `font-size:${(q.fz / 10).toFixed(3)}cqw;margin-left:${(q.x / 10).toFixed(3)}cqw;margin-top:${((j ? 18 + q.up + L.z[j - 1].down : d1) / 10).toFixed(3)}cqw`; who.append(e); });
  facts[0].textContent = i < FREE ? f.field.value : two('Your idea', 'Ihre Idee'); const p = f.place.value; facts[1].textContent = p ? $(`.hall[data-p="${p}"] .cap`).firstChild.data : two('May 2027', 'Mai 2027');
  band.style.setProperty('--y', y0.toFixed(1)); band.style.color = evLight(HOURS[i]).c; band.style.setProperty('--fz', '7.4'); const room = band.clientWidth, need = facts[0].offsetWidth + facts[1].offsetWidth + room * .035; if (need > room) band.style.setProperty('--fz', (7.4 * room / need).toFixed(3)); if (calm) again('.bill canvas'); };
const grow = e => { const b = e.parentElement; if (b.dataset.v === undefined) return; b.dataset.v = e.tagName === 'SELECT' ? e.options[e.selectedIndex].text : e.value || e.placeholder; };
/* what somebody of this discipline might bring */
const BRING = DE ? ['eine Serie Porträts', 'zwölf große Bilder', 'einen Raum aus Licht', 'ein Konzert', 'ein Stück für zwei', 'eine Modenschau', 'eine Lesung', 'ein Essen für dreißig Gäste', 'einen Kurzfilm', 'ein Stück in vier Szenen', 'einen Druckkurs', 'ein offenes Training', 'Yoga am Morgen', 'meine Idee'] : ['a series of portraits', 'twelve large paintings', 'a room made of light', 'a concert', 'a piece for two', 'a fashion show', 'a reading', 'a dinner for thirty', 'a short film', 'a play in four scenes', 'a printing class', 'an open training', 'morning yoga', 'my idea'];
const field = i => { f.field.selectedIndex = i; grow(f.field); f.what.placeholder = BRING[i]; grow(f.what); setBill(); }, people = () => { const we = f.who.value === 'we' ? 'we' : 'me'; $$('[data-me]', form).forEach(e => { e.textContent = e.dataset[we]; }); };
const halls = $$('.hall'), chosen = two('In your letter', 'In Ihrem Brief'), ask = two('Choose', 'Auswählen'), place = p => { f.place.value = p; grow(f.place); halls.forEach(b => { const on = b.dataset.p === p; b.setAttribute('aria-pressed', on); $('.cap i', b).textContent = on ? chosen : ask; if (on) lit(b); }); setBill(); };
/* the hall in the light of the festival: fetched when somebody comes near */
const lit = b => { if ($$('img', b).length > 1) return; const a = $('img', b), i = new Image(); i.alt = ''; i.sizes = a.sizes; i.srcset = a.srcset.replace(/(img\/[a-z]+)(-800)?\.webp/g, '$1-lit$2.webp'); a.after(i); };
halls.forEach(b => { b.addEventListener('pointerenter', () => lit(b)); b.addEventListener('focus', () => lit(b)); b.addEventListener('click', () => place(b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.p)); });
form.addEventListener('input', e => { grow(e.target); e.target.parentElement.classList.remove('miss'); if (e.target === f.who) people(); if (e.target === f.field) field(f.field.selectedIndex); else if (e.target === f.place) place(f.place.value); else if (e.target === f.name) setBill(); if (e.target === f.more && !CSS.supports('field-sizing', 'content')) { f.more.style.height = 'auto'; f.more.style.height = f.more.scrollHeight + 4 + 'px'; } if (note.classList.contains('hot')) say(first); });
const say = (str, hot) => { note.textContent = ''; str.split(MAIL).forEach((q, i) => { if (i) { const e = document.createElement('span'); e.className = 'nb'; e.textContent = MAIL; note.append(e); } note.append(q); }); note.classList.toggle('hot', !!hot); };
/* the words of the page, with everything filled in */
const words = n => n.nodeType === 3 ? n.data : n.dataset.v ?? [...n.childNodes].map(words).join('');
const letter = () => { const P = $$('.t', form).map(p => words(p).replace(/\s+/g, ' ').replace(/ ([.,])/g, '$1').trim()); if (!f.link.value.trim()) P.pop(); const more = f.more.value.trim(); return [P[0], P.slice(1, 3).join(' '), P[3], more].filter(Boolean).join('\n\n') + '\n\n' + f.name.value.trim() + '\n'; };
const complete = () => { for (const [e, m] of [[f.name, two('Your name is still missing.', 'Ihr Name fehlt noch.')], [f.what, two('What would you like to bring?', 'Was möchten Sie mitbringen?')]]) if (!e.value.trim()) { e.parentElement.classList.add('miss'); e.focus(); say(m, true); return false; } return true; };
form.addEventListener('submit', async e => { e.preventDefault(); if (!complete()) return; const sub = `Open Call 2027: ${f.field.selectedIndex < FREE ? f.field.value : two('Your idea', 'Eigene Idee')}, ${f.name.value.trim()}`; const to = `mailto:${MAIL}?subject=${encodeURIComponent(sub)}`, all = `${to}&body=${encodeURIComponent(letter().replace(/\n/g, '\r\n'))}`;
  /* some mail programs refuse a very long address: then the letter travels by copy and paste */
  if (all.length > 1950) { await copy(letter()); V.go(to); return say(two('Your letter is long, so it has been copied. Paste it into the e-mail that has just opened.', 'Ihr Brief ist lang, deshalb wurde er kopiert. Fügen Sie ihn in die E-Mail ein, die sich gerade geöffnet hat.'), true); }
  V.go(all); say(two(`The letter is now in your mail program. If nothing has opened, copy it and send it to ${MAIL}.`, `Der Brief steht jetzt in Ihrem E-Mail-Programm. Falls sich nichts geöffnet hat, kopieren Sie ihn und senden Sie ihn an ${MAIL}.`), true); });
V.go = u => { location.href = u; };
const copy = async txt => { try { await navigator.clipboard.writeText(txt); } catch (e) { const a = document.createElement('textarea'); a.value = txt; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } };
$('[data-copy]').addEventListener('click', async () => { if (!complete()) return; await copy(letter()); say(two(`Copied. Send it to ${MAIL}, with your pictures if you like.`, `Kopiert. Senden Sie den Brief an ${MAIL}, gern mit Bildern.`), true); });
/* a figure or a discipline that is pressed comes along into the letter */
$$('a[href="#apply"][data-i]').forEach(a => a.addEventListener('click', () => { field(+a.dataset.i); setTimeout(() => f.name.focus({ preventScroll: true }), calm ? 0 : 900); }));

/* ---- the bar takes the colour of what is under it ---- */
const parts = $$('[data-paper]'), nowEl = $('.now'); let q = 0; const under = () => { q = 0; let p = 'sky'; for (const e of parts) { const r = e.getBoundingClientRect(); if (r.top <= 40 && r.bottom > 40) { p = e.dataset.paper; break; } } bar.classList.toggle('on', p !== 'sky'); bar.classList.toggle('dark', p === 'black'); bar.classList.toggle('near', nowEl.getBoundingClientRect().bottom > 90); tint(p === 'sky' ? day.top : p === 'black' ? '#000000' : '#ffffff'); reading(); }, roll = () => { if (!q) q = requestAnimationFrame(under); };
addEventListener('scroll', roll, { passive: true }); addEventListener('resize', () => { roll(); setBill(); });

/* ---- begin ---- */
const fitTitle = () => { const a = measure('OPEN CALL'), b = measure('OPEN'), c = measure('CALL'); openEl.style.setProperty('--k', (1 / a.w).toFixed(5)); openEl.style.setProperty('--k1', (1 / b.w).toFixed(5)); openEl.style.setProperty('--k2', (1 / c.w).toFixed(5));
  /* the first letter of a title stands exactly on the margin */
  $$('.big,.now b,.dates b,.dates time,.list a').forEach(e => { e.style.marginLeft = measure(e.textContent.trim()[0].toUpperCase()).l.toFixed(4) + 'em'; }); };
turn(0); say(first); halls.forEach(b => { $('.cap i', b).textContent = ask; }); people(); $$('select', form).forEach(grow);
document.fonts.load('200px VAC', 'OPENCALÄÖÜ').then(() => { fitTitle(); field(f.field.selectedIndex); $$('input', form).forEach(grow); place(f.place.value); V.mount(); ready = true; under(); });
})();
