// LJUDEFFEKTER – skapas i koden med Web Audio, inga ljudfiler behövs.
window.Sfx = (() => {
  let ctx = null, master = null, on = true;

  function ac() {
    if (!on) return null;
    try {
      if (!ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        ctx = new C();
        master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }

  // En ton: frekvens, start (s från nu), längd, vågform, volym, glid till frekvens
  function tone(f, t, d, type = 'square', v = 0.5, f2) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    const t0 = c.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + d + 0.05);
  }

  function noise(t, d, v = 0.3, hp = 1000) {
    const c = ac(); if (!c) return;
    const len = Math.floor(c.sampleRate * d);
    const buf = c.createBuffer(1, len, c.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'highpass'; f.frequency.value = hp; g.gain.value = v;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(master);
    s.start(c.currentTime + t);
  }

  // Sorglig trombon: "wah wah wah waaah"
  function wah(f, t, d) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain();
    const t0 = c.currentTime + t;
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t0); o.frequency.linearRampToValueAtTime(f * 0.94, t0 + d);
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(400, t0); lp.frequency.linearRampToValueAtTime(1400, t0 + 0.08); lp.frequency.linearRampToValueAtTime(500, t0 + d);
    lfo.frequency.value = 6; lg.gain.value = d > 0.4 ? 6 : 0; lfo.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.03); g.gain.setValueAtTime(0.5, t0 + d - 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(lp); lp.connect(g); g.connect(master);
    o.start(t0); lfo.start(t0); o.stop(t0 + d + 0.05); lfo.stop(t0 + d + 0.05);
  }

  const N = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, E6: 1318.5, G6: 1568 };

  return {
    get on() { return on; },
    set(v) { on = !!v; if (!on && ctx) ctx.suspend(); },
    unlock() { ac(); },
    tap() { tone(880, 0, 0.06, 'square', 0.25, 1200); },
    right() { [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => tone(f, i * 0.07, 0.18, 'square', 0.35)); tone(N.E6, 0.3, 0.35, 'triangle', 0.4); noise(0.28, 0.25, 0.12, 6000); },
    wrong() { wah(311, 0, 0.22); wah(293, 0.25, 0.22); wah(277, 0.5, 0.22); wah(261, 0.75, 0.8); },
    round() { tone(220, 0, 0.45, 'sawtooth', 0.25, 880); tone(N.G5, 0.45, 0.12, 'square', 0.35); tone(N.C6, 0.58, 0.3, 'square', 0.35); },
    pass() { tone(N.A5, 0, 0.09, 'triangle', 0.35); tone(N.E6, 0.1, 0.18, 'triangle', 0.35); },
    reveal() { for (let i = 0; i < 10; i++) tone(500 + i * 90, i * 0.08, 0.05, 'square', 0.18); tone(N.C6, 0.85, 0.25, 'triangle', 0.4); },
    board() { for (let i = 0; i < 14; i++) noise(i * 0.045, 0.04, 0.2, 2500); tone(N.G5, 0.65, 0.15, 'square', 0.3); tone(N.C6, 0.8, 0.35, 'square', 0.35); },
    win() {
      const mel = [[N.C5, 0, .14], [N.E5, .15, .14], [N.G5, .3, .14], [N.C6, .45, .35], [N.G5, .85, .14], [N.C6, 1.0, .8]];
      for (let i = 0; i < 18; i++) noise(i * 0.04, 0.035, 0.18, 2500);
      mel.forEach(([f, t, d]) => { tone(f, 0.8 + t, d, 'square', 0.3); tone(f * 2, 0.8 + t, d, 'triangle', 0.15); });
      noise(2.6, 0.6, 0.2, 4000);
    }
  };
})();
