"""Ger teckningen sitt material: handmålad emalj inom en tråd av mässing.
Kör efter rita.js: python3 press.py nz  ->  ut/nz/*.webp. Kräver numpy, scipy och pillow."""
import numpy as np,os,sys
from PIL import Image,ImageDraw
from scipy import ndimage as nd
from scipy.spatial import ConvexHull
H=os.path.dirname(os.path.abspath(__file__));LAND=sys.argv[1] if len(sys.argv)>1 else 'nz';U=f'{H}/arbete/{LAND}/';B_=f'{H}/ut/{LAND}/';K=3;T=30;P=66;S=2*T+P
os.makedirs(B_,exist_ok=True)
VAL=open(U+'val.txt').read().split() if os.path.exists(U+'val.txt') else []   # LAND.val: 'uppratt' = hörnen vrids inte, 'ljus' = kropp är sken, ingen mässing, 'band' = bandet i kanten löper vidare genom hörnen
las=lambda n:Image.open(U+n+'.png').convert('RGBA')
def brus(h,w,sig,fro=0):
    r=np.random.default_rng(fro).normal(size=(h,w));q=nd.gaussian_filter(r,sig,mode='wrap');return q/q.std()
def pm(im):a=np.asarray(im).astype(np.float32)/255;a=a.copy();a[...,:3]*=a[...,3:];return a
def till(a,namn,q=86):
    b=a.copy();b[...,:3]=np.where(b[...,3:]>1e-4,b[...,:3]/np.maximum(b[...,3:],1e-4),0);Image.fromarray((np.clip(b,0,1)*255+.5).astype('uint8')).save(B_+namn+'.webp',quality=q,method=6,alpha_quality=90);return os.path.getsize(B_+namn+'.webp')/1000
def over(a,b):return b+a*(1-b[...,3:])
def skala(a,w,h):return np.dstack([np.asarray(Image.fromarray(a[...,i]).resize((w,h),Image.LANCZOS if a.shape[1]>w else Image.BICUBIC)) for i in range(4)]).clip(0,1)
def massing(m,k,fro=1):
    """Mässingstråd av en mask: ljus kant uppåt, mörk nedåt, lite ojämn färg."""
    h,w=m.shape;d=nd.gaussian_filter(m,k*.42);gy,gx=np.gradient(d);l=np.clip((-gx*-.45+-gy*-1.0)*k*1.9,-1,1);n=brus(h,w,k*5,fro)*.05
    bas=np.array([.72,.56,.32]);t=np.clip(.62+.62*l+n,0,1.25)[...,None];rgb=np.where(t<.62,bas*(.38+t),bas+(np.array([1,.93,.72])-bas)*((t-.62)/.63));return np.dstack([rgb*m[...,None],m]).astype(np.float32)
def emalj(a,k,fro=2,ton=1):
    """Handmålad emalj: färgen ligger lite ojämnt, penselstråk, en mjuk glans uppifrån. Fortfarande en teckning.
    ton: 0 där ytan möter en annan bild, så att penselstråken inte ger en skarv."""
    h,w=a.shape[:2];st=nd.gaussian_filter(np.random.default_rng(fro).normal(size=(h,w)),(k*.35,k*3.2),mode='wrap');st/=st.std();v=1+(.045*st+.05*brus(h,w,k*7,fro+1))*ton;b=a.copy();b[...,:3]*=v[...,None]
    lum=b[...,:3].max(2);g=nd.gaussian_filter(lum,k*.55);gy,gx=np.gradient(g);gl=np.clip((gy*1.0+gx*.4)*k*.9,0,.16);b[...,:3]+=(gl*a[...,3])[...,None]*np.array([1,.96,.86]);return b.clip(0,1)
def ruta(n,ins,rad,mjuk=0):
    q=4;im=Image.new('L',(n*q,n*q));ImageDraw.Draw(im).rounded_rectangle([ins*q,ins*q,(n-ins)*q-1,(n-ins)*q-1],rad*q,fill=255);return np.asarray(im.resize((n,n),Image.BOX)).astype(np.float32)/255
def frizon(im,luft):
    """1 där hörnets motiv står, med lite luft runt om. Räknat på höljet, så att bandet inte tittar fram i en hålighet, som under en croissant eller bredvid ångan från en kopp."""
    c=np.asarray(im.convert('RGB')).astype(int);yx=np.argwhere(np.abs(c-c[2,2]).sum(2)>30);m=Image.new('L',im.size);ImageDraw.Draw(m).polygon([(int(x),int(y)) for y,x in yx[ConvexHull(yx).vertices]],fill=1)
    return np.clip(luft-nd.distance_transform_edt(np.asarray(m)<1)+.5,0,1)[...,None].astype(np.float32)
def ram():
    """Fyra hörn och ett varv av mönstret på varje sida, på samma botten runt om. Inga rutor eller stag."""
    R=2;k=K*R;n=S*k;B=24*k;of=3*k;l=P*k             # rita i dubbel storlek, krymp sist
    a=np.zeros((n,n,4),np.float32);am=np.zeros((n,n,4),np.float32)
    ton=lambda n,s,e:np.clip(np.minimum(np.arange(n) if s else 9e9,np.arange(n)[::-1] if e else 9e9)/(5*k),0,1)  # materialet tonas ut mot skarven
    stor=lambda n:las(n).resize((T*k,T*k),Image.LANCZOS);hb=stor('horn').getpixel((2,2))
    if 'band' in VAL:fri=frizon(stor('horn'),1.5*k)
    for nm,mal in(('horn',a),('hornm',am)):
        c=stor(nm)
        for x in(0,1):
            for y in(0,1):
                v=0 if 'uppratt' in VAL else x+2*y;q=pm(c.rotate(90*v))
                if 'band' in VAL:   # bandet är ritat för hörnet uppe till vänster och går bakom motivet
                    b=pm(stor('band' if nm=='horn' else 'bandm').rotate([0,-90,90,180][x+2*y]));f=np.rot90(fri,v)
                    if nm=='horn':b=over(np.broadcast_to(np.array(hb,np.float32)/255,b.shape),b)
                    q=b*(1-f)+q*f
                if nm=='horn':q=emalj(q,k,ton=np.outer(ton(T*k,y,1-y),ton(T*k,x,1-x)))
                mal[y*(n-T*k):y*(n-T*k)+T*k,x*(n-T*k):x*(n-T*k)+T*k]=q
    for nm,mal in(('kant',a),('kantm',am)):
        t=las(nm);bot=t.getpixel((0,0));t=t.resize((l,B),Image.LANCZOS)
        for r in range(4):
            q=pm(t.rotate(-90*r,expand=True));h,w=q.shape[:2];liggande=r%2==0
            if nm=='kant':
                full=np.empty((T*k,l,4) if liggande else(l,T*k,4),np.float32);full[:]=np.array(bot)/255;d={0:of,1:T*k-of-B,2:T*k-of-B,3:of}[r]
                if liggande:full[d:d+B]=q
                else:full[:,d:d+B]=q
                q=emalj(full,k,ton=ton(l,1,1)[None,:] if liggande else ton(l,1,1)[:,None]);y,x={0:(0,T*k),1:(T*k,n-T*k),2:(n-T*k,T*k),3:(T*k,0)}[r]
            else:y,x={0:(of,T*k),1:(T*k,n-of-B),2:(n-of-B,T*k),3:(T*k,of)}[r]
            mal[y:y+q.shape[0],x:x+q.shape[1]]=q
    fym=ruta(n,0,11*k);m=am[...,0]*am[...,3];m=np.maximum(m,ruta(n,.2*k,10.8*k)-ruta(n,2.6*k,8.6*k));m=np.maximum(m,ruta(n,27.4*k,2.4*k)-ruta(n,29*k,.9*k))
    m=m.clip(0,1);sk=nd.shift(nd.gaussian_filter(m,k*.7),(k*.7,k*.25))*.55;a[...,:3]*=(1-sk)[...,None];a=over(a,massing(m,k))
    a*=(1-ruta(n,29*k,.9*k))[...,None]
    a*=fym[...,None];a=skala(a,S*K,S*K);return till(a,'ram',84)+till(a[:T*K,T*K:(T+P)*K],'kant',84)   # kant: ett varv till raden runt namnskylten
def figur(del_,w=780):
    im=las(del_);im=im.resize((w*2,round(w*2*236/300)),Image.LANCZOS);a=pm(im);k=w*2/300*1.6
    ram_=int(k*3);a=np.pad(a,((ram_,ram_),(ram_,ram_),(0,0)))
    if del_=='kropp' and 'ljus' in VAL:h,w2=a.shape[:2];return till(skala(a,round(w2/2),round(h/2)),del_,84),(round(w2/2),round(h/2))
    d=nd.distance_transform_edt(nd.binary_opening(a[...,3]>.5,iterations=int(k*.9))<.5);a=over(massing(np.clip(k*1.25-d,0,1),k),emalj(a,k))
    inn=nd.gaussian_filter((d>0).astype(np.float32),k*.9)*(d<=0);a[...,:3]*=(1-.75*inn)[...,None]          # mörk rand innanför tråden
    h,w2=a.shape[:2];return till(skala(a,round(w2/2),round(h/2)),del_,84),(round(w2/2),round(h/2))
def falt():
    n=720;f=open(U+'falt.txt').read()          # landets fältfärg, #rrggbb
    v=brus(n,n,40,1)*.012+nd.gaussian_filter(np.random.default_rng(3).normal(size=(n,n)),(.8,7),mode='wrap')*.03;c=np.array([int(f[i:i+2],16)/255 for i in(1,3,5)])*(1+v[...,None]*4)
    Image.fromarray((c.clip(0,1)*255).astype('uint8')).save(B_+'falt.webp',quality=74,method=6);return os.path.getsize(B_+'falt.webp')/1000
if __name__=='__main__':
    kb=[ram(),falt(),figur('kropp')[0],figur('ben')[0]];print('ram %.0f, fält %.0f, kropp %.0f, ben %.0f, summa %.0f kB'%(*kb,sum(kb)))
