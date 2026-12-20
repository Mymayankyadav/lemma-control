# Wave 13 · UI rules, screens and copy

Control, 21 Dec 2026 (IST). This file is part of every wave-13 spec that has a screen.

- The captures in `ui/` are illustrations with sample data. Where a capture and this file differ, this file wins.
- Where this file and a spec's own lines differ, the spec wins and the builder posts a Spec question.
- Sections 21 to 36 carry the plan's page numbers, so `UI.md section 28` is the screen pair on plan page 28.

## 1. Rules for every screen

### 1.1 Frame and components

Build with the kit that is already in core: `PageHead` and `SheetHead` (`src/ui/v12/BarSlot.tsx`), the `V12Bar` action bar, `ListRow`, `Segmented`, `Checkbox`, `Banner`, `Skeleton`, `useUndo`, `SegmentBar`, `EmptyState` and the charts in `src/ui/charts/`. No task in wave 13 edits `src/ui/**`, except OS-L85 and OS-L86 in `src/ui/v8/UniversalBarSlot.tsx`. A missing component is a Spec question, not a local copy.

### 1.2 Tokens, type and themes

Theme tokens only; no literal colour, size or shadow. Titles use `--font-display`, numbers `--font-num`. Every screen is built and checked in day and night. A night capture (`darkfocus.png`, `darkchart.png`) is the same screen in the night theme, not a second design.

### 1.3 Actions

- One primary action per screen, at the right of the bottom bar. A bottom bar holds at most two actions.
- A label is a verb and its object: `Save note`, `Create path`, `Send request`, `Start one run`. Never `OK`, `Submit` or `Continue`.
- Typing and Enter never write. Enter on a selected row runs it only when its effect class is `none` (open, inspect). Anything that writes or sends runs only from its own named button, outside the list.
- After a tap that writes: the button shows the action in progress (`Saving…`), every button of that card is disabled, and a second tap does nothing.
- Every local write returns a receipt that says what was saved and where, with `Undo` while the item is unchanged.
- Buying, paying and sending are separate native decisions. No wave-13 screen can place an order.

### 1.4 Notes

A note is one sentence in one of two tones, always with text and an icon, never colour alone.

- Green states a fact: what happened, what Lemma found, or what has not left the device.
- Plum states what the next action will or will not do, or a limit.

Two captures use the wrong tone and are corrected: the goal note on `habit.png` is a fact, so it is green; the note under the sources on `path.png` describes what the button will do, so it is plum. A note never invents a fact about the owner's life (`stock.png`: `…for your next breakfast`).

### 1.5 Amounts and privacy

- Amounts use `--font-num` with the currency sign. A negative result is the word `Shortfall` and the amount, not a minus sign alone.
- A missing input is never drawn as ₹0. The card names what is missing (`Add an account`, `Check inputs`) and links to what fixes it. ₹0 appears only when it is a recorded fact.
- Every total names its source and time (`SBI ••42 · updated 09:20`). Stale data keeps the last figure, marks it `as of <time>` and offers `Update`.
- An estimate carries the word `Estimated` and never shares a row with a posted amount.
- Account numbers and references are masked (`••42`, `Ref ••29`). Hide-amounts and the Money lock apply to every figure, bar, note, chart and accessible name; a hidden figure reads `Amount hidden`.
- Nothing private is drawn behind the lock or in Recents.

### 1.6 Graphics

Every bar, ring or chart encodes a named quantity against a named whole, with the same figures in text beside it and in its accessible name. A graphic whose inputs are incomplete is left out, not drawn empty. Series are told apart by a label or a pattern as well as colour.

### 1.7 Accessibility

Touch targets are at least 48 dp. Everything works by keyboard and with TalkBack. At 200% text, buttons stack and no label truncates. A change of state is announced once, politely. Focus never moves because a slower result, a late reply or a background update arrived. Reordering always has buttons; dragging is optional.

### 1.8 Widths

Check 390 × 844 and 1180 × 820. On a phone the bar is the existing full-screen sheet; wide, it is the existing centred panel. Money home is one column under 840 px and two from 840 px, with the first widget spanning both.

### 1.9 No demo copy

Nothing that marks the captures as a demo ships: `SAMPLE`, `Sample only`, `Fictional product`, `· demo`, `Demo schedule v2`, `Simulate pickup`, `Show sample result`, `End demo run`, `Review sample`, `Saved in this demo session.`, `Illustrative prices · no external cart`, `in these sample entries`. A preview of a widget is labelled `Preview` and uses fictional values. Fixtures use fictional sites, banks and people.

### 1.10 Names

One name per thing, everywhere. Where the app already has a label, it stays unless section 3 changes it. Lemma is written about, not as: `Lemma can prepare…`, never `I can prepare…`.

## 2. Screens

Each entry names the captures, the task that builds the screen and what ships. The task's spec carries the full list of states.

### 21 · Search before typing, and one resolved destination

Captures `empty.png`, `find.png`. Built by OS-L86 on OS-L85's results.

- Before typing: `Now` (a running timer or an active run, only when present), `Recent` (at most three destinations), `Try a request` (at most two examples built from the owner's own latest path; none when there is no path). `Capture` stays in the header.
- The field keeps today's words, `Search or ask Lemma…`. The clear control shows only when there is text.
- One primary result is a card: a kicker naming the kind (`Best match`, `Suggested action`, `Quick capture`, `Workflow`), an origin chip (`On device`, or `From <host>` on a returned proposal), the title, a breadcrumb or subtitle, then its buttons. Alternatives follow under one heading, at most three. The Ask row is last.
- The selected row does not move when slower results arrive. Back and Escape restore the query, the selection, the cursor and the scroll.

### 22 · Suggested action, and the checkpoint with the timer running

Captures `study.png`, `darkfocus.png`. Card by OS-L86, effect by OS-L87.

- The card names both steps in order, timer then checkpoint. `Start & open` is the primary, `Open only` beside it. `Open only` writes nothing.
- On the checkpoint a strip shows `25:00 · Focus` and a `Timer` link. `Undo timer` shows only while the running entry is the one this action created.
- A running timer is never replaced: `A timer is already running · 12:40 left · Analysis`, with `Resume current` and `Open without timer`.
- Timer started, page failed: `Timer is running. Could not open Open sets.` with `Retry opening` and `Open path`. A retry never starts a second timer.

### 23 · Quick capture draft, and the saved receipt

Captures `capture.png`, `saved.png`. Built by OS-L88; attachment chips by OS-L94.

- The draft opens as `Note` or `Task` from an explicit prefix only; the `Note | Task` switch keeps the text. Fields: `Note text`, `Task title`. `Save note` or `Save task` is the primary.
- A file is a removable chip: name (middle-truncated, extension kept), type, size, and a remove control named `Remove <name>`. `Use files in…` sends the files elsewhere.
- While a draft is open the bar shows no web, agent or Ask row.
- The receipt shows exactly the saved text, where it went and `Just now`, with `Undo`. If the item changed since: `This note changed. Open it to review.`

### 24 · Use files in…, and New path

Captures `route.png`, `path.png`. Built by OS-L94 and OS-L95; Android delivery by A49.

- `Use files in…`: the chips, one `Suggested` destination with its reason, then `Other destinations`, each row saying its next step. Files a destination cannot take stay listed under `Not used here` with a reason each. `Change selection` reopens the picker on the same draft.
- `New path`: `Path name` (prefilled, selected for editing), `Sources` in the order picked, the limits line `PDF, TeX or Markdown · Up to 50 MB each.`, `Back` and `Create path`.
- After `Create path` each source shows `Waiting`, `Uploading 40%`, `Added` or `Failed — Retry`. The primary becomes `Open path` as soon as the path exists. The screen never offers `Create path` twice for one draft.
- Plum note: `Creates one private path and adds these sources. A failed file can be retried without creating another path.`

### 25 · Money home, and Available this week

Captures `money.png`, `available.png`. Layout by OS-L98, explanation by OS-L99.

- Money home, top to bottom: page head `Money` with hide-amounts, `Edit` and `More`; the Ask field with its `+`; the widgets in the owner's order, the first in the larger style; `Add widget` and `All Money tools`; a bottom bar of `Attach` and the existing Log action.
- Default widgets: Available this week, Spending, Inventory, each only when its flag and data allow.
- Available this week: a kicker with the period end (`Through Sunday · 20 Dec`), the amount, then the calculation as rows the owner can open: `Spendable accounts`, `Unpaid bills`, `Your buffer`, `Remaining`. Below: when balances were updated, the counted-once sentence, and `Kept separate — Deposits and investments`.
- The three-part bar shows bills, buffer and remaining as shares of spendable cash; it is left out when a part is unknown.
- The link to the review queue uses the existing `reviewLabel()` (`To check`).

### 26 · Review payment, and Check balance

Captures `payment.png`, `balance.png`. Built by OS-L97 on OS-L94's intake.

- An image that could be either is offered as two equal rows, `Review a payment` and `Check a balance`. It is never pre-classified as an expense.
- Review payment: the source card with the masked reference; fields Amount, From, Date and time, Category, prefilled only when read with confidence; a status line (`Successful`, `Pending`, `Failed`); the green note with what the duplicate check found; `Back` and `Save expense`.
- A match replaces the primary with `Link this image to it`. A pending or failed payment cannot be saved as an expense; `Keep as a note` is offered.
- Check balance: the balance type and time read from the image; rows `Recorded balance`, `In screenshot`, `Difference` (in words too: `₹64 lower than recorded`); `Back` and `Save observation`. Different balance types are not compared.
- Receipt: `Saved to To check`, with `Undo`.

### 27 · Choose a widget, and the widget preview

Captures `choices.png`, `change.png`. Built by OS-L103 on OS-L102's measures.

- `Add widget` has one request field, `Describe it in your words`. The answer is at most three previews, each marked `Preview`, one icon per widget kind.
- Choosing a preview opens its settings before anything is added. A display change never rewrites a goal or a rule.
- Nothing found: `Lemma has no view for that yet.`
- A widget already on Money home shows `Edit widget`; a preview shows `Edit widget` and `Add to Money`.

### 28 · Inventory, and the personal-use goal

Captures `stock.png`, `habit.png`. Built by OS-L100.

- `Use first` cards say the forecast in words (`About 2 days left`), then the quantity. With too little recorded use: `Not enough use recorded to estimate`.
- A goal row keeps two facts apart: `1 of 2 this week` and `4 in stock`.
- The goal page lists rows that add up: `Bought`, `Eaten by you`, `Shared at home`, `Wasted`, `Remaining at home`. Only `Eaten by you` counts toward the goal.
- Note, green: `You are at your limit for this week.` or `Goal met for this week.`, by the goal's direction.
- Actions: `Change goal`, `I ate one`, `Undo last serving`. Undo restores the stock figure and the goal count together.

### 29 · Investments, and Deposits

Captures `assets.png`, `fd.png`. Built by OS-L99; terms by OS-L101.

- Investments: kicker `Market value · <date of the quotes>`, the value, `Cost basis`, `Unrealised change` (or `Add cost to see this`), the allocation bar with a legend row per holding, the green note that market change is separate from spendable cash, and a row to Deposits.
- Deposits: kicker `Next maturity · <date>`, the principal, a sentence with the days remaining, rows for the deposit (masked), `Maturity action`, `Interest due`, `Available now`.
- `Available now` stays ₹0, a recorded fact, until the repayment is in a spendable account. A deposit present in two feeds is counted once.
- While terms are missing, `Interest due` reads `Check terms` and opens section 30.

### 30 · Choose a view, and Check terms

Captures `options.png`, `terms.png`. Terms by OS-L101; the choice of view by OS-L103.

- Choose a view for a named product: the header reads `From your request — slice account`, with `Edit request` and `Keep draft only`.
- Check terms: a status pill, one of `Draft`, `Verified`, `Changed — review`, `Conflict`, `Unknown`; dated rule lines (`Through 14 Dec · 3.65% yearly`, `From 15 Dec · 4.38% yearly`); the accrual basis and credit cadence; the estimate per day; a source line with issuer, document date and `Retrieved <date>`.
- A changed rule is a before-and-after comparison with its effective date. The primary is `Review change`; nothing recalculates until it is approved.
- Plum note: `No account changes or income entries will be made.`
- No terms for an interval: `No terms for 3–9 Dec`, and those days are left out of the estimate.

### 31 · Review request, and Agent request

Captures `host.png`, `wait.png`. Built by OS-L89; active pickup by OS-L92.

- Review request: `Choose a workspace` (one segment per tested binding); `Text to share`, exactly the characters that will leave, editable in place; `Pickup` with the installation's real mode; the access line; the plum note listing what the agent cannot reach; `Cancel` and `Send request`.
- Pickup lines: `Active now · until 14:45`, `Scheduled · next at 15:00`, `Manual`; after a pickup, `Last pickup 14:32`. Lemma never writes `instant`. An expired heartbeat reads `Not connected`.
- Agent request: a status pill (`Queued`, `Picked up`, `Reply ready`, `Expired`, `Cancelled`), `Waiting for <host>`, the steps with the real next pickup time, `Continue searching` and `Cancel request`. After about three seconds with no pickup: `Continue locally` and `Check later`.
- A late reply becomes one quiet row, `Reply from <host> · arrived late`. It never moves focus or navigates.
- No binding: the Ask row opens `Connect a workspace` in Settings and the text stays in the bar.

### 32 · Workflow inputs, and Review access

Captures `drive.png`, `grant.png`. Built by OS-L96.

- Under Inputs, each declared input shows its name, type and whether it is required, with `Attach` and `Choose task file`. The chosen file is a chip with `Change file`. An incompatible input is disabled with its reason (`Needs an image`).
- Binding line: `This run only. The routine keeps the input name and asks for a fresh file next time.`
- Review access shows two separate decisions, each with who acts and until when: `Admit to <task>` and `Allow <participant> to read this file for this run`. The reader checkbox starts unticked; while it is, `The run will pause and ask before the first read.`
- When the owner is not the workspace manager the primary reads `Ask the manager`.
- Readiness: `Ready`, `Waiting for manager`, `Waiting for read access`, `Expired — choose again`, `Replaced — review again`.

### 33 · Workflow request, and Review plan

Captures `order.png`, `plan.png`. Result by OS-L91, request and plan by OS-L89.

- The result reads `Lemma can prepare a cart for you to review. What would you like?` A saved routine is offered as `Use saved routine — <name> v<n>`.
- Review plan: the pill `Draft · <host>`, the title, the request line, the ordered steps with the device or tab each needs, the limits (`10 min · 1 run`), the plum note, `Discard` and `Review in Workflows`.
- `Review in Workflows` opens the draft in the existing editor. It publishes and starts nothing.
- Before a start, a checklist names what is missing: `No task chosen`, `Input source: choose a file`, `Phone needed for step 1`, `Plan changed since you reviewed it`. The primary is `Start one run`.

### 34 · Chart and table in a result

Captures `darkchart.png`, `table.png`. Built by OS-L90.

- Answer first: `4h 45m studied this week`, then `Topology 3h 15m · Analysis 1h 30m`, then the chart. Bars are stacked by subject with a legend; the table has a `Total` row and column.
- Selecting a bar or a cell changes only the detail line. It never navigates, writes or asks an agent.
- `Open`, `Inspect` and `Remove` are drawn by the host, outside the view's frame.
- States: `No study time recorded this week`, `4 of 7 days recorded`, `Amount hidden`; a revoked grant unmounts the view at once.

### 35 · Edit workspace, and Add widget

Captures `edit.png`, `add.png`. Built by OS-L98; the request field by OS-L103.

- Edit workspace: one row per widget with `Move up`, `Move down`, `Edit` and `Remove`, each a 48 dp button whose accessible name includes the widget. The first `Move up` and the last `Move down` are disabled, not hidden. `Cancel` restores the opening layout; `Save layout` saves one revision and offers `Undo`.
- `Remove` only hides a widget: its records stay, `Add widget` restores it with its settings, and `All Money tools` always reaches the page.
- Add widget lists built-in widgets. The request field appears only once OS-L103 is on.

### 36 · Drive run, and the run result

Captures `run.png`, `cart.png`. Web pages by OS-L91; native route by A48.

- The run page shows one status pill (`Running`, `Paused`, `Needs review`, `Stopped`, `Finished`) and `Stop` in every state.
- On Android the Companion strip shows the run's name, the current step and `Stop`, one tap from every Drive screen.
- Recovery: `Waiting for your phone`, `Paused — open Drive to continue`, `Paused when the screen locked. Resume?`, `Checking what happened…`. A run is never restarted to recover.
- A link that fails validation starts nothing: `This run belongs to another profile`, `The tab changed — review again`, `This link is out of date`.
- The result page states what happened in a green note and ends with `Done`. A site is named in plain text, with no logo.

## 3. Copy deck

| Capture | Ships as | Why |
| --- | --- | --- |
| `Modify widget` | `Edit widget` | One verb for one action; the app already says Edit. |
| `→ Review Drive` | `Review in Workflows` | It opens the workflow editor, not Drive. |
| `Change` (on a bound file) | `Change file` | A label names its object. |
| `4 left` (goal row) | `1 of 2 this week` and `4 in stock` | `left` reads as either the goal or the shelf. |
| `Log a serving` | `Log use`, or `I ate one` on the goal page | The button says what it logs. |
| `I can prepare a cart for your review.` | `Lemma can prepare a cart for you to review.` | Lemma is written about, not as. |
| `You still have milk for your next breakfast.` | `Above your refill level.`, or no note | Lemma does not know the owner's routine. |
| Goal note in plum | The same note in green | It states a fact (1.4). |
| Sources note on `path.png` in green | The same note in plum | It says what the button will do (1.4). |
| `To review` | `reviewLabel()`, today `To check` | The app's existing label. |
| Every string in 1.9 | Removed | Demo wording. |
| `Search or ask Lemma…` | Unchanged | Today's field. |
| `Inventory` | `Inventory`, from one constant, while `moneyWorkspace` is on | The plan's name. Today's app says `Stock`; Mayank decides which one stays (see README). |

## 4. States and sentences

Every screen defines these states, in this wording unless its spec gives another.

| State | What the owner sees |
| --- | --- |
| Loading | `Skeleton` in the final layout; no spinner over content. |
| Nothing yet | `EmptyState` with one sentence and the one action that fixes it. |
| No results | The existing `NoResults`, with `Capture this as a note` and the Ask row. |
| Writing | The button reads the action (`Saving…`, `Starting…`); the card's buttons are disabled. |
| Lost response | `Checking whether it saved…`, `Checking the timer…`, `Checking what happened…`, then the real state. Never a second write. |
| Failed | What failed and what was kept: `Not saved — try again`. |
| Offline | One slim offline banner; what is on the device stays usable; an action that needs the network says so. |
| Locked | `Unlock Money to see results`; no private text behind the lock. |
| Hidden amounts | `Amount hidden` wherever a figure would be. |
| Stale | The last figure, `as of <time>`, and `Update`. |
| Missing input | `Check inputs` or `Add an account`, with a link. Never ₹0. |
| Revoked | `Access removed`; the view unmounts before the next read. |
| Owner switched | Drafts, selections and mounted views are dropped before the next owner's data loads. |

`Clarify` and `Unavailable` results (OS-L85) carry one of these reason codes and its sentence. No raw error text, slug or internal ID reaches the screen.

| Result | Reason code | Sentence |
| --- | --- | --- |
| Clarify | `ambiguous_target` | `Which one?`, with a distinguishing subtitle on each row |
| Clarify | `missing_input` | `Input source: choose a file` |
| Clarify | `out_of_range` | `Timers run from 1 to 480 minutes.` |
| Unavailable | `stale_target` | `That path was renamed or removed` |
| Unavailable | `locked` | `Unlock Money to see results` |
| Unavailable | `offline` | `This needs a connection.` |
| Unavailable | `no_binding` | `Connect a workspace` |
| Unavailable | `not_supported` | `Lemma cannot do that yet.` |
| Unavailable | `unknown_kind` | `Lemma cannot do that yet.` |

A reason that is not in this table is a Spec question, so the vocabulary stays in one place.

## 5. Evidence a PR records

In `docs/current/<ID>.md`, for each screen the PR touches:

1. The states from section 4 that were exercised, in day and night, at both widths, at 200% text, by keyboard and with TalkBack.
2. Every string that differs from this file, with the reason. An unexplained difference blocks Ready.
3. A search of the diff for the strings in 1.9, with the result.
4. The flag-off check: the screen as it is on the base, unchanged.
5. Figures compared with `acceptance-vectors.json` where the screen shows one of those quantities.

Evidence is text. No screenshot with real data is committed.
