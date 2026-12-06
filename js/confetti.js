/* Tiny paper-petal & confetti canvas. Runs only while pieces are alive. */
(function () {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  const COLORS = ["#C9DDEF", "#A9C6E2", "#F2D98C", "#F3D9D2", "#FBF6EA", "#C8453B", "#7E9FC4"];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pieces = [];
  let running = false;
  let w = 0, h = 0, dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  function make(kind, x, y, burst) {
    const angle = burst ? rand(-Math.PI * 0.95, -Math.PI * 0.05) : 0;
    const speed = burst ? rand(5, 12) : 0;
    return {
      kind, // "petal" | "paper" | "heart"
      x, y,
      vx: burst ? Math.cos(angle) * speed : rand(-0.4, 0.4),
      vy: burst ? Math.sin(angle) * speed : rand(0.6, 1.4),
      size: kind === "paper" ? rand(6, 10) : rand(9, 15),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.08, 0.08),
      sway: rand(0.01, 0.03),
      phase: rand(0, Math.PI * 2),
      color: kind === "heart" ? "#C8453B" : pick(COLORS),
      life: 0,
      burst,
      maxLife: burst ? rand(170, 260) : h * 1.2 + rand(200, 400),
      term: burst ? 2.6 : rand(1.1, 1.7),
    };
  }

  function drawPiece(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    const flip = Math.cos(p.life * 0.08 + p.phase); // paper-flutter
    ctx.scale(1, Math.max(0.25, Math.abs(flip)));
    ctx.globalAlpha = Math.min(1, (p.maxLife - p.life) / 40);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = "rgba(44,58,87,.55)";
    ctx.lineWidth = 1;
    const s = p.size;
    ctx.beginPath();
    if (p.kind === "petal") {
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.8, -s * 0.5, s * 0.6, s * 0.7, 0, s);
      ctx.bezierCurveTo(-s * 0.6, s * 0.7, -s * 0.8, -s * 0.5, 0, -s);
    } else if (p.kind === "heart") {
      const k = s / 14;
      ctx.moveTo(0, 5 * k);
      ctx.bezierCurveTo(-12 * k, -3 * k, -6 * k, -12 * k, 0, -6 * k);
      ctx.bezierCurveTo(6 * k, -12 * k, 12 * k, -3 * k, 0, 5 * k);
    } else {
      ctx.rect(-s / 2, -s / 3, s, s * 0.66);
    }
    ctx.fill();
    if (p.kind !== "paper") ctx.stroke();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.life++;
      p.vy += 0.09;                       // gravity
      p.vx *= 0.985; p.vy *= 0.985;       // air
      if (p.vy > p.term) p.vy = p.term;   // terminal drift — paper floats
      p.x += p.vx + Math.sin(p.life * p.sway + p.phase) * 0.8;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.life > p.maxLife || p.y > h + 40) { pieces.splice(i, 1); continue; }
      drawPiece(p);
    }
    if (pieces.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, w, h); }
  }

  function start() { if (!running) { running = true; requestAnimationFrame(tick); } }

  window.Confetti = {
    /** Gentle petals drifting down from above the viewport */
    petals(count = 36) {
      if (reduce) return;
      for (let i = 0; i < count; i++) {
        const p = make(Math.random() < 0.85 ? "petal" : "heart", rand(0, w), rand(-h * 0.6, -20), false);
        pieces.push(p);
      }
      start();
    },
    /** Let the falling petals fade out gently (e.g. when she scrolls on) */
    settle() {
      pieces.forEach((p) => { if (!p.burst) p.maxLife = Math.min(p.maxLife, p.life + 40); });
    },
    /** A celebratory burst from a point on screen */
    burst(x, y, count = 110) {
      if (reduce) count = 24;
      for (let i = 0; i < count; i++) {
        const r = Math.random();
        pieces.push(make(r < 0.45 ? "paper" : r < 0.9 ? "petal" : "heart", x, y, true));
      }
      start();
    },
  };
})();
