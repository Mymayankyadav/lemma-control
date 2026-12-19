# OS-L73 · Show the active run, Inbox decisions and recovery

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Needs**  OS-L72, OS-L71, OS-L64  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Run and Inbox surfaces · PDF pages 6, 8, 12, 17  
**First action**  Wire run states

**Done**

1. Render live state, next eligible wake, device requirements, timeline and outputs.
2. Support Pause, Resume, Stop and signed-decision handoff to the native sheet.
3. Show unresolved effects and proposed repair diffs with revision checks.

**Implementation contract**  Opening a deep link resolves the current run under the signed-in owner. Render the bound resource, revision, stale status and effect summary from trusted state. Review a patch at the exact saved revision. Map the cursor only when the prefix is still valid. A new generation voids prior decisions.

**Tests**  Deep-link a stale decision. Disconnect mid-effect. Verify safe recovery, a visible pending Stop, redacted alerts, no duplicate Inbox action and no web-only approval. Run the affected existing suites and record actual results in `docs/current/OS-L73.md`.

**Out of scope**  Signing a decision in the web layer or promising immediate OS delivery.

Scope: `src/features/workflows/**`, `src/app/v12/**`, `src/features/home/**`, `src/features/life/**`, `src/features/security/**`, `src/data/workflows/**`, `tests/unit/**`, `tests/e2e/**`, `docs/current/OS-L73.md`

Dependencies: none

**Owner check after merge**  Pause mid-run, reopen through Inbox, deny a change and confirm that Stop stays reachable.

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

### 06  Waiting is a visible state

Every run names the step, why it is waiting, the next possible wake and what the owner can do. The agent is idle between decisions.

~~~text
Run 18 / Waiting       Pass 3/12      Run 18 / Paused
Next eligible       9:45 IST          Return to the tab
Activity    Values    Output          Drive lost focus
09:30   Started                       Last result        9:40 IST
09:40   Read complete                 Saved position     Pass 3
        Wait · agent idle             Deadline           11:00 IST
Next    Requires visible tab          Required tab       Drive 02
Limit               11:00 IST         Revalidate before reading
[ Stop ]       [ Pause ]              [ Stop ]       [ Open Drive ]
~~~



**Use the first valid signal**  Wait for a time, value change, page readiness, resource, owner or agent. Save the cursor and release the worker. At a deadline take the exit path, even if a late signal arrives.

**Respect the device**  Leaving visible Watch pauses browser actions. The workspace may finish independent work. Returning rechecks the selected tab, profile, generation and permission.

**Separate Pause and Stop**  Pause preserves a resumable cursor. Stop cancels pending work and fences late replies. Show any already-issued operation with an uncertain outcome for reconciliation.

*OS-L69  ·  OS-L73  ·  A42  ·  A43*

### 08  Repair the smallest step

When a target changes, the failed step, relevant evidence and proposed edit stay together. The owner can also retarget it by hand.

~~~text
Run 18 / Needs attention              Review a change     v2 -> v3
The page changed                      Before     read(previous)
Read tab state             Done       Proposed   wait for ready
Target unavailable       Paused                  read(current)
Next action             Unsent        New permissions       None
Inspect evidence            >         Added time            15 s
Find target myself          >         Preview               Passed
[ Stop ]  [ Ask for repair ]          [ Reject ] [ Review & apply ]
~~~



**Bound the repair**  Retry safe reads within budget. Send only permitted, redacted observations. Page text and file contents are untrusted input. The agent returns a typed patch against the pinned version.

**Show the difference**  Highlight changed steps, access, timing, budgets and resume point. Simulate the patch. The first release asks for approval on every plan change and rechecks effects separately.

**Keep a way out**  Reject leaves the run paused. Approval creates a new revision with an explicit cursor mapping. If mapping is unsafe, start a fresh run. Never replay an uncertain submission.

*OS-L70  ·  OS-L73  ·  A42*

### 12  Carry the output to the next step

Bind structured values, selected text, pages or file versions to a transformation. The output becomes a typed input for the next step.

~~~text
Transform and save                    Review output  / v4 -> v5
Sources                               Checklist.txt
  Selected fields from step 2         [x] Existing item
  Workspace document v4               [ ] First added value
+ Add input                           [ ] Second added value
Operation       Map fields            Author       Main agent
Format          Checklist             Reviewer     Read only
Destination     New version           Writer       Workspace manager
[ Cancel ]  [ Preview ]               [ Reject ]  [ Review write ]
~~~



**Keep the source visible**  Map fields, filter, combine or format into a document. Keep links to source step IDs and versions. Missing inputs pause the operation. The preview displays additions and removals.

**Delegate a bounded part**  The main agent can request a worker for a scoped read or a reviewer for a check. Each gets a separate assignment, deadline and permitted inputs. Results join by assignment ID.

**Write one version**  Use a local destination or the existing Drive workspace grant. Check the expected version and destination again before admission. A concurrent edit opens a new comparison. No silent overwrite.

*OS-L68  ·  OS-L70  ·  OS-L73  ·  A42*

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

