(() => {
  const rail = document.createElement("div");
  rail.className = "couple-rail";
  rail.setAttribute("aria-hidden", "true");

  // Draw both profiles in the same coordinates, then mirror the bride.
  const face = (bride) => `
    <path fill="url(#skin)" d="M39 57Q32 18 70 18Q101 18 102 48L103 55Q110 60 103 62L103 68Q102 86 80 86Q51 85 39 57Z"/>
    <ellipse cx="82" cy="68" rx="9" ry="5" fill="#ee9180" opacity=".62" stroke="none"/>
    <path d="M79 45Q86 40 93 45" fill="none" stroke-width="2.6"/>
    <g class="eyes-open">
      <ellipse cx="89" cy="55" rx="3.3" ry="5" fill="#382625"/>
      <circle cx="90" cy="53" r="1.4" fill="white" stroke="none"/>
      ${bride ? '<path d="M88 53Q83 53 82 49" fill="none"/>' : ""}
      <path d="M92 70Q96 74 100 70" fill="none"/>
    </g>
    <g class="eyes-closed">
      <path d="M82 54Q88 60 94 54" fill="none" stroke-width="2.6"/>
      <path d="M102 67Q113 69 104 72L101 72" fill="#c75a57" stroke="#ac4645"/>
    </g>
    <path d="M48 56C35 43 31 66 47 67" fill="#edac89"/>
  `;
  rail.innerHTML = `
    <svg viewBox="0 0 220 208" fill="none" stroke="#493534" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="skin" x2=".8" y2="1">
          <stop stop-color="#ffdab1"/><stop offset="1" stop-color="#efa47e"/>
        </linearGradient>
        <linearGradient id="silk" x2="1" y2=".2">
          <stop stop-color="#e1e5df"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#efe9df"/>
        </linearGradient>
        <g id="blossom" stroke="none">
          <path fill="#fff8ed" d="M0-3C-5-12-10-3-5 0C-13 6-3 9 0 5C4 11 11 5 6 0C12-6 3-10 0-3"/>
          <circle r="2.6" fill="#dba253"/>
        </g>
      </defs>
      <g class="groom">
        <ellipse cx="61" cy="191" rx="40" ry="5" fill="#556048" opacity=".13" stroke="none"/>
        <path fill="#242731" d="M43 128L43 182H57L65 147L72 182H86L82 128Z"/>
        <path fill="#191c22" d="M42 180H58Q71 184 65 189H41ZM71 180H86Q103 183 95 189H71Z"/>
        <path fill="#292e36" d="M49 82Q29 87 29 109L27 133L40 135L43 113L39 144L66 145L73 136L79 144L89 140L85 93L73 82Z"/>
        <path fill="#fffdf4" d="M54 83L74 124L80 85Z"/>
        <path fill="#464b54" d="M49 86L46 98L55 99L52 105L74 127L58 84ZM79 85L74 126L86 103L82 98L87 96Z"/>
        <path fill="#18181d" d="M70 91L60 86L61 98L70 94L79 99V86Z"/>
        <circle cx="72" cy="132" r="2" fill="#d1ac6f"/>
        <path fill="#fff" d="M27 129L40 131V136L27 134Z"/>
        <path fill="#efae86" d="M28 134Q25 147 36 144Q42 142 39 136Z"/>
        <path fill="#506f50" d="M47 103L40 91L48 95L51 88L52 103Z"/>
        <use href="#blossom" transform="translate(48 99) scale(.65)"/>
        <path fill="#292e36" d="M82 99Q86 116 99 119L96 131Q76 128 73 112"/>
        <path fill="#fff" d="M97 118L102 119L100 131L95 131Z"/>
        <path fill="#f5bc94" d="M101 119Q114 116 114 125Q113 132 100 130Z"/>
        <g class="head">
          ${face(false)}
          <path fill="#352a2a" d="M42 50L50 58L51 43Q62 42 65 30C85 40 104 30 100 12Q94 18 83 14Q92 12 91 5C74 14 49 0 36 21Q20 25 30 53L38 64Q31 48 42 50Z"/>
          <path stroke="#725045" stroke-width="3" d="M38 35Q40 17 65 20Q75 22 85 21M34 39L34 44"/>
          <path stroke="#b4775e" stroke-width="1.5" d="M65 76L67 79M71 79L72 81M78 80L79 82M85 80L86 82"/>
        </g>
      </g>
      <g class="bride">
        <g transform="translate(220 0) scale(-1 1)">
          <ellipse cx="60" cy="191" rx="52" ry="6" fill="#556048" opacity=".13" stroke="none"/>
          <path fill="#faffff" opacity=".85" stroke="#a0afa1" d="M27 32Q2 56 13 108Q20 154 4 178Q22 194 50 177L60 51Z"/>
          <path fill="#442e2b" d="M29 28Q14 49 26 73Q36 88 26 105Q44 125 59 104L78 57Z"/>
          <path fill="#f8c19c" d="M58 78L51 92Q40 95 39 116L52 117L58 104L80 110L83 93L74 79Z"/>
          <path fill="url(#silk)" stroke="#8d968a" d="M47 101Q57 91 69 104Q77 93 84 101L78 121Q100 146 108 183Q70 199 9 184Q25 174 35 138L53 120Z"/>
          <path stroke="#c5cdc1" d="M60 129Q55 166 39 181M69 131Q77 165 72 186M79 135Q90 161 91 182"/>
          <path fill="#abc1a3" stroke="#6b836a" d="M52 117H79V123H52Z"/>
          <path fill="#fac49e" d="M79 97Q85 96 86 106Q89 116 105 118Q116 124 106 130Q81 129 76 108"/>
          <path fill="#fac49e" d="M43 98Q35 103 33 126Q38 137 45 126L51 107"/>
          <path stroke="#588059" stroke-width="5" d="M32 116L44 140M42 114L38 140"/>
          <path fill="#669173" stroke="#487053" d="M35 120Q17 122 16 106Q28 106 35 120M38 119Q54 116 55 99Q42 99 38 119"/>
          <circle fill="#ed9a89" stroke="#cb756a" cx="30" cy="107" r="8"/>
          <use href="#blossom" transform="translate(41 107)"/>
          <use href="#blossom" transform="translate(31 117) scale(.84)"/>
          <circle fill="#eba195" stroke="#cc766f" cx="44" cy="118" r="6"/>
          <g class="head">
            ${face(true)}
            <path fill="#412c2a" d="M42 51Q22 54 43 70Q49 86 32 94Q38 85 27 68C8 32 42 2 74 16Q103 15 104 47Q89 43 78 26Q75 43 52 48L48 59Z"/>
            <path stroke="#805344" stroke-width="3" d="M34 41Q44 21 67 23M54 40Q63 39 70 31M84 23Q89 32 96 35"/>
            <path fill="#fff" stroke="#b18b56" d="M44 65Q37 76 44 76Q51 76 44 65Z"/>
            <path fill="#708765" stroke="none" d="M30 43Q10 41 14 28L25 34L21 20L33 29L47 13L42 30Z"/>
            <use href="#blossom" transform="translate(27 41) scale(.8)"/>
            <use href="#blossom" transform="translate(33 30)"/>
            <use href="#blossom" transform="translate(45 24) scale(.65)"/>
          </g>
        </g>
      </g>
      <g class="kiss-heart" fill="#ce5b64" stroke="#a73f50">
        <path d="M110 33C105 29 88 19 96 9Q103 2 110 12Q117 2 124 9C132 19 115 29 110 33Z"/>
        <path stroke="#ffddd5" stroke-width="3" d="M99 15Q99 11 103 11"/>
        <path stroke="#c28b44" d="M86 12L80 8M86 22L79 24M134 12L140 8M134 22L141 24"/>
      </g>
    </svg>`;
  document.body.append(rail);

  const groom = rail.querySelector(".groom");
  const bride = rail.querySelector(".bride");
  const heads = rail.querySelectorAll(".head");
  const heart = rail.querySelector(".kiss-heart");
  const clamp = n => Math.min(1, Math.max(0, n));
  let frame;
  function render() {
    frame = null;
    if (!rail.offsetWidth) return;
    const range = document.documentElement.scrollHeight - innerHeight;
    const progress = range > 0 ? clamp(scrollY / range) : 0;
    const remaining = 1 - clamp(progress / .955);
    const travel = Math.max(0, rail.clientHeight * 110 / rail.clientWidth - 104);
    const offset = remaining * travel;
    // Separate their paths before their silhouettes reach the same height.
    const center = 44 * clamp((offset - 85) / 120) - 6 * clamp(offset / 22);
    groom.setAttribute("transform", `translate(${center} ${-offset})`);
    bride.setAttribute("transform", `translate(${-center} ${offset})`);
    const lean = clamp((progress - .945) / .045);
    for (const head of heads) head.setAttribute("transform", `translate(${lean * 4} 0)`);
    rail.classList.toggle("kissing", lean > .65);
    const reveal = clamp((progress - .98) / .02);
    heart.setAttribute("transform", `translate(110 -8) scale(${reveal * (rail.clientWidth < 100 ? 1.6 : 1)}) translate(-110 -35)`);
  }
  function update() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  render();
  window.addEventListener("scroll", update, {passive: true});
  window.addEventListener("resize", update);
  window.addEventListener("pageshow", update);
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    observer.observe(rail);
  }
})();
