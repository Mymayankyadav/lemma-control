## Settings, Security and Connections — screen review

Method: all 36 DAY phone screens read; NIGHT read for settings-appearance and settings-reminders (night contrast fine: rose #d885a2 buttons carry dark text; off-toggle track vs card is only ~1.5:1, see settings-reminders). Chrome/Android lens applied throughout.

### Browser settings gap (cross-cutting, read first)
Settings today has Personalize (Appearance, Reminders, Subjects), Study (Tutor, Study and review, Planning), Account and access (Data and account, Security, ...). There is NO Browser group, although Browser is a dock destination. A Browser section must contain, in Chrome's order:
- Search engine (default for omnibox + universal bar; per-site shortcuts like "@yt", "@arxiv"); "Address bar suggestions" toggles (history, bookmarks, Lemma data, Money questions, tabs).
- Privacy and security: Clear browsing data (sheet with time range Last hour / 24 h / 7 d / 4 weeks / All time, checkboxes history, cookies, cache, site settings, saved passwords never AI-visible), Cookies (allow / block third-party / block all, per-site exceptions), Safe Browsing (Standard / Enhanced / Off), "Always use secure connections" (HTTPS-first), Do Not Track / Global Privacy Control, Private-tab lock (require passkey/biometric to open Private tabs on return), Safety check card (HTTPS, Safe Browsing, AI grants, stale connections).
- Site settings: per-site permission list (location, camera, mic, notifications, pop-ups, auto-downloads, JavaScript, intrusive ads, clipboard), "Recent activity" and "All sites" with storage used and a per-site reset.
- Downloads: location (app folder / SAF picker), "Ask where to save", "Save media" rules, auto-open types.
- Accessibility: Text scaling slider with live preview, "Force enable zoom", simplified/reader view, caption defaults.
- Languages: preferred languages, Offer to translate pages, spellcheck.
- Default apps and links: set Lemma as default browser, "Open supported links in Lemma", per-app link handling, open external links in floating mini-browser vs full Browser.
- AI and browser: Watch/Drive defaults, "Ask about this" shortcut, what Claude may see per site, session history of Drive actions with Revoke all.
- Advanced: Reset settings, Reset site permissions, About/Version (also hosts Beta flags).
Settings SEARCH: add a persistent search field under the title on Settings home (Chrome puts it at the very top). Index every row and section title ("tutor", "backup", "quiet hours", "cookies"); results show breadcrumb ("Study > Planning > Weekly capacity") and open the row; also reachable from the universal bar as "Settings: ..." results. Today the header magnifier is the global search and there is no settings-local filter on a 12+ row hub.

## Settings and appearance — screen review

### kit · Component kit
- Purpose: design-system reference (type scale, shell, palettes) reachable under Settings.
- Keep: concise spec rows (Body 16/24, Supporting 14/20, Metadata 12/16).
- Problems:
  - A developer screen is listed with real destinations ("Navigation shell", "Today feedback") inside the production Settings chrome, same eyebrow as user settings.
  - Metadata 12/16 contradicts the accessibility goal; the screen documents text below comfortable size (labels already render at ~12px on Settings rows).
  - Bottom dock hides the third row; no end-of-list cue.
- Improve:
  - Hide behind Settings > Advanced > About (flag `dev-kit`), not in the main hub.
  - Raise Metadata to 13/18 minimum and add a "Text scale 100/150/200%" preview toggle on this page so QA can verify scaling.
  - Add bottom padding equal to dock height + 16px.
- AI hooks: none.
- Priority: P2 · Effort: S

### not-found · Page not found
- Purpose: dead-route fallback.
- Keep: friendly copy, two clear actions (Go to Today, Search workspace).
- Problems:
  - "The example link may be old" - "example" is prototype copy leaking into product.
  - Large empty lower half; no recent items, no way to report.
  - Header shows Lemma logo (not a Back arrow) so Back to the previous page isn't offered.
- Improve:
  - Replace copy with "We can't find that page. It may have moved or been deleted."
  - Prefill the search field with the failed route's last segment and show 3 "Did you mean" results from the universal bar.
  - Add a text "Go back" action (history.back) and "Copy link" for the owner.
  - Show "Recent" list (last 3 opened screens) to use the empty space.
- AI hooks: "Ask Claude to find it" sends route + query through the bar.
- Priority: P2 · Effort: S

### settings · Settings (hub)
- Purpose: entry to all preferences.
- Keep: grouped cards with icon + one-line description; serif title.
- Problems:
  - No search field; 12+ rows across 4 groups need scanning (Chrome/Android put search first).
  - Last rows (Security) are covered by the floating dock and "Account and access" is only half visible at first load; the header also shows 3 icons (search, inbox, tune) none of which is settings-search.
  - No Browser, Notifications-vs-Reminders, Accessibility, Privacy groups; "Beta" and "Advanced" are hidden from the hub.
  - Row icons are all grey/rose-tinted squares of equal weight; status (e.g. Tutor connected? Backup date?) is absent, so the hub does not answer "is anything wrong?".
- Improve:
  - Add a sticky search field under the title (48px, "Search settings") with live filtered results and breadcrumbs.
  - Add a "Safety check" summary card at top: "Everything looks fine" or "2 things need attention" (Gmail needs sign-in, capture token never rotated, no backup in 30 days) with a single action each.
  - Reorder into Chrome-like groups: You and Lemma (account, sync/backup) / Study (tutor, study, planning, subjects, reminders) / Browser / Privacy and security (security, connections, data) / Appearance and accessibility / Advanced (beta, about).
  - Show trailing status text on rows ("Connected", "Off", "Warm Paper") instead of only chevrons.
  - Give the list bottom padding for the dock.
- AI hooks: searching settings in the universal bar ("turn off reminders") yields action results that preview the change with Undo snackbar.
- Priority: P0 · Effort: M

### settings-advanced · Advanced
- Purpose: nav option, beta toggle and decision diagnostics.
- Keep: radio group with plain descriptions.
- Problems:
  - Duplicates settings-beta almost entirely (same nav radios + beta toggle), so two destinations diverge.
  - "Preview navigation B" is a full-width primary button for a reversible preview, outranking real actions; nothing says what happens next.
  - Decision details table is cut by the dock; "Algorithm New" / "Model observations 32 attempts" jargon, right column wraps.
  - Beta toggle immediately changes nav with no Undo or warning.
- Improve:
  - Merge Beta into Advanced as the single page; keep one route.
  - Make Preview a secondary outlined button labelled "Try for 1 minute" and show a snackbar with "Keep" / "Revert" after switching.
  - Move Decision details into a separate Diagnostics row (as in settings-beta) and add "Copy diagnostics" for AI.
  - Add Reset settings and About/version here.
- AI hooks: "Ask about this decision" on the diagnostics row.
- Priority: P1 · Effort: S

### settings-appearance · Appearance
- Purpose: palette choice.
- Keep: swatch strip + name + Day/Night label + selected outline; works in night mode (selected row in rose).
- Problems:
  - Only palette is configurable; no "Follow system / Always day / Always night" mode, no text size, reduced motion, contrast, Quiet-grounds toggle (subtitle mentions "Quiet grounds" but it is not on screen).
  - Six radio rows use ~600px; "Warm Graphite OLED / Night" labels repeat. Catppuccin is a third-party name next to Lemma's own palettes without grouping.
  - Selected state relies on rose border + filled radio; unselected radio ring is light grey on white (<3:1).
  - Preview card ("Palette preview") sits below the fold, so the owner picks blind.
- Improve:
  - Put a "Theme mode" segmented control first: System / Day / Night (with OLED toggle when Night).
  - Show a 2-up swatch grid with a live preview card pinned at top.
  - Add Text size slider (85-200%) with sample paragraph, "Reduce motion", "Increase contrast", "Quiet grounds illustrations" on/off.
  - Strengthen unselected radio ring to 3:1.
- AI hooks: none.
- Priority: P1 · Effort: M

### settings-backup · Example backup
- Purpose: preview the structured export.
- Keep: sheet with close X and monospaced JSON sample.
- Problems:
  - It is an "example", not a real backup: no Export now, no "Last backup", no destination or restore.
  - "Done" is primary while the useful "Select example JSON" is secondary; the textarea is the only content and is scrolled.
  - The sheet scrim hides the screen it opened from but the "Open sign-in" button behind remains rose-dimmed, fine; no drag handle for sheet dismissal.
  - "Example contents" wraps to a second line with right alignment, inconsistent with "Format JSON".
- Improve:
  - Replace with a real backup page: Last backup, "Back up now" (primary), "Choose location" (SAF/Drive), "Auto-backup weekly" toggle, "Restore from file" with validation preview, size and counts per area (cards, notes, money, browser).
  - Add a drag handle and swipe-down to close on every sheet.
  - Keep JSON preview as a collapsed "What's included" disclosure.
- AI hooks: "Ask Claude to check my backup" is out of scope; none.
- Priority: P1 · Effort: M

### settings-beta · Beta
- Purpose: nav variant and beta flags.
- Keep: Diagnostics row linking to details.
- Problems:
  - Near-duplicate of Advanced (see above); a toggle labelled "Enable beta features" bundles unnamed features (nav, Today, Atlas, Calendar) - all-or-nothing.
  - No list of individual flags, which the project's flag model (default off) implies.
- Improve:
  - Replace the single toggle with a list of named flags (Browser Drive, Floating mini-browser, Universal bar, Money chat) each with description, status and its own toggle; "Reset all to default" at bottom.
  - Show "Requires restart" chips where relevant.
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-capacity · Weekly study capacity (sheet)
- Purpose: set minutes per weekday.
- Keep: 2-column grid, live "Weekly total 190 min", clear "0 means no study" copy.
- Problems:
  - Footer buttons "Back to Planning" / "Save example capacity": primary label says "example"; "Back" implies navigation not cancel.
  - Spinner arrows are ~12px, far below 48px; number-only entry for 7 values is slow.
  - Sunday input sits alone, leaving a blank cell; total is not tied to the daily minimum.
- Improve:
  - Use stepper buttons (- / +) of 48px with +15 min increments, or a row of 7 vertical sliders with the weekday letters.
  - Rename actions "Cancel" (text) and "Save" (sticky bottom); change "example" copy to real.
  - Add "Copy Monday to all" and "Weekdays / Weekend" quick fills.
  - Warn when total < sum of goals (e.g. "Goals need 4 h/week; capacity 3 h 10 m").
- AI hooks: "Suggest capacity from my calendar" via MCP (owner approves).
- Priority: P1 · Effort: S

### settings-capture-token · Capture token (sheet)
- Purpose: create a named token for a capture device.
- Keep: "What this access allows" explanation; device-name field.
- Problems:
  - "Preview capture device" doesn't say token is created; no lifetime, scope list, or revoke info shown before creating.
  - Cancel appears before the primary and both are small; underlying page remains dimmed.
  - Card text "Give the device a recognisable name" duplicates the field label.
- Improve:
  - Show scope chips ("Send text, photos and files to Inbox. Cannot read anything"), expiry choice (30 days / 1 year / never) and rotation note.
  - Rename primary "Create token"; after creation show the token once with Copy + QR, a warning "Shown only once", and an Undo-less Revoke.
  - Put Cancel as text at left, primary right, sticky.
- AI hooks: none (token never shown to AI).
- Priority: P1 · Effort: S

### settings-data · Data and account
- Purpose: account, local notes, backup, capture tokens, delete.
- Keep: logical order; empty state for tokens is clear.
- Problems:
  - "Example workspace / Open sign-in" is prototype state; "Account" gives no email, provider, last sign-in or Sign out.
  - Delete account heading is the next group directly under Capture tokens with no separation; the dangerous row is half under the dock.
  - No Export, Clear Lemma data per area, storage used, or Sync status.
- Improve:
  - Show account card: avatar, email, "Signed in with Google", Sign out, devices list.
  - Add Storage and Export rows (size, "Export all data"), group Delete in its own "Danger zone" at the very bottom with outlined destructive style.
  - Add padding above dock.
- AI hooks: none.
- Priority: P1 · Effort: M

### settings-delete · Review account deletion (sheet)
- Purpose: explain consequences before deletion.
- Keep: amber warning card and list of what is removed.
- Problems:
  - The primary rose button is "Return to account" (the SAFE action) and the real "Delete" action does not exist here; user may think it is a bug.
  - Warning text is dark amber on light amber (~4:1, borderline); no timeline (immediate? 30-day grace), no mention of Money/Life/browser data though they are now part of Lemma.
  - Backup suggestion is a secondary button below.
- Improve:
  - Order: "Download backup first" (secondary), "Delete account" (destructive outlined red, requires typing the account email or passkey), "Cancel" text.
  - List all data areas with counts (cards 1,240; money 312 transactions; browser history; connected chats) and the revocation of every AI grant.
  - Add grace period and "Undo deletion for 14 days" snackbar semantic; use darker amber text (>=4.5:1).
- AI hooks: none (AI cannot trigger).
- Priority: P1 · Effort: S

### settings-planning · Planning
- Purpose: availability, goals, exam prep scheduling.
- Keep: clear field labels with units; goals list with chevron to edit.
- Problems:
  - Page is long; "Study availability" has its own Save button, then Goals, then Scheduling, so unsaved changes risk being lost when scrolling.
  - "Daily minimum" with spinner arrows (tiny) and time inputs show seconds-free but no 24h/12h handling.
  - "Set weekday minutes" outlined button precedes "Save availability" - ordering suggests weekday settings are optional but save also affects them.
  - "Add goal" is a good outlined button but row subtitle "15 h . Across all paths" is 12px grey.
- Improve:
  - Auto-save with snackbar "Saved - Undo", remove per-card Save buttons.
  - Replace spinner with 48px steppers; use native time pickers.
  - Make goals swipeable (swipe to delete with Undo) and add progress mini-bars.
  - Add in-page jump chips (Availability / Goals / Exam prep).
- AI hooks: "Ask Claude to propose a plan within this capacity" (propose_plan, owner approves).
- Priority: P1 · Effort: M

### settings-reminders · Reminders
- Purpose: notification schedule and categories.
- Keep: clear toggles list; time-zone helper text "Uses India Standard Time."
- Problems:
  - Master dropdown "Reminders: Off" while Cards due / Checkpoint deadlines toggles are ON - contradictory state; user does not know nothing will fire.
  - Off toggles in day mode: track is beige on white, ~1.5:1; in night, dark grey track vs card ~1.4:1 - fails 3:1.
  - Save button pattern again; no quiet hours despite subtitle on hub ("quiet hours", "digests").
  - Notification permission (Android POST_NOTIFICATIONS) and channel state not shown.
- Improve:
  - Gray out category toggles when master is Off and show a banner "Reminders are off. Turn on".
  - Replace dropdown with a switch "Allow reminders".
  - Add Quiet hours (22:00-07:00) range, Android "Open system notification settings" link, test notification button.
  - Make off-state toggle border 3:1; auto-save.
- AI hooks: none.
- Priority: P1 · Effort: S

### settings-study · Study and review
- Purpose: FSRS memory and focus defaults.
- Keep: units in labels, helper "Higher recall schedules more frequent reviews".
- Problems:
  - Target recall (%) is a free number box; no safe range or what 90 means in daily load.
  - 4 dense steppers in two columns; labels like "Cycles before long break" wrap and misalign boxes.
  - Identical to settings-study-advanced in the capture (same fields) so the Advanced split is unclear.
- Improve:
  - Use a slider 70-97% with "~ 22 reviews/day at this setting" live estimate and a "Recommended 90%" marker.
  - Preset chips for focus (25/5, 50/10, 90/15) over manual fields.
  - Separate truly advanced FSRS parameters into the Advanced page with a warning.
- AI hooks: none (frozen study logic).
- Priority: P2 · Effort: M

### settings-study-advanced · Advanced study
- Purpose: advanced study parameters.
- Keep: same field set as above.
- Problems:
  - Content identical to Study and review, so it is not advanced; title only differs.
  - Same dense layout, no explanation of risk.
- Improve:
  - Show FSRS weights, retention curve, maximum interval, leech threshold, "Reset to defaults" and "Optimise now" with warning copy.
  - Link from Study with "Advanced" row.
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-study-goal · Edit Weekly practice (sheet)
- Purpose: edit a study goal.
- Keep: goal name, target hours, repeat, path in a tidy sheet.
- Problems:
  - Footer "Back to Planning" vs "Save example goal" (prototype wording); no Delete goal action visible.
  - Sheet content is cut: the page behind is not scrolled; fields below path (day, deadline) missing.
  - Dropdowns are grey filled while text inputs are outlined - inconsistent.
- Improve:
  - Label "Cancel" / "Save"; add a red "Delete goal" text row with Undo snackbar.
  - Add progress this week and "Counts toward" explanation.
  - Use the same outlined field style for selects.
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-subject-algebra · Edit Linear Algebra (sheet)
- Purpose: rename subject and label/symbol.
- Keep: live preview chip ("Algebra - Example card label") and field helper text.
- Problems:
  - Preview is below the buttons, so it's not seen while typing; "Example card label" is generic.
  - No colour/icon choice although the list shows distinct tinted icons; no archive/delete.
  - Symbol field has no insertion helper (hard to type λ on phone).
- Improve:
  - Put preview sticky at top of sheet.
  - Add colour swatches and icon picker, a symbol palette (λ ∫ τ μ Σ) chips, and Archive subject with Undo.
  - Rename primary "Save".
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-subject-analysis · Edit Analysis (sheet)
- Purpose: same editor for Analysis.
- Keep: consistent layout with previews.
- Problems:
  - Short label equals name, so the field is redundant; ∫ symbol renders small in the preview (tile 20px).
- Improve:
  - Auto-fill short label from name and show only when the name exceeds 12 characters; enlarge symbol preview.
  - Same as algebra: swatches, symbol chips, archive.
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-subject-new · New subject (sheet)
- Purpose: add a subject.
- Keep: placeholder example "e.g. μ".
- Problems:
  - Empty required fields give no marking; preview shows "Short label" and a "·" dot which looks like an error.
  - "Save example subject" is enabled with empty name; no inline validation.
  - Keyboard will cover buttons since actions are at the bottom of a scrolling sheet.
- Improve:
  - Disable Save until name is filled and show "Required" helper; autofocus the name field.
  - Make action bar sticky above keyboard (adjustResize).
  - Suggest templates (Calculus, Probability, Physics) as chips; custom fallback.
- AI hooks: "Suggest symbol/label" chip (owner confirms).
- Priority: P2 · Effort: S

### settings-subject-topology · Edit Topology (sheet)
- Purpose: same editor for Topology.
- Keep: same pattern.
- Problems:
  - τ symbol tile is the same pink as Algebra though the list uses a blue tile for Topology; colour mapping not editable.
- Improve:
  - Mirror list colour in preview and let colour be edited (see algebra).
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-subjects · Subjects
- Purpose: list active subjects and add new.
- Keep: simple, uncluttered; tinted icons and "Display label . Symbol" meta.
- Problems:
  - Only 3 rows with huge empty space; no reorder, archive, counts (cards/tasks per subject).
  - The primary "New subject" button at top competes with nothing but is far from thumbs; meta text is 12px.
  - All icons are the same mortarboard (except Topology layers) so rows are hard to scan.
- Improve:
  - Add drag handles to reorder, swipe-left Archive with Undo, counts and last studied.
  - Move "New subject" to a bottom-right extended FAB or a last "Add subject" row.
  - Add "Archived (0)" section for restore.
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-tutor · Tutor
- Purpose: choose Checkpoint chat vs Manual handoff; teaching style; tutor rules.
- Keep: radio with outcome descriptions; "Tutor rules" textarea with a good placeholder.
- Problems:
  - "Set up study connector" is a big primary button even when already connected; no connection state (Connected to Claude, last used, expiry).
  - Teaching style and rules saved by a separate "Save tutor preferences" button, not auto-saved.
  - Which chat (Claude / ChatGPT) is not named; no link to Security grants and revoke.
  - Content under dock again.
- Improve:
  - Add status row at top: "Study tutor - Connected, expires in 6 days - Renew / Revoke" using one component shared with Security.
  - Demote "Set up" to secondary once connected; show copyable connector URL.
  - Auto-save style/rules with snackbar; character counter on rules.
- AI hooks: "Test connection" asks the chat to echo back a harmless checkpoint.
- Priority: P1 · Effort: M

### settings-tutor-connect · Set up Study tutor (sheet)
- Purpose: onboarding steps for the connector.
- Keep: numbered steps; clear explanation of what a tutor can read.
- Problems:
  - Connector address "https://demo.lemma.invalid/study" is an editable-looking field with no Copy button; users must long-press.
  - Steps are generic, no screenshots; "Review example permissions" primary leads to a consent example, not a real flow.
  - Sheet is tall and buttons below fold at 844px; no step-completion detection.
- Improve:
  - Make the address read-only with a 48px Copy button and "Share" and QR; show "Waiting for the chat to connect..." live status that turns into a success state.
  - Split the app list (Claude / ChatGPT) with provider-specific two-line steps.
  - Make "Open the checkpoint" a text link; keep one primary.
- AI hooks: n/a.
- Priority: P1 · Effort: S

## Security — screen review

### oauth-consent · Connect to Lemma (request unavailable)
- Purpose: error state when the OAuth request is missing/expired.
- Keep: calm copy, two recovery actions.
- Problems:
  - "Authorization request unavailable" is vague; no reason (expired after 10 min? already used?) and no client name.
  - Two buttons "Open Connections" and "Manage integrations" are near-synonyms.
  - Decorative bridge image consumes 200px of 844px.
- Improve:
  - State cause and next step: "This link expired after 10 minutes. Go back to Claude and tap Connect again."
  - Single primary "Open Connections"; text link for "Manage integrations".
  - Collapse the illustration on error screens.
- AI hooks: none.
- Priority: P2 · Effort: S

### oauth-consent-ready · Review Gmail access for Life Mail
- Purpose: consent to read Gmail for Life Mail.
- Keep: key-value table (Requested by / Data source / Read access / Used for) is scannable and honest ("redacted snippets").
- Problems:
  - Scope shown, but DURATION and REVOCATION are missing (study consent shows 7 days; Gmail does not). No statement of what is NOT accessed (cannot send, delete, see attachments) or whether AI/chat can see content.
  - Primary button says "Open connected Gmail example" (prototype wording); real label should be "Allow read access".
  - "Cancel to Integrations" is outlined same weight; no Deny language; the Google OAuth screen follow-up is not explained.
  - Account shown only as "learner@example.invalid" in grey body text, not in the table; the dock and header are absent so there is no way out except buttons.
  - Right-aligned values wrap awkwardly ("Sender, subject, and redacted snippets").
- Improve:
  - Add rows: "Cannot do: send, delete, change or read full messages and attachments", "Duration: until you disconnect (re-check every 90 days)", "Shared with chats: No - only the Life Mail index in this app".
  - Add a footer: "Revoke anytime in Settings > Security > Data integrations" with a link.
  - Button pair: "Allow read-only access" / "Deny"; move "Deny" to text.
  - Put account email as a row with avatar.
- AI hooks: none (consent must be owner-only, never AI-driven).
- Priority: P0 · Effort: S

### oauth-consent-study · Review Study tutor access
- Purpose: consent for the tutor connector to read study data.
- Keep: has Duration row ("7 days after approval") - the best of the three; "Used for".
- Problems:
  - Missing what the tutor can WRITE (proposals only, owner approves; never pays/changes security) - reassurance and boundary absent.
  - Missing revoke path and the chat's identity (which chat app and device).
  - "Read access" value wraps on 2 lines and right-alignment hurts reading.
  - Primary label "Open example Study grant" is prototype copy.
- Improve:
  - Restructure as three blocks: Can read (bullets), Can propose (cards, plans - you approve each), Cannot (pay, see passwords, change security).
  - Show "Expires 15 Dec 2026 (7 days)" with a "Remind me to renew" chip, and "Revoke any time in Settings > Security".
  - Name the requester ("Claude on Pixel 8").
  - Buttons: "Allow for 7 days" (primary) / "Deny".
- AI hooks: none.
- Priority: P0 · Effort: S

### settings-security · Security
- Purpose: overview of chat connections and account controls.
- Keep: clear empty state with action; plain-language rows linking to related areas.
- Problems:
  - Empty state's shield icon + "No chat connections" gives no active-grants summary; 4+ rows below (Manage integrations, Tutor connector, Money chat grants, Browser and Claude) cut off by dock.
  - It duplicates the Connections hub with different labels (Open Connections / Manage integrations / Tutor connector), so owner can't tell where the truth lives.
  - No passkey/biometric status, active sessions, sign-in history, Private-tab lock, or panic "Revoke everything".
- Improve:
  - Lead with a Security status card: "3 active grants, 1 expiring in 2 days" and a destructive "Revoke all chat access" button.
  - List each grant as a row: app, scope chip, expiry, Revoke with Undo snackbar.
  - Add Passkeys (add/remove), Active sessions, Audit log ("What Claude did": reads/proposals/approvals).
  - Merge duplicated link rows into one "Connections" row.
- AI hooks: "Ask about this grant" explains in plain words (read-only).
- Priority: P0 · Effort: M

### settings-security-granted · Security (Study tutor access granted)
- Purpose: show an active tutor grant with Open consent / Preview removal.
- Keep: key-value layout shared with consent screen; expiry visible.
- Problems:
  - Header differs from settings-security: title "Security" in app bar centre, no "Settings" eyebrow/back title - inconsistent navigation.
  - "Preview grant removal" is not "Revoke"; two outlined buttons of equal weight; revoke has no destructive styling.
  - "Can read" row text right-aligned over 2 lines; "Other access controls" repeats labels with different sub-copy than settings-security.
  - Rows use "›" glyph smaller than other screens' chevron icons.
- Improve:
  - Use one header pattern; replace button pair with "Revoke access" (destructive outline) and "Extend 7 days" (primary), revoke triggers Undo snackbar not a preview page.
  - Add "Last used by Claude 2 h ago: read 3 pages" activity line and link to the audit log.
  - Align rows with Settings hub component.
- AI hooks: none.
- Priority: P1 · Effort: S

### sign-in · Sign in to Lemma
- Purpose: Google sign-in entry.
- Keep: minimal; primary Google continue.
- Problems:
  - The button says "Continue with Google" with only an arrow icon (no Google G), button hugging content rather than full width; tap height ~48px but short width.
  - "Explore the example" is outlined, equal weight, and in a private single-user app has unclear meaning.
  - No privacy statement, no passkey sign-in, no recovery or "why Google".
  - Large illustration and unused lower half; no focus on the primary action thumb zone.
- Improve:
  - Make buttons full width, 56px, stack: "Continue with Google" (with G mark), "Use passkey", text "Explore demo".
  - Add one line "Only you can sign in. Your data stays in your private workspace" and Privacy link.
  - Add error and offline states (no network, account not allowed).
- AI hooks: none.
- Priority: P2 · Effort: S

### sign-in-provider · Open the example workspace
- Purpose: stand-in for the Google provider screen.
- Keep: clear back path.
- Problems:
  - Prototype-only stand-in; title lacks the "Lemma" eyebrow, so context is lost; card title "Google sign-in" in serif conflicts with the h1.
  - Both buttons are content-hugging, not full width.
- Improve:
  - Mark as prototype fixture only; in production replace with the real account chooser/system browser tab.
  - Show account selection pattern ("Signing in as learner@...", "Use another account").
- AI hooks: none.
- Priority: P2 · Effort: S

## Connections — screen review

### connections · Connections
- Purpose: hub for chat access and data sources.
- Keep: two clear groups (Chat access / Data sources); status-free but short descriptions.
- Problems:
  - "Life chats and Security" is a mixed label; Browser-and-Claude (Drive/Watch grants) is absent here though it appears in Security.
  - No state per row (Connected / Expires in 3 d / Needs attention); every row looks the same and nothing shows whether something is broken.
  - 5 rows leave 40% of the screen empty; header lacks Back/title (Lemma logo) while sub-screens use Back + "Settings".
  - "IMSc mail settings" is unexplained jargon.
- Improve:
  - Add trailing status pills and a top summary ("2 chats connected, 1 source needs sign-in").
  - Rename: "Study tutor", "Money chat", "Browser and Claude", "Life chat"; move Security link to a footer row.
  - Make Connections a section of Settings (Privacy and security > Connections) so there is one canonical place, with the route kept as an alias.
  - Add "Revoke all" and "Add a chat app" (Claude / ChatGPT guide).
- AI hooks: each chat row shows "What this chat did recently" (read-only activity).
- Priority: P1 · Effort: M

### settings-integrations · Integrations
- Purpose: manage Gmail and public sources.
- Keep: card with a status chip, short scope description.
- Problems:
  - Status "Sign in again" is amber on beige (low contrast ~3:1) with no icon; yet the page title description says "Connect mail and follow public sources" with no health summary.
  - "Reconnect Gmail" primary plus "About the mail index" outlined; YouTube card shows both a "Disconnected" chip and a "Follow public source" primary with placeholder "topology lecture series" in light grey (<4.5:1).
  - Page is long; further sources are below the dock.
- Improve:
  - Use status icon + text ("Needs sign-in") with accessible colour (>=4.5:1) and put Reconnect as the only primary on the page.
  - Use a compact list of sources with per-row expand, plus "Add source" button.
  - Placeholder text darker; add example chip.
- AI hooks: none.
- Priority: P1 · Effort: M

### settings-integrations-arxiv · Integrations (arXiv)
- Purpose: arXiv follow-queries.
- Keep: one-query-per-line textarea with label; "Following" chip; left accent border marking the current source.
- Problems:
  - Title "Integrations" in the app bar replaces "Settings" (differs from other settings pages); eyebrow missing.
  - Textarea without help on syntax (author:, cat:), no last fetch/ result count, no frequency.
  - "Preview stopping this source" is a confusing label; "Save source" primary shows when nothing changed.
  - The page then repeats a duplicate "Other sources > Gmail" card, so every sub-state page is a long scroll.
- Improve:
  - Add helper "Use cat:math.GN or author:lastname" and "Last checked 2 h ago - 4 new papers" with "Open reading list".
  - Rename to "Stop following" (destructive text) with Undo snackbar; disable Save until edited.
  - Show only the selected source on this page and link the rest.
- AI hooks: "Suggest queries from my subjects" (owner approves).
- Priority: P2 · Effort: S

### settings-integrations-connected · Integrations (Gmail connected)
- Purpose: connected Gmail state.
- Keep: "Open Life Mail" primary; collapsible "Review Gmail scope".
- Problems:
  - "Review Gmail scope" is a rose link with a tiny triangle (not a standard chevron, <48px target, only the arrow suggests expansion).
  - "Preview disconnect" should be a real Disconnect with Undo; no connected account, last sync, number of messages indexed, or index purge option.
  - Scope is hidden by default although it is the key trust information.
- Improve:
  - Show account email, "Last indexed 10 min ago - 4,212 messages", and scope summary inline ("Read-only: sender, subject, snippet").
  - Add "Re-sync", "Delete mail index" and "Disconnect" (destructive outline) with snackbar Undo where possible.
  - Make "Review scope" a full-width row with chevron, 48px.
- AI hooks: none.
- Priority: P1 · Effort: S

### settings-integrations-github · Integrations (GitHub)
- Purpose: follow public GitHub activity of a username.
- Keep: simple username field, "Following" chip.
- Problems:
  - Same layout issues as arXiv: "Preview stopping this source", no validation state of the username, no activity count.
  - Public only - not stated; no explanation of what GitHub data appears where (Today? Reader?).
- Improve:
  - Add inline username validation (found/not found with avatar), "Public activity only; no login needed" helper and destination ("Appears in Life > Feed").
  - Rename actions as in arXiv; disable Save until changed.
- AI hooks: none.
- Priority: P2 · Effort: S

### settings-integrations-youtube · Integrations (YouTube)
- Purpose: follow a public YouTube search query.
- Keep: label + input, status chip.
- Problems:
  - Same repetitive action labels; no preview of results, no frequency or max items.
  - "Public video search results" says nothing about watch history/quota; "Save source" and "Preview stopping" same visual weight as other pages.
- Improve:
  - Add result preview ("3 recent videos") and frequency choice (daily/weekly); limit field shown with count.
  - Offer "Open in Browser" and "Send to Reader" actions.
  - Stop action as destructive text with Undo.
- AI hooks: "Ask about this video" is a browser-level feature, link from result list.
- Priority: P2 · Effort: S

## Area-wide patterns (max 8 bullets)
- Prototype copy leaks into production labels everywhere ("Save example capacity", "Open connected Gmail example", "Preview stopping this source", "Preview grant removal"). Replace with real verbs (Save, Allow, Stop following, Revoke) and keep demo-only strings in fixtures.
- Per-card Save buttons and Back/Cancel pairs: move to auto-save with a snackbar "Saved - Undo"; sheets get Cancel (text, left) + Save (sticky primary, right) and a drag handle; destructive actions use Undo snackbars instead of "Preview" pages.
- Tiny numeric spinners (~12px arrows) in capacity, goals, planning, study: replace with 48px steppers/sliders/native pickers.
- Header inconsistency: Settings sub-pages use Back + "Settings"; Integrations sub-pages use Back + "Integrations" without eyebrow; settings-security-granted uses "Security" title with no eyebrow; Connections/not-found use the Lemma logo. Standardize: Back + page title + breadcrumb eyebrow.
- Settings lacks a local search field, status on rows, and a Browser/Privacy/Accessibility structure (see Browser settings gap above); long pages are clipped by the floating dock - add bottom padding of dock height + 16px.
- Duplicate screens: Beta vs Advanced, Study vs Advanced study, Security vs Connections vs Integrations vs Tutor connector. Collapse to one source of truth per concept with links, not parallel lists.
- Consent and grant UI should share one component: Can read / Can propose / Cannot / Expires / Revoke, with the revoke path stated at the point of consent. Gmail consent is missing duration and revoke; study consent is missing the Cannot list.
- Contrast: off toggle tracks (~1.5:1), amber status chips, grey placeholders and unselected radio rings are under 3:1 / 4.5:1; fix with stronger borders and icon+text status.

## Top 10 changes for this area (ranked)
1. Add Settings search field with breadcrumbs and a "Safety check" summary card (settings, all hub screens).
2. Create a Browser settings section (search engine, clear browsing data with time range, cookies, Safe Browsing, HTTPS-first, site settings, downloads, text scaling, languages, Private-tab lock, default links) (settings, settings-advanced).
3. Rebuild consent screens on one component with scope, duration, Cannot list and revoke link; real button labels "Allow read-only / Deny" (oauth-consent-ready, oauth-consent-study, oauth-consent).
4. Make Security the single grants console: active grants with expiry, one-tap Revoke with Undo, Revoke all, audit log, passkeys (settings-security, settings-security-granted, connections).
5. Remove "example/preview" wording and replace with real actions; auto-save with Undo snackbars across settings (settings-backup, settings-capacity, settings-study-goal, settings-subject-*, settings-integrations-*).
6. Real backup and account pages: Back up now, last backup, restore, account email/sign out, guarded Delete account with typed confirmation and data counts (settings-backup, settings-data, settings-delete).
7. Fix reminders logic and contrast: master switch disabling dependents, quiet hours, system notification link, 3:1 toggle borders (settings-reminders).
8. Expand Appearance: System/Day/Night, text size to 200%, reduce motion, high contrast, live preview (settings-appearance, kit).
9. Replace numeric spinners with 48px steppers/sliders and add capacity-vs-goals warning (settings-capacity, settings-planning, settings-study, settings-study-goal).
10. Merge duplicate screens and add per-row status in Connections/Integrations with consistent headers (settings-beta/advanced, connections, settings-integrations*, settings-tutor, settings-tutor-connect).
