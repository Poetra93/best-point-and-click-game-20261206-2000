// dialogue-presenter.js — the speech box at the foot of the scene. Lines queue
// up and advance on click / Space / Enter, so a conversation reads at the
// player's pace and a screenshot can hold one perfect line.

export class DialoguePresenter {
  constructor(boxEl, nameEl, textEl, nextBtn) {
    this.box = boxEl; this.nameEl = nameEl; this.textEl = textEl;
    this.queue = []; this.onDone = null;
    nextBtn.addEventListener("click", () => this.advance());
    this.box.addEventListener("click", (e) => { if (e.target !== nextBtn) this.advance(); });
  }
  get busy() { return this.queue.length > 0 || !this.box.hidden; }
  speak(lines, onDone = null) {
    if (!lines || lines.length === 0) { if (onDone) onDone(); return; }
    this.queue.push(...lines);
    this.onDone = onDone;
    if (this.box.hidden) this.showNext();
  }
  showNext() {
    const line = this.queue.shift();
    if (!line) {
      this.box.hidden = true;
      const done = this.onDone; this.onDone = null;
      if (done) done();
      return;
    }
    this.nameEl.textContent = line.who;
    this.textEl.textContent = line.text;
    this.box.hidden = false;
  }
  advance() {
    if (!this.box.hidden) this.showNext();
  }
  hold(line) { // deterministic single line for screenshot states
    this.queue = [];
    this.nameEl.textContent = line.who;
    this.textEl.textContent = line.text;
    this.box.hidden = false;
  }
}
