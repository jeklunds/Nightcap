"""Präglar höjdkartorna från rita.js till mässingsmedaljonger i img/.
Kör: node tools/medaljonger/rita.js && python3 tools/medaljonger/pressa.py [namn ...]
Kräver numpy, scipy och pillow. Ljuset och färgskalan är uppmätta på de tolv första medaljongerna (cat-geo med flera)."""
import glob, os, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image
from scipy import ndimage as nd
HAR = os.path.dirname(os.path.abspath(__file__)); UT = os.path.join(HAR, '../../img')
STOR = 288   # runda-medaljonger (typ-*) visas stora
LITEN = 128  # allt annat
# Färg efter ljushet, medelvärden ur de äldre medaljongerna
LJUS = np.array([0, 22, 37, 52, 67, 82, 97, 112, 127, 142, 157, 172, 187, 202, 217, 232, 247])
FARG = np.array([[26, 7, 0], [40, 18, 1], [56, 33, 10], [71, 49, 26], [86, 64, 39], [104, 79, 48], [122, 93, 56], [138, 108, 66], [153, 123, 78], [168, 138, 90], [181, 153, 106],
                 [195, 169, 124], [209, 185, 142], [222, 200, 160], [236, 215, 177], [249, 231, 194], [255, 245, 212]], float)

# Ljushetens fördelning på samma medaljonger (17 kvantiler): ger nya motiv samma kontrast
FORD = np.array([7, 42, 62, 72, 80, 87, 94, 100, 105, 111, 117, 123, 130, 138, 149, 169, 249], float)

def brus(n, s, fro):
    q = nd.gaussian_filter(np.random.default_rng(fro).normal(size=(n, n)), s); return q / q.std()

def repor(n, k, fro):
    """Fina borststråk i några riktningar, som på handpolerad mässing."""
    ut = np.zeros((n, n))
    for i, v in enumerate((-38, 24, 71)):
        m = int(n * 1.5); q = nd.gaussian_filter(np.random.default_rng(fro + i).normal(size=(m, m)), (k * .42, k * 7))
        q = nd.rotate(q, v, reshape=False, order=1); a = (m - n) // 2; q = q[a:a + n, a:a + n]; ut += q / q.std() * (1, .7, .4)[i]
    return ut / ut.std()

def medalj(namn, px):
    n = px * (5 if px < 200 else 3); k = n / 128   # k = bildpunkter per punkt i en medalj på 128
    fro = sum(map(ord, namn))
    y, x = np.mgrid[0:n, 0:n]; c = (n - 1) / 2; X, Y = (x - c) / (n / 2), (y - c) / (n / 2); r = np.hypot(X, Y)
    # Motivet: 100 enheter = fältets diameter
    m = Image.open(os.path.join(HAR, 'arbete', namn + '.png')).convert('L'); f = round(n * .87); m = m.resize((f, f), Image.LANCZOS)
    h0 = np.zeros((n, n)); o = (n - f) // 2; h0[o:o + f, o:o + f] = np.asarray(m, float) / 255; h0 *= r < .82
    d = nd.distance_transform_edt(h0 > .3); puff = np.sqrt(1 - (1 - np.clip(d / (10 * k), 0, 1)) ** 2)      # mjukt kullriga ytor, som prägling
    motiv = (.8 * nd.gaussian_filter(h0, .3 * k) + .2 * nd.gaussian_filter(h0, 1.1 * k)) * (.6 + .4 * nd.gaussian_filter(puff, .8 * k))
    # Kanten: en rundad ring med en vass innerkant, sedan en mörk ränna mot fältet
    t = np.clip(1 - np.abs(r - .934) / .054, 0, 1); ring = np.sqrt(1 - (1 - t) ** 2) * 1.05
    h = motiv + nd.gaussian_filter(ring, .35 * k) + .06 * np.exp(-((r - .897) / .008) ** 2) + .05 * np.clip(1 - (r / .82) ** 2, 0, 1)
    gy, gx = np.gradient(nd.gaussian_filter(h, .3 * k)); s = 1.5 * k; nx, ny = -gx * s, -gy * s; nz = 1 / np.sqrt(1 + nx ** 2 + ny ** 2); nx *= nz; ny *= nz
    # Ljuset kommer uppifrån vänster, med en svag varm återglans nerifrån höger
    lj = -nx * .68 - ny * .73
    l = 98 + 165 * np.clip(lj, 0, 1) - 58 * np.clip(-lj, 0, 1) + 60 * np.clip(-lj - .45, 0, 1)
    fin = nd.gaussian_filter(h, .28 * k) - nd.gaussian_filter(h, 1.15 * k)         # nötta kanter blir ljusa, hörn i botten mörka
    l += 260 * np.clip(fin, 0, .3) * (1 + .9 * lj) - 300 * np.clip(-fin, 0, .3)
    upp = np.maximum(motiv, ring); ao = np.clip(nd.gaussian_filter(upp, 3.4 * k) - upp, 0, 1); l -= 70 * ao + 30 * np.exp(-((r - .862) / .022) ** 2)   # patina intill det upphöjda
    skugga = np.clip(nd.gaussian_filter(nd.shift(h0, (1.5 * k, 1.4 * k), order=1), .9 * k) - h0, 0, 1); l -= 46 * skugga
    mj = nd.gaussian_filter(h0, 1.2 * k)
    l += 20 * np.clip(motiv, 0, 1) + (7 * brus(n, 14 * k, fro) + (4 - 2 * mj) * repor(n, k, fro + 1) + 2 * brus(n, .5 * k, fro + 5)) * np.clip(1.1 - ao, .4, 1)
    inne = r < .953; kv = np.quantile(l[inne], np.linspace(0, 1, 17)); l = .25 * l + .75 * np.interp(l, kv, FORD)
    rgb = np.dstack([np.interp(l, LJUS, FARG[:, i]) for i in range(3)])
    varm = np.clip((X * .62 + Y * .72 - .42) * 1.1, 0, .5)[..., None]; rgb = rgb * (1 - varm * np.array([-.05, .06, .16]))   # en gnutta bärnsten i nederkanten
    a = np.clip((.985 - r) * n / 2 / 1.2 + .5, 0, 1) * 255
    im = Image.fromarray(np.dstack([rgb, a]).clip(0, 255).astype('uint8')).resize((px, px), Image.LANCZOS)
    ut = os.path.join(UT, namn + '.webp'); im.save(ut, quality=84, method=6, alpha_quality=90); return im, os.path.getsize(ut)

def jobb(q): return q, round(medalj(q, STOR if q.startswith('typ-') else LITEN)[1] / 1000, 1)

if __name__ == '__main__':
    namn = sys.argv[1:] or sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(HAR, 'arbete', '*.png')))
    with Pool(min(4, os.cpu_count() or 1)) as pool: print(*(f'{q} {kb} kB' for q, kb in pool.imap(jobb, namn)), sep=', ')
