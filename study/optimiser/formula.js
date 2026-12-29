// THE FORMULA. Turns past papers and a student's own answers into "study this next". No page code in here.
// Change numbers in SETTINGS, change rules in the functions, and add a line to VERSIONS.
// pipeline/test.js checks it. Run that after every change.
//
// course: { id, name, when:'2027-01-08T12:30', answer: questions to answer (0 = all), since: first year of the current format (0 = work it out),
//           weight, by: who sets the next paper, topics:[{id, name, h, needs:[topic ids to learn first], lean, links:[{t,u}]}],
//           papers:[{id, y, m, label, by, sealed, answer, qs:[{must, p:{topicId: marks}}]}] }
// me:     { settings, level:{key:0|.5|1}, chance:{key:%}, skip:{key:1}, results:[{id, what:key or course id, got, of, min, said, at}] }   key = course id + '/' + topic id
const Formula = (() => {
  const SETTINGS = {
    hours: 3,        // study hours a day
    start: '',       // first study day, '' = today
    goal: 65,        // average wanted
    known: 78,       // % of a topic's marks you get once you have learned it. A judgement until your results replace it
    guess: 15,       // % on a topic you haven't studied
    surprise: 10,    // % of the way each score is pulled towards an even split
  };
  const PRIOR = 4;       // how strongly a topic's chance leans on its plain long-run rate (tested)
  const SAME = 8;        // how many papers one by the same examiner counts for (tested on one course only: error 25 without it, 22 with it)
  const SWING = { all: 5, one: 6, marking: 4, fresh: 5 };   // how far marks move for reasons other than topics, out of 100. Judgements. fresh: when the lecturer has set none of the papers, shrinking as they set more (on the course tested, half the hours then covered 67% of the marks and not 75%)
  const TRUST = 6;       // your results count fully against `known` once there are about this many
  const REPAIR = .3;     // share of a topic's hours to fix it when results show it hasn't stuck

  const VERSIONS = [
    ['26 December 2026', 'A tutor you can ask. It knows the plan, the scores and your progress, and says when it isn\'t sure.'],
    ['26 December 2026', 'A Progress page that shows every topic at once. Covered and tested are counted separately. A practice mark now updates the topic it belongs to.'],
    ['26 December 2026', 'Every course can say who set each paper and who sets this year\'s. Papers by the same lecturer count for more, and a new lecturer makes the forecast less certain.'],
    ['26 December 2026', 'New look, with a home page and one next step first.'],
    ['26 December 2026', 'Works for any course. Each course now tests the formula on its own past papers and says how well it did.'],
    ['26 December 2026', 'Marks are forecast by answering past papers question by question, including which questions you would leave out. Hours are shared across exams by marks gained per hour, and a topic brings along whatever it builds on.'],
    ['26 December 2026', 'Every topic scored by chance and usual marks. Ten other ideas were tested on 44 past papers and dropped.'],
    ['25 December 2026', 'First version, where recent papers counted more. Replaced, because that made the forecast worse.'],
  ];
  const IDEAS = [
    ['Question types inside a topic', 'The score says a topic will come up, but not which kind of question. That needs parts tagged in more detail.'],
    ['Tune the formula on more subjects', 'The weights were chosen on four engineering and computing courses. More courses would show which settings hold everywhere.'],
    ['A shared library of courses', 'So one student reads in the papers and the rest of the class can use them. For now, a course can be passed on as text.'],
    ['Coursework', 'Set the goal for the whole module, with coursework marks already counted.'],
  ];

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  const cfg = me => Object.assign({}, SETTINGS, me && me.settings), key = (c, t) => c.id + '/' + (t.id || t);
  const time = p => p.y * 12 + (p.m || 1), sorted = c => c.papers.filter(p => p.qs.length).slice().sort((a, b) => time(a) - time(b));

  // ---- 1. Which papers count: the current format only. If the course doesn't say, it is the latest run of papers with the same number of questions
  function era(c) {
    const P = sorted(c); if (c.since) return P.filter(p => p.y >= c.since);
    const n = P.length && P[P.length - 1].qs.length; let i = P.length; while (i && P[i - 1].qs.length === n) i--;
    return P.slice(i);
  }
  const share = p => { const o = {}; let n = 0; p.qs.forEach(q => { for (const t in q.p) { o[t] = (o[t] || 0) + q.p[t]; n += q.p[t]; } }); for (const t in o) o[t] *= 100 / n; return o; };

  // ---- Who set a paper. Names are matched on surnames, so "Dr Jane Smith" and "J. Smith and Lee" share a lecturer
  const names = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/\s*(?:,|;|&|\/|\+|\band\b)\s*/).map(x => x.replace(/[.]/g, ' ').trim().split(/\s+/)).map(w => w[w.length - 1].length > 1 ? w[w.length - 1] : w.length > 1 && w[0].length > 1 ? w.join(' ') : '').filter(Boolean);
  const sameBy = (a, b) => { const x = names(a); return names(b).some(n => x.includes(n)); };
  // Weight of each paper. If one lecturer set them all it changes nothing. The total is capped, so it can't make few papers look like many
  function weights(P, by) {
    const own = P.map(p => sameBy(p.by, by)), n = own.filter(Boolean).length; if (!n || n === P.length) return P.map(() => 1);
    const w = own.map(o => o ? SAME : 1), W = w.reduce((a, b) => a + b, 0), k = Math.min(1, 2 * P.length / W); return w.map(x => x * k);
  }
  // own: papers in the current format by this year's lecturer. named: papers that say who set them. extra: added uncertainty in the mark
  function setter(c) {
    const P = era(c), named = P.filter(p => names(p.by).length).length, known = names(c.by).length > 0, own = P.filter(p => sameBy(p.by, c.by)).length;
    return { by: c.by || '', known, own, of: P.length, named, less: known && named > 0 && own < 3 && own < P.length, extra: known && named ? SWING.fresh / (1 + (own === P.length ? 1e9 : own)) : 0 };
  }

  // ---- 2. Chance and usual marks for each topic, from a list of papers
  function forecast(c, P, by) {
    const S = P.map(share), w = weights(P, by), W = w.reduce((a, b) => a + b, 0), out = {};
    c.topics.forEach(t => {
      let x = 0, n = 0, y = 0; S.forEach((s, i) => { if (s[t.id]) { x += w[i]; n++; y += w[i] * s[t.id]; } });
      out[t.id] = { chance: (x + PRIOR * (n + .5) / (P.length + 1)) / (W + PRIOR), size: x ? y / x : 3 };
    });
    return out;
  }
  function toScores(f, surprise) {
    const ids = Object.keys(f), sum = ids.reduce((a, t) => a + f[t].chance * f[t].size, 0), w = surprise / 100, o = {};
    ids.forEach(t => { o[t] = (1 - w) * 100 * f[t].chance * f[t].size / sum + w * 100 / ids.length; }); return o;
  }
  // Everything the page shows about a course's topics. Papers kept unseen count in the numbers, but not in "seen in"
  const memo = new WeakMap();      // topics don't depend on progress, so one tap doesn't work them out again. Courses are replaced, never changed in place
  function topics(c, me) {
    const k = JSON.stringify([cfg(me).surprise, me && me.chance]), m = memo.get(c); if (m && m.k === k) return m.T.map(t => ({ ...t }));
    const T = work(c, me); memo.set(c, { k, T }); return T.map(t => ({ ...t }));
  }
  function work(c, me) {
    const P = era(c), f = forecast(c, P, c.by), open = P.filter(p => !p.sealed).map(share), s = cfg(me).surprise;
    if (me && me.chance) c.topics.forEach(t => { const o = me.chance[key(c, t)]; if (o != null) f[t.id].chance = o / 100; });
    const sc = toScores(f, s), bag = {}; let seed = 11; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let b = 0; P.length && b < 120; b++) { const g = toScores(forecast(c, P.map(() => P[Math.floor(R() * P.length)]), c.by), s); for (const t in g) (bag[t] ||= []).push(g[t]); }
    return c.topics.map(t => { const v = (bag[t.id] || [0]).sort((a, b) => a - b); return { ...t, key: key(c, t), course: c.id, chance: f[t.id].chance, size: f[t.id].size, score: sc[t.id], lo: Math.min(sc[t.id], v[Math.floor(v.length * .05)]), hi: Math.max(sc[t.id], v[Math.floor(v.length * .95)]), seen: open.filter(x => x[t.id]).length, of: open.length, used: P.length }; });
  }

  // ---- 3. Does it work on this course? Forecast each paper from the earlier ones only
  function replay(c, surprise = SETTINGS.surprise) {
    const P = era(c), rows = [], cal = [];
    P.forEach((p, i) => {
      if (i < 2) return;
      const H = P.slice(0, i), f = forecast(c, H, p.by), s = toScores(f, surprise), y = share(p), last = share(H[i - 1]), T = c.topics, even = 100 / T.length;
      const err = g => mean(T.map(t => (g(t) - (y[t.id] || 0)) ** 2)), tot = T.reduce((a, t) => a + t.h, 0);
      T.forEach(t => cal.push([f[t.id].chance, y[t.id] ? 1 : 0]));
      const half = val => { let b = tot / 2, g = 0; T.slice().sort((a, z) => val(z) / z.h - val(a) / a.h).forEach(t => { const z = Math.min(1, b / t.h); if (z > 0) { g += z * (y[t.id] || 0); b -= z * t.h; } }); return g; };
      rows.push({ id: p.id, label: p.label, sealed: p.sealed, from: i, own: names(p.by).length && H.some(q => names(q.by).length) ? H.filter(q => sameBy(q.by, p.by)).length : null, err: err(t => s[t.id]), even: err(() => even), last: err(t => last[t.id] || 0), half: half(t => s[t.id]) });
    });
    const part = f => { const v = rows.filter(r => r.own != null && f(r.own)); return { n: v.length, half: mean(v.map(r => r.half)) }; };
    return { fresh: part(o => !o), again: part(o => o > 0), rows, cal, n: rows.length, half: mean(rows.map(r => r.half)), worst: Math.min(...rows.map(r => r.half)), gain: rows.length ? 1 - mean(rows.map(r => r.err)) / mean(rows.map(r => r.even)) : 0, last: rows.length ? 1 - mean(rows.map(r => r.err)) / mean(rows.map(r => r.last)) : 0 };
  }
  const bands = cal => [[0, .2], [.2, .4], [.4, .6], [.6, .8], [.8, .9], [.9, 1.01]].map(([a, b]) => { const v = cal.filter(x => x[0] >= a && x[0] < b); return { lo: a, hi: Math.min(1, b), n: v.length, said: mean(v.map(x => x[0])), came: mean(v.map(x => x[1])) }; }).filter(b => b.n);

  // ---- 4. What you would get on a topic, from its status and your results
  const level = (k, me) => (me.level && me.level[k]) || 0;             // 0 not started, .5 part way, 1 learned
  const tries = (k, me) => (me.results || []).filter(r => r.what === k).sort((a, b) => a.at - b.at).slice(-3).map(r => 100 * r.got / r.of);
  function known(me) {
    const r = (me.results || []).filter(x => level(x.what, me) === 1).map(x => 100 * x.got / x.of), k = cfg(me).known;
    return (k * TRUST + r.reduce((a, b) => a + b, 0)) / (TRUST + r.length);
  }
  function pace(T, me) {                                                // your real hours over the estimated hours, on learned topics
    let est = 6, real = 6;
    T.forEach(t => { const m = (me.results || []).filter(r => r.what === t.key && r.min).concat((me.blocks || []).filter(b => b.key === t.key)).reduce((a, r) => a + r.min / 60, 0); if (level(t.key, me) === 1 && m) { est += t.h; real += m; } });
    return clamp(real / est, .4, 2.5);
  }
  function now(k, me, K = known(me)) {
    const c = cfg(me), base = c.guess + (K - c.guess) * level(k, me), r = tries(k, me);
    return r.length ? (base + r.reduce((a, b) => a + b, 0)) / (1 + r.length) : base;
  }
  const after = (k, me, K = known(me)) => Math.max(K, now(k, me, K));   // once the plan's hours on it are done
  const shaky = (k, me, K = known(me)) => level(k, me) === 1 && now(k, me, K) < K - 10;
  // Where a topic stands. tested = learned, with practice marks to show for it. low = learned, but the practice marks say otherwise
  function status(k, me, K = known(me)) { const l = level(k, me); return l === 1 ? shaky(k, me, K) ? 'low' : tries(k, me).length ? 'tested' : 'learned' : l ? 'learning' : 'none'; }
  // Share of an exam's expected marks in each state, out of 100. Covered = learned or tested
  function coverage(T, me, K = known(me)) {
    const o = { tested: 0, learned: 0, low: 0, learning: 0, none: 0, n: T.length, done: 0 }, W = T.reduce((a, t) => a + t.score, 0) || 1;
    T.forEach(t => { const s = status(t.key, me, K); o[s] += 100 * t.score / W; if (s === 'tested' || s === 'learned') o.done++; });
    o.covered = o.tested + o.learned; return o;
  }
  const left = (t, me, p, K) => t.h * p * (level(t.key, me) < 1 ? 1 - level(t.key, me) : shaky(t.key, me, K) ? REPAIR : 0);

  // ---- 5. Mark on an exam: answer every past paper in the current format, best questions only
  function paperMark(p, answer, acc, guess) {
    const q = p.qs.map(q => { let a = 0, n = 0; for (const t in q.p) { n += q.p[t]; a += q.p[t] * (t === 'other' ? guess : acc(t)); } return { a, n, must: q.must }; }).filter(q => q.n);
    const must = q.filter(x => x.must), rest = q.filter(x => !x.must).sort((x, y) => y.a / y.n - x.a / x.n), k = p.answer || answer;
    const u = must.concat(k ? rest.slice(0, Math.max(0, k - must.length)) : rest);
    return u.reduce((a, x) => a + x.a, 0) / u.reduce((a, x) => a + x.n, 0);
  }
  function model(c, T, me) {
    const P = era(c), g = cfg(me).guess; let w = weights(P, c.by); const W = w.reduce((a, b) => a + b, 0); w = w.map(x => x / W);
    c.topics.forEach(t => {                                            // a chance changed by hand reweights the papers to match it
      const o = me.chance && me.chance[key(c, t)]; if (o == null) return;
      const has = P.map(p => p.qs.some(q => q.p[t.id])), a = w.reduce((x, y, i) => x + (has[i] ? y : 0), 0), v = clamp(o / 100, .01, .99);
      if (a > 0 && a < .999) w = w.map((y, i) => y * (has[i] ? v / a : (1 - v) / (1 - a)));
    });
    // Few papers: lean on the scores instead. Papers with no question structure: use the scores alone, which leaves out the benefit of choosing questions
    const fresh = setter(c).extra, lean = P.every(p => p.qs.length < 2) ? 1 : PRIOR / (P.length + PRIOR);
    return acc => {
      const m = P.map(p => paperMark(p, c.answer, acc, g)), avg = m.reduce((a, v, i) => a + v * w[i], 0), lin = T.reduce((a, t) => a + t.score * acc(t.id), 0) / 100;
      return { mark: lean * lin + (1 - lean) * avg, sd: Math.sqrt(m.reduce((a, v, i) => a + w[i] * (v - avg) ** 2, 0) + fresh ** 2), papers: P.map((p, i) => ({ id: p.id, label: p.label, sealed: p.sealed, mark: m[i] })) };
    };
  }
  function shift(id, me) {                                             // full papers you have sat, against what was forecast for them
    const r = (me.results || []).filter(x => x.what === id && x.said != null).slice(-3).map(x => 100 * x.got / x.of - x.said);
    return r.reduce((a, b) => a + b, 0) / (r.length + 1);
  }
  const phi = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2), p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  const average = E => { const W = E.reduce((a, e) => a + e.w, 0); return W ? E.reduce((a, e) => a + e.w * e.mark, 0) / W : 0; };
  function odds(goal, E) {
    const W = E.reduce((a, e) => a + e.w, 0) || 1, v = E.reduce((a, e) => a + (e.w / W) ** 2 * (e.sd ** 2 + SWING.one ** 2 + SWING.marking ** 2), 0) + SWING.all ** 2;
    return phi((average(E) - goal) / Math.sqrt(v));
  }

  // ---- 6. The plan: always take the topic (or pair) that adds the most marks per hour and still fits before its exam
  const day = 864e5;
  function plan(courses, me, at = Date.now()) {
    const c = cfg(me), K = known(me), begin = Math.max(at, c.start ? new Date(c.start + 'T09:00').getTime() : 0);
    const E = courses.filter(x => x.topics.length && era(x).length).map(x => { const T = topics(x, me), t = x.when ? new Date(x.when).getTime() : Infinity; return { id: x.id, name: x.name, t, over: t <= at, w: x.weight || 1, T, f: model(x, T, me), cap: Math.max(0, (Math.min(t, begin + 60 * day) - begin) / day) * c.hours, shift: shift(x.id, me), used: 0 }; }).sort((a, b) => a.t - b.t);
    const all = E.flatMap(e => e.T), p = pace(all, me), pick = new Set(), order = [], W = E.reduce((a, e) => a + e.w, 0) || 1;
    const acc = (e, x) => t => { const k = e.id + '/' + t; return pick.has(k) || (x && x.includes(k)) ? after(k, me, K) : now(k, me, K); }, mk = (e, x) => e.f(acc(e, x)).mark * e.w / W * E.length;
    const today = E.map(e => ({ id: e.id, w: e.w, ...e.f(acc(e)) }));
    const H = {}; all.forEach(t => { H[t.key] = left(t, me, p, K); });
    const fits = (e, h) => { let sum = 0; for (const x of E) { sum += x.used + (x === e ? h : 0); if (x.t >= e.t && !x.over && sum > x.cap + 1e-6) return false; } return true; };
    const search = e => {
      const base = mk(e), L = e.T.filter(t => !pick.has(t.key) && !(me.skip && me.skip[t.key]) && H[t.key] > .01).map(t => t.key), out = [];
      const first = (k, seen = []) => { if (seen.includes(k)) return seen; const t = e.T.find(t => t.key === k); (t && t.needs || []).forEach(n => { const q = e.id + '/' + n; if (L.includes(q) && !seen.includes(q) && q !== k) first(q, seen); }); if (!seen.includes(k)) seen.push(k); return seen; };   // what it builds on comes with it
      const add = (...top) => { const ks = top.reduce((a, k) => first(k, a), []), h = ks.reduce((a, k) => a + H[k], 0), g = mk(e, ks) - base; if (g > .01) out.push({ ks, h, g, r: g / h - (ks.length - 1) * 1e-9 }); };
      L.forEach((k, i) => { add(k); L.slice(i + 1).forEach(q => add(k, q)); }); return out.sort((a, b) => b.r - a.r);
    };
    E.forEach(e => { e.next = e.over ? [] : search(e); });
    for (;;) {
      let b = null, be = null; E.forEach(e => { const x = e.next.find(x => fits(e, x.h)); if (x && (!b || x.r > b.r)) { b = x; be = e; } });
      if (!b) break;
      const needs = (x, y) => { const t = be.T.find(t => t.key === x); return (t.needs || []).includes(y.split('/')[1]); };
      b.ks.sort((x, y) => needs(x, y) ? 1 : needs(y, x) ? -1 : 0).forEach(k => { const m0 = mk(be); pick.add(k); order.push({ key: k, course: be.id, h: H[k], gain: mk(be) - m0, pair: b.ks.find(y => y !== k && !needs(k, y)) || null }); });
      be.used += b.h; be.next = search(be);
    }
    const done = E.map(e => ({ id: e.id, w: e.w, ...e.f(acc(e)) })), fix = (m, i) => ({ ...m, mark: clamp(m.mark + E[i].shift, 0, 100) }), A = today.map(fix), B = done.map(fix);
    const gaps = E.filter(e => !e.over && e.t > begin).map(e => ({ course: e.id, t: e.t, cap: e.cap, items: [] })); let t = 0;
    E.flatMap(e => order.filter(o => o.course === e.id)).forEach(o => { const g = gaps.find(g => t < g.cap - 1e-6) || gaps[gaps.length - 1]; t += o.h; if (g) g.items.push(o); });
    return { E, all, today: A, done: B, avgNow: average(A), avgThen: average(B), odds: odds(c.goal, B), gaps, picked: pick, order, hours: t, cap: gaps.length ? gaps[gaps.length - 1].cap : 0, need: all.filter(x => !E.find(e => e.id === x.course).over).reduce((a, x) => a + H[x.key], 0), known: K, pace: p, cfg: c };
  }
  return { status, coverage, tries, setter, names, sameBy, SETTINGS, VERSIONS, IDEAS, key, era, share, topics, forecast, toScores, replay, bands, plan, now, after, known, level, left, shaky, paperMark, cfg, clamp, mean };
})();
if (typeof module !== 'undefined') module.exports = Formula;
