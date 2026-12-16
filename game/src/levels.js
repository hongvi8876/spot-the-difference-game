// levels.js — one level's state: timer, score, hints and streak.
// A level is one scene; the hunt gets shorter and the clock tighter as the
// player moves from the garden to the harbour to the kitchen.

import { SCENES } from './scenes.js';

export const LEVEL_TIMES = [150, 120, 90];
export const HINTS_PER_LEVEL = 3;
export const POINTS_PER_FIND = 100;
export const HINT_COST = 50;
export const MISS_TIME_PENALTY = 5;

export function makeLevel(index) {
  const scene = SCENES[index];
  return {
    index,
    scene,
    timeLeft: LEVEL_TIMES[index],
    timeTotal: LEVEL_TIMES[index],
    score: 0,
    streak: 0,
    hintsLeft: HINTS_PER_LEVEL,
    found: new Set(),
    hintTarget: null,
    hintUntil: 0,
    lastTickSecond: -1,
  };
}

export function differencesLeft(level) {
  return level.scene.differences.length - level.found.size;
}

export function levelCleared(level) {
  return differencesLeft(level) === 0;
}

export function unfoundDifferences(level) {
  return level.scene.differences.filter((d) => !level.found.has(d.id));
}

// Score a find: 100 points, plus 10 per step of the current streak.
export function scoreFind(level) {
  level.streak += 1;
  const gained = POINTS_PER_FIND + (level.streak - 1) * 10;
  level.score += gained;
  return gained;
}

// A miss breaks the streak and costs five seconds.
export function scoreMiss(level) {
  level.streak = 0;
  level.timeLeft = Math.max(0, level.timeLeft - MISS_TIME_PENALTY);
}

// Spend a hint: pick a random unfound difference and ring it for 3 seconds.
export function spendHint(level, now) {
  if (level.hintsLeft <= 0) return null;
  const rest = unfoundDifferences(level);
  if (rest.length === 0) return null;
  level.hintsLeft -= 1;
  level.score = Math.max(0, level.score - HINT_COST);
  const pick = rest[Math.floor(Math.random() * rest.length)];
  level.hintTarget = pick;
  level.hintUntil = now + 3000;
  return pick;
}

export function hintActive(level, now) {
  return level.hintTarget !== null && now < level.hintUntil;
}
