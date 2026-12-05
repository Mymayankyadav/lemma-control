# Lemma build system: new coordination plan

4 December 2026 · Mayank (Owner) · approved for setup

## Summary

Replace the management layer with code: CI enforces the rules and merges, and a foreman script assigns the next work. Dot only launches Codex sessions. Only Control, a Claude Code session Mayank runs, can change rules or the board.

Why: in the last six hours before this plan, at most 5 of 35 work grants pushed any code. Since 2 December, 9 of the 71 roadmap items have merged, all of them foundations.

- **Rules can't drift.** One rulebook lives in a new `lemma-control` repo that only Mayank's account can write. Dot, Codex and chats write to GitHub as a separate crew account, so GitHub itself stops them changing rules, the board or `main`.
- **Nothing to wait for.** Sign-in, acknowledgement, heartbeats, generations, the CEO and the orchestrator go. Opening a task's PR claims it, and only merged PRs count as progress.
- **Chats first, Codex as backup.** Every ready task is offered to chats for 30 minutes. If no chat claims it, Dot launches a Codex builder, within a cap.
- **Review without ping-pong.** Builders self-review with a fresh subagent before Ready. A reviewer that finds small problems fixes them and hands the PR to a fresh reviewer; CI merges on approval.
- **Five things wait for Mayank, nothing else:** phone checks, secrets and signing, turning a feature on, product decisions and spending.

### Decisions

| # | Decision | Recommendation |
| --- | --- | --- |
| 1 | Create a machine GitHub account (the crew account) for Dot, Codex and chats | Yes. While agents write as the Owner, no GitHub setting can give them less power than him |
| 2 | Put the rulebook, board and foreman in a new public repo, `lemma-control` | Yes. Public repos get free CI minutes and rulesets; private details stay in `lemma-private` |
| 3 | Limit owner gates to the five kinds above | Yes |
| 4 | 🔒 tasks merge on two independent Astra reviews instead of the Owner's code review | Yes; the Owner judges behaviour in the phone acceptance runs |
| 5 | Release the hold on OS-L6 (core #1943) | Yes. The migration is additive, and nothing reads the new tables until a flag is on |
| 6 | Chat window of 30 minutes; Codex caps of 4 builders and 3 reviewers at once | Start there; Control changes them on request |
| 7 | Close superseded core PRs #1939 and #1940; triage five stale November PRs | Yes |
| 8 | Give core bugs one of every three builder slots | Owner's call |

## What exists today (4 December 2026)

Four repos are live and the foundations are in, but no Personal OS feature works yet. Of the 71 roadmap items, 9 are merged, all of them plumbing.

| Repo | Visibility | `main` protected? | Roadmap items merged | Open PRs |
| --- | --- | --- | --- | --- |
| `lemma` | Public | Yes: a ruleset requires `fast-gate` and `scope`, and a CI bot merges | OS-L1, OS-L3, OS-L4 (3 of 26) | 11, incl. OS-L6 #1943 and OS-L2 #1966 |
| `lemma-android` | Public | No rulesets | A1, A2, A4, A10 and part of A9 (4 of 15) | 3 drafts: #6 beta build, #7 A5, #8 A15 |
| `lemma-browser` | Public | No rulesets | B2, B5 (2 of 21) | 6 drafts: B1, B3, B4, B6, B7, B11 |
| `lemma-private` | Private | No; rulesets need GitHub Pro (the API returns 403) | None of 9; P1 partly audited | 0 |

**Old coordination.** Seven roles: Owner, a CEO (GPT-6.2 Astra Max), Dot, a delivery orchestrator (GPT-6.2 Sol Max), workers, independent reviewers and a senior debugger. Dot woke every ten minutes, checked board #5 and launched Codex sessions; it could not reach chats the Owner started. A worker signed in within five minutes, waited for the orchestrator's grant, edited a heartbeat every 15 minutes, lost the grant after 30 minutes of silence; each hand-over raised a generation number in a JSON ledger inside board #5. Stops travelled as STOP_REQUESTs through Dot to the CEO. Task status sat in five places: board #5, each repo's `NEXT.md`, `PLAN.md`, the reset crosswalk and the original specs.

**Volume.** Board #1 took 872 comments in 37 hours before it was archived. Board #5 opened at 03:42 IST on 4 December and held 71 comments (362,000 characters) from six hours. Every comment and commit carried the Owner's GitHub name, because every agent wrote as him. Two feature deadlines passed: end of day 3 December IST, then 11:00 IST 4 December.

## What went wrong, and what it teaches

| Symptom | Evidence | Lesson for the new system |
| --- | --- | --- |
| Stopping instead of building | The orchestrator filed 16 STOP_REQUESTs in 37 hours: no merge authority, only the Owner could reopen manager chats, only Dot could dispatch a reviewer | Split authority means nobody can finish. Each decision gets one owner, written into code |
| Evidence counted as progress | At most 5 of 35 grants on board #5 pushed code; the rest ended as read-only audits, reproductions, reconciliations or blocked preflights. 22 core bugs were checked; none was fixed | Only merged PRs count. Reviews are the only non-code work, and each is tied to a PR head |
| Waiting for permission to start | Owner-appointed workers waited up to 37 minutes for a grant; the Owner's own prompt told them to wait at least 10. Four stayed read-only because no implementation grant came | Opening the PR is the claim. There is no acknowledgement step |
| Approvals nobody needed | The queue files carried 25 approval or review gates, e.g. which Maven host one Gradle plugin may use. OS-L6 sat held with green checks | A closed list of owner gates. Everything else is automatic |
| Rules that bend | One reset PR changed 18 files (+555 lines) of rules and coordination code on 4 December; core's `AGENTS.md` changed the same morning. Three of four `main` branches are unprotected, and every agent wrote as the Owner | Rules live where agents cannot write, and the rules that matter are checked by CI |
| Review ping-pong | Browser B6 (#3): 15 commits over 43 hours, six worker generations, still a draft | Self-review before Ready; reviewers fix small findings; a fresh reviewer checks the fix |
| Specs that lost their teeth | Core `NEXT.md` rewrote N311–N332 into lines like "Tests: Cover the acceptance cases above", with no paths; it still lists 35 finished items | One task list; every task keeps its exact Done, Tests and Scope |
| Building the process, not the product | About 1,500 lines of coordination scripts, tests and workflows went into `lemma-private`; most ship disabled | Coordination code stays small, belongs to Control and is judged by merges |

**What worked.** Core's `AGENTS.md` did not change from 8 November to 4 December, and CI enforced it: `scope` and `fast-gate` required, a bot merged on Ready plus an approval of the exact head. Core merged 30 product PRs between 25 November and 4 December, seven in about two hours on 27 November. At the start of November core had tried hourly dynamic dispatch and an adaptive five-slot protocol; on 4 November it reset to CI-enforced guardrails and November's pace followed.

**Some waits are real.** Phone checks, the signing key, 14 days of canary parity and the 30-day cutover window are genuine gates. The new system keeps them off the critical path.

## New architecture: roles and powers

```mermaid
flowchart TB
  Owner["You · Owner<br/>decide, phone checks, paste prompts"] <--> Control["Control · Claude Code<br/>only writer of rules and board"]
  subgraph LC["lemma-control (public repo)"]
    Rules["Rules, board, specs"] -->|reads| Foreman["Foreman · every 5 min"]
    Foreman -->|writes| Prompts["Prompts and digest"]
    Foreman -->|writes| Orders["Orders for Dot"]
  end
  Control -->|only writer| Rules
  Prompts -->|pings you| Owner
  Orders -->|Dot reads| Dot["Dot · launcher"]
  Prompts -->|you paste| Chats["Instant chats<br/>6 Pro + 3 Sol"]
  Orders -->|Dot launches| Codex["Codex sessions<br/>builders + Astra 6.2 Max reviewers"]
  Chats -->|PRs| Repos
  Codex -->|PRs and verdicts| Repos
  subgraph Repos["Product repos: lemma, lemma-android, lemma-browser"]
    PR["PR opened = claim"] --> Ready["ready label: PR checks"] --> Review["Review on exact head"] --> Merge["Auto-merge"]
  end
  Repos -->|PR, CI, merge state| Foreman
```

**Identity enforces the split.** Owner and Control write to GitHub as `Mymayankyadav`. Dot, Codex sessions and chats write as the crew account, which has Write on `lemma`, `lemma-android` and `lemma-browser`, and no write access to `lemma-control` or `lemma-private`.

| Role | Who | Can | Cannot |
| --- | --- | --- | --- |
| Owner | Mayank | Decide; run phone checks; hold secrets; paste prompts into chats; stop anything | — |
| Control | Claude Code sessions Mayank starts, writing as his account | Change rules, board, specs, prompts and Dot's instructions on request; report status and staffing; file orders; run Control-lane tasks with Mayank | Take builder tasks; approve product PRs; act without Mayank |
| Foreman | Script in `lemma-control`, every 5 minutes | Compute every task's state; write board, prompts, orders and digest; release stale claims; escalate | Change rules, specs or code; approve; hold |
| Gate | CI in each product repo | Enforce scope and protected paths; run tests; merge on Ready + approvals + green checks; revert a red `main` | Anything else |
| Dot | ChatGPT agent on the crew account | Launch each open order in Codex exactly as written; comment LAUNCHED | Edit files, labels, PRs or the board; approve; hold; message the Owner |
| Builder | Instant chat (6 Pro lead + 3 Sol subagents) or Codex | Claim one ready task by opening its PR; build all of it; self-review; mark Ready | Split, defer or narrow a task; touch protected paths; approve; merge |
| Reviewer | Codex on GPT-6.2 Astra Max, started by an order | Verdict on the exact head; fix small findings and pass to a fresh reviewer; send for rework | Approve a head containing its own commits; block on style |

**Control-lane tasks.** Work that must touch CI files or private operations runs in Control sessions with Mayank: OS-L2's workflow, OS-L5, OS-L25, OS-L26 and P1–P9.

**What disappears.** CEO, orchestrator, senior debugger seat, sign-ins, grants, generations, heartbeats, STOP_REQUESTs and board #5's ledger. Their useful parts survive as code: claims and dependency checks in the foreman, merge rules in the gate, a debugger order after two failed repairs.

## The protected rulebook

See `lemma-control/RULES.md` (v1.0). Each rule names what enforces it. How a rule changes:

1. Mayank tells Control what to change.
2. Control edits `RULES.md` (plus any product-repo CI file the change needs) as his account, bumps the version and adds one changelog line.
3. Control explains the change in plain words and merges it when he says yes.
4. Prompts link the rulebook on `main`; a PR is judged by the rules in force when it merges.

Each product repo's `AGENTS.md` shrinks to a link to `RULES.md` plus that repo's own facts. Core keeps its CI engine and its migration, Supabase and incident rules.

## Staffing: chats first, Codex as backup

1. When a task's last dependency merges, the foreman marks it ready and adds its prompt to the pinned Prompts issue.
2. Mayank opens a chat and pastes a prompt. The chat opens the task's PR within 10 minutes; that claims it.
3. If no PR exists 30 minutes after the task became ready, the foreman files a Codex builder order. Dot launches it within 10 minutes.
4. Reviews always run on Codex with GPT-6.2 Astra Max and take priority over Codex builders.
5. Caps start at 4 Codex builders and 3 Codex reviewers at once. Above the cap, tasks wait for chats and the digest says how many.
6. "Codex first" drops the window to zero; "chats only" stops Codex builders but keeps reviews.

**How many workers.** The digest states one number: ready tasks plus stalled PRs no order covers. On 4 December: 11 roadmap builder tasks (10 continue open PRs), 22 checked core bugs and 2 Control-lane tasks.

**When Dot slips.** An order not launched within 30 minutes, or launched but silent for 45, is filed once more. A second miss goes to Control, which gives Mayank the same prompt for a chat.

Templates: `lemma-control/templates/`. Dot's instruction: `lemma-control/roles/DOT.md`.

## Task shape: one task, one PR, one session

- **Size.** The original 71 specs stay the unit (~800 changed lines). Control splits only where two different actors are needed: B1/B3 code versus their phone runs, B18 without a chat (B18a) versus with an attached chat (B18b).
- **Spec.** Every task keeps exact Done, Tests, Scope and Not, restored from the original specs.
- **One commit on `main`.** Builders push as often as they like; pushes before Ready run only the one-minute scope check. Squash merge.
- **Normal PRs, not drafts.** REST-only agents cannot un-draft PRs (core banned drafts on 31 October). A `ready` label tells CI to run in full.

Builder protocol: see `lemma-control/roles/BUILDER.md`. If a session ends early, the builder pushes what exists and writes a hand-off list in the PR description; after 90 minutes without a push the foreman orders a continuation on the same PR.

## Self-review, review and merge

```mermaid
flowchart LR
  A[Task ready<br/>chats, then Codex] --> B[Builder opens PR] --> C[Builds it all<br/>3 subagents] --> D[Self-review<br/>fresh subagent] --> E[ready label<br/>PR checks]
  E --> V{Verdict?}
  V -->|approve| M[Auto-merge<br/>one full e2e per PR]
  V -->|fixable| F[Reviewer fixes inside Scope] -->|fresh reviewer| V
  V -->|rework| C
```

| Verdict | When | What happens next |
| --- | --- | --- |
| Approve | No blocking finding on this head | Merges once checks are green; 🔒 tasks wait for a second approval |
| Fixed, re-review | Blocking findings the reviewer can fix inside Scope, roughly under 200 lines | New head; foreman orders a fresh reviewer at once |
| Rework | Wrong approach, or fix too big | Continuation builder on the same PR, findings as its brief |
| Spec question | Spec wrong or self-contradictory | Goes to Control; task pauses |

Blocking findings and limits: see `lemma-control/REVIEW.md`. Three review rounds without approval escalate to Control. Two failed CI repairs of the same check turn the next order into a debugger order.

## CI policy

| When | `lemma` (core) | `lemma-android` | `lemma-browser` |
| --- | --- | --- | --- |
| Push before the `ready` label | `scope`, ~1 min | Gate, ~1 min | Gate, ~1 min |
| `ready` label and any later push | `fast-gate`: typecheck, lint, affected unit and e2e | Gate, build, JVM unit, lint | Gate, JVM unit, lint, APK size budget |
| Once per PR | Full suite on `main` after merge (as today); red reverts | Emulator smoke on the approved head, before merge | Fixture instrumentation on the approved head, before merge |
| Merge to `main` | Supabase deploy of new migrations (as today) | Community build | — |

- Every workflow uses cancel-in-progress.
- A runner or network failure gets one automatic retry; nobody re-runs an unchanged head by hand.
- A flaky test gets an issue and a `quarantine` label from Control within the hour; it never holds merges.
- S0 merge freezes stay for a red `main`, a broken deploy or a security risk.
- Per-task workflows (`b2.yml`, `b5.yml`) fold into one `pr-gate.yml` per repo.

## Cleanup, setup, board, rollout

- Cleanup: `product-repos/CLEANUP.md`
- Setup: `CLAUDE.md` and `owner/OWNER-STEPS.md`
- Board: `lemma-control/board/tasks.yaml`

### Board by wave

| Wave | Core (`lemma`) | Android | Browser | Control lane and Owner |
| --- | --- | --- | --- | --- |
| Done | OS-L1, OS-L3, OS-L4 | A1, A2, A4, A10 | B2, B5 | — |
| 1 · now | OS-L2 (#1966), OS-L6 🔒 (#1943) | A5 🔒 (#7), rest of A9, A15 (#8) | B1 (#7), B3 (#6), B4 (#4), B6 (#3), B7 (#8), B11 🔒 (#5) | OS-L25, P1 |
| 2 | OS-L7, OS-L8, OS-L9, OS-L15 🔒 (D6), OS-L17 🔒 | A3, A7, A13 and A14 (D13) | B8, B9, B10, B12 🔒, B13 🔒, B18a | P2 (key + phone install), P3, P4 |
| 3 | OS-L10, OS-L12 (D8), OS-L16 🔒, OS-L19 🔒, OS-L20, OS-L23 | A6 🔒 | B14 🔒, B16 🔒, B17, B19, B20, B21 | P5, P9, OS-L5 |
| 4 | OS-L11, OS-L13 (D2), OS-L14 | A11 | B15 🔒 | P8 |
| 5 | OS-L18 🔒, OS-L24 | A8 🔒 | — | — |
| 6 | OS-L21 | — | B18b | — |
| Gated | OS-L22 (O4), OS-L26 (30 days after P6) | A12 (D7) | — | P6 (14 days of canary), P7 (not selected) |

Waves only show order: a task starts the moment its own dependencies merge. Bugs lane: 22 checked core bugs (#1747–#1915) and held fix PRs #1857, #1862, one of every three builder slots.

### Rollout

1. Owner confirms decisions.
2. Owner: crew account, connector, `lemma-control` repo; grants Control push access.
3. Control session 1: `lemma-control` contents and the foreman, in shadow mode.
4. Control session 2: product-repo `rules:` PRs and cleanup. Owner adds rulesets and pastes Dot's instruction.
5. Shadow hour; fix any state that disagrees with GitHub.
6. Go live with wave 1: ~6 chats on browser and core continuations; Codex takes Android continuations and every review.
7. After the first 10 merges, review merges/day, review rounds/PR, Codex orders/day and tune window and caps.

Until go-live, the two active grants (OS-L2, B6) may finish their current push; nothing new starts under the old rules.

### Open questions

- Is Dot's "instruction board" a feature inside Dot? If so, Control posts orders there too; GitHub order issues stay the record.
- Does Codex accept `@codex review` on a PR? If yes, the gate could start reviews itself.
- Can ChatGPT's GitHub connector sign in as a second account? If not, agents need another identity route before go-live.
- Is GitHub Pro (Student Pack) active? Not needed, but it would allow rulesets on `lemma-private`.
