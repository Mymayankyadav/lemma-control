# OS-F17 · The new look in core, and what the browser needs from it

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes · crew: chat

## Current state

A bundle: one PR builds both members. The first is built already; its commits are the start of this PR's branch.

## What this task is

1. [OS-L109](OS-L109.md) · The new look: colours, type, the line, the bar and the four places
2. [OS-L111](OS-L111.md) · What the browser's new look needs from core 🔒

The PR is titled `OS-F17 The new look in core, and what the browser needs from it` and its body starts with `Task: OS-F17 · Agent: <your name>`. Never open a PR for a single member.

## Done

Done = every member's Done, Tests and Scope lines, exactly as each member spec states them. Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F17.md`.

More members may be added before the PR is ready. Control says so on the board first.

## Focused tests

The PR body has exactly one `Focused tests:` line. It starts with the tests of OS-L109 (`tests/unit/line/parts.test.tsx`, `tests/unit/line/tokens.test.ts`, `tests/unit/flags.test.ts`, `tests/e2e/line/bar.spec.ts`, `tests/e2e/line/frame.spec.ts`) and grows as test files are pushed. Each selector is a literal tracked path.

## Base and landing

- Branch `task/OS-F17-new-look` from the head of `integration/lemma`; the PR targets that branch, never `main`.
- It lands like any task PR there: green gate, three focused runs, the `ready` label and the Ready comment on one head, no review.
- Only Mayank merges #2205.
