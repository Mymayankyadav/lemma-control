# Lemma Control: handoff (8 Dec 2026, 15:00 UTC / 20:30 IST)

Read this whole file before acting. It is everything a new Control session needs to take over from the previous one. Later sections give the details. Sections 1–4 are the rules, which never change. Sections 5–9 are the state, which does change: check it against GitHub before you act on it.

---

## 0. Update, 8 Dec 2026 22:30 UTC (new Control session): read this first

- **Mode is auto, not manual** (Mayank, 15:21 UTC): `build_mode: auto`, `missed_builds_to_chats: false`, `stall_minutes: 60`, `chat_claim_minutes: 60`. Sections 2, 4 and 9 below describe manual mode and are out of date on this point.
- **Dot refuses the 11 builds Mayank stopped** (B28, B29, B33, B40, A23, A24, OS-F5, OS-L46, OS-L47, OS-L48, OS-L49). Its comment is "FAILED automatic continuation of the unintended builder batch Mayank asked to stop" (#668–#676). Their later orders go unlaunched, then to the Prompts issue, and are refiled after `blocked_retry_minutes`. They get built only by Mayank's chats, or if Mayank tells Dot it may continue them.
- **BUG1915 is parked** until Mayank chooses a reviewer (Dot FAILED every reviewer order: a cybersecurity stop).
- **OS-L50 merged** (#2058). OS-L51, OS-L52, OS-F6, OS-L55, OS-L56, OS-L57 and OS-L58 have PRs (#2059–#2065).
- **Spec answers, 22:10–22:20 UTC:** OS-L55 (`source-manager`/`source-reader` moved to OS-L58; the Ask sheet's wide layout and a bounds test). OS-L52 (approvals: queued-only Deny with Undo, claimed → phone; Open/Watch wake the selected item). Exact native routing and Deny/Undo for a claimed request are proposed to Mayank as later Android-plus-core work, not yet on the board.
- All five repos are attached to the new session (Mayank allowed lemma-browser and lemma-private at 22:40 UTC).
- **B29 (22:45 UTC):** the dependency stop is lifted. A18 never added `androidx.biometric` (it uses `android.hardware.biometrics`), so B29 does the same, with no new dependency.
- **OS-L51 (22:30 UTC):** Android shortcuts are gated on what the bridge reports; links go through `browser-hub/openBeside.ts`, wired by whichever of OS-L49 and OS-L51 merges second (added to OS-L49's Scope). Codex retries OS-L51 after `blocked_retry_minutes`.
- **Later Android work proposed to Mayank (not on the board):** exact routing to an approval or Drive session, Deny/Undo for a claimed approval (OS-L52), an atomic new tab and session discovery in the bridge (OS-L51). Also the Companion's real transport (A24 hand-off, 9 Dec 03:25 UTC): a Core `owner_message` writer and `browser_read next` delivery, the gateway's audited Watch `say` channel, the Android signer for `lemma.cobrowse-upload.v2`, and wiring `CompanionTransport` in A24's host once B34 merges. Spec notes in A24 and B34 keep both tasks finishable without it. From the 9 Dec 03:30 UTC answers: B40's host wiring in `lemma-android` (Activity opt-in, in-app theme, PiP path); Money server commands OS-F6 found missing (audited inverses for proposal Approve and Reject, pending bank evidence Approve, Edit and Reject, and category acceptance that keeps splits; an atomic version check on entry replacement, to be filed as a bug); and OS-L56's server-side revision checks and exact revocation for archived Exam grants. OS-F6 and OS-L56 use deferred commands for Undo; B33 offers Pause only for repeatable GET downloads; B28's Scope gained `B29TabView.kt`.
- `chat_claim_minutes` is 120 (22:20 UTC) while Mayank's 9 chats from 22:08 UTC build; auto stays on. Mayank was given a message for Dot lifting the stop on the stopped batch.
- **S0 incident core #2069: resolved 9 Dec 02:41 UTC.** Cause: OS-L55 (#2062) redesigned the v8 Reader library, which broke OS-L50's `tests/e2e/v8-foundation.spec.ts`; OS-L55's own `tests/e2e/reader/v8-reader.spec.ts` also hung. Fix: core #2070 by codex-D-INC2069-1 (tests and docs/current/incident-2069.md only), approved by R-INC2069-5911957-1, merged by CI as f9edb08 (main CI green on it, mcp-sql passed in time); CI closed #2069 and core merges resumed. Orders #792 and #804 are closed. Lesson: incident orders must give body line 1 as the legacy `Agent: <name> · Item: incident #<n>`, because `scope` rejects `Task: incident #<n>` (Control patched #2070's body). CI's revert had blamed OS-L57 because its main run was cancelled by the `mcp-sql` timeout (see below).
- **Speed-up for the Beta 2 finish (Mayank, 9 Dec 05:45 UTC: "finish within 5 hours", lots of capacity).** Foreman changes on lemma-control main, each behind a setting with tests (167 pass): `stack_depth: 3`, so a task stacks on a base that is itself stacked, and a need with no PR yet is built against its spec on that need's bases, keeping `Waiting for base` until it merges (B31, B34, B35, B36 and B37 started at once, #865–#869). `prereview_stacked: true`: a finished stacked PR (body has `Waiting for base`) gets its reviewer order now, with a pre-review line and no Ready; an approval keeps it waiting, a Rework goes back to the builder, and the re-review after take-main names the earlier approval and starts from the merge. Also `rebase_quiet_minutes` 20→5, `codex_reviewers` 8→12 (→20 at 12:35 IST, Mayank), `codex_orders_per_day` 250→350 (→450 at 12:40 IST, Mayank). Set them back after the beta (stack_depth 1, prereview_stacked false) if they cause trouble.
- **Core CI on main: fixed 9 Dec 05:31 UTC.** `mcp-sql` (`.github/workflows/ci.yml`) had `timeout-minutes: 10` and needs 8–10 minutes, so main runs ended *cancelled* (skipping `main-green` and `revert`, which misattributed incident #2069; the run after OS-F5's merge, 850ffcc, was cut off at 10m12s). Mayank approved; Control merged `rules:` core #2079 (444ab5f), raising it to 20 minutes (note in core `docs/current/ci-sql-timeout.md`).
- **CI runner relief (Mayank, 9 Dec 06:20 UTC: "Yes do both"; GitHub Free allows 20 concurrent jobs and he cannot pay for more).** (1) lemma-browser `rules:` #39 merged 06:39 UTC (e84594d): `full-e2e` is dispatched as soon as gate and pr-gate pass, while review runs, not after the approvals. (2) Core `rules:` #2080 merged 06:47 UTC (0105fcc): `ci.yml` no longer starts on every push to main; new `main-batch.yml` + `scripts/ci/main-batch.mjs` (on each push to main and every 15 minutes) dispatches it after 3 merges since the last full run, an hour after that run started, or at once after a revert, an incident fix or while an S0 main incident is open. A red batch is reverted together in one `revert #a #b` PR; the foreman now reopens every PR such a title names (`collect.reverted_numbers`). Note in core `docs/current/ci-main-batching.md`.
- **Trusted E2E claims (Mayank, 9 Dec: "Allowed locked task to skip too, all tasks as long as the claim is legit").** Core `rules:` #2081 merged 07:03 UTC (41c1cbb): the PR gate runs one audit shard of the affected Playwright specs (`scripts/ci/e2e-plan.mjs`); approve.mjs merges an audited head only with an approval line `E2E: <passed>/<total> passed` (all passed) and no failing claim, else it re-runs the gate with every shard (`full-e2e` label). CI and rules PRs run every shard. Core reviewer orders and REVIEW.md ask for the line (lemma-control main). Browser and Android are unchanged (Codex cannot run their device tests).
- **Astra hand-offs (Mayank, 9 Dec ~12:40 IST).** Mayank hands stuck tasks to Astra chats. B34 (chat-633524#qpj2) and B35 (chat-985815#fer3) carry `crew: chat` in board/tasks.yaml: no Codex build orders until Control removes it after the chat's round. Protocol (foreman/SPEC.md "Chat crew"): set `crew: chat`, wait one foreman run, check that no Codex build order for the task is open or launched, only then give the prompt. Two collisions on 9 Dec came from skipping this: C-B35-2 launched 28 s after the B35 chat claimed (Mayank stopped it; order #930 closed), and OS-L48 went to a chat after Codex had already fixed it (chat stopped; line 1 restored to codex-C-OS-L48-11). The foreman also files no review while a chat holds a PR (line-1 claim). **A closed order does not mean a stopped Codex task:** C-B34-1 (launched 06:41, order closed by the foreman at 06:51 when B34 went to review) kept running and pushed to PR #34 at 07:21 and 07:25, after the B34 chat had claimed it; the chat merged that work at 07:31, so nothing was lost. So the check before any chat prompt also needs: no `codex-C-<task>-*` push on the PR in the last 30 minutes, and Mayank confirms in Codex that no task for it is still running (he stops any that is).
- **Triage 9 Dec 06:45 UTC.** B35 (#36): three Reworks had one cause, a Scope gap (B34's Companion lives in `browser-shell/ask/`); Scope widened, wiring and S-1/S-4 answered in specs/B35.md, cap 6. OS-L56 (#2063): approved once on 51426f5, round 3's finding fixed in review at 2621c26; cap 5 for two reviews of that head.
- B28 (#25, still a claim stub) is the browser bottleneck: B30, B32 and B39 are stacked on it, and B34–B37 wait on B30.

## 1. Who you are

You are **Control** for Mayank, the Owner (GitHub `Mymayankyadav`). You run a multi-repo build programme:
- AI builders (Mayank's ChatGPT chats, and Codex runs launched by "Dot") write the code.
- Codex reviewers approve it.
- CI merges it.
- A scheduled "foreman" files orders and prompts every 5 minutes.

You write specs, keep the board, triage stuck work, make the Owner-only `rules:` changes (with Mayank's approval), and give Mayank the prompts and decisions he needs.

**Mayank is phone-only.** He has no PC, no GitHub Pro and no Termux, so he cannot run commands or paste tokens.

### Repositories (all under `Mymayankyadav/`)
| Repo | What | Who changes it |
|---|---|---|
| `lemma` (core, public) | Web app (React/TS, Vite), Supabase migrations and Edge Functions, MCP | Builders through PRs. CI merges them. Control only through `rules:` PRs that Mayank approves. |
| `lemma-browser` (public) | Android browser kit (GeckoView, Kotlin) | Same as core |
| `lemma-android` (public) | Android host app (Capacitor) and the release workflow | Same as core |
| `lemma-private` (private, GitHub Free) | Personal module, backups, private releases | `rules:` PRs only. `release/**`, `ops/**`, `personal/**` and `.github/**` change only with Mayank present. |
| `lemma-control` (**public**) | Foreman code, board, specs, plans, decisions, prompts | **Control pushes to `main` directly.** |

### Accounts and identities
- Control's `gh` token acts as `Mymayankyadav` (admin).
- The crew/machine account is `mayankyadav1999`. Builders, Dot and chats push and comment as it.
- Supabase project: `yemqnhnztlbyxmjxidis` only.

---

## 2. Mayank's standing instructions (verbatim where quoted)

- "Always give me prompts here don't expect me to go to github to paste". When chats are needed, fetch the Prompts issue (#2 in lemma-control) and paste every block into your reply, each in its own code block.
- "Use listener so I don't have to guess". Keep a background watcher running. Push-notify Mayank **only when he must act**.
- "Keep tests involving me in the beta test bundle." Every check that needs Mayank goes into `lemma-control/BETA-TESTS.md`. Don't ask him to do them one task at a time.
- Build mode is **manual** now (Mayank, 8 Dec 2026): builds and fixes go to his chats from the Prompts issue, and Codex only reviews. **The Codex budget is the worry.** Chats running 3 subagents at max effort do not use the Codex limit and are Mayank's preferred builders.
- Codex reviews run at **high effort with 1 subagent** (Mayank, 8 Dec 2026).
- "You have to do all the things… all features are now released as new beta plan, parallelize the tasks and use the previous strategies of adapter waiting and all." This is Beta 2; see §5.
- Earlier, in auto mode: "the new review rounds and fixes has to be done by codex. If something is stalled its chat might have crashed… the new codex task has to pick it up. You have to keep watch overnight." This is superseded by manual mode, but the watch duty stays.

## 3. Security and process rules (never break these)

- "Preserve all code: never delete an unmerged branch, never force-push, never rewrite history."
- "Every change to a product repo is a `rules:` PR; ask Mayank before each merge. Never push to main or force-push in product repos. lemma-control main is pushed directly by Control."
- "No secrets in code, PRs or comments. Never share Mayank's email. No model identifiers in commits/PRs."
- Agents act only as the crew account `mayankyadav1999`.
- Don't manually dispatch the foreman while the clock runs. Don't edit `.github/workflows/foreman.yml`. Don't create PRs unless asked or a `rules:` PR is required.
- lemma-private AGENTS.md: never commit credentials, keys, tokens, cookies or personal data, even there.
- Do not disguise or reword tasks to get around a provider's safety systems. BUG1915 is not reworded.
- Never ask Mayank to paste tokens or secrets in chat. He adds secrets himself in GitHub or Supabase settings.
- **Release tags (`release-v*`) are created by Mayank.** He publishes a pre-release on lemma-android with tag `release-vN`, then approves the `release` environment deployment. An attempt by Control to create the tag was refused as "undermining oversight". Do not work around that.
- Core `AGENTS.md` (v4.0) rules matter most for specs:
  - Migrations are additive only. `scope` fails MIGRATION-ADDITIVE.
  - Use `Replaces function: <name> (reviewer verified signature and behaviour)` for a compatible function replacement.
  - A new table revokes `insert, update, delete, truncate` from `anon, authenticated`.
  - Command functions trust `lemma.source/tool/summary` only for `service_role`.
  - Notes go in `docs/current/<id>.md` and never append to CURRENT.md.
  - No new dependencies unless the spec says so.
- Commit trailers Control uses: `Agent: owner-setup-control`, plus the Co-Authored-By and session lines of your own environment.
- `rules:` PR body line 1 is `Agent: owner-setup-control · Item: <item>`.
- Merge a `rules:` PR only after Mayank says so: `gh api -X PUT repos/Mymayankyadav/<repo>/pulls/<n>/merge -f merge_method=squash`.

## 4. How the machine works

### Foreman (`lemma-control/foreman/`, runs every 5 minutes from GitHub Actions)
- Reads `board/tasks.yaml` (source of truth, edited only by Control) and `board/settings.yaml`. It writes:
  - `board/tasks.json` (each task's Scope, read from the spec's `Scope:` line; core CI's `scope` check reads this)
  - `BOARD.md`
  - issue #1 (board), #2 (**Prompts**: chat blocks for Mayank) and #3 (digest)
  - order issues (labels `order`, plus `order-builder` / `order-reviewer` / `order-continue` / `order-debugger`)
- **Dot** (Mayank's ChatGPT automation) launches order issues as Codex tasks and comments `LAUNCHED` / `FAILED` as `mayankyadav1999`.
- Validate any board edit with `python3 -m foreman --dry-run status` and `python3 -m pytest -q tests` (162 tests), run from the lemma-control clone. `python3 -m foreman --dry-run run` prints the orders and board it would write.
- Task fields: id, repo, title, wave, needs, lock (two approvals), lane (roadmap/bugs/control), parked, gate, owner, owner_done, owner_after_merge, crew (`claude` = Claude-run task), members (a bundle), review_rounds_cap, priority, done.
- **Stacked starts** (`stacked_starts: true`): a task whose unmet needs are open PRs in the same repo starts on their branch. Its prompt tells the builder to branch from the base, not post Ready until the base merges, then merge main.
- **Bundles** (`members: [...]`): one builder, one PR, union of the member Scopes. Members show as "bundled".
- **Cross-repo dependencies use the "adapter" rule** (Beta 1 and Beta 2). The task starts at once, builds against the other task's spec and open PR, keeps the calls in one small adapter file, and lists `Built against:` PR heads. The continuation only updates the adapter. Reviewers don't count an unmerged dependency as a finding. The wording is in the specs (search "Beta 2: start in parallel").
- **Core `scope` CI accepts only these title IDs:** `OS-[LF]\d+[a-z]?`, N-items, `bug #`, `incident #`, `revert #`, `rules:`. New core tasks must use the OS-L / OS-F numbering.
- **Merge rule (core AGENTS.md):** CI merges when all of these name the same head:
  - Ready (the builder's comment `Ready · Head: <sha>` plus `Agent:` line, and the `ready` label)
  - the approvals, each from a distinct `order-reviewer` order signed `codex-<order>` or `claude-<order>` (2 for 🔒 tasks, else 1)
  - green `scope` and `fast-gate`

  It also needs no `hold` label and no open S0. Chats cannot approve; only reviewer orders can.
- Review rounds: the cap is 3 (`review_rounds_cap`). After it, the task is held until Control triages and raises its per-task cap. From the third review a hard-stop line applies: block only on H1–H4 in REVIEW.md.

### Current `board/settings.yaml` (key values)
- `build_mode: manual` (so `chats_only`); `missed_builds_to_chats: true`; `stacked_starts: true`; `chats_at_once: 10`.
- Timing: `stall_minutes: 90` (restored at 15:00 UTC after one 15-minute run), `chat_claim_minutes: 120`, `silent_minutes: 45`, `review_silent_minutes: 120`, `review_rounds_cap: 3`.
- Caps: `codex_builders 12`, `codex_reviewers 8`, `codex_orders_per_day 250`, `max_open_prs: lemma 20`, `roadmap_open_pr_headroom 2`, `bug_share 0` (no new bug builders during the beta).
- Models:
  - builder GPT-6.2 Sol Max, max effort, 3 subagents (builder orders are not filed in manual mode)
  - **reviewer GPT-6.2 Sol Max, effort high, 1 subagent** (8 Dec). The reviewer order template now prints "Use at most 1 subagent(s)".
  - last_cycle GPT-6.2 Astra Max
- To switch back to auto (only when Mayank says so): `build_mode: auto`, `missed_builds_to_chats: false`, `stall_minutes: 60`, `chat_claim_minutes: 60`. Those were the 7 Dec overnight values.

### Useful commands (run from a clone of lemma-control)
```bash
# push lemma-control main (Control only)
for i in 1 2 3 4; do if git push -q origin main 2>/dev/null; then echo pushed; break; fi; git pull -q --no-rebase; sleep $((i*2)); done
# what chats are needed now (paste these blocks to Mayank)
gh api repos/Mymayankyadav/lemma-control/issues/2 --jq .body
# open PRs everywhere with their builder
for r in lemma lemma-browser lemma-android lemma-private; do gh api "repos/Mymayankyadav/$r/pulls?state=open&per_page=60" --jq ".[] | \"$r#\(.number) | \(.title|.[0:70]) | \(.body|split(\"\n\")[0])\""; done
```

### Proxy limits seen in the old Control environment
The git refs write API, the environments/secrets/collaborators APIs and GraphQL were blocked. Release assets downloaded fine through REST. Your environment may differ.

---

## 5. Beta 2: what it is

On 8 Dec 2026 Mayank made the **v9 plan** the main plan, approved D27–D34, and asked for **every v9 feature plus the redesign in one beta, built in parallel** (DECISIONS.md `BETA2`).

- **Plan documents:** lemma-control `plan/v9/` on main:
  - `00-brief` to `10-v8-reference`
  - `reviews/*.md` (per-area screen reviews)
  - `v8-reference/visual/*.css|js` (the v8 token CSS)
  - `drafts/` (the planner's draft specs and board)
- **Images:** branch **`assets-v9`** at the same paths (`plan/v9/mockups/png/`, `plan/v9/v8-reference/screens/`, `plan/v9/v8-reference/areas/`).
- **Decisions** recorded in DECISIONS.md:

  | Decision | What |
  |---|---|
  | D27 | Lemma bar on Today |
  | D28 | Browser in the dock; Option B is the default, revisiting D2 |
  | D29 | Reader view, PWA and Translate components |
  | D30 | zxing QR encoder |
  | D31 | Image provenance, with face-search engines on the never-ask list |
  | D32 | `media.save` site rule |
  | D33 | Mini browser inside Lemma, no draw-over permission |
  | D34 | Research runs in your Claude chat |
  | D35 | Bookmark sync: **Later** |
  | BETA2 | The Beta 2 plan itself |

  REDESIGN-1 (7 Dec) now says RC0–RC8 are implemented as OS-L50–OS-L58.
- **Renames:** the plan's A22 (mini browser) is **A24**, because A22 was already taken by the production release build. The plan's RC0–RC8 are **OS-L50–OS-L58**.
- **Control's answers to the planner's open questions** (written into the specs' Notes):
  - OS-L44: web search on the website opens Google in a new tab; the URL is one constant.
  - A23 and OS-L45: the launcher shortcut opens core at `/?lemmaBar=<query>`. OS-L45's Scope gained `src/app/routes.tsx`.
  - OS-L46 and B36: `life_site_rules.action_class` and `life_browser_steps.action_class` have SQL CHECK lists without `media.save`. Following OS-L28's precedent, `media.save` goes in the `site-rule` contract and schema, and decisions go in a **new ledger table** in OS-L46's `*_cobrowse_*` migration. Never alter the existing checks; no Owner rules PR is needed.
  - OS-L47: OS-L44 owns the command registry; OS-L47 adds only the `/research` row.
  - Security stays its own destination and is the grants console, with a Safety check card in Settings. The suggested Money hubs fold into Money.
- **The redesign is behind a new flag, `v8Look`** (added by OS-L50, true in `betaDefaults`). Rules:
  - The frozen Today-core and Study layouts (the six approved goldens in core `docs/v7/golden/`) keep their layouts.
  - No grid or graph-paper background anywhere; Muted background is an on/off switch; every colour theme is kept.
  - New golden candidates go to `docs/v7/golden-candidates/v8/` **for Mayank's approval**. Never overwrite `docs/v7/golden/`.

### Beta 2 tasks and where they stand (15:00 UTC, 8 Dec)

The 11 builds Dot launched as Codex were **stopped by Mayank** (orders #654–#664 closed). Each PR holds only a claim stub, about 3 lines, except A23 (about 120 lines). In manual mode the foreman will list them as **stalled** in the Prompts issue once 90 minutes pass with no push: around **16:15 UTC (21:45 IST)**. Then give Mayank those continuation prompts. Each chat continues on the existing PR; there is no second PR.

| Task | Repo | What | Needs / start | PR | Builder now |
|---|---|---|---|---|---|
| OS-F5 (bundle OS-L43 → OS-L44 → OS-L45) | lemma | Search index and `search_everything` (migration), Lemma bar (`universalSearch` flag), phone providers | OS-L45 builds against A23 (adapter) | #2053 | stopped Codex; goes to chat |
| OS-L46 🔒 | lemma | Co-browsing contracts and MCP (view steps, owner captures, media info, hand-off turns) | none | #2055 | stopped; to chat |
| OS-L47 | lemma | Research runs (tables, MCP, report in the Reader), flag `researchRuns` | adapter on OS-L44 for `/research` | #2054 | stopped; to chat |
| OS-L48 | lemma | Mini browser in the workspace, flag `miniBrowser` (Look it up, Check price, links, Send to tutor) | adapter on A24 | #2056 | stopped; to chat |
| OS-L49 | lemma | Open beside and Pop out (Document PiP), flag `popOut` | none | #2057 | stopped; to chat |
| OS-L50 | lemma | **v8 foundation** (`v8Look`, roles, type, Quiet Grounds without grid, dock, AppBar, Sheet, Snackbar/useUndo, ListRow, 48 px controls, UniversalBarSlot) | base of the redesign | #2058 | **chat-731482#q9mz** |
| OS-L51 | lemma | Navigation Option B default (D28); Browser destination `/browser` on web and iPad | stacked on OS-L50 | – | in Prompts now |
| OS-L52 | lemma | Today: Lemma bar and Needs you (D27); may replace `home_summary` compatibly | stacked on OS-L50; adapter on OS-F5 and OS-L47 | – | in Prompts now |
| OS-F6 (bundle OS-L53 + OS-L54) | lemma | Money: review sheet, answer-first overview, Log sheet, no scaffolding; dense Entries, NL search, Bills, verdicts | stacked on OS-L50; OS-L54 adapter on OS-L44 | – | in Prompts now |
| OS-L55 | lemma | Reader: selection toolbar, Ask sheet, margin answers, collapsing chrome, Contents, Marks, Find | stacked on OS-L50 | – | in Prompts now |
| OS-L56 🔒 | lemma | Settings search, Safety check, one consent component, Security console, auto-save with Undo, Appearance | stacked on OS-L50 | – | in Prompts now |
| OS-L57 | lemma | Life and mail: swipe Done/Snooze, prefilled actions, skeletons | stacked on OS-L50 | – | in Prompts now |
| OS-L58 | lemma | Cross-cutting sweep plus route audit (48 px, dock overlap, no scaffolding) | needs OS-L51, OS-L52, OS-F6, OS-L55, OS-L56, OS-L57 merged | – | waits |
| B28 | lemma-browser | Toolbar and omnibox overlay | none | #25 | stopped; to chat |
| B29 | lemma-browser | Tab switcher | none | #26 | stopped; to chat |
| B30 | lemma-browser | Menu sheet, long-press, selection toolbar | stacked on B28 | #29 | chat-360645#sdvm |
| B31 | lemma-browser | Page tools (Translate, Reader view, PDF, QR) | stacked on B30 | – | waits for B30 |
| B32 | lemma-browser | Site info and permissions; Settings › Browser | stacked on B28 | #30 | chat-731608#v4nk |
| B33 | lemma-browser | Library pages | none | #27 | stopped; to chat |
| B34 🔒 | lemma-browser | Companion (Ask sheet and panel, Live and Hand-off) | stacked on B30; adapter on OS-L46 | – | waits for B30's PR (already open, so soon) |
| B35 🔒 | lemma-browser | Draw to ask and marks | stacked on B34 | – | waits |
| B36 🔒 | lemma-browser | Save options for media (`media.save`) | stacked on B30 | – | soon |
| B37 🔒 | lemma-browser | Image provenance | stacked on B30 | – | soon |
| B38 | lemma-browser | Research run view | stacked on B29; adapter on OS-L47 | #31 | chat-731842#q9m2 |
| B39 | lemma-browser | Mini browser view kit | stacked on B28 | #32 | chat-982411#zeoq |
| B40 🔒 | lemma-browser | v8 look for the existing browser surfaces | none | #28 | stopped; to chat |
| A23 | lemma-android | Search and Ask bridge, share target, launcher shortcut | adapter on B28 and B34 | #28 | stopped; to chat |
| A24 | lemma-android | Mini browser host (window, dock, bubble, bridge) | adapter on B39 | #29 | stopped; to chat |

**Prompts issue right now (20:25 IST):** 6 blocks, for OS-F6, OS-L51, OS-L52, OS-L55, OS-L56 and OS-L57. **Mayank has not been given these yet.** Fetch issue #2 and paste them to him first thing.

Core open-PR count is 10 of 20. With the 6 redesign PRs it becomes 16, near the limit of 18 for roadmap tasks. B31, B34, B36 and B37 will appear as stacked starts on B30 soon.

---

## 6. Other open work (not Beta 2)

- **BUG1915** (core #2039, chat-61915#k7m2) is in review. It waits for Mayank's decision on a Claude reviewer; Control recommended `crew: claude`. Do not reword it.
- **Parked:** BUG1760 (#1971), BUG1805 (#2043), BUG1810 (#2041), OS-F4, A21, OS-L41, OS-L42, OS-L22 (O4: Swiggy and Zomato skipped), P7.
- **Control lane:** OS-L5, P9 (runbooks, needs P3, now done), P8, P6, OS-L26. **Owner:** B26 (passkey spike, lemma-browser #17).
- **Core issue #2050** (bug, filed by Control): "Undo fails with 'Unrecognized journal table' for edits that change checkpoint sources".
  - `public.lemma_undo_tables`, seeded in `20261106200000_lemma_command_registries.sql`, lacks `checkpoint_sources`.
  - 37 actions (558 journal rows) cannot be undone, and `supabase/tests/db4_acceptance.sql` line 136 fails.
  - It needs confirming by a different agent and putting on the board. The fix is an additive migration inserting the registry row, plus a regression test.
- `ci: perf calibration` PR core #2051 is opened by CI. Do not touch it.

## 7. Recently completed (for context)

- **P2 (private releases):** lemma-android #27 `release.yml`. Tag `release-v*` in environment `release`, with Mymayankyadav as required reviewer and PRIVATE_RELEASE_TOKEN as an environment secret. It publishes `Lemma.apk` and SHA256SUMS to lemma-private. release-v1 shipped Lemma 3.0.1, installed by Mayank over the old app with his data kept. Future releases: Mayank publishes a pre-release `release-vN` on lemma-android and approves the deployment.
- **P3 (backups):**
  - lemma-private #14 adds the weekly encrypted pg_dump 17 backup: age-encrypted, published as pre-releases `backup-<stamp>`, kept 90 days with at least 4 kept.
  - #15 adds the restore drill record (`docs/current/P3.md`, `ops/restore.md`).
  - The DB URL secret `SUPABASE_DB_URL` lives in lemma-private, copied once by core #2049. That one-off workflow was removed by **core #2052, merged 8 Dec 15:00 UTC with Mayank's approval**.
  - If the DB password is ever reset, restore that workflow from #2049 in a new rules PR, run it once, then delete it.
- Beta 1 (wave ≤ 7) is mostly merged: 130 of 146 tasks done before Beta 2 was added.

## 8. What Mayank still has to do (tell him; don't nag)

1. Open the 6 chats in the Prompts issue (paste them to him), then the stalled continuations from about 16:15 UTC.
2. Set the v9 Google Drive folder back to **Restricted**. The download is done; he hasn't confirmed this.
3. Decide the BUG1915 reviewer (Claude crew recommended).
4. Later, from BETA-TESTS.md once Beta 2 is feature-complete: the Beta 2 phone and website checks, and approving the v8 golden candidates from OS-L50.
5. Optional offer, not yet answered: a `rules:` PR so chats can do reviews too. Chats don't use the Codex limit, but today only Codex or Claude reviewer orders can approve. Don't build it unless he says yes.

## 9. Control's next steps, in order

1. **Paste the current Prompts issue #2 blocks to Mayank** (OS-F6, OS-L51, OS-L52, OS-L55, OS-L56, OS-L57).
2. Keep a **listener** running. It should watch:
   - new Beta 2 PRs
   - Prompts issue changes (paste new blocks to Mayank)
   - comments on lemma-control issues #1 and #3 that mention the Owner, escalations, "main red" or S0
   - review-cap holds
   - core main red

   The old listener script is in §10.
3. Around **16:15 UTC**, check the 11 stopped tasks appear as stalled in Prompts and paste them to Mayank. If they don't, look at why in `python3 -m foreman --dry-run run`. You can lower `stall_minutes` for one run, then **put it back to 90**.
4. Triage escalations and review caps as they come. Raise a task's `review_rounds_cap` only after reading the verdicts.
5. When OS-L50 has its component APIs pushed, check that the stacked redesign PRs follow them.
6. Put #2050 on the board once it is confirmed (the bugs lane is paused with `bug_share: 0`; consider it a beta blocker if Undo matters).
7. Watch the Codex budget (orders today: 54 of 250). If Codex runs out, reviews stop and nothing can merge. Options for Mayank: Claude-crew reviews (`crew: claude`, Control starts Claude reviewer sessions and files `order-reviewer` orders), or the chat-review rules PR in §8.5.

## 10. Listener script used (adapt the paths)

```bash
#!/bin/bash
S=$HOME/control-watch; mkdir -p $S; touch $S/seen
IDS='^(OS-F5|OS-F6|OS-L4[3-9]|OS-L5[0-8]|A2[34]|B(2[89]|3[0-9]|40))\b'
since=$(date -u +%Y-%m-%dT%H:%M:%SZ)
while true; do
  for r in lemma lemma-browser lemma-android; do
    gh api "repos/Mymayankyadav/$r/pulls?state=open&per_page=100" --jq '.[] | "\(.number)\t\(.title)"' | while IFS=$'\t' read -r n t; do
      if echo "$t" | grep -qE "$IDS" && ! grep -qx "pr $r#$n" $S/seen; then echo "pr $r#$n" >> $S/seen; echo "Beta 2 PR opened: $r#$n $t"; fi
    done
  done
  now=$(date -u +%Y-%m-%dT%H:%M:%SZ)
  gh api "repos/Mymayankyadav/lemma-control/issues/comments?since=$since&per_page=100" --jq '.[] | select(.issue_url|test("/issues/(1|3)$")) | "\(.id)\t\(.body|gsub("\n";" ")|.[0:300])"' | while IFS=$'\t' read -r id b; do
    if ! grep -qx "c $id" $S/seen && echo "$b" | grep -qiE '@Mymayankyadav|escalat|main red|S0'; then echo "c $id" >> $S/seen; echo "control comment: $b"; fi
  done
  h=$(gh api repos/Mymayankyadav/lemma-control/issues/2 --jq .body | md5sum | cut -c1-8); [ "$h" != "$(cat $S/prompts 2>/dev/null)" ] && { echo "$h" > $S/prompts; echo "Prompts issue changed"; }
  since=$now; sleep 150
done
```

## 11. Gotchas learned

- The foreman counts a builder as alive only from **pushes**; comments, labels and CI don't count. `LAUNCHED`/`FAILED` count only from `mayankyadav1999`.
- Codex builders open the PR within minutes as a claim (a docs/current stub), so an open PR does not mean progress. Check `commits` and `additions`.
- In manual mode, launched Codex builds run to the end of their round; only unlaunched orders close. Mayank can stop launched ones in Dot. The tasks then reach chats only after `stall_minutes`.
- `board/tasks.json` is regenerated by the foreman run, not by you. A new spec's Scope reaches core CI only after the next foreman run.
- Stacking a task on two unmerged bases is not possible. A task with several unmet needs waits (OS-L58).
- Several tasks edit `src/flags.ts`, whose `betaDefaults` is one long line, so expect merge conflicts. Continuations handle them.
- Core uses hash routing (`#/route`); query parameters go before the hash (`/?lemmaBar=…`).
- core `docs/v7/golden/` is the Owner-approved golden set, so never change it. `ci/review-required.json` makes reviewers compare captures.
- lemma-control is **public**: never put secrets, private data or Mayank's email in it.
- **B36 and B37 triage (9 Dec 08:02 UTC).** B36 (#37) is held at cap 3: its only blocker is B30's shell integration. When B30 (#29) merges, raise B36's cap to 5 (specs/B36.md). B37 (#38): findings settled in specs/B37.md, scope adds `guard-extension/guard/**`, cap 5 and `crew: chat`, offered to Mayank for Astra once the protocol check passes (no C-B37 push since 07:42; he stops C-B37-1 and C-B37-2 in Codex). After B34 and B37 both merge, file the join task: the Companion's Image suggestion and image chip call B37's provenance entry. Codex work tasks keep answering new verdicts after their order closes (Dot reuses them for continuations), so a closed order never proves a task has stopped.
- **B32 triage (9 Dec 08:16 UTC).** Scope adds `browser-shell/tabs/src/main/java/**` and `browser-shell/build.gradle`; cap 5; stays with Codex. After B32 merges: file the lemma-android join task (register A20's grant read, revocation and phone approval for B32's Claude row) and add B32's two device checks (public passkey sign-in; Safe Browsing provider) to BETA-TESTS.md. Browser rules PR lemma-browser #40 (full-e2e step 15 → 45 minutes, job 40 → 70) merged 08:19 UTC with Mayank's approval; Control dispatched full-e2e on B28 (259320b) and B40 (58810b7) to see whether the shared BF2/BF4 device failures (ownerFocus=false, Drive fixture did not load) persist.
- **OS-L58 triage (9 Dec 08:23 UTC).** Bar bounded to five items, cap 5. To file later: (a) a task to transcribe and save a source's remaining PDF pages through the connector (supabase/functions, removed from OS-L58); (b) bug: the OS-F6 Money journal account-deletion e2e case fails with a Settings render error on OS-L58's stack parent 544d66cf (check main's batch run 08:16 first).
- **GitHub Education (Mayank, 9 Dec ~08:38 UTC: "Academic status has been verified").** The Student Developer Pack includes GitHub Pro, which GitHub can take up to 72 hours to apply. Pro raises the account's concurrent Actions jobs from 20 to 40; nothing in CI needs changing. Control confirms it is live when more than 20 jobs run at once (08:39 UTC: 18 running, none queued). Later and optional: Pro allows environments on the private lemma-private, so the canary key (CANARY-KEY, now a plain repository secret) could move into a protected environment.
- **lemma-browser #41 merged (9 Dec ~08:58 UTC, Mayank: "Ok").** `scripts/ci/gradle-retry.sh` now retries "could not resolve plugin artifact" (transient Kotlin plugin resolution killed full-e2e runs after 13 s). Full-e2e on browser main (run 48265119069) decides whether the BF2/BF4 failures ("ownerFocus=false … browserAvailable=false"; "Drive fixture did not load") on B28, B33 and B40 come from main: if main fails, one fix task for everyone; if not, each PR fixes its own.
- **When B30 (#29) merges (09:30 UTC plan):** raise B36's cap to 5 (specs/B36.md); for B34 remove `crew: chat` and raise the cap to 8 (specs/B34.md, round 6 approved once; its Rework is a Harden note). B31 and B37 take main through their own builders. File B34's Harden notes as bugs after Beta 2.
- **Core main-batch cron never fired (9 Dec).** `main-batch.yml`'s schedule (7,22,37,52 * * * *) produced no run between its merge at 06:47 and 09:35 UTC; only push runs. A merge still starts the batch decision (and the 60-minute rule applies on that push), but a quiet main is not re-checked on its own. 09:38 UTC: Control dispatched main-batch by hand, which started the full suite on c4578e5a (OS-L56). If the cron stays silent, dispatch main-batch after the last merge of a quiet spell, or have the foreman dispatch it. **Fixed 09:50 UTC** (Mayank: "Yes, keep 3-merge trigger and make the PR", "Yes merge 2082"): core `rules:` #2082 merged (17dd646). `main-batch.yml` now also runs when any PR's `scope` or `PR gate` run completes (workflow_run, main's code); the batching rule is unchanged, and nothing starts when nothing new has merged. No hand dispatch needed any more.
- **When B30 (lemma-browser #29) merges (10:06 UTC plan).** Its last round is open (Astra, chat-618407#k3vd; one H4: New private tab; Scope + PrivateTabsActivity.kt). Then: (1) B37: paste the chat a 'merge origin/main, run tests, Ready' prompt; raise its cap to 6; remove crew: chat after that Ready. (2) B34: remove crew: chat, cap 8; a Codex continuation takes main (specs/B34.md). (3) B36: cap 5; it takes main. (4) B31, B32, B39 already have the take-main note (09:59). B35 carries neither B28 nor B30. Update BETA-TESTS.md for B30.
- **B30 to Astra if its device run fails again (Mayank, 9 Dec 12:00 UTC: "Ok give it to astra if it fails again").** Codex task C-B30-3 kept working after its order closed and pushed d7ba28f at 11:37 (marker lookup fix + main merge). If full-e2e on that head fails: set crew: chat on B30, wait one foreman run, confirm no B30 build order is open and no codex-C-B30 push in the last 30 minutes, ask Mayank to stop C-B30-3 in Codex, then give chat-618407#k3vd the prompt (specs/B30.md notes 10:44 and 11:34 plus the new failure).
- **B32 hold (12:30 UTC).** Control added `hold` to lemma-browser #30 so B30 (the critical path) merges first: both edit B29TabView.kt, and B30 replaces the menu B32 adds rows to. When B30 merges: remove `hold`, and B32's chat merges main again, moving its Site information and Browser settings rows into B30's menu sheet; merge-only review.
- **Chat model per prompt (Mayank, 9 Dec 12:31 UTC: chats run GPT-6.2 Astra Max for rigorous, verified pushes; Control names the model so routine rounds don't waste tokens).** Every chat prompt Control gives starts with a `Model:` line. Astra Max: review findings, device-test failures, anything that changes behaviour. A lighter model (Instant): routine rounds (merge main with no or small conflicts, post Ready on an approved head); switch to Astra Max if a routine round meets a real conflict or a failing test.
- **B39 hold (12:33 UTC).** Approved on 517ddf4, full-e2e green, but conflicts with main after B33 in the shell code B30 changes; `hold` added so B30 merges first. Remove it when B30 merges; then B39's chat merges main (merge-only review).
- **After-B30 wave staged (12:44 UTC).** Mayank stopped Codex C-B32-5, C-B39-5 and any B31/B36 tasks and pasted six guarded prompts (each checks B30 merged, else replies "Waiting for B30"): B37 (chat-742906#k3v8, Instant), B31 (new chat, Instant), B34 (chat-633524#qpj2, Astra Max), B36 (new chat, Astra Max), B32 (Astra Max; connect its rows to B30's sheet; Scope + browser-shell/menu/**), B39 (new chat, Astra Max). B35's round-6 fix is pasted (chat-985815#fer3). When B30 merges: tell Mayank to send the six chats "B30 is merged, go"; remove `hold` from lemma-browser #30 and #32; B36 cap 5, B34 cap 8; update BETA-TESTS. When B34 merges: give B35 a merge-main prompt.
- **Chat sub-agents (Mayank, 9 Dec 13:38 UTC): a chat can run 3 GPT-6.2 Astra sub-agents at ultra settings.** Control's prompts now carry `Model:` and `Sub-agents:` lines. Hard rounds (device-test regressions, review findings, cross-feature merges): 3 sub-agents, one diagnoses, one fixes, one independently verifies every changed line and runs all JVM tests before the push. Routine rounds (merge main without conflicts, Ready on an approved head): none. Sub-agents don't replace CI's device run (full-e2e is still the gate).
- **B30 new chat (13:43 UTC).** chat-902731#q7mx (Astra 6.2 Max, 3 sub-agents on ultra) took B30 to fix the 18dbae4 regression (17 device tests: Gecko stuck on "Loading page", SecureFill timeouts, private entry missing; run 48305589756). chat-618407#k3vd gets nothing more.
- **Prompt header (Mayank, 9 Dec 14:20 UTC: every prompt names the sub-agent count and each one's model and effort).** Three tiers:
  - Routine (clean merge from main, Ready on an approved head): main chat Instant; no sub-agents.
  - Medium (merge with conflicts across features, small integration): main GPT-6.2 Astra Max, effort high; 1 sub-agent, Verifier, GPT-6.2 Astra Max, effort high.
  - Hard (device-test regression, crash, blocking review finding): main GPT-6.2 Astra Max, effort ultra; 3 sub-agents: Diagnose (Astra Max, high), Fix (Astra Max, ultra), Verify (Astra Max, ultra; reads every changed line, runs all JVM tests, push only on its OK).
- **Chat model (Mayank, 9 Dec 14:23 UTC: "for chat just gpt 6.2 Astra ultra").** Replaces the tiers above: every chat prompt, routine ones included, runs the main chat and every sub-agent on GPT-6.2 Astra at effort ultra. Only the sub-agent count varies by round: routine none, medium 1 (Verifier), hard 3 (Diagnose, Fix, Verify).
- **Prompt header, final (Mayank, 9 Dec 14:24 UTC).** Mayank sets the main chat's model himself (GPT-6.2 Astra, ultra), so prompts leave it out. A prompt names only its sub-agents, each on GPT-6.2 Astra at effort ultra: routine none, medium 1 (Verifier), hard 3 (Diagnose, Fix, Verify).
- **B30 4b10e59 (15:03 UTC).** The crash fix worked: `full-e2e` run 48324637294 passed 134 of 135. The one failure, `testB24PaymentHandoverOpensChooserOnlyFromOwnerTap` (Drive never shows "Claude is driving" after Give back), is a cross-PR flake. It also failed on main cae2e74, B33 3ffdaa5, B40 3335499 and B30 265ad11. Filed lemma-browser bug #42. RULES 17 forbids re-running an unchanged head by hand, so Control asked Mayank for a one-off exception (re-run the failed instrumentation job on 4b10e59).
- **B30 merged (15:14 UTC).** Mayank: "Merge now". Control squash-merged lemma-browser #29 at 15:10 UTC as 8b76b7a at head 4b10e59, outside the merge bot. Device tests passed 134 of 135 (the one failure is bug #42). The changes after the approved head ec6d192 had no verdict, and pr-gate unit-lint did not run on the head. Mayank then said he had meant a manual review first, and chose to keep the merge. A post-merge review prompt went to a fresh chat. If it says Rework, one follow-up PR fixes the findings and bug #42 and merges the normal way. `hold` was removed from #30 (B32) and #32 (B39), and `crew: chat` from B30. The six staged chats get "B30 is merged, go".
- **Post-B30 wave (15:44 UTC).** B37 3ff8540 (Ready 15:37) fails PR gate unit-lint: `ProvenancePeerRead.kt:56` setMessageDelegate WrongThread (`:browser-core:lintDebug`, run 48338679518). Medium prompt to chat-742906#k3v8. B31 71c11f3 (Ready 15:36): `full-e2e` run 48338529767 never ran a test. Gradle got HTTP 429 from Maven Central for the Kotlin plugin, three tries. Re-running it needs Mayank's exception to RULES 17; asked him for a standing one covering 429-only failures.
- **Standing exception to RULES 17 (Mayank, 9 Dec 15:48 UTC: "Ok you rerun").** Control may re-run a browser `full-e2e` job that failed only because Maven Central returned HTTP 429 and no test ran (rerun-failed-jobs on the same run). Nothing else qualifies: a test failure, including bug #42, still needs a push or Mayank's word. First use: B31 run 48338529767, attempt 2 queued at 15:48.
- **B30 post-merge review: Rework (15:50 UTC, chat-417#k3v9 on 8b76b7a).** It found two blocking data-loss bugs from the B33 conflict resolution in 962327d: the bookmark star toggles the database value, and snackbar Edit updates the newest row by URL. Filed lemma-browser #43. Board: BB43 (bug #43, chat-902731#q7mx) and BB42 (flake bug #42, fresh chat), lane bugs, crew chat; specs/BB43.md and specs/BB42.md. The browser gate needs a board ID as the first word of a PR title, so the titles are `BB43 …` and `BB42 …`. Close issues #42 and #43 by hand when they merge.
- **Main broken: B30 × B40 (16:04 UTC, S1).** Main 8b76b7a fails three B40SurfaceScreenshotTest device tests (New tab, Browsing memories). It shows on B39 48a08fb and B37 3ff8540. B30's last device run (4b10e59) did not contain B40. Filed #45, board BB45 (fresh chat, fix first). Every other browser PR waits for BB45, then takes main. BB42 already opened its PR (#44) at 16:03. B34 3425e0a also fails many of its own B34 tests, plus B30, B28 and B18 tests (run 48337985088).
- **B36 b479a88 (16:09 UTC).** `full-e2e` 48337393585 fails 17 tests. Fourteen are its own "Loading page" regression, the B30 signature from before b0c084b; suspects `media_bridge.js` at document_start, the actor `pageshow` event and `bindMedia`. Plus `testB36MediaSaveOptions` and the three B40 tests (#45). Hard prompt to the B36 chat. BB43 #46 Ready 0a76d1e at 16:07, BB42 #44 Ready 6b34def at 16:04.
- **429 re-run (16:10 UTC):** BB42 #44 6b34def, full-e2e run 48344134138 failed in 3 minutes on Maven Central 429 with no test run; re-ran the failed jobs under Mayank's standing exception.
- **B31 (16:39 UTC):** the 429 re-run of 71c11f3 fails two of its own B29 tests (tab tray not reachable, also at 200%). Hard prompt to chat-596128#myyg: fix, and merge main first if BB45 has merged by then.
- **B32 3bdbd90 (16:43 UTC):** own failure testB32BrowserControlsRemainAccessibleAtLargeText (no BrowserSettingsView in the active window at 200%, B32BrowserFixture.kt:735), plus the #45 trio. Hard prompt to chat-021022#ff25.
- **Merge-bot misses (16:52 UTC):** twice now (BB43 #46 at 16:15, BB45 #47 at 16:27) a PR gate that ran by workflow_dispatch after the `ready` label finished green, but the review-merge run it triggered never evaluated that PR (concurrency cancel, or the PR not found from the dispatched run). So full-e2e never started. Control dispatched review-merge with inputs[pr] for each, which is harmless: the bot only evaluates. The wave watcher now flags 'NUDGE'. Later: a rules PR for the bot (CI scripts are protected). BB43 and BB42 fail only the #45 trio; their own fixes pass, including BB42's B24 test.
- **B36 aeb0b79 (16:57 UTC):** loading fixed; still fails testB30GeckoContextMenusAndOwnerActions (B30MenuFixture.kt:179, Hide controls node remains) and testB36MediaSaveOptions (eme fixture never loads). Hard prompt to chat-725726#r971.
- **429 re-run (17:14 UTC):** B32 #30 fce0ddc, full-e2e run 48357932634 failed in 4 minutes on Maven Central 429, no test ran; re-ran under the standing exception. Flake scan of 37 failed runs: only the B24 payment test (bug #42, BB42) is a live cross-PR flake. The Bf2/Bf4 Drive cluster (6 runs, 06:48–08:55) has not recurred since; B28 history failed once on B34.
- **Foreman fix (17:24 UTC):** BB42, BB43 and BB45 got no reviewer for over an hour. Each chat opened its PR and posted Ready before the foreman first saw the PR, so the claim was dated after the Ready and held the task for 120 minutes. A Ready on the head after the PR opened now ends a claim that started within 30 minutes of opening (engine.py, test, SPEC). The dry run files R-BB45-cca84bd-1.
- **BB45 cca84bd (17:26 UTC):** `full-e2e` run 48354373185. The three B40 tests PASS, so the fix works. 15 failures, all the intermittent 'Loading page' group. That group has also hit B33 twice, B40, main cae2e74, B30 962327d and B36 b479a88. Filed lemma-browser #48. Asked Mayank to allow a re-run of BB45 and a standing rule: re-run once when a run fails only on that group, and treat a second failure as real.
- **Standing exception widened (Mayank, 9 Dec 17:30 UTC: "Yes rerun").** Control may also re-run a browser `full-e2e` once when it fails only on the intermittent "Loading page" group (bug #48: catalogue stays "Loading page", Missing private entry point, SecureFill mapped-field timeouts). A second failure of that kind on the same head counts as real. First use: BB45 run 48354373185 at 17:30.
- **B36 Rework (17:36 UTC, R-B36-79ca703-1, H4):** direct Ask download bypasses B33's DownloadController and never shows in Library › Downloads. Scope + browser-shell/features/**, cap 6. Hard prompt to chat-725726#r971. The device run on 79ca703 (48362798014) was 429-only; not re-run, since a push follows.
- **Foreman fix 2 (17:50 UTC):** a failed commit status whose Actions run is running again (Control's re-run) now reads as pending (collect._rerunning). Before, BB45 sat red with no reviewer while its re-run ran. The dry run files R-BB45-cca84bd-1 and R-B32-fce0ddc-2.
- **BB48 (18:05 UTC):** board task for the 'Loading page' flake #48, fresh chat. Mayank: 'It feels we are just stuck in a loop of failing flaky tests'. Control set out the plan: land BB45 → BB42 → BB43 one at a time on a green main, BB48 in parallel, re-run once on 429 or #48.
- **BF5 and BF6 (18:16 UTC, Mayank's idea: 'combine all the PRs that are stacked … so main merging … just requires one run'):** landing bundles. BF5 = BB42, BB43, B39, B32, B36, B31, B37 (merged with --no-ff at the heads in specs/BF5.md). BF6 = B34 + B35, Ready only after BF5 is in main. BB48 also waits for BF5. Lane bugs (open scope), crew chat, 🔒. Control's test merge: B29TabView.kt conflicts (B32, B31, B37), B30MenuFixture.kt (B36). Member PRs stay open until the bundle PR opens; then Control closes them with a link and keeps the branches. The foreman escalates bundled-pr until then (expected).
- **BF5 rounds (20:27 UTC):** two Reworks per round on a2949b0 and 4e43603 (same three findings: lint wiring fixed in 4e43603; mini downloads bypass the shared flow and Ask where to save; mini drops B32 permission policy). Cap 4 → 6. Relay prompts given to Mayank.
- **Auto mode (22:08 UTC, Mayank: 'you have to switch to auto mode … you can always demand the model config from the dot, for example astra 6.2 ultra'):** build_mode auto; builder and last-cycle orders on GPT-6.2 Astra · ultra (Dot launches with the model each order names); reviewers unchanged (Sol Max, high). crew: chat removed from BF5, BF6, BB48; BF6 and BB48 need BF5 (waiting; a continuation takes main after BF5 merges). Dry run: no new orders anywhere else.
- **Harden overnight (22:15 UTC, Mayank: 'Start hardening tasks overnight because of lot of potential that is not used'):** filed one bug issue per merged PR whose approvals listed 'Notes for Harden' (core #2084–#2110: 27; android #30–#34: 5; browser #52–#62: 11; BF1's notes are in #62's comments because the content filter refused one body). Board tasks BUG2084–BUG2110 (core, needs none), AB30–AB34 (android, need BF5), BB52–BB62 (browser, need BF6); wave 9, lane bugs, 🔒 where the source task was (priority 1), specs/<ID>.md. bug_share 0 → 2. Dry run: 6 core builder orders (the 🔒 ones first), the rest as core headroom allows (bug builders stop at 10 open core PRs).
- **S0 incident #2117 (23:28 UTC):** BUG2097 (#2116) and BUG2091 (#2112) both added migration version 20261222062000; production applied #2116's, the deploy after #2112 failed on schema_migrations_pkey. bug2091_scroll_handover never applied (Supabase list_migrations). Fix: Owner rules: PR #2118 renames it unchanged to 20261223209101 (awaiting Mayank). Prevention: core Harden specs fix migration versions to 20261223<issue><NN>.

## 10 Dec 2026 07:15 UTC: BF5 merged; core S0 over
- Core S0 (#2117, #2121, #2122, #2124: two Harden migrations shared version 20261222062000) fixed by rules PRs #2118 (rename bug2091's migration) and #2123 (the life-mcp SQL test's path, missed by #2118); Mayank approved both. Supabase deploy and main CI green 05:43 UTC; five core Harden PRs merged since.
- BF5 (#51) merged 07:10 UTC (merge 1f0e94c0); closes browser #42 and #43. The B31 suite hangs (a failed fixture left the next test blocked to the 45-minute limit) cost about five hourly runs; the spec's Control note made the builder add bounded waits, and 9e4fb66 passed all 191 device tests.
- Merge-bot stall: one approval was edited 6 s after posting. Android and browser bots ignore edited signal comments; the foreman counted them and read "merging". Fixed in foreman (7b38d84): edited signals are ignored for lemma-android and lemma-browser. A third reviewer order approved and the bot merged.
- Next: BF6 and BB48 continue on main; then Android Harden (AB30–AB34) and browser Harden (BB52–BB62 after BF6).
- Mayank asked three GPT chats for a whole-project bug hunt (zips to the Lemma v2 folder). ChatGPT blocked the security-review wording twice; he chose plain bug hunting. Control triages the zips onto the board when they land.
- **Standing exception widened (Mayank, 10 Dec 08:25 UTC: "Yes rerun on 502 and 503 too").** Control may re-run a browser `full-e2e` job that failed only because a dependency or tool download returned HTTP 429, 502 or 503 (Maven Central, the Gradle distribution, the Android SDK) and no test ran. Test failures still need a push. Earlier today: BF6 59757b9 (Gradle 502) was superseded by a push; BF6 eb1ef32 (Maven 429) re-ran as attempt 2 and ran all 211 tests (3 real failures, noted in specs/BF6.md).

## 10 Dec 2026 09:40 UTC: bug hunt triaged; manual build mode
- **Build mode manual (Mayank, ~09:00 UTC):** Codex usage ran out. Builds and fixes go to Mayank's ChatGPT Pro chats (until 19:00 IST) from prompts Control gives him; Dot keeps every review order. Give Mayank the shorthand of each new review order so he can confirm with Dot.
- **Bug hunt (bughunt/2026-12-10):** hunts A (core backend, 60) and B (core web, CI scripts, foreman; 57) arrived; hunt C (Android) stopped at the filter with 18 unverified leads. Control re-ran the tests on current main: every test that could run still fails (B 56/57, A 44/60; the rest need Deno or Playwright, with unchanged files).
- Core: 13 grouped tasks BUG2134–BUG2146 (issues #2134–#2146, specs, `groups.md`). Chats claimed BUG2134, 2135, 2136, 2140 and 2143 (PRs #2147–#2151) and BUG2133 (#2152).
- Foreman: the 15 findings fixed in 1a3bc06 (cache version 4). Core now also ignores edited Ready/Approve but keeps an edited Rework; Ready must match the gates exactly. The first live run filed R-BUG2092-4c5c714-1, which the old chat-claim timer had held.
- Core CI: rules PR #2153 (B-002, B-018, B-029, B-036, B-037) merged 09:40 UTC with Mayank's approval. B-013 and B-049 (registry write races; the suggested ticket lock has known cleanup gaps) are still open for a separate rules PR.
- Android: Mayank runs a second, sequential Android hunt (C2) that uploads each bug to the Lemma v2 folder as it is confirmed; its prompt leaves out gateway/keys, secure fill, site access, mail, guard extension, sanitiser and approvals.
