"""Stream each exported document's element tree for declaration analysis."""
import argparse
import json
import sys
from pathlib import Path

from lxml import etree, html


def element(node):
    attrs = dict(node.attrib)
    # Images embedded in SVG markup need their intrinsic values, not base64 bytes.
    for name in ("href", "src", "xlink:href"):
        if attrs.get(name, "").startswith("data:"):
            attrs[name] = "data:embedded"
    children = [element(child) for child in node if isinstance(child.tag, str)]
    text = "".join((node.text or "", *(child.tail or "" for child in node)))
    return [node.tag, attrs, children, text]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("frames", type=Path)
    parser.add_argument("--modes", default="day,night")
    parser.add_argument("--ids", nargs="*")
    parser.add_argument("--shard", default="0/1")
    args = parser.parse_args()
    offset, total = map(int, args.shard.split("/"))
    index = json.loads((args.frames / "frame-index.json").read_text())
    reader = html.HTMLParser(encoding="utf-8", huge_tree=True)
    for seq, frame in enumerate(index["frames"]):
        if seq % total != offset or (args.ids and frame["id"] not in args.ids):
            continue
        for mode in args.modes.split(","):
            path = args.frames / mode / (frame["id"] + ".html")
            doc = etree.parse(path, reader).getroot()
            print(json.dumps([frame, mode, element(doc)], ensure_ascii=False, separators=(",", ":")))


if __name__ == "__main__":
    main()
