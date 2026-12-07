"""usage: cmp.py base new [--visible-only]  : compare two sig dirs"""
import json, sys, os, hashlib
a, b = sys.argv[1], sys.argv[2]
A, B = json.load(open(a + '/sig.json')), json.load(open(b + '/sig.json'))
bad = 0
for k in A['states']:
    if k not in B['states']:
        if not (k.startswith('v1') or k.startswith('v2')): print('missing state', k); bad += 1
        continue
    x, y = A['states'][k], B['states'][k]
    if isinstance(x, dict) and 'vis' in x: x, y = x['vis'], y['vis']
    if x != y:
        bad += 1
        if isinstance(x, dict):
            d = [n for n in set(x) | set(y) if x.get(n) != y.get(n)]
            print('DIFF', k, len(d), [(n, x.get(n), y.get(n)) for n in d[:4]])
        else: print('DIFF', k, x, y)
for f in sorted(os.listdir(a)):
    if f.endswith('.png') and os.path.exists(b + '/' + f):
        if hashlib.md5(open(a + '/' + f, 'rb').read()).hexdigest() != hashlib.md5(open(b + '/' + f, 'rb').read()).hexdigest(): print('png differs', f); bad += 1
print('errors', B.get('errors'), '| differences:', bad)
