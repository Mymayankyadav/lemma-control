# OS-L77 · Ship Goals and habits in Progress

lemma · roadmap · wave 12 · priority 1 · one approval · proposed

**Bundle**  Built in [OS-F15](OS-F15.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L77 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F15's **Stack** section, the Stack section decides.

**Needs**  OS-L76, OS-F10  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Progress and Today · PDF pages 13, 14, 15  
**First action**  Walk Progress

**Done**

1. Replace the hidden destination with a list, builder, period view and evidence drill-down.
2. Support multiple goals, grouped criteria, manual entry, correction, pause, archive and optional Today rows.
3. Explain partial, private and unavailable periods.

**Implementation contract**  Enable the Progress row only with a usable detail screen. Distinguish Within so far, Met, Missed, Unknown, Paused and Hidden. A bounded goal remains provisional until close. Let users see why each leaf was true, false or unknown and return to the source that can correct it.

**Tests**  Create two goals with different calendars. Check no empty hub link, offline edits, accessibility, unit formatting, week navigation and source removal. Run the affected existing suites and record actual results in `docs/current/OS-L77.md`.

**Out of scope**  Extra navigation roots and custom visualization code.

Scope: `src/features/progress-v6/**`, `src/features/habits/**`, `src/app/v12/**`, `src/features/home/**`, `src/features/settings/**`, `tests/unit/**`, `tests/e2e/**`, `docs/current/OS-L77.md`

Dependencies: none

**Owner check after merge**  Create a goal in Progress, correct a day, inspect its explanation and hide it from Today.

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

### 13  Goals live under Progress

The Progress overview gains one row when the feature is enabled. A single list tracks goals across Lemma. A goal can combine several activities.

~~~text
Progress / Goals and habits           New goal / Daily activity
<           This week           >     + Add an activity
 M   T   W   T   F   S   S            + Ask for a custom measure
 3   2   3   3   2   1   -            Window           Daily
Daily activity        2 of 3          Day starts       00:00 IST
Site time             Within          Eligible days    Mon–Sun
Weekly target         Missing         Missing          Unknown
Paused and archived       1           [ ] Today   [ ] Notifications
[ New goal ]                          [ Set conditions ]
~~~



**See the week at a glance**  Previous and next move between periods. Each goal row shows its current state, last update or a missing source. Paused and archived items stay accessible below the list.

**Choose what counts**  Use a built-in measure, manual entry or an agent-generated calculation. Pick daily, weekly or rolling periods, target direction, eligible days, reset time and time zone.

**Control attention**  Today can show a concise selected row. Notifications follow owner preferences and quiet hours. A need for approval opens the existing Inbox. No extra bottom navigation is needed.

*OS-L75  ·  OS-L76  ·  OS-L77*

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

### 15  Count visits and active time

Android app usage can provide app totals. Domain visits need their own opt-in signal inside Lemma Browser.

~~~text
Website activity / Off                Selected sites / On device
Selected sites             2          21 min              4 visits
Subdomains           Exclude          Active minutes   Last 7 days
Idle timeout            60 s          Site 1       14 min   3 visits
[x] Visits                            Site 2        7 min   1 visit
[x] Active time                       View calculation          >
[ ] Share totals                      Delete local totals       >
[ Allow selected measures ]           [ Pause ]      [ Edit sites ]
~~~



**Count an entry once**  Start a visit on a committed top-level entry from outside the selected site or a new user-opened tab. Reloads, in-site navigation, redirects and fragment changes do not add visits.

**Count attended time**  Require a visible, focused tab on an unlocked screen. Stop on blur, lock, tab switch or idle timeout. Union overlaps and split at the goal’s civil boundary. A lost heartbeat leaves a gap.

**Keep the source private**  The device stores totals against a chosen alias. No path, query, title or page text enters the habit stream. Pause, revoke or erase the source. Show missing coverage instead of zero.

*B55  ·  A45  ·  OS-L75*

