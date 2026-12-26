{
const h = (v, w) => Arcade.kit.hex(v, w), plain = (x, d = 3) => x.toLocaleString('en-GB', { maximumFractionDigits: d });

Arcade.add({
  id: 'right-door', mod: 'EE302', name: 'Address decoding', tag: 'Chip select logic from a memory map', rounds: 4,
  idea: `<p>Every device is on the same address bus. The address decoder makes the <b>chip select</b> for each one from the upper address lines.</p><p>Write the device's first and last address in binary. The bits that change select a location inside the device, so leave them out. The bits that stay fixed identify the device.</p><p>A fixed 1 is written A. A fixed 0 is written <span class="bar1">A</span>. AND them all together.</p>`,
  make(n, B, api, r, k) {
    const W = [12, 14, 14, 16][n], lo = [4, 3, 5, 8][n], size = 1 << lo, st = k.int(r, 3, (1 << (W - lo)) - 2) * size, en = st + size - 1, dig = Math.ceil(W / 4), low = n > 0, name = k.pick(r, ['UART', 'RAM', 'display', 'ADC']);
    k.el(B, 'p', 'ask', `The ${name} starts at ${h(st, dig)} and holds ${size} bytes. There are ${W} address lines, A${W - 1} to A0.`);
    let auto = k.choose(B, k.mix(r, [{ t: h(en, dig), ok: 1 }, { t: h(st + size, dig), why: 'That is the first address of the next chip. End = start + size &minus; 1.' }, { t: h(st + size / 2 - 1, dig), why: `That is only ${size / 2} bytes. End = start + size &minus; 1.` }, { t: h(st + size - 2, dig), why: 'One short. The start address counts as a byte too.' }]).map(o => ({ ...o, t: 'Ends at ' + o.t })), api, () => {
      k.el(B, 'p', 'ask', 'Tap each line: A for a fixed 1, barred for a fixed 0. Leave the ones that change as a dash.');
      k.el(B, 'p', '', 'Top digit is the start address, bottom digit is the end.');
      const g = k.el(B, 'div', 'abits'), v = Array(W).fill(0), want = Array.from({ length: W }, (_, i) => i < lo ? 0 : st >> i & 1 ? 1 : 2), bs = [];
      if (W % 8) k.el(g, 'span').style.gridColumn = `span ${8 - W % 8}`;
      const lab = i => [`&ndash;`, `A`, `<span class="bar1">A</span>`][v[i]];
      const draw = i => { bs[i].className = ['', 'f1', 'f0'][v[i]]; bs[i].innerHTML = `<small>A${i}</small><b>${st >> i & 1}<br>${en >> i & 1}</b><em>${lab(i)}</em>`; };
      for (let i = W - 1; i >= 0; i--) { bs[i] = k.el(g, 'button'); bs[i].onclick = () => { v[i] = (v[i] + 1) % 3; draw(i); api.hush(); }; draw(i); }
      const b = k.button(B, 'Wire it up', () => {
        const i = v.findLastIndex((x, j) => x !== want[j]);
        if (i >= 0) return api.slip(want[i] === 0 ? `A${i} is ${st >> i & 1} at the start and ${en >> i & 1} at the end. It changes within the device, so leave it out.` : v[i] === 0 ? `A${i} is ${st >> i & 1} all the way through, so it identifies the device.` : `A${i} is always ${st >> i & 1}. Use ${want[i] === 1 ? 'plain A' : 'A with a bar'}.`);
        bs.forEach(x => x.disabled = true); b.remove(); api.hush();
        auto = k.ask(B, 'How many terms are in the AND?', W - lo, api, `Address lines minus the ones that change: ${W} &minus; ${lo}.`, () => {
          const t = want.map((x, j) => x ? (x === 1 ? `A${j}` : `<span class="bar1">A${j}</span>`) : '').reverse().filter(Boolean).join(' &middot; ');
          const fin = () => api.win(`${low ? 'CS (active-low) = NOT of' : 'CS ='} <b>${t}</b>. Check: ${W} &minus; log<sub>2</sub>(${size}) = ${W - lo} terms.`);
          if (!low) return fin();
          auto = k.choose(B, k.mix(r, [{ t: 'One bar over the whole AND', ok: 1 }, { t: 'A bar over every letter', why: 'That changes which address it answers to. Only the final result must flip.' }, { t: 'Nothing. Leave it as it is', why: 'Active-low means the device is selected by a 0, but the AND gives 1 for the right address.' }]), api, fin); k.el(B, 'p', 'ask', 'The chip select is active-low. What do you change?').after(B.querySelector('.opts:last-of-type'));
        });
      });
      auto = () => { want.forEach((x, i) => { v[i] = x; draw(i); }); b.click(); };
    }, 'two');
    return () => auto();
  }
});

Arcade.add({
  id: 'stop-the-flicker', mod: 'EE302', name: 'Comparator with hysteresis', tag: 'Thresholds and resistor values', rounds: 3,
  idea: `<p>A comparator with one threshold switches many times when a noisy input is near that threshold.</p><p><b>Hysteresis</b> gives it two. The output goes high only above V<sub>high</sub>, and low only below V<sub>low</sub>. The gap must be at least the peak-to-peak noise.</p><p>V<sub>high</sub> = switching point + half the peak-to-peak noise<br>V<sub>low</sub> = switching point &minus; half the peak-to-peak noise</p>`,
  make(n, B, api, r, k) {
    const mid = k.pick(r, [2, 2.2, 2.4, 2.6]), pp = [.4, .6, .8][n], amp = n === 1, V = 5, vh = +(mid + pp / 2).toFixed(2), vl = +(mid - pp / 2).toFixed(2), sig = [];
    for (let i = 0; i <= 160; i++) { const base = mid + 1.5 * Math.sin((i / 160 - .5 / 4) * Math.PI * 2 * 1.15); sig.push(base + (i % 2 ? 1 : -1) * pp / 2 * (.72 + .28 * r())); }
    k.el(B, 'p', 'ask', `The output should switch at ${mid} V. The signal has ${amp ? `noise of &plusmn;${pp / 2} V` : `${pp} V peak-to-peak noise`}. Set the two thresholds so that noise cannot switch it.`);
    const pan = k.el(B, 'div', 'pan'), info = k.el(B, 'p', 'mono'); let s = null;
    const draw = () => {
      const a = s ? s[0].get() : mid, b = s ? s[1].get() : mid, Y = v => 130 - v * 28, X = i => i * 2.2 + 4; let on = sig[0] > a, flips = 0, d = '';
      sig.forEach((v, i) => { const was = on; if (v > a) on = true; else if (v < b) on = false; if (was !== on) flips++; d += `${i ? 'L' : 'M'}${X(i)} ${was !== on ? (was ? 142 : 166) + 'L' + X(i) + ' ' : ''}${on ? 142 : 166}`; });
      pan.innerHTML = `<svg viewBox="0 0 360 172" role="img" aria-label="Noisy signal with two threshold lines. Output switches ${flips} times."><path d="${sig.map((v, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(v).toFixed(1)).join('')}" stroke="currentColor" stroke-width="1.500" fill="none" opacity=".7"/><path d="M0 ${Y(a)}H360" stroke="#c8372d" stroke-width="2.500"/><path d="M0 ${Y(b)}H360" stroke="#2f6fe0" stroke-width="2.500"/><path d="${d}" stroke="#0b9a92" stroke-width="3" fill="none"/></svg>`;
      info.textContent = `Output switches ${flips} times. With enough hysteresis it switches twice.`; return flips;
    };
    s = [k.stepper(B, 'V<sub>high</sub>, V', mid, 1, 4, .1, draw), k.stepper(B, 'V<sub>low</sub>, V', mid, .5, 4, .1, draw)]; draw(); let auto;
    const b = k.button(B, 'Check thresholds', () => {
      const a = s[0].get(), c = s[1].get(); if (Math.abs(a - vh) > .01 || Math.abs(c - vl) > .01) return api.slip(a < c ? 'The high line is under the low one.' : amp && Math.abs(a - mid - pp / 4) < .06 ? `&plusmn;${pp / 2} V already means that much each way. Use all of it.` : !amp && Math.abs(a - mid - pp) < .01 ? 'Peak-to-peak is the full height of the noise. Go half of it each way.' : `Go ${pp / 2} V above ${mid} and ${pp / 2} V below it. A smaller gap can flicker, and a bigger one switches later than it needs to.`);
      b.remove(); s.forEach(x => x.box.querySelectorAll('button').forEach(q => q.disabled = true)); api.hush();
      k.el(B, 'p', 'ask', `Now the resistors, with V<sub>DD</sub> = 5 V.`); k.el(B, 'p', 'mono', 'R2 = Vlow / (VDD &minus; Vhigh) &times; R1<br>R3 = Vlow / (Vhigh &minus; Vlow) &times; R1');
      auto = k.ask(B, 'R2 is how many times R1? (2 decimals)', vl / (V - vh), api, `${vl} &divide; (5 &minus; ${vh})`, () => { auto = k.ask(B, 'R3 is how many times R1? (2 decimals)', vl / pp, api, `${vl} &divide; (${vh} &minus; ${vl})`, () => {
        const r1 = 4; api.win(`With R1 = ${r1} k&Omega;: R2 = <b>${(vl / (V - vh) * r1).toFixed(2)} k&Omega;</b> and R3 = <b>${(vl / pp * r1).toFixed(1)} k&Omega;</b>. Check that R1 + R2 = ${(r1 + vl / (V - vh) * r1).toFixed(2)} k&Omega; is under 10 k&Omega;.`); }, .011); }, .006);
    });
    auto = () => { s[0].set(vh); s[1].set(vl); b.click(); };
    return () => auto();
  }
});

const Q = [['A &cup; B', [1, 1, 1, 0], 'A or B or both: everything except neither.'], ['A &cap; B<sup>c</sup>', [1, 0, 0, 0], 'In A, and not in B.'], ['A<sup>c</sup> &cap; B<sup>c</sup>', [0, 0, 0, 1], 'Not A and not B is neither. It equals 1 &minus; P(A &cup; B).'], ['A &cup; B<sup>c</sup>', [1, 1, 0, 1], 'All of A, plus everything outside B. Only "just B" is left out.'], ['A<sup>c</sup> &cup; B<sup>c</sup>', [1, 0, 1, 1], 'Not A, or not B, is "not both". It equals 1 &minus; P(A &cap; B).']];
Arcade.add({
  id: 'four-boxes', mod: 'EE304', name: 'Events and set notation', tag: 'Unions, intersections and complements', rounds: 5,
  idea: `<p>&cup; is "or", including both. &cap; is "and". A<sup>c</sup> is "not A".</p><p>A and B split the sample space into four regions: A only, both, B only, neither. They add to 1.</p><p>P(A &cup; B) = P(A) + P(B) &minus; P(A &cap; B). Find the four regions first, then add the ones in the question.</p>`,
  make(n, B, api, r, k) {
    const both = k.int(r, 1, 3) / 10, oa = k.int(r, 1, 3) / 10, ob = k.int(r, 1, 3) / 10, no = 1 - both - oa - ob, box = [oa, both, ob, no].map(x => +x.toFixed(1)), a = +(oa + both).toFixed(1), b = +(ob + both).toFixed(1), u = +(1 - no).toFixed(1), [sym, want, why] = Q[n], byU = n % 2 === 1;
    k.el(B, 'p', 'ask', `P(A) = ${a}, P(B) = ${b}, ${byU ? `P(A &cup; B) = ${u}` : `P(A &cap; B) = ${box[1]}`}. Find P(${sym}).`);
    const pan = k.el(B, 'div', 'pan'), on = [0, 0, 0, 0], vis = ['', '', '', '']; let live = false, auto;
    const draw = () => { const F = i => on[i] ? '#c2500a' : 'var(--bg)'; pan.innerHTML = `<svg viewBox="0 0 340 190" style="max-width:460px;margin:auto"><g stroke="currentColor" stroke-width="2.500" style="cursor:pointer"><rect data-i="3" x="4" y="4" width="332" height="182" rx="12" fill="${F(3)}"/><path data-i="0" d="M170 41A68 68 0 1 0 170 149A78 78 0 0 1 170 41z" fill="${F(0)}"/><path data-i="2" d="M170 41A68 68 0 1 1 170 149A78 78 0 0 0 170 41z" fill="${F(2)}"/><path data-i="1" d="M170 41A78 78 0 0 1 170 149A78 78 0 0 1 170 41z" fill="${F(1)}"/></g><g pointer-events="none" fill="currentColor" text-anchor="middle" font-weight="900" font-size="19"><text x="98" y="101">${vis[0]}</text><text x="170" y="101">${vis[1]}</text><text x="242" y="101">${vis[2]}</text><text x="170" y="178">${vis[3]}</text><text x="54" y="30">A</text><text x="286" y="30">B</text></g></svg>`; };
    draw(); pan.onclick = e => { const i = e.target.dataset && e.target.dataset.i; if (live && i != null) { on[i] ^= 1; api.hush(); draw(); } };
    const names = ['only A', 'both', 'only B', 'neither'], ord = [1, 0, 2, 3], hint = [`P(A) &minus; both = ${a} &minus; ${box[1]}`, byU ? `P(A) + P(B) &minus; P(A &cup; B) = ${a} + ${b} &minus; ${u}` : 'It is given: &cap; means both.', `P(B) &minus; both = ${b} &minus; ${box[1]}`, 'The four regions add to 1.'];
    const next = j => { if (j === 4) return paint(); const i = ord[j]; auto = k.ask(B, `How much is in "${names[i]}"?`, box[i], api, hint[i], () => { vis[i] = box[i]; draw(); next(j + 1); }, .001); };
    const paint = () => {
      live = true; const ks = k.el(B, 'div', 'opts two'); k.el(B, 'p', 'ask', `Select the regions that make up ${sym}. Tap the diagram or the buttons.`); ks.before(B.lastChild);
      names.forEach((t, i) => k.button(ks, t, () => { if (live) { on[i] ^= 1; draw(); api.hush(); } }, 'quiet'));
      const c = k.button(B, 'Check colours', () => { if (on.some((x, i) => x !== want[i])) return api.slip(`Take one box at a time and ask: would "${names[on.findIndex((x, i) => x !== want[i])]}" count as ${sym}?`); live = false; ks.remove(); c.remove(); api.hush(); const t = +want.reduce((s, x, i) => s + x * box[i], 0).toFixed(1); auto = k.ask(B, 'Add the selected regions.', t, api, want.map((x, i) => x ? box[i] : 0).filter(Boolean).join(' + '), () => api.win(`<b>P(${sym}) = ${t}</b>. ${why}`), .001); });
      auto = () => { want.forEach((x, i) => on[i] = x); draw(); c.click(); };
    };
    next(0); return () => auto();
  }
});

const TT = { 4: [2.132, 2.776], 5: [2.015, 2.571], 6: [1.943, 2.447], 7: [1.895, 2.365], 8: [1.860, 2.306], 9: [1.833, 2.262], 11: [1.796, 2.201], 15: [1.753, 2.131] };
const CL = [['A label promises 500 ml. You suspect bottles are underfilled.', 500, 'ml', -1, 4], ['A supply should give 5 V. You want to know if it is off, either way.', 5, 'V', 0, .05], ['The old process made 80 parts an hour. You hope the new one makes more.', 80, 'parts', 1, 3], ['A machine should cut 20 mm rods. Has it drifted?', 20, 'mm', 0, .2], ['A battery is sold as lasting 30 hours. A customer says it is less.', 30, 'hours', -1, 2]];
Arcade.add({
  id: 'judge-the-claim', mod: 'EE304', name: 't-test', tag: 'Test a claimed mean with a small sample', rounds: 5,
  idea: `<p>H<sub>0</sub> is the claimed mean. H<sub>1</sub> is what you suspect.</p><p><b>t = (x&#772; &minus; &mu;<sub>0</sub>) &divide; (s/&radic;n)</b>, with n &minus; 1 degrees of freedom.</p><p>Two-sided test at 5%: use column 0.025. One-sided: use column 0.05. If t is beyond the table value, reject H<sub>0</sub>.</p>`,
  make(n, B, api, r, k) {
    const [text, mu, u, side, sd] = CL[n], df = k.pick(r, Object.keys(TT).map(Number)), N = df + 1, col = side ? 0 : 1, crit = TT[df][col], rej = r() < .5, dp = sd < .1 ? 3 : sd < 1 ? 2 : 1, s = +(sd * (.8 + .4 * r())).toFixed(dp + 1);
    let mag = rej ? crit + .4 + r() * 1.2 : crit * (.3 + .45 * r()); const dir = side || (r() < .5 ? -1 : 1), xb = +(mu + dir * mag * s / Math.sqrt(N)).toFixed(dp), t = (xb - mu) / (s / Math.sqrt(N)), R = side ? t * side > crit : Math.abs(t) > crit;
    k.el(B, 'p', 'ask', `${text} ${N} measurements have mean ${xb} ${u} and s = ${s}. Test at 5%.`);
    k.el(B, 'p', '', `H<sub>0</sub>: the true mean is ${mu}. What is H<sub>1</sub>?`); const pan = k.el(B, 'div', 'pan'); pan.hidden = true;
    const draw = tv => { pan.hidden = false; const X = z => 180 + Math.max(-4.6, Math.min(4.6, z)) * 37, Y = z => 112 - 96 * Math.pow(1 + z * z / df, -(df + 1) / 2), ar = (a, b) => { let d = `M${X(a)} 112`; for (let z = a; z <= b; z += .1) d += `L${X(z).toFixed(1)} ${Y(z).toFixed(1)}`; return d + `L${X(b)} 112z`; }; pan.innerHTML = `<svg viewBox="0 0 360 142" role="img" aria-label="t curve with reject zones"><path d="${ar(-4.6, 4.6)}" fill="currentColor" opacity=".13"/>${side <= 0 ? `<path d="${ar(-4.6, -crit)}" fill="#c8372d"/><text x="${X(-crit) - 4}" y="128" text-anchor="middle" font-size="13" fill="currentColor">&minus;${crit}</text>` : ''}${side >= 0 ? `<path d="${ar(crit, 4.6)}" fill="#c8372d"/><text x="${X(crit)}" y="128" text-anchor="middle" font-size="13" fill="currentColor">${crit}</text>` : ''}<path d="M6 112H354" stroke="currentColor" stroke-width="2"/>${tv ? `<path d="M${X(t)} 20V112" stroke="#c2500a" stroke-width="4"/><text x="${X(t)}" y="14" text-anchor="middle" font-size="14" font-weight="900" fill="currentColor">t = ${t.toFixed(2)}</text>` : ''}</svg><p style="font-size:14px;margin:2px 8px">Red: reject the claim</p>`; };
    let auto = k.choose(B, [[-1, 'less than'], [0, 'not equal to'], [1, 'more than']].map(([q, w]) => ({ t: `Mean is ${w} ${mu}`, ok: q === side, why: 'Read what the person suspects. Do they care about one direction, or both?' })), api, () => {
      k.el(B, 'p', '', `Row ${df} of the t table:`);
      auto = k.choose(B, [{ t: `Column 0.05: ${TT[df][0]}`, ok: !col, why: 'You care about both directions, so the 5% is shared: 2.5% in each tail.' }, { t: `Column 0.025: ${TT[df][1]}`, ok: !!col, why: 'You care about one direction only, so all 5% sits in one tail.' }], api, () => { draw(0);
        auto = k.ask(B, 'Work out t (2 decimals).', t, api, v => Math.abs(v + t) < .03 ? 'Right size, wrong sign. Sample mean minus claim.' : `(${xb} &minus; ${mu}) &divide; (${s} &divide; &radic;${N})`, () => { draw(1);
          auto = k.choose(B, k.mix(r, [{ t: 'Reject H<sub>0</sub>', ok: R, why: 'The orange line is outside the red zone.' }, { t: 'Do not reject H<sub>0</sub>', ok: !R, why: 'The orange line is inside the red zone.' }, { t: 'H<sub>0</sub> is proved true', why: 'A test can never prove the claim. It can only fail to reject it.' }]), api, () => api.win(`Write: "At the 5% level we ${R ? 'reject' : 'do not reject'} H<sub>0</sub>, so there is ${R ? '' : 'not enough '}evidence that the mean is ${side < 0 ? 'less than' : side ? 'more than' : 'different from'} ${mu} ${u}."`)); }, .025); });
    });
    return () => auto();
  }
});
}
