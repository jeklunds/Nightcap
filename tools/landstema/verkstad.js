// Gemensam verkstad: penseldrag, gravyrlinjer och fjädrar. Laddas i webbläsaren före lander/<kod>.js. Banderollen i kanten målas i press.py.
const TAU=Math.PI*2;let fr=7;const R=()=>{fr=(fr*16807)%2147483647;return fr/2147483647},G=()=>{let s=0;for(let i=0;i<6;i++)s+=R();return(s-3)/1.2};
const duk=(w,h,s)=>{const c=document.createElement('canvas');c.width=w*s;c.height=h*s;const x=c.getContext('2d');x.scale(s,s);x.lineCap=x.lineJoin='round';return x};
const mjuk=(x,p,slut=1)=>{const n=p.length;x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=0;i<(slut?n:n-1);i++){const g=k=>slut?p[(k+n)%n]:p[Math.max(0,Math.min(n-1,k))],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);
 const sb=b[2],sc=c[2];x.bezierCurveTo(b[0]+(sb?0:(c[0]-a[0])/6),b[1]+(sb?0:(c[1]-a[1])/6),c[0]-(sc?0:(d[0]-b[0])/6),c[1]-(sc?0:(d[1]-b[1])/6),c[0],c[1])}if(slut)x.closePath()};
const lerp=(a,b,t)=>a+(b-a)*t,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgb=c=>`rgb(${c.map(v=>Math.round(Math.max(0,Math.min(255,v)))).join()})`,bl=(a,b,t)=>rgb(hex(a).map((v,i)=>lerp(v,hex(b)[i],t)));
// ett penseldrag: spetsigt i änden, rundat i början, böjt
const drag=(x,px,py,a,l,w,b=0,trub=.35)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[px+c*u-s*(v+b*u*u/l),py+s*u+c*(v+b*u*u/l)];x.beginPath();x.moveTo(...P(0,-w*trub*.5));x.bezierCurveTo(...P(l*.25,-w*.62),...P(l*.62,-w*.5),...P(l,0));x.bezierCurveTo(...P(l*.62,w*.5),...P(l*.25,w*.62),...P(0,w*trub*.5));x.closePath()};
const linje=(x,pts,w0,w1,f)=>{ // linje som smalnar av i ändarna, som ett gravyrstick
 const L=[],H=[];pts.forEach((p,i)=>{const q=pts[Math.min(i+1,pts.length-1)],o=pts[Math.max(i-1,0)],d=Math.hypot(q[0]-o[0],q[1]-o[1])||1,t=i/(pts.length-1),w=(w0+(w1-w0)*t)*Math.sin(Math.PI*(.06+.88*t))**.7/2,nx=-(q[1]-o[1])/d*w,ny=(q[0]-o[0])/d*w;L.push([p[0]+nx,p[1]+ny]);H.push([p[0]-nx,p[1]-ny])});x.beginPath();L.concat(H.reverse()).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fillStyle=f;x.fill()};
const T=30;                                             // kantens bredd i appens pixlar
// Riktlinjer för fjädrar och päls. Rader: x, y, riktning i grader (0 höger, 90 ned), längd, bredd. Däremellan vägs de ihop.
const riktare=RIKT=>(x,y)=>{let s=[0,0,0,0],W=0;for(const r of RIKT){const d=(r[0]-x)**2+(r[1]-y)**2+4,w=d**-1.6,a=r[2]*Math.PI/180;s[0]+=w*Math.cos(a);s[1]+=w*Math.sin(a);s[2]+=w*r[3];s[3]+=w*r[4];W+=w}return[Math.atan2(s[1],s[0]),s[2]/W,s[3]/W]};
// Sprider ut fjädrar jämnt i formen. t = täthet längs och tvärs, inne(x,y) = ligger punkten i formen. Bakifrån och fram, som taktegel.
const fro=(t,n,guide,inne,[x0,y0,bw,bh])=>{fr=11;const p=[];for(let i=0;i<n;i++){const x=x0+R()*bw,y=y0+R()*bh;if(!inne(x,y))continue;const[a,l,w]=guide(x,y);if(p.some(q=>{const d=[x-q.x,y-q.y],c=Math.cos(a),s=Math.sin(a);return((d[0]*c+d[1]*s)/(l*t[0]))**2+((-d[0]*s+d[1]*c)/(w*t[1]))**2<1}))continue;p.push({x,y,a,l,w})}
 return p.sort((q,r)=>(r.x*.9+r.y*.35)-(q.x*.9+q.y*.35))};
const VIT='#f7efdc';
// Målad yta: långa drag som följer formen. ton(x,y) 0 = skugga, 1 = ljus. farger = [mörk, mellan, ljus].
const maladyta=(x,{guide,inne,box,ton,farger:[m,n,l],kont,tat=[.34,.42]})=>{
 for(const p of fro(tat,9000,guide,inne,box)){const t=Math.max(0,Math.min(1,ton(p.x,p.y)+G()*.09)),c=t<.5?bl(m,n,t*2):bl(n,l,t*2-1);
  drag(x,p.x-Math.cos(p.a)*p.l*.5,p.y-Math.sin(p.a)*p.l*.5,p.a+G()*.05,p.l*1.25,p.w*1.1,G()*.06,.7);x.fillStyle=c;x.fill();x.lineWidth=.5;x.strokeStyle=kont;x.stroke()}};
// ett kurbitsblad: runt i ytteränden och smalt in mot blomman. Mörkt drag, ljusare inuti, vit kant på ena sidan.
const kblad=(x,a,b,g,l,w,bo,[m,l2]=['#1c568a','#6fa6ca'])=>{const c=Math.cos(g),s=Math.sin(g),P=(u,v)=>[a+c*u-s*(v+bo*u*u/l),b+s*u+c*(v+bo*u*u/l)],n=bo<0?1:-1,
  form=(k,sk,o)=>{x.beginPath();x.moveTo(...P(0,0));x.bezierCurveTo(...P(l*.35*k,-w*.16*sk+o*.3),...P(l*.55*k,-w*.62*sk+o),...P(l*.86*k,-w*.5*sk+o));x.bezierCurveTo(...P(l*1.04*k,-w*.36*sk+o),...P(l*1.04*k,w*.36*sk+o),...P(l*.86*k,w*.5*sk+o));x.bezierCurveTo(...P(l*.55*k,w*.62*sk+o),...P(l*.35*k,w*.16*sk+o*.3),...P(0,0))};
 form(1,1,0);x.fillStyle=m;x.fill();form(.93,.58,n*w*.14);x.fillStyle=l2;x.fill();form(.86,.22,n*w*.27);x.fillStyle=VIT;x.fill()};
// rosett: ytterblad, innerblad, mitt
const ros=(x,a,b,r,[y,i,m],n=8)=>{for(const[R0,f,w,v]of[[r,y,.95,0],[r*.70,i,.62,.5]])for(let j=0;j<n;j++){const g=(j+v)*TAU/n;drag(x,a+Math.cos(g)*r*.12,b+Math.sin(g)*r*.12,g,R0,r*w*5.6/n,0,.5);x.fillStyle=f;x.fill();x.lineWidth=r*.035;x.strokeStyle='rgba(20,20,30,.45)';x.stroke()}
 x.beginPath();x.arc(a,b,r*.24,0,TAU);x.fillStyle=m;x.fill();x.lineWidth=r*.05;x.stroke()};
const prick=(x,a,b,r,f=VIT)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=f;x.fill()};
// mjuk linje genom punkterna, att skicka till linje(). Utan den blir kurvor med få punkter kantiga.
const kurva=(p,N=6)=>p.flatMap((q,i)=>{if(i===p.length-1)return[q];const g=k=>p[Math.max(0,Math.min(p.length-1,k))],[u,w,z]=[g(i-1),g(i+1),g(i+2)];return[...Array(N).keys()].map(j=>{const t=j/N;return[0,1].map(n=>.5*(2*q[n]+(w[n]-u[n])*t+(2*u[n]-5*q[n]+4*w[n]-z[n])*t*t+(3*q[n]-u[n]-3*w[n]+z[n])*t**3))})});
// Föremål och figurer: en form målas i ett anrop. P = punkterna, guide = dragens riktning, längd och bredd, ton 0–1, farger = [mörk, mellan, ljus].
const inuti=p=>{const x=duk(300,236,1);mjuk(x,p);return(a,b)=>x.isPointInPath(a,b)};
const rand=(x,P,w=1.4,f='rgba(30,14,8,.8)')=>{mjuk(x,P);x.lineWidth=w;x.strokeStyle=f;x.stroke()};
const lada=(P,m=5)=>{const a=P.map(p=>p[0]),b=P.map(p=>p[1]),u=Math.min(...a)-m,v=Math.min(...b)-m;return[u,v,Math.max(...a)+m-u,Math.max(...b)+m-v]};
const malad=(x,P,guide,ton,farger,{kont='rgba(30,14,8,.07)',tat=[.34,.42],w=1.4,ut='rgba(30,14,8,.8)',over}={})=>{const L=lada(P);x.save();mjuk(x,P);x.clip();x.fillStyle=farger[1];x.fillRect(...L);maladyta(x,{guide,inne:inuti(P),box:L,ton,farger,kont,tat});if(over)over(x);x.restore();if(w)rand(x,P,w,ut)};
const fyra=(a,b,c,d)=>[[a,b,1],[c,b,1],[c,d,1],[a,d,1]];                   // rektangel med skarpa hörn
/* ---------- växtlighet utan mässingstråd, att lägga i bak() ---------- */
// en rad grässtrån från x0 till x1 med foten på y. hojd(t) = stråets längd vid t 0-1. Bakre strån mörkare, främre ljusare.
const gras=(x,x0,x1,y,hojd,n,[m,l],lut=.32,bred=3.6)=>{for(const lager of[0,1])for(let i=0;i<n;i++){const t=(i+R()*.9)/n,h=hojd(t)*(lager?.72:1)*(.70+R()*.45);drag(x,lerp(x0,x1,t),y,-Math.PI/2+G()*lut*.6+(t-.5)*lut,h,bred*(.8+R()*.5),G()*.12,.9);x.fillStyle=bl(m,l,Math.min(1,lager*.45+R()*.5));x.fill()}};
/* ---------- moln, ånga och skum: en klunga runda bollar med mjuk skugga nere till höger ---------- */
// B = [[x, y, radie], ...] bakifrån och fram. farger = [skugga, mellan, ljus]. ut = konturen runt hela klungan.
const puffar=(x,B,[m,n,l],ut,w=1.4)=>{if(ut)for(const[a,b,r]of B)prick(x,a,b,r+w,ut);for(const[a,b,r]of B)prick(x,a,b,r,n);
 for(const[a,b,r]of B){x.save();x.beginPath();x.arc(a,b,r,0,TAU);x.clip();const g=x.createRadialGradient(a-r*.34,b-r*.42,r*.12,a,b,r*1.08);g.addColorStop(0,l);g.addColorStop(.52,n);g.addColorStop(1,m);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r);
  x.globalAlpha=.34;for(let i=0;i<9;i++){const t=-.5+i*.34+G()*.1,q=r*(.80+R()*.10);linje(x,[0,.3,.6].map(k=>[a+Math.cos(t+k)*q,b+Math.sin(t+k)*q]),r*.13,r*.05,i<6?m:l)}x.restore()}};
