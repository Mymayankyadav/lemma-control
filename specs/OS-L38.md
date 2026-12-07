# OS-L38 · Site access: request tool, list and Revoke on every device 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. Added by Control on 6 Dec 2026 on Mayank's decision D26 (plan 19).

## Specification (Control, 6 Dec 2026)

This builds on OS-F3: the Life MCP profile, the browser tools and their device-command relay (OS-L18), and the Security centre with the site rules editor (OS-L14, OS-L19). The engine side is B27; the phone side is A20.

Done =
- **Contracts** (`contracts/v2/`, generated as OS-L1 does, with fixtures for every case):
  - `site-access-request`: the AI's request. It carries the exact origin, the level wanted (`read-only` or `everyday`) and a reason of at most 280 characters. The answer is `granted`, with level, duration and grant ID; `refused`, with reason `declined`, `timeout`, `never-ask` or `invalid`; or `pending`.
  - `site-access-revoke`: a device command naming a grant ID, or an installed origin.
  - `site-access-list`: one entry per site, with origin, source (`installed` or `granted`), level, duration, since and grant ID.
- **MCP.** `browser_request_site` on the Life MCP profile.
  - It relays the request to the phone through OS-L18's device-command path and returns `pending`. The result comes back with the session's next `browser_read`, or a repeat call with the same request ID; the request is idempotent per ID.
  - Tool text tells Claude to ask only when a step was refused as "not on your site list", and to give the reason in the user's own words.
- **Mirror table.** An additive migration adds `life_site_grants`: grant ID, origin, level, duration, granted_at, revoked_at, revoked_from (`phone`, `web`, `ipad`), and the phone's signed statement and signatures for audit.
  - Rows are owner-only under RLS.
  - Browsers get no direct writes: revoke `insert, update, delete, truncate` from `anon, authenticated` (bug #1094).
  - Only the phone, through the gateway as `service_role`, inserts grants. A revoke from a browser goes through a command function that sets the provenance settings as AGENTS.md requires (bug #1051). It marks the row `revoked_at`, which only tightens, and queues `site-access-revoke` for the phone.
- **Settings › Connections and security › Site access.** This sits inside OS-L19's editor.
  - It lists installed and granted sites with level, duration and since.
  - Revoke has a confirm step and is available on the phone, the website and the iPad. The row shows "Revoking…" until the phone confirms.
  - There is no grant control anywhere on the web. Granting is only the phone's approval sheet (A20).

Tests:
- Contract fixtures through the generator.
- SQL: RLS, the grants on the new table, the command function's provenance and that it tightens only.
- e2e on the web: list and revoke.
- MCP: a request relays and its answer is returned; a never-ask refusal comes back as `refused`.
- The Android bridge mock shows the same screen calling `siteAccessRevoke`.

Scope: contracts/v2/site-access-*, contracts/manifest.json, src/contracts/index.ts, supabase/migrations/**, supabase/functions/mcp/browser-*.ts, supabase/functions/mcp/life-edge.ts, supabase/functions/mcp/life-device-result.ts, src/features/security/rules/**, docs/v6/capability-registry/life_site_grants.json, tests, docs/current/OS-L38.md.

Not: The engine (B27), the phone's store and sheet (A20), granting on the web (never).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/19-site-access.md`; decision D26 in `DECISIONS.md`. Migrations are additive only (AGENTS.md).
- No new dependencies.

> **Control, 7 Dec 2026 11:45 UTC (Mayank: feature-complete today):** this task now starts before B27 merges. Build against specs/B27.md and B27's PR #24 (lemma-browser): use their interfaces exactly as specified, keep the calls in one small adapter file, and list in the PR body (`Built against:`) the PR heads you used. When they merge, the continuation only updates the adapter. Reviewers: an unmerged dependency is not a finding.

> **Control, 7 Dec 2026 12:18 UTC (answers the scope request in PR #2033):** Scope now also has `contracts/manifest.json`, `src/contracts/index.ts` (generated), `supabase/functions/mcp/life-edge.ts` and `supabase/functions/mcp/life-device-result.ts`, for the minimal registration of the site-access contracts and tools only. OS-F3 has merged: merge `origin/main` into the branch first. The previous chat stopped after pushing only docs/current/OS-L38.md; build the task from that branch.

> **Control, 7 Dec 2026 14:08 UTC (answers the spec question by R-OS-L38-e9770bc-2 on e9770bc):** Yes. Scope now also has `docs/v6/capability-registry/life_site_grants.json`: add the new table's N40 capability-registry entry in the same form as the other `life_*.json` files, classifying every column, so the capability coverage test passes again. Fix the other two findings in scope as well: the typecheck errors in `src/features/security/rules/SiteRules.tsx` and `siteAccessPhone.ts` (keep the rule `scope` as its literal union type rather than `string`, and type the `Capacitor` check through a narrow guard, not a double assertion), and the `tests/mcp/life/site-access.sql` fixture (use its own OAuth fixture client with a standing `life.browser` grant instead of reusing the security client, whose access-request budget the Lookup fixture uses up). Then run capability coverage, typecheck, the whole Life SQL suite and the Playwright site-access cases, push and post Ready.
