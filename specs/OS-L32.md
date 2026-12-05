# OS-L32 · Library and import

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B2 and §B4).

## Specification (Control, 5 Dec 2026)

The Library is where books are added and found. It turns sources into books with OS-L30 and saves the structure with OS-L29's structure command. Mock: `plan/mockups/v8/reader-library.png` (lemma-control).

Done = Behind `reader`: a Library route (`/read`) lists every source as a book (title, kind, pages or sections, progress, which layers are written, last read), a Continue row (last three books) and "Add something to read": PDF or EPUB, LaTeX (`.tex`, `.zip`, `.tar.gz`), arXiv ID or link, Markdown, photos of pages (the existing transcription flow). Adding reuses the existing source upload into a chosen Path (default the last used Path), builds the structure with OS-L30 and saves it with OS-L29's structure replace. A book being prepared shows its state: reading the file, structure found (chapters and theorems), and Explained and Crash written by Claude so far ("chapter 6 of 9"), with Open the chat when a chat is attached (OS-L36 fills that in). Existing sources become books when first opened. arXiv: a new Edge Function `supabase/functions/reader-import/index.ts` fetches `https://arxiv.org/e-print/<id>` (or the PDF when there is no source) for a signed-in user (it checks the session itself, like `life-sync`), only from arxiv.org, at most 50 MB and 20 imports an hour per user, and stores the file as the source's upload. Control adds its deploy step to `supabase.yml` (a `rules:` PR) before this merges. Entry points: a Library entry in the main navigation and Read on each source in a Path's Sources.
Tests: Unit tests for the library model; Edge Function tests with a mocked fetch (sizes, hosts, rate limit, signed-out); Playwright at 390×844 and 1180×820: add a LaTeX zip fixture and see its chapters, add Markdown, arXiv through a mocked function, and the failure states (too large, unreadable, offline).
Scope: src/features/reader/library/**, src/app/routes.tsx, src/app/v7/**, src/features/project/v7/SourcesV7.tsx, supabase/functions/reader-import/**, tests, docs/current/OS-L32.md.
Not: The reading view (OS-L33); the deploy step (Control).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- In `src/app/v7/**` and `SourcesV7.tsx` change only the entry points.
- No new dependencies.
