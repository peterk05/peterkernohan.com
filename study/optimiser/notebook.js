// The pen-and-paper notebook, tracked: one page a topic, with its keywords plain, highlighted, struck once, then scribbled out. No page code.
// A page: { key, w: day written, pg: page number in the real notebook, k: { word: [day highlighted, [days known]] }, c: { card: [days known] }, x: { d, had, of, redo }, own: [words added] }
// Knowing something once is not enough: it takes two different days before it is scribbled out for good, and missing it brings it back.
const Notebook = (() => {
  const words = (rec, pack) => [...new Set([...(pack ? pack.k : []), ...((rec && rec.own) || [])])];
  const word = (rec, w) => { const v = rec && rec.k && rec.k[w]; return !v ? 0 : v[1].length > 1 ? 3 : v[1].length ? 2 : v[0] ? 1 : 0; };       // 0 plain, 1 highlighted, 2 struck once, 3 scribbled out
  const add = (L, d) => L.includes(d) ? L : L.concat(d);
  const setWord = (rec, w, how, d) => { const v = (rec.k || {})[w] || [0, []], n = how === 'hl' ? [d, v[1]] : how === 'knew' ? [v[0] || d, add(v[1], d)] : how === 'off' ? [0, []] : [v[0] || d, []]; return { ...rec, k: { ...rec.k, [w]: n } }; };
  const setCard = (rec, i, knew, d) => ({ ...rec, c: { ...rec.c, [i]: knew ? add((rec.c || {})[i] || [], d) : [] } });
  const card = (rec, i) => Math.min(2, (((rec && rec.c) || {})[i] || []).length);                                                         // 0 to learn, 1 known once, 2 scribbled out
  const deck = (rec, pack, d) => pack.c.map((_, i) => i).filter(i => card(rec, i) < 2 && !(((rec && rec.c) || {})[i] || []).includes(d));     // what is left to do today
  const later = (rec, w, d) => word(rec, w) === 2 && rec.k[w][1].includes(d);                                                               // known today, so it has to wait for another day
  // How far each kind of work has got on a topic, 0 to 1
  function steps(rec, pack, B, R) {
    const W = words(rec, pack), n = W.length || 1, x = rec && rec.x, C = pack ? pack.c.length : 0, mean = R.length ? R.slice().sort((a, b) => b.at - a.at)[0] : null;
    return [
      ['written', 'Written', rec && rec.w ? 1 : 0], ['hl', 'Highlighted', W.filter(w => word(rec, w) > 0).length / n], ['out', 'Scribbled out', W.reduce((a, w) => a + Math.max(0, word(rec, w) - 1) / 2, 0) / n],
      ['apart', 'Taken apart', x ? x.redo ? 1 : .5 : 0], ['cards', 'Cards', C ? pack.c.reduce((a, _, i) => a + card(rec, i) / 2, 0) / C : 0],
      ['recall', 'Recalled', Math.min(1, new Set(B.filter(b => b.recall).map(b => Study.iso(b.at))).size / 2)], ['apply', 'Questions', Math.min(1, B.reduce((a, b) => a + (b.tried || 0), 0) / 10)], ['test', 'Mark', mean ? Math.min(1, mean.got / mean.of) : 0]];
  }
  return { words, word, setWord, setCard, card, deck, later, steps };
})();
if (typeof module !== 'undefined') module.exports = Notebook;
