# AF1 · Gateway, Watch and Drive host, lookup service 🔒

Repo: `lemma-android` · Lane: roadmap · 🔒 needs two approvals: yes (A6, A8 is 🔒)

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `AF1 Gateway, Watch and Drive host, lookup service 🔒` and its body starts with `Task: AF1 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through AF1.

1. A6 · Gateway 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A6.md
2. A8 · Watch and Drive host 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A8.md
3. A11 · Lookup service: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A11.md

Needs (from outside the bundle, all merged before this starts): A5, OS-L17, B14, B15, B20, B1.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/AF1.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: A6 (gateway: command transport, checks, signed results on A5's device keys), then A8 (Watch and Drive host for B14 and B15) and A11 (lookup service for B20's recipes, off-screen if B1 succeeded). A6 is the security boundary: build its rejection-path tests and the Stop drill before A8 and A11 use it.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `A6: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- No feature flags in this repo unless a member spec names one: these features reach testers in the beta app (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### A6 · Gateway 🔒

Done = Commands arrive over Realtime (only while a session or lookup window is active) and FCM (`access_request`, `drive_request`, `command_pending`, `stop`); each is checked for expiry, nonce, session, grant and policy epoch, routed to the kit, and its result signed and uploaded.

Tests: A fake server exercises every rejection path; the Stop drill.

Paths (member Scope): gateway/**, the messaging service, docs/current/A6.md.

Not: Rule decisions (the kit).

The member spec has Control notes: read them in specs/A6.md.

### A8 · Watch and Drive host 🔒

Done = The session setup sheet; the Realtime connection tied to the browser being visible; screen kept on while Claude drives; pause on leaving or locking; `RuleStore` and `ApprovalStore` implementations; the attach line with Open Claude and Copy.

Tests: Background → paused; attach flow against a fake gateway.

Paths (member Scope): app/browser/session/**, docs/current/A8.md.

Not: Server code.

### A11 · Lookup service

Done = A `specialUse` foreground service for lookup windows with an ongoing notification and Stop; off-screen rendering if B1 succeeded, otherwise a small visible sheet or "Unlock to let Claude read".

Tests: Window start from the notification; Stop; expiry.

Paths (member Scope): app/lookup/**, docs/current/A11.md.

Not: Recipes.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
- Control, 5 Dec 2026: when the gateway loads permanent or group rules into the phone's rule engine, it applies a loosened rule only if it carries a valid `org.lemma.browser.rules/policy-edit/v1` statement signed by this phone's rules key (specs/A9.md, A9's verifier); otherwise it keeps the prior decision and records why. Tightened rules apply as they are.
- Control, 5 Dec 2026, 15:10 UTC: (1) **Enrollment (A6).** At first use of Life features, register both A5 keys (`device` and `rules`) with core's `life_register_device_key` RPC (OS-F1) under the app's own signed-in session, and send the installed defaults revision with the `rules` key. Send it again whenever the built-in defaults change. (2) **Lookups (A11).** A lookup arrives as a device command from core's `contracts/v2/device-lookup-command.schema.json` (`kind: lookup`, `protocol_version: 2`, `args` = v1 `LookupInput`; result payload = v1 `LookupResult`; added in OS-F3). A6 checks it like every other command; A11 runs it and returns the signed result through A6. Until the pinned contracts include v2 lookup, A11 answers `unsupported`. (3) **Windows** are 15, 30 or 60 minutes (OS-F3 raises the database bound for `life.lookup` to 60).

> **Control, 7 Dec 2026 09:41 UTC (answers Rework R-AF1-d26f7ef-1):** the findings are right: under BETA-FLAGS these features must reach testers in the installed app, so AF1 wires them in. The member Scopes now also cover the wiring: the staging script, `android/settings.gradle`, `android/app/build.gradle`, the app manifest, `LemmaApplication.java`, `LemmaMessagingService.java`, `android/app/src/canary/**`, `app/browser/build.gradle`, `app/browser/src/**` and `app/browser/kit.sha`. This round:
  - include `gateway/`, the browser session sources and `app/lookup` in the staged, Gradle and Canary builds; install the Life handler in the shipping FCM receiver; mount the session seat in the installed browser activity; let a notification open the lookup approval activity and start the `specialUse` service with its Stop control;
  - move `app/browser/kit.sha` to current lemma-browser `main` (it has the guard APIs the seat imports);
  - Core's phone-side writes (session creation, attach, phone approvals) come with OS-F3 (#1991), which is not merged yet: call them as the OS-F3 contract defines, and until Core answers, fail closed with a clear "needs a Lemma update" state. Do not wait for #1991, and do not stub Core.
  Reviewers: review only this wiring and the diff since d26f7ef; Core #1991 not being merged is not a finding. Anything else goes under "Notes for Harden".

> **Control, 7 Dec 2026 11:46 UTC:** wiring the modules in pulls Room 2.7.2 and SQLite 2.5.1 into the app's runtime classpath, and the build fails dependency verification. specs/A6.md now names them under `Dependencies:` and its Scope has `android/gradle/verification-metadata.xml`: add their verification entries (generate with `./gradlew --write-verification-metadata sha256` for the release classpaths, keep only these artifacts' entries) and change no other version.

Dependencies: androidx.room:room-common 2.7.2, androidx.room:room-common-jvm 2.7.2, androidx.room:room-runtime 2.7.2, androidx.room:room-runtime-android 2.7.2, androidx.sqlite:sqlite 2.5.1, androidx.sqlite:sqlite-android 2.5.1, androidx.sqlite:sqlite-framework 2.5.1, androidx.sqlite:sqlite-framework-android 2.5.1, androidx.room:room-compiler 2.7.2 with its annotation-processor classpath (build-time only, not in the APK: Kotlin metadata/KSP, JavaPoet, Guava, AutoValue, sqlite-jdbc and the rest of that classpath) (pulled into the app's runtime classpath by wiring the AF1 modules in; their verification-metadata.xml entries only, no other version changes) (Control, 7 Dec 2026 11:46 UTC).

> **Control, 7 Dec 2026 12:07 UTC:** the browser module's release build now also fails verification for Room's annotation-processor classpath (54 artifacts: room-compiler 2.7.2 and its build-time tools). They are named under `Dependencies:` too: add their verification entries the same way (generated for the release annotation-processor classpaths, only these entries), change no version.

