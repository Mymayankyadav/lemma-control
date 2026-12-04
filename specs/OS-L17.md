# OS-L17 · Migrations L2 and L8: devices, site rules, browser sessions 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Drive · Status: open · Needs: OS-L6 · Assigned: —

Done = `life_device_keys`, `life_device_commands`, `life_device_results`, `life_site_groups`, `life_site_rules` (owner only, OAuth tokens refused), `life_browser_sessions`, `life_browser_events`, `life_browser_steps` with a check that no `order` or `payment` step can be `allowed`; purge jobs; `life_stop_all()` ends browser sessions.
Tests: SQL: RLS, the check constraint, purges, Stop.
Scope: supabase/migrations/** (from `templates/sql/life_08_browser.sql`), docs/v6/capability-registry/**, supabase/tests/life_02_devices.sql, supabase/tests/life_08_browser.sql, docs/current/OS-L17.md.
Not: Edge Function code.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
