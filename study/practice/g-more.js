{
const h = (v, w) => Arcade.kit.hex(v, w), plain = x => x.toLocaleString('en-GB', { maximumFractionDigits: 3 });

Arcade.add({
  id: 'walkie-talkie', mod: 'EE302', name: 'I2C', tag: 'Register reads and writes, ACKs and timing', rounds: 4,
  idea: `<p>SDA and SCL are shared by every device. The <b>controller</b> generates START, STOP and the clock. Each <b>peripheral</b> has a 7-bit address, followed by a R/W bit.</p><p>Whoever receives a byte sends the ACK. The controller sends a NACK after the last byte it reads.</p><p>Reading a register takes <b>two operations</b>: write the register number, then start again and read. Bits: START &frac12;, each byte with its ACK 9, STOP &frac12;.</p>`,
  make(n, B, api, r, k) {
    const chip = k.pick(r, [['temperature sensor', 0x48], ['clock chip', 0x68], ['pressure sensor', 0x76], ['light sensor', 0x39]]), reg = k.int(r, 1, 60), read = n > 1, cnt = [1, 2, 1, 3][n], A = h(chip[1]);
    const T = { S: 'START', W: `${A} + W`, Rd: `${A} + R`, G: `Register ${h(reg)}`, D: 'Data byte', K: 'ACK', X: 'NACK', P: 'STOP' };
    const seq = [['C', 'S'], ['C', 'W'], ['P', 'K'], ['C', 'G'], ['P', 'K']];
    if (read) { seq.push(['C', 'P'], ['C', 'S'], ['C', 'Rd'], ['P', 'K']); for (let i = 1; i <= cnt; i++) seq.push(['P', 'D'], ['C', i < cnt ? 'K' : 'X']); }
    else for (let i = 0; i < cnt; i++) seq.push(['C', 'D'], ['P', 'K']);
    seq.push(['C', 'P']);
    k.el(B, 'p', 'ask', `${read ? 'Read' : 'Write'} ${cnt} byte${cnt > 1 ? 's' : ''} ${read ? 'from' : 'to'} the ${chip[0]} at ${A}, starting at register ${h(reg)}.`);
    const chat = k.el(B, 'div', 'pan chat'); let i = 0; const side = { C: 'controller', P: 'peripheral' };
    const why = (w, t) => {
      const [ww, tt] = seq[i], last = i ? seq[i - 1] : null;
      if (i === 0) return 'The controller begins every conversation with START.';
      if (last[1] === 'S') return tt === 'W' ? 'First send the register number to the device, which is a write. So the address goes out with W.' : 'You are ready to receive now, so the address goes out with R.';
      if (['W', 'Rd', 'G', 'D'].includes(last[1])) { if (w !== ww) return `The ${side[ww]} just received that byte, so the ${side[ww]} answers it.`; return tt === 'X' ? 'That was the last byte you wanted. Answer NACK so the peripheral lets go of the line.' : 'That byte arrived and there is more to come, so answer ACK.'; }
      if (tt === 'G') return 'The device has been addressed. Next, send the register number.';
      if (tt === 'D') return ww === 'P' ? 'You asked to read, so the peripheral sends the data now.' : 'The register is set. Now the controller sends the data.';
      if (tt === 'P') return read && i < 7 ? 'The register number has gone across. End this write, then start again to read.' : 'All the bytes are done. The controller ends with STOP.';
      return 'Not that one yet.';
    };
    const box = k.el(B, 'div'), put = (w, t) => {
      if (i >= seq.length) return; if (w !== seq[i][0] || t !== seq[i][1]) return api.slip(why(w, t));
      api.hush(); k.el(chat, 'span', w === 'P' ? 'p' : '', T[t]); if (++i === seq.length) { box.remove(); count(); }
    };
    k.el(box, 'div', 'cap', 'Controller sends'); const c = k.el(box, 'div', 'opts two'), o = read ? ['S', 'W', 'Rd', 'G', 'K', 'X', 'P'] : ['S', 'W', 'Rd', 'G', 'D', 'K', 'P'];
    o.forEach(t => { k.button(c, T[t], () => put('C', t), 'opt').style.flex = '0 1 auto'; });
    k.el(box, 'div', 'cap', 'Peripheral sends').style.textAlign = 'right'; const p = k.el(box, 'div', 'opts two'); p.style.justifyContent = 'flex-end'; ['D', 'K'].forEach(t => { k.button(p, T[t], () => put('P', t), 'opt').style.flex = '0 1 auto'; });
    let fill = null; const bits = read ? 29 + 9 * cnt : 19 + 9 * cnt;
    const count = () => { fill = k.ask(B, 'How many bits was that in total?', bits, api, 'Each START is half a bit and each STOP is half. Each byte is 8 bits plus 1 for its ACK or NACK.', () => api.win(`<b>${bits} bits.</b> ${read ? `The write was 1 + 2 &times; 9 = 19. The read was 1 + ${1 + cnt} &times; 9 = ${10 + 9 * cnt}.` : `1 for start and stop, plus ${2 + cnt} bytes &times; 9.`} At 400 kHz that takes ${plain(bits * 2.5)} &micro;s.`)); };
    return () => { while (i < seq.length) put(...seq[i]); fill(); };
  }
});

Arcade.add({
  id: 'tick-tock', mod: 'EE302', name: 'Timers', tag: 'Prescaler, load value, PR2 and error', rounds: 5,
  idea: `<p>A timer counts up once every <b>4 &divide; f<sub>OSC</sub></b>, multiplied by the prescaler, and sets its flag when it overflows (Timer0, Timer1) or matches PR2 (Timer2).</p><p>Choose the smallest prescaler that can reach the time you need. Then find the number of counts, N.</p><p>Timer0 (8 bits): load 256 &minus; N. Timer1 (16 bits): load 65536 &minus; N. Timer2 (8 bits): PR2 = N &minus; 1.</p>`,
  make(n, B, api, r, k) {
    const tm = [0, 0, 1, 2, 2][n], sq = n === 1 || n === 4, f = k.pick(r, [4, 8, 16, 20]), src = 4 / f, bits = tm === 1 ? 16 : 8, full = 1 << bits, sc = [[1, 2, 4, 8, 16, 32, 64, 128, 256], [1, 2, 4, 8], [1, 4, 16]][tm];
    // choose a rate that needs a middling prescaler
    const rates = [[50, 80, 100, 125, 200, 250, 400, 500, 800], [4, 5, 8, 10, 20, 25], [500, 800, 1000, 1250, 2000, 2500, 4000]][tm].filter(x => { const T = 1e6 / x / (sq ? 2 : 1); return T <= src * full * sc[sc.length - 1] && T > src * full * .6; });
    const rate = k.pick(r, rates), T = 1e6 / rate / (sq ? 2 : 1), need = T / (src * full), s = sc.find(x => x >= need - 1e-9), N = Math.round(T / (src * s)), load = tm === 2 ? N - 1 : full - N, us = x => plain(x) + ' &micro;s';
    k.el(B, 'p', 'ask', sq ? `Make a ${rate} Hz square wave with Timer${tm}. f<sub>OSC</sub> is ${f} MHz.` : `Run a task ${rate} times a second with Timer${tm}. f<sub>OSC</sub> is ${f} MHz.`);
    const pan = k.el(B, 'div', 'pan'), draw = x => { const w = x ? Math.min(100, src * full * x / T * 100) : 0; pan.innerHTML = `<div style="padding:6px 8px"><b>Time needed</b><div style="height:20px;border-radius:8px;background:#0b7a75;margin:3px 0 8px"></div><b>${x ? `Longest wait at 1:${x}` : 'Longest wait: pick a prescaler'}</b><div style="height:20px;border-radius:8px;background:var(--line);margin-top:3px"><div style="height:20px;border-radius:8px;width:${w}%;background:${w < 100 ? '#c8372d' : '#f0b429'}"></div></div></div>`; }; draw(0); pan.hidden = true;
    let auto = k.ask(B, `How long between timeouts, in &micro;s?`, T, api, v => sq && Math.abs(v - 2 * T) < 1 ? 'The pin flips twice in each cycle, once up and once down. So halve it.' : `One second is 1,000,000 &micro;s. Divide by ${rate}${sq ? ', then halve it, because a square wave flips twice a cycle' : ''}.`, () => {
      pan.hidden = false; k.el(B, 'p', 'ask', `One tick of the source clock is 4 &divide; ${f} MHz = ${us(src)}. Timer${tm} counts to ${plain(full)}. Pick a prescaler.`);
      const box = k.el(B, 'div', 'opts two'), bs = sc.map(x => { const b = k.button(box, '1:' + x, () => {
        draw(x); if (x === s) { bs.forEach(q => q.disabled = true); b.classList.add('yes'); api.hush(); ticks(); }
        else api.slip(x < s ? `At 1:${x} it overflows after ${us(src * full * x)} at the latest. Too soon.` : `1:${x} lasts long enough, but so does 1:${s}, and smaller ticks are more exact.`); }, 'opt'); b.style.flex = '0 1 auto'; return b; });
      auto = () => bs[sc.indexOf(s)].click();
    }, T * .001);
    const ticks = () => {
      auto = k.ask(B, `Each tick is now ${us(src * s)}. How many ticks, N? Round it.`, N, api, `N = ${plain(T)} &divide; ${plain(src * s)}, to the nearest whole number.`, () => {
        auto = k.ask(B, tm === 2 ? 'What goes in PR2?' : `What do you load into TMR${tm}?`, load, api, v => tm === 2 ? 'Going from PR2 back to 0 takes one extra tick, so PR2 = N &minus; 1.' : `It counts up and overflows after ${plain(full - 1)}. Start it N short of ${plain(full)}: ${plain(full)} &minus; N.`, () => {
          const act = N * src * s, e = (act - T) / T * 100; api.win(`<b>${tm === 2 ? 'PR2' : 'TMR' + tm} = ${load}</b>, prescaler 1:${s}. It really takes ${us(act)}, an error of ${Math.abs(e) < 1e-6 ? '0' : e.toFixed(2)}%.`);
        });
      });
    };
    return () => auto();
  }
});

Arcade.add({
  id: 'crowd-control', mod: 'EE304', name: 'Total probability and Bayes', tag: 'P(cause | result) from the given rates', rounds: 4,
  idea: `<p>Let D be the cause (faulty, ill) and T the result (the test is positive).</p><p>Total probability: <b>P(T) = P(T|D)P(D) + P(T|D<sup>c</sup>)P(D<sup>c</sup>)</b></p><p>Bayes: <b>P(D|T) = P(T|D)P(D) &divide; P(T)</b></p><p>Set the working out as a table with one row for each cause: prior, likelihood, product. The products add to P(T).</p>`,
  make(n, B, api, r, k) {
    const [ask, D, Dn, T] = [['of people have a disease. A test is positive for {h}% of those who have it and {f}% of those who do not. A person tests positive. Find the probability that they have the disease.', 'disease', 'no disease', 'positive'], ['of components from a line are faulty. An inspection rejects {h}% of the faulty ones and {f}% of the good ones. A component is rejected. Find the probability that it is faulty.', 'faulty', 'good', 'rejected'], ['of emails are spam. A filter flags {h}% of spam and {f}% of genuine email. An email is flagged. Find the probability that it is spam.', 'spam', 'genuine', 'flagged'], ['of bits sent on a channel are 1. A sent 1 is received as 1 {h}% of the time, and a sent 0 is received as 1 {f}% of the time. A 1 is received. Find the probability that a 1 was sent.', 'sent 1', 'sent 0', 'received 1']][n];
    const c = n === 3 ? k.pick(r, [[400, 90, 5], [600, 95, 10], [500, 80, 6]]) : k.pick(r, [[20, 95, 5], [40, 90, 10], [50, 80, 6], [100, 90, 7], [10, 90, 10], [20, 90, 5]]), [a, hit, fa] = c, p = a / 1000, s = hit / 100, f = fa / 100, t = p * s, w = (1 - p) * f, tot = t + w, ans = t / tot;
    k.el(B, 'p', 'ask', `${a / 10}% ${ask.replace('{h}', hit).replace('{f}', fa)}`);
    const pan = k.el(B, 'div', 'pan'); let done = 0; const q = (v, at) => done >= at ? `<b>${plain(v, 5)}</b>` : '?';
    const draw = () => pan.innerHTML = `<table><tr><th>Cause</th><th>P(cause)</th><th>P(${T} | cause)</th><th>Product</th></tr><tr><td>${D}</td><td>${plain(p, 3)}</td><td>${plain(s, 2)}</td><td>${q(t, 1)}</td></tr><tr><td>${Dn}</td><td>${plain(1 - p, 3)}</td><td>${plain(f, 2)}</td><td>${q(w, 2)}</td></tr><tr><th colspan="3">P(${T})</th><td>${q(tot, 3)}</td></tr></table>`; draw();
    const near = (v, x) => Math.abs(v - x) < .0005;
    let auto = k.ask(B, `P(${T} | ${D}) P(${D})? (4 decimals)`, t, api, `${plain(p, 3)} &times; ${plain(s, 2)}. Use decimals, not percentages.`, () => { done = 1; draw();
      auto = k.ask(B, `P(${T} | ${Dn}) P(${Dn})? (4 decimals)`, w, api, `P(${Dn}) = 1 &minus; ${plain(p, 3)}. Multiply it by ${plain(f, 2)}.`, () => { done = 2; draw();
        auto = k.ask(B, `P(${T}), by total probability? (4 decimals)`, tot, api, 'Add the two products.', () => { done = 3; draw();
          auto = k.ask(B, `P(${D} | ${T}), by Bayes? (3 decimals)`, ans, api, v => near(v, s) ? `That is P(${T} | ${D}). The question asks for the reverse, P(${D} | ${T}).` : near(v, t) ? `That is the top line. Divide it by P(${T}).` : `${plain(t, 5)} &divide; ${plain(tot, 5)}.`, () => api.win(`P(${D} | ${T}) = ${plain(t, 5)} &divide; ${plain(tot, 5)} = <b>${ans.toFixed(3)}</b>.${ans < .6 && s > .75 ? ` It is far below ${plain(s, 2)}, because ${D} is rare, so most of P(${T}) comes from the other row.` : ''}`), .0011);
        }, .00011); }, .00011); }, .00011);
    return () => auto();
  }
});

Arcade.add({
  id: 'sprint-planner', mod: 'EE308', name: 'Scrum planning', tag: 'Velocity, sprints and replanning', rounds: 4,
  idea: `<p>Development sprints = story points &divide; velocity, <b>rounded up</b>. Add one release sprint, and say that you assumed it.</p><p>If the team is behind, the new velocity is points finished &divide; sprints finished. Give two options: move the release date, or keep it and remove the lowest priority stories.</p>`,
  make(n, B, api, r, k) {
    let P, V, W, d, real, done, left, more, keep, drop;
    do { V = k.int(r, 8, 15); P = k.int(r, 55, 110); W = k.pick(r, [2, 3]); const dev = Math.ceil(P / V); d = k.int(r, 2, 4); real = V - k.int(r, 2, 3); done = d * real; left = P - done; more = Math.ceil(left / real); keep = (dev - d) * real; drop = left - keep; } while (P % V === 0 || Math.ceil(P / V) - d < 2 || Math.ceil(P / V) > 11 || drop <= 0 || Math.ceil(P / V) < 5);
    const dev = Math.ceil(P / V), pan = k.el(B, 'div', 'pan sprints'); B.prepend(k.el(B, 'p', 'ask', `The backlog is ${P} points. Sprints last ${W} weeks. The planned velocity is ${V} points a sprint.`));
    const show = (a) => pan.innerHTML = a.map((x, i) => `<i class="${x[1]}">${x[1] === 'r' ? 'release' : x[0] + ' pts'}</i>`).join('');
    const plan = Array.from({ length: dev }, (_, i) => [Math.min(V, P - i * V), '']); show([[P, '']]);
    let auto = k.ask(B, 'How many development sprints?', dev, api, v => v === dev - 1 || Math.abs(v - P / V) < .2 ? 'There are no part sprints. Round up.' : `${P} &divide; ${V}, rounded up.`, () => { show(plan);
      auto = k.ask(B, 'Add one release sprint. How many weeks in total?', (dev + 1) * W, api, `(${dev} + 1) sprints &times; ${W} weeks.`, () => { show([...plan, [0, 'r']]);
        k.el(B, 'p', 'ask', `After ${d} sprints only ${done} points are finished.`);
        auto = k.ask(B, 'What is the real velocity?', real, api, `Points finished &divide; sprints done: ${done} &divide; ${d}.`, () => {
          auto = k.ask(B, 'Choice 1, move the date. How many more development sprints?', more, api, `${P} &minus; ${done} = ${left} points left. Divide by ${real} and round up.`, () => {
            const a = Array.from({ length: d }, () => [real, 'd']), b = Array.from({ length: more }, (_, i) => [Math.min(real, left - i * real), '']); show([...a, ...b, [0, 'r']]);
            auto = k.ask(B, `Choice 2, keep the date. ${dev - d} development sprints remain. How many points must wait?`, drop, api, `They fit ${dev - d} &times; ${real} = ${keep} points. There are ${left} left to do.`, () => {
              show([...a, ...Array.from({ length: dev - d }, () => [real, '']), [0, 'r'], [drop, 'x']]);
              api.win(`Move the date: ${d} + ${more} + 1 = ${d + more + 1} sprints, ${(d + more + 1) * W} weeks, which is <b>${(d + more - dev) * W} weeks late</b>. Keep the date: <b>${drop} points wait</b> for a later release, and the product owner picks which. Never suggest adding people late.`);
            }); }); }); }); });
    return () => auto();
  }
});

const P = [
  { q: 'When a Door opens, a Light and a Siren must react. Door must not know about either class.', a: 'Observer', w: 'Door only knows the promise, <code>DoorObserver</code>. You can add a third listener without touching Door.', c: `class DoorObserver {\n public:\n  virtual void [[notifyOpen]](Door* d) = 0;\n};\n\nclass Door {\n  [[vector<DoorObserver*>]] observers;\n public:\n  void addObserver(DoorObserver* o) {\n    observers.[[push_back(o)]];\n  }\n  void open() {\n    for (DoorObserver* o : observers)\n      [[o->notifyOpen(this)]];\n  }\n};\n\nclass Light : public [[DoorObserver]] {\n  void on() { ... }\n  void notifyOpen(Door* d) { [[on()]]; }\n};\n\nDoor* door = new Door();\n[[door->addObserver]](new Light());`, x: ['Light*', 'light->on()', 'Door'] },
  { q: 'Your app draws through the Shape interface, with draw(). A library class OldCircle has only paint(int colour). You can change neither.', a: 'Adapter', w: 'The adapter keeps the promise your app wants, and passes the work on to the old object.', c: `class CircleAdapter : public [[Shape]] {\n  [[OldCircle*]] old;\n public:\n  CircleAdapter([[OldCircle* c]]) {\n    old = c;\n  }\n  void [[draw()]] {\n    [[old->paint(0)]];\n  }\n};\n\nShape* s = new [[CircleAdapter]](new OldCircle());\ns->draw();`, x: ['Shape*', 'vector<Shape*>', 'paint(int colour)'] },
  { q: 'Every class needs the same Settings object. There must be exactly one, made the first time someone asks.', a: 'Singleton', w: 'The private constructor stops anyone else making one. Creating it on first use is the lazy version.', c: `class Settings {\n  [[static Settings*]] inst;\n  [[Settings()]] { }        // private\n public:\n  static Settings* [[instance()]] {\n    if (inst == [[nullptr]])\n      inst = [[new Settings()]];\n    return [[inst]];\n  }\n  int volume() { ... }\n};\n\nint v = [[Settings::instance()->volume()]];`, x: ['this', 'virtual', 'Settings::volume()'] },
  { q: 'A Timer finishes. A Screen must showDone() and a Buzzer must buzz(). More listeners may come later.', a: 'Observer', w: 'Each listener turns the one shared notify call into its own function.', c: `class TimerObserver {\n public:\n  virtual void notifyDone(Timer* t) [[= 0]];\n};\n\nclass Timer {\n  vector<[[TimerObserver*]]> observers;\n public:\n  void addObserver(TimerObserver* o) {\n    observers.push_back(o);\n  }\n  void finish() {\n    [[for (TimerObserver* o : observers)]]\n      o->notifyDone([[this]]);\n  }\n};\n\nclass Buzzer : [[public TimerObserver]] {\n  void buzz() { ... }\n  void [[notifyDone(Timer* t)]] { buzz(); }\n};\n\ntimer->addObserver([[new Buzzer()]]);`, x: ['Buzzer*', 'new Timer()', 'static'] },
  { q: 'Your robot reads distance in centimetres through Ranger.getCm(). The new sensor class only offers readMm().', a: 'Adapter', w: 'Converting the result is part of the adapter\'s job: 10 mm in 1 cm.', c: `class SensorAdapter : [[public Ranger]] {\n  [[NewSensor*]] sensor;\n public:\n  SensorAdapter(NewSensor* s) {\n    [[sensor = s]];\n  }\n  double [[getCm()]] {\n    return [[sensor->readMm() / 10]];\n  }\n};\n\nRanger* r = [[new SensorAdapter]](new NewSensor());`, x: ['sensor->readMm() * 10', 'new Ranger', 'readMm()'] }
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
Arcade.add({
  id: 'code-jumble', mod: 'EE308', name: 'Design patterns in C++', tag: 'Observer, Adapter and Singleton', rounds: P.length,
  idea: `<p><b>Observer:</b> the subject keeps a list of observers and notifies each one, without knowing their classes.</p><p><b>Adapter:</b> a class with the interface the client expects, which calls the class you already have.</p><p><b>Singleton:</b> one instance, reached through a static function. The constructor is private.</p><p><code>= 0</code> marks a pure virtual function.</p>`,
  make(n, B, api, r, k) {
    const p = P[n]; k.el(B, 'p', 'ask', p.q); let auto;
    const why = { Observer: 'Observer is for telling several others that something happened.', Adapter: 'Adapter is for when a useful class has the wrong functions and you cannot change it.', Singleton: 'Singleton is for when there must be exactly one.' };
    auto = k.choose(B, Object.keys(why).map(t => ({ t, ok: t === p.a, why: why[t] + ' That is not the problem here.' })), api, () => {
      const parts = p.c.split(/\[\[|\]\]/), ans = parts.filter((_, i) => i % 2), pool = k.mix(r, [...new Set([...ans, ...p.x])]); let at = 0;
      k.el(B, 'p', '', 'Tap the piece that goes in the orange gap.'); const pan = k.el(B, 'div', 'pan code'), box = k.el(B, 'div', 'opts two');
      const draw = () => { pan.innerHTML = parts.map((s, i) => { if (!(i % 2)) return esc(s); const j = (i - 1) / 2; return `<span class="gap ${j < at ? 'fill' : j === at ? 'now' : ''}">${j < at ? esc(s) : '&nbsp;'}</span>`; }).join(''); };
      const tap = t => { if (at >= ans.length) return; if (t !== ans[at]) return api.slip(`Not <code>${esc(t)}</code> here. Read the line aloud and ask what kind of thing is missing: a type, a name, or a call.`); at++; api.hush(); draw(); if (at === ans.length) { box.remove(); api.win(p.w + ' Now write it on paper without looking.'); } };
      pool.forEach(t => { k.button(box, `<code>${esc(t)}</code>`, () => tap(t), 'opt').style.flex = '0 1 auto'; }); draw(); auto = () => { while (at < ans.length) tap(ans[at]); };
    }, 'two');
    return () => auto();
  }
});

// Graphs: nodes {id:[x,y,h]}, edges [a,b,cost]
const G = [
  { t: 'Dijkstra: expand the open node with the lowest cost g.', z: 1, v: { S: [40, 100, 0], A: [120, 40, 0], B: [130, 160, 0], C: [220, 60, 0], D: [230, 160, 0], G: [310, 100, 0] }, e: [['S', 'A', 4], ['S', 'B', 2], ['B', 'A', 1], ['A', 'C', 5], ['B', 'D', 7], ['C', 'D', 2], ['C', 'G', 3], ['D', 'G', 2]] },
  { t: 'A*: expand the open node with the lowest f = g + h.', v: { S: [40, 100, 7], A: [120, 40, 6], B: [120, 165, 6], C: [215, 40, 3], D: [215, 165, 4], G: [310, 100, 0] }, e: [['S', 'A', 2], ['S', 'B', 3], ['A', 'C', 4], ['B', 'D', 5], ['A', 'D', 6], ['C', 'G', 3], ['D', 'G', 4]] },
  { t: 'A*: a node already in the open list may get a cheaper parent.', v: { S: [40, 100, 8], A: [110, 40, 7], B: [125, 170, 6], C: [205, 50, 4], D: [215, 160, 3], G: [310, 100, 0] }, e: [['S', 'A', 1], ['S', 'B', 6], ['A', 'B', 3], ['A', 'C', 6], ['B', 'C', 2], ['B', 'D', 4], ['C', 'D', 2], ['C', 'G', 6], ['D', 'G', 3]] },
  { t: 'A* without f shown. Work out g + h yourself.', hide: 1, v: { S: [35, 100, 9], A: [105, 35, 8], B: [105, 165, 7], C: [180, 95, 5], D: [215, 25, 5], E: [220, 170, 4], G: [315, 100, 0] }, e: [['S', 'A', 2], ['S', 'B', 4], ['A', 'C', 5], ['B', 'C', 2], ['A', 'D', 5], ['B', 'E', 6], ['C', 'D', 1], ['C', 'E', 2], ['C', 'G', 7], ['D', 'G', 6], ['E', 'G', 4]] }
];
const nb = (g, a) => g.e.filter(x => x[0] === a || x[1] === a).map(x => [x[0] === a ? x[1] : x[0], x[2]]);
Arcade.graphTest = () => G.map(g => { const d = { G: 0 }; for (let i = 0; i < 9; i++) g.e.forEach(([a, b, c]) => { d[a] = Math.min(d[a] ?? 99, (d[b] ?? 99) + c); d[b] = Math.min(d[b] ?? 99, d[a] + c); }); return { best: d.S, safe: Object.keys(g.v).every(x => g.v[x][2] <= d[x]), consistent: g.e.every(([a, b, c]) => Math.abs(g.v[a][2] - g.v[b][2]) <= c) }; });
Arcade.add({
  id: 'snow-route', mod: 'CS422', name: 'Graph search: Dijkstra and A*', tag: 'Run the open and closed lists by hand', rounds: G.length,
  idea: `<p>For each node in the <b>open list</b>, keep the lowest cost found so far, g, and its parent.</p><p>Repeat: move the open node with the lowest f to the <b>closed list</b>, then update its neighbours if going through it is cheaper.</p><p>Dijkstra: f = g. A*: f = g + h, where h estimates the remaining cost and must never overestimate it. Stop when the goal is moved to the closed list.</p>`,
  make(n, B, api, r, k) {
    const g = G[n], c = { S: 0 }, par = {}, shut = []; let fin = false, note = ''; k.el(B, 'p', 'ask', g.t); k.el(B, 'p', '', 'Tap the node to expand next. Start is S, goal is G.');
    const pan = k.el(B, 'div', 'pan'), tb = k.el(B, 'div', 'scroll'), f = x => c[x] + g.v[x][2], open = () => Object.keys(c).filter(x => !shut.includes(x));
    const path = () => { const p = ['G']; while (par[p[0]]) p.unshift(par[p[0]]); return p; };
    const draw = () => {
      const on = fin ? path() : []; let s = '';
      g.e.forEach(([a, b, w]) => { const [x1, y1] = g.v[a], [x2, y2] = g.v[b], hot = fin && Math.abs(on.indexOf(a) - on.indexOf(b)) === 1 && on.includes(a) && on.includes(b), tree = par[a] === b || par[b] === a; s += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${hot ? '#c2500a' : tree ? '#7a2fa0' : 'currentColor'}" stroke-width="${hot ? 7 : tree ? 4 : 2}" opacity="${hot || tree ? 1 : .35}"/>`; });
      g.e.forEach(([a, b, w]) => { const x = g.v[a][0] * .55 + g.v[b][0] * .45, y = g.v[a][1] * .55 + g.v[b][1] * .45; s += `<circle cx="${x}" cy="${y}" r="10" fill="var(--bg)"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="currentColor">${w}</text>`; });
      Object.entries(g.v).forEach(([id, [x, y, q]]) => { const sh = shut.includes(id), op = id in c && !sh; s += `<g data-v="${id}" role="button" tabindex="0" aria-label="${id}${sh ? ', closed' : op ? `, open, cost ${c[id]}` : ''}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle cx="${x}" cy="${y}" r="17" fill="${sh ? '#7a2fa0' : op ? '#f0b429' : 'var(--bg)'}" stroke="${sh ? '#7a2fa0' : 'currentColor'}" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="900" fill="${sh ? '#fff' : op ? '#1b2733' : 'currentColor'}">${id}</text>${g.z ? '' : `<text x="${x}" y="${y > 90 ? y + 32 : y - 22}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">h=${q}</text>`}</g>`; });
      pan.innerHTML = `<svg viewBox="0 -14 350 220">${s}</svg>`;
      tb.innerHTML = fin ? '' : `<table><tr><th>Open</th><th>From</th><th>Cost</th>${g.z ? '' : '<th>h</th><th>Total</th>'}</tr>${open().map(x => `<tr><td><b>${x}</b></td><td>${par[x] || '-'}</td><td>${c[x]}</td>${g.z ? '' : `<td>${g.v[x][2]}</td><td>${g.hide && !fin ? '?' : f(x)}</td>`}</tr>`).join('')}</table><p style="font-size:15px;min-height:46px">${note}</p>`;
    };
    const take = x => {
      if (fin) return; if (shut.includes(x)) return api.slip(`${x} is closed. Its cheapest cost is settled.`); if (!(x in c)) return api.slip(`${x} is not open yet. You have not reached any of its neighbours.`);
      const m = Math.min(...open().map(f)); if (f(x) > m) { const y = open().find(q => f(q) === m); return api.slip(`${x} has a total of ${f(x)}. ${x === 'G' ? 'You have seen the goal, but a cheaper route could still turn up. ' : ''}${y} is smaller, at ${g.z ? m : `${c[y]} + ${g.v[y][2]} = ${m}`}.`); }
      api.hush(); shut.push(x); const say = [];
      if (x === 'G') { fin = true; note = ''; draw(); return api.win(`Route <b>${path().join(' to ')}</b>, cost <b>${c.G}</b>. On paper, write one row for each node you expand: the closed list, then each open node with its cost, its parent and its total.`); }
      nb(g, x).forEach(([y, w]) => { if (shut.includes(y)) return; const q = c[x] + w; if (!(y in c)) { say.push(`${y} opens at ${c[x]} + ${w} = ${q}.`); c[y] = q; par[y] = x; } else if (q < c[y]) { say.push(`<b>${y} drops from ${c[y]} to ${q}</b>, now from ${x}.`); c[y] = q; par[y] = x; } else say.push(`${y} stays at ${c[y]}, as ${q} is no better.`); });
      note = `Took ${x}. ` + say.join(' '); draw();
    };
    pan.onclick = e => { const t = e.target.closest('[data-v]'); if (t) take(t.dataset.v); }; pan.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { const t = e.target.closest('[data-v]'); if (t) { e.preventDefault(); take(t.dataset.v); } } };
    draw(); return () => { while (!fin) { const m = Math.min(...open().map(f)); take(open().find(q => f(q) === m)); } };
  }
});
}
