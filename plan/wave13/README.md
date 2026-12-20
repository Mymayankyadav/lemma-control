# Lemma · wave 13 · Action Bar, Money and Files

Registered by Control on 21 Dec 2026 (IST) from Mayank's package `Lemma-Unified-Execution-Handoff.zip`. Mayank: "Refine the plan including ui and other details and it to task board".

## What is here

| File | What it is |
| --- | --- |
| `Lemma-Unified-Execution.md` | The plan as received: stages, briefs, the sixteen screen pages and the contracts. Unchanged. |
| `Illustrated-plan.md`, `Lemma-Unified-Execution.pdf` | The same plan with the captures in `ui/`. Unchanged. |
| `ui/*.png` | The 32 phone captures. Illustrations with sample data. |
| `UI.md` | Control's UI rules, the screen-by-screen specification, the copy deck and the states table. New. |
| `acceptance-vectors.json` | The plan's synthetic cases as expected values for builder tests. New; specification examples, not results. |
| `release-matrix.csv` | One row per task with its focused targets and owner check; evidence columns blank, for OS-L93 and OS-L104. |
| `tasks.proposed.yaml`, `sources.md` | The proposal's board fragment and its branch snapshot, kept for reference. Not the live board. |

Builders start from `specs/<ID>.md`, not from this folder or the package. Order of authority: the spec, then `UI.md`, then the plan, then a capture. A difference between them is a Spec question. Nothing is claimable until `BOARD.md` lists the rows.

Not copied from the package: its proposed specs (replaced by `specs/`), launch sheets, tracker page, reference demos and execution order (the plan carries the same order).

## The 22 tasks

All are roadmap, priority 1, wave 13. Needs, approvals and titles are as proposed.

| ID | Repo | Title | Needs | Approvals | Flag it registers | Screens |
| --- | --- | --- | --- | --- | --- | --- |
| [OS-L85](../../specs/OS-L85.md) | lemma | Register typed actions and safe destinations | OS-F5, OS-F10 | 2 | `actionBar` | empty, find, study, darkfocus |
| [OS-L94](../../specs/OS-L94.md) | lemma | Bring files into the Lemma bar and capture | OS-F5, OS-F10 | 2 | `fileIntake` | route, path, payment, balance |
| [OS-L98](../../specs/OS-L98.md) | lemma | Make Money a rearrangeable workspace | OS-F6, OS-F10 | 1 | `moneyWorkspace` | money, available, edit, add |
| [OS-L101](../../specs/OS-L101.md) | lemma | Version account terms and interest estimates | OS-F6 | 2 | `moneyTerms` | assets, fd, options, terms |
| [OS-L86](../../specs/OS-L86.md) | lemma | Extend the existing Lemma bar with one next action | OS-L85 | 1 | — | empty, find, study, darkfocus, capture, saved |
| [OS-L89](../../specs/OS-L89.md) | lemma | Request a scoped plan from Codex or Claude Code | OS-L85, OS-L71, OS-L72 | 2 | `actionBarAgents` | host, wait, order, plan |
| [A49](../../specs/A49.md) | lemma-android | Route Android shares to the selected draft | A23, OS-L94 | 2 | — | route, path, payment, balance |
| [OS-L95](../../specs/OS-L95.md) | lemma | Start one study path from selected sources | OS-L94 | 1 | — | route, path |
| [OS-L96](../../specs/OS-L96.md) | lemma | Bind a task file to a workflow input | OS-L94, OS-L63, OS-L72 | 2 | — | drive, grant |
| [OS-L97](../../specs/OS-L97.md) | lemma | Review a payment or check a balance | OS-L94, OS-F6, OS-L98 | 2 | `moneyEvidence` | payment, balance |
| [OS-L99](../../specs/OS-L99.md) | lemma | Explain available cash, investments and deposits | OS-L98 | 2 | — | money, available, assets, fd |
| [OS-L100](../../specs/OS-L100.md) | lemma | Connect stock forecasts to personal goals | OS-L98, BUG2145, OS-L76 | 2 | — | stock, habit |
| [OS-L87](../../specs/OS-L87.md) | lemma | Start one focus timer and open the right checkpoint | OS-L86, OS-F10 | 2 | — | study, darkfocus |
| [OS-L88](../../specs/OS-L88.md) | lemma | Capture notes and tasks in place | OS-L86, OS-L94 | 2 | — | capture, saved |
| [OS-L90](../../specs/OS-L90.md) | lemma | Show approved widgets directly in search results | OS-L86, OS-L79, OS-L80 | 2 | — | darkchart, table |
| [OS-L91](../../specs/OS-L91.md) | lemma | Resolve saved routines and launch a reviewed Drive run | OS-L86, OS-L89, OS-L73, OS-L74, OS-L96 | 2 | — | order, plan, run, cart |
| [OS-L92](../../specs/OS-L92.md) | lemma | Connect an available agent session for faster pickup | OS-L89 | 2 | — | host, wait |
| [OS-L102](../../specs/OS-L102.md) | lemma | Expose scoped Money measures to shared widgets | OS-L75, OS-L99, OS-L101 | 2 | — | edit, add |
| [OS-L93](../../specs/OS-L93.md) | lemma | Verify the bar across entry points and failure states | OS-L87, OS-L88, OS-L90, OS-L91, OS-L92 | 1 | — | — |
| [A48](../../specs/A48.md) | lemma-android | Connect the search handoff to the visible Drive session | OS-L91, A42, A43, B56 | 2 | — | run, cart |
| [OS-L103](../../specs/OS-L103.md) | lemma | Offer a few views for a plain-language request | OS-L102, OS-L79, OS-L80, OS-L100, OS-L89, OS-L90 | 2 | `moneyWidgetProposals` | choices, change, options, terms, edit, add |
| [OS-L104](../../specs/OS-L104.md) | lemma | Verify the combined Android and core release | A49, OS-L95, OS-L96, OS-L97, OS-L103, OS-L93, A48 | 2 | — | — |

## Fused builds

On 21 Dec 2026 Mayank asked for dependencies to be fused, so that a builder session of up to 6 hours builds a whole chain at once: "I would suggest fusing dependencies into one build so that everything is built all at once". Eighteen of the twenty core tasks are now built as five bundles, one PR each, along the plan's thin releases. The six wave-12 tasks that had not started are fused the same way (OS-F17 and OS-F18). Each member keeps its row and its spec; the bundle spec gives the order, the fused focused line and the hand-off rules.

| Fused build | Members, in build order | Waits for | 🔒 |
| --- | --- | --- | --- |
| [OS-F12](../../specs/OS-F12.md) · Local action bar: typed actions, file intake, the bar, focus and capture | OS-L85, OS-L94, OS-L86, OS-L87, OS-L88 | nothing: can start now | yes |
| [OS-F13](../../specs/OS-F13.md) · Money home, account terms and explanations | OS-L98, OS-L101, OS-L99 | nothing: can start now | yes |
| [OS-F14](../../specs/OS-F14.md) · Files into Study and Money: a path from sources, a payment and a balance | OS-L95, OS-L97 | OS-L94 (built in OS-F12), OS-L98 (built in OS-F13) | yes |
| [OS-F15](../../specs/OS-F15.md) · Agent plans, workflow inputs and reviewed runs | OS-L89, OS-L92, OS-L96, OS-L91 | OS-L85 (built in OS-F12), OS-L94 (built in OS-F12), OS-L86 (built in OS-F12), OS-L73 (open, lemma #2218), OS-L74 (open, lemma #2216) | yes |
| [OS-F16](../../specs/OS-F16.md) · Scoped views: stock goals, Money measures, widgets in search and views from a request | OS-L100, OS-L102, OS-L90, OS-L103 | OS-L98 (built in OS-F13), OS-L76 (open, lemma #2222), OS-L75 (open, lemma #2215), OS-L99 (built in OS-F13), OS-L101 (built in OS-F13), OS-L86 (built in OS-F12), OS-L79 (built in OS-F17), OS-L80 (built in OS-F17), OS-L89 (built in OS-F15) | yes |
| [OS-F17](../../specs/OS-F17.md) · Shared views, widget proposals and Tutor components | OS-L79, OS-L80, OS-L82, OS-L83 | OS-L78 (open, lemma #2207), OS-L75 (open, lemma #2215), OS-L76 (open, lemma #2222) | yes |
| [OS-F18](../../specs/OS-F18.md) · Goals and habits in Progress, connected to runs and views | OS-L77, OS-L81 | OS-L76 (open, lemma #2222), OS-L80 (built in OS-F17), OS-L73 (open, lemma #2218) | yes |

OS-F12 and OS-F13 have every need done and can start at once. The others can start stacked on open PRs when BOARD.md offers it, and they land in dependency order.

Still single tasks: OS-L93 and OS-L104 (verification, so a different builder checks the work), A49 and A48 (Android), and the wave-12 tasks that already have open PRs (OS-L73 to OS-L76 and OS-L78).

## What Control changed from the proposal

Every spec was rewritten in the house format with a **Flags** line, a **UI** section, a refined **Tests** line, a `Dependencies: none` line and a **Control notes at registration** section that lists its own changes. Scope paths were checked against `integration/lemma` 577d62b1 and `integration/lemma-android` 497db47e; each parses with the foreman's parser with no unreadable token.

| ID | Change from the proposal |
| --- | --- |
| OS-L85 | scope and focused line as proposed |
| OS-L94 | scope adds `src/platform/share.ts`, `src/platform/start.ts`, `src/platform/bridge.ts`, `tests/unit/platform/**` |
| OS-L98 | scope and focused line as proposed |
| OS-L101 | scope adds `tests/mcp/**`; focused line now `tests/unit/money-files/bank-terms.test.ts, tests/e2e/money-files/bank-terms.spec.ts, tests/mcp/sql/os-l101-terms.mjs` |
| OS-L86 | scope drops `tests/unit/flags.test.ts` |
| OS-L89 | scope and focused line as proposed |
| A49 | scope adds `android/app/src/main/java/io/github/mymayankyadav/lemma/LemmaNativePlugin.java`, `android/app/src/main/java/io/github/mymayankyadav/lemma/MainActivity.java`, `tests/android/**`; focused line now `A23SearchInstrumentation, BrowserStateInstrumentation` |
| OS-L95 | scope drops `tests/unit/flags.test.ts` |
| OS-L96 | scope adds `supabase/migrations/*_os_l96_*.sql`, `supabase/tests/os_l96_*.sql`, `supabase/functions/mcp/drive/**`, `supabase/functions/account-delete/**`, `tests/mcp/**`; scope drops `src/features/drive/**`, `tests/unit/flags.test.ts` |
| OS-L97 | scope adds `src/features/money/ReviewQueue.tsx`, `tests/mcp/**`; focused line now `tests/unit/money-files/money-evidence.test.ts, tests/e2e/money-files/money-evidence.spec.ts, tests/mcp/sql/os-l97-observations.mjs` |
| OS-L99 | scope drops `tests/unit/flags.test.ts` |
| OS-L100 | scope adds `src/habits/**`, `tests/mcp/**`; scope drops `src/features/progress/**`, `tests/unit/flags.test.ts`; focused line now `tests/unit/money-files/stock-goal.test.ts, tests/e2e/money-files/stock-goal.spec.ts, tests/mcp/sql/os-l100-usage.mjs` |
| OS-L87 | scope adds `src/features/focus/**`; scope drops `tests/unit/flags.test.ts` |
| OS-L88 | scope adds `tests/unit/v7/search-privacy.test.tsx`; scope drops `tests/unit/flags.test.ts` |
| OS-L90 | scope drops `tests/unit/flags.test.ts` |
| OS-L91 | scope drops `tests/unit/flags.test.ts` |
| OS-L92 | scope drops `tests/unit/flags.test.ts` |
| OS-L102 | scope drops `tests/unit/flags.test.ts` |
| OS-L93 | scope drops `tests/unit/flags.test.ts` |
| A48 | scope adds `app/browser/src/androidTest/java/io/github/mymayankyadav/lemma/browser/CompanionHostInstrumentation.kt` |
| OS-L103 | scope and focused line as proposed |
| OS-L104 | scope drops `tests/unit/flags.test.ts` |

Why, in short:

- `tests/unit/flags.test.ts` stays only with the seven tasks that register a flag, so the other fifteen cannot collide on it.
- A focused selector must be a path core's runner accepts. `supabase/tests/*.sql` is not one; each SQL test is listed by its runner in `tests/mcp/sql/`, and `tests/mcp/**` joins the scope so the runner can be added.
- Paths that do not exist were replaced by the ones that do (`src/features/progress/**`, `src/features/drive/**`), and files a task must touch but the proposal left out were added.
- A49's proposed focused line named tests the Android runner cannot run; see the questions below.

## Flags

| Flag | Registered by | Also needs |
| --- | --- | --- |
| `actionBar` | OS-L85 | `universalSearch` |
| `fileIntake` | OS-L94 | — |
| `moneyWorkspace` | OS-L98 | `money` |
| `moneyTerms` | OS-L101 | `money` |
| `moneyEvidence` | OS-L97 | `money`, `fileIntake` |
| `actionBarAgents` | OS-L89 | `actionBar`, `workflows`, `workflowHosts` |
| `moneyWidgetProposals` | OS-L103 | `moneyWorkspace`, `customViews` |

Each is default off and `true` in `betaDefaults`, one isolated block per task in `src/flags.ts`. The plan names five of them; `moneyTerms` and `moneyEvidence` are Control's names. A flag grants nothing: capability checks, owner locks and current grants still decide.

## Shared files

`src/flags.ts`, the search registry in `src/features/search/**`, `src/features/money/Page.tsx`, `contracts/manifest.json` and `src/contracts/index.ts` are touched by several tasks. Each task adds one isolated block, re-reads the file on the merged base before Ready and never rewrites another task's block. OS-L85 owns the registry, matcher and result types.

## Questions for Mayank

None of these blocks the registration; each has a default that is already in the specs.

1. **Inventory or Stock.** The plan and its captures say Inventory; today's app says Stock. Registered as `Inventory` while `moneyWorkspace` is on, from one constant, so changing it later is a one-line change.
2. **A49's share journey is not in the Android focused chain.** The chain runs BrowserEntry suite steps only. A49 is registered with `A23SearchInstrumentation, BrowserStateInstrumentation` as guards, and proves the share journey with JVM tests, a contract test and a recorded Canary walk. Adding a share suite to the chain needs a `rules:` change in `lemma-android`.
3. **Two flag names are Control's:** `moneyTerms` and `moneyEvidence`.
4. **Copy decisions** are in `UI.md` section 3 (for example `Review in Workflows` for `Review Drive`, `Edit widget` for `Modify widget`, and Lemma written about, not as). Any of them can be overruled in one line there.

## Known gaps

- Upstream work still open: OS-L73 to OS-L80 (workflow runs, habit goals, custom views), A42 and A43. The tasks that need them wait; their specs say what to prepare against.
- `tests/unit/workflows/os-l73-runs.test.tsx` (OS-L91's focused line) arrives with OS-L73. If it lands under another name, OS-L91 asks before using it.
- The captures show sample data and some demo controls. `UI.md` 1.9 lists the strings that must not ship.
