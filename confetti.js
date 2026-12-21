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
      const drift = Math.random() * 18 - 9;
      const spin = (i % 2 ? 1 : -1) * (360 + Math.random() * 540);
      Object.assign(piece.style, {
        position: "absolute",
        top: "-20px",
        left: Math.random() * 100 + "%",
        width: size + "px",
        height: size * 1.55 + "px",
        background: colors[i % colors.length],
        borderRadius: i % 3 ? "1px" : "50%"
      });
      layer.append(piece);
      piece.animate([
        { transform: "translate(0, 0) rotate(0deg) rotateX(0deg)" },
        { transform: `translate(${drift}vw, 52vh) rotate(${spin / 2}deg) rotateX(350deg)`, opacity: .95 },
        { transform: `translate(${drift / 2}vw, 105vh) rotate(${spin}deg) rotateX(700deg)`, opacity: 0 }
      ], { duration: 1800 + Math.random() * 950, delay: Math.random() * 550 });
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
