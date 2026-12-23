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

  function showRsvp() {
    if (location.hash === "#rsvp") document.getElementById("rsvp").open = true;
  }
  showRsvp();
  window.addEventListener("hashchange", showRsvp);
})();
