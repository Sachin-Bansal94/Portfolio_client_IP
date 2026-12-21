"""Fail closed on unexpected production artifacts or leaked Studio identifiers."""
from pathlib import Path
import json, csv, io, zipfile
from hashlib import sha256

policy=json.loads(Path('public-content.json').read_text(encoding='utf-8-sig'))
allowed=set(policy['pages'])|set('app.js style.css lab.css mark.svg assets/dashboard.png assets/irctc.png sans.woff2 sans-license.txt rail.webp robots.txt sitemap.xml share.jpg Indu-Patel-profile.pdf'.split())
allowed.update(f'{name}{suffix}.webp' for name in policy['photos'] for suffix in ('','-sm'))
root=Path('dist')
files={p.relative_to(root).as_posix():p.read_bytes() for p in root.rglob('*') if p.is_file()}
assert set(files)<=allowed, set(files)-allowed
assert allowed-{'sitemap.xml'}<=set(files)
assert not policy['analytics']
public=b' '.join(files.values())
for key in [b'private.js',b'snapshots.json',b'client_assets',b'portrait.webp',b'personal.webp',b'indu.webp',b'italic.woff2',b'Chart data.csv',b'const snapshots=']:
    assert key not in public
for p in Path('client_assets').glob('Content*.zip'):
    with zipfile.ZipFile(p) as z:
        rows=csv.DictReader(io.StringIO(z.read('Table data.csv').decode('utf-8-sig')))
        for r in rows:
            code=r['Content']
            if code=='Total':
                assert r['Watch time (hours)'].encode() not in public
            elif code not in ('Z1D6tPSXeGw','EIfCKQojC-0','ujla3ecgerI'):
                assert code.encode() not in public
for p in Path('client_assets').glob('*.jpeg'):
    assert sha256(p.read_bytes()).digest() not in {sha256(data).digest() for data in files.values()}
print('Checked',len(files),'public files')
