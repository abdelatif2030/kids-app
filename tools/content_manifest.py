"""R0 baseline: sha256 + size of every bundled content file (assets/**, lessons lists). No behaviour change.
Usage: python tools/content_manifest.py  -> docs/CONTENT_MANIFEST.json (+ summary printed)."""
import hashlib, json, os, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
files = {}
total = 0
for d, _, names in os.walk('assets'):
    for n in names:
        p = os.path.join(d, n).replace(os.sep, '/')
        h = hashlib.sha256()
        with open(p, 'rb') as f:
            for c in iter(lambda: f.read(1 << 20), b''):
                h.update(c)
        sz = os.path.getsize(p)
        total += sz
        files[p] = {'sha256': h.hexdigest(), 'bytes': sz}
by_top = {}
for p, v in files.items():
    k = '/'.join(p.split('/')[:3])
    by_top[k] = by_top.get(k, 0) + v['bytes']
commit = subprocess.run(['git', 'rev-parse', 'HEAD'], capture_output=True, text=True).stdout.strip()
out = {'commit': commit, 'files': len(files), 'totalBytes': total,
       'bytesByFolder': dict(sorted(by_top.items(), key=lambda x: -x[1])[:25]), 'items': dict(sorted(files.items()))}
os.makedirs('docs', exist_ok=True)
with open('docs/CONTENT_MANIFEST.json', 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, indent=0)
print(len(files), 'files', round(total / 1048576, 1), 'MB', commit[:9])
