{
// A tiny Git: enough to run the commands the EE308 exam asks for.
class Repo {
  constructor() { this.c = {}; this.b = {}; this.head = 'main'; this.k = 0; }
  copy() { const r = new Repo(); r.c = { ...this.c }; r.b = { ...this.b }; r.head = this.head; r.k = this.k; return r; }
  put(label, parents, lane) { const id = 'c' + this.k++; this.c[id] = { id, label, parents, lane, d: parents.length ? Math.max(...parents.map(p => this.c[p].d)) + 1 : 0 }; return id; }
  up(id, s = new Set()) { if (id && !s.has(id)) { s.add(id); this.c[id].parents.forEach(p => this.up(p, s)); } return s; }
  lane(b) { return b === 'main' ? 'M' : b[0].toUpperCase(); }
  run(line) {
    const a = line.split(' ').slice(1), tip = this.b[this.head];
    if (a[0] === 'commit') { const L = this.lane(this.head), n = Object.values(this.c).filter(c => new RegExp('^' + L + '\\d+$').test(c.label)).length + 1; this.b[this.head] = this.put(L + n, tip ? [tip] : [], L); return `[${this.head}] ${L + n}`; }
    if (a[0] === 'switch') {
      if (a[1] === '-c') { if (this.b[a[2]]) return `!A branch named ${a[2]} already exists.`; this.b[a[2]] = tip; this.head = a[2]; return `Switched to a new branch ${a[2]}`; }
      if (!this.b[a[1]]) return `!There is no branch called ${a[1]} yet. Make it with switch -c.`; if (this.head === a[1]) return `Already on ${a[1]}`; this.head = a[1]; return `Switched to ${a[1]}`;
    }
    const other = a[a.length - 1], o = this.b[other]; if (!o) return `!There is no branch called ${other} yet.`;
    if (other === this.head) return `!You are on ${other}. ${a[0] === 'merge' ? 'Merging' : 'Rebasing'} a branch with itself does nothing.`;
    if (a[0] === 'merge') {
      if (this.up(tip).has(o)) return `Already up to date. ${this.head} already contains ${other}.`;
      const ff = this.up(o).has(tip);
      if (a[1] === '--ff-only' && !ff) return `!Not possible to fast-forward. ${this.head} has commits that ${other} does not. Rebase ${other} first.`;
      if (ff && a[1] !== '--no-ff') { this.b[this.head] = o; return `Fast-forward: ${this.head} slides along to ${other}`; }
      this.b[this.head] = this.put('M' + this.lane(other), [tip, o], this.lane(this.head)); return `Made a merge commit with two parents`;
    }
    if (a[0] === 'rebase') {
      const base = this.up(o), mine = this.up(tip); if (mine.has(o)) return `Current branch ${this.head} is up to date.`;
      if (base.has(tip)) { this.b[this.head] = o; return `Fast-forwarded ${this.head} to ${other}`; }
      const todo = Object.values(this.c).filter(c => mine.has(c.id) && !base.has(c.id) && c.parents.length < 2).sort((x, y) => x.d - y.d); let at = o;
      todo.forEach(c => at = this.put(c.label + "'", [at], c.lane)); this.b[this.head] = at; return `Copied ${todo.map(c => c.label).join(', ')} onto the tip of ${other}`;
    }
    return '!Unknown command';
  }
  key() { const f = id => id ? this.c[id].label + '(' + this.c[id].parents.map(f).join(',') + ')' : '', q = Object.keys(this.b).sort().map(b => b + '=' + f(this.b[b])); return q.join(';') + '@' + this.head; }
  svg() {
    const live = new Set(); Object.values(this.b).forEach(t => this.up(t, live));
    const all = Object.values(this.c), lanes = ['M']; all.forEach(c => { if (!lanes.includes(c.lane)) lanes.push(c.lane); }); Object.keys(this.b).forEach(b => { const l = this.lane(b); if (!lanes.includes(l)) lanes.push(l); });
    const ghosts = all.some(c => !live.has(c.id)), col = { M: '#c8372d', F: '#2f6fe0', L: '#2f6fe0', B: '#c2700a' };
    const X = c => 36 + c.d * 50, Y = c => 52 + (live.has(c.id) ? lanes.indexOf(c.lane) : lanes.length) * 66;
    const W = Math.max(300, 36 + Math.max(...all.map(c => c.d)) * 50 + 50), H = 52 + (lanes.length + (ghosts ? 1 : 0)) * 66 - 28; let s = '';
    all.forEach(c => c.parents.forEach(p => { const q = this.c[p], g = live.has(c.id) ? 1 : .3, x1 = X(q), y1 = Y(q), x2 = X(c), y2 = Y(c), m = (x1 + x2) / 2; s += `<path d="M${x1} ${y1}C${y1 === y2 ? `${m} ${y1} ${m} ${y2}` : `${x1 + 24} ${y1} ${x2 - 24} ${y2}`} ${x2} ${y2}" fill="none" stroke="currentColor" stroke-width="4" opacity="${g * .55}"/>`; }));
    all.forEach(c => { const g = live.has(c.id); s += `<g opacity="${g ? 1 : .35}"><circle cx="${X(c)}" cy="${Y(c)}" r="18" fill="${col[c.lane] || '#666'}" ${c.parents.length > 1 ? 'stroke="#f0b429" stroke-width="4"' : ''}/><text x="${X(c)}" y="${Y(c) + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${c.label}</text></g>`; });
    const at = {}; Object.entries(this.b).forEach(([b, t]) => (at[t] = at[t] || []).push(b));
    Object.entries(at).forEach(([t, bs]) => { const c = this.c[t], txt = bs.map(b => b + (b === this.head ? ' *' : '')).join(', '); s += `<text x="${X(c)}" y="${Y(c) - 24}" text-anchor="${c.d ? 'middle' : 'start'}" ${c.d ? '' : `dx="-18"`} font-size="14" font-weight="900" fill="currentColor">${txt}</text>`; });
    if (ghosts) s += `<text x="${W - 6}" y="${H - 4}" text-anchor="end" font-size="13" fill="currentColor" opacity=".7">faded: old copies, on no branch</text>`;
    return `<svg viewBox="0 0 ${W} ${H + 4}" style="max-width:${W * 1.25}px" role="img" aria-label="Commit graph. ${Object.entries(this.b).map(([b, t]) => `${b} at ${this.c[t].label}`).join(', ')}">${s}</svg>`;
  }
}
const g = (...x) => x.map(c => 'git ' + c), SM = 'switch main', SF = 'switch feature', C = 'commit', split = g(C, C, C, 'switch -c feature', C, C, SM, C);
const L = [
  { t: 'Start a branch called feature and put one commit on it.', s: g(C, C), a: g('switch -c feature', C), c: g(C, 'switch -c feature', SM), w: 'A branch is only a name pointing at a commit. The new commit moved feature, because it was the active branch, and left main alone.' },
  { t: 'Someone also commits to main. Make the histories split.', s: g(C, C, 'switch -c feature', C), a: g(SM, C), c: g(C, SM, SF), w: 'The star marks the active branch. Commits always land there.' },
  { t: 'Bring feature into main with a 3-way merge. Move no commits.', s: split, a: g('merge feature'), c: g('merge feature', 'rebase main', SM, SF), w: 'Both sides had new work, so Git made one merge commit with two parents. Nothing else moved.' },
  { t: 'main has nothing new. Slide it up to feature, with no merge commit.', s: g(C, C, 'switch -c feature', C, C), a: g(SM, 'merge --ff-only feature'), c: g(SM, SF, 'merge --ff-only feature', 'merge --no-ff feature'), w: 'A fast-forward only moves the name. It works because main was directly behind feature.' },
  { t: 'Same start, but leave a merge commit as a record of the feature.', s: g(C, C, 'switch -c feature', C, C), a: g(SM, 'merge --no-ff feature'), c: g(SM, SF, 'merge --ff-only feature', 'merge --no-ff feature'), w: '<code>--no-ff</code> forces a merge commit even when a slide was possible. That is an explicit merge.' },
  { t: 'Make feature look as if it started from the newest main.', s: split, a: g(SF, 'rebase main'), c: g(SF, SM, 'rebase main', 'merge feature'), w: 'Rebase copies your commits onto the tip of main. They are new commits, so write them as F1\' and F2\'.' },
  { t: 'Rebase and explicit merge, the way EE308 does it.', s: split, a: g(SF, 'rebase main', SM, 'merge --no-ff feature'), c: g(SF, SM, 'rebase main', 'merge --no-ff feature', 'merge --ff-only feature'), w: 'Learn these four commands in this order: switch feature, rebase main, switch main, merge --no-ff feature.' },
  { t: 'Rebase, then fast-forward. The history ends as one line.', s: split, a: g(SF, 'rebase main', SM, 'merge --ff-only feature'), c: g(SF, SM, 'rebase main', 'merge --no-ff feature', 'merge --ff-only feature'), w: 'No merge commit this time, so main and feature point at the same commit.' },
  { t: 'Two features, login then basket. Rebase and explicitly merge each.', s: g(C, C, 'switch -c login', C, SM, 'switch -c basket', C, SM), a: g('merge --no-ff login', 'switch basket', 'rebase main', SM, 'merge --no-ff basket'), c: g(SM, 'switch basket', 'switch login', 'rebase main', 'merge --no-ff login', 'merge --no-ff basket'), w: 'login was already on the tip of main, so it needed no rebase. basket did, because the login merge had moved main.' },
  { t: 'Do the whole job: a feature with two commits, one new commit on main, then rebase and explicit merge.', s: g(C, C), a: g('switch -c feature', C, C, SM, C, SF, 'rebase main', SM, 'merge --no-ff feature'), c: g(C, 'switch -c feature', SF, SM, 'rebase main', 'merge --no-ff feature'), w: 'That is a full exam answer. Try drawing it on paper from memory now.' }
];
const build = (cmds, r = new Repo()) => { cmds.forEach(c => r.run(c)); return r; };
Arcade.gitTest = { L, build };
Arcade.add({
  id: 'branch-line', mod: 'EE308', name: 'Git branches, merge and rebase', tag: 'Run commands to reach a given history', rounds: L.length,
  idea: `<p>A commit records its parent. A branch is a name that points at one commit. The star marks the active branch, and a new commit moves only that one.</p><p><b>Merge</b> adds a commit with two parents. <b>Rebase</b> copies your commits onto another branch, as new commits.</p><p>Run commands until your history matches the target: the same commits, parents, branch names and active branch.</p>`,
  make(n, B, api, r, k) {
    const lv = L[n], goal = build(lv.a, build(lv.s)); let hist = [build(lv.s)], cmds = [], fin = false;
    k.el(B, 'p', 'ask', lv.t);
    k.el(B, 'div', 'cap', 'Target'); k.el(B, 'div', 'pan scroll', goal.svg());
    k.el(B, 'div', 'cap', 'Yours'); const mine = k.el(B, 'div', 'pan scroll'), log = k.el(B, 'div', 'log mono'), box = k.el(B, 'div', 'opts');
    const draw = m => { mine.innerHTML = hist[hist.length - 1].svg(); log.textContent = cmds.slice(-3).map(c => '$ ' + c).join('\n') + (m ? '\n' + m : ''); };
    const run = c => {
      if (fin) return; const x = hist[hist.length - 1].copy(), m = x.run(c); if (m[0] === '!') { log.textContent = '$ ' + c + '\nerror: ' + m.slice(1); return; }
      hist.push(x); cmds.push(c); draw(m); if (cmds.length === lv.a.length + 3) api.slip('That is more commands than it needs. Undo a few and look at what the target has that yours does not.');
      if (x.key() === goal.key()) { fin = true; box.querySelectorAll('button').forEach(b => b.disabled = true); api.win(lv.w); }
    };
    lv.c.forEach(c => k.button(box, `<code>${c}</code>`, () => run(c), 'opt'));
    const tools = k.el(B, 'div', 'opts two'); k.button(tools, 'Undo', () => { if (!fin && cmds.length) { hist.pop(); cmds.pop(); draw(); } }, 'quiet'); k.button(tools, 'Start again', () => { if (!fin) { hist = hist.slice(0, 1); cmds = []; draw(); } }, 'quiet');
    draw(); return () => { hist = hist.slice(0, 1); cmds = []; lv.a.forEach(run); log.textContent = lv.a.map(c => '$ ' + c).join('\n'); };
  }
});
}
