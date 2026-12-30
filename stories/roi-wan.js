/* เรื่อง: ร้อยวันหอท้ายซอย (วันที่ 1-10)
   ความจริง: คนที่โดนกัดคือป้าศรี เจ้าของหอ ซ่อนลุงชัย (ผัวที่กลายเป็นซอมบี้) ไว้ห้อง 401 แล้วโดนกัดตอนเอาข้าวไปให้
   แผลพี่โตเป็นแค่แผลเศษกระจก  ห้อง 413 คือห้องของต้นจากเรื่อง "อย่าเปิดประตู" เสียงเคาะตอนตีสองสิบสามเตือนคนในหอ
   ค่าที่จำ: food/hp/trust = แถบบนจอ, toIn = พี่โตอยู่ในหอ, lie = นิวแอบเก็บของกิน, know413 = รู้ว่าต้นโดนไฟดูด,
   kid = รับข้าวหอมมา, right = จับได้ถูกคน, hungry = วันนี้ไม่มีอะไรกิน, beamGone = เสียบีม */
(window.STORIES = window.STORIES || []).push((() => {
  const N = { night: 1 }, on = (k, a, b) => ['if', f => f[k] > 0, a, b || []];
  const day = (n, sub) => [['black', 1], ['wait', .7], ['set', 'black', { title: 'วันที่ ' + n, sub }], ['cut', 270, 450, 1], ['amb', { drone: .2, heart: 0, rain: 0 }], ['black', 0], ['wait', 2], ['black', 1], ['wait', .7]];
  const scene = (set, vars, cam, ...rest) => [['set', set, vars], ['cut', ...cam], ...rest, ['black', 0], ['wait', .6]];
  // กินวันละ 1 ถ้ามีเด็กด้วยกินเพิ่ม ถ้าหมดจะเสียแรงแทน
  const eat = f => { const hungry = -(f.hungry || 0), need = 1 + (f.kid || 0); return f.food >= need ? { food: -need, hungry } : { food: -need, hp: -1, hungry: hungry + 1 }; };
  const meal = on('hungry', [['say', 'narr', 'วันนี้ของกินไม่พอ ท้องร้องทั้งคืน']]);
  const too = (x, dir = -1, o = {}) => on('toIn', [['put', 'too', { x, dir, ...o }]]);
  const beam = (x, dir = -1, o = {}) => ['if', f => !f.beamGone, [['put', 'beam', { x, dir, ...o }]], []];

  const scenes = {
    // ---------- วันที่ 1
    d1: { chapter: 'วันที่ 1', beats: [
      ...day(1, 'หอพักท้ายซอย'),
      ...scene('soi', { ...N }, [250, 520, 1], ['put', 'niw', { x: 420, dir: -1, prop: 'bag' }]),
      ['go', 'niw', 180], ['say', 'narr', 'ออร์เดอร์สุดท้ายของวัน ไม่มีใครลงมารับ'], ['say', 'niw', 'พี่ครับ อาหารมาส่งแล้วครับ'],
      ['wait', .8], ['put', 'zom', { x: 640, dir: -1, pose: 'zom', face: 'stare' }], ['cam', 440, 540, 1.2, 1.5], ['sfx', 'groan'], ['amb', { drone: .6, heart: .4 }], ['wait', 1.2],
      ['act', 'niw', { dir: 1, pose: 'stand' }], ['say', 'niw', 'พี่... เป็นอะไรหรือเปล่าครับ'], ['go', 'zom', 440, 'creep', 'zom'], ['wait', 1.2],
      ['put', 'zomb', { x: 760, dir: -1, pose: 'zom', face: 'stare' }], ['go', 'zomb', 540, 'creep', 'zom'], ['sfx', 'sting'], ['act', 'niw', { pose: 'scared', face: 'scared' }], ['say', 'niw', 'ไม่ใช่ละ ไม่ใช่แล้ว!'],
      ['go', 'niw', -140, 'run'], ['cam', 60, 540, 1.1, 3], ['sfx', 'step'], ['wait', 1.4], ['black', 1], ['wait', .6]
    ], next: 'd1gate' },
    d1gate: { beats: [
      ...scene('lobby', { ...N, gate: .7, horde: 0 }, [330, 540, 1.05], ['put', 'sri', { x: 520, dir: -1 }], ['put', 'niw', { x: 420, dir: 1, face: 'scared', prop: 'bag' }]),
      ['say', 'sri', 'เร็วลูก! ป้าจะปิดประตูแล้ว'], ['vars', { gate: 0 }], ['sfx', 'rattle'], ['wait', .9], ['say', 'niw', 'ป้า ข้างนอกมันกัดกันจริงๆ นะ'], ['say', 'sri', 'ป้าเห็นในข่าวแล้ว อย่าให้ใครเข้ามา'],
      ['put', 'too', { x: 150, y: 680, dir: 1, face: 'scared' }], ['walk', 'too', 290, 'run', 'grab'], ['sfx', 'rattle'], ['vars', { knock: 1 }], ['shake', 8], ['cam', 330, 560, 1.4, 4],
      ['say', 'too', 'เปิดที! ผมโต อยู่ห้อง 408!'], ['act', 'niw', { dir: -1 }], ['say', 'sri', 'แขนมันเลือดออก... โดนกัดมาแน่'], ['say', 'too', 'กระจกบาดเฉยๆ! มันตามมาแล้ว!'], ['vars', { horde: 1 }], ['sfx', 'groan'], ['amb', { heart: .8, drone: .7 }]
    ], choice: { ask: 'เปิดประตูให้พี่โตไหม?', time: 10, timeout: 'd1shut', options: [{ t: 'เปิดให้เขาเข้ามา', to: 'd1open' }, { t: 'ไม่เปิด', to: 'd1shut' }] } },
    d1open: { set: { toIn: 1, trust: 1 }, beats: [
      ['act', 'niw', { pose: 'reach' }], ['go', 'sri', 640], ['cam', 420, 550, 1.15, 2], ['vars', { gate: .6 }], ['sfx', 'rattle'], ['wait', .7], ['put', 'too', { x: 290, y: 700, dir: 1, face: 'scared' }], ['go', 'too', 530, 'run'], ['wait', .5], ['vars', { gate: 0 }], ['sfx', 'bang'], ['shake', 10], ['wait', .8],
      ['act', 'too', { dir: -1, pose: 'slump', face: 'normal' }], ['act', 'niw', { dir: 1, pose: 'stand' }], ['act', 'sri', { dir: -1 }], ['say', 'too', 'ขอบใจมากน้อง พี่ติดหนี้ชีวิต'], ['say', 'sri', 'ถ้ามันแปลงร่าง ป้าโทษเธอนะ'], ['wait', .5]
    ], next: 'd1end' },
    d1shut: { beats: [
      ['act', 'niw', { pose: 'slump', face: 'sad' }], ['say', 'niw', 'ขอโทษนะพี่...'], ['say', 'too', 'ไอ้น้อง... จำหน้ากูไว้ด้วย'], ['go', 'too', -200, 'run'], ['wait', 1], ['sfx', 'groan'], ['vars', { horde: 1 }],
      ['say', 'narr', 'เสียงเขาวิ่งหายไปทางท้ายซอย'], ['wait', .4]
    ], next: 'd1end' },
    d1end: { beats: [
      ['black', 1], ['wait', .8], ...scene('nest', { ...N, food: 4 }, [300, 540, 1.1], ['put', 'niw', { x: 330, dir: -1, prop: 'phone', pose: 'phone' }]), ['amb', { drone: .3, heart: .1 }],
      ['say', 'narr', 'ข้อความสุดท้ายจากแม่ ก่อนเน็ตจะหาย'], ['say', 'mom', 'อยู่ในห้องนะลูก แม่จะรอ'], ['act', 'niw', { prop: null, pose: 'stand', face: 'sad' }], ['say', 'niw', 'ร้อยวันก็จะรอ แม่ก็ต้องรอนะ'],
      ['say', 'narr', 'ในกล่องส่งอาหาร เหลือข้าวอยู่สี่มื้อ']
    ], next: 'd2' },

    // ---------- วันที่ 2
    d2: { chapter: 'วันที่ 2', set: eat, beats: [
      ...day(2, 'คนที่เหลืออยู่'),
      ...scene('hall', {}, [300, 540, .95], ['put', 'niw', { x: 130, dir: 1 }], ['put', 'sri', { x: 260, dir: 1 }], ['put', 'may', { x: 380, dir: -1 }], ['put', 'beam', { x: 480, dir: -1 }], too(570)),
      ['say', 'sri', 'ทั้งหอเหลือกันอยู่เท่านี้แหละ'], ['say', 'may', 'เมย์ค่ะ ห้อง 409 เรียนพยาบาลปีสุดท้าย'], ['say', 'beam', 'บีมครับ... เน็ตจะกลับมาเมื่อไหร่'],
      on('toIn', [['say', 'too', 'โตครับ ช่างยนต์ แขนนี่กระจกบาด']]), ['say', 'sri', 'ห้อง 401 ห้ามเปิดนะ พื้นมันทรุด'], ['cam', 380, 540, 1.3, 1.5],
      ['say', 'may', 'เอาของกินมารวมกันดีไหมคะ'], ['act', 'niw', { face: 'scared' }], ['cam', 150, 540, 1.6, 2], ['say', 'narr', 'ผมมีข้าวซ่อนอยู่ในกล่อง ไม่มีใครรู้']
    ], choice: { ask: 'จะบอกเรื่องของกินไหม?', options: [{ t: 'เอาออกมารวมกัน', to: 'd2share' }, { t: 'แอบเก็บไว้เอง', to: 'd2lie' }] } },
    d2share: { set: { food: 2, trust: 1 }, beats: [
      ['act', 'niw', { prop: 'bag', face: 'soft' }], ['cam', 300, 540, 1.05, 2], ['say', 'niw', 'ผมมีข้าวกล่องครับ แบ่งกัน'], ['act', 'beam', { pose: 'cheer', face: 'soft' }], ['say', 'beam', 'พี่คือพระเจ้า'], ['say', 'may', 'รวมกันแล้วอยู่ได้อีกหลายวันเลย'], ['wait', .4]
    ], next: 'd3' },
    d2lie: { set: { food: 3, lie: 1 }, beats: [
      ['cam', 300, 540, 1.05, 2], ['say', 'niw', 'ผม... ไม่มีอะไรเลยครับ'], ['act', 'may', { face: 'sad' }], ['say', 'may', 'ไม่เป็นไรค่ะ เดี๋ยวแบ่งให้'], ['cam', 150, 540, 1.7, 1.5], ['say', 'narr', 'เธอยิ้มให้ ผมมองหน้าเธอไม่ติด'], ['wait', .4]
    ], next: 'd3' },

    // ---------- วันที่ 3
    d3: { chapter: 'วันที่ 3', set: eat, beats: [
      ...day(3, 'ตีสองสิบสาม'),
      ...scene('nest', { ...N, dark: 1, food: 2 }, [90, 580, 1.4], ['put', 'niw', { x: 130, y: 646, pose: 'lie', face: 'shut', dir: 1 }]), ['wait', .5],
      ['sfx', 'knock'], ['wait', 1.2], ['act', 'niw', { face: 'scared' }], ['sfx', 'knock'], ['wait', 1], ['say', 'niw', 'ใครเคาะวะ ตีสองเนี่ย'], ['black', 1], ['wait', .7],
      ...scene('hall', { ...N, tray: 1 }, [300, 540, 1.1], ['put', 'niw', { x: 250, dir: 1, face: 'scared' }], ['put', 'beam', { x: 130, dir: 1, face: 'scared' }]), ['amb', { drone: .6, heart: .4 }],
      ['say', 'beam', 'พี่ก็ได้ยินใช่ไหม'], ['cam', 470, 540, 1.4, 1.2], ['sfx', 'knock'], ['wait', 1.1], ['say', 'beam', 'ห้อง 413 ไม่มีคนอยู่มาเป็นปีแล้วนะ']
    ], choice: { ask: 'เสียงเคาะมาจากข้างในห้อง 413', options: [{ t: 'เดินไปดูใกล้ๆ', to: 'd3look' }, { t: 'กลับห้อง ล็อกประตู', to: 'd3leave' }] } },
    d3look: { set: { food: 1, know413: 1 }, beats: [
      ['walk', 'niw', 420], ['act', 'niw', { pose: 'peep' }], ['cam', 460, 570, 1.7, 2], ['say', 'narr', 'หน้าห้องมีถาดข้าว กับมาม่ากล่องหนึ่ง'], ['say', 'beam', 'พี่แบงค์เอามาวางให้เพื่อนที่ตายทุกคืน'], ['say', 'niw', 'เพื่อนเขาเป็นอะไรตาย'], ['say', 'beam', 'ลงไปสับไฟตอนน้ำท่วม แล้วโดนดูด'],
      ['wait', .8], ['sfx', 'knock'], ['act', 'niw', { pose: 'scared' }], ['wait', .6], ['say', 'c413', 'อย่า... เปิด...'], ['wait', .5], ['say', 'niw', 'ขอยืมมาม่านะครับพี่ แล้วจะคืนให้']
    ], next: 'd4' },
    d3leave: { set: { sawSri: 1 }, beats: [
      ['walk', 'niw', 170], ['say', 'niw', 'ไม่ยุ่ง ไม่เกี่ยว ไม่รู้จัก'], ['black', 1], ['wait', .6],
      ...scene('hall', { ...N, base: 400, locked: 1 }, [300, 550, 1.2], ['put', 'sri', { x: 90, dir: 1, prop: 'bag' }]), ['walk', 'sri', 215], ['act', 'sri', { pose: 'reach' }], ['say', 'narr', 'ก่อนปิดประตู ผมเห็นป้าศรีถือถุงข้าว'], ['say', 'sri', 'กินซะนะ... ใจเย็นๆ นะ'], ['say', 'narr', 'หน้าห้อง 401 ที่บอกว่าพื้นทรุด'], ['wait', .4]
    ], next: 'd4' },

    // ---------- วันที่ 4
    d4: { chapter: 'วันที่ 4', set: eat, beats: [
      ...day(4, 'ร้านปากซอย'),
      ...scene('lobby', { horde: 0, chain: 1 }, [330, 540, 1.05], ['put', 'niw', { x: 250, dir: 1 }], ['put', 'may', { x: 400, dir: -1 }], ['put', 'beam', { x: 520, dir: -1 }]),
      ['say', 'may', 'ของกินเหลือน้อยแล้วค่ะ'], ['say', 'beam', 'ร้านปากซอยยังมีของ ผมเห็นจากระเบียง'], ['say', 'niw', 'ผมไปเอง ผมรู้ทางลัด'], ['say', 'may', 'ไปคนเดียวไม่ไหวหรอก']
    ], choice: { ask: 'จะไปกับใคร?', options: [{ t: 'เมย์ รู้เรื่องยา', to: 'd4go', set: { withMay: 1, trust: 1 } }, { t: 'บีม วิ่งเร็ว', to: 'd4go', set: { withBeam: 1 } }, { t: 'ไปคนเดียว เงียบกว่า', to: 'd4go', set: { solo: 1 } }] } },
    d4go: { beats: [
      ['black', 1], ['wait', .6], ...scene('soi', { fire: 1, horde: 1 }, [330, 540, 1], ['put', 'niw', { x: 40, dir: 1 }], on('withMay', [['put', 'may', { x: -30, dir: 1 }]]), on('withBeam', [['put', 'beam', { x: -30, dir: 1 }]])), ['amb', { drone: .5, heart: .5 }],
      ['go', 'niw', 520, 'creep'], on('withMay', [['go', 'may', 440, 'creep']]), on('withBeam', [['go', 'beam', 440, 'creep']]), ['cam', 480, 540, 1.1, .5], ['say', 'narr', 'พวกมันหันตามเสียง ไม่ได้หันตามแสง'], ['wait', 1], ['black', 1], ['wait', .6],
      ...scene('mart', {}, [200, 540, 1], ['put', 'niw', { x: 190, dir: 1 }], on('withMay', [['put', 'may', { x: 90, dir: 1 }]]), on('withBeam', [['put', 'beam', { x: 90, dir: 1 }]])),
      ['say', 'niw', 'เหลือเยอะกว่าที่คิดแฮะ'], on('withMay', [['say', 'may', 'ชั้นนั้นมียา ขอหยิบก่อนนะ']]), on('withBeam', [['say', 'beam', 'พี่ ของหวานฟรี! ทั้งชั้นเลย!']]), on('solo', [['say', 'niw', 'เงียบดี... เงียบไป']]),
      ['sfx', 'alarm'], ['vars', { alarm: 1 }], ['flash', .4], ['amb', { heart: 1 }], ['act', 'niw', { face: 'scared', pose: 'scared' }], ['wait', .5], ['put', 'zom', { x: 620, dir: -1, pose: 'zom', face: 'stare' }], ['go', 'zom', 430, 'creep', 'zom'], ['cam', 330, 540, 1, 2]
    ], choice: { ask: 'สัญญาณกันขโมยดัง! พวกมันกำลังมา', time: 9, timeout: 'd4freeze', options: [{ t: 'กวาดของกินให้เต็มถุง', to: 'd4food' }, { t: 'หยิบยากับน้ำแล้ววิ่ง', to: 'd4med' }] } },
    d4food: { set: f => ({ food: 4, hp: f.withBeam ? 0 : -1 }), beats: [
      ['act', 'niw', { prop: 'bag', pose: 'reach', dir: 1 }], ['vars', { empty: 1 }], ['wait', .8], ['put', 'zomb', { x: -100, dir: 1, pose: 'zom', face: 'stare' }], ['go', 'zomb', 60, 'creep', 'zom'], ['sfx', 'groan'],
      on('withBeam', [['say', 'beam', 'ทางนี้พี่! ประตูหลัง!'], ['say', 'narr', 'บีมวิ่งเร็วจริง เรารอดมาแบบเฉียดฉิว']], [['sfx', 'crack'], ['flash', .6], ['shake', 14], ['say', 'niw', 'โอ๊ย!'], ['say', 'narr', 'ผมกระแทกชั้นวาง แต่ถุงยังอยู่ครบ']]), ['black', 1], ['wait', .4]
    ], next: 'd5' },
    d4med: { set: f => ({ food: 2, hp: f.withMay ? 2 : 1 }), beats: [
      ['act', 'niw', { prop: 'bag', pose: 'reach', dir: -1 }], ['wait', .7], on('withMay', [['say', 'may', 'ได้ยาแก้อักเสบมาด้วย! ไป!']], [['say', 'niw', 'แค่นี้พอ ไปก่อน!']]), ['go', 'niw', -300, 'run'], ['cam', 60, 540, 1, 2], ['sfx', 'step'], ['wait', 1.2], ['say', 'narr', 'ของกินน้อยหน่อย แต่ได้นอนหลับเต็มตา'], ['black', 1], ['wait', .4]
    ], next: 'd5' },
    d4freeze: { set: { hp: -1 }, beats: [
      ['act', 'niw', { pose: 'clutch', face: 'scared' }], ['go', 'zom', 260, 'creep', 'grab'], ['wait', 1.2], ['sfx', 'sting'], ['shake', 14], ['flash', .5], ['say', 'niw', 'ปล่อยนะ!'], on('withMay', [['go', 'may', -380, 'run']]), on('withBeam', [['go', 'beam', -380, 'run']]), ['go', 'niw', -300, 'run'], ['wait', 1], ['say', 'narr', 'ผมหนีออกมาได้ มือเปล่า'], ['black', 1], ['wait', .4]
    ], next: 'd5' },

    // ---------- วันที่ 5
    d5: { chapter: 'วันที่ 5', set: eat, beats: [
      ...day(5, 'ผ้าพันแผล'),
      ...scene('hall', { blood: 1 }, [300, 540, 1], ['put', 'niw', { x: 130, dir: 1 }], ['put', 'may', { x: 280, dir: -1 }], ['put', 'beam', { x: 390, dir: -1, face: 'scared' }], ['put', 'sri', { x: 500, dir: -1 }], too(600, -1)),
      ['cam', 215, 590, 1.6, 1.4], ['say', 'may', 'มีคนทิ้งผ้าพันแผลไว้ในถังขยะ'], ['say', 'may', 'มันไม่ใช่แผลมีดบาดค่ะ มันเป็นรอยฟัน'], ['sfx', 'drop'], ['amb', { drone: .7, heart: .4 }], ['cam', 380, 540, 1.05, 1.5], ['say', 'beam', 'แปลว่ามีคนในนี้... โดนกัดแล้ว'],
      on('toIn', [['say', 'sri', 'ก็โตไง! แขนมันพันผ้ามาตั้งแต่วันแรก'], ['act', 'too', { face: 'scared' }], ['say', 'too', 'กระจกบาดโว้ย! ป้าก็พูดไป']], [['say', 'sri', 'ไม่ใช่ป้านะ ป้าอยู่แต่ในหอ'], ['say', 'narr', 'หน้าร้อนแท้ๆ แต่ป้าใส่แขนยาวทุกวัน']])
    ], choice: { ask: 'จะทำยังไงกับเรื่องนี้?', options: [{ t: 'ขอตรวจแขนทุกคนตรงนี้', to: 'd5all' }, { t: 'แอบคุยกับเมย์สองคน', to: 'd5may' }, { t: 'ทำเป็นไม่ได้ยิน', to: 'd5quiet' }] } },
    d5all: { set: { trust: -1, clue: 1 }, beats: [
      ['act', 'niw', { pose: 'point' }], ['say', 'niw', 'ถกแขนเสื้อขึ้นครับ ทุกคน'], ['say', 'beam', 'พี่เป็นตำรวจเหรอ'], ['act', 'sri', { pose: 'shrug' }], ['say', 'sri', 'ป้าไม่สบาย ขอตัวก่อนนะ'], ['go', 'sri', 900], ['wait', .8], ['say', 'narr', 'ทุกคนโกรธผม แต่มีคนเดียวที่เดินหนี'], ['black', 1], ['wait', .4]
    ], next: 'd6' },
    d5may: { set: { trust: 1, clue: 1 }, beats: [
      ['black', 1], ['wait', .6], ...scene('nest', { ...N, food: 3, candle: 1 }, [330, 550, 1.25], ['put', 'niw', { x: 260, dir: 1 }], ['put', 'may', { x: 400, dir: -1 }]),
      ['say', 'may', 'คนที่มาขอผ้าพันแผลจากเมย์...'], ['say', 'may', 'มีแค่ป้าศรีคนเดียวค่ะ'], ['act', 'niw', { face: 'scared' }], ['say', 'niw', 'แล้วทำไมไม่บอกทุกคน'], ['say', 'may', 'เพราะเมย์กลัวว่าเราจะทำอะไรป้า'], ['wait', .4]
    ], next: 'd6' },
    d5quiet: { beats: [
      ['act', 'niw', { pose: 'slump' }], ['say', 'niw', 'ผมไปนอนก่อนนะ'], ['go', 'niw', -300], ['wait', 1], ['say', 'narr', 'คืนนั้น ไม่มีใครในหอหลับลงสักคน'], ['black', 1], ['wait', .4]
    ], next: 'd6' },

    // ---------- วันที่ 6
    d6: { chapter: 'วันที่ 6', set: eat, beats: [
      ...day(6, 'ไฟดับ'),
      ...scene('hall', { ...N }, [300, 540, 1.05], ['put', 'niw', { x: 180, dir: 1 }], ['put', 'beam', { x: 320, dir: -1 }], ['put', 'may', { x: 440, dir: -1 }]), ['wait', .4], ['sfx', 'power'], ['vars', { dark: 1 }], ['act', 'beam', { face: 'scared' }], ['wait', .8],
      ['say', 'beam', 'ไฟ! ไฟไปไหน!'], ['say', 'may', 'ประตูเหล็กข้างล่างใช้ไฟล็อกนะคะ'], ['say', 'niw', 'คัตเอาต์อยู่ชั้นหนึ่ง น้ำท่วมอยู่ด้วย'],
      on('know413', [['cam', 440, 540, 1.4, 1.5], ['wait', .5], ['say', 'narr', 'ผมนึกถึงคนห้อง 413 ที่ลงไปสับไฟ']])
    ], choice: { ask: 'ใครจะลงไปสับคัตเอาต์?', time: 12, timeout: 'd6dark', options: [{ t: 'ใส่รองเท้ายาง แล้วค่อยลงไป', to: 'd6safe', if: f => f.know413 > 0 }, { t: 'ลงไปเดี๋ยวนี้เลย', to: 'd6shock' }, { t: 'อยู่กันมืดๆ รอเช้า', to: 'd6dark' }] } },
    d6safe: { set: { trust: 1 }, beats: [
      ['black', 1], ['wait', .5], ...scene('boxroom', {}, [330, 560, 1.15], ['put', 'niw', { x: 180, dir: 1 }]), ['walk', 'niw', 290], ['act', 'niw', { pose: 'reach' }], ['say', 'niw', 'ขอบคุณที่เตือนนะพี่'], ['sfx', 'ding'], ['flash', .4], ['wait', .5], ['say', 'narr', 'ไฟติด และผมยังมีชีวิตอยู่'], ['black', 1], ['wait', .4]
    ], next: 'd6talk' },
    d6shock: { set: { hp: -2, trust: 1 }, beats: [
      ['black', 1], ['wait', .5], ...scene('boxroom', {}, [330, 560, 1.15], ['put', 'niw', { x: 180, dir: 1 }]), ['go', 'niw', 290, 'run'], ['wait', .6], ['act', 'niw', { pose: 'reach' }], ['say', 'niw', 'แค่ยกคันโยกขึ้น...'], ['vars', { spark: 1 }], ['sfx', 'zap'], ['flash', 1], ['shake', 20], ['act', 'niw', { pose: 'fallen', face: 'shut' }], ['wait', 1.4],
      ['say', 'narr', 'ไฟติด แต่ผมลุกไม่ขึ้นไปครึ่งคืน'], ['black', 1], ['wait', .4]
    ], next: 'd6talk' },
    d6dark: { set: { trust: -1 }, beats: [
      ['cam', 300, 540, 1.3, 1], ['sfx', 'rattle'], ['wait', .8], ['say', 'may', 'มันเขย่าประตูข้างล่างแล้ว'], ['say', 'niw', 'อย่าส่งเสียง... เดี๋ยวก็เช้า'], ['say', 'narr', 'เราผลัดกันยันประตูจนฟ้าสาง'], ['black', 1], ['wait', .4]
    ], next: 'd6talk' },
    d6talk: { beats: [], next: f => f.lie > 0 ? 'd6found' : 'd7' },
    d6found: { beats: [
      ...scene('nest', { food: 3 }, [470, 560, 1.2], ['put', 'may', { x: 440, dir: 1, face: 'sad' }], ['put', 'niw', { x: 260, dir: 1 }]), ['say', 'may', 'นิว... นี่มันอะไร'], ['cam', 480, 580, 1.6, 1.5], ['say', 'narr', 'เธอเจอกล่องข้าวที่ผมซ่อนไว้'], ['act', 'niw', { face: 'scared' }], ['cam', 340, 550, 1.3, 2]
    ], choice: { ask: 'เมย์เจอของกินที่ซ่อนไว้', options: [{ t: 'สารภาพ แล้วขอโทษทุกคน', to: 'd6sorry' }, { t: 'โกหกว่าเพิ่งเจอ', to: 'd6more' }] } },
    d6sorry: { beats: [['act', 'niw', { pose: 'slump', face: 'sad' }], ['say', 'niw', 'ผมกลัว... ผมขอโทษครับ'], ['act', 'may', { dir: -1 }], ['say', 'may', 'ทุกคนก็กลัวค่ะ แต่อย่าทำอีกนะ'], ['wait', .4]], next: 'd7' },
    d6more: { set: { trust: -2 }, beats: [['act', 'niw', { pose: 'shrug' }], ['say', 'niw', 'เพิ่งเจอเมื่อกี้เองครับ จริงๆ'], ['act', 'may', { dir: -1, face: 'normal' }], ['say', 'may', 'บนกล่องมีชื่อร้านที่นิวส่งนะ'], ['go', 'may', 800], ['wait', 1], ['say', 'narr', 'หลังจากนั้น ไม่มีใครกินข้าวข้างผมอีก'], ['wait', .3]], next: 'd7' },

    // ---------- วันที่ 7
    d7: { chapter: 'วันที่ 7', set: eat, beats: [
      ...day(7, 'เด็กบนหลังคารถ'),
      ...scene('soi', { horde: 1 }, [250, 520, 1.05], ['put', 'kid', { x: 250, y: 604, dir: 1, s: .62, face: 'scared', pose: 'scared' }]), ['amb', { drone: .6, heart: .4 }], ['sfx', 'groan'], ['say', 'kid', 'มีใครอยู่ไหม! ช่วยหนูด้วย!'], ['cam', 250, 560, 1.7, 1], ['wait', 1], ['black', 1], ['wait', .5],
      ...scene('hall', {}, [300, 540, 1.1], ['put', 'niw', { x: 200, dir: 1 }], ['put', 'may', { x: 340, dir: -1, face: 'sad' }], ['put', 'sri', { x: 470, dir: -1 }]), ['say', 'may', 'เด็กคนนั้นอยู่บนรถมาทั้งคืนแล้ว'], ['say', 'sri', 'มีอีกปาก ข้าวก็หมดเร็วขึ้นนะ']
    ], choice: { ask: 'จะลงไปช่วยเด็กไหม?', time: 12, timeout: 'd7no', options: [{ t: 'ลงไปช่วย', to: 'd7yes' }, { t: 'เสี่ยงเกินไป ไม่ลง', to: 'd7no' }] } },
    d7yes: { set: { kid: 1, trust: 1, hp: -1, food: 2 }, beats: [
      ['black', 1], ['wait', .5], ...scene('soi', { horde: 1 }, [220, 550, 1.2], ['put', 'kid', { x: 250, y: 604, dir: -1, s: .62, face: 'scared' }], ['put', 'niw', { x: -40, dir: 1 }], ['put', 'zom', { x: 470, dir: -1, pose: 'zom', face: 'stare' }]),
      ['go', 'zom', 350, 'creep', 'zom'], ['walk', 'niw', 170, 'run', 'reach'], ['say', 'niw', 'โดดมาเลย พี่รับเอง!'], ['put', 'kid', { x: 150, y: 700, dir: -1, s: .62 }], ['sfx', 'whoosh'], ['wait', .5], ['go', 'kid', -260, 'run'], ['go', 'niw', -200, 'run'], ['sfx', 'groan'], ['shake', 8], ['wait', 1.3], ['black', 1], ['wait', .5],
      ...scene('nest', { ...N, food: 2, candle: 1 }, [330, 580, 1.4], ['put', 'kid', { x: 400, dir: -1, s: .62, face: 'soft' }], ['put', 'niw', { x: 280, dir: 1, pose: 'slump', face: 'soft' }]), ['say', 'kid', 'หนูชื่อข้าวหอมค่ะ หนูกินน้อยนะ'], ['say', 'kid', 'ในกระเป๋ามีขนมปังสองก้อน ให้พี่นะ'], ['say', 'niw', 'กินเยอะๆ เลย พี่เป็นคนส่งอาหาร'], ['wait', .4]
    ], next: 'd8' },
    d7no: { set: { trust: -1, left: 1 }, beats: [
      ['act', 'niw', { pose: 'slump', face: 'sad' }], ['say', 'niw', 'เราช่วยใครไม่ไหวแล้วครับ'], ['act', 'may', { dir: 1 }], ['wait', .6], ['say', 'narr', 'เที่ยงวันนั้น เสียงเรียกก็เงียบไป'], ['say', 'narr', 'บนหลังคารถเหลือรองเท้าข้างเดียว'], ['black', 1], ['wait', .5]
    ], next: 'd8' },

    // ---------- วันที่ 8
    d8: { chapter: 'วันที่ 8', set: eat, beats: [...day(8, 'คนที่กลับมา')], next: f => f.toIn > 0 ? 'd8in' : 'd8out' },
    d8out: { beats: [
      ...scene('lobby', { chain: 1, horde: 0 }, [330, 540, 1.1], ['put', 'niw', { x: 480, dir: -1 }], ['put', 'too', { x: 120, y: 680, dir: 1, prop: 'bag' }]), meal, ['walk', 'too', 290], ['sfx', 'rattle'], ['say', 'too', 'ไง จำหน้ากูได้ไหม'], ['act', 'niw', { face: 'scared' }], ['say', 'niw', 'พี่โต! พี่ยังไม่ตาย'], ['say', 'too', 'กูมีข้าวสารมาถุงนึง'], ['say', 'too', 'รอบนี้จะเปิดให้กูไหม']
    ], choice: { ask: 'คนที่คุณเคยปิดประตูใส่ กลับมาแล้ว', options: [{ t: 'เปิดประตู และขอโทษ', to: 'd8open' }, { t: 'ยังไม่ไว้ใจ ไม่เปิด', to: 'd8shut' }] } },
    d8open: { set: { toIn: 1, food: 2, trust: 1 }, beats: [
      ['walk', 'niw', 400, 'walk', 'reach'], ['vars', { gate: .7, chain: 0 }], ['sfx', 'rattle'], ['wait', .8], ['put', 'too', { x: 290, y: 700, dir: 1, prop: 'bag' }], ['say', 'niw', 'วันนั้นผมขอโทษนะพี่'], ['act', 'too', { face: 'soft' }], ['say', 'too', 'กูก็คงไม่เปิดเหมือนกันแหละ'], ['vars', { gate: 0 }], ['sfx', 'rattle'], ['wait', .6]
    ], next: 'd9' },
    d8shut: { set: { food: 1, trust: -1 }, beats: [
      ['act', 'niw', { pose: 'slump' }], ['say', 'niw', 'ผมเปิดไม่ได้ครับพี่'], ['wait', .6], ['say', 'too', 'กูเข้าใจ... เอาไปแบ่งเด็กๆ กินเถอะ'], ['act', 'too', { prop: null }], ['sfx', 'drop'], ['go', 'too', -260], ['wait', 1.4], ['say', 'narr', 'เขาทิ้งข้าวไว้ให้ครึ่งถุง ผมเกลียดตัวเอง'], ['wait', .4]
    ], next: 'd9' },
    d8in: { beats: [
      ...scene('lobby', { chain: 1, horde: 0 }, [360, 540, 1.1], ['put', 'too', { x: 330, dir: -1, prop: 'bag' }], ['put', 'niw', { x: 520, dir: -1 }]), meal, ['say', 'niw', 'พี่โต จะไปไหนครับ'], ['act', 'too', { dir: 1 }], ['say', 'too', 'เมียพี่อยู่คอนโดฝั่งโน้น'], ['say', 'too', 'เมื่อคืนพี่เห็นไฟกะพริบจากห้องนั้น'], ['say', 'too', 'ขอข้าวพี่ติดตัวไปหน่อยได้ไหม']
    ], choice: { ask: 'พี่โตจะออกไปตามหาเมีย', options: [{ t: 'ให้ข้าว แล้วเปิดประตูให้', to: 'd8give' }, { t: 'ขอให้อยู่ช่วยกันก่อน', to: 'd8ask' }] } },
    d8give: { set: { food: -1, trust: 1, toIn: -1, toGone: 1 }, beats: [
      ['say', 'niw', 'เอาไปครับพี่ แล้วกลับมานะ'], ['act', 'too', { face: 'soft' }], ['say', 'too', 'ถ้าพี่ถึง จะกะพริบไฟให้ดูทุกคืน'], ['vars', { gate: .7, chain: 0 }], ['sfx', 'rattle'], ['wait', .7], ['put', 'too', { x: 290, y: 680, dir: -1, prop: 'bag' }], ['go', 'too', -260, 'run'], ['wait', 1], ['vars', { gate: 0 }], ['sfx', 'rattle'], ['wait', .8]
    ], next: 'd9' },
    d8ask: { beats: [['say', 'niw', 'อยู่ก่อนเถอะพี่ เราต้องช่วยกัน'], ['wait', .8]], next: f => f.trust >= 3 ? 'd8stay' : 'd8steal' },
    d8stay: { set: { stay: 1 }, beats: [['act', 'too', { pose: 'slump' }], ['say', 'too', 'เออ... วันแรกน้องก็เปิดให้พี่'], ['say', 'too', 'อยู่ถึงวันที่สิบ แล้วไปด้วยกันนะ'], ['wait', .4]], next: 'd9' },
    d8steal: { set: { toIn: -1, food: -2, toGone: 1 }, beats: [['say', 'too', 'ช่วยกัน? ในนี้ใครไว้ใจใครบ้าง'], ['black', 1], ['wait', .9], ...scene('lobby', { gate: .4, horde: 0 }, [330, 540, 1.1], ['put', 'niw', { x: 480, dir: -1, face: 'scared' }]), ['say', 'narr', 'เช้ามืด เขาหายไป พร้อมข้าวสองมื้อ'], ['vars', { gate: 0 }], ['sfx', 'rattle'], ['wait', .8]], next: 'd9' },

    // ---------- วันที่ 9
    d9: { chapter: 'วันที่ 9', set: eat, beats: [
      ...day(9, 'ใครโดนกัด'),
      ...scene('hall', { ...N, base: 400, locked: 1 }, [300, 540, 1.05], ['put', 'niw', { x: 130, dir: 1 }], ['put', 'beam', { x: 50, dir: 1, face: 'scared' }], ['put', 'may', { x: 390, dir: -1 }], ['put', 'sri', { x: 500, dir: -1 }], too(600)), meal, ['amb', { drone: .7, heart: .5 }],
      ['sfx', 'bang'], ['shake', 9], ['wait', .8], ['say', 'beam', 'เสียงมาจากห้อง 401!'], ['say', 'may', 'มีคนไข้ขึ้นมาหลายวันแล้ว'], ['say', 'may', 'ถ้ารอถึงพรุ่งนี้ จะช่วยไม่ทันนะ'], on('sawSri', [['say', 'narr', 'คืนนั้น ผมเห็นใครยืนอยู่หน้าห้องนี้']]), on('clue', [['say', 'narr', 'ผมนึกถึงคนที่ไม่ยอมถกแขนเสื้อ']])
    ], choice: { ask: 'คุณคิดว่าใครโดนกัด?', options: [{ t: 'ป้าศรี', to: 'd9sri' }, { t: 'พี่โต', to: 'd9wrong', if: f => f.toIn > 0 }, { t: 'บีม', to: 'd9wrong' }, { t: 'ไม่กล้าชี้ใคร', to: 'd9none' }] } },
    d9sri: { set: { right: 1, trust: 1, sriGone: 1 }, beats: [
      ['act', 'niw', { pose: 'point' }], ['say', 'niw', 'ป้าศรีครับ... ขอดูแขนหน่อย'], ['cam', 480, 550, 1.6, 1.5], ['act', 'sri', { pose: 'slump', face: 'sad' }], ['wait', 1], ['say', 'sri', 'ลุงชัยเขาหิว ป้าแค่เอาข้าวไปให้'], ['say', 'sri', 'สามสิบปี ป้าไม่เคยปล่อยให้เขากินคนเดียว'], ['wait', .5], ['cam', 330, 540, 1.1, 1.5],
      ['say', 'sri', 'กุญแจดาดฟ้า เอาไปนะลูก'], ['walk', 'sri', 300], ['say', 'sri', 'ล็อกข้างนอกให้ป้าด้วย'], ['black', 1], ['wait', .5], ['sfx', 'creak'], ['wait', 1], ...scene('hall', { ...N, base: 400, locked: 1 }, [300, 550, 1.3], ['put', 'niw', { x: 160, dir: 1, face: 'sad', pose: 'slump' }]), ['say', 'narr', 'ข้างในมีเสียงป้าเล่าเรื่องวันแต่งงาน'], ['wait', .5]
    ], next: 'd10' },
    d9wrong: { set: { trust: -2, beamGone: 1, sriGone: 1 }, beats: [
      ['act', 'niw', { pose: 'point' }], ['say', 'niw', 'ผมว่ารู้แล้วว่าใคร ขังไว้ก่อน'], ['say', 'may', 'นิว แน่ใจเหรอ'], ['black', 1], ['wait', .8]
    ], next: 'd9turn' },
    d9none: { set: { beamGone: 1, sriGone: 1 }, beats: [
      ['act', 'niw', { pose: 'slump' }], ['say', 'niw', 'ผมไม่รู้... พรุ่งนี้ค่อยคุยกัน'], ['black', 1], ['wait', .8]
    ], next: 'd9turn' },
    d9turn: { beats: [
      ...scene('hall', { ...N, dark: 1, base: 400, open: 1 }, [300, 550, 1.15], ['put', 'sri', { x: 320, dir: -1, pose: 'zom', face: 'stare' }], ['put', 'lung', { x: 420, dir: -1, pose: 'zom', face: 'stare' }], ['put', 'beam', { x: 170, dir: 1, face: 'scared', pose: 'scared' }], ['put', 'niw', { x: 50, dir: 1, face: 'scared' }]), ['amb', { heart: 1, drone: .9 }],
      ['sfx', 'sting'], ['say', 'beam', 'ป้า... ป้าศรี?'], ['go', 'sri', 225, 'creep', 'grab'], ['wait', 1.2], ['sfx', 'groan'], ['shake', 14], ['say', 'beam', 'พี่นิว วิ่ง!'], ['go', 'niw', -260, 'run'], ['black', 1], ['wait', .8], ['say', 'narr', 'บีมดันประตูไว้ให้เรา จนวินาทีสุดท้าย'], ['wait', .5]
    ], next: 'd10' },

    // ---------- วันที่ 10
    d10: { chapter: 'วันที่ 10', set: eat, beats: [
      ...day(10, 'ประตูเหล็ก'),
      ...scene('lobby', { ...N, horde: 1, board: 1, chain: 1 }, [330, 540, 1.05], ['put', 'zom', { x: 220, y: 680, dir: 1, pose: 'grab', face: 'stare' }], ['put', 'zomb', { x: 380, y: 682, dir: -1, pose: 'grab', face: 'stare' }], ['put', 'niw', { x: 480, dir: -1 }], ['put', 'may', { x: 556, dir: -1, face: 'scared' }]), meal, ['amb', { heart: .8, drone: .9 }],
      ['sfx', 'rattle'], ['vars', { knock: 1 }], ['shake', 10], ['say', 'narr', 'คืนที่สิบ พวกมันมาทั้งซอย'], ['sfx', 'bang'], ['vars', { knock: 1 }], ['shake', 14], ['say', 'may', 'ประตูรับไม่ไหวแล้ว!'], ['vars', { gate: .5, board: 0, chain: 0 }], ['sfx', 'crack'], ['wait', .4],
      ['if', f => f.right > 0, [['say', 'niw', 'เรามีกุญแจดาดฟ้าของป้าศรี']], [['say', 'niw', 'ดาดฟ้าล็อกอยู่ ไม่มีใครมีกุญแจ']]]
    ], choice: { ask: 'พวกมันเข้ามาแล้ว!', time: 9, timeout: 'd10late', options: [{ t: 'ขึ้นดาดฟ้า', to: 'd10roof' }, { t: 'กั้นบันไดชั้นสี่ สู้ด้วยกัน', to: 'd10hold' }] } },
    d10roof: { set: f => ({ hp: f.right > 0 ? 0 : -1 }), beats: [
      ['go', 'niw', 1000, 'run'], ['go', 'may', 1100, 'run'], ['sfx', 'step'], ['wait', .7], ['black', 1], ['wait', .5], ['if', f => f.right > 0, [['sfx', 'creak'], ['say', 'narr', 'กุญแจหมุนได้ในครั้งเดียว ขอบคุณครับป้า']], [['sfx', 'bang'], ['shake', 12], ['say', 'narr', 'เราพังประตูด้วยไหล่ จนผมแขนหลุด']]], ['wait', .4]
    ], next: 'd10end' },
    d10hold: { set: f => ({ hp: f.trust >= 4 ? 0 : -2, held: 1 }), beats: [
      ['black', 1], ['wait', .5], ...scene('hall', { ...N, dark: 1, boxes: 1 }, [430, 540, 1], ['put', 'niw', { x: 480, dir: 1, pose: 'reach' }], ['put', 'may', { x: 390, dir: 1, face: 'scared' }], beam(310, 1), too(230, 1), ['put', 'zom', { x: 760, dir: -1, pose: 'zom', face: 'stare' }], ['put', 'zomb', { x: 840, dir: -1, pose: 'zom', face: 'stare' }]), ['go', 'zom', 690, 'creep', 'grab'], ['sfx', 'bang'], ['shake', 12],
      ['if', f => f.trust >= 4, [['say', 'niw', 'ดันพร้อมกัน! หนึ่ง สอง!'], ['say', 'narr', 'ไม่มีใครถอยเลยสักคน']], [['say', 'niw', 'ช่วยกันดันหน่อย!'], ['go', 'may', 0, 'run'], ['say', 'narr', 'ผมหันไป ข้างหลังไม่มีใครแล้ว']]], ['black', 1], ['wait', .5]
    ], next: 'd10end' },
    d10late: { set: { hp: -2 }, beats: [['act', 'niw', { pose: 'clutch' }], ['vars', { gate: .9 }], ['put', 'zom', { x: 400, dir: 1, pose: 'grab', face: 'stare' }], ['sfx', 'sting'], ['shake', 18], ['flash', .7], ['say', 'may', 'นิว! ตื่นสิ!'], ['wait', .4], ['black', 1], ['wait', .5]], next: 'd10end' },
    d10end: { beats: [], next: f => f.hp <= 1 ? 'endBite' : f.trust <= 1 ? 'endAlone' : f.right > 0 && f.trust >= 4 ? 'endAll' : 'endFew' },

    endAll: { ending: 'all', beats: [
      ...scene('roof', { ...N, lamp: 1 }, [250, 530, 1], ['put', 'niw', { x: 160, dir: 1 }], ['put', 'may', { x: 260, dir: 1 }], beam(60, 1), on('kid', [['put', 'kid', { x: 215, s: .62, dir: 1 }]]), too(450)), ['amb', { drone: .3, heart: 0 }],
      ['say', 'beam', 'พวกเรารอดว่ะ... รอดหมดเลย'], ['cam', 370, 450, 1.6, 1], ['wait', 1], ['say', 'may', 'ตึกตรงข้าม มีคนส่งสัญญาณไฟ'], ['say', 'may', 'สั้นสามที... หยุด... สั้นสามที'], ['say', 'niw', 'มันจะบอกอะไรเรา'], ['wait', .5], ['cam', -20, 560, 1.5, 1.2], ['sfx', 'knock'], ['wait', 1.2], ['say', 'narr', 'มีคนเคาะประตูดาดฟ้า สามครั้ง'], ['wait', 1]
    ] },
    endFew: { ending: 'few', beats: [
      ...scene('roof', { ...N, lamp: 1 }, [250, 530, 1.05], ['put', 'niw', { x: 200, dir: 1, face: 'sad' }], ['put', 'may', { x: 320, dir: -1, face: 'sad' }], on('kid', [['put', 'kid', { x: 130, s: .62, dir: 1, face: 'sad' }]])), ['amb', { drone: .4, heart: 0 }],
      ['say', 'may', 'เหลือกันแค่นี้เองเหรอ'], ['say', 'niw', 'เท่านี้ก็ยังเป็นเรา'], ['cam', 370, 450, 1.6, 1], ['wait', .8], ['say', 'narr', 'ตึกตรงข้าม มีไฟกะพริบเหมือนเรียกเรา'], ['wait', 1.2]
    ] },
    endAlone: { ending: 'alone', beats: [
      ...scene('hall', { blood: 1 }, [300, 540, 1.05], ['put', 'niw', { x: 300, dir: 1 }]), ['amb', { drone: .3, heart: 0 }], ['wait', .8], ['say', 'niw', 'เมย์? มีใครอยู่ไหมครับ'], ['wait', 1], ['walk', 'niw', 390], ['say', 'narr', 'ทุกห้องว่างเปล่า เหลือกระดาษแผ่นเดียว'], ['say', 'narr', 'เราไปต่อโดยไม่มีนิว ขอโทษนะ'], ['wait', .8], ['sfx', 'knock'], ['cam', 480, 540, 1.5, 1.5], ['wait', 1.2], ['say', 'c413', 'นายยังมีเรา...'], ['wait', .8]
    ] },
    endBite: { ending: 'bite', beats: [
      ...scene('nest', { ...N, candle: 1, dark: 1 }, [380, 560, 1.3], ['put', 'niw', { x: 380, dir: 1, pose: 'slump', face: 'sad' }]), ['amb', { drone: .6, heart: .6 }], ['say', 'narr', 'พวกมันถอยไปตอนฟ้าใกล้สาง'], ['say', 'may', 'นิว เจ็บตรงไหนไหม'], ['wait', .6], ['act', 'niw', { pose: 'clutch' }], ['say', 'niw', 'ไม่ครับ... ไม่เจ็บเลย'], ['cam', 390, 520, 2, 1], ['sfx', 'drop'], ['wait', .8], ['say', 'narr', 'ผมดึงแขนเสื้อลง ปิดรอยฟันเล็กๆ ไว้'], ['wait', 1]
    ] },
    over: { ending: 'dead', beats: [
      ['black', 1], ['wait', .8], ...scene('nest', { food: 0 }, [120, 560, 1.2], ['put', 'niw', { x: 130, y: 646, pose: 'lie', face: 'shut', dir: 1 }]), ['amb', { drone: .4, heart: 0 }], ['say', 'narr', 'เช้านั้น ผมลุกไม่ไหวอีกแล้ว'], ['say', 'mom', 'นิว ถึงไหนแล้วลูก'], ['wait', 1.2]
    ] }
  };

  return {
    id: 'roi-wan', title: 'ร้อยวันหอท้ายซอย', genre: 'ซอมบี้เอาตัวรอด', voice: false,
    blurb: 'วันที่เมืองล่ม นิวเป็นแค่คนส่งอาหารที่หนีเข้าหอทัน ข้าวเหลือสี่มื้อ เพื่อนร่วมหอสี่คน และหนึ่งในนั้นโดนกัดแล้วแต่ไม่ยอมบอก',
    time: '5-7 นาที', isNew: true, note: 'วันที่ 1-10 เซฟให้ทุกเช้า ยังไม่มีเสียงพากย์',
    cast: {
      narr: { name: '', col: '#d8d2c0', voice: 0 }, niw: { name: 'นิว', col: '#8fd6a8', voice: 190 }, sri: { name: 'ป้าศรี', col: '#d9a8cc', voice: 245 }, may: { name: 'เมย์', col: '#e8ece6', voice: 290 }, too: { name: 'พี่โต', col: '#f0ab70', voice: 120 },
      beam: { name: 'บีม', col: '#a7b2ee', voice: 225 }, kid: { name: 'ข้าวหอม', col: '#f2cf86', voice: 380 }, mom: { name: 'แม่', col: '#f3b8a8', voice: 0 }, c413: { name: 'ห้อง 413', col: '#a9bab5', voice: 85 }
    },
    stats: { food: { name: 'อาหาร', max: 9 }, hp: { name: 'แรง', max: 5 }, trust: { name: 'ไว้ใจ', max: 5 } }, flags: { food: 4, hp: 4, trust: 2 },
    guard: f => f.hp <= 0 ? 'over' : null,
    report: f => {
      const w = [!f.sriGone && 'ป้าศรี', 'เมย์', f.beamGone ? 0 : 'บีม', f.toIn > 0 && 'พี่โต', f.kid && 'ข้าวหอม'].filter(Boolean);
      return [['อาหารเหลือ', `${f.food} มื้อ`], ['แรง', `${f.hp}/5`], ['ความไว้ใจ', `${f.trust}/5`], ['คนที่ยังรอด', f.hp > 0 ? ['นิว', ...w].join(', ') : w.join(', ')]];
    },
    endings: {
      all: { name: 'รอดครบบนดาดฟ้า', line: 'ทุกคนที่ไว้ใจกันรอดมาได้ แต่ใครเคาะประตูอยู่? ติดตามต่อวันที่ 11', hint: 'จับให้ถูกคน และทำให้ทุกคนไว้ใจ' },
      few: { name: 'เท่านี้ก็ยังเป็นเรา', line: 'บางคนไม่ได้ขึ้นมาด้วย แต่มีไฟกะพริบอยู่ตึกตรงข้าม ติดตามต่อวันที่ 11', hint: 'รอดได้ แต่พลาดอะไรบางอย่างไป' },
      alone: { name: 'เหลือแต่เสียงเคาะ', line: 'พวกเขาไปกันแล้ว เหลือแค่คุณกับห้อง 413 ติดตามต่อวันที่ 11', hint: 'ถ้าไม่มีใครไว้ใจคุณเลยล่ะ' },
      bite: { name: 'รอยเล็กๆ', line: 'คราวนี้คนที่ปิดบังรอยกัดคือคุณเอง ติดตามต่อวันที่ 11', hint: 'ผ่านคืนที่สิบมาแบบแทบไม่เหลือแรง' },
      dead: { name: 'ไม่ถึงวันที่สิบ', line: 'แรงหมดก่อนที่ความช่วยเหลือจะมา ลองย้อนไปดูแลตัวเองอีกที', hint: 'ปล่อยให้แรงเหลือศูนย์' }
    },
    cover: [['set', 'lobby', { night: 1, horde: 1, chain: 1 }], ['cut', 320, 490, 1], ['put', 'zom', { x: 220, y: 680, dir: 1, pose: 'grab', face: 'stare' }], ['put', 'zomb', { x: 390, y: 682, dir: -1, pose: 'grab', face: 'stare' }], ['put', 'niw', { x: 500, dir: -1, face: 'scared', prop: 'bag' }], ['amb', { drone: .4, rain: 0 }]],
    start: 'd1', scenes
  };
})());
