# OS-L26 · Delete `android/` after cutover (Owner `rules:` PR)

Repo: `lemma` · Lane: control · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Harden · Status: open · Needs: P6 live for 30 days · Assigned: —

Done = `android/`, `android.yml` and the Android-only tests are removed; `build:android` stays because it builds the web bundle.
Tests: CI green; Pages and Supabase pipelines unchanged.
Scope: the paths above, docs/current/OS-L26.md.
Not: Anything outside Android.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
