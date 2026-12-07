// story-state.js — the whole game state in one plain object, plus the item
// catalogue. Puzzles read and write flags here; nothing else owns state, so a
// save is just this object as JSON and a screenshot state is a preset of it.

export const ITEMS = {
  lantern:  { icon: "🏮", name: "Storm lantern", look: "Father's storm lantern. Empty, cold, and far too dark." },
  note:     { icon: "✉️", name: "Father's note", look: "“Mira — if the lamp dies, trust the harbour. Everything you need is already here.”" },
  rope:     { icon: "🪢", name: "Coil of rope", look: "Good hemp rope, still dry inside the coil. Bram's ferry is straining at its mooring…" },
  driftwood:{ icon: "🪵", name: "Dry driftwood", look: "Driftwood from under the crates, dry as tinder. Perfect stove kindling." },
  brassKey: { icon: "🗝️", name: "Brass key", look: "Bram's brass key to the oil store. He keeps it polished like a coin." },
  oilCan:   { icon: "🛢️", name: "Empty oil can", look: "The cottage oil can. Bone dry — the store barrel will fix that." },
  fullOil:  { icon: "⛽", name: "Full oil can", look: "Heavy with lamp oil. Now the lantern can drink." },
  matches:  { icon: "🔥", name: "Damp matches", look: "A box of matches, soaked through. They'd need a warm stove to ever strike again." },
  dryMatches:{ icon: "✨", name: "Dry matches", look: "Warm, dry, and ready. One good strike is all the beacon asks." },
  cloth:    { icon: "🧣", name: "Lens cloth", look: "Father's lens cloth, soft as moth wings. Soot fears it." },
  wrench:   { icon: "🔧", name: "Crank wrench", look: "A heavy wrench from the oil store. It fits the lamp-room crank shaft." },
  fish:     { icon: "🐟", name: "Smoked fish", look: "A smoked herring from the cottage pantry. Miso has opinions about this." },
};

export function freshState() {
  return {
    scene: "harbour",
    miraX: 430,
    inventory: ["lantern", "note"],
    selectedItem: null,
    verb: "use",
    flags: {
      metBram: false, bramHasRope: false, gotKey: false, bramThanked: false,
      tookRope: false, tookDriftwood: false, cottageOpen: false,
      tookOilCan: false, tookMatches: false, tookCloth: false, tookFish: false,
      stoveLit: false, matchesDry: false, storeOpen: false, oilFilled: false,
      lanternFilled: false, lanternLit: false, tookWrench: false,
      lensClean: false, crankTurned: false, beaconLit: false,
      catFed: false, bellRung: false, photoSeen: false,
    },
    memories: [],        // story beats the journal + Bram remember
    actions: 0,          // meaningful clicks, shown on the ending card
    hintsUsed: 0,
    minutesLeft: 47,     // flavour clock; ticks down as puzzles are solved
    finished: false,
  };
}

// The objective line always names the next story beat, so a player is never
// lost and a screenshot always shows a goal.
export function currentObjective(state) {
  const f = state.flags;
  if (f.beaconLit) return "The beacon burns. The mail ship is safe.";
  if (f.lanternLit && !f.lensClean) return "Climb to the lamp room and clean the sooty lens.";
  if (f.lanternLit && !f.crankTurned) return "Turn the lamp-room crank so the lens can sweep the sea.";
  if (f.lanternLit) return "Light the great lamp!";
  if (f.lanternFilled && f.matchesDry) return "Strike a dry match and light your storm lantern.";
  if (f.lanternFilled) return "The lantern has oil. Now it needs a flame — dry those matches.";
  if (f.oilFilled) return "Pour the oil into your storm lantern (use the can on it, or on yourself).";
  if (f.storeOpen) return "Fill the oil can from the store barrel.";
  if (f.gotKey) return "Unlock the oil store with Bram's brass key.";
  if (f.bramHasRope) return "Bram is reaching for something in his pocket…";
  if (state.inventory.includes("rope")) return "Give the rope to Bram so he can moor his ferry.";
  return "Relight the beacon before the mail ship reaches the rocks.";
}

// Hint ladder: each rung is a story reason, never a bare instruction dump.
export const HINTS = [
  (s) => !s.flags.tookRope && "Bram's ferry is tearing at its mooring. The crates by the steps hide something he needs.",
  (s) => s.inventory.includes("rope") && "Bram remembers every kindness in this harbour. Give him the rope — click it, then click Bram.",
  (s) => s.flags.gotKey && !s.flags.storeOpen && "The brass key opens the oil store, the green door at the harbour's east end.",
  (s) => s.flags.storeOpen && !s.flags.oilFilled && "An empty can fills at a full barrel. The cottage keeps a can by its stove.",
  (s) => !s.flags.cottageOpen && "The cottage door is never locked to family. Click it and go in.",
  (s) => s.flags.oilFilled && !s.flags.lanternFilled && "Use the full oil can on your storm lantern in the inventory.",
  (s) => !s.flags.matchesDry && "Damp matches dry beside a lit stove — and stoves light with dry driftwood from under the crates.",
  (s) => s.flags.lanternFilled && s.flags.matchesDry && !s.flags.lanternLit && "Use the dry matches on the filled lantern. Then the tower stairs are yours.",
  (s) => s.flags.lanternLit && !s.flags.lensClean && "A sooty lens swallows light. Father's lens cloth hangs in the cottage.",
  (s) => s.flags.lensClean && !s.flags.crankTurned && "The crank handle snapped years ago — but a heavy wrench fits the shaft. Check the oil store.",
  (s) => s.flags.crankTurned && !s.flags.beaconLit && "Everything is ready. Use the great lamp, Mira.",
];

export function nextHint(state) {
  for (const rung of HINTS) {
    const text = rung(state);
    if (text) return text;
  }
  return "Trust the harbour, Mira. Everything you need is already here.";
}
