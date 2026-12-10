# Correct behavior and excluded candidates

These are bounded negative controls, not a declaration that an entire feature is bug-free.

- Ordered non-Storage migrations replay successfully on PostgreSQL 17.12, both without vector support and with pgvector 0.8.0. Evidence: `evidence/full-replay-smoke.log`, `evidence/vector-replay-smoke.log`.
- Duplicate embedding workers use a real row lock. The first stores its vector; the overlapping repeat returns false and cannot replace it. Editing memory text clears its vector; an old revision is rejected and the new revision stores successfully. Evidence: `evidence/vector-replay-smoke.mjs` and log.
- Existing Reader operation-ID and natural-key concurrency controls pass. Evidence: `evidence/baseline-reader-concurrency.log`.
- Existing account deletion, Money ledger/interactions and upgrade rehearsal suites pass. Auth success is checked before deletion is reported complete. Storage traversal uses the Storage API and retries failed cleanup. See the separate baseline logs.
- Sync-connection deletion has an after-delete credential purge trigger. The hypothesized unconditional Vault credential leak was not established.
- Life sync checks its lease before subsequent provider reads and again before SQL finish, preventing retired work from being stored in the checked paths.
- The published contract generator check passes. That checks generated-file consistency, not agreement with the current Life tool admission schemas; A-019 demonstrates the latter gap.
- The unchanged N193 tutor suite failed under a C-locale local cluster because its Unicode fixture depends on alphabetic classification. It passes unchanged with `en_US.utf8`; the initial failure is not reported as a product bug.
- Strict local connection fixtures passed after using their required `postgres:test-only` loopback URL. These setup failures are excluded from new findings.
- Basic and reverse-card review prompts pass the renderer comparison; A-025 is specific to cloze rendering.
- Ordinary New cards and reset-to-New/today cards remain eligible. A-026 concerns an explicit future reschedule.
- A Unicode book placeholder passed its actual SQL insert; it is excluded from A-028's invalid project/concept slug cases.
- The unchanged N240 exam-mode and notify-command scripts passed on corrected local reruns; their earlier wall-clock timeouts were not product failures.
- 768 existing backend unit tests passed in 20 suites. Reader native upload retry, conflict and hash-verification controls are included. Evidence: `evidence/backend-units.log` and `evidence/backend-units-results.json`.
- The account-owner catalog has 276 owner columns. The apparent missing foreign key on research `user_id` is a generated alias of `owner_id`, which has an Auth cascade; it is not a leftover-data bug. Private tables with indirect owner references are checked through their parent cascades, not treated as unowned simply because their FK is indirect.

## Known issues excluded from the new count

The full issue snapshot is `known-open-bugs.json`. Examples excluded or distinguished during this hunt include checkpoint-source Undo registration (#2050/#2103), parent/child Undo ordering (#2099), Money classification replacement (#2077), Life revision binding (#2078), pending card-proposal retries (#1772), case-folded mathematics dedupe (#1771), archived/non-Latin identity reuse (#1773/#1774), existing capped session/feedback reads (#1764/#1767), and the Berlin repeated-hour reminder choice (#1797).

Related closed issues were checked: #1450 addressed a narrower title-only transcription path; A-012 concerns the remaining `add(book)` placeholder. #1472 addressed a tutor reminder sent during an active hold; A-022 concerns the due-card repeat after its Later hold expires.

Reserved candidate A-029 was independently reproduced but exactly matches open #1811 (link-only concept edits ignore stale expectedVersion). It is excluded from the new count; the ID is deliberately not reused. Evidence: verify/a029_a030_relations.out.

## Migration identity control

All 313 migration filenames have distinct 14-digit versions; no duplicate Supabase migration version was found. The 311 non-Storage migrations replayed in lexical order locally.

## Broker input interpretation control

The suspected T1 double-count was not established. The provider’s current [official portfolio documentation](https://kite.trade/docs/connect/v3/portfolio/) separates settled quantity from T1 quantity, consistent with the adapter’s addition. The current materializer explicitly accepts equity and fund records and excludes position records. No unsupported-derivative valuation finding was filed from this inspection. Public documentation read on 2026-12-10; no broker API or account accessed.

## Later pattern checks

- The generic HTTP 500 for Shortcut pending-capacity exhaustion is explicitly asserted by `tests/unit/life-capture.test.ts:43–56`. Native capacity enforcement stops the 101st fresh item, exact replay remains successful, and clearing capacity permits the next capture. Provisional A050 is retired.
- Money account UI supplies an explicit `openingOn` from its owner-date view; the raw ledger’s optional default alone was not promoted to a new user-flow bug without a reachable conflicting path.
- Money command receipts are checked under a per-owner lock before the domain mutation. The domain exception block rolls back its inner changes before storing a rejected receipt; this ordering was inspected rather than reported as partial success.
- Reader page-index truncation checks the UTF-16 boundary before slicing, so the A031 surrogate defect does not extend to its 20,000-unit page-body ceiling. Original PDF wrapper offsets are computed from ASCII syntax and actual Blob sizes; the native file round-trip controls are retained.

- Gmail relative dates are intentionally left for owner confirmation. `calendarFinding` requires explicit calendar dates for automatic placement; `tests/unit/life-sync.test.ts` covers a due-tomorrow message without guessing a date. The sync-time versus receipt-time hypothesis was therefore rejected.

- Seven additional unchanged Money backend suites passed 52 cases, covering forecast and insight calculations, reference/history inputs, experiment conclusions, decision proofs, tax surcharge and transport learning. The source-fingerprint check also passed on the pinned baseline. Evidence: `evidence/money-backend-units.log`.

- Inspection of the final `mcp_commit` replacement confirms that `save_progress` still checks its trusted operation receipt before applying events or diagnostics and rejects changed payloads for a reused explicit ID. The later function replacement does not remove that replay guard. This is an inspected control, alongside the existing session-progress parity harness, not a new provider integration test.
