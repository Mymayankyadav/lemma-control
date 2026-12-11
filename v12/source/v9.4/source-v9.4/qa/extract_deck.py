"""Expand Lemma's embedded sources and assets without executing the reviewer.

Frame fragments correspond to source() in the reviewer. Runtime mounting, navigation
injection, theme application, and interaction handlers are defined by the reviewer.
"""
import argparse
import base64
from collections import Counter
from dataclasses import dataclass
import gzip
import hashlib
import json
from pathlib import Path
import re
from lxml import html


PREFIX = "deck__board__payload__"
SLOT = re.compile(rb'(<script\b[^>]*\bid="deck__board__payload__([A-Za-z0-9_-]+)"[^>]*>)(.*?)(</script>)', re.S | re.I)
STYLE_TOKEN = re.compile(r'\x01(\d+)\x02')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def clean_name(key):
    if not re.fullmatch(r"[A-Za-z0-9._-]+", key) or key in {".", ".."}:
        raise ValueError(f"Unexpected embedded asset id {key!r}")
    return key


@dataclass
class Asset:
    key: str
    data: bytes


class Deck:
    def __init__(self, path):
        self.path = Path(path)
        self.data = self.path.read_bytes()
        self.sha256 = digest(self.data)
        self.assets = {}
        for match in SLOT.finditer(self.data):
            tag, key, packed, _ = match.groups()
            key = key.decode("ascii")
            data = gzip.decompress(base64.b64decode(packed, validate=True)) if b'data-encoding="gzip"' in tag else packed
            if key in self.assets:
                raise ValueError(f"Duplicate embedded asset {key}")
            self.assets[key] = Asset(key, data)
        self.manifest = self.json("manifest")
        self.frames = self.manifest["frames"]
        self.shards = {}

    def json(self, key):
        return json.loads(self.assets[key].data)

    def source(self, frame):
        key, _, shard_ids = self.manifest["sources"][frame["id"]]
        raw = self.assets[key].data.decode("utf-8").replace("\x03", frame["id"])
        prefix = "v4-" if frame.get("restoredFrom") == "v4" else ""
        for index in shard_ids:
            shard = prefix + f"inline-styles-{index}"
            if shard not in self.shards:
                self.shards[shard] = self.json(shard)

        def style_token(match):
            index = int(match.group(1))
            shard, offset = divmod(index, 128)
            if shard not in shard_ids:
                raise ValueError(f"Unreferenced inline-style shard {shard} in {frame['id']}")
            return ' style="' + self.shards[prefix + f"inline-styles-{shard}"][offset] + '"'

        return STYLE_TOKEN.sub(style_token, raw)

    def document(self):
        return html.fromstring(self.data, parser=html.HTMLParser(encoding="utf-8", huge_tree=True))


def asset_suffix(key, frame_keys):
    if key in frame_keys:
        return ".html"
    if key.endswith("-css") or re.fullmatch(r"(v4-)?css-[0-9]+", key) or "source-theme" in key:
        return ".css"
    if key in {"fonts", "font-notices", "manifest"} or re.fullmatch(r"(v4-)?(ground|inline-styles)-[0-9]+", key):
        return ".json"
    return ".txt"


def export(deck, out):
    for subdir in ("frames", "assets", "viewer", "fonts"):
        (out / subdir).mkdir(parents=True, exist_ok=True)
    sources = deck.manifest["sources"]
    frame_keys = {entry[0] for entry in sources.values()}
    frame_keys.update(entry[0] for entry in deck.manifest.get("navTemplateSources", {}).values())
    asset_rows = []
    for key, asset in deck.assets.items():
        path = Path("assets", clean_name(key) + asset_suffix(key, frame_keys))
        (out / path).write_bytes(asset.data)
        asset_rows.append({"id": key, "path": str(path), "bytes": len(asset.data), "sha256": digest(asset.data)})
    frames = []
    for frame in deck.frames:
        frame_id = frame["id"]
        path = Path("frames", clean_name(frame_id) + ".html")
        source = deck.source(frame).encode("utf-8")
        (out / path).write_bytes(source)
        frames.append({
            "id": frame_id,
            "family": frame.get("row") or frame["screen"],
            "section": frame["section"],
            "title": frame["title"],
            "device": frame["device"],
            "viewport": [frame["width"], frame["height"]],
            "sourceDefinition": sources[frame_id],
            "path": str(path),
            "sha256": digest(source),
        })
    fonts = []
    for n, font in enumerate(deck.json("fonts")):
        binary = base64.b64decode(font["base64"], validate=True)
        ext = ".woff2" if binary.startswith(b"wOF2") else ".woff" if binary.startswith(b"wOFF") else ".font"
        font_path = Path("fonts", f"{n + 1:02d}" + ext)
        (out / font_path).write_bytes(binary)
        fonts.append({**{k:v for k,v in font.items() if k != "base64"}, "path":str(font_path), "sha256":digest(binary)})
    for notice in deck.json("font-notices"):
        (out / "fonts" / clean_name(notice["name"])).write_text(notice["text"], encoding="utf-8")
    page = deck.document()
    viewer = []
    for n, el in enumerate(page.xpath('//style|//script[not(starts-with(@id,"deck__board__payload__"))]')):
        key = clean_name(el.get("id") or f"{el.tag}-{n+1:02d}")
        path = Path("viewer", key + (".css" if el.tag == "style" else ".js"))
        data = (el.text or "").encode("utf-8")
        (out / path).write_bytes(data)
        viewer.append({"id": key, "path": str(path), "sha256": digest(data)})
    summary = {
        "edition": deck.manifest["edition"], "deckSha256": deck.sha256,
        "frames": len(frames), "families": len({(r["section"],r["family"]) for r in frames}),
        "devices": dict(Counter(r["device"] for r in frames)), "assets": len(asset_rows), "fonts":len(fonts),
    }
    write_json(out / "index.json", {**summary, "frameIndex": frames, "assetIndex": asset_rows, "fontIndex": fonts, "viewerIndex": viewer})
    return summary


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("deck", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    print(json.dumps(export(Deck(args.deck), args.out), indent=2))


if __name__ == "__main__":
    main()
