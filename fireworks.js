(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  function celebrate() {
    if (motion.matches || (location.hash && location.hash !== "#welcome")) return;
    const button = document.querySelector('.hero a[href="#schedule"]').getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = Math.min(button.top, innerHeight);
    if (y < 140) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    try {
      if (sessionStorage.getItem("wedding-fireworks-v2")) return;
      sessionStorage.setItem("wedding-fireworks-v2", "played");
    } catch {
      if (document.referrer.startsWith(location.origin + "/")) return;
    }

    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = innerWidth * scale;
    canvas.height = innerHeight * scale;
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "fireworks";
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1000";
    document.body.append(canvas);
    ctx.scale(scale, scale);
    ctx.lineCap = "round";

    const compact = innerWidth < 700;
    const spread = Math.min(innerWidth * (compact ? .39 : .32), 510);
    const radius = Math.min(innerWidth * (compact ? .18 : .16), y * .22, 174);
    const gold = "#c18020";
    const rose = "#cb5465";
    const jade = "#338675";

    // Cache the soft halo and the four-point glint instead of blurring each spark.
    function glint(color) {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 48;
      const brush = sprite.getContext("2d");
      const glow = brush.createRadialGradient(24, 24, 0, 24, 24, 24);
      glow.addColorStop(0, color);
      glow.addColorStop(.25, color + "85");
      glow.addColorStop(1, color + "00");
      brush.fillStyle = glow;
      brush.fillRect(0, 0, 48, 48);
      brush.translate(24, 24);
      brush.fillStyle = "#fff9d8";
      brush.beginPath();
      brush.moveTo(0, -21);
      for (let i = 0; i < 4; i++) {
        brush.quadraticCurveTo(2, -2, 21, 0);
        brush.rotate(Math.PI / 2);
      }
      brush.fill();
      return sprite;
    }
    const stars = new Map([gold, rose, jade].map(color => [color, glint(color)]));
    function shine(px, py, color, size, alpha) {
      ctx.globalAlpha = alpha;
      ctx.drawImage(stars.get(color), px - size / 2, py - size / 2, size, size);
    }

    // Launch time, horizontal offset, height, size, tint and burst shape.
    const cues = [
      [0, -.92, .58, .9, gold],
      [.22, .91, .67, 1, rose],
      [.57, -.74, .76, .65, jade],
      [.84, 1.14, .40, .72, gold],
      [1.2, -1.12, .36, .75, rose],
      [1.53, .75, .54, .88, jade],
      [1.95, -.85, .53, .95, gold],
      [2.12, 1.08, .72, .72, gold],
      [2.52, -.94, .69, 1, rose, true],
      [2.65, .94, .67, 1, rose, true]
    ];
    const shells = cues.map(([delay, side, height, size, color, heart]) => {
      const count = compact ? 44 : 76;
      const r = radius * size * (compact && heart ? .44 : 1);
      const dx = compact
        ? Math.sign(side) * (heart ? innerWidth * .412 : spread * (.92 + .08 * Math.abs(side)))
        : side * spread;
      const sparks = Array.from({length: count}, (_, i) => {
        const angle = (i + Math.random() * .35) * 2 * Math.PI / count;
        const inner = !heart && i % 3 === 0;
        const speed = r * (inner ? .43 : .85) * (.9 + Math.random() * .35);
        const horizontal = heart ? Math.sin(angle) ** 3 * r : Math.cos(angle) * speed;
        const vertical = heart ? r * (-13 * Math.cos(angle) + 5 * Math.cos(2 * angle)
          + 2 * Math.cos(3 * angle) + Math.cos(4 * angle)) / 16 : Math.sin(angle) * speed;
        return {
          dx: horizontal, dy: vertical, phase: Math.random() * 6.28,
          life: 1.05 + Math.random() * .55,
          tint: inner || i % 5 === 0 ? gold : color
        };
      });
      return {delay, dx, rise: height * y, sparks, heart, color};
    });

    function streak(ax, ay, bx, by, color, alpha, width) {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    }

    const flight = .72;
    function draw({dx, rise, sparks, heart, color}, age) {
      if (age < 0 || age > flight + 1.6) return;
      const t = age - flight;
      if (t < 0) {
        const u = age / flight;
        const height = v => y - rise * v * (1.65 - .65 * v);
        for (let i = 0; i < 16; i++) {
          const v = u - i * .012;
          if (v <= 0) break;
          const prev = Math.max(0, v - .012);
          streak(x + dx * prev, height(prev), x + dx * v, height(v), gold, 1 - i / 16, 2.5 - i * .12);
          if (i % 3 === 1) shine(x + dx * v + Math.sin(i * 4) * i, height(v) + i, gold, 9, .7);
        }
        shine(x + dx * u, height(u), gold, 22, 1);
        return;
      }

      const cx = x + dx, cy = y - rise;
      if (t < .3) shine(cx, cy, color, radius * (.35 + t), 1 - t / .3);
      // Air drag slows the outward motion while gravity bends each trail.
      const gravity = radius * (heart ? .09 : .32);
      const distance = s => 1 - Math.exp(-3.9 * s);
      const trail = heart ? .048 : .065;
      const points = [];
      for (let i = 0; i <= 5; i++) {
        const a = Math.max(0, t - i * trail);
        points.push({d: distance(a), fall: gravity * a * a});
      }
      for (let j = 0; j < sparks.length; j++) {
        const spark = sparks[j];
        if (t >= spark.life) continue;
        const opacity = 1 - (t / spark.life) ** 2;
        let px = cx + spark.dx * points[0].d;
        let py = cy + spark.dy * points[0].d + points[0].fall;
        const pulse = .5 + .5 * Math.sin(12 * t + spark.phase);
        if (j % 3 === 0) shine(px, py, spark.tint, (compact ? 6 : 9) + 10 * pulse, opacity);
        for (let i = 1; i < points.length; i++) {
          const q = points[i];
          const nx = cx + spark.dx * q.d;
          const ny = cy + spark.dy * q.d + q.fall;
          streak(px, py, nx, ny, spark.tint, opacity * (1 - (i - 1) / 5), i === 1 ? (heart ? 3.2 : 2.6) : 1.5);
          if (!q.d) break;
          px = nx;
          py = ny;
        }
      }
    }

    let frame;
    function clear() {
      cancelAnimationFrame(frame);
      canvas.remove();
      window.removeEventListener("pagehide", clear);
      window.removeEventListener("scroll", clear);
      motion.removeEventListener("change", clear);
    }
    const start = performance.now();
    function animate(now) {
      const elapsed = (now - start) / 1000;
      if (elapsed >= 5) return clear();
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const shell of shells) draw(shell, elapsed - shell.delay);
      frame = requestAnimationFrame(animate);
    }
    window.addEventListener("pagehide", clear);
    window.addEventListener("scroll", clear, {passive: true});
    motion.addEventListener("change", clear);
    frame = requestAnimationFrame(animate);
  }

  window.addEventListener("pageshow", celebrate, {once: true});
})();
