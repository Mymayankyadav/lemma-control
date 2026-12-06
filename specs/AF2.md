# AF2 · Phone data: Health Connect, screen time and IMSc mail

Repo: `lemma-android` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `AF2 Phone data: Health Connect, screen time and IMSc mail` and its body starts with `Task: AF2 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through AF2.

1. A13 · Health Connect aggregates: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A13.md
2. A14 · Screen-time aggregates: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A14.md
3. A12 · IMSc mail over IMAP (only if D7 says IMAP): https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A12.md

Needs (from outside the bundle, all merged before this starts): A1.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/AF2.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Scope: health/**, usage/**, mail/**, android/settings.gradle, android/app/build.gradle, android/variables.gradle, android/gradle/verification-metadata.xml, android/app/src/main/AndroidManifest.xml, android/app/src/canary/**, android/app/src/main/java/io/github/mymayankyadav/lemma/bridge/**, android/app/src/main/java/io/github/mymayankyadav/lemma/lifedata/**, android/app/src/main/java/io/github/mymayankyadav/lemma/LemmaApplication.java, android/app/src/main/java/io/github/mymayankyadav/lemma/SessionStore.java, scripts/build-community-android.sh, scripts/verify-community-android.mjs, tests, docs/current/AF2.md.

Order: A13 (Health Connect: sleep, steps, exercise), A14 (screen-time minutes by app category), then A12 (IMSc mail over IMAP, read-only, as D7 decided). Each stays off until the user turns it on. A12 may use Eclipse Angus Mail (approved for A12 by D7, 5 Dec 2026) and no other new dependency. A12 is tested against a local IMAP test server; the Owner checks the real IMSc account on the phone after merge.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `A13: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- No feature flags in this repo unless a member spec names one: these features reach testers in the beta app (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### A13 · Health Connect aggregates

Done = Sleep, steps and exercise read only after you turn Health on; optional background and history permissions; the privacy activity; one row per day uploaded.

Tests: Health Connect test data; permission-denied paths.

Paths (member Scope): health/**, docs/current/A13.md.

Not: Heart rate unless you add it.

The member spec has Control notes: read them in specs/A13.md.

### A14 · Screen-time aggregates

Done = Usage access requested only when you turn it on; a daily job totals minutes by app category and for apps you list; one row per day per category and listed app.

Tests: Usage fixtures; permission-denied paths.

Paths (member Scope): usage/**, docs/current/A14.md.

Not: Anything about what happens inside apps.

The member spec has Control notes: read them in specs/A14.md.

### A12 · IMSc mail over IMAP (only if D7 says IMAP)

Done = Read-only IMAP with `BODY.PEEK`, no SMTP code; index sync to the same rows as Gmail; bodies on demand in an encrypted 7-day cache; the password typed into a native dialog and kept in Keystore-encrypted storage.

Tests: Against a local IMAP test server; a CI search proving no credential leaves the module (I9).

Paths (member Scope): mail/**, docs/current/A12.md.

Not: Sending mail.

The member spec has Control notes: read them in specs/A12.md.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
- Control, 6 Dec 2026, 08:35 UTC (answers the hand-off at `61ba92d`): the Scope line above now covers the wiring. Finish it in this PR:
  (1) **Packaging.** Add `health`, `usage` and `mail` to `android/settings.gradle` and depend on them from the **Canary flavor only** (`canaryImplementation`). Set Canary's `minSdk` to 26. A7 (lemma-android PR #18, open now) also sets `minSdk` 26 for Canary and edits `settings.gradle`, `app/build.gradle` and the Canary manifest; make the same change, so whichever merges second has a trivial conflict. The community build must stay as it is: no AF2 module, no `PACKAGE_USAGE_STATS`, and `verify-community-android.mjs` keeps rejecting it.
  (2) **Hosts and session.** Implement `HealthHost`, `UsageHost` and `MailHost` in `lemma/lifedata/**`, using the signed-in session from `SessionStore`. Health and Usage call the Core writers that OS-F1 adds (`life_upsert_health_day`, `life_upsert_usage_day`; contract in specs/OS-F1.md, Control note of 6 Dec 08:15 UTC, part 2). Mail uses the mail index command from OS-L7 in OS-F1. Register the jobs in `LemmaApplication` so they survive process recreation.
  (3) **Bridge.** `LifeBridgeFacade` dispatches the Health, Usage and IMSc methods to the modules on Canary, and still returns `unsupported` on community.
  (4) **CI.** `scripts/build-community-android.sh --checks` also runs the three modules' unit tests and lint and `mail/check-i9.mjs`, so `pr-gate` covers them. Control adds the three folders to `pr-gate`'s path filter separately (a protected file).
  Done for "one row per day uploaded" is met by host tests against the writer contract, plus a PGlite or SQL fixture call where Core is reachable. The Owner checks real uploads and the IMSc mailbox on the POCO after OS-F1 and AF2 merge. If OS-F1 has not merged when you are done, the writer names above are still the contract: build against them and post Ready.
