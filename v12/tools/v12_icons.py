"""Lemma v12 shell icon set.

One line-icon family for every control in the app shell: 24-unit grid, 2 px stroke,
round caps and joins, drawn at 22 px, coloured with currentColor. Filled glyphs (More)
use currentColor fill. Every inserted icon carries data-icon="<name>" so the audit can
check that the shell only uses this set at one size.
"""

ICONS = {
    # navigation destinations
    "today": '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11.5h13V9"/><path d="M10 20.5v-5.5h4v5.5"/>',
    "study": '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.6c3.2 2.4 7.8 2.4 11 0v-4.6"/><path d="M21.5 9.5v5"/>',
    "calendar": '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17"/><path d="M8 3v4"/><path d="M16 3v4"/>',
    "life": '<path d="M12 21v-8.5"/><path d="M12 12.5c0-4.4 3-7.4 8-7.4 0 4.4-3 7.4-8 7.4z"/><path d="M12 15c0-3.3-2.3-5.6-7-5.6 0 3.3 2.3 5.6 7 5.6z"/>',
    "progress": '<path d="M4 20.5h16"/><path d="M7 16.5v-5"/><path d="M12 16.5v-10"/><path d="M17 16.5v-7.5"/>',
    # app bar actions
    "search": '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/>',
    "inbox": '<path d="M3.5 13.5h4.6l1.6 2.8h4.6l1.6-2.8h4.6"/><path d="M6 5h12l2.5 8.5v5.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-5.5z"/>',
    "more": '<circle cx="5.5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
    "back": '<path d="M15 5l-7 7 7 7"/>',
    "close": '<path d="M6.5 6.5l11 11"/><path d="M17.5 6.5l-11 11"/>',
    "plus": '<path d="M12 5v14"/><path d="M5 12h14"/>',
    "timer": '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 2"/><path d="M9.5 3h5"/>',
    "filter": '<path d="M4 6.5h16"/><path d="M7 12h10"/><path d="M10 17.5h4"/>',
    "edit": '<path d="M4 20h4.2L19.4 8.8a2.1 2.1 0 0 0 0-3L18.2 4.6a2.1 2.1 0 0 0-3 0L4 15.8z"/><path d="M13.6 6.2l4.2 4.2"/>',
    "check": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    "share": '<path d="M12 3.5v11"/><path d="M7.5 8 12 3.5 16.5 8"/><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/>',
    "hint": '<path d="M9 18.5h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2v.5h5V16c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    "eye-off": '<path d="M3 3l18 18"/><path d="M10.6 5.1A9.9 9.9 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.3-2.4 3.5"/><path d="M6.4 6.4C4.4 7.8 3.1 9.8 2.5 12c1 2.5 4.5 7 9.5 7 1.7 0 3.2-.5 4.5-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    "settings": '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
    "site": '<path d="M12 3.2 5 6v5.6c0 4.3 2.9 8 7 9.2 4.1-1.2 7-4.9 7-9.2V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    "tabs": '<rect x="4" y="4" width="16" height="16" rx="3"/>',
    "arrow-left": '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    "ask": '<path d="M12 3.5l1.6 4.4L18 9.5l-4.4 1.6L12 15.5l-1.6-4.4L6 9.5l4.4-1.6z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    "menu-v": '<circle cx="12" cy="5.5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.6" fill="currentColor" stroke="none"/>',
    "bookmark": '<path d="M6.5 4h11v16.5L12 16.8l-5.5 3.7z"/>',
    "reload": '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4.2h-4.2"/>',
    "help": '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.2h.01"/>',
    "trash": '<path d="M4.5 7h15"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l1 13h9l1-13"/>',
    "download": '<path d="M12 4v11"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19.5h14"/>',
    "lock": '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    "undo": '<path d="M9 14 4.5 9.5 9 5"/><path d="M4.5 9.5H15a5 5 0 0 1 0 10h-3"/>',
    "list": '<path d="M9 6.5h11"/><path d="M9 12h11"/><path d="M9 17.5h11"/><path d="M4.5 6.5h.01"/><path d="M4.5 12h.01"/><path d="M4.5 17.5h.01"/>',
    "map": '<path d="M9 4.5 3.5 6.8v13l5.5-2.3 6 2.3 5.5-2.3v-13L15 6.8z"/><path d="M9 4.5v13"/><path d="M15 6.8v13"/>',
    "chevron-down": '<path d="M6.5 9.5 12 15l5.5-5.5"/>',
    "chevron-left": '<path d="M14.5 6 8.5 12l6 6"/>',
    "chevron-right": '<path d="M9.5 6l6 6-6 6"/>',
}

DEFAULT_LABELS = {
    "search": "Search", "inbox": "Inbox", "more": "More", "back": "Back", "close": "Close",
    "plus": "Add", "timer": "Timer", "filter": "Filters", "edit": "Edit", "check": "Done",
    "share": "Share", "hint": "Hint", "eye-off": "Hide amounts", "settings": "Settings",
    "site": "Site information", "tabs": "Tabs", "ask": "Ask Lemma", "menu-v": "Menu",
    "bookmark": "Bookmark", "reload": "Reload", "help": "Help", "trash": "Delete",
    "download": "Download", "lock": "Secure", "arrow-left": "Back", "arrow-right": "Forward",
    "undo": "Undo", "list": "List", "map": "Map", "today": "Today", "study": "Study", "calendar": "Calendar", "life": "Life", "progress": "Progress",
}


def icon(name, cls="v12-icon", size=22, extra=""):
    """Return an inline SVG for a shell icon at the shell size (22 px by default)."""
    body = ICONS[name]
    return (f'<svg class="{cls}" data-icon="{name}" width="{size}" height="{size}" viewBox="0 0 24 24" '
            f'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
            f'stroke-linejoin="round" aria-hidden="true" focusable="false"{extra}>{body}</svg>')


# The Lemma mark (v11 lemma-mark.svg): a 28-unit tile, radius 8, script l as one stroke.
MARK_PATH = ("M8.6 18.7 C10.9 17.2 12.9 14.7 14.1 11.9 C15.4 8.8 15.6 5.6 13.7 4.9 "
             "C11.8 4.2 10.5 7.2 10.3 10.4 C10.1 13.7 10.6 17.6 12.4 19.6 C13.7 21 15.6 20.9 17.6 19.2")


def mark(size=28):
    """The v11/v12 mark: tile + script, coloured by --v12-mark-tile / --v12-mark-ink."""
    return (f'<svg class="v12-mark" data-mark="{size}" width="{size}" height="{size}" viewBox="0 0 28 28" '
            f'role="img" aria-label="Lemma" focusable="false"><rect width="28" height="28" rx="8" '
            f'fill="var(--v12-mark-tile)"/><g transform="translate(2,1.6)"><path d="{MARK_PATH}" fill="none" '
            f'stroke="var(--v12-mark-ink)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'
            f'</g></svg>')


# Status bar glyphs (phone only; filled, 16 px, not part of the 22 px control set)
STATUS = ('<svg width="17" height="12" viewBox="0 0 17 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>'
          '<rect x="4.5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="9" y="3" width="3" height="9" rx="1" fill="currentColor"/>'
          '<rect x="13.5" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg>'
          '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.2 5.6 8.6a3.4 3.4 0 0 1 4.8 0z" fill="currentColor"/>'
          '<path d="M2.9 5.9a7.4 7.4 0 0 1 10.2 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
          '<path d="M.8 3.6a10.6 10.6 0 0 1 14.4 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
          '<svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true"><rect x=".7" y=".7" width="21.6" height="10.6" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>'
          '<rect x="2.4" y="2.4" width="16" height="7.2" rx="1.8" fill="currentColor"/><path d="M24 4.2v3.6c.8-.3 1.3-1 1.3-1.8s-.5-1.5-1.3-1.8z" fill="currentColor" opacity=".45"/></svg>')
