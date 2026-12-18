# Architecture

The game is split into layers that depend only downward, so rules can be tested without a browser or GPU.

```
 main.js  (screens, HUD, game loop)
   |-- input.js     keyboard + touch -> {steer, brake, nitro}
   |-- sim.js       race rules  <-- levels.js (data)
   |-- render.js    three.js view of the sim (reads, never writes)
   |-- audio.js     WebAudio music + SFX, driven by sim events
   '-- storage.js   localStorage save data
```

## Simulation (`js/sim.js`)
- Fixed contract: `sim.step(dt, input)` mutates state; `sim.events` is a queue (`coin`, `near`, `crash`, `nitro`, `win`, `lose`) that the controller drains each frame for sound and camera shake.
- World coordinates: `dist` is how far the player has driven; every object stores its own distance `d`, so on-screen position is `-(d - dist)`. Nothing scrolls except the road texture.
- Seeded RNG (`mulberry32`): a level is reproducible, which makes tests exact.
- Fairness guarantee: each traffic row leaves a **safe lane** free, the safe lane moves at most one lane per row, all traffic in a level shares one speed (rows keep their shape), and row spacing scales with speed (`minGap`) so a lane change is always physically possible. `tests/run.js` proves this by driving all 100 levels with a reference driver.

## Rendering (`js/render.js`)
- One `Renderer` per page. `setLevel(sim)` builds road texture, scenery pool and player car; `draw(dt)` positions meshes from sim state.
- Meshes are pooled by sim object id and removed when the sim drops the object. Scenery is a fixed ring buffer of 44 props recycled ahead of the player.
- Geometries, materials and textures are disposed when traffic leaves the pool or a level is replaced, keeping GPU memory bounded across retries and level changes.
- Coarse-pointer devices use a lower render pixel-ratio cap and disable multisample antialiasing to reduce mobile GPU load.
- Cars are built from primitives, so the game ships with zero model or texture files.

## Audio (`js/audio.js`)
- Lookahead scheduler (25 ms timer, 150 ms window) plays a 64-step pattern: kick, snare, hat, bass, arpeggio, lead. Tempo and root note come from the world theme.
- Engine tone: one sawtooth oscillator whose pitch and filter follow speed.

## Progression and data
- Save data (`apexrush.v1` in localStorage): `unlocked`, `stars{level}`, `coins`, `color`, `muted`. Never leaves the device.
- Stars: 1 for finishing, +1 for health >= 50, +1 for reaching the level's coin goal.

## Difficulty curve (`js/levels.js`)
Level `n`: top speed `40 + 0.38n` m/s, length `1400 + 70n` m, traffic gap `max(13, 40 - 0.26n)` m, double-row chance `5% + 0.45%n` (cap 50%), crash damage `25 + 2*floor(n/10)`. Lanes: 3 (1-30), 4 (31-70), 5 (71-100). Boss levels are 15% longer, denser and have more double rows.

## Extending
- New world: add an entry to `THEMES` and raise `count`; run `npm run docs`.
- New pickup or hazard: add spawn and collision code in `sim.js`, a mesh in `render.js`, a sound in `audio.js`, and a test.
