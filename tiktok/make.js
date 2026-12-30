(() => {
  const out = document.getElementById('out'), c = out.getContext('2d'), log = t => { document.getElementById('log').textContent = t; };
  let ov = {}, art = [], onEnd;
  const F = (n, w = 700) => `${w} ${n}px Mali, Thonburi, sans-serif`;
  const hooks = { save() {}, stats() {}, sub(p, t) { ov.sub = p && t ? { p, t } : null; }, choice(q, o) { ov.q = q ? { q, o } : null; ov.t = 1; }, timer(v) { ov.t = v; }, end() { onEnd && onEnd(); } };
  Object.assign(Engine.OPS, { hook(t) { ov.hook = t; ov.hookAt = performance.now(); return 0; }, pickd(t) { ov.pick = t; return 0; }, endcard(v) { ov.end = v; ov.endAt = performance.now(); ov.sub = ov.hook = null; return 0; } });
  // พื้นที่ปลอดภัยของ TikTok: เลี่ยงขอบบน ขอบขวา และ 400px ล่างที่โดนแคปชันทับ
  const X = 500, W = 840;
  const seg = new Intl.Segmenter('th', { granularity: 'word' });
  function wrap(t, w) {
    if (!t.includes('\n') && c.measureText(t).width > w) {   // ยาวเกินบรรทัด: ลองตัดตรงช่องว่างให้สองบรรทัดยาวใกล้กันก่อน
      const m = s => c.measureText(s).width, q = t.split(' ').map((_, i, a) => [a.slice(0, i).join(' '), a.slice(i).join(' ')]).filter(p => p[0] && m(p[0]) <= w && m(p[1]) <= w).sort((a, b) => Math.abs(m(a[0]) - m(a[1])) - Math.abs(m(b[0]) - m(b[1]))); if (q[0]) return q[0];
    }
    const L = []; for (const para of t.split('\n')) { let s = ''; for (const { segment: g } of seg.segment(para)) { if (c.measureText(s + g).width > w && s) { L.push(s.trim()); s = ''; } s += g; } L.push(s.trim()); } return L; }
  function text(t, x, y, size, col = '#fff', w = W, edge = '#05080a') { c.font = F(size); c.textAlign = 'center'; c.lineJoin = 'round'; const L = wrap(t, w); L.forEach((l, i) => { const yy = y + i * size * 1.38; if (edge) { c.lineWidth = size * .22; c.strokeStyle = edge; c.strokeText(l, x, yy); } c.fillStyle = col; c.fillText(l, x, yy); }); return L.length * size * 1.38; }
  const box = (x, y, w, h, col, r = 28) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  function paint(now) {
    c.drawImage(document.getElementById('view'), 0, 0, 1080, 1920);
    if (ov.end) {
      const k = Math.min(1, (now - ov.endAt) / 350); c.fillStyle = `rgba(23,35,42,${k})`; c.fillRect(0, 0, 1080, 1920); c.globalAlpha = k;
      text('เรื่องนี้นายเป็นคนเลือกเอง', X, 260, 62, '#ece7d8', 900, null);
      art.forEach((a, i) => { const x = 80 + i % 3 * 290, y = 360 + (i / 3 | 0) * 380; c.save(); c.beginPath(); c.roundRect(x, y, 266, 355, 24); c.clip(); c.drawImage(a, x, y, 266, 355); c.restore(); });
      text('ก้างเลือกได้', X, 1270, 124, '#fff', 960, null); text('6 เรื่อง เล่นฟรีบนเว็บ', X, 1360, 54, '#ece7d8', 900, null);
      box(X - 330, 1405, 660, 104, '#e0392b'); text('ลิงก์อยู่หน้าโปรไฟล์', X, 1475, 54, '#fff', 640, null); c.globalAlpha = 1; return;
    }
    if (ov.hook) { const n = ov.hook.split('\n').length; text(ov.hook, X, 270, n > 1 ? 88 : 100); }
    if (ov.q) {
      const g = c.createLinearGradient(0, 860, 0, 1080); g.addColorStop(0, 'rgba(5,8,10,0)'); g.addColorStop(1, 'rgba(5,8,10,.88)'); c.fillStyle = g; c.fillRect(0, 860, 1080, 1060);
      box(80, 1050, W, 16, 'rgba(236,231,216,.25)', 8); box(80, 1050, Math.max(16, W * ov.t), 16, '#e0392b', 8);
      const h = text(ov.q.q.ask, X, 1145, 54); ov.q.o.forEach((o, i) => { const y = 1100 + h + i * 140; box(80, y, W, 118, '#ece7d8'); text(o.t, X, y + 77, 52, '#14191b', W, null); });
    } else if (ov.pick) { box(80, 1330, W, 118, '#e0392b'); text('เลือก: ' + ov.pick, X, 1407, 54, '#fff', W, null); }
    if (ov.sub && !ov.q) { const { p, t } = ov.sub, y = ov.pick ? 1170 : 1290; if (p.name) text(p.name, X, y - 82, 46, p.col); text(t, X, y, 68); }
  }
  const loop = n => { paint(n); requestAnimationFrame(loop); };
  window.record = async (id, save = true) => {
    const clip = CLIPS[id]; clip.id = id; clip.endings = { x: {} }; clip.cover = []; for (const k in clip.scenes) clip.scenes[k].id = k;
    Sound.start(); await document.fonts.ready; if (clip.voice) await Sound.loadVoice(VOICES[clip.voice]); else await Sound.loadVoice(null);
    ov = {}; Engine.play(clip); Engine.tick(.001); await new Promise(r => setTimeout(r, 120));   // เฟรมแรกต้องมีภาพแล้ว ใช้เป็นปกได้
    const type = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)), parts = [];
    const m = new MediaRecorder(new MediaStream([...out.captureStream(30).getTracks(), ...tap.stream.getTracks()]), { mimeType: type, videoBitsPerSecond: 12e6, audioBitsPerSecond: 192e3 });
    m.ondataavailable = e => parts.push(e.data); const t0 = performance.now(); m.start(); log('กำลังอัด ' + id);
    await new Promise(r => { onEnd = r; }); const stop = new Promise(r => { m.onstop = r; }); m.stop(); await stop; Sound.ambient({ rain: 0, drone: 0, heart: 0 });
    const b = new Blob(parts, { type }), name = id + (type.includes('mp4') ? '.mp4' : '.webm');
    if (save === 'post') await fetch('/up/' + name, { method: 'POST', body: b }); else if (save) Object.assign(document.createElement('a'), { href: URL.createObjectURL(b), download: name }).click();
    log(`เสร็จ ${name} ${((performance.now() - t0) / 1000).toFixed(1)} วินาที ${(b.size / 1e6).toFixed(1)} MB`); return document.getElementById('log').textContent + ' ' + type;
  };
  Engine.init(hooks, STORIES[0]);
  document.fonts.load(F(60)).then(() => { art = STORIES.map(s => { const a = Object.assign(document.createElement('canvas'), { width: 532, height: 710 }); Engine.still(s, a); return a; }); });
  for (const id in CLIPS) document.getElementById('btns').append(Object.assign(document.createElement('button'), { textContent: 'อัด ' + id, onclick: () => record(id) }));
  requestAnimationFrame(loop);
})();
