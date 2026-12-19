# OS-L69 · Compile plans and simulate runs deterministically

lemma · roadmap · wave 12 · priority 1 · one approval · proposed

**Needs**  OS-L68  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Plan interpreter · PDF pages 5, 6, 8, 11, 22  
**First action**  Replay fixtures

**Done**

1. Compile immutable revisions to a portable instruction list.
2. Provide a pure transition function, fake clock and replay vectors for Android.
3. Simulate branches, waits, loop frames, deadlines, failure edges and cost previews without side effects.

**Implementation contract**  A transition consumes the previous checkpoint, one typed event and an injected clock. It returns the next checkpoint and zero or more intents. Resolve cancellation before deadline, deadline before success and success before retry. Count fixed iterations over [0, count). Keep a required explicit path for missing input.

**Tests**  Replay from every checkpoint. Cover zero trips, exact deadline, unknown predicates, duplicate signals, retry limits and revision mismatch. Run the affected existing suites and record actual results in `docs/current/OS-L69.md`.

**Out of scope**  Phone commands, live approvals and real network access.

Scope: `src/workflows/**`, `tests/unit/**`, `docs/current/OS-L69.md`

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

### 22  The run is a recoverable state machine

Plans are immutable. A run pins one revision, input set and grant set. Each transition checks the current revision, cancellation epoch and time budget before accepting a result.

| State or operation | Persisted decision | Rule on resume |
| --- | --- | --- |
| Start → running | Trigger key, owner, plan revision, Drive task, device lease, typed inputs and absolute deadline. | Deduplicate repeated starts. Resolve aliases and permissions again before the first action. |
| Branch or repeat | Node ID, loop stack, counters, prior values and chosen edge. Each visit consumes the global step allowance. | Exit at the first stop condition. A timeout never silently becomes a successful predicate. |
| Waiting | Reason, eligible signal, next check time, source version, retry count and time limit. Release the worker. | Claim by compare-and-set. Ignore duplicates, stale signals and late results. Coalesce overdue polls to one fresh read. |
| Needs owner | Effect summary, target, tab version, profile, generation and expiry. Reuse the signed native decision flow. | A new binding expires the old decision. Denial follows its declared path or ends the run. |
| Effect pending | Store intent and stable operation key before dispatch. Save an observed receipt after confirmation. | If outcome is uncertain, reconcile or ask. Never automatically repeat an unverified write or submission. |
| Paused or terminal | Pause keeps the cursor. Done, failed, expired and stopped are terminal. Stop increments the epoch and revokes leases. | Local cancellation is immediate. Show pending remote acknowledgement while offline. Preserve already committed facts. |

Proposed starter limits are 100 executed steps, 12 loop passes, 4 agent calls, 2 safe read retries and one repair per failure. Show total limits before launch and require a finite deadline.

