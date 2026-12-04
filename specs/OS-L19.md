# OS-L19 · Site rules editor 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Drive · Status: open · Needs: OS-L17, A9 · Assigned: —

Done = Settings › Connections and security › Site rules: groups, sites, a decision per class with the four-way control, fixed rows locked, Rules for this session. On Android, loosening goes through `rulesSet` (fingerprint, signed on the phone); on the website and iPad, looser options are disabled.
Tests: e2e on web (tighten only); Android bridge mock (loosen calls `rulesSet`); SQL: web-made rows are flagged unsigned.
Scope: src/features/security/rules/**, tests, docs/current/OS-L19.md.
Not: The rule engine (B11).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
