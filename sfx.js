// LJUD OCH VIBRATION – skapas i koden med Web Audio, inga ljudfiler behövs.
// Ljuden ska låta som föremål i rummet: knack i valnöt, klang i mässing,
// ett mekaniskt räkneverk. Allt går genom ett litet rum (efterklang) så att
// det hörs som samma plats.
window.Sfx = (() => {
  let ctx = null, dry = null, wet = null, on = true;

  function ac() {
    if (!on) return null;
    try {
      if (!ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        ctx = new C();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = .004; comp.release.value = .2;
        const out = ctx.createGain(); out.gain.value = .9;
        comp.connect(out); out.connect(ctx.destination);
        dry = ctx.createGain(); dry.gain.value = .55; dry.connect(comp);
        // Rummet: kort efterklang gjord av brus som klingar av
        const len = Math.floor(ctx.sampleRate * 1.1), ir = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
        const rev = ctx.createConvolver(); rev.buffer = ir;
        const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 3800;
        wet = ctx.createGain(); wet.gain.value = .16;
        wet.connect(tone); tone.connect(rev); rev.connect(comp);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  const send = (node, w = 1) => { node.connect(dry); if (w) { const g = ctx.createGain(); g.gain.value = w; node.connect(g); g.connect(wet); } };

  // En deltona som klingar av exponentiellt
  function partial(f, t, d, v, type = 'sine', w = 1) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + .004); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g); send(g, w); o.start(t0); o.stop(t0 + d + .05);
  }
  // Mässingsklocka: oharmoniska deltoner som klingar av olika fort
  function bell(f, t, v, d = 1.3) {
    [[1, 1, 1], [2.76, .42, .55], [5.4, .2, .32], [8.93, .09, .2], [.5, .18, .9]].forEach(([m, a, k]) => partial(f * m, t, d * k, v * a));
  }
  // Brus genom filter: grunden i knack, klick och fall
  function noise(t, d, v, type, f, q = 1) {
    const c = ac(); if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * d));
    const buf = c.createBuffer(1, len, c.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = v;
    s.buffer = buf; s.connect(fl); fl.connect(g); send(g, .6); s.start(c.currentTime + t);
  }
  // Knack i trä: en kort resonans och en liten duns
  function knock(t, v, f) {
    noise(t, .035, v, 'bandpass', f, 7);
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
    o.type = 'sine'; o.frequency.setValueAtTime(f * .16, t0); o.frequency.exponentialRampToValueAtTime(f * .09, t0 + .07);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v * .9, t0 + .003); g.gain.exponentialRampToValueAtTime(0.0001, t0 + .09);
    o.connect(g); send(g, .3); o.start(t0); o.stop(t0 + .12);
  }
  // Dov ton för fel svar: som att knacka på en tom tunna
  function thud(f, t, d, v) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain(), t0 = c.currentTime + t;
    o.type = 'triangle'; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * .78, t0 + d);
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t0); lp.frequency.exponentialRampToValueAtTime(260, t0 + d);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + .012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(lp); lp.connect(g); send(g, .5); o.start(t0); o.stop(t0 + d + .05);
  }
  const jit = (x, p = .06) => x * (1 + (Math.random() * 2 - 1) * p);

  return {
    get on() { return on; },
    set(v) { on = !!v; if (!on && ctx) ctx.suspend(); },
    unlock() { ac(); },
    // Kort vibration (Android). Följer ljudknappen.
    buzz(p) { if (!on) return; try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} },
    // Tryck: knack i valnöt, lite fylligare för huvudknappen
    tap(main) { main ? knock(0, .5, jit(900)) : knock(0, .32, jit(1500)); },
    // Rätt: två slag på en liten mässingsklocka
    right() { bell(1318.5, 0, .22); bell(1760, .12, .2, 1.6); partial(3520, .14, .5, .02); },
    // Fel: två dova slag, nedåt
    wrong() { knock(0, .4, 520); thud(233, .02, .32, .38); thud(185, .2, .6, .34); },
    // Ny runda: en lugn tvåtonsklocka
    round() { bell(784, 0, .16, 1.6); bell(1174.7, .16, .14, 1.9); },
    // Lämna över: knack knack på bordet
    pass() { knock(0, .55, 980); knock(.17, .48, 1060); },
    // Rummen (tiderna är samma som i style.css): pilen sätter sig i tavlan, kulan rullar in och klackar till, glaset glider längs disken
    dart() { noise(.56, .03, .4, 'bandpass', 420, 2); knock(.56, .34, 640); },
    kula() { noise(.12, .8, .035, 'bandpass', 260, 1.2); knock(.9, .3, 2500); partial(2900, .9, .05, .05); },
    glas() { noise(.1, .7, .03, 'bandpass', 900, .8); partial(3100, .84, .22, .035); partial(4650, .86, .16, .02); },
    // Räkneverk: ett litet mekaniskt klick per siffra
    tick() { noise(0, .012, .22, 'highpass', jit(3200, .1), 1.5); },
    // Poäng: ett mynt i högen per poäng (tiderna i ms, samma som i app.js)
    coins(n, at, gap) { for (let i = 0; i < n; i++) { const t = (at + i * gap) / 1000; bell(jit(2300 + i * 260, .03), t, .06, .4); noise(t, .02, .12, 'highpass', 4000); } },
    // Räkneverket stannar
    settle() { knock(0, .3, 1800); partial(2637, .01, .35, .05); },
    // Ställning: mynt som läggs i en hög
    board() { for (let i = 0; i < 6; i++) { const t = i * .085 + Math.random() * .02; bell(jit(2400, .12), t, .05, .35); noise(t, .02, .12, 'highpass', 4000); } bell(1046.5, .6, .12, 1.4); },
    // Kvällens vinnare: klockspel uppåt och en skur av mynt
    win() {
      knock(1.3, .6, 760); bell(1960, 1.66, .1, .7);   // sejdeln ställs på pallen, sedan skål
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) => bell(f, .15 + i * .14, .15, 1.8));
      bell(1568, .85, .12, 2.4); bell(2093, .85, .1, 2.4);
      for (let i = 0; i < 14; i++) { const t = 1 + i * .06 + Math.random() * .04; bell(jit(2800, .2), t, .035, .3); }
    }
  };
})();
