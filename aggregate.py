"""Regenerate public category totals from the supplied ZIP without extracting files."""
from collections import defaultdict
from decimal import Decimal
from io import BytesIO
import json
from pathlib import Path
import sys
from zipfile import ZipFile
from openpyxl import load_workbook

with ZipFile(sys.argv[1]) as archive:
    path, = [n for n in archive.namelist() if n.endswith('/Grocery Data.xlsx')]
    sheet = load_workbook(BytesIO(archive.read(path)), read_only=True, data_only=True).active
rows = iter(sheet.values)
headers = next(rows)
groups = defaultdict(lambda: [0, Decimal(0), 0])
for row in rows:
    record = dict(zip(headers, row))
    key = tuple(record[k] for k in ('Outlet Location Type', 'Outlet Identifier', 'Item Type'))
    group = groups[key]
    group[0] += 1
    group[1] += Decimal(str(record['Sales']))
    group[2] += record['Rating']

data = [dict(tier=t, outlet=o, category=c, count=n, sales=float(s), ratings=r)
        for (t, o, c), (n, s, r) in sorted(groups.items())]
print(len(data), sum(g[0] for g in groups.values()), sum(g[1] for g in groups.values()), sum(g[2] for g in groups.values()))
for tier in sorted({g['tier'] for g in data}):
    subset = [g for g in data if g['tier'] == tier]
    print(tier, len({g['outlet'] for g in subset}), sum(g['sales'] for g in subset))
Path('assets/totals.json').write_text(json.dumps(data, indent=2), encoding='utf8')
