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
