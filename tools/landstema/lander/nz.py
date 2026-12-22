"""Nya Zeeland: vit silverormbunke på svart, kiwi på mossig sten, svart läder med vit söm.
Ormbunken är egen: en krans av många blad längs kanten. Rita aldrig ett ensamt stående blad, det liknar skyddade idrottsmärken."""
from underlagg import *
from djur import *
NAMN=('Nya Zeeland','New Zealand');FORM='rund';NAMNRUTA=(88,72,312,140);RORLIGRUTA=(80,92,322,276)
OX,OY,SK=205,195,1.03                             # kiwin: mitt och skala
k=lambda pts:[(OX+q[0]*SK,OY+q[1]*SK,*q[2:]) for q in pts]
VRID=k([(30,34)])[0]                               # höften: runt den lutar kroppen när kiwin pickar
def lader(N,n):
    p=obj(N);v=N('TexVoronoi',{'Vector':N('VectorMath',{0:p,1:N('VectorMath',{0:N('TexNoise',{'Vector':p,'Scale':6,'Detail':3}).outputs[1],1:(.10,.10,0)},operation='MULTIPLY').outputs[0]},operation='ADD').outputs[0],'Scale':40},feature='DISTANCE_TO_EDGE').outputs['Distance']
    narv=ramp(N,v,[(0,(0,0,0)),(.16,(1,1,1))]);fl=nz(N,2.2,5,.6);bas=mix(N,lin('#17171a'),lin('#0b0b0d'),ramp(N,fl,[(.35,(0,0,0)),(.7,(1,1,1))]));bas=mix(N,lin('#030303'),bas,ma(N,'ADD',ma(N,'MULTIPLY',narv,.6),.4))
    slit=ramp(N,nz(N,1.4,6,.7),[(.56,(0,0,0)),(.75,(1,1,1))]);bas=mix(N,bas,lin('#3a332c'),ma(N,'MULTIPLY',slit,.45))
    b=bump(N,nz(N,1.6,2,.4),.35,.05);b=bump(N,narv,.30,.006,b);b=bump(N,nz(N,70,2),.18,.003,b);b=bump(N,img(N,'repor.png',.6),.4,.004,b)
    return N('BsdfPrincipled',{'Base Color':bas,'Roughness':.46,'Normal':b,'Coat Weight':.30,'Coat Roughness':.22,'Coat Normal':b}).outputs[0]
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
def trad(N,n):return N('BsdfPrincipled',{'Base Color':(*lin('#ded6c4'),1),'Roughness':.6,'Sheen Weight':.5,'Normal':bump(N,nz(N,60,2),.6,.006)}).outputs[0]
def silver(N,n,mork=0):
    # bladens silverundersida: pärlemor med lite metall
    r=N('NewGeometry').outputs['Random Per Island'];k_=N('VertexColor',layer_name='kant').outputs['Color'];c=ramp(N,ma(N,'FRACT',ma(N,'ADD',nz(N,5,4,.6,dist=1.2),r),0),[(0,lin('#f4f3ea')),(.35,lin('#d5dcd8')),(.6,lin('#fbf6e8')),(1,lin('#f4f3ea'))]);c=mix(N,c,(0,0,0),ma(N,'MULTIPLY',r,.16));c=mix(N,c,lin('#4a4c4a'),ma(N,'MULTIPLY',k_,.7))
    return N('BsdfPrincipled',{'Base Color':c,'Metallic':.35,'Roughness':.30,'Coat Weight':1.0,'Coat Roughness':.08,'Normal':bump(N,nz(N,24,3),.4,.012)}).outputs[0]
def benhud(N,n):
    v=N('TexVoronoi',{'Vector':obj(N),'Scale':46},feature='DISTANCE_TO_EDGE').outputs['Distance'];r=ramp(N,v,[(0,(0,0,0)),(.18,(1,1,1))]);c=mix(N,lin('#7a6653'),lin('#4d3d32'),nz(N,9,4));c=mix(N,lin('#1c1410'),c,r)
    return N('BsdfPrincipled',{'Base Color':c,'Roughness':.5,'Normal':bump(N,r,.6,.010),'Coat Weight':.25,'Coat Roughness':.3}).outputs[0]
MATERIAL=lambda:dict(morkplatta=emalj(('#121214','#050506'),False,.3),silver=silver,grafit=emalj(('#4a4d52','#1c1e22')),lader=lader,sten=sten,nabb=horn('#e3c7a8','#b98f74'),klo=horn('#4a4038','#1f1916'),fot=benhud,oga=blank('#070403'),trad=trad,pals=palsmat(),mossa=palsmat(.6),dun=lambda N,n:N('BsdfDiffuse',{'Color':(*lin('#1c140e'),1)}).outputs[0],
    fbla=emalj(('#16308a','#0a174f'),False,.3,0),fvit=emalj(('#f3eee2','#d9d0bd'),False,0.,0),frod=emalj(('#d01f2c','#9c0d18'),False,.15,0))
# ---------- kanten: ormbunksblad, vartannat vitt och vartannat i svärtat silver ----------
def kant():
    LL,at=outline(35);n=16;D=LL/n;V={'silver':([],[],[]),'grafit':([],[],[])};nerv=[]
    def pos(s,d,z):X,Y,a,b=at(s%LL);return X+a*d,Y+b*d,z
    for i in range(n):
        namn_='silver' if i%2 else 'grafit';v,f,kk=V[namn_];s0=i*D-4;L=D*1.42;b=random.uniform(-.8,.8)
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
# ---------- kiwin ----------
KROPP=[(75,6),(72,-18),(61,-40),(43,-55),(21,-61),(0,-57),(-17,-47),(-31,-38),(-46,-36),(-58,-30),(-66,-20),(-69,-9),(-63,0),(-52,5),(-40,13),(-26,25),(-8,33),(16,37),(40,39),(58,34),(70,22)]
LAR=[(-10,16),(10,8),(30,16),(32,34),(20,46),(2,49),(-10,38)]
# näbben: mittlinje med höjd och tjocklek (x,y,höjd,radie). Smala delar görs som rör, inte som uppblåst yta
NOS=[(-55,-15,.13,1.0),(-61,-13,.20,1.05),(-66,-9.5,.240,1.0),(-72.5,-1,.242,.86),(-79,11.5,.232,.70),(-85,25,.22,.55),(-88.6,34,.21,.47),(-89.8,37.5,.205,.38),(-90.2,39,.20,.18)]
UNDER=[(-53,-9,.12,.9),(-59,-7,.18,.92),(-64.5,-4,.215,.86),(-71,4.5,.215,.72),(-77.4,15.5,.203,.56),(-83.4,28,.19,.44),(-87.4,36,.18,.34),(-88.3,38,.18,.14)]
STEN=[(-52,70),(-30,63),(-6,66),(20,64),(48,65),(68,70),(76,79),(66,88),(30,92),(-14,92),(-46,88),(-58,79)]
M1,M2,GR,HU='#41332a','#332720','#6b5e51','#85786a'
RIKT=[ # x,y,riktning (åt vilket håll fjädern pekar),längd,bredd,färg
 (-66,-14,-20,5,3.4,HU),(-58,-26,-8,6,3.8,HU),(-46,-33,8,8,4.4,GR),(-55,-8,20,6,3.6,HU),(-54,2,38,7,4,HU),(-42,-14,24,9,5,GR),(-32,-34,14,11,5.6,GR),(-38,8,46,10,5.4,GR),(-26,-10,28,14,6.6,M1),
 (-18,-44,-14,14,6.6,M1),(2,-54,-2,17,7.4,M1),(22,-58,14,19,8,M2),(44,-52,34,20,8,M2),(62,-36,58,20,8,M2),(72,-12,78,20,8,M2),(74,10,98,18,7.6,M2),(-22,20,52,13,6.6,GR),(-4,-20,22,19,8,M1),(20,-28,30,21,8.6,M1),(46,-22,52,21,8.6,M1),
 (4,8,46,18,8,M1),(30,4,52,20,8.4,M1),(54,8,74,20,8.2,M1),(-6,30,58,14,7,GR),(18,34,66,15,7.4,M1),(44,36,78,16,7.6,M2),(64,26,96,16,7.4,M2)]
def symbol():
    falt('lader');LL,at=outline(65);ns=112;rorda('som',[[P(*at(LL*(i+.14+.72*t/6)/ns)[:2],.004+.016*math.sin(math.pi*t/6)**.6) for t in range(7)] for i in range(ns)],.0125,'trad',0,1,.10)
    ys=Yta();sm=ys.puff(mjuk(k(STEN)),.62,0,tak=13);ys.natmesh('sten','sten',1,0,1.6,.09,mjuk(k(STEN)))
    mo=Pals();gm=Guide([(*k([(a,78)])[0],-90+a*.5,3.4,3.0,c) for a,c in((-50,'#4c5a22'),(-20,'#5f6b2a'),(10,'#3f4d20'),(45,'#66702c'),(70,'#46521f'))])
    X,Y=np.meshgrid(np.arange(ys.n)*ST,np.arange(ys.n)*ST);fl=np.array([[noise.noise(Vector((x*.045,y*.07,1.5))) for x in np.arange(0,400,2)] for y in np.arange(0,400,2)]).repeat(4,0).repeat(4,1)
    mo.tack(ys,sm&(fl[:ys.n,:ys.n]>.02),gm,.42,(('#a3a548',.3),),antal=14,lyft=3.2,nv=4,rad=.0022,ihop=-.5,kaos=.4);mo.bygg('mossa','mossa')
    # benen står kvar när kroppen lutar sig
    for hx,hy,ax_,ay,fx,fy in((14,40,-12,60,-17,67),(48,34,47,57,44,66)):
        j=[(hx,hy,.17,1.35),((hx+ax_)/2+1,(hy+ay)/2-1,.19,1.12),(ax_+3,ay-3,.21,1.0),(ax_,ay,.22,1.22),((ax_+fx)/2,(ay+fy)/2,.21,1.05),(fx,fy,.20,1.1)]
        rorda('ben',[[(*P(*k([(a,b)])[0],z),r) for a,b,z,r in j]],.040,'fot',0,1,0)
        for a,l in((172,23),(150,20),(196,17),(20,8)):
            a=math.radians(a);pt=[]
            for t in range(9):
                q=t/8;x,yy=k([(fx+math.cos(a)*l*q,fy+math.sin(a)*l*q*.6+1)])[0];zz=max(ys.vid(x,yy)[0],3)/100;pt.append((*P(x,yy,zz+.030+.05*(1-q)**2),1.15-.55*q+(.10 if t%2 else 0)))
            rorda('ta',[pt],.027,'fot',0,1,0);e=pt[-1];d=(math.cos(a)*.052*SK,-math.sin(a)*.052*SK*.6)
            rorda('klo',[[(e[0]+d[0]*s,e[1]+d[1]*s,e[2]+.012*math.sin(math.pi*s)-.03*s,1-.8*s) for s in(-.1,.25,.5,.75,1)]],.017,'klo',0,1,0)
def rorlig():
    """Kroppen är en egen bild, så att kiwin kan luta sig och picka i appen."""
    y=Yta();y.puff(mjuk(k(KROPP)),.78,14,tak=36);y.puff(mjuk(k(LAR)),.75,24,5);y.slata(1.6);y.natmesh('kropp','dun',1,-.02)
    g=Guide([(*k([r[:2]])[0],*r[2:]) for r in RIKT]);p=Pals();n=p.tack(y,y.m,g,.36,(('#94673f',.16),('#7a5e47',.30),('#20160f',.24)),antal=20,lyft=2.6)
    ex,ey=k([(-55,-20)])[0];p.bygg('pals','pals');print('tofsar',n)
    for nm,l in(('undernabb',UNDER),('nabb',NOS)):rorda(nm,[[(*P(*k([q[:2]])[0],q[2]+.03),q[3]) for q in l]],.036,'nabb',0,1,0,6)
    fb=Pals()                                      # korta fjädrar över näbbfästet, annars ser näbben påklistrad ut
    for i in range(26):
        t=i/25;x,yy=k([(-60-3.5*math.sin(math.pi*t),-19+17*t)])[0];a_=math.radians(random.gauss(150-25*t,10));fb.tofs(y,x,yy,(math.cos(a_),math.sin(a_)),random.uniform(6,9),3.4,np.array(lin(HU))*.7,np.array(lin(HU)),14,random.uniform(8,10.5),6,.0016,.5,.2)
    fb.bygg('fastfjader','pals')
    ez=y.vid(ex,ey)[0]/100+.022;v=[];f=[];kula(v,f,P(ex,ey,ez),.031,.034,28,9);mesh('oga',v,f,'oga');rorda('ogonlock',[[P(ex+3.5*math.cos(2*math.pi*i/30),ey+3.2*math.sin(2*math.pi*i/30),ez+.004) for i in range(31)]],.009,'klo',0,1,.02)
    nx,ny=k([(-88.0,34)])[0];v=[];f=[];kula(v,f,P(nx,ny,.254),.008,.006,12,4);mesh('nasborre',v,f,'oga')
    mh=Pals()                                      # känselhåren runt näbben
    for i in range(16):
        x,yy=k([(-65+random.uniform(-2,3),-10+random.uniform(-7,7))])[0];a_=math.radians(random.uniform(118,205));mh.tofs(y,x,yy,(math.cos(a_),math.sin(a_)),random.uniform(12,24),1,np.array(lin('#3a2c22')),np.array(lin('#a08a70')),1,5,9,.0018,0,.5,0)
    mh.bygg('kanselhar','pals')
def ljus(sida):
    # svagt kantljus uppifrån, bara på fågeln, så att ryggen inte försvinner mot det svarta
    bara(lampa('rygg','AREA',(1.4,3.2,1.6),34,(1,.86,.70),1.2),lambda q:q.name in('pals','fastfjader'),'bara_fagel')
def skylt(i):namn(NAMN[i],.40,R=103)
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
    fx,fy,fw,fh=200,307,40,20;x0,y0=fx-fw/2,fy-fh/2;sam={};glas(ruta(fx,fy,fw,fh),.030,.004,'fbla',sam);e=fw/1200;plan={};nr=[0]
    def bit(pts,m,z):
        q=klipp([(x0+a*e,y0+b*e) for a,b in pts],x0,y0,x0+fw/2,y0+fh/2)
        if len(q)>2:v,f=plan.setdefault(m,([],[]));b=len(v);v.extend(P(*p,z) for p in q);f.append(tuple(range(b,b+len(q))))
    def streck(a,b,w,m,z,off=0):
        dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy);nx,ny=-dy/l,dx/l;bit([(a[0]+nx*(off+s*w/2),a[1]+ny*(off+s*w/2)) for a,s in((a,-1),(b,-1),(b,1),(a,1))],m,z)
    C=(300,150);H_=[(0,0),(600,0),(600,300),(0,300)]
    for a,b in(((0,0),(600,300)),((0,300),(600,0))):streck(a,b,60,'fvit',.0315+.0003*(a[1]>0))
    for h in H_:streck(C,h,20,'frod',.0325,10)
    streck((300,0),(300,300),100,'fvit',.0335);streck((0,150),(600,150),100,'fvit',.0338);streck((300,0),(300,300),60,'frod',.0345);streck((0,150),(600,150),60,'frod',.0348)   # aldrig två ytor på exakt samma höjd, då blir de svarta
    for m,(v,f) in plan.items():mesh('flik_'+m,v,f,m,False,[0]*len(v))
    st=lambda cx,cy,r:[(x0+(cx+r*(1 if i%2==0 else .382)*math.sin(math.pi*i/5))*e,y0+(cy-r*(1 if i%2==0 else .382)*math.cos(math.pi*i/5))*e) for i in range(10)]
    for cx,cy,r in((900,105,60),(745,245,60),(1050,215,55),(900,470,68)):glas(st(cx,cy,r*1.42),.036,-.004,'fvit',sam);glas(st(cx,cy,r),.040,-.006,'frod',sam)
    for m,(v,f,kk) in sam.items():mesh('flagga_'+m,v,f,m,True,kk)
    flaggram(fx,fy,fw,fh)
