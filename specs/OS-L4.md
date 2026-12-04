# OS-L4 · PlatformPort in front of the native bridge

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Done: merged in lemma #1944.

## Original specification (plan of 1 December 2026)

Stage: Foundations · Status: open · Needs: — · Assigned: —

Done = `src/platform/port.ts` defines `PlatformPort` with capability discovery. Existing Capacitor bridge calls (timer, reminders, share, calendar, push, Money intake) go through it with no change in behaviour; the web implementation answers "unsupported" for native-only capabilities.
Tests: Existing unit and e2e suites unchanged; tests/unit/platform/port.test.ts for discovery and unsupported paths.
Scope: src/platform/** (from `templates/contracts/platform-port.ts`), call sites that import the bridge directly, docs/current/OS-L4.md.
Not: New native methods, Android code.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
