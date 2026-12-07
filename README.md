# THE RIVER PAINTER — 3 Pigments, 1 Unfinished Wall

[![Bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/irwan11795/river-painter-pnc/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/irwan11795/river-painter-pnc/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A painted point-and-click game for the [best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000) ($100, top 50 paid). On a riverbank at dawn, painter **Raka** must finish the great mural wall: mix **3 pigments** from the stories of **Bram the ferryman**, paint **3 panels**, and wake **The Painted Ferryman** — who remembers everything you did.

## The run

- **Mix** — open the Pigment Palette, pick two ingredients. The recipes hide in Bram's dialogue: River Blue is the river drinking the dawn sky, Dawn Gold is the sun caught in a leaf, Ferryman Red is his coat dipped in the river. A wrong pair makes Muddy Grey.
- **Paint** — use the Pigment Bottle on a panel. The wrong colour smears the panel; the wrong colour on the ferryman's face is remembered by Bram — paint it right and he remembers that too.
- **Talk** — Bram answers from the story. Ask about the river, ask about the colours; his hints change with what you have done.
- **Win** — all 3 panels in their true colours. The Painted Ferryman steps out of the wall, half paint, half man.

## Controls

| Key | Action |
| --- | --- |
| Click a hotspot | Look / open / talk / paint |
| 1 / 2 / 3 | Mural Panel / Pigment Palette / The Boatman |
| Esc | Close the palette |
| Mouse hover | The cursor line says what answers back |

## Screens

Cover (climax) · Play (mixing) · Memory (the twist) · Finale (ledger). All art is drawn on canvas with seeded brush strokes — no image or audio files, no network, no libraries.

## Play it

```sh
node serve.ts
# open http://localhost:8080/game/
```

## Files

- `main.ts` — the hand-in program (copies `game/` + `screenshots/` to `/output`, writes `dossier.json`)
- `serve.ts` — local static server for play-testing
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `game/index.html` — the page; `game/src/` — one file per job (random, paint, scene, dialogue, inventory, puzzle, render, input, shots, main)
- `screenshots/` — 4 renders of the game's own code (`shots.json` maps each file to its `?shot=` staging)

## License

MIT — see `LICENSE`.
