// audio.js — tiny synthesised sound effects, built with the Web Audio API.
// No audio files are shipped: every sound is a few oscillator notes, so the
// game loads nothing over the network and stays silent until the player
// interacts with the page.

export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensure() {
    if (!this.context) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) this.context = new Ctor();
    }
    if (this.context && this.context.state === 'suspended') this.context.resume();
  }

  tone(freq, start, duration, type, volume) {
    if (this.muted || !this.context) return;
    const now = this.context.currentTime + start;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.context.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  // A happy two-note pop when a difference is found.
  found() {
    this.tone(660, 0, 0.12, 'sine', 0.22);
    this.tone(990, 0.07, 0.18, 'sine', 0.22);
  }

  // A low buzz for a wrong click.
  miss() {
    this.tone(160, 0, 0.18, 'square', 0.08);
    this.tone(120, 0.05, 0.18, 'square', 0.06);
  }

  // A soft chime when a hint is spent.
  hint() {
    this.tone(880, 0, 0.1, 'triangle', 0.15);
    this.tone(1174, 0.08, 0.14, 'triangle', 0.15);
  }

  // A rising arpeggio when a level is cleared.
  win() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, i * 0.11, 0.22, 'triangle', 0.18));
  }

  // A short tick in the last ten seconds.
  tick() {
    this.tone(1200, 0, 0.05, 'square', 0.05);
  }

  // A descending line when time runs out.
  lose() {
    [392, 330, 262].forEach((f, i) => this.tone(f, i * 0.14, 0.2, 'triangle', 0.15));
  }
}
