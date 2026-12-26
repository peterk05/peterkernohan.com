// Moving pictures for software engineering
{
const { Y, G, R, B, V, O, K, W, I, S, N, at, mid, t, r, c, l, shape, arrow, box } = Arcade.P, see = Arcade.see, st = (x, y, s, o = {}) => t(x, y, s, { a: 'start', z: 14, ...o });
const code = (x, y, lines, on = -1, z = 13) => lines.map((s, i) => (i === on ? r(x - 5, y + i * 20 - 14, 7.9 * z / 13 * s.replace(/&\w+;/g, '.').length + 12, 20, Y, { x: 4 }) : '') + `<text x="${x}" y="${y + i * 20}" xml:space="preserve" font-size="${z}" font-weight="600" font-family="ui-monospace,Menlo,Consolas,monospace" style="white-space:pre;fill:${i === on ? K : I}">${s}</text>`).join('');
const man = (x, y, s) => c(x, y, 8, 'none', { s: I, w: 2.5 }) + l([[x, y + 8], [x, y + 28]], I, 2.5) + l([[x - 12, y + 15], [x + 12, y + 15]], I, 2.5) + l([[x - 10, y + 42], [x, y + 28], [x + 10, y + 42]], I, 2.5) + (s ? t(x, y + 58, s, { z: 13 }) : '');

// ---- git
{
  const X = i => 32 + i * 58, M = 140, F = 88, cm = (x, y, s, col = B, o = 1) => c(x, y, 16, col, { o }) + t(x, y + 5, s, { c: col === Y ? K : W, z: 14, o }), par = (x, y, px, py, o = 1) => { const d = Math.hypot(px - x, py - y), u = 18 / d; return arrow(x + (px - x) * u, y + (py - y) * u, px - (px - x) * u, py - (py - y) * u, I, 2.5, 1, { o }); };
  const tag = (x, y, s, star, below, o = 1) => box(x - 38, below ? y + 24 : y - 48, 76, 24, (star ? '&#9733; ' : '') + s, star ? Y : 'var(--card)', { z: 13, s: I, c: star ? K : I, o }), say = s => r(8, 8, 344, 24, 'none', {}) + `<text x="14" y="24" font-size="14" font-weight="700" font-family="ui-monospace,Menlo,Consolas,monospace" style="fill:${I}">$ ${s}</text>`;
  const base = cm(X(0), M, 'A') + cm(X(1), M, 'B') + par(X(1), M, X(0), M), D = (o = 1) => par(X(2), F, X(1), M, o) + cm(X(2), F, 'D', O, o), E = (o = 1) => par(X(3), F, X(2), F, o) + cm(X(3), F, 'E', O, o), C = (o = 1) => par(X(2), M, X(1), M, o) + cm(X(2), M, 'C', B, o);
  see('branch-line', 202, [
    ['A <b>commit</b> is a snapshot that records its parent. <b>main</b> is a branch: a name that points at one commit. The star marks the active branch.', p => base + tag(mid(X(0), X(1), p), M, 'main', 1, 1)],
    ['Create a branch and switch to it. Both names point at B. No commit is copied, but the <b>active branch</b> is now feature.', p => say('git switch -c feature') + base + tag(X(1), M, 'main', 0, 1) + tag(X(1), M, 'feature', 1, 0, p)],
    ['Commit twice. The active branch moves to each new commit. <b>main does not move</b>.', p => say('git commit  (twice)') + base + D(at(p, .1, .4)) + E(at(p, .5, .8)) + tag(X(1), M, 'main', 0, 1) + tag(p < .5 ? mid(X(1), X(2), at(p, .1, .4)) : mid(X(2), X(3), at(p, .5, .8)), mid(M, F, at(p, .1, .4)), 'feature', 1, 0), null, 2200],
    ['Meanwhile C is committed on main. The two branches have <b>diverged</b>. They can be combined by merge or by rebase.', p => say('git switch main; git commit') + base + D() + E() + C(at(p, .2, .7)) + tag(X(3), F, 'feature', 0, 0) + tag(mid(X(1), X(2), at(p, .2, .7)), M, 'main', 1, 1)],
    ['<b>Merge</b>, with main active. Git creates a merge commit M with <b>two parents</b>, C and E. No existing commit changes.', p => say('git merge feature') + base + D() + E() + C() + `<g opacity="${at(p, .2, .6)}">${par(X(4), M, X(2), M) + par(X(4), M, X(3), F) + cm(X(4), M, 'M', V)}</g>` + tag(X(3), F, 'feature', 0, 0) + tag(mid(X(2), X(4), at(p, .3, .9)), M, 'main', 1, 1), null, 1800],
    ['Or <b>rebase</b>, with feature active. Git reapplies D and E <b>after C</b> as new commits D&prime; and E&prime;. The originals are no longer on any branch. The history is linear.', p => { const q = at(p, .15, .75), x1 = mid(X(2), X(3), q), y1 = mid(F, M, q), x2 = mid(X(3), X(4), q); return say('git rebase main') + base + C() + `<g opacity="${.25}">${D() + E()}</g>` + (q > .95 ? par(X(3), M, X(2), M) + par(X(4), M, X(3), M) : '') + cm(x1, y1, 'D&prime;', O) + cm(x2, y1, 'E&prime;', O) + tag(X(2), M, 'main', 0, 1) + tag(x2, y1, 'feature', 1, 0); }, null, 2400],
    ['Now main has nothing that feature lacks, so merging only moves the name main forward. This is a <b>fast-forward</b>, with no merge commit. Adding --no-ff would force one.', p => say('git switch main; git merge feature') + base + C() + par(X(3), M, X(2), M) + par(X(4), M, X(3), M) + cm(X(3), M, 'D&prime;', O) + cm(X(4), M, 'E&prime;', O) + tag(X(4), M, 'feature', 0, 0) + tag(mid(X(2), X(4), at(p, .2, .9)), M, 'main', 1, 1), null, 1800]
  ]);
}

// ---- patterns
{
  const ob = ['screen', 'alarm', 'logger'], oy = i => 40 + i * 56;
  const right = (n, on = 9) => ob.slice(0, n).map((s, i) => box(256, oy(i) - 18, 92, 36, s, i < on ? Y : 'var(--card)', { s: I, c: i < on ? K : I, z: 14 })).join('');
  const subj = n => box(12, 30, 104, 34, 'Sensor', G) + r(12, 64, 104, 92, 'none', { s: G }) + t(64, 82, 'list', { z: 13, c: S }) + ob.slice(0, n).map((s, i) => box(24, 90 + i * 21, 80, 18, s, B, { z: 12, x: 4 })).join('');
  see('code-jumble', 200, [
    ['<b>Observer.</b> When a sensor changes, other objects must react, but the Sensor class must not depend on their classes. So it holds a <b>list</b> of observers.', p => subj(0) + right(3, 0)],
    ['Each observer registers itself with <code>addObserver(this)</code>. The sensor stores a pointer to the observer interface.', p => { const n = Math.floor(p * 3.99); return subj(n) + right(3, 0) + [0, 1, 2].map(i => arrow(252, oy(i), 122, 98 + i * 21, O, 2.5, at(p, i / 3.99, (i + 1) / 3.99))).join(''); }, null, 2200],
    ['When the value changes, the sensor <b>loops through the list</b> and calls <code>update()</code> on each one. A new observer needs no change to Sensor.', p => subj(3) + [0, 1, 2].map(i => arrow(122, 98 + i * 21, 252, oy(i), R, 3, at(p, i / 3, i / 3 + .25))).join('') + right(3, Math.floor(p * 3.01)), null, 2200],
    ['<b>Adapter.</b> Your code calls <code>draw()</code>. The library class only has <code>paint()</code>. You can change neither.', p => box(10, 70, 100, 50, 'client', G) + box(250, 70, 100, 50, 'library class', V) + arrow(112, 95, 172, 95, I, 3, p) + t(142, 84, 'draw()', { z: 13 }) + t(218, 84, 'paint()', { z: 13 }) + t(190, 104, '&#10007;', { z: 26, c: 'var(--bad)', o: at(p, .7, 1) })],
    ['Write a class that <b>implements</b> <code>draw()</code> and, inside it, calls <code>paint()</code> on the library object.', p => box(10, 70, 92, 50, 'client', G, { z: 14 }) + box(262, 70, 90, 50, 'library|class', V, { z: 14 }) + box(148, mid(-50, 62, at(p, 0, .4)), 72, 66, 'adapter', Y, { z: 14 }) + arrow(104, 95, 146, 95, I, 3, at(p, .4, .65)) + arrow(222, 95, 260, 95, I, 3, at(p, .7, .95)) + t(125, 84, 'draw', { z: 12, o: at(p, .4, .6) }) + t(241, 84, 'paint', { z: 12, o: at(p, .7, .9) }), null, 1900],
    ['<b>Singleton.</b> Only one instance may exist, such as a settings object. The constructor is <b>private</b>, and every class gets the same instance from the static function <code>getInstance()</code>.', p => box(130, 78, 100, 44, 'Settings', Y) + [[10, 16], [268, 16], [10, 146], [268, 146]].map(([x, y], i) => box(x, y, 82, 34, 'part ' + (i + 1), G, { z: 14 }) + arrow(x < 100 ? x + 84 : x - 2, y + 17, x < 100 ? 128 : 232, y < 80 ? 88 : 112, I, 3, at(p, i / 5, i / 5 + .3))).join('') + t(180, 146, 'getInstance()', { z: 13, c: S })]
  ]);
}

// ---- flow graphs
{
  const P1 = { 1: [280, 28], 2: [280, 78], 3: [230, 130], 4: [280, 180] }, nd = (q, k, on) => c(...q[k], 15, on ? Y : 'var(--card)', { s: I, w: 2.5 }) + t(q[k][0], q[k][1] + 5, k, { z: 14, c: on ? K : I });
  const eg = (q, a, b, col = I, w = 2.5) => { const [x, y] = q[a], [u, v] = q[b], d = Math.hypot(u - x, v - y), k = 16 / d; return arrow(x + (u - x) * k, y + (v - y) * k, u - (u - x) * k, v - (v - y) * k, col, w); };
  const edgeF = (col = I, w = 2.5) => l([[293, 87], [322, 104], [322, 154]], col, w) + arrow(322, 154, 294, 173, col, w);
  const src = ['1  s = 0;', '2  if (a &gt; 0)', '3    s = 1;', '4  return s;'], g1 = (T, F, on = []) => eg(P1, 1, 2, T || F ? R : I, T || F ? 4 : 2.5) + eg(P1, 2, 3, T ? R : I, T ? 4 : 2.5) + eg(P1, 3, 4, T ? R : I, T ? 4 : 2.5) + edgeF(F ? R : I, F ? 4 : 2.5) + t(240, 100, 'T', { z: 14, c: 'var(--bad)' }) + t(320, 94, 'F', { z: 14, c: 'var(--bad)' }) + [1, 2, 3, 4].map(k => nd(P1, k, on.includes(k))).join('');
  const P2 = { 1: [220, 26], 2: [220, 80], 3: [220, 138], 4: [310, 109], 5: [140, 80] }, src2 = ['for (<tspan>i=0</tspan>;', '     i&lt;3;', '     i++)', '  sum += i;', 'return sum;'];
  const g2 = on => eg(P2, 1, 2) + eg(P2, 2, 3) + eg(P2, 3, 4) + eg(P2, 4, 2) + eg(P2, 2, 5) + t(208, 112, 'T', { a: 'end', z: 14, c: 'var(--bad)' }) + t(182, 72, 'F', { z: 14, c: 'var(--bad)' }) + [1, 2, 3, 4, 5].map(k => nd(P2, k, k === on)).join('') + st(242, 30, 'i = 0', { z: 13 }) + t(220, 172, 'sum += i', { z: 13 }) + t(318, 140, 'i++', { z: 13 }) + t(140, 112, 'return', { z: 13 }) + st(242, 64, 'i &lt; 3 ?', { z: 13 });
  see('trace-the-tracks', 206, [
    ['Each statement is a <b>node</b> and each edge shows what can run next. A <b>decision</b>, like line 2, has two edges out: T and F.', p => code(14, 60, src, Math.min(3, Math.floor(p * 4))) + g1(0, 0, [1, 2, 3, 4].slice(0, Math.floor(p * 4) + 1)), null, 2400],
    ['Run it with a = 5. The test is true, so you go 1, 2, 3, 4. That is one <b>path</b>.', p => { const n = Math.min(3, Math.floor(p * 4)); return code(14, 60, src, n) + g1(1, 0, [n + 1]) + st(14, 170, 'a = 5'); }, null, 2400],
    ['Run it with a = &minus;1. The test is false, so 3 is skipped: 1, 2, 4. That is the <b>other path</b>.', p => { const n = [0, 1, 3][Math.min(2, Math.floor(p * 3))]; return code(14, 60, src, n) + g1(0, 1, [n + 1]) + st(14, 170, 'a = &minus;1'); }, null, 2200],
    ['Number of independent paths = edges &minus; nodes + 2 = 4 &minus; 4 + 2 = <b>2</b>. Check: decisions + 1 = 2.', p => g1(0, 0) + st(14, 70, '4 edges', { z: 17 }) + st(14, 98, '4 nodes', { z: 17 }) + st(14, 132, '4 &minus; 4 + 2 = 2', { z: 20, o: p })],
    ['<b>Decision coverage</b>: did the test go both ways? With only a = 5 you saw T but not F. That is 1 of 2, or <b>50%</b>. Add a = &minus;1 and it is 100%.', p => { const two = p > .6; return g1(1, two) + st(14, 60, 'a = 5 &nbsp; sees T') + st(14, 84, 'a = &minus;1 &nbsp;sees F', { o: at(p, .5, .7) }) + r(14, 110, 170, 22, 'none', { s: I }) + r(14, 110, 170 * (two ? mid(.5, 1, at(p, .6, 1)) : .5), 22, G) + t(99, 156, two ? '100%' : '50%', { z: 20 }); }, null, 2600],
    ['A <b>for</b> line is three nodes: initialise, test, increment. The increment goes back to the <b>test</b>, not to the start. This loop runs three times.', p => { const q = [1, 2, 3, 4, 2, 3, 4, 2, 3, 4, 2, 5], n = Math.min(11, Math.floor(p * 12)); return g2(q[n]) + st(8, 30, 'i = ' + [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3][n], { z: 20 }); }, null, 7000]
  ]);
}

// ---- use cases
{
  const steps = [['A', 'picks a film'], ['S', 'shows the free seats'], ['A', 'picks seats and pays'], ['S', 'checks the card with the bank'], ['S', 'gives the tickets']], y = i => 40 + i * 33;
  const lad = (n, hi = -1) => t(56, 18, 'customer', { z: 13, c: S }) + t(292, 18, 'system', { z: 13, c: S }) + steps.map(([w, s], i) => { const o = at(n, i, i + .8), x = w === 'A' ? 8 : 118; return box(x, y(i) - 13, 234, 28, `${i + 1}. ${s}`, i === hi ? R : w === 'A' ? B : G, { z: 13, o }); }).join('');
  see('case-file', 210, [
    ['A use case describes how an actor reaches a goal, here a customer buying tickets. The <b>primary actor</b> starts the <b>main success scenario</b>.', p => lad(p)],
    ['Steps <b>alternate</b> between actor and system. Say what is wanted, not which button is pressed. The bank only provides a service, so it is a <b>supporting actor</b>.', p => lad(1 + 4 * p), null, 2800],
    ['Next, go through the steps and ask <b>what could go wrong here</b>. At step 2, there may be no seats left.', p => lad(5, 1)],
    ['Write it as an <b>extension</b>. It takes the step\'s number and a letter: 2a. Say what the system does and where the scenario continues.', p => `<g opacity=".3">${lad(5, 1)}</g>` + box(118, y(1) - 13, 234, 28, '2. shows the free seats', R, { z: 13 }) + r(mid(360, 40, p), 92, 306, 66, Y) + st(mid(360, 40, p) + 12, 118, '2a. There are no free seats.', { c: K }) + st(mid(360, 40, p) + 12, 142, 'System tells the customer. Return to step 1.', { c: K })],
    ['Two problems at the same step are <b>3a and 3b</b>. The main success scenario contains no failures. They all go in the extensions.', p => ['2a  no free seats', '3a  seats taken a moment ago', '3b  customer gives up', '4a  the bank does not answer'].map((s, i) => box(40, 30 + i * 42, 280, 32, s, [Y, O, O, V][i], { z: 14, o: at(p, i / 5, i / 5 + .2) })).join('')]
  ]);
}

// ---- stubs and drivers
{
  const pos = { A: [180, 40], B: [100, 104], C: [262, 104], D: [54, 168], E: [146, 168] }, ed = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E']];
  // kind: r real, s stub, d driver, x hidden
  const tree = (kind, o = {}) => ed.filter(([a, b]) => kind[a] !== 'x' && kind[b] !== 'x').map(([a, b]) => arrow(pos[a][0], pos[a][1] + 18, pos[b][0], pos[b][1] - 19, I, 2.5)).join('') + Object.keys(pos).map(k => { const q = kind[k]; if (q === 'x') return ''; return box(pos[k][0] - 36, pos[k][1] - 17, 72, 34, q === 'r' ? k : q === 's' ? 'stub ' + k : 'driver', q === 'r' ? G : q === 's' ? 'var(--card)' : Y, { z: 14, s: q === 's' ? R : 'none', d: q === 's' ? '5 4' : '', c: q === 's' ? I : q === 'd' ? K : W, o: o[k] ?? 1 }); }).join('');
  see('stunt-doubles', 200, [
    ['A program made of modules. An arrow means <b>"calls"</b>. A calls B and C, and B calls D and E.', p => tree({ A: 'r', B: 'r', C: 'r', D: 'r', E: 'r' })],
    ['Only B is finished, and you want to test it. A, which should call it, is missing, so a <b>driver</b> calls B instead.', p => tree({ A: 'd', B: 'r', C: 'x', D: 'x', E: 'x' }, { A: p })],
    ['B calls D and E, which do not exist yet. <b>Stubs</b> replace them and return fixed values. C has no connection to B, so it needs nothing.', p => tree({ A: 'd', B: 'r', C: 'x', D: 's', E: 's' }, { D: p, E: p })],
    [v => ['<b>Top-down</b>: start with the real A. B and C are stubs. No drivers are ever needed.', 'Replace stub B with the real B. Now the modules B calls need stubs.', 'Replace C, then D and E, one at a time. A new failure points to the module just added, or to its interface.', 'Every module is real. No stubs are left.'][v], (p, v) => tree([{ A: 'r', B: 's', C: 's', D: 'x', E: 'x' }, { A: 'r', B: 'r', C: 's', D: 's', E: 's' }, { A: 'r', B: 'r', C: 'r', D: 's', E: 's' }, { A: 'r', B: 'r', C: 'r', D: 'r', E: 'r' }][v]), [0, 3, 1, 0, 'Top-down, step by step']],
    [v => ['<b>Bottom-up</b>: start with the real D and E. A driver calls them. No stubs are ever needed.', 'Now B is real and uses the real D and E. A driver stands in for A.', 'Test C with its own driver as well.', 'Last, add the real A. Every module below it is already tested.'][v], (p, v) => v === 0 ? arrow(100, 122, 54, 149, I, 2.5) + arrow(100, 122, 146, 149, I, 2.5) + box(64, 87, 72, 34, 'driver', Y, { z: 14 }) + box(18, 151, 72, 34, 'D', G, { z: 14 }) + box(110, 151, 72, 34, 'E', G, { z: 14 }) : tree([0, { A: 'd', B: 'r', C: 'x', D: 'r', E: 'r' }, { A: 'd', B: 'r', C: 'r', D: 'r', E: 'r' }, { A: 'r', B: 'r', C: 'r', D: 'r', E: 'r' }][v]), [0, 3, 1, 0, 'Bottom-up, step by step']]
  ]);
}

// ---- communication diagrams
{
  const ob = (x, y, s, o = 1, col = G) => box(x, y, 92, 34, s, col, { z: 13, o }), msg = (x, y, s, o) => t(x, y, s, { z: 12.5, o });
  const link = (a, b, o = 1) => l([a, b], N, 3, { o });
  const go = (x1, y1, x2, y2, p) => arrow(x1, y1, x2, y2, R, 3.5, p);
  const base = n => man(32, 78, 'customer') + link([48, 98], [98, 98]) + ob(100, 81, 'Controller', 1, B) + (n > 0 ? link([146, 80], [146, 46]) + ob(100, 12, 'Showing') : '') + (n > 1 ? link([192, 90], [256, 32]) + ob(256, 12, 'Screen', 1, V) : '') + (n > 2 ? link([192, 100], [256, 100]) + ob(256, 82, 'Payment', 1, O) : '') + (n > 3 ? link([146, 116], [146, 152]) + ob(100, 152, 'Booking') : '');
  see('pass-it-on', 200, [
    ['The customer chooses a film. An actor <b>never</b> sends a message to an internal object directly. Message 1 goes to the <b>Controller</b>.', p => base(0) + go(50, 88, 98, 88, p) + msg(74, 72, '1: pick film', at(p, .4, .8))],
    ['Which object knows the free seats? The <b>Showing</b>, because it holds that data. The controller asks it in message 1.1. The reason is <b>Information Expert</b>.', p => base(1) + go(156, 78, 156, 48, p) + st(164, 68, '1.1: get free seats', { z: 12.5, o: p })],
    ['Displaying is the job of the <b>View</b>. This is message 1.2, because it is still part of handling message 1.', p => base(2) + go(196, 78, 254, 24, p) + msg(296, 66, '1.2: show seats', p)],
    ['The customer\'s reply is a new message, number 3. (2 was the seats being returned.) The external bank is reached through an <b>Interface</b> object: 3.1.', p => base(3) + go(50, 88, 98, 88, at(p, 0, .4)) + msg(66, 76, '3: pay', at(p, .2, .4)) + go(194, 112, 254, 112, at(p, .5, 1)) + msg(262, 134, '3.1: approve card', at(p, .7, 1)), null, 1900],
    ['An object must create the <b>Booking</b>: 3.2. The controller has the data needed to initialise it, so the reason is <b>Creator</b>. The exam wants a reason for each message.', p => base(4) + go(156, 118, 156, 150, p) + st(164, 140, '3.2: make booking', { z: 12.5, o: p })]
  ]);
}

// ---- domain models
{
  const cl = (x, y, s, at0 = [], o = 1) => box(x, y, 104, 28, s, G, { x: 3, z: 14, o }) + r(x, y + 28, 104, 12 + at0.length * 18, 'none', { x: 3, s: G, o }) + at0.map((q, i) => st(x + 8, y + 46 + i * 18, q, { z: 13, o })).join('');
  const w = (x, y, s, k, p) => { const n = s.length * 8.1 + 8; return (k ? r(x - 4, y - 15, n, 21, k === 1 ? Y : 'none', { x: 4, s: k === 2 ? R : 'none', o: p }) : '') + st(x, y, s, { c: k === 1 && p > .5 ? K : I }); };
  const story = p => w(20, 50, 'A') + w(36, 50, 'customer', 1, p) + w(112, 50, 'makes') + w(162, 50, 'bookings.', 1, p) + w(20, 80, 'Each') + w(60, 80, 'booking', 1, p) + w(128, 80, 'has a') + w(172, 80, 'date', 2, p) + w(212, 80, 'and is for') + w(20, 110, 'one') + w(54, 110, 'showing', 1, p) + w(122, 110, 'of a') + w(158, 110, 'film.', 1, p);
  see('how-many-each', 200, [
    ['Mark the nouns in the description. A noun with details of its own is a <b>class</b> (yellow). A date is a single value, so it is an <b>attribute</b> (red outline).', p => story(at(p, .3, .8))],
    ['Draw a box for each class. An attribute goes <b>inside</b> the class it describes.', p => cl(10, 60, 'Customer', ['name'], at(p, 0, .3)) + cl(246, 60, 'Booking', ['date'], at(p, .4, .7))],
    ['Draw an <b>association</b> and name it with a verb: customer makes booking.', p => cl(10, 60, 'Customer', ['name']) + cl(246, 60, 'Booking', ['date']) + l([[114, 88], [mid(114, 246, p), 88]], I, 2.5) + t(180, 80, 'makes', { z: 14, o: p })],
    ['Now multiplicity. For <b>one</b> customer, how many bookings? Zero or more, so write * at the <b>Booking</b> end.', p => man(46, 60, 'one customer') + [0, 1, 2].map(i => box(250, 24 + i * 52, 90, 34, 'booking', G, { z: 13, o: at(p, i / 4, i / 4 + .2) }) + arrow(58, 80, 246, 41 + i * 52, N, 2.5, at(p, i / 4, i / 4 + .2))).join('') + t(228, 96, '*', { z: 30, c: 'var(--bad)', o: at(p, .8, 1) })],
    ['For <b>one</b> booking, how many customers? Exactly one, so write 1 at the Customer end. Every association needs both.', p => cl(10, 60, 'Customer', ['name']) + cl(246, 60, 'Booking', ['date']) + l([[114, 88], [246, 88]], I, 2.5) + t(180, 80, 'makes', { z: 14 }) + t(232, 112, '*', { z: 22, c: 'var(--bad)' }) + t(124, 108, '1', { z: 18, c: 'var(--bad)', o: at(p, .5, .8) }) + arrow(236, 140, 126, 140, O, 3, at(p, 0, .5)) + t(180, 164, 'one booking has one customer', { z: 14, c: S, o: at(p, .3, .6) })]
  ]);
}

// ---- sprints
{
  const col = (v, n, total, x0 = 16) => { let left = total, s = ''; const k = Math.ceil(total / v), w = Math.min(48, 320 / (k + 1)); for (let i = 0; i < k; i++) { const h = Math.min(v, left); left -= h; const o = at(n, i, i + .8); s += r(x0 + i * w, 140 - v * 5, w - 6, v * 5, 'none', { s: N, o }) + r(x0 + i * w, 140 - h * 5 * o, w - 6, h * 5 * o, B, { x: 4 }) + t(x0 + i * w + (w - 6) / 2, 158, i + 1, { z: 13, o }) + t(x0 + i * w + (w - 6) / 2, 134, h, { z: 13, c: W, o }); } const o = at(n, k, k + .8); return s + r(x0 + k * w, 140 - v * 5, w - 6, v * 5, V, { o }) + t(x0 + k * w + (w - 6) / 2, 158, 'release', { z: 11, o }); };
  see('sprint-planner', 180, [
    ['The backlog is <b>60 story points</b>. The team completes about 14 points in a sprint. That is its <b>velocity</b>.', p => Array.from({ length: 60 }, (_, i) => r(20 + (i % 20) * 16, 40 + (i / 20 | 0) * 18, 13, 14, B, { x: 3, o: at(p, i / 70, i / 70 + .1) })).join('') + t(180, 130, '60 points', { z: 17 })],
    ['60 &divide; 14 = 4.3. After four sprints 4 points remain, so a <b>fifth</b> sprint is needed. Always round up.', p => col(14, 5 * p, 60), null, 2600],
    ['Add <b>one release sprint</b> for final testing, documentation and handover. State in the exam that you assumed it. Total: 6 sprints.', p => col(14, 5 + p, 60)],
    [v => `At a velocity of ${v}, 60 &divide; ${v} = ${(60 / v).toFixed(1)}, so ${Math.ceil(60 / v)} sprints plus 1 = <b>${Math.ceil(60 / v) + 1}</b>. ${v < 14 ? 'Give both options: a later date, or fewer points by the original date.' : ''}`, (p, v) => col(v, 99, 60), [6, 22, 1, 10, 'Velocity']]
  ]);
}

// ---- state diagrams
{
  const st1 = (x, y, w, h, s, on) => r(x, y, w, h, on ? Y : 'var(--card)', { s: I, x: 14, w: 2.5 }) + t(x + w / 2, y + h / 2 + 5, s, { c: on ? K : I });
  const pic = (a, extra = '') => st1(8, 74, 76, 44, 'Off', a === 0) + r(150, 24, 202, 152, 'none', { s: I, x: 16, w: 2.5 }) + st(164, 42, 'On', { z: 14 }) + st1(168, 82, 72, 40, 'Idle', a === 1) + st1(268, 82, 72, 40, 'Busy', a === 2) + arrow(86, 86, 148, 86, I, 2.5) + t(116, 78, 'power', { z: 12 }) + arrow(148, 112, 88, 112, I, 2.5) + t(116, 128, 'power', { z: 12 }) + c(182, 58, 5, I) + arrow(182, 62, 194, 80, I, 2) + arrow(242, 94, 266, 94, I, 2.5) + l([[304, 124], [304, 146], [204, 146]], I, 2.5) + arrow(204, 146, 204, 125, I, 2.5) + t(254, 164, 'done', { z: 12 }) + t(268, 74, 'job [paper] / beep', { z: 11.5 }) + extra;
  const log = (a, p) => a.map((s, i) => box(12 + i * 114, 186, 108, 26, s, [R, O, G][i % 3], { z: 12, o: at(p, i / a.length, i / a.length + .25) })).join('');
  see('state-hopper', 220, [
    ['An object is in exactly one <b>state</b> at a time. This printer starts in Off.', p => pic(0)],
    ['The event <b>power</b> takes the transition to the composite state On. Its <b>initial transition</b> (black dot) then leads to Idle.', p => pic(p < .3 ? 0 : p < .7 ? -1 : 1, c(mid(86, 190, at(p, .1, .7)), mid(86, 80, at(p, .3, .7)), p < .9 ? 7 : 0, R)), null, 2000],
    ['A label reads <b>event [guard] / action</b>. When job arrives, the guard is checked. Only if there is paper is the transition taken and the action, beep, run.', p => pic(p < .6 ? 1 : 2, box(12, 186, 336, 26, p < .4 ? 'job. Is there paper? Yes' : 'job. Is there paper? Yes, so beep', G, { z: 13 })), null, 1800],
    ['If the guard is false, or no arrow has that event\'s name, <b>nothing happens</b>. You stay where you are.', p => pic(1, box(12, 186, 336, 26, 'job. Is there paper? No. Stay in Idle', R, { z: 13, o: at(p, .2, .6) }))],
    ['Now power arrives in Busy. The transition leaves from the edge of On, so it applies in <b>every</b> inner state. Order: exit actions from the inside out, the transition action, then entry actions from the outside in.', p => pic(p < .7 ? 2 : 0, log(['1. exit Busy', '2. exit On', '3. enter Off'], p)), null, 2600]
  ]);
}

// ---- boundary tests
{
  const X = v => 20 + (v - 10) * 5.1, bandy = (a, b, s, col, o = 1) => r(X(a), 76, X(b) - X(a), 40, col, { x: 0, o }) + t((X(a) + X(b)) / 2, 101, s, { z: 14, c: W, o }), base = o => bandy(10, 18, 'no', R, o) + bandy(18, 65.6, 'yes', G, o) + bandy(65.6, 76, 'no', R, o) + t(X(18), 136, '18', { z: 14 }) + t(X(65), 136, '65', { z: 14 });
  const pt = (v, o, col = Y) => c(X(v), 62, 7, col, { s: K, o }) + t(X(v), 46, v, { z: 13, o });
  see('on-the-edge', 176, [
    ['The specification accepts ages 18 to 65. In closed-box testing you <b>cannot see the code</b>, and you cannot test every value.', p => base(p) + t(180, 24, 'Is the age accepted?', { z: 14, c: S })],
    ['Ages in one <b>equivalence class</b> should all behave the same, so test one value from each: 14, 40 and 70.', p => base(1) + pt(14, at(p, 0, .3)) + pt(40, at(p, .3, .6)) + pt(70, at(p, .6, .9))],
    ['Errors are most common at the limits, such as &gt; written for &gt;=. So test the <b>boundary values</b>: 17, 18, 19 and 64, 65, 66.', p => bandy(10, 18, 'no', R) + bandy(18, 65.6, 'yes', G) + bandy(65.6, 76, 'no', R) + [[17, -14], [18, 0], [19, 14], [64, -14], [65, 0], [66, 14]].map(([v, d], i) => c(X(v < 40 ? 18 : 65) + d * 1.5, 62, 7, Y, { s: K, o: at(p, i / 7, i / 7 + .15) }) + t(X(v < 40 ? 18 : 65) + d * 1.6, 46, v, { z: 13, o: at(p, i / 7, i / 7 + .15) })).join('')],
    [v => { const got = v > 18 && v <= 65, want = v >= 18 && v <= 65; return `This code has an error: <code>age &gt; 18</code> instead of <code>&gt;= 18</code>. Input ${v}: it returns ${got ? 'yes' : 'no'}, and should return ${want ? 'yes' : 'no'}. ${got === want ? 'This test passes, so it does not find the error.' : '<b>This test finds it.</b> Only the boundary value does.'}`; }, (p, v) => { const bad = v === 18; return base(1) + pt(v, 1, bad ? R : Y) + t(180, 168, bad ? 'wrong answer' : 'right answer', { z: 17, c: bad ? 'var(--bad)' : I }); }, [12, 74, 1, 30, 'Age']]
  ]);
}

// ---- class diagrams to C++
{
  const cl = (x, y, w, s, rows = [], it) => r(x, y, w, 26, G, { x: 3 }) + `<text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-size="14" font-weight="800" ${it ? 'font-style="italic"' : ''} style="fill:#fff">${s}</text>` + r(x, y + 26, w, 8 + rows.length * 18, 'none', { x: 3, s: G }) + rows.map((q, i) => `<text x="${x + 6}" y="${y + 43 + i * 18}" font-size="12.5" font-weight="700" ${it && q.includes('(') ? 'font-style="italic"' : ''} style="fill:${I}">${q}</text>`).join('');
  const tri = (x, y) => shape([[x, y], [x - 9, y + 14], [x + 9, y + 14]], 'var(--bg)', { s: I, w: 2.5 });
  see('blueprint', 206, [
    ['A class box in UML and its C++. An <b>attribute</b> becomes private data with a getter and a setter.', p => cl(10, 40, 120, 'Lamp', ['level: int']) + code(150, 40, ['class Lamp {', ' public:', '  int getLevel();', '  void setLevel(', '       int v);', ' private:', '  int level;', '};'], p < .5 ? 6 : p < .8 ? 2 : 3, 12.5), null, 2400],
    ['<b>{read-only}</b> means other classes may not change it, so write a getter and <b>no setter</b>.', p => cl(10, 40, 128, 'Lamp', ['id: int {read-only}']) + code(158, 60, ['class Lamp {', ' public:', '  int getId();', ' private:', '  int id;', '};'], 2, 12.5)],
    ['A <b>hollow triangle</b> is inheritance and points at the base class. A lamp is a device: <code>class Lamp : public Device</code>.', p => cl(20, 20, 110, 'Device') + cl(20, 124, 110, 'Lamp') + l([[75, 124], [75, 68]], I, 2.5) + tri(75, 55) + code(150, 90, ['class Lamp :', '  public Device {', '};'], 1, 12.5)],
    ['<b>Italics</b> mean abstract. In C++ that is a pure virtual function, <code>virtual ... = 0</code>. The derived class must implement it.', p => cl(14, 20, 116, 'Device', ['turnOn()'], 1) + cl(14, 134, 116, 'Lamp', ['turnOn()']) + l([[72, 134], [72, 86]], I, 2.5) + tri(72, 73) + code(144, 50, ['virtual void', '  turnOn() = 0;', '', '', '', 'void turnOn()', '  override;'], p < .5 ? 1 : 5, 12.5), null, 2000],
    ['A plain arrow is an <b>association</b>. With <b>*</b> at the end, the class keeps a list of pointers, with get, add and remove functions.', p => cl(10, 24, 100, 'Room') + cl(10, 140, 100, 'Lamp') + arrow(60, 60, 60, 138, I, 2.5) + t(76, 134, '*', { z: 22 }) + st(70, 100, 'lamps', { z: 13 }) + code(136, 60, ['vector&lt;Lamp*&gt; lamps;', '', 'getLamps();', 'addLamp(Lamp* l);', 'removeLamp(Lamp* l);'], [0, 2, 3, 4][Math.min(3, Math.floor(p * 4))], 12.5), null, 2800]
  ]);
}
}
