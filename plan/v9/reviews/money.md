## Money — screen review

All 74 DAY phone screens read; NIGHT read for budgets and overview (both fine: amber/teal/rose keep contrast; the "Over budget" amber bar is clearer at night than the brown bar by day).
Shared observations that apply to every section below (not repeated each time): (a) every screen carries a "Sample data" caption and a 5-item top tab strip (Overview/Spend/Invest/Decisions/Stock) PLUS a second pill row, so content starts ~190px down on a 844px phone; (b) the floating dock + (+) button covers the bottom ~90px and often sits on top of the primary action or last row; (c) "preview" copy ("Open sample account", "Save preview settings", "Mark example reviewed") means the buttons describe the prototype, not the task.

### money-overview · money-overview-chart · money-forecast · money-forecast-chart · money-spend-forecast-alias
(Money overview, Cash outlook, Cash forecast, Cash forecast chart, /spend/forecast alias)
- Purpose: answer "how much can I spend until payday" and show the pay-on-time vs pay-delayed projection.
- Keep: the lead number "Safe to spend through 3 Dec ₹3,000" with "₹600 a day" under it, and the "How this estimate was calculated" disclosure. This is the best answer-first card in the area.
- Problems:
  - Three screens (overview, outlook, forecast) repeat the same chart and number under three titles ("Money overview", "Cash outlook", "Cash forecast"); the owner cannot tell which is canonical.
  - Chart y-axis spans ₹0–₹80k because of the ₹62,000 salary, so the part that matters (₹17,200 falling to 0 on the delayed line) is squashed in the bottom 15%; the ₹10k reserve dotted line is nearly invisible.
  - Balance, forecast and allowance are mixed: "Safe to spend ₹3,000" has no sibling showing current balance (₹17,200 only appears in a collapsed Daily balances list) or reserve.
  - Pay-delayed line is dashed brown on pink fill with only 3-4px of separation from the reserve dotted line; colour+dash is the only cue and the legend is 11px.
  - "Expand chart →" is a small text link; no tap targets on chart points; "Daily balances" is a table of two columns that wraps to 2-row cards (long, not scannable).
- Improve:
  - Merge into one Overview with one hero card: row of three labelled figures "In accounts ₹17,200 · Reserved ₹10,000 · Safe to spend ₹3,000" (balance / protected / allowance), and make /forecast a full-screen drill-in of the same chart.
  - Cap the y-axis at the 95th percentile (or use a log/broken axis) and shade the "below reserve" zone; label the delayed-line end value ("₹0 on 3 Dec") directly on the chart instead of only in a legend.
  - Make the chart interactive: tap/drag a day to show a tooltip with both balances; the "Daily balances" table becomes a sticky 3-column compact table (Day · On time · Delayed), 48px rows, with the day where delayed < reserve flagged by an icon plus text "Below reserve".
  - Put "Log money" and "Ask Lemma about this" side by side; demote "Open forecast" to a chevron on the card header.
  - Add a "Shift pay date" what-if slider (±5 days) instead of two fixed lines.
- AI hooks:
  - Universal search/command bar at the top of Overview: "spent on food this month", "HDFC balance", "can I afford ₹450?" answered inline as a card with the same number style.
  - "Ask about this chart" chip that passes the selected day range to the chat.
- Priority: P0 · Effort: M

### money-accounts · money-account · money-account-new · money-account-created
- Purpose: list balances and the evidence behind them; add or inspect an account.
- Keep: grouping "Can use now / You owe / Investments" with large numerals, and the "Balance evidence" idea (bank alert vs closing statement).
- Problems:
  - Summary grid has a 3-cell layout with "Investments ₹2,50,000" alone on a row; "You owe" credit card is red-free and not marked as a liability beyond the label.
  - Account detail: "Current balance ₹15,900?" the hero says ₹15,900 yet the header says "Statement through 27 Nov · Balance checked 28 Nov" in 16px grey on two wrapped lines; Balance evidence rows lay out label/value pairs in 11px captions that are hard to read.
  - "Import statement" primary sits above the balance, ahead of the question "is this balance right?"; "Record a balance" is a closed dropdown that hides the main reconciliation action.
  - Add account: "Save account preview" and "Cancel" are 8px apart and the form's last field "Opening balance" repeats below the fold; date field is a browser mm/dd/yyyy control.
  - account-created is a confirmation page ("Review account setup", "Open sample account") with three more navigation buttons; it is a separate page where a snackbar would do.
- Improve:
  - Accounts: show each row's freshness as a coloured chip plus text ("Checked today", "Stale 9 days") and sort stale accounts first; add pull-to-refresh and swipe-left "Record balance" on each row.
  - Account detail: make the hero a 3-state line "Lemma estimate ₹15,900 · Bank alert 28 Nov ₹15,900 · Statement 27 Nov ₹15,900" with a green "Matches" or amber "Differs by ₹X" chip; open "Record a balance" as a bottom sheet with numeric keypad.
  - Make Add account a bottom sheet (name, type, balance, date), 48px fields, Save sticky above the dock, then show a snackbar "HDFC Savings added · Undo" and land on the account; delete the created preview page.
  - Replace the native date input with a chip row (Today / Yesterday / Pick).
- AI hooks:
  - "Why does this differ?" button on a mismatch that sends the evidence rows to the chat.
  - Search bar on Accounts for "HDFC balance" resolves inline.
- Priority: P1 · Effort: M

### money-ask · money-decision · money-decision-fixture · money-decisions · money-wishlist · money-experiments
(Ask Lemma, Purchase decision, "Cab or train" comparison, Decisions journal, Wishlist, Spending experiments)
- Purpose: decide whether/how to spend: compare options against forecast and rules; keep a record.
- Keep: the comparison cards (Train ₹45 "Lower cost" vs Cab ₹260 with arrival/leave times) and the green summary line "Same arrival at a lower cost - the train costs ₹215 less". This is a good verdict-first pattern.
- Problems:
  - Ask Lemma: a textarea whose only action is "Open example answer"; the question box looks real but does not submit. Two examples are listed below the fold behind the dock.
  - Purchase decision for Gel pens ₹450 shows three rows labelled "Result" repeated (Spending limit ₹3,000, Purchase price −₹450, Room after purchase ₹2,550); "Result" is meaningless filler, and the verdict ("you can afford it") is not stated.
  - "Review UPI handoff →" is the primary action, but there is no price check: nothing asks "is ₹450 a good price?" before paying.
  - Journal, Wishlist and Experiments are three sibling pill tabs, but Journal also lists Wishlist and Experiments again under a "Planning" card, a duplicate path.
  - Wishlist: "Expected cost ₹1,700" total is shown in 40px type but is less useful than per-item "affordable now? yes/no"; Desk lamp has "Revisit 12 Dec" in grey 13px.
  - Experiments: "Previous week 5 / This week so far 2" uses serif 28px digits with tiny caption; the progress bar's meaning ("5 of 7 days observed") is ambiguous (days of the trial or of data?).
- Improve:
  - Decision: replace the three "Result" rows with a verdict banner at top ("Affordable: ₹2,550 left after reserve") followed by labelled rows (Safe to spend / This price / Left after). Keep the primary as "Pay ₹450 via UPI" and add a secondary "Check price elsewhere".
  - Add a "Compare price" action that opens the floating mini-browser on a search for the item (e.g. "gel pens 10 pack price"), with a "Save this price to the decision" button that appears over the page.
  - Ask Lemma: make it a real field with chips for recent items ("Cab or train", "Gel pens ₹450"), one submit button, and a voice mic.
  - Wishlist: each row gets "Fits budget" / "After payday" chip, swipe-right "Buy → Log" and swipe-left "Remove" with Undo snackbar; a 'price now / price when saved' pair with a small sparkline when the browser tracked it.
  - Experiments: label the progress "Day 5 of 7" and show result as "−3 chai purchases (−60%)" with ₹ saved.
  - Remove the duplicate Planning card from the Journal.
- AI hooks:
  - "Check this price/product in the floating browser" on decision and wishlist rows: opens the mini-browser with the product query; the chat can read the page and write the found price back as a proposal.
  - Universal search: "chai entries", "wishlist items under ₹500".
- Priority: P0 (decision) · Effort: M

### money-payment · money-execution · money-executions · money-payees
(UPI handoff, Handoff details, Handoff history, Saved payees)
- Purpose: review a payee/amount and hand off to the UPI app; track those handoffs.
- Keep: the "I checked the payee and amount" confirmation and the Activity timeline (Draft prepared, Payee and amount reviewed, Awaiting UPI app) which makes the AI-never-pays boundary visible.
- Problems:
  - UPI handoff: checkbox label is 15px with a 20px box (target < 48px), and the "Preview handoff" button is enabled regardless of the box state; "Cancel" is a bordered button 8px from the primary.
  - Payee UPI id "campus-stationery@demo" and amount are the details that matter but are set in the same weight as the labels; no first-time-payee warning.
  - Handoff history: status chips ("Previewed", "Connection required") are coloured pills with tiny text; "Connection required" on a Kite basket is mixed into UPI payments.
  - Saved payees: expanding a payee shows two outline buttons "Review sample payment →" and "Review removal"; removal is a navigation step rather than swipe + Undo.
- Improve:
  - Make the handoff a bottom sheet: big ₹450 and payee name, UPI id in monospace with copy button, the checkbox replaced by a "Hold to confirm" / slide control; primary disabled until confirmed; passkey prompt for the real step.
  - Add a "Cancel" text link on the left and primary on the right with 24px gap; "Open UPI app" label instead of "Preview handoff".
  - Split history into filter chips (All · UPI · Orders · Needs action) and sort "Needs action" first; show status as icon + text.
  - Payees: swipe-left to delete with "Payee removed · Undo" snackbar; show last paid amount/date on the collapsed row.
- AI hooks:
  - Search bar on history ("paid Campus Stationery") reachable from the universal bar.
  - Flag "payee id changed since last time" as an inline warning the chat can explain.
- Priority: P1 · Effort: M

### money-spend · money-log · money-entry · money-entry-replace · money-entry-created · money-entry-corrected
(Spending entries list, Log money, Entry details, Replace entry, Chai entry preview, Stationery correction)
- Purpose: record, browse and correct spending.
- Keep: the Spent/Received/Transfer segmented type chips with the selected one tinted; the "original stays in the evidence history" copy on Replace.
- Problems:
  - Entries list rows are 4-field label/value grids (Date, Category, Account, Amount) at ~110px each, so only ~3 entries fit; amounts are right-aligned only on row 2 and not scannable as a column. "Campus stationery" appears as a rose underlined link instead of a title like the others (inconsistent: first two rows are plain text).
  - Search field "Search entries" has no filters (category, account, date), no totals, no grouping by day.
  - Log money: Amount field is at row 2 but the default is a browser date control and three dropdowns; every entry needs ~6 taps; Save button is below the fold under the dock.
  - Entry details: "Split across categories" and "Reverse entry" are collapsed accordions; "Replace entry" is the primary but is a navigation to a new form.
  - Replace entry/corrected preview: the comparison card uses boxed rows "Original −₹620 / Prepared replacement −₹580 / Lower spending by ₹40" with label text clipped at the box edge (the row boxes are about 36px tall and the labels touch the top border).
  - entry-created is a full page whose only action is "Open spending entries"; it repeats data the owner just typed.
- Improve:
  - Entries: compact two-line rows (Title + category chip on the left, signed amount on the right, date/account as subline), group by day with a sticky daily total, and show a month total strip ("Nov ₹4,200 spent · Food ₹1,800").
  - Add filter chips under the search (Category, Account, This month, Needs receipt) and have the search accept natural language ("chai", "food this month") as in the universal bar.
  - Log money as a bottom sheet from the dock (+): amount first with calculator keypad, category and account as chips of the last 3 used, date chip row, "Save" sticky; after save show snackbar "₹80 chai · Cash · Undo".
  - Delete the created/corrected preview pages: replace with the snackbar for create and a diff sheet for replace ("₹620 → ₹580" in two columns, reason chips, "Replace" + Undo).
  - Swipe actions on entry rows: left = Replace, right = Attach receipt; long-press = menu (Split, Reverse, Copy).
  - Show entry detail's "Replace entry" as a sheet, not a page; keep Receipt attached as a thumbnail row.
- AI hooks:
  - Universal bar: "chai entries", "spent on food this month" produce a filtered list plus total.
  - "Categorise with AI" for entries with no category (draft only, goes to Inbox).
- Priority: P0 · Effort: M

### money-receipt · money-receipt-verified · money-share
(Verify a receipt, Receipt total verified, Shared file)
- Purpose: check line items against a total and link to the ledger entry; receive a shared file.
- Keep: the "Totals match" chip and the Notebook bundle × 1 / Tax / Discount / Receipt total / Difference breakdown.
- Problems:
  - Receipt form leads with a dashed upload box and "Choose File no file selected" (browser default control); on phone the camera is the common path but there is no "Take photo".
  - Verified screen: the five-row table is correct but "Difference from line total ₹0" is the key assurance and is styled the same as other rows.
  - The primary is "Open matched ledger entry"; the owner more likely wants to attach and finish.
  - Shared file: empty "No file was shared" state offers two buttons and a sample file; the sample row is a "HDFC November sample" with no date or size for real shares.
- Improve:
  - Add "Take photo" and "Choose from gallery" as two 48px buttons; show a thumbnail with pinch zoom once added, and let the owner tap a line on the photo to edit its amount.
  - Make the verified state a green banner "Matches ₹620" at the top with "Attach to entry" as the sticky primary and a snackbar + Undo on completion.
  - On shared file, auto-detect statement vs receipt and route straight to the right preview, falling back to the two buttons.
- AI hooks:
  - "Ask about this receipt" and "Read lines from photo" (AI proposes lines into the Inbox).
  - Search: "receipts for stationery".
- Priority: P1 · Effort: M

### money-import · money-imports-alias · money-statement · money-statement-commit · money-statement-fixture
(Import statement, /imports alias, Statement proof (reconciled), One statement duplicate, Statement proof (ready for review))
- Purpose: import a bank statement, check the balance proof and duplicates, then commit.
- Keep: "Balance proof": Opening + Credits − Debits = Closing with sign glyphs; "Reconciled" chip. This is a strong trust cue.
- Problems:
  - money-import and money-imports-alias are pixel-identical (aliases should be one screen).
  - Import page: "Open sample preview" is the primary even with no file chosen; "Choose File no file selected" is the unstyled browser control; Recent imports list is below the dock.
  - Statement proof: the 2x2 proof grid scatters the signs (+, −, =) at the left edges so reading order is Opening / Credits / Debits / Closing in two columns, not a visible equation; numbers are in 24px serif but sign glyphs are tiny.
  - Extracted transactions use 3-row cards (Description/Net/Balance) about 110px tall, so a statement of 40 rows is 4,400px of scrolling.
  - "Review duplicates" (ready-for-review) and the duplicate page are separate pages; the duplicate page's "Entries to add 0" row has a clipped label.
  - Two variants show different dates for the same account ("1–27 Nov" reconciled vs "1–5 Nov" sample), confusing which statement is current.
- Improve:
  - Drop the sample button from the real flow (move to Settings or a help link); make the primary "Choose statement" (full-width) that opens the system picker, supports "Open with Lemma" sharing, and shows recent imports above the fold.
  - Render the proof as a vertical equation: "Opening ₹18,050 / + Credits ₹0 / − Debits ₹2,150 / = Closing ₹15,900 ✓ matches statement", right-aligned numbers.
  - Make extracted transactions a dense table: Date · Description · Amount (right-aligned, tabular figures), 48px rows, Balance as a second line; flag duplicates with a "Dup" chip and let rows be tapped to include/exclude.
  - Combine duplicates and commit into one sheet at the bottom: "1 row checked · 1 duplicate skipped · 0 to add" with a single "Commit statement" button and a snackbar "Statement committed · Undo".
- AI hooks:
  - "Why is this a duplicate?" prompt on duplicate rows.
  - Search "Transit pass" across statements.
- Priority: P1 · Effort: M

### money-inbox · money-review · money-spend-review-alias · money-proposal · money-proposal-alias · money-proposal-reviewed
(Money Inbox, To check, /spend/review alias, Money proposal, /inbox/:id alias, Review Metro fare impact)
- Purpose: review AI-drafted entries and evidence before they enter the ledger.
- Keep: the evidence quote box ("Log ₹60 in cash for today's metro fare.", Sample message · 28 Nov at 16:10) and the "Drafted by My AI chat / Scope Suggest entries" provenance rows. This honours the AI-never-writes-without-approval rule.
- Problems:
  - A three-page chain for a ₹60 expense: Inbox card → Proposal ("Approve preview") → "Review the Metro fare impact" → "Mark example reviewed" → back to Inbox. Four taps and two page loads.
  - Money Inbox (Decisions tab) and To check (Spend tab) are two different lists for the same concept; the Inbox lives under "Decisions" and shows 3 sections, To check shows Needs review/Checked.
  - Proposal's primary "Approve preview" is below the fold under the dock; no "Reject" or "Edit" next to it.
  - Impact screen row boxes ("Cash before ₹900 / Proposed expense −₹60 / Cash after ₹840") have clipped label tops; amount "₹840" needs to show effect on safe-to-spend, not only the account.
  - money-proposal and money-proposal-alias are identical.
  - Inbox list rows show amounts without sign colour/icon; "₹60" in To check lacks the minus used elsewhere (−₹60).
- Improve:
  - Make approve a single bottom sheet from the list row: title, amount, account/category chips (editable), evidence quote collapsed, impact line "Cash ₹900 → ₹840 · Safe to spend ₹3,000 → ₹2,940", buttons "Approve" (primary), "Edit", "Reject". Show snackbar "Metro fare recorded · Undo".
  - Add swipe-right = Approve, swipe-left = Reject with Undo on rows in To check; batch-select with a header "Approve 3".
  - Unify Inbox and To check into one list "To check" under Spend with an Inbox badge in the Money header; keep /inbox as redirect.
  - Remove the reviewed-impact page; fold the "Cash before/after" into the sheet.
  - Sort "Needs review" by age, show source chip (Chat, Statement, Receipt, Kite) with icon + text.
- AI hooks:
  - "Ask about this proposal" (why did the chat suggest it?) and a "Group similar" action for repeated proposals.
  - Universal search "pending proposals".
- Priority: P0 · Effort: M

### money-budgets · money-spend-envelopes-alias
- Purpose: show each monthly envelope (allowance) and what's left.
- Keep: "₹1,280 of ₹3,000" + progress bar + "₹1,720 left"; status chips ("On track" teal, "Over budget" amber). Good at day and night.
- Problems:
  - Only two envelopes are visible; "New envelope" is a collapsed accordion; the list does not show pace (₹/day left) or end-of-month projection.
  - "Over budget" uses brown fill 4:1 against the track; relies on colour + chip text (acceptable), but the bar is 8px.
  - "November allowance" is repeated on each card as dead text.
  - Allowance (budget) vs balance vs forecast are not tied: nothing shows sum of envelopes vs "Safe to spend".
  - Alias duplicate of money-budgets.
- Improve:
  - Replace the "November allowance" line with pace: "₹57/day for 30 days" or "₹1,720 left · 14 days" and a tick on the bar marking today's expected position.
  - Tap an envelope → list of its entries (drill-in sheet) with "Move ₹ from Groceries" action; add "+" in the section header instead of the accordion.
  - Add total row "All envelopes ₹1,900 of ₹3,500" at the top.
  - Offer a one-tap "Cover ₹120 from Groceries" for over-budget envelopes (proposal into Inbox).
- AI hooks:
  - "Spent on food this month" chip in the header runs the universal search inline.
- Priority: P1 · Effort: S

### money-bills · money-spend-bills-alias
- Purpose: upcoming bills and income over the next days.
- Keep: signed amounts with colour (green +₹62,000 salary, −₹1,850) and "Autopay / Manual / Expected" in the subline.
- Problems:
  - A manual bill (Mobile ₹299, Wed 2 Dec) looks identical to autopay ones; the thing that needs the owner's action is not highlighted and has no "Mark paid" or "Pay" button.
  - Green/black for sign is colour + sign glyph (ok), but icons are low-contrast grey on beige.
  - "Open forecast" button sits above the list and the list gets cut by the dock; total outflow for the week is missing.
  - Alias duplicate.
- Improve:
  - Split into "Needs you" (manual, unpaid) first with "Mark paid" button / swipe-right and "Autopay" below; add a due-in chip ("in 2 days").
  - Add a week summary "Out ₹16,149 · In ₹62,000 · After ₹63,051" under the title linking to forecast.
  - Add "Skip this month" and "Shift date" in a long-press menu.
- AI hooks:
  - "Is rent covered if salary is late?" chip that opens the pay-delayed scenario.
- Priority: P1 · Effort: S

### money-rules · money-spend-rules-alias · money-settings
(Money rules, /spend/rules alias, Money settings)
- Purpose: set protected reserve and forecast settings.
- Keep: reserve toggle with value ₹10,000; "Where rules appear" links.
- Problems:
  - Rules: toggle 36x20 target is well under 48px; "Edit reserve" and "New rule" are accordions that hide the only editable content; the page has one rule and says "limits".
  - Settings: "Save preview settings" button is at the bottom under the dock; number fields have tiny steppers (≈16px); "Confidence: Careful · 95%" is jargon with no explanation of effect.
  - The Settings "Privacy" section starts under the dock; chat connections live in a separate screen.
  - Alias duplicate of rules.
- Improve:
  - Make rows tappable with a 48px toggle row and auto-save (snackbar "Reserve updated · Undo"); no Save button.
  - Replace the confidence dropdown with a 3-option segmented control (Relaxed 80 / Balanced 90 / Careful 95) with one line of effect text ("Safe to spend would be ₹3,400").
  - Show a live preview of the forecast number as the owner changes reserve/horizon.
  - Group settings: Forecast, Privacy & retention, Chat access (link to Connections), Data (export).
- AI hooks:
  - "Suggest a reserve from my last 3 months" as a proposal chip.
- Priority: P2 · Effort: S

### money-chat-permissions · money-connections
(Review Money chat permissions, Chat connections)
- Purpose: control what the AI chat can read and suggest, and for how long.
- Keep: plain-language rows ("Can read: Balances and categories; Can suggest: Draft entries for your review; Access duration: 1 hour after approval").
- Problems:
  - Connections: info banner "Account required" occupies a tall card before the form; the two checkboxes are 20px and nothing indicates which is riskier; the "Access expires" dropdown is cut off with the primary button hidden under the dock.
  - Permissions preview: "Open sample expense proposal" and "Edit access settings" are prototype actions; "Review state: Sample permission preview" is noise.
  - No visible list of active grants, last-used time, or a "Revoke now" button.
  - Does not state the hard limits: the AI can never pay, never see card details.
- Improve:
  - Lead with a status line "No active grants" and an "Allow access" sheet; replace the two checkboxes with 48px switch rows (icon + title + one-line effect) and a segmented duration (15 min · 1 hour · Today).
  - Add a permanent "What the chat can never do" row (pay, place orders without your passkey, see passwords/card numbers).
  - For active grants show a card with countdown, last read, and a red "Revoke" button; snackbar + Undo for revoke.
  - Show an activity log link ("12 reads, 2 drafts today").
- AI hooks:
  - Search "what can the chat see?" answers from this screen.
- Priority: P1 · Effort: S

### money-invest · money-holding · money-holding-new · money-holding-created · money-look-through · money-tax
(Portfolio, Nifty 50 index fund, Add a holding, Nifty 50 holding preview, What you own, Tax records)
- Purpose: see portfolio value, holdings, underlying exposure and realised gains.
- Keep: valuation card (Current value ₹1,25,000 / Cost ₹1,12,000 / Change +₹13,000 +11.61%) with gain in teal plus a plus sign; Indian digit grouping.
- Problems:
  - Portfolio list rows are 4-field grids (Asset, Account, Value...) with the name as a link; holdings show no change % or day move so scanning for winners/losers is impossible; sort/filter missing.
  - The sub-tab strip scrolls horizontally (Portfolio, What you own, Goals, › ) with a clipped chevron; Rebalance and Tax are hidden to the right; tab position changes between screens (Goals, Rebalance, Tax shown at different offsets).
  - Holding detail: price chart has only 3 y labels and 2 x labels, no tap value; "Valuation records" is an accordion; "Holding details" (units, price per unit) falls below the dock.
  - Add holding: Units and Total cost are empty number inputs with tiny steppers; no price lookup, so the owner types everything.
  - look-through: "Example Bank / Example Industries" bars use rose, blue, teal, brown as the only differentiator; percent text carries the data so it is ok, but the legend of sectors is in small grey text.
  - Tax: the three tax-year chips are 48px but "Realised gain ₹1,500" is formatted like a plain row; no short/long split or what to report.
- Improve:
  - Portfolio: dense list of Name · Value · P/L% (right-aligned, tabular, coloured with ▲/▼ glyph); add sort chip ("Value · P/L") and pin "Updated 28 Nov" with a refresh button.
  - Make the sub-tabs a fixed 4-item segmented control (Holdings · Exposure · Goals · More) with Rebalance/Tax under More, so positions stop shifting.
  - Chart: add range chips (1M 6M 1Y All) and tap-to-read crosshair; show ₹/unit and %.
  - Add holding: a "Look up fund/stock" field with autocomplete; units × price auto-computes cost; after save show snackbar "Nifty 50 added · Undo" (drop the preview page).
  - Tax: show Short-term/Long-term subtotals and an export button.
- AI hooks:
  - "Check this fund's price/expense ratio" opens the floating browser at the fund's page; AI reads and proposes the valuation record.
  - Universal search "Nifty units", "my exposure to banks".
- Priority: P1 · Effort: M

### money-invest-import · money-invest-import-preview · money-kite · money-kite-connected · money-kite-basket
(Import investments, One holding to review, Sync with Kite, Review Kite access, Kite basket)
- Purpose: bring holdings in from a file or read-only Kite, and preview a broker basket.
- Keep: explicit read-only scope list ("Read holdings and positions", "Read available balances") and "Preview only" chip on the basket.
- Problems:
  - Import and import-preview use "Open sample holdings" as primary; "Choose File" is unstyled.
  - Preview "Compare with portfolio" and "Open sample holding" side-by-side add navigation instead of a commit control; "Before import" text sits below the dock.
  - Kite: "Demo disconnected" chip and an amber "Kite session required" box; the two checkboxes (20px) are pre-checked with no indication of what each exposes; "Preview connection" button wording unclear.
  - Basket: each order is a 4-field mini-grid (Side/Units/Limit/Gross) with no total cost or cash requirement visible; "Sell 5 DEMO-EQ ₹1,250" and "Buy 10 DEMO-DEBT ₹1,250" differ only by text so buy/sell has no colour+icon.
  - Order symbols (DEMO-DEBT) are the headline; names/ISIN absent.
- Improve:
  - Import: "Choose file" primary; after a file parse show a diff table (New / Changed / Same) with checkboxes and a single "Import 1 holding" sheet with Undo.
  - Kite: show a stepper (1 Sign in on Kite, 2 Choose scopes, 3 Done) and tell the owner that Lemma cannot place orders; use 48px switch rows for scopes.
  - Basket: show a footer total ("Net cash needed ₹0 · 2 orders") and tag Buy with ▲ and Sell with ▼ plus colour; add "Copy order list" and "Open Kite" (hands off, passkey needed on Kite).
- AI hooks:
  - "Check price of DEMO-EQ" opens the mini-browser on the quote page to verify limit prices; chat can annotate the page.
- Priority: P1 · Effort: M

### money-plans · money-plan · money-plan-fixture · money-plan-new · money-rebalance · money-goals · money-goal
(Investment plans, November allocation adjustment, Sample investment draft, Draft Kite orders, Rebalance, Investment goals, Emergency fund)
- Purpose: set targets, draft rebalancing orders, track goals.
- Keep: Rebalance's stacked bar plus rows (Equity ₹1,50,000 60% etc.) with colour dots and numbers; Emergency fund "40% funded" progress with Target and To go rows.
- Problems:
  - Plans list has three groups (Needs review, Draft example, Planning tools) where "Draft example" is prototype scaffolding; "Handoff history" is buried in a tools list.
  - plan and plan-fixture are visually identical except the title; the orders table repeats the Kite basket.
  - Draft Kite orders form is five stacked fields per order (Symbol, Exchange, Direction, Quantity, ...) with the second order below the fold; no running estimate of cost until the end.
  - Rebalance: each asset class is a 2x2 mini-grid (Current/Target/Difference) with "+5 pp" in plain text; no action ("Sell ₹X equity to rebalance"); sub-tab strip scrolled (What you own, Goals, Rebalance, ›).
  - Goals: "40% funded" is displayed in serif 22px and the goal title wraps ("Emergency fund" over two lines next to the badge); "Open goal →" is a full-width primary for an informational list.
  - Goal detail: projection "at zero growth" is jargon; no growth input; "Edit goal" accordion.
- Improve:
  - Plans: remove "Draft example"; show plan rows with status, order count and cash needed; "+ Draft orders" as FAB-style sticky button.
  - Rebalance: render a drift table (Class · Now · Target · Drift with ▲/▼) and one "Suggest rebalance" button that creates a proposal; show a target-vs-actual bar pair.
  - Order builder as steps: pick symbol (autocomplete), side as segmented Buy/Sell, quantity and limit side by side, live "Gross ₹1,250" under each; running footer "Net cash ₹0".
  - Goals: row tap opens the goal (drop the big primary), add "Add ₹6,000 this month" quick action; show "On pace / Behind by ₹X" chip.
  - Goal detail: replace "zero growth" with a return-rate slider (0 / 6 / 10%) and projected date.
- AI hooks:
  - "Explain this drift" and "Draft a rebalance" send holdings to the chat which returns a plan proposal (never an order).
- Priority: P1 · Effort: M

### money-supplies · money-supply · money-supply-history · money-supply-new · money-supply-created · money-shopping-list · money-use-first
(Stock by area, Milk, Milk stock history, Track a supply, Review the Milk record, Shopping list, Use first)
- Purpose: know what is left at home, what is running out and what to buy.
- Keep: status chips with text and icon ("Use soon" amber, "Enough" teal) and the "Use first" ordering; Milk detail "1 L left, Use by Mon 30 Nov".
- Problems:
  - By area header omits the page title (no h1 "Stock"); first content is the Track-an-item button; only 2 areas visible; the Milk row chevron is shown but Rice/Curd rows have none.
  - Milk detail history is two redundant pages: supply and supply-history show the same cards in different order; "Observation: Counted / Quantity: 1 L" is a 2x2 grid for every row.
  - Typical use (0.5 L/day) and Low at (0.5 L) are shown but there is no "runs out on" date or quick "I bought 2 L" action.
  - Shopping list checkboxes are 20px; "Out of stock · Household" is secondary text; "Add a shopping item" is a closed accordion and there is no price or store column, so no link to spending.
  - Track a supply is a 7-field form (Item, Area, Unit, Quantity, Low at, Use per day, ...) with the Save button under the dock; created page is a confirmation page again.
  - Use first has a "Stock tools" card that repeats Shopping list and Update stock.
- Improve:
  - Stock: add a search bar and a "Low / Use soon / All" chip filter; rows: name, qty, chip; swipe-right = "Used up → add to list", swipe-left = "Bought".
  - Merge supply and history into one screen with a one-line sparkline of quantity and "Runs out ~29 Nov"; quick buttons "+1 L bought", "Count".
  - Shopping list: 48px checkboxes, inline add field at top ("Add item…" with Enter), check = strikethrough + snackbar "Oats bought · Log ₹? · Undo".
  - Track a supply as a short sheet: Item + Area + Quantity first, advanced thresholds collapsed; snackbar + Undo, drop the created page.
  - Remove the duplicate "Stock tools" card.
- AI hooks:
  - "Check the price of Oats / compare Milk brands" on a shopping item opens the mini-browser (grocery site) with the item pre-searched; chat can read prices and annotate the cheapest.
  - Universal search "milk left".
- Priority: P1 · Effort: M

### money-unavailable
- Purpose: fallback for unknown or moved Money routes.
- Keep: friendly copy with "Open overview" primary and Money tools list (Accounts, Imports, Inbox).
- Problems: header says "Money view unavailable" but the body says "The address may have changed" (vague, no way to report); "Find an entry" button does not take a query; has no recent-items fallback; "Sample data" caption makes no sense on an error page.
- Improve:
  - Replace "Find an entry" with a real search field prefilled with the route's last segment ("supplies/milk").
  - Add Back to previous screen and Recent screens; remove "Sample data" caption on error states.
  - Show error code only in a "Details" disclosure.
- AI hooks: search field doubles as the universal bar ("spent on food", "HDFC balance").
- Priority: P2 · Effort: S

## Area-wide patterns (max 8 bullets)
- Prototype scaffolding leaks into the product: "Open sample …", "Save preview settings", "Mark example reviewed", "Preview handoff", "Example review" chips, and 12 preview/alias pages that duplicate real ones. Remove them or keep a single "Try with sample data" in Settings.
- Confirmation pages are everywhere (account-created, entry-created, holding-created, supply-created, proposal-reviewed, entry-corrected, statement-commit). Replace each with a bottom sheet and a snackbar ("… · Undo"), keeping one real destination.
- Label/value 2x2 grids (Date/Category/Account/Amount, Side/Units/Limit/Gross, Observation/Quantity) make each row ~110px; switch to two-line list rows with right-aligned tabular numbers, daily totals and sticky headers.
- The floating dock plus (+) covers the primary or last row on almost every screen (statement import, settings, proposal "Approve preview", connection form). Add 96px bottom padding and a sticky action bar above the dock for the main button.
- Two stacked tab strips (5 top tabs + sub-pills, some scrolling with clipped chevrons) consume ~190px and shift position between screens. Make the sub-pills a fixed segmented control per section and collapse them on scroll.
- Small targets: checkboxes/toggles ≈20px, number steppers ≈16px, text links as actions ("Expand chart →"), 8px between a primary and its Cancel. Use 48px rows/switches, native numeric keypad (no steppers), and 24px gaps.
- Distinguish money states consistently: Balance (accounts), Reserve (protected), Safe to spend (forecast), Allowance (budget envelopes). Show them as a single strip on Overview/Accounts/Budgets so the owner can compare the same four numbers everywhere.
- Add the universal bar and a mini-browser hook on Money: search icon in the header answers "spent on food this month", "HDFC balance", "chai entries"; "Check price" in Decisions, Wishlist, Shopping list and Kite basket opens the floating browser, and the chat may only write a proposal (never pay).

## Top 10 changes for this area (ranked)
1. Collapse the review/approve chain into one bottom sheet with Approve/Edit/Reject, impact line and Undo snackbar; unify Inbox and To check (money-inbox, money-review, money-proposal*, money-spend-review-alias).
2. Merge Overview / Cash outlook / Cash forecast into one answer-first screen: Balance · Reserve · Safe-to-spend strip, interactive chart with a clipped y-axis and below-reserve shading (money-overview*, money-forecast*, money-spend-forecast-alias).
3. Rebuild Log money as a fast sheet (amount first, last-used chips, snackbar Undo) and make Entries a dense grouped list with filters and natural-language search (money-log, money-spend, money-entry*).
4. Add a verdict banner and "Check price in floating browser" to decisions, wishlist, shopping list and Kite basket (money-decision, money-decision-fixture, money-wishlist, money-shopping-list, money-kite-basket).
5. Remove sample/preview scaffolding and duplicate alias/created pages across the area; keep real destinations only (all *-created, *-alias, *-fixture, *-preview).
6. Turn the UPI handoff into a confirm sheet with hold-to-confirm and passkey, with a needs-action-first history (money-payment, money-execution, money-executions, money-payees).
7. Fix tap targets and the dock overlap: 48px switches/checkboxes, numeric keypads instead of steppers, sticky primary above the dock (money-rules, money-settings, money-connections, money-shopping-list, all forms).
8. Make Bills show "Needs you" first with Mark paid/swipe actions and a week in/out total; add pace and drill-in to Budgets (money-bills, money-budgets, aliases).
9. Statement import as a dense reconcile table with a vertical equation proof and one-sheet commit (money-statement, money-statement-commit, money-statement-fixture, money-import, money-imports-alias).
10. Chat permissions: lead with active grants, countdown, Revoke, and a standing "never pays / never sees card details" row (money-connections, money-chat-permissions).
