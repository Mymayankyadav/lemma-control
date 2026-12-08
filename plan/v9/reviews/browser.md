## Browser and Claude — screen review

Reviewer notes: 61 DAY captures read; NIGHT read for 8 (drive, payment, private-home, bookmarks, personal-tabs, find, handoff-sent-ipad, plus checks). Wide captures exist only for the two handoff screens (iPad/web shows a 204px sidebar: Personal/Private, Tabs, Library, Assistant, Back to workspace) so wide review is mostly extrapolated from that shell. Night contrast looked fine everywhere sampled (pink on graphite buttons carry dark text, OK).
Shared Chrome gaps (not repeated per screen unless relevant): no forward button anywhere in reach (bottom bar is Back · tab-count · Ask · ⋯ only; Private drops Ask and adds +); no reload/share on the bar; no swipe-on-toolbar to change tab, no pull-to-refresh, no long-press link/image menu, no text-selection actions, no reading mode/translate/listen/per-site zoom, no biometric lock on Private, no QR share, no Chrome-style "Clear browsing data" time range, no tabs from other devices, no tab groups/search/close-all, no download progress/pause.

### life-browser · New tab
- Purpose: Personal new-tab page: search, shortcuts, Continue reading, Drive tasks.
- Keep: shortcut row, "Continue reading" with progress bar, Drive request surfaced on the home page.
- Problems:
  - Two search fields stacked (in-card "Search the web or enter an address" and the bottom "Search or enter address"): same job twice, 16px apart in tab order.
  - The big hero card (title + illustration) pushes real content (Continue reading, Drive tasks) below the fold; the Drive card is cut by the bottom bar.
  - Shortcuts are only 4 fixed ones (Understory, Nursery, Bookmarks, Drive tasks) mixing sites and tools; no "most visited", no recent tabs, no Downloads/History entry (Chrome NTP has Most visited tiles, Recent tabs, Tabs from other devices).
  - "Waiting for you" chip is amber on pale amber with small text; the one time-limited request (45s expiry) looks like a normal list card.
- Improve:
  - Remove the in-card search; make the bottom omnibox the single field and focus it on tap anywhere in the hero (keep an on-page field only when the toolbar is hidden).
  - Collapse the hero to a one-line header; lead with a "Needs you" strip (Drive approvals) above shortcuts, then Continue reading.
  - Replace the 4 static tiles with Most-visited/pinned tiles (long-press to edit/remove) plus a Library row (Bookmarks, History, Downloads, Pinned answers).
  - Add a "Tabs from your other devices" row (Pixel 8 / iPad) linking to the handoff screen.
  - Make the Drive approval card carry an Allow once / Block inline when expiry <60s, with a countdown.
- AI hooks:
  - Quick chips under the omnibox: "Ask Claude", "Research a topic", "Summarise my open tabs".
  - Universal bar here should also search Lemma data (cards, notes, history, money).
- Priority: P1 · Effort: M

### browser-open-phone · Continue on phone
- Purpose: iPad/web view that hands the current tab to the phone.
- Keep: tab thumbnail with title, device card, pending Drive request surfaced.
- Problems:
  - Name is confusing: screen is titled "Continue on phone" yet shown on phone chrome; "Open Browser" on "This device" implies nothing is sent.
  - No choice of destination when several devices exist; no QR/"Send to device" alternative; no result feedback (sent state is another full page).
  - The "Also on your phone" Drive card sits under the fold, repeating the New-tab card.
- Improve:
  - Turn into a bottom sheet "Send tab to…" (Chrome "Send to your devices"): device list with radio rows, primary "Send", and "Show QR code" secondary.
  - After send, show a snackbar "Sent to Pixel 8 · Undo" instead of a new page.
  - Drop the Drive card from this screen; show only a badge on the device row when requests are waiting.
- AI hooks: "Also send a summary to my phone notes" toggle.
- Priority: P2 · Effort: M

### browser-handoff-sent · Tab sent to phone (iPad/web)
- Purpose: confirmation that the tab was prepared for the Pixel 8.
- Keep: wide shell with sidebar, Back to Browser plus primary action pair.
- Problems:
  - Headline "Handoff preview for Pixel 8" with a tick icon reads like a draft, not a success; primary button "Open Pixel 8 tab preview" repeats the title and its label shows a stray strike-through artefact in day mode at right edge.
  - Card uses ~680px in the middle of a 1180px canvas; the rest is empty while the sidebar tab list is where the user wants to go next.
  - Address bar says "Search or enter address" though no page is loaded; a Back arrow and ⋯ appear but the page's actual URL is nowhere.
- Improve:
  - Retitle "Sent to Pixel 8" with success tick; secondary "Open on this device instead"; primary becomes "Done".
  - Replace the full page with a toast/inline banner above the page and keep the page visible (wide).
  - Show the page's URL in the omnibox and the active tab highlighted in the sidebar (currently no selection state in Tabs list).
- Priority: P2 · Effort: S

### more · More
- Purpose: hub of spaces with a Browser and Claude card on top.
- Keep: Browser card with two actions; list rows 56px tall.
- Problems:
  - The Browser card repeats the dock's Browser item and gives "Drive tasks" as an outline button with no count of waiting requests.
  - The "More" search icon at top right is decorative-looking (sits on a paper illustration, ~20px target).
  - Rows have no badges; Browser dock icon is the same globe as the card.
- Improve:
  - Swap the card for a live status row: "1 Drive request waiting · Review" only when something needs attention; otherwise hide it (dock already opens Browser).
  - Make the search a 48px field at the top that triggers the universal bar.
  - Add trailing counters (Tasks due, Reader in progress) for scannability.
- AI hooks: universal bar entry ("Ask or search everything").
- Priority: P2 · Effort: S

### more-notebook · Notebook
- Purpose: quick notes list with New note.
- Keep: single note card with link back to source guide.
- Problems:
  - Page is 80% empty with one card; "Back to More" is a bordered button under the content where Android Back already works.
  - "New note" in the top-right sits over the background art; no search, no sorting.
  - Note card has no date, source or edit affordance.
- Improve:
  - Remove "Back to More"; use the system/header back.
  - Add search + date line + source chip; swipe-to-delete with Undo snackbar.
  - Make "New note" a bottom-right FAB so it stays in thumb reach.
- AI hooks: "Summarise notes" and "Make cards from this note" overflow actions.
- Priority: P2 · Effort: S

### native-address · Address and search
- Purpose: full-page search/omnibox with suggestions.
- Keep: clear icon, suggestion list mixing site, search, Ask, and open tab.
- Problems:
  - Takes over a whole page ("Search the web", "Back to Browser") instead of an omnibox overlay; the field is in the page body and the bottom toolbar loses the Ask button.
  - Helper line "Search the addresses and pages prepared for this preview" is review-prototype copy, not product copy.
  - Suggestions have no grouping (history, bookmarks, tabs, web), no inline autocomplete, no per-row "fill into field" arrow, no swipe/long-press to remove, no paste-and-go, no voice or lens, no search-engine chip.
  - The clear (⌫) icon is ~20px and merges with the text; Search button is the only primary but keyboard Enter handling is undefined here; the keyboard (not shown) would hide the list and bottom bar.
- Improve:
  - Make the omnibox live at the bottom with the suggestions as a sheet above the keyboard; show the URL selected on focus.
  - Group suggestions: "Open tabs", "Bookmarks", "History", "Search suggestions", "Ask Claude"; add inline autocomplete and a ↖ fill arrow on each row; long-press row to delete from history.
  - Add clipboard chip "Go to copied link" and a mic/camera (image search) icon; make clear 48px.
  - Put "Ask about this page" as a distinct, last row only when a chat is attached.
- AI hooks: this is the universal bar: add Lemma results (cards, notes, money "spent on food this month") in separate groups with "/" command prefix.
- Priority: P0 · Effort: M

### native-approval · Drive approval (Open Fieldwork Nursery?)
- Purpose: owner decides whether Claude may open a new site.
- Keep: clear question title, task/site/access table, reassurance that orders and payments stay with the owner, expiry badge.
- Problems:
  - Expiry is "Expires in 45 sec" in small grey; the owner can lose the request while reading; no visible countdown ring.
  - "Block site" (outline) and "Allow once" (filled) are both ~44px tall and side by side; the destructive/deny action has less weight than the allow action: fine for security but the close ✕ in the header is a third, ambiguous option (does it deny, defer or dismiss?).
  - Options are only Once/Block: no "Allow for this task", no "Ask me every time", no "Why this site?" source of recommendation.
  - Stop (□) in the top band is a 24px glyph with no label; owner under time pressure cannot tell it ends the whole session.
  - Page behind is dimmed but still partly legible; fine, but the banner "Claude is paused" duplicates sheet state.
- Improve:
  - Add a thin countdown bar under the badge and announce it to screen readers; define ✕ as "Decide later" and label it.
  - Keep Block site left, Allow once right; add a text link "Allow for this task" below and a "Why?" disclosure with Claude's reason and the URL in full (not only host).
  - Label the stop button "Stop" with icon, 48px, and put it in the band consistently across Drive screens.
  - Keep the security copy ("You'll review any order or payment") but make it the first line under the title.
- AI hooks: "Ask Claude why this site" inline.
- Priority: P0 · Effort: S

### native-ask-answer · Attached chat answer
- Purpose: show Claude's answer to a page question.
- Keep: question echoed, answer in a card with a source chip, Pin/Copy/Follow up row.
- Problems:
  - Whole page replaced; the article that was being asked about is gone, "Back to page" is a small text link at top right (~96x30).
  - The answer cannot be cited back into the page (no highlight on the page of the passage used).
  - Actions row: Pin (filled), Copy, Follow up all similar weight; no Share, Regenerate, "Open in Claude chat".
  - Follow-up needs another page (Ask attached chat).
- Improve:
  - Show answers in a half-height bottom sheet (peek/half/full, draggable) over the live page; keep a compact omnibox visible; keep the page scroll-linked.
  - Make the source chip jump to and highlight the passage on the page.
  - Put a persistent follow-up input at the bottom of the sheet; move Pin/Copy/Share to a row of icon buttons with labels.
  - Offer "Open full chat" at the sheet's top-right.
- AI hooks: quick action chips (Explain simpler, Make cards, Compare with another tab).
- Priority: P0 · Effort: L

### native-ask-attached · Ask attached chat
- Purpose: compose a question with the current tab as context.
- Keep: context card clearly listing tab + chat provider with Change, privacy line.
- Problems:
  - Full page for a one-field form; context rows duplicate each other (tab with ✓ tick, provider Change).
  - Textarea starts pre-filled with a sample question; no suggestions, no attach selection/image, no voice.
  - Buttons: "Send question" primary and "Pinned answers" secondary at the same width/row; Pinned answers is a navigation, not an action on this form.
  - "Your browser history stays separate" is below the fold, small grey, 12px.
- Improve:
  - Replace with a bottom composer sheet: input field + send, chips (Summarise, Explain selection, Ask about image, Circle to ask, Compare tabs, Research this) above the keyboard.
  - Show context as small removable chips (page, selection, image) with a tap to include/exclude whole page text.
  - Move Pinned answers to the sheet's overflow.
  - Keep the privacy line as a one-line note directly under the composer.
- AI hooks: selection-aware ("Explain selection" when text selected); image long-press "Ask about image".
- Priority: P0 · Effort: L

### native-ask-chatgpt · Ask attached ChatGPT
- Purpose: same as above for the ChatGPT provider (prototype sample).
- Keep: same layout, consistent with Claude version.
- Problems:
  - Copy exposes prototype internals ("This review has one prepared answer. Custom drafts stay in this preview"), two buttons "Open sample answer" / "Use sample question" are confusing.
  - Provider icon for ChatGPT is a chat-bubble glyph in a green tile, readable; but ✓ and Change look different from the Claude page (spacing).
- Improve:
  - Strip prototype copy before shipping; keep one send button.
  - Share a single composer component with Claude (provider switch as a chip in the composer header).
- AI hooks: provider chip with "No chat attached → open provider app with question prefilled" fallback described in plan §7.
- Priority: P2 · Effort: S

### native-ask-chatgpt-answer · ChatGPT answer
- Purpose: show ChatGPT's answer.
- Keep: parity with Claude answer layout.
- Problems:
  - Same takeover problem; "Back to Understory" text link is the only way back; the action chip "Question" label is ambiguous (follow-up? edit?).
  - Actions row buttons squeezed (Pin answer, Copy, Question) at 38px height.
- Improve:
  - Same bottom-sheet answer treatment as native-ask-answer; rename "Question" to "Follow up"; make action buttons 48px.
  - Show "Sample answer" as a visible badge so it cannot be mistaken for a real model reply.
- AI hooks: same as native-ask-answer.
- Priority: P1 · Effort: S

### native-ask-chatgpt-pinned · ChatGPT answer pinned
- Purpose: confirmation after pinning, shown in Pinned answers list.
- Keep: inline "Answer pinned." confirmation, search field.
- Problems:
  - Confirmation is a persistent grey strip that shifts the list down; should be a snackbar with Undo.
  - The third row ("What to check before watering") has no icon and no excerpt, misaligned with rows above (text starts at 29px vs 77px).
  - Duplicate title "Start with a moth orchid" from Claude and ChatGPT lists with no differentiator beyond provider text 11px.
- Improve:
  - Use a snackbar "Pinned · Undo / View" and keep the page where the user was.
  - Give every row the icon tile and a 2-line excerpt; show provider as a coloured chip and date.
  - Allow grouping by page (Understory field guide) and swipe-to-remove with Undo (instead of × needing precise tap).
- AI hooks: "Ask across pinned answers".
- Priority: P2 · Effort: S

### native-ask-pinned · Answer pinned
- Purpose: same as above for Claude's answer.
- Keep: list with one-line excerpt.
- Problems:
  - Near-duplicate of native-ask-chatgpt-pinned; the "What to check before watering" row again lacks icon and misaligns.
  - × buttons (~20px glyph) on every row are a delete with no confirm or Undo.
- Improve:
  - Same as above; replace × with swipe + long-press menu (Open page, Copy, Share, Delete).
- Priority: P2 · Effort: S

### native-ask-pins · Pinned answers
- Purpose: browse saved answers.
- Keep: Ask a question button, search, rows with provider/source.
- Problems:
  - The toolbar still shows Ask here while the page's own Ask a question button duplicates it.
  - No sort/filter by provider/page; rows have × delete with no undo.
  - Search field is plain text, no result count/empty state.
- Improve:
  - Remove the in-page Ask button; rely on toolbar Ask.
  - Add filter chips (All, Claude, ChatGPT, This site); date separators.
  - Tap a row to open full answer in the sheet; swipe to delete with Undo snackbar.
- AI hooks: "Turn pinned answers into cards" in row overflow.
- Priority: P2 · Effort: S

### native-ask-pins-empty · Pinned answers · Empty
- Purpose: empty state.
- Keep: clear explanation and a single action.
- Problems:
  - Icon is a generic envelope-like glyph; copy "Pin an answer from an attached chat" does not say how.
  - Bottom toolbar has no Ask, so the primary button "Ask about this page" is the only way yet there may be no page.
- Improve:
  - Show a mini diagram: question → answer → pin icon; button "Ask about this page" only when a tab exists, otherwise "Open a page".
- Priority: P2 · Effort: S

### native-ask-providers · Ask without an attached chat
- Purpose: choose Claude or ChatGPT when none is attached.
- Keep: provider list with chevrons; plain-language privacy note ("provider receives your question and the page's contents").
- Problems:
  - Title "Ask about this page" is the same as the pinned-empty button; choice sits behind two screens before a question can be typed.
  - Privacy warning is in a small grey box with a lock icon; it is the key consent but looks like footnote.
  - Both providers described identically ("Attach a conversation to this tab"); no remembered default.
- Improve:
  - Remember the last provider and default to it; show provider picker only as a chip in the composer sheet.
  - Make the consent line a checkbox row first time ("Share this page's text with Claude"), then collapse to a small chip with an eye icon to preview what is shared.
  - Offer "Use my Claude app (opens with question)" as the free fallback (plan §7).
- AI hooks: pick context scope: page, selection, screenshot.
- Priority: P1 · Effort: M

### native-bookmark-edit · Save bookmark
- Purpose: save current page with name, address, folder.
- Keep: simple fields, primary Save, Cancel.
- Problems:
  - Full page for a 3-field form; Chrome uses a bottom sheet with star toggle and instant save.
  - Address field truncates after the path (https://…/notes/north-w…); no copy or edit-friendly view.
  - Folder is a select with no "New folder"; Cancel is a bare text button right of Save (≈88px away, ~30px high).
  - No Reading list toggle even though the Reading list folder exists.
- Improve:
  - Tapping the ⋯ ▸ "Save page" should save instantly, showing a snackbar "Saved to Houseplants · Edit · Undo"; Edit opens this as a bottom sheet.
  - Add "New folder" row in the folder picker and an "Add to Reading list" toggle; make Cancel 48px.
  - Collapse Address behind "Details" or make it multi-line.
- AI hooks: "Suggest name and folder" (Claude proposes).
- Priority: P1 · Effort: M

### native-bookmark-edit-care · Edit watering bookmark
- Purpose: edit existing bookmark.
- Keep: same form.
- Problems: no Delete or Move/Share; the only exit is Cancel; address cut at "root-ca…".
- Improve: add "Delete bookmark" (red text, with Undo snackbar), "Open in new tab"; make it a sheet; show favicon/thumbnail.
- Priority: P2 · Effort: S

### native-bookmark-edit-nursery · Edit nursery bookmark
- Purpose: edit existing bookmark for a store page.
- Keep: same form.
- Problems: same as care; plus price/availability changes (₹1,250) cannot be tracked.
- Improve: same as above; add "Watch for price change" toggle (behind flag).
- AI hooks: "Notify me when price drops below ₹1,100 (Claude checks)" read-only lookup.
- Priority: P2 · Effort: S

### native-bookmark-folder · Bookmarks · Houseplants
- Purpose: bookmarks in one folder.
- Keep: folder title with count, search, rows with favicon tiles.
- Problems:
  - Header button "All bookmarks" is bordered at top-right on the art; the pencil icon (≈20px) is the only row action; no multiselect, no move, no reorder.
  - No sort, no "Open all in tabs", no folder-level actions (rename, delete).
  - Tapping row behaviour is unclear next to pencil.
- Improve:
  - Use header back arrow instead of "All bookmarks"; add ⋯ for folder actions.
  - Replace the pencil with a ⋮ per row (Edit, Move, Open in new tab, Share, Delete) and support long-press multi-select with a bottom action bar.
  - Show last visited date; allow drag reorder.
- AI hooks: "Summarise this folder / Compare these pages" on folder.
- Priority: P1 · Effort: M

### native-bookmark-reading · Bookmarks · Reading list
- Purpose: reading list with film and care notes.
- Keep: item types shown through icons (leaf, play, book), duration metadata.
- Problems:
  - Rows have chevrons not unread/read state; no offline download state; no mark-as-read swipe.
  - Header button "All bookmarks" with arrow is back-like but styled as an action.
- Improve:
  - Split Unread / Read with swipe to mark; show "Available offline" check; add a "Listen" icon on text items (listen-to-page).
  - Header back arrow instead of the bordered button.
- AI hooks: "Summarise my reading list" and queue to Reader.
- Priority: P2 · Effort: M

### native-bookmarks · Bookmarks
- Purpose: bookmarks hub.
- Keep: folder list with counts, recently saved list, Save current page action.
- Problems:
  - Same pencil-only affordance; "Recently saved" duplicates the folder content with no differentiation; no search scope toggle (folders vs all).
  - "Save current page" primary at top-right is far from thumbs and ambiguous if no page is open.
  - No Mobile/Desktop/Other devices roots like Chrome; no Reading list in the same list as folders (it is a folder).
- Improve:
  - Move "Save current page" to the ⋯ menu/toolbar star, and use a "New folder" FAB here.
  - Make search global: results grouped by Bookmarks/History/Tabs.
  - Show favicons and long-press to select; add sort (Newest, A–Z).
- AI hooks: "Find that page about orchids' roots" natural-language search.
- Priority: P1 · Effort: M

### native-browser-fullscreen · Full-screen browser fixture
- Purpose: full-screen video from the article.
- Keep: PiP and full-screen controls, scrub bar with times, big play.
- Problems:
  - Not really full-screen: title text and large header remain; the layout is portrait with controls near bottom (good) but there is no skip ±10s, speed, captions, cast, or rotate-lock.
  - Close ✕ (top right, 48px) is clear; volume button toggles mute but no slider.
  - Scrub thumb 16px; seek hard on touch.
- Improve:
  - Add double-tap ±10s, speed chip, captions, lock-orientation; enlarge scrub thumb to 28px and add time preview.
  - Hide the title/description after 3s of playing.
- AI hooks: "Ask about this moment" (pauses, captures frame/subtitles) and "Save clip legitimately" only where site allows (download control).
- Priority: P2 · Effort: M

### native-browser-menu · Personal tab menu
- Purpose: browser menu bottom sheet.
- Keep: top row of 4 quick actions (Save page, Copy link, Find, Reload), list of Library items.
- Problems:
  - Mixes page actions with navigation to Library; "Back to workspace" appears first (an app-level exit above bookmarks), which is the most dangerous mis-tap for a browser user.
  - Missing: New tab, New private tab, Share, Forward, Add to Home screen, Translate, Reader mode, Zoom, Print/Save as PDF, Settings, Site settings, Clear data.
  - "Desktop site" check box is a 16px square (not 48px target).
  - List is 9 rows: scrolls; Ask isn't here. No quick row for Forward/Reload/Star/Download as in Chrome's top icon row.
- Improve:
  - Top row of icons: Forward, Reload (Stop while loading), Bookmark star, Share (with QR in share sheet), Downloads.
  - Group below: New tab, New Private tab, History, Bookmarks, Downloads; then Page tools (Find, Zoom/Text size, Desktop site switch, Reader mode, Translate, Listen, Add to Home screen, Save as PDF); then Assistant (Ask, Pinned answers, Drive, Memories); "Back to workspace" last.
  - Use a switch for Desktop site (48px) and show a persistent chip when active.
- AI hooks: "Summarise page", "Explain selection" at top of Assistant group.
- Priority: P0 · Effort: M

### native-browser-pip · Picture-in-picture field film
- Purpose: in-page mini player while scrolling the article.
- Keep: video floats over the article; fullscreen and close controls.
- Problems:
  - PiP overlay covers article text (text "A nor…" cut off) and is a fixed rectangle, not draggable or resizable; it is also inside the page (not true system PiP).
  - Buttons ✕ and fullscreen are 48px but the bottom edge of the PiP touches the omnibox bar area; no play progress.
- Improve:
  - Make it draggable and snap to corners; add resize pinch; auto-dim; swipe it off to dismiss.
  - Use Android system PiP for background audio with media notification (plan §2).
- AI hooks: same floating pattern is the mini-browser: reuse this window for the floating lookup browser anywhere in the app.
- Priority: P2 · Effort: M

### native-browsing-memories · Browsing memories
- Purpose: review suggestions made from browsing history and manage saved memories.
- Keep: "To review" count, tags (Hobbies), shield privacy reassurance ("Private tab activity stays out").
- Problems:
  - Only the plain list; no evidence/why shown on the card and no inline Keep/Reject; each review costs a page.
  - "Categories" button looks like a filter but controls what is learned; label should say so.
  - "Saved memories" rows have chevron only; no edit/delete from the list.
- Improve:
  - Put Keep/Reject (48px) directly on the review card with Undo snackbar; expand "Why" inline.
  - Rename "Categories" to "What Lemma may learn" with an info line.
  - Add search and category filters.
- AI hooks: "Ask Claude to use these memories" toggle for chats (explicit).
- Priority: P1 · Effort: M

### native-download-nursery · Nursery catalogue · PDF
- Purpose: in-app PDF preview.
- Keep: card rendering with a link back to the site.
- Problems:
  - Not a real PDF viewer: no page controls, zoom, search, share, "Save to Lemma sources"; "1 page" unspecific.
  - "Downloads" back button bordered at left under title; title wraps two lines.
- Improve:
  - Full-bleed viewer with zoom, page scrubber, search; a header with Share, Open with, Save to Lemma sources, Delete.
- AI hooks: "Ask about this PDF" / "Make cards" / "Add to Sources".
- Priority: P1 · Effort: M

### native-download-preview · Care sheet · PDF
- Purpose: PDF preview of the care sheet.
- Keep: same pattern.
- Problems: same as above; the "Open Understory guide" button is the only next action.
- Improve: same as above, plus "Add to Reader".
- AI hooks: same.
- Priority: P2 · Effort: S

### native-downloads · Downloads
- Purpose: list of downloaded files.
- Keep: search, file-type icons, size/source/time.
- Problems:
  - No progress, pause/resume, retry/failed states; no storage used; no filter chips (PDF, Images, Video).
  - Only an "open external" arrow icon; no delete, share, rename, "Open with", or "Save to Lemma sources".
  - Rows are 80px but icon target (20px) is the only button.
- Improve:
  - Add in-progress rows with progress bar and pause/cancel; error state with Retry.
  - Swipe to delete with Undo; long-press for Share/Open with/Rename/Move to Sources; select mode.
  - Add filter chips and a storage summary.
- AI hooks: "Summarise this PDF" and "Add to Reader/Sources".
- Priority: P1 · Effort: M

### native-drive · Drive session (Claude is driving)
- Purpose: live status of a Drive session while Claude browses.
- Keep: persistent top band ("Claude is driving", time left, Take over), activity timeline, clear page context below.
- Problems:
  - Band uses 3 controls: Take over (labelled) and a bare □ stop (unlabelled 24px); Stop is the stress-relief control and should be the most obvious; time left shows "12 min left" in grey 12px.
  - Activity card steals ~280px of a 844px screen over the page, so the owner cannot watch what Claude does on the page, which is the point of Drive.
  - "Review next site" is a primary button even though nothing needs reviewing yet; "Task list" shows secondary.
  - Pulsing/active state: only a pink dot labelled "Active"; colour is the only cue. No indication of the current step on the page (highlight of the element Claude is about to touch).
- Improve:
  - Make the activity card collapsible to a one-line live ticker ("Checking a nursery · step 2/5") with a drag handle; default collapsed so the page is visible.
  - Make the band: Stop (labelled, 48px, left), live description, Take over (primary right) with text-scaled layout; keep amber/rose border around the viewport as the "AI driving" cue plus a screen-reader live region.
  - Show a ghost cursor/outline on the element Claude touches, with a label of the action ("Click Search").
  - Make "Review next site" appear only when a request is pending.
- AI hooks: "Say" messages from Claude appear as chat bubbles in the sheet; owner can reply "wait" via a text field.
- Priority: P0 · Effort: M

### native-drive-blocked · Drive site blocked
- Purpose: confirms the owner blocked a site.
- Keep: simple outcome with task/site and a path back.
- Problems:
  - Headline "Fieldwork Nursery blocked" reads like a browser error; sample-only text ("Start a new sample task"); after blocking, the owner has no option to reconsider (Allow once) or let Claude continue elsewhere.
  - Band says "Site blocked / Claude is paused" but the page behind is the old article; unclear if the session is still alive.
- Improve:
  - Offer "Let Claude continue without this site" (primary), "Allow after all", and "Stop session"; state clearly session is paused or resumed.
- Priority: P1 · Effort: S

### native-drive-nursery · Claude found a match
- Purpose: Claude is at the nursery site with a match found.
- Keep: timeline with ✓ for approved site; current step indicator hand icon; "Review basket".
- Problems:
  - Same size issue as native-drive: the card covers the page top; basket icon on site is separate from "Review basket" in the card (two baskets).
  - "Found a match" step marker is a hand icon (suggests the owner's turn) though Claude is still active.
  - Price shown "₹1,250 before delivery" but no link to the exact item/screenshot.
- Improve:
  - Use a distinct step icon for "Claude is working" vs "Waiting for you" (hand only for owner's turn); add a "Show on page" link per step.
  - Collapse the card as above; the CTA "Review basket" becomes sticky above the toolbar.
- AI hooks: "Compare with other store" quick action.
- Priority: P1 · Effort: S

### native-drive-paid · Sample payment complete
- Purpose: end-state after the owner paid.
- Keep: "Confirmed" chip, total, What Claude saw list (audit).
- Problems:
  - Both primary and secondary buttons stacked; "Back to Drive tasks" primary while "Open order" (what the owner most wants) secondary.
  - "Sample" language everywhere — fine for the prototype but the final should show an order id and receipt.
  - No Add to Money log, no calendar for delivery.
- Improve:
  - Primary "Open order"; add "Log in Money" action creating a pending expense; show order id and delivery date.
  - Keep "What Claude saw" and add "What Claude did" (steps) for audit.
- AI hooks: "Add delivery to calendar", "Create plant-care tasks".
- Priority: P2 · Effort: S

### native-drive-setup · Let Claude drive
- Purpose: define a Drive session (task, type, time limit, permissions).
- Keep: security note ("You approve new sites and take over for orders, payments or passwords"), toggles with plain labels, default off for history.
- Problems:
  - Start Drive button sits under the fold (cut at bottom by the toolbar); user must scroll to find the only action.
  - Session type chips (Research/Shopping) look like radio cards but the selected Shopping state is only pink fill + dot; fine, but Research has no explanation.
  - No site allowlist or "sites Claude may open without asking" preview; the toggles do not show what "Read open pages" can read.
  - Time limit radio chips at 36px height.
- Improve:
  - Make the footer sticky: "Start Drive" primary + Cancel; show a one-line summary above ("Shopping · 15 min · reads open pages").
  - Add helper text per session type (Research: reads only, never buys) and a "Sites allowed" row (editable).
  - Increase chips to 48px.
- AI hooks: "Requested by your attached Claude chat" is good provenance; show what it asked for.
- Priority: P1 · Effort: S

### native-drive-stopped · Drive session stopped
- Purpose: end-state after the session stopped.
- Keep: "Stopped" chip, "No further actions" statement, audit list.
- Problems:
  - Does not say who stopped it (owner, timeout or error) or what was changed (nothing bought).
  - Primary "View Drive tasks" less important than "Return to page".
- Improve:
  - Show "Stopped by you at 10:42 · nothing was bought or changed", primary "Return to page", secondary "View task".
  - Add Resume with a new time limit.
- Priority: P2 · Effort: S

### native-drive-tasks · Drive tasks
- Purpose: list of active and past Drive tasks.
- Keep: Active vs Past grouping; "Needs your approval" label; security note.
- Problems:
  - "Start a sample task" is a prototype artefact; real flow starts from Ask or chat.
  - Active card shows status as a small "Waiting" chip; the whole card lacks a primary action (review).
  - Past tasks: no summary of outcome, cost, sites visited.
- Improve:
  - Put a "Review" button on the Waiting card; sort needs-you first; badge on dock/Browser icon.
  - Show duration, sites, outcome in past rows with swipe to delete.
- AI hooks: "Ask Claude to do this again".
- Priority: P1 · Effort: S

### native-drive-your-turn · Drive hands off to the owner (Review your order)
- Purpose: Claude has paused; owner reviews the basket.
- Keep: "Claude is paused" chip, clear total, "You're in control" text, two buttons.
- Problems:
  - "Give back to Claude" (outline) and "Review payment" (filled) both left-aligned and not full-width; the owner must find the way to cancel the order.
  - No way to see basket contents/items before going to payment inside the sheet; the page behind is hidden.
  - Heading "Your turn" in the band and the sheet and the chip - three repeats.
- Improve:
  - Order the actions: Review payment (primary, full width), Give back to Claude (text button), Stop session; show item thumbnails and delivery address with Edit.
  - Dismiss the sheet partially to inspect the page (sheet with peek state).
- Priority: P1 · Effort: S

### native-find · Find in page
- Purpose: in-page search bar.
- Keep: 1 of 5 counter, prev/next, yellow vs orange highlights.
- Problems:
  - Orange active highlight with white text (≈3.3:1?) borderline in day mode; close ✕ and arrows are 24px glyphs.
  - Find bar is at the top while the omnibox remains at the bottom: keyboard conflict (Chrome puts it above the keyboard on mobile).
  - No match-case/whole-word, no scrollbar markers.
- Improve:
  - Move find bar above keyboard at the bottom; add tick marks on the scrollbar; larger prev/next (48px).
  - Darken active highlight for 4.5:1.
- AI hooks: "Ask about these matches".
- Priority: P2 · Effort: S

### native-history · History
- Purpose: browsing history by day.
- Keep: grouped by Today/Yesterday, times, search.
- Problems:
  - Clear history sits as a bordered button top-right; no item-level delete, no multi-select, no "Open in new tab", no "Tabs from other devices".
  - Search-only; no filter by device or date; no Private note.
- Improve:
  - Long-press/⋮ per row (Open in new tab, Copy link, Delete); multi-select with Delete.
  - Move "Clear history" to ⋯ and open a bottom sheet with time range (Last hour, 24h, 7 days, All) + checkboxes (history, cookies, cache), like Chrome.
  - Add a "Tabs from other devices" header row.
- AI hooks: "Find that page I saw about…" natural-language history search (on-phone, permission-gated).
- Priority: P1 · Effort: M

### native-history-clear · Clear browsing history
- Purpose: confirm clearing.
- Keep: plain explanation of what stays (tabs, bookmarks, downloads); red destructive button; Cancel.
- Problems:
  - Only "All sample visits": no time range, no data types; this is a destructive confirm where Undo would do (history delete is local, but Chrome uses a snackbar for single delete only).
  - Red (#c0392b-ish) button with white text contrast is ok; dimmed list behind.
- Improve:
  - Add a time range segmented control (Hour/Day/Week/All) and checkboxes; keep confirmation for All only; for smaller ranges use a snackbar with Undo.
- Priority: P1 · Effort: S

### native-history-empty · History · Cleared
- Purpose: empty state after clear.
- Keep: clear explanation that Private visits never appear.
- Problems: icon (hourglass) implies loading; "Open new tab" is the only action but unrelated.
- Improve: use an empty-state with a clock-strike-through icon and "Pages you visit will show here"; keep a link to Settings for history on/off.
- Priority: P2 · Effort: S

### native-memory-categories · Memory categories
- Purpose: choose categories Lemma may suggest from.
- Keep: icon + one-line descriptions, switches; "You approve each memory individually".
- Problems:
  - Toggle off state is grey with low contrast (dark knob on pale grey track ~3:1 borderline); Save categories / Cancel at bottom of a short list.
  - Switch changes apply only on Save: unusual for settings.
  - No "forget everything" or "pause learning" toggle.
- Improve:
  - Apply switches instantly with a snackbar Undo; remove Save/Cancel.
  - Add a master "Learn from browsing" switch and "Delete learned data".
- Priority: P2 · Effort: S

### native-memory-kept · Browsing memory kept
- Purpose: success state after keeping a memory.
- Keep: confirmation, list of saved memories.
- Problems: permanent inline strip "Memory kept." pushes content; no Undo.
- Improve: snackbar with Undo; row highlights the new item briefly.
- Priority: P2 · Effort: S

### native-memory-orchid · Saved orchid memory
- Purpose: detail of a saved memory.
- Keep: "Why you're seeing this", link to source guide, Remove memory.
- Problems:
  - Cannot edit text after saving; "Remove memory" is a bordered button with a trash icon and no Undo.
  - Source link is one page; no list of the three visits cited.
- Improve:
  - Add Edit; show the cited visits (3 rows); Remove with Undo snackbar.
- Priority: P2 · Effort: S

### native-memory-rejected · Browsing suggestion removed
- Purpose: state after reject.
- Keep: confirmation.
- Problems: no Undo; rejected topic may be re-suggested; no "Don't suggest this again".
- Improve: snackbar with Undo and "Never suggest Hobbies from this site".
- Priority: P2 · Effort: S

### native-memory-review · Review a browsing memory
- Purpose: edit and accept/reject a suggestion.
- Keep: editable text, "Why you're seeing this", Keep/Reject/Cancel.
- Problems:
  - Three exits (Keep, Reject, Cancel) plus the "All memories" back: Cancel and Reject are different but visually close (Reject outline, Cancel plain text below).
  - Textarea shows a resize handle (≈10px) and invites editing without guidance.
- Improve:
  - Order: Keep (primary), Reject (secondary), drop Cancel (back does the same).
  - Show evidence list with dates.
- AI hooks: "Ask Claude to rephrase".
- Priority: P2 · Effort: S

### native-memory-saved · Saved memory
- Purpose: detail of an older saved memory.
- Keep: same as orchid.
- Problems: the "why" text for "Prefer low-maintenance houseplants" repeats the orchid text (data error or wrong copy).
- Improve: fix content; same as native-memory-orchid.
- Priority: P2 · Effort: S

### native-nursery · Fieldwork Nursery
- Purpose: sample shopping site page.
- Keep: site content is realistic; price and delivery clear.
- Problems:
  - Page chrome (header "Preview sample basket") duplicates button; as a web-content fixture it is not Lemma UI.
  - Browser toolbar lacks Ask (only Back/tabs/⋯) on this page, even though Drive can start here.
- Improve:
  - Keep Ask in the toolbar on every tab type (consistency).
- AI hooks: "Ask about this product" with price tracking.
- Priority: P2 · Effort: S

### native-order-confirmed · Nursery order confirmation
- Purpose: store's confirmation page.
- Keep: itemised totals, delivery city.
- Problems: no browser-level cue that this is a completed purchase (no "Add to Money" suggestion); toolbar lacks Ask.
- Improve: show a Lemma banner "Log this order in Money?" (owner action; no card data read).
- AI hooks: "Save receipt as PDF to Sources".
- Priority: P2 · Effort: S

### native-payment · Payment handoff (UPI)
- Purpose: Claude pauses and the owner pays via their UPI app.
- Keep: "Owner action" chip, large amount, payee/site/order table, explicit "Claude stays paused", no card data.
- Problems:
  - "Open UPI app" is a primary but the secondary "Give back to Claude" sits first (above) so the order of actions is inverted from reading order; the ✕ also exists.
  - The payee is a name only; no UPI ID, merchant verification mark, or comparison with the basket's total (₹1,370 matched but not shown).
  - Stress: money step has no cancel path labelled as cancel (Give back to Claude may be misread as "let Claude pay").
- Improve:
  - Rename "Give back to Claude" to "Cancel payment" or "Not now" (it must not imply Claude can pay); keep it as a text button under primary.
  - Show UPI ID and a verified-merchant row plus a tick "Matches basket ₹1,370".
  - After return from the UPI app show a "Did you pay?" confirm with Yes/No (owner decision), not auto-detect.
- AI hooks: none (AI is paused by design).
- Priority: P0 · Effort: S

### native-payment-app · UPI confirmation preview
- Purpose: stand-in for the owner's UPI app confirmation.
- Keep: status row (Awaiting confirmation) and clear amount.
- Problems:
  - Back to payment review is a faint text link; "Confirm sample payment" is within the app page, which is a prototype artefact.
  - Background is a different grey than other pages; toolbar shows the nursery URL though the owner is in a payment app: confusing context.
- Improve:
  - In the real flow this screen is the external UPI app; replace with a return screen "Back from UPI app: Did the payment go through?" with Yes / Not yet / No.
- Priority: P1 · Effort: S

### native-personal-tabs · Personal tabs
- Purpose: tab grid.
- Keep: thumbnails, active tab outline, ✕ on each, dashed New tab tile, Personal/Private segmented control.
- Problems:
  - No tab groups, no tab search, no "Close all", no list/grid toggle, no "recently closed" and no Undo after ✕ (snackbar).
  - ✕ buttons are 40px but overlap the thumbnail; "New tab" blank tile takes a grid slot like a tab.
  - The "New tab" tab (empty) has a big + glyph that looks tappable but is a thumbnail.
  - Toolbar at the bottom is the omnibox; opening the grid leaves the omnibox active, inconsistent (Chrome replaces it with +).
  - Tab count 3 but only 2 sites + 1 empty.
- Improve:
  - Add header actions: search tabs, ⋯ (Close all, Select, Group, Recently closed); allow swipe-left/right to close a card with a snackbar Undo.
  - Add tab groups (colour chips) with AI suggest ("Group by topic").
  - Move "New tab" into a bottom + button; switch to Personal/Private in tab bar.
  - Add a "Tabs from other devices" collapsible section.
- AI hooks: "Summarise / compare these tabs" multi-select action; "Close tabs I'm done with".
- Priority: P0 · Effort: M

### native-private-article · Private article
- Purpose: Private tab with an article.
- Keep: "Private" chip in the omnibox; purple tint; + in toolbar.
- Problems:
  - Tint is subtle (pale lilac strip toolbar); the page itself (Understory) is Personal-styled, so the only cue is the chip text "Private" 12px.
  - No Ask in Private toolbar (replaced by +), so the owner may think Ask is unavailable; no statement of what Ask would share.
  - No Incognito-lock or screenshot protection; no "Close all private tabs" shortcut.
- Improve:
  - Use a darker toolbar/status tint and a persistent mask icon; add a biometric lock on re-entry to Private tabs.
  - Provide Ask in Private with an explicit warning "Chat sees this page; chat history may keep it" and require confirmation each time.
- AI hooks: allow "Ask" only with explicit per-use consent.
- Priority: P1 · Effort: M

### native-private-home · Private new tab
- Purpose: new tab in Private.
- Keep: clear purpose statement, Switch to Personal, View Private tabs.
- Problems:
  - Copy says "Use this sample tab" and "preview"; real copy should explain what Private doesn't save.
  - Two search fields again (card and bottom).
  - "Switch to Personal" and "View Private tabs" are buttons with different weights; unclear.
- Improve:
  - Replace the card search; show 3 lines: not saved to history, cookies deleted on close, downloads kept (Chrome-like); add a "Close all private tabs" button.
- Priority: P2 · Effort: S

### native-private-menu · Private browser menu
- Purpose: Private menu.
- Keep: scoped explanation.
- Problems: only 3 actions; no Find, Share, Reload, Desktop site; not equivalent to the Personal menu; pill buttons wrap.
- Improve: same structure as the Personal menu with Private-only actions; "Back to workspace" last.
- Priority: P1 · Effort: S

### native-private-results · Private search results
- Purpose: web results in Private.
- Keep: list with source breadcrumb; purple link colour.
- Problems:
  - Result cards have ↗ icon (external) that suggests leaving the app; results are not links with preview; no tabs for Images/Videos/News; no "Ask about results".
  - Header "Web search" with a tile is not a page title; omnibox shows no query.
- Improve:
  - Show the query in the omnibox; add search-type tabs; make whole card the target.
- Priority: P2 · Effort: S

### native-private-search · Private search
- Purpose: search entry in Private.
- Keep: privacy note.
- Problems: Back to Private tab is a text link; no suggestions at all (privacy-safe suggestions only, none shown); no toolbar Ask.
- Improve: show suggestions from open Private tabs and search engine (opt-in); same omnibox pattern as Personal.
- Priority: P2 · Effort: S

### native-private-tabs · Private tabs
- Purpose: Private tab grid.
- Keep: parity with Personal grid; Done.
- Problems: "Done" button sits left under subtitle here vs top-right in Personal (inconsistent); same missing close-all/search/undo.
- Improve: align Done to top-right; add "Close all private tabs" and lock toggle.
- Priority: P1 · Effort: S

### native-search-results · Web search results
- Purpose: results page.
- Keep: breadcrumb under title, snippets.
- Problems:
  - Search results are the app's own cards: no ads/snippets types, no pagination, no "AI overview"; toolbar still has no reload; title tile "Web search" wastes 60px.
  - ↗ icon on each card is 14px.
- Improve: show query in the omnibox; add result tabs; "Ask Claude about these results"; pull-to-refresh.
- AI hooks: "Deep research this query" (opens a research task with sources), "Compare top 3".
- Priority: P2 · Effort: S

### native-site-info · Site information
- Purpose: connection and site permissions.
- Keep: clear lock icon, "Connection is encrypted".
- Problems:
  - Only an accordion "Site permissions" collapsed; no certificate, cookies, tracking-protection state, Clear site data, per-site zoom or Desktop site, Reset permissions.
  - Done is a large primary for a read-only info sheet.
  - Note "The preview sends no requests" is prototype copy.
- Improve:
  - Show rows: Connection (certificate details), Permissions (location, camera, mic, notifications, with switches), Cookies and site data (Clear), Tracking protection (switch), Zoom, "Ask about this site's privacy".
  - Replace Done with the sheet's handle/✕.
- AI hooks: "Is this site safe? Explain the permissions".
- Priority: P1 · Effort: M

### native-toolbar · Personal tab (article)
- Purpose: the main browsing view with bottom toolbar.
- Keep: bottom omnibox (reachable), tab count, Ask in the bar, lock icon.
- Problems:
  - The bottom bar is a 2-row stack (omnibox + 4 buttons) ≈110px, ~13% of the screen; it never hides on scroll (Chrome hides the toolbar).
  - No forward, reload, share or bookmark in reach; ⋯ is the only door, and ⋯ opens a 9-row sheet.
  - Omnibox shows only host, no path and no title or tracking/secure detail beyond lock; tapping lock and tapping field are different targets.
  - Back arrow is 24px glyph; hit areas may be wide but not visible (no pressed state).
  - No pull-to-refresh, no swipe on the omnibox to switch tabs, no long-press on links/images, no text-selection menu with Ask.
  - Article has the "Field film" button in the site header, not browser controls.
- Improve:
  - Auto-hide the toolbar on scroll down; show on scroll up; collapse to a slim host pill.
  - Single row when in reading: Back · omnibox · tab count · ⋯, with an extra "Ask" floating action (sparkle) bottom-right that expands the co-browsing sheet.
  - Add horizontal swipe on omnibox to switch tabs, pull-to-refresh, long-press link/image context menu (Open in new tab, Copy link, Ask Claude about this, Share, Save image) and a selection bubble (Copy, Search, Explain, Ask).
  - Tapping the omnibox host shows full URL; tapping the lock shows site info.
  - Add progress bar under the omnibox while loading.
- AI hooks:
  - Co-browse sheet (see below): Summarise, Explain selection, Ask about image, Circle/draw to ask, Compare tabs, Research this.
  - Floating mini-browser launched from anywhere with the same toolbar.
- Priority: P0 · Effort: L

## Area-wide patterns (max 8 bullets)
- Replace the "full-page takeover + Back to page" pattern for Ask with a resizable bottom sheet (phone: peek 96px/half/full; wide: right side panel 360–420px, resizable and dockable) that keeps the page visible and scroll-linked; quick action chips: Summarise, Explain selection, Ask about image, Circle to ask, Compare tabs, Research this. Pinned answers become a tab inside the same sheet. Security semantics unchanged: Watch is read/view-only; Drive needs approvals.
- Reduce toolbar cost: auto-hide, add forward/reload/share/star via a Chrome-style top row in the ⋯ menu, add swipe-on-omnibox and pull-to-refresh; keep Ask as a persistent labelled button in every tab type (Private currently loses it, Library pages lose it).
- Use snackbars with Undo (bookmark saved, pinned, tab closed, history item deleted, memory kept/rejected) instead of persistent inline status strips and full pages for 3-field forms; make forms bottom sheets.
- Library pages (Bookmarks, History, Downloads, Pinned answers) share one list pattern: search at top, filter chips, row ⋮, swipe to delete, multi-select with bottom action bar, and a global "Library" search that reaches all four; replace tiny pencil/× glyphs (≈20px) with 48px targets.
- Drive surfaces: always show a labelled Stop (48px) and a primary Take over in the top band; make the activity card collapsible so the page being driven stays visible; use one icon vocabulary (hand = your turn only); never use wording that suggests Claude can pay ("Give back to Claude" in the payment sheet should read "Cancel payment / Not now").
- Remove prototype copy from product strings ("sample", "preview", "This review has one prepared answer", "Start a sample task") and duplicate search fields (card + toolbar).
- Wide layout: the iPad/web sidebar (Personal/Private, tabs, Library, Assistant) is good; add active-tab highlight, a tab strip, and a right-hand Ask side panel instead of full-page cards; use width for two-pane Library lists.
- Private mode: add stronger visual cue (toolbar and status tint, mask icon), biometric lock, "Close all private tabs", and an explicit consent each time Ask is used.

## Top 10 changes for this area (ranked, one line each, with family ids)
1. Ask as a bottom sheet / side panel over the live page with quick actions and follow-up composer (native-ask-attached, native-ask-answer, native-ask-chatgpt, native-ask-chatgpt-answer, native-ask-providers).
2. Rebuild the ⋯ menu Chrome-style: Forward/Reload/Star/Share/Downloads on top, New tab/Private, page tools (Find, Zoom, Desktop switch, Reader, Translate, Listen), put "Back to workspace" last (native-browser-menu, native-private-menu).
3. Omnibox overlay with grouped suggestions, inline autocomplete, paste-and-go, mic/image search, universal Lemma/Money results (native-address, life-browser, native-private-search).
4. Toolbar: auto-hide on scroll, swipe to switch tabs, pull-to-refresh, long-press link/image menus, selection actions with Ask (native-toolbar, native-search-results).
5. Tab grid: search, close all, swipe-to-close with Undo, tab groups, other-device tabs, compare/summarise multi-select (native-personal-tabs, native-private-tabs).
6. Drive band and activity: labelled 48px Stop, primary Take over, collapsible activity card so the page stays visible, distinct step icons (native-drive, native-drive-nursery, native-drive-blocked, native-drive-your-turn).
7. Payment hand-off wording and safety: rename "Give back to Claude" to Cancel/Not now, show UPI ID and "matches basket", "Did you pay?" return step (native-payment, native-payment-app, native-drive-paid).
8. Drive approval: countdown bar, defined ✕ = decide later, "Allow for this task" and "Why?" links, labelled Stop (native-approval, native-drive-setup, native-drive-tasks).
9. History/Downloads upgrades: Clear browsing data with time range + data types, row ⋮ and swipe-delete, download progress/pause/open-with, real PDF viewer (native-history, native-history-clear, native-downloads, native-download-nursery, native-download-preview).
10. Site info with real permission switches, cookies, certificate, tracking and zoom, plus Private-mode cue/biometric lock (native-site-info, native-private-article, native-private-home).
