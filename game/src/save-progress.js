// save-progress.js — one-slot save in localStorage. The state object is plain
// JSON by design (see story-state.js), so saving is a stringify and loading
// is a parse with a shape check; a corrupt save simply starts fresh.

const KEY = "last-lantern-brinehollow-save-v1";

export function saveGame(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.scene !== "string" || !parsed.flags || !Array.isArray(parsed.inventory)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearSave() {
  try { localStorage.removeItem(KEY); } catch { /* nothing to clear */ }
}
