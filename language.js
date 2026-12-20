(() => {
  const supported = ["en", "it"];
  const pageLanguage = document.documentElement.lang;
  const requested = new URLSearchParams(window.location.search).get("lang");
  const preferenceKey = "wedding-language";
  let preferred;

  // The language links work even if the browser blocks storage.
  if (requested === pageLanguage) {
    try {
      window.localStorage.setItem(preferenceKey, requested);
    } catch {}
    return;
  }

  // Keep direct links to the Italian page in Italian.
  if (pageLanguage === "it") return;

  try {
    preferred = window.localStorage.getItem(preferenceKey);
  } catch {}

  if (!supported.includes(preferred)) {
    const languages = navigator.languages?.length
      ? navigator.languages
      : [navigator.language || ""];
    preferred = languages
      .map(language => language.toLowerCase().split("-")[0])
      .find(language => supported.includes(language));
  }

  if (preferred === "it") {
    const destination = new URL("it/", window.location.href);
    destination.search = window.location.search;
    destination.hash = window.location.hash;
    window.location.replace(destination);
  }
})();
