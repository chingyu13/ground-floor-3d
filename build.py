#!/usr/bin/env python3
"""Join src/page.html and src/*.js (in file-name order) into site/index.html, the single page that is served and published."""
import base64, glob, json, os, subprocess, sys, tempfile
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

# 一樓平面圖.html: the same page with house.json and the photos inside it, so a double-click opens it (no server needed)
embed = {'house.json': 'data:application/json;base64,' + base64.b64encode(open(os.path.join(root, 'site', 'house.json'), 'rb').read()).decode()}
for f in sorted(glob.glob(os.path.join(root, 'site', 'tex', '*.jpg'))):
    embed['tex/' + os.path.basename(f)] = 'data:image/jpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
shim = 'const EMBED = ' + json.dumps(embed) + ";\nconst netFetch = window.fetch;\nwindow.fetch = u => netFetch(EMBED[String(u).split('?')[0]] || u);\n"
open(os.path.join(root, '一樓平面圖.html'), 'w', encoding='utf-8').write(page.replace('/*APP*/', shim + js))
print('一樓平面圖.html: standalone copy')
