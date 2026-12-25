(() => {
  const rail = document.querySelector(".couple-rail");

  // Draw both profiles in the same coordinates, then mirror the bride.
  const face = (bride) => `
    <path fill="url(#skin)" d="M39 57Q32 18 70 18Q101 18 102 48Q104 58 103 68Q102 86 80 86Q51 85 39 57Z"/>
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
  const legs = bride => [0, 1].map(i => `
    <g class="leg">
      <path stroke-width="17"/>
      <path stroke="${bride ? "#fac49e" : i ? "#343842" : "#23262e"}" stroke-width="13"/>
      <path class="shoe" fill="${bride ? "#fff7e7" : "#191c22"}"
            d="M-8 0H7Q18 3 16 9H-8Z"/>
    </g>`).join("");

  // Formal portraits facing the couple. Each hand pivots at the elbow.
  const clappingArm = (suit, near) => `
      <g transform="translate(${near ? "43 125" : "92 137"})">
        <g class="clap">
          <path stroke-width="19" d="M0 0H40"/>
          <path stroke="${suit}" stroke-width="15" d="M0 0H40"/>
          <path stroke="#fffaf0" stroke-width="11" d="M38 0H43"/>
          <path fill="url(#skin)" d="M42-6L50-9Q55-10 54-6H62Q71-5 64 4Q59 8 42 6Z"/>
        </g>
      </g>`;

  const parent = (mother, brideSide = false) => {
    const blonde = mother && brideSide;
    const glasses = mother !== brideSide;
    const suit = blonde ? "#183d40" : mother ? "#435880" : brideSide ? "#374160" : "#202e4a";
    return `
      <g transform="translate(${mother ? 81 : 0} ${mother ? 33 : 19}) scale(${mother ? .82 : .895})">
        <ellipse cx="58" cy="191" rx="42" ry="5" fill="#556048" opacity=".14" stroke="none"/>
        <path fill="#262330" d="M34 170H52L62 186Q64 192 32 189ZM67 170H82L96 185Q98 191 66 189Z"/>
        ${mother ? `
          <path fill="${blonde ? "#103537" : "#303f63"}" d="M39 120L26 179Q63 189 97 179L78 120Z"/>
          <path fill="${blonde ? "#dba962" : "#93715a"}" d="M22 37Q11 52 16 98L56 90L58 42Z"/>` : `
          <path fill="#182238" d="M33 130H83L86 181H64L57 145L54 181H31Z"/>`}
        <path stroke-width="14" stroke="${suit}" d="M76 101L92 137"/>
        ${clappingArm(suit, false)}
        <path fill="${suit}" d="M45 80Q20 85 29 126L32 145H88L86 99Q85 85 71 80Z"/>
        ${mother ? `
          <path stroke="#fff1ce" stroke-width="5" stroke-dasharray="${blonde ? "1 6" : "none"}" d="M43 85Q59 118 77 86"/>
          <use href="#blossom" transform="translate(43 95) scale(.8)"/>` : `
          <path fill="#fffdf6" d="M43 84L70 126L80 83Z"/>
          <path fill="${brideSide ? "#668977" : "#8f3d4d"}" d="M61 91L70 98L77 91V115L70 126Z"/>
          <path fill="#384864" d="M43 82L37 96L46 98L43 105L70 130Z"/>`}
        <path fill="url(#skin)" d="M25 48Q20 12 60 11Q101 10 100 54Q102 59 101 64Q96 93 63 87Q31 84 25 48Z"/>
        ${blonde ? `
          <path fill="#edc47a" d="M74 19Q85 34 101 43Q102 15 78 11C43-3 13 15 17 55Q21 84 7 89Q22 102 41 87Q31 83 35 51Q57 46 74 19Z"/>
          <path stroke="#ffedbd" stroke-width="5" d="M29 42Q33 18 62 13M30 65Q32 83 22 87"/>
          <circle cx="38" cy="68" r="5" fill="#fff4de"/>
          <path stroke-width="3" d="M54 42Q62 37 70 41M83 41Q89 37 97 42"/>` : mother ? `
          <path fill="#aa8060" d="M26 69Q0 33 34 13Q78-9 101 34Q88 33 73 21Q60 43 37 45Z"/>
          <path stroke="#e8cb99" stroke-width="5" d="M23 42Q29 15 68 13"/>
          <circle cx="33" cy="67" r="5" fill="#fff7e4"/>` : `
          <path fill="${brideSide ? "#111113" : "#d2d3cf"}" stroke="${brideSide ? "#111113" : "#878583"}" d="M33 60Q12 36 41 18Q33 27 44 38L37 55Z"/>
          <path stroke="#797270" stroke-width="4" d="M50 42L66 39M85 39L96 41"/>`}
        ${glasses ? `
          <g stroke="${brideSide ? "#202537" : "#584a4a"}" stroke-width="${brideSide ? 5 : 3}" fill="#ffffff44">
            <rect x="45" y="43" width="30" height="19" rx="${brideSide ? 5 : 8}"/>
            <rect x="81" y="43" width="22" height="19" rx="${brideSide ? 5 : 8}"/>
            <path d="M75 49H81M45 48L32 44"/>
          </g>` : ""}
        <path stroke-width="4" d="M57 54Q63 47 68 54M86 53Q91 47 95 53"/>
        <ellipse cx="55" cy="66" rx="9" ry="4" stroke="none" fill="#eb8b73"/>
        <path fill="#fff" d="M66 67Q78 71 91 66Q83 86 66 67Z"/>
        <path stroke-width="15" stroke="${suit}" d="M34 103L43 125"/>
        ${clappingArm(suit, true)}
      </g>`;
  };

  const relative = (role, x, size, suit, hair) => {
    const niece = role === "niece";
    const child = niece || role === "nephew";
    const waves = role === "girlfriend";
    const brideSister = role === "bride-sister";
    const dress = niece || role === "girlfriend" || role.endsWith("sister");
    const ponytail = role === "ponytail-sister";
    const bun = niece || role === "updo-sister";
    const fullBeard = role === "brother-in-law";
    return `
      <g class="relative ${role}"
         transform="translate(${x} ${190 * (1 - size)}) scale(${size})">
        <ellipse cx="60" cy="191" rx="43" ry="5" fill="#556048" opacity=".14" stroke="none"/>
        <path fill="#282333" d="M33 171H51L63 187Q52 192 32 189ZM67 171H82L97 187Q85 192 65 189Z"/>
        ${dress ? `
          <path fill="${suit}" d="M38 118Q27 151 18 181Q57 191 100 181L78 118Z"/>
          <path stroke="#fff" opacity=".25" d="M48 138L38 178M66 140L74 179"/>
          ${waves ? `<path fill="${hair}" d="M23 27C-3 53 22 58 5 85Q-8 110 21 125Q12 115 35 106L65 42Z"/>` : niece ? "" : ponytail ? `
            <path fill="${hair}" d="M32 29C-7 17 10 79 0 112Q25 107 22 63Q21 46 34 42Z"/>
            <path stroke="#ad7955" stroke-width="3" d="M20 37Q12 45 13 73L10 94"/>
            <path stroke="#241f22" stroke-width="7" d="M24 27L21 44"/>` : bun ? `<circle fill="${hair}" cx="21" cy="28" r="20"/>` :
            `<path fill="${hair}" d="M21 35C-5 57 22 68 7 89Q-3 109 18 123Q40 127 55 115L87 76L79 26Z"/>`}` :
          `<path fill="${child ? "#354363" : suit}" d="M32 129H85L89 181H66L58 144L53 181H30Z"/>`}
        <path stroke-width="14" stroke="${suit}" d="M76 101L92 137"/>
        ${clappingArm(suit, false)}
        <path fill="${suit}" d="M44 80Q20 86 29 126L31 139H90L86 100Q85 85 72 80Z"/>
        ${waves ? `
          <path fill="url(#skin)" d="M78 82Q50 75 34 86Q24 94 29 110Z"/>
          <path stroke="#8c0c27" stroke-width="5" d="M32 130H87M44 111L77 92M52 118L78 96"/>` : dress ? `
          <path stroke="#eac891" stroke-width="4" d="M32 130H87M43 85Q59 111 79 85"/>
          <use href="#blossom" transform="translate(61 98) scale(.68)"/>` : `
          <path fill="#fffaf4" d="M44 82L71 129L81 82Z"/>
          ${role === "tie-brother-in-law" ? `
            <path fill="#10262f" d="M57 89H78L72 98L75 114L71 126L62 109L66 98Z"/>
            <use href="#blossom" transform="translate(40 96) scale(.85)"/>` : `
          <path fill="${child ? "#a83842" : "#242737"}" d="M69 93L55 87V101L69 96L82 101V87Z"/>`}`}
        <g transform="${child ? "translate(-18 -32) scale(1.32)" : ""}">
          ${niece ? `<path fill="${hair}" d="M48 18Q32-14 11 2Q-2 12 5 44Q10 22 38 26Z"/><use href="#blossom" transform="translate(40 12) scale(1.4)"/>` : ""}
          <path fill="url(#skin)" d="M25 47Q20 10 63 11Q101 10 101 54Q102 59 101 64${waves ? "Q99 81 77 90L62 87" : "Q98 92 62 87"}Q28 84 25 47Z"/>
          <path fill="${hair}" d="${dress ?
            (waves ? "M40 59C25 72 55 95 22 114C36 90 4 86 19 58C-2 14 53-10 84 14Q97 20 100 36Q82 32 75 20Q71 43 40 45Z" :
            brideSister ? "M16 123C44 102 3 91 17 68C26 51 8 42 24 22Q38 3 59 7Q92 6 100 36Q68 30 53 19Q35 39 42 57C51 79 26 83 42 104Q42 119 16 123Z" :
            ponytail ? "M31 64C2 28 42-9 83 15Q95 20 100 34Q78 15 66 34Q56 48 43 50L39 61Z" : bun ? "M29 63Q2 26 41 10Q76-5 101 37Q79 32 72 21Q58 41 36 47Z" :
            `M25 112C8 74 6 18 44 10Q87-5 100 39Q84 37 75 20Q58 43 41 45L44 107L32 96Z`) :
            child ? "M28 63Q10 49 24 23Q33 4 54 9Q85-5 102 26L98 43L85 24Q89 36 76 42L74 26Q65 39 41 41Z" :
            fullBeard ? "M28 55Q12 26 39 18Q72-8 105 12Q104 35 68 28L45 33L38 55Z" :
            "M29 57Q10 20 49 9Q81 2 102 30L50 27L39 54Z"}"/>
          ${waves ? `<path stroke="#72505a" stroke-width="4" d="M25 42Q49 34 62 17M27 62Q24 70 32 84"/>
            <path stroke="#562838" stroke-width="3" d="M53 42Q60 37 68 40M83 39L95 41"/>` : ""}
          ${brideSister ? `<path stroke="#845539" stroke-width="3" d="M47 17Q24 27 30 53C39 72 14 79 30 98Q36 109 27 115M60 15L86 27"/>
            <use href="#blossom" transform="translate(32 39) scale(.85)"/>` : ""}
          ${ponytail ? `<path stroke="#b4825d" stroke-width="3" d="M28 34Q47 9 77 16M29 41Q45 37 65 23M32 49L49 42"/>` : ""}
          ${role === "groom-brother-in-law" ? `
            <path stroke="#a9aaab" stroke-width="4" d="M29 44L32 34M36 38L39 30M49 17L54 14M63 16L68 14"/>
            <path fill="#66524a" d="M66 65Q78 56 93 65L81 63Z"/>` : ""}
          <path stroke="#fff" opacity=".22" stroke-width="4" d="M31 31Q39 18 57 16"/>
          ${dress ? `<circle cx="41" cy="66" r="5" fill="#ffe7b1"/>` : child ? "" : `
            ${fullBeard ?
              `<path fill="${hair}" d="M34 45Q46 76 63 66Q80 56 99 68L102 61Q103 93 66 90Q32 86 34 45Z"/>` :
              `<path fill="${hair}" opacity=".32" d="M36 57Q46 81 69 82Q90 86 100 70Q95 92 63 87Q39 82 36 57Z"/>`}
            <path stroke="${hair}" stroke-width="5" d="M52 42L69 40M84 40L96 42"/>`}
          <path stroke="${role === "nephew" ? "#284e39" : "#493534"}" stroke-width="4"
                d="${waves ? "M51 49L56 52Q63 45 70 52M84 51Q90 45 97 51" : child ? "M55 53Q60 47 65 53M85 53Q90 47 95 53" : "M55 54Q62 46 69 54M85 53Q91 46 96 53"}"/>
          <ellipse cx="55" cy="63" rx="8" ry="4" fill="#ed8b75" stroke="none"/>
          ${role === "brother" ? '<circle cx="62" cy="65" r="2.6" fill="#502e25" stroke="none"/>' : ""}
          <path fill="white" stroke="${waves ? "#942241" : "#493534"}" d="${brideSister ? "M63 66Q78 70 93 66C89 82 68 82 63 66Z" : waves ? "M60 65Q76 69 93 63Q80 89 60 65Z" : "M66 67Q80 71 93 66Q82 86 66 67Z"}"/>
        </g>
        <path stroke-width="15" stroke="${suit}" d="M34 103L43 125"/>
        ${clappingArm(suit, true)}
      </g>`;
  };

  const pairHeart = x => `<path transform="translate(${x} -14)" fill="#c96870" stroke="none"
    d="M0 11C-25-4-8-17 0-7C8-17 25-4 0 11Z"/>`;

  rail.innerHTML = `
    <svg viewBox="0 -58 220 286" fill="none" stroke="#493534" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
      <g class="families">
        <g class="family">
          <g class="parents" data-edge="200">${pairHeart(94)}${parent(false)}${parent(true)}</g>
          <g data-edge="465">
            ${pairHeart(353)}
            ${relative("ponytail-sister", 263, .82, "#673848", "#412e29")}
            ${relative("tie-brother-in-law", 344, .9, "#14282b", "#211f20")}
          </g>
          <g data-edge="776">
            ${pairHeart(636)}
            ${relative("updo-sister", 510, .87, "#064250", "#261e1d")}
            ${relative("groom-brother-in-law", 654, .91, "#102523", "#484747")}
            ${relative("niece", 601, .49, "#fffdf3", "#68473b")}
          </g>
        </g>
        <g transform="translate(220 0) scale(-1 1)">
          <g class="family">
            <g class="parents bride-parents" data-edge="200">${pairHeart(94)}${parent(false, true)}${parent(true, true)}</g>
            <g data-edge="451">
              ${pairHeart(345)}
              ${relative("brother", 243, .9, "#262936", "#322521")}
              ${relative("girlfriend", 340, .83, "#b81531", "#30202a")}
            </g>
            <g data-edge="772">
              ${pairHeart(637)}
              ${relative("brother-in-law", 514, .91, "#50435d", "#603d30")}
              ${relative("bride-sister", 660, .84, "#384e79", "#352321")}
              ${relative("nephew", 605, .5, "#7596bc", "#402a22")}
            </g>
          </g>
        </g>
      </g>
      <g class="groom">
        <ellipse cx="61" cy="191" rx="40" ry="5" fill="#556048" opacity=".13" stroke="none"/>
        ${legs(false)}
        <g class="torso">
          <path fill="#292e36" d="M49 82Q40 85 43 113L39 144L66 145L73 136L79 144L89 140L85 93L73 82Z"/>
          <path fill="#fffdf4" d="M54 83L74 124L80 85Z"/>
          <path fill="#464b54" d="M49 86L46 98L55 99L52 105L74 127L58 84ZM79 85L74 126L86 103L82 98L87 96Z"/>
          <path fill="#18181d" d="M70 91L60 86L61 98L70 94L79 99V86Z"/>
          <circle cx="72" cy="132" r="2" fill="#d1ac6f"/>
          <g class="back-arm">
            <path fill="#292e36" d="M48 87Q30 85 29 109L27 133L40 135L46 107"/>
            <path fill="#fff" d="M27 129L40 131V136L27 134Z"/>
            <path fill="#efae86" d="M28 134Q25 147 36 144Q42 142 39 136Z"/>
        </g>
        <path fill="#506f50" d="M47 103L40 91L48 95L51 88L52 103Z"/>
        <use href="#blossom" transform="translate(48 99) scale(.65)"/>
        <g class="front-arm">
          <path fill="#292e36" d="M82 99Q86 116 99 119L96 131Q76 128 73 112"/>
          <path fill="#fff" d="M97 118L102 119L100 131L95 131Z"/>
          <path fill="#f5bc94" d="M101 119Q114 116 114 125Q113 132 100 130Z"/>
        </g>
        <g class="head">
          ${face(false)}
          <path fill="#352a2a" d="M42 50L50 58L51 43Q62 42 65 30C85 40 104 30 100 12Q94 18 83 14Q92 12 91 5C74 14 49 0 36 21Q20 25 30 53L38 64Q31 48 42 50Z"/>
          <path stroke="#725045" stroke-width="3" d="M38 35Q40 17 65 20Q75 22 85 21M34 39L34 44"/>
          <path stroke="#b4775e" stroke-width="1.5" d="M65 76L67 79M71 79L72 81M78 80L79 82M85 80L86 82"/>
        </g>
        </g>
      </g>
      <g class="bride">
        <g transform="translate(220 0) scale(-1 1)">
          <ellipse cx="60" cy="191" rx="52" ry="6" fill="#556048" opacity=".13" stroke="none"/>
          ${legs(true)}
          <g class="torso">
            <path class="veil" fill="#faffff" opacity=".85" stroke="#a0afa1" d="M27 32Q2 56 13 108Q20 154 4 178Q22 194 50 177L60 51Z"/>
            <path fill="#442e2b" d="M29 28Q14 49 26 73Q36 88 26 105Q44 125 59 104L78 57Z"/>
            <path fill="#f8c19c" d="M58 78L51 92Q40 95 39 116L52 117L58 104L80 110L83 93L74 79Z"/>
            <g class="dress">
              <path fill="url(#silk)" stroke="#8d968a" d="M47 101Q57 91 69 104Q77 93 84 101L78 121Q100 146 108 183Q70 199 9 184Q25 174 35 138L53 120Z"/>
              <path stroke="#c5cdc1" d="M60 129Q55 166 39 181M69 131Q77 165 72 186M79 135Q90 161 91 182"/>
          </g>
          <path fill="#abc1a3" stroke="#6b836a" d="M52 117H79V123H52Z"/>
          <g class="front-arm">
            <path fill="#fac49e" d="M79 97Q85 96 86 106Q89 116 105 118Q116 124 106 130Q81 129 76 108"/>
          </g>
          <g class="back-arm">
            <path fill="#fac49e" d="M43 98Q35 103 33 126Q38 137 45 126L51 107"/>
            <path stroke="#588059" stroke-width="5" d="M32 116L44 140M42 114L38 140"/>
            <path fill="#669173" stroke="#487053" d="M35 120Q17 122 16 106Q28 106 35 120M38 119Q54 116 55 99Q42 99 38 119"/>
            <circle fill="#ed9a89" stroke="#cb756a" cx="30" cy="107" r="8"/>
            <use href="#blossom" transform="translate(41 107)"/>
            <use href="#blossom" transform="translate(31 117) scale(.84)"/>
            <circle fill="#eba195" stroke="#cc766f" cx="44" cy="118" r="6"/>
          </g>
          <g class="head">
            ${face(true)}
            <path fill="#412c2a" d="M42 51Q22 54 43 70Q49 86 32 94Q38 85 27 68C8 32 42 2 74 16Q103 15 104 47Q89 43 78 26Q75 43 52 48L48 59Z"/>
            <path stroke="#805344" stroke-width="3" d="M34 41Q44 21 67 23M54 40Q63 39 70 31M84 23Q89 32 96 35"/>
            <path fill="#fff" stroke="#b18b56" d="M44 65Q37 76 44 76Q51 76 44 65Z"/>
            <g class="blusher" stroke="#a5b4ad">
              <path fill="#fff" fill-opacity=".55"/>
              <path stroke="#fff" stroke-width="3" opacity=".8"/>
              <path stroke="#fff" stroke-width="4" stroke-dasharray="1 7"/>
            </g>
            <path fill="#708765" stroke="none" d="M30 43Q10 41 14 28L25 34L21 20L33 29L47 13L42 30Z"/>
            <use href="#blossom" transform="translate(27 41) scale(.8)"/>
            <use href="#blossom" transform="translate(33 30)"/>
            <use href="#blossom" transform="translate(45 24) scale(.65)"/>
          </g>
          </g>
        </g>
      </g>
      <g class="lifting-arm" visibility="hidden">
        <path stroke-width="16"/>
        <path stroke="#292e36" stroke-width="12"/>
        <g class="hand">
          <path fill="#fff" d="M-12-6H-6V6H-12Z"/>
          <path fill="#f5bc94" d="M-6-5Q-1-12 1-6Q9-6 6 1Q5 6-6 5Z"/>
        </g>
      </g>
      <g class="kiss-heart" fill="#ce5b64" stroke="#a73f50">
        <path d="M110 33C105 29 88 19 96 9Q103 2 110 12Q117 2 124 9C132 19 115 29 110 33Z"/>
        <path stroke="#ffddd5" stroke-width="3" d="M99 15Q99 11 103 11"/>
        <path stroke="#c28b44" d="M86 12L80 8M86 22L79 24M134 12L140 8M134 22L141 24"/>
      </g>
    </svg>`;
  const stage = rail.querySelector("svg");

  const families = rail.querySelectorAll(".family");
  const guests = rail.querySelectorAll("[data-edge]");
  const hands = rail.querySelectorAll(".clap");
  const groom = rail.querySelector(".groom");
  const bride = rail.querySelector(".bride");
  const heads = rail.querySelectorAll(".head");
  const heart = rail.querySelector(".kiss-heart");
  const clamp = n => Math.min(1, Math.max(0, n));
  const blusher = bride.querySelector(".blusher");
  const [tulle, fold, lace] = blusher.children;
  const arm = rail.querySelector(".lifting-arm");
  const hand = arm.querySelector(".hand");
  const normalArm = groom.querySelector(".front-arm");
  const ease = n => {
    const t = clamp(n);
    return t * t * (3 - 2 * t);
  };

  // In the bride’s mirrored coordinates, the hem rises to his hand,
  // then floats over the crown and settles against the long veil.
  const poses = [
    [106, -14, 115, 50, 120, 99, 81, 109, 51, 91],
    [102, -10, 109, 24, 114, 54, 87, 68, 53, 63],
    [63, 10, 89, -2, 90, -28, 39, -43, 15, -8],
    [44, 2, 17, 27, 8, 100, 25, 109, 43, 93]
  ];
  function liftVeil(progress, offset) {
    const reach = ease((progress - .85) / .025);
    const lift = ease((progress - .875) / .035);
    const release = ease((progress - .91) / .025);
    const settle = ease((progress - .935) / .025);
    const phase = lift + release + settle;
    const index = Math.min(2, Math.floor(phase));
    const [a,b,c,d,x,y,h,k,u,v] = poses[index].map((n,i) =>
      n + (poses[index+1][i] - n) * (phase - index));
    const hem = `M${x} ${y} Q${h} ${k} ${u} ${v}`;
    tulle.setAttribute("d", `${hem} L36 24 C${a} ${b} ${c} ${d} ${x} ${y}Z`);
    fold.setAttribute("d", `M41 23 Q${a} ${b} ${h} ${k-5}`);
    lace.setAttribute("d", hem);

    const active = reach > 0 && release < 1;
    normalArm.setAttribute("visibility", active ? "hidden" : "visible");
    arm.setAttribute("visibility", active ? "visible" : "hidden");
    if (!active) return;
    // Track the hem through contact, then let go and lower his arm.
    const amount = reach * (1 - release);
    const wristX = 109 + (19 + 6 * lift) * amount;
    const wristY = 125 - (26 + 45 * lift) * amount;
    const elbowX = 80 + (16 + 21 * lift) * amount;
    const elbowY = 124 - (5 + 21 * lift) * amount;
    for (const sleeve of arm.querySelectorAll(":scope > path")) {
      sleeve.setAttribute("d", `M79 105 Q${elbowX} ${elbowY} ${wristX} ${wristY}`);
    }
    arm.setAttribute("transform", `translate(${-offset} 0)`);
    hand.setAttribute("transform", `translate(${wristX} ${wristY}) rotate(${-66 * amount})`);
  }

  // The same scroll position always produces the same pose in either direction.
  function walker(person) {
    const torso = person.querySelector(".torso");
    const back = person.querySelector(".back-arm");
    const front = person.querySelector(".front-arm");
    const dress = person.querySelector(".dress");
    const veil = person.querySelector(".veil");
    const feet = Array.from(person.querySelectorAll(".leg"), leg => ({
      lines: leg.querySelectorAll("path:not(.shoe)"),
      shoe: leg.querySelector(".shoe")
    }));
    return (phase, amount) => {
      const swing = Math.cos(phase) * amount;
      const lift = Math.sin(phase);
      const bounce = -4 * lift * lift * amount;
      torso.setAttribute("transform", `translate(0 ${bounce})`);
      back.setAttribute("transform", `rotate(${swing * 20} 45 96)`);
      front.setAttribute("transform", `rotate(${-swing * 17} 80 101)`);
      if (dress) {
        dress.setAttribute("transform", `translate(0 100) scale(1 ${1 - .16 * amount}) skewX(${swing * 4}) translate(0 -100)`);
        veil.setAttribute("transform", `rotate(${amount * 3 + swing * 3} 30 38)`);
      }

      feet.forEach(({lines, shoe}, i) => {
        const side = i ? -1 : 1;
        // Only the passing foot lifts. The supporting shoe stays on the ground.
        const step = Math.max(0, side * lift) * amount;
        const hip = i ? 57 : 70;
        const foot = (i ? 50 : 78) * (1 - amount) + 64 * amount - side * swing * 21;
        const knee = (hip + foot) / 2 + step * 12;
        const ankle = 180 - step * 11;
        const leg = `M${hip} ${135 + bounce} L${knee} ${158 + bounce} L${foot} ${ankle}`;
        for (const line of lines) line.setAttribute("d", leg);
        shoe.setAttribute("transform", `translate(${foot} ${ankle}) rotate(${step * swing * 24 * side})`);
      });
    };
  }
  const walkGroom = walker(groom);
  const walkBride = walker(bride);
  let frame;
  function render() {
    frame = null;
    if (!rail.offsetWidth) return;
    const range = document.documentElement.scrollHeight - innerHeight;
    const progress = range > 0 ? clamp(scrollY / range) : 0;

    // Convert the carpet width to illustration units, leaving room at each end.
    const travel = Math.max(0, rail.clientWidth * 110 / stage.getBoundingClientRect().width - 132);
    // Pause within arm’s reach before closing the last gap for the kiss.
    const offset = (travel - 14) * (1 - clamp(progress / .85))
      + 14 * (1 - ease((progress - .94) / .035));
    // Keep space for the veil and the kiss on narrow screens.
    const scale = Math.min(1, Math.max(0, (travel - 65) / 778));
    const cleared = travel - offset;
    for (const family of families) {
      family.setAttribute("transform", `translate(${-travel + 6} ${190 * (1 - scale)}) scale(${scale})`);
    }
    for (const guest of guests) {
      const reveal = ease((cleared - Number(guest.dataset.edge) * scale - 24) / 32);
      guest.setAttribute("opacity", reveal);
    }
    if (cleared > 212 * scale) {
      hands.forEach((hand, i) => {
        const clap = (1 - Math.cos(scrollY / 32 + Math.floor(i / 2) * 1.3)) / 2;
        const angle = i % 2 ? -16 - 27 * clap : -55 - 37 * clap;
        hand.setAttribute("transform", `rotate(${angle})`);
      });
    }
    liftVeil(progress, offset);
    groom.setAttribute("transform", `translate(${-offset} 0)`);
    bride.setAttribute("transform", `translate(${offset} 0)`);
    const stride = scrollY * 2 * Math.PI / 480;
    const amount = clamp(scrollY / 65) * clamp((.85 - progress) / .04);
    walkGroom(stride, amount);
    walkBride(stride + Math.PI, amount);
    const lean = ease((progress - .97) / .02);
    for (const head of heads) head.setAttribute("transform", `translate(${lean * 4} 0)`);
    rail.classList.toggle("kissing", lean > .65);
    const reveal = clamp((progress - .98) / .02);
    heart.setAttribute("transform", `translate(110 -8) scale(${reveal * 1.35}) translate(-110 -35)`);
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
