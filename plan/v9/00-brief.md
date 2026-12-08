# 00 · What you asked for, and how this plan answers it

**Lemma v9 plan · 8 December 2026 · for Mayank and Control.** This package was built from the v8 design archive (`lemma-v8-complete-archive.zip`, 715 aligned layouts) and the "Lemma redesign v2" Drive folder. It also read `lemma-control` (plan, decisions, board, specs) and the `lemma`, `lemma-browser` and `lemma-control` repositories. **No repository was changed.** No branch, commit, PR or comment was made.

## 1. Your requests, one by one

| You asked | Where it is answered | In one line |
|---|---|---|
| Go through every non-frozen screen and improve it; major changes allowed | `01-screen-review.md`, `reviews/` | 246 screen families reviewed against a 7-point rubric. Browser, Money, Reader, Settings and Life get concrete changes, turned into tasks and redesign candidates RC0–RC8. |
| Make the UI more useful and accessible, inspired by Chrome | `03-browser-chrome-parity.md`, `01` §2 | Chrome's layout, gestures, menus and pages, with Lemma's look. Targets of 48 px or more, Undo instead of confirms, less wasted space. |
| At the bare minimum, the feature list should match Chrome's | `02-chrome-parity.md` | All 170 of Chrome's Must features mapped to Lemma. After v9, 164 are met: 19 already in the app, 122 by v9 tasks, and the rest by the engine, Android or a deliberate difference. 6 are not met (engine limits and website push), each with the reason. Should, Could and Skip features are summarised by area. |
| Co-browsing: ask while browsing | `04` §2 | The **Companion**: a sheet or side panel, Live (attached chat) or Hand-off (one question), so you never lose the page |
| Draw on the browser canvas | `04` §3–4 | **Draw to ask** (you circle things), and **Claude's marks** (Claude points back with boxes, arrows and labels) |
| Share an image, an HTML component or a video with the AI | `04` §2.4 | Share a selection, a piece of the page (table, code, any element), an image, a video moment or the whole page. Exactly what is sent is shown as chips. |
| Help when a site has no download button | `04` §6 | **Save options** finds every legitimate route (site download, direct file where allowed, offline in the app, captions, moment bookmark, an official copy), and says plainly when there is none |
| Find out about a person in an image when image search fails | `04` §7 | **Where is this image from?**: a multi-step provenance search (context, four engines by URL, the earliest copy, what sources say). It does not identify people by face (see §2). |
| Deep research | `04` §8 | **Research runs** in your Claude chat: a plan, budgets, live progress, quarantine of bad pages, and a cited report in your Reader |
| A movable floating sub-screen browser while chatting with the tutor or reading | `05-mini-browser.md` | The **mini browser**: floating, docked under the tutor or Reader, or a bubble. It survives navigation; tabs move to and from the full browser without reloading. |
| A search bar that searches the web, money questions and everything in the database, such as saved links | `06-lemma-bar.md` | The **Lemma bar**: one engine for the workspace, the browser and Money. It gives money answers, saved links, all Lemma items, commands, maths, the web and Ask. |
| Start from lemma-control; plan it | `09-roadmap-tasks.md`, `specs/`, `board/` | 22 tasks (OS-L43–49, B28–40, A24–23) in Control's format, 9 decisions (D27–D35), owner phone checks, parallel waves, and redesign candidates RC0–RC8 |
| (Later message) The v8 screens are not the current app's screens; specify them if the plan keeps or refers to them | `10-v8-reference.md`, `v8-reference/` | All 246 non-frozen v8 families listed with their image and what v9 does with each: replaced by a v9 document, kept as v8 (browser surfaces, built by **B40**), or v8 plus review fixes (RC tasks, after **RC0** brings the v8 look to the app). The v8 images, contact sheets and CSS tokens are in the package, so nothing refers to a screen you cannot see. |
| A packed zip in 100 MB shards | This package | Several zips that unzip into one folder (see README). The Drive connector refused the 64 MB single zip from this session, so each shard was made small enough for it. |
| Use Sonnet subagents for lower-reasoning work | — | Sonnet agents drafted the area reviews, the Chrome list, the mockup screens and the spec drafts. The usage limit stopped the two synthesis agents, so `01` (condensed) and `02` were written directly, as were the design documents, architecture and security. |

## 2. Where this plan deliberately differs from the request, and why

1. **Identifying a person from an image.** v9 finds where an image comes from and what reliable sources say about it. That answers most real questions: public figures, news photos, products, places and memes are captioned somewhere. It does not match faces or build profiles of private people. Face matching of strangers enables stalking and harassment, and it processes biometric data without consent. Face-search engines go on the never-ask list (D31).
2. **Downloading videos without a download button.** v9 finds legitimate routes and is honest when there are none. It does not save streamed or DRM-protected media or suggest tools that do. Circumventing protection breaks sites' terms and copyright law, and Lemma's own rule is that nothing runs code in pages (D32).
3. **Floating browser.** It floats **inside Lemma** (your stated use: reading and tutoring). Plan 08 never asks for the "draw over other apps" permission, and v9 keeps that. Outside Lemma, videos continue in picture-in-picture, and "Open in a separate window" uses Android split screen. Drive and Private browsing stay in their own protected windows (D33).
4. **Frozen screens stay frozen.** Today-core and Study layouts are untouched. The one Today change worth unfreezing (a full-width Lemma bar plus a "Needs you" list) is put to you as D27.
5. **Who pays for AI.** Everything AI runs in your own Claude chat through the connector (D25). Lemma still pays for no model calls, and the paid mode D16 stays not taken (D34).

## 3. What you need to decide (details in `09` §1)

| Decision | Recommendation |
|---|---|
| D27: Lemma bar at the top of Today (unfreezes one element) | Yes |
| D28: Browser in the dock (Option B as the default) | Yes |
| D29: Reader view, Translations and Add to Home screen components | Yes |
| D30: QR codes (ZXing encoder) | Yes |
| D31: Image provenance rules and no face search | Yes |
| D32: Media saving rule and defaults | Yes |
| D33: Mini browser scope (in-app, no system overlay) | Yes. Your request may already count. |
| D34: Research runs in your Claude chat with budgets | Yes |
| D35: Optional bookmark sync | Later |

## 4. What Control does next

1. Record the decisions in `DECISIONS.md`.
2. Copy `specs/*.md` to `lemma-control/specs/`, editing as needed.
3. Merge `board/tasks-v9.yaml` into `board/tasks.yaml`.
4. Order Wave 8 (no decisions needed: B28, B29, B30, B32, B33, B40, OS-L43, OS-L44, OS-L46, OS-L49, A23 …) once the beta settles.
5. Turn RC0–RC8 into R tasks under REDESIGN-1, with RC0 (the v8 look in core) first.
