(() => {
  const menu = document.querySelector("#sections");
  const toggle = document.querySelector(".menu-toggle");
  const compact = matchMedia("(max-width: 78rem)");

  function setMenu(open) {
    toggle.hidden = !compact.matches;
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = compact.matches && !open;
  }

  setMenu(false);
  compact.addEventListener("change", () => setMenu(false));
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && compact.matches && !menu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Reuse the translated links so the sidebar and header always match.
  const carpet = document.querySelector(".couple-rail");
  const header = document.querySelector(".site-header");
  const sidebar = document.createElement("div");
  sidebar.className = "section-index";
  const picker = document.createElement("button");
  picker.type = "button";
  picker.className = "section-picker";
  picker.setAttribute("aria-controls", "section-links");
  const links = menu.cloneNode(true);
  links.id = "section-links";
  links.hidden = false;
  links.setAttribute("aria-label", document.documentElement.lang === "it" ? "Indice" : "Page sections");
  sidebar.append(picker, links);
  header.after(sidebar);

  const items = Array.from(links.querySelectorAll("a"), link => ({
    link,
    original: menu.querySelector('a[href="' + link.hash + '"]'),
    section: document.getElementById(link.hash.slice(1))
  }));
  const wide = matchMedia("(min-width: 80rem)");
  function expand(open) {
    picker.setAttribute("aria-expanded", String(open));
  }
  expand(false);
  picker.addEventListener("click", () => expand(picker.getAttribute("aria-expanded") !== "true"));
  links.addEventListener("click", event => {
    if (event.target.closest("a")) expand(false);
  });
  function closeOutside(event) {
    if (!sidebar.contains(event.target)) expand(false);
  }
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
  sidebar.addEventListener("keydown", event => {
    if (event.key === "Escape" && !wide.matches) {
      expand(false);
      picker.focus();
    }
  });
  wide.addEventListener("change", () => expand(false));

  let current;
  function trackSection() {
    const barHeight = carpet.offsetHeight;
    const hide = header.getBoundingClientRect().bottom > barHeight;
    if (sidebar.hidden !== hide) {
      sidebar.hidden = hide;
      if (hide) expand(false);
    }
    const threshold = Math.max(barHeight + 80, innerHeight * .2);
    let active = items[0];
    for (const item of items) {
      if (item.section.getBoundingClientRect().top <= threshold) active = item;
    }
    // A short final section may never reach the top of a tall screen.
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      active = items[items.length - 1];
    }
    if (active === current) return;
    current = active;
    for (const {link, original} of items) {
      for (const anchor of [link, original]) {
        if (link === active.link) anchor.setAttribute("aria-current", "location");
        else anchor.removeAttribute("aria-current");
      }
    }
    picker.textContent = active.link.textContent;
  }
  trackSection();
  window.addEventListener("scroll", trackSection, { passive: true });
  window.addEventListener("resize", trackSection);
  window.addEventListener("pageshow", trackSection);
  if (window.ResizeObserver) new ResizeObserver(trackSection).observe(document.body);

  function showRsvp() {
    if (location.hash === "#rsvp") document.getElementById("rsvp").open = true;
  }
  showRsvp();
  window.addEventListener("hashchange", showRsvp);
})();
