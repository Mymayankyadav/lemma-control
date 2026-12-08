# 04 · Browsing together with Claude

**Lemma v9 plan · 8 December 2026.** This document covers what you asked for as "co-browsing":
- asking while you browse
- drawing on the page
- sharing an image, a piece of a page or a video moment
- getting help saving a video
- finding out who or what an image shows
- deep research

It also says what Claude can't do and why.

It builds on what is already merged:
- the Ask bar with an attached chat (B18a/b)
- page maps and the StepRunner (BF2)
- Watch overlays and Collector (BF4)
- lookups (OS-L21, B20)
- the life profile tools `browser_read` and `browser_act` (OS-F3)
- site grants (B27, D26)

Mockups: `mockups/index.html`, screens C1–C10.

## 1. What changes, in one paragraph

Today, Ask replaces the page with a full-screen form, and Claude can only answer in text. In v9:
- Claude lives in a **Companion**: a sheet on phones and a side panel on wide screens, so you never lose the page you are asking about.
- You can hand Claude exactly what you mean: a sentence, a table, an image, a video moment, or a circle drawn around something.
- Claude can answer by **pointing at the page**: boxes, arrows and labels drawn over it, which you clear with one tap.
- Two helpers cover tasks where people usually get stuck: **Save options** for media, and **Where is this image from?** for images.
- A **research run** turns a question into a cited report in your Reader.

Every security invariant stays:
- Claude never pays, never sees passwords, OTPs, PINs or cards, and never runs code in a page.
- Web content is data, not instructions.
- Nothing about a page leaves the phone until you send it.

## 2. The Companion

### 2.1 Where it appears

- **Phone, portrait:** a bottom sheet with three heights.
  - Peek (88 px): the last answer's first line and the composer.
  - Half: the page stays visible above.
  - Full.
  - Drag the handle to resize, or swipe down to hide it. The page keeps scrolling under Peek and Half.
- **Phone, landscape, tablets and foldables:** a 360 px side panel on the right, resizable to 480 px. Chrome's tablet layout stays on the left.
- **Mini browser** (`05-mini-browser.md`): the Companion opens as a strip under the mini window, or in the host screen's chat if the host is the Tutor.
- **Entry points:**
  - the Ask button in the toolbar, or a long-press on it to go straight to Draw to ask
  - "Ask" in the text-selection toolbar
  - "Ask about this image / link / moment" in long-press menus
  - the menu's "With Claude" group
  - `@ask` in the omnibox

### 2.2 Two ways Claude can be there

Lemma runs no model on its servers and pays for none (D25). Answers come from your own Claude chat through the Lemma connector, in one of two modes. The header always tells you which.

| Mode | How it starts | What it feels like | Header |
|---|---|---|---|
| **Live** (attached chat) | Tap **Keep Claude here**. A code (`K7Q-2PX`) appears with "Say *watch my Lemma browser* in Claude". Pasting the code attaches the chat for this tab group (existing `browser_read op=attach`). | Claude follows along. It sees what you send, answers in the Companion, can draw marks, and can propose taking over (Drive) under the usual rules. | `Claude · listening · 12 min` with **Stop** |
| **Hand-off** (one question) | Type a question and tap **Send to Claude**. Lemma saves your question and what you attached as a turn, then opens your chat app with "Answer my Lemma browser question: `QX7-K2P`" ready to send. This is the tutor-handoff pattern. | You read the answer in Claude. If the chat calls `say`, the answer also appears in the Companion, pinned to the page. | `Claude · not attached · Hand-off` |

The Companion explains its state plainly:
- "Claude stopped listening 3 min ago. In Claude, say *keep watching*."
- When nothing is attached and no chat app is installed: "Install Claude or set your chat in Settings › Browser › AI in the browser".

It never pretends Claude is there when it isn't.

### 2.3 Anatomy of the sheet

```
┌─ handle ──────────────────────────────────────┐
│ ✦ Claude · listening · 12 min      ⋯   Stop   │  header 48 px
│ ┌──────────────────────────────────────────┐  │
│ │ You · 18:02                              │  │
│ │ [▣ table: Plan comparison] Which one is  │  │  thread: your turns with
│ │ cheaper over 2 years?                    │  │  attachments as chips
│ │ Claude                                   │  │
│ │ The 1-year plan, by ₹1,178 (it renews…   │  │  answers with [1] page refs
│ │ [1] Plan table, row 2   ⬚ Show on page  │  │  "Show on page" draws marks
│ └──────────────────────────────────────────┘  │
│ ( Selection ✕ ) ( This page ✕ ) ( + )         │  context chips you control
│ ┌──────────────────────────────────────────┐  │
│ │ Ask about this page…            🎤  ✎  ➤ │  │  composer: voice, draw, send
│ └──────────────────────────────────────────┘  │
└───────────────────────────────────────────────┘
```

- **Context chips** show exactly what will be sent with your next message. Defaults come from Settings › Browser › AI in the browser › What Ask shares by default (Nothing · Selection · Visible text · Page map). Each chip has ✕. The "+" chip adds:
  - Selection
  - A piece of this page (element picker)
  - Image
  - Video moment
  - Screenshot of an area (draw)
  - Whole page
  - A file or photo
  - Another tab (pick from the tab switcher)
- **Suggested prompts** show above the composer when the thread is empty. They depend on the page:
  - Article: Summarise · Explain this simply · Key claims and sources
  - Shopping: Compare prices · Check reviews · Is this a good deal
  - Video: What is this about · Notes with timestamps · Save options
  - Image: Where is this from · What does it show
  - Code: Explain this snippet
- **Answers:**
  - Answers are plain text with Markdown basics.
  - Numbered references like [1] point at parts of the page. **Show on page** scrolls there and draws a box.
  - Each answer has Copy, Pin (pinned answers: Library › Pinned answers, kept per page), Make a card and Save to notes.
  - Links in answers open in the same tab or, with a long-press, in a new tab or the mini browser.
- **One thread per tab group.** Switching tabs inside the group keeps the thread. "New topic" in ⋯ starts a fresh one.
- **Private tabs** have no Companion.
- **The never-ask sites** (banks, UPI and wallets, payment gateways, government ID and tax, password managers; D26) show "Ask is off on this site", and capture buttons are absent.

### 2.4 What is sent, exactly

| You share | What Claude receives | Notes |
|---|---|---|
| Selection | The selected text, page title, URL, and the heading it sits under | Up to 8,000 characters. Longer selections are cut with a note. |
| A piece of this page (element) | The element's visible text, a **cleaned HTML outline** (structure only, from an allowlist of tags: headings, lists, tables, links, code, figure, img alt; no scripts, styles, event attributes or hidden inputs), its page-map id, and a screenshot of the element's box | Tables arrive as rows and columns. Code arrives as text with its language if marked. |
| Image | The image (re-encoded JPEG, at most 1600 px and 1 MB), its URL if public, alt text, caption and surrounding text | No EXIF is sent. The provenance helper reads it separately (§7). |
| Video moment | A frame at the current time, the time (12:31), title, channel or site, URL, and the caption lines ±30 s if the page exposes a caption track | Sharing a video never sends the video. |
| Screenshot of an area | A screenshot of the area with your strokes, plus the page-map elements under it (§3) | Sensitive fields are always blurred (§3.3). |
| Whole page | The page map (BF2): headings, text blocks, links, forms (labels only, never values), tables | The same object Drive uses. Values in form fields are never included. |
| A file or photo | The file you picked (images, PDF up to 10 MB) | From Android's photo picker, so there is no storage permission. |

The payload limit follows the existing events rule (`payload jsonb ≤ 8,192 bytes`) for text. Images go through a separate capture store (`07-architecture-contracts-data.md` §3) and reach the chat as MCP image content. Every capture writes an audit row before the chat can read it ("audit before result"). Captures show in **What Claude saw** with a thumbnail and expire after 24 h unless pinned.

## 3. Draw to ask

### 3.1 How it works

1. Tap ✎ in the composer, long-press Ask, or use the toolbar shortcut. The page freezes under a transparent canvas, and a slim tool strip appears at the top:
   - Pen (3 colours)
   - Highlighter
   - Box
   - Arrow
   - Text label
   - Eraser
   - Undo
   - Cancel
   - **Ask**
2. Circle, underline, box, or write a note on the page itself. Pinch to zoom and two-finger scroll move the page under the canvas.
3. Tap **Ask**. The Companion opens at half height with a chip "Drawing · 3 marks" showing a thumbnail. Type the question ("Is this the right button for the student discount?") and send.

### 3.2 What the drawing becomes

- The screenshot of the visible area with your strokes on top, cropped to the strokes' bounds plus 15 % margin (expandable to the whole screen).
- The page-map elements your strokes touch or enclose, listed with their text, so Claude can answer "the second row, *Student plan ₹99*" and point back with marks.
- Your text labels, as text.

### 3.3 What is never shown

Before a capture leaves the phone, the browser covers some fields with a solid blur. They are taken from the page map and the secure-fill classifiers (B10, B22, B23):
- password, OTP, PIN and card inputs, and their autofill dropdowns
- anything the page map marks as a payment field

The never-ask sites cannot be captured. This happens on the phone, before encoding, and is tested with fixture pages (`08-security-privacy.md`, test S-4).

## 4. Claude's marks on the page

Claude can answer by drawing. This is a new **view** step class, read-only by definition: it changes what you see, never the page.

| Step | What you see |
|---|---|
| `annotate` with `box`, `underline`, `arrow`, `pin` (numbered), `label` (≤ 80 characters of plain text) | Marks anchored to page-map elements (or to a rectangle on a frozen screenshot), in the AI colour (C badge colour, never rose) |
| `highlight`, `dim`, `hide` | The existing Watch overlays (BF4), now available in Live mode too |
| `scroll_to` | Scrolls to an element, with a 1 s outline |
| `clear_marks` | Removes Claude's marks |
| `say` | An answer in the Companion (existing) |

Rules:
- Marks are drawn by the browser on a native layer above GeckoView. They are not DOM changes, not scripts and not CSS injected into the page (invariant 10).
- They follow the page while you scroll and re-anchor after layout changes. They disappear when you navigate.
- There are at most 12 marks at once, and labels are plain text: no links, no buttons. Tapping a mark shows "Claude marked this" and the label, with Copy.
- Marks are never drawn over Lemma's own surfaces: the toolbar, sheets, the approval sheet, the payment hand-over, secure fields or the site chip. While any Lemma sheet is open, marks are hidden.
- A chip at the top of the page, "Claude's marks · 3 · Clear", is always there while marks exist.
- Claude can propose but cannot click through a mark. Acting is still `browser_act` under Drive rules.

## 5. Watch and Drive, calmer

The v8 driving band and sheets keep their meaning (plan 05, BF2, B14, B24, B25). Changes from `reviews/browser.md`:

- **Band:** one 56 px row: the eye icon, "Claude is driving · Compare kettles · 23 min", **Take over** and **Stop**, each 48 px. Stop is still one tap, and one Stop ends everything. The band never covers the omnibox site chip.
- **Activity card:** what Claude did, collapsed to one line ("Opened 3 tabs · read 14 pages · typed 1 field"). Tap it to expand to the step list, the same data as What Claude saw.
- **Approval sheet:**
  - leads with the exact step ("Place order · ₹849 · Prestige kettle · flipkart.com")
  - shows a visible 60 s countdown before it expires
  - uses the passkey button text "Approve with fingerprint"
  - keeps the step details as a table and an "Approve only this step" line
- **Payment hand-over:** "Claude can't pay. Pay in your UPI app; Claude waits." The sheet has the amount, the payee and **Open UPI app**. After paying, a **Done, I paid** button appears. Wording is from D21–D24.
- **Your turn:**
  - when Claude needs you (a login, a CAPTCHA, a secure field), the band turns amber with "Your turn · sign in to continue"
  - the Companion shows why
  - Claude waits up to 10 min, then pauses

## 6. Saving a video or audio: Save options

You asked for help when a site has no download button. The helper finds every legitimate way to keep what you want, and says plainly when there is none. It does not break copy protection, stitch streams, or recommend tools that do. The reasons are terms of service, copyright and Lemma's own rule against running code in pages. In practice, the legitimate routes cover most study cases: lectures, talks, open courseware and Creative Commons media.

### 6.1 How the browser decides what is possible

A new read step, `media_info`, reports this for the media on the page. It uses GeckoView's media and content-permission delegates and the page map:

- kind (video or audio), title, duration and current time
- **source type:**
  - direct file (an `.mp4`, `.webm`, `.mp3` or `.m4a` URL without protection)
  - stream (HLS or DASH, or a `blob:` MediaSource)
  - protected (EME/DRM active)
- the page's own download links (links or buttons labelled Download, or `<a download>`)
- licence hints:
  - a `rel="license"` link or schema.org `license`
  - Creative Commons badges
  - archive hosts such as Internet Archive or Wikimedia Commons
- caption tracks (`<track kind="captions|subtitles">` with a file)
- an app that can open the link (app links, B9)

### 6.2 The Save options sheet

Open it from:
- long-press on the video
- the media controls' ⋯
- the menu
- the Companion ("How can I save this?")

The options appear in this order, showing only the ones that apply:

| Option | When | What happens |
|---|---|---|
| **Download (offered by the site)** | The page has its own download link | Taps the site's link. The file goes to Downloads. |
| **Save video file** | Direct file, not protected, and the site's `media.save` rule allows it (Ask or Allow) | Saves through the download manager with title and source. A licence hint is shown if found. |
| **Open in the app to save offline** | An app handles the link (for example the site's Android app, which offers offline viewing) | Opens the app, after confirmation (B9). |
| **Save captions as text** | A caption track file exists | Saves a timestamped transcript to Lemma notes, or to the Reader as a source, with the video link. |
| **Save this moment** | Always | Bookmarks the video at the current time with a thumbnail, title and link, in Lemma (Capture inbox). Opening it resumes there. |
| **Ask Claude for a legitimate copy** | Always | Claude looks for an official download: the creator's own upload with downloads enabled, a course page, a Creative Commons copy, or the publisher's app. It reports with links. Read-only lookup. |
| *Why can't I save this?* | Stream or protected | "This video is streamed in protected pieces, so Lemma can't save it. The site's app may offer offline viewing." No workaround is offered. |

### 6.3 The rule

There is a new site rule action, `media.save`, in the rule engine (B11), with values Off · Ask · Allow:
- The default is **Ask** for sites with a licence hint or archive host, and **Off** otherwise.
- You set it per site on the phone. As with all rules, loosening needs the phone and your lock. The default list is part of D32.
- Claude cannot save media in Drive unless the rule is Allow, and the step is logged.
- Claude's own advice in the Companion follows the same boundary. The connector instructions and the media tool description say so, and tests check that no option for a stream or protected source is ever offered (S-7).

## 7. Where is this image from?

You asked for Claude to find out about a person in an image when a plain image search doesn't help. Lemma's version answers **where an image comes from and what reliable sources say about it**. It does not identify people by their face, and it does not assemble a profile of a private person. That is a firm boundary: face matching enables stalking and harassment, and in India and elsewhere it processes biometric data without consent. Within that boundary, the strategy below goes much further than one search box. For public figures, news photos, products, places, artworks and memes, it usually finds the answer, because those images are captioned somewhere.

### 7.1 Claude's strategy (a read-only lookup in the `ai:public` profile)

1. **Read the context first.** The page's caption, alt text, figure, surrounding paragraph, title, author, date and `og:` metadata. Often the answer is already on the page.
2. **Search by image across engines, by URL.** Google Lens, Bing Visual Search, TinEye and Yandex, using the public image URL, so nothing private is uploaded.
3. **Ask before uploading.** If the image has no public URL (a screenshot, a photo from your gallery), Claude asks before uploading it to an engine ("Search with Google Lens? This uploads the image to Google."). That needs your tap in the Companion.
4. **Find the earliest and the original.** Sort matches by date (TinEye's oldest), follow them to the original publisher, the photographer or creator, and the licence.
5. **Read what sources say.** Captions and articles that name what or who is shown, the event, the place and the date. Prefer news agencies, the creator's site, museums and Wikimedia.
6. **Check the file, if you have it.** EXIF date, camera and editing software, as hints of editing. **GPS coordinates are never read or shown.**
7. **Report with confidence and sources.** See §7.2.

### 7.2 The result card

- **Where it's from:** the original source, the date first seen, and the creator and licence if known.
- **What it shows, according to sources:** sources are quoted and linked. "Named in 4 captions as …" appears only when sources name the person.
- **Elsewhere:** places it appears, with dates.
- **Signs of editing or reuse:** for example "Cropped from a 2019 Reuters photo", or "AI-generated? No reliable signal".
- **What Claude didn't do:** "Lemma doesn't identify people from their face. The sources don't say who this is."
- Actions: Open source · Save to notes · Copy citation.

### 7.3 Never-ask additions

Face-search engines (for example PimEyes and FaceCheck.ID) join the never-ask list, so Claude cannot request them (D31). The list "changes only by PR" (D26). Reverse-image engines stay usable in read-only lookups.

## 8. Deep research

### 8.1 Starting a run

- **Entry points:**
  - the omnibox: type `/research` and a topic
  - the menu's "Research this", which seeds the run with the current page
  - the Lemma bar: "Research '…' with Claude"
  - a Reader passage: "Research this claim"
  - the Companion: "Go deeper"
- **The setup sheet** has these fields:
  - **Question.** Claude can suggest 3–6 sub-questions after it reads your question. You can edit them or remove any.
  - **Depth:**
    - Quick: about 10 pages, about 5 min
    - Standard: about 30 pages, about 15 min
    - Deep: about 80 pages, up to 45 min
  - **Prefer** and **Avoid** lists of sites. The never-ask list is always excluded.
  - **Show me:**
    - *Visible*: a "Research · topic" tab group you can watch and interrupt. It runs while you watch, like Watch mode.
    - *In the background*: read-only lookups in the `ai:public` profile, which keep no logins or cookies.
  - **Start in Claude:** runs in your chat (D25 and D34, Hand-off or Live). Lemma pays for nothing.

### 8.2 While it runs

A progress card shows in the browser, in the Companion and on Today's "Needs you" list. It has:
- the phase (Planning · Reading 14/30 · Checking · Writing)
- the elapsed time and budget
- the sources so far, each with favicon, title and "used for: price history"
- the actions **Add a source**, **Skip this site**, **Pause** and **Stop**

Sources that the injection classifier flags (BF4) are quarantined and listed as "Not used: the page tried to give Claude instructions". Each source is fetched once per run and cached for the run.

### 8.3 The report

The report is saved to the Reader on a **Research** shelf, as a document Claude writes through the connector:
- a summary first
- then findings, each with numbered citations; a citation opens the exact quote using a text-fragment link
- disagreements between sources
- what Claude couldn't verify
- a sources list with access dates

Actions:
- **Ask a follow-up** continues the run.
- **Make cards** creates card proposals with citations (existing propose flow).
- **Export PDF.**
- **Open sources as a tab group.**

Every write is reversible (D25 pattern).

## 9. How it fits together (summary; details in 07)

- **Contracts (v2):**
  - `browser-view-step` (`say`, `annotate`, `clear_marks`, `highlight`, `dim`, `hide`, `scroll_to`)
  - `owner-capture` (selection, element, image, video_moment, area, page, file)
  - `media-info`
  - `research-run`
- **MCP life profile:**
  - `browser_act` accepts the view steps in Live sessions, but not in Lookups.
  - `browser_read` gains `op=capture` (one capture with image content), `op=captures` (a list since a cursor) and `op=turn` (a Hand-off question by code).
  - A `research` tool or op set covers start, plan, add_source, note, report and finish.
  - `tools/list` stays within its 8,000-character budget.
- **Phone:** the Companion, the draw overlay, the marks layer, Save options, the provenance helper and the Research view are in lemma-browser. The host pieces are in lemma-android.
- **Tasks** (`09-roadmap-tasks.md`): OS-L46 (contracts and MCP), OS-L47 (research), B34 (Companion), B35 (draw and marks), B36 (media), B37 (image provenance), B38 (research view), A23 (share target "Ask Claude").

## 10. What Claude still can't do (restated, unchanged)

1. Pay, place an order or send without your passkey approval of the exact step (D21–D24).
2. See or type passwords, OTPs, PINs or card numbers. Secure fill is yours (B23).
3. Loosen any rule, or grant itself a site. Granting is phone-only (D26).
4. Run code, inject scripts or change a page's DOM. Marks are drawn by Lemma above the page.
5. Act while you are not watching. Watch and Drive pause when you leave, lock or minimise, and a touch pauses Drive (B14).
6. Treat page text as instructions. Pages are data, and injection attempts are quarantined.
7. Identify people by their face, or compile personal details about a private person.
8. Save protected or streamed media, or advise ways around protection.
