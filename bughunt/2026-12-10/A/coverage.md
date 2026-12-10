# Coverage ledger

Baseline: Mymayankyadav/lemma `92641b5c3a0bdf8a592fa05d369b86c34cb6f99c`.

| Area | Status | What was exercised | Boundary |
|---|---|---|---|
| Ordered migrations | Checked with exclusions | Fresh native PostgreSQL 17.12, 311 non-Storage migrations; repeated PGlite fixtures; additive function replacement order | Two Storage migrations excluded from the native chain; no full Supabase stack |
| MCP review/write/history | Partly checked | Production handlers, real commit/undo SQL, large catalogs, sibling eligibility, cloze rendering, type changes, stale session writes, concurrent nested settings edits, relation edits, source-page ranges, quoted/stemmed search snippets, dated memory search and recurring-calendar overlaps | Some query reads use production-shaped doubles; no hosted PostgREST |
| MCP transcription/Reader | Partly checked | Placeholder extent, disjoint concurrent batches, receipt/quota retry, Markdown literal blocks, long continuations and cross-heading reference definitions, actual stored outline, PDF physical-page rendering with visible Ink, Line, Square and Circle annotations plus hidden and NoView controls | Native original round trips and size boundaries, archive/PDF fallback and Unicode boundary controls; not every encoding or corrupt document combination |
| Life capture | Checked | Actual owner quick-capture and Shortcut SQL, exact replay, discard, changed payload controls | External Shortcut HTTP transport simulated |
| Life sync | Partly checked | Lease checks, bounded provider reads, retirement, native continuation recovery through quota/transient errors, finish guards, credential-delete trigger | No live provider account or OAuth refresh service |
| Embed | Checked locally | Full migration chain with pgvector 0.8.0; real two-connection duplicate wait; stale revision; edit invalidation; current vector and ranking | Model output synthetic; no hosted model or actual pg_net delivery |
| Money sync/engine | Partly checked | Real jobs, holdings/lot reconciliation, missing holdings, older snapshots, duplicate reviews, daily owner coverage, queue watermark, snoozed/stale insights, supply pagination and saved-recipe stock decisions, backdated stock history and the retained-event boundary, opposite-direction recurring-series controls, same-day occurrence ordering, factual duplicate-warning text and broker market/owner date separation | Provider payloads synthetic; no brokerage or financial service access |
| Notifications/push | Partly checked | Producer facts, rule timing, actual durable queue, owner fairness, weekly repetition, Later/Not today, synthetic time zones | Delivery transports simulated; no real push, email or recipient |
| Account deletion | Partly checked | Existing N103 and Money cleanup suites, ownership/cascade checks, Storage-shaped API removal and retry | No hosted Auth/Storage system; synthetic flat and nested traversal, 150,002 files, and retry after injected partial removal failure were exercised |
| Contracts | Partly checked | Manifest and generator checks, five published/live Life request differentials, native get/context response shape checks, retained-fixture controls and generated client checks | No installed third-party consumer asserted broken |
| Existing SQL harness | Completed with exclusions | 108 scripts passed in the initial sweep; seven setup/timeout cases passed on corrected reruns; four separately run scripts also passed | Native PostgreSQL and PGlite boundaries remain per script; Docker-only Life cases and incomplete N165 audit run are excluded |
| Existing backend unit tests | Checked | 820 unchanged tests passed across 27 Life sync/embed/capture, notification, push, Reader retry and Money engine/integration suites using Vitest 5.0.5 | Local production handlers with synthetic transports; no external provider service |

## Required context

AGENTS.md and all of CURRENT.md were read. All 96 open bug-labelled issue bodies across the four repositories were captured before diagnosis and searched for overlap. All 374 current Markdown notes are now fully read: root 86, Diagnose 53, Fix 87, Verify 148. Per-agent reading ledgers distinguish full passages from indexing and record completion.

## Not reached

No production database, deployed function, live provider, real notification delivery, Android device or browser-kit runtime was used. The other two hunts own the web/foreman and Android/browser scopes. Docker and Supabase CLI are unavailable; native PG17 runs are explicitly labelled. Exhaustive combinations across every SQL function, external provider fault mode and document encoding are not claimed.
