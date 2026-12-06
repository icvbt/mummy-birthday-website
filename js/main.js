/* ==========================================================================
   The journey: arrival → reveal → letter → things → wish → ending
   (All words come from js/content.js)
   ========================================================================== */
(function () {
  const C = window.CONTENT;
  const $ = (s, el = document) => el.querySelector(s);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? Math.min(ms, 80) : ms));
  const isPreview = /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname) || location.protocol === "file:";
  if (isPreview) document.documentElement.classList.add("show-placeholders");

  /* ---------- Helpers ---------- */
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);

  // Put text into an element, softly marking any [placeholder] while previewing
  function setText(el, text) {
    el.textContent = "";
    String(text ?? "").split(/(\[[^\]]*\])/g).forEach((part) => {
      if (!part) return;
      if (/^\[.*\]$/.test(part)) {
        const s = document.createElement("span");
        s.className = "ph";
        s.textContent = part;
        el.appendChild(s);
      } else el.appendChild(document.createTextNode(part));
    });
  }

  // Devanagari numerals (६, ४४) when enabled in content.js
  const num = (n) => (C.ui && C.ui.devanagariDigits ? String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]) : String(n));

  function age() {
    const b = C.birthday, now = new Date();
    let a = now.getFullYear() - b.year;
    const before = now.getMonth() + 1 < b.month || (now.getMonth() + 1 === b.month && now.getDate() < b.day);
    if (before) a -= 1;
    return a;
  }

  /* ---------- Fill content ---------- */
  document.querySelectorAll("[data-content]").forEach((el) => setText(el, get(el.dataset.content)));
  document.title = C.ui.pageTitle;

  // split the reveal title into words (never split Devanagari letters —
  // that would break conjuncts like न्म and the top line of each word)
  function split(el, text, offset) {
    el.textContent = "";
    el.setAttribute("aria-label", text);
    const words = text.split(/\s+/).filter(Boolean);
    words.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", (i + offset) * 3);
      s.textContent = w;
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
    return words.length;
  }
  const titleA = $(".reveal__title-a"), titleB = $(".reveal__title-b");
  const n = split(titleA, C.reveal.title, 0);
  split(titleB, `${C.name}!`, n + 1);
  setText($("#reveal-sub"), C.reveal.subline.replace("{age}", num(age())));
  $("#cake-age").textContent = num(age());
  $("#flame").setAttribute("aria-label", C.ui.blowLabel);

  // letter
  const letterText = $("#letter-text");
  C.letter.paragraphs.forEach((p, i) => {
    const el = document.createElement("p");
    el.className = "rv";
    el.style.setProperty("--d", `${Math.min(i, 2) * 0.08}s`);
    setText(el, p);
    letterText.appendChild(el);
  });

  // things
  const list = $("#things-list");
  C.things.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "thing";
    const frameType = i % 2 === 0 ? "frame-oval" : "frame-polaroid";
    li.innerHTML = `
      <div class="thing__inner">
        <div class="thing__frame rv"><div class="${frameType}"><div class="thing__photo is-empty"></div></div></div>
        <div class="thing__words rv" style="--d:.12s">
          <span class="thing__num" aria-hidden="true">${num(String(i + 1).padStart(2, "0"))}</span>
          <h3 class="thing__title"></h3>
          <p class="thing__text"></p>
        </div>
      </div>`;
    setText($(".thing__title", li), t.title);
    setText($(".thing__text", li), t.text);

    const box = $(".thing__photo", li);
    const sprig = () => {
      box.classList.add("is-empty");
      box.innerHTML = '<svg class="sprig" aria-hidden="true"><use href="#sprig"/></svg>';
    };
    sprig();
    if (t.photo) {
      const img = new Image();
      img.alt = t.alt || `${t.title} — ${C.ui.photoAlt}`;
      img.decoding = "async";
      img.onload = () => { box.classList.remove("is-empty"); box.innerHTML = ""; box.appendChild(img); };
      img.src = t.photo;
    }
    list.appendChild(li);
  });

  /* ---------- Scroll reveals ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      if (e.target.matches(".paper__signoff")) document.querySelector(".paper__signature").classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
  document.querySelectorAll(".rv, .paper__signoff, .ending").forEach((el) => io.observe(el));

  /* ---------- 1. Arrival ---------- */
  const body = document.body;
  const envelope = $("#envelope");
  const reply = $("#notyet-reply");
  const openBtn = $("#open-btn");
  let notYetCount = 0;

  $("#notyet-btn").addEventListener("click", () => {
    notYetCount++;
    envelope.classList.remove("is-shy");
    void envelope.offsetWidth;
    envelope.classList.add("is-shy");
    const replies = C.arrival.notYetReplies;
    reply.textContent = replies[Math.min(notYetCount - 1, replies.length - 1)];
    openBtn.focus({ preventScroll: true });
  });

  let opened = false;
  openBtn.addEventListener("click", async () => {
    if (opened) return;
    opened = true;
    window.Music.play();                    // the user's tap unlocks sound
    body.classList.add("is-opening");
    await wait(1900);
    body.classList.remove("is-sealed");
    body.classList.add("is-open");
    $("#journey").removeAttribute("aria-hidden");
    window.scrollTo(0, 0);
    runReveal();
    setTimeout(() => $("#arrival").setAttribute("hidden", ""), 1200);
  });

  /* ---------- 2. Reveal ---------- */
  const reveal = $("#reveal");
  const calendar = $("#calendar");
  const months = C.ui.months;

  function buildCalendar() {
    $("#cal-month").textContent = months[C.birthday.month - 1];
    const pages = $("#cal-pages");
    pages.textContent = "";
    const day = C.birthday.day;
    const first = Math.max(1, day - 4);
    for (let d = day; d >= first; d--) { // stack: today at the bottom
      const p = document.createElement("div");
      p.className = "calendar__page" + (d === day ? " calendar__page--today" : "");
      p.textContent = num(d);
      pages.appendChild(p);
    }
    calendar.classList.remove("is-landed");
    return [...pages.children].filter((p) => !p.classList.contains("calendar__page--today")).reverse();
  }

  async function runReveal() {
    reveal.classList.remove("is-title");
    const q = $(".reveal__question");
    const flips = buildCalendar();
    q.style.transition = "opacity .9s ease"; q.style.opacity = 0;
    calendar.style.transition = "none"; calendar.style.opacity = 0; calendar.style.transform = "translateY(16px) rotate(-2deg)";
    await wait(300);
    q.style.opacity = 1;
    await wait(700);
    calendar.style.transition = "opacity .8s var(--ease), transform .8s var(--ease)";
    calendar.style.opacity = 1; calendar.style.transform = "rotate(-2deg)";
    await wait(1100);
    for (const p of flips) { p.classList.add("is-gone"); await wait(330); }
    calendar.classList.add("is-landed");
    await wait(650);
    reveal.classList.add("is-title");
    window.Confetti.petals(window.innerWidth < 600 ? 26 : 42);
  }

  new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) window.Confetti.settle();
  }, { threshold: 0.25 }).observe(reveal);

  /* ---------- 5. Wish ---------- */
  const cake = $("#cake");
  const flame = $("#flame");
  const blow = $("#wish-blow");
  const wishedBtn = $("#wished-btn");
  const micBtn = $("#mic-btn");
  let mic = null;

  wishedBtn.addEventListener("click", () => {
    wishedBtn.hidden = true;
    blow.hidden = false;
    flame.disabled = false;
    flame.focus({ preventScroll: true });
    window.Music.duck(true);
  });

  function blowOut() {
    if (cake.classList.contains("is-out")) return;
    stopMic();
    cake.classList.add("is-out");
    flame.disabled = true;
    blow.hidden = true;
    const r = flame.getBoundingClientRect();
    setTimeout(() => {
      window.Confetti.burst(r.left + r.width / 2, r.top + r.height / 2, window.innerWidth < 600 ? 90 : 140);
      window.Music.chime();
      setText($("#wish-done"), C.cake.done);
      window.Music.duck(false);
    }, 380);
  }
  flame.addEventListener("click", blowOut);

  // Optional: blow into the microphone
  async function startMic() {
    if (mic) return stopMic();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } });
      const AC = window.AudioContext || window.webkitAudioContext;
      const actx = new AC();
      const an = actx.createAnalyser();
      an.fftSize = 512;
      actx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      let loud = 0;
      mic = { stream, actx, raf: 0 };
      micBtn.classList.add("mic-on");
      micBtn.setAttribute("aria-pressed", "true");
      const loop = () => {
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
        const rms = Math.sqrt(sum / buf.length);
        loud = rms > 0.18 ? loud + 1 : Math.max(0, loud - 1);
        if (loud > 8) { blowOut(); return; }
        mic.raf = requestAnimationFrame(loop);
      };
      loop();
    } catch (_) {
      micBtn.hidden = true; // no mic / permission denied — tapping still works
    }
  }
  function stopMic() {
    if (!mic) return;
    cancelAnimationFrame(mic.raf);
    mic.stream.getTracks().forEach((t) => t.stop());
    mic.actx.close();
    mic = null;
    micBtn.classList.remove("mic-on");
    micBtn.setAttribute("aria-pressed", "false");
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) micBtn.hidden = true;
  micBtn.addEventListener("click", startMic);

  /* ---------- 6. Ending ---------- */
  $("#again-btn").addEventListener("click", async () => {
    // relight the candle for another go
    cake.classList.remove("is-out");
    wishedBtn.hidden = false;
    blow.hidden = true;
    flame.disabled = true;
    $("#wish-done").textContent = "";
    $(".ending").classList.remove("is-in");
    io.observe($(".ending"));
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    await wait(900);
    runReveal();
  });
})();
