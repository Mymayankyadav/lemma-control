# OS-F3 · Life MCP profile, Security centre and site rules 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes (OS-L16, OS-L19 is 🔒)

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F3 Life MCP profile, Security centre and site rules 🔒` and its body starts with `Task: OS-F3 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F3.

1. OS-L16 · Life MCP profile: read tools, propose, access 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L16.md
2. OS-L14 · Security centre and What it saw: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L14.md
3. OS-L19 · Site rules editor 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L19.md

Needs (from outside the bundle, all merged before this starts): OS-L15, OS-L7, OS-L8, OS-L6, OS-L17, A9.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F3.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: OS-L16 first (the Life MCP profile, on OS-L15's OAuth server), then OS-L14 (Security centre and What it saw) and OS-L19 (site rules editor, inside the Security centre). OS-L15 records the Supabase OAuth server settings the Owner applies; OS-L16 tests run against the same local configuration.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `OS-L16: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- New features stay behind their flags in the default-off state (Build stage), exactly as each member spec names them, and each new flag is `true` in `betaDefaults` in `src/flags.ts` so beta testing devices see it (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### OS-L16 · Life MCP profile: read tools, propose, access 🔒

Done = `/mcp/life` speaks MCP 2026-07-28 (stateless, `server/discover`, `ttlMs`, sorted tools) and 2025-11-25. Tools: `life_context`, `life_search`, `life_get`, `propose`, `access(status, stop)`. Tokens validated including `iss`; grants checked inside the serving transaction; one audit row per call.

Tests: tests/mcp/life: `tools/list` at most 8,000 characters, strict schemas, every error code, RLS refuses OAuth tokens on tables, audit before result.

Paths (member Scope): supabase/functions/mcp/life-profile.ts and helpers, tests/mcp/life/**, docs/current/OS-L16.md, docs/guide connector setup (with the "Lemma Drive" project advice).

Not: `lookup`, browser tools.

### OS-L14 · Security centre and What it saw

Done = Settings › Connections and security: live session card, connections (revoke, suspend), entry points to site rules and Blocked for AI, What it saw (from `life_grant_uses`, later `life_browser_steps`), this phone, Stop all AI access behind the app lock; screenshots blocked on Android through `PlatformPort`.

Tests: e2e: Stop all from the iPad viewport ends grants (SQL assertion); a What it saw line for every call kind (U10).

Paths (member Scope): src/features/security/**, tests, docs/current/OS-L14.md.

Not: Editing rules (OS-L19).

### OS-L19 · Site rules editor 🔒

Done = Settings › Connections and security › Site rules: groups, sites, a decision per class with the four-way control, fixed rows locked, Rules for this session. On Android, loosening goes through `rulesSet` (fingerprint, signed on the phone); on the website and iPad, looser options are disabled.

Tests: e2e on web (tighten only); Android bridge mock (loosen calls `rulesSet`); SQL: web-made rows are flagged unsigned.

Paths (member Scope): src/features/security/rules/**, tests, docs/current/OS-L19.md.

Not: The rule engine (B11).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
