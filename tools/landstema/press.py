"""Ger teckningen sitt material. A = emalj i mässingskant, B = tryck med bläck på papp.
Kör efter rita.js: python3 press.py nz  ->  ut/nz/*.webp. Kräver numpy, scipy och pillow."""
import numpy as np,os,sys
from PIL import Image,ImageDraw
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__));LAND=sys.argv[1] if len(sys.argv)>1 else 'nz';U=f'{H}/arbete/{LAND}/';B_=f'{H}/ut/{LAND}/';K=3;T=30;P=66;S=2*T+P
os.makedirs(B_,exist_ok=True)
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
def emalj(a,k,fro=2):
    """Handmålad emalj: färgen ligger lite ojämnt, penselstråk, en mjuk glans uppifrån. Fortfarande en teckning."""
    h,w=a.shape[:2];st=nd.gaussian_filter(np.random.default_rng(fro).normal(size=(h,w)),(k*.35,k*3.2),mode='wrap');st/=st.std();v=1+.045*st+.05*brus(h,w,k*7,fro+1);b=a.copy();b[...,:3]*=v[...,None]
    lum=b[...,:3].max(2);g=nd.gaussian_filter(lum,k*.55);gy,gx=np.gradient(g);gl=np.clip((gy*1.0+gx*.4)*k*.9,0,.16);b[...,:3]+=(gl*a[...,3])[...,None]*np.array([1,.96,.86]);return b.clip(0,1)
def tryck(a,k,fro=5,papper=(.918,.875,.776)):
    """Bläck: kanterna flyter ut lite, trycket är ojämnt och har små hål där pappen syns."""
    h,w=a.shape[:2];dx,dy=brus(h,w,k*2.2,fro)*k*.13+brus(h,w,k*.6,fro+8)*k*.05,brus(h,w,k*2.2,fro+1)*k*.13+brus(h,w,k*.6,fro+9)*k*.05;Y,X=np.mgrid[:h,:w];b=np.dstack([nd.map_coordinates(nd.gaussian_filter(a[...,i],k*.10),[Y+dy,X+dx],order=1,mode='nearest') for i in range(4)])
    n=brus(h,w,k*.30,fro+2)*.8+brus(h,w,k*3.5,fro+3)*.75;hal=np.clip((n-2.75)*3,0,1)*.7;rgb=b[...,:3]/np.maximum(b[...,3:],1e-3);lum=rgb.max(2);morkt=lum<.2
    f=(1+.055*brus(h,w,k*5,fro+4)+.05*brus(h,w,k*.35,fro+6));rgb=rgb*np.where(morkt,1,f)[...,None];p=np.array(papper);hh=hal*np.where(lum>.75,0,1);rgb=rgb*(1-hh[...,None])+p*hh[...,None]
    sm=np.clip((brus(h,w,k*.3,fro+7)-2.5)*3,0,1)*.7*(lum>.75);rgb=rgb*(1-sm[...,None])+np.array([.05,.043,.04])*sm[...,None];return np.dstack([rgb.clip(0,1)*b[...,3:],b[...,3]]).astype(np.float32)
def ruta(n,ins,rad,mjuk=0):
    q=4;im=Image.new('L',(n*q,n*q));ImageDraw.Draw(im).rounded_rectangle([ins*q,ins*q,(n-ins)*q-1,(n-ins)*q-1],rad*q,fill=255);return np.asarray(im.resize((n,n),Image.BOX)).astype(np.float32)/255
def ram(s):
    R=2;k=K*R;n=S*k;L=Image.new('RGBA',(n,n));Lm=Image.new('RGBA',(n,n));B=24*k;of=3*k             # rita i dubbel storlek, krymp sist
    for j,(nm,mal) in enumerate((('kant',L),('kantm',Lm))):
        t=las(nm+s).resize((P*k,B),Image.LANCZOS)
        for r in range(4):
            q=t.rotate(-90*r,expand=True);mal.paste(q,{0:(T*k,of),1:(n-of-B,T*k),2:(T*k,n-of-B),3:(of,T*k)}[r])
    c=las('horn'+s).resize((T*k,T*k),Image.LANCZOS)
    for x in(0,1):
        for y in(0,1):L.paste(c.rotate(90*(x+2*y)),(x*(n-T*k),y*(n-T*k)))
    a=pm(L);tom=ruta(n,(T-.2)*k,3*k);fym=ruta(n,0,11*k)
    if s=='A':
        m=pm(Lm)[...,0]*pm(Lm)[...,3];m=np.maximum(m,ruta(n,.2*k,10.8*k)-ruta(n,2.6*k,8.6*k));m=np.maximum(m,ruta(n,27.4*k,2.4*k)-ruta(n,29*k,.9*k))
        for x in(0,1):   # tvärstag som skiljer hörnen från bladen
            for v in(T*k-2.4*k,n-T*k+1.2*k):
                v=int(v);z=int(1.2*k);
                for r in((slice(int(2.6*k),int(28*k)),slice(v,v+z)),(slice(n-int(28*k),n-int(2.6*k)),slice(v,v+z)),(slice(v,v+z),slice(int(2.6*k),int(28*k))),(slice(v,v+z),slice(n-int(28*k),n-int(2.6*k)))):m[r]=1
        m=m.clip(0,1);sk=nd.shift(nd.gaussian_filter(m,k*.7),(k*.7,k*.25))*.55;a=emalj(a,k);a[...,:3]*=(1-sk)[...,None];a=over(a,massing(m,k))
        a*=(1-ruta(n,29*k,.9*k))[...,None]
    else:
        pa=np.array([.918,.875,.776,1],np.float32);l=np.maximum(ruta(n,0,11*k)-ruta(n,2.7*k,8.4*k),ruta(n,27.2*k,2.6*k)-ruta(n,27.9*k,2*k));l=np.maximum(l,(ruta(n,28.9*k,1*k)-ruta(n,29.3*k,.6*k)));a=a*(1-l[...,None])+pa*l[...,None];a=tryck(a,k);a*=(1-ruta(n,29.3*k,2.8*k))[...,None]
    a*=fym[...,None];return till(skala(a,S*K,S*K),'ram'+s,84)
def figur(s,del_,w=780):
    im=las(del_+s);im=im.resize((w*2,round(w*2*236/300)),Image.LANCZOS);a=pm(im);k=w*2/300*1.6
    ram_=int(k*3);a=np.pad(a,((ram_,ram_),(ram_,ram_),(0,0)))
    if s=='A':
        d=nd.distance_transform_edt(nd.binary_opening(a[...,3]>.5,iterations=int(k*.9))<.5);ring=np.clip(k*1.25-d,0,1)*(1-a[...,3]);a=over(massing(np.clip(k*1.25-d,0,1),k),emalj(a,k))
        inn=nd.gaussian_filter((d>0).astype(np.float32),k*.9)*(d<=0);a[...,:3]*=(1-.75*inn)[...,None]          # mörk rand innanför tråden
    else:
        # en smal svart springa runt figuren, som när två tryckplåtar inte riktigt möts
        a=tryck(a,k)
    h,w2=a.shape[:2];return till(skala(a,round(w2/2),round(h/2)),del_+s,84),(round(w2/2),round(h/2))
def falt(s):
    n=720;k=2
    if s=='A':v=brus(n,n,40,1)*.012+nd.gaussian_filter(np.random.default_rng(3).normal(size=(n,n)),(.8,7),mode='wrap')*.03;c=np.array([.048,.053,.056])*(1+v[...,None]*4)
    else:
        r=np.random.default_rng(9);g=nd.gaussian_filter(r.normal(size=(n,n)),.75,mode='wrap');g/=g.std();g2=brus(n,n,9,8);h=np.clip((g*.9+g2*.25-3.0)*2.5,0,1)*.40;c=np.array([.062,.054,.049])*(1+.16*brus(n,n,1.2,4)[...,None]);c=c*(1-h[...,None])+np.array([.80,.75,.66])*h[...,None]
    Image.fromarray((c.clip(0,1)*255).astype('uint8')).save(B_+f'falt{s}.webp',quality=74,method=6);return os.path.getsize(B_+f'falt{s}.webp')/1000
if __name__=='__main__':
    for s in 'AB':print(s,'ram',ram(s),'fält',falt(s),'kropp',figur(s,'kropp'),'ben',figur(s,'ben'))
