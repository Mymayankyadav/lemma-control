# OS-L1 · Contracts folder and generator

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Done: merged in lemma #1942.

## Original specification (plan of 1 December 2026)

Stage: Foundations · Status: open · Needs: — · Assigned: —

Done = `contracts/` holds JSON Schemas for device commands and results, site recipes, site rules, browser steps and the eight life tools, each with valid and invalid fixtures. `contracts/generate.mjs` writes TypeScript types to `src/contracts/` and Kotlin data classes as a build artifact. Nothing in the app uses them yet.
Tests: tests/unit/contracts/*.test.ts: every valid fixture passes, every invalid one fails, generated TypeScript is up to date.
Scope: contracts/**, src/contracts/** (generated), tests/unit/contracts/**, a `contracts:gen` script in package.json, docs/current/OS-L1.md. Starting point: `templates/contracts/` in this plan.
Not: Runtime use, Supabase changes, Kotlin build wiring.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
