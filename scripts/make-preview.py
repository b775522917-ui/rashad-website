"""Turn the static export in out/ into a self-contained preview folder that works under any base URL.
Usage: NEXT_PUBLIC_PREVIEW=1 PREVIEW=1 npx next build && python3 scripts/make-preview.py out preview"""
import os, re, shutil, sys
src, dst = sys.argv[1], sys.argv[2]
shutil.rmtree(dst, ignore_errors=True); shutil.copytree(src, dst)
os.rename(os.path.join(dst, '_next'), os.path.join(dst, 'assets'))
for d in ('_not-found', '404'): shutil.rmtree(os.path.join(dst, d), ignore_errors=True)
for root, _, files in os.walk(dst):
    for f in files:
        p = os.path.join(root, f)
        if f.endswith('.txt'): os.remove(p); continue
        if not f.endswith(('.html', '.js', '.css')): continue
        s = open(p, encoding='utf-8').read()
        s = s.replace('./_next/', './assets/').replace('/_next/', '/assets/')
        if f.endswith('.html'):
            depth = os.path.relpath(root, dst).count(os.sep) + (0 if os.path.relpath(root, dst) == '.' else 1)
            base = '../' * depth or './'
            s = re.sub(r'<head>', f'<head><base href="{base}">', s, count=1)
        open(p, 'w', encoding='utf-8').write(s)
print('ok')
