// main.js — Twin Peeks: boot, game loop and the state machine.
// States: menu -> playing -> levelComplete -> playing ... -> victory,
// with a time-up screen when the clock runs out. The HUD lives in the DOM;
// the two panels, markers and effects live on the canvas.

import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { SoundBank } from './audio.js';
import { makeLevel, differencesLeft, levelCleared, scoreFind, scoreMiss, spendHint } from './levels.js';
import { Input, PANEL_X } from './input.js';
import { Renderer } from './render.js';
import { applyShot, SHOT_NAMES } from './shots.js';

const $ = (id) => document.getElementById(id);

export class TwinPeeksGame {
  constructor() {
    this.canvas = $('panels');
    this.renderer = new Renderer(this.canvas);
    this.input = new Input(this.canvas);
    this.sounds = new SoundBank();
    this.state = 'menu'; // menu | playing | levelComplete | victory | timeUp
    this.level = makeLevel(0);
    this.totalScore = 0;
    this.paused = false;
    this.lastFrame = 0;
    this.input.onCheck = (panel, x, y) => this.checkSpot(panel, x, y);
    this.input.onKey = (key) => this.handleKey(key);
    this.wireButtons();
  }

  wireButtons() {
    $('play-button').addEventListener('click', () => this.startGame());
    $('hint-button').addEventListener('click', () => this.useHint());
    $('sound-button').addEventListener('click', () => this.toggleSound());
    $('restart-button').addEventListener('click', () => this.startLevel(this.level.index, true));
    $('next-button').addEventListener('click', () => this.nextLevel());
    $('again-button').addEventListener('click', () => this.startGame());
    $('retry-button').addEventListener('click', () => this.startLevel(this.level.index, true));
    $('menu-button').addEventListener('click', () => this.showMenu());
    $('how-button').addEventListener('click', () => this.toggleHow());
  }

  startGame() {
    this.totalScore = 0;
    this.startLevel(0, true);
  }

  startLevel(index, resetScore) {
    this.level = makeLevel(index);
    if (resetScore) this.level.score = 0;
    this.state = 'playing';
    this.paused = false;
    this.hideOverlays();
    this.refreshHud();
  }

  nextLevel() {
    this.totalScore += this.level.score;
    if (this.level.index + 1 >= SCENES.length) {
      this.state = 'victory';
      this.showVictory();
    } else {
      this.startLevel(this.level.index + 1, true);
    }
    this.refreshHud();
  }

  showMenu() {
    this.state = 'menu';
    this.hideOverlays();
    $('menu-overlay').classList.remove('hidden');
    this.refreshHud();
  }

  hideOverlays() {
    for (const id of ['menu-overlay', 'complete-overlay', 'victory-overlay', 'timeup-overlay', 'how-overlay']) {
      $(id).classList.add('hidden');
    }
  }

  toggleHow() {
    $('how-overlay').classList.toggle('hidden');
  }

  toggleSound() {
    this.sounds.muted = !this.sounds.muted;
    $('sound-button').textContent = this.sounds.muted ? 'Sound: Off (M)' : 'Sound: On (M)';
  }

  // --- the hunt ---------------------------------------------------------
  checkSpot(panel, x, y) {
    if (this.state !== 'playing' || this.paused) return;
    this.sounds.ensure();
    const now = performance.now();
    const unfound = this.level.scene.differences.filter((d) => !this.level.found.has(d.id));
    const hit = unfound.find((d) => Math.hypot(d.x - x, d.y - y) <= d.r + 10);
    if (hit) {
      this.level.found.add(hit.id);
      const gained = scoreFind(this.level);
      this.sounds.found();
      for (let p = 0; p < 2; p++) {
        this.renderer.addEffect({ kind: 'ring', x: PANEL_X[p] + hit.x, y: hit.y, r: hit.r, born: now, life: 500 });
      }
      this.renderer.addEffect({ kind: 'score', x: PANEL_X[panel] + hit.x + 14, y: hit.y - 10, text: `+${gained}`, born: now, life: 900 });
      $('found-note').textContent = `Found it — ${hit.name}!`;
      if (levelCleared(this.level)) {
        this.sounds.win();
        this.state = 'levelComplete';
        this.showLevelComplete();
      }
    } else {
      scoreMiss(this.level);
      this.sounds.miss();
      this.renderer.addEffect({ kind: 'miss', x: PANEL_X[panel] + x, y, born: now, life: 700 });
      $('found-note').textContent = 'Not quite — that spot matches. −5 seconds.';
    }
    this.refreshHud();
  }

  useHint() {
    if (this.state !== 'playing' || this.paused) return;
    this.sounds.ensure();
    const pick = spendHint(this.level, performance.now());
    if (pick) {
      this.sounds.hint();
      $('found-note').textContent = `Hint: look near the gold ring (−${50} points).`;
    } else {
      $('found-note').textContent = this.level.hintsLeft <= 0 ? 'No hints left in this level.' : 'Nothing left to hint at.';
    }
    this.refreshHud();
  }

  handleKey(key) {
    if (key === 'h' || key === 'H') this.useHint();
    if (key === 'm' || key === 'M') this.toggleSound();
    if (key === 'r' || key === 'R') {
      if (this.state === 'playing' || this.state === 'timeUp') this.startLevel(this.level.index, true);
    }
    if (key === 'n' || key === 'N') {
      if (this.state === 'levelComplete') this.nextLevel();
    }
    if (key === 'Enter' && this.state === 'menu') this.startGame();
  }

  // --- overlays ---------------------------------------------------------
  showLevelComplete() {
    const timeBonus = Math.round(this.level.timeLeft) * 2;
    this.level.score += timeBonus;
    $('complete-title').textContent = `${this.level.scene.name} — cleared!`;
    $('complete-detail').textContent =
      `All ${this.level.scene.differences.length} differences found. ` +
      `Time bonus +${timeBonus}. Level score ${this.level.score}. Total ${this.totalScore + this.level.score}.`;
    $('complete-stars').textContent = '★★★';
    $('next-button').textContent = this.level.index + 1 >= SCENES.length ? 'See the final score (N)' : 'Next scene (N)';
    $('complete-overlay').classList.remove('hidden');
    this.refreshHud();
  }

  showVictory() {
    $('victory-score').textContent = `Final score: ${this.totalScore}`;
    $('victory-overlay').classList.remove('hidden');
  }

  showTimeUp() {
    this.state = 'timeUp';
    this.sounds.lose();
    $('timeup-detail').textContent =
      `You found ${this.level.found.size} of ${this.level.scene.differences.length} differences in ${this.level.scene.name}.`;
    $('timeup-overlay').classList.remove('hidden');
  }

  // --- HUD --------------------------------------------------------------
  refreshHud() {
    $('level-name').textContent = `Scene ${this.level.index + 1} of ${SCENES.length} — ${this.level.scene.name}`;
    $('counter').textContent =
      `Found ${this.level.found.size} / ${this.level.scene.differences.length} · ${differencesLeft(this.level)} to go`;
    $('score').textContent = `Score ${this.totalScore + this.level.score}`;
    $('hints').textContent = `Hints ${this.level.hintsLeft} (H)`;
    $('timer-text').textContent = `${Math.ceil(this.level.timeLeft)}s`;
    const frac = Math.max(0, this.level.timeLeft / this.level.timeTotal);
    $('timer-fill').style.width = `${frac * 100}%`;
    $('timer-fill').classList.toggle('low', frac < 0.2);
    const dots = $('level-dots');
    dots.textContent = SCENES.map((s, i) => (i < this.level.index ? '●' : i === this.level.index ? '◉' : '○')).join(' ');
  }

  // --- loop -------------------------------------------------------------
  frame(now) {
    const dt = Math.min(0.1, (now - this.lastFrame) / 1000 || 0);
    this.lastFrame = now;
    if (this.state === 'playing' && !this.paused) {
      this.level.timeLeft -= dt;
      const whole = Math.ceil(this.level.timeLeft);
      if (whole !== this.level.lastTickSecond) {
        this.level.lastTickSecond = whole;
        if (whole <= 10 && whole > 0) this.sounds.tick();
      }
      if (this.level.timeLeft <= 0) {
        this.level.timeLeft = 0;
        this.showTimeUp();
      }
      this.refreshHud();
    }
    if (this.state !== 'menu') {
      this.renderer.draw(this.level, this.input.crosshair, now);
    } else {
      // The garden sits behind the title screen.
      this.renderer.draw(this.level, { x: 0, y: 0, visible: false }, now);
    }
    requestAnimationFrame((t) => this.frame(t));
  }

  boot() {
    const params = new URLSearchParams(location.search);
    const shot = params.get('shot');
    if (shot && SHOT_NAMES.includes(shot)) {
      applyShot(this, shot);
      this.state = 'playing';
      this.lastFrame = performance.now();
      this.renderer.draw(this.level, this.input.crosshair, performance.now());
      return;
    }
    this.showMenu();
    this.lastFrame = performance.now();
    requestAnimationFrame((t) => this.frame(t));
  }
}

const game = new TwinPeeksGame();
game.boot();
