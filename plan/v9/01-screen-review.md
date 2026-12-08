# 01 · Every non-frozen screen, reviewed

**Lemma v9 plan · 8 December 2026.** The review covers all 246 non-frozen v8 screen families: 715 device layouts, reviewed from the pass-12 day and night captures. The 186 frozen Today-core and Study layouts were not reviewed and are not changed.

Remember that **v8 is a proposal, not the current app** (`10-v8-reference.md`). Every finding below improves the v8 target before anyone builds it.

Where to find the detail:
- `10-v8-reference.md`: one row per family, with its v8 image, v9 status and priority
- `reviews/<area>.md`: per-family Purpose, Keep, Problems, Improve, AI hooks and Priority

## 1. How the review was done

Five reviewer agents each took one area and used the same brief and rubric:
- **U1** clear purpose
- **U2** fewer steps for frequent tasks
- **U3** accessibility (48 px targets, contrast, text size, screen reader labels)
- **U4** Chrome-grade patterns where they fit
- **U5** honest states (loading, empty, error, offline)
- **U6** consistency with the v8 language
- **U7** deeper AI and browser integration where it helps

The reviewers proposed changes, not just problems. Each family has a priority from P0 (fix before building) to P3.

## 2. What recurs everywhere (fix once, in the foundation)

| # | Finding | Where | Fix |
|---|---|---|---|
| 1 | Touch targets under 48 px: row pencils and ×, chips, small icon buttons | All areas, worst in Browser, Money and Settings | 48 px minimum in the RC0 components. Rows get a ⋯ menu instead of tiny glyphs. |
| 2 | The floating dock overlaps the last rows and primary buttons | Money, Settings, Life lists | Bottom padding equal to the dock height plus 16 px. Primary actions sit above the dock or in sheets. |
| 3 | Preview, sample and fixture scaffolding visible as screens ("preview", "sample payment", alias pages) | Money (many), Settings, Suggested | Remove from the product. Keep fixtures only in tests and the component library. |
| 4 | Confirmation pages and dialogs where Undo would do | Money entries, memories, bookmarks, downloads | Act at once with a snackbar Undo (5 s). Confirm only destructive, irreversible actions. |
| 5 | Large serif titles and headers spending 100–120 px before content | Library pages, Settings, Money | A 56 px app bar on task pages. Serif titles only on overview pages and inside content. |
| 6 | No search where lists are long | Settings, Money entries, history, bookmarks | Settings search, plus the Lemma bar (`06`) with per-area scopes |
| 7 | Toggles that need a separate Save | Settings, Security | Toggles apply immediately, with Undo where it matters |
| 8 | Missing loading, empty and offline states | Life, Money, Reader tools | Skeleton loading, honest empty states with one action, and offline banners |
| 9 | Full-page forms for quick tasks | Browser Ask, Money logging, Reader Ask | Bottom sheets that keep context: the Companion, the Log money sheet, the Reader Ask sheet |
| 10 | AI as a separate destination rather than next to the thing | Browser, Reader, Money | Ask in place: the Companion, Reader margin answers, Money "Check price" and answers in the Lemma bar |

## 3. Area by area

### Browser and Claude (61 families): see `03`, `04` and `05`

The v8 browser looks calm but behaves like a set of app pages. It has no omnibox overlay, two- or three-tap Forward, Reload and New tab, and a full-page Ask. v9 replaces most of these families with the Chrome-grade shell (`03`) and the Companion (`04`). Drive, approval, payment, memories, fullscreen and PiP are kept as v8 with calmer details (B40).

Top changes:
1. Omnibox overlay with grouped suggestions (B28)
2. Companion sheet or side panel instead of the full-page Ask (B34)
3. Menu sheet with the Chrome order (B30)
4. Tab grid with groups and swipe-close with Undo (B29)
5. History with clear data by time range, and downloads with progress (B33)
6. 48 px Stop and a collapsible activity card while driving (B40)

### Money (74 families): RC3 and RC4

Money has strong parts but too many pages for one job, and sample scaffolding.

Top changes:
1. One review sheet (Approve · Edit · Reject with Undo) that merges Inbox and To check
2. Overview and Forecast merged into one answer-first screen with a Balance · Reserve · Safe-to-spend strip
3. A fast Log money sheet (amount first, category chips, Undo)
4. A dense Entries list with natural-language search (shared with the Lemma bar's money parser, `06` §4)
5. **Check price in the mini browser** on decisions, wishlist, shopping list and Kite basket (OS-L48)
6. Remove the preview and alias pages
7. 48 px targets and dock-overlap fixes

### Reader (29 families): RC5

Reading itself is good. The tools around it cost too much space and too many steps.

Top changes:
1. A selection toolbar plus a half-height **Ask sheet**, so the page stays visible
2. Answers pinned to the passage as margin notes
3. The top and bottom chrome collapse on scroll (about 300 px back)
4. Look up and references in the **mini browser**, side by side on iPad (OS-L48)
5. Circle or draw on figures to ask (the same pattern as Draw to ask)
6. Real Contents, Marks and Find tools instead of placeholder pages

### Today, Life, components and suggested (46 families): RC1, RC2, RC7, RC8

Today core is frozen. Around it, the opportunity is one place that says what needs you.

Top changes:
1. A **Needs you** list on Today (approvals waiting, reviews due, bills, research done) and a full-width Lemma bar (D27)
2. The dock with Browser (Option B, D28)
3. Mail and activity: swipe Done and Snooze; prefilled task and calendar actions with Undo
4. Toggles that apply immediately
5. Skeleton loading

The suggested-feature screens (cash check, supply check, Money hub) fold into Money, which avoids parallel hubs.

### Settings, Security and Connections (36 families): RC6

The structure is right, but finding things is slow, and consent texts differ from screen to screen.

Top changes:
1. **Settings search** and a **Safety check** card (connections, sites Claude may use, devices, passkey)
2. A new **Browser** section (`03` §10)
3. One shared consent component (scope, duration, what it cannot do, revoke) used by OAuth consent, site grants and connections
4. Security as the single console for grants and what Claude saw
5. Remove the preview wording; auto-save with Undo
6. Fix the contrast and logic of Reminders
7. Expand Appearance (themes in day and night, text size, the muted background switch from REDESIGN-1)

## 4. Open questions for Mayank

1. Navigation: Browser in the dock as the default (D28)?
2. Today: allow the Lemma bar and the Needs you list above the frozen overview (D27)?
3. Money: merge the suggested hubs (cash check, supply check) into Money proper rather than keeping a separate Suggested area?
4. Settings: should Security stay a separate destination, or become a Settings section with a Safety check card on Today?

## 5. Note on this document

The synthesis agent for this document stopped at the usage limit, so this version was written directly from the area reviews. It is condensed: the per-family table lives in `10-v8-reference.md` (status and priority for all 246 families), and the full findings live in `reviews/`.
