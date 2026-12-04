# OS-L3 · Kotlin tokens and trust aliases

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Done: merged in lemma #1929.

## Original specification (plan of 1 December 2026)

Stage: Foundations · Status: open · Needs: — · Assigned: —

Done = `scripts/tokens/kotlin.mjs` generates `LemmaTokens.kt` (every role for each theme family and mode, type scale, radii, spacing) from `src/ui/v7/design-tokens.json`. The token file gains role aliases `trust.ai`, `trust.ai-subtle`, `trust.yours`, `trust.yours-subtle`, `trust.blocked`, `trust.blocked-subtle` and `trust.external-chrome` that point at existing roles. No visible change.
Tests: tests/unit/look-0.test.ts gains the alias pairs for all families and high contrast; snapshot test of the generated Kotlin.
Scope: scripts/tokens/kotlin.mjs (from `templates/tokens/kotlin.mjs`), src/ui/v7/design-tokens.json (aliases only), tests, docs/current/OS-L3.md.
Not: New colours, CSS changes, Android code.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
