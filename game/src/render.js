// render.js — paints the two panels, the markers and the floating effects.
// Found differences get a green ring and a check on BOTH panels; a wrong
// click leaves a fading red X; a hint draws a pulsing gold ring.

import { PANEL_W, PANEL_H, SCENE_PAINTERS } from './scenes.js';
import { PANEL_X, PANEL_GAP } from './input.js';
import { hintActive } from './levels.js';

export const CANVAS_W = PANEL_W * 2 + PANEL_GAP;
export const CANVAS_H = PANEL_H;

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.canvas.width = CANVAS_W;
    this.canvas.height = CANVAS_H;
    this.ctx = canvas.getContext('2d');
    this.effects = [];
  }

  addEffect(effect) {
    this.effects.push(effect);
  }

  draw(level, crosshair, now) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    const painter = SCENE_PAINTERS[level.index];
    for (let p = 0; p < 2; p++) {
      ctx.save();
      ctx.translate(PANEL_X[p], 0);
      painter(ctx, p);
      ctx.restore();
      // Soft frame around each panel.
      ctx.strokeStyle = 'rgba(55, 71, 79, 0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(PANEL_X[p] + 1, 1, PANEL_W - 2, PANEL_H - 2);
      // Panel labels: ORIGINAL on the left, CHANGED on the right.
      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillStyle = 'rgba(55, 71, 79, 0.85)';
      ctx.fillText(p === 0 ? 'ORIGINAL' : 'CHANGED', PANEL_X[p] + 12, 24);
    }

    // Found markers on both panels.
    for (const d of level.scene.differences) {
      if (!level.found.has(d.id)) continue;
      for (let p = 0; p < 2; p++) this.drawFoundMark(PANEL_X[p] + d.x, d.y, d.r);
    }

    // The active hint: a pulsing gold ring on both panels.
    if (hintActive(level, now) && level.hintTarget) {
      const pulse = 1 + 0.12 * Math.sin(now / 130);
      const d = level.hintTarget;
      for (let p = 0; p < 2; p++) {
        ctx.beginPath();
        ctx.arc(PANEL_X[p] + d.x, d.y, (d.r + 10) * pulse, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.95)';
        ctx.lineWidth = 4;
        ctx.stroke();
      }
    }

    // Effects: expanding rings, floating score text, fading miss marks.
    this.effects = this.effects.filter((fx) => now - fx.born < fx.life);
    for (const fx of this.effects) this.drawEffect(fx, now);

    // Keyboard crosshair.
    if (crosshair.visible) {
      ctx.beginPath();
      ctx.arc(crosshair.x, crosshair.y, 14, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(21, 101, 192, 0.9)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(crosshair.x - 20, crosshair.y);
      ctx.lineTo(crosshair.x + 20, crosshair.y);
      ctx.moveTo(crosshair.x, crosshair.y - 20);
      ctx.lineTo(crosshair.x, crosshair.y + 20);
      ctx.stroke();
    }
  }

  drawFoundMark(x, y, r) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.arc(x, y, r + 6, 0, Math.PI * 2);
    ctx.strokeStyle = '#2e9e44';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r + 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(46, 158, 68, 0.12)';
    ctx.fill();
    // Check mark.
    ctx.beginPath();
    ctx.moveTo(x - r * 0.45, y);
    ctx.lineTo(x - r * 0.1, y + r * 0.4);
    ctx.lineTo(x + r * 0.5, y - r * 0.4);
    ctx.strokeStyle = '#2e9e44';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  drawEffect(fx, now) {
    const ctx = this.ctx;
    const age = (now - fx.born) / fx.life;
    if (fx.kind === 'ring') {
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, fx.r + age * 26, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(46, 158, 68, ${1 - age})`;
      ctx.lineWidth = 4;
      ctx.stroke();
    } else if (fx.kind === 'score') {
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.fillStyle = `rgba(46, 125, 50, ${1 - age})`;
      ctx.fillText(fx.text, fx.x, fx.y - age * 34);
    } else if (fx.kind === 'miss') {
      ctx.strokeStyle = `rgba(229, 57, 53, ${1 - age})`;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      const s = 10;
      ctx.beginPath();
      ctx.moveTo(fx.x - s, fx.y - s);
      ctx.lineTo(fx.x + s, fx.y + s);
      ctx.moveTo(fx.x + s, fx.y - s);
      ctx.lineTo(fx.x - s, fx.y + s);
      ctx.stroke();
    }
  }
}
