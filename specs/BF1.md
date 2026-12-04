# BF1 · Browser shell: history, downloads, passwords, Ask bar, memories from browsing

Repo: `lemma-browser` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `BF1 Browser shell: history, downloads, passwords, Ask bar, memories from browsing` and its body starts with `Task: BF1 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through BF1.

1. B8 · History and bookmarks: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B8.md
2. B9 · Downloads, prompts and media: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B9.md
3. B10 · Password filling: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B10.md
4. B18a · Ask bar and answer panel (without a chat): https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B18a.md
5. B21 · Memories from browsing: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B21.md

Needs (from outside the bundle, all merged before this starts): B7.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/BF1.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: B8 (history and bookmarks), B9 (downloads, prompts, media), B10 (password filling), B18a (Ask bar without a chat), then B21 (memories from browsing, on B8's history).

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `B8: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- No feature flags in this repo unless a member spec names one: these features reach testers in the beta app (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### B8 · History and bookmarks

Done = Room database for history and bookmarks; suggestions in the address bar; history search and clearing; private tabs never recorded.

Tests: DAO unit tests; private-tab instrumentation test.

Paths (member Scope): browser-shell/history/**, tests.

Not: Sync.

### B9 · Downloads, prompts and media

Done = Downloads to the Downloads folder; file and camera pickers, date and colour pickers, HTTP auth, permission prompts for you; background audio with the media notification, full screen, picture-in-picture; app links with a confirmation.

Tests: Fixture pages per prompt; a manifest test listing foreground-service types.

Paths (member Scope): browser-shell/features/**, tests.

Not: Website push notifications.

### B10 · Password filling

Done = Filling is handed to Android autofill (Google Password Manager, Bitwarden); Lemma stores no passwords.

Tests: Instrumentation where the emulator allows; device checklist row on the POCO.

Paths (member Scope): browser-shell/autofill/**, tests.

Not: A password store.

### B18a · Ask bar and answer panel (without a chat)

Done = First half: text that is not an address offers "Ask Claude" and opens Claude or ChatGPT with the text typed. Second half: with a chat attached, your text becomes an `owner_message` event and `say` answers appear in the panel with sources, Pin and Copy.

Tests: Routing tests; panel screenshot tests.

Paths (member Scope): browser-shell/ask/**, tests.

Not: The paid API mode (D16).

### B21 · Memories from browsing

Done = A weekly on-device job reads history signals (video channels and titles, repeated searches, sites by category) and proposes categorised memories through `MemorySink`; you choose categories; nothing leaves the phone until you keep a memory.

Tests: Synthetic history; privacy test (no history rows in any upload).

Paths (member Scope): memory-signals/**, tests.

Not: Cloud processing.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
