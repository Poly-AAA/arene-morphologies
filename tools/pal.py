# Planches en palette exacte (le pixel art a moins de 256 couleurs par planche) : 5 fois plus légères, sans perte
import sys, glob, os, numpy as np
from PIL import Image
files = sys.argv[1:] or glob.glob('/home/claude/arene-morphologies/sprites2d/L/*/*/*.png')
bad = []
for f in files:
    try:
        im = Image.open(f); im.load()
    except Exception:
        bad.append(f); continue
    if im.mode == 'P': continue
    a = np.asarray(im.convert('RGBA')); flat = a.reshape(-1, 4)
    v = flat.view(np.uint32).ravel(); u, inv = np.unique(v, return_inverse=True)
    if len(u) > 256: continue
    pal = u.view(np.uint8).reshape(-1, 4)
    p = Image.fromarray(inv.reshape(a.shape[:2]).astype(np.uint8), 'P')
    p.putpalette(pal[:, :3].ravel().tolist())
    p.info['transparency'] = bytes(pal[:, 3].tolist())
    tmp = f + '.tmp'
    p.save(tmp, format='PNG', compress_level=9, transparency=bytes(pal[:, 3].tolist()))
    os.replace(tmp, f)
print('BAD', ' '.join(bad))
