// Moving pictures for robotics
{
const { Y, G, R, B, V, O, K, W, I, S, N, at, mid, t, r, c, l, shape, arrow, box, plot } = Arcade.P, see = Arcade.see, st = (x, y, s, o = {}) => t(x, y, s, { a: 'start', z: 14, ...o }), rad = d => d * Math.PI / 180, D = (v, n = 2) => (+v).toFixed(n).replace(/^-(0\.?0*)$/, '$1').replace('-', '&minus;');
const code = (x, y, lines, on, z = 12.5) => lines.map((s, i) => (i === on ? r(x - 5, y + i * 19 - 14, z * .605 * s.replace(/&\w+;/g, '.').length + 12, 19, Y, { x: 4 }) : '') + `<text x="${x}" y="${y + i * 19}" font-size="${z}" font-weight="600" font-family="ui-monospace,Menlo,Consolas,monospace" style="white-space:pre;fill:${i === on ? K : I}">${s}</text>`).join('');

// ---- differential drive: r 0.1, l 0.25
{
  const sim = (R1, L1, T) => { const v = .1 * (R1 + L1) / 2, w = .1 * (R1 - L1) / .5, q = []; for (let i = 0; i <= 60; i++) { const s = T * i / 60, a = w * s; q.push(Math.abs(w) < 1e-6 ? [v * s, 0, 0] : [v / w * Math.sin(a), v / w * (1 - Math.cos(a)), a]); } return q; };
  const Z = 62, bot = (x, y, a, s = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-a * 180 / Math.PI).toFixed(1)}) scale(${s})">${r(-20, -13, 40, 26, V, { x: 8 }) + shape([[10, -7], [18, 0], [10, 7]], Y) + r(-9, -20, 18, 7, K, { x: 2, s: W, w: 1 }) + r(-9, 13, 18, 7, K, { x: 2, s: W, w: 1 })}</g>`;
  const run = (R1, L1, p, x0, y0, T = 3) => { const q = sim(R1, L1, T), n = Math.round(60 * p), e = q[n]; return l(q.slice(0, n + 1).map(([x, y]) => [x0 + x * Z, y0 - y * Z]), O, 4, { d: '2 7' }) + bot(x0 + e[0] * Z, y0 - e[1] * Z, e[2]); };
  const bars = (R1, L1) => st(10, 24, 'left ' + L1, { z: 13 }) + r(66, 13, Math.abs(L1) * 9, 13, L1 < 0 ? R : G, { x: 3 }) + st(180, 24, 'right ' + R1, { z: 13 }) + r(246, 13, R1 * 9, 13, G, { x: 3 });
  see('sleigh-bot', 210, [
    ['A differential drive robot from above: two wheels, each with its own motor. With <b>equal wheel speeds</b> it drives straight.', p => bars(6, 6) + run(6, 6, p, 60, 120, 6), null, 2200],
    ['With equal and <b>opposite</b> speeds, the average is zero, so v = 0. The difference is not, so the robot rotates on the spot.', p => bars(6, -6) + run(6, -6, p, 180, 120, 2.6), null, 2200],
    ['With the <b>right wheel faster</b>, the robot follows an arc to the left. &omega; is positive, which is anticlockwise.', p => bars(8, 4) + run(8, 4, p, 90, 190, 5), null, 2400],
    ['v = r(&phi;&#775;<sub>R</sub> + &phi;&#775;<sub>L</sub>) / 2 and &omega; = r(&phi;&#775;<sub>R</sub> &minus; &phi;&#775;<sub>L</sub>) / 2l. Here l is from the <b>centre</b> to one wheel, not the distance between the wheels.', p => `<g>${bot(120, 110, Math.PI / 2, 3)}</g>` + l([[120, 110], [173, 110]], R, 4) + t(147, 100, 'l', { z: 18, c: W }) + arrow(120, 60, 120, 22, I, 3, p) + st(205, 80, 'average') + st(205, 98, 'goes forward', { c: S }) + st(205, 136, 'difference') + st(205, 154, 'turns', { c: S })],
    [v => { const V1 = .1 * (6 + v) / 2, w = .1 * (6 - v) / .5; return `&phi;&#775;<sub>R</sub> = 6 and &phi;&#775;<sub>L</sub> = ${D(v, 0)} rad/s, r = 0.1 m, l = 0.25 m. So v = ${D(V1)} m/s and &omega; = ${D(w)} rad/s. ${Math.abs(w) < 1e-9 ? '&omega; = 0, so it drives straight.' : `Turning radius = v &divide; &omega; = ${D(Math.abs(V1 / w))} m.`}`; }, (p, v) => bars(6, v) + run(6, v, 1, 170, v > 6 ? 70 : 170, 3), [-6, 9, 1, 2, 'Left wheel, rad/s']]
  ]);
}

// ---- mobility
{
  const four = (a, ox = 110, oy = 150, s = 1) => { const A = [ox, oy], D1 = [ox + 110 * s, oy], P = [ox + 38 * s * Math.cos(a), oy - 38 * s * Math.sin(a)], b = 100 * s, d = 78 * s, dx = D1[0] - P[0], dy = D1[1] - P[1], q = Math.hypot(dx, dy), e = (b * b - d * d + q * q) / (2 * q), h = Math.sqrt(Math.max(0, b * b - e * e)), Q = [P[0] + e * dx / q + h * dy / q, P[1] + e * dy / q - h * dx / q]; return [A, P, Q, D1]; };
  const bar = (a, b, col) => l([a, b], col, 11), pin = q => c(q[0], q[1], 5.5, W, { s: K }), gnd = q => shape([q, [q[0] - 14, q[1] + 20], [q[0] + 14, q[1] + 20]], S);
  const linkage = (q, cols = [G, B, O]) => gnd(q[0]) + gnd(q[q.length - 1]) + l([[20, q[0][1] + 21], [340, q[0][1] + 21]], S, 3) + q.slice(1).map((e, i) => bar(q[i], e, cols[i % 3])).join('') + q.map(pin).join('');
  see('wobble-or-lock', 206, [
    ['Mobility M is the number of independent inputs a mechanism needs. One free link in the plane has <b>3 freedoms</b>: two translations and one rotation.', p => { const a = p * 2 * Math.PI, x = 180 + (p < .33 ? 60 * Math.sin(p * 3 * 2 * Math.PI) : 0), y = 100 + (p >= .33 && p < .66 ? 40 * Math.sin((p - .33) * 3 * 2 * Math.PI) : 0), g = p >= .66 ? (p - .66) * 3 * Math.PI : 0; return bar([x - 50 * Math.cos(g), y - 50 * Math.sin(g)], [x + 50 * Math.cos(g), y + 50 * Math.sin(g)], G) + t(180, 190, p < .33 ? 'slide' : p < .66 ? 'slide in y' : 'turn'); }, null, 3600],
    ['Join one end to the ground with a revolute joint. It can only rotate, so the joint <b>removes 2</b> freedoms and leaves 1.', p => { const a = .5 + 1.1 * Math.sin(p * 2 * Math.PI), q = [180, 150]; return gnd(q) + bar(q, [180 + 100 * Math.cos(a), 150 - 100 * Math.sin(a)], G) + pin(q); }, null, 2400],
    ['A four-bar linkage. Links, N: three bars plus the <b>ground, counted once</b>, so N = 4. Joints: G = 4.', p => { const q = four(1); return linkage(q) + ['1', '2', '3'].map((s, i) => t((q[i][0] + q[i + 1][0]) / 2 + [-18, -6, 18][i], (q[i][1] + q[i + 1][1]) / 2 + [0, -12, 6][i], s, { z: 17 })).join('') + t(180, 194, '4: the ground', { z: 14 }); }],
    ['M = 3(N &minus; G &minus; 1) + &Sigma;f = 3(4 &minus; 4 &minus; 1) + 4 = <b>1</b>. One input, turning the green link, sets the position of every other link.', p => linkage(four(1 + p * 2 * Math.PI)), null, 4200],
    ['Three links and three pins: 3(3 &minus; 3 &minus; 1) + 3 = <b>0</b>. It cannot move, so it is a structure and not a mechanism.', p => { const x = Math.sin(p * 30) * 2 * (1 - p); return linkage([[110 + 0, 150], [180 + x, 46], [250, 150]]) + t(180, 194, 'M = 0', { z: 17 }); }],
    ['A pin that joins three links counts as <b>two joints</b>. In general, a pin joining k links is k &minus; 1 joints.', p => { const m = [180, 100], g = 18 * at(p, .3, .8); return bar(m, [80, 150], G) + bar(m, [280, 150], B) + bar([m[0], m[1] - g], [180, 26], O) + c(180, 100 - g / 2, 9 + g / 2, 'none', { s: R, w: 3 }) + pin(m) + (g > 2 ? pin([m[0], m[1] - g]) : '') + t(180, 190, '3 bars, so 3 &minus; 1 = 2 joints', { o: p }); }]
  ]);
}

// ---- A* and Dijkstra
{
  const q = { S: [40, 90], A: [130, 40], B: [216, 96], G: [320, 60], X: [84, 164] }, e = [['S', 'A', 1], ['S', 'B', 4], ['A', 'B', 2], ['A', 'G', 6], ['B', 'G', 1], ['S', 'X', 2]], h = { S: 4, A: 3, B: 1, G: 0, X: 5 };
  const map = (g, shut, now, path = [], star = 0) => e.map(([a, b, w]) => { const on = path.includes(a + b), [x, y] = q[a], [u, v] = q[b]; return l([q[a], q[b]], on ? R : N, on ? 6 : 4) + c((x + u) / 2, (y + v) / 2, 10, 'var(--card)') + t((x + u) / 2, (y + v) / 2 + 5, w, { z: 14 }); }).join('') + Object.keys(q).map(k => { const [x, y] = q[k], s = shut.includes(k), n = k === now; return c(x, y, 17, n ? Y : s ? G : 'var(--card)', { s: I, w: 2.5 }) + t(x, y + 6, k, { c: n ? K : s ? W : I }) + (g[k] != null ? t(k === 'X' ? x + (star ? 54 : 30) : x, k === 'X' ? y + 5 : y - 24, star ? `${g[k]}+${h[k]}=${g[k] + h[k]}` : g[k], { z: 14, c: 'var(--bad)' }) : star === 2 ? t(x, y - 24, 'h ' + h[k], { z: 14, c: S }) : ''); }).join('');
  const key = c(140, 196, 7, G) + st(152, 201, 'closed', { z: 13 }) + c(216, 196, 7, Y) + st(228, 201, 'expanded now', { z: 13 });
  see('snow-route', 210, [
    ['Find the cheapest path from S to G. The numbers on the edges are costs. Start with S in the <b>open list</b>, at cost 0, and look at its neighbours.', p => map(p > .5 ? { S: 0, A: 1, B: 4, X: 2 } : { S: 0 }, [], 'S') + key],
    ['Move S to the closed list. Expand the open node with the lowest cost: A, at 1. Through A, B costs 1 + 2 = 3, which is less than 4, so <b>update</b> its cost and its parent. G costs 7.', p => map(p > .5 ? { S: 0, A: 1, B: 3, X: 2, G: 7 } : { S: 0, A: 1, B: 4, X: 2 }, ['S'], 'A') + key],
    ['G is in the open list at 7, but <b>do not stop yet</b>. X, at 2, is lowest, so expand it. It leads nowhere. Then expand B, at 3. Through B, G costs only 4.', p => map(p > .6 ? { S: 0, A: 1, B: 3, X: 2, G: 4 } : { S: 0, A: 1, B: 3, X: 2, G: 7 }, p > .4 ? ['S', 'A', 'X'] : ['S', 'A'], p > .4 ? 'B' : 'X') + key, null, 2200],
    ['G is now the lowest in the open list, so expand it and <b>stop</b>. Follow the parents back: G, B, A, S. The cost is 4. This is Dijkstra.', p => map({ S: 0, A: 1, B: 3, X: 2, G: 4 }, ['S', 'A', 'X', 'B'], 'G', p > .75 ? ['BG', 'AB', 'SA'] : p > .5 ? ['BG', 'AB'] : p > .25 ? ['BG'] : []) + key, null, 1900],
    ['<b>A*</b> expands the lowest <b>f = g + h</b>, where h estimates the cost left to the goal. X has a low g but f = 2 + 5 = 7, so A* never expands it.', p => map({ S: 0, A: 1, B: 3, X: 2, G: 4 }, ['S', 'A', 'B'], 'G', p > .5 ? ['BG', 'AB', 'SA'] : [], 1) + key],
    ['h must <b>never overestimate</b> the true remaining cost. If h(B) were 9, B would not be expanded in time and the cheapest path would be missed.', p => map({ S: 0, A: 1, B: 3, G: 7 }, ['S'], 'A', p > .5 ? ['AG', 'SA'] : []) + t(216, 146, p > .3 ? 'h = 9? Too high' : '', { z: 14, c: 'var(--bad)' }) + key]
  ]);
}

// ---- PID
{
  const run = (P, I1, D1, T = 8) => { let x = 0, v = 0, s = 0; const q = [[0, 0]]; for (let i = 0; i < T * 400; i++) { const e = 1 - x; s += e / 400; const a = P * e + I1 * s - (D1 + 1) * v - 5; v += a / 400; x += v / 400; if (x < 0) { x = 0; if (v < 0) v = 0; } if (i % 16 === 15) q.push([(i + 1) / 400, Math.min(1.9, x)]); } return q; };
  const X = u => 100 + u * 31, Yy = v => 160 - v * 80, ax = l([[100, 20], [100, 160], [350, 160]], I, 2) + l([[100, Yy(1)], [350, Yy(1)]], R, 2, { d: '6 5' }) + t(350, Yy(1) - 6, 'target', { a: 'end', z: 13 }) + t(350, 178, 'time', { a: 'end', z: 13, c: S });
  const pic = (q, p, col = B) => { const n = Math.max(1, Math.round((q.length - 1) * p)), x = q[n][1]; return ax + l(q.slice(0, n + 1).map(([a, b]) => [X(a), Yy(b)]), col, 3.5) + l([[20, 164], [80, 164]], S, 4) + l([[50, 164], [50, Yy(x) + 14]], N, 6) + l([[14, Yy(1)], [86, Yy(1)]], R, 2, { d: '4 4' }) + box(28, Yy(x) - 14, 44, 28, 'load', O, { z: 12 }); };
  const a1 = run(12, 0, 0), a2 = run(12, 0, 5), a3 = run(12, 14, 5), a4 = run(12, 60, 1);
  see('steady-arm', 190, [
    ['A vertical axis must raise a load to the set point (red) and hold it. <b>P</b> gives an output proportional to the <b>error</b>. Alone, the response oscillates.', p => pic(a1, p), null, 4200],
    ['Add <b>D</b>. It responds to the rate of change of the error, so it adds damping. The oscillation stops, but the load settles <b>below</b> the set point.', p => pic(a2, p), null, 4200],
    ['This is the <b>steady-state error</b>. With zero error, P gives zero output, and nothing would support the load. So the error settles at the size P needs to hold it.', p => pic(a2, 1) + arrow(300, Yy(1), 300, Yy(a2[a2.length - 1][1]), R, 3, p) + t(300, Yy(.25), 'steady-state error', { z: 14, o: p })],
    ['Add <b>I</b>. It accumulates the error over time, so its output keeps changing until the error is <b>zero</b>.', p => pic(a3, p), null, 4200],
    [v => `PD control with D = 5. Steady-state error = load &divide; P = 5 &divide; ${v} = ${D(5 / v)}. ${v < 15 ? 'More P makes it smaller, but <b>never zero</b>.' : 'Smaller, but not zero, and the response starts to oscillate.'}`, (p, v) => pic(run(v, 0, 5), 1), [7, 60, 1, 8, 'P']]
  ]);
}

// ---- stability
{
  const F4 = { 1: [130, 50], 2: [230, 50], 3: [130, 160], 4: [230, 160] }, F6 = { 1: [120, 46], 2: [120, 105], 3: [120, 164], 4: [240, 46], 5: [240, 105], 6: [240, 164] };
  const inside = (q, x, y) => { let s = 0; for (let i = 0; i < q.length; i++) { const [a, b] = q[i], [u, v] = q[(i + 1) % q.length], z = (u - a) * (y - b) - (v - b) * (x - a); if (z * s < -1e-6) return false; if (Math.abs(z) > 1e-6) s = z; } return true; };
  const pic = (F, up, cg = [180, 105], o = 1) => { const dn = Object.keys(F).filter(k => !up.includes(+k)).map(k => F[k]), mx = dn.reduce((a, b) => a + b[0], 0) / dn.length, my = dn.reduce((a, b) => a + b[1], 0) / dn.length, q = dn.slice().sort((a, b) => Math.atan2(a[1] - my, a[0] - mx) - Math.atan2(b[1] - my, b[0] - mx)), ok = dn.length > 2 && inside(q, ...cg); return (dn.length > 2 ? shape(q, ok ? G : R, { o: .3 * o }) : l(q, R, 5, { o })) + r(150, 40, 60, 130, 'none', { s: N, x: 16 }) + Object.keys(F).map(k => c(...F[k], 14, up.includes(+k) ? 'var(--card)' : B, { s: I }) + t(F[k][0], F[k][1] + 5, k, { c: up.includes(+k) ? I : W, z: 14 })).join('') + c(...cg, 7, R, { s: W }) + t(180, 24, 'front', { z: 12, c: S }); };
  see('dont-fall-over', 200, [
    ['A four-legged robot from above. Feet on the ground are blue and the centre of gravity is red. The feet form the <b>support polygon</b>. If the centre of gravity is inside it, the robot is statically stable.', p => pic(F4, [], [180, 105], p)],
    ['Lift foot 1. The support polygon is now a triangle, with the centre of gravity on its edge. So the robot must <b>shift its body</b> before it lifts the foot.', p => pic(F4, p > .6 ? [1] : [], [mid(180, 196, at(p, 0, .5)), mid(105, 122, at(p, 0, .5))]), null, 1900],
    ['The gait (1-4, 2-3) is a trot. A <b>hyphen</b> means together and a <b>comma</b> separates the steps. With two feet down there is only a <b>line</b> of support, so it is not statically stable.', p => pic(F4, Math.floor(p * 3.99) % 2 ? [2, 3] : [1, 4]), null, 3200],
    ['A trotting robot must keep moving to stay up. That is <b>dynamic</b> stability. If it could stop at any moment without falling, it would be <b>statically</b> stable.', p => pic(F4, [1, 4], [180 + 14 * Math.sin(p * 12) * (1 - p), 105])],
    ['Six legs can lift <b>three</b> at a time, (1-3-5, 2-4-6), and keep a support triangle with the centre of gravity inside. So a tripod gait is statically stable.', p => pic(F6, Math.floor(p * 3.99) % 2 ? [2, 4, 6] : [1, 3, 5]), null, 3200]
  ]);
}

// ---- ROS names
{
  const tree = r(14, 20, 332, 160, 'none', { s: N, x: 12 }) + st(26, 42, '/ &nbsp;(root)', { z: 13 }) + r(60, 54, 272, 112, 'none', { s: V, x: 12 }) + st(72, 76, 'robot1 &nbsp;(namespace)', { z: 13 }) + r(150, 92, 170, 62, 'none', { s: G, x: 12 }) + st(162, 112, 'camera &nbsp;(node)', { z: 13 });
  const tag = (x, y, s, o = 1, col = Y) => box(x, y, 64, 26, s, col, { z: 14, o }), ans = (s, p) => t(180, 206, s, { z: 18, m: 1, o: at(p, .7, 1) });
  see('name-tags', 216, [
    ['A node called camera in the <b>namespace</b> robot1. Every topic has one full name, which starts with a slash.', p => `<g opacity="${p}">${tree}</g>`],
    ['<b>Relative name.</b> The node uses <code>scan</code>, so the namespace goes in front: /robot1/scan.', p => tree + tag(mid(230, 74, p), mid(120, 124, p), 'scan') + ans('/robot1/scan', p), null, 1700],
    ['<b>Absolute name.</b> The node uses <code>/scan</code>. It starts with a slash, so it is already complete and the namespace is ignored.', p => tree + tag(mid(230, 270, p), mid(120, 24, p), '/scan') + ans('/scan', p), null, 1700],
    ['<b>Private name.</b> The node uses <code>~/scan</code>, so the namespace <b>and</b> the node name go in front.', p => tree + tag(mid(74, 230, p), mid(24, 122, p), '~/scan') + ans('/robot1/camera/scan', p), null, 1700],
    ['Two robots run the <b>same node</b>. Different namespaces keep their topics separate. Set one with <code>__ns:=/robot2</code>.', p => [0, 1].map(i => r(14 + i * 172, 34, 158, 120, 'none', { s: V, x: 12 }) + t(93 + i * 172, 58, 'robot' + (i + 1), { z: 14 }) + tag(60 + i * 172, 74, 'camera', 1, G) + tag(60 + i * 172, 114, 'scan', at(p, i * .3, i * .3 + .4))).join('') + t(93, 184, '/robot1/scan', { z: 13, m: 1 }) + t(265, 184, '/robot2/scan', { z: 13, m: 1 })],
    ['A <b>remap</b> such as <code>-r scan:=/laser</code> replaces the name first. Then apply the same rules to the new name. /laser starts with a slash, so it is already complete.', p => tag(20, 80, 'scan') + arrow(90, 93, 138, 93, I, 3, at(p, 0, .3)) + tag(144, 80, '/laser', at(p, .3, .5), O) + arrow(214, 93, 262, 93, I, 3, at(p, .5, .8)) + tag(268, 80, '/laser', at(p, .8, 1), G) + t(114, 74, 'swap', { z: 13, c: S }) + t(238, 74, 'rules', { z: 13, c: S })]
  ]);
}

// ---- DH: four moves from one frame to the next
{
  const mul = (A, B1) => A.map((a, i) => B1[0].map((_, j) => a.reduce((s, x, k) => s + x * B1[k][j], 0))), rz = a => [[Math.cos(a), -Math.sin(a), 0, 0], [Math.sin(a), Math.cos(a), 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], rx = a => [[1, 0, 0, 0], [0, Math.cos(a), -Math.sin(a), 0], [0, Math.sin(a), Math.cos(a), 0], [0, 0, 0, 1]], tr = (x, z) => [[1, 0, 0, x], [0, 1, 0, 0], [0, 0, 1, z], [0, 0, 0, 1]], ID = rz(0);
  const pj = ([x, y, z]) => [120 + 62 * (-.62 * x + .95 * y), 148 + 62 * (.42 * x + .18 * y - z)], pt = (M, q) => pj([0, 1, 2].map(i => M[i][0] * q[0] + M[i][1] * q[1] + M[i][2] * q[2] + M[i][3]));
  const frame = (M, o = 1, n = '') => { const a = pt(M, [0, 0, 0]); return [['X', [.8, 0, 0], R], ['Y', [0, .8, 0], G], ['Z', [0, 0, .8], B]].map(([s, q, col]) => { const b = pt(M, q), d = pt(M, q.map(v => v * 1.22)); return arrow(...a, ...b, col, 3.5, 1, { o }) + (o > .5 ? t(d[0], d[1] + 5, s + n, { z: 13, o }) : ''); }).join(''); };
  const th = rad(60), step = (a, d, L, al) => mul(mul(rz(th * a), tr(1.9 * L, 1.1 * d)), rx(rad(90) * al)), ghost = frame(ID, .3), line = (a, b, o = 1) => l([pj(a), pj(b)], S, 3, { d: '5 5', o }), dir = [Math.cos(th), Math.sin(th)];
  const lab = (s, p) => t(180, 200, s, { z: 17 });
  see('link-by-link', 208, [
    ['Every joint has its own frame. <b>Z</b> (blue) is the axis the joint turns about or slides along. Four DH parameters take you from one frame to the next.', p => frame(ID, p)],
    ['<b>&theta;</b>: rotation about the old Z, until the old X is parallel to the new X.', p => ghost + frame(step(p, 0, 0, 0)) + lab('&theta;: turn about Z')],
    ['<b>D</b>: distance along the old Z.', p => ghost + line([0, 0, 0], [0, 0, 1.1 * p]) + frame(step(1, p, 0, 0)) + lab('D: along Z')],
    ['<b>L</b>: distance along the new X. This is the link length.', p => ghost + line([0, 0, 0], [0, 0, 1.1]) + line([0, 0, 1.1], [dir[0] * 1.9 * p, dir[1] * 1.9 * p, 1.1]) + frame(step(1, 1, p, 0)) + lab('L: along X')],
    ['<b>&alpha;</b>: rotation about the new X, until the old Z is parallel to the new Z. The four values are one row of the DH table.', p => ghost + line([0, 0, 0], [0, 0, 1.1]) + line([0, 0, 1.1], [dir[0] * 1.9, dir[1] * 1.9, 1.1]) + frame(step(1, 1, 1, p)) + lab('&alpha;: twist about X')],
    [v => { const x = 2 * Math.cos(rad(30)) + 1.5 * Math.cos(rad(30 + v)), y = 2 * Math.sin(rad(30)) + 1.5 * Math.sin(rad(30 + v)); return `A flat arm, L = 2 then 1.5, &theta;1 = 30&deg;. The angle of link 2 to the ground is 30 + ${D(v, 0)} = ${D(30 + v, 0)}&deg;, because &theta;2 is measured <b>from link 1</b>. The end effector is at (${D(x)}, ${D(y)}).`; }, (p, v) => { const s = 40, o = [130, 150], a = [o[0] + 2 * s * Math.cos(rad(30)), o[1] - 2 * s * Math.sin(rad(30))], b = [a[0] + 1.5 * s * Math.cos(rad(30 + v)), a[1] - 1.5 * s * Math.sin(rad(30 + v))]; return l([[20, 150], [340, 150]], N, 2) + l([o, [a[0] * 2 - o[0], a[1] * 2 - o[1]]], N, 2, { d: '4 5' }) + l([o, a], G, 11) + l([a, b], O, 11) + c(...o, 6, W, { s: K }) + c(...a, 6, W, { s: K }) + c(...b, 7, Y, { s: K }) + t(b[0], b[1] + (v < 0 ? 24 : -14), 'hand', { z: 14 }); }, [-120, 120, 5, 60, 'Second joint angle']]
  ]);
}

// ---- turning point
{
  const wh = (x, y, a, col = K) => `<g transform="translate(${x} ${y}) rotate(${a})">${r(-6, -15, 12, 30, col, { x: 4, s: W, w: 1 })}</g>`, ln = (x, y, a, o = 1) => l([[x - 400 * Math.cos(rad(a)), y - 400 * Math.sin(rad(a))], [x + 400 * Math.cos(rad(a)), y + 400 * Math.sin(rad(a))]], R, 2, { d: '6 5', o });
  const car = a => { const L = 92, f = [250, 56], b = [250, 148]; const icr = Math.abs(a) < 1 ? null : [250 - L / Math.tan(rad(a)), 148]; return r(232, 44, 36, 118, 'none', { s: V, x: 10, w: 3 }) + ln(...b, 0) + ln(...f, -a) + wh(...f, -a) + wh(224, 148, 0) + wh(276, 148, 0) + (icr ? c(...icr, 8, R, { s: W }) : ''); };
  see('turning-point', 200, [
    ['A standard wheel rolls forwards but <b>cannot slide sideways</b>. So its motion must be a rotation about a point on the line through its axle.', p => ln(180, 100, 0, p) + wh(180, 100, 0) + arrow(180, 78, 180, 34, G, 3, p) + t(250, 140, 'the axle line', { z: 14, c: 'var(--bad)', o: p })],
    ['Two wheels on the same axle share one line. The robot can rotate about any point on it. They add <b>one</b> sliding constraint, not two.', p => { const x = mid(60, 180, .5 + .5 * Math.sin(p * 5)); return ln(180, 100, 0) + r(150, 78, 60, 44, V, { x: 10 }) + wh(142, 100, 0) + wh(218, 100, 0) + c(x, 100, 8, R, { s: W }); }, null, 2600],
    ['A front wheel adds a second line. The robot must rotate about the point where the two <b>intersect</b>, the <b>ICR</b> (instantaneous centre of rotation).', p => car(35 * p) + t(110, 186, 'ICR: intersection of the axle lines', { z: 14, o: p })],
    [v => Math.abs(v) < 1 ? 'Steering angle 0: the lines are parallel, so there is no ICR and the robot drives <b>straight</b>.' : `Steering angle ${v}&deg;. The ICR is ${v < 0 ? 'to the right' : 'to the left'}. ${Math.abs(v) > 35 ? 'It is close, so the turning radius is small.' : 'A smaller steering angle moves it further away, so the turning radius is larger.'}`, (p, v) => `<g transform="translate(${v < 0 ? -140 : 0} 0)">${car(v)}</g>`, [-60, 60, 5, 30, 'Steering angle']],
    ['&delta;<sub>m</sub> = 3 &minus; independent constraints = 3 &minus; 2 = <b>1</b>. One steered wheel gives &delta;<sub>s</sub> = <b>1</b>. Manoeuvrability = 1 + 1 = <b>2</b>.', p => `<g transform="translate(40 0)">${r(232, 44, 36, 118, 'none', { s: V, x: 10, w: 3 }) + wh(250, 56, -25) + wh(224, 148, 0) + wh(276, 148, 0)}</g>` + st(20, 54, 'constraints: 2') + st(20, 86, '&delta;<tspan font-size="11" dy="4">m</tspan><tspan dy="-4"> = 3 &minus; 2 = 1</tspan>', { o: at(p, 0, .3) }) + st(20, 118, '&delta;<tspan font-size="11" dy="4">s</tspan><tspan dy="-4"> = 1</tspan>', { o: at(p, .3, .6) }) + st(20, 156, 'manoeuvrability = 2', { z: 17, o: at(p, .6, .9) })]
  ]);
}

// ---- configuration space: links 44 and 32
{
  const L1 = 44, L2 = 32, o = [84, 100], obs = [{ a: 60, d: 32, r: 6 }, { a: -60, d: 62, r: 6 }], p2 = (a, d) => [o[0] + d * Math.cos(rad(a)), o[1] - d * Math.sin(rad(a))];
  const seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dy); };
  const pose = (a, b) => { const e = p2(a, L1); return [o, e, [e[0] + L2 * Math.cos(rad(a + b)), e[1] - L2 * Math.sin(rad(a + b))]]; };
  const hit = (a, b, q) => { const [s, e, h] = pose(a, b), z = p2(q.a, q.d); return seg(z, s, e) < q.r + 3 || seg(z, e, h) < q.r + 3; };
  const MX = a => 190 + (a + 180) * 160 / 360, MY = b => 20 + (180 - b) * 160 / 360;
  const stain = q => { let s = ''; for (let a = -180; a < 180; a += 5) { let from = null; for (let b = -180; b <= 180; b += 5) { const x = b < 180 && hit(a + 2.5, b + 2.5, q); if (x && from === null) from = b; if (!x && from !== null) { s += r(MX(a), MY(b), 160 / 72 + .4, MY(from) - MY(b), q === obs[0] ? R : O, { x: 0 }); from = null; } } } return s; }, S1 = stain(obs[0]), S2 = stain(obs[1]);
  const map = (x, a, b) => r(190, 20, 160, 160, 'none', { s: I, x: 0 }) + x + (a == null ? '' : c(MX(a), MY(b), 6, Y, { s: K })) + t(270, 198, '&theta;1', { z: 13 }) + t(182, 104, '&theta;2', { z: 13, a: 'end' }), arm = (a, b, n = 0) => { const q = pose(a, b); return obs.slice(0, n).map((z, i) => c(...p2(z.a, z.d), z.r, i ? O : R)).join('') + c(...o, L1, 'none', { s: N, w: 1.5 }) + l([q[0], q[1]], G, 7) + l([q[1], q[2]], B, 7) + c(...q[0], 4, W, { s: K }) + c(...q[1], 4, W, { s: K }); };
  see('doughnut-map', 206, [
    ['Plot &theta;<sub>1</sub> across and &theta;<sub>2</sub> up. Each pose of the arm is <b>one point</b> in configuration space. As the arm moves, the point moves.', p => { const a = -100 + 200 * p, b = 80 * Math.sin(p * 6); return arm(a, b) + map('', a, b); }, null, 3600],
    ['An obstacle <b>within reach of link 1</b> (the grey circle). Link 1 hits it near &theta;<sub>1</sub> = 60&deg;, whatever &theta;<sub>2</sub> is. So it becomes a <b>full bar</b>.', p => arm(60 - 14, mid(-150, 150, p), 1) + map(S1, 60 - 14, mid(-150, 150, p)), null, 2600],
    ['An obstacle that <b>only link 2</b> can reach. Some values of &theta;<sub>2</sub> avoid it, so it becomes a closed region, not a bar.', p => arm(-60, mid(20, 150, p), 2) + map(S1 + S2, -60, mid(20, 150, p)), null, 2200],
    ['Does the bar block the way? No. &minus;180&deg; and 180&deg; are the <b>same angle</b>, so the left and right edges are joined. A path can leave one side and enter at the other.', p => { const a = mid(30, -270, p), w = ((a + 180) % 360 + 360) % 360 - 180, b = 100; return arm(w, b, 2) + map(S1 + S2, w, b); }, null, 4600],
    ['The top and bottom edges are joined too, so the space is a <b>torus</b>. One full bar still leaves <b>one</b> free region. Two full bars leave two.', p => map(S1 + S2) + `<ellipse cx="88" cy="100" rx="66" ry="44" fill="${Y}" stroke="${K}" stroke-width="2.5"/><path d="M58 94q30 26 60 0" fill="none" stroke="${K}" stroke-width="3"/><path d="M64 98q24 -16 48 0" fill="none" stroke="${K}" stroke-width="3"/>` + l([[118, 100], [148, 82]], R, 9, { o: p })],
    [v => { const bad = hit(v, 40, obs[0]) || hit(v, 40, obs[1]); return `&theta;<sub>2</sub> = 40&deg;, &theta;<sub>1</sub> = ${v}&deg;. ${bad ? '<b>Collision.</b> The point is inside an obstacle region.' : 'No collision. The point is in free space.'}`; }, (p, v) => arm(v, 40, 2) + map(S1 + S2, v, 40), [-180, 175, 5, 0, 'Shoulder angle']]
  ]);
}

// ---- URDF
{
  const Yv = v => 172 - v * 160, x0 = 90, base = o => r(x0 - 45, Yv(.2), 90, 32, G, { x: 3, o }) + t(x0, Yv(.1) + 5, 'base', { c: W, z: 13, o }), post = o => r(x0 - 9, Yv(.7), 18, 80, B, { x: 3, o }), arm = (a, o = 1) => `<g transform="rotate(${-a} ${x0} ${Yv(.7)})">${r(x0, Yv(.7) - 8, 100, 16, O, { x: 6, o })}</g>` + c(x0, Yv(.7), 5, W, { s: K, o }), floor = l([[20, 172], [200, 172]], I, 3);
  const ht = (v, s, o = 1) => l([[x0 - 58, Yv(v)], [x0 + 20, Yv(v)]], R, 2, { d: '4 4', o }) + t(x0 - 62, Yv(v) + 5, s, { a: 'end', z: 13, c: 'var(--bad)', o });
  const node = (y, s, col, o) => box(230, y, 90, 26, s, col, { z: 13, o }), tie = (y, s, o) => arrow(275, y, 275, y + 32, I, 2.5, 1, { o }) + st(284, y + 20, s, { z: 12, o });
  see('stack-it', 200, [
    ['A URDF file describes a robot as rigid <b>links</b> connected by <b>joints</b>. Read the joints first. Each names a parent and a child, which gives the <b>tree</b>.', p => floor + base(at(p, 0, .2)) + post(at(p, .3, .5)) + arm(0, at(p, .6, .8)) + node(20, 'base', G, at(p, 0, .2)) + tie(46, 'fixed', at(p, .2, .4)) + node(80, 'post', B, at(p, .3, .5)) + tie(106, 'revolute', at(p, .5, .7)) + node(140, 'arm', O, at(p, .6, .8)), null, 2600],
    ['The joint has an <b>origin</b>, xyz = 0 0 0.2, measured from the parent frame. So the post\'s frame is 0.2 m above the base frame.', p => floor + base(1) + ht(.2, '0.2', p) + post(p) + code(196, 90, ['&lt;origin', ' xyz="0 0 0.2"/&gt;'], 1)],
    ['The next origin, 0 0 0.5, is measured from the <b>post</b>, not from the ground. Add along the chain: 0.2 + 0.5 = <b>0.7 m</b>.', p => floor + base(1) + post(1) + ht(.2, '0.2') + ht(.7, '0.7', at(p, .4, .8)) + arm(0, at(p, .5, 1)) + arrow(x0 + 26, Yv(.2), x0 + 26, Yv(.7) + 10, R, 3, p) + st(x0 + 34, Yv(.42), '+ 0.5', { o: p })],
    ['A box or cylinder is <b>centred</b> on its origin, so half of it would be below the frame. For a 0.5 m post, set the visual origin to half its height, 0.25.', p => floor + base(.35) + r(x0 - 9, Yv(.2) - 40 - 40 * at(p, .4, .9), 18, 80, B, { x: 3 }) + c(x0, Yv(.2), 5, R, { s: W }) + st(x0 + 24, Yv(.2) - 4, 'its frame', { z: 13 }) + code(196, 90, ['&lt;visual&gt; &lt;origin', p > .5 ? ' xyz="0 0 0.25"/&gt;' : ' xyz="0 0 0"/&gt;'], 1), null, 2200],
    [v => `The joint type says how it moves. <b>Revolute</b> turns between two limits. This one stops at &minus;30&deg; and 80&deg;. It is now at ${D(v, 0)}&deg;. <b>Continuous</b> has no limits, <b>prismatic</b> slides, <b>fixed</b> does nothing.`, (p, v) => floor + base(1) + post(1) + arm(v) + l([[x0, Yv(.7)], [x0 + 115 * Math.cos(rad(80)), Yv(.7) - 70 * Math.sin(rad(80)) + 20]], N, 2, { d: '4 4' }) + l([[x0, Yv(.7)], [x0 + 115 * Math.cos(rad(-30)), Yv(.7) - 115 * Math.sin(rad(-30))]], N, 2, { d: '4 4' }), [-30, 80, 5, 20, 'Joint angle']]
  ]);
}

// ---- transforms: p = (1, 0), turn 90, move (2, 0)
{
  const X = v => 100 + v * 48, Yy = v => 172 - v * 44, grid = [-1, 0, 1, 2, 3, 4].map(i => l([[X(i), 18], [X(i), 180]], i ? N : I, i ? 1 : 2) + (i > -1 ? t(X(i) + 8, 190, i, { z: 12, c: S }) : '')).join('') + [0, 1, 2, 3].map(i => l([[X(-1.6), Yy(i)], [X(4.6), Yy(i)]], i ? N : I, i ? 1 : 2)).join('');
  const P = (x, y, col = R, s = '', o = 1) => c(X(x), Yy(y), 8, col, { s: W, o }) + (s ? t(X(x) + 12, Yy(y) - 10, s, { z: 14, a: 'start', o }) : ''), arc = (rr, p) => l(Array.from({ length: 31 }, (_, i) => { const a = Math.PI / 2 * p * i / 30; return [X(rr * Math.cos(a)), Yy(rr * Math.sin(a))]; }), O, 3, { d: '4 6' });
  see('spin-then-move', 196, [
    ['The point p is (1, 0). R rotates by 90&deg; about the origin and T translates by 2 along x. Does the order matter?', p => grid + P(1, 0, R, '(1, 0)', p)],
    ['<b>T R p.</b> The matrix nearest the point acts first, so rotate: (1, 0) becomes (0, 1).', p => grid + arc(1, p) + P(1, 0, R, '', .3) + P(Math.cos(p * Math.PI / 2), Math.sin(p * Math.PI / 2), R, p > .95 ? '(0, 1)' : ''), null, 1800],
    ['Then translate by 2 along x. The result is <b>(2, 1)</b>.', p => grid + arc(1, 1) + P(0, 1, R, '', .3) + arrow(X(.2), Yy(1), X(1.8), Yy(1), O, 3, p) + P(2 * p, 1, R, p > .95 ? '(2, 1)' : '')],
    ['<b>R T p.</b> Translate first: (1, 0) becomes (3, 0). Then rotate about the <b>origin</b>: the result is <b>(0, 3)</b>.', p => { const a = at(p, 0, .35), b = at(p, .4, 1); return grid + P(2, 1, R, 'before', .35) + arc(3, b) + P((1 + 2 * a) * Math.cos(b * Math.PI / 2), 3 * Math.sin(b * Math.PI / 2), B, p > .97 ? '(0, 3)' : ''); }, null, 3000],
    [v => { const a = rad(v); return `T R p for any angle. cos ${v}&deg; = ${D(Math.cos(a))}, sin ${v}&deg; = ${D(Math.sin(a))}. Rotate, then add 2 to x: <b>(${D(2 + Math.cos(a))}, ${D(Math.sin(a))})</b>.`; }, (p, v) => grid + l(Array.from({ length: 41 }, (_, i) => [X(2 + Math.cos(rad(v) * i / 40)), Yy(Math.sin(rad(v) * i / 40))]), O, 3, { d: '4 6' }) + l([[X(2), Yy(0)], [X(2 + Math.cos(rad(v))), Yy(Math.sin(rad(v)))]], G, 4) + P(2 + Math.cos(rad(v)), Math.sin(rad(v)), R), [0, 180, 5, 30, 'Angle']]
  ]);
}

// ---- closed loop, P = H = 1, r = 10, d = -4
{
  const dia = (loop, p = 1, wob = 0) => box(112, 52, 44, 34, 'G', V) + box(184, 52, 44, 34, 'P', G) + c(74, 69, 14, 'var(--card)', { s: I, w: 2.5 }) + t(74, 74, loop ? '&minus;' : '', { z: 18 }) + c(266, 69, 14, 'var(--card)', { s: I, w: 2.5 }) + t(266, 75, '+', { z: 18 }) + arrow(22, 69, 58, 69, I, 3) + arrow(90, 69, 110, 69, I, 3) + arrow(158, 69, 182, 69, I, 3) + arrow(230, 69, 250, 69, I, 3) + arrow(282, 69, 340, 69, I, 3) + arrow(266, 22, 266, 53, R, 3) + t(16, 62, 'r', { z: 17 }) + t(336, 58, 'v', { z: 17 }) + t(280, 34, 'd', { z: 17, c: 'var(--bad)' }) + (loop ? l([[312, 69], [312, 130], [212, 130]], O, 3) + arrow(168, 130, 74, 130, O, 3, 1).replace(/<polygon[^>]*>/, '') + arrow(74, 130, 74, 86, O, 3, p) + box(168, 114, 44, 32, 'H', O) : '');
  const settle = g => { const v = [0], n = 60; for (let i = 0; i < n; i++) v.push(v[i] + .09 * (g * (10 - (v[i - 2] || 0)) - 4 - v[i])); return v; };
  see('turn-it-up', 206, [
    ['<b>Open loop.</b> The controller G drives the plant P from the reference r. A disturbance d changes the output, and nothing corrects it.', p => dia(0) + t(180, 176, 'ask for 10, d = &minus;4, get 6', { o: p })],
    ['<b>Closed loop.</b> The sensor H measures the output v. The error, r &minus; Hv, drives the controller, so the loop responds to the disturbance.', p => dia(1, p) + t(74, 40, 'error', { z: 13, c: S, o: p })],
    ['Go round once: v = GP(r &minus; Hv) + d. Collect the v terms: v(1 + GPH) = GP r + d. So everything is divided by <b>1 + GPH</b>, and the <b>disturbance</b> shrinks too.', p => dia(1) + t(180, 174, 'v = (GP r + d) &divide; (1 + GPH)', { z: 17, o: p })],
    [v => `r = 10, d = &minus;4, P = H = 1, G = ${v}. From r: ${D(10 * v / (1 + v))}. From d: ${D(-4 / (1 + v))}. <b>v = ${D((10 * v - 4) / (1 + v))}</b>. As G increases, v approaches r = 10 and the effect of d falls.`, (p, v) => { const y = q => 176 - q * 12, a = 10 * v / (1 + v), b = 4 / (1 + v); return l([[30, y(10)], [330, y(10)]], R, 2, { d: '6 5' }) + st(30, y(10) - 6, 'r = 10', { z: 13 }) + r(100, y(a), 60, a * 12, V, { x: 0 }) + t(130, 194, 'from r', { z: 13 }) + r(200, y(a), 60, b * 12, R, { x: 0 }) + r(200, y(a - b), 60, (a - b) * 12, G, { x: 0 }) + t(230, 194, 'v, after d', { z: 13 }) + l([[20, 176], [340, 176]], I, 2); }, [1, 50, 1, 1, 'Gain G']],
    [v => `Why not use a very large G? Real loops have <b>delay</b>, so the controller acts on an old measurement. G = ${v}: ${v < 3 ? 'the response settles.' : v < 7 ? 'it overshoots, then settles.' : v < 8 ? 'it settles very slowly.' : '<b>it is unstable.</b>'}`, (p, v) => { const q = settle(v), y = u => 120 - Math.max(-6, Math.min(24, u)) * 4.4; return l([[20, 160], [20, 14]], I, 2) + l([[20, 120], [346, 120]], I, 2) + l([[20, y(10)], [346, y(10)]], R, 2, { d: '6 5' }) + l(q.slice(0, Math.max(2, Math.ceil(q.length * p))).map((u, i) => [20 + i * 5.4, y(u)]), B, 3.5) + t(346, 178, 'time', { a: 'end', z: 13, c: S }); }, [1, 9, 1, 2, 'Gain G'], 2400]
  ]);
}

// ---- ROS 2 node
{
  const net = p => box(10, 60, 92, 44, 'sensor|node', G, { z: 13 }) + box(258, 60, 92, 44, 'fan|node', V, { z: 13 }) + r(134, 64, 92, 36, 'var(--card)', { s: O, x: 18 }) + t(180, 87, '/temp', { z: 14, m: 1 }) + l([[102, 82], [132, 82]], I, 3) + arrow(228, 82, 256, 82, I, 3);
  const msg = (u, s) => box(mid(60, 290, u) - 16, 32, 32, 22, s, Y, { z: 12 });
  const src = ['class Fan(Node):', ' def __init__(self):', '  super().__init__("fan")', '  self.create_subscription(', '   Float32, "temp",', '   self.on_temp, 10)', ' def on_temp(self, msg):', '  print(msg.data)'];
  see('robot-chatter', 206, [
    ['A ROS 2 system is a set of <b>nodes</b>. They exchange messages on named <b>topics</b> and do not call each other directly.', p => net() + msg(p, '31'), null, 2200],
    ['The sensor node <b>publishes</b> on /temp. It does not know which nodes subscribe, so adding a subscriber needs no change to it.', p => net() + box(258, 134, 92, 44, 'logger|node', B, { z: 13, o: at(p, .3, .6) }) + arrow(214, 100, 256, 142, I, 3, at(p, .4, .7)) + msg(p, '31'), null, 2600],
    ['The fan node <b>subscribes</b> with <code>create_subscription</code>, giving the type, the topic and a <b>callback</b>. Pass the function itself, <b>without brackets</b>.', p => code(20, 34, src, p < .35 ? 3 : p < .7 ? 5 : 6), null, 3000],
    ['When a message arrives, ROS calls <code>on_temp</code> and passes the message in <code>msg</code>.', p => code(20, 34, src, p < .5 ? 6 : 7) + box(mid(330, 262, at(p, 0, .5)), 128, 60, 26, '31.5', Y, { z: 14 }) + t(308, 176, 'prints 31.5', { z: 13, o: at(p, .6, .9) }), null, 2200],
    ['A <b>timer</b> also calls a callback: <code>create_timer(0.5, self.tick)</code> runs it every 0.5 s. The sensor node publishes from there.', p => net() + [0, 1, 2, 3].map(i => at(p, i / 5, i / 5 + .4) > 0 && at(p, i / 5, i / 5 + .4) < 1 ? msg(at(p, i / 5, i / 5 + .4), '' + (30 + i)) : '').join('') + c(56, 142, 22, 'none', { s: I, w: 3 }) + l([[56, 142], [56 + 16 * Math.sin(p * 31), 142 - 16 * Math.cos(p * 31)]], R, 3) + t(56, 186, 'every 0.5 s', { z: 13 }), null, 4500],
    ['<b>spin</b> keeps the program running and calls the callbacks. Without it, main finishes and no callback runs.', p => code(20, 50, ['rclpy.init()', 'node = Fan()', 'rclpy.spin(node)', 'node.destroy_node()', 'rclpy.shutdown()'], Math.min(2, Math.floor(p * 6))) + (p > .4 ? `<g transform="rotate(${p * 720} 290 90)">${l(Array.from({ length: 25 }, (_, i) => [290 + 30 * Math.cos(i / 24 * 5), 90 + 30 * Math.sin(i / 24 * 5)]), O, 5)}</g>` + t(290, 95, 'wait', { z: 13 }) : ''), null, 3600]
  ]);
}
}
