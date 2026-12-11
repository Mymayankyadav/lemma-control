"""Calibrate the user's JPEGs from their visible 390 × 844 device label.

Coordinates use inclusive left/top and exclusive right/bottom edges. Borders are
resolved to the nearest screenshot pixel. No simulated rendering is used.
"""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("screenshots", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    frame = (111, 405, 580, 1418)
    width, height = 390, 844
    sx = (frame[2]-frame[0])/width
    sy = (frame[3]-frame[1])/height

    def box(rect):
        left, top, right, bottom = rect
        css = [(left-frame[0])/sx, (top-frame[1])/sy,
               (right-frame[0])/sx, (bottom-frame[1])/sy]
        return dict(jpegBounds=rect, sourceCSSBounds=[round(n, 1) for n in css],
                    sourceCSSWidth=round((right-left)/sx, 1),
                    sourceCSSHeight=round((bottom-top)/sy, 1))

    im1 = args.screenshots/"21242.jpg"
    im2 = args.screenshots/"21243.jpg"
    first = Image.open(im1).convert("RGB")
    tutor = Image.open(im2).convert("RGB")
    assert first.size == tutor.size == (692,1536)
    # The isolated plus has purple ink. A connected component avoids including
    # nearby label text, antialias specks or the calendar plate in painted bounds.
    x0,y0,x1,y1 = 160,1035,275,1145
    pixels = first.load()
    remaining = set()
    for y in range(y0,y1):
        for x in range(x0,x1):
            red,green,blue = pixels[x,y]
            if red>green+15 and blue>green+8 and red<210:
                remaining.add((x,y))
    components = []
    while remaining:
        pending = [remaining.pop()]
        component = set(pending)
        while pending:
            x,y = pending.pop()
            for adjacent in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
                if adjacent in remaining:
                    remaining.remove(adjacent)
                    component.add(adjacent)
                    pending.append(adjacent)
        components.append(component)
    plus_ink = max(components,key=len)
    xx = [x for x,_ in plus_ink]
    yy = [y for _,y in plus_ink]
    plus = (min(xx),min(yy),max(xx)+1,max(yy)+1)
    assert plus == (175,1049,255,1129)
    # On flat mid-edge rows, compare grayscale samples against a local threshold.
    # Smooth JPEG antialiasing makes the physical shell's left/right boundaries
    # approximate. Content rectangles use the visible border centerline.
    for x,y in [(126,1268),(555,1268),(146,1290),(563,1290),
                (345,1251),(345,1275),(345,1388)]:
        assert sum(tutor.getpixel((x,y)))/3 < 205, (x,y)
    today = dict(
        appStatusAndHeader=box((111,405,580,515)),
        search=box((130,577,561,638)),
        firstStepCard=box((130,654,561,913)),
        emptyCard=box((130,927,561,1174)),
        plusPaintedInk=box(plus),
        dockNavigation=box((126,1317,493,1394)),
        dockCapture=box((502,1324,565,1388)),
        centerHomeIndicator=box((280,1404,410,1410)),
    )
    tutor_boxes = dict(
        appStatusAndHeader=box((111,405,580,515)),
        cardOuterBorder=box((126,1251,556,1389)),
        editorInnerBorder=box((146,1275,564,1329)),
        centerHomeIndicator=box((280,1404,410,1410)),
    )
    data = dict(
        method="Visible image coordinates with 390 × 844 source calibration. The Fit percentage belongs to the review viewer; it is not a JPEG-to-CSS scale.",
        limits="JPEG antialiasing and an oblique rounded corner introduce roughly one screenshot pixel of edge uncertainty. No V9.4 native-browser image was supplied.",
        sourceDimensions=[width,height], jpegDimensions=[692,1536], deviceInterior=frame,
        horizontalScale=round(sx,6), verticalScale=round(sy,6),
        images={im1.name:dict(sha256=digest(im1),frame="today-empty-phone",boxes=today),
                im2.name:dict(sha256=digest(im2),frame="tutor-reading-phone",boxes=tutor_boxes)},
        tutorRightOverrunCSS=round((564-556)/sx,2), editorToFrameRightCSS=round((580-564)/sx,2),
        appHeaderBottomCSS=round((515-405)/sy,2),
        plusInkPixels=len(plus_ink),
    )
    args.output.write_text(json.dumps(data,indent=2)+"\n")
    print(f"Plus {plus}, editor right overrun {data['tutorRightOverrunCSS']} CSS px")
if __name__ == "__main__":
    main()
