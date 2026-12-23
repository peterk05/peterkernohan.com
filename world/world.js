// The island: land, sea, sky, road, plants, and the light at each time of day.
import * as THREE from 'three';
import { Kit, G, rnd, range } from './kit.js';
import { PLACES } from './places.js';
import { PLANET, LOOK, PLANET_TOD, FLORA, heavens, spores } from './theme.js';

const RX = 97, RZ = 113, CZ = -2;
// 0 at the middle of the island, 1 at the shoreline (same formula in the sea shader)
export function shore(x, z) { const a = Math.atan2(z - CZ, x), p = 2.7; return Math.pow(Math.pow(Math.abs(x / RX), p) + Math.pow(Math.abs((z - CZ) / RZ), p), 1 / p) + .02 * Math.sin(a * 5 + 1) + .016 * Math.sin(a * 9 + 2) + .008 * Math.sin(a * 17); }
export const ROAD = new THREE.CatmullRomCurve3([[-12, 88], [-32, 88.5], [-48, 84], [-53, 72], [-47, 60], [-32, 56], [0, 56], [44, 56], [66, 51], [74, 34], [74, 18], [65, 3], [44, 0], [0, 0], [-44, 0], [-66, -5], [-74, -22], [-73, -40], [-62, -53], [-44, -56], [0, -56], [44, -56], [60, -56]].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', .5);
const curve = a => new THREE.CatmullRomCurve3(a.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', .5);
// Two link roads join the ends up, so the whole island is one circuit
export const PATHS = [ROAD, curve([[-13, 88], [14, 88], [40, 82], [60, 70], [69, 55], [73, 42]]), curve([[59, -56], [70, -52], [77, -38], [78, -18], [76, 2], [73, 16]])];
const roadPts = PATHS.flatMap((c, i) => c.getSpacedPoints(i ? 60 : 420).filter((_, j) => i || j % 2 === 0));
export function roadDist(x, z) { let m = 1e9; for (const p of roadPts) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < m) m = d; } return Math.sqrt(m); }
export const inPlot = (x, z, m = 0) => PLACES.some(p => Math.abs(x - p.x) < 18 + m && z - p.z < 11.5 + m && z - p.z > (p.id === 'zurich' ? -26 : -12.5) - m) || (Math.abs(x + 28) < 19 + m && Math.abs(z - 75) < 6 + m);
const noise = (x, z) => Math.sin(x * .13 + 1.7) * Math.cos(z * .11) * .5 + Math.sin(x * .31 + z * .27) * .3 + Math.sin(x * .7 - z * .9) * .2;

// How strongly each place colours the ground around it: solid inside, fading out in ragged patches
const REACH = { zurich: 17, warsaw: 15, malta: 13, leixlip: 11 };
export function groundOf(x, z) { let w = 0, id = null; for (const p of PLACES) { const dx = Math.max(0, Math.abs(x - p.x) - 16), dz = Math.max(0, Math.abs(z - p.z) - 10.5), r = REACH[p.id] || 7, k = 1 - THREE.MathUtils.smoothstep(Math.hypot(dx, dz) + noise(x * 2.1, z * 2.1) * r * .45, r * .1, r); if (k > w) { w = k; id = p; } } return { w, p: id }; }

// ---------- Times of day ----------
const C = c => new THREE.Color(c);
export const TOD = PLANET ? PLANET_TOD : {
  day: { sun: [26, 38, 24], sc: C('#fff3dd'), si: 2.7, hs: C('#cfe6ff'), hg: C('#a98f62'), hi: .95, top: C('#3f8fdc'), hor: C('#cfe8f4'), sea: C('#1fa3b8'), n: 0, e: 1.1, env: .5, ex: 1 },
  golden: { sun: [-34, 19, 22], sc: C('#ffc07a'), si: 3.6, hs: C('#ffd9b8'), hg: C('#96754e'), hi: .95, top: C('#6f9fd0'), hor: C('#ffd9a8'), sea: C('#2f93a8'), n: .25, e: 1.6, env: .45, ex: 1.02 },
  dusk: { sun: [-36, 13, 16], sc: C('#ff8f70'), si: 1.7, hs: C('#a596e0'), hg: C('#54465c'), hi: .85, top: C('#2c3170'), hor: C('#f0917a'), sea: C('#2b5a86'), n: .85, e: 2.6, env: .3, ex: 1.08 },
  night: { sun: [20, 34, 22], sc: C('#9db8ff'), si: .75, hs: C('#4a5da6'), hg: C('#1c2440'), hi: .55, top: C('#070d24'), hor: C('#24386b'), sea: C('#12345c'), n: 1, e: 3.2, env: .2, ex: 1.15 }
};

export function makeWorld(scene) {
  const now = { ...TOD.day, sun: new THREE.Vector3(...TOD.day.sun) }; for (const k of ['sc', 'hs', 'hg', 'top', 'hor', 'sea']) now[k] = TOD.day[k].clone();
  const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight(); scene.add(hemi, sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -44, right: 44, top: 44, bottom: -44, near: 5, far: 150 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; sun.shadow.radius = 3;
  scene.fog = new THREE.Fog('#ffffff', 95, 300);

  // Sky with stars
  const skyU = { top: { value: now.top }, hor: { value: now.hor }, n: G.night, sd: { value: now.sun }, sc: { value: now.sc } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform vec3 top,hor,sd,sc; uniform float n; varying vec3 d; float h(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.7)))*43758.5); }
    void main(){ vec3 v=normalize(d); float y=clamp(v.y,0.,1.); vec3 c=mix(hor,top,pow(y,${PLANET ? '.4' : '.55'})); float s=max(dot(v,normalize(sd)),0.); c+=sc*(pow(s,350.)*2.+pow(s,8.)*.16); vec3 g=floor(v*160.); c+=step(.9975,h(g))*${PLANET ? 'max(n,.4)' : 'n'}*smoothstep(.05,.3,y)*.9; ${PLANET ? 'float q=atan(v.x,v.z); float au=pow(max(0.,1.-abs(y-.34-.07*sin(q*3.)-.04*sin(q*7.+1.))*6.),2.)*(.6+.4*sin(q*38.+sin(q*9.)*3.)); c+=au*n*n*vec3(.08,.62,.46);' : ''} gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` })); sky.renderOrder = -5; scene.add(sky); if (PLANET) { heavens(sky, now); spores(scene, G); }

  // Land
  const g = new THREE.PlaneGeometry(250, 280, 210, 236); g.rotateX(-Math.PI / 2); g.translate(0, 0, CZ); const p = g.attributes.position, col = [], c = C('#000');
  const g1 = C(LOOK.g[0]), g2 = C(LOOK.g[1]), g3 = C(LOOK.g[2]), sand = C(LOOK.sand), wet = C(LOOK.wet), tint = {};
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), s = shore(x, z), k = THREE.MathUtils.smoothstep(s, .93, 1.1); p.setY(i, -5 * k * k - .01); const n = noise(x, z); c.copy(g1).lerp(n > 0 ? g3 : g2, Math.min(1, Math.abs(n) * 1.1)); { const q = groundOf(x, z); if (q.w > 0) c.lerp(tint[q.p.id] ??= C(q.p.ground), q.w * .92); } c.lerp(sand, THREE.MathUtils.smoothstep(s + n * .02, .87, .91)).lerp(wet, THREE.MathUtils.smoothstep(s, .985, 1.01)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const land = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })); land.receiveShadow = true; scene.add(land);

  // Sea
  const seaU = { t: G.time, sea: { value: now.sea }, hor: { value: now.hor }, top: { value: now.top }, sd: { value: now.sun }, sc: { value: now.sc }, si: { value: 1 } };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: seaU, vertexShader: 'varying vec3 w; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }', fragmentShader: `uniform float t,si; uniform vec3 sea,hor,top,sd,sc; varying vec3 w;
    float sh(vec2 p){ p.y-=${CZ.toFixed(1)}; float a=atan(p.y,p.x); return pow(pow(abs(p.x/${RX}.),2.7)+pow(abs(p.y/${RZ}.),2.7),1./2.7)+.02*sin(a*5.+1.)+.016*sin(a*9.+2.)+.008*sin(a*17.); }
    float wv(vec2 p){ return sin(p.x*.55+t*1.1+sin(p.y*.32+t*.5))*.5+sin(p.y*.71-t*.9+sin(p.x*.41))*.5+sin((p.x+p.y)*1.7+t*1.9)*.18; }
    void main(){ float s=sh(w.xz); vec2 e=vec2(.25,0.); float a=wv(w.xz); float am=.3/(1.+pow(length(cameraPosition-w)/55.,2.)); vec3 n=normalize(vec3((a-wv(w.xz+e.xy))*am,1.,(a-wv(w.xz+e.yx))*am)); vec3 v=normalize(cameraPosition-w); float f=pow(clamp(1.-max(dot(n,v),0.),0.,1.),4.);
      vec3 c=mix(sea*vec3(1.5,1.6,1.35)+.06,sea*.62,smoothstep(1.,1.24,s)); c=mix(c,mix(hor,top,.35),f*.75); c+=sc*pow(max(dot(reflect(-normalize(sd),n),v),0.),140.)*si*.9;
      float edge=s-1.012-sin(t*.7+a)*.004; float foam=smoothstep(.012,.0,abs(edge))*.9+smoothstep(.006,.0,abs(edge-.03-sin(t*.5)*.006+a*.004))*.45; c=mix(c,vec3(1.)*(.35+.65*si*.33+.1),clamp(foam,0.,1.)*.85);
      c=mix(c,hor,smoothstep(120.,330.,length(cameraPosition-w))); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); sea.position.y = -.62; scene.add(sea);

  // Road with kerb and dashes
  const ribbon = (R, hw, y, col, a = 0, b = 1, n = Math.round(R.getLength() / 1.2)) => { const v = [], ix = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n, q = R.getPointAt(t), d = R.getTangentAt(t); v.push(q.x - d.z * hw, y, q.z + d.x * hw, q.x + d.z * hw, y, q.z - d.x * hw); if (i < n) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); r.setIndex(ix); r.computeVertexNormals(); const m = new THREE.Mesh(r, new THREE.MeshStandardMaterial({ color: col, emissive: PLANET && y === .026 ? col : '#000000', emissiveIntensity: .7, roughness: .95, side: THREE.DoubleSide })); m.receiveShadow = true; scene.add(m); return m; };
  for (const R of PATHS) { ribbon(R, 3.6, .012, LOOK.verge); ribbon(R, 2.95, .026, LOOK.edge); ribbon(R, 2.75, .04, LOOK.tar); }
  const D = new THREE.Object3D(), marks = []; PATHS.forEach((R, j) => { const n = Math.floor(R.getLength() / 3.4); for (let i = 0; i < n; i++) { const t = (i + .5) / n, q = R.getPointAt(t); if (j && PATHS[0].getSpacedPoints(200).some(o => Math.hypot(o.x - q.x, o.z - q.z) < 3)) continue; marks.push([q, R.getTangentAt(t)]); } });
  const dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(.17, 1.5).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: LOOK.dash, emissive: PLANET ? LOOK.dash : '#000000', emissiveIntensity: .55, roughness: .9 }), marks.length); marks.forEach(([q, d], i) => { D.position.set(q.x, .055, q.z); D.rotation.set(0, Math.atan2(d.x, d.z), 0); D.updateMatrix(); dash.setMatrixAt(i, D.matrix); }); dash.receiveShadow = true; dash.computeBoundingSphere(); scene.add(dash);
  // A paved entrance from the road into every place, and a year gate at the start of each year
  const fix = new Kit(); for (const q of PLACES) { fix.box('stone', '#cfc5b2', q.x, 0, q.z + 11.9, 6, .07, 2.9, { e: .02 }); for (const s of [-1, 1]) fix.box('stone', '#e8e2d2', q.x + s * 3.1, 0, q.z + 11.9, .26, .2, 2.9); }
  const gates = [['2024', -53, 71, 0], ['2025', -21, 56, Math.PI / 2], ['2026', 32, 56, Math.PI / 2], ['2027', 26, -56, Math.PI / 2]];
  for (const [y, x, z, r] of gates) fix.at(x, 0, z, r, k => { for (const s of [-1, 1]) k.box('satin', '#1d2433', s * 4, 0, 0, .9, .5, .9, { solid: 1 }).truss([s * 4, .4, 0], [s * 4, 6, 0], .5, '#dfe3e8').box('emit', '#ff8a4c', s * 4, 6.35, 0, .3, .3, .3); k.truss([-4.2, 6, 0], [4.2, 6, 0], .5, '#dfe3e8').box('satin', '#ff5a1f', 0, 5.1, 0, 5.4, 1.75, .84, { e: .08 }); for (const s of [0, Math.PI]) k.sign(y, Math.sin(s) * .43, 5.97, Math.cos(s) * .43, 5, 1.4, { ry: s, bg: 'none' }); });
  // Lamps the whole way round, with pools of light at night
  const lampAt = []; PATHS.forEach((R, j) => { const n = Math.floor(R.getLength() / 15); for (let i = 0; i <= n; i++) { const t = i / n, q = R.getPointAt(t), d = R.getTangentAt(t), s = i % 2 ? 1 : -1, x = q.x + d.z * 4.3 * s, z = q.z - d.x * 4.3 * s; if (roadDist(x, z) > 4 && !gates.some(g => Math.hypot(g[1] - x, g[2] - z) < 5) && !PLACES.some(o => Math.abs(o.x - x) < 9 && z < o.z + 15 && z > o.z) && Math.abs(Math.abs(x) - 26) > 3.4) lampAt.push({ x, z, r: Math.atan2(-d.z * s, d.x * s), s: 1 }); } });
  // Instancing, split into tiles so off-screen tiles are skipped
  const plants = new THREE.Group(); scene.add(plants);
  function scatter(geo, mat, list, { cast = false, tile = 48, colors, group = plants } = {}) { const T = {}; for (const it of list) (T[Math.floor(it.x / tile) + '|' + Math.floor(it.z / tile)] ??= []).push(it); for (const k in T) { const m = new THREE.InstancedMesh(geo, mat, T[k].length); T[k].forEach((it, i) => { D.position.set(it.x, it.y || 0, it.z); D.rotation.set(it.rx || 0, it.r || 0, 0); D.scale.setScalar(it.s); D.updateMatrix(); m.setMatrixAt(i, D.matrix); if (colors) m.setColorAt(i, c.set(colors[i % colors.length])); }); m.castShadow = cast; m.receiveShadow = true; m.computeBoundingSphere(); group.add(m); } }
  const free = (x, z, m, sMax = .87) => shore(x, z) < sMax && !inPlot(x, z, m) && roadDist(x, z) > 3.6 + m;

  { const k = new Kit(); k.cyl('metal', '#2a3038', 0, 0, 0, .15, .35).cyl('metal', '#2a3038', 0, .3, 0, .065, 4.6, { seg: 8 }).tube('metal', '#2a3038', [[0, 4.8, 0], [0, 5.25, .3], [0, 5.3, 1.1]], .05, 10).box('metal', '#2a3038', 0, 5.2, 1.35, .3, .12, .75).box('emit', LOOK.lamp, 0, 5.15, 1.35, .22, .05, .6); for (const m of k.build().children) scatter(m.geometry, m.material, lampAt, { cast: m.castShadow, tile: 70 }); }
  const pc = document.createElement('canvas'); pc.width = pc.height = 128; { const q = pc.getContext('2d'), r = q.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, `rgba(${LOOK.pool[0]},1)`); r.addColorStop(.4, `rgba(${LOOK.pool[1]},.45)`); r.addColorStop(1, `rgba(${LOOK.pool[2]},0)`); q.fillStyle = r; q.fillRect(0, 0, 128, 128); }
  const poolMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }); scatter(new THREE.PlaneGeometry(11, 11).rotateX(-Math.PI / 2), poolMat, lampAt.map(l => ({ x: l.x + Math.sin(l.r) * 1.3, z: l.z + Math.cos(l.r) * 1.3, y: .075, s: 1 })), { tile: 70 });
  // Trees
  const round = q => { const a = q.attributes.position, n = q.attributes.normal, v = new THREE.Vector3(); for (let j = 0; j < a.count; j++) { v.fromBufferAttribute(a, j).normalize(); const w = .12; n.setXYZ(j, v.x + w * Math.sin(v.y * 9), v.y + w * Math.sin(v.z * 9), v.z + w * Math.sin(v.x * 9)); } };
  const kinds = PLANET ? FLORA : {
    pine: k => { k.cyl('matte', '#7a5238', 0, 0, 0, .2, 2.4, { r2: .14, seg: 7 }); for (let i = 0; i < 5; i++) { const r = 1.75 - i * .31, y = 1.35 + i * .92; const q = new THREE.ConeGeometry(r, 1.65, 9, 1); const pp = q.attributes.position; for (let j = 0; j < pp.count; j++) if (pp.getY(j) < 0) { const a = Math.atan2(pp.getZ(j), pp.getX(j)); pp.setY(j, pp.getY(j) - .16 * Math.abs(Math.sin(a * 4.5))); } const f = q.toNonIndexed(); f.computeVertexNormals(); k.put('matte', f, ['#2f6a48', '#37764f', '#3f8257', '#48905f', '#549c68'][i], 0, y + .8, 0, { ry: i * .7 }); } },
    oak: k => { k.cyl('matte', '#7d5a3e', 0, 0, 0, .24, 2.2, { r2: .16, seg: 8 }).beam('matte', '#7d5a3e', [0, 1.5, 0], [.7, 2.5, .2], .08).beam('matte', '#7d5a3e', [0, 1.6, 0], [-.6, 2.6, -.3], .08); [[0, 3.6, 0, 1.45], [1, 3, .3, 1], [-.95, 3.1, -.35, 1.05], [.2, 3, 1, .95], [-.2, 3.05, -1, .95], [.35, 4.5, -.1, .95], [-.55, 4.2, .4, .8]].forEach(([x, y, z, r], i) => { const q = new THREE.IcosahedronGeometry(r, 2), pp = q.attributes.position; for (let j = 0; j < pp.count; j++) { const n = 1 + .09 * Math.sin(pp.getX(j) * 6 + i) * Math.cos(pp.getY(j) * 5 + pp.getZ(j) * 6); pp.setXYZ(j, pp.getX(j) * n, pp.getY(j) * n * .92, pp.getZ(j) * n); } round(q); k.put('matte', q, ['#5e9c46', '#548f3f', '#6bab4f', '#4d8640', '#63a34a', '#7ab85a', '#6fb053'][i], x, y, z); }); },
    birch: k => { k.cyl('matte', '#ece8df', 0, 0, 0, .14, 3.6, { r2: .08, seg: 7 }); for (let i = 0; i < 6; i++) k.box('matte', '#3a3633', .02, .4 + i * .5, .1, .14, .05, .08, { e: 0 }); [[0, 3.7, 0, .95], [.4, 2.9, .2, .75], [-.42, 3.1, -.2, .72], [0, 4.6, 0, .62]].forEach(([x, y, z, r], i) => { const q = new THREE.IcosahedronGeometry(r, 1); round(q); q.scale(1, 1.25, 1); k.put('matte', q, ['#c6b444', '#d9a83a', '#b8bd4e', '#e0b94a'][i], x, y, z); }); }
  };
  const trees = [], W = PLACES.find(q => q.id === 'warsaw'), Z = PLACES.find(q => q.id === 'zurich');
  const near = (q, x, z, r) => Math.hypot(q.x - x, q.z - z) < r;
  for (let i = 0; i < 4200 && trees.length < 250; i++) { const x = range(-94, 94), z = range(-112, 106); if (!free(x, z, 1.6)) continue; if (noise(x * .6, z * .6) < -.12 && rnd() < .75) continue; if (trees.some(t => Math.hypot(t.x - x, t.z - z) < 2.7)) continue; if (z > 60 && x > -64 && x < 4) continue; if (Math.abs(Math.abs(x) - 26) < 5 && z > 14 && z < 56) continue; if (Math.abs(x - 26) < 5 && z > -34 && z < 2) continue; if (PLACES.some(q => Math.abs(x - q.x - 8) < 24 && z - q.z > 11 && z - q.z < 31) && rnd() < .93) continue; const t = near(W, x, z, 40) || near(Z, x, z, 42) ? 'pine' : rnd() < .62 ? 'oak' : rnd() < .5 ? 'birch' : 'pine'; trees.push({ x, z, s: range(.8, 1.35) * (near(W, x, z, 34) ? 1.35 : 1), r: rnd() * 6.3, t }); }
  for (let i = 0; i < 14; i++) trees.push({ x: W.x - 17 + i * 2.7, z: W.z - 14.5 - (i % 2) * 2.2, s: range(1.5, 2.1), r: rnd() * 6, t: 'pine' });
  for (const t in kinds) { const k = new Kit(); kinds[t](k); const b = k.build(); for (const m of b.children) { sway(m.material, .012); scatter(m.geometry, m.material, trees.filter(q => q.t === t).map(q => PLANET && t === 'oak' ? { ...q, s: q.s * .84 } : q), { cast: true }); } }
  function sway(m, amt) { const old = m.onBeforeCompile; m.onBeforeCompile = s => { old && old(s); s.uniforms.uT = G.time; s.uniforms.uCar = G.car; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHide;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n{ vec2 g=mod(floor(gl_FragCoord.xy),4.); float b=mod(g.x*5.+g.y*7.+g.x*g.y*3.,16.)/16.; if(vHide*.86>b) discard; }'); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; uniform vec3 uCar; varying float vHide;').replace('#include <project_vertex>', `vHide=0.;
      #ifdef USE_INSTANCING
      { vec3 ip=instanceMatrix[3].xyz; float w=sin(uT*1.6+ip.x*.3+ip.z*.2)+.5*sin(uT*3.1+ip.x); transformed.x+=w*${amt.toFixed(4)}*transformed.y*transformed.y; vec2 A=cameraPosition.xz, B=uCar.xz-A; float h=clamp(dot(ip.xz-A,B)/max(dot(B,B),.01),0.,1.); vHide=(1.-smoothstep(2.2,3.6,length(ip.xz-A-B*h)))*step(h,.97); }
      #endif
      #include <project_vertex>`); }; const key = m.customProgramCacheKey ? m.customProgramCacheKey() : ''; m.customProgramCacheKey = () => key + 'sway' + amt; }

  const bare = (x, z) => { const q = groundOf(x, z); return q.w > .35 && 'zurich malta leixlip roboriotz'.includes(q.p.id); };
  // Grass, flowers, rocks, bushes
  const blade = []; const bn = []; for (let i = 0; i < 6; i++) { const a = i * 1.05, r = .13 * (i % 3), x = Math.cos(a * 2.4) * r, z = Math.sin(a * 2.4) * r, w = .055, h = .42 + (i % 3) * .13, lx = Math.cos(a) * .14, lz = Math.sin(a) * .14; blade.push(x - Math.sin(a) * w, 0, z + Math.cos(a) * w, x + Math.sin(a) * w, 0, z - Math.cos(a) * w, x + lx, h, z + lz); for (let j = 0; j < 3; j++) bn.push(0, 1, 0); }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(blade, 3)); gg.setAttribute('normal', new THREE.Float32BufferAttribute(bn, 3));
  const gm = new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide }); { gm.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;'); }; } sway(gm, .22); const grass = new THREE.Group(); scene.add(grass);
  const tufts = []; for (let i = 0; i < 60000 && tufts.length < 21000; i++) { const x = range(-92, 92), z = range(-110, 108); if (free(x, z, .3, .88) && noise(x, z) > -.35 - rnd() * .4 && !bare(x, z)) tufts.push({ x, z, s: range(.7, 1.5), r: rnd() * 6.3 }); }
  scatter(gg, gm, tufts, { colors: LOOK.grass, tile: 40, group: grass });
  const fl = []; for (let i = 0; i < 3000 && fl.length < 700; i++) { const x = range(-90, 90), z = range(-106, 104); if (free(x, z, .4, .86) && noise(x * 1.7, z * 1.7) > .22) fl.push({ x, z, y: .36, s: range(.07, .13) }); }
  scatter(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: .8 }), fl, { colors: LOOK.flower, tile: 60, group: grass });
  const rk = new Kit(); { const q = new THREE.IcosahedronGeometry(1, 1), pp = q.attributes.position; for (let j = 0; j < pp.count; j++) { const n = 1 + .22 * Math.sin(pp.getX(j) * 4.1 + pp.getY(j) * 3) * Math.cos(pp.getZ(j) * 3.7); pp.setXYZ(j, pp.getX(j) * n, pp.getY(j) * n * .7, pp.getZ(j) * n); } q.computeVertexNormals(); rk.put('matte', q, LOOK.rock, 0, .25, 0); } const rm = rk.build().children[0];
  const rocks = []; for (let i = 0; i < 1600 && rocks.length < 120; i++) { const x = range(-100, 100), z = range(-116, 112), s = shore(x, z); if (s > .9 && s < 1.05 && noise(x, z) > .1) rocks.push({ x, z, y: s > 1 ? -1 : 0, s: range(.4, 1.9), r: rnd() * 6 }); else if (free(x, z, 1) && rnd() < .06) rocks.push({ x, z, s: range(.3, .8), r: rnd() * 6 }); } scatter(rm.geometry, rm.material, rocks, { cast: true, tile: 80 });

  // Clouds
  const ck = new Kit(); [[0, 0, 0, 3], [2.8, -.3, .4, 2.2], [-2.9, -.4, -.2, 2.4], [1.1, .9, -.6, 2.2], [-1.2, .8, .5, 1.9], [5, -.8, 0, 1.4], [-5, -.8, .1, 1.5]].forEach(([x, y, z, r]) => ck.sph('matte', '#ffffff', x, y, z, r, { seg: 14, seg2: 10, s: [1, .72, 1], j: 0 })); const cg = ck.build().children[0], clouds = new THREE.InstancedMesh(cg.geometry, new THREE.MeshStandardMaterial({ color: LOOK.cloud, roughness: 1, emissive: LOOK.cloud, emissiveIntensity: .12, fog: false }), 22), cl = []; for (let i = 0; i < 22; i++) cl.push({ a: i / 22 * 6.283 + range(-.1, .1), d: range(215, 330), y: range(34, 74), s: range(2, 4.6) }); clouds.frustumCulled = false; scene.add(clouds);
  const hills = []; for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283 + range(-.15, .15), d = range(255, 300); hills.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: -4, s: range(16, 36), r: a }); } const hg = new THREE.SphereGeometry(1, 18, 9); if (PLANET) { const a = hg.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i), k = y > .35 ? .82 : 1; a.setXYZ(i, a.getX(i) * k, Math.min(y, .62) * 2.1, a.getZ(i) * k); } hg.computeVertexNormals(); } hg.scale(PLANET ? 1.2 : 1.9, .55, 1); scatter(hg, new THREE.MeshStandardMaterial({ color: LOOK.hill, roughness: 1 }), hills, { tile: 700 });
  const bk = new Kit(); if (PLANET) { const q = new THREE.IcosahedronGeometry(4.6, 2), a = q.attributes.position; for (let j = 0; j < a.count; j++) { const x = a.getX(j), y = a.getY(j), z = a.getZ(j), n = 1 + .13 * Math.sin(x * 1.3 + y) * Math.cos(z * 1.1); a.setXYZ(j, x * n * (y < 0 ? 1 + y * .13 : 1), y > 0 ? y * .22 : y * 1.35 * n, z * n * (y < 0 ? 1 + y * .13 : 1)); } const f = q.index ? q.toNonIndexed() : q; f.computeVertexNormals(); bk.put('matte', f, '#7c4350', 0, 0, 0).sph('matte', '#2ab3a4', 0, .35, 0, 4.3, { seg: 20, seg2: 8, s: [1, .2, 1] }); bk.at(-1.4, .9, 0, 0, FLORA.oak).at(1.7, .9, .8, 1, FLORA.pine); } else bk.box('satin', '#f4f1ea', 0, -.2, 0, 1.5, .8, 4.4, { e: .2 }).box('satin', '#d23b2c', 0, .25, 0, 1.56, .16, 4.46).cyl('wood', '#8c5c33', 0, .5, .3, .07, 6, { seg: 6 }); { const t = new THREE.Shape(); t.moveTo(0, 0); t.lineTo(2.3, 0); t.lineTo(0, 5); t.closePath(); const j = new THREE.Shape(); j.moveTo(0, 0); j.lineTo(-1.7, 0); j.lineTo(0, 4); j.closePath(); for (const [q, c] of [[t, '#ffffff'], [j, '#ff8a4c']]) { const e = new THREE.ExtrudeGeometry(q, { depth: .05, bevelEnabled: false }); if (!PLANET) bk.put('matte', e, c, 0, 1.1, .3, { ry: Math.PI / 2 }); } } const boats0 = bk.build(), boats = [0, 1.7, 3.1, 4.4, 5.5].map((a, i) => { const g = i ? boats0.clone() : boats0; scene.add(g); return { g, a, r: PLANET ? 112 + i * 7 : 128 + i * 9, y: PLANET ? 19 + (i * 7) % 16 : -.55, k: PLANET ? 1.2 : .1 }; });
  const bird = new THREE.BufferGeometry(); bird.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .25, 0, 0, -.25, 1, .5, -.1, 0, 0, -.25, 0, 0, .25, -1, .5, -.1], 3)); bird.computeVertexNormals(); const birds = new THREE.InstancedMesh(bird, new THREE.MeshBasicMaterial({ color: LOOK.bird, side: THREE.DoubleSide }), 16); birds.frustumCulled = false; scene.add(birds);

  const glow = [new THREE.PointLight('#ffffff', 0, 34, 1.6), new THREE.PointLight('#ffffff', 0, 34, 1.6)]; scene.add(...glow);
  const tmp = new THREE.Vector3();
  return {
    now, sun, fix, lampAt, trees, rocks, grass, plants, glow, sky,
    light(to, dt, focus, camera) {
      const T = TOD[to], k = 1 - Math.exp(-dt * .9); for (const q of ['sc', 'hs', 'hg', 'top', 'hor', 'sea']) now[q].lerp(T[q], k); for (const q of ['si', 'hi', 'n', 'e', 'env', 'ex']) now[q] += (T[q] - now[q]) * k; now.sun.lerp(tmp.set(...T.sun), k);
      G.night.value = now.n; G.emit.value = now.e; seaU.si.value = now.si; sun.color.copy(now.sc); sun.intensity = now.si; hemi.color.copy(now.hs); hemi.groundColor.copy(now.hg); hemi.intensity = now.hi; scene.fog.color.copy(now.hor); scene.environmentIntensity = now.env;
      const tx = 88 / 2048 * 6; const fx = Math.round(focus.x / tx) * tx, fz = Math.round(focus.z / tx) * tx; sun.target.position.set(fx, 0, fz); sun.position.set(fx, 0, fz).addScaledVector(tmp.copy(now.sun).normalize(), 70); sky.position.copy(camera.position);
      poolMat.opacity = now.n * .55; const t = G.time.value;
      cl.forEach((q, i) => { const a = q.a + t * .0022; D.position.set(Math.cos(a) * q.d, q.y, Math.sin(a) * q.d); D.rotation.set(0, -a + 1.57, 0); D.scale.setScalar(q.s); D.updateMatrix(); clouds.setMatrixAt(i, D.matrix); }); clouds.instanceMatrix.needsUpdate = true;
      for (const b of boats) { const a = b.a + t * .006; b.g.position.set(Math.cos(a) * b.r * .92, b.y + Math.sin(t * (PLANET ? .4 : 1) + b.a * 5) * b.k, CZ + Math.sin(a) * b.r * 1.05); b.g.rotation.set(0, -a, Math.sin(t * .8 + b.a) * .06); }
      for (let i = 0; i < 16; i++) { const a = t * .12 + (i < 9 ? 0 : 2.6), k = i % 9; D.position.set(Math.cos(a) * 62 + (k - 4) * 1.9, 21 + Math.sin(t * .5 + i) * .6, Math.sin(a) * 74 - Math.abs(k - 4) * 1.7); D.rotation.set(0, -a, 0); D.scale.set(.8, .8 * Math.sin(t * 7 + i * .8), .8); D.updateMatrix(); birds.setMatrixAt(i, D.matrix); } birds.instanceMatrix.needsUpdate = true;
    }
  };
}
