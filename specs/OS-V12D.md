# OS-V12D · Diagnose the core V12 wide-day audit misses

Repo: `lemma` · Lane: bugs · Issue: https://github.com/Mymayankyadav/lemma/issues/2219 (the product bug; this diagnostic does not close it)

## Current state

dot-control found that the core V12 wide-day audit can miss the Settings appearance marker or the Kit detail bar, so a real failure can pass unseen or a pass can be reported as a failure. The product cause is not known.

## Specification

Done:
- The audit records, for each attempt, which marker it looked for, what it saw and why it passed or failed, keeping the original failure signatures unchanged.
- Deterministic fixtures and unit tests cover the missing-marker and missing-detail-bar cases.
- No assertion, deadline or retry is loosened. Issue #2219 stays open; the PR body says what the new evidence shows.
- PR title `OS-V12D Record why the V12 wide-day audit passes or fails` (not `bug #2219`, which would close the issue on merge).

Tests: `tests/unit/app/v12-import-observation.test.ts` and the V12 audit spec in CI.
Scope: `tests/e2e/v12-audit.spec.ts`, `tests/e2e/helpers/v12-import-observation.ts`, `tests/unit/app/v12-import-observation.test.ts`
