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
