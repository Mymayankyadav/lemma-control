"""Package the V9.3 declarations and the exact prior Pad DOMs used in comparisons."""
import argparse
import hashlib
import json
import zipfile
from pathlib import Path


def main():
    parser = argparse.ArgumentParser()
    for arg in ('frames', 'rows', 'output'):
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    index = json.loads((args.frames/'frame-index.json').read_text())
    raw = args.rows.read_bytes()
    ids = {(f['id'], m) for f in index['frames'] for m in ('day', 'night')}
    rows = [json.loads(line) for line in raw.splitlines()]
    assert len(rows) == len(ids) and {(r['id'],r['mode']) for r in rows} == ids
    entries = {'rows.ndjson':raw}
    for row in rows:
        if row['family'] in ('pad', 'pad-library'):
            name = row['mode']+'/'+row['id']+'.html'
            entries[name] = (args.frames/name).read_bytes()
    manifest = {'sourceReleaseSHA256':index['deckSha256'], 'states':len(rows),
                'measurement':'V9.3 declaration rows and unmodified prior Pad anchor fixtures.',
                'SHA256':{p:hashlib.sha256(b).hexdigest() for p,b in entries.items()}}
    entries['reference.json'] = (json.dumps(manifest, indent=2)+'\n').encode()
    with zipfile.ZipFile(args.output, 'w') as archive:
        for name,data in sorted(entries.items()):
            info = zipfile.ZipInfo(name, (2026, 12, 10, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, data, compresslevel=9)
    print(len(rows), 'states;', len(entries)-2, 'original Pad DOM fixtures;', args.output.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
