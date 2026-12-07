// character-art.js — Mira, Bram and Miso the cat, drawn as storybook SVG figures.
// Each figure reads by silhouette: Mira's yellow sou'wester and red scarf, Bram's
// oilskin bulk and white beard, Miso's curled tail. Figures are placed by the
// scene painters with an x/y/scale transform; `flip` mirrors the walking pose.

export function miraFigure({ lanternLit = false, walking = false } = {}) {
  const legSwing = walking ? 10 : 3;
  return `
  <g class="mira">
    <ellipse cx="0" cy="2" rx="34" ry="7" fill="rgba(0,0,0,.35)"/>
    <path d="M-9 -58 L${-9 - legSwing} -4 L${2 - legSwing} -4 L4 -56 Z" fill="#2e3a5c"/>
    <path d="M10 -58 L${10 + legSwing} -4 L${21 + legSwing} -4 L17 -56 Z" fill="#232e4d"/>
    <rect x="${-14 - legSwing}" y="-9" width="17" height="8" rx="3" fill="#5a3a22"/>
    <rect x="${8 + legSwing}" y="-9" width="17" height="8" rx="3" fill="#4a2f1b"/>
    <path d="M-24 -118 Q0 -132 24 -118 L29 -54 Q0 -44 -29 -54 Z" fill="#e8a91c"/>
    <path d="M-24 -118 Q0 -132 24 -118 L26 -96 Q0 -106 -26 -96 Z" fill="#f4bc33"/>
    <rect x="-29" y="-66" width="58" height="9" fill="#8a5a10"/>
    <path d="M-22 -112 Q-44 -88 -40 -58 L-28 -54 Q-30 -84 -14 -102 Z" fill="#d99a16"/>
    <path d="M22 -112 Q42 -92 46 -66 L34 -60 Q30 -86 14 -102 Z" fill="#d99a16"/>
    <circle cx="-38" cy="-54" r="7" fill="#f2c49b"/>
    <circle cx="45" cy="-62" r="7" fill="#f2c49b"/>
    <g transform="translate(52,-58)">
      <path d="M-6 -16 Q0 -24 6 -16" fill="none" stroke="#3a3f4a" stroke-width="3"/>
      <rect x="-11" y="-16" width="22" height="30" rx="4" fill="#2b2f38" stroke="#565d6e" stroke-width="2"/>
      <rect x="-7" y="-12" width="14" height="20" rx="3" fill="${lanternLit ? "#ffd97a" : "#7d8aa8"}"/>
      ${lanternLit ? '<circle cx="0" cy="-2" r="26" fill="url(#lanternGlow)"/>' : ""}
    </g>
    <circle cx="0" cy="-138" r="21" fill="#f2c49b"/>
    <path d="M-21 -142 Q-24 -112 -14 -104 L-10 -140 Z" fill="#5a3421"/>
    <path d="M21 -142 Q24 -112 14 -104 L10 -140 Z" fill="#5a3421"/>
    <circle cx="-7" cy="-138" r="2.6" fill="#26304d"/><circle cx="8" cy="-138" r="2.6" fill="#26304d"/>
    <path d="M-5 -126 Q1 -122 7 -126" fill="none" stroke="#a85f3d" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="-14" cy="-130" r="4.5" fill="rgba(255,120,90,.45)"/><circle cx="15" cy="-130" r="4.5" fill="rgba(255,120,90,.45)"/>
    <path d="M-27 -152 Q0 -176 27 -152 L34 -144 Q0 -134 -34 -144 Z" fill="#f4bc33"/>
    <path d="M-18 -154 Q0 -172 18 -154 L16 -146 Q0 -156 -16 -146 Z" fill="#e8a91c"/>
    <path d="M-20 -118 Q0 -108 20 -118 L16 -102 Q0 -94 -16 -102 Z" fill="#d64541"/>
    <path d="M14 -106 L26 -82 L16 -78 L8 -100 Z" fill="#c23b37"/>
  </g>`;
}

export function bramFigure({ holdingRope = false } = {}) {
  return `
  <g class="bram">
    <ellipse cx="0" cy="2" rx="40" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M-16 -62 L-20 -4 L-4 -4 L-2 -60 Z" fill="#3a3f4a"/>
    <path d="M14 -62 L20 -4 L36 -4 L26 -60 Z" fill="#2e333e"/>
    <rect x="-24" y="-10" width="22" height="9" rx="3" fill="#2b2118"/>
    <rect x="16" y="-10" width="22" height="9" rx="3" fill="#2b2118"/>
    <path d="M-34 -126 Q0 -142 34 -126 L40 -56 Q0 -44 -40 -56 Z" fill="#37503f"/>
    <path d="M-34 -126 Q0 -142 34 -126 L36 -102 Q0 -114 -36 -102 Z" fill="#42624c"/>
    <rect x="-40" y="-70" width="80" height="10" fill="#24382b"/>
    <path d="M-32 -120 Q-56 -96 -50 -64 L-36 -60 Q-38 -92 -20 -110 Z" fill="#2f4636"/>
    <path d="M32 -120 Q54 -100 58 -74 L44 -66 Q40 -94 20 -110 Z" fill="#2f4636"/>
    <circle cx="-48" cy="-60" r="8" fill="#e0aa7e"/><circle cx="56" cy="-70" r="8" fill="#e0aa7e"/>
    ${holdingRope ? '<g fill="none" stroke="#c9a15f" stroke-width="6"><ellipse cx="58" cy="-52" rx="20" ry="13"/><ellipse cx="58" cy="-52" rx="12" ry="7"/></g>' : ""}
    <circle cx="0" cy="-148" r="24" fill="#e0aa7e"/>
    <path d="M-22 -140 Q-26 -96 0 -86 Q26 -96 22 -140 Q12 -124 0 -126 Q-12 -124 -22 -140 Z" fill="#e8e4da"/>
    <circle cx="-8" cy="-150" r="2.8" fill="#26304d"/><circle cx="9" cy="-150" r="2.8" fill="#26304d"/>
    <path d="M-14 -160 Q-8 -164 -2 -160 M4 -160 Q10 -164 16 -160" stroke="#e8e4da" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M-30 -164 Q0 -188 30 -164 L38 -155 Q0 -144 -38 -155 Z" fill="#2f4636"/>
    <path d="M-19 -166 Q0 -184 19 -166 L17 -157 Q0 -167 -17 -157 Z" fill="#37503f"/>
  </g>`;
}

export function misoCat({ awake = false } = {}) {
  return `
  <g class="miso">
    <ellipse cx="0" cy="2" rx="30" ry="6" fill="rgba(0,0,0,.3)"/>
    <path d="M26 -8 Q48 -14 44 -34" fill="none" stroke="#e07b39" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="0" cy="-16" rx="30" ry="17" fill="#e8873f"/>
    <path d="M-18 -30 Q-14 -16 -18 -4 M-4 -33 Q0 -18 -4 -2 M10 -32 Q14 -18 10 -4" stroke="#c46424" stroke-width="4" fill="none"/>
    <circle cx="-28" cy="-26" r="15" fill="#f0944a"/>
    <path d="M-40 -36 L-42 -50 L-30 -42 Z M-18 -40 L-12 -52 L-6 -38 Z" fill="#e8873f"/>
    <path d="M-38 -39 L-39 -46 L-33 -41 Z M-15 -41 L-12 -47 L-9 -39 Z" fill="#f6c9a0"/>
    ${awake
      ? '<circle cx="-33" cy="-27" r="2.6" fill="#26304d"/><circle cx="-22" cy="-27" r="2.6" fill="#26304d"/>'
      : '<path d="M-37 -26 Q-33 -23 -29 -26 M-26 -26 Q-22 -23 -18 -26" stroke="#7a3f14" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}
    <path d="M-29 -20 Q-27 -18 -25 -20" stroke="#7a3f14" stroke-width="2" fill="none"/>
    <ellipse cx="-16" cy="-3" rx="10" ry="5" fill="#f6c9a0"/><ellipse cx="14" cy="-3" rx="10" ry="5" fill="#f6c9a0"/>
  </g>`;
}
