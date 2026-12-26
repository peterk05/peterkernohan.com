// Shared shell. A game is {id, mod, name, tag, idea, pic, rounds, make(n, board, api, r)}.
// make() draws round n. It calls api.slip(html) on a wrong try and api.win(html) when solved,
// and returns a function that shows the solution. r() is a seeded random number from 0 to 1.
// A session plays a queue of {id, n, v}. A missed round comes back three places later with new
// numbers (v is 1 on the repeat). Stars count first tries only.
const Arcade = (() => {
  const $ = id => document.getElementById(id), games = [], notes = {}, pages = {};
  const mods = {
    EE302: ['Embedded systems', '#0b7a75'], EE304: ['Probability', '#c2500a'],
    EE308: ['Software engineering', '#2456c9'], CS422: ['Robotics', '#7a2fa0']
  }, colour = m => mods[m] ? mods[m][1] : '#33475b';
  let best = {}; try { best = JSON.parse(localStorage.getItem('arcade-best') || '{}') || {}; } catch (e) {}
  // log: {game: {w: how much practice it needs (1 = never played), m: [rounds missed last time]}}
  let log = {}; try { log = JSON.parse(localStorage.getItem('arcade-log') || '{}') || {}; } catch (e) {}
  // Share of past exam marks per game, and the exam dates. Used to choose what comes next.
  const worth = {
    'fairy-lights': 10, 'down-the-wire': 12, 'tick-tock': 14, 'right-door': 12, 'walkie-talkie': 13, 'stop-the-flicker': 7, 'voltage-ladder': 7, 'light-switch': 8, 'break-in': 5, 'round-we-go': 5, 'key-catcher': 4,
    'slide-the-bell': 6, 'which-sum': 10, 'crowd-control': 5, 'four-boxes': 7, 'judge-the-claim': 15, 'line-them-up': 9, 'lucky-dip': 8, 'fill-the-shape': 10, 'chance-machine': 11, 'still-going': 6, 'given-that': 11, 'balance-point': 6,
    'branch-line': 13, 'sprint-planner': 8, 'code-jumble': 13, 'trace-the-tracks': 10, 'case-file': 12, 'stunt-doubles': 6, 'pass-it-on': 12, 'how-many-each': 11, 'state-hopper': 6, 'on-the-edge': 4, 'blueprint': 5,
    'sleigh-bot': 5, 'wobble-or-lock': 8, 'snow-route': 5, 'steady-arm': 5, 'dont-fall-over': 4, 'name-tags': 4, 'link-by-link': 9, 'turning-point': 5, 'doughnut-map': 6, 'stack-it': 6, 'spin-then-move': 5, 'turn-it-up': 7, 'robot-chatter': 7
  }, exams = { EE302: '2027-01-08T12:30', EE304: '2027-01-12T15:30', EE308: '2027-01-18T12:30', CS422: '2027-01-19T09:30' };
  const need = id => log[id] ? log[id].w : 1;
  const weight = g => { const d = (new Date(exams[g.mod]) - Date.now()) / 864e5, live = Object.values(exams).some(e => new Date(e) > Date.now()); return (worth[g.id] || 5) * (live && d < 0 ? 0 : 1 + 3 * Math.exp(-Math.max(d, 0) / 6)) * (.15 + need(g.id)); };
  function learn(id, n, ok) {
    const l = log[id] || { w: 1, m: [] }; l.w = +(l.w * .6 + (ok ? 0 : .8)).toFixed(3); l.m = l.m.filter(x => x !== n); if (!ok) l.m.push(n); log[id] = l;
    try { localStorage.setItem('arcade-log', JSON.stringify(log)); } catch (e) {}
  }
  // Quick mix: likely and shaky topics first, never the same game twice, spread over the modules
  function mixed(count, r) {
    const used = {}, left = games.filter(g => mods[g.mod]), out = [];
    while (out.length < count && left.length) {
      const w = left.map(g => weight(g) * Math.pow(.35, used[g.mod] || 0)); let t = r() * w.reduce((a, b) => a + b), i = 0; if (!w.some(x => x)) break;
      while (i < left.length - 1 && (t -= w[i]) > 0) i++;
      const g = left.splice(i, 1)[0], m = (log[g.id] || { m: [] }).m; used[g.mod] = (used[g.mod] || 0) + 1;
      out.push({ id: g.id, n: m.length && r() < .7 ? kit.pick(r, m) : kit.int(r, 0, g.rounds - 1), v: 0 });
    }
    return kit.mix(r, out);
  }
  const A = () => Arcade; // pictures are added later, by see.js
  const save = () => { try { localStorage.setItem('arcade-best', JSON.stringify(best)); } catch (e) {} };
  let st = null, slipped = false, over = false, failed = '', demo = 0, reveal = null, stopFn = null;

  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // best[id]: 0 not started, 1 started, 2 at least 70% right first time, 3 all right first time, 4 all right in exam mode
  const level = ['Not started', 'Started', 'Mostly right', 'All right first time', 'Exam mode passed'];
  const stars = n => `<span class="lvl l${n}">${level[n]}</span>`;

  const kit = {
    int: (r, a, b) => a + Math.floor(r() * (b - a + 1)),
    pick: (r, a) => a[Math.floor(r() * a.length)],
    mix(r, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    el(parent, tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; parent.append(e); return e; },
    bin: (v, w = 8) => v.toString(2).padStart(w, '0'),
    hex: (v, w = 2) => '0x' + v.toString(16).toUpperCase().padStart(w, '0'),
    // options: [{t:text, ok:true}|{t, why}] ; then() runs once the right one is tapped
    choose(parent, opts, api, then, cls = '') {
      const box = kit.el(parent, 'div', 'opts ' + cls);
      const bs = opts.map(o => {
        const b = kit.el(box, 'button', 'opt', o.t);
        b.onclick = () => {
          if (o.ok) { bs.forEach(x => x.disabled = true); b.classList.add('yes'); api.hush(); then(); }
          else { b.disabled = true; b.classList.add('no'); api.slip(o.why || 'Not that one. Try again.'); }
        };
        return b;
      });
      return () => bs[opts.findIndex(o => o.ok)].click();
    },
    // a register: eight bit cells, b7 on the left. Returns {get,set,lock}
    bulbs(parent, value, tap) {
      const row = kit.el(parent, 'div', 'row8'); let v = value, locked = !tap;
      const bs = []; for (let i = 7; i >= 0; i--) { const b = kit.el(row, 'button', 'bitcell'); b.onclick = () => { if (!locked) { v ^= 1 << i; draw(); tap && tap(v); } }; bs[i] = b; }
      const draw = () => bs.forEach((b, i) => {
        const on = v >> i & 1; b.disabled = locked; b.classList.toggle('one', !!on); b.setAttribute('aria-label', `Bit ${i} is ${on}`);
        b.innerHTML = `<small>b${i}</small>${on}`;
      });
      draw(); return { get: () => v, set(x) { v = x; draw(); }, lock() { locked = true; draw(); } };
    },
    stepper(parent, label, v, lo, hi, step, change) {
      const d = kit.el(parent, 'div', 'step tight', `<label>${label}</label><button aria-label="Less">&minus;</button><output></output><button aria-label="More">+</button>`);
      const [a, b] = d.querySelectorAll('button'), o = d.querySelector('output');
      const set = x => { v = Math.max(lo, Math.min(hi, +x.toFixed(3))); o.textContent = v; d.classList.remove('wrong'); change && change(v); };
      a.onclick = () => set(v - step); b.onclick = () => set(v + step); o.textContent = v;
      return { get: () => v, set, bad: () => d.classList.add('wrong'), box: d };
    },
    // a typed number. why(v) returns the hint for a wrong value
    ask(parent, label, answer, api, why, then, tol = 0) {
      const f = kit.el(parent, 'form', 'num', `<label for="n${++kit.id}">${label}</label><input id="n${kit.id}" inputmode="decimal" autocomplete="off"><button class="big">OK</button>`), i = f.querySelector('input');
      f.onsubmit = e => {
        e.preventDefault(); if (i.disabled) return; const v = parseFloat(i.value.replace(',', '.')); if (isNaN(v)) return;
        if (Math.abs(v - answer) <= tol + 1e-9) { i.disabled = true; f.querySelector('button').remove(); f.classList.add('done'); i.blur(); api.hush(); then(); }
        else { api.slip(typeof why === 'function' ? why(v) : why); i.select(); }
      };
      return () => { if (!i.disabled) { i.value = +answer.toFixed(4); f.requestSubmit(); } };
    },
    id: 0,
    // code with [[gaps]]; x are wrong pieces, hint(piece) explains a miss
    gaps(parent, code, x, r, api, hint, then) {
      const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), parts = code.split(/\[\[|\]\]/), ans = parts.filter((_, i) => i % 2); let at = 0;
      kit.el(parent, 'p', '', 'Choose the code for the highlighted gap.'); const pan = kit.el(parent, 'div', 'pan code'), box = kit.el(parent, 'div', 'opts two');
      const draw = () => pan.innerHTML = parts.map((s, i) => { if (!(i % 2)) return esc(s); const j = (i - 1) / 2; return `<span class="gap ${j < at ? 'fill' : j === at ? 'now' : ''}">${j < at ? esc(s) : '&nbsp;'}</span>`; }).join('');
      const tap = t => { if (at >= ans.length) return; if (t !== ans[at]) return api.slip(`Not <code>${esc(t)}</code> here. ${hint}`); at++; api.hush(); draw(); if (at === ans.length) { box.remove(); then(); } };
      kit.mix(r, [...new Set([...ans, ...x])]).forEach(t => { kit.button(box, `<code>${esc(t)}</code>`, () => tap(t), 'opt').style.flex = '0 1 auto'; }); draw();
      return () => { while (at < ans.length) tap(ans[at]); };
    },
    button(parent, text, fn, cls = 'big') { const b = kit.el(parent, 'button', cls, text); b.onclick = fn; return b; }
  };

  const api = {
    slip(h) {
      if (over || failed) return; slipped = true;
      if (st.cold) { // exam mode: one try, then the worked answer plays itself
        failed = h; $('board').inert = true; $('say').innerHTML = `<div class="bad">${h} The solution is shown above.</div>`; let left = 40;
        const t = setInterval(() => { if (over || !left--) clearInterval(t); else reveal && reveal(); }, 450); demo = t; return;
      }
      $('say').innerHTML = `<div class="bad">${h}</div>`; const q = st.q[st.n].id;
      if (A().pics[q]) kit.button($('say').firstChild, 'Show the diagram', () => { const b = kit.el($('say'), 'div', 'seein'); $('say').querySelector('.quiet').remove(); A().player(b, q); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 'quiet');
    },
    note(h) { if (failed) return; $('say').innerHTML = `<div class="ok">${h}</div>`; },
    hush() { if (!failed) $('say').innerHTML = ''; },
    onstop(f) { stopFn = f; },
    win(h) {
      if (over) return; over = true; const q = st.q[st.n], ok = !slipped; st.res[st.n] = ok ? 1 : 0; learn(q.id, q.n, ok);
      if (!ok && !q.v && !st.cold) st.q.splice(Math.min(st.n + 3, st.q.length), 0, { id: q.id, n: q.n, v: q.v + 1 });
      $('say').innerHTML = (failed ? `<div class="bad">${failed}</div>` : '') + `<div class="ok">${h}</div>`; $('show').hidden = true; $('go').hidden = false; dots();
      $('go').textContent = st.n + 1 < st.q.length ? 'Next' : 'Finish'; $('go').focus({ preventScroll: true });
      $('go').scrollIntoView({ block: 'nearest' });
    }
  };
  const dots = () => $('dots').innerHTML = st.q.map((q, i) => `<i class="${st.res[i] == null ? '' : st.res[i] ? 'y' : 'n'} ${q.v ? 're' : ''} ${i === st.n ? 'now' : ''}"></i>`).join('');
  function stop() { clearInterval(demo); failed = ''; $('board').inert = false; if (stopFn) stopFn(); stopFn = null; }
  function round() {
    stop(); slipped = false; over = false; api.hush(); $('board').innerHTML = ''; $('show').hidden = false; $('go').hidden = true; dots();
    const from = st.res[st.n]; if (from === 0) slipped = true;
    const q = st.q[st.n], g = games.find(x => x.id === q.id); let box = $('board');
    if (q.v) kit.el(box, 'p', 'again', 'You missed a round like this earlier. Same method, new numbers.');
    if (g !== st.g) { kit.el(box, 'p', 'cap', `${mods[g.mod][0]}: ${g.name}`); kit.el(box, 'details', '', `<summary>Method</summary>${g.idea}`).id = 'mixidea'; }
    box = kit.el(box, 'div'); reveal = g.make(q.n, box, api, rng(st.seed + st.n * 7919), kit);
    $('show').hidden = !reveal || st.cold; $('idea').hidden = !!st.cold || st.g.mod === 'mix'; $('remd').hidden = !!st.cold || !notes[st.g.id]; $('whyd').hidden = !!st.cold || !A().intro.of(st.g.id).length; $('seed').hidden = !!st.cold || !A().pics[st.g.id]; $('mode').hidden = !st.cold;
  }
  function finish() {
    stop(); const g = st.g, firsts = st.q.map((q, i) => [q, st.res[i]]).filter(([q]) => !q.v), all = firsts.length, got = firsts.filter(x => x[1]).length, s = got === all ? (st.cold ? 4 : 3) : got >= all * .7 ? 2 : 1;
    const old = best[g.id] || 0; if (s > old) { best[g.id] = s; save(); }
    st.end = true; $('say').innerHTML = ''; $('show').hidden = $('go').hidden = true; $('idea').open = $('seed').open = false; $('idea').hidden = false; $('seed').hidden = !A().pics[g.id]; $('remd').hidden = $('whyd').hidden = true; $('mode').hidden = true;
    const nx = suggest(g.id), weak = [...new Set(firsts.filter(x => !x[1]).map(([q]) => q.id))].map(i => games.find(x => x.id === i));
    $('board').innerHTML = `<div class="end">${stars(Math.min(s, 3))}<h3>${got} of ${all} right first time</h3><p>${s === 4 ? 'All right with no hints. Next, do its exam questions in the trainer.' : s === 3 ? 'Next, try exam mode: one attempt per round, no hints.' : st.cold ? 'Exam mode allows one attempt and no hints. Practise with hints again first.' : 'Repeat it with new numbers until every round is right first time.'}</p>${g.mod === 'mix' && weak.length ? `<p>Topics to practise: ${weak.map(x => `<a href="#${x.id}">${x.name}</a>`).join(', ')}.</p>` : ''}<p><button class="big" id="again">Repeat</button>${g.mod !== 'mix' && !g.free ? ' <button class="big alt" id="cold">Exam mode</button>' : ''}</p><div id="recall"></div>${notes[g.id] ? `<details class="facts"><summary>Key facts</summary>${note(g.id)}</details>` : ''}<p><a href="#${nx.id}">Next topic: ${nx.name}</a> &nbsp; <a href="#plan">Learning plan</a> &nbsp; <a href="#home">All topics</a></p></div>`;
    A().intro.recall($('recall'), g.id); $('again').onclick = () => begin(g); if ($('cold')) $('cold').onclick = () => begin(g, null, true);
  }
  // "Remember this": [steps to know, usual mistake, what the exam asks] from g-notes.js
  const note = id => { const x = notes[id]; return !x ? '' : `<div class="rem"><b>Key facts</b><ul>${x[0].map(t => `<li>${t}</li>`).join('')}</ul><p><b>Usual mistake:</b> ${x[1]}</p><p><b>In the exam:</b> ${x[2]}</p></div>`; };
  const suggest = not => { const gs = games.filter(g => g.id !== not && mods[g.mod]); return not || Object.keys(log).length ? gs.reduce((a, g) => weight(g) > weight(a) ? g : a) : gs[0]; };
  function begin(g, keep, cold) { if (!(st = keep)) { const seed = Math.random() * 1e9 | 0; st = { g, seed, cold, n: 0, res: [], q: g.mod === 'mix' ? mixed(g.rounds, rng(seed)) : Array.from({ length: g.rounds }, (_, n) => ({ id: g.id, n, v: 0 })) }; } round(); }
  function route() {
    const g = games.find(x => '#' + x.id === location.hash); stop();
    const pg = !g && pages[location.hash.slice(1)]; $('home').hidden = !!(g || pg); $('game').hidden = !g; $('page').hidden = !pg; scrollTo(0, 0);
    if (pg) { st = null; $('pname').textContent = pg.name; pg.draw($('pbody')); return; }
    if (!g) { st = null; home(); return; }
    $('gname').textContent = g.name; $('game').style.setProperty('--c', colour(g.mod)); $('ideatext').innerHTML = g.idea; const pic = A().pics[g.id]; $('seebox').innerHTML = ''; $('seed').open = false; if (pic) A().player($('seebox'), g.id); $('idea').open = false; $('remd').open = $('whyd').open = false; $('whybox').innerHTML = ''; A().intro.why($('whybox'), g.id); $('remtext').innerHTML = note(g.id);
    const k = hot && hot.id === g.id && hot.q ? { g, seed: hot.seed, n: hot.n, res: hot.res, q: hot.q, cold: hot.cold } : null; hot = null; begin(g, k);
    $('lesson').innerHTML = ''; $('game').classList.toggle('intro', !k && A().intro.start($('lesson'), g, () => { $('game').classList.remove('intro'); begin(g); }));
  }
  function home() {
    const n = suggest(); $('next').href = '#' + n.id; $('next').innerHTML = `<small>Suggested next: ${n.mod}</small>${n.name}`;
    $('stalls').innerHTML = Object.entries(mods).map(([c, [name, col]]) => {
      const gs = games.filter(g => g.mod === c).sort((a, b) => A().intro.marks(b.id) - A().intro.marks(a.id)), when = new Date(exams[c]).toLocaleString('en-IE', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      return `<section class="mod" id="${c.toLowerCase()}" style="--c:${col}"><h3>${c} ${name}<span>Exam ${when}</span></h3><div class="rows">${gs.map(g => `<a class="rowlink" href="#${g.id}"><span><b>${g.name}</b><small>${g.tag}</small><small class="chance">${A().intro.row(g.id)}</small></span>${stars(best[g.id] || 0)}</a>`).join('')}</div></section>`;
    }).join('');
  }
  let hot = null;
  return {
    kit, games, mods, notes, note, pages, stars: id => best[id] || 0, exams, mixed, weight, learn, add: g => games.push(g),
    start() {
      $('go').onclick = () => { $('idea').open = $('seed').open = false; if (++st.n < st.q.length) { round(); scrollTo(0, 0); } else finish(); };
      $('show').onclick = () => { slipped = true; reveal && reveal(); };
      addEventListener('hashchange', route);
      const h = window.claude && window.claude.hot;
      if (h && h.snapshot) h.snapshot(() => st && !st.end ? { id: st.g.id, seed: st.seed, n: st.n, res: st.res, q: st.q, cold: st.cold } : {});
      const boot = d => { hot = d && d.id ? d : null; route(); };
      if (h && h.ready) h.ready(boot); else boot(h && h.data);
    }
  };
})();
