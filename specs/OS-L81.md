# OS-L81 · Connect habits, workflow results and optional views

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F15](OS-F15.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L81 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F15's **Stack** section, the Stack section decides.

**Needs**  OS-L77, OS-L80, OS-L73  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Cross-feature integration · PDF pages 14, 17, 25  
**First action**  Test both directions

**Done**

1. Mount a widget on a goal or a workflow output.
2. Register approved run summaries as measures and goal transitions as optional triggers.
3. Deliver once per period and transition.
4. Block feedback cycles and retain the standard list and event log.

**Implementation contract**  Link a goal and a workflow through explicit source and trigger references. Check transitive cycles when saving either definition. Publish a transition once for a live period. Persist the reason for suppressing a replay. Give the view a read-only result projection. Removing it keeps both underlying histories intact.

**Tests**  Run both directions, reject a circular definition, replay a corrected period, remove the widget and disable each flag independently. Verify no duplicate effects. Run the affected existing suites and record actual results in `docs/current/OS-L81.md`.

**Out of scope**  Widgets initiating commands and retrospective external actions on backfill.

Scope: `src/features/progress-v6/**`, `src/features/habits/**`, `src/features/workflows/**`, `src/features/widgets/**`, `src/habits/**`, `src/data/habits/**`, `src/features/home/**`, `tests/unit/**`, `tests/e2e/**`, `docs/current/OS-L81.md`

Dependencies: none

**Owner check after merge**  Attach one view to a goal and one to a run. Remove both and confirm history and controls remain.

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

### 17  Keep the same controls

A visualization can appear in a run, a goal or a Tutor reply. The surrounding screen always belongs to Lemma.

~~~text
Run 18 / Waiting                      Run 18 / Waiting
Activity   Values   Output *          Activity   Values   Output *
Observed values          v2           Results / Default table
   __/--/\__/----/       8 reads      Custom view unavailable
View as table             >           08     09:40             84
How calculated            >           07     09:35             63
Change view               >           06     09:30             69
[ Stop ]       [ Pause ]              Inspect view error        >
                                      [ Stop ]       [ Pause ]
~~~



**Make views optional**  Choose the default table, an approved widget or Ask for a view. The agent can combine text, labeled series, comparisons and tables to fit a result. It cannot replace Stop or an approval.

**Keep the data readable**  Every visual exposes a value table, unit, source, period and freshness. Tap a mark to inspect the same record in the native detail view. Large text can expand rows without clipping.

**Degrade safely**  A rendering failure falls back to approved values. A calculation failure shows Unknown. Revoked or masked data stays hidden in charts, labels, accessibility text and exports.

*OS-L79  ·  OS-L80  ·  OS-L81*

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

