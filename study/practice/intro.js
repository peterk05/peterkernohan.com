// First visit to a topic: why it matters and a question, then the diagram, then the method, then practice.
// The question comes back, with its answer, at the end.
{
const k = Arcade.kit, esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const load = n => { try { return JSON.parse(localStorage.getItem(n) || '{}') || {}; } catch (e) { return {}; } }, keep = (n, v) => { try { localStorage.setItem(n, JSON.stringify(v)); } catch (e) {} };
const seen = load('arcade-seen'), use = load('arcade-use');
const plan = Arcade.planTest.all.filter(x => !x.how), key = x => x.m + ':' + x.name;
const of = id => { const t = (Arcade.pics[id] || {}).topic; return (t ? [t.join(':')] : plan.filter(x => x.g.includes(id)).map(key)).filter(q => Arcade.why[q]); };
const short = q => q.slice(q.indexOf(':') + 1);
// chance of being asked and expected marks. Two topics with the same score name share it.
const pct = c => c > .95 ? '95%+' : Math.round(c * 20) * 5 + '%', one = x => Math.round(x * 10) / 10;
const total = q => { const s = Arcade.scores[q]; return s.length ? { chance: Math.max(...s.map(x => x[1])), marks: one(s.reduce((a, x) => a + x[2], 0)), lo: s.reduce((a, x) => a + x[3], 0), hi: s.reduce((a, x) => a + x[4], 0), names: s.map(x => x[0]) } : null; };
const partner = q => { const n = (Arcade.scores[q][0] || [])[0]; return n && Object.keys(Arcade.scores).find(p => p !== q && p.slice(0, 5) === q.slice(0, 5) && Arcade.scores[p].some(x => x[0] === n)); };
const chance = q => { const t = total(q); return t ? `<b>${pct(t.chance)}</b> likely, <b>${t.marks}</b> expected marks${partner(q) ? ` shared with ${esc(short(partner(q)))}` : ''}` : 'Not asked on its own. It helps you start the other questions.'; };
const best = id => { const l = of(id).filter(q => total(q)), u = {}; l.forEach(q => Arcade.scores[q].forEach(x => u[x[0]] = x)); const v = Object.values(u); return v.length ? { chance: Math.max(...v.map(x => x[1])), marks: one(v.reduce((a, x) => a + x[2], 0)) } : { chance: 0, marks: 0 }; };
const row = id => { const b = best(id); return b.marks ? `${pct(b.chance)} likely, ${b.marks} expected marks` : 'Helps with every question'; };
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const video = ([id, title, by, len, at, what]) => `<a class="vid" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${id}${at ? `&t=${at}s` : ''}"><i></i><span><b>${esc(title)}</b><small>${esc(by)}, ${len}${at ? `. Starts at ${mmss(at)}` : ''}</small><span>${esc(what)}</span></span></a>`;
const reason = (box, q, many) => { const [w, ask] = Arcade.why[q]; k.el(box, 'div', 'why', `${many ? `<h3>${short(q)}</h3>` : ''}<p class="chance">${chance(q)}</p><p>${esc(w)}</p><p class="ask"><b>${esc(ask)}</b></p>${Arcade.videos[q].map(video).join('')}`); };
// the question again, its answer on a tap, and a box for the person's own use of the topic
const recall = (box, id) => of(id).forEach((q, i, a) => {
  const [, ask, ans] = Arcade.why[q], d = k.el(box, 'div', 'why', `${a.length > 1 ? `<h3>${short(q)}</h3>` : ''}<p class="ask"><b>${esc(ask)}</b></p>`);
  const b = k.button(d, 'Show answer', () => { b.replaceWith(Object.assign(document.createElement('p'), { textContent: ans })); }, 'quiet');
  const n = 'u' + ++k.id; k.el(d, 'label', 'uselab', `What would you use this for? (optional)`).htmlFor = n;
  const t = k.el(d, 'textarea'); t.id = n; t.rows = 2; t.maxLength = 500; t.value = use[q] || ''; t.oninput = () => { use[q] = t.value; if (!t.value.trim()) delete use[q]; keep('arcade-use', use); };
});
const mine = (box, id) => of(id).forEach(q => { if (use[q]) k.el(box, 'p', 'mine').textContent = 'Your use for it: ' + use[q]; });
const why = (box, id) => { const l = of(id); l.forEach(q => reason(box, q, l.length > 1)); mine(box, id); };
// returns false when there is nothing to introduce
function intro(box, g, done) {
  const l = of(g.id); box.innerHTML = ''; if (seen.all || seen[g.id] || Arcade.stars(g.id) || !l.length) return false;
  const steps = [...l.map(q => ['Why it matters', b => reason(b, q, l.length > 1)]), ...(Arcade.pics[g.id] ? [['Diagram', b => Arcade.player(b, g.id)]] : []), ['Method', b => k.el(b, 'div', '', g.idea)]];
  const end = () => { seen[g.id] = 1; keep('arcade-seen', seen); box.innerHTML = ''; done(); scrollTo(0, 0); };
  const show = n => {
    box.innerHTML = ''; k.el(box, 'p', 'cap', `${steps[n][0]}<span>Step ${n + 1} of ${steps.length + 1}</span>`); steps[n][1](k.el(box, 'div')); const f = k.el(box, 'div', 'foot');
    if (n) k.button(f, 'Previous step', () => show(n - 1), 'quiet'); else k.button(f, 'Skip to practice', end, 'quiet');
    k.button(f, n + 1 < steps.length ? `Continue to ${steps[n + 1][0] === 'Why it matters' ? short(l[n + 1]) : 'the ' + steps[n + 1][0].toLowerCase()}` : 'Start practice', () => n + 1 < steps.length ? show(n + 1) : end(), 'big'); scrollTo(0, 0);
  };
  show(0); return true;
}
Arcade.pages.scores = { name: 'Topic scores', draw(b) {
  b.innerHTML = '<p>Marks out of 100 to expect from each topic on your January paper, highest first. It is the chance the topic is asked times the marks it usually carries, worked out from past papers.</p><p>Topics that share a score are on one line. The range shows how far the score could move.</p>';
  const m = {}; Object.keys(Arcade.scores).forEach(q => { const t = total(q); if (!t) return; const k = q.slice(0, 5) + t.names[0]; (m[k] = m[k] || { t, qs: [] }).qs.push(q); });
  const l = Object.values(m).sort((a, c) => c.t.marks - a.t.marks), top = l[0].t.marks;
  k.el(b, 'div', 'ranks', l.map(({ t, qs }) => { const mod = qs[0].slice(0, 5); return `<div class="rank" style="--c:${Arcade.mods[mod][1]}"><b>${t.marks}</b><div>${qs.map(q => { const g = Arcade.games.find(g => g.mod === mod && of(g.id).includes(q)), p = Object.keys(Arcade.pics).find(i => (Arcade.pics[i].topic || []).join(':') === q); return `<a href="#${g ? g.id : 'see-' + p}">${esc(short(q))}</a>`; }).join(' and ')}<small>${mod}, ${pct(t.chance)} likely, range ${t.lo} to ${t.hi}</small><i style="width:${100 * t.marks / top}%"></i></div></div>`; }).join(''));
} };
Arcade.pages.videos = { name: 'Videos', draw(b) {
  b.innerHTML = '<p>One or two videos for each topic, highest score first. They open in YouTube at the useful part.</p>';
  for (const m in Arcade.mods) { k.el(b, 'h3', '', Arcade.mods[m][0]); Object.keys(Arcade.videos).filter(q => q.startsWith(m)).sort((a, c) => (total(c) || { marks: 0 }).marks - (total(a) || { marks: 0 }).marks).forEach(q => k.el(b, 'section', 'why', `<h4>${esc(short(q))}</h4><p class="chance">${chance(q)}</p>${Arcade.videos[q].map(video).join('')}`)); }
} };
Arcade.intro = { row, marks: id => best(id).marks, chance, of, why, recall, start: intro, first: q => { const w = Arcade.why[q]; return w ? esc(w[0].match(/^.*?[.?!](?=\s|$)(?!\s[a-z])/)[0]) : ''; } };
}
