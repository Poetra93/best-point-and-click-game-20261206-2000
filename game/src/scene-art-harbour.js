// scene-art-harbour.js — paints Brinehollow harbour at storm-dusk: the dark
// lighthouse (focal point, right), the mail ship's lights on the horizon
// (the stakes, left), Bram's ferry, the keeper's cottage and the oil store.
// Pure SVG string building; state flags change small story details (the
// ferry moored with Mira's rope, the store door ajar, the beacon lit).

import { miraFigure, bramFigure } from "./character-art.js";

function rainStreaks() {
  let out = "";
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % 1200, y = (i * 97) % 520;
    out += `<line x1="${x}" y1="${y}" x2="${x - 9}" y2="${y + 30}" stroke="rgba(190,215,255,.28)" stroke-width="2" stroke-linecap="round"/>`;
  }
  return out;
}

function gulls() {
  return [[300, 120], [392, 88], [520, 140], [660, 96]].map(([x, y]) =>
    `<path d="M${x - 17} ${y} Q${x - 6} ${y - 11} ${x} ${y} Q${x + 6} ${y - 11} ${x + 17} ${y}" fill="none" stroke="#dfe9ff" stroke-width="3.4" stroke-linecap="round"/>`).join("");
}

export function paintHarbour(state) {
  const f = state.flags;
  const beacon = f.beaconLit;
  return `
  <svg viewBox="0 0 1200 675" role="img"
       aria-label="Brinehollow harbour in a storm, the lighthouse dark">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1d2a5e"/><stop offset=".55" stop-color="#3a4a86"/>
        <stop offset=".82" stop-color="#c96f4a"/><stop offset="1" stop-color="#f2a65a"/>
      </linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2c4a7c"/><stop offset="1" stop-color="#14264d"/>
      </linearGradient>
      <linearGradient id="quay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5c6484"/><stop offset="1" stop-color="#333c5e"/>
      </linearGradient>
      <radialGradient id="lanternGlow"><stop offset="0" stop-color="rgba(255,217,122,.85)"/><stop offset="1" stop-color="rgba(255,217,122,0)"/></radialGradient>
      <radialGradient id="beaconGlow"><stop offset="0" stop-color="rgba(255,236,170,.95)"/><stop offset="1" stop-color="rgba(255,236,170,0)"/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="rgba(255,236,170,.75)"/><stop offset="1" stop-color="rgba(255,236,170,0)"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="430" fill="url(#sky)"/>
    <circle cx="170" cy="392" r="52" fill="#ffb26b" opacity=".85"/>
    <ellipse cx="240" cy="105" rx="230" ry="46" fill="#232f63" opacity=".9"/>
    <ellipse cx="760" cy="70" rx="300" ry="52" fill="#1b2757" opacity=".92"/>
    <ellipse cx="1060" cy="150" rx="190" ry="40" fill="#26336b" opacity=".9"/>
    ${gulls()}

    <rect y="408" width="1200" height="150" fill="url(#sea)"/>
    ${[428, 452, 480, 512].map((y, i) =>
      `<path d="M0 ${y} Q 150 ${y - 9} 300 ${y} T 600 ${y} T 900 ${y} T 1200 ${y}" fill="none" stroke="rgba(160,205,255,${.34 - i * .05})" stroke-width="3"/>`).join("")}
    <g aria-label="mail ship">
      <path d="M86 408 L196 408 L178 428 L104 428 Z" fill="#101a38"/>
      <rect x="122" y="382" width="44" height="26" fill="#18244a"/>
      <rect x="150" y="362" width="10" height="24" fill="#101a38"/>
      <circle cx="112" cy="416" r="4" fill="#ffd97a"/><circle cx="134" cy="416" r="4" fill="#ffd97a"/>
      <circle cx="156" cy="416" r="4" fill="#ffd97a"/><circle cx="140" cy="374" r="5" fill="#fff3cf"/>
      <path d="M96 436 Q140 444 186 436" stroke="rgba(255,217,122,.5)" stroke-width="3" fill="none"/>
    </g>

    <path d="M880 675 L930 470 L1010 420 L1130 452 L1200 520 L1200 675 Z" fill="#2a3358"/>
    <path d="M930 470 L1010 420 L1060 500 L980 560 Z" fill="#39436e"/>
    <g aria-label="lighthouse">
      <path d="M1006 448 L1022 196 L1078 196 L1094 448 Z" fill="#e8e2d4"/>
      <path d="M1013 372 L1087 372 L1091 420 L1009 420 Z" fill="#c6453f"/>
      <path d="M1019 282 L1081 282 L1084 330 L1016 330 Z" fill="#c6453f"/>
      <rect x="1012" y="176" width="76" height="24" rx="4" fill="#26304d"/>
      <rect x="1024" y="128" width="52" height="50" fill="${beacon ? "#ffe9a8" : "#46557e"}" stroke="#26304d" stroke-width="5"/>
      <path d="M1016 130 L1050 96 L1084 130 Z" fill="#26304d"/>
      <circle cx="1050" cy="88" r="7" fill="#26304d"/>
      <rect x="1038" y="392" width="26" height="56" rx="12" fill="#26304d"/>
      ${beacon ? `<circle cx="1050" cy="153" r="86" fill="url(#beaconGlow)"/>
        <path d="M1026 140 L120 392 L150 448 L1030 172 Z" fill="url(#beam)" opacity=".8"/>` : ""}
    </g>

    <path d="M0 540 L1200 512 L1200 675 L0 675 Z" fill="url(#quay)"/>
    ${[566, 600, 638].map((y) => `<line x1="0" y1="${y}" x2="1200" y2="${y - 22}" stroke="rgba(10,15,36,.35)" stroke-width="3"/>`).join("")}
    <ellipse cx="470" cy="636" rx="150" ry="16" fill="rgba(140,190,255,.20)"/>
    <ellipse cx="820" cy="612" rx="110" ry="13" fill="rgba(255,178,107,.20)"/>

    <g aria-label="keeper cottage">
      <rect x="612" y="356" width="196" height="178" fill="#7a5a44"/>
      <path d="M596 362 L710 282 L824 362 Z" fill="#4a3350"/>
      <rect x="748" y="292" width="26" height="52" fill="#5c4636"/>
      ${f.stoveLit ? '<path d="M761 286 q-8 -18 2 -30 q12 10 4 24 q10 -4 8 -16" fill="none" stroke="rgba(230,235,255,.75)" stroke-width="6" stroke-linecap="round"/>' : ""}
      <rect x="640" y="392" width="52" height="52" fill="#ffd97a" stroke="#4a3350" stroke-width="6"/>
      <line x1="666" y1="392" x2="666" y2="444" stroke="#4a3350" stroke-width="5"/>
      <rect x="726" y="416" width="54" height="118" rx="6" fill="#37503f" stroke="#24382b" stroke-width="5"/>
      <circle cx="768" cy="478" r="6" fill="#ffc857"/>
      <rect x="628" y="452" width="66" height="20" rx="4" fill="#4a3350"/>
      <text x="661" y="467" text-anchor="middle" font-size="13" fill="#fff7e6" font-family="Georgia,serif">KEEPER</text>
    </g>

    <g aria-label="oil store">
      <rect x="836" y="386" width="128" height="148" fill="#5c5148"/>
      <path d="M826 392 L900 336 L974 392 Z" fill="#333c5e"/>
      <rect x="872" y="428" width="58" height="106" rx="5" fill="${f.storeOpen ? "#1d2a20" : "#2f6b4f"}" stroke="#1d2a20" stroke-width="5"/>
      ${f.storeOpen ? '<rect x="884" y="452" width="34" height="58" fill="#0f1830"/><circle cx="901" cy="466" r="9" fill="#ffd97a" opacity=".85"/>' : '<circle cx="901" cy="486" r="9" fill="none" stroke="#ffc857" stroke-width="5"/>'}
      <rect x="848" y="400" width="104" height="22" rx="4" fill="#26304d"/>
      <text x="900" y="416" text-anchor="middle" font-size="14" fill="#fff7e6" font-family="Georgia,serif">OIL STORE</text>
    </g>

    <g aria-label="ferry and crates">
      <path d="M36 520 L268 520 L232 572 L76 572 Z" fill="#6b4429"/>
      <path d="M36 520 L268 520 L258 538 L48 538 Z" fill="#845631"/>
      <rect x="140" y="470" width="12" height="54" fill="#4a2f1b"/>
      <path d="M152 472 L214 506 L152 506 Z" fill="#e8e2d4" opacity=".92"/>
      ${f.bramHasRope ? '<path d="M250 528 Q330 548 392 540" fill="none" stroke="#c9a15f" stroke-width="6"/>' : '<path d="M250 528 Q320 512 372 556" fill="none" stroke="#8a6a3d" stroke-width="4" stroke-dasharray="9 7"/>'}
      <rect x="392" y="528" width="20" height="52" rx="5" fill="#4a3350"/>
      <circle cx="402" cy="522" r="13" fill="#ffc857" stroke="#8a5a10" stroke-width="4"/>
      <g>
        <rect x="492" y="486" width="86" height="62" fill="#8a6238" stroke="#5c3f20" stroke-width="5"/>
        <rect x="518" y="440" width="72" height="52" fill="#9c7142" stroke="#5c3f20" stroke-width="5"/>
        <path d="M492 486 L578 548 M578 486 L492 548 M518 440 L590 492 M590 440 L518 492" stroke="#5c3f20" stroke-width="4"/>
        ${!f.tookRope ? '<g fill="none" stroke="#c9a15f" stroke-width="7"><ellipse cx="554" cy="434" rx="27" ry="15"/><ellipse cx="554" cy="434" rx="16" ry="8"/></g>' : ""}
        ${!f.tookDriftwood ? '<path d="M462 556 L540 540 L544 554 L470 570 Z" fill="#b08a5e"/><path d="M470 570 L548 556" stroke="#8a6238" stroke-width="5"/>' : ""}
      </g>
    </g>

    <g transform="translate(292,548) scale(1.06)">${bramFigure({ holdingRope: f.bramHasRope })}</g>
    <g transform="translate(${state.miraX},622) scale(1.18)">${miraFigure({ lanternLit: f.lanternLit })}</g>
    ${rainStreaks()}
  </svg>`;
}
