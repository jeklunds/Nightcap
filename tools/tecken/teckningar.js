// Målade saker som rör sig i spelet: telefonen som skickas vidare, nattmössan på den och vinnarens sejdel.
// Samma penseldrag som ländernas figurer (../landstema/verkstad.js). Ritrutan är alltid 300 x 236.
const MASS=['#6b4a20','#b98f4c','#f3dca4'],MAH=['#2c140a','#6b3a20','#a9683c'],EK=['#3d1f0e','#7c4a26','#b98350'],SKIF=['#141b1d','#26302f','#46524f'],SKUM=['#d2bd90','#f8edd2','#ffffff'];
const UT='rgba(20,9,4,.9)',K={kont:'rgba(30,14,8,.10)',ut:UT};
const slat=(p,q)=>kurva(p,q||8);

/* ---------- telefonen: skiffer i mahognyram med mässingskant, ett kritat frågetecken ---------- */
const telefon=()=>{const x=duk(300,236,4);fr=5;
 const hx=(a,b,c,d,r,u=1.4)=>{const P=[];[[c-r,b+r,-90],[c-r,d-r,0],[a+r,d-r,90],[a+r,b+r,180]].forEach(([m,n,g],i)=>{for(let j=0;j<=4;j++){const v=(g+j*22.5)*Math.PI/180;P.push([m+Math.cos(v)*r,n+Math.sin(v)*r,j%4?0:1])}P.push([[c+u,(b+d)/2],[(a+c)/2,d+u],[a-u,(b+d)/2],[(a+c)/2,b-u]][i])});return P};   // rektangel med runda hörn och en gnutta buk
 const RAM=hx(93,9,208,226,14);
 malad(x,RAM,(a,b)=>[Math.PI/2+G()*.04,26,5],(a,b)=>.86-(a-92)/190-(b-10)/520,MAH,{...K,w:2});
 // mässingslisten runt glaset
 const L=hx(104,20,197,215,8);
 malad(x,L,()=>[Math.PI/2,18,4],(a,b)=>1-(a-100)/170-(b-20)/420,MASS,{...K,w:1.6});
 const S=hx(110,26,191,209,5,1);
 malad(x,S,(a,b)=>[-.5+G()*.12,24,7],(a,b)=>.72-(a-108)/200-(b-24)/420+.18*Math.exp(-(((a*.8+b*.5-150)/16)**2)),SKIF,{...K,w:1.6});
 // frågetecknet i krita: två drag, ojämn bredd
 linje(x,slat([[128,92],[129.4,76],[141,64],[158,63],[171,73],[172,89],[162,102],[152,112],[149.6,130]]),13,10,'#efe6d2');
 linje(x,slat([[131,90],[133,78],[143,68.6],[157,67.4]]),2.4,1.6,'rgba(120,120,108,.5)');
 mjuk(x,[[150,144.6],[157,147.6],[158,154.6],[151.6,160],[144,157],[142.6,149.6]]);x.fillStyle='#efe6d2';x.fill();
 // kritdamm
 for(let i=0;i<70;i++){const g=R()*TAU,r=26+R()*32;prick(x,150+Math.cos(g)*r*.62,110+Math.sin(g)*r,.3+R()*.7,'rgba(239,230,210,.24)')}
 return x};

/* ---------- nattmössan ur logotypen, på sned. Den sitter fast vid brättet, så att tofsen kan svänga ---------- */
const mossa=()=>{const x=duk(300,236,4);fr=9;
 // toppen som viker sig åt höger
 const T_=[[62,168,1],[66,132],[84,92],[116,58],[152,44],[188,52],[216,78],[236,112],[246,146],[236,150],[222,140],[204,120],[190,112],[186,132],[196,168,1]];
 malad(x,T_,(a,b)=>[Math.atan2(b-190,a-128)+Math.PI/2+G()*.08,26,7],(a,b)=>1.02-Math.abs(a-118)/150-(b-44)/330-(a>186?.18:0),MASS,{...K,w:2.6,over:x=>{
  // vecken
  for(const[p,w]of[[[[118,60],[104,92],[98,130],[100,166]],4],[[[150,48],[142,80],[146,120],[160,164]],5],[[[178,56],[176,80],[182,108]],4.4],[[[206,76],[214,98],[232,130]],3.4]]){linje(x,slat(p),w,w*.6,'rgba(52,28,8,.42)');linje(x,slat(p.map(([a,b])=>[a-3.4,b-1])),w*.55,w*.3,'rgba(255,240,200,.6)')}}});
 // brättet
 malad(x,[[48,166],[60,158],[128,166],[196,158],[210,166],[212,186],[202,199],[128,207],[56,199],[46,186]],(a,b)=>[(a-128)*-.0016+Math.PI/2+G()*.1,15,6.4],(a,b)=>1.06-Math.abs(a-104)/150-(b-158)/76,MASS,{...K,w:2.6});
 linje(x,slat([[58,168],[128,175],[198,168]]),2,2,'rgba(255,244,212,.6)');
 // tofsen
 const c=[243,164];malad(x,[...Array(14)].map((_,i)=>{const g=i*TAU/14,r=18+(i%2?1.4:-.8);return[c[0]+Math.cos(g)*r,c[1]+Math.sin(g)*r]}),(a,b)=>[Math.atan2(b-c[1],a-c[0])+G()*.3,10,3.6],(a,b)=>1.06-Math.hypot(a-c[0]+6,b-c[1]+7)/30,MASS,{...K,w:2.4});
 prick(x,c[0]-6,c[1]-7,3,'rgba(255,250,228,.85)');
 return x};

/* ---------- sejdeln: laggad ek med mässingsband, mössans stjärna på magen ---------- */
const HAND=[[212,92,1],[238,86],[260,94],[272,114],[271,144],[258,168],[238,182],[210,188,1],[210,171,1],[230,166],[244,154],[252.6,138],[253,118],[245,106],[232,102.6],[212,108,1]];
const sejdel=()=>{const x=duk(300,236,5);fr=21;
 const cyl=(a,b)=>.96-Math.abs(a-138)/104-Math.max(0,a-180)/150;
 malad(x,HAND,(a,b)=>[Math.atan2(b-138,a-222)+Math.PI/2+G()*.05,14,4.6],(a,b)=>1-(b-90)/170-Math.abs(Math.hypot(a-220,(b-138)*.92)-42)/20,MASS,{...K,w:2});
 const KR=[[92,66,1],[90,96],[86.6,140],[83,186],[82,222,1],[116,228.6],[152,230.6],[188,228.6],[222,222,1],[221,186],[217.4,140],[214,96],[212,66,1]];
 // laggarna: varje bräda har sin egen ton och en mörk fog
 const N=8,kx=(i,b)=>{const t=i/N,h=60+10*(b-66)/160;return 152-h*Math.cos(Math.PI*(.04+.92*t))/Math.cos(Math.PI*.04)};const TN=[.1,-.07,.06,-.03,.08,-.09,.04,-.05];
 malad(x,KR,(a,b)=>[Math.PI/2+(a-152)*-.0006+G()*.03,30,4.6],(a,b)=>{let i=0;while(i<N-1&&a>kx(i+1,b))i++;return cyl(a,b)+TN[i]},EK,{kont:'rgba(30,14,8,.16)',ut:UT,w:2,over:x=>{
  for(let i=1;i<N;i++){const P=[66,100,140,180,230].map(b=>[kx(i,b),b]);linje(x,slat(P),3,3,'rgba(18,7,3,.72)');linje(x,slat(P.map(([a,b])=>[a+2,b])),1.2,1.2,'rgba(255,214,160,.30)')}
  // ådring
  for(let i=0;i<46;i++){const a=92+R()*120,b=78+R()*130;linje(x,slat([[a,b],[a+G()*1.4,b+9],[a+G()*1.6,b+20+R()*12]]),.5+R()*1,.4,R()<.6?'rgba(30,12,5,.4)':'rgba(255,206,150,.22)')}}});
 // mässingsbanden
 const band=(y,h,d)=>{const q=(b,s)=>{const w=60+10*(b-66)/160+2.4;return[...Array(9)].map((_,i)=>[152-w*Math.cos(Math.PI*i/8),b+s*Math.sin(Math.PI*i/8)])};
  malad(x,[...q(y,d),...q(y+h,d+.6).reverse()].map((p,i,l)=>i===0||i===8||i===9||i===l.length-1?[...p,1]:p),(a,b)=>[(a-152)*-.002+G()*.02,24,3.6],(a,b)=>1.05-Math.abs(a-128)/92-(b-y-d)/(h*2.6),MASS,{...K,w:1.8});
  for(const t of[.2,.5,.8]){const a=152-66*Math.cos(Math.PI*t),b=y+h/2+d*Math.sin(Math.PI*t);prick(x,a+.7,b+.9,2.5,'rgba(40,20,6,.7)');prick(x,a,b,2.2,'#f6e4b4')}};
 band(76,15,7);band(196,17,8.4);
 // stjärnan på magen
 const st=(r0,r1,g0=0)=>[...Array(10)].map((_,i)=>{const g=-Math.PI/2+i*TAU/10+g0,r=i%2?r1:r0;return[150+Math.cos(g)*r*.94,146+Math.sin(g)*r,1]});
 mjuk(x,st(31,14.6));x.save();x.translate(1.6,2.4);x.fillStyle='rgba(14,5,2,.6)';x.fill();x.restore();
 for(let i=0;i<10;i++){const s=st(30,13.4),p=s[i],q=s[(i+1)%10];malad(x,[[150,146,1],p,q],()=>[Math.atan2(p[1]-146,p[0]-150),14,3.4],()=>i%2?.92:.36,MASS,{kont:'rgba(30,14,8,.08)',w:.7,ut:'rgba(60,34,10,.6)'})}
 rand(x,st(30.4,13.8),1.8,UT);
 return x};

/* ---------- skummet: ligger över kanten och växer när sejdeln ställs ned ---------- */
const skum=()=>{const x=duk(300,236,5);fr=37;
 const P=[[86,74],[82,60],[90,48],[104,46],[108,33],[124,25],[138,30],[148,18],[168,16],[180,27],[196,27],[205,39],[216,46],[222,60],[217,74],[214,86],[208,98],[200,98],[196,86],[188,82],[180,88],[176,104],[172,120],[164,124],[157,117],[156,98],[148,88],[138,90],[134,100],[126,104],[119,97],[116,86],[104,84],[98,92],[91,90]];
 malad(x,P,(a,b)=>[G()*.6,11,6.6],(a,b)=>1.12-(b-18)/104-Math.max(0,a-150)/230,SKUM,{kont:'rgba(120,90,40,.06)',ut:'rgba(70,44,16,.9)',w:2,over:x=>{
  for(const[a,b,r]of[[104,60,12],[126,46,14],[152,40,17],[180,46,15],[202,60,12],[166,66,13],[134,68,12]]){x.lineWidth=1.7;x.strokeStyle='rgba(150,112,54,.42)';x.beginPath();x.arc(a,b,r,.15,2.2);x.stroke();x.strokeStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(a,b,r*.92,3.5,5);x.stroke()}}});
 for(let i=0;i<30;i++){const a=92+R()*122,b=38+R()*44,r=1+R()*2.6;prick(x,a,b,r+.5,'rgba(140,104,48,.4)');prick(x,a,b,r,'#fffaf0');prick(x,a+r*.2,b+r*.3,r*.6,'#efdfb8')}
 return x};
const droppe=()=>{const x=duk(300,236,2);fr=3;malad(x,[[150,60],[196,92],[204,140],[176,182],[130,186],[98,152],[102,98]],()=>[G()*.6,40,22],(a,b)=>1.12-(b-60)/190,SKUM,{kont:'rgba(120,90,40,.06)',ut:'rgba(70,44,16,.9)',w:14});prick(x,132,102,15,'#ffffff');return x};

/* ---------- tecknen: stjärna, glimt, streck och ring i ljus mässing ---------- */
const LJUSM=['#8d6329','#d6aa5e','#fff1c6'],ARG=['#3f6a57','#7fae96','#d2ead9'],OXB=['#6d2519','#c0604e','#eda592'];
// Snidad stjärna: en ås till varje spets och en dal emellan. Spetsarna är olika långa, som när man filar för hand.
const fasett=(n,r0,r1,fro,stor)=>()=>{const x=duk(300,236,3);fr=fro;const c=[150,118],P=[...Array(n*2)].map((_,i)=>{const g=-Math.PI/2+i*Math.PI/n+G()*.035,r=(i%2?r1:r0)*(1+G()*.045);return[c[0]+Math.cos(g)*r,c[1]+Math.sin(g)*r]});
 P.forEach((p,i)=>{const q=P[(i+1)%P.length],vand=((i+(Math.cos(-Math.PI/2+(i+.5)*Math.PI/n)+Math.sin(-Math.PI/2+(i+.5)*Math.PI/n)>.2?1:0))%2);   // ljuset kommer uppifrån vänster
  malad(x,[[...c,1],[...p,1],[...q,1]],()=>[Math.atan2((p[1]+q[1])/2-c[1],(p[0]+q[0])/2-c[0])+G()*.1,stor*.32,stor*.07],()=>vand?.34:.92,LJUSM,{kont:'rgba(60,30,8,.07)',w:.8,ut:'rgba(70,40,12,.55)'})});
 rand(x,P.map(p=>[...p,1]),stor*.055,UT);return x};
const stjarna=fasett(5,104,46,5,104),glimt=fasett(4,108,30,12,104);
// Ett drag med pensel: brett i ena änden och spetsigt i den andra
const pensel=(pts,b,F,w,o={})=>{const x=duk(300,236,o.s||3),V=slat(pts,10),n=V.length,L=[],H=[];V.forEach((p,i)=>{const q=V[Math.min(i+1,n-1)],k=V[Math.max(i-1,0)],d=Math.hypot(q[0]-k[0],q[1]-k[1])||1,h=b(i/(n-1)),nx=-(q[1]-k[1])/d*h,ny=(q[0]-k[0])/d*h;L.push([p[0]+nx,p[1]+ny]);H.push([p[0]-nx,p[1]-ny])});
 const P=L.concat(H.reverse()),nar=(a,c)=>{let m=0,e=1e9;for(let i=0;i<n;i+=2){const d=(V[i][0]-a)**2+(V[i][1]-c)**2;if(d<e){e=d;m=i}}return m},vag=new Path2D();P.forEach((p,i)=>i?vag.lineTo(...p):vag.moveTo(...p));vag.closePath();
 x.save();x.clip(vag);x.fillStyle=F[1];x.fillRect(0,0,300,236);const B=o.b||7;
 for(let i=0;i<(o.n||420);i++){const m=Math.floor(R()*n),t=m/(n-1),h=b(t),s=(R()*2-1),q=V[Math.min(m+1,n-1)],k=V[Math.max(m-1,0)],g=Math.atan2(q[1]-k[1],q[0]-k[0]),lj=.62-.5*(s*(Math.cos(g)*.73-Math.sin(g)*-.0)+0)+G()*.12;
  drag(x,V[m][0]-Math.sin(g)*h*s,V[m][1]+Math.cos(g)*h*s,g+G()*.05,B*3+R()*B*2,B*.5,0,.7);const c=Math.max(0,Math.min(1,lj));x.fillStyle=c<.5?bl(F[0],F[1],c*2):bl(F[1],F[2],c*2-1);x.globalAlpha=.8;x.fill()}
 x.restore();x.lineWidth=w;x.strokeStyle=UT;x.stroke(vag);return x};
const streck=()=>{fr=8;return pensel([[150,18],[146,70],[152,130],[149,220]],t=>5+30*(1-t)**.8*Math.min(1,t*7+.45),LJUSM,7,{b:12})};
// En ring dragen med ett enda drag. Änden går förbi början, som när man ringar in rätt svar med penna.
const ring=()=>{fr=14;const N=34,V=[...Array(N)].map((_,i)=>{const t=i/(N-1),g=-2.25+t*TAU*1.1,r=96+t*9+Math.sin(g*2+.6)*2.2+Math.sin(g*3)*1.4;return[150+Math.cos(g)*r*1.02,118+Math.sin(g)*r*.98]});return pensel(V,t=>1.4+2.5*Math.sin(Math.PI*Math.min(1,t*1.02+.02))**.55+.35*Math.sin(t*21),LJUSM,1.5,{b:2.6,n:1500,s:5})};
// Strecket under Rätt! går uppåt med en snärt. Strecket under Fel! börjar rakt och sjunker ihop.
const under=()=>{fr=4;return pensel([[20,128],[90,118],[170,116],[230,108],[284,92]],t=>3+7.5*Math.sin(Math.PI*(t*.8+.14)),ARG,3,{b:4,n:600})};
const underfel=()=>{fr=6;return pensel([[18,96],[80,98],[128,92],[170,104],[206,132],[232,142],[262,138],[284,148]],t=>3+6.6*Math.sin(Math.PI*(t*.86+.10)),OXB,3,{b:4,n:600})};
// Ett mynt som ligger ned, sett lite uppifrån. Staplas i ställningen.
const mynt=()=>{const x=duk(300,236,3);fr=19;const oval=(b,rx,ry,g0=0,g1=TAU,n=26)=>[...Array(n)].map((_,i)=>{const g=g0+(g1-g0)*i/(g1-g0<TAU?n-1:n);return[150+Math.cos(g)*rx,b+Math.sin(g)*ry]});
 malad(x,[...oval(100,128,42,Math.PI,TAU),...oval(138,128,42,0,Math.PI)],(a,b)=>[Math.PI/2,26,7],(a,b)=>1-Math.abs(a-110)/170-(b-100)/170,LJUSM,{kont:'rgba(60,30,8,.12)',ut:UT,w:7,over:x=>{for(let i=0;i<34;i++){const g=Math.PI*(i+.5)/34,a=150+Math.cos(g)*128;linje(x,[[a,102+Math.sin(g)*42],[a,120+Math.sin(g)*42],[a,137+Math.sin(g)*42]],3,3,'rgba(60,32,8,.55)')}}});
 malad(x,oval(100,128,42),(a,b)=>[-.2+G()*.1,30,7],(a,b)=>.98-Math.hypot(a-100,(b-84)*2)/250,LJUSM,{kont:'rgba(60,30,8,.10)',ut:'rgba(50,26,8,.8)',w:4,over:x=>{for(const[f,o]of[['rgba(70,40,12,.6)',1.6],['rgba(255,244,210,.8)',-1.2]]){mjuk(x,oval(100+o,104,33));x.lineWidth=3.4;x.strokeStyle=f;x.stroke()}}});return x};
// Spiken som medaljongen hänger på när svaret var fel
const spik=()=>{const x=duk(300,236,2);fr=2;malad(x,[[150,42],[206,64],[230,118],[204,174],[150,196],[96,172],[72,118],[96,62]],(a,b)=>[Math.atan2(b-118,a-150)+Math.PI/2,40,12],(a,b)=>1.05-Math.hypot(a-122,b-88)/130,LJUSM,{kont:'rgba(60,30,8,.1)',ut:UT,w:16});prick(x,124,90,14,'rgba(255,250,228,.85)');return x};
const SAKER={telefon,mossa,sejdel,skum,droppe,stjarna,glimt,streck,ring,under,underfel,mynt,spik};
