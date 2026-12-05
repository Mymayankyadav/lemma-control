# OS-L33 · Reading view on phone, iPad and web

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B3 and §B8).

## Specification (Control, 5 Dec 2026)

The heart of the reader. Mocks (lemma-control): `plan/mockups/v8/reader-read.png` (phone) and `plan/mockups/v8/reader-wide.png` (iPad and website). Decision D24: one web app for the Android app, the iPad (Safari) and the website.

Done = Behind `reader`: `/read/:book` and `/read/:book/:section` show a section in one of three layers. Original: LaTeX, EPUB and Markdown typeset from OS-L30 blocks with KaTeX; PDF pages rendered with pdf.js (page canvas plus selectable text layer) beside or instead of the extracted text. Explained and Crash from `reader_layers`; a layer not written yet says so and offers to ask Claude (wired in OS-L36). Theorem boxes, numbered equations, collapsible proofs, figures (OS-L31) at their anchors, footnotes, and references as links. AI-written text carries "Written by Claude" with its date, and its citations as chips that open the original. Phone layout: one column; top bar with back, book and chapter, search, bookmark and contents; the layer switch; a bottom Ask bar. Wide layout (900 px and more): contents pane, text, and a side panel that shows the original page (Ask joins it in OS-L36). Touch, mouse and keyboard (← and → previous and next section, / search, L next layer) on iPad Safari and desktop browsers. Position and progress saved (debounced) and restored on any device; time counted per section while visible and active. v7 tokens, light and dark; headings and landmarks; KaTeX MathML for screen readers; 44 px targets.
Tests: Unit tests (layout model, position and progress); Playwright on a phone (390×844), an iPad (1180×820, touch) and desktop: open a LaTeX fixture book, switch layers, follow a reference, open a PDF fixture's original page, resume after a reload; axe; screenshots in both themes (reviewers compare them with the mocks).
Scope: src/features/reader/read/**, src/features/reader/shared/**, src/app/routes.tsx, tests, docs/current/OS-L33.md.
Not: Search, marks and peeks (OS-L34); Ask (OS-L36); plans (OS-L37).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- Owner check after merge: open the reader on the iPad website and in the beta app with Beta testing on.
- No new dependencies.
