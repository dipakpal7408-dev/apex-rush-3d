# Apex Rush: 3D Traffic Racer

<div align="center">

[![Version](https://img.shields.io/github/package-json/v/dipakpal7408-dev/apex-rush-3d?style=for-the-badge)](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest)

**A 3D arcade traffic racer with 100 levels, 10 worlds, boss levels, original synthesized music, and keyboard + touch controls.**

<br>

[![Play Apex Rush](https://img.shields.io/badge/PLAY_APEX_RUSH-18181b?style=for-the-badge&logo=googlechrome&logoColor=white)](https://dipakpal7408-dev.github.io/apex-rush-3d/)
[![Download Android APK](https://img.shields.io/badge/ANDROID_APK-download-3ddc84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest/download/Apex-Rush-Android.apk)
[![Download Latest Release](https://img.shields.io/badge/DOWNLOAD_RELEASE-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest)

**[Open the live game](https://dipakpal7408-dev.github.io/apex-rush-3d/) | [Download the latest ZIP](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest)**

This game uses **JavaScript + Three.js** for 3D graphics and **Capacitor** for the Android app wrapper. It is **not made with Godot**.

**[Direct Android APK download](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest/download/Apex-Rush-Android.apk)** (debug build; allow your browser to install apps when Android asks). The GitHub Pages link above opens the browser version.

</div>

No assets to download, no accounts, no ads, no tracking.

## Features
- Real 3D scenes (three.js r128, bundled locally so the game works offline)
- 100 levels: 3 lanes at the start, up to 5 lanes and 281 km/h at level 100; every 10th level is a boss "Gauntlet"
- 10 worlds with their own sky, fog, roadside scenery and music tempo
- Original music and sound effects generated live with WebAudio (no audio files, no licensing issues)
- Nitro, close-pass bonuses, coins, 3-star ratings, 5 car colours, progress saved on the device
- Keyboard, touch and pause controls; keyboard focus, screen-reader labels, reduced-motion support

## Controls
| Action | Keyboard | Touch |
|---|---|---|
| Steer | Arrow keys or A / D | Left and right pads |
| Nitro | Space, W or Up | Nitro pad |
| Brake | S or Down | Brake pad |
| Pause | Esc or P | Pause button |

## Run it
```bash
git clone https://github.com/dipakpal7408-dev/apex-rush-3d.git
cd apex-rush-3d
npm install        # only needed for tests and the Android build
npm start          # serves the game at http://localhost:3000
npm test           # 8 logic tests + renderer smoke test on levels 1, 35, 60, 100
```
You can also open `index.html` directly in a browser.

## Project layout
```
index.html            Screens (menu, levels, HUD, pause, result)
css/style.css         Visual design tokens and layout
js/levels.js          100 level definitions (pure data)
js/sim.js             Deterministic race simulation (no DOM, fully tested)
js/render.js          three.js scene, cars, road, scenery, camera
js/audio.js           Procedural music and SFX
js/input.js           Keyboard + touch input
js/storage.js         Save data (localStorage)
js/main.js            Screens, HUD, game loop
tests/                Logic tests + headless render smoke test
docs/                 Architecture, game design, accessibility, privacy, Play Store
scripts/              Level-doc generator, Android www build, publish helper
```

## Documentation
- [Architecture](docs/ARCHITECTURE.md)
- [Game design and all 100 levels](docs/GAME_DESIGN.md)
- [Accessibility review](docs/ACCESSIBILITY.md)
- [Play Store publishing guide](docs/PLAY_STORE.md) and [store listing text](docs/store/LISTING.md)
- [Privacy policy](docs/PRIVACY_POLICY.md)
- [Changelog](CHANGELOG.md)

## Android / Play Store
Short version (full guide in [docs/PLAY_STORE.md](docs/PLAY_STORE.md)):
```bash
npm install
npm run android:add     # first time only
npm run android:sync
npm run android:open    # opens Android Studio -> Build > Generate Signed Bundle (AAB)
```

## Hindi me short summary
Ye ek 3D car racing game hai jisme 100 levels, 10 worlds, boss levels, nitro, coins aur original music hai. Browser me `index.html` kholkar ya `npm start` se chalao. Android ke liye `docs/PLAY_STORE.md` follow karo.

## GitHub Pages
Repo Settings > Pages > Source: **GitHub Actions**. The workflow in `.github/workflows/pages.yml` deploys on every push to `main`.

## Releases (archive)
Pushing a tag like `v1.0.0` runs `.github/workflows/release.yml`, which tests the game and attaches `apex-rush-3d-<version>.zip` to a GitHub Release. That zip is the downloadable archive.

## License
MIT. See [LICENSE](LICENSE).
