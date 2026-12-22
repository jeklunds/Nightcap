"""PROV, inte i spelet: kea som visar hur vanliga fjädrar görs. Silverormbunke i emalj, kea på en sten, mörkgrönt läder med söm. Kean har snott en nyckel."""
from underlagg import *
from djur import *
NAMN=('Nya Zeeland','New Zealand');FORM='rund';NAMNRUTA=(95,72,305,135);RORLIGRUTA=(95,150,150,262)
OX,OY,SK=205,199,.90                              # kean: mitt och skala
k=lambda pts:[(OX+q[0]*SK,OY+q[1]*SK,*q[2:]) for q in pts]
def lader(N,n):
    p=obj(N);v=N('TexVoronoi',{'Vector':N('VectorMath',{0:p,1:N('VectorMath',{0:N('TexNoise',{'Vector':p,'Scale':6,'Detail':3}).outputs[1],1:(.10,.10,0)},operation='MULTIPLY').outputs[0]},operation='ADD').outputs[0],'Scale':19},feature='DISTANCE_TO_EDGE').outputs['Distance']
    narv=ramp(N,v,[(0,(0,0,0)),(.16,(1,1,1))]);fl=nz(N,2.2,5,.6);bas=mix(N,lin('#123a2a'),lin('#0a2219'),ramp(N,fl,[(.35,(0,0,0)),(.7,(1,1,1))]));bas=mix(N,lin('#04100b'),bas,ma(N,'ADD',ma(N,'MULTIPLY',narv,.6),.4))
    slit=ramp(N,nz(N,1.4,6,.7),[(.56,(0,0,0)),(.75,(1,1,1))]);bas=mix(N,bas,lin('#3d5a3a'),ma(N,'MULTIPLY',slit,.45))
    b=bump(N,nz(N,1.6,2,.4),.35,.05);b=bump(N,narv,.55,.012,b);b=bump(N,nz(N,70,2),.18,.003,b);b=bump(N,img(N,'repor.png',.6),.4,.004,b)
    return N('BsdfPrincipled',{'Base Color':bas,'Roughness':.40,'Normal':b,'Coat Weight':.30,'Coat Roughness':.22,'Coat Normal':b}).outputs[0]
def sten(N,n):
    fl=nz(N,3,6,.65);bas=mix(N,lin('#6d6f68'),lin('#34363a'),ramp(N,fl,[(.35,(0,0,0)),(.65,(1,1,1))]));ad=N('TexNoise',{'Vector':N('Mapping',{'Vector':obj(N),'Scale':(2,11,6),'Rotation':(0,0,.35)}).outputs[0],'Scale':1.6,'Detail':5}).outputs[0]
    bas=mix(N,bas,lin('#a5a396'),ramp(N,ad,[(.58,(0,0,0)),(.63,(.7,.7,.7)),(.68,(0,0,0))]));lav=ma(N,'MULTIPLY',ramp(N,nz(N,5,6,.7,dist=.5),[(.55,(0,0,0)),(.60,(1,1,1))]),ramp(N,nz(N,22,3),[(.40,(0,0,0)),(.5,(1,1,1))]));bas=mix(N,bas,lin('#a9a24a'),ma(N,'MULTIPLY',lav,.85))
    b=bump(N,nz(N,6,8,.7),1.0,.06);b=bump(N,ad,.5,.02,b);b=bump(N,lav,.7,.012,b);return N('BsdfPrincipled',{'Base Color':bas,'Roughness':.72,'Normal':b,'Coat Weight':.12,'Coat Roughness':.35}).outputs[0]
def horn(a,b_):
    def f(N,n):
        fl=N('TexNoise',{'Vector':N('Mapping',{'Vector':obj(N),'Scale':(4,1.6,3),'Rotation':(0,0,-.7)}).outputs[0],'Scale':6,'Detail':5}).outputs[0];ao=N('AmbientOcclusion',{'Distance':.05},samples=6).outputs['AO']
        c=mix(N,lin(a),lin(b_),ramp(N,fl,[(.36,(0,0,0)),(.66,(1,1,1))]));c=mix(N,(.008,.006,.005),c,ramp(N,ao,[(.25,(0,0,0)),(.8,(1,1,1))]));b=bump(N,fl,.35,.012);b=bump(N,img(N,'repor.png',1.4),.4,.004,b)
        return N('BsdfPrincipled',{'Base Color':c,'Roughness':.36,'Normal':b,'Coat Weight':.6,'Coat Roughness':.14}).outputs[0]
    return f
def blank(c,ro=.05):return lambda N,n:N('BsdfPrincipled',{'Base Color':(*lin(c),1),'Roughness':ro,'Coat Weight':1.0,'Coat Roughness':.02}).outputs[0]
def trad(N,n):return N('BsdfPrincipled',{'Base Color':(*lin('#c9ab6c'),1),'Roughness':.6,'Sheen Weight':.5,'Normal':bump(N,nz(N,60,2),.6,.006)}).outputs[0]
def silver(N,n):
    # bladens silverundersida: pärlemor med lite metall
    r=N('NewGeometry').outputs['Random Per Island'];k_=N('VertexColor',layer_name='kant').outputs['Color'];c=ramp(N,ma(N,'FRACT',ma(N,'ADD',nz(N,5,4,.6,dist=1.2),r),0),[(0,lin('#dfe6df')),(.35,lin('#b9cfc6')),(.6,lin('#e9e4d2')),(1,lin('#dfe6df'))]);c=mix(N,c,(0,0,0),ma(N,'MULTIPLY',r,.25));c=mix(N,c,lin('#36433c'),ma(N,'MULTIPLY',k_,.7))
    return N('BsdfPrincipled',{'Base Color':c,'Metallic':.55,'Roughness':.30,'Coat Weight':1.0,'Coat Roughness':.08,'Normal':bump(N,nz(N,24,3),.4,.012)}).outputs[0]
MATERIAL=lambda:dict(morkplatta=emalj(('#0d2019','#050d0a')),gron=emalj(('#4f9a55','#1c5a33')),silver=silver,lader=lader,sten=sten,nabb=horn('#4a4640','#1d1a19'),nabbgul=horn('#c98a1e','#6e4a16'),fot=horn('#6b655a','#34302b'),oga=blank('#140a05'),iris=blank('#c98a1c',.2),trad=trad,fjader=fjadermat(),dun=lambda N,n:N('BsdfDiffuse',{'Color':(*lin('#15140c'),1)}).outputs[0],
    fbla=emalj(('#16308a','#0a174f'),False,.3),fvit=emalj(('#f3eee2','#d9d0bd'),False,0.),frod=emalj(('#d01f2c','#9c0d18'),False,.15))
# ---------- kanten: ormbunksblad, vartannat silver (undersidan) och vartannat grönt ----------
def kant():
    LL,at=outline(35);n=16;D=LL/n;V={'silver':([],[],[]),'gron':([],[],[])};nerv=[]
    def pos(s,d,z):X,Y,a,b=at(s%LL);return X+a*d,Y+b*d,z
    for i in range(n):
        namn_='silver' if i%2 else 'gron';v,f,kk=V[namn_];s0=i*D-4;L=D*1.42;b=random.uniform(-.8,.8)
        ax=lambda t:(s0+L*t,-10+23*t-7*t*t+b*t,2.2+7.5*t)           # bladets mittnerv: spetsen reser sig över nästa blads fäste
        nerv.append([P(*pos(*ax(t/24))[:2],pos(*ax(t/24))[2]/100+.004) for t in range(25)])
        np_=19
        for j in range(np_+1):
            t=.05+.93*j/np_;l=20.5*(math.sin(math.pi*min(1,(.20+.80*t)))**.85)*(1-.18*t)+1.6;s,d,z=ax(t);s2,d2,_=ax(min(1,t+.01));rikt=math.atan2(d2-d,s2-s)
            for sd in((-1,1) if j<np_ else (0,)):
                a=rikt+sd*math.radians(66-20*t+random.gauss(0,2));w=L/np_*1.12*(1-.35*t);b0=len(v);NU,NV=5,16
                for q in range(NV):
                    h=q/(NV-1);br=w/2*(min(1,h*5+.35))*max(.03,(1-h**2.2))*(1+.20*math.sin(h*NV*math.pi*.98));a2=a-sd*.22*h*h
                    for p in range(NU):
                        u=-1+p/2;x=s+math.cos(a2)*l*h-math.sin(a2)*u*br;y=d+math.sin(a2)*l*h+math.cos(a2)*u*br
                        X,Y,Z=pos(x,y,z+1.6*h-2.6*h*h+abs(u)*.55*br-(0 if p!=2 else .3));v.append(P(X,Y,Z/100));kk.append(max(0,1-h*4)*.8+(abs(u)>.9)*.25)
                for q in range(NV-1):
                    for p in range(NU-1):e=b0+q*NU+p;f.append((e,e+NU,e+NU+1,e+1))
    for m,(v,f,kk) in V.items():
        o=mesh('blad_'+m,v,f,m,True,kk);o.modifiers.new('t','SOLIDIFY').thickness=.006
    rorda('nerv',nerv,.0095,'brass',0,1,.05)
# ---------- kean ----------
KROPP=[(-20,-84),(-36,-79),(-46,-68),(-47,-56),(-42,-45),(-44,-33),(-49,-16),(-49,4),(-43,24),(-32,40),(-18,50),(2,56),(18,62),(34,66),(46,58),(47,36),(42,10),(32,-14),(20,-34),(8,-52),(2,-68),(-7,-80)]
VINGE=[(-22,-30),(-6,-40),(12,-36),(28,-18),(40,4),(49,30),(56,54),(63,80,1),(48,70),(30,56),(10,40),(-8,22),(-20,2),(-26,-16)]
LAR=[(-22,26),(-2,22),(12,34),(10,52),(-2,63),(-16,60),(-26,44)]
NOS=[(-43,-71,1),(-54,-73),(-66,-67),(-75,-55),(-79,-41),(-78,-28),(-74.5,-19,1),(-71,-31),(-65,-42),(-57,-48),(-46,-52,1)]
UNDER=[(-45,-55,1),(-56,-51),(-64,-43),(-67,-36,1),(-60,-34),(-51,-38),(-43,-45,1)]
STEN=[(-62,62),(-44,55),(-22,57),(4,60),(24,62),(38,70),(43,82),(36,94),(8,98),(-28,98),(-58,93),(-68,80)]
B='#6b6a34';BM='#54512b';G='#74883a';GM='#4f6a34'
RIKT=[ # x,y,riktning,längd,bredd,färg
 (-44,-66,20,4.2,3.6,'#5d5838'),(-34,-78,-8,4.6,3.8,'#6f6b3e'),(-20,-82,18,5.4,4.4,'#716d3c'),(-8,-74,52,6.2,5,'#6d6a36'),(-34,-62,35,4.0,3.4,'#3d3a27'),(-40,-52,70,4.6,3.8,'#4a462c'),(-26,-56,62,6,4.8,'#625e34'),(-10,-58,66,7,5.6,B),(2,-60,66,7.4,5.8,B),
 (-38,-38,96,7,5.8,BM),(-20,-38,84,7.6,6.2,B),(0,-40,68,8,6.6,G),(-46,-14,100,8.2,7,BM),(-32,-10,92,8.8,7.4,B),(-46,8,94,8.8,7.4,BM),(-34,14,84,9,7.6,B),(-38,30,66,8.6,7.2,BM),(-22,34,62,8.8,7.2,B),(-14,48,50,8.4,6.8,BM),(10,54,34,9,7,BM),(34,62,38,10,7.4,'#8a4a22'),(44,40,60,10,7.6,GM),(36,0,62,10,7.6,G),(20,-28,58,9,7,G)]
VRIKT=[(-16,-28,78,8,7.4,G),(4,-36,62,8.4,7.6,G),(-20,-8,72,8.8,8,'#7d8c3a'),(0,-16,60,10,9,G),(20,-22,58,10,8.8,'#6f8a40'),(-8,8,58,10.5,9,'#708238'),(14,4,56,12.5,10.4,G),(34,4,62,12.5,10,GM),(8,26,50,13,10,'#66803c'),(30,28,56,15,11,GM),(44,40,62,15,10,GM)]
def symbol():
    falt('lader');LL,at=outline(65);ns=112;rorda('som',[[P(*(lambda q:(q[0],q[1]))(at(LL*(i+.14+.72*t/6)/ns)),.004+.016*math.sin(math.pi*t/6)**.6) for t in range(7)] for i in range(ns)],.0125,'trad',0,1,.10)
    ys=Yta();ys.puff(mjuk(k(STEN)),.62,0,tak=15);ys.natmesh('sten',"sten",1,0,1.5,.09)
    # kroppen
    y=Yta();kr=y.puff(mjuk(k(KROPP)),.80,9,tak=30);y.puff(mjuk(k(LAR)),.8,20,4);y.slata(1.4)
    kropp=y.m.copy();y.natmesh('kropp','dun',1,-.012)
    v=Yta();vm=v.puff(mjuk(k(VINGE)),.45,0,tak=9);v.slata(1)
    pa=vm&kropp;v.z=np.where(vm,v.z*.8+np.where(kropp,y.z,nd.maximum_filter(np.where(kropp,y.z,-9),41)*.9)+1.0,-9);v.z=np.where(vm,np.maximum(v.z,14),-9);v.slata(2);v.natmesh('vinge','dun',1,-.02)
    F=Fjadrar();g=Guide([(*k([r[:2]])[0],*r[2:]) for r in RIKT]);gv=Guide([(*k([r[:2]])[0],*r[2:]) for r in VRIKT])
    # stjärt: breda fjädrar under vingen
    for i,(x,yy,a,l,w) in enumerate([(26,50,40,44,12),(30,48,44,48,12.5),(33,46,48,51,13),(36,44,52,52,13),(38,40,56,52,12.5),(39,36,60,50,12)]):
        a=math.radians(a);p=k([(x,yy)])[0];F.fjader(*p,11+i*1.0,(.10,-.05,1),(math.cos(a),math.sin(a)),l*SK,w*SK,np.array(lin(('#3f5a3a','#486a48','#3e6656')[i%3])),.02,.16,9,0,11,22,.6)
    # den orangeröda undersidan som skymtar under vingkanten
    for i in range(9):
        t=i/8;x,yy=-14+t*50,20+t*40;p=k([(x,yy)])[0];a=math.radians(66-t*18);z=y.vid(*p)[0];F.fjader(*p,(z if z>-8 else 12)+1.5,(-.15,.25,1),(math.cos(a),math.sin(a)),(12+4*t)*SK,8*SK,np.array(lin(('#d2551b','#c03a18')[i%2])),.10,.2,6)
    antal=F.tack(y,kropp&~nd.binary_erosion(vm,iterations=10),g,lyft=.15)
    # handpennor och armpennor, sedan täckare i rader ovanpå
    for i in range(8):
        t=i/7;x,yy=2+t*26,16-t*22;a=math.radians(51+t*9);l=52+t*20;p=k([(x,yy)])[0];z=v.vid(*p)[0];F.fjader(*p,z-1+i*.45,(.05,-.02,1),(math.cos(a),math.sin(a)),l*SK,11.5*SK,np.array(lin(('#3f6a55','#3c6f68','#46693f','#557a3f')[min(3,i//2)])),.03,.2,8,0,11,24,.5)
    antal+=F.tack(v,vm&(np.add.outer(np.arange(v.n)*ST,np.arange(v.n)*ST*.62)<(OY+30*SK)+.62*(OX+20*SK)),gv,(.52,.82),.17)
    F.bygg('fjadrar','fjader');print('fjädrar',antal)
    # näbb, nos och öga
    n1=Yta();n1.puff(mjuk(k(UNDER)),.8,14);n1.natmesh('undernabb','nabbgul',1)
    n2=Yta();n2.puff(mjuk(k(NOS)),1.0,16);n2.slata(.6);n2.natmesh('nabb','nabb',1)
    ex,ey=k([(-34,-65)])[0];ez=y.vid(ex,ey)[0]/100;v_=[];f_=[];kula(v_,f_,P(ex,ey,ez+.004),.046,.05,28,9);mesh('oga',v_,f_,'oga')
    ring=lambda r,z:[P(ex+r*math.cos(2*math.pi*i/40),ey+r*.94*math.sin(2*math.pi*i/40),ez+z) for i in range(41)];rorda('iris',[ring(4.7,.016)],.009,'iris',0,1,0);rorda('lock',[ring(6.1,.010)],.013,'nabb',0,1,.02)
    nx,ny=k([(-48,-68)])[0];nzh=n2.vid(nx,ny)[0]/100;v_=[];f_=[];kula(v_,f_,P(nx,ny,nzh-.004),.017,.010,16,5);mesh('nasborre',v_,f_,'oga')
    # fötter som greppar stenen
    for fx,fy in((-14,60),(4,63)):
        for a,l in((150,15),(118,17),(86,15),(35,8)):
            a=math.radians(a);pt=[]
            for t in range(9):
                q=t/8;x,yy=k([(fx+math.cos(a)*l*q,fy+math.sin(a)*l*q*.72)])[0];zz=ys.vid(x,yy)[0];pt.append(P(x,yy,max(zz,3)/100+.030+.035*math.sin(math.pi*min(1,q*1.15))-.02*q))
            rorda('ta',[pt[:8]],.027,'fot',0,1,.05);rorda('klo',[[Vector(pt[7])*(1-s)+Vector(P(*[(c1) for c1 in (k([(fx+math.cos(a)*(l+4.5),fy+math.sin(a)*(l+4.5)*.72)])[0])],max(0,Vector(pt[7]).z-.05)))*s for s in(0,.4,.75,1)]],.014,'nabb',0,1,.02)
        x,yy=k([(fx,fy)])[0];rorda('ben',[[P(x+1,yy-9,.24),P(x,yy-3,.22),P(x,yy+1,.20)]],.036,'fot',0,1,.03)
# ---------- nyckeln: egen bild, så att den kan gunga i appen ----------
FAST=k([(-71,-27)])[0]
def rorlig():
    x,y=FAST;c=lambda cx,cy,r,z=.30,a0=0,a1=360,n=40:[P(cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cy+r*math.sin(math.radians(a0+(a1-a0)*i/n)),z) for i in range(n+1)]
    rorda('ringen',[c(x,y+5.5,6.2)],.0085,'brass',0,1,0);y0=y+19
    rorda('ogla',[c(x,y0,7.6)],.019,'brass',0,1,0);rorda('skaft',[[P(x,y0+7.4,.30),P(x,y0+41,.30)]],.021,'brass',0,1,0)
    for yy,r in((y0+9.5,.031),(y0+13,.026),(y0+36,.027)):rorda('vulst',[[P(x,yy-.9,.30),P(x,yy+.9,.30)]],r,'brass',0,1,0)
    for yy,l in((y0+31,8.5),(y0+34.6,6.2),(y0+38.6,9)):rorda('tand',[[P(x,yy,.30),P(x-l,yy,.30)]],.017,'brass',0,1,0)
def skylt(i):namn(NAMN[i],.36,R=100)
# ---------- flaggan ----------
def klipp(p,x0,y0,x1,y1):
    for ax,g,sg in((0,x0,1),(0,x1,-1),(1,y0,1),(1,y1,-1)):
        r=[]
        for i,a in enumerate(p):
            b=p[i-1];ia=(a[ax]-g)*sg>=0;ib=(b[ax]-g)*sg>=0
            if ia!=ib:t=(g-b[ax])/(a[ax]-b[ax]);r.append((b[0]+(a[0]-b[0])*t,b[1]+(a[1]-b[1])*t))
            if ia:r.append(a)
        p=r
        if not p:return p
    return p
def flagga():
    fx,fy,fw,fh=200,306,42,21;x0,y0=fx-fw/2,fy-fh/2;sam={};glas(ruta(fx,fy,fw,fh),.030,.004,'fbla',sam);e=fw/1200;plan={};nr=[0]
    def bit(pts,m,z):
        q=klipp([(x0+a*e,y0+b*e) for a,b in pts],x0,y0,x0+fw/2,y0+fh/2)
        if len(q)>2:v,f=plan.setdefault(m,([],[]));b=len(v);v.extend(P(*p,z) for p in q);f.append(tuple(range(b,b+len(q))))
    def streck(a,b,w,m,z,off=0):
        dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy);nx,ny=-dy/l,dx/l;bit([(a[0]+nx*(off+s*w/2),a[1]+ny*(off+s*w/2)) for a,s in((a,-1),(b,-1),(b,1),(a,1))],m,z)
    C=(300,150);H_=[(0,0),(600,0),(600,300),(0,300)]
    for a,b in(((0,0),(600,300)),((0,300),(600,0))):streck(a,b,60,'fvit',.0315)
    for h in H_:streck(C,h,20,'frod',.0325,10)
    streck((300,0),(300,300),100,'fvit',.0335);streck((0,150),(600,150),100,'fvit',.0335);streck((300,0),(300,300),60,'frod',.0345);streck((0,150),(600,150),60,'frod',.0345)
    for m,(v,f) in plan.items():mesh('flik_'+m,v,f,m,False,[0]*len(v))
    st=lambda cx,cy,r:[(x0+(cx+r*(1 if i%2==0 else .382)*math.sin(math.pi*i/5))*e,y0+(cy-r*(1 if i%2==0 else .382)*math.cos(math.pi*i/5))*e) for i in range(10)]
    for cx,cy,r in((900,105,60),(745,245,60),(1050,215,55),(900,470,68)):glas(st(cx,cy,r*1.42),.036,-.004,'fvit',sam);glas(st(cx,cy,r),.040,-.006,'frod',sam)
    for m,(v,f,kk) in sam.items():mesh('flagga_'+m,v,f,m,True,kk)
    flaggram(fx,fy,fw,fh)
