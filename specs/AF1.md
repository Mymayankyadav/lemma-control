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
- Control, 5 Dec 2026, 15:30 UTC: (1) **Enrollment (A6).** At first use of Life features, register both A5 keys (`device` and `rules`) with core's `life_register_device_key` RPC (OS-F1) under the app's own signed-in session, and send the installed defaults revision with the `rules` key. Send it again whenever the built-in defaults change. (2) **Lookups (A11).** A lookup arrives as a device command from core's `contracts/v2/device-lookup-command.schema.json` (`kind: lookup`, `protocol_version: 2`, `args` = v1 `LookupInput`; result payload = v1 `LookupResult`; added in OS-F3). A6 checks it like every other command; A11 runs it and returns the signed result through A6. Until the pinned contracts include v2 lookup, A11 answers `unsupported`. (3) **Windows** are 15, 30 or 60 minutes (OS-F3 raises the database bound for `life.lookup` to 60).

