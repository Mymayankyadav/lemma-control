# OS-F11 · The AI Inbox and Companion contracts (OS-F10 phase 2: Parts K, L and M)

Repo: `lemma` (core) · Lane: roadmap · builders: GPT chats for the remaining parts; Control (`owner-setup-control`) finishes the backend, merges the parts into `task/OS-F11-ai-inbox` and opens the one PR · `supabase/**` deploys to production on merge: Control checks the migrations against a database first.

## Why

OS-F10 shipped the phone-review fixes (Parts A–J and N). Its Parts K, L and M were not complete when the rest was ready, and their migrations would have deployed to production on merge. Control reverted them from `task/OS-F10-phase1` with revert commits (14 Dec 2026). The work stays on these branches:

- `task/OS-F10-k-ai-contracts` (Part K: AI processing contracts and one approval Inbox, data);
- `task/OS-F10-m-companion-contracts` (Part M: Claude asks and tab links, core side).

Part L (the Inbox, Approval rules, Settings › AI and Mail's AI pieces) has not started.

The Done lines, Files and tests are those of `specs/OS-F10.md` § Part K, § Part L, § Part M and § Every part, unchanged. This file adds only the base, the known defects and the order.

## The base

`task/OS-F11-ai-inbox`, created by Control from `main` after OS-F10 merges, with the K and M branches merged in. Control re-adds the capability-registry entries for Part K's tables and columns, which were removed from OS-F10 with K. They are in commit `b8211745` on `task/OS-F10-phase1`.

## Known defects (found by Control on PGlite, 14 Dec 2026)

- `tests/mcp/sql/n303-quick-captures.mjs`, through `supabase/tests/os_f10k_ai_intake.sql`: `column reference "source" is ambiguous` (42702). A PL/pgSQL variable shadows `ai_item_tags.source` in `not exists(select 1 from public.ai_item_tags where … and source='owner' and not removed)`.
- `supabase/tests/today_needs_you.sql`, Part K's added projection block: `An action cannot modify multiple owners` (P0001, `log_change()`).
- `tests/mcp/sql/os-f10k-ai-storage.mjs` needs Docker (`postgres:17`); run it in CI or with a Docker daemon.

## Order

1. Control:
   - finishes Part K's backend: the seven connector calls, one `decide`, the new kinds as an additive sidecar (the existing kind CHECKs are never altered), and auto-approval with every write-time exclusion;
   - adds Part M's additive SQL carrier for the new question kinds and owner-turn fields;
   - fixes the defects above;
   - runs every SQL, MCP and contract test.
2. Done by Control: Parts K and M at c7633d57 (`docs/current/OS-F11.md`).
3. One GPT chat builds Part L on `task/OS-F11-ai-inbox` itself (no separate branch), fixes `tests/mcp/life/tool-schema.test.mjs` test 3, opens the PR and posts Ready (Owner, 14 Dec 2026: one chat, one branch). Control then checks a phone viewport, the emulator and the v12 golden candidates before ordering reviewers.

Scope: src/**, tests/e2e/**, tests/unit/**, tests/mcp/**, tests/node/**, supabase/migrations/**, supabase/functions/**, supabase/tests/**, contracts/**, docs/v6/capability-registry/**, docs/v7/golden-candidates/v12/**, docs/current/OS-F11.md

No skipping, retrying or loosening tests; no new dependencies.
