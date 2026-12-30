/* เรื่อง: อย่าเปิดประตู
   ความจริง: ต้นตายไปแล้วร้อยวัน (ไฟดูดตอนสับคัตเอาต์) คนที่เคาะคือแบงค์ตัวจริงที่เอาข้าวมาวางทุกคืน
   ส่วน "แบงค์" บนเตียงคือสิ่งที่อยากให้ต้นติดอยู่ในห้องด้วยกัน
   clue = เบาะแสเรื่องตัวต้นเอง (ครบ 4 ถึงจะนึกออก), silent = จำนวนครั้งที่ผู้เล่นปล่อยให้หมดเวลา (เอนจินนับให้) */
(window.STORIES = window.STORIES || []).push((() => {
  const roomWith = (ton, extra = []) => [
    ['set', 'room', { blanket: 1 }], ['put', 'bed', { x: 215, y: 648, pose: 'lie', face: 'none' }], ['put', 'ton', ton], ['light', 'ton'], ...extra
  ];
  const after = f => (f.silent || 0) >= 2 ? 'watch' : (f.clue || 0) >= 4 ? 'memory' : 'lastchance';

  const scenes = {
    intro: { beats: [
      ['black', 1], ['set', 'outside', {}], ['cut', 270, 470, 1], ['amb', { rain: 1, drone: .2, heart: 0 }], ['wait', .8], ['black', 0], ['cam', 270, 390, 1.5, .4],
      ['wait', 1.4], ['say', 'narr', 'ตีสองสิบสาม หอพักท้ายซอย'], ['sfx', 'power'], ['vars', { dark: true }], ['wait', 1.3],
      ...roomWith({ x: 480, pose: 'sit', prop: 'phone', look: .6 }), ['cut', 480, 575, 1.5], ['amb', { rain: .5, drone: .35 }], ['wait', .9],
      ['say', 'ton', 'ไฟดับอีกแล้ว...'], ['act', 'ton', { dir: -1 }], ['cam', 330, 580, 1.25, 1.6], ['wait', .5],
      ['say', 'ton', 'แบงค์ มึงหลับยัง'], ['cam', 215, 610, 1.7, 1.2], ['wait', 1.1], ['say', 'bed', '...อือ'], ['cam', 480, 575, 1.35, 1.6], ['wait', .8],
      ['sfx', 'knock'], ['act', 'ton', { pose: 'sit', face: 'scared', dir: 1 }], ['cam', 800, 560, 1.35, 5], ['wait', 1.7],
      ['say', 'door', 'ต้น... เปิดประตูหน่อย'], ['say', 'door', 'กูเอง แบงค์'],
      ['cut', 480, 545, 2.2], ['amb', { rain: .3, drone: .6, heart: .4 }], ['wait', .8], ['act', 'ton', { dir: -1 }], ['wait', .4], ['cam', 215, 610, 2, 1.4], ['wait', 1.6]
    ], choice: { ask: 'แบงค์อยู่บนเตียง แล้วใครอยู่หน้าประตู?', time: 9, timeout: 'freeze', options: [
      { t: 'ถามคนหน้าประตู', to: 'askdoor' }, { t: 'ปลุกแบงค์บนเตียง', to: 'wakebed' }] } },

    askdoor: { set: { clue: 1 }, beats: [
      ['act', 'ton', { pose: 'phone' }], ['cam', 720, 560, 1.25, 2], ['walk', 'ton', 752, 'walk', 'phone'], ['act', 'ton', { face: 'scared' }], ['cam', 800, 540, 1.7, 1.5],
      ['say', 'ton', 'มึงเป็นใครวะ'], ['wait', .5], ['say', 'door', 'ทุกคืนมึงก็ถามกูแบบนี้'], ['say', 'door', 'กูวางข้าวไว้ให้หน้าห้องนะ'],
      ['act', 'ton', { face: 'normal' }], ['say', 'ton', 'ข้าว...?'], ['sfx', 'whisper'], ['cut', 215, 600, 2.1], ['wait', .6],
      ['say', 'bed', 'อย่าไปคุยกับมัน'], ['act', 'ton', { dir: -1, pose: 'scared', face: 'scared' }], ['cut', 752, 540, 1.6], ['wait', 1]
    ], next: 'look1' },

    wakebed: { beats: [
      ['act', 'ton', { pose: 'phone' }], ['cam', 330, 570, 1.35, 1.8], ['walk', 'ton', 368, 'creep', 'reach'], ['act', 'ton', { face: 'scared' }], ['say', 'ton', 'แบงค์ ตื่นดิ๊ มีคนเคาะห้อง'],
      ['cam', 230, 600, 1.9, 1], ['wait', .9], ['say', 'bed', 'กูไม่ได้เคาะนะ'], ['say', 'bed', 'กูก็อยู่กับมึงตรงนี้ไง'], ['act', 'ton', { pose: 'stand', face: 'normal' }],
      ['say', 'bed', 'อย่าเปิดให้มันนะต้น'], ['wait', .5], ['say', 'ton', '...ทำไมไม่หันมาคุยวะ'], ['sfx', 'knock'], ['act', 'ton', { dir: 1, pose: 'scared', face: 'scared' }], ['cam', 560, 560, 1.2, 4], ['wait', 1.3]
    ], next: 'look1' },

    freeze: { beats: [
      ['act', 'ton', { pose: 'sitlow', face: 'scared', dir: 1 }], ['cam', 480, 580, 1.9, .8], ['wait', 1.6], ['say', 'narr', 'เสียงเคาะหยุดไป'], ['wait', .8],
      ['sfx', 'whisper'], ['say', 'both', 'ต้น'], ['say', 'ton', 'เมื่อกี้... มันเรียกพร้อมกันสองคน'], ['act', 'ton', { pose: 'stand' }], ['cam', 520, 560, 1.3, 2], ['wait', .7]
    ], next: 'look1' },

    look1: { beats: [
      ['act', 'ton', { pose: 'phone', face: 'normal' }], ['cam', 640, 560, 1.15, 1.6], ['walk', 'ton', 610, 'walk', 'phone'], ['act', 'ton', { dir: 1 }], ['say', 'ton', 'ใจเย็น... ต้องมีสักคนที่ไม่ใช่แบงค์']
    ], choice: { ask: 'จะเช็กอะไรก่อน?', options: [
      { t: 'ส่องตาแมว', to: 'peep1' }, { t: 'ส่องไฟไปที่กระจก', to: 'mirror1' }, { t: 'เปิดแชตดู', to: 'phone1' }] } }
  };

  const seen = {
    peep: { t: 'ส่องตาแมว', key: 'sPeep', set: { sPeep: 1, clue: 1 }, beats: [
      ['cam', 800, 540, 1.4, 1.8], ['walk', 'ton', 770, 'creep', 'peep'], ['cam', 830, 500, 2.6, 2], ['wait', 1.2],
      ['set', 'peephole', {}], ['put', 'bank', { x: 270, pose: 'slump', prop: 'incense', face: 'shut', look: 0 }], ['cut', 270, 560, 1.35], ['amb', { heart: .7 }], ['wait', 1.2],
      ['say', 'ton', 'หน้ามันเหมือนแบงค์เลย'], ['cam', 280, 530, 1.7, .8], ['say', 'ton', 'ใส่ชุดดำ... ถืออะไรแดงๆ'], ['wait', .4],
      ['act', 'bank', { pose: 'hold', face: 'stare' }], ['sfx', 'sting'], ['cut', 278, 505, 2.6], ['shake', 14], ['wait', 1.3],
      ...roomWith({ x: 760, pose: 'scared', face: 'scared', dir: 1, prop: 'phone' }), ['cut', 750, 550, 1.4], ['say', 'ton', 'มันมองกลับมา!'] ] },
    mirror: { t: 'ส่องไฟไปที่กระจก', key: 'sMirror', set: { sMirror: 1, clue: 2 }, beats: [
      ['walk', 'ton', 625, 'walk', 'phone'], ['cam', 684, 520, 2, 2], ['wait', 1.1], ['set', 'mirror', { float: 1 }], ['cut', 270, 470, 1], ['amb', { heart: .5 }], ['cam', 240, 530, 1.5, .6], ['wait', 1.8],
      ['say', 'ton', 'ในกระจก... บนเตียงไม่มีใคร'], ['cam', 370, 470, 1.9, 1], ['wait', 1.4], ['say', 'ton', 'แล้วทำไมมือถือกู...'], ['say', 'ton', '...มันลอยอยู่เฉยๆ'], ['sfx', 'drop'], ['wait', 1],
      ...roomWith({ x: 620, pose: 'scared', face: 'scared', prop: 'phone' }), ['cut', 620, 550, 1.6], ['wait', .8] ] },
    phone: { t: 'เปิดแชตดู', key: 'sPhone', set: { sPhone: 1, clue: 2 }, beats: [
      ['cam', 625, 530, 2.6, 2], ['wait', .8], ['set', 'phone', { msgs: 0 }], ['cut', 270, 440, 1], ['wait', .5], ['sfx', 'ping'], ['vars', { msgs: 0 }], ...[1, 2, 3].flatMap(n => [['set', 'phone', { msgs: n }], ['sfx', 'ping'], ['wait', 1.25]]),
      ['say', 'ton', 'มันส่งมาทุกวันเลยเหรอ'], ['set', 'phone', { msgs: 4 }], ['sfx', 'ping'], ['cam', 270, 500, 1.25, 1], ['wait', 2.2], ['say', 'ton', 'ร้อยวัน... ร้อยวันอะไรวะ'],
      ...roomWith({ x: 610, pose: 'phone', face: 'sad', prop: 'phone' }), ['cut', 610, 550, 1.6], ['wait', .8] ] }
  };
  for (const k in seen) {
    const s = seen[k];
    scenes[k + '1'] = { set: s.set, beats: s.beats, next: 'look2' };
    scenes[k + '2'] = { set: s.set, beats: s.beats, next: 'rise' };
  }
  scenes.look2 = { beats: [
    ['cam', 600, 560, 1.2, 1.5], ['sfx', 'crack'], ['wait', 1], ['say', 'ton', 'เสียงอะไรบนเตียง...'] ],
    choice: { ask: 'มีบางอย่างขยับ ยังทันดูอีกอย่าง', time: 8, timeout: 'rise', options: Object.entries(seen).map(([k, s]) => ({ t: s.t, to: k + '2', if: f => !f[s.key] })) } };

  Object.assign(scenes, {
    rise: { beats: [
      ...roomWith({ x: 600, pose: 'stand', dir: -1, prop: 'phone', face: 'normal' }), ['light', 'ton', 520, .75], ['cut', 400, 560, 1.2], ['amb', { rain: .15, drone: .9, heart: .7 }], ['wait', .8],
      ['say', 'bed', 'มึงดูอะไรอยู่'], ['cam', 215, 590, 1.8, 1.2], ['sfx', 'crack'], ['wait', .7],
      ['put', 'bed', { x: 215, y: 700, pose: 'sit', face: 'none' }], ['vars', { blanket: 0 }], ['wait', 1.5], ['say', 'ton', 'แบงค์...?'],
      ['act', 'bed', { kind: 'ghost', face: 'smile', s: 1.12, look: 1 }], ['sfx', 'sting'], ['cut', 225, 545, 3], ['shake', 20], ['flash', .5], ['wait', 1.3],
      ['cut', 465, 560, 1.1], ['act', 'ton', { pose: 'scared', face: 'scared' }], ['act', 'bed', { pose: 'crawl', y: 700 }], ['sfx', 'crack'], ['go', 'bed', 400, 'crawl', 'crawl'], ['wait', 1.5]
    ], choice: { ask: 'มันกำลังคลานมา', time: 6, timeout: 'grabbed', options: [
      { t: 'วิ่งไปที่ประตู', to: 'run' }, { t: 'ถามว่ามันเป็นใคร', to: 'confront' }] } },

    run: { beats: [
      ['go', 'ton', 765, 'run', 'scared'], ['cam', 760, 560, 1.4, 5], ['go', 'bed', 560, 'crawl', 'lurk'], ['sfx', 'step'], ['wait', .8], ['sfx', 'bang'], ['shake', 8], ['wait', .8],
      ['say', 'door', 'ต้น ฟังกูนะ'], ['say', 'door', 'เปิดเถอะ กูมารับมึง'], ['act', 'ton', { dir: -1 }], ['cam', 640, 550, 1.2, 2], ['sfx', 'whisper'], ['say', 'ghost', 'ถ้าเปิด มันจะเอามึงไป'], ['wait', .3] ], next: after },
    confront: { set: { clue: 1 }, beats: [
      ['act', 'bed', { pose: 'lurk', x: 420 }], ['say', 'ton', 'มึง... ไม่ใช่แบงค์ มึงเป็นใคร'], ['sfx', 'whisper'], ['cam', 495, 540, 1.5, 1.2], ['wait', .8],
      ['say', 'ghost', 'กูคือคนที่อยู่กับมึง'], ['say', 'ghost', 'ตั้งแต่คืนที่มึงล้มลงไป'], ['act', 'ton', { face: 'sad', pose: 'stand' }], ['cam', 600, 540, 1.7, 1.5], ['say', 'ton', 'คืนไหน...'],
      ['sfx', 'bang'], ['shake', 8], ['go', 'ton', 750, 'run', 'scared'], ['go', 'bed', 560, 'crawl', 'lurk'], ['cam', 660, 550, 1.2, 3], ['wait', 1.3] ], next: after },
    grabbed: { beats: [
      ['go', 'bed', 505, 'crawl', 'grab'], ['cam', 550, 540, 1.7, 2], ['wait', 1.3], ['sfx', 'sting'], ['shake', 16], ['act', 'ton', { face: 'scared' }], ['wait', .8], ['say', 'ghost', 'อยู่ด้วยกันนะ'], ['say', 'ghost', 'มึงไม่ต้องไปไหนแล้ว'],
      ['sfx', 'bang'], ['shake', 10], ['act', 'bed', { pose: 'lurk' }], ['go', 'ton', 750, 'run', 'scared'], ['cam', 660, 550, 1.2, 3], ['wait', 1.2] ], next: after },

    memory: { beats: [
      ['act', 'ton', { pose: 'clutch', face: 'shut' }], ['amb', { rain: 0, heart: 0, drone: .5 }], ['cam', 755, 540, 2.2, 2], ['say', 'ton', 'เดี๋ยว... กูจำได้แล้ว'], ['flash', 1], ['sfx', 'drop'],
      ['set', 'breaker', {}], ['put', 'ton', { x: 236, pose: 'stand', prop: 'phone' }], ['cut', 270, 560, 1.15], ['amb', { rain: .8 }], ['wait', .8],
      ['say', 'ton', 'คืนนั้นไฟดับ น้ำท่วมพื้น'], ['act', 'ton', { prop: null, pose: 'reach' }], ['cam', 320, 530, 1.7, 1], ['say', 'ton', 'กูลงไปสับคัตเอาต์เอง'], ['wait', .4],
      ['vars', { spark: true }], ['sfx', 'zap'], ['flash', .9], ['shake', 26], ['act', 'ton', { face: 'scared', pose: 'scared' }], ['wait', .5], ['vars', { spark: false }], ['act', 'ton', { pose: 'fallen', face: 'shut' }], ['amb', { rain: .1, drone: .15 }], ['cam', 250, 640, 1.4, 1], ['wait', 2],
      ['say', 'ton', 'กูไม่เคยได้กลับขึ้นห้องเลย'], ['set', 'night', { clock: 1 }], ['cut', 270, 440, 1.2], ['say', 'narr', 'ตีสองสิบสาม มาร้อยคืนแล้ว'],
      ['set', 'room', {}], ['put', 'ghost', { x: 540, pose: 'lurk', face: 'smile', s: 1.12 }], ['put', 'ton', { x: 750, pose: 'stand', face: 'sad' }], ['light', 'ton', 480, .7], ['cut', 690, 550, 1.25], ['wait', .5],
      ['say', 'ghost', 'ข้างนอกไม่มีที่ให้มึงแล้ว'], ['say', 'door', 'ต้น... กูอยู่ตรงนี้นะ'] ],
      choice: { ask: 'ตอนนี้รู้แล้วว่าใครเป็นผี', options: [{ t: 'เปิดประตู', to: 'rest' }, { t: 'อยู่ในห้องต่อ', to: 'stay' }] } },
    lastchance: { beats: [
      ['say', 'ton', 'ไม่รู้แล้วว่าใครพูดจริง'], ['sfx', 'bang'], ['shake', 8], ['wait', .7] ],
      choice: { ask: 'มันใกล้เข้ามาแล้ว', time: 7, timeout: 'timeoutgate', options: [{ t: 'เปิดประตูหนี', to: 'carry' }, { t: 'ล็อกประตูไว้', to: 'stay' }] } },
    timeoutgate: { beats: [], next: f => f.silent >= 2 ? 'watch' : 'stay' },

    rest: { beats: [
      ['go', 'ton', 772, 'walk', 'reach'], ['cam', 810, 550, 1.4, 1.5], ['wait', .8], ['sfx', 'creak'], ['vars', { warm: 1, door: 1 }], ['amb', { rain: 0, drone: 0, heart: 0 }], ['light', null], ['act', 'ghost', { alpha: 0, pose: 'crawl' }], ['sfx', 'bell'], ['wait', 2.2],
      ['set', 'corridor', { warm: 1, tray: 1, door: 1 }], ['put', 'bank', { x: 330, dir: -1, pose: 'hold', prop: 'incense', face: 'sad', look: 1 }], ['put', 'ton', { x: 130, pose: 'stand', face: 'normal', alpha: .75 }], ['cut', 235, 560, 1.4], ['wait', 1],
      ['say', 'bank', 'ครบร้อยวันแล้วนะมึง'], ['say', 'bank', 'กูมารับไปทำบุญ ไม่ต้องอยู่ห้องนี้แล้ว'], ['act', 'ton', { face: 'sad' }], ['say', 'ton', 'กูนึกว่ามึงเป็นผี'], ['say', 'ton', 'ที่แท้กูเองนี่หว่า'], ['act', 'ton', { face: 'soft' }], ['wait', .9],
      ['say', 'ton', 'ข้าวไข่เจียวมึงเค็มทุกคืนเลย'], ['sfx', 'bell'], ['cam', 420, 540, 1.1, .8], ['go', 'ton', 580, 'walk', 'wave'], ['wait', 2], ['act', 'bank', { dir: 1 }], ['wait', 3.2], ['act', 'ton', { dir: -1, face: 'soft' }], ['wait', 1.2],
      ['act', 'ton', { alpha: 0 }], ['act', 'bank', { face: 'soft' }], ['say', 'bank', 'ไปดีๆ นะ'], ['wait', 1.6] ], ending: 'rest' },

    stay: { beats: [
      ['set', 'room', {}], ['put', 'ghost', { x: 560, pose: 'lurk', face: 'none', s: 1.12 }], ['put', 'ton', { x: 740, pose: 'stand', face: 'sad' }], ['light', 'ton', 480, .7], ['cut', 690, 555, 1.25],
      ['amb', { heart: 0, drone: .5, rain: .4 }], ['act', 'ton', { dir: 1 }], ['say', 'ton', 'กลับไปเถอะ'], ['wait', .7], ['say', 'door', '...พรุ่งนี้กูมาใหม่นะ'], ['sfx', 'step'], ['wait', 1.8],
      ['set', 'night', { clock: 1 }], ['cut', 270, 440, 1.2], ['cam', 270, 420, 1.6, .6], ['wait', 1.6],
      ['set', 'room', {}], ['put', 'ton', { x: 455, pose: 'sit', face: 'normal' }], ['put', 'ghost', { x: 548, dir: -1, pose: 'sit', face: 'none', s: 1.1 }], ['light', 'ton', 420, .75], ['cut', 500, 575, 1.5], ['wait', 1.2],
      ['say', 'ton', 'ไฟดับอีกแล้ว...'], ['say', 'ton', 'แบงค์ มึงหลับยัง'], ['cam', 530, 550, 2.1, .9], ['wait', 1.2], ['act', 'ghost', { face: 'smile', look: 0 }], ['sfx', 'whisper'], ['say', 'ghost', '...อือ'], ['sfx', 'knock'], ['wait', 1.4], ['say', 'narr', 'คืนที่หนึ่งร้อยเอ็ด'] ], ending: 'stay' },

    carry: { beats: [
      ['go', 'ton', 800, 'run', 'reach'], ['cam', 820, 550, 1.4, 4], ['wait', .4], ['sfx', 'creak'], ['vars', { door: 1 }], ['wait', 1.2],
      ['set', 'corridor', { tray: 1, door: 1 }], ['put', 'bank', { x: 330, dir: -1, pose: 'hold', prop: 'incense', face: 'normal' }], ['put', 'ton', { x: 130, face: 'scared' }], ['cut', 280, 560, 1.3], ['amb', { rain: .2, drone: .5, heart: .6 }],
      ['cam', 470, 555, 1.25, 3], ['walk', 'ton', 560, 'run', 'stand'], ['say', 'ton', 'เฮ้ย... กูวิ่งทะลุตัวมัน?'], ['act', 'bank', { face: 'sad' }], ['act', 'ton', { dir: -1, face: 'normal' }], ['cam', 270, 560, 1.3, 2], ['say', 'bank', 'ต้น มึงออกมาแล้วเหรอ'],
      ['put', 'ghost', { x: 130, pose: 'lurk', face: 'smile', s: 1.12, alpha: 0 }], ['act', 'ghost', { a: 0, alpha: 1 }], ['sfx', 'crack'], ['wait', 1.6], ['cam', 345, 550, 1, 2], ['act', 'ton', { face: 'scared', pose: 'reach' }], ['say', 'ton', 'แบงค์! ข้างหลังมึง!'],
      ['say', 'bank', 'หนาวจังวะ'], ['sfx', 'sting'], ['put', 'ghost', { x: 352, dir: -1, y: 660, pose: 'ride', face: 'smile', s: 1.05 }], ['cut', 335, 530, 1.9], ['shake', 14], ['act', 'bank', { pose: 'slump', face: 'shut' }], ['wait', 1.8],
      ['cam', 250, 550, 1.15, 1], ['go', 'bank', -150, 'walk'], ['go', 'ghost', -128, 'walk', 'ride'], ['sfx', 'step'], ['wait', .1], ['wait', 2.6], ['cut', 560, 530, 1.7], ['act', 'ton', { face: 'sad', pose: 'slump' }], ['say', 'ton', 'มันไม่ได้ขังกูไว้'], ['say', 'ton', 'มันรอให้กูเปิดประตูให้'], ['wait', .8] ], ending: 'carry' },

    watch: { beats: [
      ['amb', { rain: 0, drone: 0, heart: 0 }], ['set', 'room', {}], ['put', 'ton', { x: 700, pose: 'slump', face: 'shut', look: .8 }], ['light', 'ton', 380, .85], ['cut', 700, 560, 1.2], ['wait', 1.8],
      ['say', 'narr', 'ทุกเสียงเงียบไปพร้อมกัน'], ['wait', .8], ['act', 'ton', { pose: 'stand', face: 'normal' }], ['say', 'ton', 'กูรออยู่นะ'], ['wait', .7], ['act', 'ton', { look: 0 }], ['sfx', 'drop'], ['cam', 700, 540, 1.7, .8], ['wait', 1.6],
      ['say', 'ton', 'รอให้มึงเลือกให้กูไง'], ['cam', 703, 505, 3.2, .7], ['wait', .8], ['say', 'ton', 'มึงดูกูอยู่ตั้งแต่ตีสองสิบสาม'], ['act', 'ton', { face: 'stare' }], ['amb', { heart: .8, drone: .5 }], ['say', 'ton', 'ทำไมเงียบไปล่ะ'], ['wait', .5], ['cam', 703, 506, 5, 1.1],
      ['say', 'ton', 'หรือข้างหลังมึง...'], ['say', 'ton', '...ก็มีคนเคาะอยู่เหมือนกัน'], ['black', 1], ['amb', { heart: 0, drone: 0 }], ['wait', 2], ['sfx', 'knock'], ['wait', 1.8] ], ending: 'watch' }
  });
  for (const k in scenes) scenes[k].id = k;

  return {
    id: 'ya-perd-pratu', genre: 'สยองขวัญหักมุม', title: 'อย่าเปิดประตู', blurb: 'ไฟดับตอนตีสองสิบสาม เพื่อนมาเคาะห้อง ทั้งที่มันนอนอยู่บนเตียงข้างๆ นายจะเชื่อใคร',
    note: 'เล่นรอบละราว 3 นาที มีภาพกะพริบและเสียงดังฉับพลัน',
    cast: {
      narr: { name: '' }, ton: { name: 'ต้น', col: '#ece7d8', voice: 230 }, door: { name: 'เสียงหน้าประตู', col: '#f0b48c', voice: 165, fx: 'door' }, bank: { name: 'แบงค์', col: '#f0b48c', voice: 165 },
      bed: { name: 'แบงค์บนเตียง', col: '#9fc2c4', voice: 118 }, ghost: { name: '?', col: '#ff7a68', voice: 72, fx: 'ghost', rate: .95 }, both: { name: 'สองเสียงพร้อมกัน', col: '#ff7a68', voice: 95, fx: 'both' }
    },
    cover: [['set', 'room', { door: .62 }], ['put', 'ghost', { x: 882, dir: -1, pose: 'lurk', face: 'smile', s: 1.14, clip: 'door' }], ['put', 'ton', { x: 742, dir: 1, pose: 'scared', face: 'scared', prop: 'phone' }], ['light', 'ton', 400, .72], ['cut', 792, 560, 1.55]],
    start: 'intro', scenes,
    endings: {
      rest: { name: 'ครบร้อยวัน', line: 'คนที่น่ากลัวที่สุดในคืนนั้น คือเพื่อนที่ไม่เคยเลิกมาหา', hint: 'หาความจริงเรื่องตัวเองให้เจอก่อน แล้วค่อยเปิด' },
      stay: { name: 'เพื่อนร่วมห้อง', line: 'พรุ่งนี้ไฟก็จะดับอีก ตอนตีสองสิบสามเหมือนเดิม', hint: 'บางคนเลือกจะไม่เปิดประตูเลย' },
      carry: { name: 'ขี่หลัง', line: 'แบงค์กลับบ้านคืนนั้น โดยไม่รู้ว่าไม่ได้กลับคนเดียว', hint: 'เชื่อเสียงบนเตียง ดูแต่ข้างนอก แล้ววิ่งหนีโดยไม่ถามอะไร' },
      watch: { name: 'คนที่ดูอยู่', line: 'ต้นรู้มาตลอดว่ามีใครบางคนคอยเลือกให้', hint: 'ถ้าไม่เลือกอะไรเลยล่ะ' }
    }
  };
})());
