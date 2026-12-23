// Things to do: gold nuts to find, a timed lap against your own ghost, bowling, and rover paints to earn.
import * as THREE from 'three';
import { START } from './physics.js';
import { shore, roadDist, ROAD, PATHS } from './world.js';
import { LOOK } from './theme.js';
import { PLACES } from './places.js';
const $ = id => document.getElementById(id), PI = Math.PI, NUTS = 27;
const PAINTS = [['Orange', '#ff5a1f', 0], ['Blue', '#1f6fe0', 9], ['Green', '#1f9a58', 18], ['Gold', '#e9b01c', NUTS]];
const secs = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
export function makeGame({ scene, W, P, R, props, lane, saved, toast, chime, note, party, save, fade, face, panel, isPlaying, begin }) {
  const c = P.chassis.position, D = new THREE.Object3D();
  const got = new Set(Array.isArray(saved.nuts) ? saved.nuts : []); let best = saved.best || 0, ghostBest = saved.ghost || null, bowl = saved.bowl || 0, paint = saved.paint || 0;

  // ---------- Gold nuts: some on the road, two over the ramps, the rest hidden round the island ----------
  const at = [[-40, 87, 1.1], [-51, 66, 1.1], [-12, 56, 1.1], [-26, 41.5, 2.9], [26, 41.5, 2.9], [26, -28.5, 1.1]];
  { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9000 && at.length < NUTS; i++) { const x = (r() * 2 - 1) * 92, z = 105 - r() * 205;
    if (shore(x, z) > .92 || roadDist(x, z) < 6 || PLACES.some(p => Math.abs(p.x - x) < 19.5 && Math.abs(p.z - z) < 13) || at.some(a => Math.hypot(a[0] - x, a[1] - z) < 17) || W.trees.some(t => Math.hypot(t.x - x, t.z - z) < 2.6) || W.rocks.some(t => Math.hypot(t.x - x, t.z - z) < 1.6 + t.s) || Math.hypot(x + 28, z - 75) < 19) continue; at.push([x, z, 1.1]); } }
  const total = at.length, hex = new THREE.Shape(); for (let i = 0; i < 6; i++) hex[i ? 'lineTo' : 'moveTo'](Math.cos(i * PI / 3) * .72, Math.sin(i * PI / 3) * .72); hex.closePath(); const hole = new THREE.Path(); hole.absarc(0, 0, .36, 0, PI * 2, true); hex.holes.push(hole);
  const ng = new THREE.ExtrudeGeometry(hex, { depth: .3, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2, curveSegments: 10 }); ng.translate(0, 0, -.15);
  const nuts = new THREE.InstancedMesh(ng, new THREE.MeshStandardMaterial({ color: '#ffc531', metalness: .75, roughness: .24, emissive: '#ff9d00', emissiveIntensity: .38 }), total); nuts.castShadow = true; nuts.frustumCulled = false; scene.add(nuts); const pop = new Float32Array(total);
  function takeNut(i) { got.add(i); pop[i] = .45; note(880, 0, .16, .2); note(1320, .07, .3, .2); const n = got.size, u = PAINTS.find(q => q[2] === n); if (u) { chime(); party(c.x, 3, c.z); toast(`${u[0]} paint unlocked`); setPaint(PAINTS.indexOf(u)); } else toast(`${n} of ${total} gold nuts`); rows(); save(); }

  // ---------- Paint ----------
  const coat = []; { const o = new THREE.Color('#ff5a1f'); R.root.traverse(m => { const a = m.geometry?.attributes.color; if (!a) return; const hit = []; for (let i = 0; i < a.count; i++) if (Math.abs(a.getX(i) - o.r) + Math.abs(a.getY(i) - o.g) + Math.abs(a.getZ(i) - o.b) < .09) hit.push(i); if (hit.length) coat.push([a, hit]); }); }
  function setPaint(i) { if (got.size < PAINTS[i][2]) return toast(`Find ${PAINTS[i][2]} gold nuts to unlock ${PAINTS[i][0].toLowerCase()}`); paint = i; const q = new THREE.Color(PAINTS[i][1]); for (const [a, hit] of coat) { for (const j of hit) a.setXYZ(j, q.r, q.g, q.b); a.needsUpdate = true; } rows(); save(); }

  // ---------- Timed lap ----------
  const loop = new THREE.CatmullRomCurve3([...ROAD.points.map(p => [p.x, p.z]), [70, -52], [77, -38], [78, -18], [76, 2], [73, 16], [74, 30], [73, 42], [69, 55], [60, 70], [40, 82], [14, 88]].map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'catmullrom', .5); loop.arcLengthDivisions = 800;
  const N = Math.round(loop.getLength() / 42), cps = Array.from({ length: N }, (_, i) => ({ p: loop.getPointAt(i / N), d: loop.getTangentAt(i / N) }));
  const hoop = () => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#ff5a1f', emissive: '#ff5a1f', emissiveIntensity: .8, transparent: true }); g.add(new THREE.Mesh(new THREE.TorusGeometry(4.1, .17, 10, 40, PI), m)); const f = new THREE.Mesh(new THREE.CircleGeometry(4.1, 40, 0, PI), new THREE.MeshBasicMaterial({ color: '#ffb48f', transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })); g.add(f); g.visible = false; g.m = m; scene.add(g); return g; }, h1 = hoop(), h2 = hoop();
  { const cv = document.createElement('canvas'); cv.width = 176; cv.height = 32; const q = cv.getContext('2d'); for (let x = 0; x < 11; x++) for (let y = 0; y < 2; y++) { q.fillStyle = (x + y) % 2 ? '#ffffff' : '#1d2433'; q.fillRect(x * 16, y * 16, 16, 16); } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.magFilter = THREE.NearestFilter; const l = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 1).rotateX(-PI / 2), new THREE.MeshStandardMaterial({ map: tx, roughness: .9 })); l.position.set(cps[0].p.x, .062, cps[0].p.z); l.rotation.y = Math.atan2(cps[0].d.x, cps[0].d.z); l.receiveShadow = true; scene.add(l); }
  const gm = new THREE.MeshBasicMaterial({ color: '#4fb4ff', transparent: true, opacity: .32, depthWrite: false }), ghost = new THREE.Group(); { R.root.updateMatrixWorld(true); const inv = R.root.matrixWorld.clone().invert(); R.root.traverse(m => { if (m.isMesh && m.geometry.attributes.color) { const q = new THREE.Mesh(m.geometry, gm); q.matrixAutoUpdate = false; q.matrix.multiplyMatrices(inv, m.matrixWorld); ghost.add(q); } }); } ghost.visible = false; scene.add(ghost);
  let race = null; const show = (g, i, o) => { const q = cps[i % N]; g.visible = true; g.position.copy(q.p); g.rotation.y = Math.atan2(q.d.x, q.d.z); g.m.opacity = o; };
  function startRace() { begin(); panel(false); fade(() => { const q = cps[0], b = q.d; P.place(q.p.x - b.x * 6, q.p.z - b.z * 6, Math.atan2(b.x, b.z)); face(Math.atan2(b.x, b.z)); race = { wait: 3.2, shown: 4, t: 0, i: 1, rec: [], next: 0, split: '' }; document.body.classList.add('racing'); }); }
  function endRace() { race = null; h1.visible = h2.visible = ghost.visible = false; document.body.classList.remove('racing'); $('big').textContent = ''; }
  function finish() { const t = race.t, rec = race.rec, was = best; endRace(); chime(); party(c.x, 4, c.z); if (!best || t < best) { best = Math.round(t * 100) / 100; ghostBest = rec; } $('rt').textContent = secs(t); $('rs').textContent = !was ? 'First time set. Next lap you race your own ghost.' : t < was ? `New best, ${(was - t).toFixed(1)}s faster.` : `${(t - was).toFixed(1)}s off your best of ${secs(was)}.`; $('result').classList.add('on'); rows(); save(); }
  function raceStep(dt) {
    if (race.wait > 0) { race.wait -= dt; const n = Math.ceil(race.wait - .2); if (n !== race.shown && n > 0) { race.shown = n; $('big').textContent = n; note(440, 0, .18, .25); } if (race.wait <= 0) { $('big').textContent = 'Go'; note(880, 0, .45, .3); setTimeout(() => { if (race) $('big').textContent = ''; }, 700); } }
    else { race.t += dt; if (race.t >= race.next) { race.next += .1; const f = new THREE.Vector3(0, 0, 1).applyQuaternion(R.root.quaternion); race.rec.push(+c.x.toFixed(1), +c.z.toFixed(1), +Math.atan2(f.x, f.z).toFixed(2)); } }
    const q = cps[race.i % N]; if (Math.hypot(c.x - q.p.x, c.z - q.p.z) < 6.5) { if (race.i === N) return finish(); race.i++; note(660, 0, .12, .16); note(990, .06, .18, .16);
      if (ghostBest) { let k = 0, m = 1e9; for (let i = Math.max(0, race.t * 10 - 120 | 0); i < Math.min(ghostBest.length / 3, race.t * 10 + 120); i++) { const d = Math.hypot(ghostBest[i * 3] - q.p.x, ghostBest[i * 3 + 1] - q.p.z); if (d < m) { m = d; k = i; } } if (m < 9) { const e = race.t - k / 10; race.split = (e < 0 ? '−' : '+') + Math.abs(e).toFixed(1); $('sp').className = e < 0 ? 'up' : 'dn'; } } }
    show(h1, race.i, .95); h1.scale.setScalar(1 + Math.sin(race.t * 6) * .02); if (race.i < N) show(h2, race.i + 1, .28); else h2.visible = false;
    $('tm').textContent = secs(race.t); $('sp').textContent = race.split; $('cpn').textContent = `Gate ${race.i} of ${N}`;
    if (ghostBest && race.wait <= 0) { const f = race.t * 10, i = Math.floor(f), k = f - i, g = ghostBest, m = g.length / 3 - 1; ghost.visible = i < m; if (i < m) { const a = g[i * 3 + 2], e = Math.atan2(Math.sin(g[i * 3 + 5] - a), Math.cos(g[i * 3 + 5] - a)); ghost.position.set(g[i * 3] + (g[i * 3 + 3] - g[i * 3]) * k, .52, g[i * 3 + 1] + (g[i * 3 + 4] - g[i * 3 + 1]) * k); ghost.rotation.set(0, a + e * k, 0); } }
  }
  $('quit').onclick = endRace; $('again').onclick = () => { $('result').classList.remove('on'); startRace(); }; $('done').onclick = () => $('result').classList.remove('on');

  // ---------- Bowling: push the big ball at the pins ----------
  const pins = props.filter(q => q.T?.name === 'pin'), ball = props.find(q => q.T?.name === 'bowl'), home = q => { const b = q.b; b.position.copy(b.home.p); b.quaternion.copy(b.home.q); b.velocity.setZero(); b.angularVelocity.setZero(); b.updateAABB(); b.sleep(); q.dirty = true; };
  let bs = 0, bt = 0; const down = () => pins.filter(q => { const b = q.b, u = 1 - 2 * (b.quaternion.x ** 2 + b.quaternion.z ** 2); return u < .8 || Math.hypot(b.position.x - b.home.p.x, b.position.z - b.home.p.z) > .7; }).length;
  function bowling(dt) {
    const b = ball.b, moved = b.position.distanceTo(b.home.p) > 1; bt += dt;
    if (bs === 0 && moved) { bs = 1; bt = 0; }
    else if (bs === 1) { const past = b.position.z < lane.z - 5 || Math.abs(b.position.x - lane.x) > 3.4; if (past && !race && bt < 50) { bs = 2; bt = 0; } else if (bt > 14) { bs = 3; bt = 9; } }
    else if (bs === 2 && bt > 2.6) { const n = down(); bs = 3; bt = 0; if (n > bowl) { bowl = n; save(); } if (n === 10) { party(lane.x, 4, lane.z - 6); chime(); } toast(n === 10 ? 'Strike! All ten' : n ? `${n} of 10 pins` : 'Gutter ball'); rows(); }
    else if (bs === 3 && bt > 3.2 && !(Math.abs(c.x - lane.x) < 4 && Math.abs(c.z - lane.z) < 14)) { pins.forEach(home); home(ball); bs = 0; }
    else if (bs === 0 && bt > 4) { bt = 0; if (down() && !(Math.abs(c.x - lane.x) < 6 && Math.abs(c.z - lane.z) < 16)) pins.forEach(home); }
  }

  // ---------- Map ----------
  const mc = $('map'), mg = mc.getContext('2d'), S = 1.36, X = x => 132 + x * S, Y = z => 146 + (z - 4) * S, base = document.createElement('canvas'); base.width = mc.width = 264; base.height = mc.height = 292; { const q = base.getContext('2d'); q.fillStyle = LOOK.map[0]; q.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * PI * 2; let r = 40; while (r < 190 && shore(Math.cos(a) * r, 4 + Math.sin(a) * r) < 1) r += 1.5; q.lineTo(X(Math.cos(a) * r), Y(4 + Math.sin(a) * r)); } q.fill(); q.lineWidth = 5; q.strokeStyle = LOOK.map[1]; q.stroke(); q.lineCap = q.lineJoin = 'round'; q.strokeStyle = LOOK.map[2]; q.lineWidth = 7; for (const r of PATHS) { q.beginPath(); for (const p of r.getSpacedPoints(90)) q.lineTo(X(p.x), Y(p.z)); q.stroke(); } }
  let mt = 0; function map(dt) { if ((mt -= dt) > 0) return; mt = .08; mg.clearRect(0, 0, 264, 292); mg.drawImage(base, 0, 0); const dot = (x, z, r, f, s) => { mg.beginPath(); mg.arc(X(x), Y(z), r, 0, 7); mg.fillStyle = f; mg.fill(); if (s) { mg.lineWidth = 3; mg.strokeStyle = s; mg.stroke(); } };
    for (const p of P.places) dot(p.x, p.z, 8, p.built ? '#ff5a1f' : '#ffffff', p.built ? '#ffffff' : '#8b94a8'); at.forEach((a, i) => { if (!got.has(i) && Math.hypot(a[0] - c.x, a[1] - c.z) < 42) dot(a[0], a[1], 4.5, '#ffc21f', '#7a5200'); }); if (race) dot(cps[race.i % N].p.x, cps[race.i % N].p.z, 9, '#2f6fdc', '#fff');
    const f = new THREE.Vector3(0, 0, 1).applyQuaternion(R.root.quaternion); mg.save(); mg.translate(X(c.x), Y(c.z)); mg.rotate(Math.atan2(f.x, -f.z)); mg.beginPath(); mg.moveTo(0, -14); mg.lineTo(10, 11); mg.lineTo(0, 5); mg.lineTo(-10, 11); mg.closePath(); mg.fillStyle = '#1d2433'; mg.fill(); mg.lineWidth = 3; mg.strokeStyle = '#fff'; mg.stroke(); mg.restore(); }

  function rows() { $('nn').textContent = `${got.size}/${total}`; $('gt').textContent = best ? `Best ${secs(best)}` : 'One lap of the whole island'; $('gb').textContent = bowl ? (bowl === 10 ? 'Best: a strike' : `Best ${bowl} of 10`) : 'Push the blue ball down the lane'; $('gg').textContent = `${got.size} of ${total} found. They show on the map when you’re close`; [...$('paints').children].forEach((b, i) => { const ok = got.size >= PAINTS[i][2]; b.classList.toggle('no', !ok); b.setAttribute('aria-pressed', i === paint); b.title = b.ariaLabel = ok ? `${PAINTS[i][0]} paint` : `${PAINTS[i][0]} paint: find ${PAINTS[i][2]} gold nuts`; }); }
  $('paints').innerHTML = PAINTS.map(p => `<button style="--c:${p[1]}"><span>${p[2] || ''}</span></button>`).join(''); [...$('paints').children].forEach((b, i) => b.onclick = () => setPaint(i));
  $('goRace').onclick = startRace; $('goBowl').onclick = () => { begin(); panel(false); fade(() => { P.place(lane.x, lane.z + 13, PI); face(PI); }); toast('Drive into the ball'); };
  if (paint) { const q = paint; paint = 0; setPaint(q); } rows();
  return {
    get racing() { return !!race; }, get locked() { return !!race && race.wait > 0; }, cps, loop, at, got, startRace,
    data: () => ({ nuts: [...got], best, ghost: ghostBest, bowl, paint }),
    // Where to go back to if you flip over mid-lap
    respawn() { if (!race) return null; const q = cps[(race.i - 1) % N]; return { x: q.p.x, z: q.p.z, yaw: Math.atan2(q.d.x, q.d.z) }; },
    nearest() { let m = 1e9, b = null; at.forEach((a, i) => { const d = Math.hypot(a[0] - c.x, a[1] - c.z); if (!got.has(i) && d < m) { m = d; b = { x: a[0], z: a[1] }; } }); return b; },
    update(dt, T) {
      at.forEach((a, i) => { const has = got.has(i); if (!has && isPlaying() && Math.hypot(a[0] - c.x, a[1] - c.z) < 2.3 && Math.abs(c.y + .4 - a[2]) < 1.7) takeNut(i); if (pop[i] > 0) pop[i] -= dt; const k = !has ? 1 : pop[i] > 0 ? pop[i] / .45 : .0001; D.position.set(a[0], a[2] + Math.sin(T * 2 + i) * .13 + (has ? (1 - k) * 2.4 : 0), a[1]); D.rotation.set(0, T * (has ? 14 : 1.8) + i, 0); D.scale.setScalar(k); D.updateMatrix(); nuts.setMatrixAt(i, D.matrix); }); nuts.instanceMatrix.needsUpdate = true;
      if (race) raceStep(dt); bowling(dt); if (isPlaying()) map(dt);
    }
  };
}
