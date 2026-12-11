# Icons for v12

1,000 compact icons for Lemma (I0001 to I1000), in 40 collections of 25. They come from `lemma-icons-1000.zip` in the Owner's Drive folder; the same files, with the same manifest, are in `../expansion-2000/icons/` (checked file by file), so the SVGs are not copied a second time. The Owner's note: these icons can be used across Lemma to enhance the visuals of the app.

## Where things are

| Path (from `v12/source/`) | What it is |
| --- | --- |
| `expansion-2000/icons/<collection>/I<NNNN>-<slug>.svg` | The SVGs: 32 × 32 viewBox, fixed colours, transparent ground |
| `expansion-2000/icon-manifest.json` | One entry per icon: title, alt, tags, app areas, placement, palette, sources, size |
| `expansion-2000/catalogue.csv`, `expansion-2000/asset-index.ts` | The same as a table and as a typed index |
| `expansion-2000/START-HERE.md`, `expansion-2000/placement-picks.json` | The package's own scene and icon pairs for screens |
| `icons/sheets/` | Contact sheets: every icon on the day and night page, with its ID and title |
| `icons/icons-by-section.csv` | Which collections suit which v9.4 section (suggested; below) |
| `icons/icons-low-contrast.csv` | Icons whose inks fall under 3:1 on the day page, night page or night card (empty when none) |

## Using them

- Show an icon at 24 px (its recommended size) inside a target of at least 44 × 44 px (48 dp on Android).
- Pair it with a visible label or give the control an accessible name; use `alt=""` when the label already says it.
- Colours are fixed in each file and do not follow `currentColor`. Change them on purpose only, and check night.
- When the same SVG is inlined more than once on a page, give its IDs a prefix per copy.
- Source status (from `expansion-2000/SOURCE-AND-GAP-GUIDE.md`): `implemented` means the reviewed source has the feature; `canary` means it is gated or limited to a Canary or Beta path; `contract` means the source exposes a contract or bridge whose general availability is not established. Each icon's `sources` in the manifest name the file and pinned commit.

## Contact sheets

- [icons-01-i01-i05.webp](sheets/icons-01-i01-i05.webp) (3280 × 4404)
- [icons-02-i06-i10.webp](sheets/icons-02-i06-i10.webp) (3280 × 4404)
- [icons-03-i11-i15.webp](sheets/icons-03-i11-i15.webp) (3280 × 4404)
- [icons-04-i16-i20.webp](sheets/icons-04-i16-i20.webp) (3280 × 4436)
- [icons-05-i21-i25.webp](sheets/icons-05-i21-i25.webp) (3280 × 4404)
- [icons-06-i26-i30.webp](sheets/icons-06-i26-i30.webp) (3280 × 4404)
- [icons-07-i31-i35.webp](sheets/icons-07-i31-i35.webp) (3280 × 4404)
- [icons-08-i36-i40.webp](sheets/icons-08-i36-i40.webp) (3280 × 4404)

## Suggested collections by section

By each collection's app area and placement in the manifest. The design helper decides the final picks.

| Section | Collections | For |
| --- | --- | --- |
| 01-today Today | `i01-share-transfer`, `i04-notice-policy`, `i18-focus-time`, `i34-feedback-progress` | Capture and shared text (i01), reminders (i04), focus blocks (i18), status (i34). |
| 02-study Study | `i10-atlas-relationships`, `i11-adaptive-evidence`, `i12-proposal-changes`, `i13-card-scheduling`, `i16-mathematical-input`, `i17-exam-blueprint` | Atlas links, adaptive decisions, plan proposals, card reviews, the tutor's maths input, exam blueprint. |
| 03-analytics Analytics | `i37-charts-measures`, `i34-feedback-progress`, `i08-usage-events` | Chart and measure choices, progress, screen-time activity. |
| 04-money Money | `i05-money-signals`, `i37-charts-measures` | Local Money intake and review (i05); charts for spend, forecast and invest (i37). |
| 05-reader Reader | `i14-reading-intake`, `i15-passage-anchors`, `i21-reader-page-tools`, `i31-typography-editing`, `i32-drawing-canvas` | Add book and formats, passage marks, page tools, text settings, ink. |
| 06-life Life | `i07-health-access`, `i08-usage-events`, `i09-mail-local` | Health Connect, screen time, IMSc mail (canary features). |
| 07-mindfulness Mindfulness | `i18-focus-time`, `i03-launcher-timer` | Timers and focus sessions. |
| 08-browser Browser | `i19-omnibox-new-tab`, `i20-tab-tray-groups`, `i21-reader-page-tools`, `i22-site-choices`, `i23-library-transfers`, `i24-media-save-routes`, `i25-image-source-evidence`, `i26-research-watch-collector` | Address bar and new tab, tab tray, page tools, site choices, library and downloads, media, image sources, research. |
| 09-security Security | `i06-device-protection`, `i22-site-choices` | App lock and protected preview; site data choices. |
| 10-connections Connections | `i02-calendar-provider`, `i09-mail-local`, `i07-health-access`, `i01-share-transfer` | Calendar sync, mail, phone data, sharing into Lemma. |
| 11-settings-and-appearance Settings and Appearance | `i33-color-appearance`, `i35-accessibility-input`, `i04-notice-policy`, `i03-launcher-timer` | Appearance, accessibility, reminders and Study Mode, launcher shortcuts. |
| 12-components Components | `i28-navigation-actions`, `i29-selection-actions`, `i30-layout-views`, `i31-typography-editing`, `i32-drawing-canvas`, `i33-color-appearance`, `i34-feedback-progress`, `i35-accessibility-input`, `i36-search-filter-sort`, `i37-charts-measures`, `i38-content-containers`, `i39-overlays-controls`, `i40-gestures-interaction` | The shared UI set (i28 to i40): use these for controls on every screen. |
| 13-new-suggested-features New suggested features | `i28-navigation-actions`, `i38-content-containers` | Shared UI as needed. |
| 14-companion Companion | `i26-research-watch-collector`, `i16-mathematical-input`, `i12-proposal-changes` | Research and watch, maths input, proposals handed to the tutor. |
| 15-mini-browser Mini browser | `i27-mini-browser-surfaces` | Mini kit and session transfer. |
| 16-lemma-bar Lemma bar | `i36-search-filter-sort`, `i19-omnibox-new-tab` | Search scopes and results; omnibox. |
| calendar Calendar (Today and Study families, v10 route) | `i02-calendar-provider`, `i18-focus-time`, `i12-proposal-changes` | Provider sync, focus and scheduled time, proposed plan changes. |

## Collections

| Collection | Title | IDs | App areas | Placement | Source status |
| --- | --- | --- | --- | --- | --- |
| `i01-share-transfer` | Shared files and transfer | I0001 to I0025 | Android, Capture | Android share sheet and file intake | implemented 25 |
| `i02-calendar-provider` | Calendar provider actions | I0026 to I0050 | Android, Calendar | Device calendar sync settings | implemented 25 |
| `i03-launcher-timer` | Launcher and timer controls | I0051 to I0075 | Android, Focus | Launcher shortcut and Quick Settings help | implemented 24, canary 1 |
| `i04-notice-policy` | Notifications and study mode | I0076 to I0100 | Android, Notifications | Android reminder and Study Mode controls | implemented 25 |
| `i05-money-signals` | Local Money signals | I0101 to I0125 | Android, Money | Local Money intake settings and review | implemented 25 |
| `i06-device-protection` | Device protection | I0126 to I0150 | Android, Security | Life app lock and protected preview | contract 14, canary 11 |
| `i07-health-access` | Health Connect access | I0151 to I0175 | Android, Life | Canary Phone data and Health Connect | canary 25 |
| `i08-usage-events` | Usage activity | I0176 to I0200 | Android, Life | Canary Screen time settings | canary 25 |
| `i09-mail-local` | Native IMSc mail | I0201 to I0225 | Android, Life | Canary IMSc mail controls | canary 25 |
| `i10-atlas-relationships` | Atlas relationship types | I0226 to I0250 | Study Atlas | Atlas typed-link key; Compact row or legend; Atlas impact preview; Suggested Atlas links; Atlas study-state filter; Concept facets and attempt evidence; Atlas layer chooser | implemented 25 |
| `i11-adaptive-evidence` | Adaptive study evidence | I0251 to I0275 | Adaptive study | Adaptive decision details; Compact row or legend; Path-duration estimate; Weekday study availability; Adaptive learning details; Suggested Atlas links | implemented 25 |
| `i12-proposal-changes` | Plan proposal changes | I0276 to I0300 | Plan proposals | Plan-proposal review; Compact row or legend; Proposed stage map; Checkpoint draft editor; Before-and-after plan comparison; Atlas course conversion | implemented 25 |
| `i13-card-scheduling` | Card scheduling and recall | I0301 to I0325 | Card reviews | Card recall history; Compact row or legend; Card interval preview; Active recall round; Pending review submission; Durable grade receipt; Completed review summary; Temporary review scratchpad | implemented 25 |
| `i14-reading-intake` | Reading library intake | I0326 to I0350 | Reading library | Add book; Compact row or legend; Source format preparation; Photo-to-PDF preparation; Book photo intake; PDF source inspection; Prepared section index | canary 25 |
| `i15-passage-anchors` | Reader passage anchors | I0351 to I0375 | Reader marks | Passage quote matching; Compact row or legend; Reader mark resolution; Original PDF evidence; Reader reference peek; Reading citation target; Selected passage actions; Passage quick check; Synchronized reading panes | canary 25 |
| `i16-mathematical-input` | Mathematical input and recognition | I0376 to I0400 | Mathematics tutor | Tutor equation panel; Compact row or legend; Mathematics ink session; Tutor symbol candidate; Editable equation composer; Symbol-family picker; Mathematical insertion point | implemented 25 |
| `i17-exam-blueprint` | Exam marks, coverage and topic actions | I0401 to I0425 | Exam preparation | Blueprint row editor; Compact row or legend; Exam coverage ledger; Exam topic recap; Next exam topic; Post-exam course continuation | implemented 25 |
| `i18-focus-time` | Focus and scheduled time | I0426 to I0450 | Focus and calendar | Active focus session; Compact row or legend; Desk focus timer; Parked thoughts during focus; Parked-thought disposition; Drift prompt; Calendar overlap details; Calendar day grid; Logged study-session detail; Saved overlap decision; Calendar suggestions | implemented 25 |
| `i19-omnibox-new-tab` | Omnibox and new tab | I0451 to I0475 | Browser | Native address overlay and new-tab controls | implemented 25 |
| `i20-tab-tray-groups` | Tab tray and groups | I0476 to I0500 | Browser | Tab tray and session recovery | implemented 25 |
| `i21-reader-page-tools` | Reader and page tools | I0501 to I0525 | Browser | Reader controls and page menus | implemented 25 |
| `i22-site-choices` | Site choices and data windows | I0526 to I0550 | Browser | Site information and clear-data controls | implemented 22, contract 3 |
| `i23-library-transfers` | Library and transfers | I0551 to I0575 | Browser | Library rows and transfer actions | implemented 25 |
| `i24-media-save-routes` | Media save routes | I0576 to I0600 | Browser | Media sheet and player actions | canary 21, implemented 4 |
| `i25-image-source-evidence` | Image source evidence | I0601 to I0625 | Browser | Image provenance card | canary 25 |
| `i26-research-watch-collector` | Research, Watch and Collector | I0626 to I0650 | Browser | Research setup and result handling | canary 18, contract 7 |
| `i27-mini-browser-surfaces` | Mini browser surfaces | I0651 to I0675 | Browser | Mini kit and session transfer | canary 25 |
| `i28-navigation-actions` | Navigation actions | I0676 to I0700 | Shared UI | Navigation controls and route actions | implemented 25 |
| `i29-selection-actions` | Selection and item actions | I0701 to I0725 | Shared UI | Selection controls and repeated item actions | implemented 25 |
| `i30-layout-views` | Layouts and views | I0726 to I0750 | Shared UI | Choosing views and presenting panels | implemented 25 |
| `i31-typography-editing` | Typography and text editing | I0751 to I0775 | Shared UI | Readable text entry and editing | implemented 25 |
| `i32-drawing-canvas` | Drawing and canvas tools | I0776 to I0800 | Shared UI | Ink, selection and drawing surfaces | implemented 25 |
| `i33-color-appearance` | Color and appearance | I0801 to I0825 | Shared UI | App appearance and surface choices | implemented 25 |
| `i34-feedback-progress` | Feedback and progress | I0826 to I0850 | Shared UI | Status and feedback alongside readable labels | implemented 25 |
| `i35-accessibility-input` | Accessibility and input | I0851 to I0875 | Shared UI | Accessible labeled controls and input affordances | implemented 25 |
| `i36-search-filter-sort` | Search, filter and sort | I0876 to I0900 | Shared UI | Search results and scope controls | implemented 25 |
| `i37-charts-measures` | Charts and measures | I0901 to I0925 | Shared UI | Data-display choices and summary measures | implemented 25 |
| `i38-content-containers` | Content containers | I0926 to I0950 | Shared UI | Recognizable content and collection types | implemented 25 |
| `i39-overlays-controls` | Overlays and controls | I0951 to I0975 | Shared UI | Labeled action menus, dialogs and control surfaces | implemented 25 |
| `i40-gestures-interaction` | Gestures and interaction | I0976 to I1000 | Shared UI | Pointer and keyboard-friendly interaction surfaces | implemented 25 |

Contrast: 1000 of 1000 icons have an ink of at least 3:1 on the day page (#faf9f5), the night page (#262624) and the night card (#30302e). All pass.
