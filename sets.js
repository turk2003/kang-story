// ฉากหลัง: ทุกฉากวาดในพิกัดโลกเดียวกัน พื้นอยู่ที่ y = 700
window.Sets = (() => {
  const { ink, BONE, RED, hash } = Rig;
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const poly = (c, pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(p => c.lineTo(p[0], p[1])); c.fill(); };
  const glow = (c, x, y, r, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const text = (c, s, x, y, size, col, align = 'center') => { c.fillStyle = col; c.font = `600 ${size}px Mali, Thonburi, sans-serif`; c.textAlign = align; c.fillText(s, x, y); };
  function rain(c, t, x, y, w, h, n, col) {
    c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath();
    for (let i = 0; i < n; i++) { const px = x + (i * 97.3 % w), l = 16 + i % 5 * 5, py = y + ((t * (620 + i % 7 * 60) + i * 173) % (h + l)) - l; c.moveTo(px, py); c.lineTo(px - 4, py + l); }
    c.stroke();
  }
  const DOOR = { x: 800, y: 432, w: 122, h: 268 };

  function clock(c, x, y, r) {
    c.fillStyle = '#c9cdbf'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = '#e6e4d4'; c.beginPath(); c.arc(x, y, r * .86, 0, 7); c.fill();
    for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI; ink(c, [[x + Math.sin(a) * r * .72, y - Math.cos(a) * r * .72], [x + Math.sin(a) * r * .8, y - Math.cos(a) * r * .8]], r / (i % 3 ? 22 : 11), '#1a1f21', 0); }
    const H = (2 + 13 / 60) / 12 * Math.PI * 2, M = 13 / 60 * Math.PI * 2;       // หยุดที่ 02:13 ตลอด
    [[H, .4, 4], [M, .66, 1.8]].forEach(([a, l, w]) => ink(c, [[x, y], [x + Math.sin(a) * r * l, y - Math.cos(a) * r * l]], w * r / 30, '#1a1f21', .6));
  }

  const room = {
    back(c, v, t) {
      const g = c.createLinearGradient(0, 200, 0, 700); g.addColorStop(0, '#1c2a31'); g.addColorStop(1, '#33474a');
      R(c, -600, -700, 2300, 1400, g); R(c, -600, -700, 2300, 860, '#17232a');
      ink(c, [[-600, 160], [1700, 160]], 4, '#101a1f');
      R(c, -600, 684, 2300, 16, '#1b292d'); R(c, -600, 700, 2300, 900, '#141d20');
      for (let i = 0; i < 6; i++) ink(c, [[-600, 740 + i * i * 14], [1700, 740 + i * i * 14]], 2, '#0f1719', 0);
      // หน้าต่าง
      R(c, 352, 300, 156, 190, '#0f1a20'); const m = c.createLinearGradient(0, 300, 0, 490); m.addColorStop(0, '#46656b'); m.addColorStop(1, '#7d9b98'); R(c, 362, 310, 136, 170, m);
      c.save(); c.beginPath(); c.rect(362, 310, 136, 170); c.clip(); poly(c, [[362, 480], [362, 430], [400, 420], [400, 440], [440, 440], [440, 405], [476, 405], [476, 450], [498, 450], [498, 480]], '#233940'); rain(c, t, 362, 310, 136, 170, 26, 'rgba(226,238,232,.5)'); c.restore();
      ink(c, [[430, 310], [430, 480]], 6, '#0f1a20', 1); ink(c, [[362, 395], [498, 395]], 6, '#0f1a20', 1);
      poly(c, [[362, 700], [498, 700], [590, 860], [400, 860]], 'rgba(140,170,165,.09)');
      clock(c, 250, 330, 30);
      // กระจก
      R(c, 640, 410, 88, 210, '#5a4337'); const q = c.createLinearGradient(640, 410, 728, 620); q.addColorStop(0, '#7d9695'); q.addColorStop(.5, '#435c60'); q.addColorStop(1, '#2b4146'); R(c, 649, 419, 70, 192, q);
      ink(c, [[660, 470], [692, 432]], 3, 'rgba(236,231,216,.4)'); ink(c, [[662, 494], [706, 442]], 2, 'rgba(236,231,216,.3)');
      // ประตู
      const { x, y, w, h } = DOOR, k = v.knock || 0, o = v.door || 0, j = k * hash(t * 50) * 7;
      R(c, x - 12, y - 12, w + 24, h + 12, '#4b3a31');
      R(c, x, y, w, h, v.warm ? '#f3cfa2' : '#080c0e');
      if (v.warm && o > .1) glow(c, x + w / 2, y + 130, 420 * o, 'rgba(255,214,160,.6)');
      v._door = [x + j, y, w, h, o];
      // เตียงสองฝั่ง
      [[70, 250], [400, 190]].forEach(([bx, bw]) => { R(c, bx - 8, 604, 12, 96, '#5a4337'); R(c, bx, 662, bw, 22, '#5a4337'); R(c, bx, 648, bw, 16, '#8fa39c'); R(c, bx + bw - 10, 684, 10, 16, '#46342b'); });
      poly(c, [[80, 650], [84, 630], [140, 628], [146, 650]], '#b9c4b8');
    },
    door(c, v) {
      if (!v._door) return; const [x, y, w, h, o] = v._door, lw = w * (1 - o * .82), sk = o * 26, X = x + w - lw;
      poly(c, [[X, y + sk], [x + w, y], [x + w, y + h], [X, y + h + sk * .5]], '#7a5745');
      poly(c, [[X + lw * .14, y + 24 + sk * .8], [X + lw * .86, y + 24], [X + lw * .86, y + 112], [X + lw * .14, y + 112]], '#684737');
      poly(c, [[X + lw * .14, y + 134], [X + lw * .86, y + 134], [X + lw * .86, y + h - 20], [X + lw * .14, y + h - 20]], '#684737');
      c.fillStyle = '#d5cba9'; c.beginPath(); c.arc(X + lw * .12, y + 146, 6, 0, 7); c.fill();
      c.fillStyle = '#0a0d0f'; c.beginPath(); c.arc(X + lw * .5, y + 66, 4, 0, 7); c.fill();
    },
    front(c, v) {
      if (v.blanket > .5) { c.fillStyle = '#566d6e'; c.beginPath(); c.moveTo(170, 652); c.quadraticCurveTo(178, 622, 214, 626); c.quadraticCurveTo(270, 618, 318, 636); c.lineTo(324, 684); c.lineTo(172, 684); c.fill(); ink(c, [[196, 640], [222, 676]], 3, '#425657'); ink(c, [[256, 634], [270, 674]], 3, '#425657'); }
    }
  };

  const outside = {
    back(c, v, t) {
      const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#0f1a21'); g.addColorStop(1, '#4a666a'); R(c, -500, -700, 1600, 1500, g);
      c.fillStyle = '#b8c9c1'; c.beginPath(); c.arc(430, 150, 42, 0, 7); c.fill(); glow(c, 430, 150, 200, 'rgba(184,201,193,.25)');
      [[-300, 420, 260], [-20, 500, 130], [470, 460, 220]].forEach(b => R(c, b[0], b[1], b[2], 400, '#2f474d'));
      R(c, 110, 230, 320, 520, '#1a282e'); R(c, 392, 230, 38, 520, '#121d22'); R(c, 96, 218, 348, 18, '#101a1f');
      for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) { const x = 138 + k * 84, y = 262 + r * 92, on = r === 1 && k === 1; R(c, x, y, 54, 50, on ? (v.dark ? '#26383c' : '#f0dba6') : '#0e171b'); R(c, x - 6, y + 52, 66, 7, '#0e171b'); if (on && !v.dark) { glow(c, x + 27, y + 25, 110, 'rgba(240,219,166,.35)'); ink(c, [[x + 27, y + 50], [x + 27, y + 30]], 4, '#1a1f21'); c.fillStyle = '#1a1f21'; c.beginPath(); c.arc(x + 27, y + 23, 7, 0, 7); c.fill(); } }
      R(c, -500, 740, 1600, 900, '#10191d'); poly(c, [[60, 770], [400, 762], [480, 800], [120, 812]], '#27393e');
      ink(c, [[30, 750], [30, 400], [70, 380]], 7, '#0c1417'); rain(c, t, -300, -300, 1200, 1300, 150, 'rgba(214,228,222,.32)');
    }
  };

  const corridor = {
    back(c, v, t) {
      const W = v.warm, g = c.createLinearGradient(0, 100, 0, 700); g.addColorStop(0, W ? '#c98f6a' : '#2b3b3f'); g.addColorStop(1, W ? '#f3d3a4' : '#53676a'); R(c, -900, -700, 2900, 1400, g);
      R(c, -900, 560, 2900, 140, W ? '#a9674e' : '#334649'); R(c, -900, 700, 2900, 900, W ? '#7a4638' : '#1a2528');
      for (let i = -3; i < 7; i++) { const x = i * 300 + 70; R(c, x - 9, 423, 138, 277, W ? '#6b3f33' : '#1c2a2e'); const open = i === 0 && v.door; R(c, x, 432, 120, 268, open ? '#05080a' : W ? '#8a5242' : '#43352f'); if (!open) { c.fillStyle = W ? '#f3d3a4' : '#a9a68f'; c.beginPath(); c.arc(x + 106, 580, 5, 0, 7); c.fill(); } text(c, String(413 + i), x + 60, 412, 20, W ? '#5a2f27' : '#a9b5ac'); }
      if (W) { glow(c, 640, 420, 620, 'rgba(255,240,205,.85)'); }
      else { const f = Math.sin(t * 23) > -.8 ? 1 : .3; R(c, 210, 250, 120, 10, '#dfe9df'); glow(c, 270, 260, 330, `rgba(205,225,214,${.28 * f})`); }
      if (v.tray) { R(c, 205, 692, 62, 7, W ? '#5a2f27' : '#8a7b62'); c.fillStyle = '#ece7d8'; c.beginPath(); c.arc(226, 692, 14, Math.PI, 0); c.fill(); R(c, 246, 674, 11, 18, '#9fc2c4'); }
    }
  };

  // มองผ่านตาแมว
  const peephole = {
    back(c, v, t) { corridor.back(c, { tray: 1 }, t); },
    over(c, v, t, W, H) {
      const x = W / 2, y = H * .42, r = W * .44, g = c.createRadialGradient(x, y, r * .55, x, y, r); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.86, 'rgba(3,6,7,.75)'); g.addColorStop(1, '#030607');
      c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = '#2c2621'; c.lineWidth = 12; c.beginPath(); c.arc(x, y, r + 4, 0, 7); c.stroke();
    }
  };

  const mirror = {
    back(c, v, t) {
      R(c, -500, -700, 1600, 2300, '#1c2a31'); R(c, 60, 150, 420, 600, '#5a4337'); R(c, 74, 164, 392, 572, '#3f2d25');
      c.save(); c.beginPath(); c.rect(88, 178, 364, 544); c.clip(); const g = c.createLinearGradient(88, 178, 452, 722); g.addColorStop(0, '#5c7778'); g.addColorStop(1, '#24383d'); R(c, 88, 178, 364, 544, g);
      R(c, 88, 612, 364, 120, '#1a282c'); R(c, 120, 552, 220, 16, '#8fa39c'); R(c, 120, 566, 220, 24, '#5a4337'); R(c, 112, 508, 11, 106, '#5a4337'); R(c, 330, 588, 10, 28, '#46342b');
      poly(c, [[130, 554], [134, 534], [186, 532], [192, 554]], '#b9c4b8'); ink(c, [[204, 556], [250, 551], [330, 557]], 5, '#566d6e');
      if (v.float) { const y = 470 + Math.sin(t * 1.7) * 6; glow(c, 372, y, 130, 'rgba(210,240,232,.5)'); c.save(); c.translate(372, y); c.rotate(.2); R(c, -12, -22, 24, 44, '#dff3ee'); c.restore(); }
      ink(c, [[110, 330], [230, 196]], 4, 'rgba(236,231,216,.22)', 0); ink(c, [[110, 380], [284, 196]], 2, 'rgba(236,231,216,.18)', 0); c.restore();
    }
  };

  const phone = {
    back(c, v) {
      R(c, -500, -700, 1600, 2300, '#0c1316'); glow(c, 270, 420, 460, 'rgba(160,205,196,.28)');
      c.fillStyle = '#05080a'; c.beginPath(); c.roundRect(94, 120, 352, 640, 34); c.fill(); c.fillStyle = '#b7c9c3'; c.beginPath(); c.roundRect(106, 134, 328, 612, 24); c.fill();
      text(c, '02:13', 128, 166, 19, '#1a1f21', 'left'); text(c, 'ไม่มีสัญญาณ', 412, 166, 17, '#1a1f21', 'right');
      R(c, 106, 184, 328, 54, '#26383c'); text(c, 'แบงค์', 130, 218, 23, BONE, 'left');
      const B = [['อยู่ห้องใช่ปะ', 0], ['ข้าวไข่เจียวของโปรดมึง', 0], ['วางไว้หน้าห้องเหมือนเดิมนะ', 0], ['ครบร้อยวันแล้วนะมึง', 1]];
      B.slice(0, v.msgs || 0).forEach(([s, hot], i) => { c.font = '600 21px Mali, Thonburi, sans-serif'; const w = c.measureText(s).width + 32, y = 262 + i * 74; c.fillStyle = hot ? '#1a1f21' : '#f2efe4'; c.beginPath(); c.roundRect(122, y, w, 50, 16); c.fill(); text(c, s, 138, y + 33, 21, hot ? '#f2efe4' : '#1a1f21', 'left'); });
    }
  };

  const breaker = {
    back(c, v, t) {
      R(c, -500, -700, 1600, 1400, '#2a3c41'); R(c, -500, 700, 1600, 900, '#18262b');
      poly(c, [[60, 712], [420, 706], [510, 742], [380, 766], [90, 758]], '#5b7d81'); ink(c, [[150, 730], [250, 726]], 3, '#a8c4c0'); ink(c, [[300, 744], [370, 740]], 3, '#a8c4c0');
      R(c, 336, 440, 90, 118, '#7c8a85'); R(c, 344, 448, 74, 102, '#a5b1a9'); R(c, 366, 470, 30, 58, '#26383c'); R(c, 372, v.spark ? 474 : 502, 18, 22, RED); ink(c, [[381, 440], [381, -300]], 8, '#17232a', 0);
      if (v.spark) { glow(c, 372, 500, 340, 'rgba(240,250,255,.9)'); for (let i = 0; i < 7; i++) { const a = i * .9 + hash(i) * 2, p = [[372, 500]]; for (let k = 1; k < 5; k++) p.push([372 + Math.cos(a) * k * 26 + hash(i * 7 + k) * 28, 500 + Math.sin(a) * k * 26 + hash(i * 5 + k) * 28]); ink(c, p, 3.5, '#fff', 3); } }
    }
  };
  const night = { back(c, v) { R(c, -900, -900, 2900, 2900, '#05080a'); if (v.clock) clock(c, 270, 400, 110); } };

  return { room, outside, corridor, peephole, mirror, phone, breaker, night, DOOR };
})();
