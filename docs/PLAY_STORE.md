# Publishing Apex Rush on Google Play

Policies and API-level requirements change often. Before you upload, check the current rules in the Play Console help pages (target API level, account requirements, testing requirements). Items marked **Verify** are the ones most likely to have changed.

## 1. Prerequisites
- Google Play Console developer account (one-time registration fee). **Verify** whether your account type (personal or organization) must run a closed test with a minimum number of testers for a minimum number of days before applying for production access.
- Node.js 18+, JDK 17+, Android Studio (latest stable), Android SDK.
- A public URL for the privacy policy (see step 6).

## 2. Build the Android app (Capacitor)
```bash
npm install
npm run android:add        # creates android/ (first time only)
npm run android:sync       # rebuilds www/ and syncs it into android/
npm run android:open       # opens Android Studio
```
In `android/app/src/main/AndroidManifest.xml`, on the `<activity>` element add:
```xml
android:screenOrientation="sensorLandscape"
```
In `android/app/build.gradle` set `versionCode 1` and `versionName "1.0.0"`; raise `versionCode` on every upload. In `android/variables.gradle` make sure `targetSdkVersion` meets the current Play requirement (**Verify**).

Hide the system bars for a full-screen game by adding to `MainActivity` (Java/Kotlin) an immersive-mode call, or use the Capacitor StatusBar plugin.

## 3. Signing and the AAB
1. Android Studio > Build > Generate Signed App Bundle / APK > Android App Bundle.
2. Create a new keystore. **Back up the keystore file and passwords somewhere safe. Never commit them (`*.keystore` and `*.jks` are in `.gitignore`).** Opt in to Play App Signing when you create the app in Play Console.
3. Output: `android/app/release/app-release.aab`.

## 4. Store listing
All text is ready in [store/LISTING.md](store/LISTING.md). Graphics:
| Asset | File / requirement |
|---|---|
| App icon 512x512 PNG | `docs/store/app-icon-512.png` |
| Feature graphic 1024x500 | `docs/store/feature-graphic-1024x500.png` |
| Phone screenshots | Take 4 to 8 landscape screenshots from a device or emulator (menu, level list, a world 1 race, a night race, nitro, result screen). **Verify** the current minimum count and aspect ratio. |

## 5. App content declarations
| Section | Answer for this app |
|---|---|
| App or game | Game, free |
| Ads | No ads |
| In-app purchases | None |
| Data safety | No data collected, no data shared. Data processed only on device. No data encryption claim needed because no data is transmitted |
| Content rating (IARC questionnaire) | Racing game with no violence against people or animals, no blood, no gambling, no user-generated content, no chat, no location sharing. Expect an "Everyone" class rating, but the questionnaire result is what counts |
| Target audience | 13+ or all ages: choose according to your intent. If you include children under 13 in the target audience, the Families policy applies |
| Permissions | None requested (the app does not use the network while playing) |
| Government app / financial features / health | No |

## 6. Privacy policy URL
Enable GitHub Pages (Settings > Pages > Source: GitHub Actions). The policy file is `docs/PRIVACY_POLICY.md`; the Pages workflow also publishes it, and you can also use the direct GitHub URL `https://github.com/dipakpal7408-dev/apex-rush-3d/blob/main/docs/PRIVACY_POLICY.md`. Paste the URL into Play Console > App content > Privacy policy.

## 7. Testing and release
1. Create the app in Play Console (name, language, Game, Free).
2. Upload the AAB to **Internal testing** first and test on at least one real phone.
3. Run the pre-launch report and fix crashes.
4. If your account requires it, run the closed test, then apply for production.
5. Release to production with a staged rollout (for example 20%), then increase.

## 8. Pre-submission checklist
- [ ] `npm test` passes
- [ ] Plays offline in airplane mode on a real device
- [ ] Landscape lock works, no black bars on a tall phone
- [ ] Sound can be muted; music resumes after a phone call or app switch
- [ ] 4+ screenshots, icon and feature graphic uploaded
- [ ] Privacy policy URL opens without login
- [ ] Data safety and content rating forms completed
- [ ] versionCode increased, keystore backed up

## 9. Alternative: Trusted Web Activity
If you host the game on GitHub Pages over HTTPS you can wrap it with Bubblewrap (`npx @bubblewrap/cli init --manifest https://<your-host>/manifest.webmanifest`). Capacitor is the recommended path here because the game then runs fully offline from the app package.

## 10. Updating
Change the code, bump `version` in `package.json` and `versionCode`/`versionName` in Android, run `npm run android:sync`, build a new AAB, upload to the release track.
