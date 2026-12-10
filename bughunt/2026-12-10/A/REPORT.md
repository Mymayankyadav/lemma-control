# Lemma bug hunt A — core backend and data

**Final audit bundle. The requested minimum of 180 minutes has elapsed.**

Generated 2026-12-10T08:49:02.117181+00:00; elapsed 180.3 minutes. Started 2026-12-10T05:48:46Z. Requested minimum finish: 2026-12-10T08:48:46Z.

## Findings

60 documented findings. Severity: Critical 1, High 28, Medium 29, Low 2.
Confidence: Confirmed 60, Likely 0, Unconfirmed 0.

Confidence describes reproduction of the bug. Patch verification is recorded separately.

## Pinned main commits

| Repository | Main SHA | Open bug issues read |
|---|---|---:|
| Mymayankyadav/lemma | `92641b5c3a0bdf8a592fa05d369b86c34cb6f99c` | 76 |
| Mymayankyadav/lemma-android | `b3631c9497b4f4c33e2672f702c3845f6a6fb3d7` | 5 |
| Mymayankyadav/lemma-browser | `84d1985825f166663a29b7611155a3c671776d01` | 15 |
| Mymayankyadav/lemma-control | `1a705e8824066f513e2a38373edf887c696d4e5b` | 0 |

Only lemma backend/data is audited here. The other SHAs coordinate the three hunts. No PR, issue, comment, commit or push was created.

## Scope

`supabase/migrations/**`; `supabase/functions/{account-delete,capture,embed,life-sync,mcp,money-engine,money-sync,notify,push,reader-import}/**`; and `contracts/**` shape agreement. Shared helpers and existing consumers were inspected where needed to establish expected behavior.

## Top 10

| ID | Severity | Finding |
|---|---|---|
| [A-015](findings/A-015.md) | Critical | Stale MCP session writes overwrite a concurrently completed session summary and goal |
| [A-025](findings/A-025.md) | High | MCP review exposes cloze answers and loses ordinal-specific prompts |
| [A-002](findings/A-002.md) | High | A stable eligible cohort leaves notification owners after the first 200 unprocessed |
| [A-016](findings/A-016.md) | High | Money daily enqueue processes only the first 25 eligible owners |
| [A-020](findings/A-020.md) | High | Broker refresh queues a forecast without the watermark required to run it |
| [A-009](findings/A-009.md) | High | Successful empty broker snapshot leaves old holdings confirmed and nonzero |
| [A-010](findings/A-010.md) | High | Older overlapping broker sync overwrites a newer same-day portfolio snapshot |
| [A-035](findings/A-035.md) | High | A stale notification completion clears a newer lease and permits a duplicate attempt |
| [A-040](findings/A-040.md) | High | Card proposals cite the earliest unrelated book instead of their checkpoint source |
| [A-057](findings/A-057.md) | High | MCP physical PDF page images silently omit visible study annotations |

## Method and execution limits

Three GPT-6.2 Astra agents at ultra effort carried out Diagnose, Fix and Verify roles alongside root review. All test data was synthetic, all database and function execution local, and baseline worktrees pinned to the recorded commit. Suggested patches were exercised only in isolated copies.

Docker and Supabase CLI are unavailable. The audit used disposable native PostgreSQL 17.12, CI-pinned PGlite 0.5.13, Node 24.22.3 and Deno 2.9.9. This is not a Docker or complete Supabase stack run. Native concurrency evidence uses independent database connections and observed lock waits where stated.

The ordered 311 non-Storage migrations replayed successfully. A separate native pgvector 0.8.0 runtime also replayed that chain and passed embedding revision, duplicate-worker and ranking controls. Two Storage migrations, hosted Auth/PostgREST and actual pg_net/cron delivery are not claimed as fully integrated coverage.

Some production-handler tests use faithful query or transport doubles. Each dossier identifies that boundary. No production database, deployed Edge endpoint, real notification recipient or provider account was used.

## Deliverable map

- [findings.csv](findings.csv): requested machine-readable index.
- [coverage.md](coverage.md): checked, partial and unreached areas.
- [not-bugs.md](not-bugs.md): negative controls and known findings excluded from the new count.
- [RUNNING.md](RUNNING.md): local execution instructions.
- `findings/`: pinned locations, reproduction, expected/actual results and fix guidance.
- `tests/`: failing tests separated by finding and retaining repository paths.
- `patches/`: optional suggested fixes; read overlap notes before combining.
- Evidence, independent verification logs and the public known-issue snapshot are included.

## Not reached / remaining

Full Docker/Supabase services, real outbound provider integrations, notification delivery infrastructure and exhaustive review of every function combination were not reached. The coverage ledger gives narrower per-area boundaries. Each dossier states the proof boundary and independent patch status. Suggested patches remain unapplied in this archive and require ordinary maintainer review before integration.

## Validation summary

- 60 findings were independently reproduced against the pinned baseline. Confidence concerns the bug, separately from the proposed repair.
- 60 finding directories contain repository-path regressions; 60 optional suggested patches are included. Exact primary and supplemental commands are in `test-index.json`.
- 119 distinct existing SQL scripts passed across the documented native PostgreSQL and PGlite harnesses. Initial setup/timeout failures and corrected reruns are retained in `evidence/baseline-validation.json`.
- 820 unchanged backend unit tests passed across 27 files. Additional proposed-fix regression runs and neighboring tests are recorded separately, avoiding double-counting.
- All 374 `docs/current` Markdown files, AGENTS.md and CURRENT.md were read across the team. All 96 open bug-labelled issue bodies from the four repositories were checked for overlap.
- A029 is the exact existing issue #1811 and is excluded. A050 follows an explicitly tested capture-capacity error policy and is excluded. Other related or disproved hypotheses are in `not-bugs.md`. IDs are intentionally not reused.

## Patch integration

The files are individual suggestions against the recorded SHA. Some modify shared functions or neighboring lines; they are not a promise that every patch can be concatenated without context resolution. The independent aggregate manifest records exact patch hashes and combined production-file fingerprints. `patches/combined.patch` is the separately exercised reconciliation for a fresh baseline checkout; do not apply it on top of the individual patches. Read `RUNNING.md`, the per-finding integration notes and the aggregate verification logs before combining them.

Two optional repairs are explicitly partial. A006 fixes the capped lookup and query-error handling but does not serialize overlapping direct approvals. A030 fixes prerequisite replacement but leaves the related capped plan/checkpoint read projection. Their additional failing regressions and independent proofs are retained rather than represented as completed repairs.

Notable interactions include reminder claims and history, checkpoint reorder plus relation replacement, broker snapshot admission plus source-market dates, and Money worker/insight source fingerprints. The contract patch preserves v1 and requires the normal generator to refresh clients outside the patch scope. Terminal review history is retained by the note-face patch; its snapshot-note tradeoff is explicit.

## Checkpoint record

The progress archive was replaced in the requested Drive folder throughout the investigation. Receipt timestamps and hashes are in `notes/hunt-state.json`; the final artifact is distinct from the progress archive.
