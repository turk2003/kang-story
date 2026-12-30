# สร้างไฟล์เสียงพากย์ voice/<เรื่อง>.js
#   ถ้ามี voice-src/<เรื่อง>.json จะใช้ไฟล์ mp3 ที่ตัดเวลาไว้ ไม่งั้นใช้เสียงไทยในเครื่อง (say -v Kanya)
#   ใช้: python3 build-voice.py [เรื่อง ...]
import array, base64, json, math, os, re, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.abspath(__file__)); os.makedirs(R + '/voice', exist_ok=True)
JS = r'''const fs=require('fs');global.window=global;eval(fs.readFileSync(process.argv[1],'utf8'));const s=STORIES[0],o=[],seen={};
const go=b=>b.forEach(x=>{if(x[0]==='if'){go(x[2]);x[3]&&go(x[3])}else if(x[0]==='say'&&!seen[x[1]+'|'+x[2]]){seen[x[1]+'|'+x[2]]=1;o.push([x[1],x[2],s.cast[x[1]].rate||1,s.cast[x[1]].wpm||190])}});
Object.values(s.scenes).forEach(c=>go(c.beats));console.log(JSON.stringify(o))'''
def lines(sid): return json.loads(subprocess.check_output(['node', '-e', JS, f'{R}/stories/{sid}.js']))
def level(files, cuts):   # ปรับทุกประโยคให้ดังใกล้กัน: เก็บค่าขยายไว้เป็นช่องที่ 4
    pcm = {}
    for k, p in files.items():
        w = tempfile.mktemp('.wav'); subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@22050', '-c', '1', p, w], check=True); f = wave.open(w); pcm[k] = array.array('h', f.readframes(f.getnframes())); f.close(); os.remove(w)
    for c in cuts.values():
        a = pcm[c[0]][int(c[1] * 22050):int(c[2] * 22050)]; rms = math.sqrt(sum(x * x for x in a) / len(a)) / 32768; peak = max(map(abs, a)) / 32768
        c[3:] = [round(min(.13 / rms, 1.1 / peak, 4), 2)]
def pack(sid, files, cuts):
    level(files, cuts)
    data = {k: base64.b64encode(open(p, 'rb').read()).decode() for k, p in files.items()}
    out = f'{R}/voice/{sid}.js'
    open(out, 'w').write(f"(window.VOICES = window.VOICES || {{}})['{sid}'] = " + json.dumps({'lines': cuts, 'files': data}, ensure_ascii=False) + ';\n')
    print(sid, len(cuts), 'ประโยค', round(os.path.getsize(out) / 1e6, 2), 'MB')
def recorded(sid):   # ประโยคที่ยังไม่ได้อัดจะใช้เสียงในเครื่องแทน
    m = json.load(open(f'{R}/voice-src/{sid}.json')); cuts = {}; files = {}
    for f, rows in m['cuts'].items():
        files[f] = f'{R}/voice-src/{f}.mp3'
        for r in rows[1:]:   # เผื่อหัวท้าย แต่ไม่ล้ำไปโดนประโยคข้างเคียง
            before = max([q[2] for q in rows[1:] if q[2] <= r[1]], default=0); after = min([q[1] for q in rows[1:] if q[1] >= r[2]], default=1e9)
            cuts[(r[3] if len(r) > 3 else rows[0]) + '|' + r[0]] = [f, round(max(0, r[1] - .05, (before + r[1]) / 2), 3), round(min(r[2] + .12, (r[2] + after) / 2), 3)]
    miss = [x for x in lines(sid) if f'{x[0]}|{x[1]}' not in cuts]
    if miss: files['all'], extra = speak(miss); cuts.update(extra); print(sid, 'ใช้เสียงในเครื่องแทน', len(miss), 'ประโยค')
    pack(sid, files, cuts)
def spoken(sid): f, cuts = speak(lines(sid)); pack(sid, {'all': f}, cuts)
def speak(L):
    tmp = tempfile.mkdtemp()
    def one(a):
        i, (who, text, rate, wpm) = a; p = f'{tmp}/{i}.wav'
        t = re.sub(r'\.\.\.', ' , ', text).strip(' ,')
        subprocess.run(['say', '-v', 'Kanya', '-r', str(int(wpm / rate)), '-o', p, '--data-format=LEI16@22050', t], check=True); return p
    with ThreadPoolExecutor(4) as ex: paths = list(ex.map(one, enumerate(L)))
    allw = wave.open(tmp + '/all.wav', 'wb'); allw.setnchannels(1); allw.setsampwidth(2); allw.setframerate(22050); t = 0; cuts = {}; gap = b'\0\0' * 3300
    for p, (who, text, *_) in zip(paths, L):
        w = wave.open(p); d = w.readframes(w.getnframes()); n = w.getnframes() / 22050
        if n < .15: print('เสียงว่าง:', text)
        cuts[f'{who}|{text}'] = ['all', round(t, 3), round(t + n, 3)]; allw.writeframes(d + gap); t += n + 3300 / 22050
    allw.close(); subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '48000', tmp + '/all.wav', tmp + '/all.m4a'], check=True)
    return tmp + '/all.m4a', cuts
for sid in sys.argv[1:] or [f[:-3] for f in sorted(os.listdir(R + '/stories')) if f.endswith('.js')]:
    (recorded if os.path.exists(f'{R}/voice-src/{sid}.json') else spoken)(sid)
