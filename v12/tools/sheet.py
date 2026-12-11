"""Contact sheet: python3 -I sheet.py out.png scale file1.png file2.png ..."""
import sys
from PIL import Image, ImageDraw
out, scale = sys.argv[1], float(sys.argv[2])
files = sys.argv[3:]
ims = [Image.open(f).convert('RGB') for f in files]
h = max(i.height for i in ims)
W = int(sum(i.width + 12 for i in ims) * scale); H = int((h + 22) * scale)
s = Image.new('RGB', (W, H), (255, 255, 255)); d = ImageDraw.Draw(s); x = 0
for f, im in zip(files, ims):
    r = im.resize((int(im.width * scale), int(im.height * scale)))
    s.paste(r, (x, int(22 * scale))); d.text((x + 2, 2), f.split('/')[-1][:48], fill=(0, 0, 0)); x += int((im.width + 12) * scale)
s.save(out)
