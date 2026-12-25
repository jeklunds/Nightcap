"""Granskar ett lands teckning innan någon får se den.
Kör efter press.py: python3 granska.py nz se  (utan namn: alla länder). Kräver numpy, scipy och pillow.
Skriver OK eller FEL per punkt, avslutar med felkod om något är FEL, och sparar ut/granskning.png:
alla länder i telefonens storlek och kanten i tre gånger storleken.
Den mäter om det syns. Om det liknar det som det ska föreställa måste man se själv, i bilden."""
import json,os,sys
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__));ALLA=sorted(f[:-3] for f in os.listdir(H+'/lander') if f.endswith('.js'));VALDA=sys.argv[1:] or ALLA
okand=[l for l in VALDA if l not in ALLA]
if okand:sys.exit(f'Okänt land: {", ".join(okand)}. Finns: {", ".join(ALLA)}')
# Gränserna är satta så att version 23 av NZ-kanten (13), JP-hörnen (28), SE-hörnen (29) och AU-kanten (29) underkänns
KONTUR,LUFTH,SKARV,FOT,MATTNAD,TEXT,KB=32,3,15,(232,236),46,7,150
def linjar(a):a=np.asarray(a,float)/255;return np.where(a>.04045,((a+.055)/1.055)**2.4,a/12.92)
def lab(a):
    x=linjar(a)@np.array([[.4124,.3576,.1805],[.2126,.7152,.0722],[.0193,.1192,.9505]]).T/np.array([.9505,1,1.089]);f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116)
    return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
hexa=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)])
ljus=lambda c:float(linjar(c)@np.array([.2126,.7152,.0722]))
def hornet(land,botten):
    """Kontrasten mellan hörnets motiv och kantens botten, i 30 pixlar, där den är svagast. Och luften runt motivet i ritmått."""
    m=np.asarray(Image.open(f'{H}/arbete/{land}/horn.png').convert('RGBA'));im=Image.new('RGBA',m.shape[1::-1],tuple(int(v) for v in botten)+(255,));im.alpha_composite(Image.fromarray(m));im=im.convert('RGB');bas=lab(botten[None])[0]
    m=nd.binary_opening(m[...,3]>40,iterations=3)
    if not m.any():sys.exit(f'{land}: hörnet är tomt')
    liten=im.resize((im.width//12,im.height//12),Image.BOX);d=np.linalg.norm(lab(liten)-bas,axis=2).repeat(12,0).repeat(12,1)
    hel=nd.binary_fill_holes(nd.binary_closing(np.pad(m,30),iterations=14))[30:-30,30:-30];k=m&(nd.distance_transform_edt(hel)<36)
    n=nd.uniform_filter(k*1.,96);svag=(nd.uniform_filter(np.where(k,d,0),96)/np.maximum(n,1e-3))[k&(n>.08)]
    y,x=np.where(m);return np.percentile(svag,5),min(x.min(),m.shape[1]-1-x.max(),y.min(),m.shape[0]-1-y.max())/12
def skarv(land):
    """Hur mycket färgen hoppar där ett varv av kanten möter nästa och där kanten möter hörnet. Den sämsta av de tolv skarvarna."""
    a=np.asarray(Image.open(f'{H}/ut/{land}/ram.webp').convert('RGB')).astype(float);n=len(a);return max(np.abs(q[:90,i]-q[:90,j]).mean() for q in(np.rot90(a,r) for r in range(4)) for i,j in((89,90),(n-91,n-90),(n-91,90)))
def granska(land):
    U=f'{H}/arbete/{land}/';fel=0
    def rad(ok,vad,varde,rad_=''):
        nonlocal fel;fel+=not ok;print(f'  {"OK " if ok else "FEL"} {vad}: {varde}'+('' if ok else f'. {rad_}'))
    print(land);F=json.load(open(U+'farger.json'));bot=hexa(F['botten']);horn,luft=hornet(land,bot);kant=float(np.linalg.norm(lab(hexa(F['band'][0][0])[None])-lab(bot[None])))
    rad(kant>=KONTUR,'banderollen mot botten',f'{kant:.0f} (minst {KONTUR})','Byt ordning på ränderna eller färg på botten, så att den yttersta randen syns')
    rad(horn>=KONTUR,'hörnet mot botten',f'{horn:.0f} (minst {KONTUR})','Mörk kontur eller en krans i motfärg runt motivet')
    rad(luft>=LUFTH,'luft runt hörnets motiv',f'{luft:.1f} (minst {LUFTH})','Krymp motivet')
    sk=skarv(land);rad(sk<=SKARV,'kanten hänger ihop runt om, största hopp i en skarv',f'{sk:.0f} (högst {SKARV})','Mönstret måste sluta som det börjar, och mötas i hörnet')
    alfa=lambda n:np.asarray(Image.open(U+n+'.png').convert('RGBA'))[...,3]>120
    delar=[n for n in('kropp','ben','bak') if os.path.exists(U+n+'.png')];fot=max(np.where(alfa(n).any(1))[0].max() for n in delar if alfa(n).any())/6
    rad(FOT[0]<=fot<=FOT[1],'figuren står på ramen, nedersta punkt',f'{fot:.1f} av 236 ({FOT[0]}–{FOT[1]})','Flytta hela figuren, annars svävar den')
    klippt=max(int(q[k].max()) for n in('ben','kropp') for q in[np.asarray(Image.open(f'{H}/ut/{land}/{n}.webp').convert('RGBA'))[...,3]] for k in(np.s_[0],np.s_[:,0],np.s_[:,-1]))
    rad(klippt<=8,'figuren klipps inte mot rutans kant',f'{klippt} av 255 (högst 8)','Flytta in eller krymp det som når kanten, även sken och skuggor')
    f=hexa(F['falt']);L,a,b=lab(f);c=np.hypot(a,b);rad(c<=MATTNAD,'fältets färgmättnad',f'{c:.0f} (högst {MATTNAD})','Dämpa färgen, frågan ska synas mest')
    p=f'{H}/../../packs/land/{land}.json';plak=(json.load(open(p,encoding='utf8')).get('plak') if os.path.exists(p) else None) or json.load(open(H+'/vantar.json',encoding='utf8')).get(land)
    t=hexa(plak['text'] if plak else '#fbf6e6');k=(ljus(t)+.05)/(ljus(f)+.05);rad(k>=TEXT,'texten mot fältet',f'{k:.1f}:1 (minst {TEXT}:1)','Mörkare fält')
    if plak:rad(abs(hexa(plak['skylt'])-f).max()<=2,'skyltens färg är fältets',plak['skylt'],'Ändra "skylt" i packs/land eller vantar.json')
    s=sum(os.path.getsize(f'{H}/ut/{land}/{n}.webp') for n in('ram','falt','ben','kropp'))/1000;rad(s<=KB,'storlek',f'{s:.0f} kB (högst {KB})','Mindre detaljer')
    return fel
def bild():
    L=[l for l in ALLA if os.path.exists(f'{H}/ut/{l}/ram.webp')];o=Image.new('RGB',(1120,40+len(L)*220),'#1a0d07');r=ImageDraw.Draw(o)
    for i,l in enumerate(L):
        las=lambda n:Image.open(f'{H}/ut/{l}/{n}.webp').convert('RGBA');y=20+i*220;ram=las('ram');w=ram.width
        s=192;o.paste(las('falt').convert('RGB').resize((s-8,s-8)),(24,y+4));q=ram.resize((s,s),Image.LANCZOS);o.paste(q,(20,y),q)   # telefonens storlek: ramen är 30 pixlar, figuren 152
        r.rectangle([224,y,384,y+132],fill=json.load(open(f'{H}/arbete/{l}/farger.json'))['falt'])
        for n in('ben','kropp'):q=las(n).resize((152,120),Image.LANCZOS);o.paste(q,(228,y+8),q)
        q=ram.crop((0,0,w,int(w*.24)));q=q.resize((700,int(700*q.height/w)),Image.LANCZOS);o.paste(q,(400,y),q);r.text((228,y+140),l,fill='#e9cd92')
    o.save(H+'/ut/granskning.png');print('\nTitta själv: tools/landstema/ut/granskning.png')
fel=sum([granska(l) for l in VALDA]);bild();print(f'{fel} fel' if fel else 'Inga fel');sys.exit(fel>0)
