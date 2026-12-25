"""Rummens lampor, lister, småsaker och ytor.
Kör: node tools/rum/rita.js && python3 tools/rum/pressa.py  ->  img/rum-*.webp och arbete/titta.png
Sakerna får emalj och en tråd av mässing, precis som ländernas figurer. Filten och skinnet räknas fram här. Kräver numpy, scipy och pillow."""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/arbete/'; UT = H + '/../../img/'
sys.path.append(H + '/../landstema'); sys.argv = sys.argv[:1] + ['rum']
from press import emalj, massing, over, brus

def spara(p, namn, w, q):
    """p: förmultiplicerad färg 0-1 med alfa. Krymps till bredden w."""
    h = round(p.shape[0] * w / p.shape[1]); p = np.dstack([np.asarray(Image.fromarray(p[..., i].astype('float32')).resize((w, h), Image.LANCZOS)) for i in range(4)]).clip(0, 1)
    al = p[..., 3:]; p[..., :3] = np.where(al > .004, p[..., :3] / np.maximum(al, .004), 0)
    f = f'{UT}rum-{namn}.webp'; im = Image.fromarray((p.clip(0, 1) * 255 + .5).astype('uint8'))
    (im.convert('RGB') if al.min() > .99 else im).save(f, quality=q, method=6, alpha_quality=88); return os.path.getsize(f)

def saken(namn, w, trad=0, q=82, hel=False):
    """trad: mässingstrådens bredd i ritmått, 0 = ingen. hel: ett varv som upprepas, beskärs inte."""
    im = Image.open(A + namn + '.png').convert('RGBA'); a = np.asarray(im).astype('float32') / 255; a = a.copy(); a[..., :3] *= a[..., 3:]
    s = im.width / (132 if hel else 300)
    if hel: return spara(emalj(a, 1.4 * s), namn, w, q)
    yx = np.argwhere(a[..., 3] > .02); m = int((trad * 1.5 + 1) * s); (y0, x0), (y1, x1) = yx.min(0), yx.max(0) + 1
    a = np.pad(a, ((m, m), (m, m), (0, 0)))[y0:y1 + 2 * m, x0:x1 + 2 * m]; k = max(trad, 1.6) * s; b = emalj(a, k)
    if trad:
        d = nd.distance_transform_edt(a[..., 3] < .5); b = over(massing(np.clip(k * 1.25 - d, 0, 1), k), b)
        inn = nd.gaussian_filter((d > 0).astype('float32'), k * .8) * (d <= 0); b[..., :3] *= (1 - .55 * inn)[..., None]
    if namn.startswith('lampa'): b = b[m:]   # röret och kedjorna fortsätter uppåt i appen
    return spara(b, namn, w, q)

def filt(n=720):
    """Biljardduken: tätt ylle, luggen ligger åt ett håll, lite slitet i drag efter kulor och händer."""
    r = np.random.default_rng(4).normal(size=(n, n)); g = lambda s: (lambda q: q / q.std())(nd.gaussian_filter(r, s, mode='wrap'))
    v = 1 + .085 * g((.55, 1.5)) + .05 * g((1.6, .55)) + .03 * brus(n, n, 14, 5) + .06 * brus(n, n, 70, 6)
    c = np.array([22, 58, 42]) / 255 * v[..., None]; f = UT + 'rum-filt.webp'
    Image.fromarray((c.clip(0, 1) * 255).astype('uint8')).save(f, quality=46, method=6); return os.path.getsize(f)

def skinn():
    """Skinnet är texturen som redan fanns, varmare och mjukare så att texten på det går att läsa."""
    a = np.asarray(Image.open(UT + 'tex-leather.webp').convert('RGB').resize((448, 448), Image.LANCZOS)).astype('float32') / 255
    l = a.mean(2); l = l - nd.gaussian_filter(l, 60) * .75; l = (l - l.mean()) / l.std(); f = UT + 'rum-skinn.webp'
    c = np.array([70, 33, 19]) / 255 * (1 + .20 * l[..., None])
    Image.fromarray((c.clip(0, 1) * 255).astype('uint8')).save(f, quality=50, method=6); return os.path.getsize(f)

if __name__ == '__main__':
    kb = {n: saken(n, *v) for n, v in {'lampa-bar': (500,), 'lampa-biljard': (500,), 'list-bar': (264, 0, 80, True), 'list-biljard': (264, 0, 80, True),
        'glas': (190, 1.8), 'kula': (120, 2.6), 'kulor': (300, 1.8), 'tavla': (300, 1.8), 'pil': (120, 0, 86), 'klocka': (300, 1.6)}.items()}
    kb['filt'] = filt(); kb['skinn'] = skinn()
    print(*(f'{n} {b / 1000:.1f}' for n, b in kb.items()), 'summa %.0f kB' % (sum(kb.values()) / 1000), sep=', ')
    o = Image.new('RGB', (1500, 1100), '#1c0c06'); x = y = 10; hh = 0
    for n in kb:
        i = Image.open(f'{UT}rum-{n}.webp').convert('RGBA')
        if x + i.width > 1490: x = 10; y += hh + 10; hh = 0
        o.paste(i, (x, y), i); x += i.width + 14; hh = max(hh, i.height)
    o.save(A + 'titta.png')
