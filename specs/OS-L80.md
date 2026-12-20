# OS-L80 · Let an agent propose, test and revise widgets

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F15](OS-F15.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L80 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F15's **Stack** section, the Stack section decides.

**Needs**  OS-L79, OS-L71, OS-L76  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Authoring and version store · PDF pages 16, 18, 19, 20, 23  
**First action**  Diff two packages

**Done**

1. Add an agent proposal tool for manifest, input schema, calculation source, view tree and fixtures.
2. Compile, test and compare versions.
3. Bind a signed owner grant to the accepted package digest, input scopes and allowed placements.
4. Preserve the last good version.

**Implementation contract**  The proposal consists of a stable widget ID, revision, required host version, manifest, inputs, code, layout, fixture tests and declared output. Bind approval to the entire digest. Never widen a grant on update. Run synthetic tests before asking for an owner decision. Version changes have their own rollback record.

**Tests**  Reject a changed digest, wider input, foreign artifact and failed test. Check revocation, rollback against current grants, old renderer fallback and no sample data leak. Run the affected existing suites and record actual results in `docs/current/OS-L80.md`.

**Out of scope**  Self-publishing agent packages or embedding owner data in the package.

Scope: `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l80_*.sql`, `supabase/tests/os_l80_*.sql`, `supabase/functions/account-delete/**`, `supabase/functions/mcp/**`, `src/features/widgets/**`, `src/data/widgets/**`, `tests/unit/**`, `tests/mcp/**`, `tests/node/**`, `tests/e2e/**`, `docs/current/OS-L80.md`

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

### 23  How the scheduled task picks up work

Use the existing attached workspace for the agent turn. The proposed adapter reads the next eligible request and returns a typed answer. A scheduled task can end between pickups.

~~~text
01  Android checkpoint + outbox
    run / node / attempt / epoch
    dueAt / expiresAt / bindingId

02  Host schedule or verified trigger
    workflow.claim(bindingId)
      → leaseId + requestId
      → approved inputs + reply schema

03  Attached workspace does one turn
    workflow.report(leaseId, requestId,
      revision, epoch, resultRef)

04  Lemma validates and records once
    resume if eligible, else wait
    for the device or owner
~~~

**Codex and Claude Code**  For each, bind an existing task reference and installation to a scoped tool identity. Install a pickup instruction in its workspace. Test authentication, a synthetic claim, typed report, cancellation and expiry.

**Activation is a capability**  Use a supported host trigger only after verification. Authenticate it, expire it and reject replay. A local lifecycle hook alone cannot awaken an arbitrary conversation. Fall back to scheduled pull or manual pickup.

**Separate identities**  Use a workflow lease distinct from the AI Inbox intake lease. Keep signed-in browser state on the phone. Workspace code sees only approved inputs and short-lived references. No agent receives blanket Supabase access.

These tool names are proposals. Host entitlement, cadence, quota and inbound wake support need live tests per installation. The schedule can be late. No cloud service can guarantee that a sleeping phone will act.

