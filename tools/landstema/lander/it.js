// Italien: lutande tornet i Pisa. Lövgrönt fält, vit kant med tomater och basilika (flaggans färger), pizzabit i hörnen.
// Undvik Vespa och Ferrari (märken) och landslagets blå (blått är redan vanligast). Olivgrönt fält, så att det inte blir Australiens blågröna.
const MAR=['#8a8068','#dcd2ba','#fffbf0'],GRAS=['#2f5a1c','#62932f','#b3d25c'],CYP=['#16381a','#33702d','#86b84e'],UT='rgba(44,32,18,.85)',KONT='rgba(70,54,32,.07)';
const BX=164,BY=224,LUT=8*Math.PI/180;                    // tornets fot på plaketten, och hur mycket det lutar
const M0=60,G0=222;                                       // tornets egna mått: mittlinjen och marken
/* ---------- tornet, ritat rakt och sedan lutat ---------- */
const bukt=y=>4.8*(206-y)/150,GR=Math.PI/180;             // kransarna välver sig uppåt ju högre de sitter, som sett nerifrån
const runt=(y,r,g)=>[M0+r*Math.sin(g),y+bukt(y)*(1-Math.cos(g))];
const ring=(y,r,n=14)=>[...Array(n+1)].map((_,i)=>runt(y,r,-Math.PI/2+Math.PI*i/n));
const band=(y0,y1,r0,r1=r0)=>{const A=ring(y0,r0),B=ring(y1,r1).reverse();A[0][2]=A[14][2]=B[0][2]=B[14][2]=1;return A.concat(B)};
const ljus=r=>(a,b)=>{const s=(a-M0)/r;return 1.02-.42*(s+.40)**2-.05*Math.max(0,s)};
const oppning=(y0,y1,r,g,h)=>{const P=[runt(y1,r,g-h)],v=r*Math.sin(h);for(let i=0;i<=12;i++){const f=Math.PI*i/12;P.push(runt(y0+v*(1-Math.sin(f)),r,g-h*Math.cos(f)))}P.push(runt(y1,r,g+h));return P};
const vag=(x,P)=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath()};
const krans=(x,y,h,r)=>{malad(x,band(y,y+h,r),()=>[G()*.05,16,2.4],ljus(r),MAR,{kont:KONT,ut:UT,w:.9});linje(x,ring(y+h+.9,r-1.6),1.7,1.7,'rgba(52,38,20,.5)')};
const vaning=(x,y0,y1,r,steg,bredd,ov)=>{                 // y0 taket, y1 golvet, steg = vinkeln mellan pelarna
 for(let g=-90+steg/2;g<90;g+=steg){const a=g*GR,h=(steg/2-bredd)*GR,P=oppning(y0,y1,r,a,h),q=x.createLinearGradient(0,y0,0,y1);const m=.12+.22*Math.max(0,Math.sin(a));q.addColorStop(0,bl('#3b2f1f','#1d160d',m));q.addColorStop(.55,bl('#5d4d34','#1d160d',m));q.addColorStop(1,bl('#94825e','#1d160d',m));vag(x,P);x.fillStyle=q;x.fill();x.lineWidth=.55;x.strokeStyle='rgba(44,32,18,.75)';x.stroke()}
 const v=r*Math.sin((steg/2-bredd)*GR);
 for(let g=-90+steg;g<90;g+=steg){const a=g*GR,k=bredd*GR*r*Math.cos(a);const[u,b]=runt(y0+v,r,a),n=runt(y1,r,a)[1];x.fillStyle='rgba(255,255,248,.85)';x.fillRect(u-k*.75,b,k*.6,n-b);x.fillStyle='rgba(70,52,28,.42)';x.fillRect(u+k*.35,b,k*.6,n-b);x.fillStyle='#fffaf0';x.fillRect(u-k*1.35,b-.7,k*2.7,1.3);x.fillRect(u-k*1.35,n-1.2,k*2.7,1.2)}};
const tornet=x=>{
 // flaggan
 linje(x,[[60,22],[60,10],[60,-1.6]],2,1.6,'#f2dfae');for(const[i,f]of[['0','#2c9a48'],['1','#fffdf4'],['2','#d3322d']]){const u=60.8+i*5.9,V=d=>Math.sin(i*1.1+d)*1.1;mjuk(x,[[u,-.4+V(0),1],[u+3,-.7+V(.55)],[u+6,-.4+V(1.1),1],[u+6,11+V(1.1),1],[u+3,10.7+V(.55)],[u,11+V(0),1]]);x.fillStyle=f;x.fill()}
 // klockvåningen, smalare
 malad(x,band(25,56,22.6),()=>[Math.PI/2+G()*.05,12,3],ljus(22.6),MAR,{kont:KONT,ut:UT,w:1});vaning(x,31,52,22.6,36,3.6);
 for(const[a,s,f]of[[60,1,'#d79a34'],[46.9,.78,'#d79a34'],[73.1,.78,'#a06c22']]){mjuk(x,[[a-1*s,36.4,1],[a+1*s,36.4,1],[a+2.8*s,41],[a+4.4*s,46.4,1],[a-4.4*s,46.4,1],[a-2.8*s,41]]);x.fillStyle=f;x.fill();x.lineWidth=.6;x.strokeStyle='#3b2308';x.stroke();prick(x,a,47.4,1.1*s,'#8a5a18');linje(x,[[a-1.6*s,38],[a-2.2*s,41.5],[a-2.8*s,45]],1,.6,'#ffe59a')}
 krans(x,22.4,3.8,24.6);
 // sex gallerier med pelare
 for(let i=0;i<6;i++){const y=54+i*20.4,r=29.4+i*.36;malad(x,band(y,y+22,r),()=>[Math.PI/2+G()*.05,10,3],ljus(r),MAR,{kont:KONT,ut:UT,w:1});vaning(x,y+4.6,y+20.2,r,20,2.9)}
 for(let i=0;i<6;i++)krans(x,52.4+i*20.4,3.5,31.4+i*.36);
 // bottenvåningen med blinda valv och rutor av mörk marmor
 malad(x,band(176,219,32),()=>[Math.PI/2+G()*.05,14,3.6],ljus(32),MAR,{kont:KONT,ut:UT,w:1.1});
 for(let g=-72;g<90;g+=36){const a=g*GR,h=13.6*GR,P=oppning(182,214,32,a,h);vag(x,P);x.fillStyle=g?bl('#cbbd9b','#7d7053',.2+.7*Math.max(0,Math.sin(a))):'#4a2a12';x.fill();x.lineWidth=1;x.strokeStyle='rgba(60,44,24,.8)';x.stroke();
  if(g){const[u,b]=runt(190,32,a),w=5.4*Math.cos(a);for(const[k,f]of[[1,'#4f6350'],[.55,'#fffaf0'],[.26,'#a2402c']]){x.beginPath();x.moveTo(u-w*k,b);x.lineTo(u,b-5.4*k);x.lineTo(u+w*k,b);x.lineTo(u,b+5.4*k);x.closePath();x.fillStyle=f;x.fill()}}
  else{x.fillStyle='#7a4a20';x.fillRect(54.4,194,5,20);x.fillRect(60.6,194,5,20);x.fillStyle='rgba(255,220,150,.35)';x.fillRect(54.4,194,1,20);x.fillRect(60.6,194,1,20);prick(x,60,188.4,3,'#e7c26a');prick(x,60,188.4,1.6,'#a2402c')}}
 for(let g=-54;g<90;g+=36){const[u,b]=runt(188,32,g*GR),n=runt(214,32,g*GR)[1],k=2.6*Math.cos(g*GR);x.fillStyle=bl('#fffbf0','#b9ad92',Math.max(0,Math.sin(g*GR)));x.fillRect(u-k,b,k*2,n-b);x.fillStyle='rgba(70,52,28,.4)';x.fillRect(u+k*.4,b,k*.6,n-b);x.fillStyle='#fffaf0';x.fillRect(u-k*1.5,b-1.6,k*3,2.2)}
 krans(x,174.8,4,33.6);
 // sockeln, så lång att marken kan skära den
 malad(x,band(213.4,219,34.4),()=>[G()*.05,16,2.6],ljus(34),MAR,{kont:KONT,ut:UT,w:1});malad(x,band(218.6,236,36.4),()=>[G()*.05,16,2.8],(a,b)=>ljus(36)(a,b)-.12,MAR,{kont:KONT,ut:UT,w:1})};
const kropp=()=>{const x=duk(300,236,6);fr=21;
 // marken skär tornet vågrätt, fast det lutar
 x.save();x.beginPath();x.moveTo(0,-10);x.lineTo(300,-10);x.lineTo(300,BY);x.lineTo(BX+42,BY);x.quadraticCurveTo(BX,BY+9,BX-42,BY);x.lineTo(0,BY);x.closePath();x.clip();
 x.translate(BX,BY);x.rotate(LUT);x.scale(1.12,1);x.translate(-M0,-G0);tornet(x);x.restore();
 x.save();x.globalCompositeOperation='source-atop';linje(x,kurva([[BX-43,BY-.4],[BX-21,BY+3],[BX,BY+4],[BX+21,BY+3],[BX+43,BY-.4]]),1.8,1.8,UT);x.restore();return x};
/* ---------- gräset, gropen runt foten och cypresserna står still ---------- */
const cypress=(x,a,b,w,h)=>{const P=[[a,b-h],[a+w*.085,b-h*.95],[a+w*.18,b-h*.8],[a+w*.36,b-h*.55],[a+w*.5,b-h*.28],[a+w*.42,b-h*.07],[a+w*.16,b],[a-w*.16,b],[a-w*.42,b-h*.07],[a-w*.5,b-h*.28],[a-w*.36,b-h*.55],[a-w*.18,b-h*.8],[a-w*.085,b-h*.95]];
 x.fillStyle='#6b4522';x.fillRect(a-1.8,b-3,3.6,8);malad(x,P,(u,v)=>[-Math.PI/2+(u-a)/w*.7+G()*.10,19,3.6],(u,v)=>.80-(u-a+w*.4)/w*.75+(b-v)/h*.12,CYP,{kont:'rgba(8,24,8,.10)',ut:'rgba(8,20,8,.9)'})};
const ben=()=>{const x=duk(300,236,6);fr=52;
 cypress(x,87,223,18,70);cypress(x,107,224,24,112);cypress(x,252,223,23,86);cypress(x,272,221,17,54);
 malad(x,[[60,235.4,1],[65,227.4],[80,221.6],[104,219],[140,217.6],[176,217],[212,217.6],[244,219],[270,221.6],[284,227],[290,235.4,1]],(a,b)=>[-Math.PI/2+(a-170)/420+G()*.35,7,2.6],(a,b)=>.92-(b-216)/26-(a-150)/500,GRAS,{kont:'rgba(20,40,8,.16)',ut:'rgba(20,34,8,.9)'});
 // gropen och stenkanten runt foten
 x.beginPath();x.ellipse(BX,BY+.6,50,8.6,0,0,TAU);x.fillStyle='#cfc4a8';x.fill();x.lineWidth=1.2;x.strokeStyle=UT;x.stroke();x.beginPath();x.ellipse(BX,BY+.2,45,6.4,0,0,TAU);x.fillStyle='#22301a';x.fill();
 for(const[a,b]of[[78,230],[102,232],[234,231.6],[262,230]]){for(let i=0;i<4;i++){const g=i*TAU/4+.5;prick(x,a+Math.cos(g)*1.7,b+Math.sin(g)*1.5,1.2,'#fffaf0')}prick(x,a,b,1,'#f0b92e')}
 return x};
/* ---------- kanten: två tomater och två kvistar basilika per varv ---------- */
const PER=84,BOTTEN='#f4eddd';
const tomat=(x,a,b,k)=>{const F=q=>[[0,-6.4],[4.4,-7.6],[8.6,-4.6],[9.4,.6],[7.4,5.8],[3.2,8.2],[0,7.8],[-3.2,8.2],[-7.4,5.8],[-9.4,.6],[-8.6,-4.6],[-4.4,-7.6]].map(([u,v])=>[a+u*k*q,b+1+v*k*q]);
 mjuk(x,F(1.05));x.fillStyle='#5c0d0a';x.fill();mjuk(x,F(.95));x.fillStyle='#d42c1e';x.fill();x.save();mjuk(x,F(.95));x.clip();for(let i=0;i<60;i++){const u=G()*6,v=G()*5.4;drag(x,a+u*k,b+1+v*k,Math.PI/2-u*.12,5,2,0,.8);x.fillStyle=bl('#a81a14','#f05a36',Math.max(0,Math.min(1,.62-(u+v)*.055+G()*.12)));x.fill()}
 for(const u of[-4.4,4.4])linje(x,kurva([[a+u*.4*k,b-5*k],[a+u*1.2*k,b+1*k],[a+u*.9*k,b+7.4*k]]),.9,.5,'rgba(110,12,10,.4)');x.restore();
 linje(x,kurva([[a-6.6*k,b+2.4*k],[a-6.4*k,b-1*k],[a-4.6*k,b-3*k]]),1.9,1.2,'#ffe0d2');
 const S=(q,w)=>{for(let i=0;i<7;i++){const g=-Math.PI/2+i*TAU/7+.22,u=Math.cos(g),v=Math.sin(g)*.62,l=Math.hypot(u,v);drag(x,a,b-5.2*k,Math.atan2(v,u),q*l*k,w*k,.5,.9);x.fill()}};x.fillStyle='#17401a';S(8,3.6);x.fillStyle='#4c9c36';S(6.7,2.2);
 linje(x,[[a,b-5*k],[a+.4*k,b-7.4*k],[a+1.6*k,b-9.6*k]],2.8*k,2.2*k,'#17401a');linje(x,[[a,b-5*k],[a+.4*k,b-7.2*k],[a+1.5*k,b-9.2*k]],1.4*k,1.1*k,'#8fcb58')};
const basblad=(x,a,b,g,l,w)=>{const c=Math.cos(g),s=Math.sin(g),P=(u,v)=>[a+c*u-s*v,b+s*u+c*v],F=q=>[[0,0,1],[l*.22,-w*.44*q],[l*.52,-w*.5*q],[l*.82,-w*.26*q],[l*(.94+.08*q),0,1],[l*.82,w*.26*q],[l*.52,w*.5*q],[l*.22,w*.44*q]].map(([u,v,h])=>[...P(u,v),h]);
 mjuk(x,F(1.12));x.fillStyle='#123c16';x.fill();mjuk(x,F(.9));x.fillStyle='#2f8a34';x.fill();x.save();mjuk(x,F(.9));x.clip();mjuk(x,[P(0,0),P(l*.3,-w*.5),P(l*.7,-w*.5),P(l,0)]);x.fillStyle='#62b548';x.fill();x.restore();
 linje(x,[P(0,0),P(l*.5,0),P(l*.92,0)],.9,.5,'#d6efa4');for(const t of[.3,.52,.72])for(const v of[-1,1])linje(x,[P(l*t,0),P(l*(t+.09),v*w*.17),P(l*(t+.15),v*w*.3)],.6,.3,'rgba(214,239,164,.8)')};
const basilika=(x,a,b,k)=>{linje(x,kurva([[a,b],[a+.4*k,b+5*k],[a-1*k,b+10*k]]),2.6*k,1.8*k,'#123c16');linje(x,kurva([[a,b],[a+.4*k,b+5*k],[a-.9*k,b+9.6*k]]),1.2*k,.9*k,'#7fbf4c');
 basblad(x,a+.4*k,b+4.6*k,-.30,10.6*k,7.6*k);basblad(x,a-.4*k,b+4.6*k,Math.PI+.30,10.6*k,7.6*k);basblad(x,a,b+3*k,-Math.PI/2,12.6*k,8.8*k)};
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12);fr=8;x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);for(const c of[10.5,52.5])tomat(x,c,15.6,.9);for(const c of[31.5,73.5])basilika(x,c,14.4,.86);return[x,m]};
/* ---------- hörnen: en pizzabit ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),M='#4a1a08';fr=14;x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);x.translate(15,15);x.scale(.9,.9);x.translate(-15,-15);
 const form=(P,f,w=.8)=>{mjuk(x,P);x.fillStyle=f;x.fill();x.lineWidth=w;x.strokeStyle=M;x.stroke()};
 form([[5,9,1],[25,9,1],[22.6,14.6],[19.6,20.6],[16.2,26],[15,27,1],[13.8,26],[10.4,20.6],[7.4,14.6]],'#c8321e');
 // osten med droppar i kanten
 const O=[[5.8,9.6,1],[24.2,9.6,1],[22.8,13.2],[22.6,16.4],[21,16.2],[19.8,18.6],[18.6,21.8],[17.4,21.4],[16.4,23.4],[15,25,1],[13.8,23.2],[12.4,20.2],[11.2,21],[10.2,18.6],[9.2,15.6],[7.8,15.4],[7,12.6]];form(O,'#ffd257',.5);x.save();mjuk(x,O);x.clip();for(let i=0;i<40;i++){drag(x,15+G()*7,16+G()*6,G()*.8,4,1.6,0,.8);x.fillStyle=bl('#f6b93a','#ffe9a0',R());x.globalAlpha=.6;x.fill();x.globalAlpha=1}x.restore();
 for(const[a,b,r]of[[10.6,12.8,2.7],[18.8,13.4,2.8],[14.4,18.6,2.5]]){prick(x,a,b,r+.35,M);prick(x,a,b,r,'#d5331f');prick(x,a,b,r*.72,'#ee6a42');for(let i=0;i<4;i++){const g=i*TAU/4+a;prick(x,a+Math.cos(g)*r*.42,b+Math.sin(g)*r*.42,r*.17,'#ffe08a')}}
 basblad(x,13.2,14.8,.5,4.6,3.2);
 // den bakade kanten
 form([[3.4,7.6],[4.2,4.8],[8,3.6],[15,3.1],[22,3.6],[25.8,4.8],[26.6,7.6],[25.4,10.2],[21,10.4],[15,10],[9,10.4],[4.6,10.2]],'#d98a34');linje(x,kurva([[5.4,6],[10,4.9],[15,4.6],[20,4.9],[24.6,6]]),1.7,1.7,'#f8c877');for(const[a,b,r]of[[7.6,8.4,.9],[12.4,7.8,.7],[18.4,8.2,1],[22.8,7.8,.7]])prick(x,a,b,r,'rgba(110,50,10,.6)');
 return[x,m]};
const LAND={kropp,ben,kant,horn,falt:'#25431a',val:'uppratt'};
