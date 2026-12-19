# OS-L71 · Connect scheduled Claude Code and Codex workspaces

lemma · roadmap · wave 12 · priority 1 · 🔒 · two approvals · proposed

**Needs**  OS-L70, OS-F11, OS-L65  
**Base**  Prepare against the parent contracts now. Use an eligible open parent branch in the same repository or main once the parent lands. Confirm actual dependencies before Ready.  
**Design**  Core · Agent tools and bindings · PDF pages 7, 23, 24  
**First action**  Test both hosts

**Done**

1. Ship both host adapters, install instructions, scoped claim/report tools and a connection test.
2. Support scheduled pull, verified wake where available and manual pickup.
3. Surface expiry, backoff, last success and unsupported capabilities.

**Implementation contract**  Define a provider capability probe and a neutral task binding. A scheduled pickup can claim due starts as well as consultations. A start that needs the phone records a pending request. Separate workflow.claim and workflow.report from the existing runs.start, intake.next and runs.finish Inbox operations. Return a durable receipt for a repeated report.

**Tests**  Run both adapter suites against fake hosts. Record a live round trip per enabled mode. Disable unverified modes. Test duplicate delivery, quota, revoked links and forged replies. Run the affected existing suites and record actual results in `docs/current/OS-L71.md`.

**Out of scope**  Universal chat wake, host credentials in plans or a new compute service.

Scope: `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l71_*.sql`, `supabase/tests/os_l71_*.sql`, `supabase/functions/account-delete/**`, `supabase/functions/mcp/**`, `src/flags.ts`, `src/features/settings/**`, `src/workflows/hosts/**`, `docs/current/workflow-hosts/**`, `tests/unit/**`, `tests/mcp/**`, `tests/node/**`, `tests/e2e/**`, `docs/current/OS-L71.md`

Dependencies: none

**Owner check after merge**  Connect each available workspace, run Test connection, revoke it and verify pending requests stay visible.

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

### 07  Call an agent only as needed

Attach a scheduled task in Claude Code or Codex. Choose the inputs and the shape of a valid reply. Keep the run checkpoint in Lemma.

~~~text
Agent step / Ask for a decision       Attach workspace
Choose the next branch                Codex   /   Claude Code
[x] Current and previous values       Existing scheduled task      >
[x] Two observations                  Workspace      From task
[ ] Full tab image                    Pickup         On schedule
Reply        Continue / End           Event wake     Unverified
Workspace    Choose                   Last test      Never
Timeout      10 min, then pause       Fallback       Manual pickup
[ Save agent step ]                   [ Test connection ]
~~~



**Bind the actual workspace**  Select a task exposed by the provider or enter its reference during setup. Confirm the workspace, owner, allowed tools and pickup mode with a one-use test request.

**Use a supported wake path**  A schedule can pull an eligible request. An event hook is enabled only after a supported trigger completes a test. An unavailable connection leaves a manual pickup action.

**Make delay explicit**  Show last pickup and deadline. If the host is busy, offline or over quota, follow the configured timeout. Retrying delivery reuses the request ID.

*OS-L70  ·  OS-L71  ·  OS-L73*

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

### 24  What can continue off screen?

Resume only when the next step’s requirements are satisfied. Show the reason and the earliest eligible time. Android power management and host schedules make precise wake times uncertain.

| Capability | Allowed execution | When unavailable |
| --- | --- | --- |
| Attached workspace | An existing schedule can claim an already queued decision using its approved input snapshot, even while the phone sleeps. | The result waits for the phone or owner. A disconnected phone cannot supply a fresh local observation. |
| Phone browser | Visible Watch uses one selected Drive tab. Pause on takeover, leaving the view, lock or an invalid binding. Personal reads need the native grant. | Reopen and revalidate. Personal read access ends after 15 minutes or Stop. Each edit, upload or submission needs its own decision. |
| Public lookup | Use only an enabled, tested, read-only Lookup adapter, within an approved 15, 30 or 60 minute window and device rules. | An unsupported adapter returns unavailable. Lock or expiry ends eligibility. Never fall back to hidden browser control. |
| Local resources | Decode a granted page or frame while eligible. Build a document from selected outputs, preview the diff and save an approved version. | Local video stays on the device. For cloud handoff use admitted Drive workspace formats and size limits. Reopen a revoked file explicitly. |
| Signals and time | A fresh permitted reading may update a branch. Include age, uncertainty and source. Use a conservative fallback when a safety margin closes. | Missing or stale readings require a new observation or owner choice. Show computed ranges and assumptions. Avoid invented probabilities. |
| Alerts and Stop | Use quiet hours, deduplication and a redacted deep link. Stop locally and invalidate the run on the next sync. | If delivery is denied, retain Inbox evidence. On restart reconcile missed work, check the deadline and discard expired requests. |

Drive workspace files are staged for 15 minutes. The current 20 MB limit covers PDF, text, JPEG, PNG and WebP. Admitted files normally expire after 24 hours. Local tabs and agent workspaces have separate lifetimes.

