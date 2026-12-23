// Modelling kit: every building is made of many small parts, merged into a few
// meshes per place (one per material), so hundreds of parts cost a handful of draws.
import * as THREE from 'three';

export const G = { night: { value: 0 }, emit: { value: 1 }, time: { value: 0 }, car: { value: new THREE.Vector3() } };

let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const range = (a, b) => a + rnd() * (b - a);

// ---------- Tileable textures, painted once ----------
function paint(size, fn) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  fn(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const grey = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
function speckle(g, s, n, lo, hi, a) { for (let i = 0; i < n; i++) { g.fillStyle = grey(range(lo, hi) | 0, a); g.fillRect(rnd() * s, rnd() * s, 2, 2); } }
const TEX = {
  brick: () => paint(256, (g, s) => { g.fillStyle = grey(176); g.fillRect(0, 0, s, s); for (let r = 0; r < 16; r++) for (let c = -1; c < 5; c++) { g.fillStyle = grey(range(205, 255) | 0); g.fillRect(c * 64 + (r % 2) * 32 + 1.5, r * 16 + 1.5, 61, 13); } speckle(g, s, 900, 150, 230, .35); }),
  stone: () => paint(256, (g, s) => { g.fillStyle = grey(168); g.fillRect(0, 0, s, s); for (let r = 0; r < 8; r++) { let x = -range(0, 40); while (x < s) { const w = range(34, 74); g.fillStyle = grey(range(200, 252) | 0); g.fillRect(x + 1.5, r * 32 + 1.5, w - 3, 29); x += w; } } speckle(g, s, 1600, 150, 240, .3); }),
  tile: () => paint(256, (g, s) => { g.fillStyle = grey(120); g.fillRect(0, 0, s, s); for (let r = 0; r < 12; r++) for (let c = -1; c < 13; c++) { g.fillStyle = grey(range(195, 250) | 0); g.fillRect(c * 21.33 + (r % 2) * 10.6 + .8, r * 21.33 + 3, 19.8, 18.4); } }),
  wood: () => paint(256, (g, s) => { for (let i = 0; i < 8; i++) { const v = range(205, 248) | 0; g.fillStyle = grey(v); g.fillRect(i * 32, 0, 32, s); for (let k = 0; k < 9; k++) { g.fillStyle = grey(v - 26, .35); g.fillRect(i * 32 + range(2, 29), 0, 1.2, s); } g.fillStyle = grey(110); g.fillRect(i * 32, 0, 2, s); } }),
  metalsheet: () => paint(128, (g, s) => { for (let i = 0; i < 8; i++) { const l = g.createLinearGradient(i * 16, 0, i * 16 + 16, 0); l.addColorStop(0, grey(190)); l.addColorStop(.5, grey(255)); l.addColorStop(1, grey(190)); g.fillStyle = l; g.fillRect(i * 16, 0, 16, s); } }),
  plaster: () => paint(256, (g, s) => { g.fillStyle = grey(244); g.fillRect(0, 0, s, s); speckle(g, s, 2600, 214, 255, .5); })
};
const texCache = {};
const tex = n => texCache[n] || (texCache[n] = TEX[n]());

const KINDS = {
  matte: { roughness: .88 }, satin: { roughness: .38 }, metal: { roughness: .32, metalness: .85 },
  brick: { roughness: .92, t: 'brick', b: 1.4 }, stone: { roughness: .95, t: 'stone', b: 1.6 }, tile: { roughness: .7, t: 'tile', b: 2 },
  wood: { roughness: .78, t: 'wood', b: .8 }, sheet: { roughness: .5, metalness: .25, t: 'metalsheet', b: 1.5 }, plaster: { roughness: .95, t: 'plaster', b: .4 },
  glass: { roughness: .06, metalness: .1, transparent: true, opacity: .3, depthWrite: false },
  win: { roughness: .1, metalness: .55, glow: 'win' }, emit: { roughness: .6, glow: 'emit' }
};
const HEAD = `#include <common>
attribute vec4 aB; uniform float uB;`;
const BODY = `#include <begin_vertex>
float kb = clamp((uB*1.3-aB.w)/.3, 0., 1.);
float eb = 1.+2.2*pow(kb-1.,3.)+1.2*pow(kb-1.,2.);
transformed = aB.xyz+(transformed-aB.xyz)*eb;
transformed.y += (1.-kb)*(1.-kb)*6.*step(.001,kb);`;
function patch(m, uB, glow, key) {
  m.onBeforeCompile = s => {
    s.uniforms.uB = uB; s.uniforms.uN = G.night; s.uniforms.uE = G.emit;
    s.vertexShader = s.vertexShader.replace('#include <common>', HEAD).replace('#include <begin_vertex>', BODY);
    if (glow) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uN; uniform float uE;')
      .replace('#include <emissivemap_fragment>', glow === 'win' ? 'totalEmissiveRadiance += vColor.rgb*vColor.rgb*uN*1.7;' : 'totalEmissiveRadiance += vColor.rgb*uE;');
  };
  m.customProgramCacheKey = () => 'kit' + key;
  return m;
}
export function material(kind, uB = { value: 1 }) {
  const { t, b, glow, ...o } = KINDS[kind];
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  if (kind === 'win') m.color.set('#5b6b7c');
  if (t) { m.map = tex(t); m.bumpMap = tex(t); m.bumpScale = b; }
  return patch(m, uB, glow, kind);
}

// ---------- Geometry helpers ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const chamfers = new Map();
function chamferBox(w, h, d, e) {
  const key = [w, h, d, e].map(n => n.toFixed(3)).join();
  if (chamfers.has(key)) return chamfers.get(key);
  const H = [w / 2, h / 2, d / 2], p = [];
  const tri = (a, b, c) => { const n = V(...b).sub(V(...a)).cross(V(...c).sub(V(...a))); const out = n.dot(V(a[0] + b[0] + c[0], a[1] + b[1] + c[1], a[2] + b[2] + c[2])) > 0; p.push(...a, ...(out ? b : c), ...(out ? c : b)); };
  const quad = (a, b, c, q) => { tri(a, b, c); tri(a, c, q); };
  const pt = (i, vi, j, vj, k, vk) => { const o = []; o[i] = vi; o[j] = vj; o[k] = vk; return o; };
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const j = (i + 1) % 3, k = (i + 2) % 3, a = H[j] - e, b = H[k] - e; quad(pt(i, s * H[i], j, -a, k, -b), pt(i, s * H[i], j, a, k, -b), pt(i, s * H[i], j, a, k, b), pt(i, s * H[i], j, -a, k, b)); }
  if (e > 0) {
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 1], [1, 2, 0]]) for (const s of [-1, 1]) for (const t of [-1, 1]) { const q = H[k] - e; quad(pt(i, s * H[i], j, t * (H[j] - e), k, -q), pt(i, s * H[i], j, t * (H[j] - e), k, q), pt(i, s * (H[i] - e), j, t * H[j], k, q), pt(i, s * (H[i] - e), j, t * H[j], k, -q)); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) tri([a * H[0], b * (H[1] - e), c * (H[2] - e)], [a * (H[0] - e), b * H[1], c * (H[2] - e)], [a * (H[0] - e), b * (H[1] - e), c * H[2]]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
  chamfers.set(key, g); return g;
}
const extrude = (shape, d) => { const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 8 }); g.translate(0, 0, -d / 2); return g; };
function lancet(w, h) { const s = new THREE.Shape(), a = w / 2, y = h - w * .9; s.moveTo(-a, 0); s.lineTo(a, 0); s.lineTo(a, y); s.quadraticCurveTo(a, y + w * .6, 0, h); s.quadraticCurveTo(-a, y + w * .6, -a, y); s.closePath(); return s; }

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = V(), _n = V(), _c = new THREE.Color(), _nm = new THREE.Matrix3();

export class Kit {
  constructor() { this.b = {}; this.M = new THREE.Matrix4(); this.solids = []; this.signs = []; this.slots = []; this.maxY = .01; }
  // Run fn with everything placed relative to x,y,z and turned by ry
  at(x, y, z, ry, fn, s = 1) { const keep = this.M.clone(); this.M.multiply(_m.compose(V(x, y, z), _q.setFromEuler(_e.set(0, ry, 0)), V(s, s, s))); fn(this); this.M.copy(keep); return this; }
  put(kind, geo, col, x, y, z, o = {}) {
    const B = this.b[kind] || (this.b[kind] = { p: [], n: [], c: [], u: [], a: [] });
    const pos = geo.attributes.position, nor = geo.attributes.normal, ix = geo.index, N = ix ? ix.count : pos.count;
    const L = new THREE.Matrix4().compose(V(x, y, z), _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0)), V(1, 1, 1)); L.premultiply(this.M);
    _nm.getNormalMatrix(L); _c.set(col); const j = 1 + (rnd() - .5) * (o.j ?? .07), r = _c.r * j, g = _c.g * j, b = _c.b * j;
    const pv = V(0, 0, 0).applyMatrix4(L); this.maxY = Math.max(this.maxY, pv.y);
    const us = KINDS[kind].t === 'metalsheet' ? .5 : KINDS[kind].t === 'wood' ? .4 : .3;
    for (let k = 0; k < N; k++) {
      const i = ix ? ix.getX(k) : k; _v.fromBufferAttribute(pos, i); _n.fromBufferAttribute(nor, i);
      const ax = Math.abs(_n.x), ay = Math.abs(_n.y), az = Math.abs(_n.z);
      if (ax > ay && ax > az) B.u.push(_v.z * us, _v.y * us); else if (ay > az) B.u.push(_v.x * us, _v.z * us); else B.u.push(_v.x * us, _v.y * us);
      _v.applyMatrix4(L); _n.applyMatrix3(_nm).normalize();
      B.p.push(_v.x, _v.y, _v.z); B.n.push(_n.x, _n.y, _n.z); B.c.push(r, g, b); B.a.push(pv.x, pv.y, pv.z, rnd());
    }
    return this;
  }
  box(kind, col, x, y, z, w, h, d, o = {}) { const e = Math.min(o.e ?? .05, Math.min(w, h, d) * .3); this.put(kind, chamferBox(w, h, d, e), col, x, y + h / 2, z, o); if (o.solid) this.solid(x, y, z, w, h, d, o.ry || 0); return this; }
  cyl(kind, col, x, y, z, r, h, o = {}) { return this.put(kind, new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.seg || 16, 1, false), col, x, y + h / 2, z, o); }
  sph(kind, col, x, y, z, r, o = {}) { const g = new THREE.SphereGeometry(r, o.seg || 14, o.seg2 || 10); if (o.s) g.scale(...o.s), g.computeVertexNormals(); return this.put(kind, g, col, x, y, z, o); }
  tor(kind, col, x, y, z, r, t, o = {}) { return this.put(kind, new THREE.TorusGeometry(r, t, o.ts || 8, o.seg || 24, o.arc || Math.PI * 2), col, x, y, z, o); }
  // Ridge roof: ridge runs along z (turn with ry)
  gable(kind, col, x, y, z, w, h, d, o = {}) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return this.put(kind, extrude(s, d), col, x, y, z, o); }
  // Two overhanging roof planes with real thickness
  roof(kind, col, x, y, z, w, h, d, o = {}) { const L = Math.hypot(w / 2, h), a = Math.atan2(h, w / 2), t = o.t || .22; return this.at(x, y, z, o.ry || 0, k => { for (const s of [-1, 1]) k.put(kind, chamferBox(L + .15, t, d, .03), col, s * w / 4, h / 2 + t * .45, 0, { rz: -s * a }); k.box('matte', o.cap || col, 0, h + t * .3, 0, .3, .16, d + .04); }); }
  pyramid(kind, col, x, y, z, w, h, o = {}) { const g = new THREE.ConeGeometry(w / Math.SQRT2 * (o.n === 8 ? .77 : 1), h, o.n || 4, 1); g.rotateY(Math.PI / (o.n || 4)); const f = g.toNonIndexed(); f.computeVertexNormals(); return this.put(kind, f, col, x, y + h / 2, z, o); }
  beam(kind, col, a, b, r = .06, seg = 6) { const A = V(...a), D = V(...b).sub(A), g = new THREE.CylinderGeometry(r, r, D.length(), seg, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), D.clone().normalize())); const c = A.addScaledVector(D, .5); return this.put(kind, g, col, c.x, c.y, c.z); }
  truss(a, b, s = .5, col = '#c9ced6') { // box truss, like stage rigging
    const A = V(...a), D = V(...b).sub(A), n = Math.max(2, Math.round(D.length() / s / 1.3)), d = D.clone().normalize();
    const u = (Math.abs(d.y) > .9 ? V(1, 0, 0) : V(0, 1, 0)).cross(d).normalize().multiplyScalar(s / 2), w = d.clone().cross(u).normalize().multiplyScalar(s / 2);
    const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => u.clone().multiplyScalar(i).add(w.clone().multiplyScalar(j)));
    const P = (t, c) => A.clone().addScaledVector(D, t).add(c).toArray();
    C.forEach((c, i) => { this.beam('metal', col, P(0, c), P(1, c), s * .075, 5); for (let k = 0; k < n; k++) this.beam('metal', col, P(k / n, k % 2 ? c : C[(i + 1) % 4]), P((k + 1) / n, k % 2 ? C[(i + 1) % 4] : c), s * .04, 4); });
    return this;
  }
  tube(kind, col, pts, r = .04, seg = 20) { return this.put(kind, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), seg, r, 6), col, 0, 0, 0); }
  window(x, y, z, w, h, o = {}) { // framed window facing +z before turning
    return this.at(x, y, z, o.ry || 0, k => {
      const f = o.f ?? .09, c = o.c || '#f4f1ea', nx = o.nx ?? 2, ny = o.ny ?? 2;
      k.box('win', o.lit || (rnd() > .3 ? '#ffc46b' : '#8b7a58'), 0, 0, .0, w, h, .06, { e: 0, j: .3 });
      k.box('satin', c, 0, h, .06, w + f * 2, f, .16).box('satin', c, 0, -f, .1, w + f * 3, f * 1.2, .26);
      for (const s of [-1, 1]) k.box('satin', c, s * (w / 2 + f / 2), 0, .06, f, h, .16);
      for (let i = 1; i < nx; i++) k.box('satin', c, -w / 2 + w * i / nx, 0, .05, f * .5, h, .08, { e: .01 });
      for (let i = 1; i < ny; i++) k.box('satin', c, 0, h * i / ny - f * .25, .05, w, f * .5, .08, { e: .01 });
    });
  }
  lancet(x, y, z, w, h, o = {}) { return this.at(x, y, z, o.ry || 0, k => { k.put('stone', extrude(lancet(w * 1.34, h * 1.08), .16), o.c || '#cfc8b8', 0, -.04, 0); k.put('win', extrude(lancet(w, h), .1), o.lit || '#ffb45c', 0, .06, .08); k.box('stone', o.c || '#cfc8b8', 0, .06, .12, .07, h * .86, .1, { e: 0 }); }); }
  // Text panel
  sign(text, x, y, z, w, h, o = {}) { const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), V(1, 1, 1)).premultiply(this.M); this.signs.push({ text, w, h, o, m }); return this; }
  // Invisible box the car collides with
  solid(x, y, z, w, h, d, ry = 0) { const m = new THREE.Matrix4().compose(V(x, y + h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V(1, 1, 1)).premultiply(this.M); this.solids.push({ m, s: [w, h, d] }); return this; }
  // Marks where a moving part goes: fn(group) is called when the place is made
  slot(x, y, z, ry, s, fn) { const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V(s, s, s)).premultiply(this.M); this.slots.push({ m, fn }); return this; }
  person(x, y, z, ry, shirt, o = {}) {
    const skin = o.skin || ['#e8b48f', '#c98d63', '#8d5a3b', '#f0c4a3'][rnd() * 4 | 0], hair = ['#2b1a12', '#6b4326', '#111111', '#b98642'][rnd() * 4 | 0], leg = o.leg || ['#27344a', '#3a3a40', '#5b6472'][rnd() * 3 | 0];
    return this.at(x, y, z, ry, k => {
      const sit = o.sit, b = sit ? .42 : .82;
      if (sit) for (const s of [-1, 1]) k.box('matte', leg, s * .12, .38, .2, .17, .17, .5).box('matte', leg, s * .12, 0, .4, .15, .42, .16);
      else for (const s of [-1, 1]) k.box('matte', leg, s * .11, 0, 0, .18, .84, .2).box('matte', '#f2f2f2', s * .11, 0, .05, .19, .1, .32);
      k.put('matte', new THREE.CapsuleGeometry(.23, .34, 4, 10), shirt, 0, b + .36, 0);
      for (const s of [-1, 1]) k.put('matte', new THREE.CapsuleGeometry(.075, .42, 3, 7), shirt, s * .3, b + (o.up ? .72 : .34), o.reach ? .16 : 0, { rz: s * (o.up ? 2.7 : .16), rx: o.reach ? -1 : 0 });
      k.sph('matte', skin, 0, b + .92, 0, .2, { seg: 12 }).sph('matte', hair, 0, b + .985, -.035, .205, { seg: 12, s: [1, .82, 1] });
    }, o.s || 1);
  }
  // Turn the collected parts into meshes. uB drives the assembly animation.
  build(uB = { value: 1 }, shadows = true) {
    const root = new THREE.Group(), depth = patch(new THREE.MeshDepthMaterial(), uB, null, 'depth');
    for (const kind in this.b) {
      const B = this.b[kind], g = new THREE.BufferGeometry();
      for (let i = 3; i < B.a.length; i += 4) B.a[i] = 0; // delays set per part below
      let last = '', d = 0; const R = {};
      for (let i = 0; i < B.a.length; i += 4) { const k = B.a[i].toFixed(2) + B.a[i + 1].toFixed(2) + B.a[i + 2].toFixed(2); if (k !== last) { last = k; d = R[k] ?? (R[k] = Math.min(1, Math.max(0, B.a[i + 1] / this.maxY * .8 + rnd() * .2))); } B.a[i + 3] = d; }
      g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.u, 2)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B.a, 4));
      const m = new THREE.Mesh(g, material(kind, uB)); m.name = kind;
      m.castShadow = shadows && kind !== 'glass' && kind !== 'emit'; m.receiveShadow = kind !== 'emit'; m.customDepthMaterial = depth;
      if (kind === 'glass') m.renderOrder = 2;
      root.add(m);
    }
    this.b = null;
    return root;
  }
}

// ---------- Text panels ----------
export function signMesh({ text, w, h, o, m }) {
  const c = document.createElement('canvas'), px = Math.min(1024, Math.max(256, Math.round(w * 110))); c.width = px; c.height = Math.max(32, Math.round(px * h / w));
  const g = c.getContext('2d'), W = c.width, H = c.height;
  if (o.draw) o.draw(g, W, H);
  else {
    if (o.bg !== 'none') { g.fillStyle = o.bg || '#14202b'; g.fillRect(0, 0, W, H); }
    const L = text.split('\n'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o.fg || '#ffffff';
    let fs = H / L.length * .62; const F = () => g.font = `700 ${fs}px Unbounded, system-ui, sans-serif`; F();
    const widest = Math.max(...L.map(t => g.measureText(t).width)); if (widest > W * .9) { fs *= W * .9 / widest; F(); }
    L.forEach((t, i) => g.fillText(t, W / 2, H / 2 + (i - (L.length - 1) / 2) * fs * 1.25 + fs * .04));
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: t, roughness: .6, transparent: o.bg === 'none', side: o.double ? THREE.DoubleSide : THREE.FrontSide });
  if (o.lit) { mat.emissiveMap = t; mat.emissive.set('#ffffff'); mat.emissiveIntensity = o.lit; mat.userData.lit = o.lit; }
  const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); s.applyMatrix4(m); return s;
}

// ---------- SO-101 robot arm, jointed like the real one (1 unit = 10 cm) ----------
function servo(k, x, y, z, o = {}) { // Feetech bus servo: black case, metal horn
  k.at(x, y, z, 0, q => q.box('satin', '#17181b', 0, -.17, 0, .46, .35, .25, { e: .03, ...o }).cyl('metal', '#b9bec6', .11, -.075, .14, .1, .05, { rx: Math.PI / 2, seg: 14 }).cyl('metal', '#b9bec6', .11, -.075, -.14, .1, .05, { rx: Math.PI / 2, seg: 14 }));
}
export function arm(col = '#f3f2ee', dark = '#17181b') {
  const G0 = new THREE.Group(), joints = []; let cur = G0;
  const link = (y, z, axis, fn) => { const j = new THREE.Group(); j.position.set(0, y, z); cur.add(j); const k = new Kit(); fn(k); j.add(k.build()); joints.push({ j, axis }); cur = j; };
  const b = new Kit(); // base with clamp feet and controller board
  b.box('satin', col, 0, 0, -.1, .95, .1, 1.15).box('satin', col, 0, .1, -.15, .58, .42, .7, { e: .07 }).box('satin', dark, 0, .16, -.52, .44, .3, .16).box('emit', '#ff3b30', .14, .36, -.61, .05, .04, .02);
  for (const s of [-1, 1]) b.box('satin', col, s * .42, .08, .3, .16, .16, .3); servo(b, 0, .36, .1);
  G0.add(b.build());
  link(.54, .1, 'y', k => { k.cyl('satin', col, 0, 0, 0, .27, .12).box('satin', col, 0, .1, 0, .44, .5, .42, { e: .08 }); servo(k, 0, .44, .06); });
  link(.55, .06, 'x', k => { for (const s of [-1, 1]) k.box('satin', col, s * .24, -.14, .0, .07, 1.36, .3, { e: .03 }).cyl('metal', '#c4c8cf', s * .28, 0, 0, .1, .05, { rz: Math.PI / 2 }); k.box('satin', col, 0, .3, -.04, .44, .5, .16); servo(k, 0, 1.1, 0); k.tube('satin', '#8d1f1f', [[.16, .1, -.12], [.2, .5, -.2], [.12, .95, -.12]], .018); });
  link(1.16, 0, 'x', k => { for (const s of [-1, 1]) k.box('satin', col, s * .22, -.13, 0, .06, 1.32, .27, { e: .03 }).cyl('metal', '#c4c8cf', s * .26, 0, 0, .09, .05, { rz: Math.PI / 2 }); k.box('satin', col, 0, .28, -.02, .4, .62, .14); servo(k, 0, 1.12, 0); k.tube('satin', '#222222', [[-.14, .1, -.1], [-.2, .6, -.18], [-.1, 1, -.1]], .018); });
  link(1.18, 0, 'x', k => { k.box('satin', col, 0, -.1, 0, .4, .42, .3, { e: .06 }); servo(k, 0, .34, 0); });
  link(.5, 0, 'y', k => { // fixed jaw with wrist camera
    k.cyl('satin', col, 0, -.04, 0, .2, .12).box('satin', col, -.02, .06, 0, .46, .3, .3, { e: .05 }).box('satin', col, -.17, .3, 0, .1, .72, .26, { rz: .07, e: .03 }).box('matte', '#2a2c31', -.13, .55, 0, .03, .42, .22).box('satin', dark, 0, .2, .26, .2, .16, .14).cyl('metal', '#50545c', 0, .3, .28, .05, .08, { rx: Math.PI / 2 }); servo(k, .06, .24, 0);
  });
  const jaw = new THREE.Group(); jaw.position.set(.15, .28, 0); cur.add(jaw); const jk = new Kit(); jk.box('satin', col, .05, 0, 0, .1, .68, .24, { rz: -.06, e: .03 }).box('matte', '#2a2c31', .0, .26, 0, .03, .4, .2).cyl('metal', '#c4c8cf', 0, -.02, .14, .08, .05, { rx: Math.PI / 2 }); jaw.add(jk.build()); joints.push({ j: jaw, axis: 'z' });
  const tip = new THREE.Group(); tip.position.set(-.02, .86, 0); cur.add(tip);
  G0.userData = { joints, tip, pose(q) { joints.forEach((o, i) => { if (q[i] !== undefined) o.j.rotation[o.axis] = q[i] * (i === 6 ? -1 : 1); }); } };
  G0.userData.pose([0, -.5, 1.7, .9, 0, 0, .3]);
  return G0;
}
