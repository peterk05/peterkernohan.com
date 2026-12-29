// Study blocks: the time put in and what was pulled from memory during it. No page code.
// A block: { key, at, min, tried, right, recall, got, missed[] }. tried = questions answered without notes, recall = what was written from memory.
// Depth decides the colour on the wall. Time alone, which includes reading solutions, stays pale. Recalling darkens it, and applying it to a question darkens it most.
const Study = (() => {
  const DAY = 864e5, GAPS = [1, 3, 7, 14];                             // days until a topic is worth recalling again, by how many days it has been recalled on
  const iso = t => { const d = new Date(t), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const noon = d => new Date(d + 'T12:00').getTime(), next = d => iso(noon(d) + DAY);
  const depth = b => b.tried > 0 ? 3 : b.recall || b.cards ? 2 : 1;
  const elapsed = (a, t = Date.now()) => !a ? 0 : (a.held || 0) + (a.since ? Math.max(0, t - a.since) : 0);   // milliseconds, without pauses
  const pulled = b => (b.right || 0) + (b.cards || 0) + (b.recall ? Math.max(1, b.got || 0) : 0);
  const sum = L => ({ min: L.reduce((a, b) => a + b.min, 0), pulled: L.reduce((a, b) => a + pulled(b), 0), n: L.length, deep: L.filter(b => depth(b) > 1).reduce((a, b) => a + b.min, 0) });
  const on = (B, d) => B.filter(b => iso(b.at) === d).sort((a, b) => a.at - b.at);
  // One column a day, from the first block (or a week ago at most) to the last exam, 10 to 35 days
  function wall(B, exams, t = Date.now()) {
    const now = iso(t), last = Math.max(t, ...exams.filter(isFinite)), first = Math.min(t, ...B.map(b => b.at)); let a = iso(first), z = iso(last);
    if ((noon(z) - noon(a)) / DAY > 34) z = iso(noon(a) + 34 * DAY); if (z < now) { z = now; a = iso(noon(z) - 34 * DAY); } while ((noon(z) - noon(a)) / DAY < 9) z = next(z);
    const D = []; for (let d = a; d <= z; d = next(d)) D.push({ d, now: d === now, past: d < now, blocks: on(B, d) }); return D;
  }
  // Topics whose memory is due a test: started, last recalled a while ago, most overdue first
  function due(T, me, t = Date.now(), exam = {}) {
    const R = me.results || [], B = me.blocks || [];
    return T.filter(x => !(me.skip && me.skip[x.key])).map(x => {
      const E = B.filter(b => b.key === x.key && depth(b) > 1).concat(R.filter(r => r.what === x.key)), days = [...new Set(E.map(e => iso(e.at)))].sort(); if (!days.length) return null;
      const ago = Math.round((noon(iso(t)) - noon(days[days.length - 1])) / DAY), left = exam[x.course] ? (exam[x.course] - t) / DAY : 99, late = left > 0 && left < 3 && ago ? Math.max(0, ago - 1) : ago - GAPS[Math.min(days.length, GAPS.length) - 1], b = B.filter(b => b.key === x.key && b.missed && b.missed.length).sort((a, b) => b.at - a.at)[0];
      return { t: x, ago, late, missed: b ? b.missed : [] };
    }).filter(x => x && x.late >= 0).sort((a, b) => b.late - a.late || b.t.score - a.t.score);
  }
  // Points go to thinking, never to time or reading: a card, keyword or line from memory 2, a question right 3 (tried 1), a page of recall 10,
  // a marked problem 10 and 2 a mark, a connection 20 (tried 5). Worked out from what is saved, so nothing is counted twice
  const points = (B, R = [], E = []) => Math.round(B.reduce((a, b) => a + 2 * (b.cards || 0) + 3 * (b.right || 0) + Math.max(0, (b.tried || 0) - (b.right || 0)) + (b.recall ? 10 : 0), 0) + R.reduce((a, r) => a + 10 + 2 * r.got, 0) + E.reduce((a, e) => a + (e.got >= 1 ? 20 : 5), 0));
  // Today against the best earlier day
  function bests(B, t = Date.now()) { const d = iso(t), by = [...new Set(B.map(b => iso(b.at)))].filter(x => x !== d).map(x => sum(on(B, x))), m = k => Math.max(0, ...by.map(x => x[k])), n = sum(on(B, d)); return [['Pulled from memory in a day', n.pulled, m('pulled'), ''], ['Time recalling or applying in a day', n.deep, m('deep'), 'min']]; }
  return { points, bests, iso, depth, elapsed, pulled, sum, on, wall, due, DAY };
})();
if (typeof module !== 'undefined') module.exports = Study;
