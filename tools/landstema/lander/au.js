// Australien: känguru på torr gyllene jord. Landslagens och wattlens grönt och guld: grönt fält, guldgul och grön banderoll, en wattleblomma i varje hörn.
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
 // ungen som tittar upp ur pungen
 const UO=[[[60,127],[55,117],[55,107.5,1],[62,112],[67,123]],[[71,122],[72,111],[77,103.5,1],[80.5,112],[79,124]]];for(const[i,o]of UO.entries()){lem(x,o,[[66,114,80,7,2.8]],[50,100,34,30],()=>i?.72:.45,PALS);mjuk(x,o.map(([p,q,c])=>[lerp(p,i?76:60.5,.42),lerp(q,117,.36),c]));x.fillStyle='#e9b795';x.fill();kontur(x,o,1.3)}
 const UH=[[58,127],[63,121],[72,119.5],[80,123],[84,131],[83,142],[78,152],[66,152],[60,144],[52,142],[47,137.5],[49,132.5]];lem(x,UH,[[66,132,60,8,3]],[44,116,44,40],(a,b)=>.98-(b-120)/60-Math.max(0,a-74)/40,PALS);
 x.save();mjuk(x,UH);x.clip();mjuk(x,[[44,136],[52,133.5],[61,136],[64,143],[56,147],[44,144]]);x.fillStyle='#f3dfba';x.fill();mjuk(x,[[45,133],[50.5,132.4],[53,135.6],[50,138.8],[45,139]]);x.fillStyle=MORK;x.fill();x.restore();kontur(x,UH,1.4);linje(x,kurva([[50.5,139.6],[54,141.6],[59,140.4],[62.4,136.8]]),1.7,1.2,MORK);
 x.fillStyle=MORK;x.beginPath();x.ellipse(62.5,130.5,2.9,2.9,0,0,TAU);x.fill();prick(x,61.6,129.5,.95,'#fff6e0');
 // pungens kant
 const PU=[[50,143],[60,149],[72,150],[86,145],[92,150],[92,176],[80,176],[62,160]];x.save();mjuk(x,KROPP);x.clip();lem(x,PU,[[70,160,40,14,4.4]],[46,140,50,40],(a,b)=>.90-(b-144)/90,LJUS);linje(x,kurva([[49,142],[60,149],[73,150.4],[88,145]]),2.2,1.6,'rgba(90,40,18,.9)');x.restore();
 kontur(x,KROPP);
 lem(x,LAR,LARR,[26,112,124,120],(a,b)=>b>196?.62-(b-205)/90:.98-(b-116)/118-Math.max(0,a-118)/85,PALS);oppen(x,[...LAR.slice(3),...LAR.slice(0,0)],1.9);klor(x,[[44,222.2,3.1,14,4.6],[43,226.3,3.12,11,2.8]]);
 lem(x,ARM,ARMR,[28,80,46,84],(a,b)=>.90-(b-84)/120-(a-52)/70,PALS);oppen(x,ARM.slice(2),1.8);klor(x,[[35,155,2.05,11,3],[38.5,157,1.8,11,3],[42,157.5,1.55,10,3]]);
 return x};
/* ---------- marken: torr gyllene jord med gräs, utan mässingstråd ---------- */
const ben=()=>duk(300,236,6);
const bak=()=>{const x=duk(300,236,6);fr=17;const M=[[6,235.5,1],[13,229],[34,223.5],[70,221],[120,221.5],[170,219],[214,220.5],[258,221],[283,226.5],[294,235.5,1]];
 for(const[a,b,h,n]of[[150,196,44,15],[244,284,34,13],[12,34,19,7]])gras(x,a,b,226,()=>h,n,['#7f7a2c','#e9cf6c'],1.0,4.4);
 malad(x,M,()=>[G()*.05,24,4.4],(a,b)=>1.02-(b-219)/19,['#8a4a1c','#c98032','#efbf62'],{kont:'rgba(60,24,10,.08)',w:0});
 gras(x,34,272,229,()=>5,20,['#a87428','#f2d57c'],.7,2.4);return x};
const BOTTEN='#e3a81c';
// wattle: en luftig boll av ståndare med ojämn kant. En slät boll med kontur läses som en pärla.
const boll=(x,a,b,r)=>{const g=x.createRadialGradient(a-r*.25,b-r*.3,0,a,b,r*.86);g.addColorStop(0,'#f7b90f');g.addColorStop(1,'#c56a06');x.fillStyle=g;x.beginPath();x.arc(a,b,r*.84,0,TAU);x.fill();
 for(const[n,r0,r1,w,f]of[[46,.55,1.08,.085,'#d98408'],[40,.38,.98,.085,'#f6b415'],[30,.18,.74,.09,'#ffd43c']])for(let i=0;i<n;i++){const t=(i+G()*.5)*TAU/n,k=r*(r1-R()*.16),c=Math.cos(t),s=Math.sin(t);linje(x,[[a+c*r*r0*.5,b+s*r*r0*.5],[a+c*k*.7,b+s*k*.7],[a+c*k,b+s*k]],r*w*1.5,r*w*1.2,f);prick(x,a+c*k,b+s*k,r*w*.95,f==='#ffd43c'?'#fff0a0':'#ffdc55')}
 for(let i=0;i<9;i++){const t=R()*TAU,k=Math.sqrt(R())*r*.42;prick(x,a-r*.12+Math.cos(t)*k,b-r*.14+Math.sin(t)*k,r*.085,'#fff3b0')}};
/* ---------- hörnen: tre wattlebollar med långa mörkgröna blad ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2;fr=8;x.translate(c,c);x.scale(.94,.94);x.translate(-c,-c);
 const blad=(a,b,g,l,w,bo)=>{drag(x,a,b,g,l,w+1.2,bo,.6);x.fillStyle='#06301d';x.fill();drag(x,a,b,g,l-.8,w,bo,.6);x.fillStyle='#17794a';x.fill();const C=Math.cos(g),S=Math.sin(g);linje(x,kurva([.05,.35,.65,.92].map(t=>[a+C*l*t-S*bo*l*t*t,b+S*l*t+C*bo*l*t*t])),.9,.5,'#a4dc8c')};
 for(const[g,l,w,bo]of[[-2.72,13.6,6.6,.18],[-.42,13.6,6.6,-.18],[.95,12.6,6.4,.16],[2.19,12.6,6.4,-.16],[-1.12,12.2,6,.12],[-2.02,12.2,6,-.12],[1.57,11.4,6,0],[.18,12.8,5.6,.1],[2.96,12.8,5.6,-.1]])blad(c,c+.4,g,l,w,bo);
 for(const[a,b,r]of[[c-4.5,c+2.7,4.7],[c+4.6,c+2.5,4.7],[c,c-4.5,4.9]]){prick(x,a,b,r+1.5,'#0b3a22');boll(x,a,b,r)}return[x,m]};
const LAND={kropp,bak,ben,horn,band:[['#0f6b3d',1],['#ffc225',1],['#0f6b3d',1]],falt:'#0b4a31'};
