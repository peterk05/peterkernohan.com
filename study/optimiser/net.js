// The network: every topic as a point, joined to what it builds on and to what it has been asked with, plus the ideas gathered in lessons.
// Links come from the courses' own records. Papers kept unseen are left out, so a link never gives one away. No page code.
const Net = (() => {
  function links(c) {                                                  // within one course: [a, b, weight, kind]
    const L = new Map(), id = (a, b) => [a, b].sort().join('|'), ok = new Set(c.topics.map(t => t.id)), P = Formula.era(c).filter(p => !p.sealed), n = {};
    P.forEach(p => p.qs.forEach(q => { const T = Object.keys(q.p).filter(t => ok.has(t) && q.p[t] > 0); T.forEach((a, i) => { n[a] = (n[a] || 0) + 1; T.slice(i + 1).forEach(b => { const k = id(a, b); L.set(k, (L.get(k) || 0) + 1); }); }); }));
    const all = [...L].filter(([, v]) => v >= Math.min(2, P.length)).map(([k, v]) => { const [a, b] = k.split('|'); return { a, b, w: v / Math.sqrt(n[a] * n[b]), n: v, kind: 'with' }; }).sort((x, y) => y.w - x.w), deg = {}, out = [];
    c.topics.forEach(t => (t.needs || []).filter(x => ok.has(x) && x !== t.id).forEach(x => out.push({ a: x, b: t.id, w: 1, n: L.get(id(x, t.id)) || 0, kind: 'needs' })));
    c.topics.forEach(t => String(t.lean || '').split(/,| and /).forEach(h => {                // "helps with" notes, matched to topic names
      const w = h.toLowerCase().split(/[^a-z0-9*+]+/).filter(x => x.length > 3 || /\d|\*/.test(x)); if (!w.length) return;
      const o = c.topics.find(x => x !== t && w.every(y => x.name.toLowerCase().includes(y.replace(/s$/, '')))); if (o && !out.some(x => id(x.a, x.b) === id(t.id, o.id))) out.push({ a: t.id, b: o.id, w: 1, n: 0, kind: 'helps' }); }));
    all.forEach(e => { if (out.some(o => id(o.a, o.b) === id(e.a, e.b))) return; if ((deg[e.a] || 0) > 2 || (deg[e.b] || 0) > 2) return; deg[e.a] = (deg[e.a] || 0) + 1; deg[e.b] = (deg[e.b] || 0) + 1; out.push(e); });
    const joined = new Set(out.flatMap(o => [o.a, o.b]));               // nobody left out: the best link there is, even from one paper
    c.topics.filter(t => !joined.has(t.id)).forEach(t => { const b = [...L].filter(([k]) => k.split('|').includes(t.id)).sort((x, y) => y[1] - x[1])[0]; if (b) { const [x, y] = b[0].split('|'); out.push({ a: x, b: y, w: .3, n: b[1], kind: 'with' }); } });
    return out;
  }
  const wrap = (s, n = 17) => { const o = ['']; s.split(' ').forEach(w => { const l = o[o.length - 1]; if (l && (l + ' ' + w).length > n) o.push(w); else o[o.length - 1] = l ? l + ' ' + w : w; }); return o.length > 3 ? [...o.slice(0, 2), o[2] + '…'] : o; };
  // Places every topic. Same input, same picture. wide = room for names
  function layout(C, me, W, H, wide, LK) {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, cols = wide ? Math.min(C.length, C.length > 4 ? 3 : 2) : Math.min(2, C.length), rows = Math.ceil(C.length / cols), N = [], E = [], G = [];
    C.forEach((c, i) => {
      const T = Formula.topics(c, me), top = 34, w = W / cols, h = H / rows, box = { x0: (i % cols) * w + (wide ? 60 : 16), x1: (i % cols + 1) * w - (wide ? 60 : 16), y0: Math.floor(i / cols) * h + top + 12, y1: (Math.floor(i / cols) + 1) * h - (wide ? 44 : 16) }, cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2, sx = (box.x1 - box.x0) / 2, sy = (box.y1 - box.y0) / 2, big = Math.max(...T.map(t => t.score), 1);
      const P = T.map((t, k) => { const a = k * 2.399963, r = Math.sqrt((k + .5) / T.length); return { t, key: t.key, g: i, r: (wide ? 4 : 3) + (wide ? 7 : 5) * Math.sqrt(t.score / big), x: cx + sx * r * Math.cos(a) + rnd(), y: cy + sy * r * Math.sin(a) + rnd(), vx: 0, vy: 0, lines: wrap(t.name) }; }), at = Object.fromEntries(P.map(p => [p.t.id, p])), L = (LK ? LK.map(l => ({ a: at[l.a.split('/')[1]], b: at[l.b.split('/')[1]], in: l.a.startsWith(c.id + '/') && l.b.startsWith(c.id + '/') })).filter(l => l.in) : links(c).map(l => ({ ...l, a: at[l.a], b: at[l.b] })));
      const gx = wide === 1 ? 96 : wide ? 118 : 34, gy = wide ? 58 : 34;                 // room each topic wants, wider than tall because of its name
      for (let s = 0; s < 420; s++) { const k = 1 - s / 420;
        for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) { const p = P[a], q = P[b], dx = (p.x - q.x) / gx, dy = (p.y - q.y) / gy, d = Math.hypot(dx, dy) || .01; if (d < 1.9) { const f = (1.9 - d) * (d < 1 ? .3 : .06), ux = dx / d * f * gx * .5, uy = dy / d * f * gy * .5; p.x += ux; p.y += uy; q.x -= ux; q.y -= uy; } }
        L.forEach(l => { const dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.hypot(dx / gx, dy / gy) || .01, f = (d - 1.15) / d * .045 * k; l.a.x += dx * f; l.a.y += dy * f; l.b.x -= dx * f; l.b.y -= dy * f; });
        P.forEach(p => { p.x += (cx - p.x) * .006 * k; p.y += (cy - p.y) * .006 * k; const ex = (p.x - cx) / sx, ey = (p.y - cy) / sy, m = (Math.abs(ex) ** 3 + Math.abs(ey) ** 3) ** (1 / 3); if (m > 1) { p.x = cx + ex / m * sx; p.y = cy + ey / m * sy; } }); }
      if (LK) { const X = P.map(p => p.x), Y = P.map(p => p.y), px = wide ? 44 : 16, py = 14, b = { x0: (i % cols) * w + px, x1: (i % cols + 1) * w - px, y0: Math.floor(i / cols) * h + (C.length > 1 ? 44 : 24), y1: (Math.floor(i / cols) + 1) * h - (wide ? 50 : py + 12) }, fit = (v, lo, hi, a, z) => a + (z - a) * (hi > lo ? (v - lo) / (hi - lo) : .5), mx = [Math.min(...X), Math.max(...X)], my = [Math.min(...Y), Math.max(...Y)]; P.forEach(p => { p.x = fit(p.x, ...mx, b.x0, b.x1); p.y = fit(p.y, ...my, b.y0, b.y1); }); }   // use all the room there is
      if (LK && C.length > 1) {                                         // all exams at once: four petals round the middle
        const row = Math.floor(i / cols), sx = i % cols ? 1 : -1, sy = row ? 1 : -1, qx = W / cols * (i % cols + .5), qy = 34 + (H - 68) / rows * (row + .5), hw = W / cols / 2, hh = (H - 68) / rows / 2, th = Math.atan2(sy * hh, sx * hw), A = Math.hypot(hw, hh) * .68, B = Math.min(hw, hh) * .8, xs = P.map(p => p.x), ys = P.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        P.forEach(p => { const u = 2 * (p.x - x0) / (x1 - x0 || 1) - 1, v = 2 * (p.y - y0) / (y1 - y0 || 1) - 1, X = u * Math.sqrt(1 - v * v / 2) * A, Y = v * Math.sqrt(1 - u * u / 2) * B; p.x = Math.max(12, Math.min(W - 12, qx + X * Math.cos(th) - Y * Math.sin(th))); p.y = Math.max(38, Math.min(H - 38, qy + X * Math.sin(th) + Y * Math.cos(th))); });
      }
      N.push(...P); E.push(...L); G.push({ c, cx, cy, rx: w * .56, ry: h * .56, x: (i % cols) * w + w / 2, y: LK && Math.floor(i / cols) ? H - 10 : Math.floor(i / cols) * h + 20 });
    });
    if (LK && C.length > 1) { const D = wide ? 34 : 30;                    // no two points closer than a fingertip can tell apart
      for (let s = 0; s < 200; s++) { let hit = 0; for (let a = 0; a < N.length; a++) for (let b = a + 1; b < N.length; b++) { const p = N[a], q = N[b], dx = p.x - q.x || .1, dy = p.y - q.y, d = Math.hypot(dx, dy); if (d < D) { hit = 1; const f = (D - d) / d * .52; p.x += dx * f; p.y += dy * f; q.x -= dx * f; q.y -= dy * f; } } N.forEach(p => { p.x = Math.max(12, Math.min(W - 12, p.x)); p.y = Math.max(38, Math.min(H - 38, p.y)); }); if (!hit) break; } }
    return { N, E, G };
  }
  // Where each name goes: the side with the least in its way. rank says who chooses first; spare = leave a name out rather than let it cover another
  function names(N, rank, W, H, size, gap, spare, taken = []) {
    const put = taken.slice(), out = {}, hit = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])), lh = size * 1.12, dots = N.map(n => [n.x - 8, n.y - 8, n.x + 8, n.y + 8]);
    N.map((n, i) => i).filter(i => rank(N[i]) > 0).sort((a, b) => rank(N[b]) - rank(N[a])).forEach(i => { const n = N[i], w = Math.max(...n.lines.map(l => l.length)) * size * .55, h = n.lines.length * lh, g = gap;
      const best = [['middle', 0, g + size * .85, -w / 2, g], ['middle', 0, -g - h + size * .85, -w / 2, -g - h], ['start', g, -h / 2 + size * .85, g, -h / 2], ['end', -g, -h / 2 + size * .85, -g - w, -h / 2]].map(([an, x, y, l, t], k) => { const b = [n.x + l, n.y + t, n.x + l + w, n.y + t + h], out = Math.max(0, -12 - b[0]) + Math.max(0, b[2] - W - 12) + Math.max(0, b[3] - H) + Math.max(0, 2 - b[1]), txt = put.reduce((s, q) => s + hit(b, q), 0), dot = dots.reduce((s, q, j) => s + (j === i ? 0 : hit(b, q)), 0); return { an, x, y, b, txt: txt > 4, over: out > 6, bad: txt > 4 || out > 6 || dot > 130, c: 4 * txt + 2 * dot + 30 * out + k * 6 }; }).sort((a, b) => a.c - b.c)[0];
      if (spare && best.bad && rank(n) < 9 && !(put.length < taken.length + 12 && !best.txt && !best.over)) return; put.push(best.b); out[n.key] = best; });
    return out;
  }
  return { links, layout, names };
})();
if (typeof module !== 'undefined') module.exports = Net;
