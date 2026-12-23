// Israel: menora med davidsstjärnan ovanför, blå och guld på vitt, olivkvistar i kanten, granatäpplen i hörnen.
// Judiska symboler är Joels val. Undvik statens vapen (Titusbågens menora mellan två olivkvistar), Jerusalems silhuett och hebreiska bokstäver.
const GULD=['#7a4a12','#cf9428','#f7d877'],KONT='rgba(70,40,6,.13)',MORK='#4a2b0a',BLA=['#1d4fb8','#4a86e8','#a9c8f5'];
const former=p=>{const x=duk(300,236,1);mjuk(x,p);return(a,b)=>x.isPointInPath(a,b)};
const kontur=(x,P,w=1.3,f='rgba(60,34,6,.85)')=>{mjuk(x,P);x.lineWidth=w;x.strokeStyle=f;x.stroke()};
const guld=(x,P,guide,box,ton)=>{x.save();mjuk(x,P);x.clip();x.fillStyle=GULD[1];x.fillRect(0,0,300,236);maladyta(x,{guide,inne:former(P),box,ton,farger:GULD,kont:KONT});x.restore();kontur(x,P)};
const CX=150,SY=51,SR=36,B=9.6;                                      // stammens mitt och stjärnans mitt
const tri=(r,v)=>[0,1,2].map(i=>[CX+Math.cos(v+i*TAU/3)*r,SY+Math.sin(v+i*TAU/3)*r]);
// stjärnan: två flätade trianglar i blå emalj med vit linje. Där den ena ska gå över ritas den en gång till, men bara i korsningens romb
const stjarna=(x,[m,n,l],linjef,ytter)=>{const dist=(p,a,b)=>Math.abs((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/Math.hypot(b[0]-a[0],b[1]-a[1]),rikt=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/d,(b[1]-a[1])/d]};
 const ny=v=>{const P=tri(SR,v),S=[];for(let i=0;i<3;i++)for(let j=0;j<16;j++){const a=P[i],b=P[(i+1)%3],[dx,dy]=rikt(a,b),t=.04+R()*.84,o=(R()<.5?-1:1)*(1.8+R()*.8);S.push([t,t+.04,t+.08].map(q=>[lerp(a[0],b[0],q)-dy*o,lerp(a[1],b[1],q)+dx*o]))}return{P,S}};
 const U=ny(-Math.PI/2),N=ny(Math.PI/2);
 const hel=({P,S})=>{x.lineJoin='miter';x.miterLimit=6;for(const[w,f]of[[B+3,ytter],[B,m],[B-1.6,n],[2,linjef]]){x.lineWidth=w;x.strokeStyle=f;x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.stroke()}x.lineJoin='round';for(const s of S)linje(x,s,.9,.5,l)};
 hel(U);hel(N);
 for(let i=0;i<3;i++){const a=U.P[i],b=U.P[(i+1)%3],p=[lerp(a[0],b[0],1/3),lerp(a[1],b[1],1/3)],j=[0,1,2].sort((e,f)=>dist(p,N.P[e],N.P[(e+1)%3])-dist(p,N.P[f],N.P[(f+1)%3]))[0],u=rikt(a,b),v=rikt(N.P[j],N.P[(j+1)%3]),k=(B+3)/2/Math.sin(Math.PI/3);
  x.save();x.beginPath();[[1,1],[1,-1],[-1,-1],[-1,1]].forEach(([e,f],q)=>x[q?'lineTo':'moveTo'](p[0]+k*(e*u[0]+f*v[0]),p[1]+k*(e*u[1]+f*v[1])));x.clip();hel(U);x.restore()}};
/* ---------- glimten: strålar och en ljusare stjärna. Syns bara vid rätt svar ---------- */
const kropp=()=>{const x=duk(300,236,6);fr=5;
 const g=x.createRadialGradient(CX,SY,9,CX,SY,50);g.addColorStop(0,'rgba(255,240,180,.75)');g.addColorStop(1,'rgba(255,225,130,0)');x.fillStyle=g;x.beginPath();x.arc(CX,SY,50,0,TAU);x.fill();
 for(let i=0;i<6;i++)for(const k of[-1,0,1]){const v=i*TAU/6+k*.22,sida=i%3===0,r=k?41:36,l=(k?10:16)*(sida?1.7:.86);drag(x,CX+Math.cos(v)*r,SY+Math.sin(v)*r,v,l,4,0,.6);x.fillStyle=k?'#ffe9a6':'#fff7d8';x.fill()}
 stjarna(x,['#2f66c9','#8fbcff','#ffffff'],'#ffffff','#fff0bd');return x};
/* ---------- menoran: sju armar i guld med tända lågor ---------- */
const ben=()=>{const x=duk(300,236,6);fr=19;stjarna(x,BLA,'#f7efdc','#e2ae48');
 x.translate(CX,234.4);x.scale(.92,.92);x.translate(-CX,-234.4); // plats åt en stor stjärna
 const Y0=132,arm=(r,h)=>{const n=40,Y=[],I=[];for(let i=0;i<=n;i++){const t=Math.PI*i/n;Y.push([CX-Math.cos(t)*(r+3.6),Y0+Math.sin(t)*(h+3.6)]);I.push([CX-Math.cos(t)*(r-3.6),Y0+Math.sin(t)*(h-3.6)])}return[...Y.map((p,i)=>i===0||i===n?[...p,1]:p),...I.reverse().map((p,i)=>i===0||i===n?[...p,1]:p)]};
 const R_=[[93,69],[62,47],[31,25]];
 for(const[r,h]of R_){const P=arm(r,h);guld(x,P,(a,b)=>[Math.atan2((b-Y0)/h,(a-CX)/r)+Math.PI/2+G()*.03,26,2.6],[CX-r-5,Y0-2,2*r+10,h+8],(a,b)=>{const d=Math.hypot((a-CX)/r,(b-Y0)/h);return .60-(d-1)*r/9-(a-CX)/420});
  // knoppar längs armen
  for(const v of[.62,1.16])for(const s of[-1,1]){const a=CX+s*Math.cos(v)*r,b=Y0+Math.sin(v)*h;if(r<40&&v>1)continue;prick(x,a,b,5.8,MORK);prick(x,a,b,5,GULD[1]);prick(x,a-1.3,b-1.5,2.1,GULD[2])}}
 // stammen
 guld(x,[[CX-4.4,Y0,1],[CX+4.4,Y0,1],[CX+5.2,214,1],[CX-5.2,214,1]],()=>[Math.PI/2+G()*.03,26,2.6],[CX-7,Y0-2,14,86],a=>.92-(a-CX+5)/13);
 for(const[b,w]of[[157,9.4],[179,9.4],[201,10.4]]){const P=[[CX-w,b],[CX-w*.7,b-4.6],[CX+w*.7,b-4.6],[CX+w,b],[CX+w*.7,b+4.6],[CX-w*.7,b+4.6]];guld(x,P,()=>[G()*.05,10,3],[CX-w,b-6,2*w,12],(p,q)=>.95-(q-b+5)/12)}
 // foten i tre steg
 for(const[a,b,w,w2]of[[209,217,17,21],[217,225.5,28,32],[225.5,234.4,42,46]]){const P=[[CX-w,a,1],[CX+w,a,1],[CX+w2,b,1],[CX-w2,b,1]];guld(x,P,()=>[G()*.03,20,3.6],[CX-w2,a-1,2*w2,b-a+2],(p,q)=>1.05-(q-a)/(b-a)*.75-(p-CX)/260)}
 for(let i=-3;i<=3;i++)prick(x,CX+i*11.4,230.2,1.9,i%2?'#f7d877':'#2f66c9');
 // skålarna och lågorna
 for(let i=-3;i<=3;i++){const a=CX+i*31,K=[[a-9.4,121,1],[a+9.4,121,1],[a+7.4,127],[a+3.6,130.4],[a+4.4,134,1],[a-4.4,134,1],[a-3.6,130.4],[a-7.4,127]];guld(x,K,()=>[G()*.05,9,3],[a-10,120,20,15],(p,q)=>.96-(p-a+9)/26-(q-121)/40);
  const L=(k,f)=>{mjuk(x,[[a,121-25*k,1],[a+3.4*k,121-15*k],[a+6*k,121-7*k],[a+3.6*k,120.4],[a-3.6*k,120.4],[a-6*k,121-7*k],[a-3.2*k,121-15*k]]);x.fillStyle=f;x.fill()};L(1.08,'#b5541a');L(.98,'#ee8a22');L(.70,'#fbc743');L(.40,'#fff4c4')}
 return x};
/* ---------- kanten: olivkvist i blått på vitt, med oliver i guld ---------- */
const PER=84,BOTTEN='#f3eee0';
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12),c=PER/2;fr=3;x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);
 const blad=(a,b,g,l,w,bo,[f,h])=>{const D=()=>drag(x,a,b,g,l,w,bo,.3);D();x.fillStyle=f;x.fill();x.save();D();x.clip();drag(x,a-Math.sin(g)*-w*.26,b+Math.cos(g)*-w*.26,g,l,w*.6,bo,.3);x.fillStyle=h;x.fill();x.restore();D();x.lineWidth=.26;x.strokeStyle='rgba(10,30,90,.8)';x.stroke()};
 const M1=['#1b469f','#4f83d6'],M2=['#3f74c9','#9fc0ee'];
 for(const s of[-1,1]){const v=g=>s>0?g:Math.PI-g;linje(x,kurva([[c+s*.4,15],[c+s*18,14.2],[c+s*33,15.2]]),1.2,.8,'#1b469f');
  for(const[d,g,l,k]of[[6,-.78,13,M1],[8,.74,13,M2],[15,-.66,13.4,M2],[17,.66,13,M1],[24,-.56,12.4,M1],[26,.54,11.6,M2],[31.5,.02,7.6,M1]])blad(c+s*d,14.8,v(g),l,4.7,s*Math.sign(g)*-.12,k)}
 // två oliver på varsin stjälk i mitten
 linje(x,kurva([[c-3.4,9],[c-.8,12.4],[c,15],[c+.8,17.6],[c+3.4,21]]),1.1,1.1,'#1b469f');
 for(const[a,b,v]of[[-3,8.6,-.45],[3,21.4,-.45]]){x.save();x.translate(c+a,b);x.rotate(v);for(const[k,f]of[[1.14,'#6b4308'],[1,'#d29a2c'],[.72,'#e9bd55']]){x.beginPath();x.ellipse(0,0,3.3*k,4.1*k,0,0,TAU);x.fillStyle=f;x.fill()}prick(x,-.9,-1.2,.75,'#fff3c4');x.restore()}
 return[x,m]};
/* ---------- hörnen: ett uppskuret granatäpple, upprätt i alla fyra hörn. Skalet, det ljusa fruktköttet och kärnorna är det man känner igen ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2;fr=14;x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);x.translate(c,c);x.scale(.94,.94);x.translate(-c,-c+.3);
 const F=[[c-2.6,8.2,1],[c-4.9,3.4,1],[c-2.1,5.0,1],[c,2.6,1],[c+2.1,5.0,1],[c+4.9,3.4,1],[c+2.6,8.2,1],[c+7.4,10.2],[c+10.3,15.4],[c+8.6,22.2],[c+3.6,26.2],[c,26.8],[c-3.6,26.2],[c-8.6,22.2],[c-10.3,15.4],[c-7.4,10.2]];
 mjuk(x,F);x.fillStyle='#b8232f';x.fill();x.save();mjuk(x,F);x.clip();
 for(let i=0;i<150;i++){const v=R()*TAU,r=8.4+R()*2.6;drag(x,c+Math.cos(v)*r,17+Math.sin(v)*r*.94,v+Math.PI/2,4.4,1.3,.1,.7);x.fillStyle=bl('#7d0f1c','#e2505a',Math.max(0,Math.min(1,.5-Math.cos(v)*.32-Math.sin(v)*.34+G()*.12)));x.fill()}
 for(const s of[-1,0,1])linje(x,[[c+s*1.4,8.6],[c+s*2.3,6.4],[c+s*3.4,4.6]],.8,.4,'#e2707a');x.restore();mjuk(x,F);x.lineWidth=.5;x.strokeStyle='#560a14';x.stroke();
 const K=[[c,10.6],[c+5.6,11.6],[c+8,16],[c+6.6,21.2],[c+2.6,24.2],[c,24.6],[c-2.6,24.2],[c-6.6,21.2],[c-8,16],[c-5.6,11.6]];mjuk(x,K);x.fillStyle='#fbe9c6';x.fill();x.lineWidth=.35;x.strokeStyle='#8c1420';x.stroke();
 // tre rum med kärnor, ljusa hinnor emellan
 for(const[a,b]of[[-2.6,13.2],[-5.1,14.4],[-2.5,16.2],[-5.5,17.4],[-3.5,19.1],[2.6,13.2],[5.1,14.4],[2.5,16.2],[5.5,17.4],[3.5,19.1],[-1.5,22],[1.5,22],[0,20]]){prick(x,c+a,b,1.62,'#7d0f1c');prick(x,c+a-.1,b-.1,1.28,'#d92b3c');prick(x,c+a-.45,b-.5,.48,'#ffc9c4')}
 return[x,m]};
const LAND={kropp,ben,kant,horn,falt:'#14306b',val:'uppratt ljus'};
