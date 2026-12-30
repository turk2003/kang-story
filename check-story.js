// ตรวจบท: node check-story.js
// ไล่ทุกทางเลือก (รวมปล่อยหมดเวลา) แล้วเช็กว่าไม่มีทางตัน ทุกฉากไปถึงได้ และทุกชื่อที่บทใช้มีจริง
const fs = require('fs'), path = require('path');
global.window = global;
const load = f => (0, eval)(fs.readFileSync(path.join(__dirname, f), 'utf8'));
['rig.js', 'sets.js', 'sets2.js', 'audio.js'].forEach(load);
fs.readdirSync(path.join(__dirname, 'stories')).filter(f => f.endsWith('.js')).forEach(f => load('stories/' + f));
const V = { walk: 105, run: 330, crawl: 95, creep: 55 };
let bad = 0; const said = new Set(), err = m => { if (said.has(m)) return; said.add(m); bad++; console.log('ผิด:', m); };

for (const s of STORIES) {
  const vf = path.join(__dirname, 'voice', s.id + '.js'); if (fs.existsSync(vf)) load('voice/' + s.id + '.js'); const vo = global.VOICES && VOICES[s.id]; if (!vo) err('ยังไม่มีไฟล์เสียง ' + s.id);
  const visited = new Set(), ends = {}, times = [];
  const add = (f, o) => { const g = { ...f }; for (const k in o || {}) g[k] = (g[k] || 0) + o[k]; return g; };
  function run(id, flags, actors, time, trail) {
    const sc = s.scenes[id]; if (!sc) return err(`ไม่มีฉาก ${id} (${trail})`); if (trail.length > 40) return err('วนไม่จบ ' + trail);
    visited.add(id); flags = add(flags, sc.set); actors = { ...actors };
    const flat = bs => bs.flatMap(x => x[0] === 'if' ? flat(x[1](flags) ? x[2] : x[3] || []) : [x]);
    for (const [op, a, b, how, end] of flat(sc.beats)) {
      const at = `${id}: ${op} ${a}`;
      if (op === 'set') { if (!Sets[a]) err(at); actors = {}; }
      else if (op === 'say') { if (!s.cast[a]) err(at); if (vo && !vo.lines[a + '|' + b]) err('ไม่มีเสียงพากย์: ' + a + ' ' + b); if (b.length > 44) err('ซับยาวไป ' + b); time += Math.max(1.7, 1.05 + b.length * .062); }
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
    trail = [...trail, id];
    if (sc.choice) {
      const o = sc.choice.options.filter(q => !q.if || q.if(flags)); if (!o.length) err('ไม่มีตัวเลือก ' + id);
      o.forEach(q => run(q.to, add(flags, q.set), actors, time + 3, trail));
      if (sc.choice.time) run(sc.choice.timeout, add(flags, { silent: 1 }), actors, time + sc.choice.time, trail);
    } else if (sc.ending) { if (!s.endings[sc.ending]) err('ไม่มีฉากจบ ' + sc.ending); ends[sc.ending] ||= []; ends[sc.ending].push(ends[sc.ending].length ? 1 : trail.join(' > ')); times.push(time); }
    else run(typeof sc.next === 'function' ? sc.next(flags) : sc.next, flags, actors, time, trail);
  }
  run(s.start, {}, {}, 0, []);
  Object.keys(s.scenes).filter(k => !visited.has(k)).forEach(k => err('ไปไม่ถึงฉาก ' + k));
  Object.keys(s.endings).filter(k => !ends[k]).forEach(k => err('ไปไม่ถึงฉากจบ ' + k));
  console.log(`${s.title}: ${visited.size} ฉาก, ${times.length} เส้นทาง, รอบละ ${Math.round(times.reduce((a, b) => Math.min(a, b)))}-${Math.round(times.reduce((a, b) => Math.max(a, b)))} วินาที`);
  for (const k in ends) console.log(`  ${s.endings[k].name}: ${ends[k].length} เส้นทาง เช่น ${ends[k][0]}`);
}
console.log(bad ? `พบ ${bad} จุดผิด` : 'ผ่านทั้งหมด'); process.exit(bad ? 1 : 0);
