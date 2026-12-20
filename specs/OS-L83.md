# OS-L83 · Render interactive components inside Checkpoint Tutor

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F15](OS-F15.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L83 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F15's **Stack** section, the Stack section decides.

**Needs**  OS-L82, OS-L79, OS-F9  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Tutor conversation and composer · PDF pages 18, 19, 30, 44  
**First action**  Mount inline view

**Done**

1. Render the shared view under a completed answer.
2. Support local controls, a table alternative, reset and an explicit Use result preview.
3. Insert selected text into the current draft only.
4. Keep citations, questions, actions and the keyboard usable.

**Implementation contract**  Mount inside the completed reply article after MathText and before tutor-details. Isolate control gestures from message selection and reply actions. Preserve the native tutor composer and mini-browser layout, next question, answer aids, questionnaire, citations and copy behavior. Use a per-mount state keyed to message ID and digest. Validate scope again on confirmation. Cancel a pending insert when the thread or current draft changes, then offer a refreshed preview. Copy the authorized reply text without unshared control state or package metadata. Use the text fallback on old clients and block protected data after revocation.

**Tests**  Test an inline plot, cross-check table values, preserve draft ink and equations, rotate, reopen offline, delete and sign out. Verify no automatic send, progress change or exam controls. Run the affected existing suites and record actual results in `docs/current/OS-L83.md`.

**Out of scope**  A second renderer, remote evaluation on input changes or automatic grading.

Scope: `src/features/tutor/**`, `src/features/checkpoint/**`, `src/data/tutor/**`, `src/features/widgets/**`, `src/widgets/view/**`, `tests/unit/**`, `tests/e2e/**`, `docs/current/OS-L83.md`

Dependencies: none

**Owner check after merge**  Open a checkpoint, adjust a value, add it to an existing draft, then disable widgets and confirm the reply remains readable.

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

### 30  Checkpoint Tutor · The reply owns the embed

Reuse the shared renderer and version store. Two core tasks add the reply binding and inline controls. A47 includes the Android walkthrough. The current Checkpoint Tutor keeps its conversation layout.

| ID | Title | Repo | Plan | PR | Needs | Reviews | Next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OS-L82 | Attach a versioned widget to a Checkpoint Tutor reply | lemma | Stack | — | OS-L80, OS-F11 | 2 | Extend reply schema |
| OS-L83 | Render interactive components inside Checkpoint Tutor | lemma | Stack | — | OS-L82, OS-L79, OS-F9 | 2 | Mount inline view |

| Integration | Contract |
| --- | --- |
| 01   Validate | The tutor proposes an optional widgetRef with package ID, revision, digest and text alternative. The server binds it to the signed-in owner, checkpoint, thread, turn and finalReply.messageId. A mismatched reference leaves the text intact. |
| 02   Render | Show one approved component after MathText and before tutor-details. Static lesson inputs can come from the reply. Any private source requires a separate grant for this placement. Text pasted into chat cannot authorize or execute code. |
| 03   Interact | Use the shared plot, table, bounded controls and calculation worker. Keep temporary selections local to this reply. Only a confirmed host action can append selected text to an editable draft. Preserve next questions and questionnaires. |
| 04   Remove | On deletion, remove the binding and local state. Recheck access on reopen or sign-out. Hide revoked data and preserve authorized text. Disabling the feature must restore ordinary replies without losing any existing conversation. |

OS-L82 registers tutorWidgets. Both the shared customViews flag and tutorWidgets must be enabled for a component to mount.

### 44  What earns a Canary release?

Record the tested core build, Android build, Kit pin, plan version and provider mode. Each gate needs reproducible evidence. The checks below are release criteria, not reported test results.

| Gate | Demonstrate on a real build | Hold the affected feature if… |
| --- | --- | --- |
| Run continuity | Kill the app before and after an effect. Resume a bounded loop, change the active tab and stop while a late reply arrives. | An action repeats, a revoked grant survives, Stop loses a race or the app acts on another tab. |
| Workspace handoff | Run one claim, report, timeout and cancellation per enabled provider. Try a missing workspace and duplicate delivery. | A host can read outside the request, a second claim commits or the UI offers an unverified wake mode. |
| Habit correctness | Replay a fixed dataset with ₹199.99, ₹200 and ₹200.01, then an edit, missing coverage, overlaps and a day split. | A boundary, streak, correction or privacy state differs from the expected record. |
| Widget isolation | Try an over-budget calculation, an invalid view, a changed grant, sign-out and rollback in all three placements. | Data is exposed, permissions change silently, or the plain experience stops working. |
| Checkpoint Tutor | Open an embedded plot, adjust a parameter, add the result to a draft and reopen the reply with widgets disabled. | The reply breaks, data escapes its scope, the draft is lost, or a control sends or grades an answer. |
| Owner journey | Walk Life and Progress on Canary in day and night themes. Exercise TalkBack, 200% text, offline use, denied alerts and local file revocation. | The owner cannot explain a result, reach Stop, inspect a proposed edit or disable data collection. |

First demo target   ·   Build a plan, wait, resume once and see its output. Build a compound goal from authorized inputs, attach a generated view and remove it without losing evidence.

