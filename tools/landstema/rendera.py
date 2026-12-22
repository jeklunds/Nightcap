"""Renderar ett helt land och packar bilderna för appen.
  python rendera.py nz            alla lager i full storlek (hoppar över det som redan finns)
  python rendera.py nz prov       en liten provbild på ungefär en minut
Ut: arbete/<land>/*.png (rådata, sparas inte i git) och ut/<land>/*.webp + lager.json (läge i procent)."""
import sys,os,json,subprocess,time,importlib.util,re
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__));land=sys.argv[1];AR=f'{H}/arbete/{land}';UT=f'{H}/ut/{land}';os.makedirs(AR,exist_ok=True);os.makedirs(UT,exist_ok=True)
PX,WEB=1050,1000
def rita(namn,**kw):
    f=f'{AR}/{namn}.png'
    if os.path.exists(f):return
    t=time.time();p=subprocess.run([sys.executable,H+'/scen.py',f'land={land}',f'ut={f}',*[f'{a}={b}' for a,b in kw.items()]],capture_output=True,text=True)
    if not os.path.exists(f):sys.exit(p.stdout[-2500:]+p.stderr[-2500:])
    print(f'{namn}: {time.time()-t:.0f} s',flush=True)
if 'prov' in sys.argv:os.path.exists(AR+'/prov.png') and os.remove(AR+'/prov.png');rita('prov',lager='allt',px=700,spp=20);sys.exit()
src=open(f'{H}/lander/{land}.py').read();tva=eval(re.search(r"^NAMN=(\([^)]*\))",src,re.M)[1]);tva=tva[0]!=tva[1];rorlig='def rorlig' in src;lampa=bool(re.search(r'\bLAMPA=True',src))
rutor={k:eval(m[1]) for k in('NAMNRUTA','RORLIGRUTA') if (m:=re.search(k+r'=(\([^)]*\))',src))}
for s in 'vh':rita(f'bas-{s}',ljus=s,lager='bas',px=PX,spp=64)
if rorlig:
    for s in 'vh':rita(f'rorlig-{s}',ljus=s,lager='rorlig',px=PX,spp=64)
if tva:
    for i in(0,1):
        for s in 'vh':rita(f'namn{i}-{s}',ljus=s,lager=f'namn{i}',px=PX,spp=64)
if lampa:rita('lampa',ljus='lampa',lager='bas',px=PX,spp=24)
# ---------- packning ----------
op=lambda n:Image.open(f'{AR}/{n}.png').convert('RGBA').resize((WEB,WEB),Image.LANCZOS);lager={};kb={}
def spara(im,namn,ruta=None,q=82):
    if ruta:
        b=[int(ruta[0]/400*WEB),int(ruta[1]/400*WEB),int(ruta[2]/400*WEB),int(ruta[3]/400*WEB)];im=im.crop(b);lager[namn]=[round(v/WEB*100,3) for v in(b[0],b[1],b[2]-b[0],b[3]-b[1])]
    im.save(f'{UT}/{namn}.webp',quality=q,method=6,alpha_quality=85);kb[namn]=os.path.getsize(f'{UT}/{namn}.webp')/1000
def kant(a):
    # skuggan utanför brickan tonas ut före bildkanten, annars syns en mörk ruta på bordet
    d=nd.distance_transform_edt(a[...,3]<250);yy,xx=np.mgrid[:WEB,:WEB];e=np.minimum.reduce([yy,xx,WEB-1-yy,WEB-1-xx]);t=np.clip(1-d/30,0,1)*np.clip(e/14,0,1);t[a[...,3]>=250]=1;a[...,3]=(a[...,3]*t).astype('uint8');return a
bas={}
for s in 'vh':bas[s]=np.array(op(f'bas-{s}'));spara(Image.fromarray(kant(bas[s].copy())),f'bas-{s}')
if rorlig:
    r=[v/400*WEB for v in rutor['RORLIGRUTA']];yy,xx=np.mgrid[:WEB,:WEB];ton=np.clip(np.minimum.reduce([xx-r[0],r[2]-xx,yy-r[1],r[3]-yy])/26,0,1)
    for s in 'vh':a=np.array(op(f'rorlig-{s}'));a[...,3]=(a[...,3]*ton).astype('uint8');a[a[...,3]<4]=0;spara(Image.fromarray(a),f'rorlig-{s}',rutor['RORLIGRUTA'],80)
if tva:
    # bara det som skiljer sig från basen sparas: bokstäverna och deras skugga
    for i,sp in((0,'sv'),(1,'en')):
        for s in 'vh':
            a=np.array(op(f'namn{i}-{s}'));d=np.abs(a[...,:3].astype(int)-bas[s][...,:3]).max(2)*(a[...,3]>250);m=nd.binary_opening(d>16,iterations=1);m=nd.gaussian_filter(nd.binary_dilation(m,iterations=5).astype(float),2.2);r=[int(v/400*WEB) for v in rutor['NAMNRUTA']];w=np.zeros(m.shape);w[r[1]+4:r[3]-4,r[0]+4:r[2]-4]=1
            a[...,3]=(np.clip(m*1.3,0,1)*w*255).astype('uint8');a[a[...,3]==0]=0;spara(Image.fromarray(a),f'namn-{sp}-{s}',rutor['NAMNRUTA'],84)
if lampa:
    # bara lampans sken: svart blir genomskinligt
    r=np.array(op('lampa').resize((500,500),Image.LANCZOS)).astype(float);r[...,:3]*=r[...,3:]/255;m=np.maximum(r[...,:3].max(2),1);spara(Image.fromarray(np.dstack([np.clip(r[...,:3]*255/m[...,None],0,255),np.where(m<6,0,m)]).astype('uint8')),'lampa',None,60)
json.dump(lager,open(f'{UT}/lager.json','w'));print({k:round(v) for k,v in kb.items()},'summa',round(sum(kb.values())),'kB')
