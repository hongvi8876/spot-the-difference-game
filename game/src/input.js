// input.js — mouse and keyboard play.
// The mouse clicks either panel; the keyboard drives a crosshair with the
// arrow keys and checks the spot with Enter or Space. H spends a hint,
// R restarts the level, M toggles sound, N moves on after a cleared level.

import { PANEL_W, PANEL_H } from './scenes.js';

export const PANEL_GAP = 60;
export const PANEL_X = [0, PANEL_W + PANEL_GAP];

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.crosshair = { x: PANEL_W + PANEL_GAP + PANEL_W / 2, y: PANEL_H / 2, visible: false };
    this.onCheck = null; // (panel, x, y) => void
    this.onKey = null; // (key) => void
    canvas.addEventListener('pointerdown', (e) => this.handlePointer(e));
    window.addEventListener('keydown', (e) => this.handleKey(e));
  }

  panelAt(canvasX, canvasY) {
    if (canvasY < 0 || canvasY > PANEL_H) return null;
    for (let p = 0; p < 2; p++) {
      if (canvasX >= PANEL_X[p] && canvasX <= PANEL_X[p] + PANEL_W) {
        return { panel: p, x: canvasX - PANEL_X[p], y: canvasY };
      }
    }
    return null;
  }

  handlePointer(e) {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const hit = this.panelAt(x, y);
    if (hit && this.onCheck) this.onCheck(hit.panel, hit.x, hit.y);
  }

  handleKey(e) {
    const step = e.shiftKey ? 24 : 10;
    const c = this.crosshair;
    let used = true;
    switch (e.key) {
      case 'ArrowLeft':
        c.x = Math.max(0, c.x - step);
        c.visible = true;
        break;
      case 'ArrowRight':
        c.x = Math.min(PANEL_W * 2 + PANEL_GAP, c.x + step);
        c.visible = true;
        break;
      case 'ArrowUp':
        c.y = Math.max(0, c.y - step);
        c.visible = true;
        break;
      case 'ArrowDown':
        c.y = Math.min(PANEL_H, c.y + step);
        c.visible = true;
        break;
      case 'Enter':
      case ' ': {
        c.visible = true;
        const hit = this.panelAt(c.x, c.y);
        if (hit && this.onCheck) this.onCheck(hit.panel, hit.x, hit.y);
        break;
      }
      default:
        used = false;
    }
    if (used) e.preventDefault();
    if (this.onKey) this.onKey(e.key);
  }
}
