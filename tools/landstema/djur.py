"""Djur i halvrelief: en silhuett blåses upp till en kropp, sedan läggs fjädrar (eller päls) längs riktlinjer.
Ett djur är alltså data: några silhuetter och en tabell med punkter (plats, riktning, längd, bredd, färg)."""
import numpy as np
from scipy import sparse,ndimage as nd
from scipy.sparse.linalg import spsolve
from PIL import Image,ImageDraw
from underlagg import *
import underlagg as U
ST=.5                                              # rutnätets steg i ritmått
def mjuk(pts,n=10):
    """Sluten mjuk kurva genom punkterna. En punkt med tredje värdet 1 blir ett skarpt hörn."""
    p=[np.array(q[:2],float) for q in pts];h=[len(q)>2 for q in pts];r=[];N=len(p)
    for i in range(N):
        a,b,c,d=p[i-1],p[i],p[(i+1)%N],p[(i+2)%N];m1=(c-a)/2 if not h[i] else (c-b)*.6;m2=(d-b)/2 if not h[(i+1)%N] else (c-b)*.6
        for t in np.linspace(0,1,n,endpoint=False):r.append((2*t**3-3*t*t+1)*b+(t**3-2*t*t+t)*m1+(-2*t**3+3*t*t)*c+(t**3-t*t)*m2)
    return np.array(r)
class Yta:
    """Höjdkarta över hela underlägget (ritmått). Delar läggs till med puff()."""
    def __init__(s):s.n=int(400/ST);s.z=np.full((s.n,s.n),-9.);s.m=np.zeros((s.n,s.n),bool)
    def puff(s,pts,rund=1.,bas=0.,mjukt=0,tak=None):
        """Blås upp silhuetten: rund=1 ger cirkelrunt tvärsnitt, mindre ger plattare. bas = lägsta höjd. mått i ritenheter."""
        im=Image.new('L',(s.n*3,s.n*3));ImageDraw.Draw(im).polygon([(x/ST*3,y/ST*3) for x,y in pts],fill=255)
        m=np.array(im.resize((s.n,s.n),Image.BOX))>127;ix=-np.ones(m.shape,int);ix[m]=np.arange(m.sum());Y,X=np.nonzero(m);N=len(Y);I=ix[Y,X]
        rad=[I];kol=[I];v=[np.full(N,4.)]
        for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
            j=ix[Y+dy,X+dx];k=j>=0;rad.append(I[k]);kol.append(j[k]);v.append(np.full(k.sum(),-1.))
        u=spsolve(sparse.csc_matrix((np.concatenate(v),(np.concatenate(rad),np.concatenate(kol)))),np.full(N,2*ST*ST))   # -lap u = 2 -> remsa med halvbredd a ger u=a²-x²
        h=np.zeros(m.shape);h[m]=np.sqrt(np.maximum(u,0))*rund
        if tak:h=tak*np.tanh(h/tak)
        z=np.where(m,h+bas,-9)
        if mjukt:                                  # mjuk övergång mot det som redan ligger där
            b=s.m&m;d=s.z-z;z=np.where(b,np.maximum(s.z,z)+mjukt*np.exp(-np.abs(d)/mjukt)*.5,np.maximum(s.z,z))
        s.z=np.maximum(s.z,z);s.m|=m;return m
    def slata(s,sig):
        w=nd.gaussian_filter(s.m.astype(float),sig/ST);z=nd.gaussian_filter(np.where(s.m,s.z,0),sig/ST)/np.maximum(w,1e-3);s.z=np.where(s.m,z,-9)
    def vid(s,x,y):
        """Höjd och normal (ritmått, y nedåt) i en punkt."""
        i=min(max(int(y/ST),2),s.n-3);j=min(max(int(x/ST),2),s.n-3);q=s.z;k=2
        c=q[i,j];g=lambda a,b:(a if a>-8 else c)-(b if b>-8 else c)
        n=np.array([-g(q[i,j+k],q[i,j-k])/(2*k*ST),-g(q[i+k,j],q[i-k,j])/(2*k*ST),1.]);return c,n/np.linalg.norm(n)
    def natmesh(s,namn,m,steg=2,z0=0,buckla=0,bs=.1,kant=None):
        """Gör ytan till ett nät. kant = silhuettens punkter: då dras nätets ytterkant ut till den riktiga linjen, annars blir den trappig."""
        q=s.z[::steg,::steg];a=s.m[::steg,::steg];ix=-np.ones(a.shape,int);v=[];f=[]
        for i,j in zip(*np.nonzero(a)):
            ix[i,j]=len(v);x,y=j*steg*ST,i*steg*ST;b=noise.fractal(Vector((x*bs,y*bs,3)),1,2,5)*buckla if buckla else 0;v.append(P(x,y,(q[i,j]+b)/100+z0))
        if kant is not None:
            tata=np.concatenate([np.linspace(kant[i-1],kant[i],6,endpoint=False) for i in range(len(kant))]);rand=a&~nd.binary_erosion(a,np.ones((3,3)))
            for i,j in zip(*np.nonzero(rand)):
                e=tata[((tata-(j*steg*ST,i*steg*ST))**2).sum(1).argmin()];v[ix[i,j]]=P(e[0],e[1],v[ix[i,j]][2]-.02)
        for i in range(a.shape[0]-1):
            for j in range(a.shape[1]-1):
                t=(ix[i,j],ix[i+1,j],ix[i+1,j+1],ix[i,j+1])
                if min(t)>=0:f.append(t)
        return mesh(namn,v,f,m)
# ---------- riktlinjer ----------
class Guide:
    """Rader: (x,y, riktning i grader (0=höger, 90=nedåt), längd, bredd, färg). Värden däremellan vägs ihop."""
    def __init__(s,rader):
        s.p=np.array([r[:2] for r in rader],float);a=np.radians([r[2] for r in rader]);s.v=np.c_[np.cos(a),np.sin(a),[r[3] for r in rader],[r[4] for r in rader],[lin(r[5]) for r in rader]]
    def __call__(s,x,y):
        d=((s.p-(x,y))**2).sum(1)+4;w=d**-1.6;v=(s.v*w[:,None]).sum(0)/w.sum();t=v[:2]/max(np.hypot(*v[:2]),1e-6);return t,v[2],v[3],v[4:]
class Fjadrar:
    """Samlar fjädrar till ett enda nät. Färg och läge i fjädern sparas per punkt så att materialet kan rita skaft, strålar och mörk kant."""
    def __init__(s):s.v=[];s.f=[];s.farg=[];s.lage=[]
    def fjader(s,x,y,z,n,t,l,w,farg,lyft=.16,kupa=.22,spets=5,boj=0,nu=9,nv=13,fran=1.):
        """En fjäder med basen i (x,y,z), längs t på ytan med normal n. lyft = hur mycket spetsen reser sig."""
        n=np.array(n);T=np.array([*t,0.]);T-=n*(T@n);T/=np.linalg.norm(T);B=np.cross(n,T);b0=len(s.v);r=random.random();frö=random.uniform(0,99)
        jack=[(random.choice((-1,1)),random.uniform(.55,.95),random.uniform(.1,.35)) for _ in range(random.choice((0,1,1,2)))]
        for j in range(nv):
            v=j/(nv-1);bred=w/2*(min(1,v*2.6+.18)**.7)*max(0,1-v**spets)**.5*(1-.10*v)
            if j==nv-1:bred=w*.07
            for i in range(nu):
                u=-1+2*i/(nu-1);kant=1+noise.noise(Vector((frö,v*9,u*3)))*.10*abs(u)*fran
                for sd,vv,dj in jack:
                    if sd*u>.6 and abs(v-vv)<.05:kant-=dj*fran
                a=v*l-abs(u)**2*w*.10*(1 if v>.5 else 0);q=np.array([x,y,z])+T*a+B*(u*bred*kant+boj*l*v*v)+n*(l*(lyft*v-.35*lyft*v**3)-kupa*w*.5*u*u*(1-.4*v)+(.035*w if abs(u)<.1 else 0))
                s.v.append(P(q[0],q[1],q[2]/100));s.farg.append((*farg,1));s.lage.append((u*.5+.5,v,r,1))
        for j in range(nv-1):
            for i in range(nu-1):a=b0+j*nu+i;s.f.append((a,a+1,a+nu+1,a+nu))
    def bygg(s,namn,m):
        o=mesh(namn,s.v,s.f,m)
        for k,d in(('farg',s.farg),('lage',s.lage)):
            a=o.data.color_attributes.new(k,'FLOAT_COLOR','POINT');a.data.foreach_set('color',np.array(d,dtype='f').ravel())
        return o
    def tack(s,yta,mask,guide,tat=(.50,.80),lyft=.16,var=.12,kupa=.22,**kw):
        """Täcker masken med fjädrar som taktegel: tät lika stor som storleken i guiden säger."""
        Y,X=np.nonzero(mask);o=np.random.default_rng(3).permutation(len(Y));p=[];g=[];cel={}
        for i in o[:60000]:
            x,y=X[i]*ST,Y[i]*ST;t,l,w,c=guide(x,y);R=max(l*tat[0],w*tat[1]);k=(int(x//12),int(y//12));fri=True
            for a in range(-2,3):
                for b in range(-2,3):
                    for q in cel.get((k[0]+a,k[1]+b),()):
                        d=(x-q[0],y-q[1]);du=(d[0]*t[0]+d[1]*t[1])/(l*tat[0]);dv=(-d[0]*t[1]+d[1]*t[0])/(w*tat[1])
                        if du*du+dv*dv<1:fri=False;break
                    if not fri:break
                if not fri:break
            if fri:cel.setdefault(k,[]).append((x,y));p.append((x,y,t,l,w,c))
        for x,y,t,l,w,c in p:
            z,n=yta.vid(x,y);a=random.gauss(0,.10);t=(t[0]*math.cos(a)-t[1]*math.sin(a),t[0]*math.sin(a)+t[1]*math.cos(a));k=random.uniform(1-var,1+var)
            s.fjader(x-t[0]*l*.35,y-t[1]*l*.35,yta.vid(x-t[0]*l*.3,y-t[1]*l*.3)[0]-.2 if yta.vid(x-t[0]*l*.3,y-t[1]*l*.3)[0]>-8 else z-.4,n,t,l*k,w*k,np.clip(c*random.uniform(.78,1.2),0,1),lyft*random.uniform(.7,1.3),kupa,**kw)
        return len(p)
class Pals:
    """Päls eller hårlika fjädrar. Hårstråna sitter i tofsar som går ihop mot spetsen, det är det som ger liv."""
    def __init__(s):s.p=[];s.r=[];s.c=[];s.n=[]
    def tofs(s,yta,x,y,t,l,w,farg,topp,antal=16,lyft=2.2,nv=7,rad=.0016,ihop=.75,boj=.25,kaos=.12):
        """En tofs från (x,y) längs t: längd l, bredd w. farg vid roten, topp i spetsen (linjär RGB)."""
        b=random.gauss(0,boj);nx,ny=-t[1],t[0];lf=lyft*random.uniform(.6,1.5)
        for _ in range(antal):
            u=random.gauss(0,.42);r0=random.uniform(-.25,.15)*l;L=l*random.uniform(.72,1.1);g=random.gauss(0,kaos);ton=random.uniform(.6,1.35);z0=None
            for j in range(nv):
                v=j/(nv-1);sid=u*w*(1-ihop*v**1.4)+(b+g)*L*v*v;X=x+t[0]*(r0+L*v)+nx*sid;Y=y+t[1]*(r0+L*v)+ny*sid
                i_,j_=min(max(int(Y/ST),0),yta.n-1),min(max(int(X/ST),0),yta.n-1);z=yta.z[i_,j_]
                if z<-8:z=(z0 if z0 is not None else 6)-.25*L/nv           # utanför silhuetten: strået hänger kvar i luften
                z0=z;s.p.append(P(X,Y,(z+lf*(.15+v*1.1-.55*v*v)*(1-.35*abs(u)))/100));s.r.append(rad*(1-v**2.5*.85));q=min(1,v*1.25)**1.6
                s.c.append((*(np.clip((farg*(1-q)+topp*q)*ton,0,1)),1))
            s.n.append(nv)
    def tack(s,yta,mask,guide,tat=.42,toppar=(('#a9713f',.35),),**kw):
        """Täcker masken med tofsar. toppar: (färg, andel) som spetsarna får; resten blir en ljusare rotfärg."""
        Y,X=np.nonzero(mask);o=np.random.default_rng(3).permutation(len(Y));cel={};k=0
        for i in o[:90000]:
            x,y=X[i]*ST,Y[i]*ST;t,l,w,c=guide(x,y);R=w*tat;a=(int(x//8),int(y//8))
            if any((x-q[0])**2+(y-q[1])**2<R*R for e in range(-1,2) for f in range(-1,2) for q in cel.get((a[0]+e,a[1]+f),())):continue
            cel.setdefault(a,[]).append((x,y));k+=1;h=random.random();topp=c*1.7
            for fr,an in toppar:
                if h<an:topp=np.array(lin(fr));break
                h-=an
            g=random.gauss(0,.16);s.tofs(yta,x,y,(t[0]*math.cos(g)-t[1]*math.sin(g),t[0]*math.sin(g)+t[1]*math.cos(g)),l,w,c,topp,**kw)
        return k
    def bygg(s,namn,m):
        h=bpy.data.hair_curves.new(namn);h.add_curves(s.n);h.materials.append(M[m]);h.points.foreach_set('position',np.array(s.p,dtype='f').ravel());h.points.foreach_set('radius',np.array(s.r,dtype='f'))
        a=h.attributes.new('farg','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.array(s.c,dtype='f').ravel());o=bpy.data.objects.new(namn,h);U.S.collection.objects.link(o);return o
def palsmat(glans=.42):
    def f(N,n):
        c=N('Attribute',attribute_name='farg').outputs['Color']
        return N('BsdfPrincipled',{'Base Color':c,'Roughness':glans,'Specular IOR Level':.5,'Sheen Weight':.15}).outputs[0]
    return f
def fjadermat(kant='#0b0a07',glans=.30,skimmer='#2f7f78'):
    def f(N,n):
        c=N('VertexColor',layer_name='farg').outputs['Color'];s=N('SeparateColor',{'Color':N('VertexColor',layer_name='lage').outputs['Color']}).outputs
        u=ma(N,'ABSOLUTE',ma(N,'SUBTRACT',ma(N,'MULTIPLY',s[0],2.0),1.0),0);v=s[1];br=nz(N,30,3,.6)
        e=ma(N,'MAXIMUM',ma(N,'POWER',u,3.0),ma(N,'POWER',v,5.0));e=ma(N,'ADD',e,ma(N,'MULTIPLY',ma(N,'SUBTRACT',br,.5),.5));mork=ramp(N,e,[(.42,(0,0,0)),(.80,(1,1,1))])
        str_=ma(N,'SINE',ma(N,'MULTIPLY',ma(N,'SUBTRACT',ma(N,'MULTIPLY',v,1.0),ma(N,'MULTIPLY',u,.30)),85.0),0)          # strålarna
        sk=ramp(N,u,[(.02,(1,1,1)),(.13,(0,0,0))])
        k=mix(N,c,(0,0,0),ma(N,'MULTIPLY',ramp(N,str_,[(.2,(0,0,0)),(1,(1,1,1))]),.20));k=mix(N,k,lin('#d8cf9a'),ma(N,'MULTIPLY',sk,.16))
        k=mix(N,k,lin(kant),ma(N,'MULTIPLY',mork,.90));fac=N('LayerWeight',{'Blend':.35}).outputs['Facing'];k=mix(N,k,lin(skimmer),ma(N,'MULTIPLY',fac,.30))
        b=bump(N,str_,.35,.006);b=bump(N,br,.3,.006,b)
        return N('BsdfPrincipled',{'Base Color':k,'Roughness':.44,'Specular IOR Level':.55,'Normal':b,'Coat Weight':glans,'Coat Roughness':.28,'Sheen Weight':.12}).outputs[0]
    return f
