# OS-L13 · Navigation Option A and B behind `osNav`

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: OS-L10, D2 · Assigned: —

Done = With `osNav` on: Today · Study · Calendar · Life · Progress (Study merges Paths and Review; Progress gains a Life segment); Option B selectable in Settings › Beta while testing; the side rail's Library gains Activity, Mail, Memory, Web and Security.
Tests: Release audit (exactly five main links); e2e navigation; geometry at 320, 700 and 1100 px.
Scope: shell navigation files, src/flags.ts (`osNav: false`), tests, docs/current/OS-L13.md.
Not: Screen redesigns.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).

- Control, 5 Dec 2026 (BETA-FLAGS): also add `osNav: true` to `betaDefaults` in `src/flags.ts`, so beta testing devices (Settings › Beta testing) see this feature; `FLAG_DEFAULTS` keeps `osNav: false`.
- Control, 5 Dec 2026: D2 decided Option A as the default, with Option B selectable in Settings › Beta (as Done says).
