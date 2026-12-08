# OS-L43 · Search index and `search_everything`

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): published from the v9 plan. The plan's documents are in lemma-control `plan/v9/` on main (`00-brief.md` to `10-v8-reference.md`, `reviews/`, `mockups/` sources); the mockup renders and the v8 reference images are on the `assets-v9` branch under the same paths (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9). Section references such as `03 §3.1` or `08 §5` and mockup IDs such as `B15` point there. Mayank approved D27 to D34 on 8 Dec 2026 and asked for every v9 feature in one beta, built in parallel.

**Member of bundle OS-F5** (Control, 8 Dec 2026): build it only inside OS-F5's PR (specs/OS-F5.md), never in a PR of its own.

## Specification (v9 plan, 8 Dec 2026)

Core has no single search index today: Life has `life_search`, the Reader has `reader_search`, cards have `search_cards_page`, and source pages have a tsvector. The Owner wants one search that finds anything already in the database, including saved links (06 §5). This task adds the index and the RPC only. The Lemma bar (OS-L44) is the only caller, so nothing changes on screen.

Done =
- One additive migration `supabase/migrations/<timestamp>_search_01_index.sql` creates `search_documents` as in 06 §5: `id`, `owner_id`, `kind`, `ref_id`, `title`, `body` (at most 2,000 characters), `url`, `host`, `subject_id`, `updated_at`, and a generated `tsv` (`setweight(to_tsvector('simple', title), 'A') || setweight(to_tsvector('simple', body), 'B')`). Indexes: GIN on `tsv`; btree on `(owner_id, kind, updated_at desc)`; unique on `(kind, ref_id)`.
- Owner-only RLS select policy. The migration revokes `insert, update, delete, truncate` on the table from `anon, authenticated` explicitly (bug #1094).
- Kinds: `card`, `concept`, `note`, `source`, `book`, `book_section` (headings only), `task`, `calendar_block`, `deadline`, `project`, `memory`, `collection`, `collection_row` (with `url`), `capture`, `activity`, `mail` (subject and snippet only, as indexed today), `proposal`, `pinned_answer`, `research_report`. Money, browser history, bookmarks and page text of visited sites are not indexed.
- One `security definer` trigger function (fixed `search_path`, execute revoked from `public, anon, authenticated` in the same migration) upserts or deletes the matching row after insert, update or delete on each source table. Triggers are new and additive; no existing row changes. Each trigger does one upsert and nothing else.
- A one-time backfill inserts documents for existing items in batches, and is idempotent (a second run changes nothing).
- RPC `search_everything(q text, kinds text[] default null, lim int default 40)`: security invoker, reads only through RLS, execute granted to `authenticated` only. The query is split on whitespace, each word is quoted safely, and the last word gets `:*`. Ranked by `ts_rank_cd` with title weight plus a recency term. Returns `kind, ref_id, title, snippet (ts_headline), url, host, updated_at, score`.
- A typed client wrapper `src/data/search/searchEverything.ts` for OS-L44, with a demo/offline adapter returning no rows.
- No flag in this task: the flag `universalSearch` is added by OS-L44. Nothing in the app calls the RPC before then.
- No MCP, contract or bridge change; `tools/list` is untouched.

Tests: SQL on the PGlite harness (`tests/mcp/sql/search-index.mjs`) and `supabase/tests/search_01_index.sql`: RLS isolation between two owners, anonymous call fails, an insert from `authenticated` fails (S-14); prefix search on the last word; deleting a source row deletes its document; the backfill is idempotent; hostile query text (quotes, `&`, `:`, `|`, empty) never errors. A timing smoke test of `search_everything` on 50,000 rows is recorded in perf-report and does not block (06 and 07 §4.2). Unit test of the client wrapper.
Scope: supabase/migrations/*_search_01_index*.sql, src/data/search/**, docs/v6/capability-registry/**, tests, supabase/tests/search_01_index.sql, docs/current/OS-L43.md
Dependencies: none (no new npm package; no new extension: `pg_trgm` is not used).
Not: the Lemma bar UI and flag (OS-L44); phone providers (OS-L45); semantic matches with `gte-small` (later, not in v9's first wave); bookmark sync (D35).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: none · Gate: none · Wave: 8 (Beta 2).
- Check first: the real table and column names for each kind (for example `reader_sections`, `life_collection_rows.url`, `life_activity_items` kind `web`, `memories` source URL, `sources` URL). Index only columns that exist. Say in `docs/current/OS-L43.md` which kinds were left out and why.
- Check: the cost of triggers on hot tables (cards, notes, tasks). Keep the function to one upsert, batch the backfill, and record the perf check.
- Reviewer focus: `supabase/**` deploys to production, so it gets extra scrutiny. Check additive-only (`scope` MIGRATION-ADDITIVE), the revoke, the definer function's `search_path`, that `search_everything` cannot read across owners, and that nothing leaks Money data.
