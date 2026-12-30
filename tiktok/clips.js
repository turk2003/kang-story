// บทของคลิป ใช้คำสั่งเดียวกับเรื่องในเกม เพิ่ม hook (ตัวหนังสือบน), pickd (โชว์ว่ากดข้อไหน), endcard (การ์ดปิด)
window.CLIPS = (() => {
  const N = { night: 1 }, cast = id => STORIES.find(s => s.id === id).cast;
  const tail = [['amb', { rain: 0, drone: 0, heart: 0 }], ['endcard', 1], ['sfx', 'boom'], ['wait', .8], ['sfx', 'ding'], ['wait', 3]];
  return {
    'clip1-zombie': { cast: cast('roi-wan'), start: 'a', scenes: {
      a: { beats: [
        ['hook', 'ถ้าเป็นนาย\nจะเปิดประตูไหม?'], ['set', 'lobby', { ...N }], ['cut', 345, 560, 1.45], ['amb', { rain: 0, drone: .14, heart: .6 }],
        ['put', 'too', { x: 290, y: 680, dir: 1, face: 'scared', pose: 'grab' }], ['put', 'niw', { x: 420, dir: -1, face: 'scared', prop: 'bag' }], ['put', 'sri', { x: 520, dir: -1 }],
        ['sfx', 'rattle'], ['vars', { knock: 1 }], ['shake', 10], ['say', 'too', 'เปิดที! ผมโต อยู่ห้อง 408!'],
        ['cam', 430, 550, 1.6, 2], ['say', 'sri', 'แขนมันเลือดออก... โดนกัดมาแน่'],
        ['cam', 320, 560, 1.6, 3], ['sfx', 'rattle'], ['vars', { knock: 1, horde: 1 }], ['shake', 10], ['say', 'too', 'กระจกบาดเฉยๆ! มันตามมาแล้ว!'], ['sfx', 'groan'], ['cam', 345, 560, 1.4, 3]
      ], choice: { ask: 'เปิดประตูให้พี่โตไหม?', time: 3.6, timeout: 'b', options: [{ t: 'เปิดให้เขาเข้ามา' }, { t: 'ไม่เปิด' }] } },
      b: { beats: [
        ['sfx', 'tap'], ['pickd', 'ไม่เปิด'], ['act', 'niw', { pose: 'slump', face: 'sad' }], ['say', 'too', 'ไอ้น้อง... จำหน้ากูไว้ด้วย'], ['go', 'too', -200, 'run'], ['wait', .7],
        ['black', 1], ['wait', .5], ['pickd', null], ['hook', '7 วันต่อมา'], ['set', 'lobby', { chain: 1 }], ['cut', 330, 550, 1.45], ['put', 'niw', { x: 480, dir: -1, face: 'scared' }], ['put', 'too', { x: 300, y: 680, dir: 1, prop: 'bag' }], ['amb', { drone: .1, heart: .4 }], ['black', 0], ['sfx', 'knock'], ['wait', 1],
        ['say', 'too', 'ไง จำหน้ากูได้ไหม'], ['say', 'too', 'รอบนี้จะเปิดให้กูไหม'], ['hook', null], ...tail
      ], ending: 'x' }
    } },
    'clip2-door': { cast: cast('ya-perd-pratu'), voice: 'ya-perd-pratu', start: 'a', scenes: {
      a: { beats: [
        ['hook', 'เพื่อนนอนอยู่ข้างๆ\nแล้วใครเคาะประตู?'], ['set', 'room', { blanket: 1 }], ['put', 'bed', { x: 215, y: 648, pose: 'lie', face: 'none' }], ['put', 'ton', { x: 480, pose: 'sit', prop: 'phone', face: 'scared', dir: 1 }], ['light', 'ton', 420, .5], ['cut', 480, 560, 1.4], ['amb', { rain: .25, drone: .1, heart: .3 }],
        ['sfx', 'knock'], ['wait', 1.1], ['act', 'ton', { dir: -1 }], ['cam', 340, 580, 1.3, 2.5], ['say', 'ton', 'แบงค์ มึงหลับยัง'], ['cam', 215, 600, 1.7, 2], ['wait', .3], ['say', 'bed', '...อือ'],
        ['act', 'ton', { dir: 1 }], ['sfx', 'knock'], ['cam', 800, 560, 1.4, 5], ['wait', 1], ['say', 'door', 'ต้น... เปิดประตูหน่อย'], ['say', 'door', 'กูเอง แบงค์'], ['cut', 480, 545, 2], ['amb', { heart: .8, drone: .14 }], ['wait', .7]
      ], choice: { ask: 'แบงค์อยู่บนเตียง แล้วใครอยู่หน้าประตู?', time: 3.8, timeout: 'b', options: [{ t: 'ถามคนหน้าประตู' }, { t: 'ปลุกแบงค์บนเตียง' }] } },
      b: { beats: [
        ['hook', null], ['act', 'ton', { pose: 'sitlow', face: 'scared' }], ['cam', 480, 580, 1.8, 2], ['wait', .4], ['sfx', 'whisper'], ['say', 'both', 'ต้น'], ['say', 'ton', 'เมื่อกี้... มันเรียกพร้อมกันสองคน'],
        ['set', 'room', { door: .62 }], ['put', 'ghost', { x: 882, dir: -1, pose: 'lurk', face: 'smile', s: 1.14, clip: 'door' }], ['put', 'ton', { x: 742, dir: 1, pose: 'scared', face: 'scared', prop: 'phone' }], ['light', 'ton', 400, .6], ['cut', 800, 540, 1.7], ['cam', 860, 520, 2.1, 1], ['sfx', 'sting'], ['shake', 16], ['wait', 1.5], ...tail
      ], ending: 'x' }
    } }
  };
})();
