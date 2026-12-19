# Decisions

Recorded by Control on Mayank's word. Product decisions carried over from `lemma-private/DECISIONS.md` and the plan's `17-risks-and-decisions.md`.

## Operating decisions (4 December 2026)

| ID | Decision |
| --- | --- |
| OP1 | New coordination system per `RULES.md` v1.0; board #5 and the grant protocol retired |
| OP2 | Agents (Dot, Codex, chats) write as the crew account; only Mayank's account writes to `lemma-control` |
| OP3 | Owner gates are only: phone checks, secrets/signing/release, turning a feature on, product decisions, spending |
| OP4 | 🔒 tasks merge on two independent reviews; no per-PR Owner code review. Reviewer model GPT-6.2 Sol Max (Mayank, 5 Dec 2026, to save usage; was GPT-6.2 Astra Max) |
| OP5 | OS-L6 (core #1943) hold released: additive migration, tables unused until flags are on |
| OP6 | Chat window 30 min; Codex caps 4 builders, 3 reviewers |
| OP7 | Core bugs get one of every three builder slots |
| OP8 | The crew account is `mayankyadav1999`: Write on `lemma`, `lemma-android`, `lemma-browser`; no access to `lemma-control` or `lemma-private` |
| OP9 | Review loops (Mayank, 5 Dec 2026): a cap of three `Rework`/`Fixed, re-review` rounds per PR, then no orders until Control triages (Control may raise it per task); B1 blocks only for the task's own behaviour, a regression against the base, or data loss or a crash on a changed path (REVIEW.md); BUG1760 parked until after the beta |
| OP10 | Stacked starts for the 8 Dec beta (Mayank, 5 Dec 2026): a task whose unmet needs are open PRs in its own repo starts on their branch and posts Ready only after they merge; up to 12 Codex builders at once; OS-F4 folded into OS-F3 and B18b into BF1; contract-only needs dropped |
| OP11 | Integration route (Mayank, 18–19 Dec 2026): task PRs merge into `integration/<repo>` on the gate and three focused runs, with no review; the integration PR gets its full run and one review at the end (two approvals in `lemma` when it holds a 🔒 task), and only Mayank merges it into `main`. `integration/lemma` was created from `main` 9eb4b755 on 19 Dec ("yes create integration/lemma and ask dot for the core rules PR"). Replaces OP4's per-task 🔒 reviews on this route |

Mayank confirmed OP1–OP7 as written on 4 December 2026.

## Product decisions that still apply

| ID | Decision |
| --- | --- |
| D1 | GeckoView is the engine |
| D3 | Keep Capacitor as the workspace host; native modules behind PlatformPort |
| D4 | Jetpack Compose for native screens |
| D5 | GeckoView, the selected Mozilla Android Components (plan §05.2), Room, Kotlin coroutines and Compose are approved dependencies |
| D6 | OAuth for Life MCP clients runs through Supabase Auth's OAuth 2.1 server, with Lemma's own consent page (Mayank, 5 Dec 2026). Owner step: turn the OAuth server on in the Supabase dashboard and set the consent page URL |
| D10 | Sign production APKs with the original release identity in **lemma-android's protected `release` environment** (public repo: environment protection is free), opened only by Owner-created `release-v*` tags and the Owner's approval; personal parts come from lemma-private by read-only token and the APK is published privately in lemma-private. Revised by Mayank, 8 Dec 2026: lemma-private is on GitHub Free (no protected environments) and there is no PC, so local signing (P7) stays out. The key is copied from core by the one-off core#2047 |
| D12 | Weekly encrypted backups; private release assets kept 90 days; quarterly copy with Mayank |
| D15 | MPL-2.0 for `lemma-browser` |
| P1-canary | The canary environment accepts the `main` branch only |
| B6-profiles | Personal browsing stays Standard; Strict AI lookup runs lazily in a separate Android process with separate Gecko storage (approved 2 Dec) |
| B6/B7-tabs | Required flows: an authorised AI session can open tabs in its own session; the user can attach an AI to a selected tab via explicit transfer into an isolated AI tab, with visible control state and Take back / Stop (2 Dec) |
| B7-marker | Kotlin Android Gradle plugin marker resolves from Maven Central, same version and pin (3 Dec) |
| BETA-TESTS | Owner checks are bundled (Mayank, 7 Dec 2026): every check that needs Mayank goes into BETA-TESTS.md, which he runs together once the beta is feature-complete. Control adds new Owner checks there and does not ask for them one by one as tasks merge |
| BETA-FLAGS | Beta testing shows every feature (Mayank, 5 Dec 2026). Each new feature flag in core `src/flags.ts` defaults off in `FLAG_DEFAULTS` and is `true` in `betaDefaults`, which a device uses when Settings › Beta testing is on. Normal installs keep the defaults until the feature's Harden. Browser and Android features have no flags: they reach testers in the beta app |
| D2 | Navigation Option A is the default when `osNav` is on; Option B stays selectable in Settings › Beta while testing (Mayank, 5 Dec 2026). OS-L13 unparked, built in OS-F2. Default superseded by D28 (8 Dec 2026): Option B is the default, Option A selectable |
| D7 | IMSc mail comes in through the phone route: A12, read-only IMAP on the phone, with Eclipse Angus Mail approved for it (Mayank, 5 Dec 2026). Built in AF2; the Owner checks the real account on the phone after merge |
| D8 | `life-sync` covers all four sources: Gmail index (read-only), YouTube search cache, arXiv saved queries, GitHub activity (Mayank, 5 Dec 2026). OS-L12 and the morning brief OS-L24 built in OS-F2. Owner step after merge: the Google, YouTube and GitHub keys as Supabase secrets |
| D13 | Health Connect (sleep, steps, exercise) and screen-time aggregates, each off until the user turns it on, one row per day (Mayank, 5 Dec 2026). The Health Connect client library is approved for A13. A13 and A14 built in AF2 |
| O4 | Swiggy and Zomato are skipped for the beta; revisit after it (Mayank, 5 Dec 2026). OS-L22 parked. Deliveries reach Lemma from order notifications and order mail |
| BETA-APP | The beta is a separate app beside the current one: the canary (`io.github.mymayankyadav.lemma.canary`, P4), built from `lemma-android` main and signed with its own canary key, not the production key (Mayank, 5 Dec 2026) |
| CANARY-KEY | The canary signing key lives as two repository secrets in `lemma-private`: `CANARY_KEYSTORE_B64` (PKCS12, base64) and `CANARY_KEYSTORE_PASSWORD` (store and key); alias `canary`. Plain repository secrets because the Free plan has no environments in private repos; GitHub Pro before P2. Generated by Control in a Claude session on Mayank's word (5 Dec 2026, no laptop at hand); Mayank adds the secrets and keeps the only other copy. Testers: Mayank only for now (5 Dec 2026); a new tester needs read access to `lemma-private`. Certificate SHA-256 `81:A7:AA:60:0E:CA:05:78:A9:04:36:2E:56:31:60:C1:9C:5F:18:A1:6E:D7:F2:14:6C:8E:4B:23:F4:E8:65:CD` (`CN=Lemma Canary`, RSA 4096, valid to 2054) |
| GH-PRO | GitHub Pro not now (Mayank, 5 Dec 2026): CI stays at 20 concurrent jobs |
| BETA6 | Retired: Android #6 (beta integration build) is closed and the beta upstream watcher is removed from `lemma-private` (4 Dec) |
| Deps-4dec | Approved dependencies: B4 GeckoView and `kotlin-stdlib` at the spike's pins; B7 `junit:junit` for tests; A15 the Android Gradle plugin, Kotlin, Compose UI and foundation, and `activity-compose` for its fixture (4 Dec) |
| Scope-4dec | Scope widened: B1 `sample/**`; B3 `sample/**` and `testing/**`; B6 `sample/**`; B7 `browser-core/**`, `sample/**` and `settings.gradle`; B11 `settings.gradle` (4 Dec) |
| D21 | Payments (Mayank, 5 Dec 2026): Claude never pays. At a payment step Lemma pauses Claude and hands the payment to your UPI app or the app that pays: you tap the site's own pay option, Android asks which app, and you enter your UPI PIN there. Lemma and Claude never see payment details. Plan 18 §A |
| D22 | Codes and passwords (Mayank, 5 Dec 2026): one-time codes from SMS and passwords from your password manager are filled into the page by Lemma after your passkey (fingerprint, face or PIN). Claude only asks for the fill and learns "filled". Lemma stores no passwords (B10). Codes from Gmail are not decided and stay off. Plan 18 §A |
| D23 | Passkeys guard risky steps (direction approved by Mayank, 5 Dec 2026): placing an order, sending, deleting, creating or changing an account need a passkey approval bound to the exact step (site, items and total, recipients, what is deleted); each can still be set to Block. Placing an order was always Your turn; now Claude may tap it after your passkey, and paying stays in your UPI app (D21). Plan 18 §A |
| D24 | The reader runs on the phone, the iPad and the website (Mayank, 5 Dec 2026): it lives in the core web app behind the `reader` flag (on for Beta testing devices, BETA-FLAGS), with phone and wide layouts. Plan 18 §B |
| D25 | Claude reads along (Mayank, 5 Dec 2026): a Claude chat with the Lemma connector can open a book, follow where you are, answer questions pinned to passages, and write the Explained and Crash versions, interactive figures, quick checks and crash plans; every write is reversible. The AI work runs in your Claude chat, so Lemma pays nothing; a paid mode stays D16 (not taken). Plan 18 §B |
| D26 | Site access you grant and revoke (Mayank, 6 Dec 2026). The AI may ask to use a site that is not on its list. You approve on the phone with your passkey. The sheet lets you choose Read only or Everyday, and This session only or Until I revoke. A never-ask list (banks, UPI and wallets, payment gateways, government ID and tax, password managers) can't be requested at all and changes only by PR. You can see and revoke any site on the phone, the website and the iPad; revoking only tightens, and granting is phone-only. Plan 19; tasks B27, OS-L38, A20, P10 |
| D27 | The Lemma bar on Today (Mayank, 8 Dec 2026): a full-width Lemma bar at the top of Today replaces the search button, and the Today-search screens follow it. It searches Lemma, Money (on the device only), the web and commands. Plan v9 06; tasks OS-F5 (OS-L43, OS-L44, OS-L45), A23, OS-L52 |
| D28 | Browser in the dock (Mayank, 8 Dec 2026; revisits D2): Option B is the default navigation: Today · Study · Money · Browser · More, plus Capture. Option A stays selectable in Settings › Beta while testing. Plan v9 01, 10; task OS-L51 |
| D29 | Browser page tools (Mayank, 8 Dec 2026; extends D5): Android Components `feature-readerview` and `feature-pwa` and GeckoView Translations are approved dependencies and attack surface. Translation models download from Mozilla's servers only after you tap Translate for a language. Zoom and print use GeckoView APIs already present. Plan v9 03 §7; task B31 |
| D30 | QR codes (Mayank, 8 Dec 2026): `com.google.zxing:core` (encoder only) is approved in lemma-browser for Share › QR code. No scanning. Task B31 |
| D31 | Image provenance (Mayank, 8 Dec 2026): reverse-image engines (Google Lens, Bing, TinEye, Yandex) are allowed in read-only `ai:public` lookups; uploading a non-public image asks you each time. Face-search engines (PimEyes, FaceCheck.ID and similar) join the never-ask list. Claude never identifies people by face. Plan v9 04 §7, 08; task B37 |
| D32 | Saving media (Mayank, 8 Dec 2026): a site-rule action `media.save` (Off · Ask · Allow). Ask by default for sites with a licence hint or an archive host (Internet Archive, Wikimedia Commons, NPTEL, MIT OCW, arXiv), Off elsewhere. No saving of streams or protected media, and no advice on getting around protection. Only you loosen it, on the phone. Plan v9 04 §6; tasks OS-L46, B36 |
| D33 | Mini browser (Mayank, 8 Dec 2026): a floating, docked or bubble browser window inside Lemma, plus Open in a separate window (Android split screen). No draw-over-other-apps permission (plan 08 §11 unchanged). No Private browsing and no Drive in the mini window; Drive hands off to the full browser. Plan v9 05; tasks B39, A24, OS-L48 |
| D34 | Research runs in your Claude chat (Mayank, 8 Dec 2026; confirms D25 for research): Lemma pays nothing (D16 stays not taken). Budgets: Quick 10, Standard 30 and Deep 80 pages, with time caps. Reports are written to the Reader. Plan v9 04 §8; tasks OS-L47, B38 |
| D35 | Later (Mayank, 8 Dec 2026): optional bookmark sync to Supabase so the website and iPad find bookmarks in the Lemma bar (opt-in, off by default; history never syncs). Not in Beta 2 |
| D36 | Claude in Private tabs (Mayank, 14 Dec 2026: "Yes to both"): the Companion works in Private tabs with a live-only thread; nothing sent from a Private tab is saved in Lemma, and it is deleted when the tab closes or locks, on Stop, or after 30 minutes. Watch stays Personal only. Revises B47's private exclusion. Revision 7 pages 16, 18, 52; tasks B51, OS-L66, A39 |
| D37 | Personal tabs in a Drive (Mayank, 14 Dec 2026: "Yes to both"): the Owner may switch one Drive tab to the signed-in profile; Claude reads it only after a read-only approval with the screen lock (15 minutes or Stop); every upload, edit and submission keeps its own decision. Amends B6/B7-tabs. Revision 7 pages 4, 15, 25; task B52 |
| BETA2 | Beta 2 (Mayank, 8 Dec 2026): every v9 feature and the v8-look redesign ship in one beta, built in parallel. Cross-repo dependencies start at once against the dependency's spec and PR with one small adapter file (the Beta 1 rule); same-repo dependencies stack on the base PR. Wave 8. Plan: lemma-control `plan/v9/` (images on branch `assets-v9`) |
| Deps-5dec-v8 | Approved for plan 18 (Control on Mayank's word, 5 Dec 2026): `com.google.android.gms:play-services-auth-api-phone` (SMS User Consent) in A19 and `androidx.biometric:biometric` in A18. The reader adds no npm package: pdf.js, KaTeX, d3, DOMPurify and marked are already dependencies |

## Open product decisions (owner queue)

None open (5 Dec 2026).

## REDESIGN-1 · Owner direction for the UI audit and redesign (Mayank, 7 Dec 2026)
- **Theme.** The beta programme's theme is the base. Keep the muted-background setting as an on/off choice. Remove the grid (graph-paper) background everywhere. Every existing colour theme stays as it is, in day and night.
- **New elements.** Introduce new UI elements designed around the expanded workflow (Study, Reader, Life, Browser, Security, Connections), not only restyled study screens.
- **Today.** Rework it into a calm overview of everything that tells Mayank what to do now. Remove useless and flashy elements. It gives a quick look across study (due reviews, plan, exam), reading, Life, browser and Claude activity (approvals waiting, What it saw), tasks and calendar, and leads with one clear next action.
- Source: the UI audit and reorganisation proposal (plan/redesign/, design/ui-audit-7dec) follows this direction, and the redesign tasks R1… implement it. Beta 2 (8 Dec 2026): the v9 plan's redesign tasks RC0 to RC8 implement it as OS-L50 to OS-L58, on the v8 look with this direction kept (no grid, themes kept, muted background as on/off).

## WAVE12 · Workflows, habits and Checkpoint Tutor (Mayank, 19 Dec 2026)

- Mayank, 19 Dec 2026: "Update the task board with new tasks. Sorry for keep dumping. This is now makes the full delivery". Wave 12 completes the planned delivery.
- Added 26 tasks in wave 12, roadmap lane, priority 1, exactly as proposed in `plan/wave12/tasks.proposed.yaml`: OS-L68 to OS-L83 (lemma), B53 to B56 (lemma-browser), A42 to A47 (lemma-android). No ID collided with the 315 live tasks, and every `needs` entry exists on the board.
- Specs are the package's `specs/<ID>.md`, unchanged except `Dependencies: none added.` became `Dependencies: none`, so the gate reads no packages. Scope lines parse fully. Android and browser Scope paths exist on `main` (only each task's own `docs/current/<ID>.md` is new); core paths are checked when each task starts.
- Package: `plan/wave12/` (pitch PDF and Markdown, UI screens, acceptance vectors, proposed rows). The acceptance vectors are specification examples, not evidence of a working runtime.
- Order from the package: the six initial candidates are OS-L68, OS-L75, OS-L78, B53, B54 and B55; prepare A42 against the A38 contract; reconcile the merged Kit pin and cross-repo dependencies before Ready.
