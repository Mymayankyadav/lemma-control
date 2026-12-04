# OS-L25 · Freeze new features under `android/` (Owner `rules:` PR)

Repo: `lemma` · Lane: control · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Android · Status: open · Needs: A1 · Assigned: —

Done = The `scope` workflow rejects pull requests that add features under `android/`; bug fixes pass with a link to the forward-port in `lemma-android`.
Tests: The scope rule's unit test.
Scope: the scope workflow or its configuration, docs/current/OS-L25.md.
Not: Deleting anything.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
