// hotspot-catalog.js — every clickable thing in Brinehollow, where it sits in
// the 1200×675 painted scene, what the cursor calls it, and where Mira walks
// to use it. A hotspot may hide itself once its story beat is done (the rope
// leaves the crates, the wrench leaves the bench).

const H = (id, label, verb, x, y, w, h, walkX, extra = {}) =>
  ({ id, label, verb, x, y, w, h, walkX, ...extra });

export const HOTSPOTS = {
  harbour: [
    H("bram", "Bram the ferryman", "talk", 226, 372, 140, 190, 400),
    H("ferry", "Bram's ferry", "look", 30, 452, 250, 126, 330),
    H("bell", "Harbour bell", "use", 362, 452, 84, 112, 452),
    H("crates", "Fish crates", "take", 484, 428, 118, 128, 520),
    H("cottageDoor", "Keeper's cottage", "use", 612, 282, 212, 256, 700),
    H("storeDoor", "Oil store door", "use", 830, 336, 150, 202, 880),
    H("towerDoor", "Lighthouse door", "use", 1000, 380, 110, 120, 1000),
    H("ship", "Mail ship", "look", 70, 352, 150, 84, 430),
    H("lighthouse", "The dark lighthouse", "look", 1000, 88, 110, 290, 960),
  ],
  cottage: [
    H("window", "Storm window", "look", 78, 72, 212, 258, 260),
    H("photo", "Father's photograph", "look", 396, 88, 166, 202, 470),
    H("shelf", "Pantry shelf", "take", 80, 318, 330, 176, 330),
    H("table", "Kitchen table", "look", 462, 428, 246, 132, 560),
    H("stove", "Iron stove", "use", 752, 290, 212, 252, 720),
    H("miso", "Miso the cat", "talk", 1008, 528, 128, 84, 940),
    H("cottageExit", "Door to the harbour", "use", 1012, 292, 112, 238, 980),
  ],
  store: [
    H("barrel", "Lamp-oil barrel", "use", 352, 318, 170, 238, 470),
    H("funnel", "Funnel & tap", "look", 388, 318, 150, 160, 500),
    H("bench", "Tool bench", "take", 848, 392, 288, 168, 900),
    H("sacks", "Sacks & spare rope", "look", 104, 452, 252, 112, 330),
    H("storeExit", "Door to the harbour", "use", 1012, 278, 116, 248, 980),
  ],
  lamp: [
    H("lens", "The great lens", "use", 500, 140, 200, 306, 470),
    H("crank", "Crank shaft", "use", 736, 398, 116, 124, 720),
    H("logbook", "Keeper's log book", "look", 348, 400, 120, 72, 430),
    H("stairsDown", "Stairs down", "use", 112, 512, 148, 163, 300),
    H("shipBelow", "Mail ship below", "look", 88, 418, 128, 62, 380),
  ],
  ending: [],
};

export const SCENE_NAMES = {
  harbour: "⚓ BRINEHOLLOW HARBOUR — storm dusk",
  cottage: "🏠 THE KEEPER'S COTTAGE",
  store: "🛢️ THE OIL STORE",
  lamp: "🔭 THE LAMP ROOM",
  ending: "🌅 DAWN — THE SHIP IS SAFE",
};

// Which hotspots still exist given the story flags.
export function visibleHotspots(state) {
  return (HOTSPOTS[state.scene] || []).filter((h) => {
    if (h.id === "crates" && state.flags.tookRope && state.flags.tookDriftwood) return false;
    return true;
  });
}
