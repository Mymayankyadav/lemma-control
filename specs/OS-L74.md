# OS-L74 · Turn selected history into a named routine

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Needs**  OS-L72, OS-L71  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Routine authoring · PDF pages 4, 10, 11  
**First action**  Trim a trace

**Done**

1. Record eligible semantic actions only during an opted-in window.
2. Let the owner trim, replace values with typed inputs and request a proposed plan.
3. Highlight inferred loops, uncertain steps and effects.
4. Simulate, name and save a pinned revision.

**Implementation contract**  Persist the smallest permitted trace of action kinds, relative waits and typed references. Limit a capture to an owner-selected session. Show the proposed substitutions, confidence and source range before conversion. Delete discarded drafts and their derived traces. Run by name resolves a pinned revision and fresh arguments.

**Tests**  Exclude Private, secrets and unrelated events. Test missing evidence, cancelled capture, delete, a changed selector, rerun with new inputs and an unapproved effect. Run the affected existing suites and record actual results in `docs/current/OS-L74.md`.

**Out of scope**  Raw screen recording, silent mining or carrying old approvals forward.

Scope: `src/features/workflows/**`, `src/workflows/routines/**`, `supabase/functions/mcp/**`, `src/data/workflows/**`, `tests/unit/**`, `tests/mcp/**`, `tests/node/**`, `tests/e2e/**`, `docs/current/OS-L74.md`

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

### 10  Save a routine from history

Record selected actions or reuse a permitted run trace. A named routine is a published workflow with a start form.

~~~text
Create from history                   Compare readings
[x] Open resource                     Start             On demand
[x] Wait for content                  Repeat            Suggested
[x] Read value                          Read selected value
[ ] Open another tab                  Write result      Review
[x] Save result                       Inputs            2 required
Source         Ask at start           Review permissions    1 write
Destination    Ask at start           Test with samples        >
[ Discard ]  [ Draft routine ]        [ Edit steps ] [ Save routine ]
~~~



**Capture deliberately**  Opt in before collection. Keep semantic operations and relative waits. Remove secrets and unrelated actions locally. The owner can discard the selection before any agent sees it.

**Convert the selection**  Turn repeated subsequences into proposed loops. Replace changing values with typed inputs. Mark uncertain branches and every write for review in the usual editor.

**Run by name**  Choose Run beside a saved name, fill missing inputs and see the effect summary. A saved destination grants no permanent approval. Check each write against Drive policy.

*OS-L72  ·  OS-L74  ·  B56*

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

