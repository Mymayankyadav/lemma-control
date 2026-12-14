# Lemma Drive v7: plan for the Control board

Source: "Lemma Drive | Product design and parallel execution plan", Revision 7, 14 Dec 2026 (62 pages, with its four attachments). Owner, 14 Dec 2026: "we need to plan new tasks for lemma control task board so that the new proposed features drop asap".

## Summary

Revision 7 asks for three things. First, **Private by default**: `+` opens a signed-out Private tab, each tab has one profile, links and pop-ups follow the tab that opened them, and a switch beside the ✦ star changes one tab. Second, **Drive tasks**: a task thread in the Companion with Main Claude, a Reviewer, a Workspace Manager and workers, temporary task files, and decisions bound to one tab, profile, version, site, field and file version, answered once in chat or the Inbox with Tap once or Screen lock. Third, an **optional Security reviewer** that only sees redacted cases and can never approve. This plan turns that into **11 board tasks with 35 Parts** across the three repositories: 7 tasks (26 Parts) that can go on the board now, and 4 tasks (9 Parts) that wait for two Owner decisions: **D36**, Claude in Private tabs (B51, OS-L66, A39), and **D37**, a signed-in Personal tab inside a Drive (B52). The first thing that reaches the phone is Private by default (**B49 + A37**), which is also Revision 7's "Decision to make first". Drive tasks end to end (**A38**) come second; their long pole is the stalled B48 PR, through A36 and OS-L62. The on-device model (pages 41–45) is deferred, as Revision 7 itself says on page 48: "The first release needs no on-device model." No existing spec was edited; section 10 lists what Control should note in them. Revision 7, page 59, says "Keep current Private and site controls until the revised specification is approved": adding these entries on the Owner's word is that approval.

## 1. What already exists (reused, not rebuilt)

Checked in kit `main` 2be751d, app `main` 998e687 (kit pin aad9ba6) and core `main` 8af7586, plus the open B47 (#93) and B48 (#94) specs. Revision 7's page 10 lists the same.

| Revision 7 asks for | Already in code | Where |
|---|---|---|
| Private tabs isolated, locked, no screenshots | Yes (B29) | kit `PrivateTabsActivity` in `:lemma_private`, Strict runtime, `FLAG_SECURE`, private lock |
| Two profiles | Yes | `ProfileManager.openPersonal/openPrivate`; `BrowserRuntime` contexts `personal` and `private` (one shared private context today) |
| Long-press: Open in new tab, in group, in private tab | Yes (B30) | `MenuRegistry` `link.*` (`link.private-tab`), handlers in `B29TabView` |
| Pop-ups follow their opener | Yes outside a Drive; in a Drive through `GeckoPopupHandoff` | kit core opens a pop-up in its opener's process |
| Move a page Personal → Private | Yes | `PrivateTabTransfer` (one-use Binder), `TabSwitcher.moveToPrivate` |
| Private image save without Personal history | Yes (HTTPS only) | `B29TabView.isDownloadable`, `BrowserDownloads.savePrivate` |
| Video Save options only in Personal (page 9) | Yes, unchanged | `MediaSaveOptions` `privateAllowed = false` |
| Drive tabs signed out and temporary (Revision 7's Private) | Yes | `GeckoDriveBrowser`: private-mode sessions, one `lemma-drive-<uuid>` context per Drive |
| The five decision levels (page 22) | Yes | `StepPermission`: Automatic = `Allow`/`AllowRequest`, Tap once = `Ask`, Screen lock = `Passkey` (D23), Your turn = `YourTurn`, Block = `Block` |
| Orders, payments, sign-in and credentials stay the Owner's | Yes | `ClassifiedAction` hands them over as Your turn |
| Check permission before typing or attaching (page 23) | Yes | permission is checked before every step, typing included |
| Screen-lock signatures | Yes | app `AndroidDriveApproval` (device approval key, `ApprovalSigner`, A18 enrolment) |
| Research in chat, reported back (pages 20–21) | Yes | research runs in the Claude chat (D34, OS-L47) |
| Claude's questions and tab links in the Companion | Yes, finished by B47 | OS-F10 Part M (`ask_owner`, `answer_to`, `say.links`), B47 Parts D–E |
| Signed device statements, signed uploads, timed sweeps | Yes | core `deviceStatementFrame`, `verifyBrowserApproval`, signed source uploads, `pg_cron` sweeps |
| In flight, reused as they are | B47 #93 (v12 browser, ⋮ menu, Drive pill, Companion), B48 #94 + A36 + OS-L62 (full page map, screenshots, wire v3), OS-F11 (the one Inbox), A35 (mini browser host) | board |

What is missing is the new work: `+` opening Private, a profile per tab with opener and version, the switch, Open in Personal tab, Save to this device, per-tab private contexts; every Drive task record, thread, decision, workspace and Security piece; Claude's task tools; the app's native decision path for them.

## 2. Revision 7, page by page

| Pages | Section | Lands in |
|---|---|---|
| 1–3 | Private by default; the switch beside the star | B49 A–B; A37 |
| 4 | Drive group: "4 tabs · 3 Private · 1 Personal", "Preview hidden" | B50 F (Private tabs); B52 (the Personal tab, D37) |
| 5 | Which profile opens the next page | B49 A (rules and `tab_open_examples.json`); B50 E (Drive tabs); OS-L65 C (wire); A37, A38 A (host) |
| 6 | Long-press links, Open in Personal tab | B49 C; A37 A (the Personal browser receives the link) |
| 7 | Pop-ups: "Opened by tab N", "Close and return to tab N" | B49 A (outside a Drive); B50 F (in a Drive) |
| 8 | Save to this device? | B49 D |
| 9 | Video saving | Already built (Personal only); no change |
| 10 | What Lemma supports today | Section 1 above |
| 11 | Follow Claude across tabs; only the selected tab acts | B50 E (tab version, stale stop) and F (activity) |
| 12 | Mentions | B50 B; OS-L64 A |
| 13–14 | Approvals in chat; pending, replaced and cancelled requests | B50 C; OS-L64 B; A38 B |
| 15 | Switching with a request open (Stay or Switch) | B49 B (outside a Drive); B50 E (version and cancel); B52 (in a Drive, D37) |
| 16 | Private files: Keep this file?, Use here | B50 C; OS-L63 B; the live Private chat itself: B51, OS-L66, A39 (D36) |
| 17 | Drive end closes Private tabs, no Undo | B50 F; OS-L64 A |
| 18 | Privacy contract | B49 A (browser memory, contexts); B50 design 6; OS-L64 A (transient); B51, OS-L66, A39 (D36) |
| 19 | Implementation: `tab_profiles_v1`, isolated process | B49 A; B50 E; OS-L65 C (capability report) |
| 20–21 | Research in chat, act through Lemma; routing | Research already built; a task with no browser: OS-L63, B50 A; `report`: OS-L65 A |
| 22–23 | Decision levels; boundaries | Already built; the cards B50 C; native A38 B |
| 24 | Task setup in the Companion | B50 A; OS-L63 |
| 25 | Research report card; read-only Personal access for 15 minutes | B50 A; OS-L65 A; read access B52 with OS-L63 grants (D37) |
| 26, 30–37, 39–40 | Security: optional appointment, redacted case, assessments, protocol v1.0 | OS-L64 C–D; B50 D; A38 C; OS-L65 (`request_security`, `join_security`, `next`, `assess`) |
| 27 | Workers for one job | B50 B; OS-L63 A; OS-L65 A; A38 C |
| 28 | Adding a file is separate from sending it | OS-L63 B; OS-L64 B; A38 B |
| 29 | Clarification and hand-over | B50 B; OS-L64 A; Your turn already built |
| 38 | Security architecture: "Ship the policy checks without an AI dependency" | OS-L64 C (rules-only routes) |
| 41–45 | On-device model, 6 GB phones, training, evaluation | Deferred (section 9) |
| 46 | Contracts and MCP | OS-L63 (records), OS-L64 (events, decisions, Security), OS-L65 (tools) |
| 47 | Browser and storage | B49 A (contexts); OS-L63 B (workspace storage); B50 E |
| 48–55 | Execution plan, upstream work, kickoff, parts, adapters, dependencies | This plan. C1+C2 → OS-L63; C3+C4 → OS-L64; C5 → OS-L65; K1+K2 → B49 (Drive tabs in B50 E); K3+K4 → B50; H1 → A37 and A38 A; H2+H3 → A38. Fixtures: `tab_open_examples` (B49, used by B50, OS-L65, A38), `thread_and_case_examples` (OS-L64; synthetic copy in B50 until then), `task_identity_examples` (OS-L63) |
| 56 | Branch CI on every push | Not planned: a `rules:` change for Control (question 4) |
| 57, 61 | Bundle review, review budget | One PR per task as today; core as one bundle is question 3 |
| 58 | Finding the first failure | Control practice; each spec names tests at its boundaries |
| 59 | Release rehearsal: flags off, betaDefaults, check the phone's capabilities | OS-L65 (`driveTasks` flag, capability report); A38 D (journey and failure checks) |
| 60 | Builder hand-off | Each spec's "How each part is built" and `docs/current/<ID>.md`; evidence file in A38 D |
| 62 | "Decision to make first: Test the profile rules on page 5 and the long-press actions on page 10 in the combined Android build." | B49 + A37 ship first |

## 3. The new tasks

| ID | Repo | What it ships | Needs | 🔒 | Gate | Parts |
|---|---|---|---|---|---|---|
| **B49** | kit | Private by default: profile per tab, the switch, link rows, Save to this device, per-tab private contexts | B47 | no | | 4 |
| **A37** | app | B49 on the phone: links from other apps open Private, Open in Personal tab lands, kit pin | B49, A35 | no | | 2 |
| **OS-L63** | core | Task records, participants and grants, the 24-hour task workspace | none | yes | | 3 |
| **OS-L64** | core | Task thread, one decision for chat and Inbox, Security appointment and redacted cases | OS-F11, OS-L63 | yes | | 4 |
| **B50** | kit | Task thread in the Companion, roles and workers, decision and Security cards, Drive group, tab versions | B48, B49 | yes | | 6 |
| **OS-L65** | core | Claude's `drive_task`, `drive_workspace`, `drive_review`; `tab_open` opener; the phone's capability report; Private steps kept out of storage | OS-L62, OS-L64 | yes | | 3 |
| **A38** | app | Drive tasks on the phone: host, native decisions with screen lock, Inbox, Security, the full journey | A36, A37, B50, OS-L65 | yes | | 4 |
| **B51** | kit | The Companion in Private tabs, live only | B49 | yes | D36 | 3 |
| **OS-L66** | core | Live-only store for what is sent from Private tabs (core refuses `private: true` today) | none | yes | D36 | 2 |
| **A39** | app | The live-only relay | B51, A37, OS-L66 | yes | D36 | 2 |
| **B52** | kit | A Drive tab in the signed-in profile: the Owner's switch only, read access by a 15-minute approval | B50 | yes | D37 | 2 |

Specs are in `lemma-control/specs/<ID>.md`. Every Part owns its files (an "Edits" and a "New files" column per Part); where two Parts meet, the spec names the interface (for example B49's `ProfileSwitchHost` and `ProfileLinkTarget`, B50's `DriveTaskHost`, `DecisionCard.view`, `SecurityCards.view`, OS-L65's `driveWorkspace`/`driveReview`, OS-L66's three SQL function names). Shared design lives in one place: the profile rules in `specs/B49.md`, the task records in `specs/OS-L63.md`, the thread, decisions and Security in `specs/OS-L64.md`.

The Parts:

- **B49** (base `task/B49-private-default`, stacked on B47's branch until #93 merges): A profile rules and the tab view (`B29TabView`, `ManualTabs`, `ProfileManager`, `BrowserRuntime` context id; new `ProfileRules`, `PrivateContexts`, the fixture) · B the switch beside the ✦ star (`BrowserToolbar`, `V12Chrome`; new `ProfileSwitchButton`, `ProfileSwitchSheet`) · C link, image and new-tab rows (`MenuRegistry`, `BrowserMenuSheet`, `PrivateTabsActivity`, sample host; new `ProfileLinkActions`, `PersonalHandoff`, `DestinationBadge`) · D Save to this device (`BrowserDownloads` private branch; new `PrivateSaveSheet`).
- **A37**: A host hand-offs (`BrowserActivity`, `BrowserIntent`, `SharedPersonalTabs`; new `PersonalHandoffReceiver`) · B walk and instrumentation.
- **OS-L63**: A records (migration, contract `contracts/v2/drive-task.schema.json`) · B workspace (bucket `drive-workspace`, staging 15 minutes, admitted 24 hours, cleanup) · C service layer (`supabase/functions/mcp/drive/records.ts`, `workspace.ts`, `refs.ts`).
- **OS-L64**: A events, mentions, questions, reports (Private rows in an `unlogged` table) · B one decision for chat and Inbox (`drive-decision-v1` device-signed; OS-F11 sidecar family `drive_request` with no approve button) · C Security routes and the appointment · D redacted case and assessment (five closed v2 schemas from the protocol's one schema).
- **B50** (base stacked on B48 and B49): A task setup and header · B people and messages · C decision cards · D Security cards · E Drive tab identity and the stale-action stop 🔒 · F Drive group view 🔒.
- **OS-L65**: A `drive_task` and the tool list (flag `driveTasks`, off by default, on in `betaDefaults`) · B `drive_workspace` and `drive_review` · C the opening context, the capability report, Private steps.
- **A38**: A host binding and the capability report · B native decisions and the Inbox 🔒 · C Security and participants 🔒 · D the full journey (`walk/evidence/A38.json`).
- **B51**: A in-memory bridge · B the Companion in Private tabs · C cleanup checks. **OS-L66**: A private uploads and Claude's read · B the store, sweep and contract. **A39**: A live-only relay · B cleanup checks.
- **B52**: A Personal Drive session 🔒 · B the switch and read access 🔒.

Reviews: 🔒 tasks take two reviewer orders. Ungated: B49 and A37 one each, the five others two each (12 approvals). Gated: 8 more.

## 4. First ship and the critical path

**First ship: Private by default on the Canary (B49 + A37).** B49 can start today, stacked on B47's open PR #93 (the foreman, with `stack_depth` 3, shows it as "early"). Its only blocker is B47 itself: when #93 merges, B49 merges after its review, A35 (also waiting for B47) lands, and A37 pins the kit at B49 and goes to the Canary. The Owner then checks: `+` opens a signed-out Private tab, both link overrides, the switch with a half-filled form, a link from another app opens Private, an image saved from a Private page.

**Second ship: Drive tasks end to end (A38).** Critical path:

```
B48 #94 (stalled) → A36 → OS-L62 → OS-L65 → A38
                         OS-L63 → OS-L64 ─┘ (OS-L64 also needs OS-F11)
B47 #93 (stalled) → B49 → B50 (also needs B48) ──────→ A38 (also needs A37)
```

B48 is the single biggest blocker: it gates A36, OS-L62 and B50, so every Drive-task piece on the phone. Unblocking #94 is the most valuable thing Control can do for this programme. Core is off the critical path if OS-L63 starts now and OS-F11 is started now.

## 5. Order of work and parallel chats

```
NOW, no merge needed                                                        chats
  core  OS-L63 A B C       ready on the board                                 3
  core  OS-F11             existing task; OS-L64 needs it                     (existing)
  kit   B49 A B C D        stacked on B47 #93                                 4
  kit   B50 C D            new files only, synthetic thread fixture,          2
                           on B50's base stacked on #94 and #93
                                                                 up to 9 chats today
WHEN B47 #93 MERGES
  app   A35 (existing), then A37 A B                                          2
        → FIRST SHIP: Private by default on the Canary
WHEN OS-L63 HAS A PR AND OS-F11 MERGES (or has a PR: same-repo stacking)
  core  OS-L64 A B C D                                                        4
WHEN B48 #94 MERGES
  kit   B50 A B E F        (C and D already built)                            4
  app   A36 (existing) → core OS-L62 (existing)
WHEN OS-L62 AND OS-L64 MERGE
  core  OS-L65 A B C                                                          3
WHEN A36, A37 AND B50 MERGE
  app   A38 A B C, then D once OS-L65 is deployed                             3 + 1
        → SECOND SHIP: Drive tasks end to end
AFTER D36 = yes (any time)
  core  OS-L66 A B         needs nothing                                      2
  kit   B51 A B C          after B49                                          3
  app   A39 A B            after B51, A37 and OS-L66                          2
AFTER D37 = yes
  kit   B52 A B            after B50, then a kit pin PR                       2
```

Why B50 C and D first: they add new files only (`DecisionCard`, `SecurityCards` and friends) against Control's skeleton, so B47 or B48 changing under them costs nothing. B50 A and B edit B47's Companion files, and E and F edit files B48 changes; starting them before those PRs merge would invite rework. A37, A38 and A39 may build against the open kit PR's head on their base branch and re-pin to the merge commit before their PR opens (Revision 7, page 53: "Use a small test implementation of the host interface. Keep the current kit pin until Control updates it.").

## 6. Questions 1 and 2: decisions for the Owner

**Answered (Mayank, 14 Dec 2026: "Yes to both"):** D36 and D37 are recorded in `DECISIONS.md` with the lines below, and the gates on B51, OS-L66, A39 and B52 are cleared.

Neither blocks the first or second ship. Each gate parks only its own tasks ("Decision D36: unblocks B51, A39, OS-L66" in the owner queue).

**1. D36 · Claude in Private tabs.** Revision 7, page 52: "Resolve the Private Companion decision first. B47 excludes the Companion in Private. PrivateSpec is a proposed decision for the owner and Control." Today B47 hides ✦ in private tabs ("private tabs never get the Companion"), and core refuses any upload marked private. Once B49 makes `+` open Private, ✦ is missing on every new tab until this is answered.
- **Yes, live only** (recommended): the ✦ Companion works in Private tabs. What is sent reaches the connected chat but is never saved in Lemma (no saved chat, alerts, logs, checkpoints or Inbox history) and is gone when the tab closes or locks, on Stop, and after 30 minutes at most. Watch stays unavailable. Builds B51, OS-L66, A39 (7 Parts).
- **No**: keep B47's rule. New tabs open Private without ✦; the person switches to Personal to ask Claude.
- Proposed `DECISIONS.md` line: `| D36 | Claude in Private tabs (Mayank, <date>): the Companion works in Private tabs with a live-only thread; nothing sent from a Private tab is saved in Lemma, and it is deleted when the tab closes or locks, on Stop, or after 30 minutes. Watch stays Personal only. Revises B47's private exclusion. Revision 7 pages 16, 18, 52; tasks B51, OS-L66, A39 |`

**2. D37 · A signed-in Personal tab inside a Drive.** Revision 7, pages 4, 15 and 25, puts one Personal tab in the Drive group with read-only access for 15 minutes. B6/B7-tabs says Claude works in its own isolated tabs, so this needs the Owner's word.
- **Yes, with limits** (recommended if the Owner wants page 25's flow): only the Owner switches a Drive tab to Personal; Claude cannot read it until the Owner allows read-only access with the screen lock (15 minutes or until Stop); uploads, edits and submission need their own decisions; sign-in, declarations and payment stay the Owner's turn. Builds B52 (2 Parts).
- **No**: Drive tabs stay Private. The Owner can still sign in for the visit inside a Private Drive tab (page 21: "The applicant can sign in for this visit or switch to Personal to use an existing login").
- Proposed line: `| D37 | Personal tabs in a Drive (Mayank, <date>): the Owner may switch one Drive tab to the signed-in profile; Claude reads it only after a read-only approval with the screen lock (15 minutes or Stop); every upload, edit and submission keeps its own decision. Amends B6/B7-tabs. Revision 7 pages 4, 15, 25; task B52 |`

## 7. Questions 3 and 4: choices for Control

3. **Core as three PRs or one bundle.** Three PRs (recommended): OS-L63 can merge this week, the decision and Security service gets a focused review, and a failure in one does not hold the others; cost: six approvals. One bundle `OS-F12` = OS-L63 + OS-L64 + OS-L65 (Revision 7, page 61's "three product PRs"): two approvals; it merges only after OS-L62, and a ten-Part PR is more likely to reach the review-round cap. The board entries are written for three PRs; a bundle is one extra entry with `members`.
4. **Branch CI on every part push (page 56).** Later (recommended): nothing in this plan depends on it, and it is a `rules:` change in three repositories. Now: one `rules:` PR per repository before the first parts push.

## 8. Risks

1. **B47 #93 and B48 #94 are stalled.** Every kit and app task builds on them. B49 and B50 C–D start stacked now; everything else waits.
2. **Private by default changes daily browsing.** New tabs and links from other apps open signed out; without D36 the ✦ is missing there. The switch and Open in Personal tab cover it, and A37's Owner check exercises both.
3. **One private context per standalone tab** (B49 A, Revision 7 page 18): two Private tabs no longer share sign-ins or cookies. Intended, but new; B49's fixture tests it, and each context is cleared on the root's last close.
4. **"Never saved" versus the audit.** RULES invariant 7 needs an audit row for every action; Private content must not be kept. Every spec keeps a content-free row (kind, outcome, time, the site's registrable domain). Reviewers should check log lines too.
5. **Unlogged is not memory.** OS-L64 and OS-L66 keep Private items in `unlogged` tables for at most 30 minutes. Such rows stay out of the write-ahead log and replicas, but a logical backup taken during those minutes could include one. If that is not acceptable, each item can be encrypted with a key only the live phone holds (one more Part in each).
6. **Large locked PRs.** B50 (6 Parts) and OS-L64 (4 Parts, security-sensitive) may reach the review-round cap. If B50 stalls in review, Control can split it along its actor boundary (kit UI A–D, Drive runtime E–F).
7. **Kit pin order.** A35 before A37; if kit `main` holds B48 when A37 pins, A36 must land first; then A38 and A39. Control sequences the `rules:` pin PRs.
8. **OS-F11 is ready but not started**, and OS-L64 needs its Inbox sidecar.
9. **Contract paths.** The generator accepts `v1/` and `v2/` until OS-L62 adds `v3/`; OS-L63, OS-L64 and OS-L66 use `v2/`, OS-L65 uses `v3/`. The protocol's single Security schema is split into five closed schemas to fit the generator's rules.
10. **What Claude saw.** After OS-L65, steps on Private tabs from updated phones show no screenshot thumbnail (Revision 7's work packages, K4: "Verify masking and no stored Private screenshot."). Older phones are recorded as today.
11. **Old phones.** A phone without A38 sends no capability report, so it never receives Drive-task commands; the `driveTasks` flag stays off outside Beta testing.

## 9. Deferred, and why

- **On-device or hosted Security model, 6 GB memory budget, training data, training recipe, evaluation, observation-mode rollout** (pages 41–45): "The first release needs no on-device model" (page 48), "Ship the policy checks without an AI dependency" (page 38). The rules-only routes and the separate Security chat ship in OS-L64.
- **Private and Personal tabs in one group outside a Drive**: the two profiles live in two processes; a shared group would need a cross-process registry. Inside a Drive both kinds share the group (B52). Revision 7's own examples of mixed groups are all Drive groups.
- **Watch in Private tabs**: not in Revision 7; Watch keeps refusing private tabs.
- **Private in the mini browser**: D33 stays (no Private, no Drive in the mini window).
- **Branch CI per push** (page 56): question 4.

## 10. Changes to existing specs (not made; for Control)

- **B47 (#93).** Nothing to change before it merges. After B49: Part B's ⋮ list keeps New tab but it opens Private with a Private badge, and the Private tab row becomes New Personal tab (B49 Part C, item 2); Part F's `+` opens Private (B49 Part A, item 4); Part A's row gains the mode button before ✦ (B49 Part B). If D36 is yes, B51 lifts Part A's "In a private tab ✦ is hidden" and Part D's "private tabs never get the Companion"; Control notes that in B47 § Current state when D36 is recorded.
- **B48 (#94).** Nothing to change. B50 Part E adds the opening context (`source_kind`, `opener_ref`, `opener_version`) to the kit's `OpenTab`, adds `tab_ref` and `tab_version` to step bindings with the `stale_tab` refusal, gives each standalone Drive tab its own context in place of one per Drive, and names the tab's profile in each result's `page`. B48's step table and kinds stay as they are (page 54: "Keep the v3 command kind intact").
- **A36.** Nothing to change. A38 Part A adds to `GeckoKitCommands` the opening context, the result's profile and the capability report.
- **OS-L62.** Nothing to change. OS-L65 Part C adds the optional `opening` object to `tab_open` (its own schema) for phones that reported `tab_profiles_v1`, and for Private-tab steps from those phones keeps no screenshot and only the registrable domain in `browser_step_details`.
- **OS-F11.** Nothing to change. OS-L64 Part B registers the `drive_request` family through OS-F11's additive sidecar, with no approve button in the Inbox (it opens the browser's card).
- **A35.** Nothing to change; it lands before A37.
- **DECISIONS.md.** Add D36 and D37 when the Owner answers (section 6). If D37 is yes, note on B6/B7-tabs that a Drive tab may use the signed-in profile under D37's limits.

## 11. Adding the board entries

`/mnt/project-files/drive-v7/board-entries.yaml` holds the 11 entries in the board's format (wave 11, lane roadmap, priority 1, crew claude). Paste the entries below the last entry of `board/tasks.yaml`. Gated entries carry `gate: "D36"` or `gate: "D37"`; when the Owner answers, Control records the decision and removes the gate line (or, on a no, marks them as P7 is marked: `gate: "not-selected"`). Checked offline with the foreman: the file parses, every need exists, there is no cycle, every Scope line parses with nothing unreadable, and with today's open PRs OS-L63 is ready, B49 and B50 start early (stacked), the rest wait, and the gated four are parked.

Owner checks after merge: A37 (Private by default), OS-L65 (Claude creates a task and reports), A38 (the journey), A39 (Private question gone after close), B52 (Personal tab with read approval). B49, B50 and B51 have none of their own: their app task's check covers them.

## 12. Files written

- `/mnt/project-files/drive-v7/PLAN.md` (this file)
- `/mnt/project-files/drive-v7/board-entries.yaml`
- `/home/user/lemma-control/specs/B49.md`, `B50.md`, `B51.md`, `B52.md`
- `/home/user/lemma-control/specs/A37.md`, `A38.md`, `A39.md`
- `/home/user/lemma-control/specs/OS-L63.md`, `OS-L64.md`, `OS-L65.md`, `OS-L66.md`
