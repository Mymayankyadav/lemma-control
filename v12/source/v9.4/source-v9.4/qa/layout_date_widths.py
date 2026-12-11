"""Measure responsive header slack against the longest actual en-GB dates.

The app's Intl.DateTimeFormat supplies date strings. All possible weekday/day
and abbreviated-month combinations occur within this civil-calendar cycle.
"""
import argparse
import base64
import io
import json
import re
import subprocess
from pathlib import Path
from PIL import ImageFont


def main():
    cli=argparse.ArgumentParser()
    cli.add_argument('frames',type=Path)
    cli.add_argument('shaped_headers',type=Path)
    cli.add_argument('output',type=Path)
    args=cli.parse_args()
    dates=json.loads(subprocess.check_output(['node','-e',"""
const day=new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});
const month=new Intl.DateTimeFormat('en-GB',{month:'short',year:'numeric',timeZone:'UTC'});
const days=new Set(),months=new Set();
for(let year=2000;year<=2099;year++){
  for(let m=0;m<12;m++){
    months.add(month.format(new Date(Date.UTC(year,m,1))));
    if(year>=2028)continue;
    for(let d=1;d<=31;d++){
      const date=new Date(Date.UTC(year,m,d));
      if(date.getUTCMonth()===m)days.add(day.format(date));
    }
  }
}
console.log(JSON.stringify({day:[...days],month:[...months]}))
"""],text=True))
    style=(args.frames/'styles/fonts.css').read_text()
    data=re.search(r'font-family:"Lemma v7 Instrument Sans";[^}]+?base64,([^"]+)',style)[1]
    font=ImageFont.truetype(io.BytesIO(base64.b64decode(data)),112)
    font.set_variation_by_axes([600])
    max_labels={k:max(((font.getlength(n)/8,n) for n in vals)) for k,vals in dates.items()}
    rows=[]
    def find_picker(n):
        if n.get('form')=='text':return n
        for child in n.get('children',[]):
            found=find_picker(child)
            if found:return found
        return None
    for item in json.loads(args.shaped_headers.read_text()):
        if item['id'] not in ('calendar-phone','calendar-month-phone') or item['mode']!='day':continue
        typ='month' if item['family']=='calendar-month' else 'day'
        picker=next(n for n in item['parts'] if n['form']=='button.v7-cal-date-picker')
        current=find_picker(picker)
        assert current['font']==14 and current['weight']=='600' and 'Instrument Sans' in current['shapedFamily']
        longest,name=max_labels[typ]
        remaining=item['remaining']-(longest-current['advance'])
        rows.append({'id':item['id'],'viewport':item['viewport'],'rowWidth':item['rowWidth'],
                     'currentDate':current['text'],'currentSlack':item['remaining'],
                     'longestLabel':name,'longestTextAdvance':round(longest,2),
                     'longestSlack':round(remaining,2),'rowWrap':item['wrap']})
    export={'sourceSHA256':json.loads((args.frames/'frame-index.json').read_text())['deckSha256'],
            'dateFormats':'Intl.DateTimeFormat(en-GB), UTC, with the day and month options used in this release.',
            'calculation':'Shipment font at 14px, weight 600. Longest real date replaces the measured same-role caption. Visible siblings, pixels of padding, borders and gaps retain their effective declarations at each width.',
            'distinctEnglishLabels':{k:len(vals) for k,vals in dates.items()},'rows':rows}
    args.output.write_text(json.dumps(export,ensure_ascii=False,indent=1)+'\n')
    assert rows and min(r['longestSlack']for r in rows)>=0, 'A longest label fails the measured row'
    print('Minimum spare width:',min(r['longestSlack']for r in rows))


if __name__=='__main__':
    main()
