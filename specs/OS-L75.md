# OS-L75 · Expose approved measures from signed-in Lemma data

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Needs**  OS-F10, OS-F11, OS-L63  
**Base**  The listed bases were merged at the reviewed snapshot. Recheck main before branching.  
**Design**  Core · Source registry and data broker · PDF pages 13, 15, 20, 21, 25  
**First action**  Freeze measure types

**Done**

1. Define typed measures for Money, study, focus, manual entries, time logs, device and site totals.
2. Add session-bound aggregate reads, unit checks, source freshness, grants and deletion.
3. Leave unsupported sources visibly unavailable.

**Implementation contract**  Expose a measure descriptor with ID, unit, aggregation level, supported windows, required grant, sensitivity, coverage and version. Resolve scope from the current owner. Use existing Money entries with valueOn, amountMinor, kind, status, version and reversesEntryId. Keep raw records inside the trusted projection. Never request a service-role key from the app.

**Tests**  Use two owners and a revoked session. Verify posted expenses once per ID, stale data, true zero, no cross-account cache and hidden amounts in all derived views. Run the affected existing suites and record actual results in `docs/current/OS-L75.md`.

**Out of scope**  Raw SQL from a widget, raw ledger exports and browser collection.

Scope: `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l75_*.sql`, `supabase/tests/os_l75_*.sql`, `supabase/functions/account-delete/**`, `supabase/functions/mcp/**`, `src/flags.ts`, `src/data/habits/**`, `src/data/money/**`, `src/data/progress/**`, `tests/unit/**`, `tests/mcp/**`, `tests/node/**`, `docs/v6/capability-registry/habit_measure_grants.json`, `docs/v6/capability-registry/habit_manual_checkins.json`, `docs/current/OS-L75.md`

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

