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
  function layout(C, me, W, H, wide) {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, cols = wide ? Math.min(C.length, C.length > 4 ? 3 : 2) : Math.min(2, C.length), rows = Math.ceil(C.length / cols), N = [], E = [], G = [];
    C.forEach((c, i) => {
      const T = Formula.topics(c, me), top = 34, w = W / cols, h = H / rows, box = { x0: (i % cols) * w + (wide ? 60 : 16), x1: (i % cols + 1) * w - (wide ? 60 : 16), y0: Math.floor(i / cols) * h + top + 12, y1: (Math.floor(i / cols) + 1) * h - (wide ? 44 : 16) }, cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2, sx = (box.x1 - box.x0) / 2, sy = (box.y1 - box.y0) / 2, big = Math.max(...T.map(t => t.score), 1);
      const P = T.map((t, k) => { const a = k * 2.399963, r = Math.sqrt((k + .5) / T.length); return { t, key: t.key, g: i, r: (wide ? 4 : 3) + (wide ? 7 : 5) * Math.sqrt(t.score / big), x: cx + sx * r * Math.cos(a) + rnd(), y: cy + sy * r * Math.sin(a) + rnd(), vx: 0, vy: 0, lines: wrap(t.name) }; }), at = Object.fromEntries(P.map(p => [p.t.id, p])), L = links(c).map(l => ({ ...l, a: at[l.a], b: at[l.b] }));
      const gx = wide === 1 ? 96 : wide ? 118 : 34, gy = wide ? 58 : 34;                 // room each topic wants, wider than tall because of its name
      for (let s = 0; s < 420; s++) { const k = 1 - s / 420;
        for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) { const p = P[a], q = P[b], dx = (p.x - q.x) / gx, dy = (p.y - q.y) / gy, d = Math.hypot(dx, dy) || .01; if (d < 1.9) { const f = (1.9 - d) * (d < 1 ? .3 : .06), ux = dx / d * f * gx * .5, uy = dy / d * f * gy * .5; p.x += ux; p.y += uy; q.x -= ux; q.y -= uy; } }
        L.forEach(l => { const dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.hypot(dx / gx, dy / gy) || .01, f = (d - 1.15) / d * .045 * k; l.a.x += dx * f; l.a.y += dy * f; l.b.x -= dx * f; l.b.y -= dy * f; });
        P.forEach(p => { p.x += (cx - p.x) * .006 * k; p.y += (cy - p.y) * .006 * k; const ex = (p.x - cx) / sx, ey = (p.y - cy) / sy, m = (Math.abs(ex) ** 3 + Math.abs(ey) ** 3) ** (1 / 3); if (m > 1) { p.x = cx + ex / m * sx; p.y = cy + ey / m * sy; } }); }
      N.push(...P); E.push(...L); G.push({ c, cx, cy, rx: w * .56, ry: h * .56, x: (i % cols) * w + w / 2, y: Math.floor(i / cols) * h + 20 });
    });
    return { N, E, G };
  }
  return { links, layout };
})();
if (typeof module !== 'undefined') module.exports = Net;
