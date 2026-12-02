// Step illustrations for "Steunkousen aantrekken" — flat, calm medical-illustration style.
// All drawings use viewBox 0 0 240 240 and the same palette.
(() => {
  const P = {
    bg: "#E7EFE9", skin: "#EFC3A1", skinShade: "#DDA683", sock: "#CDB596", sockShade: "#B89E7D",
    sockInside: "#E6D6BF", band: "#A88C6B", ink: "#173D2C", accent: "#2E7D5B", glove: "#7DB9A5", gloveShade: "#5E9C88", warm: "#F2C45A"
  };

  // lower leg + foot, side view, facing right
  const LEG = "M96 18 C84 50 82 90 96 120 C102 134 104 148 103 164 C94 172 92 190 98 202 C100 206 104 208 110 208 L198 208 C210 208 214 198 206 190 C194 180 170 176 152 168 C142 162 138 154 138 144 C138 110 146 70 146 18 Z";

  const defs = `
    <defs>
      <pattern id="rib" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${P.sock}"/><rect width="1.4" height="6" fill="${P.sockShade}" opacity=".45"/></pattern>
      <linearGradient id="legShade" x1="0" x2="1"><stop offset="0" stop-color="${P.skinShade}"/><stop offset=".35" stop-color="${P.skin}"/><stop offset="1" stop-color="${P.skin}"/></linearGradient>
      <linearGradient id="sockShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".4" stop-color="#000" stop-opacity="0"/></linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#173D2C" flood-opacity=".18"/></filter>
    </defs>`;
  const backdrop = `<circle cx="120" cy="120" r="112" fill="${P.bg}"/><ellipse cx="150" cy="212" rx="70" ry="7" fill="#173D2C" opacity=".08"/>`;

  // leg with a sock pulled up to `top` (y), optional rolled-up bunch of fabric at the top edge
  function leg(top, { roll = false, band = false } = {}) {
    const id = "c" + top + (roll ? "r" : "") + (band ? "b" : "");
    return `
      <clipPath id="${id}"><rect x="0" y="${top}" width="240" height="240"/></clipPath>
      <g filter="url(#soft)">
        <path d="${LEG}" fill="url(#legShade)"/>
        <g clip-path="url(#${id})"><path d="${LEG}" fill="url(#rib)"/><path d="${LEG}" fill="url(#sockShade)"/></g>
      </g>
      <path d="M150 168 C172 176 194 180 206 190" fill="none" stroke="${P.sockShade}" stroke-width="2" opacity="${top < 168 ? .6 : 0}"/>
      ${roll ? `<path d="M${legX(top) - 8} ${top - 7} h${legW(top) + 16} a7 7 0 0 1 0 14 h-${legW(top) + 16} a7 7 0 0 1 0 -14z" fill="${P.sockInside}" stroke="${P.sockShade}" stroke-width="2"/>
                <path d="M${legX(top) - 4} ${top} h${legW(top) + 8}" stroke="${P.sockShade}" stroke-width="1.5" opacity=".6"/>` : ""}
      ${band ? `<rect x="${legX(top) - 1}" y="${top}" width="${legW(top) + 2}" height="10" rx="2" fill="${P.band}"/>` : ""}`;
  }
  // approximate left edge and width of the leg at height y (for bands and rolls)
  function legX(y) { return y < 60 ? 88 : y < 120 ? 86 + (y - 60) * .17 : 96 + (y - 120) * .17; }
  function legW(y) { return y < 60 ? 58 : y < 120 ? 60 - (y - 60) * .12 : 52 - (y - 120) * .4; }

  // mitten-style hand gripping the edge of the sock; flip = -1 mirrors it for the other side
  const hand = (x, y, flip = 1) => `
    <g transform="translate(${x} ${y}) scale(${flip} 1)" filter="url(#soft)">
      <rect x="-30" y="-4" width="26" height="40" rx="12" fill="${P.skinShade}"/>
      <rect x="-16" y="-14" width="34" height="30" rx="14" fill="${P.skin}"/>
      <path d="M2 -8 h10 M2 0 h12 M2 8 h10" stroke="${P.skinShade}" stroke-width="2" stroke-linecap="round"/>
      <rect x="-20" y="10" width="16" height="12" rx="6" fill="${P.skin}"/>
    </g>`;
  const arrowUp = (x, y) => `<g fill="none" stroke="${P.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M${x} ${y + 40} V${y}"/><path d="M${x - 12} ${y + 12} L${x} ${y} L${x + 12} ${y + 12}"/></g>`;

  const ILLUS = {
    // 1. in the morning
    sun: `${backdrop}
      <g filter="url(#soft)"><circle cx="112" cy="126" r="62" fill="#fff"/><circle cx="112" cy="126" r="62" fill="none" stroke="${P.ink}" stroke-width="6"/></g>
      ${[...Array(12)].map((_, i) => `<line x1="112" y1="72" x2="112" y2="${i % 3 ? 78 : 82}" stroke="${P.ink}" stroke-width="${i % 3 ? 2.5 : 4}" stroke-linecap="round" transform="rotate(${i * 30} 112 126)"/>`).join("")}
      <line x1="112" y1="126" x2="112" y2="92" stroke="${P.ink}" stroke-width="6" stroke-linecap="round" transform="rotate(240 112 126)"/>
      <line x1="112" y1="126" x2="112" y2="80" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="112" cy="126" r="6" fill="${P.accent}"/>
      <g transform="translate(178 62)"><circle r="22" fill="${P.warm}"/>
        ${[...Array(8)].map((_, i) => `<line x1="0" y1="-30" x2="0" y2="-38" stroke="${P.warm}" stroke-width="5" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join("")}</g>`,

    // 2. rubber gloves for grip
    glove: `${backdrop}
      <g filter="url(#soft)" transform="translate(120 128) rotate(-8)">
        <rect x="-34" y="-6" width="68" height="70" rx="26" fill="${P.glove}"/>
        <rect x="-33" y="-66" width="16" height="70" rx="8" fill="${P.glove}"/>
        <rect x="-15" y="-80" width="16" height="84" rx="8" fill="${P.glove}"/>
        <rect x="3" y="-76" width="16" height="80" rx="8" fill="${P.glove}"/>
        <rect x="21" y="-60" width="15" height="64" rx="7.5" fill="${P.glove}"/>
        <rect x="-62" y="2" width="44" height="17" rx="8.5" fill="${P.glove}" transform="rotate(-38 -40 10)"/>
        <rect x="-36" y="52" width="72" height="26" rx="8" fill="${P.gloveShade}"/>
        ${[[-24,-50],[-6,-62],[12,-58],[28,-44],[-14,14],[6,22],[-2,40],[18,8]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${P.gloveShade}"/>`).join("")}
      </g>`,

    // 3. hand inside the sock, grab the heel, turn inside out
    sock: `${backdrop}
      <g filter="url(#soft)">
        <path d="M70 120 h70 c6 0 10 4 10 10 v18 c0 8 6 12 16 14 c20 4 30 12 30 24 c0 12 -10 18 -24 18 H82 c-14 0 -22 -10 -22 -24 v-50 c0 -6 4 -10 10 -10z" fill="url(#rib)"/>
        <path d="M66 112 h80 c6 0 10 4 10 10 c0 6 -4 10 -10 10 h-80 c-6 0 -10 -4 -10 -10 c0 -6 4 -10 10 -10z" fill="${P.sockInside}" stroke="${P.sockShade}" stroke-width="2"/>
        <path d="M70 124 c10 14 10 30 4 46" stroke="${P.sockShade}" stroke-width="2" fill="none" opacity=".6"/>
      </g>
      <g filter="url(#soft)">
        <path d="M120 20 L150 20 L132 118 L104 118 Z" fill="${P.skin}"/>
        <rect x="96" y="104" width="44" height="40" rx="18" fill="${P.skin}"/>
        <rect x="88" y="128" width="16" height="30" rx="8" fill="${P.skinShade}"/>
      </g>
      <circle cx="96" cy="170" r="10" fill="none" stroke="${P.accent}" stroke-width="4" stroke-dasharray="5 4"/>`,

    // 4. foot in, heel of the sock on your heel
    foot: `${backdrop}${leg(160, { roll: true })}
      <circle cx="104" cy="196" r="16" fill="none" stroke="${P.accent}" stroke-width="4" stroke-dasharray="6 5"/>
      <path d="M60 196 h20" stroke="${P.accent}" stroke-width="5" stroke-linecap="round"/><path d="M72 188 l10 8 l-10 8" fill="none" stroke="${P.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,

    // 5. pull up bit by bit, smooth out folds
    up: `${backdrop}${leg(96, { roll: true })}
      ${hand(84, 98)}${hand(158, 98, -1)}
      ${arrowUp(194, 36)}`,

    // 6. top band two fingers below the back of the knee
    knee: `${backdrop}${leg(44, { band: true })}
      <path d="M84 24 c10 5 22 6 34 3" fill="none" stroke="${P.skinShade}" stroke-width="3" stroke-linecap="round"/>
      <g filter="url(#soft)">
        <rect x="52" y="24" width="40" height="9" rx="4.5" fill="${P.skin}" stroke="${P.skinShade}" stroke-width="1.5"/>
        <rect x="52" y="34" width="40" height="9" rx="4.5" fill="${P.skin}" stroke="${P.skinShade}" stroke-width="1.5"/>
        <rect x="30" y="20" width="26" height="28" rx="10" fill="${P.skinShade}"/>
      </g>
      <circle cx="196" cy="58" r="20" fill="${P.accent}"/><path d="M186 58 l7 7 l13 -14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,

    // hero for the home screen
    sockHero: `${backdrop}${leg(70, { band: true })}`
  };

  window.ILLUS = { defs, art: ILLUS };
})();
