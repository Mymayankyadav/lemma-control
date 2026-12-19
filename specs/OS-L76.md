# OS-L76 · Evaluate compound goals and corrected periods

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Needs**  OS-L75, OS-L78  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Habit engine · PDF pages 14, 21, 25  
**First action**  Replay a day

**Done**

1. Store goal revisions, time zone, source versions, periods and streak policy.
2. Evaluate nested all/any, counts, ordered events, rolling windows and custom metrics.
3. Recompute affected periods after edits, pause, backfill or revocation.

**Implementation contract**  Store rule ID, immutable version, effective period, cycle, zone, condition tree, coverage policy and source bindings. Track contributing versions locally. Materialize a period only from consistent input versions. Corrections invalidate later rolling windows. An edit applies to future periods by default. Require explicit confirmation for a backfill.

**Tests**  Freeze time through midnight and a clock change. Test overlap, late reversal, strict thresholds, duplicate events, unknown propagation and replay after edit or deletion. Run the affected existing suites and record actual results in `docs/current/OS-L76.md`.

**Out of scope**  Automatically acting on a goal result or inferring unobserved activity.

Scope: `src/habits/**`, `src/data/habits/**`, `supabase/migrations/*_os_l76_*.sql`, `supabase/tests/os_l76_*.sql`, `supabase/functions/account-delete/**`, `tests/unit/**`, `tests/mcp/**`, `tests/node/**`, `docs/current/OS-L76.md`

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

### 14  Explain every result

A compound goal uses one rule tree. The detail screen shows the outcome of each condition and the evidence that produced it.

~~~text
Conditions / All match                Previous day / Met
  Focused time         >= 45 min      3 of 3 met
  Active site time     < 30 min       Focused time          54 min
  Any of these                        Active site time      21 min
    Completed study    >= 1           Study or check-in        Met
    Manual check-in    Yes            Evidence           4 records
+ Add condition or group              Corrections           1 edit
[ Preview ]    [ Save goal ]          Rule                      v2
                                      [ Review evidence ]
~~~



**Combine activities**  Nest All and Any groups. Support counts, sums, duration, frequency and ordered events within a time window. A single event ID can contribute only once to the same measure.

**Handle incomplete data**  All fails on a known false. Any passes on a known true. If a missing input can still change the answer, show Unknown. An open limit reads Within so far until the period closes.

**Correct the record**  Drill into the contributing source, edit where authorized and recompute affected periods. Show the correction and rule version. Frozen history changes only through explicit backfill or source correction.

*OS-L75  ·  OS-L76  ·  OS-L77*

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

### 25  A goal needs a reproducible answer

Each result identifies the rule revision, time range, input coverage and data versions behind it. A goal may combine app-wide activities without pooling raw histories.

| Decision | Proposed semantics | Acceptance check |
| --- | --- | --- |
| Measure identity | Each authorized source supplies a stable event or aggregate ID, version, unit, period, origin and coverage. A replacement supersedes its earlier version. | Rereading the same input leaves the total unchanged. Unrelated accounts, devices and units never merge by accident. |
| Periods and streaks | Use half-open intervals in the goal zone. Freeze the zone per period. A missed eligible period breaks the streak. Paused days are neutral. An unknown day suspends confirmation. | Test a short or long civil day, a changed zone, midnight, a corrected streak and a paused week. Rolling windows show their exact bounds. |
| Activity sequence | Allow A before B within a duration, a threshold on a count or sum, or grouped boolean rules. Break timestamp ties by stable ID. Match each event once per sequence. | Use approved study, focus, manual and time-log events. If a source exposes only day totals, disable ordered-event operators for it. |
| Web and device | Record per-site aggregates on the device. Exclude Private, Drive, automated and internal activity at collection. Android screen time remains an independent app measure. | An opted-in alias with 4 visits and 1,260 active seconds displays 4 visits and 21 minutes. Do not add browser time to overlapping device time. |
| Goal ↔ workflow | Expose an approved run summary as a measure. An opted-in goal transition may start a bounded workflow. Deduplicate by goal, period, revision and transition. | Reject circular dependencies. Suppress historical action triggers on correction or backfill. Require fresh approval for effects. |
| Erase and revoke | Revoke reads immediately. Purge affected caches and recompute or redact dependent results. Delete stored source totals on erase. | Test sign-out, deletion, inaccessible inputs and masking across tables, accessibility, alerts and generated views. |

Start with local site totals and manual goal input. New data access is always opt-in. The site ledger records no raw browsing trail. Its retention and erase controls must be visible before enabling collection.

