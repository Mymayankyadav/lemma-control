# OS-L15c · OAuth-client boundary: Realtime and the browser routes in `mcp` 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. The OS-L15b builder (#1993, merged 5 Dec 2026) found the two paths its Scope did not cover. The OAuth server stays off until this merges.

## Specification (Control, 5 Dec 2026)

OS-L15b refuses tokens with a `client_id` claim (tokens Supabase's OAuth server issues to connected apps) on the Data API, Storage and the user-token Edge Functions. Two paths remain:

1. **Realtime.** `public.device_commands` is in the `supabase_realtime` publication (`20261213130000_n160_device_commands.sql`), so a `client_id` token can subscribe to its changes. Refuse `client_id` tokens on every table in that publication, and on `realtime.messages` if the app uses broadcast or presence channels, with restrictive policies (`create policy … as restrictive`), which are additive.
2. **The browser routes of the `mcp` function**: `agenda`, `practice-question` and `practice-result` (`supabase/functions/mcp/index.ts` and `agenda-http.ts`). They verify a user token and serve the browser; refuse `client_id` tokens there with OS-L15b's shared check in `supabase/functions/_shared/app-session.ts`. The MCP protocol routes themselves are the gateway for OAuth clients and stay as they are.

Done = a `client_id` token cannot receive Realtime changes for any table in the publication and gets 403 from the three browser routes; a browser session and `service_role` work as before.
Tests: SQL: enumerate the publication's tables from the catalog and check each refuses a `client_id` subscriber's select and allows a browser one (a test that fails when a newly published table is not covered); Edge: each browser route returns 403 for a `client_id` token and succeeds for a browser token.
Scope: supabase/migrations/**, supabase/functions/mcp/index.ts, supabase/functions/mcp/agenda-http.ts, supabase/functions/_shared/app-session.ts, tests, docs/current/OS-L15c.md.
Not: the MCP protocol routes, the Life MCP profile (OS-F3), turning the OAuth server on (an Owner step).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Migrations are additive only and deploy to production on merge. Never edit an existing migration or policy.
- OS-F3 also changes `supabase/functions/mcp/index.ts`; keep the change to the three browser routes so either PR merges cleanly after the other.
