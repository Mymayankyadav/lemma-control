# OS-L30 · Reader documents: structure from PDF, LaTeX, EPUB and Markdown

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B2).

## Specification (Control, 5 Dec 2026)

Pure modules that turn a book file into a `ReaderDocument`: what OS-L32 saves and OS-L33 shows. Lemma already extracts PDF text and outlines (`src/pdf/ingest.ts`, `parse.ts`) and splits `.tex` and `.md` text into pages (`src/pdf/text-source.ts`); this task builds structure on top and adds LaTeX parsing, EPUB and archives.

Done = `src/reader/doc/**` produces a section tree (kinds as OS-L29) with blocks per section (heading, paragraph, theorem-like box with kind, number and title, proof, display equation with TeX, number and label, list, quote, code, figure with image reference and caption, table, footnote), a cross-reference index (labels and printed numbers such as "Theorem 3.2", "(4.12)", "Fig. 4.3" and "§4.4" → section and block) and reading-time estimates per section (original: 200 words a minute plus 30 seconds per display equation; Explained and Crash as factors of the original until those layers exist). Maths stays TeX strings for KaTeX; this task renders nothing.
PDF: sections from the outline (else from numbered headings found on page text), page ranges, theorem, definition, lemma, equation-number and figure-caption detection by pattern on page text. LaTeX: a tolerant parser for one `.tex` or a file set from a `.zip` or `.tar.gz` (main file by `\documentclass`; `\input` and `\include`): sectioning from `\part` to `\subsubsection`, `\newtheorem` declarations and their numbered environments, `proof`, `equation`, `align`, `gather` and `multline` (starred too) with `\label`, `\ref`, `\eqref`, `\cref` and `\autoref` resolved, `\cite` to `thebibliography` or a `.bbl`, lists, emphasis, footnotes, `\href` and `\url`, figures with `\includegraphics` and `\caption`, and `\newcommand`, `\renewcommand`, `\DeclareMathOperator` and parameterless `\def` passed on as KaTeX macros; an unknown command keeps its text and is listed in `warnings`. EPUB: `container.xml`, the OPF spine and nav, XHTML chapters sanitised with DOMPurify (already a dependency) into blocks, MathML kept. Markdown: headings, `$…$` and `$$…$$`. Archives: ZIP through `DecompressionStream('deflate-raw')`, gzip through `DecompressionStream('gzip')`, and a small ustar reader (no new dependency).
Limits: 50 MB input (existing `MAX_SOURCE_FILE_BYTES`), 5 000 sections, 200 000 blocks; large inputs parse in a worker.
Tests: Fixtures under `tests/fixtures/reader/`: a LaTeX article with theorems, equations, references, macros, a bibliography and a figure; a two-file LaTeX zip; a `.tar.gz`; an EPUB 3 with nav and MathML; Markdown; page text and an outline from a PDF. Unit tests assert the tree, numbering, references, warnings, limits and estimates; a fuzz test (random truncations and junk) never throws, only warns.
Scope: src/reader/**, tests, docs/current/OS-L30.md.
Not: Saving to the database (OS-L32), rendering (OS-L33), arXiv download (OS-L32).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- No new dependencies.
- Control triage, 6 Dec 2026, 03:08 UTC (after 3 rounds, head `75870cd`; cap now 5): this is a tolerant parser. pdfLaTeX parity in every edge form is not the bar. **Blocking:** a throw or crash, lost text, unsanitised HTML, main-thread work beyond the worker rule, or a wrong tree, number or reference on the listed fixtures or on the plain forms of the listed constructs in an ordinary document. **Notes for Harden** (each listed with its reproduction in `docs/current/OS-L30.md` under "Known gaps (Harden)"): macro scoping in explicit groups (`\begingroup`, braces) and redefinition between uses; block environments inside brace groups; a label placed after a nested numbered display inside a theorem; `\notag` in `multline`; numbered headings in outline-free PDFs whose titles contain maths punctuation or a parenthesised expression. From round 3 the continuation fixes two findings: (5) the table counter advances at numbered captions, not at a plain `tabular`, so `\autoref` gives pdfLaTeX's number; (6) EPUB anchors that the nav targets (an `id` on the heading, on `body` or on an `a` inside the heading) survive sanitising as structural metadata and resolve to the chapter heading. The other five go into the Known gaps list.
- Control triage, 6 Dec 2026, 06:15 UTC (after 5 rounds, head `e9525f3`; cap now 6): round 5 found lost text (the argument-count limit on very large paragraphs) and wrong numbers, all fixed in review with regressions. One more review of `e9525f3` in full, under the 03:08 bar. A construct beyond the plain forms in an ordinary document (`\verb` inside a table cell, a theorem counter numbered within another theorem, a Unicode link fragment and the like) is a Note for Harden with its reproduction, not a fix in review. Lost text, a crash, or a wrong tree, number or reference on the plain forms still block.
