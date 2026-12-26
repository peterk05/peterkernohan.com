// One longer, exam-style round added to the end of the strongest games: fewer steps given, more to join up.
{
const more = (id, make) => { const g = Arcade.games.find(x => x.id === id), old = g.make, last = g.rounds++; g.make = (n, B, api, r, k) => n < last ? old(n, B, api, r, k) : (k.el(B, 'p', 'log', 'Exam-style round. Work it out on paper first.'), make(B, api, r, k)); };
const D = (v, d = 4) => String(+v.toFixed(d));
// asks in a row: [label, answer, hint, tolerance]. end is the closing text, or a function that adds a last step
const chain = (B, api, k, qs, end) => { let auto; const go = i => { if (i === qs.length) { if (typeof end === 'string') return api.win(end); auto = end(); return; } const [lab, ans, why, tol] = qs[i]; auto = k.ask(B, lab, ans, api, why, () => go(i + 1), tol || 0); }; go(0); return () => auto(); };

more('tick-tock', (B, api, r, k) => {
  const [f, rate, s] = k.pick(r, [[20, 3000, 16], [20, 1500, 16], [16, 1200, 16], [8, 600, 16], [4, 700, 16], [16, 3000, 16], [20, 7000, 4]]), T = 1e6 / rate, src = 4 / f, N = Math.round(T / (src * s)), act = N * src * s, e = (act - T) / T * 100;
  k.el(B, 'p', 'ask', `Sample a sensor ${rate} times a second with Timer2. f<sub>OSC</sub> is ${f} MHz and the postscaler is 1. Give the prescaler, PR2 and the percentage error.`);
  return chain(B, api, k, [
    ['Prescaler: 1, 4 or 16?', s, `Time needed ${D(T, 2)} &micro;s. One source tick is ${D(src)} &micro;s, so the longest waits are 256 &times; that &times; 1, 4 or 16. Take the smallest that is long enough.`],
    ['PR2?', N - 1, v => v === N ? 'That is N. Timer2 needs N &minus; 1.' : `N = ${D(T, 2)} &divide; ${D(src * s)}, rounded. PR2 = N &minus; 1.`],
    ['Error, in %? (2 decimals, with its sign)', e, `It really takes ${N} &times; ${D(src * s)} = ${D(act, 2)} &micro;s. (actual &minus; wanted) &divide; wanted &times; 100.`, .011]
  ], `N = ${N}, so <b>PR2 = ${N - 1}</b> at 1:${s}. It really takes ${D(act, 2)} &micro;s, an error of <b>${D(e, 2)}%</b>. N must be whole, so a small error is normal.`);
});

more('down-the-wire', (B, api, r, k) => {
  const baud = k.pick(r, [9600, 19200, 38400]), par = k.pick(r, ['N', 'E', 'O']), stop = k.int(r, 1, 2), by = k.int(r, 4, 12), bits = 9 + (par !== 'N') + stop, msg = baud / (bits * by);
  k.el(B, 'p', 'ask', `A sensor sends ${by}-byte messages at ${baud}, 8, ${par}, ${stop}. How many whole messages can it send in a second, and how far off can the receiver's clock be?`);
  return chain(B, api, k, [
    ['Bits on the wire for one byte?', bits, `Start 1, data 8, parity ${par === 'N' ? 0 : 1}, stop ${stop}.`],
    ['Whole messages in a second?', Math.floor(msg + 1e-9), `${baud} &divide; (${bits} &times; ${by}), rounded down.`],
    ['Largest clock error, in %? (1 decimal)', 50 / bits, `It may drift by half a bit over the ${bits} bits: 0.5 &divide; ${bits} &times; 100.`, .051]
  ], `${baud} &divide; ${bits * by} = <b>${Math.floor(msg + 1e-9)} messages a second</b>, and the clock may be out by <b>${(50 / bits).toFixed(1)}%</b>. A longer frame leaves less room for error.`);
});

more('walkie-talkie', (B, api, r, k) => {
  const n = k.int(r, 2, 6), kHz = k.pick(r, [100, 400]), bits = 29 + 9 * n, us = bits * 1000 / kHz, every = k.pick(r, [1, 2, 5]);
  k.el(B, 'p', 'ask', `Every ${every} ms the controller reads ${n} bytes, starting at one register, over a ${kHz} kHz I2C bus. How long does a read take, and what share of the time is the bus busy?`);
  return chain(B, api, k, [
    ['Bits in the whole read?', bits, v => v === 10 + 9 * n || v === 19 + 9 * n ? 'A register read is two operations. First write the register number, then start again and read.' : `Write the register number: 19 bits. Read ${n} bytes: 10 + 9 &times; ${n}.`],
    ['Time for it, in &micro;s?', us, `One bit takes ${1000 / kHz} &micro;s.`, .51],
    ['Bus busy, in %? (1 decimal)', us / every / 10, `${D(us, 1)} &micro;s out of every ${every * 1000} &micro;s.`, .051]
  ], `19 + ${10 + 9 * n} = <b>${bits} bits</b>, which take <b>${D(us, 1)} &micro;s</b>. The bus is busy <b>${(us / every / 10).toFixed(1)}%</b> of the time.${us > every * 1000 ? ' That is over 100%, so this plan cannot work: use a faster clock or read less often.' : ''}`);
});

more('voltage-ladder', (B, api, r, k) => {
  const [V, lo, hi] = k.pick(r, [[5, .5, 4], [5, 1, 3], [3.3, .5, 2.5], [3.3, .3, 1.8], [5, 1.5, 3.5], [5, .8, 2.8]]), b = k.pick(r, [8, 10]), st = (hi - lo) / 2 ** b * 1000;
  k.el(B, 'p', 'ask', `A sensor gives ${lo} V to ${hi} V. The supply is ${V} V and the ADC has ${b} bits. Use three resistors in a line, drawing 1 mA, to set both references.`);
  k.el(B, 'div', 'pan', `<svg viewBox="0 0 340 170" role="img" aria-label="Three resistors in series between the supply and ground" style="max-width:340px;margin:auto"><path d="M110 14V26M110 58V72M110 104V118M110 150V162M110 65H200M110 111H200" stroke="currentColor" stroke-width="3"/><g fill="none" stroke="currentColor" stroke-width="3"><rect x="96" y="26" width="28" height="32"/><rect x="96" y="72" width="28" height="32"/><rect x="96" y="118" width="28" height="32"/></g><g font-size="15" font-weight="800" fill="currentColor"><text x="122" y="16">${V} V</text><text x="40" y="47">Top</text><text x="24" y="93">Middle</text><text x="18" y="139">Bottom</text><text x="206" y="70">VREF+ = ${hi} V</text><text x="206" y="116">VREF&minus; = ${lo} V</text></g></svg>`);
  return chain(B, api, k, [
    ['Bottom resistor, in ohms?', lo * 1000, `It has ${lo} V across it and 1 mA through it. R = V &divide; I.`, .5],
    ['Middle resistor, in ohms?', (hi - lo) * 1000, `It has the gap across it: ${hi} &minus; ${lo} V.`, .5],
    ['Top resistor, in ohms?', (V - hi) * 1000, `What is left: ${V} &minus; ${hi} V.`, .5],
    ['One step, in mV? (2 decimals)', st, `(${hi} &minus; ${lo}) &divide; 2<sup>${b}</sup>, in mV.`, .011]
  ], `<b>${D(lo * 1000, 0)}, ${D((hi - lo) * 1000, 0)} and ${D((V - hi) * 1000, 0)} &Omega;</b>. A step is <b>${st.toFixed(2)} mV</b>. With 0 V and ${V} V as references it would be ${(V / 2 ** b * 1000).toFixed(2)} mV, so matching the sensor pays off.`);
});

const T5 = { 4: 2.776, 5: 2.571, 6: 2.447, 7: 2.365 };
more('judge-the-claim', (B, api, r, k) => {
  const n = k.int(r, 5, 8), mu = k.pick(r, [20, 50, 100]), off = k.pick(r, [-3, -2, 0, 1, 3]); let x; do { x = Array.from({ length: n }, () => mu + off + k.int(r, -4, 4)); } while (new Set(x).size < 3);
  const sum = x.reduce((a, b) => a + b), m = sum / n, S = x.reduce((a, b) => a + (b - m) ** 2, 0), s = Math.sqrt(S / (n - 1)), se = s / Math.sqrt(n), t = (m - mu) / se, c = T5[n - 1], R = Math.abs(t) > c;
  k.el(B, 'p', 'ask', `Readings: ${x.join(', ')}. The maker says the mean is ${mu}. Is it different? Test at 5%. The table gives ${c} for ${n - 1} degrees of freedom, column 0.025.`);
  return chain(B, api, k, [
    ['Mean? (3 decimals)', m, `${sum} &divide; ${n}`, .0011],
    ['s? (3 decimals)', s, v => Math.abs(v - Math.sqrt(S / n)) < .004 ? `You divided by n. For a sample, divide by n &minus; 1 = ${n - 1}.` : `Add up (x &minus; mean)&sup2; to get ${D(S, 3)}. Divide by ${n - 1}, then square root.`, .0021],
    ['t? (2 decimals)', t, v => Math.abs(v + t) < .03 && Math.abs(t) > .03 ? 'Right size, wrong sign. Sample mean minus claim.' : `(${D(m, 3)} &minus; ${mu}) &divide; (${D(s, 3)} &divide; &radic;${n})`, .021],
    ['Lower end of the 95% interval? (2 decimals)', m - c * se, `mean &minus; ${c} &times; s/&radic;n`, .021]
  ], () => k.choose(B, k.mix(r, [{ t: 'Reject H<sub>0</sub>', ok: R, why: `|t| is ${D(Math.abs(t), 2)}, which is not past ${c}.` }, { t: 'Do not reject H<sub>0</sub>', ok: !R, why: `|t| is ${D(Math.abs(t), 2)}, which is past ${c}.` }]), api, () => api.win(`t = <b>${t.toFixed(2)}</b> and the interval is <b>${(m - c * se).toFixed(2)} to ${(m + c * se).toFixed(2)}</b>. ${mu} is ${R ? 'outside' : 'inside'} it, so both ways agree: ${R ? 'reject' : 'do not reject'} H<sub>0</sub>.`), 'two'));
});

more('crowd-control', (B, api, r, k) => {
  const sh = k.pick(r, [[50, 30, 20], [60, 25, 15], [40, 35, 25]]), bad = k.pick(r, [[1, 3, 5], [2, 4, 6], [3, 2, 5]]), i = k.int(r, 0, 2), nm = 'ABC', tot = sh.reduce((a, s, j) => a + s * bad[j], 0) / 1e4, p = sh[i] * bad[i] / 1e4 / tot;
  k.el(B, 'p', 'ask', `Three production lines make all the bolts. ${sh.map((s, j) => `${nm[j]} makes ${s}% and ${bad[j]}% of its bolts are defective`).join('. ')}. A bolt is found to be defective. Find the probability that ${nm[i]} made it.`);
  return chain(B, api, k, [
    ['P(defective), by total probability? (4 decimals)', tot, `P(line) &times; P(defective | line) for each line, then add: ${sh.map((s, j) => `${s / 100} &times; ${bad[j] / 100}`).join(' + ')}`, .00006],
    [`P(${nm[i]} | defective)? (3 decimals)`, p, `${nm[i]}'s part, ${D(sh[i] * bad[i] / 1e4)}, over the total.`, .0011]
  ], `${D(sh[i] * bad[i] / 1e4)} &divide; ${D(tot)} = <b>${p.toFixed(3)}</b>. In a table: one row for each line, multiply across, add down.`);
});

more('lucky-dip', (B, api, r, k) => {
  const f = k.mix(r, k.pick(r, [[.1, .2, .4, .3], [.2, .3, .4, .1], [.1, .1, .5, .3]])), x = k.pick(r, [[1, 2, 3, 4], [0, 2, 4, 6], [1, 2, 4, 5]]), m = x.reduce((a, v, i) => a + v * f[i], 0), e = x.reduce((a, v, i) => a + v * v * f[i], 0), sd = Math.sqrt(e - m * m), q = 1.5, real = x.reduce((a, v, i) => a + (Math.abs(v - m) <= q * sd + 1e-9 ? f[i] : 0), 0);
  k.el(B, 'p', 'ask', `X takes ${x.join(', ')} with chances ${f.join(', ')}. Compare Chebyshev's bound with the true chance of being within ${q} standard deviations of the mean.`);
  return chain(B, api, k, [
    ['Mean? (2 decimals)', m, x.map((v, i) => `${v} &times; ${f[i]}`).join(' + '), .006],
    ['Standard deviation? (2 decimals)', sd, v => Math.abs(v - (e - m * m)) < .011 ? 'That is the variance. Take the square root.' : `E[X&sup2;] = ${D(e)}. Take away ${D(m)}&sup2;, then square root.`, .011],
    ['Chebyshev: at least what chance? (2 decimals)', 1 - 1 / q ** 2, `1 &minus; 1/t&sup2; with t = ${q}.`, .0051],
    ['The true chance? (1 decimal)', real, `From ${D(m - q * sd, 2)} to ${D(m + q * sd, 2)}. Add the chances of the values in between.`, .001]
  ], `Chebyshev promises at least <b>${(1 - 1 / q ** 2).toFixed(2)}</b>. The true chance is <b>${D(real, 2)}</b>. It works for any shape, so it has to be cautious.`);
});

more('fairy-lights', (B, api, r, k) => {
  const w = k.int(r, 2, 3), lo = k.int(r, 1, 8 - w - 1), max = 2 ** w - 1, m = max << lo, old = k.int(r, 0, max - 1), reg = k.int(r, 0, 255) & ~m & 255 | old << lo, out = reg & ~m & 255 | (old + 1) << lo, H = v => { const x = parseInt(v, 16); return isNaN(x) ? -1 : x; };
  k.el(B, 'p', 'ask', `FANCON = ${k.hex(reg)}. Bits ${lo + w - 1} to ${lo} hold the fan speed. Read the speed, add one, and write it back without changing the other bits.`);
  const line = (lab, want, why, then) => { const f = k.el(B, 'form', 'num', `<label for="h${++k.id}">${lab}</label><input id="h${k.id}" value="0x" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="big">OK</button>`), i = f.querySelector('input'); f.onsubmit = e => { e.preventDefault(); if (i.disabled) return; if (H(i.value) === want) { i.disabled = true; f.querySelector('button').remove(); f.classList.add('done'); api.hush(); then(); } else api.slip(why); }; return () => { if (!i.disabled) { i.value = k.hex(want); f.requestSubmit(); } }; };
  let auto = line('MASK, in hex?', m, `1s in bits ${lo + w - 1} to ${lo}: ${k.bin(m)}.`, () => {
    auto = k.ask(B, `The speed now, (FANCON & MASK) >> ${lo}?`, old, api, `FANCON & MASK = ${k.bin(reg & m)}. Shift right by ${lo}.`, () => {
      auto = line('FANCON & ~MASK, in hex?', reg & ~m & 255, `FANCON & ~MASK: ${k.bin(reg)} & ${k.bin(~m & 255)}.`, () => {
        auto = line('FANCON after the write, in hex?', out, `OR in ${old + 1} &lt;&lt; ${lo} = ${k.bin((old + 1) << lo)}.`, () => api.win(`<b>${k.hex(out)}</b> = <code>${k.bin(out)}</code>. The speed went from ${old} to ${old + 1}. In the exam, show each of these four lines in binary.`)); }); }); });
  return () => auto();
});

more('right-door', (B, api, r, k) => {
  const A = k.pick(r, [12, 14, 16]), la = k.int(r, 4, 6), lb = k.int(r, 2, 3), sa = 2 ** la, sb = 2 ** lb, a = k.int(r, 2, 2 ** (A - la) - 6) * sa, gap = k.pick(r, [sa, 2 * sa, sa + sb]), b = a + sa + gap, hx = v => k.hex(v, Math.ceil(A / 4));
  k.el(B, 'p', 'ask', `There are ${A} address lines. A RAM sits at ${hx(a)} to ${hx(a + sa - 1)}, and a UART at ${hx(b)} to ${hx(b + sb - 1)}.`);
  let auto = chain(B, api, k, [
    ['Size of the RAM, in bytes?', sa, v => v === sa - 1 ? 'Add 1, because the first address counts too.' : 'End &minus; start + 1. Turn it into decimal.'],
    ['Free bytes between them?', gap, v => v === gap + 1 ? 'Take off 1. The two end addresses are both in use.' : 'Next start &minus; last end &minus; 1.'],
    ['Terms in the RAM decoder?', A - la, `${sa} = 2<sup>${la}</sup>, so ${la} lines change: ${A} &minus; ${la}.`],
    ['Terms in the UART decoder?', A - lb, `${sb} = 2<sup>${lb}</sup>, so ${lb} lines change: ${A} &minus; ${lb}.`]
  ], () => {
    k.el(B, 'p', 'ask', 'When is one AND not enough to decode a device?');
    auto = k.choose(B, k.mix(r, [{ t: 'When its size is not a power of 2, or it does not start on a multiple of its size', ok: 1 }, { t: 'When there are more than two devices', why: 'Each device has its own decoder, however many there are.' }, { t: 'When the chip select is active-low', why: 'That only needs one bar over the whole AND.' }]), api, () => api.win(`RAM: ${sa} bytes, <b>${A - la} terms</b>. UART: ${sb} bytes, <b>${A - lb} terms</b>. ${gap} bytes are free between them. A smaller device needs more terms, because fewer lines change.`));
  });
  return () => auto();
});

more('line-them-up', (B, api, r, k) => {
  const s = k.pick(r, [6, 8, 10]), t = k.int(r, s - 1, s + 4), ways = Array.from({ length: s }, (_, i) => i + 1).filter(a => t - a >= 1 && t - a <= s).length, g = k.int(r, 9, 12), c = k.int(r, 3, 4); let nc = 1; for (let i = 0; i < c; i++) nc = nc * (g - i) / (i + 1); nc = Math.round(nc);
  k.el(B, 'p', 'ask', `(a) Two ${s}-sided dice are rolled. What is the chance the total is ${t}? (b) Pick ${c} from ${g} people, then make one of them captain. How many ways?`);
  return chain(B, api, k, [
    ['(a) Equally likely outcomes?', s * s, `${s} &times; ${s}`],
    [`(a) Pairs that total ${t}?`, ways, 'List them in order of the first die. (2,5) and (5,2) both count. A double counts once.'],
    ['(a) The chance? (3 decimals)', ways / s / s, `${ways} &divide; ${s * s}`, .0011],
    ['(b) Ways?', nc * c, v => v === nc ? `That is only the group, ${g}C${c}. Any of the ${c} can be captain.` : `${g}C${c} = ${nc}, then &times; ${c}.`]
  ], `(a) ${ways}/${s * s} = <b>${(ways / s / s).toFixed(3)}</b>. (b) ${nc} &times; ${c} = <b>${nc * c}</b>. Write out the list of pairs, because it is your working.`);
});

more('chance-machine', (B, api, r, k) => {
  const n = k.pick(r, [10, 12, 20]), good = k.pick(r, [.9, .95, .8]), q = +(1 - good).toFixed(2), p0 = good ** n, p1 = n * q * good ** (n - 1);
  k.el(B, 'p', 'ask', `${good * 100}% of sensors pass a test. ${n} are tested. Let X be the number that <b>fail</b>. Give its mean and variance, then the chance of more than one failure.`);
  return chain(B, api, k, [
    ['p, for the thing you are counting?', q, v => Math.abs(v - good) < 1e-9 ? 'You are counting failures, not passes.' : `1 &minus; ${good}`, .0001],
    ['Mean? (2 decimals)', n * q, `np = ${n} &times; ${q}`, .006],
    ['Variance? (3 decimals)', n * q * good, `np(1 &minus; p) = ${D(n * q)} &times; ${good}`, .0011],
    ['P(X &gt; 1)? (3 decimals)', 1 - p0 - p1, v => Math.abs(v - 1 + p0) < .002 ? 'That is "at least one". Take off P(1) as well.' : `1 &minus; P(0) &minus; P(1) = 1 &minus; ${p0.toFixed(4)} &minus; ${p1.toFixed(4)}`, .0011]
  ], `Binomial, n = ${n}, p = ${q}. Mean <b>${D(n * q, 2)}</b>, variance <b>${D(n * q * good, 3)}</b>, P(X &gt; 1) = <b>${(1 - p0 - p1).toFixed(3)}</b>. The mean and variance formulas are not on the sheet, so learn them.`);
});

more('trace-the-tracks', (B, api, r, k) => {
  const a = k.pick(r, [[1, 25, 10], [5, 15, 10], [3, 4, 10], [20, 30, 10], [12, 25, 10]]), b = k.pick(r, [[12, 5, 10], [1, 2, 10], [4, 30, 10]].filter(x => x + '' !== a + '')), run = ([v1, v2, L]) => { const d = v1 > L; return { d1: d, d2: d ? null : v1 < L && v2 > L, c: d ? null : [v1 < L, v1 < L ? v2 > L : null] }; }, R = [run(a), run(b)];
  const seen = new Set(); R.forEach(x => { seen.add('1' + x.d1); if (x.d2 !== null) seen.add('2' + x.d2); });
  k.el(B, 'p', 'ask', 'Two tests are run on this code. What decision coverage do they give together?'); k.el(B, 'div', 'pan code', `if (v1 &gt; limit)\n  return 1;\nelse if ((v1 &lt; limit) && (v2 &gt; limit))\n  return 2;\nreturn 3;`); k.el(B, 'p', 'mono', `Test 1: v1 = ${a[0]}, v2 = ${a[1]}, limit = 10<br>Test 2: v1 = ${b[0]}, v2 = ${b[1]}, limit = 10`);
  const val = x => x.d1 ? 1 : x.d2 ? 2 : 3;
  return chain(B, api, k, [
    ['What does test 1 return?', val(R[0]), `Is ${a[0]} &gt; 10? If not, both ${a[0]} &lt; 10 and ${a[1]} &gt; 10 must be true for 2.`],
    ['What does test 2 return?', val(R[1]), `Is ${b[0]} &gt; 10? If not, both ${b[0]} &lt; 10 and ${b[1]} &gt; 10 must be true for 2.`],
    ['How many true or false results were seen, out of 4?', seen.size, 'Each decision can be seen true and seen false. If the first one is true, the second is never reached, so it counts as neither.'],
    ['Decision coverage, in %?', seen.size * 25, 'Results seen &divide; (2 &times; 2 decisions).']
  ], `${seen.size} of 4 is <b>${seen.size * 25}%</b>. A decision is the whole test in the if. The second one has two conditions, but it is still one decision.`);
});

more('sleigh-bot', (B, api, r, k) => {
  const rad = k.pick(r, [.05, .1]), l = k.pick(r, [.15, .2, .25]), v = k.pick(r, [.2, .3, .4, .5]), w = k.pick(r, [.4, .5, .8, 1]), R = (v + l * w) / rad, L = (v - l * w) / rad;
  k.el(B, 'p', 'ask', `The wheels have radius ${rad} m and are ${D(2 * l)} m apart. The robot should drive at ${v} m/s while turning left at ${w} rad/s. Find both wheel speeds and the radius of the circle.`);
  return chain(B, api, k, [
    ['l, in m?', l, 'l is from the centre to one wheel, so half the gap.', .0001],
    ['Right wheel, in rad/s? (2 decimals)', R, `(speed + l &times; turn rate) &divide; r = (${v} + ${D(l * w)}) &divide; ${rad}`, .011],
    ['Left wheel, in rad/s? (2 decimals)', L, `(speed &minus; l &times; turn rate) &divide; r = (${v} &minus; ${D(l * w)}) &divide; ${rad}`, .011],
    ['Radius of the circle, in m? (2 decimals)', v / w, `speed &divide; turn rate = ${v} &divide; ${w}`, .011]
  ], `Right <b>${D(R, 2)}</b>, left <b>${D(L, 2)} rad/s</b>, circle <b>${D(v / w, 3)} m</b>. To turn left, the right wheel must go faster. That is a quick check.`);
});

more('link-by-link', (B, api, r, k) => {
  const L1 = k.pick(r, [.3, .4, .5]), L2 = k.pick(r, [.2, .3]), d = k.pick(r, [.1, .15, .2]), h = k.pick(r, [.4, .5, .6]), a = k.pick(r, [30, 45, 60]), b = k.pick(r, [-30, 30, 45, 60]), c = x => Math.cos(x * Math.PI / 180), s = x => Math.sin(x * Math.PI / 180);
  k.el(B, 'p', 'ask', `Joint 1 turns: D = ${h}, L = ${L1}, &alpha; = 0. Joint 2 turns: D = 0, L = ${L2}, &alpha; = 180&deg;. Joint 3 slides along its axis: L = 0, &alpha; = 0. Find the end effector position when &theta;1 = ${a}&deg;, &theta;2 = ${b}&deg; and d3 = ${d}. All lengths are in m.`);
  return chain(B, api, k, [
    ['Total turn, &theta;1 + &theta;2, in degrees?', a + b, `${a} + (${b})`],
    ['x of the end effector? (3 decimals)', L1 * c(a) + L2 * c(a + b), `${L1} cos ${a}&deg; + ${L2} cos ${a + b}&deg;`, .0021],
    ['y of the end effector? (3 decimals)', L1 * s(a) + L2 * s(a + b), `${L1} sin ${a}&deg; + ${L2} sin ${a + b}&deg;`, .0021],
    ['z of the end effector? (2 decimals)', h - d, v => Math.abs(v - h - d) < .001 ? 'The 180&deg; twist turns the third axis upside down, so sliding out goes down.' : `Start at ${h}. The axis of joint 3 points down.`, .0051]
  ], `The end effector is at <b>(${(L1 * c(a) + L2 * c(a + b)).toFixed(3)}, ${(L1 * s(a) + L2 * s(a + b)).toFixed(3)}, ${(h - d).toFixed(2)})</b>. That is the last column of A1 A2 A3. This kind of arm is called a SCARA.`);
});

more('turn-it-up', (B, api, r, k) => {
  const G = k.pick(r, [5, 10, 20, 40]), P = k.pick(r, [.5, 2, 4]), H = k.pick(r, [.5, 1]), R = k.pick(r, [5, 10, 20]), d = k.pick(r, [-6, -4, -3]), den = 1 + G * P * H, v = (G * P * R + d) / den;
  k.el(B, 'p', 'ask', `G = ${G}, P = ${P}, H = ${H}. You ask for r = ${R}, and a load of d = ${d} acts on the output. Find the output with the loop, then without it (H = 0, and G set so that G P = 1).`);
  return chain(B, api, k, [
    ['1 + G P H?', den, `1 + ${G} &times; ${P} &times; ${H}`, .001],
    ['How much of the output comes from r? (2 decimals)', G * P * R / den, `G P r &divide; (1 + G P H) = ${D(G * P * R)} &divide; ${D(den)}`, .011],
    ['How much comes from d? (2 decimals)', d / den, `${d} &divide; ${D(den)}. The loop shrinks it by that factor.`, .011],
    ['Output with no loop, G P = 1?', R + d, `Nothing is measured, so the load goes straight through: ${R} &minus; ${-d}.`, .001]
  ], `With the loop v = <b>${v.toFixed(2)}</b>. Without it, <b>${R + d}</b>. The load shifts the output by ${D(-d / den, 2)} instead of ${-d}.${H < 1 ? ` With H = ${H} the loop aims for r/H = ${R / H}, not ${R}.` : ''}`);
});
}
