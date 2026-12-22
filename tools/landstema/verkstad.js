// Gemensam verkstad: penseldrag, gravyrlinjer och fjädrar. Laddas i webbläsaren före lander/<kod>.js.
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
