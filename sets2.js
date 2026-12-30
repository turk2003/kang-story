// ค่าใน vars ที่เป็นตัวเลขจะค่อยๆ เปลี่ยน สวิตช์เปิดปิดจึงเช็กด้วย > .5
// ฉากของเรื่องอื่นๆ (day = ฉากสว่าง ตัวละครจะมีเส้นขอบดำ)
(() => {
  const { ink, hash, cake, EDGE } = Rig;
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const box = (c, x, y, w, h, col, r = 0) => { c.fillStyle = col; c.strokeStyle = EDGE; c.lineWidth = 3; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.stroke(); };
  const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const grad = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); R(c, -1500, -900, 4600, 2700, g); };
  const text = (c, s, x, y, size, col) => { c.fillStyle = col; c.font = `700 ${size}px Mali, Thonburi, sans-serif`; c.textAlign = 'center'; c.fillText(s, x, y); };
  const glow = (c, x, y, r, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const rainfall = (c, t, n, col) => { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < n; i++) { const x = -400 + i * 97.3 % 1500, y = -200 + (t * (700 + i % 7 * 50) + i * 173) % 1100; c.moveTo(x, y); c.lineTo(x - 5, y + 26); } c.stroke(); };
  const stars = (c, t, n = 120, sp = 4) => { for (let i = 0; i < n; i++) { const x = ((i * 211.7 - t * sp * (1 + i % 3)) % 1500 + 1500) % 1500 - 450, y = i * 137.3 % 1500 - 500; R(c, x, y, i % 7 ? 2 : 4, i % 7 ? 2 : 4, i % 5 ? '#93a7ad' : '#ece7d8'); } };
  const S = Sets;

  S.digital = { back(c, v, t) {                                                 // นาฬิกาปลุก
    grad(c, 0, 900, '#f0b45c', '#e58a4e'); R(c, -900, 560, 2400, 900, '#8a4f36'); const j = (v.ring > .5) ? hash(t * 40) * 10 : 0;
    c.save(); c.translate(j, 0); box(c, 60, 330, 420, 230, '#3a4650', 34); box(c, 92, 364, 356, 158, '#161d20', 14); c.fillStyle = '#ff6a4d'; c.font = '700 122px Mali, monospace'; c.textAlign = 'center'; c.fillText(v.time || '08:47', 270, 486); c.restore();
    if (v.sub) text(c, v.sub, 270, 640, 34, '#ffe9cf');
  } };
  S.dayroom = {
    back(c, v) {
      grad(c, 150, 700, '#f6cf83', '#eeb06a'); R(c, -900, 700, 2700, 900, '#a5633f'); R(c, -900, 686, 2700, 14, '#7f4a2f');
      box(c, 250, 270, 170, 190, '#f8efd8'); R(c, 262, 282, 146, 166, (v.dusk > .5) ? '#b5533c' : '#8fd0dc'); disc(c, 370, 325, 24, (v.dusk > .5) ? '#f0b45c' : '#fff3b8'); ink(c, [[335, 282], [335, 448]], 6, '#f8efd8', 0);
      box(c, 520, 330, 74, 96, '#e0392b'); text(c, 'สู้!', 557, 388, 28, '#fff6ea'); box(c, 650, 420, 130, 280, '#7f4a2f'); disc(c, 764, 570, 6, '#f0c96a');
      box(c, 20, 590, 16, 110, '#7f4a2f'); box(c, 26, 662, 290, 24, '#7f4a2f'); box(c, 30, 640, 282, 24, '#fff6ea', 8); box(c, 44, 620, 70, 24, '#8fd0dc', 10);
    },
    front(c, v) { if ((v.blanket > .5)) { c.fillStyle = '#4b7fa8'; c.strokeStyle = EDGE; c.lineWidth = 3; c.beginPath(); c.moveTo(130, 652); c.quadraticCurveTo(140, 612, 200, 618); c.quadraticCurveTo(270, 612, 316, 636); c.lineTo(318, 684); c.lineTo(130, 684); c.closePath(); c.fill(); c.stroke(); } }
  };
  function shops(c, off, wet) {
    const C = wet ? ['#51686e', '#465c63', '#5d6f70', '#4b6067'] : ['#f0c37a', '#e79a7a', '#a9cdb8', '#eadfc4'];
    for (let i = -3; i < 9; i++) { const w = 230, x = ((i * w - off) % (w * 12) + w * 15) % (w * 12) - w * 4, k = ((i % 4) + 4) % 4; box(c, x, 300 - k * 36, w - 6, 380 + k * 36, C[k]); for (let q = 0; q < 2; q++) box(c, x + 28 + q * 96, 340 - k * 20, 70, 74, wet ? (i + q) % 3 ? '#2f4148' : '#f2cf86' : '#d8eef0'); box(c, x + 16, 530, w - 38, 150, wet ? '#2f4148' : '#7f5a44'); c.fillStyle = ['#e0392b', '#5e9a83', '#ee7b30', '#4b7fa8'][k]; c.fillRect(x + 6, 500, w - 18, 34); }
  }
  S.street = { back(c, v, t) {
    grad(c, 0, 600, '#7cc6d6', '#f6e2b4'); disc(c, 420, 120, 46, '#fff3b8'); const off = (v.scroll || 0) * t; shops(c, off * .6); R(c, -900, 680, 2700, 24, '#c9bfa6'); R(c, -900, 704, 2700, 900, '#5c6266');
    for (let i = -4; i < 12; i++) R(c, ((i * 190 - off) % 2280 + 2280) % 2280 - 760, 780, 100, 12, '#f2e6bd');
  }, front(c, v, t) {                                                          // มอเตอร์ไซค์วิน
    if (!v.moto) return; const x = v.moto, y = 700 + Math.sin(t * 26) * 2; [x - 74, x + 78].forEach(q => { disc(c, q, y - 26, 30, EDGE); disc(c, q, y - 26, 15, '#c9cfcb'); });
    c.fillStyle = '#e0392b'; c.strokeStyle = EDGE; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 92, y - 62); c.lineTo(x + 20, y - 62); c.lineTo(x + 50, y - 108); c.lineTo(x + 70, y - 106); c.lineTo(x + 86, y - 40); c.lineTo(x - 60, y - 30); c.closePath(); c.fill(); c.stroke(); ink(c, [[x + 56, y - 106], [x + 36, y - 124]], 7, EDGE, 0);
  } };
  S.office = {
    back(c, v) {
      const dim = (v.dim > .5); grad(c, 100, 700, dim ? '#7c93a0' : '#dbe7e2', dim ? '#93a7ad' : '#f3ecda'); R(c, -900, 700, 2700, 900, dim ? '#54656d' : '#8aa39c'); R(c, -900, 684, 2700, 16, '#5b6f70');
      for (let i = 0; i < 4; i++) { box(c, -240 + i * 300, 250, 220, 170, '#f8f4e8'); R(c, -230 + i * 300, 260, 200, 150, dim ? '#47616f' : '#8fd0dc'); ink(c, [[-130 + i * 300, 260], [-130 + i * 300, 410]], 5, '#f8f4e8', 0); }
      if (v.sign) { box(c, 180, 170, 260, 54, '#2c3540', 8); text(c, v.sign, 310, 206, 26, '#fff6ea'); }
      [60, 760].forEach(x => { box(c, x, 600, 190, 16, '#a5633f'); box(c, x + 12, 616, 12, 84, '#7f4a2f'); box(c, x + 166, 616, 12, 84, '#7f4a2f'); box(c, x + 60, 536, 84, 54, '#2c3540', 5); R(c, x + 67, 543, 70, 40, (v.fun > .5) ? '#e0392b' : '#79d3c4'); R(c, x + 96, 590, 12, 10, '#2c3540'); });
      if (v.fridge) { box(c, 440, 450, 118, 250, '#f3f3ec', 10); if ((v.open > .5)) { R(c, 450, 460, 98, 230, '#cfe9ec'); [540, 620].forEach(y => R(c, 450, y, 98, 5, '#93a7ad')); if ((v.cake > .5)) cake(c, 499, 540, .8); else [[470, 535], [490, 538], [515, 534], [530, 538]].forEach(p => disc(c, p[0], p[1], 3, '#a5633f')); box(c, 558, 450, 26, 250, '#dfe3dc', 6); } else { ink(c, [[442, 540], [556, 540]], 3, EDGE, 0); ink(c, [[454, 486], [454, 524]], 6, '#7c8a85', 0); ink(c, [[454, 560], [454, 610]], 6, '#7c8a85', 0); } }
      box(c, 660, 640, 50, 60, '#b5533c', 6); [[-22, -60], [0, -84], [22, -58], [-10, -74], [12, -72]].forEach(p => ink(c, [[685, 640], [685 + p[0], 640 + p[1]]], 9, '#5e9a83'));
    }
  };
  S.cctv = { back(c, v, t) { S.office.back(c, { dim: 1, fridge: 1, open: (v.open > .5), cake: (v.cake > .5) }, t); }, over(c, v, t, W, H) {
    c.fillStyle = 'rgba(16,44,44,.42)'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,.16)'; for (let y = t * 30 % 6; y < H; y += 6) c.fillRect(0, y, W, 2);
    if (Math.sin(t * 5) > 0) disc(c, 40, 92, 8, '#e0392b'); c.textAlign = 'left'; c.font = '700 22px Mali, sans-serif'; c.fillStyle = '#ece7d8'; c.fillText('กล้อง 2  ' + (v.time || '03:07'), 58, 100);
  } };
  S.busstop = {
    back(c, v, t) {
      const day = v.sun; grad(c, 0, 640, day ? '#7cc6d6' : '#34525e', day ? '#f6e2b4' : '#7d9a9c'); shops(c, 0, !day); R(c, -900, 680, 2700, 24, day ? '#c9bfa6' : '#7e8f8d'); R(c, -900, 704, 2700, 900, day ? '#5c6266' : '#35464c');
      if (!day) for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(200,222,218,.16)'; c.beginPath(); c.ellipse(-160 + i * 230, 790 + i % 2 * 46, 86, 9, 0, 0, 7); c.fill(); }
      box(c, 66, 372, 12, 328, '#4a5a5e'); box(c, 462, 372, 12, 328, '#4a5a5e'); R(c, 78, 392, 384, 190, 'rgba(214,232,228,.25)'); box(c, 36, 350, 468, 26, '#b5533c', 6); box(c, 120, 636, 210, 14, '#a5633f', 4); box(c, 140, 650, 10, 50, '#4a5a5e'); box(c, 300, 650, 10, 50, '#4a5a5e');
      box(c, 560, 330, 10, 370, '#4a5a5e'); disc(c, 565, 330, 38, '#f8f4e8'); c.strokeStyle = '#e0392b'; c.lineWidth = 6; c.stroke(); text(c, '73', 565, 343, 34, '#22292c'); if ((v.last > .5)) { box(c, 505, 384, 120, 44, '#fff6ea', 4); text(c, 'วันสุดท้าย', 565, 412, 19, '#b5533c'); }
      if (!day) glow(c, 270, 380, 330, 'rgba(255,221,150,.3)');
      if ((v.forgot > .5)) { ink(c, [[352, 640], [366, 560]], 11, '#e0392b', 0); ink(c, [[366, 560], [374, 548]], 4, EDGE, 0); }
    },
    front(c, v, t) {
      if (v.bus !== undefined && v.bus < 1400) { const x = v.bus, y = Math.sin(t * 20) * 1.5; [x + 90, x + 420].forEach(q => { disc(c, q, 772, 38, EDGE); disc(c, q, 772, 16, '#c9cfcb'); }); box(c, x, 470 + y, 520, 296, '#e0392b', 24); R(c, x + 4, 640 + y, 512, 20, '#f8efd8'); for (let i = 0; i < 4; i++) box(c, x + 26 + i * 96, 510 + y, 80, 92, '#f2dc9c', 6); box(c, x + 418, 510 + y, 76, 244, '#f2dc9c', 6); box(c, x + 180, 478 + y, 130, 28, '#22292c', 4); text(c, '73', x + 245, 500 + y, 22, '#f2cf86'); }
      if (!v.sun) rainfall(c, t, 130, 'rgba(222,236,232,.5)');
    }
  };
  function shell(c, v, t) {
    const al = (v.alert > .5) ? .5 + Math.sin(t * 6) * .5 : 0; grad(c, 100, 700, '#2c3f49', '#5d767c'); R(c, -900, 700, 2700, 900, '#2a3a42'); R(c, -900, 676, 2700, 24, '#18242a'); R(c, -900, 190, 2700, 40, '#18242a');
    for (let i = -4; i < 8; i++) { ink(c, [[i * 210, 230], [i * 210 + 24, 676]], 5, '#22333b', 0); R(c, i * 210 + 60, 204, 96, 10, (v.alert > .5) ? '#e0392b' : '#bfe3da'); } return al;
  }
  const red = (c, al) => { if (al) R(c, -1500, -900, 4600, 2700, `rgba(224,57,43,${al * .2})`); };
  S.ship = { back(c, v, t) {
    const al = shell(c, v, t);
    for (let i = 0; i < 4; i++) { const x = 40 + i * 190, op = (v.open > .5) && i === 1; box(c, x, 380, 124, 306, '#91a3a5', 40); box(c, x + 14, 400, 96, 258, op ? '#0e161a' : '#2f5560', 34); if (!op) { glow(c, x + 62, 530, 90, 'rgba(121,211,196,.35)'); if (i === 2 && (v.sleeper > .5)) { disc(c, x + 62, 450, 22, '#8a9c98'); ink(c, [[x + 62, 474], [x + 62, 560]], 8, '#8a9c98', 0); } } text(c, i === 1 ? (v.no || '14') : (v.dead > .5) ? '—' : String(13 + i), x + 62, 676, 20, '#18242a'); }
    if ((v.marks > .5)) for (let i = 0; i < 13; i++) ink(c, [[620 + i * 13, 292], [623 + i * 13, 336]], 4, '#ece7d8', 1);
    red(c, al);
  } };
  S.bridge = { back(c, v, t) {
    R(c, -1500, -900, 4600, 2700, '#0c1418'); stars(c, t);
    if (v.planet) { const r = 60 + v.planet * 250, y = 330; glow(c, 300, y, r * 1.7, 'rgba(121,211,196,.35)'); const g = c.createRadialGradient(300 - r * .4, y - r * .4, r * .1, 300, y, r); g.addColorStop(0, '#d6ecc2'); g.addColorStop(.5, '#5e9a83'); g.addColorStop(1, '#1d3f46'); disc(c, 300, y, r, g); c.save(); c.beginPath(); c.arc(300, y, r, 0, 7); c.clip(); c.fillStyle = 'rgba(240,246,236,.55)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(300 - r + i * r * .5, y - r * .6 + i * r * .32, r * .5, r * .07, .1, 0, 7); c.fill(); } c.restore(); }
    c.strokeStyle = '#31464f'; c.lineWidth = 26; c.strokeRect(-90, 130, 780, 430); ink(c, [[300, 130], [300, 560]], 12, '#31464f', 0); R(c, -900, 570, 2700, 130, '#31464f'); R(c, -900, 700, 2700, 900, '#22323a'); R(c, -1200, 120, 1100, 600, '#31464f'); R(c, 700, 120, 1100, 600, '#31464f');
    box(c, 380, 560, 230, 60, '#91a3a5', 8); box(c, 400, 476, 190, 90, '#0e161a', 8); c.strokeStyle = (v.alert > .5) ? '#e0392b' : '#79d3c4'; c.lineWidth = 4; c.beginPath(); for (let x = 0; x < 170; x += 4) c.lineTo(410 + x, 521 + Math.sin(x * .16 + t * 6) * ((v.wave > .5) ? 24 * Math.sin(x * .05 + t) : 3)); c.stroke();
    red(c, (v.alert > .5) ? .5 + Math.sin(t * 6) * .5 : 0);
  } };
  S.reactor = { back(c, v, t) {
    const al = shell(c, v, t), k = (v.fixed > .5) ? '#79d3c4' : '#ee7b30'; box(c, 330, 300, 170, 386, '#91a3a5', 20); box(c, 356, 330, 118, 320, '#0e161a', 16); glow(c, 415, 490, 230, (v.fixed > .5) ? 'rgba(121,211,196,.55)' : 'rgba(238,123,48,.6)'); for (let i = 0; i < 6; i++) { c.fillStyle = k; c.fillRect(372 + hash(i + ((v.fixed > .5) ? 0 : t * 9)) * 6, 350 + i * 48, 86, 26); }
    if (!(v.fixed > .5)) for (let i = 0; i < 12; i++) disc(c, 330 - (t * 90 + i * 41) % 190, 560 - i * 9 - hash(i) * 40, 9 + i % 4 * 5, 'rgba(240,226,200,.2)');
    if ((v.helmets > .5)) for (let i = 0; i < 13; i++) { const x = -190 + i % 7 * 62, y = i < 7 ? 694 : 640; if (i > 6) R(c, x - 26, y + 20, 62, 7, '#18242a'); c.fillStyle = '#dfe5e2'; c.strokeStyle = '#18242a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 4, 23, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#0e161a'; c.beginPath(); c.ellipse(x + 4, y - 4, 13, 11, 0, 0, 7); c.fill(); }
    red(c, al * .6);
  } };
  function vessel(c, x, y, s, t, fire) {
    c.save(); c.translate(x, y); c.scale(s, s); if (fire) for (let i = 0; i < 3; i++) { c.fillStyle = ['#e0392b', '#ee7b30', '#f2cf86'][i]; c.beginPath(); c.moveTo(-190, -26 + i * 8); c.lineTo(-290 + i * 32 + hash(t * 30 + i) * 40, 0); c.lineTo(-190, 26 - i * 8); c.fill(); }
    c.fillStyle = '#c5d0cc'; c.strokeStyle = '#18242a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-190, -44); c.lineTo(110, -44); c.quadraticCurveTo(220, -30, 236, 0); c.quadraticCurveTo(220, 30, 110, 44); c.lineTo(-190, 44); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#e77f3a'; c.fillRect(-120, -42, 26, 84); c.fillStyle = '#7c8f91'; c.beginPath(); c.moveTo(-190, -44); c.lineTo(-230, -100); c.lineTo(-110, -44); c.moveTo(-190, 44); c.lineTo(-230, 100); c.lineTo(-110, 44); c.fill(); for (let i = 0; i < 5; i++) disc(c, -50 + i * 40, -4, 10, '#f2dc9c'); disc(c, 176, -6, 17, '#79d3c4'); c.restore();
  }
  S.space = { back(c, v, t) {
    R(c, -1500, -900, 4600, 2700, '#0a1115'); stars(c, t, 170, (v.fire > .5) ? 26 : 5); if (v.planet) { const g = c.createLinearGradient(0, 640, 0, 1000); g.addColorStop(0, '#a9d6b4'); g.addColorStop(1, '#1d3f46'); glow(c, 270, 1160, 760, 'rgba(121,211,196,.35)'); disc(c, 270, 1230, 600, g); }
    vessel(c, 270 + Math.sin(t * .5) * 8, 420 + Math.cos(t * .6) * 7, v.size || 1, t, (v.fire > .5)); if ((v.pod > .5)) { const x = 270 - (v.podx || 0), y = 560 + (v.podx || 0) * .2; box(c, x - 30, y - 20, 60, 40, '#e77f3a', 18); disc(c, x + 8, y, 10, '#f2dc9c'); }
  } };
  S.newland = { back(c, v, t) {
    grad(c, 60, 680, '#f0a06a', '#f8e3a8'); disc(c, 390, 400, 62, '#fff6d2'); glow(c, 390, 400, 330, 'rgba(255,246,210,.7)'); disc(c, 110, 190, 26, '#e9c9a0'); c.fillStyle = '#b07a72'; c.beginPath(); c.moveTo(-900, 700); [[-500, 520], [-220, 620], [40, 500], [260, 610], [520, 490], [800, 600], [1300, 520], [1800, 700]].forEach(p => c.lineTo(p[0], p[1])); c.fill();
    R(c, -900, 700, 2700, 900, '#5e8a66'); c.save(); c.translate(620, 620); c.rotate(-.06); vessel(c, 0, 0, .95, t, 0); c.restore(); for (let i = 0; i < 16; i++) ink(c, [[-200 + i * 67, 716 + i % 4 * 22], [-196 + i * 67 + Math.sin(t * 2 + i) * 4, 698 + i % 4 * 22]], 4, '#86b07a', 1);
    if ((v.people > .5)) for (let i = 0; i < 9; i++) { const x = 330 + i * 52, y = 700 + i % 3 * 7; ink(c, [[x, y], [x, y - 40]], 5, EDGE); ink(c, [[x - 12, y - 24 - Math.abs(Math.sin(t * 4 + i)) * 14], [x, y - 32], [x + 12, y - 24 - Math.abs(Math.cos(t * 4 + i)) * 14]], 4, EDGE); disc(c, x, y - 50, 10, EDGE); }
  } };
  S.black = { back(c, v) { R(c, -1500, -900, 4600, 2700, v.col || '#0a1115'); if (v.title) text(c, v.title, 270, 400, 46, '#ece7d8'); if (v.sub) text(c, v.sub, 270, 456, 24, '#a9bab5'); } };
})();
Sets.beach = { day: 1, back(c, v, t) {
  const F = (x, y, w, h, k) => { c.fillStyle = k; c.fillRect(x, y, w, h); }; F(-900, -900, 2700, 1500, '#8fd6e0'); c.fillStyle = '#fff3b8'; c.beginPath(); c.arc(400, 250, 56, 0, 7); c.fill(); F(-900, 520, 2700, 170, '#2f8fa3');
  c.fillStyle = '#e9fbf6'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(-300 + i * 90 + Math.sin(t + i) * 14, 560 + i % 4 * 30, 40, 4, 0, 0, 7); c.fill(); } F(-900, 676, 2700, 900, '#f3d59a');
  Rig.ink(c, [[60, 720], [84, 560], [130, 430]], 20, '#8a5a3a', 0); [[-90, -10], [-60, -60], [10, -80], [80, -50], [100, 10]].forEach(p => Rig.ink(c, [[130, 430], [130 + p[0] * .6, 430 + p[1] - 14], [130 + p[0], 446 + p[1] * .4]], 13, '#4f8a58', 0));
} };
['digital', 'dayroom', 'street', 'office', 'newland'].forEach(k => { Sets[k].day = 1; }); Sets.busstop.edge = 1; Sets.cctv.edge = 1;
