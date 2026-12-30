// ตัวก้าง: โครงกระดูก ท่าทาง สีหน้า และเส้นสั่นแบบวาดมือ
window.Rig = (() => {
  const D = Math.PI / 180;
  const BONE = '#ece7d8', DIM = '#b9b8ac', DARK = '#0b0f11', RED = '#e0392b';

  // [เอนตัว, ก้มหัว, แขนไกล, ศอก, แขนใกล้, ศอก, ขาไกล, เข่า, ขาใกล้, เข่า, ความสูงสะโพก, เท้าติดพื้นไหม]
  // มุมแขนขา: 0 = ห้อยลง, บวก = ไปข้างหน้า
  const POSES = {
    stand:  [2, 0, -8, 12, 10, 14, -7, 2, 8, 3, 88, 1],
    slump:  [10, 34, 2, 4, 6, 6, -4, 2, 5, 2, 88, 1],
    scared: [-12, -6, 62, 95, 78, 88, -20, 6, 16, 26, 84, 1],
    phone:  [3, 8, -10, 18, 42, 62, -7, 2, 9, 3, 88, 1],
    reach:  [9, 0, -14, 16, 84, 4, -16, 4, 18, 10, 86, 1],
    peep:   [24, -14, 60, 70, 74, 40, -18, 4, 14, 20, 84, 1],
    hold:   [3, 12, 48, 74, 54, 66, -5, 2, 6, 2, 88, 1],
    clutch: [22, 24, 122, 92, 134, 84, -10, 10, 20, 36, 80, 1],
    sit:    [6, 6, 24, 26, 34, 22, 74, 76, 82, 84, 52, 0],
    sitlow: [26, 30, 58, 40, 66, 34, 74, 76, 82, 84, 52, 0],
    lie:    [-90, 2, 74, 8, 84, 6, 90, 4, 86, 10, 9, 0],
    fallen: [-86, -6, 150, 20, 40, 30, 96, 20, 80, 34, 9, 0],
    lurk:   [20, 26, 12, 4, 20, 6, -9, 4, 12, 16, 88, 1],
    crawl:  [74, -52, 6, 12, 26, 10, -34, 66, 6, 82, 40, 1],
    grab:   [30, -14, 92, 8, 100, 4, -26, 8, 28, 34, 84, 1],
    ride:   [16, 10, 58, 46, 64, 40, 62, 74, 70, 84, 96, 0],
    point:  [4, 0, -10, 14, 96, 2, -10, 3, 14, 6, 87, 1],
    umb:    [2, 2, -8, 14, 66, 74, -6, 2, 7, 3, 88, 1],
    cheer:  [-6, -8, 158, 14, 166, -10, -14, 4, 14, 6, 88, 1],
    think:  [6, 12, 34, 62, 52, 108, -6, 2, 8, 4, 88, 1],
    shrug:  [-4, 8, 40, 74, -40, -60, -8, 2, 9, 3, 88, 1],
    work:   [20, 14, 74, 24, 88, 14, -14, 6, 18, 16, 86, 1],
    float:  [18, -8, 60, 34, 108, 22, -30, 26, 12, 44, 130, 0],
    zom:    [16, 14, 74, 12, 88, 4, -14, 6, 14, 16, 86, 1],
    wave:   [0, 4, -8, 12, 148, 26, -6, 2, 7, 3, 88, 1]
  };
  const FACES = ['normal', 'scared', 'sad', 'shut', 'soft', 'none', 'smile', 'stare'];
  // หน้าตาตัวละครของเรื่องอื่นๆ
  const LOOKS = {
    oat: { hair: 'messy', tie: '#e0392b' }, guard: { hair: 'cap', hc: '#27446b', shirt: '#4d7096' }, win: { hair: 'helmet', hc: '#e0392b', shirt: '#ee7b30' }, ceo: { hair: 'bald', shirt: '#2c3540', tie: '#d9a441', stache: 1 },
    nat: { hair: 'fringe', shirt: '#4b7fa8' }, fon: { hair: 'long', shirt: '#e8b04a', skirt: '#b5533c' },
    det: { hair: 'hat', hc: '#6b4a34', shirt: '#a3805a' }, jaew: { hair: 'bun', shirt: '#5e9a83', skirt: '#3f6f62' }, boy: { hair: 'phones', shirt: '#5c6bb0' }, prae: { hair: 'long', shirt: '#c8485a', skirt: '#3a3f4a' },
    ice: { hair: 'cow', shirt: '#e77f3a' }, suit: { hair: 'visor', shirt: '#dfe5e2' }, clone: { hair: 'cow', shirt: '#8a8f8c' }, dog: {}, mani: {},
    niw: { hair: 'fringe', shirt: '#3f8f5f' }, sri: { hair: 'bun', hc: '#4d4a4c', shirt: '#8a5a7a', skirt: '#4a3b4a' }, may: { hair: 'long', shirt: '#e4e8e4', skirt: '#4a5f78' }, too: { hair: 'cap', hc: '#5a4a3a', shirt: '#b0703a' }, beam: { hair: 'phones', shirt: '#5c6bb0' }, kid: { hair: 'bun', shirt: '#e8b04a', skirt: '#c8485a' },
    zom: { skin: '#94a87c', dim: '#74865f', hair: 'messy', shirt: '#5a5f58' }, zomb: { skin: '#8b9c86', dim: '#6c7b68', hair: 'fringe', shirt: '#7a4a42' }, lung: { skin: '#a3ab86', dim: '#7f8768', hair: 'bald', shirt: '#cfc8a8' }
  };
  const KINDS = ['ton', 'bank', 'bed', 'ghost', ...Object.keys(LOOKS)];
  const EDGE = '#22292c';
  function dog(c, a) {
    const d = a.dir, run = a.mv ? Math.sin(a.ph * 1.6) : 0, x = a.x, y = a.y, w = a.a, col = '#c98a4b', P = pts => pts.map(p => [x + p[0] * d, y + p[1]]);
    c.save(); c.globalAlpha *= w; const legs = [[-32, 1], [-24, -1], [24, 1], [32, -1]].map(([lx, s]) => P([[lx, -38], [lx + run * 17 * s, -2]]));
    const all = [...legs, P([[-34, -42], [32, -44]]), P([[-36, -44], [-54, -66 + Math.sin(a.t * 18) * 9]])];
    all.forEach((l, i) => ink(c, l, (i === 4 ? 24 : 8) + 5, EDGE)); all.forEach((l, i) => ink(c, l, i === 4 ? 24 : 8, col));
    c.translate(x + 46 * d, y - 66); c.fillStyle = col; c.strokeStyle = EDGE; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(16 * d, 6, 12, 8, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#7d4f28'; c.beginPath(); c.ellipse(-10 * d, -10, 6, 13, .5 * d, 0, 7); c.fill(); c.fillStyle = EDGE; c.beginPath(); c.arc(5 * d, -5, 2.6, 0, 7); c.arc(27 * d, 3, 3.4, 0, 7); c.fill(); c.restore();
  }
  function mani(c, a, talk) {                                   // AI: ดวงตากลมลอยได้
    const y = a.y - 150 + Math.sin(a.t * 1.6) * 7, bad = a.face === 'stare', col = bad ? '#e0392b' : '#79d3c4', r = 34 + (talk ? Math.abs(Math.sin(a.t * 13)) * 5 : 0);
    c.save(); c.globalAlpha *= a.a; const g = c.createRadialGradient(a.x, y, 8, a.x, y, 120); g.addColorStop(0, bad ? 'rgba(224,57,43,.4)' : 'rgba(121,211,196,.4)'); g.addColorStop(1, bad ? 'rgba(224,57,43,0)' : 'rgba(121,211,196,0)'); c.fillStyle = g; c.fillRect(a.x - 120, y - 120, 240, 240);
    c.fillStyle = '#11191c'; c.strokeStyle = BONE; c.lineWidth = 4; c.beginPath(); c.arc(a.x, y, 44, 0, 7); c.fill(); c.stroke(); c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(a.x, y, r - 6, 0, 7); c.stroke();
    c.fillStyle = col; const sh = a.face === 'shut' || a.blink < 0 ? 2 : a.face === 'sad' ? 7 : 13; c.beginPath(); c.ellipse(a.x + a.look * a.dir * 7, y, 12, sh, 0, 0, 7); c.fill(); c.restore();
  }
  function hair(c, L, a) {
    const h = L.hair, k = L.hc || '#1a1f21'; c.fillStyle = k; c.strokeStyle = k; c.lineWidth = 3;
    const cap = (f, t) => { c.beginPath(); c.arc(0, -1, 26.5, f, t); c.quadraticCurveTo(6, -13, 0, -9); c.quadraticCurveTo(-12, -15, -26, -4); c.fill(); };
    if (h === 'cow') [-7, 0, 7].forEach((x, i) => ink(c, [[x * .5, -23], [x - 3, -33 - i * 2]], 3, Rig.outline ? EDGE : BONE, 2));
    if (h === 'messy') [-18, -10, -2, 6, 14].forEach((x, i) => ink(c, [[x, -18 - (i % 4) * 2], [x + (i - 2) * 4, -33 - (i % 2) * 6]], 5, k, 2));
    if (h === 'fringe' || h === 'phones') cap(3.25, 6.2);
    if (h === 'long') { c.beginPath(); c.moveTo(-a.dir * 4, -28); c.quadraticCurveTo(-a.dir * 36, -26, -a.dir * 30, 34); c.lineTo(-a.dir * 12, 30); c.quadraticCurveTo(-a.dir * 16, 0, -a.dir * 8, -12); c.fill(); cap(3.25, 6.2); }
    if (h === 'bun') { cap(3.25, 6.2); c.beginPath(); c.arc(-a.dir * 6, -32, 11, 0, 7); c.fill(); }
    if (h === 'phones') { c.strokeStyle = '#e0392b'; c.lineWidth = 5; c.beginPath(); c.arc(0, -2, 29, 3.4, 6.05); c.stroke(); c.fillStyle = '#e0392b'; c.beginPath(); c.arc(-a.dir * 24, 2, 8, 0, 7); c.fill(); }
    if (h === 'cap' || h === 'helmet') { c.beginPath(); c.arc(0, -5, 27.5, 3.1, 6.3); c.fill(); c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -7); c.lineTo(a.dir * 38, -6); c.stroke(); if (h === 'helmet') { c.beginPath(); c.arc(0, -5, 29, 2.7, 6.7); c.lineWidth = 3; c.stroke(); } }
    if (h === 'hat') { c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-37, -13); c.lineTo(37, -13); c.stroke(); c.beginPath(); c.moveTo(-23, -14); c.lineTo(-18, -40); c.quadraticCurveTo(0, -33, 18, -40); c.lineTo(23, -14); c.fill(); c.fillStyle = '#2b2320'; c.fillRect(-22, -22, 44, 7); }
    if (h === 'bald') { c.beginPath(); c.ellipse(-22, 0, 6, 10, 0, 0, 7); c.ellipse(22, 0, 6, 10, 0, 0, 7); c.fill(); }
    if (h === 'visor') { c.strokeStyle = '#dfe5e2'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 33, 0, 7); c.stroke(); c.fillStyle = 'rgba(121,211,196,.2)'; c.beginPath(); c.arc(0, 0, 30, 0, 7); c.fill(); }
    if (L.stache) { c.lineWidth = 5; c.beginPath(); c.moveTo(a.look * a.dir * 7 - 10, 7); c.quadraticCurveTo(a.look * a.dir * 7, 2, a.look * a.dir * 7 + 10, 7); c.stroke(); }
  }

  function target(a) {
    const s = Math.sin(a.ph);
    if (a.mv && a.pose !== 'ride') {
      const run = a.mv.how === 'run', A = run ? 48 : 27, arm = run ? 52 : 22;
      if (a.mv.how === 'crawl') return [76 + s * 4, -56, 4 + s * 34, 14, 4 - s * 34, 14, -20 - s * 26, 72, -20 + s * 26, 72, 40, 1];
      const c = Math.cos(a.ph);
      const p = [run ? 20 : 5, run ? -6 : 0, -s * arm, run ? 78 : 16, s * arm, run ? 78 : 16,
        s * A, 6 + Math.max(0, c) * (run ? 82 : 42), -s * A, 6 + Math.max(0, -c) * (run ? 82 : 42), 88, 1];
      if (a.prop) { p[4] = 46; p[5] = 60; }
      if ((LOOKS[a.kind] || 0).skin) { p[0] = 15 + s * 5; p[1] = 12; p[2] = 72 + s * 8; p[3] = 10; p[4] = 88 - s * 8; p[5] = 4; }
      return p;
    }
    const p = POSES[a.pose].slice(), t = a.t;
    p[0] += Math.sin(t * 1.7) * 1.3; p[1] += Math.sin(t * 1.7 + 1) * 1.8;      // หายใจ
    p[2] += Math.sin(t * 1.7) * 2; p[4] += Math.sin(t * 1.7 + .5) * 2;
    if (a.pose === 'scared' || a.pose === 'clutch') for (let i = 0; i < 6; i++) p[i] += Math.sin(t * 38 + i * 2) * 1.7;
    return p;
  }

  function make(o) {
    const a = Object.assign({ x: 0, y: 700, dir: 1, pose: 'stand', face: 'normal', kind: 'ton', vis: 1, alpha: 1, s: 1, t: 0, ph: 0, mv: null, prop: null, look: 1, clip: null, blink: 2 }, o);
    a.p = POSES[a.pose].slice(); a.a = a.alpha; a.shown = a.p.slice(); a.jt = 0;
    return a;
  }
  function step(a, dt) {
    a.t += dt;
    if (a.mv) {
      const d = a.mv.x - a.x, m = a.mv.v * dt;
      a.dir = d < 0 ? -1 : 1;
      a.ph += dt * a.mv.v / (a.mv.how === 'run' ? 30 : a.mv.how === 'crawl' ? 22 : 19);
      if (Math.abs(d) <= m) { a.x = a.mv.x; a.pose = a.mv.end || 'stand'; a.mv = null; } else a.x += Math.sign(d) * m;
    }
    const T = target(a), k = 1 - Math.exp(-dt * (a.mv ? 18 : a.pose === 'fallen' ? 7 : 10));
    for (let i = 0; i < T.length; i++) a.p[i] += (T[i] - a.p[i]) * k;
    a.a += (a.alpha - a.a) * (1 - Math.exp(-dt * 2.2));
    a.blink -= dt; if (a.blink < -.13) a.blink = 1.6 + Math.random() * 3;
    a.jt -= dt;
    if (a.kind !== 'ghost') a.shown = a.p.slice();
    else if (a.jt <= 0) {                      // ผีขยับแบบเฟรมกระตุก
      a.jt = .12 + Math.random() * .07;
      a.shown = a.p.map((v, i) => i < 10 ? v + (Math.random() - .5) * 7 : v);
    }
  }

  // เส้นสั่น เปลี่ยนรูปวาด 7 ครั้งต่อวินาที
  let boil = 0;
  const hash = n => { const s = Math.sin(n * 127.1 + boil * 311.7) * 43758.5453; return s - Math.floor(s) - .5; };
  const setBoil = t => { boil = Math.floor(t * 7) % 5; };
  function ink(c, pts, w, col, j = 1.5) {
    c.beginPath(); c.lineWidth = w; c.strokeStyle = col; c.lineCap = c.lineJoin = 'round';
    pts.forEach((p, i) => { const x = p[0] + hash(p[0] * .013 + i) * j, y = p[1] + hash(p[1] * .017 + i + 9) * j; i ? c.lineTo(x, y) : c.moveTo(x, y); });
    c.stroke();
  }

  function joints(a) {
    const p = a.shown, s = a.s, g = a.kind === 'ghost', d = a.dir;
    const L = { t: 78 * s, r: 25 * s, ua: (g ? 54 : 37) * s, fa: (g ? 58 : 36) * s, th: 45 * s, sh: 45 * s };
    const v = (o, ang, l) => [o[0] + Math.sin(ang * D) * l * d, o[1] + Math.cos(ang * D) * l];
    const drop = (h, k) => Math.max(Math.cos(h * D) * L.th, Math.cos(h * D) * L.th + Math.cos((h - k) * D) * L.sh);
    const h = p[10] * s * (1 - p[11]) + Math.max(drop(p[6], p[7]), drop(p[8], p[9])) * p[11];
    const hip = [a.x, a.y - h], neck = v(hip, 180 - p[0], L.t), arm = v(hip, 180 - p[0], L.t - 9 * s);
    const head = v(neck, 180 - p[0] - p[1], L.r + 2 * s);
    const limb = (o, m, n, l1, l2) => { const k = v(o, m, l1); return [o, k, v(k, n, l2)]; };
    return { L, hip, neck, head, aF: limb(arm, p[2], p[2] + p[3], L.ua, L.fa), aN: limb(arm, p[4], p[4] + p[5], L.ua, L.fa),
      lF: limb(hip, p[6], p[6] - p[7], L.th, L.sh), lN: limb(hip, p[8], p[8] - p[9], L.th, L.sh), tilt: (p[0] + p[1]) * D * d };
  }

  function face(c, a, r, talk) {
    const g = a.kind === 'ghost', col = g ? BONE : '#1a1f21', f = a.face, ox = a.look * a.dir * 7, blink = a.blink < 0 && !g;
    c.fillStyle = c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = 2.4;
    const eye = fn => [-1, 1].forEach(i => fn(ox + i * 8.5, -2, i));
    const dot = (x, y, w, h) => { c.beginPath(); c.ellipse(x, y, w, h, 0, 0, 7); c.fill(); };
    if (f === 'none') return;
    if (blink || f === 'shut') eye((x, y) => { c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 4, y); c.stroke(); });
    else if (f === 'scared') eye((x, y) => { c.beginPath(); c.ellipse(x, y, 6, 7.5, 0, 0, 7); c.stroke(); dot(x + a.look * a.dir * 1.5, y, 1.8, 1.8); });
    else if (f === 'smile') eye((x, y) => dot(x, y - 2, 4.6, 6));
    else if (f === 'stare') eye((x, y) => dot(x, y, 5.5, 7.5));
    else eye((x, y) => dot(x, y, 2.7, 3.8));
    if (f === 'sad' || f === 'scared') eye((x, y, i) => { c.beginPath(); c.moveTo(x - 4, y - 10 - (i > 0 ? 3 : 0)); c.lineTo(x + 4, y - 10 - (i > 0 ? 0 : 3)); c.stroke(); });
    if (f === 'smile') {                                       // ยิ้มฉีกเกินหน้า
      c.beginPath(); c.moveTo(ox * .4 - 19, 4); c.quadraticCurveTo(ox * .4, 30, ox * .4 + 19, 4); c.quadraticCurveTo(ox * .4, 15, ox * .4 - 19, 4); c.fill();
      c.strokeStyle = DARK; c.lineWidth = 1.3;
      for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(ox * .4 + i * 4.6, 7); c.lineTo(ox * .4 + i * 4.2, 19); c.stroke(); }
      return;
    }
    const m = talk ? 2 + Math.abs(Math.sin(a.t * 15)) * 4.5 : 0;
    if (m) return dot(ox, 11, 4, m);
    c.beginPath();
    if (f === 'soft') c.arc(ox, 7, 6, .3, 2.84); else if (f === 'sad') c.arc(ox, 15, 5, 3.5, 5.9);
    else if (f === 'scared') c.ellipse(ox, 12, 4, 3, 0, 0, 7); else { c.moveTo(ox - 4, 11); c.lineTo(ox + 4, 11); }
    c.stroke();
  }

  function draw(c, a, talk) {
    if (!a.vis || a.a < .02) return;
    if (a.kind === 'dog') return dog(c, a); if (a.kind === 'mani') return mani(c, a, talk);
    const K = LOOKS[a.kind], edge = Rig.outline;
    const J = joints(a), g = a.kind === 'ghost', s = a.s, main = g ? DARK : a.kind === 'bed' ? DIM : (K && K.skin) || BONE, dim = (K && K.dim) || DIM, w = (g ? 8 : 9) * s;
    c.save(); c.globalAlpha *= a.a;
    if (a.y >= 690 && a.p[11] > .5) { c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(a.x, a.y + 5, 46 * s, 7, 0, 0, 7); c.fill(); }
    const parts = [[J.aF, dim], [J.lF, dim], [[J.hip, J.neck], main], [J.lN, main], [J.aN, main]];
    if (g) parts.forEach(q => ink(c, q[0], w + 4, 'rgba(236,231,216,.62)', 3));     // ขอบซีดรอบร่างดำ
    if (edge && !g) { parts.forEach(q => ink(c, q[0], w + 5, EDGE)); if (K && K.shirt) ink(c, [J.hip, J.neck], 30 * s, EDGE); }
    parts.forEach(([pts, col], i) => {
      ink(c, pts, w, g ? DARK : col, g ? 3 : 1.4);
      if (i === 2 && a.kind === 'bank') ink(c, [J.hip, J.neck], 27 * s, '#14181a');   // เสื้อดำ
      if (i === 2 && K && K.shirt) ink(c, [J.hip, J.neck], 25 * s, K.shirt);
      if (i === 2 && K && K.tie) { const m = [(J.neck[0] * 2 + J.hip[0]) / 3 + a.dir * 4, (J.neck[1] * 2 + J.hip[1]) / 3]; ink(c, [[J.neck[0] + a.dir * 3, J.neck[1] + 4], m, [m[0], m[1] + 14]], 7, K.tie); }
      if (i === 3 && K && K.skirt) { c.fillStyle = K.skirt; c.beginPath(); c.moveTo(J.hip[0] - 13, J.hip[1] - 12); c.lineTo(J.hip[0] + 13, J.hip[1] - 12); c.lineTo(J.lN[1][0] + 15, J.lN[1][1] + 4); c.lineTo(J.lF[1][0] - 15, J.lF[1][1] + 4); c.fill(); }
    });
    const hand = J.aN[2];
    if (a.kind === 'ton') { c.fillStyle = '#4a2f28'; c.beginPath(); c.arc(hand[0], hand[1], 6.5, 0, 7); c.fill(); }   // มือไหม้: เบาะแส
    if (g) [J.aF[2], J.aN[2]].forEach(h => [-1, 0, 1].forEach(i => ink(c, [h, [h[0] + a.dir * 13 + i * 3, h[1] + 9 + i * 8]], 2.4, BONE, 3)));
    // หัว
    c.save(); c.translate(J.head[0], J.head[1]); c.rotate(J.tilt); c.scale(s, s);
    c.beginPath(); for (let i = 0; i <= 24; i++) { const q = i / 24 * Math.PI * 2, r = 25 + hash(i % 24) * (g ? 3 : 1.5); c.lineTo(Math.cos(q) * r, Math.sin(q) * r * (g ? 1.16 : 1)); }
    c.fillStyle = main; c.fill(); if (g || edge) { c.strokeStyle = g ? BONE : EDGE; c.lineWidth = g ? 2 : 2.8; c.stroke(); }
    if (K) hair(c, K, a);
    if (a.kind === 'ton') [-7, 0, 7].forEach((x, i) => ink(c, [[x * .5, -23], [x - 3, -33 - i * 2]], 3, BONE, 2));
    if (a.kind === 'bank' || a.kind === 'bed') {
      c.fillStyle = '#1a1f21'; c.beginPath();
      if (a.face === 'none') c.arc(0, -2, 26, 2.7, 6.7); else { c.arc(0, -1, 26, 3.25, 6.2); c.quadraticCurveTo(8, -14, 0, -9); c.quadraticCurveTo(-12, -16, -26, -4); }
      c.fill();
    }
    face(c, a, 25, talk);
    if (a.kind === 'bank' && a.face !== 'none') { c.strokeStyle = '#1a1f21'; c.lineWidth = 2; [-1, 1].forEach(i => { c.beginPath(); c.arc(a.look * a.dir * 7 + i * 9.5, -2, 8, 0, 7); c.stroke(); }); }
    c.restore();
    if (a.prop === 'phone') { c.fillStyle = '#dff3ee'; c.save(); c.translate(hand[0], hand[1]); c.rotate(-.25 * a.dir); c.fillRect(-5, -17, 10, 20); c.restore(); }
    if (a.prop === 'umb') {
      const u = [hand[0], hand[1] - 118]; ink(c, [[hand[0], hand[1] + 14], u], 4, '#22292c', 0); c.fillStyle = '#e0392b'; c.beginPath(); c.arc(u[0], u[1] + 34, 86, Math.PI, 0);
      for (let i = 3; i >= 0; i--) c.quadraticCurveTo(u[0] - 86 + i * 43 + 21, u[1] + 22, u[0] - 86 + i * 43, u[1] + 34); c.fill(); c.strokeStyle = '#a92619'; c.lineWidth = 2; [-43, 0, 43].forEach(q => { c.beginPath(); c.moveTo(u[0], u[1] - 52); c.quadraticCurveTo(u[0] + q * .9, u[1] - 26, u[0] + q, u[1] + 32); c.stroke(); });
    }
    if (a.prop === 'bag') { c.fillStyle = '#5e9a83'; c.strokeStyle = EDGE; c.lineWidth = 2.5; c.beginPath(); c.rect(hand[0] - 17, hand[1] + 4, 34, 32); c.fill(); c.stroke(); }
    if (a.prop === 'cake') cake(c, hand[0] + a.dir * 6, hand[1] - 2, .6);
    if (a.prop === 'wrench') ink(c, [hand, [hand[0] + a.dir * 24, hand[1] - 22]], 6, '#a5b1a9', 0);
    if (a.prop === 'incense') {
      [-5, 0, 5].forEach(i => { ink(c, [[hand[0] + i * .3, hand[1]], [hand[0] + i, hand[1] - 34]], 1.8, '#8d6a4a', 0); c.fillStyle = RED; c.beginPath(); c.arc(hand[0] + i, hand[1] - 35, 2.6, 0, 7); c.fill(); });
      c.strokeStyle = 'rgba(236,231,216,.35)'; c.lineWidth = 2.5; c.beginPath();
      for (let i = 0; i < 22; i++) c.lineTo(hand[0] + Math.sin(i * .42 - a.t * 1.6) * i * .8, hand[1] - 40 - i * 7); c.stroke();
    }
    c.restore();
  }
  function cake(c, x, y, s = 1) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f3d9b0'; c.strokeStyle = EDGE; c.lineWidth = 2.5; c.beginPath(); c.rect(-30, -30, 60, 30); c.fill(); c.stroke(); c.fillStyle = '#c8485a'; c.fillRect(-30, -18, 60, 5);
    c.fillStyle = '#fff6ea'; c.beginPath(); c.rect(-32, -40, 64, 13); c.fill(); c.stroke(); c.fillStyle = '#e0392b'; c.beginPath(); c.arc(0, -46, 8, 0, 7); c.fill(); c.stroke(); c.restore();
  }
  return { LOOKS, cake, EDGE, outline: false, POSES, FACES, KINDS, make, step, draw, joints, ink, setBoil, hash, BONE, DIM, DARK, RED };
})();
