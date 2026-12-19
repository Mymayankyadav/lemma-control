# OS-L72 · Build the general workflow library and editor

lemma · roadmap · wave 12 · priority 1 · one approval · proposed

**Needs**  OS-L69, OS-L70, OS-F10  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Life and Workflows · PDF pages 4, 5, 11, 12  
**First action**  Build the outline

**Done**

1. Add Life → Workflows, search, drafts and an ordered outline.
2. Edit triggers, typed inputs, transforms, conditions, blocks and limits.
3. Support undo, reorder, validation at the source row, dry run and immutable publish.

**Implementation contract**  First creation opens a draft. A plus between rows inserts at that position. Moving a block moves its subtree. Editing a published plan forks a draft. Support manual, calendar, goal and approved event triggers with pause and skip policies. Explain every disabled action and retain interrupted drafts locally by owner.

**Tests**  Create a plan by touch and by keyboard. Restore a draft, reorder past a dependency, fix the error, preview each branch and publish with the flag on and off. Run the affected existing suites and record actual results in `docs/current/OS-L72.md`.

**Out of scope**  Recipe-specific interfaces and execution from the preview.

Scope: `src/features/workflows/**`, `src/app/v12/**`, `src/features/life/**`, `src/data/workflows/**`, `tests/unit/**`, `tests/e2e/**`, `docs/current/OS-L72.md`

Dependencies: none

**Owner check after merge**  Open Workflows from Life and move a nested step with TalkBack. Confirm Back restores the draft.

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

### 04  One editor for every routine

Enter through Life or the current Drive task. Workflows opens on runs needing attention, then saved plans and drafts.

~~~text
Life / Workflows                      New workflow / Draft 03
Search by name                        Steps     Inputs      Limits
IN PROGRESS                           Start on demand
 Review changes        Waiting        Repeat while · max 12
 Collect results       Decide           Observe selected tab
SAVED                                   If reading changed
 Compare readings      Run                Ask agent
 Review changes        Run              Wait for change or 5 min
 New outline           Edit           Save output
 Create from history                  + Add step
[ + New workflow ]                    [ Preview ]  [ Run once ]
~~~



**Start from any source**  Start blank, ask an agent to draft, or select past actions. Each route opens the same ordered outline. The owner can rename, duplicate, archive or run it.

**Read top to bottom**  Indentation marks the body of a loop or branch. Tap any row to edit it. Collapse blocks, drag a row or choose Move up, Move down or Move into. Undo restores bindings.

**See the dependencies**  Inputs lists references, types and grants. Limits holds run-wide budgets. Moving an input below its consumer highlights that row and disables Run until fixed.

*OS-L68  ·  OS-L72  ·  B56*

### 05  Build a loop without code

The step picker describes operations. The same form edits an agent draft and a plan built by hand.

~~~text
Add step                              Repeat
FLOW CONTROL                          Fixed count  /  While true *
 If / otherwise                       Value              Continue
 Repeat                    >          Compare            Is true
 Wait                                 Unknown            Pause and ask
 End this path                        Maximum passes     12
USE A RESOURCE                        Deadline           11:00 IST
 Read or act on a tab                 Interval           5 minutes
 Read, transform or save              On limit           Save and end
 Ask agent / Decide / Notify          [ Cancel ]  [ Save step ]
~~~



**Connect typed values**  Pick a prior output, a user input or a resource. The editor offers comparisons for that type, then shows both paths and an explicit policy for missing data.

**Give every path an end**  Fixed count accepts zero. While tests before each pass. Every loop has a cap, a deadline and an exit target. Nested loops also consume the run-wide budget.

**Preview before running**  Simulate with sample inputs. Show branch choices, maximum passes, reads, captures, agent calls and potential approvals. A preview never acts on a live target.

*OS-L68  ·  OS-L69  ·  OS-L72*

### 11  Choose a start and test the plan

Start manually, on a calendar, on an approved event or on a goal transition. A trigger creates a run. A wait resumes the one already in progress.

~~~text
Start a run                           Preview / Simulation
Trigger          Schedule             Inputs          2 values, 1 tab
Repeat           Weekdays             Branch          Ask agent
Time             09:30 IST            Exit            Pass 3
Latest start     09:45 IST            Output          Proposed file
[x] Skip if already active            Maximum reads   12
[ ] Keep one pending                  Agent turns     4
Other triggers           >            Deadline        11:00 IST
[ Save trigger ]                      [ Edit ]    [ Publish v3 ]
~~~



**Set a missed-start policy**  Choose a zone, allowed days and latest start. Skip missed occurrences or keep one pending. Generate a unique occurrence key and suppress duplicate starts from multiple devices.

**Inspect both paths**  Simulate sample, empty and unavailable data. Show the selected branches, maximum cost, expected requests and where an owner or phone would be needed. Flag an impossible deadline.

**Publish the revision**  Publish stores a plan. Enabling a schedule is a separate choice. Run once uses the saved version with fresh inputs. Pausing a schedule leaves an active run under its own controls.

*OS-L69  ·  OS-L70  ·  OS-L72  ·  A43*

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

