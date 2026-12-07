// inventory-strip.js — the inventory bar under the scene. Click an item to
// pick it up (the cursor label then says what it will do), click another item
// to combine them, right-click to examine. The strip always shows icon and
// name so a shrunk screenshot still reads what Mira carries.

import { ITEMS } from "./story-state.js";

export function renderInventory(el, state, onItemClick, onItemLook) {
  el.innerHTML = "";
  if (state.inventory.length === 0) {
    el.innerHTML = '<span class="inv-empty">Empty pockets, full heart.</span>';
    return;
  }
  for (const id of state.inventory) {
    const item = ITEMS[id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "inv-slot" + (state.selectedItem === id ? " selected" : "");
    btn.dataset.item = id;
    btn.title = `${item.name} — click to use, right-click to look`;
    btn.innerHTML = `<span class="icon">${item.icon}</span><span class="name">${item.name}</span>`;
    btn.addEventListener("click", () => onItemClick(id));
    btn.addEventListener("contextmenu", (e) => { e.preventDefault(); onItemLook(id); });
    el.appendChild(btn);
  }
}
