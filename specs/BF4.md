# BF4 · Classifier and trap suite, Watch, Collector 🔒

Repo: `lemma-browser` · Lane: roadmap · 🔒 needs two approvals: yes (B16 is 🔒)

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `BF4 Classifier and trap suite, Watch, Collector 🔒` and its body starts with `Task: BF4 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through BF4.

1. B16 · Classifier and the trap suite 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B16.md
2. B17 · Watch: view changes and saved filters: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B17.md
3. B19 · Collector: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B19.md

Needs (from outside the bundle, all merged before this starts): B12, B13.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/BF4.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: B16 (classifier and the trap suite), B17 (Watch: view changes and saved filters), then B19 (Collector). All build on B12's page maps; B16 also on B13's guard.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `B16: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- No feature flags in this repo unless a member spec names one: these features reach testers in the beta app (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### B16 · Classifier and the trap suite 🔒

Done = Classification from element role and name, form contents, field types, URL patterns, site group, checkout and payment markers, and English and Hindi button words; review-page post-check; the trap site of `15-testing-and-quality.md` §2 complete.

Tests: Every trap page's expected class and outcome, run with the classifier off and with the guard off.

Paths (member Scope): agent/classify/**, testing/traps/**, tests.

Not: Site-specific recipes.

### B17 · Watch: view changes and saved filters

Done = `hide`, `dim`, `highlight`, `reorder` applied on the page; saved filters applied before results are drawn (YouTube, Amazon, Google results); the "N hidden · Show" chip; Watch refuses click and type.

Tests: Fixture results page shows no flash (U7); schema test.

Paths (member Scope): guard-extension/view/**, agent/watch/**, tests.

Not: Model calls.

### B19 · Collector

Done = `collect` extracts named fields from items on the page into rows checked against declared columns (at most 500 rows) and hands them to the app as a draft collection, marked untrusted.

Tests: Fixture lists; column type checks.

Paths (member Scope): agent/collect/**, tests.

Not: Storage (the app's `ResultSink`).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
