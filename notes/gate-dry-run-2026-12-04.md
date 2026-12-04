# Gate dry run on in-flight PRs (2026-12-04)

The v4 gates (core `scope`, Browser/Android `gate`) were run locally against every open PR, with the live board. Nothing was posted. What each PR needs before it can merge under v4 is below. The continuation orders tell builders to:
- mark drafts ready;
- set line 1;
- drop their own workflow files;
- stay in Scope.

## Core (`lemma`)
- **#1966 OS-L2:** passes after the Scope fix (`tests/unit/release/**` added to `specs/OS-L2.md`).
  - OS-L2 is an Owner `rules:` task: its workflow file is protected, so it merges as a `rules:` PR.
- **#1943 OS-L6:** passes; the registry JSON is now in Scope as `docs/v6/capability-registry/**`.
- **#1862 N239:** passes.
- **#1857 BUG1816:** passes.
- NEXT.md conflicts after rules v4 merges are bookkeeping: CI's merge-main keeps both sides.

## Browser (`lemma-browser`): all are drafts
- **#8 B7:**
  - Outside Scope: `browser-core/src/main/.../BrowserPage.kt`, `ProfileManager.kt`, `sample/build.gradle` and sample sources.
  - Dependency: `testImplementation 'junit:junit:4.13.2'` in `browser-shell/build.gradle`.
  - Needs: Control decides whether B7 may touch `browser-core/` and `sample/` (likely yes: the tab tray uses the profile manager) and adds `Dependencies: junit:junit (tests)`.
- **#7 B1:** changes `.github/workflows/b5.yml` (protected) and is outside Scope: `sample/build.gradle`, `sample/src/androidTest/...`.
  - Fixture work for a spike: widen Scope to `sample/**`, or keep the spike in `spikes/b1/**`.
- **#6 B3:** outside Scope: `sample/build.gradle`, `sample/src/androidTest/...`, `testing/build.gradle`, `testing/fixtures/index.html`, `testing/src/...`.
  - `testing/**` already matches the "tests" globs; `sample/**` needs a decision.
- **#5 B11:**
  - Adds `.github/workflows/b11.yml` (protected). It runs `./gradlew -I rules/include.gradle :rules:check` and asserts the B11 PASS line.
  - Adds `settings.gradle` (module include).
  - Needs: `settings.gradle` in Scope, plus a `rules:` PR to add `:rules:check` to `pr-gate`.
- **#4 B4:**
  - Changes `.github/workflows/b5.yml`.
  - `spikes/b4/build.gradle` adds `org.mozilla.geckoview:geckoview:145.0.20251124145406` and a strict `kotlin-stdlib 2.2.21`.
  - Needs: `Dependencies:` on B4 (same pins as B5's verified set?).
- **#3 B6:** changes `.github/workflows/b5.yml` and is outside Scope: `sample/src/debug/res/...`, `sample/src/main/...`. Needs `sample/**`?

## Android (`lemma-android`): all are drafts
- **#8 A15:**
  - Adds `.github/workflows/a15-theme.yml`.
  - Dependencies in `app/theme/build.gradle`: Android Gradle plugin 8.11.1, Kotlin 2.2.21, Compose UI/foundation 1.9.3; `app/theme/fixture` adds activity-compose 1.11.0; plus its own `verification-metadata.xml`.
  - Needs: Owner approval of the Compose dependencies and `Dependencies:` on A15; the theme check folded into pr-gate by a `rules:` PR.
- **#7 A5:** adds `.github/workflows/a5-keys.yml` (protected). Title "Build local Android Keystore foundations for A5" is mapped by `pr: 7`.
- **#6 beta canary:** not a board task, so `gate` fails it (TASK-ID). It waits for the Owner's decision BETA6.

## Generic follow-up for Control
- The per-module checks the in-flight PRs added in their own workflows (B11 `:rules:check`, A15 theme fixture, A5 keys) belong in `pr-gate`. Add them with one `rules:` PR per repo once those modules merge.
- Scope phrases still unreadable (reviewer hint only): A3, A6, A7, B13, OS-L8, OS-L9, OS-L11, OS-L12, OS-L13, OS-L15, OS-L16, OS-L18, OS-L20, OS-L23. Rewrite them as globs when the code paths are known.
