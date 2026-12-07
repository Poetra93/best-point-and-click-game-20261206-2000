// sound-synth.js — every sound is synthesized with WebAudio: rain-soft UI
// clicks, pickups, the harbour bell, pouring oil, a match strike, Miso's
// purr and the beacon's rising chord. No audio files, no network.

let ctx = null;
let muted = false;
let unlocked = false; // browsers require a user gesture before audio may start
if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", () => { unlocked = true; }, { once: true });
  window.addEventListener("keydown", () => { unlocked = true; }, { once: true });
}

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.12, when = 0, slideTo = null) {
  if (muted) return;
  try {
    const ac = audio(), t = ac.currentTime + when;
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* audio is decoration; never break the game for it */ }
}

function noise(dur, gain = 0.08, when = 0, freq = 1200) {
  if (muted) return;
  try {
    const ac = audio(), t = ac.currentTime + when;
    const buf = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = ac.createBufferSource(); src.buffer = buf;
    const filter = ac.createBiquadFilter(); filter.type = "bandpass"; filter.frequency.value = freq;
    const g = ac.createGain(); g.gain.value = gain;
    src.connect(filter).connect(g).connect(ac.destination);
    src.start(t);
  } catch { /* see tone() */ }
}

export const SOUNDS = {
  click: () => tone(660, 0.07, "triangle", 0.06),
  pickup: () => { tone(523, 0.1, "triangle", 0.1); tone(784, 0.14, "triangle", 0.1, 0.08); },
  success: () => [523, 659, 784].forEach((f, i) => tone(f, 0.22, "triangle", 0.11, i * 0.09)),
  deny: () => tone(196, 0.18, "square", 0.045, 0, 147),
  door: () => { noise(0.25, 0.05, 0, 500); tone(147, 0.2, "triangle", 0.07, 0.05); },
  unlock: () => { tone(880, 0.08, "square", 0.05); tone(1175, 0.16, "triangle", 0.09, 0.09); },
  bell: () => { tone(392, 1.6, "sine", 0.16); tone(587, 1.2, "sine", 0.07); tone(784, 0.9, "sine", 0.04); },
  pour: () => { noise(0.7, 0.07, 0, 700); tone(220, 0.6, "sine", 0.05, 0, 330); },
  ignite: () => { noise(0.18, 0.12, 0, 2600); tone(440, 0.5, "sine", 0.07, 0.12, 660); },
  crank: () => [0, 1, 2, 3].forEach((i) => tone(180 + i * 40, 0.12, "square", 0.05, i * 0.13)),
  purr: () => [0, 1, 2, 3, 4, 5].forEach((i) => tone(72, 0.16, "sine", 0.14, i * 0.17)),
  beacon: () => [262, 392, 523, 659, 784].forEach((f, i) => tone(f, 1.4, "triangle", 0.1, i * 0.16)),
};

export function playSound(name) {
  if (unlocked && name && SOUNDS[name]) SOUNDS[name]();
}
export function toggleMute() {
  muted = !muted;
  return muted;
}
export function isMuted() { return muted; }
