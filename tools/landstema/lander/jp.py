"""Japan: asanoha i emalj, papperslykta från krogen, svart lack med guldstänk."""
import re
from underlagg import *
NAMN=('Japan','Japan');FORM='fyrkant';NAMNRUTA=(120,70,280,112);LAMPA=True
MATERIAL=lambda:dict(rod=emalj(('#e0281c','#8f0f0d')),morkplatta=emalj(('#7d1210','#3f0807')),vit=emalj(None,True),flagvit=emalj(('#f6efe0','#dfd3bb'),False,0.0),flagrod=emalj(('#d81a26','#a80a18'),False,.15),lack=lack,papper=papper,silke=silke)
BREDD,HÖJD=22.63,39.2;TRÅD=['M11.32 6.53L0 0M11.32 6.53L22.63 0M11.32 6.53L11.32 19.6M22.63 13.07L11.32 19.6M22.63 13.07L33.95 19.6M22.63 13.07L22.63 0M11.32 -6.53L0 0M11.32 -6.53L22.63 0M11.32 -6.53L11.32 -19.6M22.63 -13.07L11.32 -19.6M22.63 -13.07L33.95 -19.6M22.63 -13.07L22.63 0M0 0L22.63 0M0 0L11.32 19.6M11.32 19.6L22.63 0M0 0L11.32 -19.6M11.32 -19.6L22.63 0']
def papper(N,n):
    f=img(N,'fiber.png',.95);m=nz(N,4,5,.6);kant=N('VertexColor',layer_name='kant').outputs['Color']
    c=mix(N,lin('#d4331d'),lin('#a81a12'),ramp(N,m,[(.35,(0,0,0)),(.7,(1,1,1))]));c=mix(N,c,lin('#f0693a'),ramp(N,f,[(.50,(0,0,0)),(.8,(.55,.55,.55))]));c=mix(N,c,lin('#5d0c08'),ramp(N,f,[(.22,(.6,.6,.6)),(.46,(0,0,0))]))
    c=mix(N,c,lin('#3c0705'),ma(N,'MULTIPLY',kant,.75))
    b=bump(N,f,.8,.016);b=bump(N,ma(N,'ABSOLUTE',ma(N,'SUBTRACT',nz(N,7,3,.6,dist=.8),.5),0),1.0,.05,b)
    a=N('BsdfDiffuse',{'Color':c,'Normal':b}).outputs[0];t=N('BsdfTranslucent',{'Color':mix(N,mix(N,c,lin('#ff7a22'),.38),(.10,.01,.005),ma(N,'MULTIPLY',kant,.8)),'Normal':b}).outputs[0];g=N('BsdfGlossy',{'Color':(1,.8,.7,1),'Roughness':.42,'Normal':b}).outputs[0]
    x=N('MixShader',{0:.66,1:a,2:t}).outputs[0];return N('MixShader',{0:.035,1:x,2:g}).outputs[0]
def tal(d):
    r=[];
    for s in re.findall(r'M[^M]*',d):
        q=[float(t) for t in re.findall(r'-?\d*\.?\d+',s)];r.append(([(q[i],q[i+1]) for i in range(0,len(q),2)],'Z' in s))
    return r
def kant():
    L,at=outline(13+22);SK=41.5/HÖJD;nrep=round(L/(BREDD*SK));LL=L/nrep;sx=LL/BREDD
    def boj(x,y,i,j):
        X,Y,nx,ny=at(i*LL+x*sx);yy=y*SK;return X+nx*(yy+j[0]),Y+ny*(yy+j[0])
    samla={};jit=[(random.uniform(-.35,.35),) for _ in range(nrep)];tradar={}
    hh=19.6;ss=BREDD
    def V(i,r):return(i*ss+(ss/2 if r else 0),r*hh)
    for i in range(nrep):
        tri=[[V(0,0),V(1,0),V(0,1)],[V(0,1),(1.5*ss,hh),V(1,0)],[V(0,0),V(1,0),(.5*ss,-hh)],[(.5*ss,-hh),(1.5*ss,-hh),V(1,0)]]
        c=[(sum(p[0] for p in t)/3,sum(p[1] for p in t)/3) for t in tri]
        # varje triangel har tre glasbitar; färgen avgörs av vilket blad biten hör till
        for t,m in zip(tri,c):
            for a in range(3):
                p,q=t[a],t[(a+1)%3];horis=abs(p[1]-q[1])<.01
                mm='vit' if horis and abs(p[1])<.01 else 'morkplatta' if horis else ('rod' if (q[0]-p[0])*(q[1]-p[1])*(1 if (p[1]+q[1])>0 else -1)<0 else 'morkplatta')
                glas([boj(*w,i,jit[i]) for w in(p,q,m)],.022,.016,mm,samla)
        for d in TRÅD:
                for pts,z in tal(d):
                    for a,b in zip(pts,pts[1:]):
                        q=[boj(a[0]+(b[0]-a[0])*t/4,a[1]+(b[1]-a[1])*t/4,i,jit[i]) for t in range(5)]
                        key=tuple(sorted((tuple(round(u/1.2) for u in q[0]),tuple(round(u/1.2) for u in q[-1]))));tradar.setdefault(key,q)
    for m,(v,f,k) in samla.items():mesh('glas_'+m,v,f,m,True,k)
    rorda('trad',list(tradar.values()),.0088,'brass',.020,1.5)
    # lödpunkter där trådarna möts
    kn={}
    for q in tradar.values():
        for e in(q[0],q[-1]):kn.setdefault((round(e[0]/2),round(e[1]/2)),[]).append(e)
    v=[];f=[]
    for es in kn.values():
        if len(es)>=5:
            x=sum(e[0] for e in es)/len(es);y=sum(e[1] for e in es)/len(es);kula(v,f,P(x,y,.018),.023*random.uniform(.85,1.15),.026)
    mesh('lod',v,f,'brass')
def symbol():
    falt('lack')
    CX,CY=200,203;HL,BR,DJ=55,53,.60   # halv höjd, halv bredd, djup
    def prof(t):                       # t -1..1 uppifrån och ned -> radie 0..1
        return (1-abs(t)**2.7*.50)
    nv=11;v=[];f=[];k=[];U=72;ringar=[]
    rows=[]
    for i in range(nv):
        for s in range(9):rows.append((i+s/9,s/9))
    rows.append((nv,1.0))
    for r,(q,s) in enumerate(rows):
        t=-1+2*q/nv;s=s%1;buk=math.sin(math.pi*s)**.55 if 0<s<1 else 0;R=BR*prof(t)*(1-.052*(1-buk))
        for u in range(U+1):
            a=math.pi*(u/U);w=noise.noise(Vector((math.cos(a)*3.1,q*2.3,math.sin(a)*2)))*1.1*buk
            x=CX-(R+w)*math.cos(a);y=CY+t*HL+noise.noise(Vector((math.cos(a)*2,q,5)))*.7;v.append(P(x,y,.012+(R+w)/100*DJ*math.sin(a)));k.append((1-buk)**2)
    for r in range(len(rows)-1):
        for u in range(U):a=r*(U+1)+u;f.append((a,a+U+1,a+U+2,a+1))
    mesh('papper',v,f,'papper',True,k)
    def halvring(y,R,z=0,n=40):return[P(CX-R*math.cos(math.pi*i/n),y,.012+z+R/100*DJ*math.sin(math.pi*i/n)) for i in range(n+1)]
    rorda('spant',[halvring(CY-HL+2*HL*i/nv,BR*prof(-1+2*i/nv)*.945) for i in range(1,nv)],.0055,'svart',0,1,.05)
    def rot(namn,pr,m,U=48):
        v=[];f=[]
        for y,R in pr:
            for u in range(U+1):a=math.pi*u/U;v.append(P(CX-R*math.cos(a),y,.012+R/100*DJ*math.sin(a)))
        for r in range(len(pr)-1):
            for u in range(U):a=r*(U+1)+u;f.append((a,a+U+1,a+U+2,a+1))
        return mesh(namn,v,f,m)
    rt=BR*prof(1)
    for sgn in(-1,1):
        y0=CY+sgn*HL
        rot(f'lock{sgn}',[(y0-sgn*1,0),(y0-sgn*1.5,rt+1.5),(y0+sgn*1,rt+3),(y0+sgn*3,rt+2.4),(y0+sgn*10,rt+.5),(y0+sgn*12,rt-1.5),(y0+sgn*12.6,0)],'svart')
        for yy,RR in((y0+sgn*.6,rt+3.3),(y0+sgn*10.6,rt+.6)):rorda(f'band{sgn}{yy}',[halvring(yy,RR)],.0135,'brass',0,1,.03)
    # krok, kula och tofs
    top=CY-HL-12
    rorda('krok',[[P(CX+x*1.0,top+y,.05+z) for x,y,z in[(0,1,.05),(0,-4,.05),(1.5,-7,.05),(5,-9,.05),(7,-13,.05),(5,-17.5,.05),(0,-19,.05),(-5,-17,.05),(-6.5,-13.5,.05)]]],.017,'brass',0,1,.02)
    bot=CY+HL+12.6
    tr=[]
    for i in range(46):
        a=random.uniform(-1,1);z=.06*math.sqrt(max(0,1-a*a))*random.uniform(.5,1);l=random.uniform(12,14.5)
        tr.append([P(CX+a*(1.6+2.6*min(1,t*1.6))+random.gauss(0,.15),bot+4+t*l,.03+z*(.6+.4*t)) for t in[0,.15,.35,.6,.8,1]])
    rorda('tofs',tr,.0042,'silke',0,1,.2,1);v=[];f=[];kula(v,f,P(CX,bot+3,.02),.042,.075,20,8);mesh('parla',v,f,'brass')
    rorda('knut',[[P(CX-2.6,bot+6.2,.05),P(CX,bot+6.5,.095),P(CX+2.6,bot+6.2,.05)]],.011,'brass')
def skylt(i):namn(NAMN[i])
def flagga():
    fx,fy,fw,fh=200,311,34,22.6
    sam={};glas(ruta(fx,fy,fw,fh),.030,.006,'flagvit',sam)
    glas([(fx+6.7*math.cos(2*math.pi*i/28),fy+6.7*math.sin(2*math.pi*i/28)) for i in range(28)],.034,-.010,'flagrod',sam)
    for m,(v2,f2,k2) in sam.items():mesh('flagga_'+m,v2,f2,m,True,k2)
    flaggram(fx,fy,fw,fh)
def ljus(sida):
    sken=lampa('sken','POINT',(0,-.06,.42),3.4,(1,.30,.10),.25);sken.visible_glossy=False;bara(sken,lambda q:q.name=='falt','lackytan')
    for dy,e in((-.22,3.4),(.0,.9),(.28,.15)):lampa('lampa%.1f'%dy,'POINT',(0,-.01+dy,.085),e,(1,.56,.20),.05)
