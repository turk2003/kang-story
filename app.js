// หน้าเว็บรอบตัวเล่น: หน้าแรก ซับ ปุ่มเลือก เมนู เซฟ เสียงพากย์ และฉากจบที่สะสม
(() => {
  const $ = (id) => document.getElementById(id),
    body = document.body,
    sheet = $("sheet");
  let story = STORIES[0],
    found = {};
  try {
    found = JSON.parse(localStorage.getItem("kang-endings")) || {};
    Sound.mute(localStorage.getItem("kang-mute") === "1");
  } catch {}
  const save = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  };
  const el = (tag, text, props = {}) =>
    Object.assign(document.createElement(tag), { textContent: text }, props);
  const btn = (text, fn, cls = "") =>
    el("button", text, { onclick: fn, className: cls });
  const got = () => found[story.id] || [],
    total = () => Object.keys(story.endings).length;

  // เซฟแยกตามเรื่อง: auto = จุดเลือกล่าสุด, ch = ต้นบทที่เคยไปถึง, last = อันไหนใหม่กว่ากัน
  const keyOf = (s) => "kang-save-" + s.id;
  function saves(s = story) {
    let d;
    try {
      d = JSON.parse(localStorage.getItem(keyOf(s)));
    } catch {}
    d = d && typeof d === "object" ? d : {};
    const ok = (id) => !!(id && s.scenes[id]);
    const ch = Object.fromEntries(
      Object.entries(d.ch || {}).filter(([, c]) => c && ok(c.scene) && c.flags),
    );
    const h = d.auto && d.auto.history,
      auto =
        Array.isArray(h) &&
        h.length &&
        h.every((x) => ok(x.id) && s.scenes[x.id].choice && x.world && x.flags)
          ? d.auto
          : null;
    return { auto, ch, last: d.last };
  }
  const latest = (d = saves()) =>
    !d.last ? null : d.last === "auto" ? d.auto : d.ch[d.last] || null;
  let toastT;
  function toast(text) {
    $("toast").textContent = text;
    $("toast").className = "on";
    clearTimeout(toastT);
    toastT = setTimeout(() => {
      $("toast").className = "";
    }, 2400);
  }

  const hooks = {
    save(x) {
      const d = saves();
      if (x.kind === "auto") {
        d.auto = x;
        d.last = "auto";
      } else {
        d.ch[x.title] = x;
        d.last = x.title;
      }
      try {
        localStorage.setItem(keyOf(story), JSON.stringify(d));
        if (x.kind === "chapter") toast(`บันทึกแล้ว: ${x.title}`);
      } catch {
        if (x.kind === "chapter") toast("เบราว์เซอร์นี้บันทึกเซฟไม่ได้");
      }
    },
    sub(p, text) {
      $("sub").replaceChildren();
      if (!p) return;
      if (p.name) {
        const b = el("b", p.name);
        b.style.color = p.col;
        $("sub").append(b);
      }
      $("sub").append(text);
    },
    choice(q, opts) {
      $("choice").hidden = !q;
      if (!q) return;
      $("ask").textContent = q.ask;
      $("bar").hidden = !q.time;
      hooks.timer(1);
      $("opts").replaceChildren(
        ...opts.map((o) => btn(o.t, () => Engine.pick(o))),
      );
    },
    // แถบค่าสถานะมุมซ้ายบน: was = ค่าก่อนเปลี่ยน ใช้โชว์ +1 / -1
    stats(defs, flags, was) {
      const bar = $("stats");
      bar.hidden = !defs;
      if (!defs) return;
      bar.replaceChildren(
        ...Object.entries(defs).map(([k, s]) => {
          const v = flags[k] || 0,
            d = was ? v - (was[k] || 0) : 0,
            box = el("span", s.name + " ", {
              className: d > 0 ? "up" : d < 0 ? "down" : v <= 1 ? "low" : "",
            });
          box.append(el("b", String(v)));
          if (d) box.append(el("i", d > 0 ? `+${d}` : String(d)));
          return box;
        }),
      );
    },
    timer(v) {
      $("bar").firstChild.style.transform = `scaleX(${v})`;
    },
    end(id, flags) {
      const d = saves();
      d.auto = null;
      d.last = null;
      save(keyOf(story), JSON.stringify(d)); // จบแล้วไม่ต้องเล่นต่อ แต่เก็บจุดเซฟของบทไว้
      const e = story.endings[id],
        isNew = !got().includes(id);
      if (story.report)
        save("kang-result-" + story.id, JSON.stringify({ ending: id, flags })); // ไว้ให้ตอนต่อไปอ่านผลของซีซันนี้
      if (isNew) {
        found[story.id] = [...got(), id];
        save("kang-endings", JSON.stringify(found));
      }
      show(
        el(
          "small",
          `${isNew ? "เจอฉากจบใหม่" : "ฉากจบที่เคยเจอแล้ว"} (${got().length}/${total()})`,
        ),
        el("h2", e.name),
        el("p", e.line),
        report(flags),
        rewindList(),
        row(
          btn("เล่นใหม่ตั้งแต่ต้น", () => start(), "main"),
          chapterBtn(() => hooks.end(id, flags)),
          btn("ดูฉากจบทั้งหมด", () => endings(() => hooks.end(id, flags))),
          btn("หน้าแรก", home),
        ),
      );
    },
  };
  function report(flags) {
    if (!story.report) return null;
    const d = el("dl", "", { className: "report" });
    for (const [k, v] of story.report(flags)) d.append(el("dt", k), el("dd", v));
    return d;
  }
  const row = (...b) => {
    const d = el("div", "", { className: "row" });
    d.append(...b.filter(Boolean));
    return d;
  };
  const chapters = () => {
    const d = saves().ch,
      order = Object.keys(story.scenes);
    return Object.values(d).sort(
      (a, b) => order.indexOf(a.scene) - order.indexOf(b.scene),
    );
  };
  const chapterBtn = (back) =>
    chapters().length ? btn("จุดเซฟ", () => saveList(back)) : null;
  function saveList(back) {
    const d = el("div", "", { className: "stack" });
    d.append(...chapters().map((c) => btn(c.title, () => start(c))));
    show(
      el("h2", "จุดเซฟ"),
      el(
        "p",
        "เลือกบทที่จะเริ่มเล่น ค่าต่างๆ จะเป็นแบบตอนที่ไปถึงบทนั้นครั้งล่าสุด",
      ),
      d,
      row(btn("กลับ", back)),
    );
  }
  function show(...nodes) {
    sheet.replaceChildren(...nodes.filter(Boolean));
    sheet.hidden = false;
    body.classList.add("sheet");
    sheet.scrollTop = 0;
    sheet.focus();
  }
  function hide() {
    sheet.hidden = true;
    body.classList.remove("sheet");
  }
  function rewindList() {
    if (!Engine.history.length) return null;
    const d = el("div", "", { className: "stack" });
    d.append(el("h3", "ย้อนไปเลือกใหม่"));
    Engine.history.forEach((h, n) =>
      d.append(
        btn(h.ask, () => {
          hide();
          Sound.hush(false);
          Engine.rewind(n);
        }),
      ),
    );
    return d;
  }
  function endings(back) {
    const ul = el("ul", "");
    for (const [id, e] of Object.entries(story.endings)) {
      const ok = got().includes(id),
        li = el("li", "", { className: ok ? "" : "lock" });
      li.append(
        el("b", ok ? e.name : "ยังไม่เจอ"),
        el("span", ok ? e.line : `ใบ้: ${e.hint}`),
      );
      ul.append(li);
    }
    show(
      el("h2", `ฉากจบ ${got().length}/${total()}`),
      ul,
      row(btn("กลับ", back)),
    );
  }
  function menu() {
    if (
      body.classList.contains("home") ||
      ["end", "home"].includes(Engine.mode)
    )
      return;
    if (!sheet.hidden) return resume();
    Engine.pause(true);
    pauseSheet();
  }
  function pauseSheet() {
    const m = btn("", () => {
        Sound.mute(!Sound.muted);
        save("kang-mute", Sound.muted ? "1" : "0");
        label();
      }),
      label = () => {
        m.textContent = Sound.muted ? "เปิดเสียง" : "ปิดเสียง";
      };
    label();
    show(
      el("h2", "หยุดไว้ก่อน"),
      row(
        btn("เล่นต่อ", resume, "main"),
        chapterBtn(pauseSheet),
        m,
        btn("หน้าแรก", home),
      ),
      rewindList(),
    );
  }
  function resume() {
    hide();
    Engine.pause(false);
  }
  // โหลดเสียงพากย์ของเรื่องตอนกดเล่น (ใส่เป็น <script> จะได้เปิดจากไฟล์ตรงๆ ได้ด้วย) ถ้าโหลดไม่ได้ก็เล่นแบบมีแต่ซับ
  let run = 0;
  const packs = {};
  const fetchPack = (id) =>
    (packs[id] ||= new Promise((ok, no) => {
      const s = el("script", "", {
        src: `voice/${id}.js`,
        onload: () => ((window.VOICES || {})[id] ? ok(VOICES[id]) : no()),
        onerror: no,
      });
      document.head.append(s);
    }).catch((e) => {
      delete packs[id];
      throw e || Error("voice");
    }));
  let voiced = null;
  async function start(from) {
    const me = ++run,
      s = story;
    Sound.start();
    Sound.hush(false);
    hide();
    save("kang-last", s.id);
    document.querySelector("main").scrollTop = 0;
    body.classList.remove("home");
    Engine.cover(s);
    if (s.voice === false) {
      Sound.loadVoice(null);
      voiced = null;
    } else if (voiced !== s.id) {
      hooks.sub({ name: "" }, "กำลังโหลดเสียงพากย์...");
      voiced = null;
      let late;
      const load = fetchPack(s.id).then((v) => {
        if (me === run && !late)
          return Sound.loadVoice(v).then(() => {
            if (me === run) voiced = s.id;
          });
      });
      try {
        await Promise.race([
          load,
          new Promise((_, no) =>
            setTimeout(() => {
              late = 1;
              no(Error("timeout"));
            }, 20000),
          ),
        ]);
      } catch {
        if (me === run) toast("โหลดเสียงพากย์ไม่ได้ เล่นแบบมีซับไปก่อนนะ");
      }
      if (me !== run) return;
    }
    hooks.sub(null);
    from ? Engine.load(s, from) : Engine.play(s);
    if (document.hidden) menu();
  }
  function home() {
    run++;
    hide();
    $("toast").className = "";
    Sound.hush(false);
    body.classList.add("home");
    Engine.cover(story);
    $("title").textContent = story.title;
    $("genre").textContent = `${story.genre} · ${story.time}`;
    $("blurb").textContent = story.blurb;
    $("note").textContent = story.note;
    $("note").hidden = !story.note;
    $("openEnds").textContent = `ฉากจบที่เจอ ${got().length}/${total()}`;
    const s = latest();
    $("cont").hidden = !s;
    $("play").textContent = s ? "เริ่มใหม่ตั้งแต่ต้น" : "เล่นเลย";
    $("play").className = s ? "" : "main go";
    $("openSaves").hidden = !chapters().length;
    $("shelf").replaceChildren(...STORIES.map(poster));
  }

  // โปสเตอร์หน้าแรก: ภาพมาจากฉากปกของแต่ละเรื่อง วาดครั้งเดียวแล้วใช้ซ้ำ
  const art = {};
  function paint() {
    for (const s of STORIES) {
      art[s.id] ||= el("canvas", "", { width: 360, height: 480 });
      Engine.still(s, art[s.id]);
    }
  }
  function poster(s) {
    const b = btn("", () => choose(s)),
      n = (found[s.id] || []).length,
      all = Object.keys(s.endings).length,
      tag = latest(saves(s))
        ? "เล่นค้างไว้"
        : n === all
          ? "เจอครบแล้ว"
          : s.isNew
            ? "มาใหม่"
            : "";
    const info = el("span", "");
    info.append(
      el("b", s.title),
      el("small", s.genre),
      el("small", `${s.time} · จบ ${n}/${all}`),
    );
    b.append(art[s.id], info);
    if (tag) b.append(el("em", tag));
    if (s === story) b.setAttribute("aria-current", "true");
    return b;
  }
  function choose(s) {
    story = s;
    save("kang-last", s.id);
    try {
      history.replaceState(null, "", "#" + s.id); // ลิงก์ตรงเข้าเรื่องนี้ได้ เช่น ไว้แปะใต้คลิป
    } catch {}
    home();
    $("shelf").querySelector("[aria-current]").focus({ preventScroll: true });
    document.querySelector("main").scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  $("play").onclick = () => start();
  $("cont").onclick = () => start(latest());
  $("openSaves").onclick = () => saveList(home);
  $("openEnds").onclick = () => endings(home);
  $("menuBtn").onclick = menu;
  $("view").onclick = () => Engine.skip();
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") return menu();
    if (!sheet.hidden || body.classList.contains("home")) return;
    if (Engine.mode === "choice" && /^[1-9]$/.test(e.key))
      $("opts").children[e.key - 1]?.click();
    else if (e.key === " " && document.activeElement.tagName !== "BUTTON") {
      e.preventDefault();
      Engine.skip();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (
      document.hidden &&
      ["play", "choice"].includes(Engine.mode) &&
      sheet.hidden
    )
      menu();
  });
  let last;
  try {
    last = localStorage.getItem("kang-last");
  } catch {}
  const byId = (id) => STORIES.find((s) => s.id === id);
  story = byId(location.hash.slice(1)) || byId(last) || story;
  addEventListener("hashchange", () => {
    const s = byId(location.hash.slice(1));
    if (s && body.classList.contains("home")) {
      story = s;
      home();
    }
  });
  Engine.init(hooks, story);
  paint();
  home();
  document.fonts?.ready.then(paint); // ป้ายในฉากใช้ฟอนต์เดียวกับเว็บ วาดซ้ำเมื่อฟอนต์มา
})();
