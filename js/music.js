/* ==========================================================================
   Music
   • If an audio file exists at CONTENT.music, it plays that (looped).
   • Otherwise it plays "Mummy's Lullaby" — a little original music-box
     waltz written for this site and synthesised live with Web Audio,
     so there's no copyright to worry about and nothing to download.
   • Never autoplays: it only starts from a tap (the "Open it" button or
     the record button).
   ========================================================================== */
(function () {
  const SRC = (window.CONTENT && window.CONTENT.music) || "";
  const btn = document.getElementById("music-btn");
  const VOLUME = 0.55;

  let mode = null;          // "file" | "synth"
  let playing = false;
  let resumeOnVisible = false;
  let ducked = false;
  setTimeout(setUI, 0);

  /* ---------- File probe ---------- */
  let fileState = SRC ? "unknown" : "missing";
  const audio = new Audio();
  audio.loop = true;
  audio.preload = "auto";
  if (SRC) {
    audio.addEventListener("canplaythrough", () => { fileState = "ok"; }, { once: true });
    audio.addEventListener("error", () => { fileState = "missing"; }, { once: true });
    audio.src = SRC;
  }

  /* ---------- Web Audio (synth + chime) ---------- */
  let ctx = null, master = null, bus = null, schedTimer = null, nextTime = 0, cursor = 0;

  function ensureCtx() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // soft room reverb from a generated impulse
    const verb = ctx.createConvolver();
    const len = ctx.sampleRate * 2.8;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    verb.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = 0.32;
    const dry = ctx.createGain(); dry.gain.value = 0.85;
    // gentle high cut so it stays warm
    const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 5200;
    bus = ctx.createGain();
    bus.connect(tone);
    tone.connect(dry); tone.connect(verb);
    verb.connect(wet);
    dry.connect(master); wet.connect(master);
    return ctx;
  }

  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // A music-box "tine": a pure tone plus a quick bell partial
  function tine(t, midi, vel, decay) {
    const f = hz(midi);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    g.connect(bus);

    const o1 = ctx.createOscillator(); o1.type = "sine"; o1.frequency.value = f;
    o1.connect(g);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(vel * 0.22, t);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + decay * 0.25);
    const o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 3.01;
    o2.connect(g2); g2.connect(bus);

    o1.start(t); o2.start(t);
    o1.stop(t + decay + 0.05); o2.stop(t + decay + 0.05);
  }

  /* "Mummy's Lullaby" — original waltz in F major, 3/4, 16 bars.
     Each bar: [chord, melody[[midi, beats], ...]] */
  const CH = {
    F: [41, [57, 60]], C: [36, [52, 55]], Dm: [38, [53, 57]], Bb: [34, [50, 53]],
    Gm: [43, [50, 55]], A: [33, [49, 52]],
  };
  const BARS = [
    ["F",  [[69, 1], [72, 1], [77, 1]]],
    ["C",  [[76, 2], [74, 1]]],
    ["Dm", [[74, 1], [77, 1], [81, 1]]],
    ["Bb", [[79, 2], [77, 1]]],
    ["F",  [[77, 1], [81, 1], [84, 1]]],
    ["Gm", [[82, 1.5], [81, 0.5], [79, 1]]],
    ["C",  [[76, 1], [79, 1], [84, 1]]],
    ["F",  [[81, 3]]],
    ["F",  [[84, 1], [81, 1], [77, 1]]],
    ["A",  [[76, 2], [73, 1]]],
    ["Dm", [[74, 1], [77, 1], [81, 1]]],
    ["Bb", [[86, 2], [82, 1]]],
    ["F",  [[81, 1], [77, 1], [72, 1]]],
    ["Gm", [[82, 1], [81, 1], [79, 1]]],
    ["C",  [[79, 2], [76, 1]]],
    ["F",  [[77, 3]]],
  ];
  const BEAT = 60 / 74; // seconds per beat
  const EVENTS = [];
  BARS.forEach(([ch, mel], bar) => {
    const b0 = bar * 3;
    const [root, upper] = CH[ch];
    EVENTS.push({ at: b0, midi: root + 12, vel: 0.13, decay: 2.6 });
    upper.forEach((m) => { EVENTS.push({ at: b0 + 1, midi: m + 12, vel: 0.05, decay: 1.4 }); EVENTS.push({ at: b0 + 2, midi: m + 12, vel: 0.045, decay: 1.4 }); });
    let t = b0;
    mel.forEach(([m, len]) => { EVENTS.push({ at: t, midi: m, vel: 0.2, decay: 2.2 }); t += len; });
  });
  EVENTS.sort((a, b) => a.at - b.at);
  const LOOP_BEATS = BARS.length * 3 + 3; // a breath of rest before repeating

  function schedule() {
    const ahead = ctx.currentTime + 0.3;
    while (nextTime < ahead) {
      const loopStart = nextTime - EVENTS[cursor].at * BEAT;
      const e = EVENTS[cursor];
      const human = (Math.random() - 0.5) * 0.012;
      tine(nextTime + human, e.midi, e.vel * (0.9 + Math.random() * 0.2), e.decay);
      cursor++;
      if (cursor >= EVENTS.length) {
        cursor = 0;
        nextTime = loopStart + LOOP_BEATS * BEAT + EVENTS[0].at * BEAT;
      } else {
        nextTime = loopStart + EVENTS[cursor].at * BEAT;
      }
    }
  }

  function startSynth() {
    if (!ensureCtx()) return false;
    if (ctx.state === "suspended") ctx.resume();
    if (!schedTimer) {
      cursor = 0;
      nextTime = ctx.currentTime + 0.15;
      schedTimer = setInterval(schedule, 60);
      schedule();
    }
    return true;
  }

  /* ---------- Volume helpers ---------- */
  function target() { return ducked ? VOLUME * 0.45 : VOLUME; }

  function fadeTo(v, secs) {
    if (mode === "synth" && ctx) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(v, now + secs);
    } else if (mode === "file") {
      const from = audio.volume, start = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - start) / (secs * 1000));
        try { audio.volume = from + (v - from) * k; } catch (_) {}
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  function setUI() {
    btn.setAttribute("aria-pressed", String(playing));
    const ui = (window.CONTENT && window.CONTENT.ui) || {};
    btn.setAttribute("aria-label", playing ? ui.musicPause || "Pause music" : ui.musicPlay || "Play music");
  }

  /* ---------- Public API ---------- */
  async function play() {
    if (playing) return;
    playing = true; setUI();

    if (mode === null) {
      // first play — choose the source
      if (fileState !== "missing") {
        try {
          audio.volume = 0;
          await audio.play();
          mode = "file";
        } catch (_) { mode = "synth"; }
      } else mode = "synth";
    }

    if (mode === "file") {
      try { await audio.play(); } catch (_) { mode = "synth"; }
    }
    if (mode === "synth" && !startSynth()) { playing = false; setUI(); btn.classList.add("is-unavailable"); return; }
    fadeTo(target(), 2.5);
  }

  function pause() {
    if (!playing) return;
    playing = false; setUI();
    fadeTo(0, 0.6);
    setTimeout(() => {
      if (playing) return;
      if (mode === "file") audio.pause();
      if (mode === "synth" && ctx) ctx.suspend();
    }, 650);
  }

  btn.addEventListener("click", () => (playing ? pause() : play()));

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) { resumeOnVisible = true; pause(); }
    else if (!document.hidden && resumeOnVisible) { resumeOnVisible = false; play(); }
  });

  window.Music = {
    play,
    pause,
    get playing() { return playing; },
    duck(on) { ducked = on; if (playing) fadeTo(target(), 0.8); },
    /** A little celebratory arpeggio (only if sound is on) */
    chime() {
      if (!playing || !ensureCtx()) return;
      if (ctx.state === "suspended") ctx.resume();
      const t = ctx.currentTime + 0.05;
      // route straight to output so it's heard even while music is ducked
      const prev = bus; const g = ctx.createGain(); g.gain.value = 1.1; g.connect(ctx.destination); bus = g;
      [77, 81, 84, 89, 93].forEach((m, i) => tine(t + i * 0.11, m, 0.16, 2.4));
      bus = prev;
    },
  };
})();
