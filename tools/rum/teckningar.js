// Det som finns i de två rummen: baren (vanliga spelet) och biljardrummet (Culture Clash).
// Samma penseldrag som ländernas figurer (../landstema/verkstad.js). Ritrutan är alltid 300 x 236.
const MASS=['#5d3f1a','#b08643','#f1d79c'],MAHO=['#1f0d06','#532a18','#8d5432'],UT='rgba(16,7,3,.92)',K={kont:'rgba(30,14,8,.10)',ut:UT};
const slat=(p,q)=>kurva(p,q||8),cirkel=(a,b,r,n=20,ry=r)=>[...Array(n)].map((_,i)=>[a+Math.cos(i*TAU/n)*r,b+Math.sin(i*TAU/n)*ry]);
const spegla=p=>p.concat([...p].reverse().map(([a,b,h])=>h?[300-a,b,1]:[300-a,b]));
const klipp=(x,P,f)=>{x.save();mjuk(x,P);x.clip();f();x.restore()};

/* ---------- lamporna. Breda och låga, för rundans namn står på skärmen. Ljusspringan längst ned är själva lampan ---------- */
const springa=(x,a,b,y,h)=>{const P=[[a,y,1],[150,y-1],[b,y,1],[150+(b-a)*.32,y+h*.86],[150,y+h],[150-(b-a)*.32,y+h*.86]];
 malad(x,P,()=>[0,22,3],(a)=>1.1-Math.abs(a-150)/170,['#d98a35','#ffd98c','#fff6d8'],{kont:'rgba(160,90,20,.08)',w:0})};
// Där texten står är glaset mörkare och lugnare, som en skylt målad på skärmen
const lasyta=(x,P,f)=>klipp(x,P,()=>{x.save();x.translate(150,45);x.scale(1,.2);const g=x.createRadialGradient(0,0,20,0,0,122);g.addColorStop(0,f+'.80)');g.addColorStop(.62,f+'.62)');g.addColorStop(1,f+'0)');x.fillStyle=g;x.fillRect(-150,-150,300,300);x.restore()});
const lampaBar=()=>{const x=duk(300,236,6);fr=5;
 springa(x,22,278,70,8);
 // skärmen: bärnstensfärgat glas som lyser starkast vid kanten
 const S=spegla([[16,69,1],[22,57],[42,41],[76,27],[112,19],[134,16,1]]);
 malad(x,S,(a,b)=>[Math.atan2(b+24,a-150)+G()*.05,20,5.4],(a,b)=>.10+Math.pow(Math.max(0,(b-16)/54),4)*.92+.10*Math.exp(-(((a-92)/26)**2)),['#4b1d09','#a85116','#ffc766'],{...K,w:1.8,over:x=>{
  // glasets veck, solfjäder från toppen
  for(let i=1;i<14;i++){const t=i/14,a0=134+32*t,a1=16+268*t,k=a1-150;linje(x,slat([[a0,15],[150+k*.62,24+Math.abs(k)*.06],[150+k*.88,45],[a1,70]]),1.1,1.7,'rgba(40,13,4,.42)');linje(x,slat([[a0+1.6,15],[150+k*.62+2,24+Math.abs(k)*.06],[150+k*.88+2,45],[a1+2,70]]),.6,1,'rgba(255,206,130,.28)')}}});
 lasyta(x,S,'rgba(62,20,6,');
 // kanten
 malad(x,spegla([[12,66,1],[80,67.6],[149,68,1]]).slice(0,3).concat([[288,66,1],[289,72,1],[150,75],[11,72,1]]),()=>[0,26,3],(a,b)=>1.02-Math.abs(a-108)/210-(b-66)/22,MASS,{...K,w:1.4});
 // hatten och röret
 malad(x,[[126,19,1],[130,10],[140,6,1],[160,6,1],[170,10],[174,19,1],[150,21]],()=>[0,12,3],(a,b)=>1.05-Math.abs(a-143)/38-(b-6)/40,MASS,{...K,w:1.4});
 malad(x,fyra(146,-4,154,7),()=>[Math.PI/2,9,2.4],a=>1-Math.abs(a-149)/8,MASS,{...K,w:1.2});
 return x};
const lampaBiljard=()=>{const x=duk(300,236,6);fr=9;
 springa(x,20,280,69,7);
 for(const a of[86,214])for(let i=0;i<4;i++){x.lineWidth=1.7;x.strokeStyle=UT;x.beginPath();x.ellipse(a,-1+i*4.6,i%2?1.1:2.4,3.1,0,0,TAU);x.stroke();x.lineWidth=1;x.strokeStyle='#c79a55';x.stroke()}
 const S=[[52,19,1],[248,19,1],[284,68,1],[16,68,1]],gl=(a,b)=>.12+Math.pow(Math.max(0,(b-18)/50),4)*.92;
 malad(x,S,(a,b)=>[Math.atan2(b+70,a-150)+G()*.04,20,5.6],(a,b)=>gl(a,b)+.10*Math.exp(-(((a-b*.2-98)/20)**2)),['#0a2a1c','#1c6243','#b7e596'],{...K,w:1.8,over:x=>{
  // spröjsarna
  for(const t of[.25,.5,.75]){const p=[[52+196*t,18],[16+268*t,70]];linje(x,slat([p[0],[(p[0][0]+p[1][0])/2,44],p[1]]),4.4,4.4,'rgba(8,18,10,.6)')}}});
 lasyta(x,S,'rgba(9,44,28,');
 malad(x,[[49,14,1],[251,14,1],[254,21,1],[46,21,1]],()=>[0,26,3],(a,b)=>1.05-Math.abs(a-112)/200-(b-14)/18,MASS,{...K,w:1.4});
 malad(x,[[13,65,1],[287,65,1],[290,72,1],[10,72,1]],()=>[0,26,3],(a,b)=>1.05-Math.abs(a-108)/210-(b-65)/18,MASS,{...K,w:1.4});
 return x};

/* ---------- listen där väggen slutar: mahogny med mässingsnitar (baren) eller pärlemorruter (biljardbordet). Ett varv, 132 x 28 ---------- */
const VARV=132,list=(sak)=>()=>{const x=duk(VARV,28,8);fr=13;x.fillStyle=MAHO[1];x.fillRect(0,0,VARV,28);
 const D=[...Array(150)].map(()=>[R()*VARV,R()*28,18+R()*30,1.2+R()*2.2,G()]);
 for(const n of[-1,0,1])for(const[u,v,l,w,g]of D){const t=Math.max(0,Math.min(1,.62-(v-3)/40+g*.13));drag(x,u+n*VARV,v,0,l,w,0,.7);x.fillStyle=t<.5?bl(MAHO[0],MAHO[1],t*2):bl(MAHO[1],MAHO[2],t*2-1);x.fill()}
 const v=(y,h,f)=>{x.fillStyle=f;x.fillRect(0,y,VARV,h)};
 v(0,1.6,'#0b0402');v(1.6,1.8,'rgba(255,205,150,.42)');v(22.4,1.2,'rgba(255,205,150,.10)');v(23.6,4.4,'rgba(10,4,2,.72)');
 sak(x);return x};
const nitar=x=>{for(let i=0;i<6;i++){const a=11+22*i,b=12.6;prick(x,a+1,b+1.8,6.6,'rgba(8,3,1,.7)');malad(x,cirkel(a,b,5.9,14),(p,q)=>[Math.atan2(q-b,p-a)+Math.PI/2,5,2],(p,q)=>1.0-Math.hypot(p-a+2,q-b+2.6)/9.5,MASS,{kont:'rgba(30,14,8,.1)',w:.9,ut:'rgba(24,10,3,.9)'});prick(x,a-1.8,b-2.2,1.4,'rgba(255,248,222,.85)')}};
const ruter=x=>{const a=66,b=12.6,P=[[a-13,b,1],[a,b-5.4,1],[a+13,b,1],[a,b+5.4,1]];x.save();x.translate(.6,1);mjuk(x,P);x.fillStyle='rgba(8,3,1,.7)';x.fill();x.restore();malad(x,P,()=>[.4,8,2.6],(p,q)=>.75-(q-b)/14-(p-a)/50,['#a99a80','#e4d8bd','#fffaf0'],{kont:'rgba(80,60,40,.10)',w:1,ut:'rgba(24,10,3,.85)'})};

/* ---------- glaset på bardisken: tung botten, två isbitar, whisky ---------- */
const glas=()=>{const x=duk(300,236,5);fr=21;
 const kr=(y)=>60+(214-y)*.115,el=(y,r,h,a=0,b=TAU)=>{x.beginPath();x.ellipse(150,y,r,h,0,a,b)};
 const YT=[[78,34,1],[81,90],[86,150],[91,206,1],[104,214],[150,219],[196,214],[209,206,1],[214,150],[219,90],[222,34,1],[196,45],[150,49],[104,45]];
 mjuk(x,YT);x.fillStyle='rgba(150,120,84,.20)';x.fill();
 // whiskyn
 const V=[[82.6,112,1],[86,150],[89.6,188,1],[110,196],[150,199],[190,196],[210.4,188,1],[214,150],[217.4,112,1],[190,121],[150,124],[110,121]];
 malad(x,V,(a,b)=>[Math.PI/2+(a-150)*-.001+G()*.05,24,6],(a,b)=>.20+Math.exp(-(((a-178)/24)**2))*.62+Math.exp(-(((a-104)/12)**2))*.34+(b-112)/210,['#5a2106','#b85f14','#ffc255'],{kont:'rgba(60,20,4,.08)',w:0});
 x.save();el(112,68,10);x.clip();x.fillStyle='#d8882c';x.fillRect(70,96,160,32);for(let i=0;i<26;i++){drag(x,84+R()*110,104+R()*16,G()*.1,26,3,0,.7);x.fillStyle=R()<.5?'rgba(255,214,130,.45)':'rgba(120,48,8,.35)';x.fill()}x.restore();el(112,68,10);x.lineWidth=1.3;x.strokeStyle='rgba(60,20,4,.6)';x.stroke();
 // isen: två kantiga bitar som sticker upp ur ytan
 const is=(P,T,s)=>{malad(x,P,()=>[.9+G()*.2,16,6],(a,b)=>.44+s-(b-90)/170,['#a9854f','#e3c794','#fff8e4'],{kont:'rgba(90,60,20,.08)',w:1.5,ut:'rgba(70,34,10,.75)'});malad(x,T,()=>[.1+G()*.1,14,5],()=>.92,['#d9bd8c','#fbf0d3','#ffffff'],{kont:'rgba(90,60,20,.06)',w:1.3,ut:'rgba(70,34,10,.6)'})};
 is([[100,92,1],[128,102,1],[126,142,1],[101,132,1]],[[100,92,1],[122,82,1],[149,90,1],[128,102,1]],-.05);is([[128,102,1],[149,90,1],[146,130,1],[126,142,1]],[[128,102,1],[149,90,1],[149,90.6,1],[128,102.6,1]],-.3);
 is([[156,104,1],[186,96,1],[190,132,1],[161,140,1]],[[156,104,1],[166,88,1],[195,82,1],[186,96,1]],.08);is([[186,96,1],[195,82,1],[199,116,1],[190,132,1]],[[186,96,1],[195,82,1],[195,82.6,1],[186,96.6,1]],-.25);
 // glasets botten och slipning
 malad(x,[[89.6,188,1],[110,196],[150,199],[190,196],[210.4,188,1],[209,206,1],[196,214],[150,219],[104,214],[91,206,1]],()=>[0,20,4],(a,b)=>.35+Math.exp(-(((a-176)/16)**2))*.7+Math.exp(-(((a-112)/10)**2))*.5,['#4a2c12','#9c7443','#ffeec4'],{kont:'rgba(40,20,6,.1)',w:0});
 for(const a of[104,127,150,173,196]){const s=(a-150)*.02;linje(x,slat([[a-3*s,126],[a-s,160],[a,196]]),2.2,3,'rgba(64,22,4,.32)');linje(x,slat([[a+2-3*s,126],[a+2-s,160],[a+2,196]]),1,1.4,'rgba(255,226,160,.36)')}
 // blänk och kanter
 linje(x,slat([[90,52],[92.6,100],[97,158],[100,192]]),6,3,'rgba(255,250,232,.55)');linje(x,slat([[208,54],[205,104],[201,168]]),2.6,1.6,'rgba(255,250,232,.4)');
 rand(x,YT,2.4,UT);el(36,72,11);x.lineWidth=4;x.strokeStyle='rgba(20,9,4,.85)';x.stroke();x.lineWidth=2.2;x.strokeStyle='#e9d6ac';x.stroke();el(36,72,11,.5,2);x.lineWidth=2.6;x.strokeStyle='#fffbee';x.stroke();
 return x};

/* ---------- kulorna. Åttan rullar, så blänket ligger i appen och inte på bilden ---------- */
const kulan=(x,a,b,r,f,ljus=1)=>malad(x,cirkel(a,b,r,24),(p,q)=>[Math.atan2(q-b,p-a)+Math.PI/2+G()*.05,r*.42,r*.13],(p,q)=>ljus?1.0-Math.hypot(p-a+r*.36,q-b+r*.44)/(r*1.45):.42,f,{...K,w:r*.045});
const talet=(x,a,b,r,n)=>{prick(x,a,b,r,'#f1e7cf');x.lineWidth=r*.09;x.strokeStyle='rgba(60,40,20,.5)';x.stroke();x.lineWidth=r*.21;x.strokeStyle='#1c100a';
 if(n===8){x.beginPath();x.ellipse(a,b-r*.29,r*.23,r*.23,0,0,TAU);x.stroke();x.beginPath();x.ellipse(a,b+r*.25,r*.29,r*.29,0,0,TAU);x.stroke()}
 else if(n===9){x.beginPath();x.ellipse(a,b-r*.2,r*.28,r*.28,0,0,TAU);x.stroke();x.beginPath();x.moveTo(a+r*.28,b-r*.2);x.quadraticCurveTo(a+r*.3,b+r*.4,a-r*.14,b+r*.56);x.stroke()}
 else{x.beginPath();x.arc(a-r*.02,b-r*.26,r*.27,-2.5,1.4);x.stroke();x.beginPath();x.arc(a-r*.04,b+r*.25,r*.31,-1.5,2.5);x.stroke()}};
const kula=()=>{const x=duk(300,236,4);fr=31;kulan(x,150,118,100,['#15100d','#342a24','#6d5c4d'],0);talet(x,150,106,44,8);return x};
const kulor=()=>{const x=duk(300,236,5);fr=33;
 // kritan: en sliten tärning med urgröpt topp
 const B=['#173840','#3b7280','#8dbfc4'];
 malad(x,[[16,176,1],[46,184,1],[46,226,1],[17,217,1]],()=>[1.5,14,5],(a,b)=>.42-(b-170)/170,B,{...K,w:2});malad(x,[[46,184,1],[74,174,1],[73,214,1],[46,226,1]],()=>[1.5,14,5],(a,b)=>.78-(b-170)/130,B,{...K,w:2});malad(x,[[16,176,1],[44,167,1],[74,174,1],[46,184,1]],()=>[.1,12,4],()=>.95,B,{...K,w:2});
 malad(x,cirkel(45,175.6,13,12,4),()=>[0,9,3],()=>.12,B,{...K,w:1});
 // trean, oxblod
 kulan(x,126,176,50,['#3d0d09','#8f2a1f','#e58a6c']);talet(x,138,164,19,3);prick(x,107,152,7,'rgba(255,246,226,.85)');
 // nian, randig
 kulan(x,226,176,50,['#8f7a56','#e6d6b2','#fffdf2']);klipp(x,cirkel(226,176,49),()=>malad(x,[[170,150],[226,162],[282,146],[282,196],[226,212],[170,198]],()=>[.05,18,6],(a,b)=>1.0-Math.hypot(a-210,b-156)/76,['#6a3c06','#c8841f','#ffd777'],{...K,w:1.6}));talet(x,240,182,18,9);rand(x,cirkel(226,176,50,24),2.2,UT);prick(x,207,151,7,'rgba(255,255,246,.95)');
 return x};

/* ---------- darttavlan och pilen ---------- */
const tavla=()=>{const x=duk(300,236,5);fr=41;const A=150,B=118,RA=112;
 kulan(x,A,B,RA,['#070504','#17100c','#33251c']);
 const bit=(i,r0,r1,f,t)=>{const g0=(i-.5)*TAU/20-Math.PI/2,g1=g0+TAU/20,b=(r,n=4)=>[...Array(n+1)].map((_,k)=>{const g=g0+(g1-g0)*k/n;return[A+Math.cos(g)*r,B+Math.sin(g)*r]});
  const P=[...b(r1),...b(r0).reverse()].map(p=>[...p,1]),g=(g0+g1)/2;malad(x,P,()=>[g+G()*.03,18,4.4],(a,b)=>t+.12*Math.cos(g+2.3)+G()*.05,f,{kont:'rgba(20,8,4,.10)',w:.5,ut:'rgba(12,5,2,.6)'})};
 const SV=['#0b0806','#241912','#463425'],LJ=['#8d744e','#cdb488','#f0dfb8'],RO=['#4a120c','#97301f','#d2694a'],GR=['#0d2f20','#23694a','#5da581'];
 for(let i=0;i<20;i++){const m=i%2;bit(i,12,86,m?LJ:SV,.5);bit(i,52,59,m?GR:RO,.55);bit(i,84,92,m?GR:RO,.55)}
 malad(x,cirkel(A,B,13,14),()=>[.6,8,3],()=>.55,GR,{...K,w:1});malad(x,cirkel(A,B,6,12),()=>[.6,5,2],()=>.6,RO,{...K,w:.8});
 // trådarna i mässing
 x.strokeStyle='rgba(216,178,112,.75)';x.lineWidth=.9;for(const r of[13,52,59,84,92]){x.beginPath();x.arc(A,B,r,0,TAU);x.stroke()}for(let i=0;i<20;i++){const g=(i-.5)*TAU/20;x.beginPath();x.moveTo(A+Math.cos(g)*13,B+Math.sin(g)*13);x.lineTo(A+Math.cos(g)*92,B+Math.sin(g)*92);x.stroke()}
 // små märken där siffrorna sitter
 for(let i=0;i<20;i++){const g=i*TAU/20-Math.PI/2;linje(x,[[A+Math.cos(g)*98,B+Math.sin(g)*98],[A+Math.cos(g)*102,B+Math.sin(g)*102],[A+Math.cos(g)*106,B+Math.sin(g)*106]],2.6,2.2,'#d9bf8c')}
 return x};
// Pilen sitter i tavlan uppe till vänster och pekar ut mot rummet, nedåt höger. Spetsen är i (40, 30).
const pil=()=>{const x=duk(300,236,5);fr=47;x.translate(40,30);x.rotate(.62);
 // egen klippruta: verkstadens "inuti" räknar i oroterade mått, så formerna målas rakt i det vridna rummet
 linje(x,[[0,0],[20,0],[44,0]],2.4,4.4,'#e9e2d2');
 malad(x,[[40,1,1],[46,-0],[40,0]].map(p=>p),()=>[0,4,2],()=>.5,MASS,{w:0});
 malad(x,[[42,3.4,1],[52,.2],[104,.2],[112,3],[112,15,1],[104,17.6],[52,17.6],[42,14.6,1]].map(([a,b,h])=>[a,b-9,h]),()=>[Math.PI/2,8,3],(a,b)=>1.0-(b+9)/20,MASS,{...K,w:2,over:x=>{for(let i=0;i<8;i++)linje(x,[[58+i*6,-10],[58+i*6,0],[58+i*6,10]],1.8,1.8,'rgba(50,26,6,.55)')}});
 x.fillStyle='#d2ab66';x.fillRect(43,-7,68,5);x.fillStyle='rgba(255,246,214,.7)';x.fillRect(46,-6,62,1.6);for(let i=0;i<9;i++){x.fillStyle='rgba(50,26,6,.6)';x.fillRect(54+i*6,-8,1.8,16)}
 x.fillStyle='#8a5f2a';x.fillRect(43,2,68,5.4);
 x.fillStyle='#2b130a';x.fillRect(111,-4,54,8);x.fillStyle='#74412a';x.fillRect(111,-2.6,54,2.4);
 for(const[s,f]of[[-1,['#3f0f0a','#a5402c','#e39272']],[1,['#2c0a07','#7c2a1d','#b4583f']]]){x.beginPath();x.moveTo(142,0);x.lineTo(162,s*25);x.lineTo(202,s*25);x.lineTo(194,0);x.closePath();x.fillStyle=f[1];x.fill();x.save();x.clip();for(let i=0;i<60;i++){drag(x,146+R()*54,s*R()*26,s*(.9+G()*.12),16,3.4,0,.7);const t=R();x.fillStyle=t<.5?bl(f[0],f[1],t*2):bl(f[1],f[2],t*2-1);x.fill()}x.restore();x.lineWidth=2;x.strokeStyle=UT;x.stroke()}
 x.lineWidth=1.8;x.strokeStyle=UT;x.strokeRect(111,-4,40,8);x.strokeRect(43,-7.6,68,15.2);
 return x};

/* ---------- klockan i baren. Visarna ligger i appen ---------- */
const klocka=()=>{const x=duk(300,236,5);fr=53;const A=150,B=118;
 malad(x,cirkel(A,B,114,28),(p,q)=>[Math.atan2(q-B,p-A)+Math.PI/2+G()*.03,26,6],(p,q)=>{const d=Math.hypot(p-A,q-B);return .62-(q-B)/230-(p-A)/420+.34*Math.exp(-(((d-104)/5)**2))-.25*Math.exp(-(((d-95)/3)**2))},MAHO,{...K,w:2.4});
 malad(x,cirkel(A,B,93,28),(p,q)=>[Math.atan2(q-B,p-A)+Math.PI/2,16,3],(p,q)=>.9-(q-B)/220-(p-A)/380,MASS,{...K,w:1.8});
 malad(x,cirkel(A,B,84,28),(p,q)=>[.7+G()*.5,22,9],(p,q)=>.62-Math.hypot(p-A+18,q-B+22)/230,['#8b6d42','#d2b988','#f3e4c0'],{kont:'rgba(90,60,30,.05)',w:1.8,ut:UT});
 for(let i=0;i<12;i++){const g=i*TAU/12,s=i%3?[73,66]:[75,58],c=Math.cos(g),t=Math.sin(g);linje(x,[s[0],(s[0]+s[1])/2,s[1]].map(r=>[A+c*r,B+t*r]),i%3?4:7,i%3?3.4:5.6,'#2a150b')}
 // månen över sextimmarsstrecket: det är en nattklocka
 x.save();x.beginPath();x.arc(A,B+36,14,0,TAU);x.fillStyle='#6e3a1c';x.fill();x.beginPath();x.arc(A+6.6,B+31.6,11.6,0,TAU);x.fillStyle='#d6be8e';x.fill();x.restore();
 return x};
const SAKER={'lampa-bar':lampaBar,'lampa-biljard':lampaBiljard,'list-bar':list(nitar),'list-biljard':list(ruter),glas,kula,kulor,tavla,pil,klocka};
