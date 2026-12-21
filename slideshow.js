(() => {
  const photos = document.querySelector(".hero-photos");
  const toggle = document.querySelector(".photo-toggle");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const firstPhoto = new URL(photos.firstElementChild.src);
  const queue = [
    "black-tie", "bridge", "lanterns", "steps", "surf", "canyon",
    "fireplace", "spa", "temple", "celebration", "ornament", "sunset"
  ];
  let visible = false;
  let paused = false;
  let loading = false;
  let timer;

  function canPlay() {
    return visible && !document.hidden && !paused && !motion.matches;
  }

  function schedule() {
    clearTimeout(timer);
    toggle.hidden = motion.matches || queue.length < 2;
    if (canPlay() && queue.length > 1 && !loading) {
      timer = setTimeout(advance, 6000);
    }
  }

  async function advance() {
    if (!canPlay()) return;
    loading = true;
    const next = new Image();
    next.alt = "";
    next.src = new URL(queue[0] + ".webp" + firstPhoto.search, firstPhoto).href;
    try {
      await next.decode();
      if (!canPlay()) return;

      const current = photos.firstElementChild;
      photos.append(next);
      const fade = next.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 1600,
        easing: "ease-in-out"
      });
      await fade.finished;
      current.remove();
      queue.push(queue.shift());
    } catch {
      next.remove();
      queue.shift();
    } finally {
      loading = false;
      schedule();
    }
  }

  if (navigator.connection?.saveData || !Element.prototype.animate) return;
  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.textContent = paused ? "▶" : "Ⅱ";
    toggle.setAttribute("aria-label", paused ? toggle.dataset.play : toggle.dataset.pause);
    schedule();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(photos);
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", schedule);
})();
