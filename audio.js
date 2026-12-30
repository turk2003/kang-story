// เสียงประกอบสังเคราะห์สด ส่วนเสียงพากย์มาจาก voice/<เรื่อง>.js
window.Sound = (() => {
  let ac, out, noise, amb = {}, level = { rain: 0, drone: 0, heart: 0 }, muted = false, beatT = 0;
  function start() {
    if (ac) { ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC(); out = ac.createGain(); out.gain.value = muted ? 0 : .8;
    const lim = ac.createDynamicsCompressor(); out.connect(lim); lim.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const rg = amb.rain = gain(0), rn = src(true), f = filt('lowpass', 1500); rn.connect(f); f.connect(rg); rn.start();
    const dg = amb.drone = gain(0), lf = filt('lowpass', 240); lf.connect(dg);
    [48, 51.2, 72.4].forEach(h => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = h; o.connect(lf); o.start(); });
    ambient(level);
  }
  const gain = v => { const g = ac.createGain(); g.gain.value = v; g.connect(out); return g; };
  const filt = (type, fr, q = 1) => { const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = fr; f.Q.value = q; return f; };
  const src = loop => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = !!loop; return s; };
  const env = (v, a, d, at = 0) => { const g = gain(0), t = ac.currentTime + at; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); return g; };
  function tone(f, v, a, d, o = {}) { const t = ac.currentTime + (o.at || 0), s = ac.createOscillator(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + a + d); s.connect(env(v, a, d, o.at)); s.start(t); s.stop(t + a + d + .05); }
  function hiss(fr, v, a, d, o = {}) { const t = ac.currentTime + (o.at || 0), s = src(true), f = filt(o.type || 'bandpass', fr, o.q || 1); if (o.to) { f.frequency.setValueAtTime(fr, t); f.frequency.exponentialRampToValueAtTime(o.to, t + a + d); } s.connect(f); f.connect(env(v, a, d, o.at)); s.start(t); s.stop(t + a + d + .05); }

  const FX = {
    knock() { [0, .24, .48].forEach(at => { tone(130, .75, .003, .15, { at, to: 65 }); hiss(850, .4, .002, .05, { at }); }); },
    bang() { [0, .16, .32, .5].forEach(at => { tone(105, 1, .003, .22, { at, to: 45 }); hiss(550, .7, .002, .1, { at }); }); },
    step() { [0, .42, .84, 1.26].forEach((at, i) => { tone(82, .24 - i * .04, .004, .1, { at, to: 50 }); }); },
    creak() { for (let i = 0; i < 12; i++) tone(210 + i * 17 + Math.random() * 45, .06, .01, .09, { at: i * .085, type: 'sawtooth' }); },
    whisper() { [0, .18, .4, .7].forEach(at => hiss(2300 + Math.random() * 1300, .26, .05, .17, { at, q: 3 })); },
    sting() { [196, 208, 277, 293, 415].forEach(f => tone(f, .13, .01, 1.7, { type: 'sawtooth', to: f * .94 })); hiss(2600, .4, .005, .5); },
    drop() { tone(92, .8, .02, 1.6, { to: 28 }); },
    power() { tone(300, .2, .01, .8, { type: 'square', to: 32 }); hiss(1400, .15, .01, .1); },
    zap() { for (let i = 0; i < 9; i++) hiss(3400, .7, .002, .05, { at: i * .055 }); tone(60, .5, .01, .7, { type: 'square' }); },
    crack() { for (let i = 0; i < 7; i++) hiss(1500 + Math.random() * 1800, .5, .001, .03, { at: i * .1 + Math.random() * .05 }); },
    alarm() { for (let i = 0; i < 6; i++) tone(i % 2 ? 1320 : 990, .16, .005, .09, { at: i * .13, type: 'square' }); },
    pop() { tone(300, .3, .004, .1, { to: 900 }); },
    boing() { tone(150, .4, .01, .4, { type: 'triangle', to: 520 }); },
    bark() { [0, .22].forEach(at => { tone(340, .5, .005, .1, { at, type: 'sawtooth', to: 170 }); hiss(900, .3, .004, .08, { at }); }); },
    engine() { for (let i = 0; i < 16; i++) tone(70 + i * 3, .22, .01, .08, { at: i * .07, type: 'sawtooth' }); },
    horn() { [0, .25].forEach(at => { tone(392, .2, .01, .18, { at, type: 'square' }); tone(494, .18, .01, .18, { at, type: 'square' }); }); },
    ding() { [659, 831, 988, 1318].forEach((f, i) => tone(f, .16, .005, .5, { at: i * .09 })); },
    fail() { [392, 370, 349, 262].forEach((f, i) => tone(f, .2, .01, i === 3 ? .7 : .2, { at: i * .22, type: 'triangle' })); },
    siren() { for (let i = 0; i < 3; i++) tone(440, .2, .05, .5, { at: i * .6, type: 'sawtooth', to: 760 }); },
    signal() { [0, .15, .3, .7, .85, 1].forEach((at, i) => tone(i > 2 ? 740 : 880, .13, .004, .08, { at })); hiss(3200, .08, .1, 1.3); },
    whoosh() { hiss(400, .5, .25, .7, { to: 2600 }); },
    boom() { tone(80, 1, .005, 1.5, { to: 24 }); hiss(500, .8, .004, 1.1, { type: 'lowpass', to: 90 }); },
    groan() { [0, .5].forEach(at => { tone(96 + Math.random() * 20, .3, .18, .7, { at, type: 'sawtooth', to: 58 }); hiss(420, .22, .15, .6, { at, q: 2 }); }); },
    rattle() { for (let i = 0; i < 10; i++) { hiss(2600 + Math.random() * 1600, .3, .002, .05, { at: i * .075 }); tone(320 + Math.random() * 160, .1, .002, .05, { at: i * .075, type: 'square' }); } },
    warm() { [262, 330, 392, 523].forEach((f, i) => tone(f, .11, .3, 2.4, { at: i * .16 })); },
    tap() { tone(520, .12, .003, .07); },
    ping() { tone(880, .16, .005, .22); tone(1170, .13, .005, .3, { at: .1 }); },
    bell() { [523, 1046, 1571].forEach((f, i) => tone(f, .16 / (i + 1), .006, 3.2)); }
  };
  const sfx = n => { if (ac && FX[n]) FX[n](); };
  function ambient(o) { Object.assign(level, o); if (!ac) return; for (const k of ['rain', 'drone']) amb[k].gain.setTargetAtTime(level[k] * (k === 'rain' ? .22 : .5), ac.currentTime, .7); }
  function tick(dt) { if (!ac || !level.heart) return; beatT -= dt; if (beatT <= 0) { beatT = 1.15 - level.heart * .5; tone(62, .55 * level.heart, .01, .12, { to: 40 }); tone(54, .4 * level.heart, .01, .14, { at: .19, to: 36 }); } }
  function voice(f, n) { if (!ac || !f) return; for (let i = 0; i < Math.min(n, 9); i++) tone(f * (.92 + Math.random() * .2), .05, .012, .07, { at: i * .115, type: 'triangle' }); }
  // เสียงพากย์: VOICES[เรื่อง] = { lines: { 'ใคร|ประโยค': [ไฟล์, เริ่ม, จบ, ขยาย] }, files: { ชื่อ: base64 } }
  let pack = null, buf = {}, live = [];
  async function loadVoice(v) {
    pack = null; buf = {}; if (!ac || !v) return;
    const b = {};
    await Promise.all(Object.entries(v.files).map(async ([k, s]) => { const q = atob(s), a = new Uint8Array(q.length); for (let i = 0; i < q.length; i++) a[i] = q.charCodeAt(i); b[k] = await ac.decodeAudioData(a.buffer); }));
    buf = b; pack = v;
  }
  function stopLine() { live.forEach(s => { try { s.stop(); } catch { } }); live = []; }
  function line(who, text, p = {}) {
    stopLine(); const L = pack && pack.lines[who + '|' + text]; if (!L || !ac) return 0;
    const rate = p.rate || 1, dur = (L[2] - L[1]) / rate;
    const play = (r, vol, at = 0) => {
      const s = ac.createBufferSource(), g = gain(vol * (L[3] || 1)); s.buffer = buf[L[0]]; s.playbackRate.value = r; let n = s;
      const via = f => { n.connect(f); n = f; };
      if (p.fx === 'door') via(filt('lowpass', 900)); if (p.fx === 'radio') { via(filt('highpass', 500)); via(filt('lowpass', 2600)); }
      n.connect(g); s.start(ac.currentTime + at, L[1], L[2] - L[1]); live.push(s);
    };
    play(rate, p.vol || 1.5);
    if (p.fx === 'ghost') { play(rate * .82, .7, .03); play(rate, .3, .22); } else if (p.fx === 'both') play(rate * .8, 1.3, .04); else if (p.fx === 'ai') play(rate * 1.005, .5, .018);
    return dur;
  }
  function mute(m) { muted = m; if (ac) out.gain.setTargetAtTime(m ? 0 : .8, ac.currentTime, .05); }
  const hush = on => { if (ac) on ? ac.suspend() : ac.resume(); };
  return { loadVoice, line, stopLine, start, sfx, ambient, tick, voice, mute, hush, names: Object.keys(FX), get state() { return ac ? ac.state : 'none'; }, get muted() { return muted; } };
})();
