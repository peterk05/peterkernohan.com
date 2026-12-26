// Moving pictures. A story is a list of steps [caption, draw(p)], where p runs from 0 to 1 as the step plays.
// The last step may be [caption(v), draw(p, v), [low, high, step, start, name]] to add a slider to play with.
// Pictures are 360 wide. Stories live in s-*.js: Arcade.see('game-id', height, [steps]).
{
const Y = '#f0b429', G = '#0b7a75', R = '#d9432f', B = '#2456c9', V = '#7a2fa0', O = '#c2500a', K = '#1b2733', W = '#fff', I = 'var(--ink)', S = 'var(--soft)', N = 'var(--line)';
const at = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), mid = (a, b, p) => a + (b - a) * p;
const f = x => +x.toFixed(2);
const P = {
  Y, G, R, B, V, O, K, W, I, S, N, at, mid,
  t: (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.z || 15}" font-weight="${o.w || 800}" style="fill:${o.c || I}" opacity="${f(o.o ?? 1)}"${o.m ? ' font-family="ui-monospace,Menlo,Consolas,monospace"' : ''}>${s}</text>`,
  r: (x, y, w, h, c, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(w, 0))}" height="${f(Math.max(h, 0))}" rx="${o.x ?? 6}" style="fill:${c};stroke:${o.s || 'none'}" stroke-width="${o.w || 2}" opacity="${f(o.o ?? 1)}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`,
  c: (x, y, r, c, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(r, 0))}" style="fill:${c};stroke:${o.s || 'none'}" stroke-width="${o.w || 2}" opacity="${f(o.o ?? 1)}"/>`,
  l: (pts, c, w = 3, o = {}) => `<polyline points="${pts.map(q => f(q[0]) + ',' + f(q[1])).join(' ')}" fill="none" style="stroke:${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${f(o.o ?? 1)}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`,
  shape: (pts, c, o = {}) => `<polygon points="${pts.map(q => f(q[0]) + ',' + f(q[1])).join(' ')}" style="fill:${c};stroke:${o.s || 'none'}" stroke-width="${o.w || 2}" opacity="${f(o.o ?? 1)}"/>`,
  // an arrow from a to b, drawn as far as p
  arrow(x1, y1, x2, y2, c = I, w = 3, p = 1, o = {}) {
    if (p < .03) return ''; const d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d, x = mid(x1, x2, p), y = mid(y1, y2, p), h = Math.min(w * 3.2, d * p);
    return P.l([[x1, y1], [x - ux * h * .8, y - uy * h * .8]], c, w, o) + P.shape([[x, y], [x - ux * h - uy * h * .55, y - uy * h + ux * h * .55], [x - ux * h + uy * h * .55, y - uy * h - ux * h * .55]], c, o);
  },
  box: (x, y, w, h, s, c = G, o = {}) => P.r(x, y, w, h, c, o) + s.split('|').map((q, i, a) => P.t(x + w / 2, y + h / 2 + (o.z || 15) * .35 + (i - (a.length - 1) / 2) * (o.z || 15) * 1.2, q, { z: o.z, c: o.c || (c === Y ? K : W), o: o.o, m: o.m })).join(''),
  // a row of bits, one cell each; col(i) gives a cell's fill, i counts from the left
  bits: (x, y, s, w, col, o = {}) => [...s].map((b, i) => { const c = col(i) || 'none'; return P.r(x + i * w + 1.5, y, w - 3, o.h || 30, c, { s: c === 'none' ? N : 'none', o: o.o }) + P.t(x + i * w + w / 2, y + (o.h || 30) / 2 + 6, b, { z: 17, m: 1, c: c === 'none' ? I : c === Y ? K : W, o: o.o }); }).join(''),
  plot: (fn, a, b, X, Yy, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [X(x), Yy(fn(x))]; })
};
const pics = {}, still = matchMedia('(prefers-reduced-motion:reduce)');
function player(box, id) {
  const { h, steps } = pics[id], k = Arcade.kit, d = k.el(box, 'div', 'see'), pan = k.el(d, 'div', 'pan'), cap = k.el(d, 'p', 'seecap'), sl = k.el(d, 'label', 'seesl'), nav = k.el(d, 'div', 'seenav');
  cap.setAttribute('aria-live', 'polite'); let n = 0, v = null, run = 0;
  const back = k.button(nav, 'Back', () => go(n - 1), 'quiet'), dots = k.el(nav, 'span', 'seedots'), next = k.button(nav, 'Next', () => go(n + 1 < steps.length ? n + 1 : 0), 'big');
  const draw = p => { const [t, fn] = steps[n]; pan.innerHTML = `<svg viewBox="0 0 360 ${h}" aria-hidden="true">${fn(p, v)}</svg>`; };
  const say = () => { const t = steps[n][0]; cap.innerHTML = typeof t === 'function' ? t(v) : t; };
  function go(to) {
    n = Math.max(0, to); const s = steps[n], q = s[2]; v = q ? q[3] : null; sl.hidden = !q; sl.innerHTML = '';
    if (q) { sl.innerHTML = `<span>${q[4]}</span>`; const i = k.el(sl, 'input'); i.type = 'range'; [i.min, i.max, i.step] = q; i.value = v; i.oninput = () => { cancelAnimationFrame(run); v = +i.value; draw(1); say(); }; }
    back.disabled = !n; next.textContent = n + 1 < steps.length ? 'Next' : 'Again'; dots.textContent = `${n + 1} of ${steps.length}`; say(); cancelAnimationFrame(run);
    if (still.matches) return draw(1); const t0 = performance.now(), T = s[3] || 1300; draw(0);
    const tick = t => { if (!pan.isConnected) return; const p = Math.min(1, (t - t0) / T); draw(p); if (p < 1) run = requestAnimationFrame(tick); }; run = requestAnimationFrame(tick);
  }
  pan.onclick = () => { if (n + 1 < steps.length) go(n + 1); }; go(0); return { go };
}
Arcade.P = P; Arcade.pics = pics; Arcade.player = player;
// topic: [module, name] for a topic of the plan that has no game
Arcade.see = (id, h, steps, topic) => {
  pics[id] = { h, steps, topic };
  if (topic) { Arcade.pages['see-' + id] = { name: topic[1], draw(b) { b.innerHTML = ''; Arcade.intro.why(b, id); player(b, id); Arcade.intro.recall(b, id); Arcade.kit.el(b, 'p', 'seefoot', '<a class="big" href="#plan">Learning plan</a> <a href="#pictures">All diagrams</a>'); } }; return; }
  const g = Arcade.games.find(x => x.id === id);
  Arcade.pages['see-' + id] = { name: g.name + ': diagram', draw(b) { b.innerHTML = ''; Arcade.intro.why(b, id); player(b, id); Arcade.kit.el(b, 'p', 'seefoot', `<a class="big" href="#${id}">Practise ${g.name}</a> <a href="#pictures">All diagrams</a>`); } };
};
Arcade.pages.pictures = { name: 'Animated diagrams', draw(b) {
  b.innerHTML = '<p>Each one goes through the method step by step, and takes about a minute. Many end with a slider, so you can change a value and see the effect.</p>';
  for (const m in Arcade.mods) { const gs = Arcade.games.filter(g => g.mod === m && pics[g.id]); const ts = Object.keys(pics).filter(i => pics[i].topic && pics[i].topic[0] === m); if (gs.length) Arcade.kit.el(b, 'section', 'seelist', `<h3>${Arcade.mods[m][0]}</h3>${gs.map(g => `<a href="#see-${g.id}" style="--c:${Arcade.mods[m][1]}"><b>${g.name}</b><small>${pics[g.id].steps.length} steps</small></a>`).join('')}${ts.map(i => `<a href="#see-${i}" style="--c:${Arcade.mods[m][1]}"><b>${pics[i].topic[1]}</b><small>${pics[i].steps.length} steps</small></a>`).join('')}`); }
} };
}
