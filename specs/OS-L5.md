# OS-L5 · Remove APK signing from public CI (Owner `rules:` PR)

Repo: `lemma` · Lane: control · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Foundations · Status: open · Needs: P2 (you installed the private release over the current app) · Assigned: —

Done = `android.yml` no longer signs or publishes; the keystore and password secrets are deleted from the repository settings; README's install section points to the private release instructions.
Tests: `android.yml` still builds a debug APK on pull requests; a unit test fails if any workflow references signing secrets.
Scope: .github/workflows/android.yml, tests/unit/ci/no-signing-secrets.test.ts, README install section, docs/current/OS-L5.md.
Not: Android source.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
