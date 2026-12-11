"""Compare the restored routes and Calendar stylesheet with the immutable V9 edition."""
from pathlib import Path
import base64, gzip, hashlib, json, re, sys

ROOT = Path(__file__).resolve().parents[1]


def sha(content):
    return hashlib.sha256(content).hexdigest()


def calendar_sources(path):
    deck = path.read_text()
    parts = {m[1]: (m[2], m[3]) for m in re.finditer(
        r'<script id="deck__board__payload__([^"]+)"([^>]*)>([\s\S]*?)</script>', deck)}

    def unpack(name):
        attrs, content = parts[name]
        return gzip.decompress(base64.b64decode(content)).decode() if 'encoding="gzip"' in attrs else content

    manifest = json.loads(unpack('manifest'))
    bodies = {}
    for frame in manifest['frames']:
        if frame['route'] != '/calendar':
            continue
        key, _, ids = manifest['sources'][frame['id']]
        shards = {i: json.loads(unpack('inline-styles-' + str(i))) for i in ids}
        body = re.sub(r'\x01(\d+)\x02', lambda m: ' style="' + shards[int(m[1]) // 128][int(m[1]) % 128] + '"',
                      unpack(key).replace('\x03', frame['id']))
        bodies[frame['id']] = sha(body.encode())
    css = next(k for k in manifest['styles'] if k.startswith('calendar-'))
    return {'edition': manifest['edition'], 'deckSha256': sha(path.read_bytes()), 'calendarCss': css,
            'calendarCssSha256': sha(unpack(manifest['styles'][css]).encode()), 'routes': bodies}


if __name__ == '__main__':
    base = calendar_sources(ROOT / 'source/lemma-design-review-v9.html')
    release_name = 'lemma-design-review-v9.4.html'
    unpacked_deck = ROOT.parent / release_name
    default = unpacked_deck if unpacked_deck.is_file() else ROOT / 'release' / release_name
    built = calendar_sources(Path(sys.argv[1]) if len(sys.argv) > 1 else default)
    assert base['routes'] == built['routes'] and len(base['routes']) == 24
    assert base['calendarCssSha256'] == built['calendarCssSha256']
    print(json.dumps({'original': base, 'comparedEdition': built['edition'],
                      'comparedDeckSha256': built['deckSha256'], 'all24RouteBodiesIdentical': True,
                      'calendarStylesheetIdentical': True}, indent=2))
