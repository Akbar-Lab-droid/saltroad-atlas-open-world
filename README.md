# saltroad-atlas-open-world

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Akbar-Lab-Droid/saltroad-atlas-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Akbar-Lab-Droid/saltroad-atlas-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Saltroad Atlas** — an open-world adventure in the Veyra Shoals, an
archipelago where the sea drains twice a day. At low tide you walk and
cart across the exposed seabed on white salt roads; at high tide the
roads drown and only your skiff can cross. Eleven landmarks, six
quests, eight tide-keepers, three ways to travel (foot, salt cart,
skiff). It runs offline in a desktop browser from static files —
`game/index.html` plus one small script per system under `game/src/`,
every island, lighthouse and crab drawn with canvas paths, no assets
and no network requests.

You are the new chart-maker. Mira the Tide-keeper sends you to gather
salt pearls from the drained sea, grease the great Tidewheel Mill, sail
the drowned road to the Coral Bell Reef, ring the bell so the whole
shoal hears, and return to the Dune Observatory for the Festival of Low
Water. Six quests, eleven named landmarks to chart, eight tide-keepers
to meet, and a day-and-tide cycle that keeps rewriting which parts of
the world you can cross — and how.

## The world

- **Ten isles, ten moods** — Brinegate's harbour village, the pine
  cliffs of Gullspire Lighthouse, Mother Mangrove's lantern-hung roots,
  the Kite Market, Pinewatch Tower, the Tidewheel Flats, the white
  spires of the Salt Cathedral, the Dune Observatory, the rune-lit
  Obsidian Steps and the Wreck of the Vela.
- **The tide is the road network.** A live tide gauge and clock sit
  under the minimap; seabed basins and salt roads flood as the water
  returns. Wade slowly through a drowning road, wait for low water, or
  take the skiff and sail straight over it.
- **Three ways to travel** — on foot (sprint with SHIFT), by salt cart
  (fastest on the white roads), and by skiff under sail (deep water is
  yours). Board and land with E wherever you left them.
- **A real atlas.** Press M for the parchment map: every landmark
  labelled, the gold quest route drawn across the shoals, a legend,
  and click-to-pin waypoints. The minimap, compass ribbon and quest
  tracker keep you oriented between chartings.
- **Things to gather** — glowing salt pearls in open clams, spiral
  shells along the shores, lost festival kites, plus crabs, gulls,
  tide pools and coral gardens for company.
- **A living sky** — cloud shadows roll over land and sea, the skiff
  leaves a foam wake, the cart kicks up salt dust, and lanterns along
  every salt road light themselves as the sun drops, so the causeways
  glow on the ride home. The atlas marks each landmark with its own
  glyph — lighthouse stripes, mill wheel, coral bell, observatory dome.

## Controls

| Key | Action |
| --- | --- |
| WASD / arrows | walk · drive the cart · sail the skiff |
| SHIFT | sprint (drains stamina) |
| E | talk · board / land vehicles · ring the bell |
| M | open the atlas map (click to pin a waypoint) |
| Mouse | hold to steer toward the cursor |
| Wheel | zoom |

## Run it

```sh
node serve.ts        # serves game/ at http://localhost:8080
```

Or open `game/index.html` through any static file server. Add
`?shot=1` … `?shot=4` to stage the four scenes in `screenshots/`.

## Layout

- `game/index.html` — the page shell; it loads one script per system
- `game/src/world-data.js` — islands, seabeds, salt roads, landmarks
- `game/src/terrain.js` — pre-rendered terrain + dressing
- `game/src/people.js` — tide-keepers, crabs, gulls, collectibles
- `game/src/state-quests.js` — game state, six-quest chain, input
- `game/src/simulation.js` — tide/day cycle, movement, vehicles
- `game/src/draw-world.js` / `draw-actors.js` — landmark, vehicle and
  character painters
- `game/src/render.js` — sea, gold quest route, labels, sky
- `game/src/hud.js` / `atlas.js` — slim HUD, parchment atlas, festival
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to
  `/output` and writes the dossier with `vendor/makefun-game.ts`
- `serve.ts` — tiny static server for local play
- `shots.json` — the four screenshot scenes

Entered in the make.fun open world bounty
(best-open-world-game-20261224-0000). MIT licensed.
