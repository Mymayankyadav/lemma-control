# OS-L78 · Run generated calculation code within a fixed budget

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Needs**  OS-F11  
**Base**  The listed bases were merged at the reviewed snapshot. Recheck main before branching.  
**Design**  Core · Shared expression runtime · PDF pages 16, 20, 21  
**First action**  Test the evaluator

**Done**

1. Specify typed expression source, parsed tree, allowed pure operators and deterministic evaluator.
2. Enforce input, nesting, step and output limits in an isolated worker.
3. Return structured compile and runtime errors with a plain-value fallback.

**Implementation contract**  Accept typed expressions with literal values, alias reads, arithmetic, branching and bounded map, filter, group and fold. Disallow arbitrary property access, mutation and loops. Validate source and parsed representation. Enforce a host watchdog and interrupt the worker on budget exhaustion. Test both success and denial fixtures.

**Tests**  Test unit mismatch, divide by zero, recursion, malformed trees, huge inputs, missing data and timeout. Confirm no ambient auth, DOM, imports, network or I/O primitives. Run the affected existing suites and record actual results in `docs/current/OS-L78.md`.

**Out of scope**  General JavaScript execution, UI rendering or data grants.

Scope: `src/flags.ts`, `src/widgets/**`, `tests/unit/**`, `docs/current/OS-L78.md`

Dependencies: none

## Common implementation requirements

- Each proposed task belongs to the roadmap lane, priority 1, wave 12. One repository and one PR per task. All proposed scope paths are relative to that repository. Control checks current paths and live ID availability before registration. Shared files have a designated integration owner and a final reconciliation on the merged base.
- The title is `<ID> <title>`. The first body line is `Task: <ID>`. Record the authoring agent in the commit trailer, tests and affected suites, self-review evidence and the exact head as required by the current rules. The foreman computes state. A planning label is never a live status.
- An unmet need in another repository is a contract to prepare against. Wait for its merged, integrated revision before claiming Ready. A same-repo open parent can be the stacked base within the current depth setting. With no PR, prepare against its spec. Request the required Control-managed Kit pin for Android separately. No product PR edits a protected path.
- Each task updates its own `docs/current/<ID>.md` with the contract, implementation, verification, flags and residual risks. Run task-specific and affected suites. Exercise owner-visible changes with the feature off, on, denied and revoked, plus day/night, accessible scaling and TalkBack. Never loosen budgets or skip existing checks.
- Proposed flags are `workflows`, `workflowHosts`, `habitGoals`, `customViews` and `tutorWidgets`. Core owners OS-L68, OS-L71, OS-L75, OS-L78 and OS-L82 respectively register them, initially off with betaDefaults on. Each platform capability also needs a positive runtime check. A flag never grants a source, browser target, expense read or external effect.
- No new package dependency is assumed. Prefer existing viewers and platform APIs. Any necessary new dependency, protected file or scope expansion goes back to Control. Migrations are additive only. Check RLS under different users and an expired grant, include deletion, deploy safely and fix forward.
- Default privacy for site measures is local only. Keep no site history in workflow telemetry. Record coarse state, duration, version, error code and counts without page content, domains, personal financial values, file bodies, auth data or coordinates. Stop and revoke stay available if agent services or custom views are disabled.

## Design excerpts for this PR

Only the Done lines and scope above belong to this PR. The surrounding journey describes the integration contract.

### 16  Let an agent build the view

The agent ships calculation code, tests and a visual layout as one versioned package. The user can read the rule and open a working preview.

~~~text
Custom measure                        Review package / v1
Describe the desired result           M  T  W  T  F  –  S
INPUTS         Totals + limit         5 within / 1 over / 1 unknown
CALCULATION    Compare values         if complete then total < limit
VIEW           Trend + table          else unknown
Fixtures       Sample data only       Read scope        Daily totals
Test cases     5 passed               History           7 days
[ Review package ]                    Placement         This goal
                                      [ Edit ] [ Allow & attach ]
~~~



**Describe the question**  Pick measures from a registry and describe the desired result. The model sees field definitions, units and synthetic fixtures by default. It can request a new grant explicitly.

**Review before binding**  The review shows the formula, tests, history range, placement and exact fields. The owner can edit, deny or approve. Granting access to weekly totals cannot expose underlying entries.

**Keep control of updates**  Diff calculation, view and data scope. Pin the last approved digest. Revalidate grants on every render and rollback. A failed upgrade preserves the last usable version.

*OS-L78  ·  OS-L79  ·  OS-L80*

### 20  What the agent actually ships

A package pairs executable calculation source with a declarative layout. The notation below illustrates the proposed language. The host checks each expression and renders approved components.

~~~text
package  daily_comparison @ 1
input    series : DailyTotal[7]
input    limit  : Amount<INR,minor>
calc     days = map(series, d =>
           if d.complete then
             d.total < limit
           else unknown)
output   days : TriState[7]

view     Column(
           Summary(days),
           Bars(series, unit="INR"),
           Table(series, days))
test     [19999, 20000, ?] @ 20000
expect   [true, false, unknown]
grant    owner + measure + 7d + slot
~~~

**Bind the data**  Lemma’s trusted broker uses the current Supabase session and row-level security. It binds an approved alias to the minimum typed projection. Local-only sources resolve on device.

**Compile a pure program**  Type-check units and nullability. Allow arithmetic, filters, grouping, folds and comparisons. Use a closed expression language with no imports, arbitrary scripts, database calls, network or ambient credentials.

**Bound and render**  Proposed ceilings per refresh are 500 rows, 10,000 operations, 50 ms of worker CPU, 64 KiB output and 40 view nodes. Terminate over-budget work. Local controls can recalculate. The host owns every outward action.

The grant covers a package digest, signed-in owner, exact fields, period, purpose, expiry and placement. Raw access tokens, service keys and free-form SQL never enter generated code.

### 21  How a strict daily limit is counted

Use the requested “spend less than ₹200 per day” as a regression test for the general evaluator. The goal uses Money’s signed-in data and stores its threshold as 20,000 paise.

| Case | Calculation or source rule | Expected result |
| --- | --- | --- |
| Calendar | Use the entry’s valueOn civil date for the selected day. Keep the goal’s zone and day boundary with its revision. | Created time and import time do not move an earlier expense into today. |
| Eligible expense | Use the latest version per Entry.id with currency INR, kind expense and status posted. Sum amountMinor once per entry. | A split expense contributes once. Ignore drafts, income, opening balances and transfers. |
| Strict comparison | Compare integer totals 19,999 / 20,000 / 20,001 with the threshold using the < operator. | Met / missed / missed at close. Equality fails. Never round a displayed rupee value to decide. |
| Coverage | A successful complete read with no entries is zero. An unavailable, denied or incomplete source has no authoritative total. | Zero passes at close. An incomplete day stays Unknown. A current open day reads Within so far or At or above limit. |
| Correction | Exclude reversed originals. Never count a linked reversal as another expense. Recompute the affected original day and dependent windows. | Repeated imports stay idempotent. A separately posted credit does not offset gross spend under this policy. |
| Privacy | The broker returns daily totals and coverage only. Apply Money’s lock and amount-hiding rules to all dependent outputs. | A chart, status, streak or notification must not reveal a hidden amount or threshold outcome. |

Proposed default is gross posted expenses. Net spending with refunds would be a separately named rule. Show the definition, source freshness and correction history beside the result.

