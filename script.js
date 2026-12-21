(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.setAttribute("data-theme", "light");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  const canvas = document.querySelector(".cursor-slash-canvas");
  const canUseSlash =
    canvas &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canUseSlash) {
    const ctx = canvas.getContext("2d");
    const points = [];
    const sparks = [];
    const TRAIL_LIFETIME_MS = 160;
    let rafId = null;
    let isPointerDown = false;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const getBladePalette = () => {
      const isLight = root.getAttribute("data-theme") === "light";
      return isLight
        ? { glow: "#0284c7", edge: "#059669", core: "#ffffff" }
        : { glow: "#38bdf8", edge: "#34d399", core: "#ffffff" };
    };

    const spawnSparks = (x, y, count) => {
      const { glow, edge } = getBladePalette();
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 3.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: 1.5 + Math.random() * 2,
          color: i % 2 === 0 ? glow : edge,
        });
      }
    };

    const drawSlash = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      while (points.length && now - points[0].t > TRAIL_LIFETIME_MS) {
        points.shift();
      }

      if (points.length > 1) {
        const { glow, edge, core } = getBladePalette();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const ageRatio = 1 - (now - curr.t) / TRAIL_LIFETIME_MS;
          const progress = i / points.length;
          const width = Math.max(0.5, progress * (isPointerDown ? 14 : 10) * ageRatio);

          ctx.save();
          ctx.globalAlpha = Math.max(0, ageRatio * 0.85);
          ctx.strokeStyle = i > points.length * 0.6 ? glow : edge;
          ctx.shadowColor = glow;
          ctx.shadowBlur = 14;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.strokeStyle = core;
          ctx.lineWidth = Math.max(0.4, width * 0.42);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
          ctx.restore();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.06;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (points.length > 0 || sparks.length > 0) {
        rafId = requestAnimationFrame(drawSlash);
      } else {
        rafId = null;
      }
    };

    const scheduleDraw = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(drawSlash);
      }
    };

    window.addEventListener("mousemove", (e) => {
      const now = performance.now();
      const last = points[points.length - 1];
      points.push({ x: e.clientX, y: e.clientY, t: now });

      if (last) {
        const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);
        if (dist > 28) {
          spawnSparks(e.clientX, e.clientY, isPointerDown ? 4 : 2);
        }
      }
      scheduleDraw();
    });

    window.addEventListener("mousedown", (e) => {
      isPointerDown = true;
      spawnSparks(e.clientX, e.clientY, 6);
      scheduleDraw();
    });

    window.addEventListener("mouseup", () => {
      isPointerDown = false;
    });

    document.addEventListener("mouseleave", () => {
      points.length = 0;
    });
  }
})();
