# Chrome feature parity checklist for Lemma browser (as of Dec 2026)

Compiled from knowledge, not web-verified in this pass. Items marked (?) are 2025-26 features whose exact rollout or naming is uncertain; re-verify before spec.
Platforms: A = Android, D = desktop, i = iOS. Priority: Must / Should / Could / Skip.
GeckoView notes use Mozilla Android-Components (AC) names.

## 1. Toolbar & navigation
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Top address bar | Default omnibox and actions at top | A D i | Must | Baseline UI |
| Bottom toolbar option | Move address bar to bottom (setting) | A i | Must | One-hand use; AC browser-toolbar supports both |
| Back/forward buttons and long-press history | Navigate; long-press shows session history list | A D i | Must | GeckoSession history delegate |
| Swipe back/forward edge gesture | System edge swipe navigates history | A | Must | Predictive back integration |
| Pull-to-refresh | Drag down to reload page | A i | Must | AC SwipeRefreshFeature |
| Reload/stop button | Toggles reload and stop while loading | A D i | Must | Core |
| Swipe toolbar to switch tabs | Horizontal swipe on address bar changes tab | A | Should | Heavy-user speed gesture |
| Swipe toolbar down to open tab grid | Pull toolbar down opens tab switcher | A | Should | Quick access |
| Toolbar hides on scroll | Address bar collapses while scrolling | A i | Must | Screen space; AC engine-view dynamic toolbar |
| Customizable toolbar shortcut button | Choose share/voice/new tab/translate on toolbar | A | Should | Chrome 2024+ adaptive button |
| Home button | Optional button opening homepage | A D | Should | Simple setting |
| Overflow (three-dot) menu | Menu of page and app actions | A D i | Must | Entry point for tools |
| Page info / site security button | Lock icon, connection info, permissions | A D i | Must | Trust indicator |
| Tab count button | Shows count; opens tab switcher | A i | Must | Core |
| Full screen mode | Web content fullscreen, exit gesture | A D i | Must | Video and games |
| Predictive back animation | Android 14+ back preview | A | Could | Polish |
| Navigation history page-load progress bar | Loading progress indicator | A D i | Must | Feedback |
| Keyboard shortcuts (hardware) | Ctrl+T, Ctrl+L, etc. | A D | Should | iPad/desktop web app |
| Open links from other apps | Default browser intent handling | A | Must | Required default-browser role |
| Make default browser prompt | Prompt/settings to become default | A | Must | Android role request |
| Set as default for links, tel, mailto | Handle intent filters | A | Must | Standard |
| Search widget / home-screen widget | Search, voice, Lens, dino shortcuts widget | A | Should | Quick entry |
| App shortcuts (long-press icon) | New tab, new incognito, voice search | A | Should | Android shortcuts |
| Split screen / multi-window | Multiple browser windows side by side | A D | Should | Android multi-instance; tablets |
| Multi-window tab drag | Drag tabs between windows | A D | Could | Tablet only |
| Tablet UI (tab strip) | Desktop-style tab strip on tablets | A i | Should | iPad web app needs it |
| Foldable/large-screen layouts | Adaptive layouts for folds | A | Could | Not target device |

## 2. Omnibox
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Unified search/URL box | One field for URL or query | A D i | Must | Core; AC feature-awesomebar |
| Inline autocomplete | Completes domains as you type | A D i | Must | AC ShippedDomainsProvider/history |
| History suggestions | Match visited pages | A D i | Must | AwesomeBar HistoryStorageSuggestionProvider |
| Bookmark suggestions | Match saved bookmarks | A D i | Must | BookmarksStorageSuggestionProvider |
| Open-tab "Switch to tab" suggestion | Jump to already-open tab | A D i | Must | SessionSuggestionProvider |
| Search suggestions | Remote query predictions | A D i | Must | Needs search engine suggest URL; privacy toggle |
| Trending/zero-prefix suggestions | Suggestions on focus before typing | A D i | Skip | Server-driven; replace with recents |
| Recent searches on focus | Recent queries shown on empty omnibox | A D | Should | Local only |
| Clipboard link suggestion | "Link you copied" chip | A D i | Must | AC ClipboardSuggestionProvider |
| Clipboard text suggestion | "Text you copied" search | A | Should | Cheap |
| Clipboard image suggestion | Search image you copied (Lens) | A | Skip | Needs Lens; maybe Mozilla/Bing visual search |
| Entity suggestions | Rich suggestions with image/subtitle | A D i | Could | Needs search provider data |
| Answer cards (weather/calc/units/currency) | Inline answers in dropdown | A D i | Could | Provider-supplied; local calculator doable |
| Local calculator | Evaluate expressions in omnibox | D (A?) | Could | Easy offline win |
| Site search keywords | Custom search engines by keyword | D | Should | Power-user; shortcut-based search |
| @bookmarks scope | Restrict omnibox to bookmarks | A D i | Should | Local filter |
| @history scope | Restrict omnibox to history | A D i | Should | Local filter |
| @tabs scope | Restrict omnibox to open tabs | A D i | Should | Local filter |
| @gemini scope | Ask Gemini from omnibox | D A(?) | Skip | Replace with configurable AI backend |
| Starter pack engines (@google etc.) | Built-in engine shortcuts | D | Could | Optional |
| Voice search | Mic button speech query | A D i | Should | Android SpeechRecognizer |
| Lens in omnibox | Camera/gallery visual search | A D i | Could | Replace with configurable reverse-image search |
| AI Mode entry in omnibox | Button launching Google AI Mode (?) | A D | Skip | Replace with pluggable AI/search handoff |
| Delete individual suggestions | Long-press removes history suggestion | A D i | Should | Privacy control |
| Search engine switch | Change default engine, quick-switch | A D i | Must | AC SearchEngineManager |
| Search engine list by region | Per-region defaults | A D | Skip | Single user; manual |
| Add custom search engine | User-defined URL template | D (A?) | Should | Parity with Firefox |
| Search with Google Lens on page | Circle-to-search on page region | A | Could | Android overlay; low value |
| Omnibox URL elision/ trimming | Show host only, full on tap | A D i | Should | Phishing-safety UX |
| Copy/share URL from omnibox | Long-press toolbar copy/paste & go | A D | Must | Basic |
| Paste and go | Context action to load clipboard | A D i | Must | Basic |
| QR scan in omnibox | Scan QR code to open URL | A i | Should | Camera permission |
| Shortcuts on omnibox focus (Most visited carousel) | Tiles under focused omnibox | A | Could | Overlap with New Tab |

## 3. New Tab page
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Search box on NTP | Search/URL entry | A D i | Must | Core |
| Most-visited shortcuts | Tiles of frequent sites | A D i | Must | AC top-sites feature |
| Custom shortcuts (add/edit/remove) | User-managed tiles | A D i | Must | Core |
| Discover feed | Personalized article feed | A i | Skip | Google-account service; replace with RSS/bookmarks feed |
| Discover follow/interests | Follow sites in feed | A i | Skip | Replace with local RSS follow |
| Following feed (web feed follow) | Subscribe to site feeds | A i | Could | RSS reader on NTP is a nice replacement |
| Feed on/off toggle | Hide Discover | A i | Skip | N/A |
| Quick action chips (Lens, voice, incognito) | Buttons below search box | A | Should | Quick entry |
| Chrome Cards (tab resume, price, history) | Contextual cards on NTP | A | Could | Local "continue where left off" |
| Resume last tab card | Return to recent tab | A | Should | Local session data |
| Tab group cards on NTP | Show recent groups | A | Could | Polish |
| Background/themes on NTP | Custom NTP image | A D | Could | Cosmetic |
| Custom homepage setting | Pick homepage URL or NTP | A D i | Must | Setting |
| Startup page / continue where left off | Restore last session | A D i | Must | Session restore |
| Home-screen widget for NTP | Search widget | A | Should | See toolbar section |

## 4. Tabs
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Tab grid switcher | Thumbnail cards of tabs | A i | Must | AC browser-tabstray |
| Tab list layout | Compact list instead of grid | A | Should | Chrome 2024+; heavy-user preference |
| New tab / new incognito tab | Open tab of either kind | A D i | Must | Core |
| Close tab (swipe/X) | Dismiss tabs | A D i | Must | Core |
| Undo close tab snackbar | Restore just-closed tab | A D i | Must | Safety net |
| Close all tabs | One-action close all | A D i | Must | Core |
| Close all with undo | Revert mass close | A | Should | Safety net |
| Reopen closed tab | Restore last closed | D A(?) | Must | Session history |
| Recently closed tabs list | Browse and restore closed tabs | A D i | Must | AC recently-closed |
| Tab groups | Group tabs together | A D i | Must | Chrome staple |
| Tab group color and name | Label/colour groups | A D i | Must | Core to groups |
| Add tab to group / drag to group | Reorganize tabs | A D | Must | Core |
| Collapse/expand group | Hide group tabs | D A | Should | Declutter |
| Ungroup / delete group | Dissolve or delete | A D | Must | Core |
| Open link in new tab in group | Context-menu option | A | Should | Parity |
| Shared tab groups | Collaborate on a group (?) | A D i | Skip | Needs accounts; single-user |
| Synced tab groups | Groups follow across devices | A D i | Should | Replace with Lemma sync (own backend) |
| Tab search | Search open tabs by title/URL | A D i | Must | Heavy-user need |
| Tab reorder (drag) | Rearrange tabs | A D i | Must | Core |
| Pinned tabs | Keep tabs pinned first | D A | Should | Recent Android addition |
| Duplicate tab | Clone tab | D A | Should | Easy |
| Move tab to other window | Cross-window move | A D | Could | Tablet |
| Inactive tabs | Auto-collapse tabs unused 21+ days | A | Should | Local timestamps |
| Tab declutter | Suggest archiving stale/duplicate tabs | A | Should | Heavy-user value |
| Tab archive (auto-archive after N days) | Move old tabs to archive, restorable | A | Should | Setting; local storage |
| Archived tabs page | Review and restore archived | A | Should | Pairs with archive |
| Duplicate tab merge | Declutter duplicates | A | Could | Pairs with declutter |
| Tab hover cards / previews | Preview tab on hover | D | Skip | Desktop only |
| Tab thumbnail capture | Live/screenshot previews | A i | Must | Grid needs it; AC thumbnails |
| Tab restore after crash | Recover tabs after crash | A D i | Must | GeckoView session state |
| Tab discarding restore | Reload discarded tab seamlessly | A D | Must | See Performance |
| Tab strip reorder by long-press (phone) | Drag in grid | A | Must | Core |
| Tab switcher animation | Zoom to card | A | Could | Polish |
| Send tab to device | Push tab to another device | A D i | Should | Replace with Lemma sync |
| Tabs from other devices (Recent tabs) | See tabs open elsewhere | A D i | Should | Replace with Lemma sync |
| Bulk select tabs | Multi-select and act | A | Should | Chrome added; share/close/bookmark |
| Bookmark all tabs | Save selected tabs to folder | A D | Should | Power use |
| Share tab group | Share via link | A | Skip | Needs backend |
| Tab group sharing sync | Cross-device group updates | A D i | Skip | Covered by sync row |
| Window/Tab strip on iPad web | Tabs in web app | i | Must | Lemma web app |
| Link preview (long-press, side peek) | Peek page in sheet | A | Could | Popular; Chrome "Preview page" |

## 5. Incognito
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Incognito tabs | Private session, no history saved | A D i | Must | GeckoView private mode |
| Separate incognito tab switcher | Distinct tabs UI | A D i | Must | Core |
| Biometric lock for incognito | Fingerprint/PIN to reopen | A i | Should | BiometricPrompt |
| Incognito screenshot block | Blocks screenshots by default | A | Should | FLAG_SECURE |
| Third-party cookies blocked in incognito | Default block | A D i | Must | Gecko ETP strict private |
| Incognito tracking protection | Extra protection | A D | Must | Gecko built-in |
| Incognito shortcut/home icon | Launch directly | A | Should | Android shortcut |
| Close all incognito tabs notification | Notification to close | A | Should | Prevents leaking |
| Incognito link handoff | Open external link in incognito | A | Should | Context menu |
| Reopen after app restart wipes | Incognito not restored | A D i | Must | Privacy |
| Guest mode | Temporary profile | D | Skip | Single user |
| Multiple profiles | Switch Google profiles | D | Skip | Single user |
| Incognito lock for iOS Face ID | Require Face ID | i | Should | Parity |

## 6. Bookmarks & Reading list
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Add bookmark (star) | Save page quickly | A D i | Must | AC bookmarks storage |
| Bookmark folders | Organize hierarchy | A D i | Must | Core |
| Edit/move/delete bookmark | Management | A D i | Must | Core |
| Bookmark manager | Browse/search all | A D i | Must | Core |
| Bookmark search | Search titles/URLs | A D i | Must | Core |
| Mobile/Desktop/Other bookmarks roots | Standard roots | A D i | Should | Import compat |
| Bookmark bar | Bar below toolbar | D | Skip | Desktop; NTP shortcuts instead |
| Import bookmarks (HTML) | Load Netscape file | D | Must | Move from Chrome |
| Export bookmarks | HTML export | D | Must | Data ownership |
| Reorder/sort bookmarks | Drag or sort | A D i | Should | Usability |
| Bookmark all tabs | Save group to folder | A D | Should | Listed under tabs |
| Reading list | Save pages to read later | A D i | Should | Chrome side panel / bookmarks |
| Mark read/unread | Track status | A D i | Should | Pairs with list |
| Offline reading list pages | Save offline copy | A D | Could | Overlaps offline pages |
| Bookmark price-tracking | Track from bookmark | A D i | Could | See Shopping |
| Bookmark sync | Cross-device bookmarks | A D i | Should | Replace with Lemma sync |
| Bookmark undo delete | Snackbar undo | A D i | Should | Safety |
| Bookmark shortcut in menu | Quick add | A D i | Must | Core |

## 7. History
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| History page | Chronological visited list | A D i | Must | AC history storage |
| History search | Search by text | A D i | Must | Core |
| Delete individual items | Remove entries | A D i | Must | Core |
| Multi-select delete | Bulk remove | A D i | Must | Core |
| Clear browsing data | Remove history/cookies/cache | A D i | Must | Core |
| Time ranges (1h/24h/7d/4w/all) | Scope deletion | A D i | Must | Core |
| Basic vs Advanced clear tabs | Choose data types | A D i | Must | Core |
| Quick delete | Fast last-15-min wipe from menu | A | Should | Chrome 2024-25; Fire button in AC |
| Delete on exit | Auto-clear selected data on quit | A | Should | Privacy-first; Fenix has it |
| Journeys / grouped history | Cluster visits by topic | D A(?) | Could | Local clustering nice-to-have |
| AI history search | Natural-language history search | D A(?) | Could | Replace with local semantic search |
| Resume journeys on NTP | Return to topic cluster | D A | Could | Pairs with Journeys |
| Most visited | Frequency ranking | A D i | Must | Feeds NTP |
| History for other devices | See other devices | A D i | Should | Replace with Lemma sync |
| Open history item in new tab | Context actions | A D i | Must | Core |
| Share history item | Share URL | A D i | Should | Easy |
| Remove from history via omnibox | Delete suggestion | A D i | Should | See Omnibox |
| Disable history saving | Pause history | A D | Could | Incognito suffices |
| Search history (Web & App Activity) | Account-bound activity | A D i | Skip | Google account; N/A |
| My Activity link | Google activity controls | A D i | Skip | N/A |

## 8. Downloads
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Download manager UI | List downloads | A D i | Must | AC feature-downloads |
| Progress notification | Live progress and actions | A | Must | DownloadService |
| Pause/resume | Control download | A D | Must | Range requests |
| Cancel download | Stop | A D i | Must | Core |
| Retry failed | Re-attempt | A D | Must | Core |
| Open file / open with | Intent to handler | A D i | Must | Android intents |
| Delete download (and file) | Remove | A D i | Must | Core |
| Download location setting | Pick folder | A D | Should | SAF |
| Ask where to save | Prompt every time | D A | Should | Setting |
| Download later (Wi-Fi) | Schedule download | A | Could | Rare |
| Offline pages | Save page for offline | A | Should | Mozilla page archive; use MHTML/WebArchive |
| Auto-open when done | Open file types | A D | Could | Setting |
| Dangerous download warnings | Safe Browsing check | A D i | Must | Gecko Safe Browsing downloads |
| Download search/filter | By type/name | A D | Should | Heavy user |
| Share download | Share file | A D | Should | Easy |
| Block multiple downloads prompt | Ask on repeated downloads | A D | Should | Safety |
| Intercept video/image saving | Download media from context | A D i | Must | Context menu |
| Background download continues | Survive app close | A | Must | Foreground service |
| Download large file Wi-Fi only | Data policy | A | Could | Setting |
| Downloads from incognito cleared | Remove record | A D | Should | Privacy |
| Open PDFs in-app | Built-in PDF viewer | A D i | Must | Gecko pdf.js |
| Save page as PDF | Print to PDF | A D | Should | See Page tools |

## 9. Page tools
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Find in page | Search text, count, next/prev | A D i | Must | AC feature-findinpage |
| Translate page | Whole-page translation | A D i | Must | Gecko Translations (concept-engine TranslationsRuntime) |
| Auto-translate preferred languages | Offer per language/site | A D i | Should | Settings in Translations |
| Translate selection | Translate highlighted text | A | Should | Gecko selection translation |
| Per-site zoom | Remember zoom per site | A D i | Must | Gecko zoom per origin |
| Text scaling (system) | Follow font size | A D i | Must | Accessibility |
| Page zoom slider | Default zoom % | A D i | Must | Setting |
| Force enable zoom | Override no-zoom viewports | A | Must | Accessibility |
| Reader mode / Simplified view | Clean article layout | A D i | Must | AC feature-readerview |
| Reader appearance (font/theme) | Style simplified view | A D i | Must | readerview controls |
| Listen to this page | Text-to-speech reading | A i | Should | TTS; reader mode has read aloud |
| Read aloud controls (speed, voice) | Tune playback | A i | Should | Android TextToSpeech |
| Print | Print page | A D i | Should | Android PrintManager |
| Save as PDF | Print to PDF file | A D | Should | Print service |
| Share page | System share sheet | A D i | Must | AC share |
| Share with QR code | Generate QR for URL | A D | Should | Chrome sharing hub |
| Share screenshot | Capture & annotate | A D i | Should | Chrome sharing hub |
| Long screenshot (full page) | Capture scrolling page | A | Should | Gecko capture; AC screenshot |
| Edit screenshot (crop/draw) | Annotate | A | Could | Polish |
| Copy link / copy text fragment link | Share link to highlight | A D i | Should | Scroll-to-text fragment support in Gecko |
| Link to highlight | Create text fragment URL | A D i | Could | Gecko supports fragments |
| Send to your devices | Push page to another device | A D i | Should | Replace with Lemma sync |
| Request desktop site | Toggle UA | A D i | Must | GeckoSession desktop mode |
| Desktop site default per-site | Always desktop on a site | A | Should | Setting |
| Add to home screen | Shortcut | A i | Must | Android pinned shortcuts |
| Install PWA | WebAPK install | A D | Should | AC feature-pwa; Gecko PWA hosting |
| Open in app | Hand off to native app | A i | Should | Intent URLs; AC app links |
| Open in browser from app link | Override app links | A | Should | Setting |
| Custom Tabs (in-app browser) | Host for other apps | A | Should | AC feature-customtabs |
| Trusted Web Activity | PWA from Play | A | Skip | Needs Play/Digital Asset Links |
| View page source | Show HTML | A D | Should | view-source: scheme |
| Cast media (Google Cast) | Cast tab/video | A D | Skip | Proprietary; Gecko has Cast but limited |
| Screen capture (WebRTC) | getDisplayMedia | D | Skip | Desktop |
| Page info (cert details) | Certificate viewer | A D | Should | Gecko security info |
| Reload with cache bypass | Hard refresh | D A(?) | Should | Dev use |
| Check for page language | Language detection | A D i | Must | Translate depends |
| Text fragments | Highlight via #:~: | A D i | Should | Standards parity |
| Dark mode for web content (force dark) | Invert/dark transform | A | Should | Chrome flag-turned-setting; Gecko lacks native |
| Web Share API | Sites invoke share | A D i | Should | Gecko supports |
| Web NFC / Bluetooth / USB / Serial | Hardware APIs | A D | Skip | Gecko mostly lacks; low value |
| WebAuthn / Credential Manager | Passkey APIs | A D i | Must | See Safety |
| Page speed/offline dino game | Offline dino | A D i | Could | Fun parity |
| Error pages | Offline/DNS error with retry | A D i | Must | AC error pages |
| Bookmark/Read mode toolbar | Reader button in address bar | A D i | Must | Core |
| Ask Gemini about page | See AI section | A D | Skip | See AI |

## 10. Context menus & text selection
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Link: open in new tab | Open background tab | A D i | Must | AC feature-contextmenu |
| Link: open in new tab in group | Open into group | A | Should | Parity |
| Link: open in incognito | Private tab | A D i | Must | Core |
| Link: open in other app/window | Intent or window | A D | Should | Multi-window |
| Link: copy link address | Copy URL | A D i | Must | Core |
| Link: copy link text | Copy text | A D | Should | Easy |
| Link: download link | Save target | A D i | Must | Core |
| Link: share link | Share sheet | A D i | Must | Core |
| Link: preview page | Peek in overlay | A | Could | See Tabs |
| Link: add to reading list | Save for later | A D i | Should | Pairs with reading list |
| Image: open in new tab | View image | A D i | Must | Core |
| Image: download image | Save | A D i | Must | Core |
| Image: copy image / copy image address | Clipboard | A D i | Must | Core |
| Image: share image | Share sheet | A D i | Must | Core |
| Image: search with Lens | Visual search | A D i | Could | Replace with configurable reverse-image search |
| Image: ask Gemini about image | AI on image | A D | Skip | Replace with pluggable AI |
| Image: set as wallpaper | Android intent | A | Could | Niche |
| Video: open/copy/download | Media actions | A D i | Must | Core |
| Video: loop/controls/PiP | Media context | D A | Should | Parity |
| Text selection: copy/cut/paste/select all | Basics | A D i | Must | Android selection |
| Selection: share | Share text | A D i | Must | Core |
| Selection: web search | Search selected text | A D i | Must | AC text-selection |
| Selection: Search with Lens/Gemini | AI/visual search | A | Skip | Replace with pluggable AI |
| Selection: translate | Translate selection | A | Should | Gecko selection translate |
| Selection: define/look up | Dictionary | A | Could | Android intent |
| Selection: smart actions (phone/map/email) | Text classifier | A | Should | Android TextClassifier |
| Selection: process text apps | Third-party text actions | A | Should | ACTION_PROCESS_TEXT |
| Selection: highlight / link to highlight | Text fragments | A D | Could | Pairs with fragments |
| Link long-press page header/title | Show URL preview | A | Should | Safety |
| Phone/email/map linkification | Tap to dial | A D i | Should | Intent handling |
| Drag and drop link/image | Drag content to apps | A D i | Could | Tablet |
| Open in new window | Context | A D | Could | Multi-window |

## 11. Media
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Picture-in-picture video | Floating video player | A D i | Must | AC feature-media; Gecko PiP |
| Background audio playback | Keep audio after leaving app | A | Must | Foreground service; AC media |
| Media notification controls | Play/pause/seek lockscreen | A D i | Must | AC MediaSessionFeature |
| Media Session API | Metadata/actions from sites | A D i | Must | Gecko supports |
| Live Caption | On-device captions (Android system) | A | Skip | System feature handles it |
| Chrome's autoplay controls | Sound allow/block per site | A D i | Must | Gecko autoplay prefs |
| Mute tab | Mute site/tab | D A | Should | Easy |
| Tab audio indicator | Speaker icon on tab | D A | Should | Heavy-user |
| Fullscreen video orientation lock | Auto-rotate to landscape | A | Must | Core |
| Playback speed (native controls) | Video speed | A D i | Must | Gecko controls |
| Cast to TV | Chromecast | A D | Skip | Proprietary |
| Media router/ Remote playback | Cast API | A D | Skip | See Cast |
| Download video | Where allowed | A D | Should | Context menu |
| Video jump ahead/back controls | Skip 10 seconds | A | Could | Media notification |
| EME/DRM (Widevine) | Protected streaming | A D i | Must | Gecko Widevine support |
| Codecs (AV1/HEVC) | Hardware decode | A D | Must | Gecko Android MediaCodec |
| WebRTC camera/mic | Calls and meetings | A D i | Must | Gecko supports |
| Camera/mic picker (device choice) | Select input | D A | Should | Permission prompt |
| Auto picture-in-picture | PiP on leaving app (Chrome auto PiP) | A | Should | Android API |
| Audio-only background on screen off | Screen-off playback | A | Should | Wake lock |
| Spatial/immersive WebXR | VR/AR | A | Skip | Niche |

## 12. Safety & privacy
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Safe Browsing: standard | Hash-prefix check of URLs | A D i | Must | Gecko Safe Browsing (Google list, local hashes) |
| Safe Browsing: enhanced | Real-time URL checks | A D i | Skip | Sends URLs to Google; privacy-first no |
| Safe Browsing: off | Disable | A D i | Should | Setting |
| Real-time standard protection (privacy server) | Encrypted lookup | A D | Skip | Needs Google infra |
| HTTPS-First mode | Upgrade to HTTPS, warn | A D i | Must | Gecko HTTPS-Only mode |
| HTTPS interstitial warnings | Cert error pages | A D i | Must | Gecko |
| Safety check | One-tap review of passwords/updates/permissions | A D i | Should | Local checklist screen |
| Privacy guide | Walkthrough of privacy settings | A D i | Could | Onboarding |
| Site settings page | Per-site and global permissions | A D i | Must | AC site-permissions |
| Permission: location | Geolocation | A D i | Must | Core |
| Permission: camera | Camera | A D i | Must | Core |
| Permission: microphone | Microphone | A D i | Must | Core |
| Permission: notifications | Push | A D i | Must | Core |
| Permission: motion/light sensors | Sensors | A D | Should | Standard |
| Permission: clipboard | Read clipboard | A D | Should | Standard |
| Permission: pop-ups and redirects | Block pop-ups | A D i | Must | Gecko popup blocker |
| Permission: JavaScript | Block JS | A D i | Could | Rare |
| Permission: images | Block images | A D | Could | Data saver replacement |
| Permission: sound/autoplay | Mute | A D i | Must | Core |
| Permission: background sync | Offline sync | A D | Should | Standard |
| Permission: MIDI/NFC/USB/Bluetooth | Hardware | A D | Skip | See Page tools |
| Permission: payment handlers | Payment API | A D | Could | Niche |
| Permission: protected content | DRM IDs | A D | Must | EME |
| Permission: auto-picture-in-picture | PiP | A | Should | Android |
| Permission: AR/VR | WebXR | A D | Skip | Niche |
| Permission: ads / intrusive ads | Block ads on abusive sites | A D | Skip | Replace with tracking protection/content blocking |
| Permission: third-party sign-in prompts | FedCM | A D i | Should | Gecko FedCM in progress |
| Permission: file editing/File System Access | Local files | D | Skip | Desktop |
| Permission: window management | Multi-screen | D | Skip | Desktop |
| Permission: persistent storage | Storage | A D | Should | Standard |
| Permission: auto-revoke unused sites | Reset permissions for unvisited sites | A D | Should | Local timer |
| Quieter notification prompts | Reduce notification prompt spam | A D | Should | Gecko notification prompt rules |
| Permission chip UI (one-time permissions) | Allow this time | A D i | Should | AC site-permissions "just this time" |
| Cookies: allow/block all | Cookie control | A D i | Must | Gecko cookie behavior |
| Third-party cookies block | Block cross-site cookies | A D i | Must | Gecko Total Cookie Protection |
| Third-party cookie exceptions | Per-site allow | A D i | Must | Needed for logins |
| Tracking protection (ETP) | Block trackers | A D i | Must | Gecko ETP; replaces Chrome Tracking Protection |
| Do Not Track / Global Privacy Control | Send DNT/GPC | A D i | Must | Gecko supports |
| Ad privacy (Privacy Sandbox topics/ads) | Interest ad measurement | A D | Skip | Google ad tech; replace with GPC |
| Ad topics / site-suggested ads | Ad personalization | A D | Skip | Same |
| Preload pages privacy | Preload via Google proxy | A D | Skip | See Performance |
| Secure DNS (DoH) | Encrypted DNS provider | A D i | Must | Gecko TRR modes |
| IP Protection (incognito proxy) | Mask IP via proxy (?) | D A(?) | Skip | Google infra; offer own proxy/VPN |
| Clear data on exit | Auto-clear | A | Should | Duplicate of history section |
| Sandboxed iframes, site isolation | Process isolation | A D | Must | Gecko Fission |
| Safe Browsing downloads warnings | See Downloads | A D i | Must | Duplicate by design |
| Lockdown mode / Advanced Protection | Extra hardening | A D | Could | Optional |
| Android app-level lock | Require PIN to open app | A | Could | Pairs with incognito lock |
| Screenshot blocking toggle | Block in incognito | A | Should | FLAG_SECURE |
| JIT toggle (V8 optimizer off) | Disable JIT for security | D A(?) | Skip | Gecko specific; no equivalent |
| Password leak detection | Warn on breached credentials | A D i | Should | Local k-anonymity check against HIBP |
| Phishing/scam on-device AI detection | Gemini Nano scam warnings (?) | A | Skip | Needs Google model |

## 13. Passwords, passkeys & autofill
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Save password prompt | Offer to save logins | A D i | Must | AC feature-prompts logins |
| Autofill passwords | Fill saved logins | A D i | Must | AC feature-autofill / Android Autofill service |
| Password manager UI | View/edit/delete | A D i | Must | AC logins |
| Password export/import CSV | Data portability | A D | Must | Move from Chrome |
| Password checkup | Reuse/weak/compromised report | A D i | Should | Local + HIBP |
| Change password suggestions | Link to change flows | A D | Could | Niche |
| Strong password generator | Suggest strong password | A D i | Must | AC login generation |
| Biometric reauth for passwords | Require unlock to fill | A D i | Must | BiometricPrompt |
| Passkeys | Create/use FIDO2 passkeys | A D i | Must | Gecko WebAuthn/Credential Manager |
| Passkey sync | Cross-device passkeys | A D i | Skip | Use Android Credential Manager provider |
| Third-party credential provider | Bitwarden etc. | A | Must | Android Autofill/Credential API |
| Autofill addresses | Save/fill addresses | A D i | Must | AC autofill addresses |
| Autofill payment methods | Save/fill cards | A D i | Should | AC credit-cards storage |
| CVC prompt/biometric for cards | Verification | A D | Should | Safe filling |
| Autofill popup suggestions (keyboard/dropdown) | Inline suggestions | A D i | Must | Core |
| Autofill from Google Wallet / Pay | Wallet integration | A D | Skip | Google service |
| Virtual cards | Masked card numbers | A D | Skip | Google service |
| Loyalty cards autofill | Wallet loyalty (?) | A D | Skip | Google service |
| Enhanced autofill with AI (?) | Fill unusual forms | A D | Skip | Google service |
| Autofill for IDs (passport, license) | Save government IDs (?) | A D | Skip | Sensitive; Google Wallet |
| One-time passcode (SMS) autofill | Web OTP | A | Should | SMS Retriever; Gecko WebOTP limited |
| Email/phone autofill | Contact fields | A D i | Should | Address storage |
| Compromised credentials alert | Notice on sign-in | A D | Should | Same as checkup |
| Sync passwords | Cross-device passwords | A D i | Should | Replace with Lemma sync or export |

## 14. Sync & devices
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Google account sign-in | Account in browser | A D i | Skip | Replace with own account/token for Lemma backend |
| Chrome Sync (bookmarks/history/tabs/pw) | Sync data across devices | A D i | Skip | Replace with Lemma sync via Supabase (E2E encrypted) |
| Sync encryption passphrase | Custom passphrase | A D i | Should | Applies to Lemma sync |
| Tabs from other devices | See and open remote tabs | A D i | Should | Lemma sync feed |
| Send tab to self | Push page to device | A D i | Should | Lemma sync |
| Cross-device continuity / Handoff | Resume page on another device | A D i | Could | Lemma sync + push |
| Sign in prompts on Google sites | Auto sign-in | A D i | Skip | Google |
| Sync settings/preferences | Settings follow | A D i | Could | Lemma sync |
| Sync reading list | Reading list sync | A D i | Should | Lemma sync |
| Backup and restore | Android backup of browser data | A | Should | Android Auto Backup / export |
| Import data from other browsers | Import bookmarks/history | D A(?) | Should | Migration from Chrome |
| Transfer to new device | Setup assistant | A | Could | Via sync |
| Device list management | Manage signed-in devices | A D | Could | Lemma devices table |
| Account storage for passwords | Save to account vs device | A D | Skip | N/A |
| Family/supervised accounts | Parental controls | A D i | Skip | Single user |
| Managed browser (enterprise) | Policy control | A D | Skip | Single user |
| Google Lens in-app | See AI | A D i | Could | See AI |

## 15. Personalization
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Light/dark/system theme | Browser UI theme | A D i | Must | Core |
| Web content dark mode | Force dark pages | A | Should | See Page tools |
| Theme colours (Material You dynamic) | Match Android wallpaper | A D | Could | Polish |
| Chrome themes / NTP backgrounds | Custom themes | A D | Could | Cosmetic |
| Homepage setting | Custom URL | A D i | Must | Setting |
| Default search engine | Choose | A D i | Must | Setting |
| Language settings | Accept-Language, UI language | A D i | Must | Gecko locale |
| Preferred languages order | Multiple languages | A D i | Should | Pairs with translate |
| Spell check | Spelling suggestions | A D i | Should | Android spell checker |
| Address bar position setting | Top/bottom | A i | Must | See Toolbar |
| Tab layout (grid/list) | View setting | A | Should | See Tabs |
| Startup behaviour | NTP/continue/specific pages | A D i | Must | Setting |
| Data usage / Lite mode (legacy) | Proxy compression | A | Skip | Removed 2025; replace with image blocking/data saver |
| Data Saver toggle (legacy) | Reduce data | A | Skip | Same |
| Notifications settings | Browser notification categories | A i | Should | Android channels |
| Settings search | Search settings | A D i | Should | Chrome added; heavy settings |
| Settings export/import | Backup preferences | A D | Could | Lemma sync |
| Reset settings | Restore defaults | A D i | Should | Safety |
| Languages: translate prompts | Prompts | A D i | Must | See Translate |
| Chrome app shortcuts to settings | Quick access | A | Could | Polish |
| Search tools in Settings (AI settings) | Control AI features | A D | Should | Replace with Lemma AI controls |
| About / version / updates | App info | A D i | Must | Required |
| Onboarding / first run | Welcome flow | A D i | Should | Default browser, import |

## 16. Accessibility
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Text scaling (default zoom/font) | Larger text | A D i | Must | AC font size feature |
| Force enable zoom | Override pinch block | A | Must | See Page tools |
| Simplified view | Reader mode | A D i | Must | readerview |
| Caption preferences | Style captions | A D | Should | Android captioning |
| Live Caption | System captions | A | Skip | OS-level |
| Screen reader (TalkBack) | Full ARIA support | A D i | Must | Gecko accessibility |
| Switch/keyboard navigation | Focus navigation | A D i | Must | Core |
| High-contrast / forced colors | Accessibility palettes | A D | Should | Gecko forced colors |
| Reduce motion | prefers-reduced-motion | A D i | Should | Gecko |
| Caret browsing | Keyboard cursor | D | Could | Rare |
| Voice access compatibility | Voice control | A | Should | A11y tree |
| Tab accessibility labels | Announce tab state | A D i | Must | A11y |
| Image descriptions (AI alt text) | Gemini-generated alt text for images (?) | A D | Skip | Google AI; maybe local model later |
| Screen reader PDF OCR | OCR for PDFs (?) | D A | Could | Optional |
| Accessibility page zoom to 500% | Large zoom | A | Must | Gecko zoom |
| Smart text selection large | Pointer/touch targets | A | Should | Android |

## 17. Performance
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Memory Saver | Discard inactive tabs | A D | Should | AC engine session unloading |
| Tab discarding restore | Reload discarded tabs | A D | Must | Pair with Memory Saver |
| Energy Saver | Reduce animations and background | D A(?) | Could | Battery |
| Preload pages | Predict and prefetch | A D | Skip | Google proxy; use Gecko speculative connect |
| Standard vs extended preloading | Setting | A D | Skip | Same |
| Lite mode (legacy) | Server compression | A | Skip | Removed |
| Performance settings page | Memory/energy controls | A D | Should | Single settings page |
| Inactive tab suspension | Free memory on stale tabs | A | Should | Matches Inactive tabs |
| Hardware acceleration | GPU | A D i | Must | Gecko WebRender |
| Fast startup (warm start) | App launches quickly | A | Should | Engine prewarm |
| Data saver (image blocking) | Block images on mobile data | A | Could | Replacement for Lite |
| Network prediction | DNS prefetch | A D | Should | Gecko default |
| Cache management | Clear cache | A D i | Must | Core |
| Back/forward cache | Instant history navigation | A D i | Should | Gecko bfcache |
| Battery usage reporting | Show usage | A | Skip | OS |
| Task manager | Per-tab process memory | D | Skip | Desktop |

## 18. AI features
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Gemini in Chrome (assistant) | Ask about page in side UI | D A(?) i(?) | Could | Replace with Lemma AI panel; user-configured backend |
| Page summary | Summarize current page | A D | Should | Local/own-key LLM on reader text |
| Ask about page / multi-tab Q&A | Questions using page contents | A D | Should | Same backend |
| Compare tabs/products | Compare across tabs (?) | D A(?) | Could | Extends Q&A |
| Gemini Live in Chrome (voice) | Voice conversation about page (?) | A D | Skip | Google service |
| Help me write | Draft text in fields | D A | Could | Same backend |
| Tab organizer (AI) | Auto-group tabs by topic | D A | Could | Local clustering or LLM |
| AI history search | Natural-language history | D A(?) | Could | Semantic search over local history |
| AI themes / wallpaper generation | Create NTP themes | D | Skip | Gimmick |
| Writing/Reading assist (smart compose) | Writing suggestions | D | Skip | Low value |
| Lens (camera search) | Visual search | A D i | Could | Replace with image search handoff |
| Circle to Search | Gesture search in Android | A | Skip | OS feature |
| AI Mode in omnibox | Conversational search (?) | A D | Skip | Replace with pluggable AI |
| Agentic browsing / Gemini auto browse | Agent performs multi-step tasks (?) | D A(?) | Could | Phase 3+; MCP possible |
| AI reviews summary | Summarize reviews | A D | Skip | Shopping Google |
| Smart tab suggestions | Auto-suggest groups | A | Could | Pairs with organizer |
| Generative AI in settings controls | Disable AI features | A D | Should | Lemma AI toggles |
| On-device models (Gemini Nano) | Local inference | A D | Could | Optional local model |
| Scam detection with AI | Detect scams (?) | A D | Skip | Needs Google |
| Auto-generated alt text | See Accessibility | A D | Skip | Same |
| AI-powered Safe Browsing summaries | Enhanced protection | A D | Skip | Google |
| Page-aware voice commands | Talk to page (?) | A | Could | Later |
| Contextual suggestions chips (Ask Gemini) | Suggested questions | A D | Could | Pairs with Q&A |
| Photo/PDF Q&A | Ask about PDF | A D | Could | Same backend |

## 19. Shopping
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Price tracking | Alert on price drop | A D i | Could | Needs scraping or Google API |
| Price insights | Show price history | A D | Skip | Google Shopping service |
| Price history graph | Chart of price over time | A D | Skip | Same |
| Coupons/Promo codes | Cart discounts | A D | Skip | Google service |
| Product comparisons | Compare tabs | A D | Could | Pairs with AI |
| Shopping cart reminders | Resume cart | A | Skip | Google service |
| Order tracking in Gmail (shopping) | Not in Chrome | D | Skip | N/A |

## 20. Developer
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| View source | Show page HTML | A D | Should | view-source: |
| Remote debugging (DevTools) | Inspect via desktop | A D | Should | GeckoView remote debugging (WebDriver BiDi/RDP) |
| USB debugging port forwarding | Debug device sites | A D | Could | Same |
| Inspect via chrome://inspect | Inspect devices | D | Skip | Desktop |
| DevTools in app | Built-in inspector | D | Skip | Desktop |
| Console error logs | JS console | A D | Could | Remote debugging suffices |
| Flags (chrome://flags) | Experimental toggles | A D | Should | Lemma feature flags page |
| Internal pages (chrome://) | about: pages | A D i | Should | about:config equivalents |
| Network log | chrome://net-export | A D | Skip | Rare |
| Dev mode for PWAs | Install local PWAs | A D | Could | Pairs with PWA |
| Web Environment Integrity / User-agent switcher | UA override | D A | Should | Desktop site toggle |
| Developer settings (JS toggle etc.) | Disable features | A D | Could | Setting |

## 21. Extensions & Notifications
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Chrome extensions | Install web extensions | D | Skip (A: none) | Android Chrome has none; Gecko WebExtensions (AC) is a differentiator |
| WebExtension support (Gecko) | Install add-ons | (Gecko A) | Could | Optional; AC supports WebExtensions |
| uBlock-style content blocking | Block ads | (Gecko A) | Could | Replacement for ad filtering |
| Chrome Web Store | Extension store | D | Skip | N/A |
| Site push notifications | Web Push alerts | A D i | Must | Gecko Web Push; needs own push service |
| Notification channels per site | Android channels | A | Should | Android |
| Notification permission prompts | Ask to allow | A D i | Must | See Permissions |
| Browser update notifications | Update status | A D i | Skip | Handled by distribution |
| Download notifications | See Downloads | A | Must | Duplicate by design |
| Media notifications | See Media | A | Must | Duplicate by design |
| Incognito notification | Close incognito | A | Should | See Incognito |
| Notification quieting | Reduce spam | A D | Should | Setting |
| Web app badges / shortcuts | PWA badges | A D | Could | PWA |

## 22. Misc
| Feature | What it does | Plat | Pri | Why |
|---|---|---|---|---|
| Chrome tips/promos | Feature promos | A D i | Skip | Marketing |
| Offline dino game | See Page tools | A D i | Could | Fun |
| Feedback / report issue | Send feedback | A D i | Skip | Single user |
| Help center link | Help | A D i | Could | Static |
| Crash reporting | Usage stats | A D i | Skip | Privacy-first |
| Usage statistics & metrics | UMA | A D i | Skip | Privacy-first |
| Search-engine choice screen (EU) | Regional | A D | Skip | N/A |
| Cast/Nearby share | OS sharing | A D | Skip | OS |
| QR code scanner | Scan codes | A i | Should | Duplicate in Omnibox |
| Payments: Google Pay API | Payment Request | A D | Could | Gecko Payment Request limited |
| Web Authentication "Sign in with" FedCM | Federated login | A D i | Should | Gecko in progress |
| Data Saver / "Lite" offline pages | See Performance | A | Skip | Legacy |
| Chrome Actions (omnibox actions) | "Clear data", "Safety check" actions | D A | Could | Local command palette |
| Side panel (reading list, bookmarks, history, search companion) | Desktop side UI | D | Could | Web app on desktop/iPad |
| Tab search on desktop (Ctrl+Shift+A) | Search tab bar | D | Could | Duplicate; web app |
| Profile picker | Multi-profile | D | Skip | Single user |
| Browser-in-browser sidebar for AI | Sidebar | D | Could | Pairs with AI panel |
| Messaging: Chromecast, Phone Hub | Device features | D | Skip | N/A |
| iOS: Lock Screen widgets, Siri shortcuts | iOS system integrations | i | Skip | Not Android; web app covers iPad |
| iOS: Default-browser WKWebView | iOS engine constraint | i | Skip | Web app only |
