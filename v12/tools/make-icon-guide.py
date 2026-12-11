"""Icon guide for assets-v12: contact sheets, a section map and a README.

python3 -I icons.py html --src <v12/source> --tmp <dir>     -> HTML sheets + jobs.json in <tmp>
python3 -I icons.py post --src <v12/source> --tmp <dir>     -> icons/ folder (sheets as WebP, README.md, CSVs)
"""
import argparse, csv, html, json, sys
from collections import OrderedDict
from pathlib import Path

DAY_BG, NIGHT_BG, NIGHT_CARD = "#faf9f5", "#262624", "#30302e"
PER_SHEET = 5

# v9.4 sections (atlas order) and calendar -> icon collections. Suggested, by each collection's app area and placement.
SECTION_MAP = [
    ("01-today", "Today", ["i01-share-transfer", "i04-notice-policy", "i18-focus-time", "i34-feedback-progress"],
     "Capture and shared text (i01), reminders (i04), focus blocks (i18), status (i34)."),
    ("02-study", "Study", ["i10-atlas-relationships", "i11-adaptive-evidence", "i12-proposal-changes",
                           "i13-card-scheduling", "i16-mathematical-input", "i17-exam-blueprint"],
     "Atlas links, adaptive decisions, plan proposals, card reviews, the tutor's maths input, exam blueprint."),
    ("03-analytics", "Analytics", ["i37-charts-measures", "i34-feedback-progress", "i08-usage-events"],
     "Chart and measure choices, progress, screen-time activity."),
    ("04-money", "Money", ["i05-money-signals", "i37-charts-measures"],
     "Local Money intake and review (i05); charts for spend, forecast and invest (i37)."),
    ("05-reader", "Reader", ["i14-reading-intake", "i15-passage-anchors", "i21-reader-page-tools",
                             "i31-typography-editing", "i32-drawing-canvas"],
     "Add book and formats, passage marks, page tools, text settings, ink."),
    ("06-life", "Life", ["i07-health-access", "i08-usage-events", "i09-mail-local"],
     "Health Connect, screen time, IMSc mail (canary features)."),
    ("07-mindfulness", "Mindfulness", ["i18-focus-time", "i03-launcher-timer"],
     "Timers and focus sessions."),
    ("08-browser", "Browser", ["i19-omnibox-new-tab", "i20-tab-tray-groups", "i21-reader-page-tools",
                               "i22-site-choices", "i23-library-transfers", "i24-media-save-routes",
                               "i25-image-source-evidence", "i26-research-watch-collector"],
     "Address bar and new tab, tab tray, page tools, site choices, library and downloads, media, image sources, research."),
    ("09-security", "Security", ["i06-device-protection", "i22-site-choices"],
     "App lock and protected preview; site data choices."),
    ("10-connections", "Connections", ["i02-calendar-provider", "i09-mail-local", "i07-health-access", "i01-share-transfer"],
     "Calendar sync, mail, phone data, sharing into Lemma."),
    ("11-settings-and-appearance", "Settings and Appearance", ["i33-color-appearance", "i35-accessibility-input",
                                                              "i04-notice-policy", "i03-launcher-timer"],
     "Appearance, accessibility, reminders and Study Mode, launcher shortcuts."),
    ("12-components", "Components", ["i28-navigation-actions", "i29-selection-actions", "i30-layout-views",
                                     "i31-typography-editing", "i32-drawing-canvas", "i33-color-appearance",
                                     "i34-feedback-progress", "i35-accessibility-input", "i36-search-filter-sort",
                                     "i37-charts-measures", "i38-content-containers", "i39-overlays-controls",
                                     "i40-gestures-interaction"],
     "The shared UI set (i28 to i40): use these for controls on every screen."),
    ("13-new-suggested-features", "New suggested features", ["i28-navigation-actions", "i38-content-containers"],
     "Shared UI as needed."),
    ("14-companion", "Companion", ["i26-research-watch-collector", "i16-mathematical-input", "i12-proposal-changes"],
     "Research and watch, maths input, proposals handed to the tutor."),
    ("15-mini-browser", "Mini browser", ["i27-mini-browser-surfaces"],
     "Mini kit and session transfer."),
    ("16-lemma-bar", "Lemma bar", ["i36-search-filter-sort", "i19-omnibox-new-tab"],
     "Search scopes and results; omnibox."),
    ("calendar", "Calendar (Today and Study families, v10 route)", ["i02-calendar-provider", "i18-focus-time",
                                                                    "i12-proposal-changes"],
     "Provider sync, focus and scheduled time, proposed plan changes."),
]


def lum(hexc):
    h = hexc.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contrast(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def load(src: Path):
    man = json.load(open(src / "expansion-2000/icon-manifest.json", encoding="utf-8"))
    icons = man["assets"] if isinstance(man, dict) and "assets" in man else man
    icons = [m for m in icons if m.get("kind", "icon") == "icon"]
    cats = OrderedDict()
    for m in icons:
        cats.setdefault(m["category"], []).append(m)
    return icons, cats


def step_html(a):
    src, tmp = Path(a.src).resolve(), Path(a.tmp).resolve()
    tmp.mkdir(parents=True, exist_ok=True)
    icons, cats = load(src)
    keys = list(cats)
    jobs = []
    for si in range(0, len(keys), PER_SHEET):
        group = keys[si:si + PER_SHEET]
        first, last = cats[group[0]][0]["id"], cats[group[-1]][-1]["id"]
        name = f"icons-{si // PER_SHEET + 1:02d}-{group[0][:3]}-{group[-1][:3]}"
        H = []
        H.append("<!doctype html><meta charset=utf-8><style>"
                 "body{margin:0;padding:24px 28px;width:1640px;box-sizing:border-box;background:#fff;color:#1f1e1d;"
                 "font:13px/1.3 'DejaVu Sans',Arial,sans-serif}"
                 "h1{font-size:20px;margin:0 0 4px}p.sub{margin:0 0 18px;color:#5c5a55}"
                 "h2{font-size:15px;margin:18px 0 2px}p.meta{margin:0 0 8px;color:#5c5a55;font-size:12px}"
                 ".grid{display:grid;grid-template-columns:repeat(9,1fr);gap:8px}"
                 ".cell{border:1px solid #e4e1d8;border-radius:8px;overflow:hidden}"
                 ".sw{display:grid;grid-template-columns:1fr 1fr}"
                 f".d{{background:{DAY_BG}}}.n{{background:{NIGHT_BG}}}"
                 ".d,.n{height:58px;display:flex;align-items:center;justify-content:center}"
                 ".d img,.n img{width:32px;height:32px}"
                 ".lb{padding:5px 7px 6px;font-size:11px;line-height:1.25;height:42px;overflow:hidden}"
                 ".lb b{font-size:11.5px}</style>")
        H.append(f"<h1>Lemma icons {first} to {last}</h1>")
        H.append(f"<p class=sub>Collections {html.escape(', '.join(group))}. Each icon at 32 px on the day page "
                 f"({DAY_BG}, left) and the night page ({NIGHT_BG}, right). SVGs: v12/source/expansion-2000/icons/&lt;collection&gt;/</p>")
        for c in group:
            its = cats[c]
            areas = ", ".join(OrderedDict.fromkeys(x for m in its for x in m["appAreas"]))
            place = "; ".join(OrderedDict.fromkeys(x for m in its for x in m["placement"]))
            H.append(f"<h2>{html.escape(c)} · {html.escape(its[0]['categoryTitle'])}</h2>")
            H.append(f"<p class=meta>{html.escape(areas)} · {html.escape(place)}</p><div class=grid>")
            for m in its:
                p = (src / "expansion-2000" / m["file"]).as_uri()
                H.append(f"<div class=cell><div class=sw><div class=d><img src='{p}' alt=''></div>"
                         f"<div class=n><img src='{p}' alt=''></div></div>"
                         f"<div class=lb><b>{m['id']}</b> {html.escape(m['title'])}</div></div>")
            H.append("</div>")
        f = tmp / f"{name}.html"
        f.write_text("".join(H), encoding="utf-8")
        jobs.append({"src": str(f), "out": str(tmp / f"{name}.png"), "w": 1640, "h": 900, "scale": 2,
                     "type": "png", "fullPage": True, "settle": 300})
    (tmp / "jobs.json").write_text(json.dumps(jobs, indent=1))
    print(len(jobs), "sheets")


def step_post(a):
    from PIL import Image
    src, tmp = Path(a.src).resolve(), Path(a.tmp).resolve()
    out = src / "icons"
    (out / "sheets").mkdir(parents=True, exist_ok=True)
    icons, cats = load(src)
    sheets = []
    for png in sorted(tmp.glob("icons-*.png")):
        im = Image.open(png).convert("RGB")
        dst = out / "sheets" / (png.stem + ".webp")
        im.save(dst, "WEBP", quality=90, method=6)
        sheets.append((dst, im.size))
    # contrast of each icon's inks on the day and night pages
    low = []
    for m in icons:
        inks = [c for c in m.get("palette", [])]
        if not inks:
            continue
        best_day = max(contrast(c, DAY_BG) for c in inks)
        best_night = max(contrast(c, NIGHT_BG) for c in inks)
        best_card = max(contrast(c, NIGHT_CARD) for c in inks)
        if min(best_day, best_night, best_card) < 3.0:
            low.append((m["id"], m["title"], ", ".join(inks), round(best_day, 2), round(best_night, 2), round(best_card, 2)))
    with open(out / "icons-low-contrast.csv", "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["id", "title", "inks", "best contrast on day page", "on night page", "on night card"])
        w.writerows(low)
    # section map
    with open(out / "icons-by-section.csv", "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["section", "section name", "collection", "collection title", "app areas", "placement",
                    "folder", "ids", "why"])
        for sec, sname, cols, why in SECTION_MAP:
            for c in cols:
                its = cats[c]
                w.writerow([sec, sname, c, its[0]["categoryTitle"],
                            ", ".join(OrderedDict.fromkeys(x for m in its for x in m["appAreas"])),
                            "; ".join(OrderedDict.fromkeys(x for m in its for x in m["placement"])),
                            f"expansion-2000/icons/{c}/", f"{its[0]['id']}-{its[-1]['id']}", why])
    # README
    R = []
    A = R.append
    A("# Icons for v12")
    A("")
    A("1,000 compact icons for Lemma (I0001 to I1000), in 40 collections of 25. They come from `lemma-icons-1000.zip` "
      "in the Owner's Drive folder; the same files, with the same manifest, are in `../expansion-2000/icons/` "
      "(checked file by file), so the SVGs are not copied a second time. The Owner's note: these icons can be used "
      "across Lemma to enhance the visuals of the app.")
    A("")
    A("## Where things are")
    A("")
    A("| Path (from `v12/source/`) | What it is |")
    A("| --- | --- |")
    A("| `expansion-2000/icons/<collection>/I<NNNN>-<slug>.svg` | The SVGs: 32 × 32 viewBox, fixed colours, transparent ground |")
    A("| `expansion-2000/icon-manifest.json` | One entry per icon: title, alt, tags, app areas, placement, palette, sources, size |")
    A("| `expansion-2000/catalogue.csv`, `expansion-2000/asset-index.ts` | The same as a table and as a typed index |")
    A("| `expansion-2000/START-HERE.md`, `expansion-2000/placement-picks.json` | The package's own scene and icon pairs for screens |")
    A("| `icons/sheets/` | Contact sheets: every icon on the day and night page, with its ID and title |")
    A("| `icons/icons-by-section.csv` | Which collections suit which v9.4 section (suggested; below) |")
    A("| `icons/icons-low-contrast.csv` | Icons whose inks fall under 3:1 on the day page, night page or night card (empty when none) |")
    A("")
    A("## Using them")
    A("")
    A("- Show an icon at 24 px (its recommended size) inside a target of at least 44 × 44 px (48 dp on Android).")
    A("- Pair it with a visible label or give the control an accessible name; use `alt=\"\"` when the label already says it.")
    A("- Colours are fixed in each file and do not follow `currentColor`. Change them on purpose only, and check night.")
    A("- When the same SVG is inlined more than once on a page, give its IDs a prefix per copy.")
    A("- Source status (from `expansion-2000/SOURCE-AND-GAP-GUIDE.md`): `implemented` means the reviewed source has the feature; "
      "`canary` means it is gated or limited to a Canary or Beta path; `contract` means the source exposes a contract or bridge "
      "whose general availability is not established. Each icon's `sources` in the manifest name the file and pinned commit.")
    A("")
    A("## Contact sheets")
    A("")
    for dst, size in sheets:
        A(f"- [{dst.name}](sheets/{dst.name}) ({size[0]} × {size[1]})")
    A("")
    A("## Suggested collections by section")
    A("")
    A("By each collection's app area and placement in the manifest. The design helper decides the final picks.")
    A("")
    A("| Section | Collections | For |")
    A("| --- | --- | --- |")
    for sec, sname, cols, why in SECTION_MAP:
        A(f"| {sec} {sname} | " + ", ".join(f"`{c}`" for c in cols) + f" | {why} |")
    A("")
    A("## Collections")
    A("")
    A("| Collection | Title | IDs | App areas | Placement | Source status |")
    A("| --- | --- | --- | --- | --- | --- |")
    for c, its in cats.items():
        st = OrderedDict()
        for m in its:
            st[m["sourceStatus"]] = st.get(m["sourceStatus"], 0) + 1
        A(f"| `{c}` | {its[0]['categoryTitle']} | {its[0]['id']} to {its[-1]['id']} | "
          + ", ".join(OrderedDict.fromkeys(x for m in its for x in m["appAreas"])) + " | "
          + "; ".join(OrderedDict.fromkeys(x for m in its for x in m["placement"])) + " | "
          + ", ".join(f"{k} {v}" for k, v in st.items()) + " |")
    A("")
    A(f"Contrast: {len(icons) - len(low)} of {len(icons)} icons have an ink of at least 3:1 on the day page ({DAY_BG}), "
      f"the night page ({NIGHT_BG}) and the night card ({NIGHT_CARD}). "
      + ("All pass." if not low else f"{len(low)} do not; see `icons-low-contrast.csv`."))
    A("")
    (out / "README.md").write_text("\n".join(R), encoding="utf-8")
    print("sheets", len(sheets), "low contrast", len(low))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("step", choices=["html", "post"])
    ap.add_argument("--src", required=True)
    ap.add_argument("--tmp", required=True)
    a = ap.parse_args()
    {"html": step_html, "post": step_post}[a.step](a)
