{
const erf = x => { const t = 1 / (1 + .3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-(x ** 2)); return x < 0 ? -y : y; };
const phi = z => .5 * (1 + erf(z / Math.SQRT2)), f2 = x => (Math.abs(x) < .005 ? 0 : x).toFixed(2), f4 = x => x.toFixed(4);
Arcade.phi = phi;
const bell = (z, side) => {
  const X = t => 180 + t * 48, Y = t => 142 - 122 * Math.exp(-(t ** 2) / 2), path = (a, b) => { let d = `M${X(a)} 142`; for (let t = a; t < b; t += .05) d += `L${X(t).toFixed(1)} ${Y(t).toFixed(1)}`; return d + `L${X(b)} ${Y(b).toFixed(1)}V142z`; };
  return `<svg viewBox="0 0 360 176" role="img" aria-label="Bell curve with a line at z = ${f2(z)}"><path d="${path(-3.6, 3.6)}" fill="currentColor" opacity=".13"/>${side ? `<path d="${side < 0 ? path(-3.6, z) : path(z, 3.6)}" fill="#c2500a"/>` : ''}<path d="M4 142H356" stroke="currentColor" stroke-width="2"/>${[-3, -2, -1, 0, 1, 2, 3].map(t => `<text x="${X(t)}" y="160" text-anchor="middle" font-size="13" fill="currentColor">${t}</text>`).join('')}<path d="M${X(z)} 12V148" stroke="#b42318" stroke-width="3.500"/><circle cx="${X(z)}" cy="12" r="8" fill="#b42318"/></svg>`;
};
const one = [
  { n: 'A coffee machine pours a mean of 200 ml, sd 8 ml.', m: 200, s: 8, u: 'ml', w: 'one cup' }, { n: 'Battery life has mean 40 hours, sd 5 hours.', m: 40, s: 5, u: 'hours', w: 'one battery' }, { n: 'Resistors have mean 470 ohms, sd 12 ohms.', m: 470, s: 12, u: 'ohms', w: 'one resistor' }];
const many = [
  { n: 'Parcels have mean 3 kg, sd 0.6 kg.', m: 3, s: .6, u: 'kg', c: [16, 25, 36], dp: 2 }, { n: 'Commutes have mean 35 minutes, sd 10 minutes.', m: 35, s: 10, u: 'minutes', c: [25, 64, 100], dp: 1 }];
const props = [{ n: '30% of people cycle.', p: .3, v: 'cycle' }, { n: '20% of phones have a cracked screen.', p: .2, v: 'are cracked' }, { n: '60% of students drink coffee.', p: .6, v: 'drink coffee' }];
Arcade.add({
  id: 'slide-the-bell', mod: 'EE304', name: 'Normal distribution', tag: 'Single values, sample means and proportions', rounds: 6,
  idea: `<p>Convert to Z, then use the normal table, which gives the area to the <b>left</b> of Z.</p><p>One value: Z = (x &minus; &mu;) &divide; &sigma;<br>Mean of n values: divide by &sigma;/&radic;n<br>Sample proportion: divide by &radic;(p(1&minus;p)/n)</p><p>For "more than", use 1 minus the table value. Have a calculator beside you.</p>`,
  make(n, B, api, r, k) {
    const type = [0, 1, 0, 2, 1, 2][n], more = r() < .5; let z0 = (k.int(r, 5, 21) / 10) * (r() < .4 ? -1 : 1), text, z, calc, sums;
    if (type === 0) { const o = k.pick(r, one), x = Math.round(o.m + z0 * o.s); z = (x - o.m) / o.s; text = `${o.n} What is the chance ${o.w} is ${more ? 'more' : 'less'} than ${x} ${o.u}?`; calc = `(${x} &minus; ${o.m}) &divide; ${o.s}`; sums = ['&sigma;', '&sigma; / &radic;n', '&radic;(p(1&minus;p)/n)']; }
    else if (type === 1) { const o = k.pick(r, many), c = k.pick(r, o.c), se = o.s / Math.sqrt(c), x = +(o.m + z0 * se).toFixed(o.dp); z = (x - o.m) / se; text = `${o.n} ${c} are picked. What is the chance their average is ${more ? 'more' : 'less'} than ${x} ${o.u}?`; calc = `(${x} &minus; ${o.m}) &divide; (${o.s}/&radic;${c})`; }
    else { const o = k.pick(r, props), c = k.pick(r, [100, 150, 200]), se = Math.sqrt(o.p * (1 - o.p) / c), x = Math.round(c * (o.p + z0 * se)); z = (x / c - o.p) / se; text = `${o.n} ${c} are picked. What is the chance ${more ? 'more' : 'fewer'} than ${x} ${o.v}?`; calc = `(${+(x / c).toFixed(4)} &minus; ${o.p}) &divide; &radic;(${o.p} &times; ${+(1 - o.p).toFixed(1)}/${c})`; }
    z = Math.round(z * 100) / 100; k.el(B, 'p', 'ask', text); let auto;
    k.el(B, 'p', '', 'What is the denominator of Z?');
    const why = ['This is about one single item, so use its own standard deviation.', 'This is about an average. Averages vary less, so divide by the square root of n.', 'This counts how many out of a sample, so it is a fraction.'][type];
    auto = k.choose(B, ['&sigma;', '&sigma; / &radic;n', '&radic;(p(1&minus;p)/n)'].map((t, i) => ({ t, ok: i === type, why })), api, () => {
      k.el(B, 'p', 'ask', 'Work out Z and slide the line to it.');
      const pan = k.el(B, 'div', 'pan'), rg = k.el(B, 'input'); Object.assign(rg, { type: 'range', min: -3, max: 3, step: .01, value: 0, id: 'z' }); rg.setAttribute('aria-label', 'Z'); let side = 0;
      const box = k.el(B, 'div', 'step', '<button aria-label="Down 0.01">&minus;</button><output></output><button aria-label="Up 0.01">+</button>'), out = box.querySelector('output'); out.style.minWidth = '80px';
      const draw = () => { pan.innerHTML = bell(+rg.value, side); out.textContent = f2(+rg.value); }; rg.oninput = draw;
      box.querySelectorAll('button').forEach((b, i) => b.onclick = () => { rg.value = +rg.value + (i ? .01 : -.01); draw(); }); draw();
      const b = k.button(box, 'Set Z', () => {
        const v = +rg.value; if (Math.abs(v - z) > .035) return api.slip(Math.abs(v + z) < .05 ? 'Right size, wrong side. A value below the mean has a negative Z.' : `Z = ${calc}. The value is ${z > 0 ? 'above' : 'below'} the mean, so Z is ${z > 0 ? 'positive' : 'negative'}.`);
        rg.value = z; rg.disabled = true; box.remove(); api.hush(); draw();
        k.el(B, 'p', 'ask', 'Which side do you want?');
        auto = k.choose(B, [{ t: '&larr; Left of the line', ok: !more, why: '"More than" is everything to the right.' }, { t: 'Right of the line &rarr;', ok: more, why: '"Less than" is everything to the left.' }], api, () => {
          side = more ? 1 : -1; draw(); const t = phi(Math.abs(z)), ans = more ? 1 - phi(z) : phi(z), az = f2(Math.abs(z)), useOne = more === z > 0;
          k.el(B, 'p', 'ask', `The table says ${f4(t)} for ${az}. The shaded part is:`);
          auto = k.choose(B, [{ t: `The table value, ${f4(t)}`, ok: !useOne, why: 'Look at the shading. It is less than half, and this number is more than half.' }, { t: `1 &minus; table, ${f4(1 - t)}`, ok: useOne, why: 'Look at the shading. It is more than half, and this number is less than half.' }], api, () => api.win(`Z = ${calc} = ${f2(z)}, so the chance is <b>${f4(ans)}</b>. A quick look at the shading always tells you if the answer should be over or under a half.`));
        }, 'two');
      });
      auto = () => { rg.value = z; draw(); b.click(); };
    });
    return () => auto();
  }
});

const M = { bin: 'Binomial', poi: 'Poisson', nor: 'Normal', exp: 'Exponential', bay: 'Bayes', con: 'Conditional', t: 't-test', geo: 'Geometric' };
const sign = { bin: 'Binomial needs a fixed number of tries, each a yes or no with the same chance.', poi: 'Poisson counts events when you only know an average rate over time or space.', nor: 'Normal needs a mean and an sd, or a percentage of a big sample.', exp: 'Exponential is about how long until something fails or arrives.', bay: 'Bayes is for when you see the result and want the cause.', con: 'Conditional means you are told which group to look in, and can count it.', t: 'A t-test is for a few measurements and a claim about the mean.', geo: 'Geometric counts tries until the first success.' };
const cards = [
  ['bin', 'A test has 12 true or false questions. You guess them all. What is the chance of exactly 9 right?', '12 tries is fixed, and each is right with chance 0.5.'],
  ['bin', '3% of solder joints fail. A board has 40. What is the chance at most one fails?', '40 fixed tries, p = 0.03.'],
  ['bin', 'A striker scores 80% of penalties. What is the chance of at least 4 goals from 5?', '5 fixed tries, p = 0.8.'],
  ['bin', '1 in 10 packets is lost. 15 are sent. What is the expected number lost?', 'Fixed 15 tries, so the mean is np = 1.5.'],
  ['poi', 'A help desk gets 6 calls an hour on average. What is the chance of no calls in 20 minutes?', 'Only an average rate. Scale it: m = 2.'],
  ['poi', 'Cable has 0.4 flaws per metre on average. What is the chance of 2 flaws in 10 metres?', 'A rate over length. m = 4. There is no number of tries.'],
  ['poi', 'A site averages 3 crashes a week. What is the chance of more than one crash in a day?', 'A rate over time, scaled to one day: m = 3/7.'],
  ['poi', 'On average 5 cars pass each minute. What is the chance exactly 8 pass in the next minute?', 'Events counted over time, with only an average known.'],
  ['nor', 'Heights have mean 175 cm and sd 7 cm. What share of people are over 185 cm?', 'Mean and sd of a bell shape. Find Z.'],
  ['nor', '45% of voters like a plan. 400 are asked. What is the chance fewer than 160 like it?', 'A share of a big sample. Use Z for a proportion.'],
  ['nor', 'Bags have mean 1 kg, sd 0.05 kg. 36 are weighed. What is the chance the average is under 0.99 kg?', 'An average of many items with a known sd. The bottom is \u03c3/\u221an.'],
  ['exp', 'A pump lasts 8 years on average, with a constant failure rate. What is the chance it still works after 10?', 'A lifetime: e to the power \u2212t/mean.'],
  ['exp', 'Buses come on average every 12 minutes, at random. What is the chance you wait more than 20?', 'Time until an event, with the mean wait known.'],
  ['exp', 'An LED fails at a constant rate of 0.02 per year. How long until 10% have failed?', 'A lifetime with a constant rate. Solve for t.'],
  ['bay', 'Factory A makes 60% of chips and 2% are bad. B makes the rest and 5% are bad. This chip is bad. What is the chance it came from A?', 'You see the result, a bad chip, and want the cause.'],
  ['bay', '1% of people have an illness. A test finds 95% of cases but is wrong for 4% of healthy people. You test positive. What is the chance you have it?', 'Result known, cause wanted.'],
  ['bay', '30% of emails are spam. "Free" is in 50% of spam and 5% of the rest. An email says "free". Is it spam?', 'You see the word and work back to the kind of email.'],
  ['con', 'Of 80 students, 50 do maths, 30 do physics and 20 do both. A maths student is picked. What is the chance they do physics?', 'The group is the 50 maths students: 20/50.'],
  ['con', 'A table shows pass and fail for men and women. Of those who failed, what fraction were women?', '"Of those who failed" makes the failed total the denominator.'],
  ['con', 'You roll two dice. The total is 8. What is the chance one of them shows a 6?', 'You are told the total, so only 5 outcomes are left. 2 of them have a 6.'],
  ['t', 'A label claims 500 ml. Eight bottles average 496 ml with sample sd 4 ml. Is the claim believable?', 'A small sample, sample sd, and a claim to check.'],
  ['t', 'Six readings average 5.08 V, sample sd 0.05 V. Does the supply really give 5 V?', 'A few measurements and a claimed mean.'],
  ['t', 'Ten runners try new shoes. Their mean time and sample sd are given. Has the old mean of 24 minutes changed?', 'Ten values, an sd from the sample, and an old mean to test.'],
  ['geo', 'A key works with chance 0.2 on each try. What is the chance it first works on the fourth try?', 'You keep going until the first success.'],
  ['geo', 'A packet gets through 1 time in 15 on a jammed link. How many sends should you expect until one gets through?', 'Trials until the first success. The mean is 1/p = 15.']
];
Arcade.add({
  id: 'which-sum', mod: 'EE304', name: 'Choosing the method', tag: 'Identify the distribution or test', rounds: 10,
  idea: `<p>The question does not name the method. Look for:</p><p>Fixed number of trials: <b>binomial</b>.<br>Only an average rate: <b>Poisson</b>.<br>Time until an event: <b>exponential</b>.<br>Trials until the first success: <b>geometric</b>.<br>Mean and standard deviation, or a proportion of a large sample: <b>normal</b>.<br>Small sample tested against a claimed mean: <b>t-test</b>.<br>"Of those who": <b>conditional</b>.<br>Result known, cause wanted: <b>Bayes</b>.</p>`,
  make(n, B, api, r, k) {
    const seed = Arcade.deck = n && Arcade.deck ? Arcade.deck : k.mix(r, cards.map((_, i) => i)), c = cards[seed[n % cards.length]], [m, text, why] = c;
    const near = { bin: ['poi', 'geo'], poi: ['bin', 'exp'], nor: ['t', 'poi'], exp: ['poi', 'geo'], bay: ['con', 'bin'], con: ['bay', 'bin'], t: ['nor', 'poi'], geo: ['bin', 'exp'] }[m];
    const rest = k.mix(r, Object.keys(M).filter(x => x !== m && !near.includes(x))).slice(0, 1);
    k.el(B, 'div', 'pan', `<p class="ask" style="margin:10px 8px;font-size:21px">${text}</p>`);
    return k.choose(B, k.mix(r, [m, ...near, ...rest]).map(x => ({ t: M[x], ok: x === m, why: m === 'bay' && x === 'con' ? 'Close: it is a conditional chance, but you only know it the other way round. What turns it round?' : sign[x] + ' Does this question fit that?' })), api, () => api.win(`<b>${M[m]}.</b> ${why}`), 'two');
  }
});
}
