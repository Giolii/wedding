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
      if (sessionStorage.getItem("wedding-fireworks")) return;
      sessionStorage.setItem("wedding-fireworks", "played");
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

    const narrow = innerWidth < 600;
    const spread = narrow ? innerWidth * .38 : Math.min(innerWidth * .29, 430);
    const radius = Math.min(innerWidth * (narrow ? .14 : .2), y * .23, 155);
    const gold = "#c1882d";
    const colors = [gold, "#60815f", "#ba6851"];
    const count = narrow ? 36 : 60;
    const shells = [-1, 1, -.82, .88].map((side, i) => ({
      delay: i * .43,
      dx: side * spread,
      rise: y * [.54, .67, .78, .48][i],
      sparks: Array.from({length: count}, (_, j) => {
        const angle = (j + Math.random() * .6) * 2 * Math.PI / count;
        const speed = radius * (.45 + Math.random() * .65);
        return {
          dx: Math.cos(angle) * speed,
          dy: Math.sin(angle) * speed,
          life: 1 + Math.random() * .65,
          color: j % 3 ? colors[i % colors.length] : "#e2ab45"
        };
      })
    }));

    function streak(ax, ay, bx, by, color, alpha, width) {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    }

    // The shells slow as they rise. After the burst, drag slows the sparks
    // while gravity bends their trails down toward the ground.
    function draw(shell, age) {
      if (age < 0) return;
      const {dx, rise, sparks} = shell;
      const t = age - .8;
      if (t < 0) {
        const u = age / .8;
        const height = v => y - rise * v * (1.65 - .65 * v);
        for (let i = 0; i < 10; i++) {
          const v = u - i * .014;
          if (v <= 0) break;
          const prev = Math.max(0, v - .014);
          streak(x + dx * prev, height(prev), x + dx * v, height(v), gold, 1 - i / 10, i ? 1.8 : 3.5);
        }
        return;
      }
      const distance = s => 1 - Math.exp(-3.5 * s);
      const fall = s => radius * .34 * s * s;
      const cx = x + dx, cy = y - rise;
      for (const spark of sparks) {
        if (t >= spark.life) continue;
        const opacity = 1 - (t / spark.life) ** 2;
        for (let i = 0; i < 4; i++) {
          const a = t - i * .055;
          if (a <= 0) break;
          const b = Math.max(0, a - .055);
          streak(cx + spark.dx * distance(b), cy + spark.dy * distance(b) + fall(b),
            cx + spark.dx * distance(a), cy + spark.dy * distance(a) + fall(a),
            spark.color, opacity * (1 - i / 4), i ? 1.7 : 3);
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
      if (elapsed >= 3.75) return clear();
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
