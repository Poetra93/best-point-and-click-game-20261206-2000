// adventure-engine.js — the point-and-click engine: paints the current scene,
// lays glowing hotspots over it, walks Mira to what you clicked, runs the
// story logic, and keeps objective, clock, journal and inventory in sync.
// The cursor always says what will answer back ("Talk to Bram", "Use rope
// on Bram"), so the game is readable before a single click is spent.

import { freshState, currentObjective, nextHint, ITEMS } from "./story-state.js";
import { visibleHotspots, SCENE_NAMES } from "./hotspot-catalog.js";
import { actOnHotspot, combineItems } from "./puzzle-actions.js";
import { paintHarbour } from "./scene-art-harbour.js";
import { paintCottage, paintOilStore } from "./scene-art-interior.js";
import { paintLampRoom, paintEnding } from "./scene-art-lamp.js";
import { DialoguePresenter } from "./dialogue-presenter.js";
import { renderInventory } from "./inventory-strip.js";
import { playSound, toggleMute } from "./sound-synth.js";
import { saveGame, loadGame, clearSave } from "./save-progress.js";

const PAINTERS = {
  harbour: paintHarbour, cottage: paintCottage, store: paintOilStore,
  lamp: paintLampRoom, ending: paintEnding,
};
const VERB_WORDS = { look: "Look at", talk: "Talk to", take: "Take", use: "Use" };

const $ = (id) => document.getElementById(id);
const sceneEl = $("scene"), layerEl = $("hotspot-layer"), wrapEl = $("scene-wrap");
const dialogue = new DialoguePresenter($("speech"), $("speech-name"), $("speech-text"), $("speech-next"));

let state = freshState();
let walking = false;
const shotMode = new URLSearchParams(location.search).get("shot");

function render() {
  sceneEl.innerHTML = PAINTERS[state.scene](state);
  $("objective").innerHTML = "Objective: <b>" + currentObjective(state) + "</b>";
  $("clock-mins").textContent = state.minutesLeft;
  $("selected-item-name").textContent = state.selectedItem
    ? `— using ${ITEMS[state.selectedItem].icon} ${ITEMS[state.selectedItem].name} (Esc to put away)` : "";
  renderInventory($("inventory"), state, onItemClick, onItemLook);
  document.querySelectorAll("#verb-bar button").forEach((b) =>
    b.classList.toggle("active", b.dataset.verb === state.verb));
  renderHotspots();
}

function renderHotspots() {
  layerEl.innerHTML = "";
  for (const h of visibleHotspots(state)) {
    const btn = document.createElement("button");
    btn.type = "button";
    const shotTags = ["bram", "crates", "cottageDoor", "storeDoor", "stove", "shelf", "miso", "lens", "crank", "stairsDown"];
    btn.className = "hotspot" + (shotMode && shotTags.includes(h.id) ? " always-tag" : "");
    btn.dataset.hotspot = h.id;
    btn.style.left = (h.x / 12) + "%";
    btn.style.top = (h.y / 6.75) + "%";
    btn.style.width = (h.w / 12) + "%";
    btn.style.height = (h.h / 6.75) + "%";
    btn.setAttribute("aria-label", h.label);
    btn.innerHTML = `<span class="tag">${h.label}</span><span class="dot"></span>`;
    btn.addEventListener("click", () => onHotspotClick(h, state.verb));
    btn.addEventListener("contextmenu", (e) => { e.preventDefault(); onHotspotClick(h, "look"); });
    btn.addEventListener("mouseenter", (e) => showCursorLabel(h, e));
    btn.addEventListener("mousemove", moveCursorLabel);
    btn.addEventListener("mouseleave", () => { $("cursor-label").hidden = true; });
    layerEl.appendChild(btn);
  }
}

function cursorText(h) {
  if (state.selectedItem) return `Use <b>${ITEMS[state.selectedItem].name}</b> on ${h.label}`;
  const verb = state.verb === "use" ? h.verb : state.verb;
  return `${VERB_WORDS[verb]} <b>${h.label}</b>`;
}
function showCursorLabel(h, e) {
  const el = $("cursor-label");
  el.innerHTML = cursorText(h);
  el.hidden = false;
  moveCursorLabel(e);
}
function moveCursorLabel(e) {
  const el = $("cursor-label"), rect = wrapEl.getBoundingClientRect();
  el.style.left = Math.min(rect.width - 230, e.clientX - rect.left + 16) + "px";
  el.style.top = (e.clientY - rect.top + 18) + "px";
}

function walkTo(targetX, done) {
  const from = state.miraX, dist = Math.abs(targetX - from);
  if (dist < 24 || shotMode) { state.miraX = targetX; render(); done(); return; }
  walking = true;
  const start = performance.now(), dur = Math.min(750, 220 + dist * 0.9);
  const step = (now) => {
    const t = Math.min(1, (now - start) / dur);
    state.miraX = from + (targetX - from) * (1 - Math.pow(1 - t, 2));
    sceneEl.innerHTML = PAINTERS[state.scene](state);
    if (t < 1) requestAnimationFrame(step);
    else { walking = false; render(); done(); }
  };
  requestAnimationFrame(step);
}

function applyResult(result) {
  if (!result) return;
  if (result.sound) playSound(result.sound);
  if (result.journal) $("journal-text").textContent = result.journal;
  if (result.goto) {
    state.scene = result.goto;
    state.miraX = result.goto === "lamp" ? 400 : 430;
    showBanner(SCENE_NAMES[result.goto]);
  }
  render();
  const finish = () => { if (state.finished) showEnding(); };
  if (result.lines && result.lines.length) dialogue.speak(result.lines, finish);
  else finish();
}

function onHotspotClick(h, verb) {
  if (walking || state.finished) return;
  playSound("click");
  const item = state.selectedItem;
  const effectiveVerb = verb === "use" && !item ? h.verb : verb;
  walkTo(h.walkX, () => {
    const result = actOnHotspot(state, h.id, effectiveVerb, item);
    if (item) state.selectedItem = null;
    applyResult(result);
  });
}

function onItemClick(id) {
  playSound("click");
  if (state.selectedItem && state.selectedItem !== id) {
    const other = state.selectedItem;
    state.selectedItem = null;
    applyResult(combineItems(state, other, id));
    return;
  }
  state.selectedItem = state.selectedItem === id ? null : id;
  render();
}
function onItemLook(id) {
  dialogue.speak([{ who: ITEMS[id].name, text: ITEMS[id].look }]);
}

let bannerTimer = null;
function showBanner(text) {
  const el = $("scene-banner");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

function showEnding() {
  const memories = state.memories.length;
  $("ending-text").textContent =
    "The beam sweeps the harbour, the mail ship sounds her horn in the safe channel, " +
    "and Bram rings the bell like a wedding. Father's light burns — and tonight, it was Mira's.";
  $("ending-stats").textContent =
    `⏱ ${state.minutesLeft} minutes to spare · 🖱 ${state.actions} actions · ` +
    `📖 ${memories} journal memories · 💡 ${state.hintsUsed} hints` +
    (state.flags.catFed ? " · 🐱 Miso fed" : "") + (state.flags.bellRung ? " · 🔔 bell rung" : "");
  $("ending-card").hidden = false;
  render();
}

// --- Top tools -------------------------------------------------------------
$("hint-btn").addEventListener("click", () => {
  state.hintsUsed += 1;
  playSound("click");
  dialogue.speak([{ who: "Mira's journal", text: nextHint(state) }]);
});
$("sound-btn").addEventListener("click", (e) => {
  e.target.textContent = toggleMute() ? "🔇 Muted" : "🔊 Sound";
});
$("save-btn").addEventListener("click", () => {
  dialogue.speak([{ who: "Brinehollow", text: saveGame(state)
    ? "Saved. The storm will wait exactly where you left it."
    : "Saving failed — this browser is keeping secrets." }]);
});
$("restart-btn").addEventListener("click", restart);
$("play-again-btn").addEventListener("click", restart);
function restart() {
  clearSave();
  state = freshState();
  $("ending-card").hidden = true;
  $("journal-text").textContent = "Father's note: “Mira — if the lamp dies, trust the harbour. Everything you need is already here.”";
  render();
  showBanner(SCENE_NAMES.harbour);
  introLines();
}
document.querySelectorAll("#verb-bar button").forEach((b) =>
  b.addEventListener("click", () => { state.verb = b.dataset.verb; playSound("click"); render(); }));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { state.selectedItem = null; render(); }
  if (e.key === " " || e.key === "Enter") { if (dialogue.busy) { e.preventDefault(); dialogue.advance(); } }
  if (e.key.toLowerCase() === "h") $("hint-btn").click();
});

function introLines() {
  dialogue.speak([
    { who: "Brinehollow", text: "Storm dusk. The beacon is dark, Father is away, and the mail ship is feeling for the rocks." },
    { who: "Mira", text: "Forty-seven minutes. Oil, flame, lens, crank — like Father taught me. Trust the harbour." },
  ]);
}

// --- Deterministic screenshot states (?shot=cover|cottage|lamp|ending) -----
function applyShot(name) {
  const f = state.flags;
  if (name === "cover") {
    state.inventory = ["lantern", "note", "rope"];
    f.metBram = true; f.tookRope = true; state.miraX = 430; state.minutesLeft = 43;
    render(); showBanner(SCENE_NAMES.harbour);
    dialogue.hold({ who: "Bram", text: "A coil of good rope for my ferry, Mira — then the oil-store key is yours." });
  } else if (name === "cottage") {
    state.scene = "cottage";
    state.inventory = ["lantern", "note", "brassKey", "cloth", "fish"];
    Object.assign(f, { metBram: true, bramHasRope: true, gotKey: true, tookRope: true,
      tookDriftwood: true, cottageOpen: true, tookMatches: true, tookCloth: true,
      tookFish: true, stoveLit: true, matchesDry: true });
    state.miraX = 400; state.minutesLeft = 34;
    $("journal-text").textContent = "Stove lit with driftwood; the matches dried beside it.";
    render(); showBanner(SCENE_NAMES.cottage);
    dialogue.hold({ who: "Mira", text: "Stove lit, matches dry, Miso supervising. Now the oil store, Bram's key in hand." });
  } else if (name === "lamp") {
    state.scene = "lamp";
    state.inventory = ["lantern", "note", "cloth", "wrench"];
    Object.assign(f, { lanternLit: true, lanternFilled: true, matchesDry: true,
      lensClean: true, crankTurned: true, storeOpen: true, oilFilled: true });
    state.miraX = 380; state.minutesLeft = 18;
    $("journal-text").textContent = "Lens polished, crank turning. One match from morning.";
    render(); showBanner(SCENE_NAMES.lamp);
    dialogue.hold({ who: "Mira", text: "Lens clean, crank turning, ship below. One match, old light — shine like you mean it!" });
  } else if (name === "ending") {
    state.scene = "ending";
    state.inventory = ["lantern", "note", "brassKey", "cloth"];
    Object.assign(f, { beaconLit: true, lanternLit: true, bramHasRope: true, catFed: true, bellRung: true });
    state.finished = true; state.minutesLeft = 14; state.actions = 23;
    state.memories = ["met-bram", "bram-rope", "stove", "oil", "lens", "crank", "beacon"];
    render(); showEnding();
  }
}

// --- Boot ------------------------------------------------------------------
if (shotMode) {
  applyShot(shotMode);
} else {
  const saved = loadGame();
  if (saved && !saved.finished) {
    state = saved;
    render();
    showBanner(SCENE_NAMES[state.scene] || SCENE_NAMES.harbour);
    dialogue.speak([{ who: "Brinehollow", text: "Welcome back, keeper. The storm kept your place." }]);
  } else {
    render();
    showBanner(SCENE_NAMES.harbour);
    introLines();
  }
}

// Headless playtest hook: drive the real story logic without synthetic clicks.
window.__lantern = {
  get state() { return state; },
  act: (id, verb = "use", item = null) => { const r = actOnHotspot(state, id, verb, item); applyResult(r); return r; },
  combine: (a, b) => { const r = combineItems(state, a, b); applyResult(r); return r; },
  restart,
};
