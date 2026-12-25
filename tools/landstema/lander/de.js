// Tyskland: ölsejdel i stengods med tennlock och skum. Kolsvart fält, guldgul kant med ett band i svart, rött och guld, kringlor i hörnen.
// Undvik eklöv i guld på svart (liknar militära utmärkelser), örnen, järnkors och ölmärken.
const GODS=['#77797f','#cdcec9','#fffcf0'],TENN=['#4e555c','#99a1a6','#eef1f1'],SKUM=['#dcc48e','#fbf1d6','#ffffff'],KOB='#24459c',KOL='#5f82cf',UT='rgba(18,16,20,.88)',KONT='rgba(40,46,60,.06)';
const LX=226,LY=82;                                       // gångjärnet: locket vrids kring den här punkten
/* ---------- locket: tenn med knopp och tumgrepp ---------- */
const kropp=()=>{const x=duk(300,236,6);
 // tumgreppet bakom gångjärnet
 malad(x,[[220,80,1],[222,68],[226.6,59],[233,54,1],[239,59,1],[234,66],[232.4,74],[233,84,1]],()=>[-1.2,14,3],(a,b)=>.95-(a-222)/26,TENN,{kont:KONT,ut:UT});malad(x,[[238,45],[243.6,47.4],[246,53],[243.6,58.6],[238,61],[232.4,58.6],[230,53],[232.4,47.4]],()=>[.4,8,3],(a,b)=>1.02-Math.hypot(a-235.6,b-50.4)/15,TENN,{kont:KONT,ut:UT});prick(x,235.4,50.2,1.8,'#ffffff');
 // kupan, i två steg
 malad(x,[[122,72,1],[126,60],[138,49],[154,43.4],[170,41.6],[186,43.4],[202,49],[214,60],[218,72,1],[196,77],[170,78],[144,77]],(a,b)=>[(a-170)*.013+G()*.02,30,3.4],(a,b)=>.98-Math.abs(a-150)/84-(b-42)/110,TENN,{kont:KONT,ut:UT});
 // tennet blänker: ett mjukt ljus till vänster och en smal reflex till höger
 x.save();mjuk(x,[[122,72,1],[126,60],[138,49],[154,43.4],[170,41.6],[186,43.4],[202,49],[214,60],[218,72,1],[196,77],[170,78],[144,77]]);x.clip();for(const[a,b,r,k]of[[146,57,21,.85],[205,64,11,.34]]){const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(255,255,252,${k})`);g.addColorStop(1,'rgba(255,255,252,0)');x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)}x.restore();
 linje(x,kurva([[129,62],[148,55.6],[170,53.6],[192,55.6],[211,62]]),1.6,1.6,'rgba(30,34,40,.55)');linje(x,kurva([[130,64.4],[148,58.2],[166,56.4]]),1.8,1,'rgba(255,255,255,.75)');
 malad(x,[[112.6,73],[118,70],[142,72.6],[170,73.6],[198,72.6],[222,70],[228,73],[228.4,81],[222,85.4],[198,87.6],[170,88.4],[142,87.6],[118,85.4],[112,81]],(a,b)=>[(a-170)*-.002+G()*.02,30,3.2],(a,b)=>1.02-Math.abs(a-146)/96-(b-72)/36,TENN,{kont:KONT,ut:UT});
 linje(x,kurva([[114,79.6],[142,82.4],[170,83.2],[198,82.4],[227,79.6]]),1.5,1.5,'rgba(30,34,40,.5)');
 // knoppen
 malad(x,[[163,43,1],[165,37],[175,37],[177,43,1]],()=>[0,8,3],a=>.9-(a-163)/18,TENN,{kont:KONT,ut:UT,w:1.2});malad(x,[[170,22],[177,25],[180,31],[177,37],[170,39.4],[163,37],[160,31],[163,25]],(a,b)=>[(a-170)*.1,9,3.4],(a,b)=>1.05-Math.hypot(a-167,b-28)/16,TENN,{kont:KONT,ut:UT});prick(x,166.6,28,2.2,'#ffffff');
 return x};
/* ---------- sejdeln, skummet och handtaget står still ---------- */
const cyl=(a,b)=>.98-Math.abs(a-150)/92-Math.max(0,a-190)/120-Math.max(0,126-a)/60;
const ben=()=>{const x=duk(300,236,6);fr=37;
 // handtaget
 const HA=[[214,104,1],[236,99],[256,104],[269,120],[270,146],[260,170],[242,184],[216,192,1],[216,177,1],[234,171],[247,159],[254.6,144],[254,126],[247,115],[235,112.6],[214,118,1]];
 malad(x,HA,(a,b)=>[Math.atan2(b-146,a-226)+Math.PI/2+G()*.05,14,4.4],(a,b)=>.92-(b-100)/170-Math.abs(Math.hypot(a-222,(b-145)*.92)-39)/22,GODS,{kont:KONT,ut:UT,over:x=>{const M=kurva([[222,110],[239,106],[253,110.4],[262,123],[263,145],[254,166],[238,179],[220,184]],8);for(let i=9;i<M.length-6;i+=7){const[a,b]=M[i],g=Math.atan2(M[i+1][1]-M[i-1][1],M[i+1][0]-M[i-1][0])-Math.PI/2;drag(x,a+Math.cos(g)*9,b+Math.sin(g)*9,g+Math.PI,14.5,6.6,0,1.3);x.fillStyle=KOB;x.fill()}}});
 // beslaget som håller locket
 malad(x,[[219,82,1],[233,80,1],[236,90],[243,98],[245,107],[238,111],[230,107],[226,98],[219,93,1]],()=>[1.2,11,3.4],(a,b)=>.92-(a-220)/40,TENN,{kont:KONT,ut:UT});
 // skummet under locket, syns när det slår upp
 puffar(x,[[196,68,11],[180,62,12],[160,61,12.5],[143,67,11.5],[128,77,10],[210,77,9.5],[152,76,13],[172,77,13],[192,78,12],[136,84,9],[204,85,9]],SKUM,'rgba(90,62,24,.85)',1.2);
 // sejdeln
 const KR=[[118,88,1],[115.4,112],[113.6,142],[114.4,172],[117.4,200],[119,220],[142,224],[170,225],[198,224],[221,220],[222.6,200],[225.6,172],[226.4,142],[224.6,112],[222,88,1]];
 malad(x,KR,(a,b)=>[Math.PI/2+(a-170)*-.0008+G()*.04,22,5.4],cyl,GODS,{kont:KONT,ut:UT,over:x=>{
  const band=(b,h,f,k=3.4)=>{const P=[...[...Array(13)].map((_,i)=>[112+i*9.7,b+k*Math.sin(Math.PI*i/12)]),...[...Array(13)].map((_,i)=>[228.4-i*9.7,b+h+k*Math.sin(Math.PI*i/12)])];mjuk(x,P);x.fillStyle=f;x.fill()};
  band(96,5.6,KOB);band(104.4,1.8,KOB);band(196,1.8,KOB);band(200.6,6,KOB);
  // rutmönster mellan banden
  for(let i=0;i<9;i++){const t=(i+.5)/9,a=170-55*Math.cos(Math.PI*t),q=1.6+4.4*Math.sin(Math.PI*t);x.beginPath();x.moveTo(a-q,98.8+3.4*Math.sin(Math.PI*t));x.lineTo(a,96.9+3.4*Math.sin(Math.PI*t));x.lineTo(a+q,98.8+3.4*Math.sin(Math.PI*t));x.lineTo(a,100.7+3.4*Math.sin(Math.PI*t));x.closePath();x.fillStyle='#f2f3ef';x.fill()}
  for(let i=0;i<13;i++){const t=(i+.5)/13,a=170-55*Math.cos(Math.PI*t);prick(x,a,203.6+3.4*Math.sin(Math.PI*t),1.5*(.4+.6*Math.sin(Math.PI*t)),'#f2f3ef')}
  // rankor åt sidorna, smalare mot kanten som på en rund yta
  const M=168;for(const s of[-1,1]){const P=q=>kurva(q.map(([u,v])=>[M+s*(31+(u-31)*.80),v]));linje(x,P([[34,151],[42,139],[54,136],[59,145],[52,151],[47,146]]),3.2,1.8,KOB);linje(x,P([[34,155],[42,167],[54,170],[59,161],[52,155]]),3.2,1.8,KOB);
   for(const[u,b,g,l]of[[31,129,-.95,13],[44,125,-1.45,12],[31,177,.95,13],[44,181,1.45,12]])kblad(x,M+s*u,b,s>0?g:Math.PI-g,l,8,0,[KOB,KOL])}
  // medaljongen med blomman
  x.save();x.translate(168,153);x.scale(.94,1);prick(x,0,0,34,KOB);prick(x,0,0,30.6,'#e9ecea');x.lineWidth=1.3;x.strokeStyle=KOB;x.beginPath();x.arc(0,0,27.4,0,TAU);x.stroke();
  for(let i=0;i<8;i++){const g=i*TAU/8+TAU/16;drag(x,Math.cos(g)*8,Math.sin(g)*8,g,17,5.4,0,.6);x.fillStyle=KOL;x.fill()}
  for(let i=0;i<8;i++){const g=i*TAU/8;kblad(x,Math.cos(g)*5,Math.sin(g)*5,g,20,12,0,[KOB,KOL])}
  prick(x,0,0,7.4,KOB);prick(x,0,0,5,'#e0aa3c');prick(x,-1.3,-1.5,1.6,'#fff0b8');for(let i=0;i<20;i++){const g=i*TAU/20;prick(x,Math.cos(g)*32.3,Math.sin(g)*32.3,1.05,'#f2f3ef')}x.restore();
  // blank glasyr till vänster, skugga till höger
  linje(x,kurva([[127,112],[124.6,142],[126,176],[128,190]]),5.4,4,'rgba(255,255,255,.62)');x.fillStyle='rgba(24,28,44,.20)';mjuk(x,[[206,86,1],[230,86,1],[230,220,1],[204,220,1],[212,190],[214,150],[211,112]]);x.fill()}});
 // foten
 malad(x,[[112,213],[118,215.4],[142,218.6],[170,219.6],[198,218.6],[222,215.4],[228,213],[231,219],[230.4,227],[222,231],[198,234],[170,234.8],[142,234],[118,231],[109.6,227],[109,219]],(a,b)=>[(a-170)*-.002+G()*.03,20,4.4],(a,b)=>cyl(a,b)-(b-216)/70,GODS,{kont:KONT,ut:UT,over:x=>linje(x,kurva([[108,223.4],[140,226.8],[170,227.8],[200,226.8],[232,223.4]]),3,3,KOB)});
 // skummet som pressas ut under locket: en mjuk krage, och två droppar som rinner
 const DR=[[[130,92],[130,104],[129.6,113],8.6],[[146,92],[146.4,110],[146,123],9.4],[[205,92],[205.4,99],[205,104],7.4]];for(const[w,f]of[[2.6,'rgba(90,62,24,.85)'],[0,SKUM[1]]])for(const[p,q,r,b]of DR){x.beginPath();x.moveTo(...p);x.quadraticCurveTo(...q,...r);x.lineWidth=b+w;x.strokeStyle=f;x.stroke()}
 puffar(x,[[226,88,4.6],[216.5,90,7.4],[201,90,9.2],[213,94,4],[184,91.6,6.4],[172,90,9],[190.6,95,4.2],[158.6,93,6.4],[163,97,4.4],[128,91.4,10.6],[146,92,11],[116.4,89.4,6.6],[137.6,99,5]],SKUM,'rgba(90,62,24,.85)',1.2);
 for(const[p,,r,b]of DR){x.fillStyle=SKUM[1];x.fillRect(p[0]-b/2+.2,p[1]+3,b-.4,6);linje(x,[[p[0]-b*.2,p[1]+4],[p[0]-b*.2,(p[1]+r[1])/2+4],[r[0]-b*.16,r[1]+1]],2.4,1.6,'#ffffff');linje(x,[[p[0]+b*.30,p[1]+8],[p[0]+b*.32,(p[1]+r[1])/2+4],[r[0]+b*.24,r[1]+1.6]],1.7,1.4,'rgba(196,164,104,.75)')}
 return x};
/* ---------- kanten: ett band i svart, rött och guld ---------- */
const BOTTEN='#cf8f12',FLAGGA=[['#17120f',1],['#c11f27',1],['#ffd548',1]];
/* ---------- hörnen: kringla med salt ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12);fr=4;x.translate(15,15);x.scale(.9,.9);x.translate(-15,-15.4);
 const V=kurva([[9.4,22.6],[12.4,17.8],[15.6,13.6],[19.2,8.6],[22.8,6.8],[25.4,9.8],[25,15],[21.6,20.6],[15,23.8],[8.4,20.6],[5,15],[4.6,9.8],[7.2,6.8],[10.8,8.6],[14.4,13.6],[17.6,17.8],[20.6,22.6]],8),n=V.length;
 const drar=(q=V)=>{for(const[w,f]of[[5.4,'#321204'],[4.2,'#8f4514'],[2.7,'#b96a26']]){x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.lineWidth=w;x.strokeStyle=f;x.stroke()}linje(x,q.map(([a,b])=>[a-.5,b-.8]),1.1,1.1,'rgba(255,214,140,.85)')};
 drar();drar(V.slice(0,Math.round(n*.17)));drar(V.slice(Math.round(n*.80)));
 for(const[a,b,g]of[[8,19.4,.3],[12.6,23.2,.9],[17.2,23.2,.1],[22.4,19.2,.6],[25,13,.2],[5.2,12.6,.8],[8,7.2,.4],[22,7.2,1],[15,14.6,.7]]){x.save();x.translate(a,b);x.rotate(g);x.fillStyle='rgba(50,18,4,.75)';x.fillRect(-.8,-.65,2,1.8);x.fillStyle='#fffdf6';x.fillRect(-.95,-.9,1.8,1.6);x.restore()}
 return[x,m]};
const LAND={kropp,ben,horn,band:FLAGGA,falt:'#15110f',val:'uppratt'};
