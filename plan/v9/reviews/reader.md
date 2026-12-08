## Reader — screen review

(Seen: all 29 DAY phone shots; NIGHT for reader-contents and reader-tools. Night: the scrim over the page behind the Contents sheet is too light, so the page title still competes with the sheet. The orange current-match highlight reads fine. Pink/rose small labels ("Reader", "Chapter 1 · Section 1.2") look dim on graphite; check them at 4.5:1.)

### reader-library · Library (also reader-empty, reader-import below)
- Purpose: Resume a book, search the library, add material.
- Keep: "Continue reading" hero with progress bar and a single Resume button; per-book status line ("Prepared · Chapter 1 · 25% read").
- Problems:
  - "Add material" (filled, top) and "Resume reading" (filled) are both primary on one screen, with the same weight.
  - The last row is cut off by the floating dock ("3 blocks · Exam on 1 February"). A crash-plan section sits under "Your books" and is easy to miss.
  - Rows show only a status string: no cover, no layer chips (Original / Explained / Crash), no reading time left. "Prepared" doesn't say which layers exist.
  - "Search titles and subjects" searches only titles. It does not reach inside the books or the web.
- Improve:
  - Demote "Add material" to a "+" icon in the header, or a FAB, so Resume is the only filled button.
  - Add a trailing "~35 min left" and small layer chips to each row; a swipe or long-press gives Mark done, Open Crash plan, Remove (with Undo snackbar).
  - Add bottom padding equal to dock height, and move "Study plans" above "Your books" when an exam is within 14 days.
  - Make the search field the universal bar scoped to the library: books by title, then "in text" hits, then "Search the web for…".
- AI hooks: a "Prepare with Claude" row on unprepared books ("chapter 6 of 9"); "Ask Claude what to read tonight" chip.
- Priority: P1 · Effort: M

### reader-empty · Library (empty)
- Purpose: First-run state with a way to add a book.
- Keep: Short copy, one primary, an example book, and a cross-link to path sources.
- Problems:
  - The "Lemma" top bar and the dock appear, but the empty card is the only content; the area below is a large void.
  - "Start with a PDF, EPUB, Markdown, or LaTeX file" omits arXiv, which the plan supports.
  - "Read the Topology example" is an outlined button of near-equal weight to the primary.
- Improve:
  - Add an "arXiv link or ID" field right in the card, plus "Paste a link from the Browser".
  - Show what the three layers are, with a three-line illustration under the card.
  - Turn the example into a text link below the primary.
- AI hooks: "Ask Claude for a reading list for <path>" as a third entry.
- Priority: P2 · Effort: S

### reader-import · Add reading material (sheet)
- Purpose: Choose a file and an optional study path.
- Keep: Bottom sheet, "file stays on your device" reassurance, formats hint.
- Problems:
  - The native "Choose File / no file selected" control is unstyled and about 28px tall in the visible part; it breaks the visual language.
  - "Cancel" is an outlined button of the same size as the primary and sits beside it.
  - The sheet opens over the dimmed hero, and its primary "Preview preparation" is the only action that sounds like a step, not an outcome.
  - No drag handle; no drop zone for iPad/web.
- Improve:
  - Replace the file input with a 56px tall "Choose a file" row with an icon, and on iPad/web add a drag-and-drop area.
  - Add tabs or chips: File · arXiv/URL · Camera scan.
  - Make Cancel a text button on the left with 48px target; label the primary "Add and prepare".
  - Add a grabber and swipe-down to dismiss.
- AI hooks: arXiv import from a page open in the mini-browser ("Send this page to Reader" from the browser's menu).
- Priority: P1 · Effort: M

### reader · Topology notes (reading, Original/Reading tabs)
- Purpose: Read one section; entry state of the reader.
- Keep: Serif body at about 17–18px, generous line height, centred formula block, "Page 2 of 3 · 40% read" in the header.
- Problems:
  - About 290px of vertical space (title, subtitle, tabs, four tool buttons) comes before the first line of text; the actual definition starts at y≈420 of 844.
  - Line length is fine (about 35 characters), but the card adds 33px of horizontal padding on top of 16px margin, so the measure is narrower than needed (about 70% of the width).
  - Title is repeated: header says "Topology notes", the page says "Topology notes" again.
  - The four tools are labelled buttons of about 60px; none of them is the action people want most, "Ask".
  - The header is not collapsing as you scroll.
- Improve:
  - Collapse title, subtitle and the tool row on scroll (show only the thin header with progress), and bring them back on scroll-up.
  - Replace the redundant page title with a slim one-line "§2 · Compactness" and a 3px progress line under the header.
  - Reduce card padding to 20px and drop the card border so the text runs nearly edge to edge on phone; add a type-size (A−/A+), font and line-spacing control in a "Display" sheet.
  - Put "Ask" first in the tool row, with a sticky "Ask" pill that appears at the bottom when text is selected.
- AI hooks: selection toolbar "Ask · Explain · Define · Highlight · Look up" (Look up opens the floating mini-browser with the term); a "Read with Claude" status chip in the header.
- Priority: P0 · Effort: M

### reader-reading · Complex Analysis (Original layer, section 1.2)
- Purpose: Read a section in the Original layer.
- Keep: "· 2 min" reading time in the section label; three layer tabs; display formula in a tinted block.
- Problems:
  - Layer tabs (Original / Explained / Crash plan) mix two kinds of thing: Crash plan is a plan, not a layer of this section.
  - The ability to ask about a passage is not visible anywhere on the screen.
  - Pink figure block at the bottom starts at the fold with no caption or alt text visible; figures are not tappable for "Explain".
  - Tab text in the unselected state (grey on paper) looks about 3.5:1.
- Improve:
  - Make the layer control a segmented control "Original · Explained · Crash" for this section, and move "Crash plan" to the Contents sheet and library.
  - Add a first-time hint under the first paragraph: "Select text to ask about it".
  - Add a caption and an "Ask about this figure" and "Circle part of it" affordance on every figure.
  - Darken inactive tab text to at least 4.5:1.
- AI hooks: annotation: the reader circles or draws on a figure (including interactive winding-number figure), and the shape plus the crop go to the chat as "explain this circled part"; the reply pins to that figure region.
- Priority: P0 · Effort: M

### reader-explained · Explained layer
- Purpose: Rewritten section for understanding.
- Keep: Short sub-headings ("Think of signed turns"), intuition before formula, visible layer tab state.
- Problems:
  - There is no "Written by Claude" mark or citation visible (the plan requires both on every generated paragraph).
  - No "Show original" one-tap control.
  - Header subtitle says "Chapter 1 · 25% read" but not the section, unlike other screens.
  - The same "Think of signed turns" block gives no way to tell which paragraph of the original it came from.
- Improve:
  - Add a "Written by Claude · from pp. 12–13" chip under the section label and a "Show original" toggle that splits the paragraph in place (inline, not by leaving the layer).
  - Add small "§1.2 ¶2" source chips at the end of paragraphs, tappable to peek the original in a half sheet.
  - Use the same subtitle format everywhere: "Ch 1 · §1.2 · The winding number".
- AI hooks: "Simpler / More rigorous / Another example" chips at the section end that go to the attached chat; stale-layer badge when the original was updated.
- Priority: P1 · Effort: M

### reader-original-pdf · Original PDF tab
- Purpose: See the original text, with page.
- Keep: Page counter in the section label ("Original PDF text · Page 2 of 3").
- Problems:
  - It is the same content layout as the Reading tab, differing only by a slightly warmer card and a label: it does not show the PDF page, so the tab name promises something the screen does not give (no figure, no layout, no page image).
  - Also no page thumbnail strip.
- Improve:
  - Show the real page image with selectable text overlay; add pinch-zoom and a page scrubber.
  - On iPad and web (>=900px), dock it beside the text as a split pane that scrolls in sync with the section.
  - Rename to "Page" until it is truly a page view.
- AI hooks: draw on the page and send the crop to the chat; open a cited arXiv reference in the mini-browser as a second pane on iPad.
- Priority: P1 · Effort: L

### reader-search · (reader-tools) Find in this section
- Purpose: Search inside the section.
- Keep: Match count "1 of 6", distinct current-match colour (orange) vs other matches (yellow), previous/next buttons.
- Problems:
  - The find panel is a full-height card that pushes the text down by about 220px: on a phone, the reader sees only 3 lines of text while searching.
  - Four buttons (prev, next, Done, clear icon) at different sizes; "1 of 6" is small grey text of about 11px.
  - Search is limited to this section; plan promises book and library search, "Theorem 3.2" labels and TeX.
  - Yellow highlight on dark text is fine, but orange with white text relies on colour alone to mark the current match.
- Improve:
  - Turn the panel into one slim sticky bar (field, "1/6", up/down chevrons, close) above the keyboard, as in Chrome's find-in-page.
  - Add a scope switch: This section · This book · Library, and show the results as a list sheet with context snippets.
  - Make the match count 14px and add an underline or border on the current match.
- AI hooks: no results → "Ask Claude where this is discussed"; a result row can be sent to the mini-browser as a web search.
- Priority: P1 · Effort: S

### reader-tools · Find panel open (Complex Analysis)
- Same screen as above (this is the family id for the shot of the section search with highlights); the same findings apply.
- Priority: P1 · Effort: S

### reader-contents · Contents (bottom sheet)
- Purpose: Jump to a section.
- Keep: Sheet with current-section marker (bookmark icon in rose), close button, previous/current/next labels.
- Problems:
  - It lists only 3 rows, labelled "Previous section / Current section / Next section" instead of the whole book; the plan promises reading time and state (done, skimmed, reading, skipped) per section and per layer.
  - No chapter hierarchy; sheet is only half-height with a big empty "Back to reading" button that duplicates the close X.
  - Rows are about 58px but the whole sheet is only used 40%.
  - Search does not exist in the sheet.
- Improve:
  - Show the full tree with collapsible chapters, "2 min" per row, a state glyph (done tick, half circle for reading, dash for skipped) and a progress bar per chapter; scroll the current row into view.
  - Drop the "Back to reading" button; allow a drag-to-expand sheet to full height with a filter field at the top.
  - Add a layer switch in the sheet header showing the time for each layer (Original 40 min · Explained 25 · Crash 4).
  - On iPad/web make it a permanent left column.
- AI hooks: "Ask Claude to prepare Crash for the unprepared chapters" row; long-press a row for "Summarise this section".
- Priority: P0 · Effort: M

### reader-topology-contents · Contents (Topology)
- Same sheet in the Topology book: "1 · Open covers / 2 · Compactness / 3 · A finite subcover argument". Same findings. In addition, the sheet is slightly taller, so the dimmed page and header look slightly different from the Complex Analysis version (the header drops the section subtitle). Make the two identical.
- Priority: P0 (shared with reader-contents) · Effort: M

### reader-marks · Marks and notes (Complex Analysis)
- Purpose: Bookmarks, highlights, notes.
- Keep: Bookmark row linking back to the passage; separate note box; "In this book" list.
- Problems:
  - There is no highlight list or colours (the plan has four colours), only one bookmark ("Example bookmark") and a free note for the section.
  - Marks are tied to the section, not to a quoted passage, so a note cannot show what it is about.
  - "Save note in this review" is odd wording for a real note.
  - The empty textarea is 100px, with a thin black border that does not match the rest of the input style; no placeholder contrast issue, but the border is darker than all other inputs.
  - "In this book" repeats navigation that is in Contents.
- Improve:
  - Group by type: Highlights (four-colour filter chips), Notes, Bookmarks; each row shows the quoted passage with a coloured bar, then the note text, then the section.
  - Add swipe to delete with Undo snackbar and tap to jump to the passage with a flash.
  - Add "Make a card" on every highlight (existing card proposals).
  - Rename the button "Save note" and autosave drafts; remove "In this book".
  - Add "Export notes" (Markdown) at the bottom.
- AI hooks: "Summarise my highlights" and "Ask Claude to quiz me on these"; the note field accepts "Ask Claude about this note".
- Priority: P0 · Effort: M

### reader-topology-marks · Marks and notes (Topology)
- Same as reader-marks. Same findings; keep both identical.
- Priority: P0 (shared) · Effort: M

### reader-ask · Ask about this section (Complex Analysis)
- Purpose: Question about the section, with a prepared example.
- Keep: Question in large type, "Reading context" row linking back to the section, clear return action.
- Problems:
  - This is a separate page, not an overlay on the passage: the reader loses the text while asking, which is the opposite of "ask about a selected passage".
  - There is no input: the only question is a fixed "Example question" and the primary is "Read example explanation". A real screen would be a composer, the selected quote and a send button.
  - The quote being asked about is not shown; only "Reading context: The winding number".
  - A large part of the screen (about 280px) is empty.
- Improve:
  - Make Ask a half-height bottom sheet over the reading view, with the selected passage quoted in a tinted block, a one-line field with Send, and chips ("Explain simply", "Why is this true?", "Give an example", "Where is this used?").
  - Keep the text visible above the sheet and highlight the passage.
  - Show the connection state: "Claude is reading along" or "No chat attached: opens Claude with your question already typed".
  - Add a mic and a camera icon (draw or photograph a figure).
- AI hooks: "Look up in browser" chip that opens the mini-browser with the selected term; "Circle on figure" mode.
- Priority: P0 · Effort: M

### reader-ask-reply · Example explanation (Complex Analysis)
- Purpose: The answer to the question.
- Keep: Question stays above the answer; the conclusion is bold; clear Return button.
- Problems:
  - The answer is not pinned to the passage: nothing shows where it will appear in the section once you return.
  - Body text (about 15px) is smaller than reading text; the bold last line looks like a heading.
  - No citation to pages or sections, no "Written by Claude" mark, no follow-up field.
  - Two big buttons stacked ("Return to this section", "Read question again") of 48px, the second does an unclear thing.
- Improve:
  - Show the answer as a margin note (pin icon plus "§1.2 ¶3") and on return scroll to the passage and open the note in a bottom drawer; add an answer count badge on the passage.
  - Add source chips ("From §1.2, p. 14"), a "Written by Claude" label and a follow-up field.
  - Replace "Read question again" with "Ask a follow-up"; add "Save as note" and "Make a card".
  - Raise answer text to the reading size.
- AI hooks: "Verify in a source" opens the cited arXiv or web page in the mini-browser beside the answer on iPad; "Explain with a figure" returns a draggable figure.
- Priority: P0 · Effort: M

### reader-topology-ask · Ask about this section (Topology)
- Same as reader-ask; same findings. The text only differs in the question. Keep identical.
- Priority: P0 (shared) · Effort: M

### reader-topology-ask-reply · Example explanation (Topology)
- Same as reader-ask-reply; same findings.
- Priority: P0 (shared) · Effort: M

### reader-previous · Section 1.1 (Cauchy's theorem)
- Purpose: Previous section view.
- Keep: Only the two actions that exist here (Contents, Bookmark); a "next" button with the target's name at the end.
- Problems:
  - The tool row loses Find and Marks on the first/last sections without explanation, so the layout shifts between sections (4 → 2 buttons, wider).
  - Tab "Explained · 1.2" is a cryptic label: it means the Explained layer exists for 1.2 but not this section.
  - The "next" button is a filled primary after a short card; there is no "Back to Library".
  - No end-of-section check or "mark as done".
- Improve:
  - Keep the four tools in every state; disable with a reason if unavailable.
  - Replace "Explained · 1.2" with a greyed "Explained" plus "Not written yet · Ask Claude to write it".
  - Add a bottom bar with ← previous title / next title →, and a swipe-left/right gesture, plus "Mark as read" state.
- AI hooks: "Write Explained for this section" button when missing.
- Priority: P1 · Effort: S

### reader-topology-previous · Section 1 (Open covers)
- Same as reader-previous; also here the saved-reading-position card sits under the "Compactness" button and shows "40% read · Saved at Compactness" while you are on section 1, which is confusing. Show it only when it differs from where you are, and as a "Jump to where you stopped" banner at the top.
- Priority: P1 · Effort: S

### reader-next · Section 1.2.1 (Counting turns)
- Purpose: Next section; the end of the book here.
- Keep: Worked example with the formula; "Back to Library" exit.
- Problems:
  - The bottom actions ("The winding number" previous and "Back to Library") are stacked, and the second is cut off by the viewport.
  - Superscript in inline formula "e^it" is tiny and collides with the line spacing (line 2 has a taller gap than lines 3–4).
  - There is no completion moment: the last section ends with no "Done", no time read, no suggestion (quick check, Crash plan).
  - Tab shows "Explained · 1.2" again.
- Improve:
  - End the book/chapter with a completion card: "Chapter done · 14 min", a 3-question quick check, and "Add to crash plan".
  - Render inline maths with KaTeX at full size, with a fixed line height.
  - Put previous and next in one row, 48px, equal width.
- AI hooks: "Quiz me on this chapter" through the attached chat; the mini-browser for "Winding number" Wikipedia look-up.
- Priority: P1 · Effort: M

### reader-topology-next · Section 3 (A finite subcover argument)
- Same as reader-next: previous and "Back to Library" on one row here (good). No completion card, same findings.
- Priority: P1 · Effort: S

### reader-topology-tools · Find in Compactness
- Same as reader-search: heavy panel, current match only shown by orange fill. Note the match "Compact" in the title is split mid-word ("Compactness") with a white-on-orange chip that cuts the word visually; show whole-word context.
- Priority: P1 · Effort: S

### reader-crash-plan · Crash plan (saved)
- Purpose: Time-boxed plan to the exam with blocks and a quick check.
- Keep: Three-number summary (Blocks complete 0 of 3 · Time remaining 2 h · Exam date 1 Feb), blocks with state and minutes, quick check at the end.
- Problems:
  - "Exam date" shows "1 Feb" but the subtitle says "1 February 2027 · 15:30 IST": date appears twice, the stat cell does not show days left, which is what matters.
  - The block list has no times, no start button, and the three blocks do not sum to the "2 h" (45 + 35 + 25 = 105 min), without explanation.
  - The quick check radio options ("Zero / One / Two") are chips with circles; the circles are small (about 18px) and the chips have no spacing from the "Check answer" button.
  - "Check understanding" is detached from the paragraph it tests; the plan says each check links to its paragraph.
  - "Replan" is an outlined button above the data, as strong as any primary.
- Improve:
  - Lead with "Next: The winding number · 45 min · Start" as a single primary, then the list; show "9 days left" in the stat.
  - Show each block's slot ("Today 18:00–18:45") with an "Add to calendar" and a skip control (swipe).
  - Show a "Linked to §1.2 ¶3" chip on the check, with "Read the example" opening a half sheet of the paragraph.
  - Make options full-width rows of 48px with the radio at the left.
  - Move Replan to a "…" menu in the header.
- AI hooks: "Ask Claude to refine the plan"; "Add quick checks" through the chat.
- Priority: P1 · Effort: M

### reader-plan-checked · Crash plan (after answering)
- Purpose: Result of the quick check and the next block.
- Keep: Green "Correct · Two turns" panel with a tick and a one-line reason; next block as a card with its time.
- Problems:
  - Correct state uses green text plus a tick (good), but the panel border and text colours are olive on paper (about 4:1).
  - The Next block card has two big stacked buttons; "Revisit the worked example" is outlined at the same size as the primary.
  - The plan summary is cut off at the bottom ("Plan summary" heading only).
  - There is no way to see which answer was chosen, or the answers history.
- Improve:
  - Use a darker green (>=4.5:1) and add an aria-live announcement of the result.
  - Show the chosen option with a tick at the end of the question, plus a compact "3 of 4 checks correct" counter.
  - Put "Revisit" as a text link; keep one primary.
  - On a wrong answer, link to the exact paragraph and open it in a sheet with the sentence highlighted.
- AI hooks: "Explain why I was wrong" sends the question and answer to the chat.
- Priority: P1 · Effort: S

### reader-plan-new · New crash plan
- Purpose: Create a plan from the exam date and time available.
- Keep: Plain four-field form; the scope helper text explains what each option includes.
- Problems:
  - The browser's date input ("02 / 01 / 2027") is ambiguous (1 Feb vs 2 Jan) and a tiny native control.
  - Minutes field takes 120 with tiny stepper arrows (about 12px); hours would be natural.
  - "Back to the saved plan" is an outlined button above the primary, so the Preview button is last and below the fold on a smaller phone.
  - No link to an exam on a path, though the plan says plans can link to one.
- Improve:
  - Use a calendar picker with the weekday and a "in 55 days" line; add quick chips for "2 h · 4 h · A weekend".
  - Replace minutes with a duration stepper (± 15 min) with a total preview "Fits 6 of 9 sections".
  - Pick an exam from the path (list from Calendar/Deadlines) instead of typing a date.
  - Make the primary sticky at the bottom; make Back a header back arrow.
- AI hooks: "Let Claude draft this plan" filling the fields from the syllabus on the path.
- Priority: P2 · Effort: S

### reader-source-pending · Prepare reading material (import preview)
- Purpose: The state while a file waits for text preparation.
- Keep: Explanatory status card with a clock icon; "While you wait" gives useful alternatives.
- Problems:
  - "Waiting for text preparation … The example stays queued in this review" explains nothing about who prepares it or how long; there is no progress, no action.
  - No retry or cancel; no way to prepare it now by asking Claude.
  - Header shows "Import preview" but the back arrow here is a chevron, other reader screens use an arrow (inconsistent).
  - "Source details" key/values are 12px grey labels against bold values (good) but "Real Analysis" and "6 pages" lack units/size (MB).
- Improve:
  - Add a primary "Ask Claude to transcribe it" (opens the chat with the file ready) and a secondary "Cancel import"; show a stepper: Added → Transcribed → Structured → Ready.
  - Show the file size and an estimated time and a notification toggle "Tell me when ready".
  - Unify the back control with the other reader screens.
- AI hooks: "Read with Claude" starts transcription page by page with save_pages and shows "page 3 of 6" live.
- Priority: P1 · Effort: S

### source-manager · Manage sources
- Purpose: List a path's documents and their preparation state.
- Keep: Clear states per row (Needs checking, Awaiting transcription, Awaiting structure); the summary table (Prepared pages · To check).
- Problems:
  - "Weekly analysis lecture notes" and "Lecture 8: continuity" use the book icon and have no chevron, so they look inert; two rows are not tappable and nothing explains why.
  - "Sizes unavailable · 4 sources" is a row that tells the owner nothing.
  - "Add to the collection → Import reading material" is cut off by the dock.
  - The row icon is the same for books, notes, slides and problems, though the type text is the only differentiator.
- Improve:
  - Use type icons (book, notes, slides, problem sheet) and a coloured status chip; make all rows open a detail or an action sheet (Transcribe, Open, Remove).
  - Delete the "Sizes unavailable" row.
  - Move "Import reading material" up as a primary at the top ("+ Add source") and add dock padding.
  - Support swipe actions and search-in-list when there are more than 6 items.
- AI hooks: "Ask Claude to transcribe all pending" with a count.
- Priority: P1 · Effort: S

### source-reader · Principles of Mathematical Analysis (source page)
- Purpose: Read a transcribed source page.
- Keep: Page label "Prepared example · Page 1 of 342", clear transcription typography with formula.
- Problems:
  - Header title says "Reader" while the checked/editing variants say "Source reader": naming differs.
  - Illustrated background (the shell) is peeking through at the bottom-left under the dock and overlaps the "Page record" table, hurting contrast of the "Prepared" row text.
  - There is no page navigation (page 1 of 342) and no way to see the scan image next to the transcription.
  - "Page record" is below the fold.
- Improve:
  - Add a sticky bottom bar: ← page, "1 / 342" (tap to jump), page →; show the scan thumbnail as a toggle or a split view on iPad.
  - Mask the illustration behind content (solid card behind the table) and add dock padding.
  - Use one header title "Source reader" in all three states.
- AI hooks: "Ask about this page" and "Check transcription with Claude" (compare to the scan).
- Priority: P1 · Effort: M

### source-checked · Source reader (Page 1 checked)
- Purpose: Confirmation that the page is verified.
- Keep: The green confirmation card with a tick and text; same reading card below.
- Problems:
  - The confirmation stays at the top and pushes the text down by 90px; no auto-dismiss or Undo.
  - Green text on pale green is low-contrast (about 4:1).
  - "ready to use in Study" has no link to Study.
- Improve:
  - Show it as a snackbar with "Undo" and "Open in Study", then leave a small "Checked" chip on the page label.
  - Use a darker green; make the tick not the sole cue by also writing "Checked" in the label.
- AI hooks: none.
- Priority: P2 · Effort: S

### source-edit · Edit prepared page (sheet)
- Purpose: Fix a transcription and mark it checked.
- Keep: Checkbox "I checked this text against the example" before the save; sheet pattern.
- Problems:
  - The textarea shows only 3 lines (about 100px) inside a sheet: you cannot see the formulas or compare to the scan.
  - The select "Read the example passage" is a dropdown with no label; unclear what it picks.
  - "Cancel" and "Save checked text" are adjacent at the same size; Save is disabled-looking until the checkbox is ticked, and no hint tells you that.
  - No scan image to check against.
- Improve:
  - Make the edit a full-screen editor on phone: scan image on top (pinch-zoom), text below; on iPad side by side.
  - Add a visible label to the select; show a TeX preview under the textarea.
  - Disable Save with helper text "Tick the box to save"; keep the Cancel as a text button 48px away.
  - Keep a dirty-state guard with Undo snackbar rather than a confirm.
- AI hooks: "Re-transcribe this page with Claude" and "Highlight uncertain symbols" ([illegible] markers).
- Priority: P1 · Effort: M

## Area-wide patterns (max 8 bullets)
- Ask is a separate page with a fixed example question, not a sheet on the selected passage. Make selection the entry (toolbar: Ask · Explain · Look up · Highlight), and pin every answer to a quoted anchor with a margin marker.
- The reader chrome (title, subtitle, tabs, four tool buttons) uses about 300px of 844 before text. Collapse on scroll, fold the tools into a bottom bar, and add display controls (size, font, spacing, margins, theme).
- Layers are shown as tabs that mix Original/Explained with Crash plan, and the tabs carry cryptic suffixes ("Explained · 1.2"). Use a segmented control for the layers and show missing layers with a "Write with Claude" action; always show "Written by Claude" and page citations on generated text.
- Every filled/outlined pair stacked or side by side (Return/Read again, Revisit/Continue, Cancel/Save) has near-equal weight; use one primary and text links for the rest.
- Floating mini-browser: add "Look up" on selection (definitions, Wikipedia, MathWorld), tappable references/arXiv citations opening in the mini-browser, side-by-side on iPad (>=900 px), and "Send page to Reader" from the browser. Keep the book position visible behind it.
- Annotation: a "Circle / draw" mode for figures and PDF pages (Pencil on iPad) that sends a crop and the stroke to the attached chat and pins the answer to the figure.
- The dock covers the last rows on Library, Import preview, Manage sources and Source reader. Add dock-height bottom padding. Hide the dock on the immersive reading and while a sheet is open (already done on reading).
- Contents, Marks and Find are paged panels with little data (three rows). Make them real tools: full tree with times and states, highlight lists with colours and cards, and a slim find bar with book-wide and library scope; keep them as permanent side panes at 900 px and above.

## Top 10 changes for this area (ranked, one line each, with family ids)
1. Replace the Ask page with a selection toolbar and a half-height Ask sheet on the passage, quoting it, with chips and a field (reader-ask, reader-topology-ask, reader).
2. Pin answers to the passage as margin notes with source chips and "Written by Claude", and add follow-up and "Save as note / Make a card" (reader-ask-reply, reader-topology-ask-reply).
3. Collapse the reader header and tool row on scroll, add display controls and tighten card padding to widen the measure (reader, reader-reading, reader-explained, reader-original-pdf).
4. Floating mini-browser from "Look up" on a selection and from tappable references; side-by-side on iPad (reader-reading, reader-explained, reader-ask-reply).
5. Circle/draw annotation on figures and PDF pages, sending the crop to the chat and pinning the reply (reader-reading, reader-original-pdf, source-edit).
6. Real Contents tree with reading time per layer, section state glyphs, chapter progress, and a permanent left pane on wide screens (reader-contents, reader-topology-contents).
7. Marks that list highlights with four colours, quoted passage, jump-to, swipe delete with Undo, Make a card (reader-marks, reader-topology-marks).
8. One-bar Chrome-style find with book and library scope (reader-tools, reader-topology-tools).
9. Crash plan: lead with the next block and Start, show days left and slots, link each quick check to its paragraph (reader-crash-plan, reader-plan-checked, reader-plan-new).
10. Library and import: one primary per screen, arXiv/URL entry, per-row time left and layer chips, dock padding, a "Transcribe with Claude" action on pending items (reader-library, reader-empty, reader-import, reader-source-pending, source-manager, source-reader).
