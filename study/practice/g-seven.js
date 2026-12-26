{
const plain = (x, d = 3) => x.toLocaleString('en-GB', { maximumFractionDigits: d }), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), fac = n => n < 2 ? 1 : n * fac(n - 1), nCr = (n, k) => Math.round(fac(n) / fac(k) / fac(n - k));

const BP = [['b', 'exact'], ['p', 'exact'], ['b', 'least'], ['p', 'most']];
Arcade.add({
  id: 'chance-machine', mod: 'EE304', name: 'Binomial and Poisson', tag: 'Set up the formula and evaluate it', rounds: 4,
  idea: `<p><b>Binomial</b>, n trials with success probability p:<br>P(X = k) = nCk p<sup>k</sup> (1&minus;p)<sup>n&minus;k</sup></p><p><b>Poisson</b>, mean m for the interval in the question:<br>P(X = k) = m<sup>k</sup> e<sup>&minus;m</sup> &divide; k!</p><p>At least one: 1 &minus; P(0). At most one: P(0) + P(1).</p>`,
  make(n, B, api, r, k) {
    const [kind, ask] = BP[n]; let N, p, m, K = k.int(r, 2, 3), f, top, auto; const pan = document.createElement('div'); pan.className = 'pan';
    const draw = on => { const ps = Array.from({ length: top + 1 }, (_, i) => f(i)), mx = Math.max(...ps), w = 320 / (top + 1); pan.innerHTML = `<svg viewBox="0 0 340 150" role="img" aria-label="Bar chart of chances">${ps.map((q, i) => `<rect x="${10 + i * w + 2}" y="${124 - q / mx * 100}" width="${w - 4}" height="${q / mx * 100}" rx="3" fill="${on(i) ? '#c2500a' : 'currentColor'}" opacity="${on(i) ? 1 : .22}"/><text x="${10 + i * w + w / 2}" y="142" text-anchor="middle" font-size="14" fill="currentColor">${i}</text>`).join('')}<path d="M6 125H334" stroke="currentColor" stroke-width="2"/></svg>`; };
    if (kind === 'b') {
      N = k.pick(r, [8, 10, 12, 15]); p = k.pick(r, [.1, .2, .3]); f = i => i > N ? 0 : nCr(N, i) * p ** i * (1 - p) ** (N - i); top = 8; const q = +(1 - p).toFixed(1);
      if (ask === 'exact') {
        k.el(B, 'p', 'ask', `${N} parts are checked. Each one is faulty with chance ${p}. What is the chance exactly ${K} are faulty?`); B.append(pan); draw(i => i === K);
        auto = k.ask(B, 'Which power goes on ' + q + '?', N - K, api, `${K} are faulty, so the other ${N} &minus; ${K} are fine.`, () => { auto = k.ask(B, `How many ways to choose which ${K}? (${N} nCr ${K})`, nCr(N, K), api, 'Use the nCr key on your calculator.', () => { auto = k.ask(B, 'Multiply it all. (3 decimals)', f(K), api, `${nCr(N, K)} &times; ${p}^${K} &times; ${q}^${N - K}`, () => api.win(`${nCr(N, K)} &times; ${p}<sup>${K}</sup> &times; ${q}<sup>${N - K}</sup> = <b>${f(K).toFixed(3)}</b>. Mean = np = ${plain(N * p)}, variance = np(1&minus;p) = ${plain(N * p * (1 - p))}. Those two are not on the exam sheet.`), .0011); }); });
      } else {
        k.el(B, 'p', 'ask', `You send ${N} messages. Each is lost with chance ${p}. What is the chance at least one is lost?`); B.append(pan); draw(i => i > 0);
        auto = k.choose(B, k.mix(r, [{ t: '1 &minus; P(0)', ok: 1 }, { t: 'P(1)', why: 'That is exactly one. At least one includes 2, 3 and more.' }, { t: 'P(0) + P(1)', why: 'That is at most one.' }]), api, () => { auto = k.ask(B, 'P(0), none lost? (3 decimals)', f(0), api, `Every one gets through: ${q}^${N}`, () => { auto = k.ask(B, 'So at least one? (3 decimals)', 1 - f(0), api, '1 minus that.', () => api.win(`1 &minus; ${q}<sup>${N}</sup> = <b>${(1 - f(0)).toFixed(3)}</b>. One small sum in place of ${N} big ones.`), .0021); }, .0011); }, 'two');
      }
    } else {
      const [rate, per, h, unit] = k.pick(r, ask === 'exact' ? [[6, 'an hour', 30, 'minutes'], [12, 'an hour', 15, 'minutes'], [8, 'an hour', 15, 'minutes']] : [[24, 'a day', 2, 'hours'], [36, 'a day', 1, 'hours'], [48, 'a day', 1, 'hours']]); m = unit === 'minutes' ? rate * h / 60 : rate * h / 24; f = i => m ** i * Math.exp(-m) / fac(i); top = 8; if (ask === 'exact') K = k.int(r, 1, 3);
      k.el(B, 'p', 'ask', `A shop gets ${rate} orders ${per} on average. What is the chance of ${ask === 'exact' ? `exactly ${K}` : 'at most one'} in ${h === 1 ? 'one hour' : h + ' ' + unit}?`); B.append(pan); pan.hidden = true;
      auto = k.ask(B, 'First scale the average. What is m?', m, api, `${rate} ${per}, and you want ${h} ${h === 1 ? 'hour' : unit}: ${rate} &times; ${h}/${unit === 'minutes' ? 60 : 24}.`, () => { pan.hidden = false; draw(i => ask === 'exact' ? i === K : i < 2);
        if (ask === 'exact') auto = k.ask(B, `P(X = ${K})? (3 decimals)`, f(K), api, `${m}^${K} &times; e^(&minus;${m}) &divide; ${K}!`, () => api.win(`m = ${m}, so the chance is <b>${f(K).toFixed(3)}</b>. The mean and the variance are both m.`), .0011);
        else auto = k.ask(B, 'P(0) + P(1)? (3 decimals)', f(0) + f(1), api, `e^(&minus;${m}) + ${m} &times; e^(&minus;${m})`, () => api.win(`${f(0).toFixed(4)} + ${f(1).toFixed(4)} = <b>${(f(0) + f(1)).toFixed(3)}</b>. "At most one" means none or one.`), .0011); }, .001);
    }
    return () => auto();
  }
});

// ISR pseudocode with gaps
const IS = [
  { q: 'Timer0 interrupts every 5 ms. Toggle an LED every 500 ms.', n: ['How many interrupts make 500 ms?', 100, '500 &divide; 5'], c: `isr():\n  static count = 0\n  if [[TMR0IF]] is 1:\n    [[clear TMR0IF]]\n    [[set TMR0 = TMR0_START]]\n    increment [[count]]\n    if count is [[100]]:\n      [[set count = 0]]\n      toggle LED`, x: ['clear RCIF', 'set TMR0 = 0', '500'], w: 'Test the flag, clear it, reload the timer, count. If you forget to clear the flag, the ISR runs again at once, for ever.' },
  { q: 'A byte can arrive on the serial port at any time. Save it so that the main program can use it.', c: `[[volatile]] global gByte\nglobal gNew = 0\n\nisr():\n  if [[RCIF]] is 1:\n    [[clear RCIF]]\n    set gByte = [[RCREG]]\n    set [[gNew = 1]]\n\nmain():\n  loop forever:\n    if gNew is 1:\n      [[set gNew = 0]]\n      use gByte`, x: ['static', 'TMR0IF', 'wait 5 ms'], w: 'Volatile makes the compiler read the variable from memory every time, because the ISR can change it at any moment. The slow work stays in main.' },
  { q: 'A button interrupt (INTF) turns a pump on. A timer interrupt (TMR1IF) turns it off 2 seconds later. Both use one ISR.', c: `isr():\n  if [[TMR1IF]] is 1:      // check first\n    clear TMR1IF\n    [[turn pump off]]\n    stop Timer1\n  if [[INTF]] is 1:\n    [[clear INTF]]\n    [[turn pump on]]\n    set TMR1 = START\n    [[start Timer1]]`, x: ['wait 2 seconds', 'RCIF', 'clear TMR0IF'], w: 'Check the timer first. Otherwise an old timeout could switch off a pump that was started a moment ago. And never wait inside an ISR.' }
];
Arcade.add({
  id: 'break-in', mod: 'EE302', name: 'Interrupts and ISRs', tag: 'Write ISR and main loop pseudocode', rounds: IS.length,
  idea: `<p>When an enabled interrupt flag is set, the processor suspends the main program, runs the <b>ISR</b>, then resumes main.</p><p>In the ISR: <b>test the flag, clear the flag, do the minimum work</b>. Never wait or loop in an ISR.</p><p>Data shared with main must be <b>global and volatile</b>, so that the compiler reads it from memory every time.</p>`,
  make(n, B, api, r, k) {
    const d = IS[n]; let auto; k.el(B, 'p', 'ask', d.q);
    const code = () => {
      const parts = d.c.split(/\[\[|\]\]/), ans = parts.filter((_, i) => i % 2); let at = 0; k.el(B, 'p', '', 'Tap the piece that goes in the orange gap.'); const pan = k.el(B, 'div', 'pan code'), box = k.el(B, 'div', 'opts two');
      const draw = () => pan.innerHTML = parts.map((s, i) => { if (!(i % 2)) return esc(s); const j = (i - 1) / 2; return `<span class="gap ${j < at ? 'fill' : j === at ? 'now' : ''}">${j < at ? esc(s) : '&nbsp;'}</span>`; }).join('');
      const tap = t => { if (at >= ans.length) return; if (t !== ans[at]) return api.slip(/wait/.test(t) ? 'Never wait inside an ISR. Everything else stops while it runs.' : `Not <code>${esc(t)}</code> here. The order is: test the flag, clear it, reload if it is a timer, then the small job.`); at++; api.hush(); draw(); if (at === ans.length) { box.remove(); api.win(d.w); } };
      k.mix(r, [...new Set([...ans, ...d.x])]).forEach(t => { k.button(box, `<code>${esc(t)}</code>`, () => tap(t), 'opt').style.flex = '0 1 auto'; }); draw(); auto = () => { while (at < ans.length) tap(ans[at]); };
    };
    if (d.n) auto = k.ask(B, ...d.n.slice(0, 2), api, d.n[2], code); else code(); return () => auto();
  }
});

const box = (x, y, w, h, t, sub = [], c = 'var(--bg)') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}" stroke="currentColor" stroke-width="2.500"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="15" font-weight="900" fill="currentColor">${t}</text>${sub.map((s, i) => `<text x="${x + w / 2}" y="${y + 38 + i * 16}" text-anchor="middle" font-size="13" fill="currentColor">${s}</text>`).join('')}`, arr = (d, x, y, t, a = 'middle') => `<path d="${d}" fill="none" stroke="#c2500a" stroke-width="2.500" marker-end="url(#ah3)"/><text x="${x}" y="${y}" text-anchor="${a}" font-size="13" font-weight="700" fill="currentColor">${t}</text>`, defs = '<defs><marker id="ah3" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c2500a"/></marker></defs>', dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="currentColor"/>`;
const SM = [
  { s: ['Idle', 'Busy'], svg: on => `<svg viewBox="0 0 350 190" role="img" aria-label="State diagram">${defs}${box(14, 70, 112, 64, 'Idle', ['entry / x = x + 1'], on === 'Idle' ? '#f0b42955' : undefined)}${box(218, 62, 122, 80, 'Busy', ['exit / x = x &times; 2', 'tick / x = x &minus; 1'], on === 'Busy' ? '#f0b42955' : undefined)}${dot(70, 26)}${arr('M70 32V68', 80, 30, 'x = 0', 'start')}${arr('M110 70C130 34 210 34 236 60', 180, 28, 'go [x &lt; 4] / x = x + 3')}${arr('M230 142C200 176 130 170 100 136', 168, 184, 'done')}</svg>`, e: [['System start', 'Idle', 1, 'x starts at 0. Entering Idle adds 1.'], ['go', 'Busy', 4, '1 is under 4, so the arrow is followed. Idle has no exit action. The arrow adds 3.'], ['tick', 'Busy', 3, 'A reaction inside Busy: x &minus; 1. No exit and no entry.'], ['done', 'Idle', 7, 'Leaving Busy doubles x to 6. Then entering Idle adds 1.'], ['go', 'Idle', 7, 'The guard: is 7 under 4? No, so nothing happens at all.']] },
  { s: ['Off', 'Slow', 'Fast'], svg: on => `<svg viewBox="0 0 350 250" role="img" aria-label="State diagram with states inside states">${defs}${box(6, 96, 104, 62, 'Off', ['entry / x = x &minus; 2'], on === 'Off' ? '#f0b42955' : undefined)}${box(172, 14, 172, 228, 'On', ['entry / x = x + 1', 'exit / x = x + 10'])}${box(212, 88, 96, 36, 'Slow', [], on === 'Slow' ? '#f0b42955' : undefined)}${box(196, 158, 128, 46, 'Fast', ['entry / x = x &times; 2'], on === 'Fast' ? '#f0b42955' : undefined)}${dot(192, 106)}${arr('M198 106H210', 0, 0, '')}${arr('M260 124V156', 266, 144, 'faster', 'start')}<circle cx="196" cy="224" r="11" fill="var(--bg)" stroke="currentColor" stroke-width="2"/><text x="196" y="229" text-anchor="middle" font-size="14" font-weight="900" fill="currentColor">H</text>${dot(56, 50)}${arr('M56 56V94', 66, 54, 'x = 2', 'start')}${arr('M96 96C104 62 130 50 170 50', 120, 44, 'power')}${arr('M172 134H112', 142, 128, 'power')}${arr('M60 158C66 220 120 226 183 225', 100, 240, 'resume')}</svg>`, e: [['System start', 'Off', 0, 'x starts at 2. Entering Off takes away 2.'], ['power', 'Slow', 1, 'Entering On adds 1. Then the black dot leads to Slow.'], ['faster', 'Fast', 2, 'You stay inside On, so only Fast\'s entry runs: 1 &times; 2.'], ['power', 'Off', 10, 'The arrow leaves On. Exit On: 2 + 10 = 12. Enter Off: 12 &minus; 2 = 10.'], ['resume', 'Fast', 22, 'Enter On: 11. H goes back to the last inner state, Fast, and its entry doubles x.'], ['faster', 'Fast', 22, 'Neither Fast nor On has an arrow for this event. Nothing happens.']] }
];
Arcade.add({
  id: 'state-hopper', mod: 'EE308', name: 'State diagrams', tag: 'Trace events, guards and actions', rounds: SM.length,
  idea: `<p>A transition is labelled <b>event [guard] / action</b>. It is taken only if the event happens and the guard is true. Otherwise the event is ignored.</p><p>Order: exit actions from the inner state outwards, the transition action, entry actions from the outer state inwards, then the initial transition.</p><p>H (history) returns to the last active inner state.</p>`,
  make(n, B, api, r, k) {
    const d = SM[n], pan = k.el(B, 'div', 'pan stick'), list = k.el(B, 'div', 'log'), q = k.el(B, 'p', 'ask'), slot = k.el(B, 'div'); let auto, out = ''; pan.innerHTML = d.svg('');
    const next = i => { slot.innerHTML = ''; if (i === d.e.length) { q.textContent = ''; return api.win('In the exam, write a row for each event: event, working, state, x. Show <b>every</b> small change to x, because marks are given for the steps.'); }
      const [ev, st, x, why] = d.e[i], was = i ? d.e[i - 1] : null; q.innerHTML = i ? `Event <b>${ev}</b>. You are in ${was[1]} and x = ${was[2]}. Which state are you in now?` : 'System start. Which state are you in?';
      auto = k.choose(slot, d.s.map(s => ({ t: s, ok: s === st, why })), api, () => { auto = k.ask(slot, 'What is x now?', x, api, why, () => { out += `${ev}: ${st}, x = ${x}\n`; list.textContent = out; pan.innerHTML = d.svg(st); next(i + 1); }); }, 'two'); };
    next(0); return () => auto();
  }
});

Arcade.add({
  id: 'stack-it', mod: 'CS422', name: 'URDF', tag: 'Links, joints, origins and joint types', rounds: 3,
  idea: `<p>A URDF file describes rigid <b>links</b> connected by <b>joints</b>. Read the joints first: parent, child. That gives the tree.</p><p>A joint's <code>origin</code> is the child frame measured from the parent frame, so offsets add along the chain.</p><p><b>fixed</b>: no motion. <b>revolute</b>: rotates between limits. <b>continuous</b>: rotates without limits. <b>prismatic</b>: slides.</p>`,
  make(n, B, api, r, k) {
    const a = k.int(r, 2, 5) / 10, b = k.int(r, 1, 4) / 10, u = k.int(r, 3, 6) / 10, pos = k.int(r, 1, 2) / 10, set = [['base', 'mast', 'camera'], ['trolley', 'lift', 'tray'], ['stand', 'post', 'lamp']][n], ty = [['prismatic', 'continuous'], ['prismatic', 'revolute'], ['prismatic', 'fixed']][n], [A, M, C] = set;
    const J = [`<joint name="j1" type="${ty[0]}">\n  <parent link="${A}"/>\n  <child link="${M}"/>\n  <origin xyz="0 0 ${a}"/>\n  <axis xyz="0 0 1"/>\n  <limit lower="0" upper="${u}" .../>\n</joint>`, `<joint name="j2" type="${ty[1]}">\n  <parent link="${M}"/>\n  <child link="${C}"/>\n  <origin xyz="0 0 ${b}"/>${ty[1] === 'fixed' ? '' : '\n  <axis xyz="0 0 1"/>'}${ty[1] === 'revolute' ? '\n  <limit lower="-1.57" upper="1.57" .../>' : ''}\n</joint>`];
    if (n) J.reverse(); k.el(B, 'div', 'pan code', esc(J.join('\n'))); k.el(B, 'p', 'ask', 'Which chain does this make, from the bottom up?'); const pan = document.createElement('div'); pan.className = 'pan'; let auto;
    const draw = p => { const S = 130, y0 = 168, y1 = y0 - (a + p) * S, y2 = y1 - b * S; pan.innerHTML = `<svg viewBox="0 0 340 186" role="img" aria-label="Side view of the robot"><path d="M60 ${y0 + 8}H280" stroke="currentColor" stroke-width="2"/><rect x="130" y="${y0 - 8}" width="80" height="16" rx="4" fill="#7a2fa0"/><rect x="164" y="${y1}" width="12" height="${y0 - 8 - y1}" fill="currentColor" opacity=".3"/><rect x="156" y="${y2}" width="28" height="${y1 - y2}" rx="4" fill="#c2700a"/><rect x="142" y="${y2 - 16}" width="56" height="16" rx="5" fill="#c8372d"/><g font-size="14" font-weight="700" fill="currentColor"><text x="222" y="${y0 + 3}">${A}</text><text x="222" y="${y1 - 4}">${M}</text><text x="222" y="${y2 - 6}">${C}</text></g><text x="120" y="${y1 + 4}" text-anchor="end" font-size="13" fill="currentColor">${a}${p ? ' + ' + p : ''} m up</text></svg>`; };
    auto = k.choose(B, k.mix(r, [{ t: `${A}, ${M}, ${C}`, ok: 1 }, { t: `${M}, ${A}, ${C}`, why: 'Read parent and child in each joint. The order in the file does not matter.' }, { t: `${C}, ${M}, ${A}`, why: 'The parent comes first. That is upside down.' }]), api, () => { B.append(pan); draw(0); k.el(B, 'p', 'ask', `How does the ${M} move?`);
      const T = { prismatic: 'Slides, with limits', continuous: 'Turns for ever', revolute: 'Turns, with limits', fixed: 'Does not move' };
      auto = k.choose(B, Object.keys(T).map(t => ({ t: T[t], ok: t === ty[0], why: `Its joint type is ${ty[0]}.` })), api, () => { k.el(B, 'p', 'ask', `And the ${C}, on its own joint?`);
        auto = k.choose(B, Object.keys(T).map(t => ({ t: T[t], ok: t === ty[1], why: `Its joint type is ${ty[1]}.` })), api, () => { auto = k.ask(B, `j1 is set to ${pos}. How high is the ${C} frame above the ${A} frame, in m?`, a + pos + b, api, `Joint 1 origin + slide + joint 2 origin: ${a} + ${pos} + ${b}`, () => { draw(pos); api.win(`${a} + ${pos} + ${b} = <b>${plain(a + pos + b)} m</b>. At its upper limit it would be ${plain(a + u + b)} m. ${ty[1] === 'fixed' ? '' : 'Turning about the vertical does not change the height.'}`); }, .001); }, 'two'); }, 'two'); });
    return () => auto();
  }
});

Arcade.add({
  id: 'spin-then-move', mod: 'CS422', name: 'Homogeneous transforms', tag: 'Rotation, translation and matrix order', rounds: 4,
  idea: `<p>Write the point as (x, y, z, 1). A 4&times;4 matrix can rotate it (R) and translate it (T).</p><p>The matrix nearest the point acts first. <b>T R p</b> rotates, then translates. <b>R T p</b> translates, then rotates.</p><p>Rotation about Z: x&prime; = x cos &theta; &minus; y sin &theta;, y&prime; = x sin &theta; + y cos &theta;. For 90&deg;, (x, y) becomes (&minus;y, x).</p>`,
  make(n, B, api, r, k) {
    const TR = n % 2 === 0, th = [90, 90, 180, -90][n]; let p, t, f; const rot = q => th === 90 ? [-q[1], q[0]] : th === 180 ? [-q[0], -q[1]] : [q[1], -q[0]], add = (q, s) => [q[0] + s[0], q[1] + s[1]];
    do { p = [k.int(r, 1, 3), k.int(r, 0, 2)]; t = [k.int(r, -2, 3), k.int(r, 1, 3)]; f = TR ? add(rot(p), t) : rot(add(p, t)); } while (Math.max(...f.map(Math.abs)) > 5 || f.join() === (TR ? rot(add(p, t)) : add(rot(p), t)).join()); f = f.map(x => x + 0);
    const mid = (TR ? rot(p) : add(p, t)).map(x => x + 0), pt = q => `(${q.join(', ')})`; k.el(B, 'p', 'ask', `p = ${pt(p)}. R turns ${th}&deg; about Z. T moves by ${pt(t)}. Find <b>${TR ? 'T R p' : 'R T p'}</b>.`);
    const pan = k.el(B, 'div', 'pan'), draw = ps => { const S = 17, X = q => 170 + q[0] * S, Y = q => 100 - q[1] * S; let s = ''; for (let i = -9; i <= 9; i++) s += `<path d="M${170 + i * S} 4V196" stroke="currentColor" opacity="${i ? .1 : .5}"/>`; for (let i = -5; i <= 5; i++) s += `<path d="M8 ${100 - i * S}H332" stroke="currentColor" opacity="${i ? .1 : .5}"/>`; ps.forEach((q, i) => { if (i) s += `<path d="M${X(ps[i - 1])} ${Y(ps[i - 1])}L${X(q)} ${Y(q)}" stroke="#c2500a" stroke-width="3" stroke-dasharray="6 4"/>`; }); ps.forEach((q, i) => s += `<circle cx="${X(q)}" cy="${Y(q)}" r="10" fill="${['#7a2fa0', '#c2700a', '#c8372d'][i]}"/><text x="${X(q)}" y="${Y(q) + 5}" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${['p', '1', '2'][i]}</text>`); pan.innerHTML = `<svg viewBox="0 0 340 200" role="img" aria-label="Grid with points ${ps.map(pt).join(', ')}">${s}</svg>`; }; draw([p]);
    let auto = k.choose(B, [{ t: 'Rotate first, then translate', ok: TR, why: 'Look at which letter is next to p. That one acts first.' }, { t: 'Translate first, then rotate', ok: !TR, why: 'Look at which letter is next to p. That one acts first.' }], api, () => {
      const one = (label, q, hint, then) => { auto = k.ask(B, `${label}: x?`, q[0], api, hint, () => { auto = k.ask(B, `${label}: y?`, q[1], api, hint, then); }); }, rh = q => `${pt(q)} turned ${th}&deg;: ${th === 90 ? '(x, y) becomes (&minus;y, x)' : th === 180 ? 'both signs flip' : '(x, y) becomes (y, &minus;x)'}.`, mh = q => `${pt(q)} plus ${pt(t)}.`;
      one(TR ? 'After the turn' : 'After the move', mid, TR ? rh(p) : mh(p), () => { draw([p, mid]); one('Final point', f, TR ? mh(mid) : rh(mid), () => { draw([p, mid, f]); const o = (TR ? rot(add(p, t)) : add(rot(p), t)).map(x => x + 0); api.win(`<b>${pt(f)}</b>. The other order, ${TR ? 'R T p' : 'T R p'}, would land on ${pt(o)}.`); }); });
    });
    return () => auto();
  }
});

Arcade.add({
  id: 'turn-it-up', mod: 'CS422', name: 'Closed-loop control', tag: 'Gain, disturbance and final value', rounds: 4,
  idea: `<p>v = <b>GP/(1+GPH) &times; r + 1/(1+GPH) &times; d</b></p><p>G is the controller gain, P the plant, H the sensor, r the reference and d a disturbance at the output.</p><p>As G increases, the output approaches r/H and the effect of the disturbance falls. With delay in the loop, too much gain causes oscillation.</p>`,
  make(n, B, api, r, k) {
    let auto; if (n === 3) {
      const m = k.pick(r, [.2, .5, .8]), D = k.int(r, 2, 6), H = k.pick(r, [20, 25, 40, 50]), K = k.pick(r, [2, 4, 5]), A = k.pick(r, [1.5, 2, 3]), x = K * A / H;
      k.el(B, 'p', 'ask', `A valve obeys ${m}x&#776; + ${D}x&#775; + ${H}x = ${K}i. The current steps from 0 to ${A} A. Where does it settle?`);
      const N = 200, T = 14 * m / D, dt = T / 4000; let X = 0, v = 0, d = ''; for (let i = 0; i <= 4000; i++) { v += (K * A - D * v - H * X) / m * dt; X += v * dt; if (i % 20 === 0) d += `${i ? 'L' : 'M'}${(10 + i / 4000 * 320).toFixed(1)} ${(130 - X / x * 58).toFixed(1)}`; }
      auto = k.choose(B, k.mix(r, [{ t: `X/I = ${K} / (${m}s&sup2; + ${D}s + ${H})`, ok: 1 }, { t: `X/I = (${m}s&sup2; + ${D}s + ${H}) / ${K}`, why: 'That is input over output. Output goes on top.' }, { t: `X/I = ${K} / (${m}s + ${D}s&sup2; + ${H})`, why: 'Two dots means s&sup2;, one dot means s.' }]).map(o => ({ ...o })), api, () => {
        auto = k.ask(B, `Step input is ${A}/s. Multiply by s and put s = 0. Settles at? (3 decimals)`, x, api, `${K} &times; ${A} &divide; ${H}. Only the ${H} is left on the bottom when s = 0.`, () => { k.el(B, 'div', 'pan', `<svg viewBox="0 0 340 144" role="img" aria-label="Step response"><path d="M10 72H330" stroke="#c8372d" stroke-dasharray="6 5" stroke-width="2"/><path d="M10 130H330" stroke="currentColor" opacity=".4"/><path d="${d}" fill="none" stroke="#7a2fa0" stroke-width="3"/></svg>`); api.win(`<b>${x.toFixed(3)} m</b>. Quick check: once it stops, the dots are zero, so ${H}x = ${K} &times; ${A}. ${D * D < 4 * m * H ? `D&sup2; = ${D * D} is less than 4mH = ${plain(4 * m * H)}, so it overshoots and rings first.` : 'D&sup2; is at least 4mH, so it settles without ringing.'}`); }, .0011); });
      return () => auto();
    }
    const P = k.pick(r, [2, 4, 5]), R = 10, d = -k.int(r, 2, 4), H = n === 2 ? .8 : 1, G = [2, 50, 100][n], v = g => (g * P * R + d) / (1 + g * P * H); let g = 1;
    k.el(B, 'p', 'ask', `The reference speed is r = ${R}. P = ${P}, H = ${H}, and a load disturbance d = ${d}. ${n === 2 ? 'The sensor reads low.' : ''}`); const pan = k.el(B, 'div', 'pan');
    const draw = () => { const y = q => 124 - q * 8; pan.innerHTML = `<svg viewBox="0 0 340 140" role="img" aria-label="Output ${v(g).toFixed(2)}, wanted 10"><path d="M20 ${y(R)}H320" stroke="#c8372d" stroke-width="2.500" stroke-dasharray="7 5"/><rect x="130" y="${y(v(g))}" width="80" height="${v(g) * 8}" rx="6" fill="#7a2fa0"/><path d="M20 124H320" stroke="currentColor" stroke-width="2"/><text x="24" y="${y(R) - 6}" font-size="14" font-weight="700" fill="currentColor">r = 10</text><text x="222" y="${Math.min(118, y(v(g)) + 24)}" font-size="16" font-weight="900" fill="currentColor">${v(g).toFixed(2)}</text></svg>`; };
    const vals = [1, 2, 5, 10, 20, 50, 100].filter(q => q !== G), bx = k.el(B, 'div', 'opts two'); k.el(bx, 'span', '', 'Change G:').style.cssText = 'align-self:center;font-weight:700'; vals.forEach(q => { k.button(bx, q, () => { g = q; draw(); }, 'opt').style.flex = '0 1 auto'; }); draw();
    auto = k.ask(B, `Now work out the output for G = ${G}. (2 decimals)`, v(G), api, `GP = ${G * P}, and 1 + GPH = ${plain(1 + G * P * H)}. So (${G * P} &times; ${R} + ${d}) &divide; ${plain(1 + G * P * H)}. Watch the sign of d.`, () => { g = G; draw();
      if (n === 2) { k.el(B, 'p', 'ask', 'Huge gain, but it is well over 10. Why?'); auto = k.choose(B, k.mix(r, [{ t: 'The loop trusts the sensor, and the sensor is wrong', ok: 1 }, { t: 'The gain is still too small', why: 'More gain only takes it closer to r/H, which is 12.5.' }, { t: 'The load is too heavy', why: 'High gain has nearly wiped out the load.' }]), api, () => api.win('With high gain v heads for r/H = 10 &divide; 0.8 = <b>12.5</b>. Feedback corrects for the plant and the disturbance, but not for an error in the sensor.')); }
      else api.win(`v = <b>${v(G).toFixed(2)}</b>, an error of ${(R - v(G)).toFixed(2)}. ${n ? 'High gain nearly removes the load. The price: any delay or noise can make it hunt back and forth.' : 'Low gain leaves a big error. Try G = 50 next.'}`); }, .011);
    return () => auto();
  }
});

// A few random rounds from all the games. Not listed under a module.
Arcade.add({
  id: 'quick-mix', mod: 'mix', name: 'Mixed practice', tag: '', rounds: 6, idea: `<p>Six rounds from all four modules, weighted towards topics that carry more marks, the nearest exam, and what you missed before.</p>`
});
}
