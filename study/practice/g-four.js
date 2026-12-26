{
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Flow graphs. v: node -> [x,y]; e: [from,to,label]; run: nodes visited by the input
const F = [
  { c: '1 int fee(int age) {\n2   int f = 10;\n3   if (age < 18)\n4     f = 5;\n5   return f;\n6 }', i: 'age = 20', v: { 2: [60, 26], 3: [60, 82], 4: [150, 120], 5: [60, 176] }, e: [[2, 3], [3, 4, 'T'], [3, 5, 'F'], [4, 5]], run: [2, 3, 5], d: [3] },
  { c: '1 int price(int n, bool card) {\n2   int p = n * 4;\n3   if (n > 10)\n4     p = p - 5;\n5   if (card)\n6     p = p - 1;\n7   else\n8     p = p + 1;\n9   return p;\n10 }', i: 'n = 12, card = false', v: { 2: [100, 24], 3: [100, 74], 4: [190, 104], 5: [100, 136], 6: [50, 192], 8: [150, 192], 9: [100, 244] }, e: [[2, 3], [3, 4, 'T'], [3, 5, 'F'], [4, 5], [5, 6, 'T'], [5, 8, 'F'], [6, 9], [8, 9]], run: [2, 3, 4, 5, 8, 9], d: [3, 5] },
  { c: '1 int count(int v[], int n) {\n2   int c = 0;\n3   for (int i = 0; i < n; i++)\n4     if (v[i] < 0)\n5       c++;\n6   return c;\n7 }', i: 'v = {3, -1}, n = 2', note: '3a is i = 0 and runs with line 2. 3b is i < n. 3c is i++.', v: { '2,3a': [60, 26], '3b': [60, 86], 4: [150, 86], 5: [240, 130], '3c': [150, 180], 6: [60, 230] }, e: [['2,3a', '3b'], ['3b', 4, 'T'], ['3b', 6, 'F'], [4, 5, 'T'], [4, '3c', 'F'], [5, '3c'], ['3c', '3b']], run: ['2,3a', '3b', 4, '3c', '3b', 4, 5, '3c', '3b', 6], d: ['3b', 4] },
  { c: '1 int find(int v[], int n, int x) {\n2   int i = 0;\n3   while (i < n) {\n4     if (v[i] == x)\n5       return i;\n6     i++;\n7   }\n8   return -1;\n9 }', i: 'v = {7, 2}, n = 2, x = 2', note: 'Line 9 is the one exit. Both returns go to it.', v: { 2: [60, 24], 3: [60, 84], 4: [160, 84], 6: [120, 146], 5: [250, 146], 8: [60, 196], 9: [160, 236] }, e: [[2, 3], [3, 4, 'T'], [3, 8, 'F'], [4, 5, 'T'], [4, 6, 'F'], [6, 3], [5, 9], [8, 9]], run: [2, 3, 4, 6, 3, 4, 5, 9], d: [3, 4] }
];
Arcade.flowTest = F.map(g => ({ M: g.e.length - Object.keys(g.v).length + 2, d: g.d.length + 1, ok: g.run.every((x, i) => !i || g.e.some(e => e[0] == g.run[i - 1] && e[1] == x)) }));
Arcade.add({
  id: 'trace-the-tracks', mod: 'EE308', name: 'Flow graphs and coverage', tag: 'Independent paths and decision coverage', rounds: F.length,
  idea: `<p>Each node is a statement and each edge shows what can run next. A decision has two edges out, T and F.</p><p>A <code>for</code> line is three nodes: initialise, test, increment. The increment goes back to the test.</p><p>Independent paths = edges &minus; nodes + 2 = decisions + 1.</p><p>Decision coverage = (decisions seen true + seen false) &divide; (2 &times; decisions).</p>`,
  make(n, B, api, r, k) {
    const g = F[n]; k.el(B, 'div', 'pan code', esc(g.c)); if (g.note) k.el(B, 'p', '', esc(g.note)); k.el(B, 'p', 'ask', `Run it with <code>${esc(g.i)}</code>. Tap the nodes in the order they run.`);
    const pan = k.el(B, 'div', 'pan'), log = k.el(B, 'p', 'mono', ''); let at = 0, auto;
    const draw = () => {
      let s = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>'; const used = new Set(); for (let i = 1; i < at; i++) used.add(g.run[i - 1] + '>' + g.run[i]);
      g.e.forEach(([a, b, t]) => { const [x1, y1] = g.v[a], [x2, y2] = g.v[b], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, u = used.has(a + '>' + b); s += `<path d="M${x1 + ux * 19} ${y1 + uy * 19}L${x2 - ux * 21} ${y2 - uy * 21}" stroke="${u ? '#c2500a' : 'currentColor'}" stroke-width="${u ? 5 : 2}" marker-end="url(#ah)"/>`; if (t) s += `<text x="${x1 + ux * 32 - uy * 11}" y="${y1 + uy * 32 + ux * 11 + 5}" text-anchor="middle" font-size="15" font-weight="900" fill="currentColor">${t}</text>`; });
      Object.entries(g.v).forEach(([id, [x, y]]) => { const seen = g.run.slice(0, at).some(q => q == id), now = at && g.run[at - 1] == id; s += `<g data-v="${id}" role="button" tabindex="0" aria-label="Line ${id}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="18" fill="${now ? '#c2500a' : seen ? '#f0b429' : 'var(--bg)'}" stroke="currentColor" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="${id.length > 2 ? 12 : 15}" font-weight="900" fill="${seen ? '#1b2733' : 'currentColor'}">${id}</text></g>`; });
      const H = Math.max(...Object.values(g.v).map(p => p[1])) + 26; pan.innerHTML = `<svg viewBox="0 0 290 ${H}" style="max-width:420px;margin:auto">${s}</svg>`; log.textContent = g.run.slice(0, at).join(' - ');
    };
    const tap = id => {
      if (at >= g.run.length) return; if (id != g.run[at]) { const last = g.run[at - 1]; return api.slip(!at ? 'Start at the top.' : !g.e.some(e => e[0] == last && e[1] == id) ? `There is no arrow from ${last} to ${id}.` : `Work out the test on line ${last} with the values you have now. Is it true or false?`); }
      at++; api.hush(); draw(); if (at === g.run.length) after();
    };
    pan.onclick = e => { const t = e.target.closest('[data-v]'); if (t) tap(t.dataset.v); }; pan.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { const t = e.target.closest('[data-v]'); if (t) { e.preventDefault(); tap(t.dataset.v); } } };
    const N = Object.keys(g.v).length, E = g.e.length, M = E - N + 2;
    const after = () => { auto = k.ask(B, 'How many independent paths does the graph have?', M, api, `Count ${E} edges and ${N} nodes: ${E} &minus; ${N} + 2.`, () => {
      const saw = new Set(); g.run.forEach((x, i) => { if (g.d.some(d => d == x)) saw.add(x + (g.e.find(e => e[0] == x && e[1] == g.run[i + 1])[2])); }); const pc = saw.size / (2 * g.d.length) * 100, say = [...saw].map(x => `${x.slice(0, -1)} ${x.slice(-1) === 'T' ? 'true' : 'false'}`).join(', ');
      auto = k.ask(B, 'What decision coverage does this one run give, in %?', pc, api, `${g.d.length} decision${g.d.length > 1 ? 's' : ''}, so ${2 * g.d.length} outcomes to see. This run saw: ${say}.`, () => api.win(`<b>${M} paths, ${pc}% coverage.</b> Seen: ${say}. ${pc < 100 ? 'A second test must cover the rest.' : 'One loop with both kinds of value can cover everything.'}`));
    }); };
    draw(); auto = () => { while (at < g.run.length) tap(g.run[at]); }; return () => auto();
  }
});

// Use cases: each step lists the good line first, then bad ones with the reason
const U = [
  { s: 'A cinema kiosk sells tickets. The customer picks a film and seats and pays by card. A payment company approves the card. The kiosk prints the tickets.', act: [['Customer, with the payment company helping', 1], ['Customer and printer', 'The printer is part of the kiosk. Actors are outside the system.'], ['Kiosk and customer', 'The kiosk is the system itself.']], st: [
    ['The customer chooses a film and time.', ['The kiosk shows a welcome screen.', 'The primary actor starts a use case.'], ['The customer presses the blue button.', 'Say what the actor wants, not which button they press.']],
    ['The system shows the free seats and the price.', ['The customer looks at the seats.', 'The customer has just acted. Now it is the system\'s turn.'], ['The kiosk is out of order.', 'That is an extension. The main scenario is the day when all goes well.']],
    ['The customer chooses seats and gives their card details.', ['The system saves the seats to a MySQL table.', 'Leave out how it is built. And it is the customer\'s turn.'], ['The customer drags the yellow seat icon.', 'That describes the screen, not the goal.']],
    ['The system asks the payment company to approve the payment.', ['The system approves the payment.', 'The story says a payment company does that. Name the secondary actor.'], ['The customer waits.', 'Nothing happens in that step.']],
    ['The payment company approves the payment.', ['The system prints the tickets.', 'Not yet. The secondary actor must reply first.'], ['The card is refused.', 'That is an extension of this step.']],
    ['The system books the seats and prints the tickets.', ['The system closes the database connection.', 'Finish with the actor\'s goal reached, in their words.'], ['The customer goes to see the film.', 'That is outside the system.']]], x: ['There are no seats left for that film', 2, 'the system says so and the customer picks another film. A refused card is different: your lecturer puts it at the step where the customer pays, for example 3a, and the step where the company replies is also fair. Pick one and be consistent'] },
  { s: 'A clinic app lets patients book appointments. The patient identifies themselves and says which doctor they want. The app shows free times. A text service sends a reminder message.', act: [['Patient, with the text service helping', 1], ['Patient and doctor', 'The doctor does not use the app in this story.'], ['Patient and screen', 'The screen is part of the system.']], st: [
    ['The patient identifies themselves and chooses a doctor.', ['The system connects to the server.', 'The primary actor starts, and this is about how it is built.'], ['The patient types into the white box.', 'Say the intention, not the screen.']],
    ['The system shows the free times for that doctor.', ['The patient thinks about a time.', 'It is the system\'s turn, and thinking is not a step.'], ['There are no free times.', 'That is extension 2a.']],
    ['The patient chooses a time and confirms it.', ['The system stores the time.', 'Two system steps in a row. The patient has not chosen yet.'], ['The patient chooses a time. The patient confirms it.', 'Two steps in a row from the same side. Join them.']],
    ['The system records the appointment, asks the text service to send a reminder, and shows the details.', ['The system calls sendSms().', 'No code in a use case.'], ['The patient goes to the clinic.', 'The goal of this use case is a booked appointment.']]], x: ['The patient does not want any of the times', 3, 'they pick another doctor or cancel'] }
];
Arcade.add({
  id: 'case-file', mod: 'EE308', name: 'Use cases', tag: 'Actors, main scenario and extensions', rounds: U.length,
  idea: `<p>A use case has a name, a primary actor, a <b>main success scenario</b> and <b>extensions</b>.</p><p>The primary actor starts. Steps alternate between actor and system, and say what is wanted, not how the screen works. Name any supporting actor.</p><p>Extensions cover what can go wrong. Number them by the step they replace: 4a, 4b.</p>`,
  make(n, B, api, r, k) {
    const u = U[n]; k.el(B, 'div', 'pan', `<p style="margin:8px">${u.s}</p>`); k.el(B, 'p', 'ask', 'Who are the actors?'); let auto;
    auto = k.choose(B, k.mix(r, u.act.map(([t, o]) => ({ t, ok: o === 1, why: o }))), api, () => {
      const list = k.el(B, 'div', 'pan', '<ol style="margin:6px 0;padding-left:30px"></ol>').firstChild, q = k.el(B, 'p', 'ask'), slot = k.el(B, 'div');
      const next = i => {
        slot.innerHTML = ''; if (i === u.st.length) {
          q.textContent = `${u.x[0]}. Which step does this extension belong to?`;
          auto = k.choose(slot, u.st.map((_, j) => ({ t: `${j + 1}a`, ok: j + 1 === u.x[1], why: `Step ${j + 1} is "${u.st[j][0]}" Which step happens differently when this goes wrong?` })), api, () => api.win(`<b>${u.x[1]}a. ${u.x[0]}:</b> ${u.x[2]}. In the exam, go down your steps and ask of each one: missing, invalid, refused, too late, cancelled?`), 'two'); return;
        }
        q.textContent = `What is step ${i + 1}?`; const [g, ...bad] = u.st[i];
        auto = k.choose(slot, k.mix(r, [{ t: g, ok: 1 }, ...bad.map(([t, why]) => ({ t, why }))]), api, () => { k.el(list, 'li', '', g); next(i + 1); });
      }; next(0);
    });
    return () => auto();
  }
});

const D = { App: [170, 24], Orders: [90, 84], Users: [250, 84], Stock: [50, 150], Prices: [140, 150], Store: [250, 150] }, DE = [['App', 'Orders'], ['App', 'Users'], ['Orders', 'Stock'], ['Orders', 'Prices'], ['Users', 'Store']];
const ST = [['Top-down, first step. Only App is real.', ['App']], ['Top-down, second step. App, Orders and Users are real.', ['App', 'Orders', 'Users']], ['Bottom-up, first step. Only Stock is real.', ['Stock']], ['Bottom-up, later. Orders, Stock and Prices are real.', ['Orders', 'Stock', 'Prices']], ['Testing Users alone.', ['Users']]];
const need = real => { const o = {}; DE.forEach(([a, b]) => { if (real.includes(a) && !real.includes(b)) o[b] = 'stub'; if (real.includes(b) && !real.includes(a)) o[a] = 'driver'; }); return o; };
Arcade.add({
  id: 'stunt-doubles', mod: 'EE308', name: 'Integration testing: stubs and drivers', tag: 'Top-down and bottom-up steps', rounds: ST.length,
  idea: `<p>Modules are combined and tested in steps, so some of the modules a test needs do not exist yet.</p><p>A <b>stub</b> replaces a module that yours calls, and returns fixed values. A <b>driver</b> replaces a module that calls yours, and makes the calls.</p><p>Top-down integration needs stubs. Bottom-up needs drivers. Only modules directly connected to a real one need replacing.</p>`,
  make(n, B, api, r, k) {
    const [t, real] = ST[n], want = need(real), v = {}; k.el(B, 'p', 'ask', t + ' Tap each missing module to make it a stub or a driver.'); k.el(B, 'p', '', 'Arrows point to the module being called. Leave a module empty if this step does not need it.'); const pan = k.el(B, 'div', 'pan');
    const draw = () => { pan.innerHTML = `<svg viewBox="0 0 320 180">${DE.map(([a, b]) => { const [x1, y1] = D[a], [x2, y2] = D[b]; return `<path d="M${x1} ${y1 + 17}L${x2} ${y2 - 19}" stroke="currentColor" stroke-width="2.500" marker-end="url(#ah2)"/>`; }).join('')}<defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>${Object.entries(D).map(([id, [x, y]]) => { const R = real.includes(id), c = R ? '#2456c9' : v[id] === 'stub' ? '#c2500a' : v[id] === 'driver' ? '#1a8a63' : 'var(--bg)', ink = c === 'var(--bg)' ? 'currentColor' : '#fff'; return `<g data-v="${id}" ${R ? '' : 'role="button" tabindex="0" style="cursor:pointer"'} aria-label="${id}, ${R ? 'real' : v[id] || 'empty'}"><rect x="${x - 40}" y="${y - 18}" width="80" height="36" rx="8" fill="${c}" stroke="currentColor" stroke-width="2" ${R || v[id] ? '' : 'stroke-dasharray="5 4"'}/><text x="${x}" y="${y + (R || v[id] ? -2 : 5)}" text-anchor="middle" font-size="14" font-weight="900" fill="${ink}">${id}</text>${R || v[id] ? `<text x="${x}" y="${y + 12}" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}">${R ? 'real' : v[id]}</text>` : ''}</g>`; }).join('')}</svg>`; };
    const tap = e => { const g = e.target.closest('[data-v]'); if (!g || real.includes(g.dataset.v) || !b.isConnected) return; const id = g.dataset.v; v[id] = { undefined: 'stub', stub: 'driver', driver: undefined }[v[id]]; api.hush(); draw(); };
    pan.onclick = tap; pan.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } };
    const b = k.button(B, 'Run the test', () => {
      const bad = Object.keys(D).find(id => !real.includes(id) && v[id] !== want[id]); if (bad) return api.slip(!want[bad] ? `${bad} is not joined to any real part, so this test does not need it.` : want[bad] === 'stub' ? `A real part calls ${bad}, so it sits below. It needs something that gives simple answers.` : `${bad} is the one that calls the real part. Something has to make those calls.`);
      b.remove(); const s = Object.entries(want), a = s.filter(x => x[1] === 'stub').map(x => x[0]), c = s.filter(x => x[1] === 'driver').map(x => x[0]);
      api.win(`Write it like this: "Test real ${real.join(' + ')}${a.length ? ` with stubs for ${a.join(', ').replace(/, ([^,]*)$/, ' and $1')}` : ''}${c.length ? ` ${a.length ? 'and' : 'with'} a driver in place of ${c.join(' and ')}` : ''}." ${a.length && c.length ? 'Stubs and drivers at once is also what the sandwich method uses.' : a.length ? 'Only stubs: that is top-down.' : 'Only drivers: that is bottom-up.'}`);
    });
    draw(); return () => { Object.keys(D).forEach(id => { if (!real.includes(id)) v[id] = want[id]; }); draw(); b.click(); };
  }
});

const sim = (P, I, Dd) => { let x = 0, v = 0, s = 0; const o = [0], dt = .002; for (let i = 1; i <= 3000; i++) { const e = 1 - x; s += e * dt; const u = P * e + I * s - Dd * v; v += (u - 5 - 2 * v) * dt; x += v * dt; if (Math.abs(x) > 50) x = 50 * Math.sign(x); if (i % 15 === 0) o.push(x); } const tail = o.slice(-40), mean = tail.reduce((a, b) => a + b) / tail.length; return { o, err: 1 - mean, over: Math.max(0, Math.max(...o) - Math.max(mean, .01)), sway: Math.max(...tail) - Math.min(...tail) }; };
const PR = [
  { q: 'The joint holds a constant load. With a low P gain there is a large steady-state error. Bring it under 0.1, using P only.', ask: 0, use: [1, 0, 0], ok: s => Math.abs(s.err) < .1, bad: 'The steady-state error is still too large. P gives an output only when there is an error, so a small gain needs a big error to hold the weight.', a: [60, 0, 0], w: 'A higher P gain reduces the steady-state error, but the response oscillates. P alone never removes the error, because zero error gives zero output.' },
  { q: 'Reduce the oscillation. Overshoot must be under 0.1, with the steady-state error still under 0.1.', ask: ['Which term reduces overshoot and oscillation?', [['Add D', 1], ['Add more P', 'A higher P gain increases the oscillation.'], ['Add I', 'I accumulates over time and tends to add overshoot.']]], use: [1, 0, 1], start: [60, 0, 0], ok: s => Math.abs(s.err) < .1 && s.over < .1, bad: 'D opposes fast changes. Raise D to reduce the oscillation, and keep P high enough for the load.', a: [60, 0, 12], w: 'D reacts to how fast the error is changing, so it adds damping. The small steady-state error is still there.' },
  { q: 'Remove the steady-state error. It must be under 0.01, with overshoot under 0.15.', ask: ['A steady-state error remains. Which term removes it?', [['Add I', 1], ['Add D', 'A steady error is not changing, so D does nothing.'], ['Add more P', 'P shrinks the error but never removes it.']]], use: [1, 1, 1], start: [60, 0, 12], ok: s => Math.abs(s.err) < .01 && s.sway < .02 && s.over < .15, bad: 'I keeps adding up the error until it is gone. Too little is slow. Too much oscillates.', a: [80, 70, 14], w: 'I accumulates until its output holds the load with zero error. P sets the speed of response, I removes the steady-state error, D adds damping.' }
];
Arcade.pidTest = () => PR.map(p => { const s = sim(...p.a); return [p.ok(s), +s.err.toFixed(4), +s.over.toFixed(3), p.start ? p.ok(sim(...p.start)) : p.ok(sim(20, 0, 0))]; });
Arcade.add({
  id: 'steady-arm', free: true, mod: 'CS422', name: 'PID control', tag: 'Tune P, I and D on a step response', rounds: PR.length,
  idea: `<p>A robot joint must move to a set point and hold a load there. The error e is the set point minus the measured position.</p><p><b>P</b> acts on the present error. With a constant load it leaves a steady-state error.<br><b>I</b> acts on the accumulated error, so it removes the steady-state error.<br><b>D</b> acts on the rate of change of the error, so it reduces overshoot and oscillation.</p>`,
  make(n, B, api, r, k) {
    const p = PR[n]; k.el(B, 'p', 'ask', p.q); let auto; const body = () => {
      const pan = k.el(B, 'div', 'pan stick'), info = k.el(B, 'p', 'mono'); let s = null; const val = [0, 1, 2].map(i => (p.start || [20, 0, 0])[i]);
      const draw = () => { const q = sim(...val), X = i => 6 + i * 1.74, Y = v => 160 - Math.max(-.3, Math.min(2.1, v)) * 72 - 8; pan.innerHTML = `<svg viewBox="0 0 360 178" role="img" aria-label="Arm height over 6 seconds"><path d="M0 ${Y(1)}H360" stroke="#c8372d" stroke-width="2" stroke-dasharray="7 5"/><path d="M0 ${Y(0)}H360" stroke="currentColor" opacity=".3"/><path d="${q.o.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('')}" stroke="#7a2fa0" stroke-width="3.500" fill="none"/><text x="356" y="${Y(1) - 6}" text-anchor="end" font-size="13" fill="currentColor">target</text><text x="356" y="174" text-anchor="end" font-size="13" fill="currentColor">6 s</text></svg>`; info.textContent = `steady error ${Math.abs(q.err).toFixed(3)}, overshoot ${q.over.toFixed(2)}`; return q; };
      s = ['P gain', 'I gain', 'D gain'].map((t, i) => p.use[i] ? k.stepper(B, t, val[i], 0, [120, 160, 30][i], [10, 10, 2][i], v => { val[i] = v; draw(); }) : null); draw();
      const b = k.button(B, 'Use this', () => { if (!p.ok(sim(...val))) return api.slip(p.bad); b.remove(); s.forEach(x => x && x.box.querySelectorAll('button').forEach(q => q.disabled = true)); api.win(p.w); }); auto = () => { s.forEach((x, i) => x && x.set(p.a[i])); b.click(); };
    };
    if (p.ask) { k.el(B, 'p', '', p.ask[0]); auto = k.choose(B, k.mix(r, p.ask[1].map(([t, o]) => ({ t, ok: o === 1, why: o }))), api, body); } else body();
    return () => auto();
  }
});

const four = { 1: [110, 40], 2: [230, 40], 3: [110, 160], 4: [230, 160] }, six = { 1: [100, 30], 2: [85, 100], 3: [100, 170], 4: [240, 30], 5: [255, 100], 6: [240, 170] };
const GT = [[four, '(1, 2, 3, 4)', [1], 'One leg at a time leaves three feet down. But the weight must first move into their triangle.'], [four, '(1, 2, 3, 4)', [4], 'Same idea, opposite corner. A robot walking this way sways from side to side.'], [four, '(1-4, 2-3)', [1, 4], 'Only two feet are down, so the support polygon is only a line. This gait, a trot, needs dynamic stability.'], [six, '(1-3-5, 2-4-6)', [1, 3, 5], 'Feet 2, 4 and 6 make a wide triangle with the middle inside it. That is why six legs are so steady.'], [six, '(1-4, 2-5, 3-6)', [1, 4], 'Two feet lift together and four stay down, so the dot is still inside. The quick rule in the slides: at least three feet down at all times.'], [six, '(1, 2, 3, 4, 5, 6)', [2], 'Five feet down. Very steady, but slow.']];
const hull = ps => { ps = ps.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const x = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = q => { const s = []; q.forEach(p => { while (s.length > 1 && x(s[s.length - 2], s[s.length - 1], p) <= 0) s.pop(); s.push(p); }); s.pop(); return s; }; return ps.length < 3 ? ps : half(ps).concat(half(ps.slice().reverse())); };
const inside = (p, h) => h.length > 2 && h.every((a, i) => { const b = h[(i + 1) % h.length]; return ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]) > 5; });
Arcade.add({
  id: 'dont-fall-over', mod: 'CS422', name: 'Legged stability and gaits', tag: 'Support polygon, static or dynamic', rounds: GT.length,
  idea: `<p>A legged robot is <b>statically stable</b> if its centre of gravity is above the support polygon formed by the feet on the ground. That needs at least three feet down.</p><p>In a gait such as (1-4, 2-3), a hyphen means the feet lift together and a comma separates the steps.</p><p>A robot that is not statically stable must keep moving to stay up. That is <b>dynamic stability</b>.</p>`,
  make(n, B, api, r, k) {
    const [feet, seq, up, why] = GT[n], down = Object.keys(feet).filter(f => !up.includes(+f)), poly = hull(down.map(f => feet[f])), can = n !== 2; let cog = [170, 100], stage = 0; const sel = new Set();
    k.el(B, 'p', 'ask', `Seen from above, front at the top. The gait is ${seq}. ${n === 1 ? 'Look at the last step.' : n === 5 ? 'Look at the second step.' : 'Look at the first step.'}`); const q = k.el(B, 'p', '', 'Tap the feet that lift.'), pan = k.el(B, 'div', 'pan'), box = k.el(B, 'div', 'opts'); let auto;
    const draw = () => { pan.innerHTML = `<svg viewBox="0 0 340 200" style="cursor:pointer;touch-action:manipulation">${stage ? `<path d="M${poly.map(p => p.join(' ')).join('L')}z" fill="#1a8a63" opacity=".28" stroke="#1a8a63" stroke-width="3"/>` : ''}<g transform="translate(${(cog[0] - 170) * .8} ${(cog[1] - 100) * .8})"><rect x="135" y="${feet === four ? 55 : 35}" width="70" height="${feet === four ? 90 : 130}" rx="18" fill="#7a2fa0" opacity=".6"/></g>${Object.entries(feet).map(([f, [x, y]]) => { const u = stage ? up.includes(+f) : sel.has(+f), bx = 170 + (cog[0] - 170) * .8 + (x < 170 ? -30 : 30), by = (y - 100) * .6 + 100 + (cog[1] - 100) * .8; return `<path d="M${bx} ${by}L${x} ${y}" stroke="currentColor" stroke-width="5" opacity="${u ? .3 : 1}"/><g data-f="${f}" role="button" tabindex="0" aria-label="Foot ${f}${u ? ', lifted' : ''}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/><circle cx="${x}" cy="${y}" r="15" fill="${u ? 'var(--bg)' : '#f0b429'}" stroke="currentColor" stroke-width="2.500" ${u ? 'stroke-dasharray="4 4"' : ''}/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="900" fill="${u ? 'currentColor' : '#1b2733'}">${f}</text></g>`; }).join('')}<circle cx="${cog[0]}" cy="${cog[1]}" r="9" fill="#c8372d" stroke="#fff" stroke-width="3"/></svg><p style="font-size:14px;margin:2px 8px">Red dot: centre of gravity${stage ? '. Green: the shape between the feet that are down' : ''}</p>`; };
    pan.onclick = e => { if (stage === 0) { const g = e.target.closest('[data-f]'); if (g) { const f = +g.dataset.f; sel.has(f) ? sel.delete(f) : sel.add(f); api.hush(); draw(); } } else if (stage === 1) { const s = pan.querySelector('svg').getBoundingClientRect(); cog = [Math.max(110, Math.min(230, (e.clientX - s.left) / s.width * 340)), Math.max(50, Math.min(150, (e.clientY - s.top) / s.height * 200))]; draw(); } };
    pan.onkeydown = e => { const g = e.target.closest('[data-f]'); if (g && !stage && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const f = +g.dataset.f; sel.has(f) ? sel.delete(f) : sel.add(f); draw(); } };
    const b = k.button(box, 'Lift these feet', () => {
      if (sel.size !== up.length || up.some(f => !sel.has(f))) return api.slip('Hyphens join feet that lift together. Commas separate the steps.'); stage = 1; api.hush(); box.innerHTML = ''; draw();
      q.textContent = 'Now tap where the body should lean so the red dot is over the green shape. Or say it cannot be done.';
      const yes = k.button(box, 'Freeze here', () => { if (!inside(cog, poly)) return api.slip(can ? 'The dot is outside the green shape, or right on its edge. It would tip over.' : 'It would tip over. Can the body be shifted so that it would not?'); done(); }), no = k.button(box, 'Cannot be done', () => can ? api.slip('It can. Tap inside the green shape to lean the body over it.') : done(), 'quiet');
      const [ax, ay] = [0, 1].map(i => poly.reduce((s, p) => s + p[i], 0) / poly.length), done = () => { stage = 2; box.remove(); draw(); api.win(`<b>${can ? 'Statically stable.' : 'Not statically stable.'}</b> ${why}`); }; auto = () => { if (can) { cog = [Math.max(110, Math.min(230, ax)), Math.max(50, Math.min(150, ay))]; draw(); yes.click(); } else no.click(); };
    });
    draw(); auto = () => { sel.clear(); up.forEach(f => sel.add(f)); draw(); b.click(); }; return () => auto();
  }
});

Arcade.add({
  id: 'name-tags', mod: 'CS422', name: 'ROS 2 names and remapping', tag: 'Work out full topic names', rounds: 8,
  idea: `<p><b>Relative</b> name, <code>scan</code>: the namespace goes in front.<br><b>Absolute</b> name, <code>/scan</code>: already complete.<br><b>Private</b> name, <code>~/scan</code>: namespace and node name go in front.</p><p><code>-r old:=new</code> remaps a name when the node starts. <code>__ns</code> sets the namespace and <code>__node</code> the node name.</p>`,
  make(n, B, api, r, k) {
    const ns = k.pick(r, ['arm', 'bot1', 'rover', 'left']), node = k.pick(r, ['camera', 'driver', 'talker', 'lidar']), tp = k.pick(r, ['image', 'scan', 'speed', 'status']), alt = k.pick(r, ['news', 'data', 'feed']), kind = [0, 1, 2, 3, 4, 5, 6, 0][n];
    const rel = `/${ns}/${tp}`, abs = `/${tp}`, pri = `/${ns}/${node}/${tp}`, code = kind === 1 || kind === 6 ? '/' + tp : kind === 2 ? '~/' + tp : tp, nn = kind === 5 ? 'n2' : node;
    const args = [`-r __ns:=/${ns}`]; if (kind === 3) args.push(`-r ${tp}:=${alt}`); if (kind === 4) args.push(`-r ${tp}:=/${alt}`); if (kind === 5) args.push('-r __node:=n2');
    const ans = [rel, abs, pri, `/${ns}/${alt}`, `/${alt}`, rel, abs][kind], wy = ['A plain name goes inside the namespace.', 'It already starts with a slash, so the namespace is ignored.', 'The tilde stands for the node\'s full name: namespace, then node.', 'First swap the name. The new one is plain, so it goes inside the namespace.', 'The new name starts with a slash, so the namespace does not touch it.', 'Renaming the node does not change a plain topic name.', 'It already starts with a slash, so the namespace is ignored.'][kind];
    k.el(B, 'p', 'ask', 'What is the full name of this topic?'); k.el(B, 'div', 'pan', `<p style="margin:8px">In the code, node <code>${node}</code> publishes on <code>${code}</code></p><p class="mono" style="margin:8px;overflow-wrap:anywhere">ros2 run demo ${node} --ros-args ${args.join(' ')}</p>`);
    const o = [...new Set([ans, rel, abs, pri, `/${ns}/${alt}`, `/${alt}`, `/${ns}/${nn}/${kind === 3 || kind === 4 ? alt : tp}`])].filter(x => kind === 3 || kind === 4 || !x.includes(alt)), ops = [ans, ...k.mix(r, o.filter(x => x !== ans)).slice(0, 3)];
    return k.choose(B, k.mix(r, ops).map(t => ({ t: `<code>${t}</code>`, ok: t === ans, why: wy })), api, () => api.win(`<b>${ans}</b>. ${wy} The node itself is <code>/${ns}/${nn}</code>.`));
  }
});
}
