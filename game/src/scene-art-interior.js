// scene-art-interior.js — the keeper's cottage (stove, Miso, father's
// photograph, the pantry) and the oil store (barrels, funnel, wrench).
// Warm lamplit interiors contrast the storm outside; story flags change the
// stove fire, the drying matches and which objects still sit waiting.

import { miraFigure, misoCat } from "./character-art.js";

function cottageShell(inner) {
  return `
  <svg viewBox="0 0 1200 675" role="img" aria-label="Inside the keeper's cottage">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6e4f3a"/><stop offset="1" stop-color="#4c3527"/>
      </linearGradient>
      <radialGradient id="lanternGlow"><stop offset="0" stop-color="rgba(255,217,122,.85)"/><stop offset="1" stop-color="rgba(255,217,122,0)"/></radialGradient>
      <radialGradient id="fireGlow"><stop offset="0" stop-color="rgba(255,150,60,.8)"/><stop offset="1" stop-color="rgba(255,150,60,0)"/></radialGradient>
    </defs>
    <rect width="1200" height="520" fill="url(#wall)"/>
    ${[90, 190, 290, 390].map((y) => `<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="rgba(0,0,0,.18)" stroke-width="4"/>`).join("")}
    <path d="M0 520 L1200 520 L1200 675 L0 675 Z" fill="#3d2b20"/>
    ${[120, 300, 480, 660, 840, 1020].map((x) => `<line x1="${x}" y1="520" x2="${x - 60}" y2="675" stroke="rgba(0,0,0,.3)" stroke-width="4"/>`).join("")}
    <ellipse cx="600" cy="612" rx="330" ry="42" fill="#7a3542"/>
    <ellipse cx="600" cy="612" rx="280" ry="33" fill="#8f4250"/>
    <ellipse cx="600" cy="612" rx="215" ry="24" fill="#7a3542"/>
    ${inner}
  </svg>`;
}

export function paintCottage(state) {
  const f = state.flags;
  return cottageShell(`
    <g aria-label="window with storm">
      <rect x="86" y="84" width="196" height="230" rx="10" fill="#26356b" stroke="#2e1f16" stroke-width="12"/>
      <line x1="184" y1="84" x2="184" y2="314" stroke="#2e1f16" stroke-width="9"/>
      <line x1="86" y1="199" x2="282" y2="199" stroke="#2e1f16" stroke-width="9"/>
      <path d="M100 290 Q150 262 196 288 T272 284" fill="none" stroke="#9fd0ff" stroke-width="5"/>
      <circle cx="238" cy="130" r="17" fill="#f2a65a"/>
      <path d="M70 70 L96 330 L66 330 Z M298 70 L272 330 L302 330 Z" fill="#8f4250"/>
    </g>

    <g aria-label="father photograph">
      <rect x="404" y="96" width="150" height="186" rx="6" fill="#2e1f16"/>
      <rect x="418" y="110" width="122" height="142" fill="#c9b48a"/>
      <path d="M418 252 L462 176 L496 220 L518 190 L540 252 Z" fill="#5c6a8a"/>
      <rect x="486" y="128" width="17" height="62" fill="#e8e2d4"/>
      <path d="M486 146 L503 146 L503 160 L486 160 Z" fill="#c6453f"/>
      <circle cx="494" cy="120" r="10" fill="#ffd97a"/>
      <circle cx="452" cy="196" r="13" fill="#f2c49b"/>
      <path d="M434 252 Q452 208 470 252 Z" fill="#37503f"/>
      <text x="479" y="274" text-anchor="middle" font-size="15" fill="#e8dcc0" font-family="Georgia,serif" font-style="italic">Father, 1962</text>
    </g>

    <g aria-label="stove">
      <rect x="836" y="150" width="34" height="150" fill="#2b2f38"/>
      <rect x="760" y="300" width="196" height="222" rx="22" fill="#22262f" stroke="#454c5c" stroke-width="5"/>
      <rect x="798" y="348" width="120" height="112" rx="16" fill="${f.stoveLit ? "#ff9a3d" : "#14181f"}" stroke="#454c5c" stroke-width="5"/>
      ${f.stoveLit ? `<circle cx="858" cy="404" r="92" fill="url(#fireGlow)"/>
        <path d="M822 448 Q806 398 836 368 Q842 402 858 382 Q876 356 884 392 Q902 416 890 448 Z" fill="#ffd97a"/>
        <path d="M838 448 Q832 416 854 400 Q870 420 864 448 Z" fill="#fff3cf"/>`
        : '<path d="M816 438 L900 424 M822 424 L894 440" stroke="#5c4636" stroke-width="11" stroke-linecap="round"/>'}
      <circle cx="858" cy="326" r="13" fill="#454c5c"/>
      <rect x="782" y="522" width="24" height="34" fill="#22262f"/><rect x="912" y="522" width="24" height="34" fill="#22262f"/>
      ${f.stoveLit && !f.matchesDry ? '<g><rect x="790" y="278" width="58" height="20" rx="4" fill="#c6453f"/><text x="819" y="293" text-anchor="middle" font-size="13" fill="#fff7e6" font-family="Georgia,serif">MATCHES</text></g>' : ""}
      ${!f.tookOilCan ? '<g><path d="M700 470 L748 470 L758 540 L690 540 Z" fill="#7d8aa8" stroke="#454c5c" stroke-width="4"/><path d="M748 482 Q778 496 760 524" fill="none" stroke="#454c5c" stroke-width="7"/><rect x="712" y="448" width="26" height="24" fill="#5c6a8a"/></g>' : ""}
    </g>

    <g aria-label="pantry shelf">
      <rect x="86" y="392" width="300" height="16" fill="#2e1f16"/>
      ${[120, 186, 252].map((x, i) => `<rect x="${x}" y="${338 - i * 6}" width="44" height="${54 + i * 6}" rx="7" fill="${["#c96f4a", "#7a9a5c", "#c9a15f"][i]}"/><rect x="${x + 6}" y="${328 - i * 6}" width="32" height="12" rx="4" fill="#2e1f16"/>`).join("")}
      ${!f.tookFish ? '<g><path d="M316 372 Q352 348 384 372 Q352 396 316 372 Z" fill="#9fd0ff"/><path d="M384 372 L404 356 L404 388 Z" fill="#6aa8d8"/><circle cx="334" cy="368" r="4" fill="#26304d"/></g>' : ""}
      <rect x="86" y="470" width="300" height="16" fill="#2e1f16"/>
      ${!f.tookMatches ? '<g><rect x="150" y="436" width="66" height="32" rx="5" fill="#c6453f"/><text x="183" y="457" text-anchor="middle" font-size="14" fill="#fff7e6" font-family="Georgia,serif">MATCHES</text></g>' : ""}
      ${!f.tookCloth ? '<path d="M268 438 Q300 424 330 440 L324 470 L276 470 Z" fill="#e8e2d4"/><path d="M276 452 Q300 442 324 452" stroke="#c9b48a" stroke-width="4" fill="none"/>' : ""}
    </g>

    <g aria-label="table and note">
      <rect x="470" y="468" width="230" height="18" rx="6" fill="#5c3f20"/>
      <rect x="492" y="486" width="18" height="72" fill="#4a2f1b"/><rect x="662" y="486" width="18" height="72" fill="#4a2f1b"/>
      <rect x="540" y="438" width="84" height="32" rx="4" fill="#fff3cf" transform="rotate(-4 582 454)"/>
      <path d="M552 450 L612 446 M552 460 L600 457" stroke="#8a6a3d" stroke-width="3"/>
      <circle cx="664" cy="448" r="17" fill="#39d0c4"/><path d="M680 442 Q696 448 680 458" fill="none" stroke="#39d0c4" stroke-width="5"/>
    </g>

    <g aria-label="door back to harbour">
      <rect x="1020" y="300" width="96" height="222" rx="8" fill="#37503f" stroke="#24382b" stroke-width="6"/>
      <circle cx="1096" cy="416" r="7" fill="#ffc857"/>
    </g>
    <g transform="translate(1072,602) scale(1.1)">${misoCat({ awake: f.catFed })}</g>
    <g transform="translate(${state.miraX},622) scale(1.18)">${miraFigure({ lanternLit: f.lanternLit })}</g>`);
}

export function paintOilStore(state) {
  const f = state.flags;
  const barrel = (x, y, s, label) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <path d="M-52 -120 Q0 -136 52 -120 L58 0 Q0 14 -58 0 Z" fill="#6b4a2e"/>
      <path d="M-56 -84 Q0 -98 56 -84 L57 -66 Q0 -80 -57 -66 Z M-58 -30 Q0 -44 58 -30 L58 -12 Q0 -26 -58 -12 Z" fill="#333c5e"/>
      <ellipse cx="0" cy="-122" rx="52" ry="13" fill="#845631"/>
      ${label ? `<text x="0" y="-44" text-anchor="middle" font-size="19" fill="#fff7e6" font-family="Georgia,serif" letter-spacing="3">LAMP OIL</text>` : ""}
    </g>`;
  return `
  <svg viewBox="0 0 1200 675" role="img" aria-label="Inside the oil store">
    <defs>
      <linearGradient id="storeWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4a4238"/><stop offset="1" stop-color="#332c24"/>
      </linearGradient>
      <radialGradient id="lanternGlow"><stop offset="0" stop-color="rgba(255,217,122,.85)"/><stop offset="1" stop-color="rgba(255,217,122,0)"/></radialGradient>
    </defs>
    <rect width="1200" height="520" fill="url(#storeWall)"/>
    ${[110, 230, 350].map((y) => `<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="rgba(0,0,0,.22)" stroke-width="5"/>`).join("")}
    <path d="M0 520 L1200 520 L1200 675 L0 675 Z" fill="#2b241c"/>
    <rect x="120" y="70" width="150" height="170" rx="8" fill="#26356b" stroke="#1d1712" stroke-width="11"/>
    <line x1="195" y1="70" x2="195" y2="240" stroke="#1d1712" stroke-width="8"/>
    <path d="M132 214 Q170 192 206 212 T258 208" fill="none" stroke="#9fd0ff" stroke-width="5"/>
    <g aria-label="hanging lamp">
      <line x1="640" y1="0" x2="640" y2="92" stroke="#1d1712" stroke-width="6"/>
      <circle cx="640" cy="126" r="86" fill="url(#lanternGlow)"/>
      <path d="M606 96 L674 96 L660 150 L620 150 Z" fill="#2b2f38"/>
      <rect x="622" y="106" width="36" height="36" rx="6" fill="#ffd97a"/>
    </g>
    ${barrel(430, 548, 1.25, true)}
    ${barrel(590, 556, 1.05, false)}
    ${barrel(726, 548, 1.18, false)}
    <g aria-label="funnel and tap">
      <path d="M398 330 L466 330 L440 384 L440 414 L424 414 L424 384 Z" fill="#b8c4d8" stroke="#6a7690" stroke-width="4"/>
      <rect x="486" y="452" width="54" height="18" rx="8" fill="#8a94a8"/>
      <circle cx="486" cy="461" r="15" fill="#c6453f"/>
    </g>
    <g aria-label="tool bench">
      <rect x="856" y="452" width="272" height="20" rx="6" fill="#5c3f20"/>
      <rect x="880" y="472" width="20" height="84" fill="#4a2f1b"/><rect x="1084" y="472" width="20" height="84" fill="#4a2f1b"/>
      ${!f.tookWrench ? '<g transform="translate(950,438) rotate(-24)"><rect x="-52" y="-9" width="86" height="18" rx="9" fill="#aeb9cc"/><circle cx="46" cy="0" r="19" fill="#aeb9cc"/><circle cx="52" cy="0" r="10" fill="#4a4238"/></g>' : ""}
      <rect x="1030" y="408" width="58" height="44" rx="6" fill="#7a3542"/>
      <path d="M1030 424 L1088 424" stroke="#2e1f16" stroke-width="5"/>
    </g>
    <g aria-label="sacks and rope">
      <path d="M120 556 Q110 470 176 462 Q242 470 232 556 Z" fill="#8a7a5c"/>
      <path d="M150 486 Q176 474 202 486" stroke="#6a5c42" stroke-width="6" fill="none"/>
      <g fill="none" stroke="#c9a15f" stroke-width="8"><ellipse cx="300" cy="540" rx="44" ry="22"/><ellipse cx="300" cy="540" rx="27" ry="12"/></g>
    </g>
    <g transform="translate(${state.miraX},622) scale(1.18)">${miraFigure({ lanternLit: f.lanternLit })}</g>
    <g aria-label="door back to harbour">
      <rect x="1020" y="286" width="100" height="236" rx="8" fill="#2f6b4f" stroke="#1d2a20" stroke-width="6"/>
      <circle cx="1098" cy="408" r="7" fill="#ffc857"/>
    </g>
  </svg>`;
}
