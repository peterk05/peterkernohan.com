{
const R = .1, Lh = .25;
const step = (p, a, b, dt) => { const v = R * (a + b) / 2, w = R * (a - b) / (2 * Lh); if (Math.abs(w) < 1e-9) return { x: p.x + v * dt * Math.cos(p.t), y: p.y + v * dt * Math.sin(p.t), t: p.t }; const q = p.t + w * dt; return { x: p.x + v / w * (Math.sin(q) - Math.sin(p.t)), y: p.y - v / w * (Math.cos(q) - Math.cos(p.t)), t: q }; };
// legs are [right wheel, left wheel, seconds]
const L = [
  { t: 'Drive straight to the target.', a: [[5, 5, 4]], p: [1, 1.5, 0], w: 'Equal speeds: no turn. Speed = 0.1 &times; (5 + 5) &divide; 2 = 0.5 m/s, for 4 s, is 2 m.' },
  { t: 'Reach the target on one arc, turning left.', a: [[5, 3, 4]], p: [1.5, .8, 0], w: 'The right wheel is faster, so the robot curves left. Radius = speed &divide; turn rate = 0.4 &divide; 0.4 = 1 m.' },
  { t: 'Rotate on the spot, then drive to the target.', a: [[2, -2, 2], [6, 6, 3]], p: [2, .6, 0], w: 'Equal and opposite speeds: the centre stays still and only the angle changes. 0.8 rad/s for 2 s is about a quarter turn.' },
  { t: 'Reverse to the target without turning round.', a: [[-4, -4, 5]], p: [3, 1.5, 0], w: 'Two negative speeds: same sums, backwards.' },
  { t: 'Reach the target without hitting the obstacle.', a: [[3, 5, 4], [5, 5, 2]], p: [.6, .6, Math.PI / 2], block: [[1.7, .9]], w: 'The left wheel is faster, so it curves right. After a quarter turn, equal speeds take it straight across.' },
  { t: 'Reach the target with a final heading of 90&deg;.', a: [[5, 5, 4], [2, -2, 2]], p: [.6, 1, 0], face: Math.PI / 2, w: 'Drive first, then rotate. A differential drive robot can always do these one at a time, which is why it is easy to control.' }
];
const goalOf = l => l.a.reduce((p, a) => step(p, ...a), { x: l.p[0], y: l.p[1], t: l.p[2] });
Arcade.driveTest = { L, goalOf, step };
Arcade.add({
  id: 'sleigh-bot', free: true, mod: 'CS422', name: 'Differential drive', tag: 'Wheel speeds, linear and angular velocity', rounds: L.length,
  idea: `<p>Here r = 0.1 m is the wheel radius and l = 0.25 m is the distance from the centre to each wheel. &phi;&#775;<sub>R</sub> and &phi;&#775;<sub>L</sub> are the wheel speeds in rad/s.</p><p>v = <code>r(&phi;&#775;<sub>R</sub> + &phi;&#775;<sub>L</sub>) / 2</code><br>&omega; = <code>r(&phi;&#775;<sub>R</sub> &minus; &phi;&#775;<sub>L</sub>) / 2l</code>, positive anticlockwise</p><p>Turning radius = v &divide; &omega;.</p>`,
  make(n, B, api, r, k) {
    const lv = L[n], goal = goalOf(lv), s0 = { x: lv.p[0], y: lv.p[1], t: lv.p[2] }; let trail = [], pos = s0, raf = 0, busy = false, won = false;
    k.el(B, 'p', 'ask', lv.t); const pan = k.el(B, 'div', 'pan stick'), legs = [];
    const S = 90, W = 360, H = 270, X = p => p.x * S, Y = p => H - p.y * S;
    const draw = () => {
      let g = ''; for (let i = 1; i < 4; i++) g += `<path d="M${i * S} 0V${H}" stroke="currentColor" opacity=".15"/>`; for (let i = 1; i < 3; i++) g += `<path d="M0 ${i * S}H${W}" stroke="currentColor" opacity=".15"/>`;
      (lv.block || []).forEach(([x, y]) => g += `<rect x="${x * S - 17}" y="${H - y * S - 17}" width="34" height="34" fill="#5b6875"/>`);
      g += `<g transform="translate(${X(goal)} ${Y(goal)})"><circle r="18" fill="none" stroke="#c8372d" stroke-width="2"/><path d="M-26 0H26M0-26V26" stroke="#c8372d" stroke-width="1.500"/>${lv.face != null ? '<path d="M0-24V-42M-6-35L0-43L6-35" stroke="#b42318" stroke-width="3" fill="none"/>' : ''}</g>`;
      if (trail.length) g += `<path d="M${trail.map(p => X(p).toFixed(1) + ' ' + Y(p).toFixed(1)).join('L')}" fill="none" stroke="#7a2fa0" stroke-width="3" stroke-dasharray="6 4"/>`;
      g += `<g transform="translate(${X(pos).toFixed(1)} ${Y(pos).toFixed(1)}) rotate(${(-pos.t * 180 / Math.PI).toFixed(1)})"><rect x="-10" y="-27" width="20" height="7" rx="3" fill="#1b2733" stroke="#fff"/><rect x="-10" y="20" width="20" height="7" rx="3" fill="#1b2733" stroke="#fff"/><rect x="-17" y="-19" width="36" height="38" rx="9" fill="#7a2fa0" stroke="#fff"/><path d="M6-9L17 0L6 9z" fill="#f0b429"/><text x="-7" y="-8" font-size="10" fill="#fff" text-anchor="middle">L</text><text x="-7" y="15" font-size="10" fill="#fff" text-anchor="middle">R</text></g>`;
      pan.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Floor plan. Robot at ${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}. Target at ${goal.x.toFixed(1)}, ${goal.y.toFixed(1)}.">${g}<text x="6" y="${H - 6}" font-size="12" fill="currentColor" opacity=".7">1 square = 1 m</text></svg>`;
    };
    lv.a.forEach((_, i) => {
      if (lv.a.length > 1) k.el(B, 'div', 'cap', i ? 'Second motion' : 'First motion'); const info = {};
      const say = () => { if (!info.e) return; const a = s[0].get(), b = s[1].get(), v = R * (a + b) / 2, w = R * (a - b) / (2 * Lh); info.e.innerHTML = `v = ${+v.toFixed(2)} m/s, &omega; = ${+w.toFixed(2)} rad/s${w && v ? `, turning radius ${+Math.abs(v / w).toFixed(2)} m` : ''}`; if (!busy && !won) { trail = []; pos = s0; draw(); } };
      const s = [k.stepper(B, '&phi;&#775;<sub>R</sub>, right wheel, rad/s', 0, -8, 8, 1, () => say()), k.stepper(B, '&phi;&#775;<sub>L</sub>, left wheel, rad/s', 0, -8, 8, 1, () => say()), k.stepper(B, 'Seconds', 2, 1, 6, 1, () => say())];
      info.e = k.el(B, 'p', 'mono', ''); legs.push(s); say();
    });
    const go = k.button(B, 'Drive', () => {
      if (busy || won) return; busy = true; api.hush(); pan.scrollIntoView({ block: 'nearest' }); const pl = legs.map(s => s.map(x => x.get())), pts = []; let p = s0, hit = null, out = false; const dt = .05;
      pl.forEach(a => { for (let i = 0; i < Math.round(a[2] / dt); i++) { p = step(p, a[0], a[1], dt); pts.push(p); if ((lv.block || []).some(q => Math.hypot(p.x - q[0], p.y - q[1]) < .4)) { hit = p; break; } } });
      if (hit) pts.length = pts.indexOf(hit) + 1; out = pts.some(q => q.x < 0 || q.x > 4 || q.y < 0 || q.y > 3); trail = [s0];
      const quick = matchMedia('(prefers-reduced-motion: reduce)').matches; let i = 0;
      const end = () => {
        busy = false; const d = Math.hypot(pos.x - goal.x, pos.y - goal.y), da = lv.face == null ? 0 : Math.abs(Math.atan2(Math.sin(pos.t - lv.face), Math.cos(pos.t - lv.face)));
        if (hit && pts.length) return api.slip('Collision with the obstacle. Use a larger radius or a longer arc.');
        if (d < .24 && da < .3) { won = true; go.remove(); return api.win(lv.w); }
        if (d < .24) return api.slip('Right place, wrong direction. Turn rate &times; seconds must come to about 1.57 rad, a quarter turn.');
        const gx = goal.x - s0.x, gy = goal.y - s0.y, far = Math.hypot(pos.x - s0.x, pos.y - s0.y) - Math.hypot(gx, gy);
        api.slip(`${out ? 'It left the floor. ' : ''}You stopped ${d.toFixed(1)} m from the target${Math.abs(far) > .2 ? far > 0 ? ', too far along' : ', short of it' : ''}. ${n === 1 ? 'To go left, the right wheel must be the faster one. The turn has to add up to a quarter circle.' : n === 4 ? 'It starts facing up. Curve right for a quarter turn, then go straight.' : 'Distance is speed &times; seconds, and angle is turn rate &times; seconds.'}`);
      };
      const tick = () => { for (let j = 0; j < (quick ? 999 : 2) && i < pts.length; j++) { pos = pts[i++]; trail.push(pos); } draw(); if (i < pts.length) raf = requestAnimationFrame(tick); else end(); }; tick();
    });
    api.onstop(() => cancelAnimationFrame(raf)); draw();
    return () => { if (busy) return; lv.a.forEach((a, i) => a.forEach((v, j) => legs[i][j].set(v))); go.click(); };
  }
});

// Mechanisms: pts, links (lists of point ids), ground (point ids pinned to the frame). Counts are worked out from the drawing.
const mech = [
  { t: 'A four-bar linkage.', pts: { a: [70, 150], b: [100, 60], c: [220, 40], d: [260, 150] }, links: ['ab', 'bc', 'cd'], gr: 'ad', w: 'One input, such as a motor on one bar, sets the position of the whole linkage.' },
  { t: 'Two bars pinned into a triangle with the ground.', pts: { a: [80, 150], b: [170, 40], c: [260, 150] }, links: ['ab', 'bc'], gr: 'ac', w: 'M = 0: this is a rigid structure. It cannot move.' },
  { t: 'Four bars and the ground.', pts: { a: [60, 150], b: [70, 70], c: [165, 30], d: [260, 70], e: [270, 150] }, links: ['ab', 'bc', 'cd', 'de'], gr: 'ae', w: 'Two inputs are needed to control it.' },
  { t: 'A crank, a rod and a sliding block.', pts: { a: [70, 120], b: [105, 60], c: [240, 120] }, links: ['ab', 'bc'], gr: 'a', slide: 'c', w: 'The block is a link, and it makes two pairs: a pin to the rod and a slide on the ground. This is a slider-crank, as in a piston engine.' },
  { t: 'Three bars meet at one pin.', pts: { a: [60, 150], b: [165, 150], c: [270, 150], t: [165, 45] }, links: ['at', 'bt', 'ct'], gr: 'abc', w: 'The top pin joins 3 bars, so it counts as 2 pairs. M is below 0: it is overconstrained, so it cannot move.' },
  { t: 'A four-bar with two extra bars.', pts: { a: [40, 150], b: [60, 65], c: [170, 40], d: [185, 150], e: [265, 70], f: [300, 150] }, links: ['ab', 'bc', 'cd', 'ce', 'ef'], gr: 'adf', w: 'The pin where 3 bars meet counts as 2 pairs. One input still controls it.' },
  { t: 'A spatial arm with joints R, R, P, R, R, R.', arm: 'RRPRRR', w: 'An open arm in 3D always comes to the sum of its joint freedoms. Six are needed to reach any position with any orientation.' },
  { t: 'A spatial arm with joints R, R, C (cylindrical).', arm: 'RRC', w: 'A cylindrical joint turns and slides separately, so it has 2 freedoms. Four inputs in total.' }
];
const free = { R: 1, P: 1, H: 1, C: 2, S: 3, E: 3 };
const count = m => { if (m.arm) return { N: m.arm.length + 1, G: m.arm.length, F: [...m.arm].reduce((s, c) => s + free[c], 0), k: 6 }; const all = m.links.concat(m.slide ? [m.slide] : []); let G = m.slide ? 1 : 0; for (const p in m.pts) G += all.filter(l => l.includes(p)).length + (m.gr.includes(p) ? 1 : 0) - 1; return { N: all.length + 1, G, F: G, k: 3 }; };
Arcade.mobTest = mech.map(m => { const c = count(m); return [m.t, c.N, c.G, c.F, c.k * (c.N - c.G - 1) + c.F]; });
const pic = m => {
  let s = ''; const bar = (p, q, i) => `<path d="M${p}L${q}" stroke="${['#7a2fa0', '#0b8a83', '#c2700a', '#2f6fe0', '#c22b4c'][i % 5]}" stroke-width="13" stroke-linecap="round"/>`, pin = p => `<circle cx="${p[0]}" cy="${p[1]}" r="6.500" fill="#fff" stroke="#1b2733" stroke-width="3"/>`;
  if (m.arm) { const n = m.arm.length, dx = 290 / n; let x = 22, y = 150; s += `<path d="M4 176H50" stroke="currentColor" stroke-width="5"/>`; [...m.arm].forEach((c, i) => { const q = [x + dx, i % 2 ? 100 : 60 + i * 6]; s += bar([x, y].join(' '), q.join(' '), i); s += `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="#1b2733" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="900" fill="#1b2733">${c}</text>`; [x, y] = q; }); s += `<path d="M${x} ${y}l12-10M${x} ${y}l12 10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`; }
  else { [...m.gr].forEach(g => { const [x, y] = m.pts[g]; s += `<path d="M${x} ${y}l-14 22h28z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M${x - 20} ${y + 23}H${x + 20}" stroke="currentColor" stroke-width="4"/>`; }); if (m.slide) { const [x, y] = m.pts[m.slide]; s += `<path d="M${x - 60} ${y + 17}H${x + 60}" stroke="currentColor" stroke-width="4"/><rect x="${x - 24}" y="${y - 15}" width="48" height="30" rx="4" fill="#c2700a"/>`; } m.links.forEach((l, i) => s += bar(m.pts[l[0]].join(' '), m.pts[l[1]].join(' '), i)); for (const p in m.pts) s += pin(m.pts[p]); }
  return `<svg viewBox="0 0 340 184" role="img" aria-label="${m.t}">${s}</svg>`;
};
Arcade.add({
  id: 'wobble-or-lock', mod: 'CS422', name: 'Mobility of a mechanism', tag: 'Count links and joints, find M', rounds: mech.length,
  idea: `<p>Mobility M is the number of independent inputs a mechanism needs.</p><p>Planar: <b>M = 3(N &minus; G &minus; 1) + &Sigma;f</b><br>Spatial: <b>M = 6(N &minus; G &minus; 1) + &Sigma;f</b></p><p>N is the number of links, counting the ground once. G is the number of joints. A pin joining k links counts as k &minus; 1. f is the freedoms of each joint: revolute or prismatic 1, cylindrical 2, spherical 3.</p>`,
  make(n, B, api, r, k) {
    const m = mech[n], c = count(m), M = c.k * (c.N - c.G - 1) + c.F; k.el(B, 'p', 'ask', m.t + ' Find N, G, the total of f, and M.'); k.el(B, 'div', 'pan', pic(m)).style.maxWidth = '480px';
    const f = k.el(B, 'p', 'mono', ''), say = () => { if (s) f.textContent = `M = ${c.k}(${s[0].get()} \u2212 ${s[1].get()} \u2212 1) + ${s[2].get()} = ${c.k * (s[0].get() - s[1].get() - 1) + s[2].get()}`; };
    let s = null; s = [k.stepper(B, 'Links, N (with the ground)', 1, 1, 12, 1, say), k.stepper(B, 'Joints, G', 0, 0, 12, 1, say), k.stepper(B, 'Freedoms added up', 0, 0, 15, 1, say)]; say();
    const multi = !m.arm && Object.keys(m.pts).some(p => m.links.filter(l => l.includes(p)).length > 2);
    const b = k.button(B, 'Check', () => {
      const v = s.map(x => x.get()), t = [c.N, c.G, c.F]; let h = '';
      if (v[0] !== t[0]) { s[0].bad(); h = v[0] === t[0] - 1 ? 'One link short. ' + (m.slide ? 'Did you count the block and the ground?' : 'Did you count the ground?') : 'Count each rigid part once, and all the ground points together as one link.'; }
      else if (v[1] !== t[1]) { s[1].bad(); h = multi && v[1] === t[1] - 1 ? 'Look for a pin where 3 bars meet. It counts as 2.' : m.slide && v[1] === t[1] - 1 ? 'The block sliding on the ground is a joint too.' : 'Count every place where two parts connect, including at the ground.'; }
      else if (v[2] !== t[2]) { s[2].bad(); h = m.arm ? 'R and P give 1 each. C gives 2.' : 'Every pin and every slide gives 1, so here the total equals G.'; }
      if (h) return api.slip(h); b.remove(); api.win(`<b>M = ${M}.</b> ${m.w}`);
    });
    return () => { [c.N, c.G, c.F].forEach((v, i) => s[i].set(v)); b.click(); };
  }
});
}
