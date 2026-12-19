# OS-L70 · Persist runs, checkpoints and leased work

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Needs**  OS-L68, OS-L64, OS-L67  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Supabase and Drive · PDF pages 6, 8, 12, 22, 23  
**First action**  Prove lease isolation

**Done**

1. Add scoped plans, scheduled occurrences, runs, events, assignments, wake requests and effect receipts.
2. Append events, advance a versioned checkpoint and enqueue work atomically.
3. Enforce RLS, participant grants, claim expiry, Stop epochs and account deletion.

**Implementation contract**  Use a unique occurrence key per plan revision and trigger slot. Use run ID, node ID, loop path and effect ordinal for logical effect identity. Retries get fresh delivery attempts and keep that effect identity. Compare checkpoint version, current owner lease and cancellation epoch in the same transaction. Only one valid lease can advance the cursor.

**Tests**  Race two claims, replay a completion and kill a writer mid-commit. Reject foreign owners, stale epochs, wrong bindings and expired grants in SQL and MCP. Run the affected existing suites and record actual results in `docs/current/OS-L70.md`.

**Out of scope**  Calling an agent or granting direct table access to generated code.

Scope: `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l70_*.sql`, `supabase/tests/os_l70_*.sql`, `supabase/functions/account-delete/**`, `supabase/functions/mcp/**`, `src/data/workflows/**`, `tests/unit/**`, `tests/mcp/**`, `tests/node/**`, `docs/current/OS-L70.md`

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

