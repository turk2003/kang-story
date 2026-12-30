// ตัวเล่นเรื่อง: อ่านบทจาก stories/*.js แล้วเล่นตามนาฬิกาเดียว (dt จาก requestAnimationFrame)
window.Engine = (() => {
  const canvas = document.getElementById('view'), c = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speed = Math.min(20, Math.max(.1, +new URLSearchParams(location.search).get('speed') || 1));
  let story, W, mode = 'home', paused = false, scene, queue = [], wait, flags, left, history = [], hooks = {}, cw = 540, ch = 960, clock = 0;

  const fresh = () => ({ set: 'night', vars: {}, goal: {}, actors: {}, cam: [270, 450, 1], want: [270, 450, 1], k: 2, shake: 0, flash: 0, black: 0, blackTo: 0, light: null, sub: null, t: 0, amb: { rain: 0, drone: 0, heart: 0 } });
  const clone = o => JSON.parse(JSON.stringify(o));

  const V = { walk: 105, run: 330, crawl: 95, creep: 55 };
  const readTime = s => Math.max(1.7, 1.05 + s.length * .062);
  // คำสั่งในบท แต่ละตัวคืนเวลาที่ต้องรอ (วินาที)
  const OPS = {
    say(who, text, hold = 0) { const p = story.cast[who]; W.sub = { who, text }; hooks.sub(p, text); const d = OPS.quiet ? 0 : Sound.line(who, text, p); if (!d && !OPS.quiet) Sound.voice(p.voice, Math.ceil(text.length / 4)); const r = Math.max(readTime(text), d ? d + .45 : 0); W.talk = d || r - .5; return r + hold; },
    wait(s) { hush(); return s; },
    set(name, vars = {}) { hush(); W.set = name; W.vars = { ...vars }; W.goal = {}; W.actors = {}; W.light = null; W.shake = 0; return 0; },
    vars(o) { for (const k in o) typeof o[k] === 'number' ? W.goal[k] = o[k] : W.vars[k] = o[k]; return 0; },
    put(id, o) { W.actors[id] = Rig.make({ kind: id, ...o }); return 0; },
    act(id, o) { const a = W.actors[id]; Object.assign(a, o); if (o.pose) a.mv = null; return 0; },
    go(id, x, how = 'walk', end) { const a = W.actors[id]; a.mv = { x, how: how === 'creep' ? 'walk' : how, v: V[how], end }; return 0; },
    walk(id, x, how = 'walk', end) { const a = W.actors[id], d = Math.abs(x - a.x); OPS.go(id, x, how, end); return d / V[how] + .1; },
    cam(x, y, z, k = 2) { W.want = [x, y, z]; W.k = k; return 0; },
    cut(x, y, z) { W.want = [x, y, z]; W.cam = [x, y, z]; return 0; },
    light(id, r = 380, dark = .58) { W.light = id ? { id, r, dark } : null; return 0; },
    sfx(n) { if (!OPS.quiet) Sound.sfx(n); if (n === 'knock' || n === 'bang') W.vars.knock = 1; return 0; },
    amb(o) { Object.assign(W.amb, o); Sound.ambient(o); return 0; },
    shake(n) { W.shake = calm ? 0 : n; return 0; },
    flash(n = .85) { W.flash = calm ? .25 : n; return 0; },
    black(n) { W.blackTo = n; return 0; }
  };
  const hush = () => { W.sub = null; if (!OPS.quiet) Sound.stopLine(); hooks.sub(null); };

  // ค่าสถานะ (เฉพาะเรื่องที่มี story.stats): set เป็นฟังก์ชันได้ และค่าจะไม่หลุดช่วง 0..max
  function give(o) {
    if (typeof o === 'function') o = o(flags); const was = { ...flags };
    for (const k in o || {}) { flags[k] = (flags[k] || 0) + o[k]; const s = story.stats && story.stats[k]; if (s) flags[k] = Math.max(0, Math.min(s.max, flags[k])); }
    hooks.stats(story.stats, flags, was);
  }
  function enter(id) {
    scene = story.scenes[id]; queue = scene.beats.slice(); wait = 0; mode = 'play';
    if (scene.chapter) hooks.save({ kind: 'chapter', title: scene.chapter, scene: id, flags: clone(flags) });
    give(scene.set);
  }
  const options = ch => ch.options.filter(o => !o.if || o.if(flags));
  function ask() {
    const q = scene.choice; mode = 'choice'; left = q.time || 0; hush();
    history.push({ id: scene.id, ask: q.ask, flags: clone(flags), world: clone(W) });
    hooks.choice(q, options(q)); hooks.save({ kind: 'auto', title: q.ask, history: clone(history) });
  }
  function done() {
    const out = !scene.ending && story.guard && story.guard(flags); if (out) return enter(out);   // เช่น หมดแรงกลางเรื่อง
    if (scene.choice) return ask();
    if (scene.ending) { mode = 'end'; hush(); return hooks.end(scene.ending, flags); }
    const n = scene.next; enter(typeof n === 'function' ? n(flags) : n);
  }
  function pick(o) { if (mode !== 'choice' || paused) return; Sound.sfx('tap'); hooks.choice(null); give(o.set); enter(o.to); }
  function skip() { if (mode === 'play' && !paused && W.sub) { wait = 0; Sound.stopLine(); } }

  function tick(dt) {
    clock += dt; W.t += dt; W.talk = (W.talk || 0) - dt;
    for (const k in W.actors) Rig.step(W.actors[k], dt);
    const e = 1 - Math.exp(-dt * W.k); for (let n = 0; n < 3; n++) W.cam[n] += (W.want[n] - W.cam[n]) * e;
    for (const k in W.goal) W.vars[k] = (W.vars[k] || 0) + (W.goal[k] - (W.vars[k] || 0)) * (1 - Math.exp(-dt * 3.5));
    W.vars.knock = Math.max(0, (W.vars.knock || 0) - dt * 1.6);
    W.shake *= Math.exp(-dt * 3); W.flash *= Math.exp(-dt * 5); W.black += (W.blackTo - W.black) * (1 - Math.exp(-dt * 4));
    if (mode === 'play') {
      wait -= dt;
      let guard = 0;
      while (mode === 'play' && wait <= 0 && guard++ < 200) {
        if (!queue.length) { done(); break; }
        const [op, ...args] = queue.shift();
        if (op === 'if') { queue.unshift(...(args[0](flags) ? args[1] : args[2] || [])); continue; } wait = OPS[op](...args) || 0;
      }
    } else if (mode === 'choice' && scene.choice.time) {
      left -= dt; hooks.timer(Math.max(0, left / scene.choice.time));
      if (left <= 0) { hooks.choice(null); flags.silent = (flags.silent || 0) + 1; enter(scene.choice.timeout); }
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect(), q = Math.min(2, devicePixelRatio || 1); if (!r.width) return;
    canvas.width = r.width * q; canvas.height = r.height * q; cw = 540; ch = 540 * r.height / r.width;
  }
  function draw() {
    const S = Sets[W.set], v = W.vars, k = canvas.width / cw, [x, y, z] = W.cam, t = W.t;
    Rig.setBoil(calm ? 0 : clock); const day = S.day || v.sun; Rig.outline = !!(day || S.edge);
    c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = '#05080a'; c.fillRect(0, 0, cw, ch);
    const sway = calm ? 0 : 1, sx = Math.sin(t * .7) * 3 * sway + (Math.random() - .5) * W.shake, sy = Math.sin(t * .9 + 1) * 3 * sway + (Math.random() - .5) * W.shake;
    c.save(); c.translate(cw / 2, ch * .42); c.scale(z, z); c.translate(-x + sx, -y + sy);
    S.back(c, v, t);
    const A = Object.entries(W.actors), one = ([id, a]) => {
      const talk = W.sub && (W.sub.who === id || W.sub.who === a.kind) && W.talk > 0;
      if (a.clip) { c.save(); c.beginPath(); c.rect(Sets.DOOR.x, Sets.DOOR.y, Sets.DOOR.w, Sets.DOOR.h); c.clip(); Rig.draw(c, a, talk); c.restore(); } else Rig.draw(c, a, talk);
    };
    A.filter(q => q[1].clip).forEach(one); S.door && S.door(c, v);
    A.filter(q => !q[1].clip && q[1].y < 690).forEach(one); S.front && S.front(c, v, t);
    A.filter(q => !q[1].clip && q[1].y >= 690).forEach(one);
    if (W.light && W.actors[W.light.id]) {
      const a = W.actors[W.light.id], h = Rig.joints(a).aN[2], g = c.createRadialGradient(h[0], h[1], 20, h[0], h[1], W.light.r);
      g.addColorStop(0, 'rgba(4,8,10,0)'); g.addColorStop(1, `rgba(4,8,10,${W.light.dark})`); c.fillStyle = g; c.fillRect(-1500, -1500, 4500, 4500);
      if (a.prop === 'phone') { const q = c.createRadialGradient(h[0], h[1], 0, h[0], h[1], 150); q.addColorStop(0, 'rgba(205,238,230,.3)'); q.addColorStop(1, 'rgba(205,238,230,0)'); c.fillStyle = q; c.fillRect(h[0] - 150, h[1] - 150, 300, 300); }
    }
    c.restore();
    S.over && S.over(c, v, t, cw, ch);
    const g = c.createRadialGradient(cw / 2, ch * .42, ch * .25, cw / 2, ch * .42, ch * .72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(2,5,6,${day ? .1 : v.warm || S.edge ? .3 : .7})`); c.fillStyle = g; c.fillRect(0, 0, cw, ch);
    if (W.flash > .01) { c.fillStyle = `rgba(240,246,242,${W.flash})`; c.fillRect(0, 0, cw, ch); }
    if (W.black > .01) { c.fillStyle = `rgba(5,8,10,${W.black})`; c.fillRect(0, 0, cw, ch); }
  }

  let last = 0;
  function frame(now) { const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!paused) { for (let n = 0; n < speed; n++) tick(dt * Math.min(1, speed - n)); Sound.tick(dt); } draw(); requestAnimationFrame(frame); }

  function cover(s) { story = s; W = fresh(); mode = 'home'; paused = false; Sound.ambient({ rain: .5, drone: .25, heart: 0 }); OPS.quiet = true; s.cover.forEach(([op, ...a]) => OPS[op](...a)); OPS.quiet = false; hush(); hooks.choice(null); hooks.stats(null); }
  // ภาพปกนิ่งของเรื่อง วาดลง canvas ที่ส่งมา แล้วคืนฉากเดิมให้
  function still(s, to) {
    const keep = [W, mode]; W = fresh(); mode = 'home'; OPS.quiet = true;
    s.cover.forEach(([op, ...a]) => op !== 'amb' && OPS[op](...a)); OPS.quiet = false;
    for (let i = 0; i < 20; i++) tick(1 / 30);
    canvas.width = to.width; canvas.height = to.height; cw = 540; ch = 540 * to.height / to.width; draw(); to.getContext('2d').drawImage(canvas, 0, 0);
    [W, mode] = keep; resize();
  }
  function play(s) { story = s; W = fresh(); flags = { ...s.flags }; history = []; paused = false; hooks.choice(null); hush(); enter(s.start); }
  function rewind(n) {                               // คืนทั้งภาพและค่าที่จำไว้ ณ จุดเลือกนั้น
    const h = history[n]; history = history.slice(0, n); paused = false; W = clone(h.world); flags = clone(h.flags); scene = story.scenes[h.id]; Sound.ambient(W.amb); hooks.stats(story.stats, flags); ask();
  }
  // โหลดเซฟ: จุดเลือกล่าสุดคืนทั้งภาพ ส่วนต้นบทเริ่มเล่นใหม่จากฉากแรกของบท
  function load(s, save) {
    story = s; W = fresh(); paused = false; hooks.choice(null); hush();
    if (save.kind === 'auto') { history = clone(save.history); rewind(history.length - 1); }
    else { flags = clone(save.flags); history = []; enter(save.scene); }
  }
  function init(h, s) { STORIES.forEach(q => { for (const k in q.scenes) q.scenes[k].id = k; }); hooks = h; cover(s); resize(); new ResizeObserver(resize).observe(canvas); requestAnimationFrame(frame); }
  return { init, load, cover, still, play, pick, skip, rewind, OPS, tick, draw, pause(p) { paused = p; Sound.hush(p); }, get mode() { return mode; }, get history() { return history; }, get flags() { return flags; }, get scene() { return scene && scene.id; }, get world() { return W; } };
})();
