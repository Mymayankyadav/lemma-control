# Tutor and input restoration

The active Compactness checkpoint now uses its original writing card. The placeholder sits above the same keyboard, pin, image, camera, attachment, header and save controls. The field keeps its accessible name, “Your answer,” without displaying that text above the placeholder. The keyboard button focuses the editor, and typing, clearing and reopening a saved draft update the placeholder. Editing a saved answer clears the on-screen save confirmation. Reopening the session retrieves the last explicitly saved answer, including line breaks, paragraph boundaries and meaningful edge whitespace. The save handler reads the editor’s rendered text without rewriting its contents or moving the caret.

## The two Android captures

In the supplied 692 × 1536 Tutor image, the reviewer shows the 390 × 844 phone frame at Fit 67%. The reproduced frame is `tutor-reading-phone`. Its outer card ends at approximately x=555 and the inner field reaches x=564 in the supplied image. The published component is a multiline `contenteditable` element with the textbox role. The extra rectangle looks like a separate textarea in the capture.

The Today image shows the same phone size and viewer scale. Its old “Today · first use” title referred to `today-empty-phone`. The oversized plus in “Add something” covered approximately 79 × 78 screenshot pixels. The V9.3 rule for the illustration sized the action glyph too. V9.4 gives that glyph an explicit control size, restricts the illustration rule to the artwork and corrects the viewer title.

## Why the Tutor field overflowed

V9.3 inserted a visible caption before the editor and marked its composer as a general form. That form’s generic input rule set the contenteditable element to 100% width with horizontal padding and a border. Its five type exclusions gave the selector greater specificity than the special Tutor rule. The original editor retained a 12px margin on each side.

V9.4 removes the extra caption, returns this composer to the Tutor stylesheet and retains the original editable node, tool nodes, IDs and save listeners. The original component CSS and the expanded source markup match across the recovered V9, V9.2, V9.3 and V9.4 for all 21 Tutor, checkpoint-start, Cards, Paths and Focus variants. [Original source comparison](../verification/inputs-reference.json)

| 390px active checkpoint phone | V9.3 | V9.4 |
| --- | ---: | ---: |
| Outer card width | 358px | 366px |
| Editor grid track | 348px | 356px |
| Editor border box | 348px | 332px |
| Total editor inline margin | 24px | 24px |
| Total editor inline padding | 22px | 0px |
| Total editor inline border | 2px | 0px |
| Editor’s right edge relative to the card | 7px outside | 17px inside |

These CSS-pixel values come from the loaded selectors, inherited tokens and box arithmetic. The screenshot coordinates above come from the user’s Android captures. [V9.3 cascade](../verification/inputs-cascade-v93.json) · [V9.4 cascade](../verification/inputs-cascade.json)

The seven toolbar buttons resolve to 48 × 48px. The first six glyphs are 22 × 22px and the save arrow is 18 × 18px. All seven buttons fit on one row in the 390px sample. At narrower internal widths the original toolbar can wrap instead of clipping actions. The 16px “Draft your next answer…” placeholder measures 175.14px in the embedded Instrument Sans font. It fits the 332px editor, with 86.86px to spare even in the 320px scenario. [Font measurements](../verification/inputs-fonts.json)

The editor preserves line breaks, wraps long tokens anywhere and scrolls vertically after reaching 120px. In the 390px sample, 350 consecutive “x” characters measure 3,085.74px unwrapped in the embedded font. At the declared 332px width they occupy ten lines. Adding a short opening paragraph, a blank line and a closing line yields thirteen lines. Four whole 22.4px lines fit within the maximum height after vertical padding. The seven toolbar actions occupy the following grid row outside the editor’s scrolling area. Platform scrollbar width can change the exact wrap positions. [Writing-surface declarations](../verification/inputs-cascade.json) · [Long-answer measurements](../verification/inputs-fonts.json)

## Other controls checked

| Surface | Result |
| --- | --- |
| Cards and Paths search | The existing named input stays directly in its original search area. A repeated mount preserves the typed query and keyboard focus. |
| Focus timer | “Park a thought” returns to its original screen-reader label. Park still saves the thought, clears the field and returns focus. |
| Reader library, Reader tools, Topology Reader tools and Life Mail | The original search container draws the border around the icon and field. Library and Mail filtering and both Reader find-in-section tools handle matches, empty results and clearing. |
| Calendar and exam time fields | The existing clock-and-input group draws one border. The original field IDs, clock icon and keyboard input remain in place. |
| Flashcard capture | Each labelled card face draws its outer border. Both original textareas retain their IDs. The two-sided preview and save action update as each answer is entered. |
| Browser Companion and Mini browser | The editable message stays inside its existing composer, alongside its action. All six available composer examples save, reopen and disable the action on empty text. |
| Money questions | The overview and forecast answer fields respond to a click or Enter and expose the Ask handoff for a question outside their prepared examples. The focused cascade review also includes the Money Ask field. |

The repair excludes only the three composite field patterns from the general form rule. Reader and Mail search inputs, clock inputs and card-face textareas resolve to zero inner border. Keyboard focus appears on the outer field. The focused declaration checks cover regular viewing and forced colours. [Search, card and companion interactions](../verification/inputs-related.json) · [Focus declarations](../verification/inputs-focus.json)

## Interaction and catalogue checks

The actual Begin session button opens the active checkpoint on the same device. The compiled handlers were replayed for new and restored answers, a long uninterrupted string, the native-keyboard button, empty input, save by button and by form submission, and reapplying the restoration while the editor has focus. The multiline fixtures cover literal newlines, editing blocks, paragraph elements, explicit line breaks, inline formatting, blank paragraphs and nonbreaking spaces. The replay separately checks the rendered-text getter at Save and the structural fallback for hosts without that getter. [Tutor and study entry replay](../verification/inputs-runtime.json)

Each of the 943 frame variants was scanned in day and night. The per-appearance inventory records all 1,859 native or custom entry controls. It distinguishes controls initially available in the markup from closed dialogs, disclosures and hidden or inert subtrees. Initially available controls have accessible names, select options where applicable and resolving ARIA references. The complete field signatures match between appearances. [Catalogue input inventory](../verification/inputs-inventory.json)

Calendar was cross-checked through the viewer’s actual frame entry point, its native editor and the restored day view. Opening an editor directly selects the canonical record on each device, and opening New clears the previous edit. The replay covers date, study links, status, time validation, keyboard choice, save and reopen, undo after an edit, delete confirmation and undo, and planner validation. Existing record notes, place and link data survive a title edit. A separate duration test checks the primary event button and its move and resize controls for 1-, 15-, 25-, 30- and 60-minute Day and Week events. [Calendar form replay](../verification/inputs-calendar.json) · [Short-event target bounds](../verification/inputs-calendar-geometry.json)

The runtime tests exercise the embedded JavaScript and event propagation on a detached document. The size checks use the published CSS and embedded font. Native keyboard presentation, device rendering and screen-reader speech were outside those checks.

The archive includes a single runner for these checks. From the editable source directory, it accepts the standalone HTML, the exported frame directory and an output directory. It requires Node.js, `postcss-selector-parser`, Python, lxml and Pillow with WOFF2 support. [Input verification runner](../source-v9.4/qa/inputs-verify.py)
