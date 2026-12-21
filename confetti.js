(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches || !Element.prototype.animate) return;

  function celebrate() {
    if (reducedMotion.matches) return;
    try {
      if (sessionStorage.getItem("wedding-confetti")) return;
      sessionStorage.setItem("wedding-confetti", "played");
    } catch {
      if (document.referrer.startsWith(location.origin + "/")) return;
    }

    const button = document.querySelector('.hero a[href="#schedule"]').getBoundingClientRect();
    const originX = button.left + button.width / 2;
    const originY = Math.min(button.top, innerHeight);
    if (originY <= 0) return;

    const layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.className = "confetti";
    layer.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:1000";
    document.body.append(layer);

    const colors = ["#59704a", "#a1ad80", "#cea34e", "#f1cf84", "#fffdf2"];
    const count = Math.min(110, Math.ceil(innerWidth / 9));
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      const size = 5 + Math.random() * 5;
      const spread = (Math.random() - .5) * Math.min(innerWidth, 1200);
      const rise = originY * (.35 + Math.random() * .58);
      const fall = innerHeight - originY + 30;
      const drift = (Math.random() - .5) * 80;
      const spin = (i % 2 ? 1 : -1) * (360 + Math.random() * 540);
      Object.assign(piece.style, {
        position: "absolute",
        opacity: 0,
        top: originY - size + "px",
        left: originX - size / 2 + "px",
        width: size + "px",
        height: size * 1.55 + "px",
        background: colors[i % colors.length],
        borderRadius: i % 3 ? "1px" : "50%"
      });
      layer.append(piece);
      // A quick launch slows at the peak, followed by a longer fluttering descent.
      piece.animate([
        {
          transform: "translate(0, 0) rotate(0deg) rotateX(0deg)",
          opacity: 1,
          easing: "cubic-bezier(.16,.7,.38,1)"
        },
        {
          offset: .32,
          transform: `translate(${spread * .8}px, ${-rise}px) rotate(${spin * .45}deg) rotateX(300deg)`,
          opacity: 1,
          easing: "ease-in"
        },
        {
          offset: .7,
          transform: `translate(${spread}px, ${(fall - rise) / 2}px) rotate(${spin * .75}deg) rotateX(560deg)`,
          opacity: .85
        },
        {
          transform: `translate(${spread + drift}px, ${fall}px) rotate(${spin}deg) rotateX(820deg)`,
          opacity: 0
        }
      ], { duration: 2200 + Math.random() * 750, delay: Math.random() * 300 });
    }

    function clear() {
      layer.remove();
      window.removeEventListener("pagehide", clear);
      reducedMotion.removeEventListener("change", clear);
    }
    window.addEventListener("pagehide", clear);
    reducedMotion.addEventListener("change", clear);
    window.setTimeout(clear, 3300);
  }

  window.addEventListener("pageshow", celebrate, { once: true });
})();
