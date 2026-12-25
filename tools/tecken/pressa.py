"""Mässingstecken och målade saker som rör sig i spelet.
Kör: node tools/tecken/rita.js && python3 tools/tecken/pressa.py  ->  img/fx-*.webp och arbete/titta.png
Sakerna får emalj och en tråd av mässing, precis som ländernas figurer. Tecknen är redan mässing och får bara en sotad kant. Kräver numpy, scipy och pillow."""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/arbete/'; UT = H + '/../../img/'
sys.path.append(H + '/../landstema'); sys.argv = sys.argv[:1] + ['tecken']
from press import emalj, massing, over

def spara(rgb, a, namn, w, q=84):
    """rgb 0-255 utan förmultiplicerad alfa, a 0-1. Krymps till bredden w."""
    p = np.dstack([rgb * a[..., None], a * 255]); h = round(p.shape[0] * w / p.shape[1])
    p = np.dstack([np.asarray(Image.fromarray(p[..., i].astype('float32')).resize((w, h), Image.LANCZOS)) for i in range(4)]).clip(0, 255)
    al = p[..., 3:] / 255; p[..., :3] = np.where(al > .004, p[..., :3] / np.maximum(al, .004), 0)
    f = f'{UT}fx-{namn}.webp'; Image.fromarray(p.clip(0, 255).astype('uint8')).save(f, quality=q, method=6, alpha_quality=90); return os.path.getsize(f)

def saken(namn, w, trad=0, q=84, ruta=None):
    """trad: mässingstrådens bredd i ritmått, 0 = ingen. ruta: del av ritrutan, annars beskärs bilden runt teckningen."""
    im = Image.open(A + namn + '.png').convert('RGBA'); a = np.asarray(im).astype('float32') / 255; a = a.copy(); a[..., :3] *= a[..., 3:]
    s = im.width / 300; yx = np.argwhere(a[..., 3] > .02); m = int((trad * 1.5 + 2) * s); (y0, x0), (y1, x1) = yx.min(0), yx.max(0) + 1
    a = np.pad(a, ((m, m), (m, m), (0, 0))); y1 += 2 * m; x1 += 2 * m
    if ruta: x0, y0, x1, y1 = [int(v * s) + m for v in ruta]
    a = a[max(0, y0):y1, max(0, x0):x1]; k = max(trad, 1.6) * s; b = emalj(a, k)
    if trad:
        d = nd.distance_transform_edt(a[..., 3] < .5); b = over(massing(np.clip(k * 1.25 - d, 0, 1), k), b)
        inn = nd.gaussian_filter((d > 0).astype('float32'), k * .8) * (d <= 0); b[..., :3] *= (1 - .6 * inn)[..., None]
    al = b[..., 3]; return spara(b[..., :3] / np.maximum(al, .004)[..., None] * 255, al, namn, w, q)

if __name__ == '__main__':
    R = (76, 8, 280, 236)   # sejdeln och skummet ligger i samma ruta, så att de passar ihop
    kb = {n: saken(n, *v) for n, v in dict(stjarna=(72,), glimt=(56,), streck=(26,), ring=(224, 0, 72), under=(220,), underfel=(220,), mynt=(78,), spik=(24,),
        telefon=(132, 2.2), mossa=(150, 3.2), sejdel=(288, 2, 84, R), skum=(288, 1.6, 84, R), droppe=(28, 5)).items()}
    print(*(f'{n} {b / 1000:.1f}' for n, b in kb.items()), 'summa %.0f kB' % (sum(kb.values()) / 1000), sep=', ')
    o = Image.new('RGB', (1500, 760), '#1c0c06'); x = y = 10; hh = 0
    for n in kb:
        i = Image.open(f'{UT}fx-{n}.webp').convert('RGBA'); z = 1 if i.width > 200 else 2; i = i.resize((i.width * z, i.height * z), Image.LANCZOS)
        if x + i.width > 1490: x = 10; y += hh + 10; hh = 0
        o.paste(i, (x, y), i); x += i.width + 14; hh = max(hh, i.height)
    s, f = (Image.open(f'{UT}fx-{n}.webp').convert('RGBA') for n in ('sejdel', 'skum')); s.alpha_composite(f); o.paste(s, (1190, 430), s); o.save(A + 'titta.png')
