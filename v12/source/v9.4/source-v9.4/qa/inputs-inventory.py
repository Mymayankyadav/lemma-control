"""Audit native and custom entry controls across both complete exported frame sets."""
import argparse
import hashlib
import json
from collections import Counter, defaultdict
from pathlib import Path

from lxml import html


def words(text):
    return " ".join((text or "").split())


def caption(node):
    """Caption text excludes option values, typed content and decorative SVG."""
    if node is None:
        return ""
    parts = [node.text or ""]
    for child in node:
        if isinstance(child.tag, str) and child.tag not in {"input", "textarea", "select", "svg", "style", "script"} and child.get("aria-hidden") != "true":
            parts.append(caption(child))
        parts.append(child.tail or "")
    return words(" ".join(parts))


def accessible_name(element, ids, labels):
    references = (element.get("aria-labelledby") or "").split()
    if references:
        return "aria-labelledby", words(" ".join(caption(ids.get(ref)) for ref in references))
    for source, value in [
        ("aria-label", element.get("aria-label")),
        ("label for", " ".join(caption(node) for node in labels.get(element.get("id"), []))),
        ("enclosing label", caption(next(element.iterancestors("label"), None))),
        ("alt", element.get("alt") if element.get("type") == "image" else None),
        ("button value", element.get("value") if element.get("type") in {"button", "submit", "reset"} else None),
        ("title", element.get("title")),
    ]:
        if words(value):
            return source, words(value)
    return "missing", ""


def hidden_reason(element):
    if element.tag == "input" and element.get("type") == "hidden":
        return "hidden input"
    for node in [element, *element.iterancestors()]:
        if "hidden" in node.attrib or "inert" in node.attrib or node.get("aria-hidden") == "true":
            return "hidden or inert subtree"
        if node.tag == "dialog" and "open" not in node.attrib:
            return "closed dialog"
        if node.tag == "details" and "open" not in node.attrib:
            summary = next((child for child in node if child.tag == "summary"), None)
            if summary is None or element not in summary.iter():
                return "closed disclosure"
    return ""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("deck", type=Path)
    parser.add_argument("snapshots", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    index = json.loads((args.snapshots / "frame-index.json").read_text())
    checksum = hashlib.sha256(args.deck.read_bytes()).hexdigest()
    if checksum != index["deckSha256"]:
        raise ValueError("Deck and frame index checksums differ")
    report = {"deckSha256": checksum, "framesPerAppearance": len(index["frames"]), "appearances": {}, "families": {}, "issues": []}
    signatures = {}
    reader = html.HTMLParser(encoding="utf-8", huge_tree=True)
    for appearance in ("day", "night"):
        fields = Counter()
        sections = defaultdict(Counter)
        methods = Counter()
        kinds = Counter()
        for frame in index["frames"]:
            frame_id = frame["id"]
            doc = html.fromstring((args.snapshots / appearance / (frame_id + ".html")).read_bytes(), parser=reader)
            ids = {node.get("id"): node for node in doc.xpath("//*[@id]")}
            labels = defaultdict(list)
            for label in doc.xpath("//label[@for]"):
                labels[label.get("for")].append(label)
            values = []
            elements = doc.xpath('//input | //textarea | //select | //*[@contenteditable="true" or @role="textbox" or @role="searchbox" or @role="combobox" or @role="spinbutton" or @role="slider"]')
            for element in elements:
                hidden = hidden_reason(element)
                kind = (element.get("type") or "text") if element.tag == "input" else (element.get("role") or element.tag)
                method, name = accessible_name(element, ids, labels)
                fields["all"] += 1
                fields[hidden or "initially available"] += 1
                scope = sections[frame["section"]]
                scope["all"] += 1
                scope["available"] += int(not hidden)
                values.append([kind, element.get("name"), method, name, hidden])
                if not hidden:
                    kinds[kind] += 1
                    methods[method] += 1
                    if not name:
                        report["issues"].append([appearance, frame_id, element.get("id"), "missing accessible name"])
                    if element.tag == "select" and not element.xpath("./option|./optgroup/option"):
                        report["issues"].append([appearance, frame_id, element.get("id"), "empty select"])
                    for key in ("aria-labelledby", "aria-describedby", "aria-controls"):
                        for ref in element.get(key, "").split():
                            if ref not in ids:
                                report["issues"].append([appearance, frame_id, element.get("id"), "unresolved " + key, ref])
            if appearance == "day":
                signatures[frame_id] = values
                data = report["families"].setdefault(frame["family"], {"section": frame["section"], "devices": {}})
                data["devices"][frame["device"]] = {
                    "frame": frame_id,
                    "fields": len(values),
                    "available": sum(not field[4] for field in values),
                    "controlSignatureSha256": hashlib.sha256(json.dumps(values, ensure_ascii=False).encode()).hexdigest(),
                }
            elif values != signatures[frame_id]:
                report["issues"].append([appearance, frame_id, "day/night field or accessible-name difference"])
        report["appearances"][appearance] = {"fields": dict(fields), "sections": sections, "availableKinds": kinds, "nameSources": methods}
    report["method"] = "lxml on all shipped structural snapshots. Initial availability accounts for hidden attributes, inert subtrees, aria-hidden, closed dialogs and closed disclosures. CSS-only visibility, native pickers and screen-reader output are outside this check."
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"deckSha256": checksum, "fields": report["appearances"]["day"]["fields"], "issues": report["issues"][:12]}))
    if report["issues"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
