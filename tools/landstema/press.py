"""Ger teckningen sitt material: handmålad emalj inom en tråd av mässing, och målar banderollen i kanten.
Kör efter rita.js: python3 press.py nz  ->  ut/nz/*.webp. Kräver numpy, scipy och pillow."""
import numpy as np,json,os,sys
from PIL import Image,ImageDraw
from scipy import ndimage as nd
from scipy.spatial import ConvexHull
H=os.path.dirname(os.path.abspath(__file__));LAND=sys.argv[1] if len(sys.argv)>1 else 'nz';U=f'{H}/arbete/{LAND}/';B_=f'{H}/ut/{LAND}/'
os.makedirs(B_,exist_ok=True);F=json.load(open(U+'farger.json'));VAL=F['val'].split()   # LAND.val: 'uppratt' = hörnen vrids inte, 'ljus' = kropp är sken, ingen mässing
K=3;T=30;P=132;S=2*T+P                                    # bildpunkter per pixel i appen, kantens bredd, ett varv av bandet, hela rambilden
las=lambda n:Image.open(U+n+'.png').convert('RGBA')
rgb=lambda s:np.array([int(s[i:i+2],16)/255 for i in(1,3,5)],np.float32)
def brus(h,w,sig,fro=0):
    r=np.random.default_rng(fro).normal(size=(h,w));q=nd.gaussian_filter(r,sig,mode='wrap');return (q/q.std()).astype(np.float32)
def pm(im):a=np.asarray(im).astype(np.float32)/255;a=a.copy();a[...,:3]*=a[...,3:];return a
def till(a,namn,q=86):
    b=a.copy();b[...,:3]=np.where(b[...,3:]>1e-4,b[...,:3]/np.maximum(b[...,3:],1e-4),0);Image.fromarray((np.clip(b,0,1)*255+.5).astype('uint8')).save(B_+namn+'.webp',quality=q,method=6,alpha_quality=90);return os.path.getsize(B_+namn+'.webp')/1000
def over(a,b):return b+a*(1-b[...,3:])
def skala(a,w,h):return np.dstack([np.asarray(Image.fromarray(a[...,i]).resize((w,h),Image.LANCZOS if a.shape[1]>w else Image.BICUBIC)) for i in range(4)]).clip(0,1)
steg=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def massing(m,k,fro=1):
    """Mässingstråd av en mask: ljus kant uppåt, mörk nedåt, lite ojämn färg."""
    h,w=m.shape;d=nd.gaussian_filter(m,k*.42);gy,gx=np.gradient(d);l=np.clip((-gx*-.45+-gy*-1.0)*k*1.9,-1,1);n=brus(h,w,k*5,fro)*.05
    bas=np.array([.72,.56,.32]);t=np.clip(.62+.62*l+n,0,1.25)[...,None];c=np.where(t<.62,bas*(.38+t),bas+(np.array([1,.93,.72])-bas)*((t-.62)/.63));return np.dstack([c*m[...,None],m]).astype(np.float32)
def emalj(a,k,fro=2,ton=1):
    """Handmålad emalj: färgen ligger lite ojämnt, penselstråk, en mjuk glans uppifrån. Fortfarande en teckning."""
    h,w=a.shape[:2];st=nd.gaussian_filter(np.random.default_rng(fro).normal(size=(h,w)),(k*.35,k*3.2),mode='wrap');st/=st.std();v=1+(.045*st+.05*brus(h,w,k*7,fro+1))*ton;b=a.copy();b[...,:3]*=v[...,None]
    lum=b[...,:3].max(2);g=nd.gaussian_filter(lum,k*.55);gy,gx=np.gradient(g);gl=np.clip((gy*1.0+gx*.4)*k*.9,0,.16);b[...,:3]+=(gl*a[...,3])[...,None]*np.array([1,.96,.86]);return b.clip(0,1)
def ruta(n,ins,rad):
    q=4;im=Image.new('L',(n*q,n*q));ImageDraw.Draw(im).rounded_rectangle([ins*q,ins*q,(n-ins)*q-1,(n-ins)*q-1],rad*q,fill=255);return np.asarray(im.resize((n,n),Image.BOX)).astype(np.float32)/255
# ---------- kanten: en banderoll i landets färger som slingrar sig runt hela ramen ----------
VAG,HALV=4.4,6.9                                          # vågens höjd och bandets halva bredd, i appens pixlar. Lika för alla länder.
def banderoll(q):
    """Bandet runt om, q bildpunkter per pixel. Lämnar (färg med alfa, mässingstrådens mask).
    Ett varv är en våg. Där varven möts ligger bandet ytterst och vågrätt, så det löper vidare i nästa varv, genom hörnet och bakom namnskylten."""
    n=S*q;Y,X=np.mgrid[0:n,0:n].astype(np.float32);X=(X+.5)/q;Y=(Y+.5)/q
    x=np.minimum(X,S-X);y=np.minimum(Y,S-Y);horn=(x<T)&(y<T);lig=(y<T)&~horn   # lig = övre och nedre sidan
    u=np.where(lig,X,Y)-T;tv=np.where(lig,y,x);v=2*np.pi*u/P;ned=np.maximum(0,np.sin(v))**2;upp=np.maximum(0,-np.sin(v))**2
    lut=np.hypot(1,VAG*2*np.pi/P*np.sin(v));h=HALV*(1-.17*ned+.03*upp);s=(tv-(T/2-VAG*np.cos(v)))/(h*lut);ljus=.60-.36*ned+.24*upp
    r=np.hypot(T-x,T-y);g=np.arctan2(T-y,T-x)/(np.pi/2);s=np.where(horn,(T/2+VAG-r)/HALV,s);h=np.where(horn,HALV,h);ljus=np.where(horn,.60,ljus);v=np.where(horn,0,v)
    # ränderna, utifrån och in
    W=sum(b for _,b in F['band']);c=np.empty((n,n,3),np.float32);c[:]=rgb(F['band'][0][0]);kum=0;som=np.zeros((n,n),np.float32)
    for(_,b),(f,_)in zip(F['band'],F['band'][1:]):
        kum+=b;d=(s-(2*kum/W-1))*h;m=steg(d,-.28,.28)[...,None];c=c*(1-m)+rgb(f)*m;som+=np.exp(-(d/.42)**2)
    # penseldrag längs bandet, samma i varje varv. I hörnet tonar dragen från ena sidan över i den andra.
    lang=P*q;br=nd.gaussian_filter(np.random.default_rng(17).normal(size=(lang,64)),(q*5,1.1),mode='wrap');br/=br.std();ta=lambda u:nd.map_coordinates(br,[(u*q)%lang,np.clip((s+1.1)/2.2,0,1)*63],order=1,mode='grid-wrap')
    drag=np.where(horn,ta(-g*30)*(1-steg(g,.2,.8))+ta(-(1-g)*30)*steg(g,.2,.8),ta(np.where(lig,X,Y)-T))
    # sidenglans: ljus i uppförsbacken, mörk där bandet vrider sig undan, och en smal blänk snett över
    l=ljus+.035*drag-.05*steg(np.abs(s),.55,1)-.04*som;blank=np.exp(-((v-4.55+.30*s)/.34)**2)*.30+np.exp(-((v-1.0+.30*s)/.22)**2)*.10
    mork=np.clip((.60-l)*1.45,0,.8)[...,None];c=c*(1-mork)+(c**1.5*np.array([.42,.36,.42],np.float32))*mork
    vit=np.clip((l-.60)*.75+blank,0,.6)[...,None];c=c*(1-vit)+np.array([1,.985,.94],np.float32)*vit
    d=(1-np.abs(s))*h;a=steg(d*q,-.7,.7);trad=steg(np.abs(d)*q,.50*q+.7,.50*q-.7);kont=steg(d*q,-1.25*q-.7,-1.25*q+.7)
    return np.dstack([c.clip(0,1)*a[...,None],a]),trad,kont
def ram():
    """Fyra hörn och ett varv av bandet på varje sida, på samma botten runt om. Inga rutor eller stag."""
    R=2;q=K*R;n=S*q;bot=rgb(F['botten']);skugga=lambda m,sig,dy,styrka:nd.shift(nd.gaussian_filter(m,sig*q),(dy*q,dy*.35*q),order=1)*styrka
    # mässingen: en list ytterst och en runt frågan
    list_=np.maximum(ruta(n,.2*q,10.8*q)-ruta(n,2.6*q,8.6*q),ruta(n,27.4*q,2.4*q)-ruta(n,29*q,.9*q))
    # bottnen: emaljen är djupare in mot listerna, och färgen ligger lite ojämnt
    Y,X=np.mgrid[0:n,0:n]/q;d=np.minimum(np.minimum(X,S-X),np.minimum(Y,S-Y));m=np.clip(np.minimum(d-2.6,27.4-d)/9,0,1)
    a=np.ones((n,n,4),np.float32);a[...,:3]=bot;djup=(1-m)**2*.30;a[...,:3]=a[...,:3]*(1-djup[...,None])+(bot**1.6*.5)*djup[...,None]
    # hörnens motiv, vridna eller upprätta
    hb=las('horn').resize((T*q,T*q),Image.LANCZOS);hm=las('hornm').resize((T*q,T*q),Image.LANCZOS);mo=np.zeros((n,n,4),np.float32);mt=np.zeros((n,n),np.float32);fri=np.zeros((n,n),np.float32)
    A=np.asarray(hb)[...,3]>90;yx=np.argwhere(A);pl=Image.new('L',hb.size);ImageDraw.Draw(pl).polygon([(int(b),int(c)) for c,b in yx[ConvexHull(yx).vertices]],fill=1)   # höljet, så att bandet inte tittar fram i en hålighet
    luft=np.clip(1.9*q-nd.distance_transform_edt(np.pad(np.asarray(pl),0)<1)+.5,0,1).astype(np.float32)
    for x in(0,1):
        for y in(0,1):
            v=0 if 'uppratt' in VAL else x+2*y;w=[0,1,3,2][v] if v else 0;sl=np.s_[y*(n-T*q):y*(n-T*q)+T*q,x*(n-T*q):x*(n-T*q)+T*q]
            mo[sl]=pm(hb.rotate(90*v));t=pm(hm.rotate(90*v));mt[sl]=t[...,0];fri[sl]=np.rot90(luft,v)
    b,trad,kont=banderoll(q);k=1-fri;kant_=nd.gaussian_filter(fri,1.6*q);b[...,:3]*=(1-.45*np.clip(kant_*1.6,0,1))[...,None]*np.ones(3,np.float32)
    b*=k[...,None];trad=trad*k;kont=kont*k
    a[...,:3]*=(1-np.clip(skugga(kont,1.1,1.5,.50),0,.8))[...,None];a[...,:3]*=(1-.80*(kont*(1-b[...,3])))[...,None]
    a=over(a,b);a[...,:3]*=(1-skugga(mo[...,3],.9,1.0,.55)*(1-mo[...,3]))[...,None];a=over(a,emalj(mo,q))
    m=np.maximum(np.maximum(trad,mt),list_).clip(0,1);a[...,:3]*=(1-skugga(m,.7,.7,.50))[...,None];a=over(a,massing(m,q))
    a*=(1-ruta(n,29*q,.9*q))[...,None];a*=ruta(n,0,11*q)[...,None]
    return till(skala(a,S*K,S*K),'ram',86)
def volym(a,k,styrka):
    """Mjuk rundning av hela silhuetten: ljusare uppe till vänster, mörkare nere till höger, som när emaljen ligger välvd."""
    d=nd.distance_transform_edt(np.pad(a[...,3]>.5,1))[1:-1,1:-1].astype(np.float32);R=16*k;h=np.sqrt(1-(1-np.clip(d/R,0,1))**2)*R;h=nd.gaussian_filter(h,2.2*k);gy,gx=np.gradient(h);l=(gx*.55+gy*.83)/np.sqrt(1+gx*gx+gy*gy)*styrka*a[...,3]
    m=np.clip(-l,0,.6)[...,None];v=np.clip(l,0,.4)[...,None]*a[...,3:];b=a.copy();b[...,:3]=b[...,:3]*(1-m);b[...,:3]=b[...,:3]+(np.array([1,.95,.82],np.float32)*a[...,3:]-b[...,:3])*v;return b
def figur(del_,w=700):
    im=las(del_);im=im.resize((w*2,round(w*2*236/300)),Image.LANCZOS);a=pm(im);k=w*2/300*1.6
    ram_=int(k*3);a=np.pad(a,((ram_,ram_),(ram_,ram_),(0,0)))
    if del_=='kropp' and 'ljus' in VAL:h,w2=a.shape[:2];return till(skala(a,round(w2/2),round(h/2)),del_,82),(round(w2/2),round(h/2))
    a=volym(a,k,F['rund'])
    har=nd.binary_opening(a[...,3]>.5,iterations=int(k*.9));d=nd.distance_transform_edt(~har) if har.any() else np.full(har.shape,99.)   # tomt lager: ingen tråd
    a=over(massing(np.clip(k*1.25-d,0,1),k),emalj(a,k,ton=.35))
    inn=nd.gaussian_filter((d>0).astype(np.float32),k*.9)*(d<=0);a[...,:3]*=(1-.75*inn)[...,None]          # mörk rand innanför tråden
    sk=np.clip(nd.shift(nd.gaussian_filter(a[...,3],k*1.6),(k*1.5,k*.6),order=1)*.55,0,1);a=over(np.dstack([np.zeros(sk.shape+(3,),np.float32),sk]),a)   # skuggan mot fältet och ramen
    if del_=='ben' and os.path.exists(U+'bak.png'):                                                          # det som står bakom, utan mässingstråd: en vit ormbunke blir annars guldgul
        b=np.pad(pm(las('bak').resize(im.size,Image.LANCZOS)),((ram_,ram_),(ram_,ram_),(0,0)));b=emalj(volym(b,k,F['rund']*.6),k,ton=.4);a=over(b,a)
    h,w2=a.shape[:2];return till(skala(a,round(w2/2),round(h/2)),del_,82),(round(w2/2),round(h/2))
def falt():
    """Fältet bakom frågan: djup emalj med stora mjuka penseldrag, ljusast där texten börjar."""
    n=720;Y,X=np.mgrid[0:n,0:n]/n;c=rgb(F['falt']);v=nd.gaussian_filter(np.random.default_rng(3).normal(size=(n,n)),(9,34),mode='wrap');v/=v.std()
    l=1+.013*v+.03*brus(n,n,60,1)+.16*np.exp(-(((X-.40)/.55)**2+((Y-.34)/.50)**2))-.10
    Image.fromarray(((c*l[...,None]).clip(0,1)*255+np.random.default_rng(5).uniform(0,1,(n,n,1))).clip(0,255).astype('uint8')).save(B_+'falt.webp',quality=88,method=6);return os.path.getsize(B_+'falt.webp')/1000
if __name__=='__main__':
    if len(sys.argv)>2:exec(sys.argv[2])
    else:kb=[ram(),falt(),figur('kropp')[0],figur('ben')[0]];print(LAND,'ram %.0f, fält %.0f, kropp %.0f, ben %.0f, summa %.0f kB'%(*kb,sum(kb)))
