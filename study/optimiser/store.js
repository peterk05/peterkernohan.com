// Saved data. One record each: course-<id>, me (settings, status, own chances, left out), r-<id> (results).
// Kept in the account when signed in, and always in this browser as well. Newest `at` wins.
const Store = (() => {
  let data = {}, col = null, saving = Promise.resolve(), state = 'local', heard = false; const subs = [];
  try { data = JSON.parse(localStorage.getItem('exam-optimiser') || '{}') || {}; } catch (e) {}
  const local = () => { try { localStorage.setItem('exam-optimiser', JSON.stringify(data)); } catch (e) {} };
  const tell = () => subs.forEach(f => f());
  const push = k => { if (!col) return; const body = JSON.parse(JSON.stringify(data[k])); saving = saving.then(() => col.doc(k).set(body)).then(() => { state = 'account'; }, () => { state = 'failed'; }).then(() => { const e = document.getElementById('sync'); if (e) e.textContent = text(); }); };
  const text = () => ({ account: 'Saved to your account.', failed: 'The last save didn\'t reach your account. It is kept in this browser and will be sent again.', local: 'Saved in this browser only.' })[state];
  const set = (k, v) => { data = { ...data, [k]: { ...v, at: Date.now() } }; local(); push(k); };
  const connect = async () => {
    try {
      if (!window.claude || !claude.use) return;
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]), id = user && await user.id(); if (!db || !id) return;
      const c = db.collection('data/users/' + id);
      c.onSnapshot(s => {
        let ch = false; const there = {};
        s.docs.forEach(d => { const v = d.data(); there[d.id] = v.at || 0; if (!data[d.id] || (v.at || 0) > (data[d.id].at || 0)) { data = { ...data, [d.id]: JSON.parse(JSON.stringify(v)) }; ch = true; } });
        if (!s.metadata.fromCache && !col) { col = c; state = 'account'; Object.keys(data).forEach(k => { if ((data[k].at || 0) > (there[k] || 0)) push(k); }); ch = true; heard = true; }
        if (ch) { local(); tell(); }
      }, () => { col = null; state = 'local'; heard = true; tell(); });
    } catch (e) {} finally { if (!window.claude || !claude.use) heard = true; }
  };
  addEventListener('online', () => { if (state === 'failed') Object.keys(data).forEach(push); });
  connect().then(() => { setTimeout(() => { if (!heard) { heard = true; tell(); } }, 6000); });
  return {
    set, text, on: f => subs.push(f), ready: () => heard,
    drop: k => set(k, { gone: true }),
    courses: () => Object.keys(data).filter(k => k.startsWith('course-') && !data[k].gone).map(k => data[k]).sort((a, b) => (a.when || '9').localeCompare(b.when || '9')),
    me: () => ({ settings: {}, level: {}, chance: {}, skip: {}, ...(data.me || {}), results: Object.keys(data).filter(k => k.startsWith('r-') && !data[k].gone).map(k => ({ ...data[k], id: k })) }),
  };
})();
