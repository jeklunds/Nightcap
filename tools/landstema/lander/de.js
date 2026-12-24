// Tyskland: ölsejdel i stengods med tennlock och skum. Kolsvart fält, guldgul kant med pepparkakshjärtan, kringlor i hörnen.
// Undvik eklöv i guld på svart (liknar militära utmärkelser), örnen, järnkors, ölmärken och text på hjärtana.
const GODS=['#626a75','#b4bbc1','#f2f3ef'],TENN=['#4b5259','#8d959b','#dfe3e4'],SKUM=['#d9c79c','#fbf3dc','#ffffff'],KOB='#24459c',KOL='#5f82cf',UT='rgba(18,16,20,.88)',KONT='rgba(40,46,60,.06)';
const LX=226,LY=82;                                       // gångjärnet: locket vrids kring den här punkten
/* ---------- locket: tenn med knopp och tumgrepp ---------- */
const kropp=()=>{const x=duk(300,236,6);
 // tumgreppet bakom gångjärnet
 malad(x,[[220,80,1],[222,68],[226.6,59],[233,54,1],[239,59,1],[234,66],[232.4,74],[233,84,1]],()=>[-1.2,14,3],(a,b)=>.95-(a-222)/26,TENN,{kont:KONT,ut:UT});malad(x,[[238,45],[243.6,47.4],[246,53],[243.6,58.6],[238,61],[232.4,58.6],[230,53],[232.4,47.4]],()=>[.4,8,3],(a,b)=>1.02-Math.hypot(a-235.6,b-50.4)/15,TENN,{kont:KONT,ut:UT});prick(x,235.4,50.2,1.8,'#ffffff');
 // kupan, i två steg
 malad(x,[[122,72,1],[126,60],[138,49],[154,43.4],[170,41.6],[186,43.4],[202,49],[214,60],[218,72,1],[196,77],[170,78],[144,77]],(a,b)=>[(a-170)*.013+G()*.02,30,3.4],(a,b)=>.98-Math.abs(a-150)/84-(b-42)/110,TENN,{kont:KONT,ut:UT});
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
 // skummet under locket
 const SK=[[119,92,1],[118,80],[123,70],[132,66.6],[140,69],[147,60.6],[158,58],[166,62.6],[174,57],[186,58],[193,65],[203,63],[212,69],[217,78],[218,92,1]];
 malad(x,SK,(a,b)=>[G()*.5,8,5],(a,b)=>1.05-(b-58)/60-(a-150)/200,SKUM,{kont:'rgba(120,90,40,.08)',ut:'rgba(90,62,24,.8)'});for(let i=0;i<34;i++){const a=124+R()*90,b=66+R()*20,r=1+R()*2;x.lineWidth=.7;x.strokeStyle='rgba(150,116,60,.5)';x.beginPath();x.arc(a,b,r,0,TAU);x.stroke()}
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
 // skummet som har runnit över kanten: små bubblor överst, sedan tre droppar
 const DR=[[110.4,92],[109,86.6],[113,82.4],[119,83],[128,85],[142,87],[158,87.6],[168,87.4],[172.6,91],[170.4,96.4],[165,98],[161.6,102.4],[157,103.6],[153,100.6],[150,100.4],[148,106],[147.4,117],[143,124],[137.6,119.6],[137,107],[133,102.6],[129.6,105],[128.6,113],[124.4,118],[119.6,114],[118.6,104],[114.6,98.6]];
 malad(x,DR,()=>[Math.PI/2+G()*.4,7,4.6],(a,b)=>1.08-(a-112)/130-(b-86)/62,SKUM,{kont:'rgba(120,90,40,.05)',ut:'rgba(90,62,24,.85)',over:x=>{linje(x,kurva([[140.4,104],[140,112],[141.4,119]]),2,1.4,'rgba(255,255,255,.95)');linje(x,kurva([[122,103],[122.2,108],[123,113]]),1.8,1.2,'rgba(255,255,255,.95)')}});
 for(const[a,b,r]of[[113.6,87.6,2.6],[120,90,3.2],[127.4,91.4,2.4],[134.4,92.6,3.3],[142,93.6,2.6],[149.6,93.6,3.1],[157.4,94.6,2.7],[165,92.6,3],[124.6,97.4,1.8],[133.6,98.6,1.5],[142,100,1.9],[155.4,99.4,1.4],[117.6,95.4,1.6]]){prick(x,a,b,r+.35,'rgba(140,104,48,.55)');prick(x,a,b,r,'#fffaf0');prick(x,a+r*.22,b+r*.26,r*.62,'#f4e6c4');prick(x,a-r*.3,b-r*.34,r*.32,'#ffffff')}
 return x};
/* ---------- kanten: tre pepparkakshjärtan per varv ---------- */
const PER=84,BOTTEN='#dda11f';
const HJ=[[0,10.6,1],[4.4,7.4],[9.4,1.6],[10.9,-4],[8.4,-8.4],[3.8,-8.4],[0,-4.8,1],[-3.8,-8.4],[-8.4,-8.4],[-10.9,-4],[-9.4,1.6],[-4.4,7.4]];
const hjarta=(x,a,b,k)=>{const H=q=>HJ.map(([u,v,c])=>[a+u*k*q,b+v*k*q+(1-q)*-.4,c]);
 mjuk(x,H(1.06));x.fillStyle='#2b1006';x.fill();mjuk(x,H(.98));x.fillStyle='#74380f';x.fill();x.save();mjuk(x,H(.98));x.clip();for(let i=0;i<46;i++){drag(x,a+G()*7,b+G()*6,G()*.6,4,1.8,0,.8);x.fillStyle=bl('#5e2a0a','#9a5420',R());x.fill()}x.restore();
 // glasyren: en rad små spritsade klickar längs kanten
 const Q=kurva([...H(.76),H(.76)[0]].map(p=>p.slice(0,2)),6);let s=0;for(let i=1;i<Q.length;i++){const d=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);s+=d;if(s>=2.2){s=0;if(Math.abs(Q[i][0]-a)>4.6||Q[i][1]>b)prick(x,...Q[i],1.12,'#fffaf0')}}
 for(let i=0;i<5;i++){const g=i*TAU/5-Math.PI/2;prick(x,a+Math.cos(g)*1.9*k,b+1.6+Math.sin(g)*1.9*k,1.3*k,'#fffaf0')}prick(x,a,b+1.6,1.15*k,'#f2b92f')};
const rosett=(x,a,b,k)=>{for(const s of[-1,1]){mjuk(x,[[a,b,1],[a+s*2.2*k,b-2.7*k],[a+s*5.4*k,b-3*k],[a+s*5.9*k,b],[a+s*5.2*k,b+2.3*k],[a+s*2.2*k,b+1.6*k]]);x.fillStyle='#d0242c';x.fill();x.lineWidth=.55;x.strokeStyle='#4a0a0c';x.stroke();linje(x,[[a+s*1.4*k,b-.4*k],[a+s*3.2*k,b-.9*k],[a+s*4.8*k,b-1*k]],.8,.5,'#ff8f86')}prick(x,a,b,1.75*k,'#4a0a0c');prick(x,a,b,1.3*k,'#e2404a')};
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12);fr=9;x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);for(const c of[14,42,70]){hjarta(x,c,15.4,1);rosett(x,c,8.4,.92)}for(const c of[28,56])prick(x,c,15,1.5,'#7a1016');return[x,m]};
/* ---------- hörnen: kringla med salt ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12);fr=4;x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);x.translate(15,15);x.scale(.9,.9);x.translate(-15,-15.4);
 const V=kurva([[9.4,22.6],[12.4,17.8],[15.6,13.6],[19.2,8.6],[22.8,6.8],[25.4,9.8],[25,15],[21.6,20.6],[15,23.8],[8.4,20.6],[5,15],[4.6,9.8],[7.2,6.8],[10.8,8.6],[14.4,13.6],[17.6,17.8],[20.6,22.6]],8),n=V.length;
 const drar=(q=V)=>{for(const[w,f]of[[5.4,'#321204'],[4.2,'#8f4514'],[2.7,'#b96a26']]){x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.lineWidth=w;x.strokeStyle=f;x.stroke()}linje(x,q.map(([a,b])=>[a-.5,b-.8]),1.1,1.1,'rgba(255,214,140,.85)')};
 drar();drar(V.slice(0,Math.round(n*.17)));drar(V.slice(Math.round(n*.80)));
 for(const[a,b,g]of[[8,19.4,.3],[12.6,23.2,.9],[17.2,23.2,.1],[22.4,19.2,.6],[25,13,.2],[5.2,12.6,.8],[8,7.2,.4],[22,7.2,1],[15,14.6,.7]]){x.save();x.translate(a,b);x.rotate(g);x.fillStyle='rgba(50,18,4,.75)';x.fillRect(-.8,-.65,2,1.8);x.fillStyle='#fffdf6';x.fillRect(-.95,-.9,1.8,1.6);x.restore()}
 return[x,m]};
const LAND={kropp,ben,kant,horn,falt:'#15110f',val:'uppratt'};
