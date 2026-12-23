import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Kit, G, signMesh, rnd, range } from './kit.js';
import { PLACES } from './places.js';
import { makeWorld, PATHS, shore } from './world.js';
import { makePhysics, CANNON, START } from './physics.js';
import { makeRover } from './rover.js';
import { PLANET, swapWorld } from './theme.js';
import { makeGame } from './game.js';
import { makeSound } from './sound.js';
import LETTERS from './letters.js';

const $ = id => document.getElementById(id), PI = Math.PI, clamp = THREE.MathUtils.clamp;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, coarse = matchMedia('(pointer: coarse)').matches;
const KEY = 'peters-world-2'; let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
const tick = () => new Promise(r => setTimeout(r, 0));
const step = (p, t) => { $('bar').style.width = p + '%'; if (t) $('doing').textContent = t; return tick(); };

// ---------- Renderer ----------
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('doing').innerHTML = 'This browser has 3D graphics switched off. The projects are all at <a href="https://www.peterkernohan.com/">peterkernohan.com</a>.'; throw e; }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NeutralToneMapping;
$('stage').append(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42, 1, .5, 700);

await step(6, 'Loading type'); await Promise.race([Promise.all([document.fonts.load('700 40px Unbounded'), document.fonts.load('600 16px Figtree')]), new Promise(r => setTimeout(r, 2500))]).catch(() => { });
const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
await step(12, 'Growing the island'); const W = makeWorld(scene);
const P = makePhysics();
for (const t of W.trees) if (shore(t.x, t.z) < .9) P.solid({ x: t.x, y: 1.5, z: t.z }, { x: 0, y: 0, z: 0, w: 1 }, [.55 * t.s, 3, .55 * t.s], true);
for (const l of W.lampAt) P.solid({ x: l.x, y: 2, z: l.z }, { x: 0, y: 0, z: 0, w: 1 }, [.3, 4, .3], true);
for (const r of W.rocks) if (shore(r.x, r.z) < .99 && r.s > .6) P.solid({ x: r.x, y: r.s * .3, z: r.z }, { x: 0, y: 0, z: 0, w: 1 }, [r.s * 1.5, r.s * 1.2, r.s * 1.5]);

// ---------- Places: a hologram until you arrive, then assembled part by part ----------
const holo = new THREE.ShaderMaterial({ uniforms: { t: G.time, n: G.night }, transparent: true, vertexShader: 'varying vec3 w,nn; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; nn=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*q; }', fragmentShader: `uniform float t,n; varying vec3 w,nn; void main(){ vec3 v=normalize(cameraPosition-w); float f=pow(clamp(1.-abs(dot(nn,v)),0.,1.),1.6); float l=smoothstep(.42,.5,abs(fract(w.y*2.2-t*.35)-.5)); float s=smoothstep(.0,.6,1.-abs(mod(w.y-t*5.,26.)-1.)); vec3 c=mix(vec3(.12,.42,.95),vec3(.7,.93,1.),f+l*.35+s*.6); gl_FragColor=vec4(c*(1.+n*.5),.16+f*.42+l*.16+s*.3);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
const places = [];
for (let i = 0; i < PLACES.length; i++) {
  const p = PLACES[i]; await step(18 + i * 7, 'Modelling ' + p.short);
  const k = new Kit(); p.build(k); const uB = { value: 0 }, root = k.build(uB); root.position.set(p.x, 0, p.z); root.updateMatrixWorld(true);
  const live = new THREE.Group(), ticks = []; live.visible = false; root.add(live);
  for (const s of k.signs) { const m = signMesh(s); m.receiveShadow = true; live.add(m); }
  for (const s of k.slots) { const g = new THREE.Group(); g.kit = () => new Kit(); s.m.decompose(g.position, g.quaternion, g.scale); live.add(g); const outer = g, inner = new THREE.Group(); inner.kit = g.kit; outer.add(inner); const f = s.fn(inner); if (f) ticks.push(f); }
  const parts = root.children.filter(o => o.isMesh).map(m => ({ m, mat: m.material, cast: m.castShadow })); for (const q of parts) { q.m.material = holo; q.m.castShadow = false; if (q.m.name === 'glass') q.m.visible = false; }
  scene.add(root);
  // Roadside sign, always there
  const s = new Kit(); s.cyl('metal', '#dfe3e8', -1.5, 0, 0, .06, 2.3, { seg: 8 }).cyl('metal', '#dfe3e8', 1.5, 0, 0, .06, 2.3, { seg: 8 }).box('satin', '#1d2433', 0, 1.15, 0, 3.6, 1.25, .1, { e: .04 }).sign(p.short + '\n' + p.date.replace(/^(\w+) to /, '$1 – ').replace(' onwards', ''), 0, 1.775, .06, 3.4, 1.08, { bg: '#1d2433' }); const sg = s.build(); sg.add(signMesh(s.signs[0])); sg.position.set(p.x + 6.6, 0, p.z + 12.1); sg.rotation.y = .18; scene.add(sg); P.solid({ x: p.x + 6.6, y: 1, z: p.z + 12.1 }, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .18, 0)), [3.4, 2, .3]);
  places.push({ ...p, i, uB, root, live, ticks, parts, solids: k.solids, built: false, t: -1 });
}
await step(84, 'Placing things to crash into');

// ---------- Things to knock over ----------
const props = [], types = {};
function type(name, max, make, shape, mass) { const k = new Kit(); make(k); const ms = k.build().children.map(m => { const q = new THREE.InstancedMesh(m.geometry, m.material, max); q.castShadow = m.castShadow; q.receiveShadow = true; q.count = 0; q.frustumCulled = false; scene.add(q); return q; }); types[name] = { name, ms, shape, mass, n: 0 }; }
const col = new THREE.Color(), mat4 = new THREE.Matrix4(), ONE = new THREE.Vector3(1, 1, 1);
function add(name, x, y, z, yaw = 0, tint) { const T = types[name], b = P.prop(T.shape, T.mass, x, y, z, yaw), i = T.n++; for (const m of T.ms) { m.count = T.n; m.setColorAt(i, col.set(tint || '#ffffff')); } props.push({ b, T, i, dirty: true }); return b; }
const box = (x, y, z) => new CANNON.Box(new CANNON.Vec3(x / 2, y / 2, z / 2));
type('cone', 30, k => k.box('satin', '#22252a', 0, -.45, 0, .62, .07, .62).cyl('satin', '#ff5a1f', 0, -.38, 0, .24, .82, { r2: .05 }).cyl('satin', '#ffffff', 0, -.12, 0, .172, .2, { r2: .125 }), new CANNON.Cylinder(.08, .3, .9, 8), 3);
type('crate', 30, k => { k.box('wood', '#c89558', 0, -.45, 0, .84, .9, .84); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box('wood', '#a06f3a', a * .4, -.47, b * .4, .14, .94, .14).box('wood', '#a06f3a', 0, a * .4 - .07, b * .42, .9, .14, .08).box('wood', '#a06f3a', a * .42, b * .4 - .07, 0, .08, .14, .9); }, box(.94, .94, .94), 7);
type('brick', 34, k => { k.box('satin', '#ffffff', 0, -.31, 0, 1, .62, 1, { e: .05 }); for (const a of [-.25, .25]) for (const b of [-.25, .25]) k.cyl('satin', '#ffffff', a, .31, b, .15, .13, { seg: 14 }); }, box(1, .64, 1), 4);
type('hex', 20, k => k.cyl('satin', '#ffffff', 0, -.36, 0, .42, .72, { seg: 6 }), new CANNON.Cylinder(.42, .42, .72, 6), 4);
type('round', 20, k => k.cyl('satin', '#ffffff', 0, -.36, 0, .38, .72, { seg: 24 }), new CANNON.Cylinder(.38, .38, .72, 12), 4);
type('ball', 8, k => { for (let i = 0; i < 6; i++) k.put('satin', new THREE.SphereGeometry(.6, 6, 14, i * PI / 3, PI / 3), i % 2 ? '#ffffff' : ['#ff5a1f', '#2f6fdc', '#ffc21f'][i / 2], 0, 0, 0, { j: 0 }); }, new CANNON.Sphere(.6), 1.2);
type('pin', 10, k => k.put('satin', new THREE.LatheGeometry([[0, -.8], [.17, -.8], [.21, -.6], [.27, -.28], [.2, .12], [.105, .38], [.12, .5], [.165, .64], [.12, .78], [0, .82]].map(q => new THREE.Vector2(...q)), 20), '#ffffff', 0, 0, 0, { j: 0 }).tor('satin', '#e0262e', 0, .36, 0, .115, .02, { rx: PI / 2 }).tor('satin', '#e0262e', 0, .28, 0, .14, .02, { rx: PI / 2 }), new CANNON.Cylinder(.13, .2, 1.6, 8), 2.4);
type('bowl', 1, k => { k.sph('satin', '#2b3fa8', 0, 0, 0, 1, { seg: 32, seg2: 22 }); for (const [a, b] of [[-.16, .5], [.16, .5], [0, .22]]) k.sph('matte', '#0c1020', a, Math.sqrt(1 - a * a - b * b) - .04, b, .09); }, new CANNON.Sphere(1), 16);
const at = id => PLACES.find(p => p.id === id), DUP = ['#ffc21f', '#c22f3d', '#2f6fdc', '#ff7a1f', '#ff9ac0', '#1f8a43'], BIN = ['#ffd21f', '#1f5fd6', '#2fae4a', '#7c1f3a'];
{ const z = at('zurich'); for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - r; i++) add('brick', z.x + 10 + (i + r * .5) * 1.04, .33 + r * .66, z.z + 11.2, 0, DUP[(i + r * 2) % 6]); for (let i = 0; i < 6; i++) add('brick', z.x - 14 + i * 1.7, .33, z.z + 11.6 + (i % 2) * .8, i, DUP[i]); }
{ const m = at('malta'); for (let i = 0; i < 26; i++) add(i % 2 ? 'hex' : 'round', m.x - 15 + (i % 9) * 1.35 + (i > 17 ? .6 : 0), .38, m.z + 11.1 + Math.floor(i / 9) * 1.1, i, BIN[i % 4]); }
{ const c = at('camp'); for (let i = 0; i < 6; i++) add('ball', c.x - 14 + i * 2.1, .62, c.z + 11.2 + (i % 2) * 1.1); }
{ const l = at('leixlip'); for (let i = 0; i < 12; i++) add('cone', l.x - 15 + i * 1.9 + (i > 6 ? 4 : 0), .47, l.z + 11.6); }
{ const r = at('pickplace'); for (let i = 0; i < 8; i++) add('cone', r.x - 13 + i * 1.5, .47, r.z + 11.8); for (let i = 0; i < 6; i++) add('crate', r.x + 11 + (i < 3 ? i : i < 5 ? i - 2.5 : 1), .48 + (i < 3 ? 0 : i < 5 ? .95 : 1.9), r.z + 11.6); }
{ const s = at('shed'); for (let i = 0; i < 10; i++) add('crate', s.x - 14 + (i < 4 ? i : i < 7 ? i - 3.5 : i < 9 ? i - 6 : 1.5), .48 + (i < 4 ? 0 : i < 7 ? .95 : i < 9 ? 1.9 : 2.85), s.z + 11.4); }
// Bowling lane between Warsaw and the Shed, ramp between Maynooth and the workshop
const lane = { x: 26, z: -17 }; for (let r = 0, n = 0; r < 4; r++) for (let i = 0; i <= r; i++, n++) add('pin', lane.x + (i - r / 2) * 1.05, .84, lane.z - 6 - r * .95); add('bowl', lane.x, 1.02, lane.z + 8);
{ const k = new Kit(); k.box('wood', '#e0b272', lane.x, 0, lane.z, 5, .035, 24, { e: 0 }).box('satin', '#ff5a1f', lane.x - 2.6, 0, lane.z, .22, .3, 24, { solid: 1 }).box('satin', '#ff5a1f', lane.x + 2.6, 0, lane.z, .22, .3, 24, { solid: 1 }); for (const x of [-26, 26]) k.at(x, 0, 48.5, 0, q => { const g = new THREE.Shape(); g.moveTo(-3.4, 0); g.lineTo(3.4, 0); g.lineTo(3.4, 1.7); g.closePath(); const e = new THREE.ExtrudeGeometry(g, { depth: 4, bevelEnabled: false }); e.translate(0, 0, -2); q.put('wood', e, '#c89558', 0, 0, 0, { ry: PI / 2 }); for (let i = 0; i < 5; i++) q.box('satin', i % 2 ? '#ffffff' : '#ff5a1f', -1.6 + i * .8, 1.68, -3.3, .8, .08, .2, { e: 0 }); });
  const m = k.build(); scene.add(m); for (const s of k.solids) solid(s); const tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.atan2(1.7, 6.8), 0, 0)); for (const x of [-26, 26]) P.solid(new THREE.Vector3(x, .85, 48.5).addScaledVector(new THREE.Vector3(0, 1, 0).applyQuaternion(tilt), -.25), tilt, [4, .5, 7]); }
function solid(s, off) { const pos = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(); s.m.decompose(pos, q, sc); if (off) pos.add(off); return P.solid(pos, q, [s.s[0] * sc.x, s.s[1] * sc.y, s.s[2] * sc.z]); }
{ const g = W.fix.build(); scene.add(g); for (const s of W.fix.signs) scene.add(signMesh(s)); for (const s of W.fix.solids) solid(s); }
// Rail fences along the way
type('rail', 60, k => { for (const s of [-1, 1]) k.box('wood', '#a9794a', s * 1.45, -.6, 0, .17, 1.2, .17); for (const y of [-.28, .18]) k.box('wood', '#c2915c', 0, y, 0, 3.2, .15, .08); }, box(3.1, 1.2, .2), 4);
for (const [z, a, b] of [[60.5, 4, 48], [4.5, -42, 20], [-51.4, -42, -2], [84, 4, 30]]) for (let x = a; x < b; x += 3.3) if (Math.abs(Math.abs(x) - 26) > 5) add('rail', x, .61, z);
// The name, in letters you can drive through
const letters = []; for (const [word, z, colr] of [['PETER', 71.5, '#ff5a1f'], ['KERNOHAN', 77.5, '#ffffff']]) { const S = 3.1; let w = 0; for (const c of word) w += LETTERS[c].w * S; let x = -28 - w / 2; for (const c of word) { const L = LETTERS[c], sp = new THREE.ShapePath(); for (const [o, ...a] of L.o) o === 'M' ? sp.moveTo(...a) : o === 'L' ? sp.lineTo(...a) : o === 'Q' ? sp.quadraticCurveTo(...a) : sp.bezierCurveTo(...a); const g = new THREE.ExtrudeGeometry(sp.toShapes(), { depth: .3, bevelEnabled: true, bevelSize: .014, bevelThickness: .02, bevelSegments: 3, curveSegments: 8 }); g.scale(S, S, S); g.computeBoundingBox(); const b = g.boundingBox, s = b.getSize(new THREE.Vector3()), m = b.getCenter(new THREE.Vector3()); g.translate(-m.x, -m.y, -m.z); const mesh = new THREE.Mesh(g, [new THREE.MeshStandardMaterial({ color: colr, roughness: .35 }), new THREE.MeshStandardMaterial({ color: word === 'PETER' ? '#c93c0c' : '#cfd6e2', roughness: .45 })]); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); letters.push(mesh); const body = P.prop(box(s.x * .96, s.y, s.z), 3.5, x + m.x, s.y / 2 + .02, z); props.push({ b: body, mesh, dirty: true }); x += L.w * S; } }

await step(90, 'Building the rover'); const R = makeRover(scene); for (const s of R.signs) R.root.add(signMesh(s));

// ---------- Particles: dust and confetti ----------
const D = new THREE.Object3D(), dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: PLANET ? '#e2a184' : '#e6d9b8', roughness: 1, transparent: true, opacity: .5, depthWrite: false }), 70), puffs = Array.from({ length: 70 }, () => ({ l: 0 })); let pi = 0;
const conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.34, .2), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .5 }), 170), bits = Array.from({ length: 170 }, (_, i) => { conf.setColorAt(i, col.set(['#ff5a1f', '#ffc21f', '#2f6fdc', '#35b0a0', '#e0559a', '#ffffff'][i % 6])); return { l: 0 }; }); dust.frustumCulled = conf.frustumCulled = false; scene.add(dust, conf);
function party(x, y, z) { if (reduce) return; for (const b of bits) Object.assign(b, { l: range(2, 3.6), x: x + range(-9, 9), y: y + range(-1, 3), z: z + range(-1, 3), vx: range(-5, 5), vy: range(7, 16), vz: range(-1, 7), r: rnd() * 6, w: range(-9, 9) }); }
function particles(dt) {
  puffs.forEach((p, i) => { if (p.l > 0) { p.l -= dt; p.x += p.vx * dt; p.y += dt * .9; p.z += p.vz * dt; } D.position.set(p.x || 0, p.y || -9, p.z || 0); D.rotation.set(0, 0, 0); D.scale.setScalar(p.l > 0 ? p.s * (1.5 - p.l) * Math.min(1, p.l * 3) : 0.0001); D.updateMatrix(); dust.setMatrixAt(i, D.matrix); }); dust.instanceMatrix.needsUpdate = true;
  bits.forEach((b, i) => { if (b.l > 0) { b.l -= dt; b.vy -= 13 * dt; b.vy = Math.max(b.vy, -3.4); b.vx *= .985; b.vz *= .985; b.x += (b.vx + Math.sin(b.l * 6 + b.r) * 1.2) * dt; b.y = Math.max(.06, b.y + b.vy * dt); b.z += b.vz * dt; if (b.y > .1) b.r += b.w * dt; } D.position.set(b.x || 0, b.y || -9, b.z || 0); D.rotation.set(b.r || 0, (b.r || 0) * .7, 0); D.scale.setScalar(b.l > 0 ? Math.min(1, b.l * 2) : .0001); D.updateMatrix(); conf.setMatrixAt(i, D.matrix); }); conf.instanceMatrix.needsUpdate = true;
}
const skid = new THREE.InstancedMesh(new THREE.PlaneGeometry(.26, .8).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#20242c', transparent: true, opacity: .3, depthWrite: false }), 240); skid.frustumCulled = false; skid.count = 0; scene.add(skid); let sk = 0;
function skids(slip) { if (!slip) return; for (const i of [2, 3]) { const w = P.vehicle.wheelInfos[i]; if (!w.isInContact) continue; const n = P.chassis.velocity; D.position.set(w.worldTransform.position.x, .066, w.worldTransform.position.z); D.rotation.set(0, Math.atan2(n.x, n.z), 0); D.scale.setScalar(1); D.updateMatrix(); skid.setMatrixAt(sk++ % 240, D.matrix); } skid.count = Math.min(240, sk); skid.instanceMatrix.needsUpdate = true; }
// Marker over the next place
const mark = new THREE.Group(), pin = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: '#ff5a1f', emissive: '#ff5a1f', emissiveIntensity: .7, roughness: .3 })), ring = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 48).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ff5a1f', transparent: true, depthWrite: false })); pin.scale.set(.8, 1.25, .8); mark.add(pin, ring); scene.add(mark);

// ---------- Sound (made in code, off until asked for) ----------
let A = null, slipping = false;
const note = (fq, t, d, v = .16, type = 'triangle') => { if (!A) return; const o = A.x.createOscillator(), g = A.x.createGain(), n = A.x.currentTime + t; o.type = type; o.frequency.value = fq; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g); g.connect(A.out); o.start(n); o.stop(n + d + .05); };
const chime = () => [392, 494, 587, 784, 988].forEach((f, i) => note(f, i * .09, .7)); let lastHit = 0;
for (const hit of [P.chassis, P.twin]) hit.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()), n = performance.now(); if (v > 2.5 && n - lastHit > 90) { lastHit = n; shake = Math.min(.5, v * .025); note(70 + Math.random() * 50, 0, .22, Math.min(.4, v * .035), 'square'); } });

// ---------- Input ----------
const keys = {}, joy = { on: false, x: 0, y: 0 }; let yaw = .35, camY = .35, view = 0, yawOff = 0, pitchOff = 0, zoom = 1, shake = 0, playing = false, boostBtn = false;
addEventListener('keydown', e => { if (e.target.closest?.('button,a') && (e.key === 'Enter' || e.key === ' ')) return; const k = e.key.toLowerCase(); keys[k] = true; if (k.startsWith('arrow') || k === ' ') e.preventDefault(); if (!playing && (k.startsWith('arrow') || 'wasd'.includes(k))) begin(); if (k === 'r') recover(); if (k === 'c') swap(); if (k === 'm') panel(!$('list').classList.contains('on')); if (k === 'escape') { panel(false); hideCard(); } });
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
const el = renderer.domElement, pts = new Map(); let pinch = 0;
el.addEventListener('pointerdown', e => { panel(false); if (!playing) return; el.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY }); if (e.pointerType !== 'mouse' && pts.size === 1) { joy.on = true; joy.id = e.pointerId; $('joy').style.cssText = `display:block;left:${e.clientX}px;top:${e.clientY}px`; $('knob').style.transform = ''; } else if (pts.size === 2) endJoy(); });
el.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (joy.on && e.pointerId === joy.id) { let x = p.x - p.sx, y = p.y - p.sy; const d = Math.hypot(x, y), m = 56; if (d > m) { x *= m / d; y *= m / d; } joy.x = x / m; joy.y = y / m; $('knob').style.transform = `translate(${x}px,${y}px)`; }
  else if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) zoom = clamp(zoom * pinch / d, .5, 1.8); pinch = d; yawOff -= dx * .003; }
  else if (e.pointerType === 'mouse') { yawOff -= dx * .006; pitchOff = clamp(pitchOff + dy * .004, -.42, .6); } });
function endJoy() { joy.on = false; joy.x = joy.y = 0; $('joy').style.display = 'none'; } const up = e => { pts.delete(e.pointerId); pinch = 0; if (e.pointerId === joy.id) endJoy(); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
el.addEventListener('wheel', e => { e.preventDefault(); zoom = clamp(zoom * (1 + e.deltaY * .001), .5, 1.8); }, { passive: false });
for (const t of ['pointerdown', 'pointerup', 'pointercancel', 'pointerleave']) $('boost').addEventListener(t, () => { boostBtn = t === 'pointerdown'; $('boost').classList.toggle('on', boostBtn); });

// ---------- Interface ----------
const nBuilt = () => places.filter(p => p.built).length, next = () => places.find(p => !p.built);
$('rows').innerHTML = places.map(p => `<li><button data-i="${p.i}"><i></i><span><b></b><small></small></span><em>Go</em></button></li>`).join(''); [...$('rows').children].forEach((li, i) => { li.querySelector('b').textContent = places[i].name; li.querySelector('small').textContent = places[i].date; });
$('track').innerHTML = places.map(p => `<button data-i="${p.i}" title=""><i></i><span></span></button>`).join(''); [...$('track').children].forEach((b, i) => { b.title = places[i].name; b.querySelector('span').textContent = places[i].short; });
for (const id of ['rows', 'track']) $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { panel(false); travel(+b.dataset.i); } });
function refresh() { const n = nBuilt(); $('count').textContent = `${n} of ${places.length} built`; [...$('rows').children].forEach((li, i) => li.classList.toggle('done', places[i].built)); [...$('track').children].forEach((b, i) => { b.classList.toggle('done', places[i].built); b.classList.toggle('here', active === i); }); $('all').disabled = n === places.length; }
function panel(on) { $('list').classList.toggle('on', on); $('list').inert = !on; $('places').setAttribute('aria-expanded', on); }
$('places').onclick = () => panel(!$('list').classList.contains('on')); $('world').textContent = PLANET ? 'Go to Earth' : 'Go to the planet'; $('world').onclick = () => { save(); if (!swapWorld()) toast('This browser won’t let me switch worlds'); }; $('nuts').onclick = () => { const on = !$('list').classList.contains('on'); panel(on); if (on) $('games').scrollIntoView({ block: 'center' }); }; $('closeList').onclick = () => panel(false);
$('all').onclick = () => { places.forEach((p, i) => setTimeout(() => build(p, false, true), i * 260)); panel(false); };
$('reset').onclick = () => { for (const q of props) { q.b.position.copy(q.b.home.p); q.b.quaternion.copy(q.b.home.q); q.b.velocity.setZero(); q.b.angularVelocity.setZero(); q.b.updateAABB(); q.b.sleep(); q.dirty = true; } panel(false); };
const MODES = ['auto', 'day', 'golden', 'night'], MN = { auto: 'Light: follows the story', day: 'Light: day', golden: 'Light: sunset', night: 'Light: night' }; let mode = 'auto';
$('time').onclick = () => { mode = MODES[(MODES.indexOf(mode) + 1) % 4]; $('time').title = $('time').ariaLabel = MN[mode]; toast(MN[mode]); };
function setSound(on) { try { A ??= makeSound(); A.on(on); $('sound').setAttribute('aria-pressed', on); if (on) chime(); return true; } catch { toast('Sound is not available here'); return false; } }
$('sound').onclick = () => { const on = $('sound').getAttribute('aria-pressed') !== 'true'; if (setSound(on)) toast(on ? 'Sound on' : 'Sound off'); }; document.addEventListener('visibilitychange', () => { if (A && $('sound').getAttribute('aria-pressed') === 'true') A.on(!document.hidden); });
const swap = () => { view = 1 - view; $('view').title = $('view').ariaLabel = view ? 'Camera: from above' : 'Camera: behind the rover'; toast($('view').title); }; $('view').onclick = swap;
let tt; function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 1800); }
function showCard(p) { $('pic').hidden = !p.img; if (p.img) { $('pic').src = `img/${p.img}.webp`; $('pic').alt = 'Photo: ' + p.name; } $('cd').textContent = p.date; $('ct').textContent = p.name; $('sn').textContent = p.stat[0]; $('sl').textContent = p.stat[1]; $('cp').textContent = p.line; $('cl').href = p.link; $('cl').textContent = p.link.endsWith('.html') ? 'See the project' : 'Visit my site'; $('card').classList.add('on'); $('card').inert = false; }
function hideCard() { $('card').classList.remove('on'); $('card').inert = true; } $('cx').onclick = hideCard;
$('go').onclick = () => begin(); $('goSound').onclick = () => { setSound(true); begin(); }; function begin() { if (playing) return; playing = true; document.body.classList.add('play'); toast(coarse ? 'Drag anywhere to drive' : 'WASD or arrow keys to drive, Shift to boost, Space to drift'); }

function build(p, instant, quiet) {
  if (p.built) return; p.built = true; for (const q of p.parts) { q.m.material = q.mat; q.m.castShadow = q.cast; q.m.visible = true; }
  const off = new THREE.Vector3(p.x, 0, p.z); for (const s of p.solids) solid(s, off); const c = P.chassis.position; if (Math.abs(c.x - p.x) < 17 && c.z - p.z < 9.5 && c.z - p.z > -13) P.place(p.x, p.z + 16, PI / 2);
  if (instant || reduce) { p.uB.value = 1; p.t = 9; p.live.visible = true; p.live.scale.setScalar(1); } else { p.t = 0; if (!quiet) { party(p.x, 5, p.z + 7); cheer = 2.2; } chime(); }
  refresh(); save(); if (!instant && !quiet && nBuilt() === places.length) setTimeout(() => { party(p.x, 8, p.z + 9); toast('All nine built. Now find the gold nuts'); }, 2600);
}
function travel(i) { begin(); const p = places[i]; fade(() => { P.place(p.x + (i === 0 ? 4 : -7), p.z + 16, PI / 2); yaw = -PI / 2; fw = 1; camPos.set(0, 0, 0); }); }
function fade(fn) { if (reduce) return fn(); $('fade').classList.add('on'); setTimeout(() => { fn(); $('fade').classList.remove('on'); }, 260); }
function recover() { const c = P.chassis.position; let s = game.respawn(), m = 1e9; if (!s) for (const R of PATHS) for (let i = 0; i <= 120; i++) { const q = R.getPointAt(i / 120), d = (q.x - c.x) ** 2 + (q.z - c.z) ** 2; if (d < m) { m = d; const t = R.getTangentAt(i / 120), f = v3.set(0, 0, 1).applyQuaternion(q4.copy(P.chassis.quaternion)), k = f.x * t.x + f.z * t.z < 0 ? PI : 0; s = { x: q.x, z: q.z, yaw: Math.atan2(t.x, t.z) + k }; } } fade(() => { P.place(s.x, s.z, s.yaw); yaw = s.yaw + PI; camPos.set(0, 0, 0); }); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(snap())); } catch { } }, snap = () => ({ built: places.filter(p => p.built).map(p => p.id), x: P.chassis.position.x, z: P.chassis.position.z, ...game?.data() });

P.places = places;
const game = makeGame({ scene, W, P, R, props, lane, saved, toast, chime, note, party, save: () => save(), fade, panel, begin, isPlaying: () => playing, face: a => { yaw = a + PI; yawOff = pitchOff = 0; fw = 0; camPos.set(0, 0, 0); } });

// ---------- Quality ----------
let tier = coarse ? 'medium' : 'high', auto = true, composer = null, bloom = null, scale = 1;
function setTier(t) { tier = t; const hi = t === 'high', lo = t === 'low'; scale = 1; W.sun.shadow.mapSize.setScalar(lo ? 1024 : 2048); W.sun.shadow.map?.dispose(); W.sun.shadow.map = null; W.grass.visible = !lo; W.grass.children.forEach(m => { m.count = Math.round((m.userData.n ??= m.count) * (hi ? 1 : .5)); }); resize(); $('quality').title = $('quality').ariaLabel = `Quality: ${t}${auto ? ' (automatic)' : ''}`; }
$('quality').onclick = () => { auto = false; setTier({ high: 'low', low: 'medium', medium: 'high' }[tier]); toast(`Quality: ${tier}, ${Math.round(fps)} frames a second`); };
function resize() { const w = innerWidth, h = innerHeight, r = Math.min(devicePixelRatio || 1, tier === 'high' ? 1.75 : tier === 'medium' ? 1.5 : 1.1) * scale; renderer.setPixelRatio(r); renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (tier === 'high') { if (!composer) { composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 })); composer.addPass(new RenderPass(scene, camera)); const ao = new GTAOPass(scene, camera, w, h); ao.updateGtaoMaterial({ radius: .9, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 12, screenSpaceRadius: false }); ao.blendIntensity = .9; composer.addPass(ao); composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 u; void main(){ vec3 c=texture2D(tDiffuse,u).rgb; bvec3 ok=bvec3(c.r>=0.&&c.r<1e4,c.g>=0.&&c.g<1e4,c.b>=0.&&c.b<1e4); gl_FragColor=vec4(all(ok)?min(c,vec3(12.)):vec3(.5),1.); }' })); bloom = new UnrealBloomPass(new THREE.Vector2(w, h), .1, .45, 2.2); composer.addPass(bloom); composer.addPass(new OutputPass()); } composer.setPixelRatio(r); composer.setSize(w, h); } }
addEventListener('resize', resize);

// ---------- Loop ----------
const camPos = new THREE.Vector3(), camTo = new THREE.Vector3(), look = new THREE.Vector3(), aim = new THREE.Vector3(), v3 = new THREE.Vector3(), q4 = new THREE.Quaternion(); let offW = 0, active = -1, cheer = 0, carded = false, fw = 0, last = 0, T = 0, fT = 0, fN = 0, flip = 0, wet = 0, dustT = 0, saveT = 0, tod = 'day', fps = 60, was = null, fr = 0, stuck = 0, jam = 0;
function frame(ms) {
  const raw = Math.min(.25, (ms - last) / 1000 || .016), dt = Math.min(raw, .066); last = ms; T += dt; G.time.value = T;
  // Controls
  let thr = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0), turn = (keys.a || keys.arrowleft ? 1 : 0) - (keys.d || keys.arrowright ? 1 : 0); const brake = !!keys[' '], boost = !!keys.shift || boostBtn, c = P.chassis;
  if (joy.on) { const m = Math.hypot(joy.x, joy.y); if (m > .16) { const Y = camY, dx = Math.sin(Y) * joy.y + Math.cos(Y) * joy.x, dz = Math.cos(Y) * joy.y - Math.sin(Y) * joy.x, f = new THREE.Vector3(0, 0, 1).applyQuaternion(q4.copy(c.quaternion)); let e = Math.atan2(dx, dz) - Math.atan2(f.x, f.z); e = Math.atan2(Math.sin(e), Math.cos(e)); const back = stuck > .7 || (Math.abs(e) > 2.5 && P.speed < 2); if (back) { thr = -m; turn = clamp((e > 0 ? PI - e : -PI - e) * -1.6, -1, 1) * -1; } else { thr = m * (Math.abs(e) > 1.2 ? .55 : 1); turn = clamp(e * 1.9, -1, 1); } stuck = Math.abs(P.speed) < .6 ? stuck + dt : Math.max(0, stuck - dt * .6); } }
  if (!playing || game.locked) thr = turn = 0;
  P.drive(thr, turn, boost, brake, dt); P.step(dt);
  R.root.position.copy(c.position); R.root.quaternion.copy(c.quaternion); P.vehicle.wheelInfos.forEach((w, i) => { P.vehicle.updateWheelTransform(i); R.wheels[i].position.copy(w.worldTransform.position); R.wheels[i].quaternion.copy(w.worldTransform.quaternion); });
  cheer -= dt; R.pose(T, P.steer, P.speed, cheer); R.lamp.intensity = W.now.n * 130;
  for (const p of props) if (p.dirty || p.b.sleepState !== 2) { p.dirty = p.b.sleepState !== 2; if (p.mesh) { p.mesh.position.copy(p.b.position); p.mesh.quaternion.copy(p.b.quaternion); } else { mat4.compose(v3.copy(p.b.position), q4.copy(p.b.quaternion), ONE); for (const m of p.T.ms) { m.setMatrixAt(p.i, mat4); m.instanceMatrix.needsUpdate = true; } } if (p.b.position.y < -20) { p.b.position.copy(p.b.home.p); p.b.velocity.setZero(); } }
  jam = thr && Math.abs(P.speed) < .5 ? jam + dt : 0; if (jam > 1.6) { jam = 0; c.velocity.y = 5.5; const f = v3.set(0, 0, 1).applyQuaternion(q4.copy(c.quaternion)); c.velocity.x -= f.x * thr * 5; c.velocity.z -= f.z * thr * 5; }
  // Upside down or in the sea: put the rover back
  flip = P.up < .25 ? flip + dt : 0; wet = shore(c.position.x, c.position.z) > 1.0 ? wet + dt : 0; if (wet > 0) c.position.y -= 0; if (flip > 1.4 || wet > .5) { if (wet > .5) toast('Rovers don’t float'); flip = wet = 0; recover(); }
  dustT -= dt; const sp = Math.abs(P.speed); if (dustT < 0 && sp > 5 && !reduce) { dustT = .05; const w = P.vehicle.wheelInfos[2 + (pi % 2)]; if (w.isInContact) Object.assign(puffs[pi++ % 70], { l: 1, x: w.worldTransform.position.x, y: .15, z: w.worldTransform.position.z, vx: range(-1, 1), vz: range(-1, 1), s: range(.12, .22) + (brake || boost ? .14 : 0) }); } particles(dt); { const f = v3.set(1, 0, 0).applyQuaternion(q4.copy(c.quaternion)), side = Math.abs(f.x * c.velocity.x + f.z * c.velocity.z); slipping = side > 3.2 || (brake && sp > 6); skids(slipping); }
  game.update(dt, T);
  // Which place are we at
  let here = -1; if (playing) for (const p of places) if (Math.hypot(c.position.x - p.x, (c.position.z - p.z - 14) * 1.25) < (active === p.i ? 17 : 13.5)) here = p.i;
  if (here !== active) { active = here; if (here >= 0) { build(places[here], false, game.racing); carded = false; } else hideCard(); refresh(); }
  // Drive past and the view stays clear; slow down and the card opens
  if (active >= 0 && !carded && sp < 8 && !game.racing) { carded = true; showCard(places[active]); }
  for (const p of places) { if (p.t >= 0 && p.t < 2.6) { p.t += dt; p.uB.value = Math.min(1, p.t / 2.1); if (p.t > 1.7) { p.live.visible = true; p.live.scale.setScalar(1); } } if (p.built && Math.abs(c.position.x - p.x) < 60 && Math.abs(c.position.z - p.z) < 62) for (const f of p.ticks) f(T); }
  // Light follows the story
  tod = mode === 'auto' ? (active >= 0 ? places[active].tod : playing ? tod : 'day') : mode; W.light(tod, dt, v3.set(look.x - Math.sin(camY) * 15 * (1 - fw), 0, look.z - Math.cos(camY) * 15 * (1 - fw)), camera);
  const GC = { warsaw: ['#a24dff', '#ff5fc0'], malta: ['#5a6bff', '#fff0dc'], london: ['#ff9f3a', '#ff6fc4'] }[active >= 0 ? places[active].id : '']; W.glow.forEach((l, i) => { if (GC) { const p = places[active]; l.color.set(GC[i]); l.position.set(p.x + (i ? 5 : -5) + (p.id === 'london' ? -3 : 0), 4.4, p.z + (p.id === 'malta' ? 3 : 2)); } l.intensity += ((GC ? 95 * W.now.n : 0) - l.intensity) * Math.min(1, dt * 2); });
  // Marker and guide
  const n = next(); mark.visible = !!n && playing; if (n) { mark.position.set(n.x, 0, n.z + 15); pin.position.y = 5.4 + Math.sin(T * 2.4) * .5; pin.rotation.y = T * 1.6; const k = (T * .6) % 1; ring.scale.setScalar(2 + k * 5); ring.position.y = .09; ring.material.opacity = .8 * (1 - k); const dx = n.x - c.position.x, dz = n.z + 14 - c.position.z, d = Math.hypot(dx, dz); $('guide').classList.toggle('on', d > 18); $('gn').textContent = n.short; $('gd').textContent = Math.round(d) + ' m'; $('ga').style.transform = `rotate(${(-(Math.atan2(dx, dz) - camY) + PI)}rad)`; } else $('guide').classList.remove('on');
  // Camera: rides behind the rover, swings round to show each place, and backs off walls
  const tall = innerWidth < innerHeight, slow = active >= 0 && sp < 7 && !game.racing, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)); fw += ((slow ? 1 : 0) - fw) * (1 - Math.exp(-dt * (slow ? 1.5 : 2.6)));
  const fd = v3.set(0, 0, 1).applyQuaternion(q4.copy(c.quaternion)); fd.y = 0; fd.normalize(); const hx = fd.x, hz = fd.z;
  if (sp > 4 && !pts.size) { const k = Math.exp(-dt * .9); yawOff *= k; pitchOff *= k; }
  if (view) yaw += wrap(.38 - yaw) * (1 - Math.exp(-dt * 2)); else if (playing && P.speed > .8) yaw += wrap(Math.atan2(hx, hz) + PI - yaw) * (1 - Math.exp(-dt * (joy.on ? 1.35 : 2.3) * Math.min(1, sp / 7)));
  let dist, pitch, fov, Y = yaw + yawOff; const lead = view ? 2 : 4.2;
  aim.set(c.position.x + hx * lead + c.velocity.x * .1, c.position.y + (view ? .6 : 1.5), c.position.z + hz * lead + c.velocity.z * .1);
  if (view) { dist = tall ? 40 : 31; pitch = .66; fov = 36; } else { dist = (tall ? 18 : 14.5) + sp * .1; pitch = tall ? .4 : .31; fov = (tall ? 54 : 46) + Math.min(11, sp * .38); }
  if (active >= 0) { const p = places[active], e = fw * fw * (3 - 2 * fw); camTo.set(p.x + (c.position.x - p.x) * .25, tall ? 3 : 4.6, p.z + 2); aim.lerp(camTo, e); dist += ((tall ? 58 : 40) - dist) * e; pitch += ((tall ? .42 : .33) - pitch) * e; fov += (40 - fov) * e; Y += wrap(.3 + (reduce ? 0 : Math.sin(T * .17) * .2) + yawOff - Y) * e; }
  if (!playing) { aim.set(tall ? -27 : -36.5, tall ? -3 : 2.6, 78); dist = tall ? 66 : 40; pitch = tall ? .3 : .2; fov = 42; Y = .3 + (reduce ? 0 : Math.sin(T * .2) * .16); }
  dist *= zoom; pitch = clamp(pitch + pitchOff, .1, 1.3); camY = Y; const place = d => camTo.set(aim.x + Math.sin(Y) * Math.cos(pitch) * d, aim.y + Math.sin(pitch) * d, aim.z + Math.cos(Y) * Math.cos(pitch) * d); place(dist);
  if (playing && fw < .4) { const h = P.clear(aim, camTo); if (h > 0) place(Math.max(5, h - .9)); } camTo.y = Math.max(1.2, camTo.y);
  { const on = $('card').classList.contains('on') ? 1 : 0; offW += (on - offW) * (1 - Math.exp(-dt * 3)); const w = innerWidth, h = innerHeight, side = w > 760; camera.fov = camera.fov + (fov - camera.fov) * (1 - Math.exp(-dt * 4)); camera.setViewOffset(w, h, side ? offW * 196 : 0, side ? 0 : offW * 105, w, h); }
  if (!camPos.lengthSq()) { camPos.copy(camTo); look.copy(aim); camera.fov = fov; } const near = 1 - fw * .6; camPos.lerp(camTo, 1 - Math.exp(-dt * (playing ? 6.5 * near : 1.6))); look.lerp(aim, 1 - Math.exp(-dt * (playing ? 9 * near : 1.6))); camera.position.copy(camPos); if (shake > .01 && !reduce) { camera.position.x += (rnd() - .5) * shake; camera.position.y += (rnd() - .5) * shake; shake *= .86; } camera.lookAt(look); G.car.value.copy(playing && fw < .5 ? c.position : camera.position);
  if (A) A.set({ sp, thr, slip: slipping, boost: boost && !!thr, near: clamp((shore(c.position.x, c.position.z) - .55) / .4, 0, 1), playing, n: W.now.n, racing: game.racing });
  // Skip what can't be seen: far grass and plants, and every other shadow pass on lighter settings
  if (fr++ % 6 === 0) { const far = tier === 'high' ? 125 : tier === 'medium' ? 82 : 62; for (const [grp, d] of [[W.grass, far], [W.plants, far * 2.1]]) for (const o of grp.children) { const s = o.boundingSphere; if (s && s.radius < 90) o.visible = Math.hypot(s.center.x - camera.position.x, s.center.z - camera.position.z) - s.radius < d; } }
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = tier === 'high' || fr % 2 === 0;
  renderer.toneMappingExposure = W.now.ex; if (tier === 'high') { bloom.threshold = 2.4 - 1.35 * W.now.n; bloom.strength = .1 + .2 * W.now.n; composer.render(dt); } else renderer.render(scene, camera);
  // Step quality down if this device can't keep up. A phone capped at 30 by its battery saver is left alone.
  fT += raw; fN++; if (fT > (T < 9 ? 1.2 : 2.5)) { fps = fN / fT; fT = fN = 0; if (auto && T > 2 && !document.hidden && raw < .25) { if (fps < 44) { if (was && fps > 27 && fps < 33 && Math.abs(fps - was.fps) < 2) { auto = false; setTier(was.tier); scale = was.scale; resize(); } else { was = { fps, tier, scale }; if (tier === 'high') setTier(fps < 20 ? 'low' : 'medium'); else if (fps < 24 && tier === 'medium') setTier('low'); else if (scale > .7) { scale -= .15; resize(); } else if (tier === 'medium') setTier('low'); } } else was = null; } }
  if ((saveT += dt) > 4) { saveT = 0; if (playing) save(); }
}
document.addEventListener('visibilitychange', () => renderer.setAnimationLoop(document.hidden ? null : frame));

const hot = window.claude?.hot, S0 = d => { d = d?.built ? d : saved; for (const p of places) if (d.built?.includes(p.id)) build(p, true); if (typeof d.x === 'number' && d.built?.length && shore(d.x, d.z) < .95) { const i = places.map(p => p.built).lastIndexOf(true); P.place(places[i].x - 7, places[i].z + 16, PI / 2); $('go').textContent = 'Keep driving'; } };
hot?.snapshot?.(snap); if (hot?.ready) hot.ready(S0); else S0(hot?.data);
refresh(); panel(false); hideCard(); await step(96, 'Warming up the lights'); setTier(tier);
for (let i = 0; i < 3; i++) W.light('day', 5, aim, camera);
window.__peter = { ride(x, z, a) { P.place(x, z, a); yaw = a + PI; fw = 0; camPos.set(0, 0, 0); P.chassis.velocity.set(Math.sin(a) * 9, 0, Math.cos(a) * 9); }, snap() { fw = offW = 1; camPos.set(0, 0, 0); }, view(a, b, z) { yawOff = a; pitchOff = b; zoom = z; }, P, places, travel, build, setTier, get tier() { return tier; }, get fps() { return fps; }, frame, get sound() { return A; }, setMode: m => mode = m, info: renderer.info, game, get composer() { return composer; } };
renderer.setAnimationLoop(frame); await step(100, 'Ready'); document.body.classList.add('ready');
