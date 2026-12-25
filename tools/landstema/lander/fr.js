// Frankrike: Eiffeltornet i dagsljus. Ljusare blått fält än de andra blå länderna, blekt blågrå kant med ett band i blått, vitt och rött, croissant i hörnen.
// Undvik tornets kvällsbelysning (skyddad, dagsbilden är fri), tuppen som i fotbollsförbundets märke och liljan. Fyrverkeriet står bredvid tornet, aldrig på det.
const JARN=['#241309','#4a2c16','#7a4d28'],BJ='#dca262',BL='#ffe2ac',BM='#9a6431',UT='rgba(34,18,8,.9)',KONT='rgba(20,10,4,.12)',LOV=['#255a2a','#559a3a','#b4da66'];
const CX=178;                                             // tornets mittlinje
/* ---------- tornet, gräset och träden står still ---------- */
const ur=P=>y=>{const Q=ur.k.get(P)||ur.k.set(P,kurva(P,10)).get(P);let i=0;while(i<Q.length-2&&Q[i+1][0]<y)i++;const a=Q[i],b=Q[i+1];return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0]||1)))};ur.k=new Map();
const TOPP=ur([[34,4.6],[60,5.8],[85,7.4],[110,9.6],[128,12],[142,14.6]]),MITT=ur([[146,15.6],[158,18.6],[170,22.6],[182,27.4]]),MIN=ur([[158,6.2],[170,8.4],[182,11]]),BEN=ur([[190,32.4],[203,37],[217,42.6],[231,49.4]]),BIN=ur([[190,19],[203,23.6],[217,29],[231,35]]);
const streck=(x,P,w,f)=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.lineWidth=w;x.strokeStyle=f;x.stroke()};
const steg=(a,b,n=12)=>[...Array(n+1)].map((_,i)=>a+(b-a)*i/n);
const balk=(x,P,w,f=BJ,l=BL)=>{streck(x,P,w+1.1,UT);streck(x,P,w,f);streck(x,P.map(([a,b])=>[a-w*.2,b-w*.16]),w*.34,l)};
const natverk=(x,L,H,ys,w,f)=>{for(let i=0;i<ys.length-1;i++){const[a,b]=[ys[i],ys[i+1]];streck(x,[[L(a),a],[H(b),b]],w,bl(f,BM,.25));streck(x,[[H(a),a],[L(b),b]],w,f);if(i)streck(x,[[L(a),a],[H(a),a]],w*1.1,f)}};
const sida=(f,s,a,b)=>steg(a,b).map(y=>[CX+s*f(y),y]);
// träden: runda kronor av små löv, utan mässingstråd så att tornet är ensamt om den
const trad=(x,a,b,r)=>{linje(x,[[a,236],[a,b+r],[a,b]],4.4,3,'#5d3a1c');const B=[];for(let i=0;i<8;i++){const g=i*TAU/8+.3;B.push([a+Math.cos(g)*r*.56,b+Math.sin(g)*r*.50,r*.50])}B.push([a,b,r*.6]);for(const[u,v,q]of B)prick(x,u,v,q+.8,'#173f22');
 for(let i=0;i<r*13;i++){const[u,v,q]=B[i%B.length],g=R()*TAU,k=Math.sqrt(R())*q,p=u+Math.cos(g)*k,w=v+Math.sin(g)*k,t=Math.max(0,Math.min(1,.58-(p-a)/r*.30-(w-b)/r*.42+G()*.14));drag(x,p,w,R()*TAU,4.6,3.4,0,.8);x.fillStyle=t<.5?bl(LOV[0],LOV[1],t*2):bl(LOV[1],LOV[2],t*2-1);x.fill()}};
const bak=()=>{const x=duk(300,236,6);fr=33;
 trad(x,88,199,19);trad(x,115,211,13);trad(x,269,199,19);trad(x,242,211,13);
 malad(x,[[56,235.6,1],[62,228.6],[84,224.4],[112,222.4],[146,221.4],[178,221],[210,221.4],[244,222.4],[272,224.4],[293,228.6],[298,235.6,1]],(a,b)=>[-Math.PI/2+(a-178)/420+G()*.35,6,2.6],(a,b)=>.9-(b-220)/24-(a-150)/520,LOV,{kont:'rgba(12,40,12,.10)',w:0});gras(x,58,296,235,()=>8,70,['#34702f','#c0de6c'],.4,2.6);return x};
const ben=()=>{const x=duk(300,236,6);fr=33;
 // underdelen: ben, valv och bjälklag i ett stycke
 const V=(a,b,n=20)=>[...Array(n+1)].map((_,i)=>{const g=Math.PI*i/n;return[CX+Math.cos(g)*a,231-Math.sin(g)*b]}),U=[...sida(BEN,-1,231,188),...sida(BEN,1,188,231),...V(35,27)].map((p,i,A)=>p);
 const fyll=(P,box)=>{x.save();x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.clip();x.fillStyle=JARN[1];x.fillRect(...box);maladyta(x,{guide:()=>[Math.PI/2+G()*.3,9,3],inne:()=>true,box,ton:(a,b)=>.5-(a-CX)/110,farger:JARN,kont:KONT});x.restore()};
 fyll(U,[124,186,108,47]);x.save();x.beginPath();U.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.clip();
 for(const s of[-1,1])natverk(x,y=>CX+s*BIN(y),y=>CX+s*BEN(y),[188,199,209.6,220,231],1.7,s<0?BJ:bl(BJ,BM,.35));
 for(let i=0;i<4;i++){const a=CX-19+i*9.5;streck(x,[[a,190],[a+9.5,199]],1.4,bl(BJ,BM,.3));streck(x,[[a+9.5,190],[a,199]],1.4,BJ)}
 for(let i=0;i<=12;i++){const g=Math.PI*(i+.5)/13;streck(x,[[CX+Math.cos(g)*36,231-Math.sin(g)*28],[CX+Math.cos(g)*42,231-Math.sin(g)*34]],1.2,bl(BJ,BM,.2))}x.restore();
 balk(x,[[CX-22,199.4],[CX+22,199.4]],1.8);for(const s of[1,-1]){balk(x,sida(BIN,s,190,212),1.8,s<0?BJ:bl(BJ,BM,.3));balk(x,sida(BEN,s,190,231),2.6,s<0?bl(BJ,BL,.35):bl(BJ,BM,.2))}
 balk(x,V(39.4,31.2),1.6);balk(x,V(35.6,27.4),2.6,bl(BJ,BL,.3));
 // stenfötterna
 for(const s of[-1,1]){malad(x,[[CX+s*31,228.4,1],[CX+s*53.4,228.4,1],[CX+s*55,234.8,1],[CX+s*30,234.8,1]],()=>[G()*.1,9,3],(a,b)=>.9-(a-120)/220,['#8f856c','#d5cab0','#fffaf0'],{kont:KONT,ut:UT,w:1.1})}
 // mellandelen: två ben med luft emellan
 const M=[...sida(MITT,-1,184,146),...sida(MITT,1,146,184),[CX+11.4,184],...sida(MIN,1,182,158),...sida(MIN,-1,158,182),[CX-11.4,184]];fyll(M,[148,144,60,42]);x.save();x.beginPath();M.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.clip();
 for(const s of[-1,1])natverk(x,y=>CX+s*(y>158?MIN(y):2+(y-146)*.35),y=>CX+s*MITT(y),[146,157.6,169.4,182],1.7,s<0?BJ:bl(BJ,BM,.35));x.restore();
 balk(x,[[CX-17.6,157.4],[CX+17.6,157.4]],1.7);for(const s of[1,-1]){balk(x,sida(MIN,s,158,182),1.7,s<0?BJ:bl(BJ,BM,.3));balk(x,sida(MITT,s,146,184),2.4,s<0?bl(BJ,BL,.35):bl(BJ,BM,.2))}
 // överdelen: ett högt smalt nätverk
 const O=[...sida(TOPP,-1,142,34),...sida(TOPP,1,34,142)];fyll(O,[162,32,32,112]);x.save();x.beginPath();O.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.clip();
 natverk(x,y=>CX-TOPP(y),y=>CX+TOPP(y),[34,42,51,61,72,84.6,99,116,142],1.6,BJ);x.restore();
 for(const s of[1,-1])balk(x,sida(TOPP,s,34,142),2.1,s<0?bl(BJ,BL,.35):bl(BJ,BM,.2));balk(x,[[CX-9.4,86],[CX+9.4,86]],2.2);
 // plattformarna
 const platt=(y,h,w,n)=>{malad(x,[[CX-w,y,1],[CX+w,y,1],[CX+w-1.6,y+h,1],[CX-w+1.6,y+h,1]],()=>[G()*.06,12,2.6],(a,b)=>.95-(a-CX+w)/w*.34-(b-y)/h*.3,[BM,BJ,BL],{kont:KONT,ut:UT,w:1.2,over:x=>{x.fillStyle='rgba(44,24,10,.82)';for(let i=0;i<n;i++){const u=CX-w+2.2+(i+.5)*(2*w-4.4)/n,q=(2*w-4.4)/n*.32;x.beginPath();x.moveTo(u-q,y+h-1.6);x.lineTo(u-q,y+h*.5);x.arc(u,y+h*.5,q,Math.PI,0);x.lineTo(u+q,y+h-1.6);x.closePath();x.fill()}}});balk(x,[[CX-w-.8,y-.4],[CX+w+.8,y-.4]],1.5,bl(BJ,BL,.4))};
 platt(181.4,9.8,34.6,13);platt(140.4,8,19,8);
 // toppen
 streck(x,[[CX,25],[CX,5]],3,UT);streck(x,[[CX,25],[CX,5]],1.8,BL);
 malad(x,[[CX-4.6,31,1],[CX-4.4,25.4],[CX-2.6,21.6],[CX,20.4],[CX+2.6,21.6],[CX+4.4,25.4],[CX+4.6,31,1]],()=>[Math.PI/2,6,2.4],a=>.95-(a-CX+4)/12,[BM,BJ,BL],{kont:KONT,ut:UT,w:1.1});platt(30.6,5.6,7.6,4);
 return x};
/* ---------- fyrverkeriet: tänds när svaret är rätt, syns inte i vila ---------- */
const kropp=()=>{const x=duk(300,236,6);fr=5;
 for(const[a,b,r,n,f,g]of[[118,50,44,18,'#ffd55c','#fff6cf'],[243,46,40,18,'#ff6b5e','#ffe3d6'],[262,118,25,14,'#fff8e6','#ffffff'],[96,122,22,14,'#a9d4ff','#ffffff']]){
  for(let i=0;i<n;i++){const v=i*TAU/n+.1,l=r*(i%2?.74:1),c=Math.cos(v),s=Math.sin(v),P=kurva([[a+c*r*.17,b+s*r*.17],[a+c*l*.6,b+s*l*.6-.4],[a+c*l*.93,b+s*l*.93+l*.035]]);linje(x,P,1.4,r*.115,f);linje(x,P.slice(3),.6,r*.05,g);prick(x,a+c*l*1.02,b+s*l*1.02+l*.05,r*.066,f);prick(x,a+c*l*1.02,b+s*l*1.02+l*.05,r*.036,g)}
  for(let i=0;i<8;i++){const v=i*TAU/8+.3;prick(x,a+Math.cos(v)*r*.1,b+Math.sin(v)*r*.1,r*.028,g)}}
 return x};
/* ---------- kanten: ett band i blått, vitt och rött ---------- */
const BOTTEN='#b9cbdc',FLAGGA=[['#2750a8',1],['#fffdf4',1],['#cf2b32',1]];
/* ---------- hörnen: en croissant ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),M='#43200a';fr=16;x.translate(15.3,17.5);x.scale(.9,.9);x.rotate(-.12);
 // mittlinjen är en båge, bredast mitt på. Sju varv deg som buktar ut lite var
 const G7=[0,.13,.27,.415,.585,.73,.87,1],mitt=t=>{const g=Math.PI*(.90+1.20*t);return[Math.cos(g)*8.5,1.6+Math.sin(g)*8,g]},bred=t=>.7+5*Math.sin(Math.PI*t)**.9,punkt=(t,q)=>{const[u,v,g]=mitt(t),w=bred(t)*q;return[u+Math.cos(g)*w,v+Math.sin(g)*w]};
 const bukt=t=>{const i=Math.min(6,G7.findIndex((_,i)=>t<G7[i+1]));return 1+.13*Math.sin(Math.PI*(t-G7[i])/(G7[i+1]-G7[i]))},Y=[...Array(57)].map((_,i)=>punkt(i/56,bukt(Math.min(.9999,i/56)))),I=[...Array(25)].map((_,i)=>punkt(1-i/24,-.80)),hel=()=>{x.beginPath();[...Y,...I].forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath()};
 hel();x.lineWidth=2;x.strokeStyle=M;x.stroke();x.fillStyle='#c97b2c';x.fill();x.save();hel();x.clip();
 for(let i=0;i<7;i++){const a=G7[i],b=G7[i+1],l=1-Math.abs(i-2.6)/4.6;x.beginPath();x.moveTo(...punkt(a,1.4));x.lineTo(...punkt((a+b)/2,1.6));x.lineTo(...punkt(b,1.4));x.lineTo(...punkt(b,-1));x.lineTo(...punkt(a,-1));x.closePath();x.fillStyle=bl('#b5631c','#e6a24a',l);x.fill();
  for(let j=0;j<12;j++){const t=a+(b-a)*(.08+.84*R()),[u,v]=punkt(t,-.75+R()*.5),g=mitt(t)[2];drag(x,u,v,g+G()*.06,bred(t)*(1+R()*.5),1.25,0,.8);x.fillStyle=bl('#a9551a','#f6c56c',Math.max(0,Math.min(1,l*.8+G()*.22)));x.globalAlpha=.6;x.fill();x.globalAlpha=1}
  const t=a+(b-a)*.36;linje(x,kurva([punkt(t,.26),punkt(t,.58),punkt(t+.006,.90)],8),1.4,1.2,'#ffe9b8')}
 for(const t of G7.slice(1,-1)){const s=t<.5?1:-1;linje(x,kurva([punkt(t,1.3),punkt(t+s*.022,.5),punkt(t+s*.022,-.2),punkt(t,-1)]),1.35,1.1,M)}x.restore();
 return[x,m]};
const LAND={rund:.24,kropp,bak,ben,horn,band:FLAGGA,falt:'#24508c',val:'ljus uppratt'};
