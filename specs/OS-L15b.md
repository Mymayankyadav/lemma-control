# OS-L15b · OAuth-client token boundary 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. Found by the OS-L15 builder (PR #1988, 5 Dec 2026). Can start now; it does not need OS-L15's code.

## Specification (Control, 5 Dec 2026)

Supabase Auth's OAuth 2.1 server (D6) gives a third-party client, such as an MCP connector, an access token for the user. That token is an ordinary Supabase user JWT with an extra `client_id` claim. Without a boundary it opens everything a signed-in browser can: every table and RPC through the Data API, Storage, and Edge Functions that check the user with `auth.getUser` (account deletion among them). A connected client must reach the user's data only through the MCP gateway's granted scopes (OS-L16), never directly.

Done = a request carrying a token with a `client_id` claim is refused by:
1. the Data API, for every table and view in `public` that `authenticated` can read or write, and for every function `authenticated` can execute (a security definer function bypasses RLS, so RLS alone does not cover RPC);
2. Storage (`storage.objects`);
3. every Edge Function that accepts a user token, except `mcp` (the gateway the token is meant for). Today: `account-delete`, `money-sync`, `notify` (preview and test handlers). Use one shared helper in `supabase/functions/_shared/` so new functions reuse it.

A normal signed-in browser session (no `client_id`) and `service_role` keep working exactly as today. Use Supabase's documented approach (`auth.jwt() ->> 'client_id'`); restrictive policies (`create policy … as restrictive`) are additive. If the only complete Data API boundary needs a statement the additive-migration rule refuses (for example a PostgREST pre-request setting on a role), do not write it: put the exact statement under "Notes for Control" and Control takes it to the Owner as a `rules:` PR.

Tests: SQL (`tests/` with the local stack or PostgreSQL fixtures): for each table, view and RPC granted to `authenticated`, a `client_id` token is refused and a browser token is not; a test that fails when a new table or function granted to `authenticated` is not covered. Edge: each listed function refuses a `client_id` token with 403 and accepts a browser token.
Scope: supabase/migrations/**, supabase/functions/_shared/**, supabase/functions/account-delete/**, supabase/functions/money-sync/**, supabase/functions/notify/**, tests, docs/current/OS-L15b.md.
Not: the consent page (OS-L15), MCP tools (OS-L16), turning the OAuth server on (an Owner step after OS-L15 and OS-L15b merge).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Migrations are additive only and deploy to production on merge (AGENTS.md, Safety). Never edit an existing migration or policy.
- Reviewers: this is a security boundary. Check the coverage test enumerates grants from the catalog rather than a hand-written list.
