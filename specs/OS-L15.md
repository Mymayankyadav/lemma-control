# OS-L15 · OAuth consent page and Supabase's OAuth server 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. D6 is decided (Mayank, 5 Dec 2026): use Supabase Auth's OAuth 2.1 server. Starts when OS-L6 merges.

## Original specification (plan of 1 December 2026)

Stage: Life MCP · Status: open · Needs: OS-L6, D6 · Assigned: —

Done = `/oauth/consent` shows the authorization request, lets you choose standing scopes (sensitive ones off; `life.browser` on), writes `life_clients` and `life_grants`, and approves or denies through Supabase Auth's OAuth 2.1 server. Money can reuse it for D-MCP-1.
Tests: e2e with a test OAuth client (authorization code with PKCE); SQL: only fixed scopes written.
Scope: src/features/oauth-consent/**, oauth/consent/index.html, vite.config.ts, src/flags.ts, supabase/migrations/*_life_oauth_consent.sql, docs/operations/**, tests, docs/current/OS-L15.md.
Not: MCP tools.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
- Control, 5 Dec 2026: D6 decided: Supabase Auth's OAuth 2.1 server, as this spec says. In docs/current/OS-L15.md, give the exact Supabase dashboard settings the Owner must set (where to turn the OAuth server on, the consent page URL, any redirect or client settings) so Control can pass them on; the e2e test must not depend on those production settings.
- Control, 5 Dec 2026, 10:30 UTC: Scope widened as the builder asked in PR #1988: the page entry `oauth/consent/index.html`, `vite.config.ts` (its build input), `src/flags.ts` (the beta flag, default off), one additive migration named `*_life_oauth_consent.sql`, and the runbook in `docs/operations/`. The continuation applies the integration it verified to the PR branch and posts Ready. The token boundary it found (OAuth-client tokens reaching first-party tables, Storage and Auth-verified Edge handlers) is its own task, OS-L15b; it is not this PR's job. The Owner turns on the OAuth server only after OS-L15 and OS-L15b have both merged.
