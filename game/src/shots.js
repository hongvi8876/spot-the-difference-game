// shots.js — deterministic demo states for the entry's screenshots.
// ?shot=cover|harbour|kitchen|win opens the game mid-hunt (or on the win
// screen) with a fixed set of differences already found, so each screenshot
// is a real render of the game's own code: two panels side by side, green
// markers on the differences found, several still unfound, and the counter
// showing how many remain.

export const SHOT_NAMES = ['cover', 'harbour', 'kitchen', 'win'];

export function applyShot(game, name) {
  const foundByShot = {
    cover: ['sun-face', 'apple', 'flower'],
    harbour: ['beam', 'gull'],
    kitchen: ['clock', 'mug', 'steam', 'blossom'],
    win: null, // the whole level is found
  };
  const levelIndex = { cover: 0, harbour: 1, kitchen: 2, win: 0 }[name] ?? 0;
  game.startLevel(levelIndex, true);
  const level = game.level;
  if (name === 'win') {
    for (const d of level.scene.differences) level.found.add(d.id);
    level.score = 910; // 100 + 110 + ... + 160 across a 7-find streak
    level.timeLeft = 62; // cleared with 62 seconds to spare
    game.showLevelComplete();
    return;
  }
  const found = foundByShot[name] ?? [];
  for (const id of found) level.found.add(id);
  level.score = found.length * 100;
  level.timeLeft = { cover: 98, harbour: 74, kitchen: 51 }[name] ?? 90;
  game.paused = true;
  game.refreshHud();
}
