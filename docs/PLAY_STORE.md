# Apex Rush: Android download and Google Play release guide

This guide separates the free GitHub APK from a Google Play launch. They are different distribution routes: a GitHub APK can be downloaded directly, while Google Play requires a developer account, a signed Android App Bundle (AAB), policy forms, and review.

## What is available now

- **Free Android APK:** [Download the latest Apex Rush APK](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest/download/Apex-Rush-Android.apk)
- **Release page and ZIP:** [GitHub Releases](https://github.com/dipakpal7408-dev/apex-rush-3d/releases/latest)
- **Web/PWA build:** [GitHub Pages game](https://dipakpal7408-dev.github.io/apex-rush-3d/). GitHub Pages must first be enabled by the repository owner under **Settings > Pages > Build and deployment > GitHub Actions**. The repository workflow cannot enable Pages itself unless GitHub grants it the required repository permission.

The APK is a free debug/sideload build. Android shows an install confirmation and may ask you to allow installs from the browser or file manager. This is Android's security design: a download link cannot silently install an APK or add its icon without the user confirming installation. Once installation succeeds, the Apex Rush launcher icon appears in the app drawer. The Play Store route does not show the unknown-apps warning, but the user still taps **Install**.

## Cost and who must act

| Item | Cost / responsibility |
|---|---|
| Download APK from GitHub Releases | Free; no account or payment for the player |
| Make the game free on Google Play | The app price can be set to **Free** |
| Create a Google Play developer account | Google currently charges a **US$25 one-time registration fee**. Identity and account verification are also required. |
| New personal developer account | Google requires a closed test with at least **12 opted-in testers for 14 continuous days**, then a production-access application. Device verification is also required. |
| Sign and submit the production AAB | Must be done by the Play Console account owner (or an authorized user). Keep the signing/upload key private. |

Consequently, a Play Store launch cannot be completed for free or without the account owner's participation. GitHub APK distribution is the no-fee alternative.

## Install the APK on an Android phone

1. Open the direct APK link above on the phone.
2. Tap the browser's completed download notification, or open the APK from **Files > Downloads**.
3. If prompted, enable **Allow from this source** for the browser/file manager. This is a one-time Android permission for that source.
4. Return to the APK and tap **Install**. Confirm Android's install prompt.
5. Tap **Open**, or find **Apex Rush** in the app drawer.

If Android says the package cannot be installed, ensure the APK download finished. If an older Apex Rush debug APK is installed, uninstall it first and retry; uninstalling can erase local progress. GitHub debug builds are not a durable update channel because they are not signed with a developer-managed production key. A Play Store build uses a stable app-signing identity and is the proper route for seamless updates.

## Google Play readiness: important project gaps

Do not upload the current debug APK to Play Console. Google Play production releases use a **signed AAB**. Before making an AAB, this project needs the following work and owner decisions:

1. **Meet the current target API requirement.** As of 18 December 2026, new mobile apps and updates must target **Android 16 / API 36 or higher**. This repository's current Capacitor Android template targets API 34, so upgrade the Android/Capacitor toolchain and test the app against the new target before Play submission. Check the linked Google policy again at upload time.
2. **Choose the audience.** Decide whether the app is intended for children. Do not select children simply because the game is family-friendly; the Families program adds requirements.
3. **Provide a real support email.** Replace the placeholder in the listing and keep the mailbox monitored.
4. **Capture real device screenshots.** Store graphics exist, but screenshots must accurately show the tested app. Add the number and formats requested by the current Play Console.
5. **Create and verify the Play Console account.** This requires the account holder's Google account, identity details, device verification, and the registration fee.
6. **Test.** For a new personal developer account, recruit at least 12 real testers and keep them opted into a closed test continuously for at least 14 days. The account holder then applies for production access.

## Prepare a signed Android App Bundle (AAB)

Prerequisites: Node.js/npm, Android Studio, Android SDK, and JDK 17. Start from the repository root:

```bash
npm ci
npm test
npm run android:add       # first build only; creates the ignored android/ folder
mkdir -p assets
cp docs/store/app-icon-512.png assets/icon.png
npx --yes @capacitor/assets@4.0.0 generate --android --assetPath assets --iconBackgroundColor '#15171d' --splashBackgroundColor '#15171d'
npm run android:sync
npm run android:open
```

`npm run android:add` and `npm run android:sync` apply the landscape activity setting automatically so the driving HUD matches the intended orientation.

In Android Studio:

1. Open **Build > Generate Signed Bundle / APK**.
2. Select **Android App Bundle**.
3. Create or select an upload keystore. Store the keystore and passwords in a secure backup; never commit them or send them in chat.
4. Opt in to **Play App Signing** when Play Console offers it.
5. Build the signed release bundle. Android Studio displays the resulting `.aab` path.
6. Upload the AAB to **Testing > Internal testing** first. Do not start production rollout until the test and policy checks are complete.

The application ID is `com.dipakpal.apexrush`. Treat it as permanent once you create the Play app; a different ID is a different Play Store app. Set `versionCode` to a new, larger integer for every Play upload and set a matching human-readable `versionName`. The debug APK workflow sets its own debug version; it is not the Play signing configuration.

### Play App Signing and key safety

- Use a unique upload keystore and keep a secure offline backup.
- Do not add `.jks`, `.keystore`, passwords, or signing properties to GitHub.
- Enroll in Play App Signing; Google uses the app-signing key for Play-distributed APKs and the developer retains the upload key.
- The APK on GitHub Releases is a debug build and does **not** substitute for the signed release AAB or the Play upload key.

## Play Console setup checklist

Create the app in Play Console and complete each item shown in its dashboard. Labels may change as Google updates Console:

### App and store listing

- App name: **Apex Rush: 3D Traffic Racer**
- Default language: English (United States), unless another language is chosen
- App type/category: **Game > Racing**
- Price: **Free**
- Contact email: enter the owner's real support email
- Store description: start with [store/LISTING.md](store/LISTING.md), then review every claim against the actual build
- App icon: [512 x 512 PNG](store/app-icon-512.png)
- Feature graphic: [1024 x 500 PNG](store/feature-graphic-1024x500.png)
- Phone/tablet screenshots: capture the real menu, level picker, gameplay, nitro, and results screens on supported devices; follow current Console dimensions and minimum counts
- Keep the listed support address, store text, screenshots, and app behavior consistent

### App content, privacy, and declarations

Answer from the actual submitted build and all included SDKs; these are starting facts for the current project, not a substitute for checking each form:

| Play Console section | Current project facts to review |
|---|---|
| Ads | No ads |
| In-app purchases | None |
| Data collection/sharing | Game progress and preferences are stored locally. The game has no account, analytics, ads, or game-server backend. Recheck all dependencies and SDKs before declaring that no data is collected or shared. |
| Permissions | The Capacitor template declares Internet access. The game does not need location, camera, microphone, contacts, or media permissions. Declare only what the final build and SDKs actually use. |
| Content rating | Complete the IARC questionnaire honestly; the game is a non-violent traffic racer with no chat, gambling, or user-generated content. The questionnaire result is authoritative. |
| Target audience | Choose intentionally. Selecting children may trigger additional Families policy requirements. |
| Privacy policy | Publish a working, public, no-login URL and keep the policy consistent with the final app and SDK behavior. |
| App access | No sign-in or restricted content in the current game. Confirm this remains true in the submitted build. |

Privacy policy source: [docs/PRIVACY_POLICY.md](PRIVACY_POLICY.md). The public repository copy is also available at [GitHub](https://github.com/dipakpal7408-dev/apex-rush-3d/blob/main/docs/PRIVACY_POLICY.md). The GitHub Pages privacy URL will work only after Pages is enabled and its deployment succeeds.

## Test tracks and production launch

1. Upload the signed AAB to **Internal testing** and install it through the Play testing link on real Android devices.
2. Verify startup, all screens, landscape layout, touch controls, audio/mute, pause/resume, offline operation, and saved progress. Test a fresh install and an update over the preceding Play build.
3. Review the Play Console pre-launch report and fix crashes, ANRs, or policy warnings.
4. If using a new personal developer account, run the required closed test: 12 testers opted in continuously for 14 days. Ask them to install and actually exercise the game; respond accurately to Console's production-access questions.
5. Complete store listing, app content, data safety, content rating, privacy policy, and target API declarations.
6. Apply for production access if required. After approval, use a staged rollout and monitor crashes and feedback.

Google makes the final decision on account verification, testing eligibility, policy compliance, and app approval. This guide and the supplied listing text do not guarantee approval.

## Release checklist

- [ ] `npm ci` and `npm test` pass
- [ ] Capacitor/Android toolchain targets API 36 or the newer level required when submitting
- [ ] Signed AAB builds and installs on supported real devices
- [ ] App icon, feature graphic, and genuine device screenshots uploaded
- [ ] Real support email provided
- [ ] Privacy URL opens publicly and matches the final build
- [ ] Data safety, target audience, permissions, and IARC answers match the final APK/AAB and every SDK
- [ ] Internal test and pre-launch checks completed
- [ ] Personal-account testing/device verification completed if required
- [ ] `versionCode` increased; upload key securely backed up and not committed
- [ ] Store set to free; staged rollout plan chosen

## Official references

Policies and Console requirements change. Check these official pages immediately before submission:

- [Create and verify a Play Console developer account and pay the registration fee](https://support.google.com/googleplay/android-developer/answer/6112435)
- [Testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Target API level requirements](https://support.google.com/googleplay/android-developer/answer/11926878)
- [Prepare and roll out a release](https://support.google.com/googleplay/android-developer/answer/9859348)
- [Play App Signing](https://developer.android.com/studio/publish/app-signing)
- [User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311)
- [Google Play Developer Program Policies](https://play.google.com/about/developer-content-policy/)
