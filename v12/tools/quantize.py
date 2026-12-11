"""Quantize rendered PNGs to 256 colours in place (visually identical for these flat UI frames, about 2.6x smaller).
Usage: python3 -I quantize.py <png dir> [workers]"""
import os, sys, glob
from multiprocessing import Pool
from PIL import Image

def q(p):
    try:
        im = Image.open(p)
        if im.mode == 'P':
            return 0
        im = im.convert('RGB').quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
        tmp = p + '.tmp.png'
        im.save(tmp, optimize=True)
        os.replace(tmp, p)
        return 1
    except Exception as e:
        print('fail', p, e)
        return 0

if __name__ == '__main__':
    files = sorted(glob.glob(os.path.join(sys.argv[1], '**', '*.png'), recursive=True))
    with Pool(int(sys.argv[2]) if len(sys.argv) > 2 else 3) as pool:
        n = sum(pool.map(q, files, chunksize=16))
    print('quantized', n, 'of', len(files))
