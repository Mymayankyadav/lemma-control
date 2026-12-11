"""Verify every archived checksum, local document link and the source rebuild."""
import argparse,hashlib,json,posixpath,re,subprocess,sys,tempfile,zipfile
from pathlib import Path

def digest(data):return hashlib.sha256(data).hexdigest()
def verify(archive,html,out):
    prefix='Lemma-V9.4/'
    expected=digest(html.read_bytes());missing=[]
    with zipfile.ZipFile(archive) as z:
        bad=z.testzip()
        if bad:raise ValueError('CRC failed: '+bad)
        names=set(z.namelist());sums=z.read(prefix+'SHA256SUMS.txt').decode().splitlines()
        for line in sums:
            sha,name=line.split('  ',1)
            if digest(z.read(prefix+name))!=sha:raise ValueError('Checksum failed: '+name)
        if digest(z.read(prefix+html.name))!=expected:raise ValueError('Delivered HTML differs from archived HTML')
        links=0
        for name in sorted(names):
            if not name.endswith('.md') or '/source-' in name or '/v91/' in name or '/v92/' in name:continue
            text=z.read(name).decode()
            for link in re.findall(r'\]\(([^)]+)\)',text):
                if '://' in link or link.startswith('#') or link.startswith('mailto:'):continue
                link=link.split('#',1)[0];target=posixpath.normpath(posixpath.join(posixpath.dirname(name),link))
                links+=1
                if target not in names and not any(n.startswith(target.rstrip('/')+'/') for n in names):missing.append({'page':name,'link':link})
        if missing:raise ValueError('Broken archive document links: '+json.dumps(missing))
        with tempfile.TemporaryDirectory(prefix='v94-rebuild-',dir=archive.parent) as temp:
            temp=Path(temp)
            for name in names:
                relative=name.removeprefix(prefix)
                if relative.startswith('source-v9.4/') and ('/qa/' not in relative):
                    target=temp/relative;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(z.read(name))
            rebuilt=temp/'rebuilt.html'
            result=subprocess.run([sys.executable,str(temp/'source-v9.4/build.py'),'--output',str(rebuilt)],capture_output=True,text=True)
            if result.returncode:raise ValueError('Rebuild failed: '+result.stderr)
            rebuilt_hash=digest(rebuilt.read_bytes())
            if rebuilt_hash!=expected:raise ValueError('Rebuilt HTML differs')
    result={'edition':'9.4','html':{'file':html.name,'bytes':html.stat().st_size,'sha256':expected},'zip':{'file':archive.name,'bytes':archive.stat().st_size,'sha256':digest(archive.read_bytes())},'archiveMembers':len(names),'verifiedMemberChecksums':len(sums),'localMarkdownLinksChecked':links,'archiveCrcPassed':True,'archivedHtmlIdentical':True,'rebuiltFromArchivedSourceSha256':rebuilt_hash,'rebuildIdentical':True,'failures':[]}
    out.write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result,indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('zip',type=Path);p.add_argument('html',type=Path);p.add_argument('out',type=Path);a=p.parse_args();verify(a.zip,a.html,a.out)
