# OS-L24 · Morning brief and weekly review

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Memory · Status: open · Needs: OS-L11, OS-L12 · Assigned: —

Done = A Today sheet and a weekly page that combine study progress, calendar, deliveries, seminars, sleep and screen time against study, computed by rules (no server model); a chat can write the narrative from `life_context`.
Tests: e2e with demo data; rule unit tests.
Scope: src/features/life/brief/**, src/flags.ts (`lifeBriefing: false`), tests, docs/current/OS-L24.md.
Not: Notifications by default.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).

- Control, 5 Dec 2026 (BETA-FLAGS): also add `lifeBriefing: true` to `betaDefaults` in `src/flags.ts`, so beta testing devices (Settings › Beta testing) see this feature; `FLAG_DEFAULTS` keeps `lifeBriefing: false`.
