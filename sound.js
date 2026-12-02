// Soundscapes per photo, generated live with the Web Audio API (no audio files needed).
// Later these can be replaced by real recordings: put an mp3 in sounds/<scene>.mp3 and set `file` in content.js.
(() => {
  let ctx = null, master = null, scene = null, noiseBuf = null;
  const AMBIENT = 0.55, DUCKED = 0.22;

  function unlock() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      let b = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = (b + 0.02 * w) / 1.02; d[i] = b * 3.5; } // brown-ish noise
    }
    if (ctx.state === "suspended") ctx.resume();
  }
  addEventListener("pointerdown", unlock, { once: false });

  const now = () => ctx.currentTime;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- building blocks ---------- */
  function noiseSrc(out, { type = "bandpass", freq = 800, q = 0.7, gain = 0.3 } = {}) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(f).connect(g).connect(out); src.start();
    return { src, f, g, stop: () => src.stop() };
  }
  function lfo(param, rate, depth, base) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = rate; g.gain.value = depth; param.value = base;
    o.connect(g).connect(param); o.start(); return o;
  }
  function panner(out, pan) { const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(out); return p; }
  function burst(out, { freq = 1500, q = 2, dur = 0.05, gain = 0.6, type = "bandpass", t = now() }) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.playbackRate.value = 4;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(out); src.start(t, rand(0, 2)); src.stop(t + dur + 0.05);
  }
  function tone(out, { freqs = [880], type = "sine", dur = 1, gain = 0.2, t = now(), attack = 0.005, vib = 0 }) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur); g.connect(out);
    freqs.forEach((fr, i) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = fr;
      if (vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.5; lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur); }
      const og = ctx.createGain(); og.gain.value = 1 / (i + 1); o.connect(og).connect(g); o.start(t); o.stop(t + dur + 0.05);
    });
  }
  // repeat fn at random intervals while the scene is alive
  function every(s, min, max, fn) {
    const loop = () => { if (!s.alive) return; fn(); s.timers.push(setTimeout(loop, rand(min, max) * 1000)); };
    s.timers.push(setTimeout(loop, rand(0.3, max) * 1000));
  }

  /* ---------- sound elements ---------- */
  const el = {
    crowd(s, level = 0.25) {          // murmur of many voices
      const n = noiseSrc(s.out, { freq: 650, q: 1.1, gain: level }); s.nodes.push(n);
      s.oscs.push(lfo(n.f.frequency, 0.3, 180, 650));
      every(s, 0.15, 0.6, () => burst(panner(s.out, rand(-0.8, 0.8)), { freq: rand(350, 1100), q: 8, dur: rand(0.12, 0.35), gain: level * 1.6 }));
    },
    voices(s) {                       // a few distant voices
      every(s, 0.8, 2.5, () => burst(panner(s.out, rand(-1, 1)), { freq: rand(300, 900), q: 10, dur: rand(0.2, 0.5), gain: 0.25 }));
    },
    hooves(s, pan = 0) {              // horse on cobbles: clip-clop
      const p = panner(s.out, pan);
      every(s, 4, 8, () => {
        const t0 = now(); const steps = 10 + Math.floor(rand(0, 8));
        for (let i = 0; i < steps; i++) {
          const t = t0 + i * 0.42 + (i % 2) * 0.12;
          const v = 0.5 * Math.sin(Math.PI * i / steps);
          burst(p, { freq: 2200, q: 3, dur: 0.04, gain: v, t });
          burst(p, { freq: 300, q: 1, dur: 0.06, gain: v * 0.6, t, type: "lowpass" });
        }
        burst(p, { freq: 120, q: 0.5, dur: steps * 0.42, gain: 0.08, t: t0, type: "lowpass" }); // cart rumble
      });
    },
    bicycleBell(s, min = 3, max = 7) {
      every(s, min, max, () => {
        const p = panner(s.out, rand(-0.9, 0.9)), t = now(); const f = rand(2300, 2700);
        tone(p, { freqs: [f, f * 1.48, f * 2.1], dur: 0.9, gain: 0.12, t });
        if (Math.random() < 0.6) tone(p, { freqs: [f, f * 1.48, f * 2.1], dur: 0.9, gain: 0.1, t: t + 0.18 });
      });
    },
    birds(s, min = 1, max = 3) {
      every(s, min, max, () => {
        const p = panner(s.out, rand(-1, 1)); let t = now(); const n = 2 + Math.floor(rand(0, 5)); const base = rand(2800, 5000);
        for (let i = 0; i < n; i++) {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * rand(1.2, 1.6), t + 0.07);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
          o.connect(g).connect(p); o.start(t); o.stop(t + 0.1); t += rand(0.1, 0.18);
        }
      });
    },
    wind(s, level = 0.12) {
      const n = noiseSrc(s.out, { type: "lowpass", freq: 500, q: 0.5, gain: level }); s.nodes.push(n);
      s.oscs.push(lfo(n.g.gain, 0.08, level * 0.8, level));
    },
    footsteps(s) {
      every(s, 2, 5, () => { const p = panner(s.out, rand(-1, 1)), t0 = now();
        for (let i = 0; i < 6; i++) burst(p, { freq: 1800, q: 2, dur: 0.03, gain: 0.18, t: t0 + i * 0.5 }); });
    },
    carHorn(s) {
      every(s, 9, 16, () => { const p = panner(s.out, rand(-0.7, 0.7)), t = now();
        const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1400; f.connect(p);
        tone(f, { freqs: [370, 466], type: "square", dur: 0.35, gain: 0.05, t, attack: 0.02 });
        tone(f, { freqs: [370, 466], type: "square", dur: 0.35, gain: 0.05, t: t + 0.45, attack: 0.02 }); });
    },
    churchBells(s) {
      every(s, 2.2, 2.8, () => { const t = now(), f = [392, 330, 294][Math.floor(rand(0, 3))];
        tone(panner(s.out, -0.4), { freqs: [f, f * 2.01, f * 2.98, f * 4.1], dur: 3.5, gain: 0.07, t }); });
    },
    drum(s) {
      every(s, 0.5, 0.5, () => burst(s.out, { freq: 140, q: 1, dur: 0.18, gain: 0.25, type: "lowpass" }));
    },
    factorySiren(s) {                 // one long horn when the scene starts
      const t = now() + 0.5, f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900; f.connect(s.out);
      tone(f, { freqs: [233, 466, 699], type: "sawtooth", dur: 3.5, gain: 0.05, t, attack: 0.6, vib: 2 });
    },
    trainWhistle(s) {
      every(s, 10, 18, () => { const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 0.8; f.connect(panner(s.out, 0.6));
        tone(f, { freqs: [622, 740, 932], type: "sawtooth", dur: 1.6, gain: 0.06, attack: 0.15, vib: 4 }); });
    },
    trainChuff(s) {
      every(s, 14, 22, () => { const p = panner(s.out, 0.7), t0 = now();
        for (let i = 0; i < 16; i++) { const t = t0 + i * 0.5 * Math.pow(0.95, i); burst(p, { freq: 900, q: 0.7, dur: 0.18, gain: 0.25 * (1 - i / 20), t }); } });
    },
    propeller(s) {
      const g = ctx.createGain(); g.gain.value = 0; g.connect(panner(s.out, -0.3));
      const n = noiseSrc(g, { type: "lowpass", freq: 300, q: 1, gain: 0.5 }); s.nodes.push(n);
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = 32;
      const og = ctx.createGain(); og.gain.value = 0.08; o.connect(og).connect(g); o.start(); s.oscs.push(o);
      s.oscs.push(lfo(n.g.gain, 18, 0.35, 0.4));             // propeller chop
      // engine slowly swells and fades, like a plane taxiing past
      const t = now(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5, t + 6); g.gain.linearRampToValueAtTime(0.25, t + 14);
    }
  };

  const SCENES = {
    rechtestraat:     s => { el.hooves(s, -0.3); el.voices(s); el.birds(s, 3, 6); el.wind(s, 0.06); },
    stadhuis1904:     s => { el.crowd(s, 0.2); el.churchBells(s); el.drum(s); },
    winkelstraat1958: s => { el.crowd(s, 0.18); el.bicycleBell(s, 3, 6); el.footsteps(s); el.carHorn(s); },
    welschap:         s => { el.propeller(s); el.wind(s, 0.12); el.voices(s); },
    kloosterdreef:    s => { el.birds(s, 0.8, 2); el.wind(s, 0.1); el.hooves(s, 0.6); },
    station:          s => { el.crowd(s, 0.12); el.trainWhistle(s); el.trainChuff(s); el.footsteps(s); },
    philips:          s => { el.factorySiren(s); el.crowd(s, 0.3); el.bicycleBell(s, 0.8, 2.2); }
  };

  function stop(fade = 1.5) {
    if (!scene || !ctx) return;
    const s = scene; scene = null; s.alive = false; s.timers.forEach(clearTimeout);
    const t = now(); s.out.gain.cancelScheduledValues(t); s.out.gain.setValueAtTime(s.out.gain.value, t); s.out.gain.linearRampToValueAtTime(0, t + fade);
    setTimeout(() => { s.nodes.forEach(n => { try { n.stop(); } catch {} }); s.oscs.forEach(o => { try { o.stop(); } catch {} }); s.out.disconnect(); }, fade * 1000 + 200);
  }

  function play(id) {
    unlock(); stop(0.8);
    const build = SCENES[id]; if (!build) return;
    const out = ctx.createGain(); out.gain.value = 0; out.connect(master);
    const s = scene = { id, out, alive: true, timers: [], nodes: [], oscs: [] };
    build(s);
    const t = now(); out.gain.linearRampToValueAtTime(1, t + 1.5);
    master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(AMBIENT, t, 0.3);
  }

  function duck(on) { if (ctx) master.gain.setTargetAtTime(on ? DUCKED : AMBIENT, now(), 0.4); }

  window.SFX = { play, stop, duck, unlock, scenes: Object.keys(SCENES) };
})();
