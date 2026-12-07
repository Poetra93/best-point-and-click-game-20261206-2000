// scene-art-lamp.js — the lamp room at the tower's crown: the great Fresnel
// lens (sooty until cleaned), the crank shaft, the storm glass all around,
// and — once lit — the beam sweeping out to the mail ship. The ending scene
// reuses the harbour composition at dawn-gold with the ship safe in port.

import { miraFigure, bramFigure, misoCat } from "./character-art.js";

export function paintLampRoom(state) {
  const f = state.flags;
  const lit = f.beaconLit;
  const lensGlass = lit ? "#ffe9a8" : f.lensClean ? "#bfe3ff" : "#5c6478";
  return `
  <svg viewBox="0 0 1200 675" role="img" aria-label="The lamp room at the top of the lighthouse">
    <defs>
      <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#141d45"/><stop offset=".7" stop-color="#2c3a74"/><stop offset="1" stop-color="#7a4a5e"/>
      </linearGradient>
      <radialGradient id="lanternGlow"><stop offset="0" stop-color="rgba(255,217,122,.85)"/><stop offset="1" stop-color="rgba(255,217,122,0)"/></radialGradient>
      <radialGradient id="lensGlow"><stop offset="0" stop-color="rgba(255,240,190,.98)"/><stop offset="1" stop-color="rgba(255,240,190,0)"/></radialGradient>
      <linearGradient id="beamL" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="rgba(255,236,170,.8)"/><stop offset="1" stop-color="rgba(255,236,170,0)"/>
      </linearGradient>
      <linearGradient id="beamR" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="rgba(255,236,170,.8)"/><stop offset="1" stop-color="rgba(255,236,170,0)"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="675" fill="url(#nightSky)"/>
    ${[[120, 80], [300, 50], [520, 90], [760, 46], [980, 84], [1100, 140], [180, 170], [900, 170]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#eaf2ff" opacity=".85"/>`).join("")}
    <circle cx="1086" cy="86" r="30" fill="#f4ecd8"/><circle cx="1074" cy="78" r="26" fill="#141d45" opacity=".55"/>
    <path d="M0 470 Q300 440 600 468 T1200 462 L1200 675 L0 675 Z" fill="#16264d"/>
    ${[492, 526].map((y) => `<path d="M0 ${y} Q200 ${y - 10} 400 ${y} T800 ${y} T1200 ${y}" fill="none" stroke="rgba(160,205,255,.35)" stroke-width="3"/>`).join("")}
    <g aria-label="mail ship below">
      <path d="M96 452 L206 452 L188 472 L114 472 Z" fill="#0d1630"/>
      <rect x="134" y="428" width="42" height="24" fill="#18244a"/>
      <circle cx="124" cy="460" r="4" fill="#ffd97a"/><circle cx="148" cy="460" r="4" fill="#ffd97a"/><circle cx="172" cy="460" r="4" fill="#ffd97a"/>
    </g>
    ${lit ? `<path d="M560 268 L30 420 L44 478 L566 316 Z" fill="url(#beamL)"/>
             <path d="M644 268 L1170 196 L1184 254 L640 316 Z" fill="url(#beamR)"/>` : ""}

    <g aria-label="lamp room glass and roof">
      <path d="M300 150 L600 36 L900 150 L872 150 L600 62 L328 150 Z" fill="#26304d"/>
      <circle cx="600" cy="34" r="10" fill="#26304d"/>
      ${[330, 470, 730, 870].map((x) => `<rect x="${x - 9}" y="150" width="18" height="360" fill="#26304d"/>`).join("")}
      <rect x="300" y="150" width="600" height="18" fill="#26304d"/>
      <path d="M348 168 L452 168 L396 500 L348 500 Z M748 168 L852 168 L852 500 L796 500 Z" fill="rgba(190,220,255,.10)"/>
    </g>
    <path d="M250 675 L320 510 L880 510 L950 675 Z" fill="#333c5e"/>
    <path d="M320 510 L880 510 L896 548 L304 548 Z" fill="#46557e"/>

    <g aria-label="great lens">
      <rect x="540" y="452" width="120" height="62" rx="8" fill="#26304d"/>
      <rect x="522" y="436" width="156" height="22" rx="8" fill="#c9a15f"/>
      ${lit ? '<circle cx="600" cy="292" r="190" fill="url(#lensGlow)"/>' : ""}
      <path d="M600 148 Q692 196 692 292 Q692 388 600 436 Q508 388 508 292 Q508 196 600 148 Z"
            fill="${lensGlass}" stroke="#c9a15f" stroke-width="9"/>
      ${[196, 244, 292, 340, 388].map((y) => {
        const w = 92 - Math.abs(y - 292) * 0.34;
        return `<path d="M${600 - w} ${y} Q600 ${y + 26} ${600 + w} ${y}" fill="none" stroke="rgba(38,48,77,.45)" stroke-width="5"/>`;
      }).join("")}
      <path d="M552 176 Q528 292 552 408 M648 176 Q672 292 648 408" fill="none" stroke="rgba(38,48,77,.4)" stroke-width="5"/>
      <ellipse cx="600" cy="292" rx="34" ry="86" fill="${lit ? "#fff7d6" : "rgba(255,255,255,.20)"}"/>
      ${!f.lensClean ? `<g fill="rgba(20,20,28,.5)">
        <ellipse cx="556" cy="238" rx="42" ry="58"/><ellipse cx="648" cy="330" rx="46" ry="66"/>
        <ellipse cx="600" cy="292" rx="30" ry="44"/></g>` : ""}
      ${lit ? '<path d="M600 236 Q628 292 600 348 Q572 292 600 236 Z" fill="#fffbe8"/>' : ""}
    </g>

    <g aria-label="crank shaft">
      <rect x="742" y="452" width="96" height="62" rx="10" fill="#26304d"/>
      <circle cx="790" cy="440" r="34" fill="none" stroke="#8a94a8" stroke-width="11"/>
      <circle cx="790" cy="440" r="10" fill="#c9a15f"/>
      ${f.crankTurned
        ? '<path d="M790 440 L824 414" stroke="#c9a15f" stroke-width="12" stroke-linecap="round"/><circle cx="830" cy="410" r="11" fill="#8a5a10"/>'
        : '<path d="M790 440 L762 470" stroke="#6a7690" stroke-width="10" stroke-linecap="round"/>'}
      <text x="790" y="540" text-anchor="middle" font-size="15" fill="#d8c9a8" font-family="Georgia,serif" letter-spacing="2">CRANK</text>
    </g>

    <g aria-label="log book shelf">
      <rect x="356" y="452" width="104" height="14" fill="#5c3f20"/>
      <rect x="372" y="408" width="30" height="44" fill="#7a3542"/><rect x="406" y="416" width="26" height="36" fill="#37503f"/>
    </g>
    <g transform="translate(${state.miraX},622) scale(1.18)">${miraFigure({ lanternLit: f.lanternLit })}</g>
    <g aria-label="stairs down">
      <path d="M120 675 L150 540 L238 540 L252 675 Z" fill="#26304d"/>
      ${[566, 596, 626].map((y) => `<line x1="146" y1="${y}" x2="244" y2="${y}" stroke="#46557e" stroke-width="6"/>`).join("")}
      <text x="196" y="528" text-anchor="middle" font-size="15" fill="#d8c9a8" font-family="Georgia,serif" letter-spacing="2">STAIRS ↓</text>
    </g>
  </svg>`;
}

export function paintEnding(state) {
  return `
  <svg viewBox="0 0 1200 675" role="img" aria-label="Dawn over Brinehollow, the beacon lit and the mail ship safe in harbour">
    <defs>
      <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3a4a86"/><stop offset=".6" stop-color="#c96f4a"/><stop offset="1" stop-color="#ffc98a"/>
      </linearGradient>
      <radialGradient id="lanternGlow"><stop offset="0" stop-color="rgba(255,217,122,.85)"/><stop offset="1" stop-color="rgba(255,217,122,0)"/></radialGradient>
      <radialGradient id="beaconGlow"><stop offset="0" stop-color="rgba(255,236,170,.95)"/><stop offset="1" stop-color="rgba(255,236,170,0)"/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="rgba(255,236,170,.7)"/><stop offset="1" stop-color="rgba(255,236,170,0)"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="440" fill="url(#dawn)"/>
    <circle cx="300" cy="410" r="64" fill="#ffd9a0"/>
    <rect y="416" width="1200" height="140" fill="#2c4a7c"/>
    ${[444, 478, 514].map((y) => `<path d="M0 ${y} Q200 ${y - 9} 400 ${y} T800 ${y} T1200 ${y}" fill="none" stroke="rgba(255,217,160,.5)" stroke-width="3"/>`).join("")}
    <g aria-label="mail ship safe in harbour">
      <path d="M150 430 L330 430 L300 462 L184 462 Z" fill="#18244a"/>
      <rect x="208" y="396" width="66" height="34" fill="#26356b"/>
      <rect x="252" y="368" width="14" height="32" fill="#18244a"/>
      ${[190, 220, 250, 280].map((x) => `<circle cx="${x}" cy="444" r="5" fill="#ffd97a"/>`).join("")}
      <path d="M196 396 L196 356 L238 396 Z" fill="#fff3cf"/>
    </g>
    <path d="M880 675 L930 470 L1010 420 L1130 452 L1200 520 L1200 675 Z" fill="#39436e"/>
    <g aria-label="lighthouse lit">
      <path d="M1006 448 L1022 196 L1078 196 L1094 448 Z" fill="#f2ecdc"/>
      <path d="M1013 372 L1087 372 L1091 420 L1009 420 Z" fill="#c6453f"/>
      <path d="M1019 282 L1081 282 L1084 330 L1016 330 Z" fill="#c6453f"/>
      <rect x="1024" y="128" width="52" height="50" fill="#ffe9a8" stroke="#26304d" stroke-width="5"/>
      <path d="M1016 130 L1050 96 L1084 130 Z" fill="#26304d"/>
      <circle cx="1050" cy="153" r="92" fill="url(#beaconGlow)"/>
      <path d="M1026 140 L240 400 L268 452 L1030 172 Z" fill="url(#beam)" opacity=".75"/>
    </g>
    <path d="M0 540 L1200 512 L1200 675 L0 675 Z" fill="#4c587e"/>
    <g transform="translate(430,622) scale(1.18)">${miraFigure({ lanternLit: true })}</g>
    <g transform="translate(590,612) scale(1.1)">${bramFigure({ holdingRope: state.flags.bramHasRope })}</g>
    <g transform="translate(700,632) scale(1.0)">${misoCat({ awake: true })}</g>
    ${[[240, 120], [360, 84], [520, 130]].map(([x, y]) =>
      `<path d="M${x - 17} ${y} Q${x - 6} ${y - 11} ${x} ${y} Q${x + 6} ${y - 11} ${x + 17} ${y}" fill="none" stroke="#fff3cf" stroke-width="3.4" stroke-linecap="round"/>`).join("")}
  </svg>`;
}
