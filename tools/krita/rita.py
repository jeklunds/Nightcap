"""Kritsymbolen i hörnet på varje sida: ojämna kritstreck som fastnar i träets ådring.
Kör: python3 tools/krita/rita.py  ->  img/krita-*.webp, krita.js (banorna som ritar upp dem) och arbete/titta.png
Ny symbol: lägg till den i SYMBOLER, skriv krita('namn') i skärmens topprad i app.js och lägg bilden i listan i sw.js.
Rita enkelt: symbolen visas 46 px stor, och där blir små detaljer bara kladd. Kräver numpy, scipy och pillow."""
import json, math, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt
H = os.path.dirname(os.path.abspath(__file__)); ROT = H + '/../../'
RUTA, SKALA, UT = 100, 6, 192   # ritrutans mått, bildpunkter per ruta när kritan räknas ut, färdig bild
PX = RUTA * SKALA

def mjuk(*P, n=14):
    """Mjuk kurva genom punkterna."""
    P = np.array(P, float); g = lambda i: P[min(max(i, 0), len(P) - 1)]; r = []
    for i in range(len(P) - 1):
        a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
        r += [.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3) for t in np.linspace(0, 1, n, endpoint=False)]
    return np.array(r + [P[-1]])
def rak(*P, n=16):
    P = np.array(P, float)
    return np.array([a + (b - a) * t for a, b in zip(P[:-1], P[1:]) for t in np.linspace(0, 1, n, endpoint=False)] + [P[-1]])
def oval(cx, cy, rx, ry, fran, varv, lut=0, n=80):
    """Ett varv för hand: slutet möter inte riktigt början."""
    t = np.radians(np.linspace(fran, fran + varv, n)); k = 1 + .03 * np.linspace(-.5, .5, n); q = math.radians(lut)
    x, y = rx * k * np.cos(t), ry * k * np.sin(t)
    return np.stack([cx + x * math.cos(q) - y * math.sin(q), cy + x * math.sin(q) + y * math.cos(q)], 1)
def kuggar(cx, cy, R, r, z=8):
    P = [(cx + rad * math.cos(a + o), cy + rad * math.sin(a + o)) for a in (2 * math.pi * i / z - math.pi / 2 + .06 for i in range(z)) for o, rad in ((-.27, r), (-.17, R), (.17, R), (.27, r))]
    return rak(*P, (P[0][0] + 1, P[0][1] - 1.5), n=7)

# Strecken i den ordning de ritas: (bana, bredd)
B = 5.8
SYMBOLER = {
    'glob': [(oval(50, 50, 38, 38, -70, 376), B), (oval(50, 50, 16, 38, -95, 366, 14), B), (mjuk((13.5, 43), (30, 51.5), (50, 55), (70, 54.5), (87.5, 50)), B)],
    'stapel': [(rak((26, 77), (25.5, 59)), 13), (rak((50, 77), (50.5, 40)), 14.5), (rak((74, 77), (74.5, 18)), 13), (mjuk((9, 88), (35, 87), (62, 88.5), (91, 87)), B)],
    'bok': [(mjuk((50, 29), (40, 21.5), (27, 19), (11, 22)), B), (rak((11, 22), (12, 75)), B), (mjuk((12, 75), (27, 72), (40, 74.5), (50, 82)), B),
            (mjuk((50, 82), (60, 74), (73, 71.5), (89, 74)), B), (rak((89, 74), (89, 21)), B), (mjuk((89, 21), (73, 18.5), (60, 21), (50, 29)), B),
            (rak((50, 29), (50.5, 81)), B), (mjuk((22, 45), (30, 44), (40, 48)), B), (mjuk((60, 48), (70, 44), (79, 44.5)), B)],
    'kugge': [(kuggar(50, 50, 40, 29.5), B), (oval(50, 50, 12.5, 12.5, -60, 378), B)],
    'penna': [(rak((16, 85), (21, 64), (72, 13), (88, 28), (37, 79), (16, 85)), B), (rak((21, 64), (37, 79)), B), (rak((62, 23), (78, 38)), B)],
    'mane': [(mjuk((63, 13), (42, 16), (24, 32), (20, 53), (29, 74), (48, 86), (68, 83), (82, 70)), B), (mjuk((82, 70), (66, 69), (52, 58), (46, 42), (51, 25), (64, 13)), B),
             (rak((77, 24), (77.5, 40), n=9), B), (rak((69, 32.5), (85.5, 31.5), n=9), B)],
    'klocka': [(oval(50, 57, 31, 31, -80, 376), B), (rak((41, 12), (59, 11.5)), B), (rak((50, 12), (50, 25)), B), (rak((76, 24), (82, 30), n=8), B), (rak((50, 57), (63, 43)), B)],
}

def darr(n, rng, s):
    """Långsamt brus: handen som darrar och trycket som växlar."""
    return np.clip(gaussian_filter(rng.standard_normal(n + 80), s)[40:n + 40] * math.sqrt(2 * math.sqrt(math.pi) * s), -1.6, 1.6)
def langs(p): return np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]

def rita(namn, streck):
    rng = np.random.default_rng(3 + sum(map(ord, namn))); A = np.zeros((PX, PX)); banor = []
    korn = lambda s: (lambda x: x / x.std())(gaussian_filter(rng.standard_normal((PX, PX)), s))
    fint, adring, kant = korn((3.4, 2.2)), korn((26, 3.0)), korn(4.2)   # ådringen går på höjden, som i bordet
    for p, bredd in streck:
        d = langs(p); n = max(12, int(d[-1] * 2)); t = np.linspace(0, d[-1], n)
        q = np.stack([np.interp(t, d, p[:, 0]), np.interp(t, d, p[:, 1])], 1) + .75 * np.stack([darr(n, rng, 9), darr(n, rng, 9)], 1)
        tryck = (1 + (.12 if bredd < 9 else .06) * darr(n, rng, 12)) * (.80 + .20 * np.clip(np.minimum(t, d[-1] - t) / 4, 0, 1))
        # Avståndet till strecket i varje bildpunkt, och trycket där det är närmast
        utan, nr = np.ones((PX, PX), bool), np.zeros((PX, PX), int); k = np.linspace(0, n - 1, n * 5)
        xi, yi = [np.clip((np.interp(k, range(n), q[:, i]) * SKALA).astype(int), 0, PX - 1) for i in (0, 1)]
        utan[yi, xi] = False; nr[yi, xi] = k.astype(int)
        D, (iy, ix) = distance_transform_edt(utan, return_indices=True); T = tryck[nr[iy, ix]]; halv = bredd * SKALA / 2 * T
        mitt = np.clip(1 - D / halv, 0, 1)
        A = np.maximum(A, np.clip((halv - D + kant * 2.9) / 4, 0, 1) * np.clip((.80 + 1.1 * mitt + 1.8 * (T - 1) + .50 * fint + .52 * adring) / 1.05, 0, 1) * (.80 + .20 * mitt))
        s = np.vstack([q[:-1:4], q[-1:]])
        banor.append(['M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in s), round(float(langs(q)[-1])), round(bredd * 1.75)])
    im = np.zeros((UT, UT, 4), 'uint8'); im[..., :3] = (240, 235, 224)   # --chalk
    im[..., 3] = np.asarray(Image.fromarray((A.clip(0, 1) * 255).astype('uint8')).resize((UT, UT), Image.LANCZOS))
    return Image.fromarray(im), banor

if __name__ == '__main__':
    os.makedirs(H + '/arbete', exist_ok=True); ut = {}; titta = Image.new('RGB', (200 * len(SYMBOLER), 200), (28, 14, 8))
    for i, (namn, streck) in enumerate(SYMBOLER.items()):
        im, ut[namn] = rita(namn, streck); f = f'{ROT}img/krita-{namn}.webp'; im.save(f, quality=60, alpha_quality=70, method=6)
        titta.paste(im.resize((130, 130)), (200 * i + 4, 30), im.resize((130, 130))); titta.paste(im.resize((46, 46)), (200 * i + 144, 72), im.resize((46, 46))); print(namn, os.path.getsize(f), 'byte')
    titta.save(H + '/arbete/titta.png')
    with open(ROT + 'krita.js', 'w', encoding='utf8') as f:
        f.write('// Skapas av tools/krita/rita.py. Ändra inte för hand.\n// Kritsymbolernas streck i den ordning de ritas: [bana, längd, bredd]\nself.NC_KRITA=' + json.dumps(ut, separators=(',', ':')) + ';\n')
