"""Carry declaration results across a behavior-only release with byte-equality proof."""
import argparse
import hashlib
import json
from pathlib import Path
from layout_replay import bind


def digest(b):
    return hashlib.sha256(b).hexdigest()


def prove(old,new,files):
    d=hashlib.sha256()
    for name in files:
        former=(old/name).read_bytes(); updated=(new/name).read_bytes()
        if former!=updated:
            raise ValueError('Layout input changed: '+name)
        d.update(name.encode()+b'\0'+hashlib.sha256(updated).digest())
    return {'members':len(files),'orderedNamesAndMemberSHA256':d.hexdigest()}


def main():
    p=argparse.ArgumentParser()
    for k in ('old','current','standalone','qa'):p.add_argument(k,type=Path)
    a=p.parse_args()
    before=json.loads((a.old/'frame-index.json').read_text())
    after=json.loads((a.current/'frame-index.json').read_text())
    previous=before['deckSha256'];release=after['deckSha256']
    assert {k:v for k,v in before.items() if k!='deckSha256'}=={k:v for k,v in after.items() if k!='deckSha256'}
    assert release==digest(a.standalone.read_bytes())
    def files(root):
        return {n.relative_to(root).as_posix() for n in root.rglob('*') if n.is_file()}
    assert files(a.old)==files(a.current)
    reference=a.qa/'layout_summary.json'
    s=json.loads(reference.read_text())
    assert s['releaseSHA256'] in (previous,release)
    for name,h in s['fileSHA256'].items():assert digest((a.qa/name).read_bytes())==h, name
    corpus=[m+'/'+r['id']+'.html' for m in ('day','night') for r in after['frames']]
    frames=prove(a.old,a.current,corpus)
    styles=sorted(n for n in files(a.old) if n.startswith('styles/'))
    stylesheet=prove(a.old,a.current,styles)
    atlas=prove(a.old,a.current,['index.html'])
    assert set(corpus)|set(styles)|{'frame-index.json','index.html'}==files(a.current)
    assert frames['orderedNamesAndMemberSHA256']==s['snapshotCorpusSHA256']
    proof={'sourceReleaseSHA256':release,'measuredAgainstReleaseSHA256':previous,'sameFrameMetadata':True,
           'completeFrameCorpus':frames,'allStylesFontBinariesAndNotices':stylesheet,'atlas':atlas,
           'atlasSHA256':digest((a.current/'index.html').read_bytes()),
           'note':'The only change among exported inputs is the release checksum inside frame-index.json. Full declaration results and screenshot observations carry forward unchanged. Event and save checks are separate.'}
    proof_file=a.qa/'layout_release_equivalence.json'
    proof_file.write_text(json.dumps(proof,indent=2)+'\n')
    for name,key in [('layout_atlas.json','sourceReleaseSHA256'),('layout_extent_summary.json','sourceSHA256'),('layout_regressions.json','sourceSHA256'),('layout_date_widths.json','sourceSHA256')]:
        path=a.qa/name;j=json.loads(path.read_text());assert j[key] in (previous,release);j[key]=release
        path.write_text(json.dumps(j,ensure_ascii=False,indent=1)+'\n')
    s['releaseSHA256']=release
    s['frameIndexSHA256']=digest((a.current/'frame-index.json').read_bytes())
    s['fileSHA256'][proof_file.name]=digest(proof_file.read_bytes())
    reference.write_text(json.dumps(s,ensure_ascii=False,indent=2)+'\n')
    bind(a.qa)
    print(json.dumps(proof))


if __name__=='__main__':
    main()
