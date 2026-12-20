# OS-L79 · Render shared views for goals, runs and Tutor

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F15](OS-F15.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L79 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F15's **Stack** section, the Stack section decides.

**Needs**  OS-L78, OS-L75  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Shared widget renderer · PDF pages 16, 17, 18, 19, 20  
**First action**  Render three hosts

**Done**

1. Validate a versioned layout tree and map it to trusted text, plots, tables, local steppers, sliders and comparisons.
2. Apply themes, masking and accessible fallbacks.
3. Include a fixture preview, source inspector, grant review, remove and rollback.

**Implementation contract**  The host maps approved schema nodes to components using existing tokens. Use labels and units for every series, table equivalents, text alternatives, native reading order, day and night themes, high text scaling and a standard empty state. Permit bounded local controls. Only the host can navigate, inspect a source or insert a confirmed selection into a draft.

**Tests**  Render one package in all three host fixtures. Compare table and chart values, dark mode, 200% text, missing labels, invalid nodes, account switch and revoked access. Run the affected existing suites and record actual results in `docs/current/OS-L79.md`.

**Out of scope**  Widget-owned approvals, HTML, arbitrary links and hidden actions.

Scope: `src/features/widgets/**`, `src/widgets/view/**`, `src/features/settings/**`, `tests/unit/**`, `tests/e2e/**`, `docs/current/OS-L79.md`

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

### 18  Explore inside the reply

Checkpoint Tutor becomes the third place a shared widget can appear. The visual sits directly below the explanation, in the same conversation.

~~~text
Checkpoint Tutor / Derivatives        Same reply / Updated locally
How does the slope change?            Explanation stays in place
y = x² has tangent slope 2x.          No new tutor turn
EXPLORE / TANGENT                     EXPLORE / TANGENT
  Point (1, 1) on y = x²                Point (2, 4) on y = x²
  [ − ]  x = 1  [ + ]                   [ − ]  x = 2  [ + ]
  Slope          2 × 1 = 2              Slope          2 × 2 = 4
View table         Use result         View table         Use result
Citation / Reply actions              What happens at x = 0?
[ Write your answer ]                 [ Write your answer ]
~~~



**Keep the reply complete**  The tutor writes a self-contained answer and can attach a versioned component. Lemma renders it before citations and reply actions. No separate dashboard or special lesson template is needed.

**Let the learner change a value**  Here, moving x from 1 to 2 changes the slope from 2 to 4. The curve, marker, tangent and table use the same local calculation. No new model call or message is needed.

**Reuse the shared controls**  The same package format supports plots, tables, bounded inputs and comparisons. TalkBack announces the selected value and result. View table exposes the underlying values.

*OS-L78  ·  OS-L79  ·  OS-L82  ·  OS-L83*

### 19  The learner decides what to send

Changing a widget changes only the local view. Its selected values can become part of an answer through the normal Tutor composer.

~~~text
Use result / Preview                  Checkpoint Tutor / Text mode
[x] Point (2, 4)                      Original explanation
[x] Slope 4                           Interactive view unavailable
[ ] All sampled values                Text alternative
DRAFT                                 x = 1   y = 1   slope = 2
I tried another point.                x = 2   y = 4   slope = 4
At x = 2, the point is (2, 4)         Selected citations       1
and the slope is 4.                   Copy / Feedback
[ Cancel ]   [ Add to draft ]         [ Write your answer ]
~~~



**Offer an explicit handoff**  Use result previews the text to insert. Confirming appends it to the current draft, preserving equations, ink and attachments. Cancel leaves the draft untouched. Send remains a separate action.

**Preserve the thread**  Reopen the exact approved version. Reset local controls on a new mount. When access is missing or a component fails, keep the authorized explanation, text alternative, citations and regular reply actions.

**Keep progress independent**  Exploring a widget never submits a questionnaire, changes a checkpoint or awards mastery. In a timed exam, keep the existing exam policy and suppress these controls in the first release.

*OS-L80  ·  OS-L82  ·  OS-L83  ·  A47*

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

