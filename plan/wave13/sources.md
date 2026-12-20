## Evidence and branch snapshot

[Live board](https://github.com/Mymayankyadav/lemma-control/blob/main/BOARD.md) · [Task source](https://github.com/Mymayankyadav/lemma-control/blob/main/board/tasks.yaml) · [Rules](https://github.com/Mymayankyadav/lemma-control/blob/main/RULES.md) · [Stacking and capacity](https://github.com/Mymayankyadav/lemma-control/blob/main/board/settings.yaml)

The generated board was checked at its 21 Dec 2026, 02:47 IST revision. It contained 348 tasks, 273 done. The new IDs were unclaimed there. Validate PR heads and actual branch ancestry again at dispatch. The reviewed PRs below are distinct from the proposed work. The branch links that follow point to the underlying code or task guidance and can evolve.

| Work | Reviewed PR | State | Head prefix | Impact |
| --- | --- | --- | --- | --- |
| Core integration | [#2205](https://github.com/Mymayankyadav/lemma/pull/2205) | Open draft | 87a3059b | Recheck integration and release status. |
| OS-L75 | [#2215](https://github.com/Mymayankyadav/lemma/pull/2215) | Open | 0f5f58fc | Measures on integration/lemma. |
| OS-L73 | [#2218](https://github.com/Mymayankyadav/lemma/pull/2218) | Open | 822bdd95 | Run recovery stacked on L75. |
| OS-L74 | [#2216](https://github.com/Mymayankyadav/lemma/pull/2216) | Open | b74dd5a4 | Saved routines on integration/lemma. |
| OS-L78 | [#2207](https://github.com/Mymayankyadav/lemma/pull/2207) | Open | 98c97316 | Bounded calculations stacked on L73. |
| OS-L76 | [#2222](https://github.com/Mymayankyadav/lemma/pull/2222) | Open | 17710338 | Goals stacked on L78. |
| A38 | [#108](https://github.com/Mymayankyadav/lemma-android/pull/108) | Merged to integration | ae8f8623 | Native task decisions. |
| A42 | [#109](https://github.com/Mymayankyadav/lemma-android/pull/109) | Open | 0eb0701b | Visible Android executor. |
| A43 | [#110](https://github.com/Mymayankyadav/lemma-android/pull/110) | Open | f03befa4 | Resume stack based on A42. |
| A44 | [#111](https://github.com/Mymayankyadav/lemma-android/pull/111) | Open | 0f600442 | Local tabs remain optional for intake. |
| A47 | [#114](https://github.com/Mymayankyadav/lemma-android/pull/114) | Open | c1022b84 | Retain the existing Canary walk alongside new tests. |

### Implementation anchors from the design reviews

- [OS-F5 search handoff](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-F5.md) — Existing OS-L43 index, OS-L44 bar and OS-L45 phone providers.
- [LemmaBar](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/LemmaBar.tsx) — Retain search selection and overlay ownership.
- [Search engine](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/engine.ts) — Local classification, provider budgets and stable results.
- [Registry](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/commands/index.ts) — Add typed operations beside registerSearchCommand. Retain exact slash commands.
- [Study command](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/commands/study.ts) — The current timer accepts 1–480 minutes, checks for an active entry, creates a preset, starts study and navigates to /focus.
- [Today entry and study references](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/home/v7/V7Today.tsx) — Existing UniversalBarSlot and Study links.
- [Task and note commands](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/commands/workspace.ts) — Reuse task creation, capture save and Undo.
- [Capture API](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/data/quick-captures/contract.ts) — Stable ID, files and safe retry.
- [Search result types](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/lemmaProvider.ts) — A project is a search result. Resolve its current checkpoint using Study data. Do not assume a standalone checkpoint result.
- [Workflow storage](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L70.md) — Owner-bound state, one slot, expected version and idempotent receipt.
- [Attached workspaces](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L71.md) — A binding is tested per installation and mode. The recorded build tested fake hosts only. Event wake was rejected in this deployment.
- [Workflow editor](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L72.md) — Life entry, target task, validation, preview, publish and launch boundaries.
- [Shared renderer](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L79.md) — Planned typed controls, grants, placements and fallback behavior.
- [Agent packages](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L80.md) — Planned package tests and versioned authoring.
- [Drive Personal rules](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B52.md) — Short-lived read approval separate from individual effects.
- [Money milestone](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-F6.md) — Existing overview, fast Log, Entries, Review and Bills.
- [Money shell](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/Page.tsx) — V12 routes, tools, stock detail destinations, investment routes and review sheet.
- [Money domain](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/data/money/contract.ts) — Entry and reversal identity, coverage, liquidity, stock observations and holdings.
- [Interest](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/Interest.tsx) — Existing projections for savings, FD, PPF and EPF. Current ledger coverage checks matter.
- [Inventory](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/Supplies.tsx) — Existing grading, stock history, quantity and shopping list.
- [Share hint](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/sharePurpose.ts) — Current image hint treats a supported image as a receipt. Extend it at intake.
- [Path ingestion](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/new-project/useNewPath.ts) — One project, content deduplication, per-file status and retry.
- [Android share entry](https://github.com/Mymayankyadav/lemma-android/blob/integration/lemma-android/android/app/src/main/java/io/github/mymayankyadav/lemma/ShareIntake.java) — Reconcile native sharing against the current Android tree.
- [Drive files](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L63.md) — Workspace admission, private versions, size, type, expiry and per-participant access.
- [Drive handoff](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L63.md) — Existing file offers and task membership.
- [Local tabs](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A44.md) — Local file access and revocation in the Android browser.
- [Signed-in measures](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L75.md) — Money semantics and owner-scoped access.
