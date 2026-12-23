// Japan: vit lyckokatt som vinkar, asanoha i rött på vitt, körsbärsblommor i hörnen, mörkrött fält.
// Undvik solstrålar (krigsflaggan), torii och kända figurer. Ingen japansk text: ett felritat tecken är värre än inget.
const ROD='#b3202b',MROD='#7a1019',SVART='#1f1512',GULD='#dba63a',OCKRA='#d98a35';
/* ---------- katten ---------- */
const KATT=[[157,9],[167,15],[182,34],[200,31],[218,34],[233,15],[243,9],[251,22],[256,52],[262,78],[257,104],[243,121],[253,138],[264,166],[268,194],[262,213],[246,220],[200,222],[154,220],[138,213],[132,194],[136,166],[147,138],[157,121],[143,104],[138,78],[144,52],[149,22]];
const ARM=[[146,154],[128,149],[114,131],[108,108],[101,88],[97,68],[102,49],[118,41],[135,45],[145,60],[144,80],[138,98],[140,116],[150,127],[160,139],[157,150]];
const former=p=>{const x=duk(300,236,1);mjuk(x,p);return(a,b)=>x.isPointInPath(a,b)};
const PORSLIN=['#cdbfa8','#f4ecdb','#fffdf6'],KONT='rgba(120,96,70,.05)';
const RIKT=[[200,50,90,26,11],[160,70,110,24,10],[240,70,70,24,10],[200,100,90,24,10],[150,170,100,30,11],[250,170,80,30,11],[200,150,90,28,11],[200,210,0,28,10],[160,25,70,18,8],[240,25,110,18,8]];
const ARMR=[[118,55,90,20,9],[118,90,85,26,10],[124,130,70,26,10],[145,150,30,22,10]];
// fläck som på en trefärgad katt: ockra med mörk mitt, mjuk kant
const flack=(x,a,b,r,q,v)=>{for(const[k,f,o]of[[1.25,OCKRA,.35],[1.08,OCKRA,.75],[.92,OCKRA,1],[.62,'#5b3216',.7],[.50,SVART,1]]){x.globalAlpha=o;x.beginPath();x.ellipse(a,b,r*k,r*q*k,v,0,TAU);x.fillStyle=f;x.fill()}x.globalAlpha=1};
// klor: korta röda streck, som på porslinskatterna
const klor=(x,a,b,v,n=3,d=8)=>{for(let i=0;i<n;i++){const u=(i-(n-1)/2)*d,p=a+Math.cos(v)*u,q=b+Math.sin(v)*u;linje(x,[[p,q-5],[p+u*.05,q],[p+u*.08,q+5.5]],3,2,ROD)}};
const kropp=()=>{const x=duk(300,236,6);x.save();mjuk(x,ARM);x.clip();x.fillStyle=PORSLIN[1];x.fillRect(0,0,300,236);
 maladyta(x,{guide:riktare(ARMR),inne:former(ARM),box:[94,38,70,128],ton:(a,b)=>.98-(a-100)/110-(b-60)/260,farger:PORSLIN,kont:KONT});
 flack(x,119,122,9,1.5,-.15);klor(x,120,76,-.08);
 for(const u of[-1,1])linje(x,[[120+u*5,64],[120+u*5.5,69],[120+u*5,73]],1.4,.8,'rgba(120,90,66,.55)');
 x.restore();return x};
const ben=()=>{const x=duk(300,236,6);
 // sittdynan
 const D=[[124,214],[134,207],[200,209],[266,207],[277,214],[280,224],[272,232],[200,233],[128,232],[120,224]];mjuk(x,D);x.fillStyle='#1d3a63';x.fill();x.save();mjuk(x,D);x.clip();
 for(let i=0;i<13;i++)prick(x,128+i*12.2,225+(i%2?-2.5:2.5),2.1,i%2?GULD:VIT);linje(x,[[118,231],[200,232],[282,231]],2.4,2.4,GULD);x.restore();
 x.save();mjuk(x,KATT);x.clip();x.fillStyle=PORSLIN[1];x.fillRect(0,0,300,236);
 maladyta(x,{guide:riktare(RIKT),inne:former(KATT),box:[130,6,140,218],ton:(a,b)=>(b<122?.98-(b-30)/230:.95-(b-130)/170)-Math.abs(a-192)/210,farger:PORSLIN,kont:KONT});
 // fläckar och öron
 flack(x,206,34,13,.75,.1);flack(x,262,172,13,1.5,.1);flack(x,137,196,10,1.5,-.1);
 for(const s of[-1,1]){const P=(a,b)=>[200+s*a,b];mjuk(x,[[...P(42,18),1],P(30,33),P(27,43),P(38,47),P(50,46),P(49,32)]);x.fillStyle=ROD;x.fill();drag(x,...P(41,23),s>0?1.75:1.39,20,6,0,.4);x.fillStyle='#d9505a';x.fill()}
 // skugga under hakan
 x.globalAlpha=.30;x.fillStyle='#8a6f55';x.beginPath();x.ellipse(200,126,48,9,0,0,TAU);x.fill();x.globalAlpha=1;
 // ansiktet: glada slutna ögon, liten nos, morrhår
 for(const s of[-1,1]){const P=(a,b)=>[200+s*a,b];x.globalAlpha=.35;prick(x,...P(37,97),8.5,'#e79a8f');x.globalAlpha=1;
  linje(x,kurva([P(13.5,84.5),P(17.5,77.5),P(25,74),P(32.5,77.5),P(36.5,84.5)]),4.8,4.8,SVART);
  for(const[b,c]of[[93,89],[98,98],[103,107]])linje(x,kurva([P(38,b),P(47,(b+c)/2-.8),P(56,c)]),1.7,1,SVART);
  linje(x,kurva([P(0,97.5),P(2.6,102.4),P(7.4,103.6),P(11.5,100)]),2.6,2,MROD)}
 mjuk(x,[[193.5,90],[200,89],[206.5,90],[203,95.5],[200,97.5],[197,95.5]]);x.fillStyle='#d8606a';x.fill();
 // halsband och bjällra
 const hb=(w,f)=>{mjuk(x,[[150,117],[172,127],[200,130],[228,127],[250,117]],0);x.lineWidth=w;x.strokeStyle=f;x.stroke()};hb(12.5,MROD);hb(9.5,ROD);
 for(const s of[-1,1])for(const[a,b]of[[15,129.4],[27,127.4],[38,123.6]]){prick(x,200+s*a,b,2.3,GULD)}
 prick(x,200,140,9.6,'#7b4d12');prick(x,200,139.6,8.6,GULD);prick(x,197.4,136.6,3,'#f8dc8e');linje(x,kurva([[193,141.4],[200,143],[207,141.4]]),1.8,1.8,'#6a3f10');prick(x,200,145.4,1.5,'#6a3f10');
 // låren och tassarna
 for(const s of[-1,1]){linje(x,kurva([[200+s*62,167],[200+s*50,175],[200+s*43,190],[200+s*42,207]]),1.9,1.2,'rgba(120,90,66,.6)');
  const F=[[200+s*18,217],[200+s*20,207],[200+s*34,203],[200+s*48,206],[200+s*52,216],[200+s*36,221]];mjuk(x,F);x.fillStyle='#fbf4e6';x.fill();x.lineWidth=1.3;x.strokeStyle='rgba(120,90,66,.6)';x.stroke();klor(x,200+s*35,213,0,3,8.5)}
 // guldmyntet: tvärränder som på en riktig koban
 x.save();x.translate(196,181);x.rotate(.20);const M=(k,f)=>{x.beginPath();x.ellipse(0,0,21*k,31*k,0,0,TAU);x.fillStyle=f;x.fill()};M(1.07,'#6a3f10');M(1,GULD);M(.86,'#eec262');x.save();x.beginPath();x.ellipse(0,0,18,26.6,0,0,TAU);x.clip();for(let i=-6;i<7;i++)linje(x,[[-18,i*4.3+G()*.4],[0,i*4.3+.8],[18,i*4.3+G()*.4]],1.5,1.2,'#b57c26');x.restore();
 M(.40,GULD);x.lineWidth=1.2;x.strokeStyle='#8a5a18';x.stroke();x.scale(1,1.25);ros(x,0,0,6.6,['#b3202b','#e9828a','#f8dc8e'],5);x.restore();
 // tassen som håller myntet
 const H=[[262,152],[246,146],[230,150],[214,157],[207,166],[212,175],[224,176],[242,174],[260,172]];mjuk(x,H);x.fillStyle='#fdf7ea';x.fill();x.lineWidth=1.4;x.strokeStyle='rgba(120,90,66,.65)';x.stroke();for(const u of[-1,0,1])linje(x,[[209.5+Math.abs(u)*1.6,166+u*5.2],[214,166.4+u*4.8],[218,166.8+u*4.4]],2.6,1.8,ROD);
 x.restore();return x};
/* ---------- kanten: tre hela asanoha-stjärnor per varv ---------- */
const PER=84,BOTTEN='#f0e4cc';
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12);x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);fr=4;
 for(const c of[14,42,70]){const r=12.6,V=i=>[c+Math.cos(i*TAU/6)*r,15+Math.sin(i*TAU/6)*r],O=[c,15],poly=(p,f)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.fillStyle=f;x.fill()};
  for(let i=0;i<6;i++){const A=V(i),B=V(i+1),C=[(O[0]+A[0]+B[0])/3,(O[1]+A[1]+B[1])/3];for(const[p,f]of[[[O,A,C],'#b8242e'],[[O,B,C],'#9a1822'],[[A,B,C],'#cf3a40']])poly(p,bl(f,'#5a0c14',Math.abs(G())*.12))}
  for(let i=0;i<6;i++){const A=V(i),B=V(i+1),C=[(O[0]+A[0]+B[0])/3,(O[1]+A[1]+B[1])/3];for(const[p,q]of[[O,A],[O,C],[A,C],[B,C]])linje(x,[p,[(p[0]+q[0])/2,(p[1]+q[1])/2],q],.95,.8,'#fff4dd')}
  m.strokeStyle='#fff';m.lineWidth=.85;m.beginPath();for(let i=0;i<6;i++)m[i?'lineTo':'moveTo'](...V(i));m.closePath();m.stroke()}
 for(const c of[28,56])for(const b of[5.2,24.8])prick(x,c,b,1.5,GULD);
 return[x,m]};
/* ---------- hörnen: körsbärsblomma, fem blad med hack ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2;x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);m.strokeStyle='#fff';m.lineWidth=.7;for(const y of[x,m]){y.translate(c,c);y.scale(.9,.9);y.translate(-c,-c)}
 for(let i=0;i<5;i++){for(const y of[x,m]){y.save();y.translate(c+.3,c+.3);y.rotate(i*TAU/5-Math.PI/4);mjuk(y,[[0,0,1],[3.6,-5],[8.6,-5.2],[12,-2,1],[10.2,0,1],[12,2,1],[8.6,5.2],[3.6,5]])}
  x.fillStyle='#c93650';x.fill();mjuk(x,[[2,0,1],[4.6,-3.3],[8.2,-3.5],[10.3,-1.3],[9.2,0],[10.3,1.3],[8.2,3.5],[4.6,3.3]]);x.fillStyle='#f5a3b1';x.fill();m.stroke();
  for(const u of[-.34,0,.34]){linje(x,[[1,0],[2.6,u*2.6],[4.6,u*4.6]],1,.8,'#8e1226');prick(x,5.2,u*5.4,.85,'#ffe08a')}x.restore();m.restore()}
 prick(x,c+.3,c+.3,2,'#8e1226');return[x,m]};
const LAND={kropp,ben,kant,horn,falt:'#6a0f19'};
