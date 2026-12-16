// scenes.js — the three hand-drawn scenes of Twin Peeks.
// Every scene is painted twice, once per panel, from the same code: the left
// panel (variant 0) is the original, the right panel (variant 1) hides one
// small change per difference. Panel space is 560 x 440 for every scene.
// Nothing here uses randomness: the same scene always paints the same way.

export const PANEL_W = 560;
export const PANEL_H = 440;

// One difference: where a player may click (panel-local coords) and its name.
export function makeDifference(id, name, x, y, r) {
  return { id, name, x, y, r };
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function skyGradient(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 300);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, 300);
}

function cloud(ctx, x, y, s) {
  circle(ctx, x, y, 20 * s, '#ffffff');
  circle(ctx, x + 18 * s, y + 4 * s, 15 * s, '#ffffff');
  circle(ctx, x - 18 * s, y + 5 * s, 14 * s, '#ffffff');
  rect(ctx, x - 26 * s, y + 2 * s, 52 * s, 14 * s, '#ffffff');
}

// ---------------------------------------------------------------- garden
export const GARDEN = {
  name: 'Sunny Garden',
  blurb: 'A cottage garden on a bright morning. 7 differences hide here.',
  differences: [
    makeDifference('sun-face', 'the sun lost its smile', 70, 62, 40),
    makeDifference('cloud', 'a cloud drifted away', 420, 82, 38),
    makeDifference('curtains', 'the curtains vanished', 350, 240, 30),
    makeDifference('smoke', 'the chimney stopped smoking', 483, 122, 28),
    makeDifference('apple', 'an apple fell off the tree', 115, 202, 18),
    makeDifference('picket', 'a fence picket went missing', 252, 350, 20),
    makeDifference('flower', 'a flower changed colour', 230, 388, 20),
  ],
};

export function drawGarden(ctx, variant) {
  skyGradient(ctx, '#8fd4ff', '#dff3ff');
  // Sun (difference: smiling face only in the original)
  circle(ctx, 70, 62, 34, '#ffd93b');
  ctx.strokeStyle = '#f5b90d';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, 70 + Math.cos(a) * 42, 62 + Math.sin(a) * 42, 70 + Math.cos(a) * 52, 62 + Math.sin(a) * 52, '#f5b90d', 4);
  }
  if (variant === 0) {
    circle(ctx, 60, 56, 4, '#7a4a00');
    circle(ctx, 80, 56, 4, '#7a4a00');
    ctx.beginPath();
    ctx.arc(70, 66, 12, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#7a4a00';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  cloud(ctx, 220, 55, 1);
  // Difference: the second cloud exists only in the original.
  if (variant === 0) cloud(ctx, 420, 82, 0.9);

  // Butterfly (decorative, same in both panels)
  ctx.save();
  ctx.translate(150, 118);
  ellipse(ctx, -8, 0, 9, 6, '#c77dff');
  ellipse(ctx, 8, 0, 9, 6, '#e0aaff');
  ctx.restore();

  // Grass
  rect(ctx, 0, 300, PANEL_W, 140, '#7ec850');
  rect(ctx, 0, 300, PANEL_W, 10, '#6db344');
  // Path
  poly(ctx, [[330, 440], [380, 330], [410, 330], [430, 440]], '#e8d5a8');

  // Tree (left)
  rect(ctx, 82, 225, 18, 105, '#8b5a2b');
  circle(ctx, 90, 195, 62, '#4caf50');
  circle(ctx, 48, 215, 40, '#58b368');
  circle(ctx, 132, 215, 40, '#58b368');
  circle(ctx, 60, 182, 10, '#e53935');
  circle(ctx, 90, 156, 10, '#e53935');
  // Difference: this apple exists only in the original.
  if (variant === 0) circle(ctx, 115, 202, 10, '#e53935');

  // Cottage
  rect(ctx, 300, 190, 200, 140, '#ffd9a0');
  poly(ctx, [[285, 195], [400, 130], [515, 195]], '#e2725b');
  rect(ctx, 468, 138, 26, 58, '#b5654a');
  // Difference: chimney smoke only in the original.
  if (variant === 0) {
    circle(ctx, 481, 122, 12, 'rgba(255,255,255,0.85)');
    circle(ctx, 492, 104, 15, 'rgba(255,255,255,0.7)');
    circle(ctx, 505, 84, 18, 'rgba(255,255,255,0.55)');
  }
  rect(ctx, 388, 258, 44, 72, '#8b5a2b');
  circle(ctx, 424, 294, 4, '#ffd93b');
  rect(ctx, 330, 218, 42, 42, '#bfe8ff');
  line(ctx, 351, 218, 351, 260, '#8b5a2b', 3);
  line(ctx, 330, 239, 372, 239, '#8b5a2b', 3);
  // Difference: pink curtains only in the original.
  if (variant === 0) {
    rect(ctx, 330, 218, 9, 42, '#ff8fab');
    rect(ctx, 363, 218, 9, 42, '#ff8fab');
  }

  // Fence
  for (let x = 16; x < PANEL_W; x += 28) {
    // Difference: one picket is missing in the changed panel.
    if (variant === 1 && x === 240) continue;
    poly(ctx, [[x, 330], [x + 8, 322], [x + 16, 330], [x + 16, 372], [x, 372]], '#ffffff');
  }
  rect(ctx, 0, 344, PANEL_W, 6, '#f2f2f2');

  // Flower bed
  drawFlower(ctx, 180, 392, '#ff5964');
  // Difference: the middle flower is red in the original, yellow in the changed panel.
  drawFlower(ctx, 230, 388, variant === 0 ? '#ff5964' : '#ffd93b');
  drawFlower(ctx, 282, 392, '#ff5964');

  // Cat sitting by the path (decorative)
  ellipse(ctx, 520, 408, 20, 14, '#ff9f1c');
  circle(ctx, 520, 388, 13, '#ff9f1c');
  poly(ctx, [[510, 378], [514, 366], [520, 376]], '#ff9f1c');
  poly(ctx, [[530, 378], [526, 366], [520, 376]], '#ff9f1c');
}

function drawFlower(ctx, x, y, petal) {
  line(ctx, x, y, x, y + 22, '#3e8e41', 4);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 7, petal);
  }
  circle(ctx, x, y, 6, '#ffd93b');
}

// ---------------------------------------------------------------- harbour
export const HARBOUR = {
  name: 'Harbour at Dusk',
  blurb: 'Fishing boats come home as the lighthouse wakes. 7 differences hide here.',
  differences: [
    makeDifference('moon', 'the moon changed shape', 470, 62, 32),
    makeDifference('beam', 'the lighthouse beam went dark', 155, 122, 32),
    makeDifference('flag', 'the lighthouse flag is gone', 76, 82, 18),
    makeDifference('sail', 'a sail changed colour', 382, 282, 32),
    makeDifference('gull', 'a gull flew away', 262, 72, 18),
    makeDifference('buoy', 'the buoy lost its stripes', 300, 382, 24),
    makeDifference('crate', 'a crate vanished from the dock', 472, 362, 26),
  ],
};

export function drawHarbour(ctx, variant) {
  const g = ctx.createLinearGradient(0, 0, 0, 260);
  g.addColorStop(0, '#2e1a47');
  g.addColorStop(0.6, '#b34a6e');
  g.addColorStop(1, '#ff9e5e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, 260);
  // Stars (fixed positions, decorative)
  const stars = [[40, 30], [150, 45], [240, 26], [330, 50], [520, 30], [200, 110], [430, 120]];
  for (const [sx, sy] of stars) circle(ctx, sx, sy, 2, '#ffffff');
  // Moon (difference: full in the original, crescent in the changed panel)
  circle(ctx, 470, 62, 26, '#fff3c4');
  if (variant === 1) circle(ctx, 482, 56, 22, '#c98a7a');

  // Sea
  const sea = ctx.createLinearGradient(0, 260, 0, PANEL_H);
  sea.addColorStop(0, '#1e5f8a');
  sea.addColorStop(1, '#123f5e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 260, PANEL_W, 180);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  for (const wy of [290, 330, 380, 415]) {
    ctx.beginPath();
    for (let x = 0; x <= PANEL_W; x += 20) ctx.lineTo(x, wy + Math.sin(x / 40 + wy) * 3);
    ctx.stroke();
  }

  // Lighthouse
  rect(ctx, 46, 120, 60, 180, '#ffffff');
  rect(ctx, 46, 160, 60, 26, '#e53935');
  rect(ctx, 46, 220, 60, 26, '#e53935');
  rect(ctx, 40, 96, 72, 26, '#37474f');
  rect(ctx, 58, 74, 36, 22, '#ffd93b');
  // Difference: the flag flies only in the original.
  if (variant === 0) {
    line(ctx, 76, 74, 76, 52, '#37474f', 3);
    poly(ctx, [[76, 52], [100, 58], [76, 66]], '#e53935');
  }
  // Difference: the beam shines only in the original.
  if (variant === 0) {
    ctx.fillStyle = 'rgba(255, 233, 120, 0.45)';
    ctx.beginPath();
    ctx.moveTo(100, 105);
    ctx.lineTo(240, 78);
    ctx.lineTo(240, 148);
    ctx.closePath();
    ctx.fill();
  }

  // Gulls (difference: the middle gull exists only in the original)
  drawGull(ctx, 200, 92);
  if (variant === 0) drawGull(ctx, 262, 72);
  drawGull(ctx, 322, 96);

  // Boat A (white sail)
  poly(ctx, [[215, 300], [215, 240], [262, 300]], '#ffffff');
  poly(ctx, [[225, 300], [265, 300], [265, 320], [225, 320]], '#8b5a2b');
  // Boat B (difference: red sail in the original, teal in the changed panel)
  poly(ctx, [[360, 305], [360, 242], [410, 305]], variant === 0 ? '#e53935' : '#26a69a');
  poly(ctx, [[368, 305], [408, 305], [408, 326], [368, 326]], '#6d4c41');

  // Buoy (difference: striped in the original, solid red in the changed panel)
  if (variant === 0) {
    poly(ctx, [[288, 396], [312, 396], [306, 368], [294, 368]], '#e53935');
    rect(ctx, 291, 380, 18, 8, '#ffffff');
  } else {
    poly(ctx, [[288, 396], [312, 396], [306, 368], [294, 368]], '#e53935');
  }
  circle(ctx, 300, 364, 5, '#ffd93b');

  // Dock with crates (difference: the top crate exists only in the original)
  rect(ctx, 430, 400, 120, 14, '#8b5a2b');
  rect(ctx, 448, 372, 30, 28, '#c89b6d');
  rect(ctx, 482, 372, 30, 28, '#c89b6d');
  if (variant === 0) rect(ctx, 465, 344, 30, 28, '#a67c52');
  // Rope coil (decorative)
  ctx.strokeStyle = '#d7a86e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(130, 408, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(130, 408, 9, 0, Math.PI * 2);
  ctx.stroke();
}

function drawGull(ctx, x, y) {
  ctx.beginPath();
  ctx.moveTo(x - 12, y);
  ctx.quadraticCurveTo(x - 5, y - 8, x, y);
  ctx.quadraticCurveTo(x + 5, y - 8, x + 12, y);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

// ---------------------------------------------------------------- kitchen
export const KITCHEN = {
  name: 'Cozy Kitchen',
  blurb: 'Tea is on and the cat is asleep. 7 differences hide here.',
  differences: [
    makeDifference('sun', 'the sun left the window', 135, 102, 32),
    makeDifference('clock', 'the clock jumped forward', 420, 82, 38),
    makeDifference('blossom', 'a blossom opened on the plant', 300, 96, 20),
    makeDifference('apple', 'an apple rolled off the bowl', 226, 242, 18),
    makeDifference('mug', 'a mug changed colour', 330, 256, 22),
    makeDifference('steam', 'the kettle stopped steaming', 432, 262, 26),
    makeDifference('rug', 'a stripe went missing from the rug', 205, 416, 24),
  ],
};

export function drawKitchen(ctx, variant) {
  rect(ctx, 0, 0, PANEL_W, 340, '#f7e8c9');
  rect(ctx, 0, 340, PANEL_W, 100, '#d9a066');
  line(ctx, 0, 340, PANEL_W, 340, '#b97f4e', 3);
  // Floor boards
  for (let x = 60; x < PANEL_W; x += 90) line(ctx, x, 340, x - 20, 440, '#c08a54', 2);

  // Window with a view
  rect(ctx, 58, 38, 154, 134, '#ffffff');
  rect(ctx, 66, 46, 138, 118, '#bfe8ff');
  // Difference: the sun shines in the window only in the original.
  if (variant === 0) circle(ctx, 135, 102, 24, '#ffd93b');
  cloud(ctx, 160, 78, 0.5);
  line(ctx, 135, 46, 135, 164, '#8b5a2b', 3);
  line(ctx, 66, 105, 204, 105, '#8b5a2b', 3);
  rect(ctx, 50, 30, 20, 150, '#ff8fab');
  rect(ctx, 192, 30, 20, 150, '#ff8fab');

  // Picture frame (decorative)
  rect(ctx, 248, 66, 64, 48, '#8b5a2b');
  rect(ctx, 254, 72, 52, 36, '#a8d8a8');
  poly(ctx, [[254, 108], [280, 82], [306, 108]], '#4caf50');

  // Hanging plant
  line(ctx, 300, 0, 300, 42, '#8b5a2b', 3);
  poly(ctx, [[282, 42], [318, 42], [310, 66], [290, 66]], '#e2725b');
  ellipse(ctx, 288, 76, 10, 18, '#4caf50');
  ellipse(ctx, 312, 76, 10, 18, '#58b368');
  ellipse(ctx, 300, 86, 9, 16, '#3e8e41');
  // Difference: a pink blossom opens only in the original.
  if (variant === 0) {
    circle(ctx, 300, 96, 6, '#ff8fab');
    circle(ctx, 300, 96, 2.5, '#ffd93b');
  }

  // Wall clock (difference: 3 o'clock in the original, 5 o'clock in the changed panel)
  circle(ctx, 420, 82, 34, '#ffffff');
  ctx.strokeStyle = '#37474f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(420, 82, 34, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 420, 82, 420, 58, '#37474f', 3);
  if (variant === 0) line(ctx, 420, 82, 444, 82, '#37474f', 3);
  else line(ctx, 420, 82, 440, 98, '#37474f', 3);
  circle(ctx, 420, 82, 3, '#e53935');

  // Shelf with jars
  rect(ctx, 330, 150, 190, 10, '#a67c52');
  rect(ctx, 350, 118, 26, 32, '#bfe8ff');
  rect(ctx, 388, 118, 26, 32, '#ffd9a0');
  rect(ctx, 426, 118, 26, 32, '#c5e1a5');
  rect(ctx, 464, 118, 26, 32, '#ffccbc');

  // Table
  rect(ctx, 110, 280, 340, 16, '#a67c52');
  rect(ctx, 130, 296, 14, 60, '#8b5a2b');
  rect(ctx, 416, 296, 14, 60, '#8b5a2b');
  // Rug under the table (difference: 3 stripes in the original, 2 in the changed panel)
  rect(ctx, 150, 400, 160, 32, '#e2725b');
  rect(ctx, 160, 400, 10, 32, '#ffd93b');
  rect(ctx, 200, 400, 10, 32, '#ffd93b');
  if (variant === 0) rect(ctx, 240, 400, 10, 32, '#ffd93b');

  // Fruit bowl (difference: 3 apples in the original, 2 in the changed panel)
  ellipse(ctx, 205, 258, 42, 12, '#5d4037');
  circle(ctx, 188, 244, 11, '#e53935');
  circle(ctx, 208, 238, 11, '#e53935');
  if (variant === 0) circle(ctx, 226, 244, 11, '#e53935');

  // Mug (difference: blue in the original, green in the changed panel)
  rect(ctx, 316, 238, 28, 34, variant === 0 ? '#42a5f5' : '#66bb6a');
  ctx.beginPath();
  ctx.arc(346, 255, 9, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = variant === 0 ? '#42a5f5' : '#66bb6a';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Stove and kettle
  rect(ctx, 400, 296, 110, 60, '#90a4ae');
  rect(ctx, 414, 310, 82, 22, '#37474f');
  circle(ctx, 430, 321, 5, '#e53935');
  circle(ctx, 455, 321, 5, '#ffd93b');
  poly(ctx, [[420, 296], [452, 296], [446, 272], [426, 272]], '#78909c');
  circle(ctx, 436, 268, 7, '#37474f');
  // Difference: steam curls rise only in the original.
  if (variant === 0) {
    ctx.strokeStyle = 'rgba(120,120,120,0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(428, 258);
    ctx.quadraticCurveTo(420, 244, 430, 232);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(446, 258);
    ctx.quadraticCurveTo(454, 244, 444, 230);
    ctx.stroke();
  }

  // Chair with a sleeping cat (decorative)
  rect(ctx, 52, 300, 56, 10, '#8b5a2b');
  rect(ctx, 52, 300, 8, 56, '#8b5a2b');
  rect(ctx, 100, 300, 8, 56, '#8b5a2b');
  ellipse(ctx, 80, 292, 24, 12, '#ff9f1c');
  circle(ctx, 96, 282, 10, '#ff9f1c');
  poly(ctx, [[90, 274], [93, 264], [98, 273]], '#ff9f1c');
}

export const SCENES = [GARDEN, HARBOUR, KITCHEN];
export const SCENE_PAINTERS = [drawGarden, drawHarbour, drawKitchen];
