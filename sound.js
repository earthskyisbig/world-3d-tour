// 배경음악(파일) + 효과음(Web Audio로 직접 합성). 브라우저 자동재생 규칙 때문에 첫 클릭 뒤에만 소리가 난다.
window.Sound = (() => {
  const TRACKS = [
    { file: "audio/inspired.mp3", title: "Inspired" },
    { file: "audio/ascending-the-vale.mp3", title: "Ascending the Vale" },
    { file: "audio/life-of-riley.mp3", title: "Life of Riley" },
  ];
  const CREDIT = "음악: Kevin MacLeod (incompetech.com) · CC BY 4.0";
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  let musicOn = store.get("musicOn", "1") === "1";
  let sfxOn = store.get("sfxOn", "1") === "1";
  let ti = +store.get("track", "0") % TRACKS.length;
  let ctx = null, master = null, sfxBus = null, musicGain = null, el = null, unlocked = false;

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master);
    el = new Audio(); el.loop = false; el.preload = "auto"; el.crossOrigin = "anonymous";
    el.addEventListener("ended", () => next());
    const src = ctx.createMediaElementSource(el);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.0;
    src.connect(musicGain); musicGain.connect(master);
  }
  function fadeMusic(to, sec) {
    if (!musicGain) return;
    const g = musicGain.gain, t = ctx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + sec);
  }
  function load(i) { ti = i % TRACKS.length; store.set("track", ti); el.src = TRACKS[ti].file; onChange(); }
  function play() {
    ensure(); if (!el) return;
    if (!el.src) load(ti);
    ctx.resume(); el.play().then(() => fadeMusic(0.38, 2.5)).catch(() => {});
  }
  function pause() { if (!el) return; fadeMusic(0, 0.6); setTimeout(() => { if (!musicOn) el.pause(); }, 650); }
  function next() { ensure(); load(ti + 1); if (musicOn) { el.play().catch(() => {}); fadeMusic(0.38, 2); } }
  function unlock(e) {
    if (e && e.target && e.target.closest && e.target.closest("#music")) return;   // the music button handles itself
    if (unlocked) return; unlocked = true;
    ensure(); if (!ctx) return; ctx.resume();
    if (musicOn) play();
  }
  ["pointerdown", "keydown", "touchstart"].forEach((e) => window.addEventListener(e, unlock, { once: false, passive: true }));

  // ---------- effects ----------
  function noiseBuffer(sec) {
    const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function whoosh(sec = 3, big = false) {
    if (!sfxOn || !ctx || ctx.state !== "running") return;
    const t = ctx.currentTime, dur = Math.max(0.8, Math.min(sec, 5));
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(dur + 0.2);
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = big ? 0.7 : 1.1;
    bp.frequency.setValueAtTime(big ? 180 : 300, t);
    bp.frequency.exponentialRampToValueAtTime(big ? 1400 : 1900, t + dur * 0.45);
    bp.frequency.exponentialRampToValueAtTime(big ? 220 : 350, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(big ? 0.55 : 0.4, t + dur * 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    src.connect(bp); bp.connect(g);
    if (pan) { pan.pan.setValueAtTime(-0.6, t); pan.pan.linearRampToValueAtTime(0.6, t + dur); g.connect(pan); pan.connect(sfxBus); } else g.connect(sfxBus);
    src.start(t); src.stop(t + dur + 0.2);
    if (musicGain && musicOn) { const mg = musicGain.gain; mg.cancelScheduledValues(t); mg.setValueAtTime(mg.value, t); mg.linearRampToValueAtTime(0.22, t + 0.3); mg.linearRampToValueAtTime(0.38, t + dur + 0.8); }
  }
  function tone(freq, start, len, vol, type = "sine") {
    const t = ctx.currentTime + start;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + len + 0.05);
  }
  function click() { if (!sfxOn || !ctx || ctx.state !== "running") return; tone(1320, 0, 0.07, 0.25, "triangle"); tone(1980, 0.012, 0.05, 0.12); }
  function chime() { if (!sfxOn || !ctx || ctx.state !== "running") return; tone(1046.5, 0, 0.9, 0.22); tone(1568, 0.11, 1.1, 0.18); tone(2093, 0.22, 1.2, 0.08); }
  function pop() { if (!sfxOn || !ctx || ctx.state !== "running") return; tone(660, 0, 0.12, 0.2, "sine"); tone(990, 0.05, 0.12, 0.14, "sine"); }

  let onChange = () => {};
  return {
    TRACKS, CREDIT,
    get playing() { return !!(el && !el.paused && el.currentTime > 0); }, get ctxState() { return ctx ? ctx.state : "none"; },
    get musicOn() { return musicOn; }, get sfxOn() { return sfxOn; }, get title() { return TRACKS[ti].title; },
    setOnChange(f) { onChange = f; },
    toggleMusic() { if (!unlocked) { unlocked = true; ensure(); if (ctx) ctx.resume(); if (musicOn) { play(); onChange(); return; } } musicOn = !musicOn; store.set("musicOn", musicOn ? "1" : "0"); musicOn ? play() : pause(); onChange(); },
    toggleSfx() { unlock(); sfxOn = !sfxOn; store.set("sfxOn", sfxOn ? "1" : "0"); if (sfxOn) pop(); onChange(); },
    next() { unlock(); next(); },
    whoosh, click, chime, pop,
  };
})();
