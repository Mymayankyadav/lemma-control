# 02 · Chrome parity checklist

**Lemma v9 plan · 8 December 2026.** You asked that the browser's feature list at least match Chrome's. This is the check. It takes the 511-row Chrome feature list in `reviews/chrome-features.md` (Android first, with desktop and iOS where they matter) and says, for every **Must** feature, what Lemma has after v9 and which task delivers it. Should, Could and Skip features are summarised by area in §4.

**About the source list.** A reviewer agent compiled `reviews/chrome-features.md` from knowledge on 8 December 2026; it was **not checked against Chrome's release notes**. Rows marked (?) are 2025–26 features whose name or rollout is uncertain. Check a row against Chrome before a builder relies on it. The Lemma column below comes from this plan's specs and from what the current app already has (B7–B10, plan 05). It does not come from the v8 images, which are a proposal and not the current app (`10-v8-reference.md`).

## 1. Status key

| Status | Meaning |
|---|---|
| **Has** | The current Lemma browser has it. A v9 task may restyle or extend it (named in Where). |
| **v9** | A v9 task delivers it (named in Where). |
| **Engine** | GeckoView or Android provides it. The named task exposes, configures or tests it. |
| **Device** | Your Android password manager or autofill provider does it, by design: Lemma stores no passwords or cards (B10, D22). |
| **Different** | Lemma does it another way on purpose. The reason is in Where. |
| **Engine limit** | GeckoView cannot match Chrome here. Where says what Lemma does instead. |
| **Check** | Probably already met. The named test or device check confirms it. |
| **Not planned** | Left out on purpose, with the reason. |

## 2. Result

After v9, **164 of the 170 Must features are met**: as in Chrome, by the engine or the device, or in a deliberately different form.

- The current app has 19 of them.
- v9 tasks deliver 122.
- GeckoView or Android provides 10, and your password manager handles 6.
- 4 are done differently on purpose.
- 3 are expected to be met and are confirmed by a named test (**Check**).

The other 6 are not met:

- 3 are engine limits: file reputation for downloads, which appears in two rows, and site isolation.
- 3 are website push notifications, which are not planned.

Writing this checklist exposed gaps in the first spec drafts. They are now fixed in the specs and in `03-browser-chrome-parity.md`:

| Gap | Now in |
|---|---|
| A New tab page with shortcut tiles and Continue (mockup B15) | B28 and 03 §3.4 |
| Error and offline pages | B28 |
| Drag to reorder tabs, and a group menu with Rename, Colour, Ungroup and Close | B29 |
| Match case and Whole words in Find | B31 |
| History Select mode and row menus | B33 |
| Retry for failed downloads | B33 |
| A warning before opening an APK or a script | B33 |
| Passkey and Safe Browsing device checks | B32 |
| An accessibility line (TalkBack labels, focus order, 48 px targets, 200 % text) | B28–B33 |

| Area | Must | Should | Could | Skip | Must rows after v9 |
|---|---|---|---|---|---|
| 1. Toolbar & navigation | 15 | 9 | 3 | 0 | Has 1, v9 12, Different 2 |
| 2. Omnibox | 10 | 11 | 7 | 5 | v9 10 |
| 3. New Tab page | 5 | 3 | 4 | 3 | Has 1, v9 4 |
| 4. Tabs | 18 | 15 | 4 | 4 | Has 1, v9 15, Different 1, Check 1 |
| 5. Incognito | 5 | 6 | 0 | 2 | Has 3, Engine 2 |
| 6. Bookmarks & Reading list | 8 | 7 | 2 | 1 | v9 8 |
| 7. History | 9 | 5 | 4 | 2 | Has 1, v9 7, Different 1 |
| 8. Downloads | 11 | 8 | 3 | 0 | Has 1, v9 9, Engine limit 1 |
| 9. Page tools | 15 | 22 | 3 | 5 | Has 2, v9 12, Engine 1 |
| 10. Context menus & text selection | 13 | 10 | 7 | 2 | v9 13 |
| 11. Media | 10 | 6 | 1 | 4 | Has 3, v9 2, Engine 5 |
| 12. Safety & privacy | 19 | 14 | 6 | 13 | v9 16, Engine limit 2, Not planned 1 |
| 13. Passwords, passkeys & autofill | 10 | 7 | 1 | 6 | Has 3, Engine 1, Device 6 |
| 14. Sync & devices | 0 | 6 | 5 | 6 | — |
| 15. Personalization | 8 | 9 | 4 | 2 | Has 2, v9 6 |
| 16. Accessibility | 7 | 5 | 2 | 2 | v9 6, Check 1 |
| 17. Performance | 3 | 6 | 2 | 5 | v9 1, Engine 1, Check 1 |
| 18. AI features | 0 | 3 | 12 | 9 | — |
| 19. Shopping | 0 | 0 | 2 | 5 | — |
| 20. Developer | 0 | 5 | 4 | 3 | — |
| 21. Extensions & Notifications | 4 | 3 | 3 | 2 | Has 1, v9 1, Not planned 2 |
| 22. Misc | 0 | 2 | 7 | 11 | — |
| **All** | **170** | **162** | **86** | **92** | Has 19, v9 122, Engine 10, Device 6, Different 4, Engine limit 3, Check 3, Not planned 3 |

## 3. Every Must feature

### 1. Toolbar & navigation

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 1 | Top address bar | v9 | B28 · Top or Bottom; the setting is in B32 | Default omnibox and actions at top |
| 2 | Bottom toolbar option | v9 | B28 · Bottom is the default | Move address bar to bottom (setting) |
| 3 | Back/forward buttons and long-press history | v9 | B28 | Navigate; long-press shows session history list |
| 4 | Swipe back/forward edge gesture | Different | The Android back gesture goes back in the tab (B28); a sideways swipe on the address bar switches tabs, as in Chrome Android | System edge swipe navigates history |
| 5 | Pull-to-refresh | v9 | B28 · `SwipeRefreshFeature` | Drag down to reload page |
| 6 | Reload/stop button | v9 | B28 | Toggles reload and stop while loading |
| 7 | Toolbar hides on scroll | v9 | B28 · fades under reduced motion | Address bar collapses while scrolling |
| 8 | Overflow (three-dot) menu | v9 | B30 · menu sheet | Menu of page and app actions |
| 9 | Page info / site security button | v9 | B32 · site sheet from the site chip | Lock icon, connection info, permissions |
| 10 | Tab count button | v9 | B28 | Shows count; opens tab switcher |
| 11 | Full screen mode | Has | Kept; B40 restyles it and adds rotate lock | Web content fullscreen, exit gesture |
| 12 | Navigation history page-load progress bar | v9 | B28 · 2 px line | Loading progress indicator |
| 13 | Open links from other apps | v9 | B32 · default-browser role; links from other apps open in a new Personal tab | Default browser intent handling |
| 14 | Make default browser prompt | v9 | B32 · Android role request | Prompt/settings to become default |
| 15 | Set as default for links, tel, mailto | Different | Lemma takes the browser role (B32); tel: and mailto: links open the phone and mail apps, as in Chrome | Handle intent filters |

### 2. Omnibox

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 16 | Unified search/URL box | v9 | B28 overlay; OS-L45 adds Lemma and Money results | One field for URL or query |
| 17 | Inline autocomplete | v9 | B28 | Completes domains as you type |
| 18 | History suggestions | v9 | B28 · B8 history | Match visited pages |
| 19 | Bookmark suggestions | v9 | B28 | Match saved bookmarks |
| 20 | Open-tab "Switch to tab" suggestion | v9 | B28 | Jump to already-open tab |
| 21 | Search suggestions | v9 | B28 · never for Private tabs; on/off in B32 | Remote query predictions |
| 22 | Clipboard link suggestion | v9 | B28 | "Link you copied" chip |
| 23 | Search engine switch | v9 | B32 · engine list with custom `%s` | Change default engine, quick-switch |
| 24 | Copy/share URL from omnibox | v9 | B28 · edit actions | Long-press toolbar copy/paste & go |
| 25 | Paste and go | v9 | B28 | Context action to load clipboard |

### 3. New Tab page

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 26 | Search box on NTP | v9 | B28 · new tab page (03 §3.4, mockup B15) | Search/URL entry |
| 27 | Most-visited shortcuts | v9 | B28 · ranked on the phone | Tiles of frequent sites |
| 28 | Custom shortcuts (add/edit/remove) | v9 | B28 · My shortcuts | User-managed tiles |
| 29 | Custom homepage setting | v9 | B32 · Homepage and new tab | Pick homepage URL or NTP |
| 30 | Startup page / continue where left off | Has | Tabs come back after a restart (B7); homepage in B32 | Restore last session |

### 4. Tabs

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 31 | Tab grid switcher | v9 | B29 | Thumbnail cards of tabs |
| 32 | New tab / new incognito tab | v9 | B29 "+" and B30 menu | Open tab of either kind |
| 33 | Close tab (swipe/X) | v9 | B29 · swipe, 48 px × | Dismiss tabs |
| 34 | Undo close tab snackbar | v9 | B29 · 5 s | Restore just-closed tab |
| 35 | Close all tabs | v9 | B29 | One-action close all |
| 36 | Reopen closed tab | v9 | B29 · Recently closed | Restore last closed |
| 37 | Recently closed tabs list | v9 | B29 · 25 entries, never Private | Browse and restore closed tabs |
| 38 | Tab groups | v9 | B29 | Group tabs together |
| 39 | Tab group color and name | v9 | B29 · eight subject colours | Label/colour groups |
| 40 | Add tab to group / drag to group | v9 | B29 | Reorganize tabs |
| 41 | Ungroup / delete group | v9 | B29 · group menu | Dissolve or delete |
| 42 | Tab search | v9 | B29 | Search open tabs by title/URL |
| 43 | Tab reorder (drag) | v9 | B29 · long-press and move | Rearrange tabs |
| 44 | Tab thumbnail capture | v9 | B29 | Live/screenshot previews |
| 45 | Tab restore after crash | Has | B7 restore; B29 adds groups to it | Recover tabs after crash |
| 46 | Tab discarding restore | Check | Restore after restart exists (B7); B29's restart test also covers a tab whose content process was killed | Reload discarded tab seamlessly |
| 47 | Tab strip reorder by long-press (phone) | v9 | B29 · phones use the grid and list; tablets get B28's tab strip | Drag in grid |
| 48 | Window/Tab strip on iPad web | Different | The iPad and the website have no Lemma browser engine; OS-L49 adds Open beside and Pop out | Tabs in web app |

### 5. Incognito

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 49 | Incognito tabs | Has | Private tabs in their own process | Private session, no history saved |
| 50 | Separate incognito tab switcher | Has | B29 restyles it with a Personal and Private switch | Distinct tabs UI |
| 51 | Third-party cookies blocked in incognito | Engine | GeckoView private browsing; B32 shows the setting | Default block |
| 52 | Incognito tracking protection | Engine | B32 · Standard or Strict | Extra protection |
| 53 | Reopen after app restart wipes | Has | Private tabs are not restored and record nothing | Incognito not restored |

### 6. Bookmarks & Reading list

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 54 | Add bookmark (star) | v9 | B30 · one tap, Edit in the snackbar | Save page quickly |
| 55 | Bookmark folders | v9 | B33 | Organize hierarchy |
| 56 | Edit/move/delete bookmark | v9 | B33 · Undo | Management |
| 57 | Bookmark manager | v9 | B33 | Browse/search all |
| 58 | Bookmark search | v9 | B33 | Search titles/URLs |
| 59 | Import bookmarks (HTML) | v9 | B33 · brings your Chrome bookmarks | Load Netscape file |
| 60 | Export bookmarks | v9 | B33 | HTML export |
| 61 | Bookmark shortcut in menu | v9 | B30 | Quick add |

### 7. History

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 62 | History page | Has | B33 rebuilds it: day groups, 48 px rows | Chronological visited list |
| 63 | History search | v9 | B33 | Search by text |
| 64 | Delete individual items | v9 | B33 · swipe, Undo | Remove entries |
| 65 | Multi-select delete | v9 | B33 · Select mode | Bulk remove |
| 66 | Clear browsing data | v9 | B33 · Delete browsing data | Remove history/cookies/cache |
| 67 | Time ranges (1h/24h/7d/4w/all) | v9 | B33 · cookies and cache clear in full or per site only (engine) | Scope deletion |
| 68 | Basic vs Advanced clear tabs | Different | One sheet with a time range and types (B33) | Choose data types |
| 69 | Most visited | v9 | B28 · new tab tiles | Frequency ranking |
| 70 | Open history item in new tab | v9 | B33 · row menu | Context actions |

### 8. Downloads

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 71 | Download manager UI | Has | B33 adds filters, progress and row actions | List downloads |
| 72 | Progress notification | v9 | B33 · `feature-downloads` | Live progress and actions |
| 73 | Pause/resume | v9 | B33 | Control download |
| 74 | Cancel download | v9 | B33 | Stop |
| 75 | Retry failed | v9 | B33 | Re-attempt |
| 76 | Open file / open with | v9 | B33 | Intent to handler |
| 77 | Delete download (and file) | v9 | B33 · Delete file confirms | Remove |
| 78 | Dangerous download warnings | Engine limit | B33 warns by file type (APK, scripts); GeckoView has no file-reputation service | Safe Browsing check |
| 79 | Intercept video/image saving | v9 | B30 Download image; B36 Save options for media | Download media from context |
| 80 | Background download continues | v9 | B33 · download service | Survive app close |
| 81 | Open PDFs in-app | v9 | B33 · Lemma Reader or Android viewer | Built-in PDF viewer |

### 9. Page tools

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 82 | Find in page | Has | B31 adds Match case and Whole words | Search text, count, next/prev |
| 83 | Translate page | v9 | B31 · on-device (D29) | Whole-page translation |
| 84 | Per-site zoom | v9 | B31 · re-applied on tab focus | Remember zoom per site |
| 85 | Text scaling (system) | v9 | B32 · default text size | Follow font size |
| 86 | Page zoom slider | v9 | B31 · 50–300 % | Default zoom % |
| 87 | Force enable zoom | v9 | B32 · Accessibility | Override no-zoom viewports |
| 88 | Reader mode / Simplified view | v9 | B31 · `feature-readerview` | Clean article layout |
| 89 | Reader appearance (font/theme) | v9 | B31 | Style simplified view |
| 90 | Share page | v9 | B30 Share…; B31 QR code (D30) | System share sheet |
| 91 | Request desktop site | Has | B30 adds Always for this site | Toggle UA |
| 92 | Add to home screen | v9 | B31 · `feature-pwa` | Shortcut |
| 93 | Check for page language | v9 | B31 · translate bar | Language detection |
| 94 | WebAuthn / Credential Manager | Engine | GeckoView WebAuthn with Android's passkey provider; B32 records a device check | Passkey APIs |
| 95 | Error pages | v9 | B28 · §3.3 | Offline/DNS error with retry |
| 96 | Bookmark/Read mode toolbar | v9 | B31 · Reader view toolbar | Reader button in address bar |

### 10. Context menus & text selection

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 97 | Link: open in new tab | v9 | B30 | Open background tab |
| 98 | Link: open in incognito | v9 | B30 | Private tab |
| 99 | Link: copy link address | v9 | B30 | Copy URL |
| 100 | Link: download link | v9 | B30 | Save target |
| 101 | Link: share link | v9 | B30 | Share sheet |
| 102 | Image: open in new tab | v9 | B30 | View image |
| 103 | Image: download image | v9 | B30 · B36 decides media | Save |
| 104 | Image: copy image / copy image address | v9 | B30 | Clipboard |
| 105 | Image: share image | v9 | B30 | Share sheet |
| 106 | Video: open/copy/download | v9 | B30 · direct files only; B36 for the rest | Media actions |
| 107 | Text selection: copy/cut/paste/select all | v9 | B30 · selection toolbar | Basics |
| 108 | Selection: share | v9 | B30 | Share text |
| 109 | Selection: web search | v9 | B30 | Search selected text |

### 11. Media

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 110 | Picture-in-picture video | Has | B40 adds Back to tab and play/pause | Floating video player |
| 111 | Background audio playback | Has | Media service (B9); Background play in B32 | Keep audio after leaving app |
| 112 | Media notification controls | Has | B9 media service | Play/pause/seek lockscreen |
| 113 | Media Session API | Engine | GeckoView media session, used by B9 | Metadata/actions from sites |
| 114 | Chrome's autoplay controls | v9 | B32 · Block audible, Allow, Block all | Sound allow/block per site |
| 115 | Fullscreen video orientation lock | v9 | B40 · rotate lock | Auto-rotate to landscape |
| 116 | Playback speed (native controls) | Engine | The page's own controls; Listen has its own speed (B31) | Video speed |
| 117 | EME/DRM (Widevine) | Engine | Plays with the Protected content permission (B32); never saved (invariant 13) | Protected streaming |
| 118 | Codecs (AV1/HEVC) | Engine | Android's decoders through GeckoView | Hardware decode |
| 119 | WebRTC camera/mic | Engine | B32 prompts and per-site switches | Calls and meetings |

### 12. Safety & privacy

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 120 | Safe Browsing: standard | v9 | B32 · records the list provider and key | Hash-prefix check of URLs |
| 121 | HTTPS-First mode | v9 | B32 · HTTPS-Only with exceptions | Upgrade to HTTPS, warn |
| 122 | HTTPS interstitial warnings | v9 | B28 · Lemma-style error pages | Cert error pages |
| 123 | Site settings page | v9 | B32 | Per-site and global permissions |
| 124 | Permission: location | v9 | B32 | Geolocation |
| 125 | Permission: camera | v9 | B32 | Camera |
| 126 | Permission: microphone | v9 | B32 | Microphone |
| 127 | Permission: notifications | Not planned | Website push is skipped; the row says "Not supported in Lemma" | Push |
| 128 | Permission: pop-ups and redirects | v9 | B32 | Block pop-ups |
| 129 | Permission: sound/autoplay | v9 | B32 | Mute |
| 130 | Permission: protected content | v9 | B32 | DRM IDs |
| 131 | Cookies: allow/block all | v9 | B32 | Cookie control |
| 132 | Third-party cookies block | v9 | B32 | Block cross-site cookies |
| 133 | Third-party cookie exceptions | v9 | B32 · site settings exceptions | Per-site allow |
| 134 | Tracking protection (ETP) | v9 | B32 · Standard or Strict, off per site | Block trackers |
| 135 | Do Not Track / Global Privacy Control | v9 | B32 · Global Privacy Control | Send DNT/GPC |
| 136 | Secure DNS (DoH) | v9 | B32 · GeckoView secure DNS modes | Encrypted DNS provider |
| 137 | Sandboxed iframes, site isolation | Engine limit | GeckoView isolates sites less than Chrome on Android; Lemma adds its own processes for Private, Drive and recipe lookups | Process isolation |
| 138 | Safe Browsing downloads warnings | Engine limit | As row 8: file-type warning (B33) plus Safe Browsing lists (B32) | See Downloads |

### 13. Passwords, passkeys & autofill

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 139 | Save password prompt | Device | Your Android password manager offers to save; Lemma stores no passwords (D22) | Offer to save logins |
| 140 | Autofill passwords | Has | Android Autofill in GeckoView (B10) | Fill saved logins |
| 141 | Password manager UI | Device | In your password manager; B32 links to it | View/edit/delete |
| 142 | Password export/import CSV | Device | In your password manager | Data portability |
| 143 | Strong password generator | Device | Your password manager, where it offers one | Suggest strong password |
| 144 | Biometric reauth for passwords | Device | Your password manager | Require unlock to fill |
| 145 | Passkeys | Engine | WebAuthn with Android's passkey providers; B32 device check | Create/use FIDO2 passkeys |
| 146 | Third-party credential provider | Has | Android Autofill provider; B32 shows how to change it | Bitwarden etc. |
| 147 | Autofill addresses | Device | Your autofill provider; B32 row | Save/fill addresses |
| 148 | Autofill popup suggestions (keyboard/dropdown) | Has | Android Autofill suggestions in the keyboard | Inline suggestions |

### 15. Personalization

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 149 | Light/dark/system theme | Has | Lemma day and night; B40 tokens | Browser UI theme |
| 150 | Homepage setting | v9 | B32 | Custom URL |
| 151 | Default search engine | v9 | B32 | Choose |
| 152 | Language settings | v9 | B32 · Languages | Accept-Language, UI language |
| 153 | Address bar position setting | v9 | B28 and B32 | Top/bottom |
| 154 | Startup behaviour | Has | Tab restore (B7); homepage in B32 | NTP/continue/specific pages |
| 155 | Languages: translate prompts | v9 | B31 and B32 | Prompts |
| 156 | About / version / updates | v9 | B32 · GeckoView version and patch date | App info |

### 16. Accessibility

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 157 | Text scaling (default zoom/font) | v9 | B32 | Larger text |
| 158 | Force enable zoom | v9 | B32 | Override pinch block |
| 159 | Simplified view | v9 | B31 · Reader view | Reader mode |
| 160 | Screen reader (TalkBack) | v9 | Accessibility line in B28–B33 (labels, focus order, 48 px, 200 % text) | Full ARIA support |
| 161 | Switch/keyboard navigation | v9 | Same accessibility line | Focus navigation |
| 162 | Tab accessibility labels | v9 | B29 | Announce tab state |
| 163 | Accessibility page zoom to 500% | Check | B31 stops at 300 %; this list's 500 % is unverified. Raise B31's limit if Chrome's is higher | Large zoom |

### 17. Performance

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 164 | Tab discarding restore | Check | As row 4: B7 restore, covered by B29's restart test | Reload discarded tabs |
| 165 | Hardware acceleration | Engine | GeckoView | GPU |
| 166 | Cache management | v9 | B33 cached files; B32 site data | Clear cache |

### 21. Extensions & Notifications

| # | Chrome feature | Lemma after v9 | Where | What Chrome does |
|---|---|---|---|---|
| 167 | Site push notifications | Not planned | Website push is skipped (03 §8) | Web Push alerts |
| 168 | Notification permission prompts | Not planned | As above | Ask to allow |
| 169 | Download notifications | v9 | B33 | See Downloads |
| 170 | Media notifications | Has | B9 media service | See Media |

## 4. Should, Could and Skip, by area

These rows are not mapped one by one yet. Before each B task starts, Control (or the task's builder, as part of reading the spec) should tick the Should rows of the areas that task owns. That is a short follow-up and needs no new design. The main points by area:

- **Toolbar, omnibox, New tab page (B28).** Toolbar shortcut slot (Chrome's adaptive button), voice search when the host registers it, scope chips and `@tabs` / `@bookmarks` / `@history` (Chrome's site search shortcuts), and answers in the omnibox (calculator, units, dates; OS-L45). Skip: the Discover feed, sponsored tiles and Google-account features.
- **Tabs (B29).** List view, Inactive tabs, Pinned tabs, Select tabs and Move to Private are all in B29. The tablet tab strip is in B28.
- **Incognito (B29, B32).** Lock Private tabs with biometrics (androidx.biometric, already approved in A18). Third-party cookies blocked in Private.
- **Bookmarks, Reading list, History (B33).** Reading list Unread/Read and offline copies; history grouped by topic, worked out on the phone (Chrome's Journeys); Quick delete (last 15 minutes) in the menu.
- **Downloads (B33, B36).** Filters, Show in folder, Add to Reader for PDFs. Save options for media follows the media.save rule (D32): only routes the site itself offers or that the law allows.
- **Page tools (B31).** Listen to this page, Print, QR code (D30), Desktop site per site (B30) and page zoom per site. Not planned at first: long screenshot (Save as PDF covers it).
- **Context menus (B30).** Lemma adds Ask, Explain, Define, Highlight and Make a card to the Chrome set. Image search offers Google Lens, Bing, TinEye or Yandex (your default first).
- **Media (B32, B40, B36).** Autoplay, Background play and Picture-in-picture on leave are settings. Save this moment bookmarks a time in a video. Streamed or DRM media is never saved (invariant 13).
- **Safety and privacy (B32).** Site data per site, Delete browsing data when you leave Lemma, HTTPS-Only exceptions. Skip: Chrome's account-linked features (Enhanced Safe Browsing, the Privacy Guide's Google account steps).
- **Passwords and autofill.** All Device: Lemma never stores passwords or cards (D22). Settings › Browser explains how to change the Android provider.
- **Sync and devices (B40, D35).** Send to your devices uses the existing Lemma path (B40). Recent tabs from the iPad or website appear in the menu (B30). Bookmark sync between the phone and the website is decision D35. Skip: Chrome Sync and a Google account.
- **AI features (B34–B38, OS-L46–OS-L48).** Chrome's Gemini features map to Lemma's Companion: Ask about this page, selection or image; Draw to ask; Research runs; Check price in the mini browser. All go to your own Claude, with consent and redaction (invariants 11–13). Skip: on-device Gemini Nano and Google-account AI features.
- **Shopping.** Price tracking is replaced by Check price (OS-L48), which asks Claude. Lemma never stores cards.
- **Developer.** Skipped for now. GeckoView supports remote debugging over USB (`remoteDebuggingEnabled`); turning it on in debug builds is a small follow-up for Control.
- **Extensions and notifications.** WebExtensions are not planned: an extension could act on pages around Claude's guard and the redaction rules (plan 18). Website push is not planned (it needs a push service). Download and media notifications are in B33 and B9.

## 5. Different by design, and engine limits

- **Passwords, payment cards and addresses** stay with your Android password manager and autofill provider (B10, D22). Lemma never sees them; Claude never fills them.
- **Website notifications** are not supported. The site sheet says so plainly.
- **Extensions** are not supported. Reason: the guard and redaction (plan 18).
- **Sync** is Lemma's own (Send to devices, Recent tabs, D35), not a Google account.
- **Site isolation.** GeckoView's process model on Android isolates sites less than Chrome's. Lemma keeps Private, Drive and recipe lookups in their own processes (plan 05), and Claude's driving runs only in the Drive process.
- **Download reputation.** GeckoView has no file-reputation service. Safe Browsing blocks known-bad addresses (B32), and B33 warns before opening APKs and scripts.
- **Delete browsing data.** Gecko clears cookies and cache in full or per site only, so for a short time range those two rows say "All time only" (B33).
- **Page zoom** goes to 300 % (B31). Raise it if Chrome's current maximum is higher (row 163 is unverified).
