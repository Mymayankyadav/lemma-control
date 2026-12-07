# OS-L36 · Ask the book and Read with Claude

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B4).

## Specification (Control, 5 Dec 2026)

Questions pinned to passages, answered by Claude from your chat (D25). Mocks (lemma-control): `plan/mockups/v8/reader-ask.png`, `plan/mockups/v8/reader-claude.png` and the side panel of `plan/mockups/v8/reader-wide.png`. The no-chat fallback follows plan 05 §7: open Claude with the text already typed.

Done = Behind `reader`: selecting text in any layer offers Explain, Example, Visualise, Highlight, Note, Card and Quiz me; Explain, Example, Visualise and Quiz me create a reader turn with the passage's anchor. The Ask sheet (phone) or side panel (wide) shows the conversation pinned to the passage with live updates while open (Realtime, or a 3-second poll), answers with KaTeX, figures (OS-L31), quick checks (OS-L37's component, or a minimal inline one until it lands) and citation chips that open the original; Save as note and Make a card. Read with Claude creates a reader handoff (OS-L35) and opens Claude with "Read along with me in Lemma · <code>" typed, then shows Waiting for Claude, Claude is reading with you (with the section it follows and what it has written), and Stop sharing; without an attached chat, Ask opens Claude with the passage and question typed. The Library shows the Explained and Crash progress written during the session.
Tests: Unit tests (anchors, the turn model); Playwright with a fake connector (a SQL fixture writes the reply): ask, waiting, the answer appears pinned; stop sharing; the no-chat fallback opens the link; phone and wide; axe.
Scope: src/features/reader/ask/**, src/features/reader/read/**, src/features/reader/library/**, tests, docs/current/OS-L36.md.
Not: The MCP side (OS-L35).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- In `src/features/reader/read/**` and `library/**` change only what hosts the actions and the preparing state.
- Owner check after merge: start Read with Claude on a real book and ask about a passage.
- No new dependencies.

> **Control, 7 Dec 2026 12:01 UTC (review cap 3 reached; cap now 4):** round 3 found one H3 (closing Reader left the read-along grant active, so a new tab could start a replacement before the owner could revoke the original); reviewer R-OS-L36-0c9afe3-1 fixed it in 917aebf with a regression. The last round reviews only the diff since 0c9afe3 and that regression. Block only on H1–H4 in that diff; everything else goes under "Notes for Harden". Reviewers do not push fixes.

