// ตรวจบท: node check-story.js [เรื่อง]
// ไล่ทุกทางเลือก (รวมปล่อยหมดเวลา) แล้วเช็กว่าไม่มีทางตัน ทุกฉากไปถึงได้ และทุกชื่อที่บทใช้มีจริง
// ฉากเดิมที่ค่าต่างๆ เหมือนเดิมจะตรวจครั้งเดียว เรื่องยาวที่มีเป็นล้านเส้นทางจึงตรวจได้ครบ
const fs = require('fs'), path = require('path');
global.window = global;
const load = f => (0, eval)(fs.readFileSync(path.join(__dirname, f), 'utf8'));
['rig.js', 'sets.js', 'sets2.js', 'sets3.js', 'audio.js'].forEach(load);
fs.readdirSync(path.join(__dirname, 'stories')).filter(f => f.endsWith('.js')).forEach(f => load('stories/' + f));
const V = { walk: 105, run: 330, crawl: 95, creep: 55 };
let bad = 0; const said = new Set(), err = m => { if (said.has(m)) return; said.add(m); bad++; console.log('ผิด:', m); };

for (const s of STORIES.filter(s => !process.argv[2] || s.id === process.argv[2])) {
  const vf = path.join(__dirname, 'voice', s.id + '.js'), silent = s.voice === false; if (!silent && fs.existsSync(vf)) load('voice/' + s.id + '.js'); const vo = global.VOICES && VOICES[s.id]; if (!vo && !silent) err('ยังไม่มีไฟล์เสียง ' + s.id);
  const visited = new Set(), shown = {}, memo = new Map();
  const add = (f, o) => { if (typeof o === 'function') o = o(f); const g = { ...f }; for (const k in o || {}) { g[k] = (g[k] || 0) + o[k]; if (s.stats && s.stats[k]) g[k] = Math.max(0, Math.min(s.stats[k].max, g[k])); } return g; };
  // คืน { ends: { ฉากจบ: [จำนวนเส้นทาง, โอกาสถ้าสุ่มกด, ตัวอย่าง] }, min, max }
  function run(id, flags, actors, depth) {
    const sc = s.scenes[id], none = { ends: {}, min: 0, max: 0 }; if (!sc) { err(`ไม่มีฉาก ${id}`); return none; } if (depth > 90) { err('วนไม่จบ ' + id); return none; }
    const key = id + JSON.stringify(Object.entries(flags).filter(e => e[1]).sort()) + JSON.stringify(actors); if (memo.has(key)) return memo.get(key);
    visited.add(id); flags = add(flags, sc.set); actors = { ...actors }; let time = 0;
    const flat = bs => bs.flatMap(x => x[0] === 'if' ? flat(x[1](flags) ? x[2] : x[3] || []) : [x]);
    for (const [op, a, b, how, end] of flat(sc.beats)) {
      const at = `${id}: ${op} ${a}`;
      if (op === 'set') { if (!Sets[a]) err(at); actors = {}; }
      else if (op === 'say') { if (!s.cast[a]) err(at); if (vo && !vo.lines[a + '|' + b]) err('ไม่มีเสียงพากย์: ' + a + ' ' + b); if (b.length > 44) err('ซับยาวไป ' + b); (shown[id] ||= new Set()).add(a + '|' + b); time += Math.max(1.7, 1.05 + b.length * .062); }
      else if (op === 'sfx') { if (!Sound.names.includes(a)) err(at); }
      else if (op === 'wait') time += a;
      else if (op === 'put' || op === 'act') {
        if (op === 'act' && !(a in actors)) err('ไม่มีตัวละคร ' + at);
        if (op === 'put') actors[a] = b.x; else if ('x' in b) actors[a] = b.x;
        if (b.pose && !Rig.POSES[b.pose]) err(at + ' ท่า ' + b.pose); if (b.face && !Rig.FACES.includes(b.face)) err(at + ' หน้า ' + b.face); if (!Rig.KINDS.includes(b.kind || (op === 'put' ? a : 'ton'))) err(at + ' ชนิด');
      } else if (op === 'go' || op === 'walk') {
        if (!(a in actors)) err('ไม่มีตัวละคร ' + at); if (how && !V[how]) err(at + ' ' + how); if (end && !Rig.POSES[end]) err(at + ' ท่า ' + end);
        if (op === 'walk') time += Math.abs(b - actors[a]) / V[how || 'walk'] + .1; actors[a] = b;
      } else if (op === 'light') { if (a && !(a in actors)) err('ไฟไม่มีตัวละคร ' + at); }
      else if (!['vars', 'cam', 'cut', 'amb', 'shake', 'flash', 'black'].includes(op)) err('ไม่รู้จักคำสั่ง ' + at);
    }
    let kids; const out = !sc.ending && s.guard && s.guard(flags);
    if (out) kids = [[out, flags, 0]];
    else if (sc.choice) {
      const o = sc.choice.options.filter(q => !q.if || q.if(flags)); if (!o.length) err('ไม่มีตัวเลือก ' + id);
      kids = o.map(q => [q.to, add(flags, q.set), 3]); if (sc.choice.time) kids.push([sc.choice.timeout, add(flags, { silent: 1 }), sc.choice.time, 0]);
    } else if (!sc.ending) kids = [[typeof sc.next === 'function' ? sc.next(flags) : sc.next, flags, 0]];
    let r;
    if (sc.ending) { if (!s.endings[sc.ending]) err('ไม่มีฉากจบ ' + sc.ending); r = { ends: { [sc.ending]: [1, 1, id] }, min: time, max: time }; }
    else {
      r = { ends: {}, min: Infinity, max: 0 }; const n = kids.filter(k => k[3] !== 0).length;
      for (const [to, f, t, w = 1 / n] of kids) { const q = run(to, f, actors, depth + 1); r.min = Math.min(r.min, time + t + q.min); r.max = Math.max(r.max, time + t + q.max); for (const k in q.ends) { const e = r.ends[k] ||= [0, 0, id + ' > ' + q.ends[k][2]]; e[0] += q.ends[k][0]; e[1] += w * q.ends[k][1]; } }
    }
    memo.set(key, r); return r;
  }
  const r = run(s.start, { ...s.flags }, {}, 0);
  Object.keys(s.scenes).filter(k => !visited.has(k)).forEach(k => err('ไปไม่ถึงฉาก ' + k));
  const walk = bs => bs.flatMap(x => x[0] === 'if' ? [...walk(x[2]), ...walk(x[3] || [])] : x[0] === 'say' ? [x[1] + '|' + x[2]] : []);
  for (const id in s.scenes) walk(s.scenes[id].beats).forEach(k => { if (!(shown[id] && shown[id].has(k))) err(`ประโยคที่ไม่มีวันได้เห็น ${id}: ${k}`); });
  Object.keys(s.endings).filter(k => !r.ends[k]).forEach(k => err('ไปไม่ถึงฉากจบ ' + k));
  console.log(`${s.title}: ${visited.size} ฉาก, ${Object.values(r.ends).reduce((a, e) => a + e[0], 0).toLocaleString()} เส้นทาง, รอบละ ${Math.round(r.min)}-${Math.round(r.max)} วินาที`);
  for (const k in r.ends) console.log(`  ${(s.endings[k] || {}).name}: ${r.ends[k][0].toLocaleString()} เส้นทาง, สุ่มกดเจอ ${Math.round(r.ends[k][1] * 100)}% เช่น ${r.ends[k][2]}`);
}
console.log(bad ? `พบ ${bad} จุดผิด` : 'ผ่านทั้งหมด'); process.exit(bad ? 1 : 0);
