# Running the regressions

Use a disposable clone pinned to `92641b5c3a0bdf8a592fa05d369b86c34cb6f99c`. Every database fixture is local and synthetic. A failing bug assertion is the baseline result; a missing dependency, import error, refused database connection or fixture setup error is not evidence of the bug.

## 1. Prepare a pinned checkout

Set `LEMMA_BUGS_A_BUNDLE` to the extracted directory containing REPORT.md. The commands below create a local review checkout; they do not publish anything.

```sh
export LEMMA_BUGS_A_BUNDLE=/absolute/path/to/lemma-bugs-A
git clone https://github.com/Mymayankyadav/lemma.git lemma-bugs-a-review
cd lemma-bugs-a-review
git checkout --detach 92641b5c3a0bdf8a592fa05d369b86c34cb6f99c
npm ci
npm install --no-save --package-lock=false pg@8.16.3 tsx@4.23.15 ajv@8.17.1 @modelcontextprotocol/server@2.4.0 @supabase/supabase-js@2.118.0 zod@4.3.6
mkdir -p tests/support
cp -R "$LEMMA_BUGS_A_BUNDLE/tests/support/." tests/support/
```

The audit used Node 24.22.3 and Deno 2.9.9. The supplied Node loader handles the Edge code's npm-qualified imports; some regressions instead use Deno directly. The exact runtime and command for every primary and supplemental test are in [test-index.json](test-index.json). Install Deno when the selected entry calls for it. The portable commands do not require the audit's private Deno cache. Root independently checked representative Node, fresh-cache Deno and native PostgreSQL commands in a newly materialized full checkout; logs are under `evidence/portable/`.

## 2. Provide a disposable PostgreSQL 17 database when required

A reviewer with Docker can use the following local setup. This Docker command is a reproduction option, not a claim that Docker ran in the audit environment.

```sh
docker run --rm -d --name lemma-bugs-a-pg -p 127.0.0.1:55432:5432 -e POSTGRES_PASSWORD=lemma-a-local -e POSTGRES_DB=lemma_test postgres:17
docker exec lemma-bugs-a-pg pg_isready -U postgres -d lemma_test
export NOTIF_TEST_DATABASE_URL=postgresql://postgres:lemma-a-local@127.0.0.1:55432/lemma_test
export AUDIT_DATABASE_URL="$NOTIF_TEST_DATABASE_URL"
```

Wait until `pg_isready` succeeds before running a database test. Use a role permitted to create and drop disposable databases, with pgcrypto available. The repository fixtures load their own schema and migrations. Use a fresh cluster for separate test batches unless the fixture explicitly creates its own database. Stop the local review container when finished with `docker stop lemma-bugs-a-pg`.

The actual audit used native PostgreSQL 17.12 and CI-pinned PGlite 0.5.13; Docker, Podman and Supabase CLI were unavailable. Native Unicode search controls used `en_US.utf8`. Embedding concurrency/ranking controls used a separate pgvector 0.8.0 runtime. This does not establish hosted Auth, Storage, PostgREST or outbound pg_net integration.

`tools/with-postgres.mjs` is the audit adapter for starting a native cluster and test process in one execution namespace. It needs installed native binaries at `AUDIT_PG_NATIVE_ROOT`, or its documented workspace-relative default. Large runtime binaries are intentionally absent from this report. The Docker option above lets the repository fixtures connect directly instead.

## 3. Run baseline, then suggested fix

Each `tests/A-xxx/` contains complete files at their intended repository paths. Overlay one finding into the pinned checkout, then run its exact `commandFromRepository` from the index. For example, A025 is a pure Edge regression:

```sh
cp -R "$LEMMA_BUGS_A_BUNDLE/tests/A-025/." .
deno test --no-config --no-check --node-modules-dir=manual tests/edge/mcp-cloze-review-faces.test.ts
git apply --check "$LEMMA_BUGS_A_BUNDLE/patches/A-025.patch"
git apply "$LEMMA_BUGS_A_BUNDLE/patches/A-025.patch"
deno test --no-config --no-check --node-modules-dir=manual tests/edge/mcp-cloze-review-faces.test.ts
```

The first run should fail at the documented cloze-front assertion; the second should pass. Test each standalone patch in its own disposable copy of the same pinned commit. All suggested production changes remain unapplied in the archive. New migrations are additive. No historical migration is edited by the supplied patches. Their proposal timestamps are unique within this bundle; check and renumber them if necessary when combining findings from the other hunts.

## Patch interactions and review limits

- A006 fixes the capped active-note lookup and rejects ordinary notes-query errors. The additional concurrent-approval reproduction remains a documented residual: reading all notes before commit alone cannot serialize two healthy independent approvals.
- A005 and A018 share the same due-update hunk. Apply it once when testing both scenarios.
- A009, A010, A017 and A048 share the broker lifecycle; combined native checks cover missing positions, out-of-order snapshots, unchanged-discrepancy deduplication and source-market dates. A048 adds an explicit market-date column and a separate legacy-upgrade regression; old owner-midnight timestamps cannot simply be reinterpreted in the market zone.
- A002, A003, A004, A022 and A035 touch reminder dispatch, history or queue state. Their individual and combined checks are indexed separately. A035's claim token needs the new worker code to be deployed; two still-legacy workers retain their prior behavior during rollout.
- A030's related plan/checkpoint read can still omit prerequisites beyond the first 1,000 owner edges. The optional mutation repair does not alter that read projection; its residual reproduction remains red.
- A024's zero position and A027's finite-precision ordering are separate failures. A027 plus A030 requires parent freshness checks before edge replacement and reordering. The revised compound edit has a native regression.
- A016, A034, A051, A058, A059 and A061 change the Money worker or its hashed insight source. Combining them requires regenerating its source fingerprint from the final combined source. Their combined bounded-pagination and insight runs are recorded.
- A023 and A055 both affect Markdown parsing. The combined controls preserve literal blocks and fenced-code continuations. A055 deliberately refuses a single opaque HTML, comment or display-math block exceeding 60,000 characters before persistence.
- A057 uses the same PDF.js display mode as the Reader, including visible nonprinting annotations while respecting hidden and NoView flags.
- A019 preserves released v1 contracts and adds current shapes. Integration must run `npm run contracts:gen`, then `node contracts/generate.mjs --check`, to update generated TypeScript outside the requested patch scope. The archive does not silently patch out-of-scope generated clients.
- A036's suggested repair retains historical face IDs in a deleted snapshot note. Its historical display and Undo tradeoffs require review even when the regression passes.
- A037 and A038 both affect grouped timer delivery. Their retry predicates are distinct and need the combined controls. A transient failure may resend an accepted timer revision to another device; that device handles the repeated revision idempotently.

The optional [combined.patch](patches/combined.patch) contains the exercised reconciliation of the individual suggestions. Apply it to a fresh pinned checkout instead of applying the numbered patches on top of it. Its successful regressions do not close the documented A006 approval-time race or A030 read projection limit.

Patches are individual suggestions against the pinned baseline. Several touch neighboring lines in the same file and may require context conflict resolution if combined. Passing a narrow regression is separate from approval to deploy.

## Evidence layout

Each dossier links its Fix baseline failure, patched success, independent reproduction and independent patch-review status. `evidence/fix/` contains the submitted red/green logs. `verify/`, `diagnose/` and other `evidence/` scripts retain the audit workspace layout and may refer to its isolated dependency caches; use the repository-path regressions for portable reproduction. Supporting shell/Python launchers are included where referenced. `known-open-bugs.json` is the public issue snapshot used to exclude duplicates.
