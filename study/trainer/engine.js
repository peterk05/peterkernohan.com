
(function (root) {
  const DAY = 864e5;
  const modules = [];

  function rng(seed) {                     
    let a = seed >>> 0;
    const next = () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const r = {
      next,
      int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
      pick: list => list[Math.floor(next() * list.length)],
      step: (lo, hi, by) => +(lo + by * r.int(0, Math.round((hi - lo) / by))).toFixed(10),
      shuffle: list => {
        const out = list.slice();
        for (let i = out.length - 1; i > 0; i--) { const j = r.int(0, i); [out[i], out[j]] = [out[j], out[i]]; }
        return out;
      }
    };
    return r;
  }

  
  function make(item, seed) {
    return item.gen ? item.gen(rng(seed)) : { q: item.q, parts: item.parts };
  }

  const SCALE = { p: 1e-12, n: 1e-9, u: 1e-6, 'µ': 1e-6, 'μ': 1e-6, m: 1e-3, k: 1e3, K: 1e3, M: 1e6 };

  
  const BASE = /^(-?[\d.,]+(?:e[+-]?\d+)?(?:\s*\/\s*[\d.]+)?)\s*(?:m\/s(?:\^?2|²)?|m²|m\^2|rad\/s(?:ec)?|rads?|radians?|deg(?:rees?)?|°c?|metres?|meters?|m|secs?|seconds?|s|mins?|minutes?|hrs?|hours?|h|days?|weeks?|months?|years?|yrs?|kg|km|g|n|nm|j|w|v|volts?|a|amps?|hz|Ω|ohms?|rpm|bits?|bytes?|points?|marks?|people|€|euro)\.?$/i;
  const SI = /^(.*?)\s*([pnuµμmkKM]?)(Hz|V|A|s|Ω|m|F|W|N|g)$/;
  const ohm = t => t.replace(/ohms?$/i, 'Ω');
  function readings(text, unit) {
    const s = ohm(String(text).trim()), u = unit ? ohm(unit) : '', out = [parseNumber(s, unit)];
    if (!u) { const b = s.match(BASE); if (b) out.push(parseNumber(b[1])); }
    const a = u.match(SI), t = s.match(SI);
    if (a && !a[1] && t && t[1] && t[3] === a[3]) out.push(parseNumber(t[1]) * (SCALE[t[2]] || 1) / (SCALE[a[2]] || 1));
    if (a && a[2] && s.endsWith(a[2])) out.push(parseNumber(s.slice(0, -1)));     
    if (/^(°|deg)/i.test(u)) { const b = s.match(BASE); if (b && /(°c?|deg\w*)$/i.test(s)) out.push(parseNumber(b[1])); }
    return out.filter(x => !Number.isNaN(x));
  }

  
  function parseNumber(text, unit) {
    let s = String(text).trim().replace(/,/g, '').replace(/−/g, '-').replace(/\s+/g, ' ');
    if (!s) return NaN;
    if (/^0x[0-9a-f]+$/i.test(s)) return parseInt(s, 16);
    if (/^0b[01 ]+$/i.test(s)) return parseInt(s.slice(2).replace(/ /g, ''), 2);
    if (unit && s.toLowerCase().endsWith(unit.toLowerCase())) s = s.slice(0, -unit.length).trim();
    let factor = 1;
    if (s.endsWith('%')) { s = s.slice(0, -1).trim(); factor = unit === '%' ? 1 : 0.01; }
    const frac = s.match(/^(-?[\d.]+)\s*\/\s*([\d.]+)$/);
    if (frac) return factor * frac[1] / frac[2];
    const m = s.match(/^(-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*([pnuµμmkKM])?$/i);
    if (!m) return NaN;
    return factor * m[1] * (m[2] ? SCALE[m[2]] || 1 : 1);
  }

  function near(x, v, tol) {
    if (tol === 0) return Math.abs(x - v) < 1e-9 * Math.max(1, Math.abs(v));
    const t = tol == null ? 0.01 : tol;
    return Math.abs(x - v) <= Math.max(t * Math.abs(v), 1e-12) || (v === 0 && Math.abs(x) <= t);
  }

  
  function checkAnswer(ans, text) {
    if (ans.text != null) {
      const clean = t => String(t).toLowerCase().replace(/\s+/g, '');
      if (!clean(text)) return null;
      return [ans.text].concat(ans.alt || []).some(a => clean(a) === clean(text));
    }
    let raw = String(text).trim();
    if (ans.fmt === 'hex' && /^[0-9a-f]+h?$/i.test(raw)) raw = '0x' + raw.replace(/h$/i, '');
    if (ans.fmt === 'bin' && /^[01 ]+$/.test(raw)) raw = '0b' + raw;
    const xs = readings(raw, ans.unit);
    return xs.length ? xs.some(x => near(x, ans.v, ans.tol)) : null;
  }

  function showAnswer(ans) {
    if (ans.text != null) return ans.text;
    if (ans.fmt === 'hex') return '0x' + ans.v.toString(16).toUpperCase();
    if (ans.fmt === 'bin') return ans.v.toString(2).padStart(8, '0');
    const n = ans.v, a = Math.abs(n);
    const s = Number.isInteger(n) ? String(n) : a !== 0 && (a < 1e-3 || a >= 1e6) ? n.toExponential(3) : String(+n.toPrecision(4));
    return s + (ans.unit ? (ans.unit === '%' ? '%' : ' ' + ans.unit) : '');
  }

  
  const blank = () => ({ stage: 0, tries: [], due: 0 });
  const dayOf = t => { const d = new Date(t); d.setHours(4, 0, 0, 0); if (d > t) d.setDate(d.getDate() - 1); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(dayOf(t)); d.setDate(d.getDate() + n); return d.getTime(); };

  
  function estimate(st) {
    const last = (st && st.tries || []).slice(-3).reverse();
    if (!last.length) return 0;
    let sum = 0, w = 0;
    last.forEach((x, i) => { const k = 3 - i; sum += k * x.s * (x.h ? 0.8 : 1); w += k; });
    return sum / w * [0.85, 0.95, 1][last.length - 1];
  }

  
  function light(st) {
    const tries = st && st.tries || [];
    if (!tries.length || estimate(st) < 0.45) return 'red';
    const good = new Set(tries.slice(-4).filter(x => x.s >= 0.8 && !x.h).map(x => dayOf(x.t)));
    return good.size >= 2 && tries[tries.length - 1].s >= 0.7 ? 'green' : 'amber';
  }

  function record(st, score, id, hinted, exam, now) {
    const out = { stage: 2, tries: (st.tries || []).concat({ t: now, s: score, id, h: hinted ? 1 : 0 }).slice(-20), due: 0 };
    const eff = score * (hinted ? 0.8 : 1);
    if (eff < 0.4) { out.stage = 1; out.due = now; return out; }       
    let run = 0;
    for (let i = out.tries.length - 1; i >= 0 && out.tries[i].s >= 0.8 && !out.tries[i].h; i--) run++;
    let gap = eff < 0.8 ? 1 : run >= 3 ? 6 : run === 2 ? 4 : 3;
    const left = Math.floor((exam - now) / DAY);
    gap = Math.max(1, Math.min(gap, Math.ceil(left / 3)));             
    out.due = addDays(now, gap);
    return out;
  }

  function projected(mod, state) {
    const total = mod.skills.reduce((s, k) => s + k.marks, 0);
    return 100 * mod.skills.reduce((s, k) => s + k.marks * estimate(state[mod.code + '.' + k.id]), 0) / total;
  }

  function itemMins(skill, st) {
    const kind = st.stage < 2 ? 'example' : 'question';
    const list = skill.items.filter(i => i.kind === kind);
    const base = list.length ? list.reduce((s, i) => s + i.mins, 0) / list.length : 10;
    return Math.round(st.stage === 0 ? base + 8 : base);
  }

  
  function rank(mods, state, opts) {
    const now = opts.now, out = [];
    mods.forEach(mod => {
      const exam = new Date(mod.exam).getTime();
      if (exam <= now || (opts.only && opts.only !== mod.code)) return;
      const days = (exam - now) / DAY;
      const total = mod.skills.reduce((s, k) => s + k.marks, 0);
      
      const behind = 1 + 2 * Math.max(0, 55 - projected(mod, state)) / 55;
      const goal = mod.target ? Math.min(0.95, (mod.target + 8) / 100) : 0.85;   
      const fresh = mod.skills.filter(k => !(state[mod.code + '.' + k.id] || blank()).stage).sort((a, b) => a.order - b.order);
      mod.skills.forEach(skill => {
        const key = mod.code + '.' + skill.id, st = state[key] || blank(), est = estimate(st);
        const mins = itemMins(skill, st);
        if (opts.minutes && mins > opts.minutes * 1.15) return;
        const gap = Math.max(0.03, goal - est);
        const cost = skill.learn * [1, 0.6, 0.35][st.stage] + 5;
        let v = 100 * skill.marks / total * gap / cost / (days + 15) * behind;
        if (!st.stage) v *= Math.pow(0.75, fresh.indexOf(skill));
        if (st.stage === 1) v *= 1.5;                                  
        if (st.stage === 2 && st.tries.length) v *= st.due <= now ? 1.8 : 0.1;
        if (st.stage === 2 && !st.tries.length) v *= 1.8;
        if (opts.last === key && st.tries.length) v *= 0.4;            
        out.push({ mod, skill, key, st, est, mins, v });
      });
    });
    return out.sort((a, b) => b.v - a.v);
  }

  
  function paperScore(paper, marks) {
    const by = {};
    paper.parts.forEach(p => { by[p.q] = by[p.q] || { got: 0, out: 0 }; by[p.q].out += p.marks; by[p.q].got += marks[p.n] || 0; });
    const must = paper.compulsory || [], qs = Object.keys(by).map(Number);
    const rest = qs.filter(q => !must.includes(q)).sort((a, b) => by[b].got - by[a].got).slice(0, paper.best - must.length);
    const used = must.concat(rest);
    const got = used.reduce((s, q) => s + by[q].got, 0), out = used.reduce((s, q) => s + by[q].out, 0);
    return { got, out, pct: 100 * got / out, used: used.sort((a, b) => a - b) };
  }

  root.StudyTrainer = { modules, add: m => { modules.push(m); }, rng, make, parseNumber, near, checkAnswer, showAnswer,
    blank, estimate, light, record, projected, rank, itemMins, paperScore, dayOf, addDays, DAY };
})(typeof window !== 'undefined' ? window : globalThis);
