// Moving pictures for probability
{
const { Y, G, R, B, O, K, W, I, S, N, at, mid, t, r, c, l, shape, arrow, box, bits, plot } = Arcade.P, see = Arcade.see, D = (v, n = 2) => (+v).toFixed(n);
const phi = z => { let s = 0; for (let i = 0; i < 400; i++) { const x = -8 + (z + 8) * (i + .5) / 400; s += Math.exp(-x * x / 2); } return s * (z + 8) / 400 / Math.sqrt(2 * Math.PI); };
const area = (fn, a, b, X, Yy, col, o = 1) => b > a ? shape([[X(a), Yy(0)], ...plot(fn, a, b, X, Yy, 60), [X(b), Yy(0)]], col, { o }) : '';
const pin = (x, y, col = R) => shape([[x, y], [x - 13, y + 22], [x + 13, y + 22]], col);

// ---- normal
{
  const X = z => 180 + z * 48, Yy = v => 140 - v * 260, f = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), z1 = 10 / 7;
  const bell = l(plot(f, -3.5, 3.5, X, Yy), I, 3) + l([[10, 140], [350, 140]], I, 2), cm = [-2, -1, 0, 1, 2].map(z => t(X(z), 158, 175 + 7 * z, { z: 13 })).join('') + t(350, 158, 'cm', { z: 12, a: 'end', c: S }), zs = o => [-2, -1, 0, 1, 2].map(z => t(X(z), 182, z, { z: 13, c: 'var(--bad)', o })).join('') + t(350, 182, 'Z', { z: 13, a: 'end', c: 'var(--bad)', o });
  see('slide-the-bell', 204, [
    ['Heights are normal, with mean 175 cm and standard deviation 7 cm. The total area under the density is <b>1</b>.', p => area(f, -3.5, mid(-3.5, 3.5, p), X, Yy, Y, .6) + bell + cm],
    ['How many are taller than 185? That is the <b>area to the right</b> of 185.', p => area(f, mid(3.5, z1, p), 3.5, X, Yy, Y) + bell + cm + l([[X(z1), 140], [X(z1), 60]], R, 3) + t(X(z1), 52, '185')],
    ['The table is for the standard normal, Z. Convert: Z = (185 &minus; 175) &divide; 7 = <b>1.43</b>. Z is the number of standard deviations from the mean.', p => area(f, z1, 3.5, X, Yy, Y) + bell + cm + zs(at(p, 0, .4)) + arrow(X(0), 118, mid(X(0), X(z1), at(p, .4, 1)), 118, R, 3) + l([[X(z1), 140], [X(z1), 60]], R, 3) + t(X(z1), 52, 'Z = 1.43', { o: at(p, .7, 1) })],
    ['The table gives the area to the <b>left</b>: 0.9236. For "more than 185", P = 1 &minus; 0.9236 = <b>0.0764</b>.', p => area(f, -3.5, mid(-3.5, z1, at(p, 0, .6)), X, Yy, G, .75) + area(f, z1, 3.5, X, Yy, Y, at(p, .6, .9)) + bell + zs(1) + t(X(-.1), 112, '0.9236', { c: W, o: at(p, .5, .7) }) + t(X(2.3), 100, '0.0764', { o: at(p, .8, 1) }), null, 2000],
    [v => `The <b>mean</b> of n = ${v} ${v === 1 ? 'height' : 'heights'}. Its standard deviation is &sigma;/&radic;n = 7 &divide; &radic;${v} = ${D(7 / Math.sqrt(v))}, so for 180 cm, Z = 5 &divide; ${D(7 / Math.sqrt(v))} = ${D(5 * Math.sqrt(v) / 7)}.`, (p, v) => { const q = Math.sqrt(v), g = z => f(z * q) * q, Y2 = y => 140 - y * 260 / 5 * 1.05; return area(g, 5 / 7, 3.5, X, Y2, Y) + l(plot(g, -3.5, 3.5, X, Y2, 260), I, 3) + l([[10, 140], [350, 140]], I, 2) + cm + l([[X(5 / 7), 140], [X(5 / 7), 30]], R, 2.5) + t(X(5 / 7) + 6, 40, '180', { a: 'start' }) + t(350, 90, 'over 180: ' + D(1 - phi(5 * q / 7), 3), { a: 'end', z: 14 }); }, [1, 25, 1, 1, 'People in the average']],
    [v => `Slide Z. Left of ${D(v, 1)} is ${D(phi(v), 4)}. Right of it is ${D(1 - phi(v), 4)}. They always add to 1.`, (p, v) => area(f, -3.5, v, X, Yy, G, .75) + area(f, v, 3.5, X, Yy, Y) + bell + zs(1) + l([[X(v), 140], [X(v), 24]], R, 3), [-3, 3, .1, 0, 'Z']]
  ]);
}

// ---- spot the method
{
  const coin = (x, y, s, o = 1) => c(x, y, 14, s === 'y' ? Y : 'var(--card)', { s: I, o }) + t(x, y + 6, s === 'y' ? '&#10003;' : s === 'n' ? '&#10007;' : '?', { z: 15, c: s === 'y' ? K : I, o }), row = (s, y, p) => [...s].map((q, i) => coin(32 + i * 33, y, q, at(p, i / s.length, (i + 1) / s.length))).join('');
  const ticks = [0.06, .13, .31, .36, .55, .71, .76, .92], time = l([[16, 110], [344, 110]], I, 3), big = s => t(180, 28, s, { z: 20 });
  see('which-sum', 176, [
    ['A fixed number of trials, each a success or a failure, and you count the successes. "How many of the 10?" That is <b>binomial</b>.', p => big('Binomial') + row('nynnyynnyn', 90, p) + t(180, 140, '10 trials, count the successes', { z: 14, c: S }), null, 1800],
    ['No fixed number of trials. Events happen at a known average rate. "How many in an hour?" That is <b>Poisson</b>.', p => big('Poisson') + time + ticks.map(u => l([[16 + 328 * u, 110], [16 + 328 * u, 84]], O, 5, { o: at(p, u, u + .05) })).join('') + t(180, 140, 'one hour: count the events', { z: 14, c: S }), null, 1800],
    ['The same events, but the question is the <b>time until the next one</b>. That is a continuous quantity, so it is <b>exponential</b>.', p => big('Exponential') + time + ticks.map(u => l([[16 + 328 * u, 110], [16 + 328 * u, 84]], O, 5)).join('') + arrow(16 + 328 * .36, 70, 16 + 328 * .55, 70, R, 4, p) + t(16 + 328 * .455, 60, 'this gap', { z: 14, o: p })],
    ['Repeated trials, but the number is not fixed. You stop at the first success. "How many trials will it take?" That is <b>geometric</b>.', p => big('Geometric') + row('nnnny', 90, p) + t(180, 140, 'stop at the first success', { z: 14, c: S }), null, 1800],
    ['A mean and a standard deviation are given, and you want the proportion above or below a value. That is <b>normal</b>.', p => { const X = z => 180 + z * 44, Yy = v => 140 - v * 190, f = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); return big('Normal') + area(f, 1, mid(1, 3.4, p), X, Yy, Y) + l(plot(f, -3.4, 3.4, X, Yy), I, 3) + l([[16, 140], [344, 140]], I, 2); }],
    ['A small sample and a claimed mean. Is the sample consistent with the claim? That is a <b>t-test</b>.', p => big('t-test') + time + [.2, .26, .3, .34, .41].map((u, i) => c(16 + 328 * u, 96, 8, G, { o: at(p, i / 5, i / 5 + .2) })).join('') + l([[16 + 328 * .62, 118], [16 + 328 * .62, 66]], R, 4) + t(16 + 328 * .62, 58, 'the claim', { z: 14 }) + t(16 + 328 * .3, 140, 'the sample', { z: 14, c: S })],
    ['"Of those who failed, how many&hellip;" is <b>conditional</b>: divide by the size of that group. If you know the result and want the cause, use <b>Bayes</b>.', p => big('Conditional and Bayes') + box(20, 66, 66, 34, 'cause', G) + arrow(90, 83, 146, 83, I, 3, at(p, 0, .4)) + box(150, 66, 66, 34, 'result', O) + t(118, 124, 'conditional', { z: 14 }) + arrow(248, 83, 300, 83, 'transparent') + box(284, 66, 66, 34, 'cause', G) + arrow(220, 83, 280, 83, R, 3, at(p, .5, 1)) + t(252, 124, 'Bayes', { z: 14, c: 'var(--bad)' })]
  ]);
}

// ---- Bayes: a crowd of 1000
{
  // probability tree for D and T: a, b, c fade in the priors, the rates and the products
  const br = (x1, y1, x2, y2, lab, o, hot) => l([[x1, y1], [x2, y2]], hot ? R : I, hot ? 3.5 : 2, { o }) + t((x1 + x2) / 2, (y1 + y2) / 2 + (y2 > y1 ? 19 : -8), lab, { z: 13, o });
  const tree = (a, b, h) => c(24, 100, 5, I) + br(24, 100, 118, 52, '0.02', a) + br(24, 100, 118, 150, '0.98', a) + t(132, 57, 'D', { o: a }) + t(136, 155, 'D<tspan dy="-5" font-size="11">c</tspan>', { o: a }) + br(148, 48, 236, 24, '0.9', b, h) + br(148, 56, 236, 80, '0.1', b) + br(152, 146, 236, 124, '0.05', b, h) + br(152, 154, 236, 178, '0.95', b) + ['T', 'not T', 'T', 'not T'].map((s, i) => t(242, [29, 85, 129, 183][i], s, { a: 'start', z: 14, o: b })).join('') + t(350, 29, '0.018', { a: 'end', o: h, c: 'var(--bad)' }) + t(350, 129, '0.049', { a: 'end', o: h, c: 'var(--bad)' });
  see('crowd-control', 216, [
    ['A test for a disease. The <b>prior</b>: 2% of people have it, so P(D) = 0.02 and P(D<sup>c</sup>) = 1 &minus; 0.02 = <b>0.98</b>.', p => tree(p, 0, 0)],
    ['The <b>test rates</b>. It is positive (T) for 90% of people with the disease, P(T|D) = 0.9, and for 5% of the others, P(T|D<sup>c</sup>) = 0.05.', p => tree(1, p, 0)],
    ['<b>Multiply along each branch</b> that ends in T: 0.02 &times; 0.9 = <b>0.018</b> and 0.98 &times; 0.05 = <b>0.049</b>.', p => tree(1, 1, p)],
    ['<b>Total probability</b>: add those branches. P(T) = 0.018 + 0.049 = <b>0.067</b>.', p => tree(1, 1, 1) + t(180, 208, 'P(T) = 0.018 + 0.049 = 0.067', { o: p })],
    ['<b>Bayes</b>: P(D|T) = P(T|D)P(D) &divide; P(T) = 0.018 &divide; 0.067 = <b>0.269</b>. This is not P(T|D), which is 0.9.', p => tree(1, 1, 1) + t(180, 208, 'P(D|T) = 0.018 &divide; 0.067 = 0.269', { o: p, c: 'var(--bad)' })],
    [v => { const a = v / 100 * .9, f = (1 - v / 100) * .05; return `Change the prior, with the same test. P(D) = ${D(v / 100)}: P(T) = ${D(a, 4)} + ${D(f, 4)} = ${D(a + f, 4)}, so P(D|T) = <b>${D(a / (a + f), 3)}</b>.`; }, (p, v) => { const a = v / 100 * .9, f = (1 - v / 100) * .05, W0 = 320, q = a / (a + f); return t(20, 40, 'P(T) split by cause', { a: 'start', z: 14, c: S }) + r(20, 56, W0 * q, 44, B, { x: 0 }) + r(20 + W0 * q, 56, W0 * (1 - q), 44, O, { x: 0 }) + r(20, 126, 14, 14, B, { x: 0 }) + t(42, 138, `with the disease: ${D(a, 4)}`, { a: 'start', z: 14 }) + r(20, 152, 14, 14, O, { x: 0 }) + t(42, 164, `without it: ${D(f, 4)}`, { a: 'start', z: 14 }) + t(20, 200, `P(D|T) = ${D(q, 3)}`, { a: 'start', z: 18 }); }, [1, 60, 1, 2, 'P(D), %']]
  ]);
}

// ---- two events
{
  const sq = (x, y, w, h, s, v, col, o = 1) => r(x, y, w, h, col, { o, x: 8, s: N }) + t(x + w / 2, y + h / 2 - 3, s, { z: 14, c: col === Y || col === O ? (col === Y ? K : W) : I, o }) + t(x + w / 2, y + h / 2 + 18, v, { z: 18, c: col === O ? W : col === Y ? K : I, o });
  const four = (hi, o = 1) => sq(40, 36, 136, 70, 'only A', '0.3', hi.includes(0) ? Y : 'none', o) + sq(184, 36, 136, 70, 'both', '0.2', hi.includes(1) ? Y : 'none', o) + sq(40, 114, 136, 70, 'neither', '0.3', hi.includes(2) ? Y : 'none', o) + sq(184, 114, 136, 70, 'only B', '0.2', hi.includes(3) ? Y : 'none', o);
  const ven = (o, s = '') => c(140, 108, 68, B, { o: .35 * o }) + c(222, 108, 62, O, { o: .4 * o }) + c(140, 108, 68, 'none', { s: B, w: 3 }) + c(222, 108, 62, 'none', { s: O, w: 3 }) + s;
  see('four-boxes', 206, [
    ['Two events, A and B. P(A) = 0.5, P(B) = 0.4 and P(A &cap; B) = 0.2. The overlap is A &cap; B.', p => ven(1) + t(84, 34, 'A is 0.5') + t(280, 34, 'B is 0.4') + t(182, 113, '0.2', { z: 17, o: p })],
    ['P(A) + P(B) counts the overlap <b>twice</b>, so subtract it once: P(A &cup; B) = 0.5 + 0.4 &minus; 0.2 = <b>0.7</b>.', p => ven(1) + c(182, 108, 24 + 6 * Math.sin(p * 9), 'none', { s: R, w: 4 }) + t(182, 113, '&times;2', { z: 17 }) + t(180, 200, '0.5 + 0.4 &minus; 0.2 = 0.7', { o: at(p, .5, 1) })],
    ['Split the sample space into regions. P(A) = 0.5 includes the overlap, 0.2, so <b>A only is 0.3</b>. In the same way, B only is 0.4 &minus; 0.2 = 0.2.', p => ven(1) + t(108, 113, '0.3', { z: 17, o: at(p, 0, .4) }) + t(182, 113, '0.2', { z: 17 }) + t(252, 113, '0.2', { z: 17, o: at(p, .3, .7) }) + t(180, 200, 'only A, both, only B')],
    ['The four regions add to 1, so <b>neither</b> is 1 &minus; 0.3 &minus; 0.2 &minus; 0.2 = 0.3.', p => four(p > .6 ? [2] : [], at(p, 0, .4))],
    [v => ['<b>A or B</b> (A &cup; B): every region in A, in B or in both. 0.3 + 0.2 + 0.2 = 0.7.', '<b>A and B</b> (A &cap; B): one region, 0.2.', '<b>Not A</b> (A<sup>c</sup>): the regions outside A. 0.3 + 0.2 = 0.5.', '<b>Exactly one</b>: only A plus only B. 0.3 + 0.2 = 0.5.', '<b>Not both</b>: everything except the overlap. 1 &minus; 0.2 = 0.8.'][v], (p, v) => four([[0, 1, 3], [1], [2, 3], [0, 3], [0, 2, 3]][v]) + t(180, 24, ['A or B', 'A and B', 'not A', 'exactly one', 'not both'][v]), [0, 4, 1, 0, 'What the question asks']]
  ]);
}

// ---- t-test
{
  const X = v => 180 + (v - 500) * 14, pts = [490, 492, 494, 496, 496, 498, 500, 502], xs = X, dotY = v => 92, tX = q => 180 + q * 36;
  const line = l([[14, 104], [346, 104]], I, 2) + [490, 495, 500, 505, 510].map(v => l([[X(v), 104], [X(v), 110]], I, 2) + t(X(v), 124, v, { z: 13 })).join(''), claim = l([[X(500), 104], [X(500), 34]], R, 3) + t(X(500), 26, 'claim: 500', { z: 14 });
  const cnt = {}; const dots = p => { const h = {}; return pts.map((v, i) => { h[v] = (h[v] || 0) + 1; return c(X(v), 94 - (h[v] - 1) * 17, 7, G, { o: at(p, i / 9, i / 9 + .1) }); }).join(''); };
  const tl = l([[14, 150], [346, 150]], I, 2) + [-4, -2, 0, 2, 4].map(q => t(tX(q), 170, q, { z: 13 })).join(''), zone = o => r(14, 141, tX(-2.365) - 14, 18, R, { x: 0, o: .5 * o }) + r(tX(2.365), 141, 346 - tX(2.365), 18, R, { x: 0, o: .5 * o });
  see('judge-the-claim', 196, [
    ['The label claims a mean of 500 ml. Eight bottles (green) have a sample mean of 496. H<sub>0</sub>: &mu; = 500. H<sub>1</sub>: &mu; &ne; 500.', p => line + claim + dots(p) + arrow(X(496), 146, X(496), 128, B, 3, at(p, .8, 1)) + t(X(496), 162, 'mean 496', { z: 14, o: at(p, .8, 1) }), null, 1800],
    ['How much does a sample mean vary? Its <b>standard error</b> is s &divide; &radic;n. Here s = 4 and n = 8, so it is 4 &divide; 2.83 = <b>1.41</b>.', p => line + claim + r(X(500 - 1.414 * p), 60, 2 * 14 * 1.414 * p, 40, Y, { o: .7 }) + c(X(496), 94, 8, B) + t(X(496), 80, '496', { z: 14 }) + t(180, 156, 'yellow: one standard error each side', { z: 14, c: S })],
    ['<b>t</b> is the distance from the claim to the sample mean, in standard errors: (496 &minus; 500) &divide; 1.41 = <b>&minus;2.83</b>.', p => line + claim + c(X(496), 94, 8, B) + [0, 1, 2].map(i => { const e = Math.min(i + 1, 2.83); return arrow(X(500 - i * 1.414), 78 - i * 0, X(500 - e * 1.414), 78, O, 3, at(p, i / 3, (i + 1) / 3)); }).join('') + t(180, 160, `t = &minus;${D(2.83 * p)}`, { z: 20 }), null, 1800],
    ['The critical value comes from the t table: n &minus; 1 = <b>7</b> degrees of freedom, two-sided 5%, so column 0.025: <b>2.365</b>. The rejection regions are red.', p => tl + zone(p) + t(tX(0), 134, 'do not reject', { z: 14 }) + t(tX(-3.5), 134, 'reject', { z: 14, o: p }) + t(tX(3.5), 134, 'reject', { z: 14, o: p }) + t(180, 60, 'The t scale', { z: 17 })],
    ['&minus;2.83 is in the rejection region, so <b>reject H<sub>0</sub></b> at the 5% level.', p => tl + zone(1) + arrow(mid(tX(0), tX(-2.83), p), 96, mid(tX(0), tX(-2.83), p), 140, B, 4) + t(tX(-2.83), 84, 't = &minus;2.83', { o: at(p, .7, 1) })],
    [v => { const q = (v - 500) / Math.SQRT2; return `If the sample mean were ${v}, t would be ${D(q).replace('-', '&minus;')}. ${Math.abs(q) > 2.365 ? '<b>In the rejection region: reject H<sub>0</sub>.</b>' : '<b>Not in the rejection region: do not reject H<sub>0</sub>.</b> That does not prove that it is true.'}`; }, (p, v) => { const q = Math.max(-4.5, Math.min(4.5, (v - 500) / Math.SQRT2)); return tl + zone(1) + arrow(tX(q), 96, tX(q), 140, B, 4) + t(tX(q), 84, 't = ' + D(q).replace('-', '&minus;')); }, [494, 506, .5, 498, 'Sample mean']]
  ]);
}

// ---- counting
{
  const nm = 'ABCD', col = { A: G, B, C: O, D: '#7a2fa0' }, chip = (x, y, s, o) => c(x, y, 13, col[s], { o }) + t(x, y + 5, s, { c: W, z: 14, o }), pr = []; for (const a of nm) for (const b of nm) if (a !== b) pr.push(a + b);
  const pair = (s, x, y, o) => chip(x - 13, y, s[0], o) + chip(x + 15, y, s[1], o), P0 = i => [70 + (i / 3 | 0) * 74, 70 + (i % 3) * 40];
  const cell = (a, b) => [66 + (b - 1) * 42, 34 + (a - 1) * 27], dice = tot => [1, 2, 3, 4, 5, 6].map(a => t(48, cell(a, 1)[1] + 18, a, { z: 14, c: B === B ? S : S }) + t(cell(1, a)[0] + 20, 26, a, { z: 14, c: S }) + [1, 2, 3, 4, 5, 6].map(b => box(...cell(a, b), 39, 24, '' + (a + b), a + b === tot ? Y : 'none', { z: 13, x: 4, s: N, c: a + b === tot ? K : I })).join('')).join('');
  see('line-them-up', 206, [
    ['Four people: A, B, C, D. Choose a <b>chair, then a secretary</b>. There are 4 choices for the first and 3 for the second: 4 &times; 3 = <b>12</b> ways.', p => pr.map((s, i) => pair(s, ...P0(i), at(p, i / 13, i / 13 + .1))).join('') + t(180, 34, 'chair first, secretary second', { z: 14, c: S }), null, 2200],
    ['Now choose a <b>team of two</b>, with no roles. AB and BA are the same team, so every team has been counted twice.', p => pr.map((s, i) => pair(s, ...P0(i), s[0] < s[1] ? 1 : mid(1, .2, p))).join('') + t(180, 34, 'the faded ones are repeats', { z: 14, c: S, o: p })],
    ['12 &divide; 2 = <b>6</b> teams, which is 4C2. The test: <b>if two of them swap, is it a different result?</b> If yes, multiply down. If no, use nCr.', p => pr.filter(s => s[0] < s[1]).map((s, i) => pair(s, 90 + (i % 3) * 90, 80 + (i / 3 | 0) * 56, 1)).join('') + t(180, 34, '6 teams')],
    [v => { const n = 6 - Math.abs(v - 7); return `Two dice: 36 equally likely outcomes. A total of ${v} comes from <b>${n}</b> of them, so the chance is ${n}/36. (2,5) and (5,2) are different outcomes. A double is one outcome.`; }, (p, v) => dice(v), [2, 12, 1, 7, 'Total']]
  ]);
}

// ---- discrete mean and variance
{
  const xs = [1, 2, 4], ps = [.2, .5, .3], X = v => 40 + v * 58, mu = 2.4, base = 146, bars = (hi = Y) => xs.map((x, i) => r(X(x) - 17, base - ps[i] * 180, 34, ps[i] * 180, hi, { x: 3 }) + t(X(x), base - ps[i] * 180 - 7, ps[i], { z: 14 }) + t(X(x), base + 20, x, { z: 14, c: S })).join('') + l([[30, base], [330, base]], I, 5);
  see('lucky-dip', 206, [
    ['X takes the values 1, 2 and 4 with probabilities f(x) = 0.2, 0.5 and 0.3. They must <b>add to 1</b>.', p => xs.map((x, i) => r(X(x) - 17, base - ps[i] * 180 * p, 34, ps[i] * 180 * p, Y, { x: 0 }) + t(X(x), base - ps[i] * 180 * p - 7, ps[i], { z: 14, o: p }) + t(X(x), base + 20, x, { z: 14, c: S })).join('') + l([[30, base], [330, base]], I, 2)],
    ['Mean: multiply each value by its probability and add. &mu; = 1&times;0.2 + 2&times;0.5 + 4&times;0.3 = <b>2.4</b>. It does not have to be a value X can take.', p => bars() + l([[X(mu), base], [X(mu), mid(base, 26, p)]], R, 3) + t(X(mu), 20, '&mu; = 2.4', { o: at(p, .7, 1) })],
    ['Variance measures the spread: the average of (x &minus; &mu;)<sup>2</sup>. The squared distances are 1.96, 0.16 and 2.56.', p => bars() + l([[X(mu), 184], [X(mu), 26]], R, 3) + arrow(X(mu), 178, X(1), 178, O, 3, p) + arrow(X(mu), 178, X(4), 178, O, 3, p) + t(X(1.5), 198, '1.4&sup2; = 1.96', { z: 13, o: p }) + t(X(3.4), 198, '1.6&sup2; = 2.56', { z: 13, o: p })],
    ['The quick method: &sigma;&sup2; = E[X&sup2;] &minus; &mu;&sup2;. E[X&sup2;] = 1&times;0.2 + 4&times;0.5 + 16&times;0.3 = 7, so &sigma;&sup2; = 7 &minus; 5.76 = <b>1.24</b> and &sigma; = 1.11.', p => bars() + r(X(mu - 1.11 * p), 28, 58 * 2.22 * p, 118, B, { o: .2, x: 0 }) + l([[X(mu), base], [X(mu), 26]], R, 3) + t(X(mu), 20, '2.4 &plusmn; 1.11', { o: p })],
    [v => { const sd = Math.sqrt(1.24), q = xs.reduce((a, x, i) => a + (Math.abs(x - mu) < v * sd ? ps[i] : 0), 0); return `Within k = ${D(v, 1)} standard deviations is ${D(mu - v * sd)} to ${D(mu + v * sd)}. The probability is <b>${D(q, 1)}</b>. Chebyshev guarantees at least 1 &minus; 1/k&sup2; = <b>${D(1 - 1 / v / v)}</b>.`; }, (p, v) => { const w = v * Math.sqrt(1.24), a = Math.max(-.2, mu - w), b = Math.min(5.2, mu + w); return r(X(a), 28, 58 * (b - a), 118, B, { o: .2, x: 0 }) + bars() + l([[X(mu), base], [X(mu), 28]], R, 3); }, [1, 2.5, .1, 1.5, 'k']]
  ]);
}

// ---- densities
{
  const X = v => 60 + v * 120, Yy = v => 160 - v * 110, tri = (h, b = 2, col = Y, a = 0) => shape([[X(a), Yy(0)], [X(a), Yy(h * a / 2)], [X(b), Yy(h * b / 2)], [X(b), Yy(0)]], col), ax = l([[50, 160], [330, 160]], I, 2) + [0, 1, 2].map(v => t(X(v), 178, v, { z: 13 })).join(''), ln = h => l([[X(0), 160], [X(2), Yy(h)]], I, 3);
  see('fill-the-shape', 200, [
    ['X is continuous on 0 to 2 with density f(x) = Ax. A larger f(x) means values near x are more likely. <b>Probability is the area under f(x).</b>', p => tri(.6 * p) + ax + ln(.6 * p) + t(70, 40, 'f(x) = Ax', { a: 'start' })],
    ['The <b>total area is 1</b>. The integral of Ax from 0 to 2 is 2A, so <b>A = &frac12;</b>.', p => { const h = mid(.6, 1, p); return tri(h) + ax + ln(h) + t(70, 40, `area = ${D(h)}`, { a: 'start', z: 17 }); }, null, 1800],
    ['An integral is the limit of a sum of <b>thin strips</b>. For a power of x, raise the power by one and divide by the new power: x/2 becomes x&sup2;/4.', p => { const n = Math.round(mid(4, 32, p)); return Array.from({ length: n }, (_, i) => { const a = 2 * i / n, m = a + 1 / n; return r(X(a), Yy(m / 2), 240 / n - 1, 110 * m / 2, Y, { x: 0 }); }).join('') + ax + ln(1) + t(70, 40, n + ' strips', { a: 'start' }); }, null, 2400],
    ['P(X &gt; 1) is the area from 1 to 2. Upper limit minus lower limit: 4/4 &minus; 1/4 = <b>3/4</b>.', p => tri(1, 1, 'none') + tri(1, mid(1, 2, p), G, 1) + ax + ln(1) + t(X(1.55), 145, '3/4', { c: W, z: 18, o: at(p, .8, 1) })],
    [v => `P(X &lt; ${D(v, 1)}) = ${D(v, 1)}&sup2; &divide; 4 = <b>${D(v * v / 4, 3)}</b>. P(X = ${D(v, 1)}) is 0, because a line has no area.`, (p, v) => tri(1, v, G) + ax + ln(1) + l([[X(v), 160], [X(v), 40]], R, 3), [0, 2, .1, 1, 'Up to']]
  ]);
  const cdf = v => v * v / 4, cX = X, cY = v => 90 - v * 74, dY = v => 194 - v * 74;
  const low = (v, col = G) => shape([[X(0), 194], [X(v), dY(v / 2)], [X(v), 194]], col) + l([[X(0), 194], [X(2), dY(1)], [X(2), 194]], I, 2.5) + l([[50, 194], [330, 194]], I, 2) + t(46, 130, 'f(x)', { a: 'end', z: 13, c: S }), up = v => l(plot(cdf, 0, v, cX, cY), B, 4) + l([[50, 90], [330, 90]], I, 2) + t(46, 24, 'F(x)', { a: 'end', z: 13, c: S }) + l([[50, 16], [330, 16]], N, 2, { d: '4 5' }) + t(336, 21, '1', { a: 'start', z: 13 });
  see('balance-point', 210, [
    ['The density f(x) = x/2 on 0 to 2. The total area is 1, so it is a valid PDF. Values near 2 are more likely than values near 0.', p => tri(1, 2 * p, Y) + ax + ln(1)],
    ['<b>Mean</b>: E[X] = &int; x f(x) dx = &int; x&sup2;/2 dx = x&sup3;/6 from 0 to 2 = 8/6 = <b>1.33</b>. It is above the midpoint, 1, because the density is larger on the right.', p => tri(1, 2, Y) + ax + ln(1) + l([[X(4 / 3), 160], [X(4 / 3), mid(160, 34, p)]], R, 3) + t(X(4 / 3), 26, 'E[X] = 1.33', { o: at(p, .8, 1) })],
    ['The <b>CDF</b>, F(x), is the area so far. Sweep across: as the green area below grows, the blue line above climbs from 0 to 1.', p => low(2 * p) + up(2 * p) + c(X(2 * p), cY(cdf(2 * p)), 6, B), null, 3000],
    [v => `Up to ${D(v, 2)}, the area is F = <b>${D(cdf(v), 2)}</b>. ${Math.abs(cdf(v) - .5) < .012 ? '<b>This is the median</b>, &radic;2 = 1.41.' : 'Slide until F is 0.5 to find the median.'} It is not the same as the mean.`, (p, v) => low(v) + up(2) + l([[X(v), 194], [X(v), cY(cdf(v))]], R, 2.5) + c(X(v), cY(cdf(v)), 6, R), [0, 2, .01, 1, 'x']]
  ]);
}

// ---- binomial and Poisson
{
  const C = (n, k) => { let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return x; }, bin = (n, q, k) => C(n, k) * q ** k * (1 - q) ** (n - k), poi = (m, k) => { let x = Math.exp(-m); for (let i = 1; i <= k; i++) x *= m / i; return x; };
  const bars = (fn, n, col, p = 1, sc = 330) => { const w = 316 / (n + 1); return Array.from({ length: n + 1 }, (_, k) => { const h = Math.min(130, fn(k) * sc) * p; return r(24 + k * w, 158 - h, w - 4, h, col(k), { x: 3 }) + t(24 + k * w + (w - 4) / 2, 176, k, { z: 13, c: S }) + (fn(k) > .02 && p > .9 && w > 24 ? t(24 + k * w + (w - 4) / 2, 153 - h, D(fn(k)), { z: 12 }) : ''); }).join('') + l([[18, 158], [344, 158]], I, 2); };
  const tk = (x, y, s, o) => c(x, y, 16, s === 'Y' ? Y : 'var(--card)', { s: I, o }) + t(x, y + 6, s === 'Y' ? '&#10003;' : '&#10007;', { c: s === 'Y' ? K : I, o });
  const ways = ['YYN', 'YNY', 'NYY'];
  see('chance-machine', 200, [
    ['Three trials with p = 0.2. Find P(X = 2). One way is success, success, failure: 0.2 &times; 0.2 &times; 0.8 = <b>0.032</b>.', p => [...'YYN'].map((s, i) => tk(60 + i * 50, 70, s, at(p, i / 3, i / 3 + .2)) + t(60 + i * 50, 108, s === 'Y' ? '0.2' : '0.8', { z: 14, o: at(p, i / 3, i / 3 + .2) })).join('') + t(210, 76, '= 0.032', { a: 'start', z: 20, o: at(p, .8, 1) })],
    ['The failure could be on trial <b>1, 2 or 3</b>. That is 3C2 = 3 orders with equal probability: 3 &times; 0.032 = <b>0.096</b>.', p => ways.map((q, j) => [...q].map((s, i) => tk(60 + i * 50, 40 + j * 50, s, at(p, j / 3, j / 3 + .3))).join('') + t(210, 46 + j * 50, '0.032', { a: 'start', o: at(p, j / 3, j / 3 + .3) })).join('') + t(290, 96, '&times;3', { z: 24, o: at(p, .9, 1) }), null, 1800],
    ['Repeat for every k to get the <b>binomial distribution</b>. Here n = 10 and p = 0.2, so the mean is np = <b>2</b>.', p => bars(k => bin(10, .2, k), 7, () => Y, p) + arrow(24 + 2 * 39.5 + 17, 24, 24 + 2 * 39.5 + 17, 36, R, 3)],
    ['"<b>At least one</b>" is every bar except the first. Use the complement: 1 &minus; 0.107 = <b>0.893</b>.', p => bars(k => bin(10, .2, k), 7, k => k ? (p > .4 ? G : Y) : p > .4 ? N : Y)],
    [v => `<b>Poisson</b>: a known average rate and no fixed number of trials. With ${v} calls an hour on average, P(X = 0) = e<sup>&minus;${v}</sup> = ${D(poi(v, 0), 3)}. For a two-hour interval, double the mean first.`, (p, v) => bars(k => poi(v, k), 10, k => k === Math.floor(v) ? O : Y, 1, 260), [.5, 6, .5, 2, 'Average number']]
  ]);
}

// ---- lifetimes
{
  const X = v => 46 + v * 10, Yy = v => 164 - v * 130, ax = l([[46, 26], [46, 164], [346, 164]], I, 2) + [0, 10, 20, 30].map(v => t(X(v), 182, v, { z: 13 })).join('') + t(40, 39, '1', { a: 'end', z: 13 }) + t(40, 168, '0', { a: 'end', z: 13 }) + t(346, 198, 'years', { a: 'end', z: 12, c: S }), e = v => Math.exp(-v / 10), w = v => Math.exp(-((v / 11.2) ** 3));
  see('still-going', 204, [
    ['Components with an exponential lifetime and a mean of 10 years. The curve is the reliability, the <b>probability of still working</b> at time x: e<sup>&minus;x/10</sup>.', p => area(e, 0, 30 * p, X, Yy, Y, .6) + ax + l(plot(e, 0, 30 * p, X, Yy), O, 4), null, 2200],
    ['Pick a time, say 5 years. <b>Below</b> the curve is still working, e<sup>&minus;0.5</sup> = 0.607. <b>Above</b> it is failed, 1 &minus; 0.607 = 0.393.', p => ax + l(plot(e, 0, 30, X, Yy), O, 4) + r(X(5) - 7, Yy(e(5)), 14, 130 * e(5) * p, G, { x: 0 }) + r(X(5) - 7, Yy(1), 14, 130 * (1 - e(5)) * p, R, { x: 0 }) + t(X(5) + 14, 157, 'works 0.607', { a: 'start', z: 14, o: p }) + t(X(5) + 14, 48, 'failed 0.393', { a: 'start', z: 14, o: p })],
    ['Backwards: when have 10% failed? Then <b>0.9 still work</b>. Go across from 0.9 to the curve, then down. x = &minus;10 &times; ln 0.9 = <b>1.05 years</b>.', p => ax + l(plot(e, 0, 30, X, Yy), O, 4) + t(40, Yy(.9) + 9, '0.9', { a: 'end', z: 13 }) + l([[46, Yy(.9)], [mid(46, X(1.054), at(p, 0, .5)), Yy(.9)]], R, 3) + (p > .5 ? arrow(X(1.054), Yy(.9), X(1.054), 162, R, 3, at(p, .5, 1)) : '') + t(X(1.6), 150, '1.05', { a: 'start', z: 14, o: at(p, .9, 1) })],
    ['With an exponential lifetime the failure rate is constant. If parts <b>wear out</b>, use a Weibull (blue), e<sup>&minus;(x/&delta;)<sup>&beta;</sup></sup>. &beta; &gt; 1 means a rising failure rate, and &beta; = 1 is the exponential.', p => ax + l(plot(e, 0, 30, X, Yy), O, 3) + l(plot(w, 0, 30 * p, X, Yy), B, 4) + t(X(12), 60, 'wears out, &beta; = 3', { a: 'start', z: 14, o: p }) + t(X(20), 128, '&beta; = 1', { a: 'start', z: 14, o: p })],
    [v => `At ${v} years, P(working) = ${D(e(v), 3)} and P(failed) = ${D(1 - e(v), 3)}. At the mean life, 10 years, the reliability is 0.368, <b>not 0.5</b>.`, (p, v) => ax + l(plot(e, 0, 30, X, Yy), O, 4) + r(X(v) - 7, Yy(e(v)), 14, 130 * e(v), G, { x: 0 }) + r(X(v) - 7, Yy(1), 14, 130 * (1 - e(v)), R, { x: 0 }), [0, 30, 1, 10, 'Years']]
  ]);
}

// ---- conditional
{
  // two-way table; col(row, column) gives a cell's fill, o fades in the totals
  const tab = (col, o) => ['Passed', 'Failed', 'Total'].map((h, b) => t(152 + b * 78, 28, h, { z: 14, c: S })).join('') + [['Maths', 9, 3, 12], ['Physics', 3, 5, 8], ['Total', 12, 8, 20]].map((q, a) => t(100, 64 + a * 46, q[0], { z: 14, c: S, a: 'end' }) + q.slice(1).map((v, b) => { const f = col(a, b); return box(116 + b * 78, 40 + a * 46, 72, 40, '' + v, f || 'none', { z: 17, x: 2, s: f ? f : N, c: f ? (f === Y ? K : W) : I, o: a === 2 || b === 2 ? o : 1 }); }).join('')).join('');
  see('given-that', 206, [
    ['A two-way table for 20 students: 12 took maths and 8 took physics. 3 failed maths and 5 failed physics. Add up the <b>totals</b> first.', p => tab(() => 0, p)],
    ['One student is picked. P(failed) = 8/20 = <b>0.4</b>. The denominator is <b>everyone</b>.', p => tab((a, b) => p > .4 && a === 2 && (b === 1 ? R : b === 2 ? B : 0), 1) + t(180, 200, '8 / 20', { z: 17, o: p })],
    ['"Given maths": the student is known to be from maths, so only the <b>maths row</b> counts.', p => tab((a, b) => p > .3 && a === 0 && Y, 1)],
    ['P(failed | maths) = P(both) &divide; P(maths). In counts that is 3/12 = <b>0.25</b>. The <b>given</b> group is the denominator.', p => tab((a, b) => a === 0 && (b === 1 ? R : b === 2 ? B : 0), 1) + t(180, 200, '3 / 12', { z: 17, o: p })],
    ['Reverse the condition and the answer changes. P(maths | <b>failed</b>) uses the failed column: 3/8 = <b>0.375</b>.', p => tab((a, b) => b === 1 && (a === 0 ? R : a === 2 ? B : 0), 1) + t(180, 200, '3 / 8', { z: 17, o: p })],
    ['<b>Independent</b> means P(A &cap; B) = P(A)P(B). Here P(maths)P(failed) = 0.6 &times; 0.4 = 0.24, but P(both) = 3/20 = 0.15. Not equal, so <b>not independent</b>.', p => tab((a, b) => a === 0 && b === 1 && R, 1) + t(180, 200, '0.24 &ne; 0.15', { z: 17, o: p })]
  ]);
}
}
