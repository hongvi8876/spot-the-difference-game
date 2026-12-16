# Twin Peeks — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/hongvi8876/spot-the-difference-game/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/hongvi8876/spot-the-difference-game/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

A complete spot-the-difference game that runs offline in a desktop browser
from its own static files. Two near-identical pictures side by side, green
markers on the differences found, several still unfound, and a counter of how
many remain.

## How to play

Study the ORIGINAL picture on the left and the CHANGED picture on the right.
Click a difference on either side to circle it. Find all 7 before the clock
runs out, then move on to the next scene.

- **3 scenes:** Sunny Garden (150s) → Harbour at Dusk (120s) → Cozy Kitchen (90s)
- **7 differences per scene**, 21 in total — fair but not obvious: a missing
  apple, a vanished cloud, a sail that changed colour, a clock that jumped
  forward.
- **Scoring:** 100 points per find, +10 per step of your streak, −5 seconds
  for a wrong click. Hints cost 50 points and ring a difference in gold.
- **Keyboard:** arrow keys move the crosshair, Enter checks the spot,
  H hint, R restart, M sound, N next scene.
- **Sound:** all effects are synthesised with the Web Audio API — no audio
  files, no network requests.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

Screenshot states (real renders of the game's own code):

```sh
http://localhost:8080/?shot=cover    # garden, 3 found, 4 to go
http://localhost:8080/?shot=harbour  # harbour, 2 found, 5 to go
http://localhost:8080/?shot=kitchen  # kitchen, 4 found, 3 to go
http://localhost:8080/?shot=win      # garden cleared, 3 stars
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the vendored make.fun
library. All art is original canvas-drawn vector art; all sounds are
synthesised; nothing is copied from any commercial game.

## License

MIT — see [LICENSE](LICENSE).
