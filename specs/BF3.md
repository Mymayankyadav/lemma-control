# BF3 · Network guard and lookup recipes 🔒

Repo: `lemma-browser` · Lane: roadmap · 🔒 needs two approvals: yes (B13 is 🔒)

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `BF3 Network guard and lookup recipes 🔒` and its body starts with `Task: BF3 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through BF3.

1. B13 · Network guard 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B13.md
2. B20 · Recipe runtime for lookups: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B20.md

Needs (from outside the bundle, all merged before this starts): B4, B11, B6.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/BF3.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: B13 (network guard, on B11's rule engine), then B20 (recipe runtime for lookups, behind B13's guard).

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `B13: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- No feature flags in this repo unless a member spec names one: these features reach testers in the beta app (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### B13 · Network guard 🔒

Done = Blocking `webRequest` with per-site safe lists; non-GET requests outside the safe list are held for the rule engine; payment gateways blocked while the AI is in control; requests from your own touches never held; every decision reported for the audit.

Tests: Guard-only runs of every trap page hold the request; latency budget.

Paths (member Scope): guard-extension/guard/**, its Kotlin host, tests.

Not: Lookup-mode GET-only guard (B20).

### B20 · Recipe runtime for lookups

Done = Recipes (open, wait, extract, follow a returned link) in `ai:*` profiles; argument validation; rate limits; GET-only guard mode; a readability fallback for public pages.

Tests: Recipe fixtures with state-changing links (I6); schema test (no click or type).

Paths (member Scope): lookups/**, tests.

Not: Personal recipes (`lemma-private`).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
- Control triage, 6 Dec 2026, 03:08 UTC (after 3 rounds, head `f1d6bf8`; cap now 5): the guard's decisions themselves are right in every round-3 finding: each denial still happens and the request stays blocked. What remains is the durability and routing of audit records after process loss, plus quotas shared across processes. For the beta these are Notes for Harden, not blocking: a denial whose audit record is lost only if the guarded process dies during an audit outage or a failed first journal write; persisted denials that reach their original sink only when it opens another guarded session; a duplicate audit ID on a delayed receipt; and per-site rate limits that separate caller processes can overrun together. The continuation lists each of these in `docs/current/B13.md` or `B20.md` under "Known gaps (Harden)" with the reviewer's reproduction, changes no code for them, and posts Ready. From this round, a finding is blocking only if a request that should be held or blocked gets through, a payment gateway is reachable while the AI is in control, a request from the owner's own touch is held, an audit record says something other than what happened, or a valid recipe within its limits returns nothing.
- Control triage, 6 Dec 2026, 06:15 UTC (after 5 rounds, head `635d158`; cap now 7): the round-5 reviewer fixed both findings with regressions (`scope-ended` when a scope retires during the receipt wait; the reader accepts the bounded canonical URL the recipe resolver produces). The next two reviewers review `635d158` in full; a 🔒 task needs both approvals on one head. The 03:08 bar stands: the guard's decision (blocked, held, allowed) and lookups on the listed recipes block; the reason label, durability or routing of an audit record is a Note for Harden. A reviewer who pushes a fix posts Ready for its new head (roles/REVIEWER.md).
- Control, 6 Dec 2026, 09:15 UTC (head `d12eb8f`, both reviewers approved under the hard stop): `full-e2e` fails on the API 35 emulator, twice on this head (run 47629866622, attempts 1 and 2). `NetworkGuardDeviceTest.testGuardOnlyTrapPagesAndNativeLatency` fails with "The owner's ordinary activity did not regain focus". The earlier `SocketTimeoutException` is fixed. Find the root cause: either the guard leaves its trap or overlay activity in front, which is a real H1/H4 bug, or the test checks focus before the window manager settles. Make the smallest fix, with the test still proving that the owner's activity regains focus. Do not weaken or skip the assertion. A push voids both approvals, so change nothing else. The next review pair reviews the new head under the hard stop.
