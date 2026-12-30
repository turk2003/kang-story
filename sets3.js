// ฉากของ "ร้อยวันหอท้ายซอย": ล็อบบี้ ทางเดินชั้นสี่ ห้อง ซอย ร้านสะดวกซื้อ ดาดฟ้า
// ตัวที่ y < 690 จะอยู่หลังลูกกรง/ราวระเบียง (วาดก่อน front)
(() => {
  const { ink, hash, EDGE } = Rig, S = Sets;
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const box = (c, x, y, w, h, col, r = 0) => { c.fillStyle = col; c.strokeStyle = EDGE; c.lineWidth = 3; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.stroke(); };
  const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const grad = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); R(c, -1500, -900, 4600, 2700, g); };
  const text = (c, s, x, y, size, col) => { c.fillStyle = col; c.font = `700 ${size}px Mali, Thonburi, sans-serif`; c.textAlign = 'center'; c.fillText(s, x, y); };
  const glow = (c, x, y, r, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const smoke = (c, t, x, y) => { for (let i = 0; i < 9; i++) { const k = (t * .12 + i / 9) % 1; disc(c, x + k * 90 + Math.sin(i * 2 + t * .4) * 12, y - k * 300, 16 + k * 44, `rgba(38,34,38,${.4 * (1 - k)})`); } };
  const crowd = (c, t, n, x0, gap, y, col) => { for (let i = 0; i < n; i++) { const x = x0 + i * gap + Math.sin(t * .8 + i * 2) * 9, b = y + i % 3 * 5, l = Math.sin(t * 1.3 + i) * 5; ink(c, [[x - 6, b], [x, b - 34], [x + l, b - 74]], 7, col); ink(c, [[x + l, b - 68], [x + 24 + l, b - 60 + Math.sin(t * 2 + i) * 6]], 5, col); disc(c, x + l + 4, b - 88, 12, col); } };
  const skyline = (c, t, y, night) => { for (let i = 0; i < 12; i++) { const w = 96, h = 90 + (i * 67) % 170, x = -420 + i * 116; R(c, x, y - h, w, h + 400, night ? '#1d2a38' : '#8d8a8f'); for (let q = 0; q < 6; q++) R(c, x + 14 + q % 3 * 26, y - h + 18 + (q / 3 | 0) * 34, 14, 18, night ? (i * 7 + q) % 11 ? '#141e29' : '#f0b45c' : '#716f78'); } };
  function sky(c, v, t, y) {
    const n = v.night > .5; grad(c, 0, y, n ? '#141f30' : '#d9915f', n ? '#5b4351' : '#f3cf94'); if (n) glow(c, 420, y, 420, 'rgba(224,110,50,.45)'); skyline(c, t, y, n); smoke(c, t, 60, y - 130); smoke(c, t + 5, 440, y - 90);
  }

  // ล็อบบี้: ประตูเหล็กยืดอยู่กลางผนัง ช่อง x 150-450 มองเห็นซอยด้านหลัง (gate 0 = ปิด, 1 = เปิด)
  S.lobby = {
    back(c, v, t) { sky(c, v, t, 560); R(c, -300, 640, 1400, 60, v.night > .5 ? '#2b3138' : '#8b7f74'); if (v.horde > .5) crowd(c, t, 7, 120, 56, 668, v.night > .5 ? '#1a2320' : '#5d6b52'); },
    front(c, v, t) {
      const n = v.night > .5, wall = n ? '#55706c' : '#a9c4a8', low = n ? '#3b524f' : '#7fa088', k = v.knock || 0, j = k * hash(t * 50) * 9, W = 300 * (1 - (v.gate || 0) * .8);
      R(c, -900, -700, 1050, 1400, wall); R(c, 450, -700, 1500, 1400, wall); R(c, 150, -700, 300, 1040, wall); R(c, -900, 590, 1050, 110, low); R(c, 450, 590, 1500, 110, low);
      R(c, -900, 700, 2900, 900, n ? '#3a3f42' : '#b0a48f'); for (let i = -6; i < 14; i++) ink(c, [[i * 120, 700], [i * 170 - 160, 1100]], 3, n ? '#30353a' : '#a09480', 0);
      box(c, 138, 328, 324, 16, '#5a4b43'); box(c, 138, 340, 14, 360, '#5a4b43'); box(c, 448, 340, 14, 360, '#5a4b43');
      const N = 12; for (let i = 0; i <= N; i++) { const x = 152 + i * W / N + j; ink(c, [[x, 346], [x, 698]], 6, '#39424a', 0); if (i < N) for (let q = 0; q < 5; q++) { const y = 356 + q * 68; ink(c, [[x, y], [x + W / N, y + 34], [x, y + 68]], 3, '#5d6a72', 0); } }
      if (v.chain > .5) { for (let i = 0; i < 9; i++) { c.strokeStyle = i % 2 ? '#8f979b' : '#c3cacc'; c.lineWidth = 4; c.beginPath(); c.ellipse(238 + i * 15 + j, 528 + Math.sin(i / 8 * Math.PI) * 14, 10, 6, i % 2 ? .5 : -.3, 0, 7); c.stroke(); } box(c, 284 + j, 546, 30, 32, '#c9a24a', 5); disc(c, 299 + j, 562, 4, EDGE); }
      box(c, 500, 430, 190, 130, '#7f5a44', 4); for (let i = 0; i < 12; i++) box(c, 510 + i % 4 * 44, 440 + (i / 4 | 0) * 38, 36, 28, '#c9a98a', 3); text(c, 'หอพักท้ายซอย', 300, 300, 30, n ? '#e4d9bd' : '#4a3d36');
      box(c, 720, 600, 180, 100, '#8a5a45', 4); box(c, 740, 556, 60, 44, '#c8485a', 4); if (v.board > .5) [[150, 420, 455, 396], [140, 520, 460, 548], [146, 620, 456, 606]].forEach(b => ink(c, [[b[0], b[1]], [b[2], b[3]]], 26, '#a5703f', 1));
      if (n) glow(c, 600, 330, 420, v.dark > .5 ? 'rgba(0,0,0,.01)' : 'rgba(255,220,150,.28)');
    }
  };

  // ทางเดินชั้นสี่: ประตูทุก 200 เริ่ม x = 40, เลขห้อง = base + ลำดับ
  S.hall = {
    back(c, v, t) {
      const n = v.night > .5, d = v.dark > .5; grad(c, 100, 700, d ? '#22303a' : n ? '#51686c' : '#e3c493', d ? '#33454c' : n ? '#7b9490' : '#f1dcb0');
      R(c, -900, 600, 2900, 100, d ? '#2a3a42' : n ? '#4a6462' : '#8fae95'); R(c, -900, 700, 2900, 900, d ? '#1b2429' : n ? '#3b484b' : '#a5835f');
      for (let i = -4; i < 7; i++) {
        const x = i * 200 + 40, open = v.open == i, no = (v.base || 411) + i; box(c, x - 8, 432, 128, 268, d ? '#1c262b' : '#6b4b3b'); box(c, x, 440, 112, 260, open ? '#070b0d' : d ? '#3c3634' : i % 2 ? '#8a5a45' : '#7d6a4b');
        if (!open) { disc(c, x + 98, 580, 5, '#d9c48a'); if (v.locked === i) { ink(c, [[x + 76, 556], [x + 112, 556]], 9, '#9aa5a8', 0); box(c, x + 82, 558, 24, 28, '#c9a24a', 4); } }
        text(c, String(no), x + 56, 418, 22, d ? '#9fb0ae' : n ? '#e4e8dc' : '#5b4234');
      }
      if (!d) for (let i = -2; i < 4; i++) { R(c, i * 400 + 80, 250, 130, 10, n ? '#eef6ea' : '#d8c7a0'); if (n) glow(c, i * 400 + 145, 262, 300, `rgba(226,240,220,${Math.sin(t * 19 + i) > -.93 ? .24 : .08})`); }
      if (v.tray > .5) { R(c, 452, 693, 70, 7, '#8a7b62'); c.fillStyle = '#ece7d8'; c.beginPath(); c.arc(478, 693, 15, Math.PI, 0); c.fill(); R(c, 501, 672, 12, 21, '#9fc2c4'); }
      if (v.boxes > .5) { box(c, 560, 640, 80, 60, '#b58a5a', 3); box(c, 600, 590, 66, 52, '#c79a68', 3); }
      if (v.blood > .5) [[210, 712, 26], [246, 718, 12], [176, 716, 9]].forEach(b => { c.fillStyle = '#7d2a26'; c.beginPath(); c.ellipse(b[0], b[1], b[2], 5, 0, 0, 7); c.fill(); });
    }
  };

  // ห้อง 412 ของนิว
  S.nest = {
    back(c, v, t) {
      const n = v.night > .5, d = v.dark > .5; sky(c, v, t, 520); const wall = d ? '#26343c' : n ? '#4d6468' : '#dfc59a';
      R(c, -900, -700, 1090, 1400, wall); R(c, 430, -700, 1500, 1400, wall); R(c, 190, -700, 240, 970, wall); R(c, 190, 520, 240, 180, wall); R(c, -900, 700, 2900, 900, d ? '#1b2429' : n ? '#3f3a3c' : '#9a6a4a');
      box(c, 182, 262, 256, 12, '#6b4b3b'); box(c, 182, 516, 256, 14, '#6b4b3b'); ink(c, [[310, 272], [310, 516]], 7, '#6b4b3b', 0);
      c.fillStyle = d ? '#3a3340' : '#a34a4a'; [[150, 60], [410, 60]].forEach(q => { c.beginPath(); c.moveTo(q[0], 250); c.lineTo(q[0] + q[1], 250); c.lineTo(q[0] + q[1] - 8, 560); c.lineTo(q[0] + 4, 560); c.fill(); });
      box(c, -40, 664, 220, 36, '#8c9aa8', 8); box(c, -30, 646, 60, 24, '#e4e0d2', 10); box(c, 480, 600, 150, 14, '#7f5a44'); box(c, 490, 614, 10, 86, '#5a4337'); box(c, 610, 614, 10, 86, '#5a4337');
      box(c, 660, 590, 90, 110, '#3f8f5f', 8); text(c, 'ส่งไว', 705, 654, 24, '#f3f1dd');
      for (let i = 0; i < Math.min(9, Math.round(v.food || 0)); i++) box(c, 492 + i % 5 * 26, 570 - (i / 5 | 0) * 30, 22, 28, i % 2 ? '#c8485a' : '#e0b04a', 3);
      if (v.candle > .5) { ink(c, [[606, 598], [606, 574]], 9, '#ece7d8', 0); disc(c, 606, 566 + Math.sin(t * 9), 5, '#ffcf70'); glow(c, 606, 566, 330, `rgba(255,190,100,${.34 + Math.sin(t * 11) * .04})`); }
    }
  };

  S.soi = {
    back(c, v, t) {
      const n = v.night > .5; sky(c, v, t, 600); R(c, -900, 684, 2900, 20, n ? '#4b5358' : '#c0b096'); R(c, -900, 704, 2900, 900, n ? '#262f35' : '#6d6a66');
      box(c, -260, 180, 300, 506, n ? '#3b4f52' : '#a9c4a8'); for (let i = 0; i < 12; i++) box(c, -240 + i % 3 * 92, 210 + (i / 3 | 0) * 100, 62, 58, i === 4 ? '#f0cf86' : '#24333a'); text(c, 'หอพักท้ายซอย', -110, 640, 24, '#efe6cc');
      box(c, 520, 350, 420, 336, n ? '#5b6a6c' : '#e8e0cc'); R(c, 522, 352, 416, 60, '#e0392b'); R(c, 522, 412, 416, 12, '#3f8f5f'); text(c, 'มาร์ทปากซอย', 730, 394, 34, '#fff6ea'); box(c, 560, 450, 130, 234, n ? '#1b262b' : '#9fc6cc'); box(c, 700, 450, 200, 150, n ? '#1b262b' : '#9fc6cc'); ink(c, [[720, 470], [780, 540], [760, 580]], 3, '#e4e8e4');
      ink(c, [[470, 684], [470, 200], [420, 180]], 9, '#4a5054', 0); ink(c, [[-900, 230], [470, 214], [1500, 240]], 3, '#30363a', 0);
      const X = 250; box(c, X - 110, 640, 220, 52, '#4b7fa8', 14); c.fillStyle = '#4b7fa8'; c.strokeStyle = EDGE; c.beginPath(); c.moveTo(X - 70, 642); c.lineTo(X - 44, 602); c.lineTo(X + 40, 602); c.lineTo(X + 72, 642); c.closePath(); c.fill(); c.stroke(); [X - 62, X + 62].forEach(x => disc(c, x, 692, 20, EDGE)); if (v.fire > .5) { glow(c, X, 600, 260, 'rgba(255,140,50,.5)'); for (let i = 0; i < 6; i++) { c.fillStyle = ['#e0392b', '#ee7b30', '#f2cf86'][i % 3]; c.beginPath(); c.moveTo(X - 50 + i * 16, 612); c.lineTo(X - 34 + i * 16 + hash(t * 14 + i) * 16, 540 + i % 3 * 18); c.lineTo(X - 14 + i * 16, 612); c.fill(); } }
      if (v.horde > .5) crowd(c, t, 9, -60, 88, 690, n ? '#141c1b' : '#566450');
    }
  };

  S.mart = {
    back(c, v, t) {
      const al = v.alarm > .5 ? .5 + Math.sin(t * 8) * .5 : 0; grad(c, 100, 700, '#7d9698', '#a9bdb4'); R(c, -900, 700, 2900, 900, '#76868a'); for (let i = -5; i < 14; i++) ink(c, [[i * 130, 700], [i * 180 - 170, 1100]], 3, '#697a7e', 0);
      R(c, -900, 170, 2900, 40, '#e0392b'); for (let k = 0; k < 4; k++) { const x = -180 + k * 260; box(c, x, 380, 220, 320, '#dfe3dc', 4); for (let r = 0; r < 4; r++) { R(c, x + 6, 446 + r * 74, 208, 7, '#8b989a'); for (let i = 0; i < 7; i++) if (hash(k * 31 + r * 7 + i * 3) > (v.empty > .5 ? .22 : -.12)) box(c, x + 12 + i * 28, 446 + r * 74 - 36 + i % 2 * 6, 22, 36 - i % 2 * 6, ['#e0392b', '#f0b45c', '#4b7fa8', '#5e9a83', '#c8485a'][(i + r + k) % 5], 3); } }
      box(c, 640, 590, 230, 110, '#8a5a45', 4); box(c, 700, 540, 70, 50, '#2c3540', 4); text(c, 'ยา', 200, 366, 26, '#22292c'); if (al) R(c, -1500, -900, 4600, 2700, `rgba(224,57,43,${al * .3})`);
    }
  };

  S.roof = {
    back(c, v, t) {
      sky(c, v, t, 620); if (v.lamp > .5) { const on = [0, .3, .6, 1.3, 1.6, 1.9].some(a => { const q = t % 3.4; return q > a && q < a + .17; }); box(c, 300, 330, 150, 340, '#24323e'); disc(c, 376, 378, 9, on ? '#fff3b8' : '#3a4650'); if (on) glow(c, 376, 378, 190, 'rgba(255,240,180,.75)'); }
      R(c, -900, 640, 2900, 60, '#8b8d88'); R(c, -900, 634, 2900, 10, '#a9aba4'); R(c, -900, 700, 2900, 900, '#6e716f'); box(c, -150, 400, 190, 300, '#77837f'); box(c, -110, 470, 104, 230, v.door > .5 ? '#0b1012' : '#8a5a45'); if (!(v.door > .5)) disc(c, -20, 590, 6, '#d9c48a');
      [560, 700].forEach(x => { box(c, x, 520, 116, 150, '#4b7fa8', 20); ink(c, [[x + 6, 570], [x + 110, 570]], 4, '#3b6789', 0); box(c, x + 10, 670, 96, 30, '#5a5f60'); }); ink(c, [[80, 560], [540, 548]], 3, '#39424a', 0); [[180, '#c8485a'], [270, '#e4e8e4'], [350, '#e8b04a']].forEach(q => box(c, q[0], 556, 44, 56, q[1], 3));
    }
  };
  S.boxroom = { back: S.breaker.back };
  ['lobby', 'hall', 'nest', 'soi', 'mart', 'roof', 'boxroom'].forEach(k => { S[k].edge = 1; });
})();
