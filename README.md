# Apex Rush: 3D Traffic Racer

<div align="center">

[![Version](https://img.shields.io/github/package-json/v/dipakpal7408-dev/apex-rush-3d?style=for-the-badge)](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest)

**A 3D arcade traffic racer with 100 levels, 10 worlds, boss levels, original synthesized music, and keyboard + touch controls.**

<br>

[![Play in Browser](https://img.shields.io/badge/PLAY_IN_BROWSER-18181b?style=for-the-badge&logo=googlechrome&logoColor=white)](https://dipakpal7408-dev.github.io/apex-rush-3d/)
[![Download Android APK](https://img.shields.io/badge/ANDROID_APK-download-3ddc84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest/download/Apex-Rush-Android.apk)
[![Download Latest Release](https://img.shields.io/badge/DOWNLOAD_RELEASE-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest)

**[Play in browser (Pages must be enabled)](https://dipakpal7408-dev.github.io/apex-rush-3d/) | [Download the latest ZIP](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest)**

This game uses **JavaScript + Three.js** for 3D graphics and **Capacitor** for the Android app wrapper. It is **not made with Godot**.

**[Direct Android APK download](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest/download/Apex-Rush-Android.apk)** (free sideload build with the Apex Rush launcher icon; not a Play Store release).

### Install on Android
1. Open the APK link above on the phone and download the file.
2. Tap the completed download, then tap **Install**.
3. If Android asks, allow **Install unknown apps** for that browser/file manager, return to the APK, and confirm **Install**.
4. Open **Apex Rush** from the app drawer. The app icon is added when installation finishes.

Android requires the user to confirm APK installation; a website cannot silently install an app or bypass the security prompt. The Play Store route avoids the unknown-apps prompt, but still requires the user to tap **Install**.

If Android rejects an older sideload while updating, uninstall the old debug build and install this one again. Uninstalling can erase locally saved progress.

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
The direct APK download above is free. The APK is for direct testing/sharing and is not the signed Android App Bundle required for a Play Store production release. The complete setup, build, signing and submission checklist is in [docs/PLAY_STORE.md](docs/PLAY_STORE.md):
```bash
npm ci
npm run android:add      # creates android/ on first run
npm run android:sync
npm run android:open     # Android Studio > Generate Signed Bundle / APK
```

## Hindi me short summary
Ye ek 3D car racing game hai jisme 100 levels, 10 worlds, boss levels, nitro, coins aur original music hai. Browser me `index.html` kholkar ya `npm start` se chalao. Android ke liye `docs/PLAY_STORE.md` follow karo.

## GitHub Pages
One-time repository-owner setup is required: **Settings > Pages > Build and deployment > Source: GitHub Actions**. After that, the workflow in `.github/workflows/pages.yml` deploys on every push to `main`. Until Pages is enabled, the browser link returns 404; use the Android APK above in the meantime.

## Releases (archive)
Pushing a tag like `v1.0.3` runs `.github/workflows/release.yml`, tests the game, generates the Android launcher icon from `docs/store/app-icon-512.png`, and attaches both `Apex-Rush-Android.apk` and `apex-rush-3d-<version>.zip` to a GitHub Release. The APK is a free debug/sideload build, not a Play Store-signed production app bundle.

## License
MIT. See [LICENSE](LICENSE).
