"""Verify V9.4 preserves source identities, payloads and embedded media."""
import argparse,json,hashlib
from pathlib import Path
from extract_deck import Deck,digest,write_json

def run(old_path,new_path,out):
    old,new=Deck(old_path),Deck(new_path)
    old_frames={f['id']:f for f in old.frames};new_frames={f['id']:f for f in new.frames}
    assert old_frames.keys()==new_frames.keys(),'Frame identities changed'
    sources=[]
    for key,frame in new_frames.items():
        a,b=old.source(old_frames[key]),new.source(frame)
        assert a==b,'Original screen fragment changed: '+key
        assert [old_frames[key][v] for v in ['width','height','device','screen']]==[frame[v] for v in ['width','height','device','screen']]
        sources.append({'id':key,'sha256':digest(b.encode())})
    changes=[];preserved=[]
    for key,asset in old.assets.items():
        assert key in new.assets,'Lost payload '+key
        same=asset.data==new.assets[key].data
        (preserved if same else changes).append(key)
    assert set(changes)=={'manifest','v93-shell-css','v93-forms-css'},'Unexpected inherited payload changes: '+str(changes)
    added=sorted(set(new.assets)-set(old.assets))
    assert added==sorted('v94-'+n+'-css' for n in ['shell','input-restoration','calendar','layout-fixes'])
    a=old.manifest['sources'];b=new.manifest['sources'];assert a==b
    # Fonts, narration and illustration payloads stay byte-identical. Runtime
    # patches and generated SVG/control content are checked by the build manifest.
    result={'deckSha256':new.sha256,'baseDeckSha256':old.sha256,'framesPreserved':len(sources),
      'inheritedPayloadsPreserved':len(preserved),'changedPayloads':changes,'addedPayloads':added,
      'fontsUnchanged':old.assets['fonts'].data==new.assets['fonts'].data,
      'manifestSourcesUnchanged':True,'sources':sources,'failures':[],
      'method':'Decoded embedded payload comparison and complete expanded source-fragment equality. Runtime refinements are separate, explicit modules.'}
    write_json(out,result)
    print(json.dumps({k:v for k,v in result.items() if k!='sources'},indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('old',type=Path);p.add_argument('new',type=Path);p.add_argument('out',type=Path);a=p.parse_args();run(a.old,a.new,a.out)
