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
