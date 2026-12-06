# OS-L28 · Browser use v2 in core: secure fill, passkey results and safety settings 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §A2 and §A3).

## Specification (Control, 5 Dec 2026)

The core side of decisions D21–D23. It builds on OS-F3: `browser_act` (OS-L18), the site rules editor (OS-L19) and the Security centre with What it saw (OS-L14). Mock (lemma-control): `plan/mockups/v8/browser-secrets.png`.

Done = Additive contracts change. The browser step contract used by `browser_act` (contracts v2, as OS-F3 leaves it) gains the action `secure_fill` {ref, kind code or password}, and the results and waiting reasons `passkey_required`, `code_waiting`, `your_turn_payment`, `filled`, `declined` and `expired`. No value is ever returned.
`browser_act` accepts and returns these in Drive sessions only, and its description explains each in one sentence.
Settings › Browser safety in the Security centre shows:
- what Claude may do alone: the four levels with Passkey, plus Pay in your UPI app
- codes from SMS: on or off, default on
- password fill: on or off, default on, with the sites list
- payments: always in your UPI app (fixed and explained)
The site rules editor offers `passkey` for the order, send, account and delete classes, and Block. What it saw lists "code filled", "password filled", "approved with passkey" and "paid in your UPI app (you)" with the site and time, never a value. Loosening still needs the phone (I3).
Tests: Contract fixtures; MCP unit tests (`secure_fill` refused outside Drive; results carry no value); UI tests; SQL tests if a table changes.
Scope: contracts/v2/**, contracts/manifest.json, src/contracts/index.ts, supabase/functions/mcp/browser-*.ts, supabase/functions/mcp/life-device-edge.ts, supabase/migrations/*_os_l28_*.sql, src/features/security/**, tests, docs/current/OS-L28.md.
Not: Phone code (B22–B26, A18, A19).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- No new dependencies.
- Control, 6 Dec 2026, 15:31 UTC (answers the PR's Notes for Control): the Scope line now adds one migration named `*_os_l28_*.sql` and `supabase/functions/mcp/life-device-edge.ts` for the signed-result hook. The migration is additive only (AGENTS.md, Safety): new v2 tables or ledgers, new functions, grants and policies; it leaves the existing CHECK constraints and rows alone. A compatible replacement of an existing function needs the PR body line `Replaces function: <name> (reviewer verified signature and behaviour)`. A new table that browsers must not write revokes insert, update, delete and truncate from anon and authenticated. Commit the migration in the PR (not outside it), with SQL fixtures in `tests/mcp/sql/`.
