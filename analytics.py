"""Private Studio importer. Never write records into dist."""
from pathlib import Path
from zipfile import ZipFile
from decimal import Decimal
from datetime import date, datetime
import csv, io, json, re
from collections import Counter

FIELDS = ['Content','Video title','Video publish time','Duration','Views','Watch time (hours)','Subscribers','Thumbnail impressions','Thumbnail click-through rate (%)']
PUBLIC = {'Z1D6tPSXeGw':'JEE strategy','EIfCKQojC-0':'First semester','ujla3ecgerI':'Farewell 2025'}
def check(condition, message):
    if not condition:
        raise ValueError(message)

def number(s, col):
    if s == '':
        return None
    n = Decimal(s)
    check(n.is_finite() and (n>=0 or col==6), 'Invalid numeric field')
    if col == 8:
        check(n<=100, 'Invalid CTR')
    if col in (3,4,6,7):
        check(n==int(n),'Expected integer')
        return int(n)
    return n

def metrics(row):
    return [number(v,i) for i,v in enumerate(row[4:],4)]

def read_export(path):
    start, end = map(date.fromisoformat,re.findall(r'\d{4}-\d\d-\d\d',path.name))
    with ZipFile(path) as z:
        def read(name, schema):
            check(z.namelist().count(name)==1,'Missing or duplicate CSV')
            header,*rows=csv.reader(io.StringIO(z.read(name).decode('utf-8-sig')),strict=True)
            check(header==schema and all(len(row)==len(schema) for row in rows), 'Schema mismatch')
            return rows
        table=read('Table data.csv',FIELDS)
        days=read('Totals.csv',['Date','Views'])
        chart=read('Chart data.csv',['Date',*FIELDS[:5]])
    check(len(set(r[0] for r in table))==len(table),'Duplicate content')
    total,=[metrics(r) for r in table if r[0]=='Total']
    check(None not in total,'Incomplete aggregate')
    daily={}
    for d,v in days:
        dt=date.fromisoformat(d)
        check(start<=dt<=end and dt not in daily and v!='','Bad daily row')
        daily[dt]=number(v,4)
    check(min(daily)==start and len(daily)==(max(daily)-start).days+1,'Daily gaps')
    check(sum(daily.values())==total[0],'Daily reconciliation failed')
    videos={}
    for row in table:
        key,title,stamp,length=row[:4]
        if key=='Total':
            continue
        published=datetime.strptime(stamp,'%b %d, %Y').date()
        check(bool(key and title and length) and published<=end,'Missing or invalid dimensions')
        videos[key]=dict(name=PUBLIC.get(key),published=published.isoformat(),length=number(length,3),m=metrics(row))
    seen=set()
    coverage=Counter()
    for d,key,title,stamp,length,v in chart:
        dt=date.fromisoformat(d)
        check(dt in daily and (dt,key) not in seen and key in videos and v!='','Invalid chart row')
        check(datetime.strptime(stamp,'%b %d, %Y').date().isoformat()==videos[key]['published'] and number(length,3)==videos[key]['length'] and title,'Chart mismatch')
        seen.add((dt,key))
        coverage[key]+=number(v,4)
    check(all(coverage[k]==videos[k]['m'][0] for k in coverage),'Chart totals differ')
    records=list(videos.values())
    for i,r in enumerate(sorted(records,key=lambda x:x['published']),1):
        r['name']=r['name'] or f'Video {i:03}'
    cols=list(zip(*(v['m'] for v in records)))
    quality=dict(missing=[c.count(None) for c in cols],sums=[sum(x for x in c if x is not None) for c in cols[:4]],chartRows=len(chart),chartVideos=len(coverage),chartViews=sum(coverage.values()),days=len(days),rows=len(records),duplicates=0)
    return dict(start=str(start),end=str(end),last=str(max(daily)),total=total,days={str(k):daily[k] for k in sorted(daily)},quality=quality,records=records)

def process():
    exports=[read_export(p) for p in sorted(Path('client_assets').glob('Content *.zip'))]
    h,r=exports
    check(all(h['days'].get(k)==v for k,v in r['days'].items()),'Overlapping days differ')
    return exports

if __name__=='__main__':
    data=process()
    out=Path('qa')
    out.mkdir(exist_ok=True)
    (out/'snapshots.json').write_text(json.dumps(data,default=float),encoding='utf8')
    print('Validated both snapshots. Local review data written to qa/.')
