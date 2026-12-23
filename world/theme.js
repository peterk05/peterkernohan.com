// Which world we are in: a far planet, or the original Earth island.
import * as THREE from 'three';
let t = 'planet'; try { t = localStorage.getItem('peters-world-theme') || t; } catch { }
export const PLANET = t !== 'earth';
export const LOOK = PLANET ? {
  g: ['#a9503c', '#87393a', '#c46d49'], sand: '#f1cdb4', wet: '#b98a86', verge: '#7b3a3a', edge: '#46f0dc', tar: '#2b2a38', dash: '#8ffcee', lamp: '#7ff5e6', pool: ['150,255,238', '80,230,215', '40,190,190'],
  grass: ['#1f9c97', '#2ab3a4', '#178a90', '#46c9ae', '#7a4fb0'], flower: ['#ffe27a', '#7ff5e6', '#ff8fd0', '#ffffff', '#ffb45e'], rock: '#6f4350', cloud: '#ffd9cc', hill: '#8a4652', bird: '#9dfff0', map: ['#b4583f', '#f1cdb4', '#2b2a38'], gravity: -12, slip: 3.9
} : {
  g: ['#6b9a45', '#548440', '#87a64c'], sand: '#eed9a6', wet: '#c4a873', verge: '#cdbd8c', edge: '#eceae4', tar: '#4a4e57', dash: '#f4efdf', lamp: '#ffe2b0', pool: ['255,214,150', '255,190,110', '255,170,90'],
  grass: ['#7aa84a', '#6b9c44', '#8bb050', '#5f913f', '#9db556'], flower: ['#ffffff', '#ffd21f', '#f07ab0', '#ff7a3c', '#9b7bf0'], rock: '#9a968d', cloud: '#ffffff', hill: '#5d8f78', bird: '#ffffff', map: ['#8cc466', '#f3dfa8', '#4a5060'], gravity: -20, slip: 2.4
};
export const swapWorld = () => { try { localStorage.setItem('peters-world-theme', PLANET ? 'earth' : 'planet'); } catch { return false; } location.reload(); return true; };
const C = c => new THREE.Color(c);
export const PLANET_TOD = {
  day: { sun: [28, 34, 24], sc: C('#ffe6cc'), si: 2.7, hs: C('#ffd3c4'), hg: C('#7a4a58'), hi: .95, top: C('#1d5f7d'), hor: C('#ffb594'), sea: C('#0fa59c'), n: .12, e: 1.5, env: .45, ex: 1 },
  golden: { sun: [-34, 18, 22], sc: C('#ffb27a'), si: 3.4, hs: C('#ffc3b0'), hg: C('#7d4552'), hi: .9, top: C('#2e4a7c'), hor: C('#ff9c78'), sea: C('#168f97'), n: .35, e: 2, env: .4, ex: 1.02 },
  dusk: { sun: [-36, 13, 16], sc: C('#ff7f86'), si: 1.6, hs: C('#8f8ae0'), hg: C('#4b3052'), hi: .85, top: C('#1b2050'), hor: C('#d9617f'), sea: C('#176f86'), n: .85, e: 2.8, env: .3, ex: 1.1 },
  night: { sun: [20, 34, 22], sc: C('#9adfff'), si: .8, hs: C('#3f6fa0'), hg: C('#2a1d3c'), hi: .6, top: C('#050a1e'), hor: C('#1d4a63'), sea: C('#0d5564'), n: 1, e: 3.4, env: .2, ex: 1.18 }
};
// Plants that grow here: capped giants, glass spires, lantern stalks
export const FLORA = {
  oak: k => { k.tube('matte', '#f0d3bd', [[0, -.1, 0], [.12, 1.4, .05], [-.05, 2.8, 0], [0, 3.7, 0]], .26, 10); const pr = [[0, 1.15], [.7, 1.05], [1.4, .72], [1.95, .2], [2.12, -.22], [1.98, -.38], [1.2, -.2], [.3, -.12]].map(q => new THREE.Vector2(...q)).reverse(); k.put('satin', new THREE.LatheGeometry(pr, 22), '#e0526b', 0, 3.75, 0); k.tor('emit', '#3fbfae', 0, 3.42, 0, 1.55, .07, { rx: Math.PI / 2 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .35 + (i % 3) * .55, y = 3.75 + 1.13 - r * r * .27; k.sph('emit', '#ffd9a0', Math.cos(a) * r, y, Math.sin(a) * r, .17 - (i % 3) * .02, { seg: 8, seg2: 6, s: [1, .5, 1] }); } k.tube('matte', '#f0d3bd', [[.3, 0, .3], [.8, .7, .6], [.95, 1.25, .7]], .1, 6).sph('satin', '#f08a5c', .95, 1.3, .7, .55, { seg: 14, seg2: 8, s: [1, .55, 1] }); },
  pine: k => { [[0, 0, 0, .62, 4.6, 0, '#3fc4cf'], [.75, 0, .2, .4, 2.9, .32, '#5a9fe8'], [-.65, 0, .35, .42, 3.2, -.3, '#7f7ff0'], [.1, 0, -.7, .36, 2.3, .2, '#3fc4cf'], [-.3, 0, .85, .28, 1.6, -.34, '#a77bf0']].forEach(([x, y, z, r, h, t, c], i) => { const g = new THREE.CylinderGeometry(r * .82, r * .6, h * .74, 6).toNonIndexed(), q = new THREE.ConeGeometry(r * .82, h * .26, 6).toNonIndexed(); g.translate(0, h * .37, 0); q.translate(0, h * .87, 0); g.computeVertexNormals(); q.computeVertexNormals(); k.put('satin', g, c, x, y, z, { rz: -t, ry: i }).put('satin', q, '#d5fbff', x, y, z, { rz: -t, ry: i }); }); for (let i = 0; i < 6; i++) k.sph('emit', '#2f9fae', Math.cos(i) * 1.05, .08, Math.sin(i) * 1.05, .14, { seg: 6, seg2: 5 }); },
  birch: k => { for (let i = 0; i < 6; i++) { const a = i * 1.047 + .2, h = 2.3 + (i % 3) * .75, r = .5 + (i % 2) * .5, x = Math.cos(a), z = Math.sin(a); k.tube('matte', '#7a4fb0', [[x * .12, 0, z * .12], [x * .25, h * .5, z * .25], [x * r, h, z * r], [x * (r + .3), h - .1, z * (r + .3)]], .07, 8); k.sph('emit', ['#f2a445', '#e8739a', '#f2a445'][i % 3], x * (r + .32), h - .32, z * (r + .32), .25, { seg: 12, seg2: 8, s: [1, 1.25, 1] }); } k.sph('matte', '#5d3a86', 0, .1, 0, .42, { seg: 12, seg2: 7, s: [1, .7, 1] }); }
};
// A ringed giant and two moons, hung on the sky
export function heavens(sky, now) {
  const ball = (r, d, a, b, bands) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.ShaderMaterial({ fog: false, uniforms: { sd: { value: now.sun }, hor: { value: now.hor }, a: { value: C(a) }, b: { value: C(b) } }, vertexShader: 'varying vec3 n,p; void main(){ n=normal; p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform vec3 sd,hor,a,b; varying vec3 n,p; void main(){ vec3 q=normalize(vec3(p.x+p.y*.35,p.y-p.x*.35,p.z)); float w=${bands ? 'sin(q.y*17.+sin(q.x*4.+q.z*3.)*.5)*.5+sin(q.y*41.)*.2+.5' : 'smoothstep(.1,.5,sin(p.x*9.+sin(p.y*7.)*2.)*sin(p.z*8.+p.y*5.))'}; float l=smoothstep(-.25,.75,dot(n,normalize(normalize(sd)+vec3(0.,0.,.7)))); vec3 c=mix(a,b,clamp(w,0.,1.))*(.12+l*1.05); gl_FragColor=vec4(mix(c,hor,.16+.5*smoothstep(.1,-.75,p.y)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` })); m.position.set(...d).normalize().multiplyScalar(395); sky.add(m); return m; };
  const big = ball(66, [.0, .13, -1], '#e89a7a', '#fbe3c0', true); ball(24, [1, .2, .25], '#cfd3e8', '#8f96b8'); ball(13, [-1, .17, .4], '#8fe0d2', '#4fa8a8'); ball(17, [-.2, .22, 1], '#f0c0a0', '#b8705f');
  const rg = new THREE.RingGeometry(86, 138, 90, 1), ring = new THREE.Mesh(rg, new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, vertexShader: 'varying float r; void main(){ r=length(position.xy); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying float r; void main(){ float k=(r-86.)/52.; float a=(.5+.3*sin(k*46.)+.2*sin(k*17.))*smoothstep(0.,.05,k)*smoothstep(1.,.9,k)*(1.-smoothstep(.02,.0,abs(k-.62))); gl_FragColor=vec4(1.,.86,.72,a*.62);
    #include <colorspace_fragment>
    }` })); ring.rotation.set(1.28, .34, 0); big.add(ring);
}
// Glowing spores that drift past
export function spores(scene, G) {
  const n = 260, p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) p[i] = Math.random(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { t: G.time, n: G.night }, vertexShader: 'uniform float t,n; varying float a; void main(){ vec3 q=position*vec3(80.,13.,80.); q.x+=t*.9+sin(t*.5+position.y*40.)*1.5; q.y+=sin(t*.7+position.x*50.)*1.2; q.z+=cos(t*.4+position.x*60.)*1.5; vec2 c=cameraPosition.xz-40.; q.xz=c+mod(q.xz-c,80.); q.y=.5+q.y; vec4 v=viewMatrix*vec4(q,1.); a=(.35+.65*n)*smoothstep(42.,20.,-v.z)*(.55+.45*sin(t*2.+position.z*90.)); gl_PointSize=min(11.,130./max(1.,-v.z)); gl_Position=projectionMatrix*v; }', fragmentShader: 'varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.65,1.,.88,a*smoothstep(.5,.05,d)); }' })); m.frustumCulled = false; scene.add(m);
}
