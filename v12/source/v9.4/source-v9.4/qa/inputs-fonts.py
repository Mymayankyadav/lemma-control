"""Shape Tutor placeholders with the actual embedded variable font at its UI weight."""
import argparse
import base64
import gzip
import hashlib
import io
import json
import math
import re
from pathlib import Path

from PIL import ImageFont


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("deck", type=Path)
    parser.add_argument("geometry", type=Path)
    parser.add_argument("output", type=Path)
    options = parser.parse_args()
    deck = options.deck.read_bytes()
    boxes = json.loads(options.geometry.read_text())
    checksum = hashlib.sha256(deck).hexdigest()
    assert checksum == boxes["deckSha256"]
    match = re.search(rb'(<script\b[^>]*\bid="deck__board__payload__fonts"[^>]*>)(.*?)</script>', deck, re.S | re.I)
    assert match
    encoded = match.group(2)
    if b'data-encoding="gzip"' in match.group(1):
        encoded = gzip.decompress(base64.b64decode(encoded, validate=True))
    target = next(f for f in json.loads(encoded) if f["family"] == "Lemma v7 Instrument Sans" and f["style"] == "normal")
    binary = base64.b64decode(target["base64"], validate=True)
    sizes = {}
    rows = []
    for box in boxes["tutor"] + boxes["responsive"]:
        size = box["fontPx"]
        if size not in sizes:
            face = ImageFont.truetype(io.BytesIO(binary), round(8 * size))
            axes = face.get_variation_axes()
            assert len(axes) == 1 and axes[0]["name"] == b"Weight"
            face.set_variation_by_axes([400])
            sizes[size] = face
        text = box["placeholder"]
        advance = sizes[size].getlength(text) / 8
        available = box["editor"] - box["editorPaddingInline"] - box["editorBorder"]
        face = sizes[size]
        token = "x" * 350
        # The fixture uses a repeated Latin character without kerning pairs.
        # Measure whole substrings, including its last glyph, at the UI size.
        low, high = 1, len(token)
        while low < high:
            middle = (low + high + 1) // 2
            if face.getlength(token[:middle]) / 8 <= available:
                low = middle
            else:
                high = middle - 1
        flow = box["writingFlow"]
        line_height = size * float(flow["lineHeight"]["declaration"])
        fitting_lines = math.floor((flow["maximumHeightPx"] - flow["verticalPaddingAndBorder"]) / line_height)
        token_lines = math.ceil(len(token) / low)
        composed_lines = 3 + token_lines  # "Proof." / empty line / token / "Done."
        rows.append({"frame": box["frame"], "appearance": box["mode"], "viewport": box["viewport"],
                     "text": text, "fontSizePx": size, "advancePx": round(advance, 2),
                     "availablePx": available, "spaceAfterTextPx": round(available - advance, 2),
                     "longAnswer": {"tokenCharacters": len(token), "unwrappedAdvancePx": round(face.getlength(token) / 8, 2),
                                    "charactersPerFullLine": low, "wrappedTokenLines": token_lines,
                                    "sampleText": f"Proof.\n\n{token}\nDone.", "sampleLines": composed_lines,
                                    "lineHeightPx": round(line_height, 2), "wholeLinesWithinMaxHeight": fitting_lines,
                                    "requiresVerticalScroll": composed_lines > fitting_lines}})
        assert advance <= available, (text, available, advance)
        assert box["writingFlow"]["toolbarFollowsEditor"] and composed_lines > fitting_lines
    report = {"deckSha256": checksum, "font": target["family"], "fontSha256": hashlib.sha256(binary).hexdigest(),
              "weight": 400, "method": "FreeType glyph advances at eightfold scale using the original embedded face, compared with the declared content box. Actual browser rasterization is outside this calculation.", "rows": rows}
    options.output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")
    print(json.dumps({"samples": len(rows), "narrowestSparePx": min(row["spaceAfterTextPx"] for row in rows)}))


if __name__ == "__main__":
    main()
