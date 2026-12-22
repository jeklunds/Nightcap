"""Gemensam verkstad för alla länders underlägg: form, material, delar, ljus och rendering.
Ett land är en fil i lander/. Läs docs/landsguide.md först. Körs med rendera.py."""
import bpy,math,random,os
from mathutils import Vector,noise
H=os.path.dirname(os.path.abspath(__file__))+'/'
TYPSNITT=H+'../../fonts/young-serif.ttf'
S=None;M={};FORM='fyrkant'
P=lambda x,y,z=0:((x-200)/100,-(y-200)/100,z)      # ritmått 0..400 med y nedåt -> scenmått
def ny_scen(form,fro=7):
    """Tom scen. form: 'fyrkant' (rundade hörn) eller 'rund'."""
    global S,FORM
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;FORM=form;M.clear();random.seed(fro)
    for k,f in dict(brass=brass,brasst=lambda N,n:brass(N,n,1.3,.005,22),tra=tra,svart=svart).items():M[k]=mat(k,f)
def material(**kw):
    """Landets egna material: namn=funktion(N,n) som ger en shader."""
    for k,f in kw.items():M[k]=mat(k,f)
# ---------- formen som kanten följer ----------
def outline(inset,w=384,r=86):
    """Längd och at(s) -> x,y,normal för formen, inskjuten med inset."""
    if FORM=='rund':
        R=192-inset
        def rund(s):
            t=s/R-math.pi/2;return 200+R*math.cos(t),200+R*math.sin(t),math.cos(t),math.sin(t)
        return 2*math.pi*R,rund
    w-=2*inset;r=max(1,r-inset);a=w/2-r;q=math.pi*r/2
    seg=[(2*a,0,-a,-a-r,1,0),(q,1,a,-a,-90,0),(2*a,0,a+r,-a,0,1),(q,1,a,a,0,0),(2*a,0,a,a+r,-1,0),(q,1,-a,a,90,0),(2*a,0,-a-r,a,0,-1),(q,1,-a,-a,180,0)]
    L=sum(s[0] for s in seg)
    def at(s):
        s%=L
        for l,k,x,y,u,v in seg:
            if s<=l:
                if not k:return 200+x+u*s,200+y+v*s,v,-u
                t=math.radians(u+90*s/l);return 200+x+r*math.cos(t),200+y+r*math.sin(t),math.cos(t),math.sin(t)
            s-=l
        return at(0)
    return L,at
# ---------- material ----------
def mat(namn,bygg):
    m=bpy.data.materials.new(namn);m.use_nodes=True;n=m.node_tree;n.nodes.clear();out=n.nodes.new('ShaderNodeOutputMaterial')
    def N(t,inp={},**kw):
        x=n.nodes.new('ShaderNode'+t)
        for k,v in kw.items():setattr(x,k,v)
        for k,v in inp.items():
            s=x.inputs[k]
            if hasattr(v,'is_output') or isinstance(v,bpy.types.NodeSocket):n.links.new(v,s)
            else:s.default_value=v
        return x
    n.links.new(bygg(N,n),out.inputs[0]);return m
def ramp(N,fac,stops):
    r=N('ValToRGB',{'Fac':fac});e=r.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for q,(p,c) in zip(e,stops):q.position=p;q.color=(*c,1) if len(c)==3 else c
    return r.outputs['Color']
def lin(h):return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/3294 for i in(1,3,5))
def obj(N):return N('NewGeometry').outputs['Position']
def nz(N,sc,det=4,rough=.55,vec=None,dist=0):return N('TexNoise',{'Vector':vec or obj(N),'Scale':sc,'Detail':det,'Roughness':rough,'Distortion':dist}).outputs[0]
def img(N,f,sc,non=True):
    v=N('Mapping',{'Vector':obj(N),'Scale':(sc,sc,sc),'Location':(.5,.5,0)}).outputs[0];i=N('TexImage',{'Vector':v});i.image=bpy.data.images.load(H+'tex/'+f,check_existing=True)
    if non:i.image.colorspace_settings.name='Non-Color'
    return i.outputs['Color']
def bump(N,h,st,di,nrm=None):
    d={'Height':h,'Strength':st,'Distance':di}
    if nrm:d['Normal']=nrm
    return N('Bump',d).outputs[0]
def mix(N,a,b,f,mode='MIX'):
    x=N('MixRGB',{'Fac':f,'Color1':a if not isinstance(a,tuple) else (*a,1),'Color2':b if not isinstance(b,tuple) else (*b,1)},blend_type=mode);return x.outputs[0]
def ma(N,op,a,b):return N('Math',{0:a,1:b},operation=op).outputs[0]
def brass(N,n,slit=1,hamr=.012,hs=16):
    ao=N('AmbientOcclusion',{'Distance':.07},samples=6).outputs['AO'];pt=N('NewGeometry').outputs['Pointiness']
    fl=nz(N,5,6,.65);smuts=ramp(N,ao,[(.30,(0,0,0)),(.88,(1,1,1))])
    guld=mix(N,lin('#f0cb80'),lin('#cf9f55'),ramp(N,fl,[(.38,(0,0,0)),(.66,(1,1,1))]))
    gam=mix(N,lin('#3a2412'),lin('#4b3a22'),fl)
    col=mix(N,gam,guld,smuts);ro=N('MapRange',{'Value':fl,'From Min':.3,'From Max':.7,'To Min':.20,'To Max':.42}).outputs[0]
    ro=ma(N,'ADD',ro,ma(N,'MULTIPLY',ma(N,'SUBTRACT',1.0,smuts),.35))
    b=bump(N,nz(N,hs,2,.5),.8,hamr);b=bump(N,img(N,'repor.png',.9),.35*slit,.004,b);b=bump(N,nz(N,160,2),.12,.002,b)
    return N('BsdfPrincipled',{'Base Color':col,'Metallic':1.0,'Roughness':ro,'Normal':b}).outputs[0]
def emalj(c,ljus=False,met=.62,porer=1.):
    def f(N,n):
        rnd=N('NewGeometry').outputs['Random Per Island'];fl=nz(N,9,5,.6,dist=.6);kant=N('VertexColor',layer_name='kant').outputs['Color']
        if ljus:
            sk=N('TexNoise',{'Vector':N('Mapping',{'Vector':obj(N),'Scale':(9,3.4,9),'Rotation':(0,0,.6)}).outputs[0],'Scale':1.6,'Detail':5,'Distortion':1.6}).outputs[0]
            bas=ramp(N,ma(N,'FRACT',ma(N,'ADD',ma(N,'MULTIPLY',sk,2.2),rnd),0),[(0,lin('#f6efdf')),(.25,lin('#cfe0d2')),(.45,lin('#fbf3e4')),(.62,lin('#eec9bd')),(.82,lin('#dcd3ea')),(1,lin('#f6efdf'))]);bas=mix(N,bas,lin('#8d7a5c'),ramp(N,fl,[(.52,(0,0,0)),(.85,(.8,.8,.8))]))
        else:
            bas=mix(N,lin(c[0]),lin(c[1]),ramp(N,fl,[(.36,(0,0,0)),(.68,(1,1,1))]))
        bas=mix(N,bas,(0,0,0),ma(N,'MULTIPLY',rnd,.12 if ljus else .34))                                 # varje bit bränd för sig
        bas=mix(N,bas,lin('#2a0504' if not ljus else '#5a4630'),ma(N,'MULTIPLY',kant,.72))   # glaset är tjockast och mörkast vid tråden
        prick=N('TexVoronoi',{'Vector':obj(N),'Scale':34}).outputs['Distance'];por=ramp(N,prick,[(.05,(1,1,1)),(.085,(0,0,0))]);por=ma(N,'MULTIPLY',por,ramp(N,nz(N,6),[(.55,(0,0,0)),(.6,(1,1,1))]))
        bas=mix(N,bas,(.01,.005,.003),ma(N,'MULTIPLY',por,.8*porer))
        under=bump(N,nz(N,26,3,.6),.9,.03)                                              # hamrad metall under glaset
        yta=bump(N,nz(N,7,2,.4),.45,.03);yta=bump(N,img(N,'repor.png',.7),.22,.003,yta);yta=bump(N,por,-.5*max(porer,.001),.006,yta)
        return N('BsdfPrincipled',{'Base Color':bas,'Metallic':0.25 if ljus else met,'Roughness':.34 if ljus else .36,'Normal':under if not ljus and met else yta,'Coat Weight':1.0,'Coat Roughness':.07,'Coat IOR':1.55,'Coat Normal':yta}).outputs[0]
    return f
def lack(N,n):
    # svart urushilack med instrött guld (nashiji), tätare mot kanten
    p=obj(N);rf=N('TexNoise',{'Vector':p,'Scale':70,'Detail':2}).outputs[1];pv=N('VectorMath',{0:p,1:N('VectorMath',{0:rf,1:(.028,.028,0)},operation='MULTIPLY').outputs[0]},operation='ADD').outputs[0];v=N('TexVoronoi',{'Vector':pv,'Scale':36});d=v.outputs['Distance'];sl=N('SeparateColor',{'Color':v.outputs['Color']}).outputs
    xy=N('SeparateXYZ',{'Vector':p}).outputs;r=ma(N,'MAXIMUM',ma(N,'ABSOLUTE',xy[0],0),ma(N,'ABSOLUTE',xy[1],0))
    tat=N('MapRange',{'Value':ma(N,'ADD',r,ma(N,'MULTIPLY',ma(N,'SUBTRACT',nz(N,2.2,3),.5),1.0)),'From Min':.5,'From Max':1.45,'To Min':.07,'To Max':1.0}).outputs[0]
    fl=ma(N,'MULTIPLY',ma(N,'LESS_THAN',sl[0],tat),ma(N,'LESS_THAN',d,ma(N,'ADD',.12,ma(N,'MULTIPLY',ma(N,'POWER',sl[1],3.0),.34))))
    nrm=N('NewGeometry').outputs['Normal'];vip=N('VectorMath',{0:nrm,1:N('VectorMath',{0:v.outputs['Color'],1:(.5,.5,.5)},operation='SUBTRACT').outputs[0]},operation='ADD').outputs[0];vip=N('VectorMath',{0:vip},operation='NORMALIZE').outputs[0]
    m=nz(N,3,5,.6);bas=mix(N,lin('#120706'),lin('#2c0d0a'),ramp(N,m,[(.4,(0,0,0)),(.75,(1,1,1))]))
    yta=bump(N,nz(N,2.2,1,.3),.25,.03);yta=bump(N,img(N,'repor.png',.55),.30,.003,yta)
    cr=N('MapRange',{'Value':nz(N,4,5,.65),'From Min':.35,'From Max':.7,'To Min':.06,'To Max':.22}).outputs[0]
    a=N('BsdfPrincipled',{'Base Color':bas,'Roughness':.45,'Coat Weight':1.0,'Coat Roughness':cr,'Coat Normal':yta,'Normal':yta}).outputs[0]
    g=N('BsdfPrincipled',{'Base Color':(*lin('#d9a24a'),1),'Metallic':1.0,'Roughness':.28,'Normal':vip,'Coat Weight':.6,'Coat Roughness':.1,'Coat Normal':yta}).outputs[0]
    return N('MixShader',{0:fl,1:a,2:g}).outputs[0]
def tra(N,n):
    c=img(N,'wood.png',.42,False);pt=N('AmbientOcclusion',{'Distance':.09},samples=6).outputs['AO']
    bas=mix(N,c,lin('#a5532c'),.72,'OVERLAY');bas=mix(N,bas,lin('#b0603a'),.5);g=N('Mapping',{'Vector':obj(N),'Scale':(2.0,24,24)}).outputs[0];ad=nz(N,2.2,6,.65,g,.8)
    bas=mix(N,bas,(.018,.006,.003),ramp(N,ad,[(.50,(0,0,0)),(.72,(.85,.85,.85))]));bas=mix(N,(.012,.005,.003),bas,ramp(N,pt,[(.35,(0,0,0)),(.9,(1,1,1))]))
    b=bump(N,nz(N,5.5,1,.3),.9,.05);b=bump(N,ad,-.35,.012,b);b=bump(N,img(N,'repor.png',.8),.4,.004,b)
    return N('BsdfPrincipled',{'Base Color':bas,'Roughness':.42,'Normal':b,'Coat Weight':.35,'Coat Roughness':.25}).outputs[0]
def silke(N,n):return N('BsdfPrincipled',{'Base Color':(*lin('#a3190f'),1),'Roughness':.55,'Sheen Weight':.6}).outputs[0]
def svart(N,n):
    b=bump(N,nz(N,9,2),.4,.02);b=bump(N,img(N,'repor.png',1.2),.4,.004,b);return N('BsdfPrincipled',{'Base Color':(*lin('#1b0f0a'),1),'Roughness':.4,'Coat Weight':1.0,'Coat Roughness':.09,'Coat Normal':b,'Normal':b}).outputs[0]
# ---------- delar ----------
def mesh(namn,v,f,m,smooth=True,kant=None):
    me=bpy.data.meshes.new(namn);me.from_pydata(v,[],f);me.materials.append(M[m]);o=bpy.data.objects.new(namn,me);S.collection.objects.link(o)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if kant:
        a=me.color_attributes.new('kant','FLOAT_COLOR','POINT')
        for i,k in enumerate(kant):a.data[i].color=(k,k,k,1)
    return o
def svep(namn,prof,m,n=900,skak=0,sf=.05):
    v=[];f=[];k=len(prof)
    for j,(ins,z) in enumerate(prof):
        L,at=outline(ins)
        for i in range(n):
            x,y,nx,ny=at(L*i/n);q=noise.noise(Vector((x*sf,y*sf,j*.35)))*skak;v.append(P(x+nx*q,y+ny*q,z+q*.006))
    for j in range(k-1):
        for i in range(n):a=j*n+i;b=j*n+(i+1)%n;f.append((a,b,b+n,a+n))
    return mesh(namn,v,f,m)
def bage(ins,w,z0,h,n=9):return[(ins-w/2*math.cos(math.pi*i/(n-1)),z0+h*math.sin(math.pi*i/(n-1))**.8) for i in range(n)]
def yta(namn,ins,z,m,n=240):
    L,at=outline(ins);v=[P(*at(L*i/n)[:2],z) for i in range(n)];o=mesh(namn,v,[tuple(range(n))[::-1]],m,False)
    return o
def glas(pts,z,djup,m,samla):
    # bit med menisk: glaset kryper upp mot tråden och är tunnare i mitten
    q=[]
    for i,a in enumerate(pts):
        b=pts[(i+1)%len(pts)];
        for t in range(5):q.append((a[0]+(b[0]-a[0])*t/5,a[1]+(b[1]-a[1])*t/5))
    cx=sum(p[0] for p in pts)/len(pts);cy=sum(p[1] for p in pts)/len(pts);v,f,k=samla.setdefault(m,([],[],[]));b0=len(v);n=len(q);R=[1,.93,.84,.7,.5,.25]
    tz=random.uniform(-.004,.004);tx,ty=random.uniform(-.05,.05),random.uniform(-.05,.05)
    for s in R:
        for p in q:
            x=cx+(p[0]-cx)*s;y=cy+(p[1]-cy)*s;v.append(P(x,y,z+tz-djup*(1-s**3)+((x-cx)*tx+(y-cy)*ty)/100));k.append(max(0,(s-.55)/.45)**2)
    v.append(P(cx,cy,z+tz-djup));k.append(0)
    for j in range(len(R)-1):
        for i in range(n):a=b0+j*n+i;c=b0+j*n+(i+1)%n;f.append((a,a+n,c+n,c))
    e=b0+(len(R)-1)*n
    for i in range(n):f.append((e+i,b0+len(R)*n,e+(i+1)%n))
def rorda(namn,linjer,rad,m,z=0,platt=1,var=.12,upp=3):
    cu=bpy.data.curves.new(namn,'CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=upp;cu.use_fill_caps=True;cu.materials.append(M[m])
    for l in linjer:
        s=cu.splines.new('POLY');s.points.add(len(l)-1);r0=rad*random.uniform(1-var,1+var)
        for p,q in zip(s.points,l):
            w=q if len(q)>2 else P(q[0]+random.gauss(0,.10),q[1]+random.gauss(0,.10),0);p.co=(w[0],w[1],w[2]/platt,1);p.radius=r0*(q[3] if len(q)>3 else random.uniform(.94,1.06))
        s.use_smooth=True
    o=bpy.data.objects.new(namn,cu);S.collection.objects.link(o);o.location.z=z;o.scale.z=platt;return o
def kula(v,f,c,r,h,seg=12,ri=5):
    """Lägger en halvkula i listorna v,f."""
    b=len(v)
    for j in range(ri):
        t=math.pi/2*j/(ri-1)
        for i in range(seg):a=2*math.pi*i/seg;v.append((c[0]+r*math.cos(t)*math.cos(a),c[1]+r*math.cos(t)*math.sin(a),c[2]+h*math.sin(t)))
    for j in range(ri-1):
        for i in range(seg):f.append((b+j*seg+i,b+j*seg+(i+1)%seg,b+(j+1)*seg+(i+1)%seg,b+(j+1)*seg+i))
# ---------- det som är lika för alla länder ----------
def ram(platta='morkplatta'):
    """Snidad mahognykant, två mässingsringar och bottenplåten under kantmönstret."""
    svep('kant',[(1,-.20),(0,-.17),(-.4,-.08),(.4,.02),(2.2,.085),(4.6,.115),(7.2,.11),(9.4,.075),(10.6,.02),(11,-.06)],'tra',900,.8,.075)
    svep('ring1',bage(12.6,4.6,-.02,.062),'brass',900,.35,.12);svep('ring2',bage(58,4.4,-.05,.095),'brass',900,.35,.12)
    yta('platta',11,-.022,platta)
def falt(m):yta('falt',57,0,m)
def bokstav(s,x,y,st,vr=0):
    c=bpy.data.curves.new('namn','FONT');c.body=s;c.font=bpy.data.fonts.load(TYPSNITT,check_existing=True);c.size=st;c.align_x='CENTER';c.extrude=.026;c.bevel_depth=.008;c.bevel_resolution=3;c.offset=-.003;c.resolution_u=24;c.space_character=1.05;c.materials.append(M['brasst'])
    o=bpy.data.objects.new('namn',c);S.collection.objects.link(o);o.location=P(x,y,.030);o.rotation_euler.z=-vr;return o
def namn(s,st=.43,y=101,R=None,luft=1.04):
    """Landets namn. Rakt på y, eller i båge med radien R (rund form)."""
    if not R:return bokstav(s,200,y,st)
    from PIL import ImageFont
    F=ImageFont.truetype(TYPSNITT,1000);prov=bokstav(s,200,y,st);bpy.context.view_layer.update();k=prov.dimensions.x*100/F.getlength(s);bpy.data.objects.remove(prov);k*=luft;W=F.getlength(s)*k
    for i,ch in enumerate(s):
        if ch==' ':continue
        m=(F.getlength(s[:i+1])-F.getlength(ch)/2)*k-W/2;t=m/R;bokstav(ch,200+R*math.sin(t),200-R*math.cos(t),st,t)
def ruta(cx,cy,w,h):return[(cx-w/2,cy-h/2),(cx+w/2,cy-h/2),(cx+w/2,cy+h/2),(cx-w/2,cy+h/2)]
def flaggram(cx,cy,w,h):
    r=ruta(cx,cy,w,h);rorda('flagram',[[P(*p,.03) for p in(r+[r[0],r[1]])]],.017,'brass',0,1,.02)
def lampa(namn,typ,loc,e,c,st=.3,mot=(0,0,0)):
    l=bpy.data.lights.new(namn,typ);l.energy=e;l.color=c
    if typ=='AREA':l.shape='DISK';l.size=st
    else:l.shadow_soft_size=st
    o=bpy.data.objects.new(namn,l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(mot)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def bara(lampa_,test,namn):
    """Lampan lyser bara på de delar där test(objekt) är sant."""
    c=bpy.data.collections.new(namn)
    for q in S.collection.objects:
        if q.type in('MESH','CURVE','CURVES','FONT') and test(q):c.objects.link(q)
    lampa_.light_linking.receiver_collection=c
def ljus(sida,styrka=1):
    """Husets ljus: stearinljuset nedifrån (sida 'v' eller 'h'), rummets återsken. Samma i alla länder."""
    sx=-1 if sida=='v' else 1
    if sida!='lampa':
        lampa('ljus','AREA',(sx*1.7,-3.5,2.3),190*styrka,(1,.70,.40),.42)      # det enda riktiga ljuset: nedifrån, lite framifrån
        lampa('fyll','AREA',(-sx*2.2,3.2,4.2),60*styrka,(1,.80,.62),2.4)
        lampa('tak','AREA',(0,.4,6.5),26*styrka,(1,.86,.72),1.6).visible_glossy=False
        bara(lampa('kort','AREA',(0,.6,6.4),80,(1,.80,.58),6.5),lambda q:q.data.materials and q.data.materials[0].name.startswith('brass'),'metall')   # återsken som bara mässingen ser
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background'];tc=nt.nodes.new('ShaderNodeTexCoord');cr=nt.nodes.new('ShaderNodeValToRGB')
    no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.6;nt.links.new(tc.outputs['Generated'],no.inputs['Vector']);nt.links.new(no.outputs[0],cr.inputs[0]);nt.links.new(cr.outputs[0],bg.inputs[0])
    e=cr.color_ramp.elements;e[0].position=.50;e[0].color=(.012,.006,.003,1);e[1].position=.72;e[1].color=(.60,.36,.18,1);bg.inputs[1].default_value=0 if sida=='lampa' else .5
def fota(ut,px,spp,bit=None,zoom=4.0,cx=0,cy=0,exp=.55):
    """Renderar rakt uppifrån. bit = (x0,y0,x1,y1) i ritmått renderar bara den rutan."""
    bpy.ops.mesh.primitive_plane_add(size=12,location=(0,0,-.20));bpy.context.object.is_shadow_catcher=True
    c=bpy.data.cameras.new('k');c.type='ORTHO';c.ortho_scale=zoom;o=bpy.data.objects.new('k',c);S.collection.objects.link(o);o.location=(cx,cy,6);S.camera=o
    S.render.engine='CYCLES';C=S.cycles;C.samples=spp;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=7;C.sample_clamp_indirect=4;C.use_adaptive_sampling=True;C.adaptive_threshold=.02
    R=S.render;R.resolution_x=R.resolution_y=px;R.film_transparent=True;R.image_settings.file_format='PNG';R.image_settings.color_mode='RGBA';S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=exp
    if bit:R.use_border=True;R.border_min_x,R.border_max_x,R.border_min_y,R.border_max_y=bit[0]/400,bit[2]/400,1-bit[3]/400,1-bit[1]/400
    R.filepath=os.path.abspath(ut);bpy.ops.render.render(write_still=True)
