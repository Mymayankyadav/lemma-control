# 18 · Browser use v2 and the reader

**Added 5 December 2026 by Control, on Mayank's word. This plan adds to plans 00–17 and withdraws nothing, except the rows of plan 04 that §A1 replaces.**

Mock screens: the design canvas "Lemma: browser use and the new reader" (Mayank's Claude account) and the PNG copies for builders in `mockups/v8/`. Decisions: `DECISIONS.md` D21–D25. Tasks: §C, on the board in `board/tasks.yaml`.

## Summary

1. **Browser use v2.** Claude drives Lemma's browser as plan 05 describes, and can now finish more tasks.
   - Lemma fills one-time codes and passwords after your passkey (fingerprint, face or PIN). Claude never sees them.
   - Claude may place an order, send, delete or change an account after your passkey, which approves exactly that step.
   - Paying always happens in your UPI app, by you.
2. **The reader.** A book becomes something you read like a conversation and still use like a textbook.
   - Formats: PDF, LaTeX, an arXiv paper, EPUB, Markdown or photos of pages.
   - Three layers: Original, Explained and Crash.
   - Interactive figures, search, highlights, bookmarks and notes, contents with reading times, crash plans with quick checks, and questions pinned to passages.
   - It runs in the core web app, so it works on the phone, the iPad and the website.
   - Claude does the AI work from your chat, through the Lemma connector, so Lemma pays nothing.

## A · Browser use v2

### A1. What changes in plan 04

| Step | Plan 04 (1 Dec) | Now (D21–D23) |
| --- | --- | --- |
| Pay (UPI, card, wallet, net banking, gateway) | Hand to me (fixed) | **Hand-over to your UPI app (fixed).** Claude stops at the payment. You tap the site's own pay option, Android asks which app, and you pay with your UPI PIN there |
| Place an order, including cash on delivery | Hand to me | **Passkey** (or Block). The passkey approves this site, these items and this total |
| Send a mail or message; create an account | Ask (never Allow) | **Passkey** (or Block) |
| Delete or cancel; change an account | Ask; Block | **Passkey** (or Block) |
| Passwords | Your turn: you type, or your autofill app fills | **Fill with passkey.** After your passkey, Lemma asks your password manager (Android autofill) to fill the field. Lemma stores no password (B10) |
| One-time codes | Your turn: you type | **Fill with passkey.** Android shows you the SMS and asks once to share it with Lemma. After your passkey, Lemma types the code |
| Codes from Gmail or an authenticator app | — | Your turn (Gmail codes not decided, D22) |
| Site passkeys | Not planned | Spike B26 finds out whether Lemma's browser can use them |

Invariants (plan 04 §1). I1 and I2 are replaced, and I11–I13 are new:

- **I1** · The AI never pays. It places an order only after your passkey approval of the exact site, items and total. Payment gateways and `upi:` links stay blocked while the AI is in control.
- **I2** · The AI never sees, reads or types passwords, one-time codes, PINs or card details. Lemma fills passwords and codes only after your passkey. Page maps, screenshots, audit rows, logs and chat results never contain them.
- **I11** · A passkey approval is a signature over the exact step. A key that needs your fingerprint, face or PIN for every use makes it (Android Keystore, A18). The phone checks the signature before it acts, and the audit row keeps it. Any change to the step (another element, total, recipient or field) needs a new approval. An approval expires after 60 seconds.
- **I12** · Lemma fills a code only into a code field of the page that asked, on the same origin, within 10 minutes of the SMS, and only once.
- **I13** · Neither Lemma nor the AI ever starts a payment. A `upi:` or payment `intent:` link opens only from your own tap, while Claude is paused.

Everything else in plans 04 and 05 stays: site groups, presets, the network guard, Watch, lookups (read-only, never a secret), Stop, and rules that only you can loosen on the phone (I3).

### A2. Flows

- **A code arrives.** Claude reaches a code field and asks Lemma to fill it (`secure_fill`, kind code).
  1. Lemma starts Android's SMS User Consent listener.
  2. When the SMS arrives, Android shows it to you and asks whether Lemma may read it (one tap).
  3. Lemma's sheet shows the sender, the site and the time left, with the code masked.
  4. You tap **Fill with passkey** and confirm with your fingerprint, face or PIN.
  5. Lemma types the code with trusted input, and Claude learns only "filled".

  **I'll type it** and **Not my request** are always there. Mock: `mockups/v8/browser-drive.png`.
- **Signing in.** Claude asks Lemma to fill a password field. Lemma's sheet says "Sign in to irctc.co.in with your saved password". You confirm with your passkey, and Lemma asks Android autofill to fill that field. Your password manager fills it and may ask for its own fingerprint. Claude learns only "filled".
- **A risky step.** A step of class order, send, delete or account shows the approval sheet. It has the exact data and three choices: **Approve with passkey**, **I'll do it myself** (Your turn) and **Don't** (Block). A sheet left alone for 2 minutes counts as Don't. Mock: `mockups/v8/browser-approve.png`.
- **Paying.** When the page becomes a payment page, or a step would start a payment, Claude stops. The band says "Your turn: pay ₹2,349 on amazon.in in your UPI app".
  1. You tap the site's UPI option.
  2. Android asks which UPI app to use, and you enter your UPI PIN there.
  3. Back in Lemma, you tap **Give back to Claude**, and Claude reads the confirmation page.

  Claude learns only "you finished" or "you cancelled". Mock: `mockups/v8/browser-pay.png`.
- **Settings and timeline.** Settings › Browser safety holds:
  - what Claude may do alone (four levels, plus Pay in your UPI app)
  - codes from SMS (on or off)
  - password fill (on or off, per site)

  What it saw lists every fill and approval with its site and time, never the value. Mock: `mockups/v8/browser-secrets.png`.

### A3. Who builds what

| Repo | Task | What |
| --- | --- | --- |
| `lemma-browser` | B22 🔒 | Rule engine: the `passkey` decision, the new classes, and payment and sensitive input fixed |
| `lemma-browser` | B25 🔒 | Passkey approval sheet and fill sheets; approval frames signed and checked before a step runs |
| `lemma-browser` | B23 🔒 | Secure fill: finds code and password fields, gets the code or triggers autofill, types after the passkey |
| `lemma-browser` | B24 🔒 | Payment hand-over to your UPI app |
| `lemma-browser` | B26 | Spike: site passkeys in GeckoView on the POCO |
| `lemma-android` | A18 🔒 | Approval key (needs your fingerprint, face or PIN for every use) and its signer |
| `lemma-android` | A19 🔒 | SMS User Consent, autofill trigger, approval signer and payment intents in the Drive host |
| `lemma` | OS-L28 🔒 | `secure_fill` and the new waiting reasons in `browser_act`; Browser safety settings and timeline rows |

### A4. Order of work

B22, B26 and A18 start now. B23, B24 and B25 follow the browser bundles BF1–BF3, A19 follows AF1, and OS-L28 follows OS-F3. These features reach the beta app shortly after Drive itself (BF2, AF1) lands, so probably a few days after 8 Dec.

## B · The reader

### B1. What it is

The reader extends Lemma's sources. A PDF or text you add to a Path becomes a book. You read one section at a time in three layers, ask about any passage, and track what you have read.

### B2. Formats

| Format | How Lemma reads it | Original layer |
| --- | --- | --- |
| PDF with text | pdf.js text and outline (already in Lemma). Headings, numbered theorems, equations and figures are found on the pages | The PDF pages themselves, with selectable text |
| Scanned PDF, photos of pages | Claude transcribes pages through the connector (`save_pages`, already in Lemma) | Page images beside the transcription |
| LaTeX (`.tex`, `.zip`, `.tar.gz`) | Lemma's LaTeX reader: sections, theorem environments, equations with labels, references, macros, figures | Typeset with KaTeX |
| arXiv ID or link | `reader-import` fetches the LaTeX source, or the PDF when there is none | As above |
| EPUB, Markdown | Chapters from the EPUB's own contents; Markdown headings; MathML and `$…$` maths | As published |

### B3. Three layers

- **Original** comes straight from the book.
- **Explained** rewrites a section for understanding, with intuition, worked steps and figures.
- **Crash** keeps the essentials only, about a tenth of the original, for a 15-minute pass or an exam sprint.

Claude writes Explained and Crash per section, on request. Every generated paragraph cites its pages or sections, and AI text carries a "Written by Claude" mark. **Show original** is one tap away. For LaTeX books, an equation quoted with its label is compared with the book's own.

### B4. Claude's part (D25)

- **Read with Claude.** In Lemma, this opens Claude with "Read along with me in Lemma · R4T-9XB" already typed. The chat joins through the Lemma connector, using the tutor's handoff pattern: claim, reply, a 25-second wait for the next event, and a 10-minute listening window renewed by activity.
- With a chat attached, a question on a passage goes to it. The answer appears pinned to that passage in Lemma, as well as in the chat.
- **What the chat can do:**
  - list books
  - read a section in any layer, with page references, and read page images for maths-heavy PDF pages
  - see where you are and what you highlighted
  - write Explained and Crash
  - add interactive figures and quick checks
  - make or change a crash plan

  Every write is a reversible command (undo), like Lemma's other study commands.
- **Without a chat attached,** Ask opens Claude with the passage and your question already typed. It costs nothing, but the answer stays in the chat.
- **Preparing a book** means asking the attached chat to write Crash (and Explained) chapter by chapter. The Library shows progress, for example "chapter 6 of 9".
- Lemma makes no paid AI call. A paid mode, where Lemma prepares books without a chat, is decision D16 and has not been taken.

### B5. Interactive figures

A figure is data, not code: a JSON spec (`contracts/v2/reader-figure.schema.json`) that Lemma draws as SVG.

- **Elements:** axes and grid, function graphs, parametric and complex curves, points (fixed, or draggable along a curve or inside a region), segments, vectors, circles and regions, and labels with TeX.
- **Controls:** sliders and a Play control for parameters, and chips that set named values.
- **Readouts:** computed from a small safe maths language with complex numbers and a built-in winding count.

Claude writes specs, and Lemma validates them and refuses anything else. No script ever runs. The reference figure is the winding number on `mockups/v8/reader-read.png`: press Play or drag, and move the point to see 0, 1 and 2.

### B6. Textbook tools

- Contents with reading time per layer, progress and a state per section (done, skimmed, reading, skipped).
- Search across the book and the library: words, labels such as "Theorem 3.2" or "(4.12)", and TeX.
- Highlights in four colours, bookmarks and notes. They are anchored by a quote, so they survive a rewritten layer.
- Tap a reference to peek at it.
- The original page side by side on wide screens.
- Resume where you stopped on any device.
- A card from a highlight, through Lemma's existing card proposals.

### B7. Crash plans and quick checks

- You give the hours you have or an end time; a plan can also link to an exam on a Path. Lemma builds blocks from the contents and the reading times by itself, without Claude.
- Claude can refine the plan and add quick checks: one choice, several choices or a short answer, each linked to the paragraph it tests. A wrong answer explains why and sends you to that paragraph.
- Time left, skips and progress update as you read.

### B8. Phone, iPad and website (D24)

The reader is one web app, so it runs in the Android app (the beta app), on the iPad (the website in Safari, which can be added to the Home Screen) and on the website.

- **Phone:** one column, with sheets.
- **Wide screens (900 px and more):** contents, text and a side panel for Ask, notes or the original page.
- **Input:** touch, mouse, keyboard (← and → change section, / searches, L changes layer) and Apple Pencil selection.

Mocks: `mockups/v8/reader-*.png`, including `reader-wide.png` for the iPad and the website.

### B9. Data

The new tables (OS-L29) are owner-only, and every user edit is a reversible command:
- sections (the structure)
- layers
- marks
- positions and progress
- figures
- quick checks and their answers
- crash plans
- reader turns (questions and answers)

Book files stay where sources keep them today, and nothing is shared.

### B10. Order of work

- **Now (no needs):** OS-L29 data, OS-L30 documents, OS-L31 figure kit.
- **Next:** OS-L32 library and import, OS-L33 reading view, OS-L35 Claude reads along.
- **Then:** OS-L34 textbook tools, OS-L36 ask the book, OS-L37 crash plans.
- **Target:** reading, layers and Claude reading along in the beta app by 8 Dec, with the textbook tools and crash plans in the days after. Review rounds decide the real dates.

## C · Tasks

| ID | Repo | Title | Needs | 🔒 | Wave |
| --- | --- | --- | --- | --- | --- |
| OS-L29 | lemma | Reader data and commands | — | yes | 3 |
| OS-L30 | lemma | Reader documents: structure from PDF, LaTeX, EPUB and Markdown | — | no | 3 |
| OS-L31 | lemma | Interactive figure kit | — | no | 3 |
| OS-L32 | lemma | Library and import | OS-L29, OS-L30 | no | 4 |
| OS-L33 | lemma | Reading view on phone, iPad and web | OS-L29, OS-L30, OS-L31 | no | 4 |
| OS-L35 | lemma | Claude reads along: reader tools in the Lemma connector | OS-L29, OS-L31 | yes | 4 |
| OS-L34 | lemma | Textbook tools: search, highlights, bookmarks, notes and peeks | OS-L33 | no | 5 |
| OS-L36 | lemma | Ask the book and Read with Claude | OS-L33, OS-L35 | no | 5 |
| OS-L37 | lemma | Crash plans and quick checks | OS-L33 | no | 5 |
| OS-L28 | lemma | Browser use v2 in core: secure fill, passkey results and safety settings | OS-F3 | yes | 5 |
| B22 | lemma-browser | Passkey decision and secure-fill classes in the rule engine | — | yes | 3 |
| B26 | lemma-browser | Spike: site passkeys in Lemma's browser | — | no | 3 |
| B25 | lemma-browser | Passkey approval sheet | B22, BF2 | yes | 5 |
| B23 | lemma-browser | Code and password fill with passkey | B22, BF1, BF2 | yes | 5 |
| B24 | lemma-browser | Payment hand-over to your UPI app | B22, BF2, BF3 | yes | 5 |
| A18 | lemma-android | Passkey approval key | — | yes | 3 |
| A19 | lemma-android | Codes, password fill and passkey approvals in the Drive host | A18, AF1, B23, B24, B25 | yes | 6 |

Specs: `specs/<ID>.md`. New core flag: `reader`, off by default and on for Beta testing devices (BETA-FLAGS).

## D · Owner steps

- **Before OS-L32 merges:** Control adds the `reader-import` deploy step to core's `supabase.yml` in a `rules:` PR, which needs your yes.
- **Phone checks after merge:**
  - A19: a real one-time code and a ₹1 UPI hand-over in the beta app
  - B26: a site passkey sign-in in the spike build
  - OS-L33: the reader on the iPad website and in the beta app
  - OS-L36: Read with Claude on a real book
- **Not decided:**
  - codes from Gmail (off, D22)
  - the paid mode D16
  - turning `reader` on for everyone, which comes after Harden

## E · Risks

- **Site passkeys** may not work in a sideloaded GeckoView app, because Android passkeys for websites need a browser on Google's privileged list. B26 finds out. Until then, sign-in uses password fill and code fill.
- **SMS User Consent** needs Google Play services, which the POCO has. Codes sent by email or shown in an authenticator app stay Your turn.
- **Maths in PDFs:** pdf.js text loses maths layout, so Claude reads page images for maths-heavy pages, and Original shows the PDF page itself.
- **Load:** 17 tasks add about 80–100 Codex orders over the next three days, inside the 250-a-day cap. Core's open-PR limit (20) may hold some reader PRs back for a while.
- **Books stay private** to your account; the reader shares nothing.
