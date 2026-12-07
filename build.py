#!/usr/bin/env python3
"""Join src/page.html and src/*.js (in file-name order) into site/index.html, the single page that is served and published."""
import glob, os, subprocess, sys, tempfile
root = os.path.dirname(os.path.abspath(__file__))
parts = sorted(glob.glob(os.path.join(root, 'src', '*.js')))
js = '\n'.join(open(p, encoding='utf-8').read().rstrip('\n') for p in parts)
with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
    t.write(js)
ok = subprocess.run(['node', '--check', t.name], capture_output=True, text=True)
os.unlink(t.name)
if ok.returncode:
    sys.exit('syntax error, site/index.html not written:\n' + ok.stderr)
page = open(os.path.join(root, 'src', 'page.html'), encoding='utf-8').read()
assert page.count('/*APP*/') == 1
open(os.path.join(root, 'site', 'index.html'), 'w', encoding='utf-8').write(page.replace('/*APP*/', js))
print(f'site/index.html: {len(parts)} files, {js.count(chr(10)) + 1} lines of script')
