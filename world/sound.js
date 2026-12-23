// All the sound is made in code: a slow synth score, wind, sea, tyres and the motors.
export function makeSound() {
  const x = new (window.AudioContext || window.webkitAudioContext)(), out = x.createGain(), comp = x.createDynamicsCompressor(); out.gain.value = 0; out.connect(comp); comp.connect(x.destination);
  const G = (v, to = out) => { const g = x.createGain(); g.gain.value = v; g.connect(to); return g; }, F = (type, f, to, q = .7) => { const b = x.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  // Echo for the music
  const music = G(.5), dl = x.createDelay(1.5), fb = G(.42, dl), wet = G(.35, music); dl.delayTime.value = .48; const df = F('lowpass', 2200, fb); dl.connect(df); dl.connect(wet);
  // Noise beds
  const nb = x.createBuffer(1, x.sampleRate * 3, x.sampleRate), d = nb.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = (l + .04 * w) / 1.04; d[i] = w * .35 + l * 5; }
  const bed = (type, f, q) => { const s = x.createBufferSource(), g = G(0), b = F(type, f, g, q); s.buffer = nb; s.loop = true; s.connect(b); s.start(0, Math.random() * 2); return { g: g.gain, f: b.frequency }; };
  const wind = bed('bandpass', 420, .5), sea = bed('lowpass', 520, .3), tyre = bed('bandpass', 900, .8), skid = bed('bandpass', 2300, 3), jet = bed('highpass', 1400, .5);
  // Electric motors: two whines and a low hum
  const eg = G(0), ef = F('lowpass', 900, eg), os = [['triangle', 1, .5], ['sawtooth', 2.01, .16], ['sine', .5, .6]].map(([t, m, v]) => { const o = x.createOscillator(), g = G(v, ef); o.type = t; o.connect(g); o.start(); return { o, m }; });
  // Score
  const hz = n => 440 * 2 ** ((n - 69) / 12), BAR = 60 / 82 * 4, DAY = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 57, 60, 65], [58, 62, 65, 69]], NIGHT = [[50, 57, 60, 64], [46, 53, 57, 62], [55, 58, 62, 65], [45, 52, 55, 60]], SC = [0, 3, 5, 7, 10, 12, 15];
  const tone = (f, t, a, len, v, type, to, cut) => { const o = x.createOscillator(), g = x.createGain(), b = F('lowpass', cut, g, .6); g.connect(to); o.type = type; o.frequency.value = f; o.detune.value = Math.random() * 10 - 5; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setTargetAtTime(.0001, t + len * .6, len * .22); o.connect(b); o.start(t); o.stop(t + len * 2); };
  const kick = (t, v) => { const o = x.createOscillator(), g = G(0, music); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .11); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g); o.start(t); o.stop(t + .32); };
  const hat = (t, v) => { const s = x.createBufferSource(), g = G(0, music), b = F('highpass', 7000, g); s.buffer = nb; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + .05); s.connect(b); s.start(t, Math.random() * 2, .06); };
  let bar = 0, at = 0, night = 0, race = false, step = 3, live = false;
  function schedule() {
    if (!live) return; if (at < x.currentTime - 1) at = x.currentTime + .08;
    while (at < x.currentTime + .6) { const c = (night > .5 ? NIGHT : DAY)[bar % 4], B = BAR / 16;
      for (const n of c) { tone(hz(n), at, .9, BAR, .05, 'sawtooth', music, 620 + 500 * (1 - night)); tone(hz(n + 12) * 1.003, at, 1.2, BAR, .022, 'triangle', music, 1500); } tone(hz(c[0] - 12), at, .03, BAR * .8, .15, 'sine', music, 400);
      const busy = race ? .8 : .42; for (let i = 0; i < 16; i += race ? 1 : 2) if (Math.random() < busy) { step = Math.max(0, Math.min(6, step + (Math.random() * 3 | 0) - 1)); const f = hz((night > .5 ? 74 : 72) - 3 + SC[step]), v = .05 + Math.random() * .035, t = at + i * B; tone(f, t, .006, .34, v, 'triangle', music, 2600); tone(f, t, .006, .3, v * .5, 'triangle', dl, 2000); }
      if (race) for (let i = 0; i < 16; i++) { if (i % 4 === 0) kick(at + i * B, .5); if (i % 4 === 2) hat(at + i * B, .1); tone(hz(c[0] - 12 + (i % 4 === 3 ? 12 : 0)), at + i * B, .005, .13, .1, 'sawtooth', music, 520); }
      else if (bar % 8 > 3) { kick(at, .26); kick(at + BAR * .625, .18); for (let i = 2; i < 16; i += 4) hat(at + i * B, .035); }
      bar++; at += BAR; }
  }
  setInterval(schedule, 120);
  const go = (p, v, k = .09) => p.setTargetAtTime(v, x.currentTime, k);
  return { x, out,
    on(v) { live = v; if (v) { x.resume(); if (at < x.currentTime) at = x.currentTime + .15; } go(out.gain, v ? .62 : 0, .15); },
    // Called every frame with what the rover is doing
    set({ sp, thr, slip, boost, near, playing, n, racing }) { night = n; race = racing; const f = 62 + sp * 11 + Math.abs(thr) * 14; for (const q of os) go(q.o.frequency, f * q.m, .07); go(ef.frequency, 380 + sp * 60); go(eg.gain, playing ? .02 + Math.min(.06, sp * .0032) + Math.abs(thr) * .014 : 0); go(wind.g, .035 + Math.min(.12, sp * .005), .3); go(wind.f, 330 + sp * 26, .4); go(sea.g, near * (.1 + .05 * Math.sin(x.currentTime * .8)), .4); go(tyre.g, Math.min(.05, sp * .0026)); go(tyre.f, 500 + sp * 45); go(skid.g, slip ? Math.min(.1, sp * .009) : 0, .05); go(jet.g, boost && playing ? .05 : 0, .08); go(music.gain, playing ? .5 : .4, .5); }
  };
}
