# OS-L10 · Life hub behind `life`

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: OS-L7, OS-L8 · Assigned: —

Done = Life hub with Activity · Mail · Money · Web · Memory, live and demo adapters, empty states and Needs-you items as in `13-screens.md` (2, 12, 15). The Money tab opens the existing Money screen.
Tests: e2e per tab with demo data; release-audit checks (320 px at 200 % text, contrast); adapter unit tests.
Scope: src/features/life/**, src/data/life/**, src/flags.ts (`life: false`), tests, docs/current/OS-L10.md.
Not: Navigation (OS-L13), MCP, Today.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).

- Control, 5 Dec 2026 (BETA-FLAGS): also add `life: true` to `betaDefaults` in `src/flags.ts`, so beta testing devices (Settings › Beta testing) see this feature; `FLAG_DEFAULTS` keeps `life: false`.
