// Australien: känguru på torr gyllene jord. Landslagens och wattlens grönt och guld: grönt fält, guldkant med eukalyptusblad och wattle, gumnötter i hörnen.
// Undvik prickmålning, koncentriska ringar med prickar, bumerang och Uluru: det hör till ursprungsfolken. Inga stjärnor från flaggan.
const PALS=['#6d2c14','#b9602f','#e29b5c'],LJUS=['#c79a6c','#ecd2a6','#fbeed2'],GRA=['#7b4a33','#a9795a','#d2ab84'],KONT='rgba(60,24,10,.16)',MORK='#2b140c';
/* ---------- kängurun, åt vänster. Svansen ligger på marken och håller balansen ---------- */
const KROPP=[[45,29],[34,31],[26,39],[21,50],[13,60],[13,68],[22,72.5],[34,71],[36,80],[28,92],[25,106],[31,123],[45,141],[62,158],[84,174],[106,183],[140,192],[170,207],[208,220],[248,225.5],[283,226],[290,222],[284,218],[250,213],[217,203],[189,187],[169,168],[159,148],[151,125],[136,104],[114,89],[90,79],[70,71],[61,59],[60,44],[54,33]];
const LAR=[[98,115],[121,119],[139,136],[146,158],[139,178],[125,190],[116,201],[114,214],[116,224],[108,229],[64,229],[36,228],[30,223],[37,218.5],[62,217],[90,213],[97,201],[92,184],[80,166],[74,146],[80,125]];
const BORTBEN=[[100,170],[112,190],[104,206],[106,219],[60,221],[24,219],[19,214],[26,210],[54,209.5],[82,206],[88,190],[82,168]];
const ARM=[[52,84],[66,90],[71,103],[64,119],[55,133],[48,147],[44,158],[36,161],[31,155],[35,145],[40,132],[42,117],[41,100]];
const BORTARM=[[36,92],[45,104],[37,120],[30,134],[24,147],[17,151],[12,146],[16,136],[22,122],[25,104]];
const ORA=[[45,33],[42,20],[43,8],[49,1.5,1],[57,9],[61,21],[58,33]],BORTORA=[[37,33],[29,24],[23,13],[22,3.5,1],[31,7],[40,17],[45,30]];
const former=p=>{const x=duk(300,236,1);mjuk(x,p);return(a,b)=>x.isPointInPath(a,b)};
const RIKT=[[20,60,35,8,3],[38,44,60,10,3.4],[52,62,75,12,4],[34,100,80,13,4.2],[60,90,30,15,4.6],[50,130,50,14,4.6],[100,95,30,17,5],[90,130,45,16,5],[135,120,55,17,5],[150,150,65,16,5],[90,168,30,15,4.6],[165,185,40,16,4.8],[210,212,22,17,4.6],[270,221,4,16,4]];
const LARR=[[100,125,60,16,5],[135,140,75,16,5],[140,170,110,15,5],[95,160,60,15,5],[110,195,100,13,4.4],[104,220,170,13,4],[50,223,180,13,3.8]];
const ARMR=[[56,94,85,13,4.2],[60,115,115,13,4.2],[45,145,115,12,4]];
const lem=(x,P,R,box,ton,farger,tat=[.30,.42])=>{x.save();mjuk(x,P);x.clip();x.fillStyle=farger[1];x.fillRect(0,0,300,236);maladyta(x,{guide:riktare(R),inne:former(P),box,ton,farger,kont:KONT,tat});x.restore()};
const kontur=(x,P,w=1.5)=>{mjuk(x,P);x.lineWidth=w;x.strokeStyle='rgba(58,22,10,.75)';x.stroke()};
const oppen=(x,P,w)=>linje(x,kurva(P,8),w,w,'rgba(58,22,10,.8)');
// mörka tår och klor: spetsiga drag
const klor=(x,L)=>{for(const[a,b,g,l,w]of L){drag(x,a,b,g,l,w,0,.8);x.fillStyle=MORK;x.fill()}};
const kropp=()=>{const x=duk(300,236,6);
 // det som är längst bort, mörkare
 lem(x,BORTORA,[[30,16,60,10,3.4]],[18,0,30,36],()=>.25,GRA);kontur(x,BORTORA);
 lem(x,BORTBEN,LARR,[15,165,102,60],()=>.16,GRA);kontur(x,BORTBEN);klor(x,[[31,213.8,3.1,12,4.4]]);
 lem(x,BORTARM,ARMR,[8,88,42,66],()=>.18,GRA);kontur(x,BORTARM);klor(x,[[18,146,2.0,9,2.6],[21,147,1.75,9,2.6],[24,147,1.5,8,2.6]]);
 // kroppen
 lem(x,KROPP,RIKT,[10,26,284,204],(a,b)=>{const rygg=a<62?29:a<160?72+(a-62)*.62:140+(a-160)*.72;const g=Math.max(0,Math.min(1,(a-130)/60));return .93-(b-rygg)/(112-62*g)+g*.10},PALS);
 // ljus strupe, bröst och mage
 const MAGE=[[34,71],[45,82],[45,104],[54,128],[72,150],[98,172],[108,186],[80,176],[50,150],[26,122],[20,100],[28,80]];
 x.save();mjuk(x,KROPP);x.clip();mjuk(x,MAGE);x.clip();maladyta(x,{guide:riktare(RIKT),inne:former(MAGE),box:[18,68,94,120],ton:(a,b)=>.86-(b-80)/170,farger:LJUS,kont:'rgba(120,70,40,.10)',tat:[.30,.42]});x.restore();
 // ansiktet: ljus kind, mörk nos, ett enkelt mörkt öga
 x.save();mjuk(x,KROPP);x.clip();mjuk(x,[[14,58],[24,56],[37,58],[46,64],[40,72],[20,76],[8,70]]);x.fillStyle='#f3dfba';x.fill();
 mjuk(x,[[9,57],[17,56],[20.5,60],[17,64.5],[10,65]]);x.fillStyle=MORK;x.fill();x.restore();
 linje(x,kurva([[14.5,66.5],[19,68.6],[25,68.4],[31.5,64.6]]),1.7,1.2,MORK);
 x.fillStyle=MORK;x.beginPath();x.ellipse(38,46.5,4.1,3.7,-.2,0,TAU);x.fill();x.fillStyle='#fff6e0';x.beginPath();x.arc(36.8,45.2,1.15,0,TAU);x.fill();
 // örat närmast
 lem(x,ORA,[[50,16,85,11,3.6]],[38,0,26,36],(a,b)=>.72-(a-46)/50,PALS);mjuk(x,[[48,29],[46.5,18],[49.5,7.5],[54,14],[55.5,24],[53,30]]);x.fillStyle='#e9b795';x.fill();linje(x,kurva([[50,27],[49.8,18],[50.4,11]]),1.6,.9,'#b9704f');kontur(x,ORA);
 x.save();mjuk(x,KROPP);x.clip();mjuk(x,[[36,33],[46,29.5],[60,33],[62,46],[46,42],[34,42]]);x.clip();x.fillStyle=PALS[1];x.fillRect(0,0,300,60);maladyta(x,{guide:riktare(RIKT),inne:(a,b)=>a>32&&a<64&&b>28&&b<46,box:[32,28,32,18],ton:()=>.86,farger:PALS,kont:KONT});x.restore();
 x.fillStyle=MORK;x.beginPath();x.ellipse(38,46.5,4.1,3.7,-.2,0,TAU);x.fill();x.fillStyle='#fff6e0';x.beginPath();x.arc(36.8,45.2,1.15,0,TAU);x.fill();
 kontur(x,KROPP);
 lem(x,LAR,LARR,[26,112,124,120],(a,b)=>b>196?.62-(b-205)/90:.98-(b-116)/118-Math.max(0,a-118)/85,PALS);oppen(x,[...LAR.slice(3),...LAR.slice(0,0)],1.9);klor(x,[[44,222.2,3.1,14,4.6],[43,226.3,3.12,11,2.8]]);
 lem(x,ARM,ARMR,[28,80,46,84],(a,b)=>.90-(b-84)/120-(a-52)/70,PALS);oppen(x,ARM.slice(2),1.8);klor(x,[[35,155,2.05,11,3],[38.5,157,1.8,11,3],[42,157.5,1.55,10,3]]);
 return x};
/* ---------- marken: röd jord med torrt gräs ---------- */
const ben=()=>{const x=duk(300,236,6);fr=17;const M=[[4,227],[20,221],[60,219],[120,220],[190,217],[250,219],[292,224],[297,230],[270,234.5],[150,235],[30,234.5]];
 const tuva=(a,b,h,n)=>{for(let i=0;i<n;i++){const g=-Math.PI/2+(i-(n-1)/2)*.30+G()*.05,l=h*(1-.3*Math.abs(i-(n-1)/2)/(n/2))*(.9+R()*.2);drag(x,a+(i-(n-1)/2)*4.2,b,g,l,8.5,G()*.12,.9);x.fillStyle=bl('#5f9a4e','#c9d06a',R());x.fill();x.lineWidth=.6;x.strokeStyle='rgba(80,44,12,.55)';x.stroke()}};
 tuva(172,223,40,5);tuva(262,224,34,4);
 mjuk(x,M);x.fillStyle='#c4892f';x.fill();x.save();mjuk(x,M);x.clip();maladyta(x,{guide:()=>[G()*.04,22,4.2],inne:former(M),box:[2,215,296,21],ton:(a,b)=>1.05-(b-217)/17,farger:['#8a5414','#d09a35','#f2cf74'],kont:KONT});x.restore();return x};
/* ---------- kanten: wattle i mitten, två eukalyptusblad åt varje håll ---------- */
const PER=84,BOTTEN='#e3a81c';
// skäreformat blad med mittnerv
const gumblad=(x,m,a,b,g,l,w,bo,[f,h])=>{drag(x,a,b,g,l,w,bo,.35);x.fillStyle=f;x.fill();x.lineWidth=.3;x.strokeStyle='rgba(20,34,26,.7)';x.stroke();const P=u=>[a+Math.cos(g)*u-Math.sin(g)*bo*u*u/l,b+Math.sin(g)*u+Math.cos(g)*bo*u*u/l];
 x.save();drag(x,a,b,g,l,w,bo,.35);x.clip();drag(x,a,b,g-.10*Math.sign(bo||1),l*.94,w*.52,bo,.4);x.fillStyle=h;x.fill();x.restore();linje(x,[0,.2,.4,.6,.8,.96].map(t=>P(l*t)),.7,.4,'#eef0d2')};
// fluffig boll av fina strån
const boll=(x,a,b,r)=>{prick(x,a,b,r*1.12,'#0a4a2e');prick(x,a,b,r*.92,'#d9920c');for(const[n,k,f]of[[26,1,'#f3bd22'],[20,.8,'#ffdf4d'],[12,.5,'#fff3a8']])for(let i=0;i<n;i++){const t=(i+G()*.3)*TAU/n;linje(x,[[a,b],[a+Math.cos(t)*r*k*.55,b+Math.sin(t)*r*k*.55],[a+Math.cos(t)*r*k,b+Math.sin(t)*r*k]],r*.20,r*.12,f)}};
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12),c=PER/2;fr=13;x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);
 const S1=['#0d5a37','#3d9160'],S2=['#0a4a2e','#2f7d50'];
 for(const s of[-1,1]){const v=g=>s>0?g:Math.PI-g;
  linje(x,kurva([[c+s*5,15],[c+s*16,15.6],[c+s*28,14.6]]),1.5,.9,'#0a4a2e');
  gumblad(x,m,c+s*8,14.6,v(-.50),24,6.2,s*.30,S1);gumblad(x,m,c+s*8,15.8,v(.50),24,6.2,s*-.30,S2);gumblad(x,m,c+s*20,15,v(.02),19.5,5.6,s*.05,S1)}
 for(let i=0;i<8;i++){const g=i*TAU/8;drag(x,c+Math.cos(g)*3,15+Math.sin(g)*3,g,9.5,7,0,.8);x.fillStyle='#0a4a2e';x.fill()}
 for(const[a,b,r]of[[-7,9.6,3.6],[7,9.6,3.6],[-7,20.4,3.6],[7,20.4,3.6],[0,6.6,3.3],[0,23.4,3.3],[0,15,5.4]]){boll(x,c+a,b,r)}
 return[x,m]};
/* ---------- hörnen: en gumnöt uppifrån, fem flikar ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2+.3;fr=8;x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);
 for(let i=0;i<5;i++){const g=i*TAU/5-Math.PI/4;drag(x,c+Math.cos(g)*4.4,c+Math.sin(g)*4.4,g,7.6,6.4,0,.7);x.fillStyle='#0d5a37';x.fill();x.lineWidth=.3;x.strokeStyle='rgba(20,34,26,.7)';x.stroke();linje(x,[[c+Math.cos(g)*5,c+Math.sin(g)*5],[c+Math.cos(g)*8,c+Math.sin(g)*8],[c+Math.cos(g)*11,c+Math.sin(g)*11]],.7,.4,'#dfe6c4')}
 prick(x,c,c,7.3,'#5a2c14');prick(x,c-.2,c-.3,6.7,'#c08648');
 for(let i=0;i<34;i++){const t=R()*TAU,r=4.6+R()*1.7;linje(x,[[c+Math.cos(t)*r,c+Math.sin(t)*r],[c+Math.cos(t+.16)*r,c+Math.sin(t+.16)*r],[c+Math.cos(t+.32)*r,c+Math.sin(t+.32)*r]],.6,.4,R()<.5?'#e3b374':'#8f5a2a')}
 for(let i=0;i<5;i++){const t=i*TAU/5+TAU/10-Math.PI/4;prick(x,c+Math.cos(t)*2.7,c+Math.sin(t)*2.7,1.75,'#3a1a0c')}prick(x,c,c,2,'#3a1a0c');prick(x,c,c,.8,'#c08648');
 m.strokeStyle='#fff';m.lineWidth=.8;m.beginPath();m.arc(c,c,7.3,0,TAU);m.stroke();return[x,m]};
const LAND={kropp,ben,kant,horn,falt:'#0b4a31'};
