// puzzle-actions.js — the story logic of Brinehollow. Every hotspot click and
// every inventory combination lands here and returns dialogue lines plus the
// side effects the engine should show (scene change, journal entry, sound).
// Puzzles are solved from the story: Bram trades his key for the rope that
// saves his ferry, damp matches dry by a stove lit with dry driftwood, and
// the lamp needs oil, a clean lens and a crank that only a wrench can turn.

import { ITEMS } from "./story-state.js";

const say = (who, text) => ({ who, text });
const mira = (t) => say("Mira", t);
const bram = (t) => say("Bram", t);
const narrator = (t) => say("Brinehollow", t);

function give(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}
function takeAway(state, item) {
  state.inventory = state.inventory.filter((i) => i !== item);
  if (state.selectedItem === item) state.selectedItem = null;
}
function remember(state, memory, journal) {
  if (!state.memories.includes(memory)) state.memories.push(memory);
  return journal;
}
function tick(state, minutes) {
  state.minutesLeft = Math.max(3, state.minutesLeft - minutes);
}

export function combineItems(state, a, b) {
  const pair = [a, b].sort().join("+");
  const f = state.flags;
  state.actions += 1;
  if (pair === "fullOil+lantern") {
    takeAway(state, "fullOil"); f.lanternFilled = true; tick(state, 2);
    return { sound: "pour", lines: [mira("Glug… glug… There. Father's lantern is full of oil and ready for a flame.")],
      journal: remember(state, "lantern-filled", "Lantern filled. Now: a flame that isn't damp.") };
  }
  if (pair === "dryMatches+lantern") {
    if (!f.lanternFilled) return { sound: "deny", lines: [mira("A match over an empty lantern? The wick would just sigh at me. Oil first.")] };
    takeAway(state, "dryMatches"); f.lanternLit = true; tick(state, 2);
    return { sound: "ignite", lines: [mira("One strike — and the little lantern blooms gold. The tower stairs can't frighten me now.")],
      journal: remember(state, "lantern-lit", "My lantern burns. Up the lighthouse, Mira.") };
  }
  if (pair === "lantern+matches") {
    return { sound: "deny", lines: [mira("Pfft. Damp matches over a cold wick. They need a warm stove before they'll ever strike.")] };
  }
  if (pair === "lantern+oilCan") {
    return { sound: "deny", lines: [mira("The can is empty. The oil store barrel is where cans go to be useful.")] };
  }
  if (pair === "brassKey+lantern" || pair === "note+rope") {
    return { sound: "deny", lines: [mira("No. Some combinations are just clutter with ambition.")] };
  }
  return { sound: "deny", lines: [mira(`The ${ITEMS[a].name.toLowerCase()} and the ${ITEMS[b].name.toLowerCase()} have nothing to say to each other.`)] };
}

export function actOnHotspot(state, hotspotId, verb, itemId) {
  const f = state.flags;
  state.actions += 1;
  const look = verb === "look";

  // --- Using a held item on a hotspot -------------------------------------
  if (itemId) {
    if (itemId === "rope" && hotspotId === "bram" && !f.bramHasRope) return giveRopeToBram(state);
    if (itemId === "brassKey" && hotspotId === "storeDoor") return openStore(state);
    if (itemId === "oilCan" && hotspotId === "barrel") return fillOilCan(state);
    if (itemId === "driftwood" && hotspotId === "stove") return lightStove(state);
    if (itemId === "matches" && hotspotId === "stove") return dryMatchesAtStove(state);
    if (itemId === "fish" && hotspotId === "miso") return feedMiso(state);
    if (itemId === "cloth" && hotspotId === "lens") return cleanLens(state);
    if (itemId === "wrench" && hotspotId === "crank") return turnCrank(state);
    if (itemId === "dryMatches" && hotspotId === "lens") return lightBeacon(state);
    return { sound: "deny", lines: [mira(`That won't help here. The ${ITEMS[itemId].name.toLowerCase()} stays in my pocket.`)] };
  }

  switch (hotspotId) {
    // --- Harbour -----------------------------------------------------------
    case "bram": return talkToBram(state, verb);
    case "ferry":
      return { lines: [mira(f.bramHasRope
        ? "Moored fast with my rope. Bram keeps touching the knot like it's a medal."
        : "Bram's ferry, straining at a frayed mooring. One good gust and she's firewood.")] };
    case "bell":
      if (look) return { lines: [mira("The harbour bell. Father rang it for fog, for weddings, and once for a very lost cow.")] };
      f.bellRung = true;
      return { sound: "bell", lines: [narrator("BONNNNG. Gulls scatter. Somewhere, Bram mutters that the whole harbour heard that.")] };
    case "crates": return searchCrates(state, verb);
    case "ship":
      return { lines: [mira(`The mail ship, lights blinking through the rain. ${state.minutesLeft} minutes to the rocks if the beacon stays dark.`)] };
    case "lighthouse":
      return { lines: [mira(f.beaconLit ? "It burns. It actually burns." :
        "Dark. In thirty years Father never let it go dark. Tonight it's my watch.")] };
    case "cottageDoor":
      f.cottageOpen = true;
      return { goto: "cottage", sound: "door", lines: [mira("Home. Still smells of tea, lamp oil and Father's pipe.")] };
    case "storeDoor":
      if (f.storeOpen) return { goto: "store", sound: "door", lines: [mira("Oil, rope and iron. The store smells like every winter of my childhood.")] };
      if (state.inventory.includes("brassKey")) return openStore(state);
      return { sound: "deny", lines: [mira("Locked. The oil store key lives in Bram's pocket, and Bram only parts with it for a friend.")] };
    case "towerDoor":
      if (!f.lanternLit) return { sound: "deny", lines: [mira("Pitch black inside — ninety-one steps of it. I need my storm lantern lit before I climb.")] };
      return { goto: "lamp", sound: "door", lines: [narrator("Ninety-one steps, counted by lantern-light. The storm glass waits at the top.")] };

    // --- Cottage -----------------------------------------------------------
    case "window":
      return { lines: [mira("Rain on the glass, and the mail ship's lights beyond it. No time to watch.")] };
    case "photo":
      f.photoSeen = true;
      return { lines: [mira("Father at the lamp, 1962. He wrote under it: “A keeper is just someone who refuses the dark.”")],
        journal: remember(state, "photo", "“A keeper is just someone who refuses the dark.” — Father") };
    case "shelf": return searchShelf(state, verb);
    case "table":
      return { lines: [mira("Father's mug, still warm. He left in such a hurry for the mainland doctor… The note was under it.")] };
    case "stove": return useStove(state, verb);
    case "miso": return talkToMiso(state, verb);
    case "cottageExit": return { goto: "harbour", sound: "door", lines: [] };

    // --- Oil store ---------------------------------------------------------
    case "barrel":
      if (state.inventory.includes("oilCan")) return fillOilCan(state);
      if (f.oilFilled) return { lines: [mira("The barrel gurgles, satisfied. My can is already full of its best.")] };
      return { lines: [mira("A full barrel of lamp oil, and nothing to carry it in. The cottage keeps a can by the stove.")] };
    case "funnel":
      return { lines: [mira("Father's funnel, dented from the winter of the great spill. We do not speak of the great spill.")] };
    case "bench": return searchBench(state, verb);
    case "sacks":
      return { lines: [mira("Sacks of wick-trimming and a spare rope, stiff with tar. Bram would call this rope 'an insult'.")] };
    case "storeExit": return { goto: "harbour", sound: "door", lines: [] };

    // --- Lamp room ---------------------------------------------------------
    case "lens": return useLens(state, verb);
    case "crank":
      if (f.crankTurned) return { lines: [mira("The crank turns smooth and true. The lens is ready to sweep.")] };
      if (state.inventory.includes("wrench")) return turnCrank(state);
      return { sound: "deny", lines: [mira("The crank handle snapped off years ago. The bare shaft wants a heavy wrench — the oil store bench, maybe.")] };
    case "logbook":
      return { lines: [mira("Father's log, last entry: “Lamp trimmed. Lens polished. Mira knows the rest.” …I do, Father. I do.")],
        journal: remember(state, "logbook", "“Mira knows the rest.” — Father's log") };
    case "stairsDown": return { goto: "harbour", sound: "door", lines: [] };
    case "shipBelow":
      return { lines: [mira(`There she is, feeling for the channel. ${state.minutesLeft} minutes, Mira. Light it.`)] };
    default:
      return { lines: [mira("Nothing to do there.")] };
  }
}

function talkToBram(state, verb) {
  const f = state.flags;
  if (verb === "look") return { lines: [mira("Bram: ferryman, rope-mender, and the harbour's memory in oilskins.")] };
  if (state.inventory.includes("rope") && verb === "use" && !f.bramHasRope) return giveRopeToBram(state);
  if (!f.metBram) {
    f.metBram = true;
    return { lines: [
      bram("Mira! The beacon's dark and the mail ship's coming in blind. Your father's at the mainland doctor — it's your watch, girl."),
      mira("I know, Bram. My lantern's empty and the oil store's locked."),
      bram("Locked with my key, aye. And I'd hand it over — but my ferry's tearing loose and I can't leave her. A coil of good rope, Mira. That's the price of my pocket."),
    ], journal: remember(state, "met-bram", "Bram needs rope for his ferry; he holds the oil-store key.") };
  }
  if (!f.bramHasRope) return { lines: [bram("Rope, Mira. The crates by the steps — your father always kept a dry coil there.")] };
  if (!f.lanternLit) return { lines: [bram("You saved my ferry, so hear me: oil, flame, lens, crank. In that order, like your father taught you.")] };
  return { lines: [bram("That's my keeper. Up you go — I'll ring the bell when she sees your light.")] };
}

function giveRopeToBram(state) {
  const f = state.flags;
  takeAway(state, "rope"); f.bramHasRope = true; f.gotKey = true; give(state, "brassKey"); tick(state, 4);
  return { sound: "success", lines: [
    mira("Here, Bram. Dry hemp, straight from Father's crates."),
    bram("Ha! Look at that knot — your father taught you well. Ferry's safe, so the key's yours. Oil store, green door. And Mira… thank you."),
  ], journal: remember(state, "bram-rope", "Bram moored his ferry with my rope and gave me the brass key. He remembers kindnesses.") };
}

function searchCrates(state, verb) {
  const f = state.flags;
  if (!f.tookRope) {
    f.tookRope = true; give(state, "rope");
    return { sound: "pickup", lines: [mira("A dry coil of rope, exactly where Father always kept it. Bram's ferry just got luckier.")] };
  }
  if (!f.tookDriftwood) {
    f.tookDriftwood = true; give(state, "driftwood");
    return { sound: "pickup", lines: [mira("Under the crates: driftwood, dry as tinder. A stove would love this.")] };
  }
  return { lines: [mira("Fish crates. Empty, unless you count the smell, which is plentiful.")] };
}

function openStore(state) {
  state.flags.storeOpen = true; tick(state, 2);
  return { goto: "store", sound: "unlock", lines: [mira("Bram's key turns like it was oiled yesterday. Because Bram oils it. Every day.")] };
}

function searchShelf(state, verb) {
  const f = state.flags;
  if (verb === "look") return { lines: [mira("Pantry shelf: preserves, matches, Father's lens cloth, and one smoked herring with Miso's name on it.")] };
  if (!f.tookMatches) {
    f.tookMatches = true; give(state, "matches");
    return { sound: "pickup", lines: [mira("Matches! …Soaked through. Of course. A lit stove could dry them, though.")] };
  }
  if (!f.tookCloth) {
    f.tookCloth = true; give(state, "cloth");
    return { sound: "pickup", lines: [mira("Father's lens cloth. If the great lens is sooty, this is the answer.")] };
  }
  if (!f.tookFish) {
    f.tookFish = true; give(state, "fish");
    return { sound: "pickup", lines: [mira("One smoked herring. Miso is already pretending not to care.")] };
  }
  return { lines: [mira("Preserves and pickles. The beacon cannot be lit with pickles. I checked.")] };
}

function useStove(state, verb) {
  const f = state.flags;
  if (verb === "take" && !f.tookOilCan) {
    f.tookOilCan = true; give(state, "oilCan");
    return { sound: "pickup", lines: [mira("The cottage oil can, empty as a promise. The store barrel will fix that.")] };
  }
  if (!f.tookOilCan && verb === "use" && !f.stoveLit && !state.inventory.includes("driftwood")) {
    f.tookOilCan = true; give(state, "oilCan");
    return { sound: "pickup", lines: [mira("By the stove: the empty oil can. And the stove itself is cold — it wants dry kindling.")] };
  }
  if (!f.stoveLit) {
    if (state.inventory.includes("driftwood")) return lightStove(state);
    return { lines: [mira("Cold iron. Driftwood from under the harbour crates would light it in a minute.")] };
  }
  if (state.inventory.includes("matches") && !f.matchesDry) return dryMatchesAtStove(state);
  return { lines: [mira("The stove ticks and glows. Miso approves of this development.")] };
}

function lightStove(state) {
  const f = state.flags;
  takeAway(state, "driftwood"); f.stoveLit = true; tick(state, 3);
  const lines = [mira("Driftwood, a breath, and — there. The cottage exhales warmth.")];
  if (state.inventory.includes("matches") && !f.matchesDry) {
    lines.push(mira("And the damp matches, drying on the stove top… listen to them tick. Dry!"));
    takeAway(state, "matches"); give(state, "dryMatches"); f.matchesDry = true;
  }
  return { sound: "ignite", lines, journal: remember(state, "stove", "Stove lit with driftwood; the matches dried beside it.") };
}

function dryMatchesAtStove(state) {
  const f = state.flags;
  if (!f.stoveLit) return { sound: "deny", lines: [mira("A cold stove dries nothing. Light it first — dry driftwood, from under the crates.")] };
  takeAway(state, "matches"); give(state, "dryMatches"); f.matchesDry = true;
  return { sound: "success", lines: [mira("Warm iron, five patient minutes… The matches are dry and ready to strike.")] };
}

function talkToMiso(state, verb) {
  const f = state.flags;
  if (state.inventory.includes("fish") && verb === "use") return feedMiso(state);
  if (f.catFed) return { lines: [narrator("Miso, full of herring, guards the cottage like a small striped lighthouse.")] };
  return { lines: [mira("Miso. Keeper of the cottage, terror of herrings. She'd trade a secret for a fish, if cats kept secrets.")] };
}

function feedMiso(state) {
  takeAway(state, "fish"); state.flags.catFed = true;
  return { sound: "purr", lines: [
    narrator("Miso accepts the herring with enormous dignity, then headbutts Mira's boot. Twice."),
    mira("Blessing received. Now the beacon, before Bram writes a song about it."),
  ], journal: remember(state, "miso", "Miso fed. The cottage is guarded. Morale: high.") };
}

function fillOilCan(state) {
  const f = state.flags;
  takeAway(state, "oilCan"); give(state, "fullOil"); f.oilFilled = true; tick(state, 3);
  return { sound: "pour", lines: [mira("Funnel in, tap open… The can grows heavy with lamp oil. Now — into my lantern.")],
    journal: remember(state, "oil", "Oil can filled. Pour it into the storm lantern.") };
}

function searchBench(state, verb) {
  const f = state.flags;
  if (!f.tookWrench) {
    f.tookWrench = true; give(state, "wrench");
    return { sound: "pickup", lines: [mira("A heavy crank wrench. Father said a keeper's tools always know where they're needed.")] };
  }
  return { lines: [mira("Wick trimmers, spare glass, and a tin of screws labelled 'IMPORTANT — DO NOT SORT'.")] };
}

function cleanLens(state) {
  const f = state.flags;
  if (f.lensClean) return { lines: [mira("The lens already gleams. Father would nod, once, which from him is applause.")] };
  f.lensClean = true; tick(state, 3);
  return { sound: "success", lines: [mira("Round and round with Father's cloth… The soot lifts, and the great lens turns to crystal.")],
    journal: remember(state, "lens", "Lens polished clean. It can throw light again.") };
}

function turnCrank(state) {
  const f = state.flags;
  if (f.crankTurned) return { lines: [mira("Already turning true.")] };
  f.crankTurned = true; tick(state, 2);
  return { sound: "crank", lines: [mira("Wrench on the shaft — heave! Gears wake, weights descend, and the lens begins its slow sweep.")],
    journal: remember(state, "crank", "Crank turned with the wrench. The lens sweeps.") };
}

function useLens(state, verb) {
  const f = state.flags;
  if (verb === "look") return { lines: [mira(f.lensClean
    ? "A cathedral of glass prisms, clean and waiting for fire."
    : "The great lens, filmed with soot. Lit like this, it would glow like a coal, not shine like a star.")] };
  if (!f.lensClean) {
    if (state.inventory.includes("cloth")) return cleanLens(state);
    return { sound: "deny", lines: [mira("Soot. I need Father's lens cloth from the cottage shelf before this lens can shine.")] };
  }
  if (!f.crankTurned) return { sound: "deny", lines: [mira("Clean glass, still gears. Turn the crank first — a wrench fits its shaft.")] };
  return lightBeacon(state);
}

function lightBeacon(state) {
  const f = state.flags;
  if (!f.lensClean || !f.crankTurned) return useLens(state, "use");
  f.beaconLit = true; state.finished = true;
  return { goto: "ending", sound: "beacon", lines: [
    mira("One match. One wick. Come on, old light — shine like you mean it!"),
    narrator("The great lamp catches. The beam sweeps out over the black water and finds the mail ship — and the ship answers with her horn, safe in the channel."),
  ], journal: remember(state, "beacon", "THE BEACON BURNS. The ship is safe.") };
}
