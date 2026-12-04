# OS-L2 · Publish the web bundle, contracts and tokens as release assets (Owner `rules:` PR)

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

PR #1966 (head 28e25a29) has the deterministic packager, tests and docs; its last review was a fix round. Finish Done except the workflow file: `.github/workflows/publish-artifacts.yml` is protected, so Control adds it as task OS-L2w after this merges.

## Original specification (plan of 1 December 2026)

Stage: Foundations · Status: open · Needs: OS-L1, OS-L3 · Assigned: —

Done = A `publish-artifacts` workflow (nightly and on dispatch) builds `dist-android/lemma` with `vite build --mode android`, packs the contracts and `LemmaTokens.kt`, writes `SHA256SUMS`, attests build provenance and publishes release `web-YYYY.MM.DD`.
Tests: One dispatch run; `gh attestation verify` of an asset pasted in the PR; existing workflows unchanged.
Scope: .github/workflows/publish-artifacts.yml (from `templates/ci/lemma-publish-artifacts.yml`), scripts/release/pack-artifacts.mjs, tests/unit/release/**, docs/current/OS-L2.md.
Not: Android build, signing, Pages or Supabase workflows.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
