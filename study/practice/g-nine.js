{
const D = (v, d = 4) => String(+v.toFixed(d)), nCr = (n, r) => { let v = 1; for (let i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); };
// [everyone, group A, group B, yes, no, question words]
const T = [
  ['students', ['Maths', 'Physics'], ['Passed', 'Failed'], ['a maths student', 'a physics student'], ['passed', 'failed']],
  ['phones', ['New', 'Old'], ['Fine', 'Cracked'], ['a new phone', 'an old phone'], ['is fine', 'is cracked']],
  ['parts', ['Line 1', 'Line 2'], ['Good', 'Faulty'], ['from line 1', 'from line 2'], ['is good', 'is faulty']]
];
const V = [['engineers', 'Python', 'C', 'MATLAB'], ['students', 'football', 'tennis', 'swimming'], ['homes', 'solar', 'a heat pump', 'an electric car']];
Arcade.add({
  id: 'given-that', mod: 'EE304', name: 'Conditional probability', tag: 'Two-way tables, Venn diagrams, independence', rounds: 7,
  idea: `<p><b>P(E | F) = P(E &cap; F) &divide; P(F)</b></p><p>In a table of counts, the total for the given group F is the denominator. "Of those who failed" means the failed total goes on the bottom.</p><p>For three sets, fill the Venn diagram from the centre outwards.</p><p>Independent means P(E &cap; F) = P(E) P(F).</p>`,
  make(n, B, api, r, k) {
    let auto; const run = () => auto();
    const table = (t, c, hide) => {
      const pan = k.el(B, 'div', 'pan'), R = [c[0] + c[1], c[2] + c[3]], C = [c[0] + c[2], c[1] + c[3]], N = R[0] + R[1];
      const draw = (keep, hot, tot) => {
        const cell = (v, i, j) => `<td style="text-align:right;${keep && !keep(i, j) ? 'opacity:.2;' : ''}${hot && hot(i, j) ? 'background:#f0b429;color:#1b2733;font-weight:900;' : ''}">${v}</td>`;
        pan.innerHTML = `<table><tr><td></td><th>${t[2][0]}</th><th>${t[2][1]}</th><th>Total</th></tr>${[0, 1].map(i => `<tr><th>${t[1][i]}</th>${cell(c[i * 2], i, 0)}${cell(c[i * 2 + 1], i, 1)}${cell(tot ? R[i] : '?', i, 2)}</tr>`).join('')}<tr><th>Total</th>${cell(tot ? C[0] : '?', 2, 0)}${cell(tot ? C[1] : '?', 2, 1)}${cell(tot ? N : '?', 2, 2)}</tr></table>`;
      };
      draw(null, null, !hide); return { draw, R, C, N };
    };
    if (n < 3 || n === 5) {
      const t = T[n % 3], c = [k.int(r, 8, 30) * 2, k.int(r, 3, 12) * 2, k.int(r, 8, 30) * 2, k.int(r, 3, 12) * 2]; while (c[0] === c[2] || c[1] === c[3] || c[0] === c[3] || c[1] === c[2]) c.splice(0, 4, k.int(r, 8, 30) * 2, k.int(r, 3, 12) * 2, k.int(r, 8, 30) * 2, k.int(r, 3, 12) * 2);
      const i = k.int(r, 0, 1), j = k.int(r, 0, 1), one = t[0].replace(/s$/, '');
      if (n === 5) { // independent or not
        const ind = r() < .5, a = k.int(r, 1, 3) * 10, b = k.int(r, 2, 4), m = k.int(r, 2, 4); c.splice(0, 4, a * b, a, a * b * m, a * m); if (!ind) { const s = Math.min(6, a - 2) + k.int(r, 0, 1) * 2; c[0] += s; c[1] -= s; c[2] -= s; c[3] += s; }
        const q = table(t, c), pa = q.R[0] / q.N, pb = q.C[1] / q.N, pab = c[1] / q.N;
        k.el(B, 'p', 'ask', `One ${one} is picked. Are "${t[1][0].toLowerCase()}" and "${t[2][1].toLowerCase()}" independent?`);
        auto = k.ask(B, `P(${t[1][0]} and ${t[2][1]})? (3 decimals)`, pab, api, `One cell over everyone: ${c[1]} &divide; ${q.N}.`, () => {
          auto = k.ask(B, `P(${t[1][0]}) &times; P(${t[2][1]})? (3 decimals)`, pa * pb, api, `(${q.R[0]} &divide; ${q.N}) &times; (${q.C[1]} &divide; ${q.N}).`, () => {
            auto = k.choose(B, [{ t: 'Independent', ok: ind, why: 'The two numbers are different, so knowing one changes the chance of the other.' }, { t: 'Not independent', ok: !ind, why: 'The two numbers match, so knowing one tells you nothing.' }], api, () => api.win(`P(both) = <b>${D(pab, 3)}</b> and the product is <b>${D(pa * pb, 3)}</b>. ${ind ? 'Equal' : 'Not equal'}, so ${ind ? '' : 'not '}independent. Write both numbers in the exam, then the word.`), 'two');
          }, .0011); }, .0011);
        return run;
      }
      const q = table(t, c, true);
      if (n === 1) { // or
        const both = c[i * 2 + j], tot = q.R[i] + q.C[j] - both;
        k.el(B, 'p', 'ask', `One ${one} is picked. What is the chance it is ${t[3][i]}, <b>or</b> ${t[4][j]}, or both?`.replace('it is ' + 'a maths', 'they are a maths').replace('it is a physics', 'they are a physics'));
        auto = k.ask(B, `First the totals. How many ${t[0]} altogether?`, q.N, api, c.join(' + '), () => { q.draw((a, b) => a === i || b === j || a === 2 && b === 2, (a, b) => a < 2 && b < 2 && (a === i || b === j), true);
          auto = k.ask(B, 'How many are in the highlighted cells?', tot, api, v => v === q.R[i] + q.C[j] ? `You counted the ${both} in the corner twice. Take them off once.` : 'Row total plus column total, minus the box they share.', () => {
            auto = k.ask(B, 'So the chance? (3 decimals)', tot / q.N, api, `${tot} &divide; ${q.N}`, () => api.win(`(${q.R[i]} + ${q.C[j]} &minus; ${both}) &divide; ${q.N} = <b>${D(tot / q.N, 3)}</b>. "Or" adds two totals and takes off the box they share.`), .0011); }); });
        return run;
      }
      const byRow = n === 0, bot = byRow ? q.R[i] : q.C[j], top = c[i * 2 + j];
      k.el(B, 'p', 'ask', byRow ? `You are told it is ${t[3][i]}. What is the chance they ${t[4][j]}?`.replace('told it is', 'told that the person is') : `Of the ${t[0]} where the answer is "${t[2][j].toLowerCase()}", what fraction are ${t[3][i]}?`);
      const go = () => { auto = k.ask(B, `How many people are in that group?`.replace('people', t[0]), bot, api, `Add the two cells of the given group.`, () => { q.draw((a, b) => byRow ? a === i : b === j, (a, b) => a === i && b === j, true);
        auto = k.ask(B, 'So the chance? (3 decimals)', top / bot, api, v => Math.abs(v - top / q.N) < .002 ? `You divided by all ${q.N}. Only the ${bot} still count.` : `Yellow box over its group: ${top} &divide; ${bot}.`, () => api.win(`${top} &divide; ${bot} = <b>${D(top / bot, 3)}</b>. Swap the group and you get ${top} &divide; ${byRow ? q.C[j] : q.R[i]} = ${D(top / (byRow ? q.C[j] : q.R[i]), 3)}, a different answer. That mix-up is the classic mistake.`), .0011); }); };
      auto = k.choose(B, k.mix(r, [{ t: byRow ? t[1][i] : t[2][j], ok: true }, { t: byRow ? t[2][j] : t[1][i], why: 'That is what you are asked about. Which group are you told about?' }, { t: `All ${t[0]}`, why: 'You are told something, so not everyone is still in the room.' }]).map(o => ({ ...o, t: 'Denominator: ' + o.t })), api, go);
      return run;
    }
    if (n === 6) {
      const N = k.int(r, 8, 15) * 10, a = Math.round(N * (.3 + .3 * r())), m = k.int(r, 2, 3);
      k.el(B, 'p', 'ask', `${a} of ${N} engineers use Python. ${m} are picked at random. What is the chance all ${m} use it?`);
      auto = k.choose(B, k.mix(r, [{ t: `${a}C${m} &divide; ${N}C${m}`, ok: true }, { t: `(${a} &divide; ${N})<sup>${m}</sup>`, why: 'Close, but after one is picked they are gone. The next chance is not the same.' }, { t: `${a}C${m} &divide; ${a}`, why: 'The bottom must count every way to pick, from everyone.' }]), api, () => {
        auto = k.ask(B, 'The chance? (3 decimals)', nCr(a, m) / nCr(N, m), api, `${nCr(a, m)} &divide; ${nCr(N, m)}`, () => api.win(`${nCr(a, m)} &divide; ${nCr(N, m)} = <b>${D(nCr(a, m) / nCr(N, m), 3)}</b>. Ways to pick the kind you want, over ways to pick anyone.`), .0011); });
      return run;
    }
    // three circles: g = [A only, B only, C only, AB, AC, BC, ABC, none]
    const w = V[k.int(r, 0, 2)], g = [0, 0, 0, 0, 0, 0].map(() => k.int(r, 2, 9) * 5).concat([k.int(r, 1, 4) * 5, k.int(r, 1, 5) * 5]), [a, b, c, ab, ac, bc, all, none] = g, tA = a + ab + ac + all, tB = b + ab + bc + all, tC = c + ac + bc + all, N = g.reduce((x, y) => x + y), cap = s => s[0].toUpperCase() + s.slice(1);
    k.el(B, 'p', 'ask', `${N} ${w[0]}. ${cap(w[1])} ${tA}, ${w[2]} ${tB}, ${w[3]} ${tC}. ${cap(w[1])} and ${w[2]} ${ab + all}. ${cap(w[1])} and ${w[3]} ${ac + all}. ${cap(w[2])} and ${w[3]} ${bc + all}. All three ${all}.`);
    const pan = k.el(B, 'div', 'pan stick'), at = [[92, 70], [248, 70], [170, 206], [170, 62], [124, 142], [216, 142], [170, 116], [310, 222]], seen = [];
    const draw = (now, hot = []) => pan.innerHTML = `<svg viewBox="0 0 340 240" role="img" aria-label="Three overlapping circles"><g fill="#c2500a" fill-opacity=".16" stroke="currentColor" stroke-width="2.500"><circle cx="126" cy="84" r="72"/><circle cx="214" cy="84" r="72"/><circle cx="170" cy="158" r="72"/></g><g font-weight="900" fill="currentColor" text-anchor="middle"><g font-size="14"><text x="6" y="18" text-anchor="start">${cap(w[1])}</text><text x="334" y="18" text-anchor="end">${cap(w[2])}</text><text x="92" y="228" text-anchor="end">${cap(w[3])}</text></g>${at.map(([x, y], i) => `${i === now || hot.includes(i) ? `<circle cx="${x}" cy="${y - 6}" r="19" fill="#f0b429"/>` : ''}<text x="${x}" y="${y}" font-size="18" ${i === now || hot.includes(i) ? 'fill="#1b2733"' : ''}>${seen[i] != null ? seen[i] : i === now ? '?' : ''}</text>`).join('')}</g></svg>`;
    const nm = [`only ${w[1]}`, `only ${w[2]}`, `only ${w[3]}`, `${w[1]} and ${w[2]}, but not ${w[3]}`, `${w[1]} and ${w[3]}, but not ${w[2]}`, `${w[2]} and ${w[3]}, but not ${w[1]}`, 'all three', 'none of them'];
    const hint = [`${tA} &minus; ${ab} &minus; ${ac} &minus; ${all}`, `${tB} &minus; ${ab} &minus; ${bc} &minus; ${all}`, `${tC} &minus; ${ac} &minus; ${bc} &minus; ${all}`, `${ab + all} &minus; ${all}. The middle is already inside that pair.`, `${ac + all} &minus; ${all}. The middle is already inside that pair.`, `${bc + all} &minus; ${all}. The middle is already inside that pair.`, 'It is given.', `${N} minus everything inside the circles.`];
    const ord = n === 3 ? [6, 3, 4, 5, 0, 1, 2] : [6, 3, 4, 5, 0, 1, 2, 7]; if (n === 4) { [6, 3, 4, 5].forEach(i => seen[i] = g[i]); ord.splice(0, 4); }
    const last = () => {
      if (n === 3) { draw(-1, [0, 1, 2]); auto = k.ask(B, 'How many have exactly one of the three?', a + b + c, api, 'Add the three outer pieces.', () => api.win(`${a} + ${b} + ${c} = <b>${a + b + c}</b>. Always start in the middle. Each pair loses the middle, and each single loses everything already inside it.`)); }
      else { draw(-1, [3, 6]); auto = k.ask(B, `One of the ${w[0]} with ${w[1]} is picked. What is the chance of ${w[2]} too? (3 decimals)`, (ab + all) / tA, api, v => Math.abs(v - (ab + all) / N) < .002 ? `You divided by all ${N}. Only the ${tA} with ${w[1]} still count.` : `The yellow pieces, over ${tA}.`, () => api.win(`${ab + all} &divide; ${tA} = <b>${D((ab + all) / tA, 3)}</b>. The group you are told about, ${w[1]}, goes on the bottom.`), .0011); }
    };
    const step = i => { if (i === ord.length) return last(); const z = ord[i]; draw(z); auto = k.ask(B, `${cap(nm[z])}?`, g[z], api, hint[z], () => { seen[z] = g[z]; const f = [...B.querySelectorAll('form')].pop(); f.remove(); step(i + 1); }); };
    step(0); return run;
  }
});

// f(x) = (p+1) x^p / b^(p+1) on 0..b
Arcade.add({
  id: 'balance-point', mod: 'EE304', name: 'Continuous random variables', tag: 'Mean, variance, CDF and median', rounds: 4,
  idea: `<p class="mono">E[X] = &int; x f(x) dx<br>E[X&sup2;] = &int; x&sup2; f(x) dx<br>Var = E[X&sup2;] &minus; E[X]&sup2;</p><p>The <b>CDF</b> is F(x) = P(X &le; x), the integral of f from the start of the range up to x. It goes from 0 to 1. The <b>median</b> solves F(x) = 0.5.</p>`,
  make(n, B, api, r, k) {
    const p = n === 3 ? 1 : n % 2 + 1, b = k.int(r, 2, 4), c = (p + 1) / Math.pow(b, p + 1), sup = i => i === 1 ? '' : `<sup>${i}</sup>`, cut = Math.pow(b, p + 1) % (p + 1) ? 1 : p + 1, frac = `${(p + 1) / cut}/${Math.pow(b, p + 1) / cut}`, mean = b * (p + 1) / (p + 2), e2 = b * b * (p + 1) / (p + 3);
    k.el(B, 'p', 'ask', `f(x) = (${frac}) x${sup(p)} for x from 0 to ${b}. ${['Find the mean.', 'Find the mean, then the variance.', 'Find F(x), then a chance.', 'Find the median.'][n]}`);
    const pan = k.el(B, 'div', 'pan'), X = x => 30 + x / b * 290, Y = x => 118 - 96 * Math.pow(x / b, p); let auto;
    const draw = (piv, cut) => { let d = `M${X(0)} 118`; for (let i = 0; i <= 40; i++) d += `L${X(b * i / 40).toFixed(1)} ${Y(b * i / 40).toFixed(1)}`; let s = ''; if (cut != null) { s = `M${X(0)} 118`; for (let i = 0; i <= 40; i++) s += `L${X(cut * i / 40).toFixed(1)} ${Y(cut * i / 40).toFixed(1)}`; s += `L${X(cut)} 118z`; }
      pan.innerHTML = `<svg viewBox="0 0 350 172" role="img" aria-label="The density curve"><g><path d="${d}L${X(b)} 118z" fill="#c2500a" opacity=".35"/>${s ? `<path d="${s}" fill="#f0b429"/>` : ''}<path d="M18 120H332" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></g>${piv != null ? `<path d="M${X(piv)} 120V12" stroke="#c8372d" stroke-width="2.500"/>` : ''}<g font-size="14" font-weight="700" fill="currentColor" text-anchor="middle">${Array.from({ length: b + 1 }, (_, i) => `<text x="${X(i)}" y="166">${i}</text>`).join('')}</g></svg>`; };
    const pick = (opts, then) => k.choose(B, k.mix(r, opts), api, then);
    if (n < 2) {
      const calc = () => { auto = pick([{ t: `&int; (${frac}) x${sup(p + 1)} dx`, ok: true }, { t: `&int; (${frac}) x${sup(p)} dx`, why: 'That is the whole area, which is always 1. For the mean, multiply f(x) by x first.' }, { t: `&int; (${frac}) x${sup(p + 2)} dx`, why: 'That is one power too many. It gives E[X&sup2;].' }].map(o => ({ ...o, t: 'E[X] = ' + o.t })), () => {
        auto = k.ask(B, `E[X]? Put in ${b}, then 0. (2 decimals)`, mean, api, `(${frac}) &times; ${b}<sup>${p + 2}</sup> &divide; ${p + 2}`, () => { draw(mean);
          if (!n) return api.win(`E[X] = <b>${D(mean, 3)}</b>. The density is larger near ${b}, so the mean is above the midpoint, ${b / 2}.`);
          auto = k.ask(B, 'E[X&sup2;]? Use x&sup2; f(x). (2 decimals)', e2, api, `(${frac}) &times; ${b}<sup>${p + 3}</sup> &divide; ${p + 3}`, () => { auto = k.ask(B, 'Variance? (3 decimals)', e2 - mean * mean, api, `${D(e2)} &minus; ${D(mean)}&sup2;. Keep all the decimals until the end.`, () => api.win(`${D(e2)} &minus; ${D(mean * mean)} = <b>${D(e2 - mean * mean, 3)}</b>. If a variance comes out negative, you forgot to square the mean.`), .0051); }, .011); }, .011); }); };
      draw(); calc(); return () => auto();
    }
    const q = +(b * (n === 2 ? k.pick(r, [.25, .5, .75]) : 1)).toFixed(2), F = x => Math.pow(x / b, p + 1), med = b * Math.pow(.5, 1 / (p + 1)), den = Math.pow(b, p + 1); draw(null, n === 2 ? q : med);
    if (n === 3) draw();
    auto = pick([{ t: `F(x) = x${sup(p + 1)}/${den}`, ok: true }, { t: `F(x) = (${frac}) x${sup(p + 1)}`, why: `You raised the power but did not divide by the new power, ${p + 1}. Check: F(${b}) must be 1.` }, { t: `F(x) = x${sup(p)}/${Math.pow(b, p)}`, why: 'The power must go up by one when you integrate.' }], () => {
      if (n === 2) { const more = r() < .5, a = more ? 1 - F(q) : F(q); auto = k.ask(B, `P(X ${more ? '&gt;' : '&lt;'} ${q})? (3 decimals)`, a, api, `${more ? '1 &minus; ' : ''}F(${q})${more ? '. F is the area below, so take it from 1.' : ': just put it in.'}`, () => api.win(`F(${q}) = ${D(F(q))}${more ? `, so 1 &minus; that = <b>${D(a, 3)}</b>` : `, so <b>${D(a, 3)}</b>`}. Once you have F you never integrate again.`), .0011); }
      else auto = pick([{ t: `x${sup(2)}/${den} = 0.5`, ok: true }, { t: `x = ${b}/2`, why: 'That is the middle of the line, not the middle of the area.' }, { t: `x${sup(2)}/${den} = 1`, why: 'That gives the far end, where all the area is behind you.' }], () => { auto = k.ask(B, 'The median? (2 decimals)', med, api, `x&sup2; = ${den / 2}, then square root.`, () => { draw(null, med); api.win(`x = &radic;${den / 2} = <b>${D(med, 3)}</b>. Half the area is on each side. The mean here is ${D(mean, 3)}, so the two are not the same.`); }, .011); });
    });
    return () => auto();
  }
});
}
