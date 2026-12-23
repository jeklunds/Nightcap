// Finland: timrad bastu i snö med ångan ur skorstenen, björkkvast och stäva. Vita björkblad på flaggans blå, snöflingor i hörnen.
// Undvik Mumin (varumärke), samiska mönster och riksvapnets lejon.
const TRA=['#5a2415','#a5502c','#d98a50'],SNO=['#a9c3dc','#e6eff5','#ffffff'],LOV=['#2f5a33','#5f9145','#a9c765'],KONT='rgba(40,16,8,.16)',MORK='#2e120b';
const former=p=>{const x=duk(300,236,1);mjuk(x,p);return(a,b)=>x.isPointInPath(a,b)};
const yta=(x,P,guide,box,ton,farger,kont=KONT,tat=[.34,.42])=>{x.save();mjuk(x,P);x.clip();x.fillStyle=farger[1];x.fillRect(0,0,300,236);maladyta(x,{guide,inne:former(P),box,ton,farger,kont,tat});x.restore()};
const kontur=(x,P,w=1.4,f='rgba(38,16,10,.8)')=>{mjuk(x,P);x.lineWidth=w;x.strokeStyle=f;x.stroke()};
const ruta=(a,b,c,d)=>[[a,b,1],[c,b,1],[c,d,1],[a,d,1]];
/* ---------- ångan: tre målade slingor som växer uppåt ---------- */
const kropp=()=>{const x=duk(300,236,6);x.translate(245,61);x.scale(.72,.98);x.translate(-218,-64);
 const A=[[213,64],[207,55],[212,46],[222,41],[219,32],[226,22],[239,19],[241,10],[252,4],[266,6],[273,14],[287,16],[293,26],[286,36],[273,38],[268,46],[255,47],[247,53],[236,53],[230,61],[222,66]];
 yta(x,A,riktare([[215,56,-60,16,6],[235,35,-40,18,7],[262,22,-20,20,7],[285,26,10,16,6]]),[204,2,92,66],(a,b)=>.98-(b-8)/80-(a-215)/400,['#9dbbd6','#dfeaf2','#ffffff'],'rgba(70,110,150,.12)');
 // slingorna inuti, som i gammal emalj
 for(const[p,w]of[[[[220,59],[216,51],[222,46],[230,46],[232,39],[227,35]],2.6],[[[238,46],[246,43],[249,34],[243,27],[236,30],[238,36]],2.6],[[[262,40],[270,33],[271,24],[264,16],[255,18],[255,26],[262,27]],2.6],[[[279,31],[285,27],[282,21]],2.2]])linje(x,kurva(p),w,w*.7,'#7fa5c8');
 return x};
/* ---------- bastun, kvasten och stävan står still ---------- */
const ben=()=>{const x=duk(300,236,6);fr=23;
 const V=122,H=272,TAK=116,MARK=214,NOCK=[197,52];
 x.save();x.translate(207,214);x.scale(.86,.86);x.translate(-204,-214);
 // skorstenen
 yta(x,ruta(240,44,262,96),()=>[G()*.05,11,6],[238,42,26,56],(a,b)=>.80-(a-240)/40,['#4d4a4c','#8b8582','#c3bcb2']);kontur(x,ruta(240,44,262,96));yta(x,[[235,45],[237,40],[251,38.5],[265,40],[267,45],[265,49],[237,49]],()=>[0,12,4],[233,37,36,13],()=>.95,SNO,'rgba(70,110,150,.15)');
 // timmerväggen: en stock i taget
 x.save();mjuk(x,[[V,TAK,1],[NOCK[0],NOCK[1]+6,1],[H,TAK,1],[H,MARK,1],[V,MARK,1]]);x.clip();
 for(let i=0;i<13;i++){const b=MARK-13-i*13;yta(x,ruta(V-2,b,H+2,b+13),()=>[G()*.03,26,3.6],[V-4,b-1,H-V+8,15],(p,q)=>1.02-(q-b)/12.5,TRA);linje(x,[[V,b+13],[(V+H)/2,b+13.2],[H,b+13]],2.6,2.6,MORK)}
 // skugga under taket
 x.globalAlpha=.42;x.strokeStyle='#1c0a06';x.lineWidth=20;x.beginPath();x.moveTo(V-14,TAK+6);x.lineTo(NOCK[0],NOCK[1]+4);x.lineTo(H+14,TAK+6);x.stroke();x.globalAlpha=1;x.restore();
 // stockändar i knuten
 for(const s of[V-3,H+3])for(let i=0;i<8;i++){const b=MARK-6.5-i*13;prick(x,s,b,6.9,MORK);prick(x,s,b,5.9,'#c98650');x.strokeStyle='#7a3f20';x.lineWidth=.9;for(const r of[4,2]){x.beginPath();x.arc(s+.3,b,r,0,TAU);x.stroke()}}
 // dörren
 const D=ruta(142,136,184,214);yta(x,D,()=>[Math.PI/2+G()*.02,30,5],[140,134,46,82],(a,b)=>.86-(b-136)/190,['#123a66','#2560a0','#5f97cc']);for(const a of[152.5,163,173.5])linje(x,[[a,137],[a,175],[a,213]],1.5,1.5,'#0d2947');
 for(const b of[150,198])linje(x,[[144,b],[158,b],[172,b]],4,2.4,'#1d1a1c');kontur(x,D,2.6,'#ecd9b8');kontur(x,D,.8);prick(x,178,177,2.6,'#e0b252');
 // fönstret lyser varmt
 const F=ruta(207,138,247,172);mjuk(x,F);x.fillStyle='#f2b13c';x.fill();x.save();mjuk(x,F);x.clip();for(let i=0;i<46;i++){const a=205+R()*42,b=136+R()*36,d=Math.hypot(a-227,b-158)/28;drag(x,a,b,G()*.3,12,5,0,.8);x.fillStyle=bl('#fff0b0','#e08a25',Math.min(1,d));x.fill()}x.restore();
 linje(x,[[227,138],[227,155],[227,172]],3,3,'#ecd9b8');linje(x,[[207,155],[227,155],[247,155]],3,3,'#ecd9b8');kontur(x,F,3.4,'#ecd9b8');kontur(x,ruta(204.6,135.6,249.4,174.4),1);
 // snö på fönsterbrädan
 yta(x,[[202,175],[214,171.5],[228,173],[242,171],[252,175],[250,179.5],[204,179.5]],()=>[0,12,4],[200,170,54,11],()=>.9,SNO,'rgba(70,110,150,.15)');
 // taket: vindskivor och tjock snö med mjuk kant
 for(const s of[-1,1]){const P=(a,b)=>[NOCK[0]+s*a,b];const B=[[...P(0,54),1],[...P(94,119),1],[...P(90,127),1],[...P(0,66),1]];mjuk(x,B);x.fillStyle='#e9d5b2';x.fill();x.lineWidth=1.2;x.strokeStyle='rgba(38,16,10,.8)';x.stroke()}
 const S=[[197,33],[206,37],[232,57],[262,79],[288,98],[298,109],[296,118],[287,121],[277,115],[268,114],[258,103],[248,101],[238,90],[226,86],[214,74],[204,67],[197,62],[189,67],[178,75],[168,85],[156,88],[146,100],[136,101],[126,113],[117,113],[107,121],[98,118],[96,109],[106,98],[132,79],[162,57],[188,37]];
 yta(x,S,(a,b)=>[(a<197?-1:1)*.63+G()*.05,20,6.4],[94,30,206,94],(a,b)=>{const t=33+Math.abs(a-197)*.78;return 1.08-(b-t)/34-(a>197?.10:0)},SNO,'rgba(70,110,150,.13)');kontur(x,S,1.2,'rgba(60,95,135,.7)');
 // marken: snö
 const M=[[2,226],[14,216],[40,211],[80,212],[118,208],[150,211],[200,209],[250,211],[282,208],[295,217],[296,228],[278,234.5],[150,235],[20,234.5]];
 yta(x,M,()=>[G()*.06,24,5],[0,206,300,30],(a,b)=>1.05-(b-209)/40,SNO,'rgba(70,110,150,.13)');
 // stävan under fönstret: laggar, två band och skopan
 const SX=229,K=[[SX-18,187,1],[SX+18,187,1],[SX+14,221],[SX,223.5],[SX-14,221]];
 for(const[w,v,f]of[[5,4,MORK],[3.4,2.6,'#d9a566']])linje(x,kurva([[SX+6,190],[SX+18,179],[SX+31,172]]),w,v,f);
 yta(x,K,()=>[Math.PI/2+G()*.02,18,5],[SX-20,185,40,42],(a,b)=>.95-(a-SX+18)/62,['#7a4a22','#c68d50','#eec48a']);for(const a of[-9,0,9])linje(x,[[SX+a,189],[SX+a*.94,205],[SX+a*.86,221]],1.2,1.2,'#7a4a22');
 for(const[b,w]of[[196,16.6],[212,14.8]])linje(x,kurva([[SX-w,b],[SX,b+2.4],[SX+w,b]]),4,4,'#4b4a4e');kontur(x,K);x.beginPath();x.ellipse(SX,187,18,4.2,0,0,TAU);x.fillStyle='#2b5f8f';x.fill();x.lineWidth=2.2;x.strokeStyle='#d9a566';x.stroke();x.lineWidth=.8;x.strokeStyle=MORK;x.beginPath();x.ellipse(SX,187,19.2,5.4,0,0,TAU);x.stroke();
 x.restore();
 // björkkvasten: smal vid repet, bred och rund upptill. Ritad rakt upp och sedan lutad mot väggen
 const blad=(a,b,g,l,f,h)=>{const c=Math.cos(g),s=Math.sin(g),P=(u,v,k)=>[a+c*u-s*v,b+s*u+c*v,k];mjuk(x,[P(0,0,1),P(l*.18,-l*.30),P(l*.46,-l*.34),P(l,0,1),P(l*.46,l*.34),P(l*.18,l*.30)]);x.fillStyle=f;x.fill();x.lineWidth=.8;x.strokeStyle='rgba(20,44,20,.75)';x.stroke();linje(x,[P(l*.06,0),P(l*.5,0),P(l*.9,0)].map(q=>q.slice(0,2)),1.2,.6,h)};
 x.save();x.translate(20,224);x.rotate(.50);
 mjuk(x,[[-6,-70,1],[6,-70,1],[7.4,0],[0,2],[-7.4,0]]);x.fillStyle='#7a4a2a';x.fill();for(const[u,f]of[[-5.6,'#7a4a2a'],[-2,'#c08a56'],[1.7,'#9c6538'],[5.4,'#cf9a63']])linje(x,kurva([[u*.9,-70],[u,-26],[u*1.3,0]]),3.6,3.6,f);
 fr=41;const L=[];for(let i=0;i<150;i++){const t=Math.sqrt(R()),h=8+t*70,w=29*Math.sin(Math.PI*Math.min(1,.10+t*.80))**.8,u=(R()*2-1);L.push([h,u*w,u])}L.sort((p,q)=>q[0]-p[0]);
 for(const[h,a,u]of L){const t=Math.max(0,Math.min(1,.60-u*.34+(h-50)/190+G()*.12)),c=t<.5?bl(LOV[0],LOV[1],t*2):bl(LOV[1],LOV[2],t*2-1);blad(a,-58-h,-Math.PI/2+u*.75+G()*.30,15+R()*5,c,'rgba(232,240,190,.75)')}
 for(let i=0;i<5;i++)linje(x,kurva([[-8.8,-63+i*4.6],[0,-60.4+i*4.6],[9,-63+i*4.6]]),4.8,4.8,i%2?'#f6e6bd':'#dcbb7c');
 x.restore();
 // snö framför
 yta(x,[[4,226],[14,219],[30,217.5],[50,221],[80,222],[96,227],[80,232],[40,233],[10,232]],()=>[G()*.06,20,5],[2,215,98,20],(a,b)=>1.05-(b-218)/40,SNO,'rgba(70,110,150,.13)');
 yta(x,[[204,223],[214,219.5],[229,218.5],[244,220],[256,223],[246,228],[214,228]],()=>[G()*.06,20,5],[198,217,66,14],(a,b)=>1.05-(b-218)/40,SNO,'rgba(70,110,150,.13)');
 return x};
/* ---------- kanten: en björkkvist per varv, vita och isblå blad ---------- */
const PER=84,BOTTEN='#1d5291';
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12),c=PER/2;fr=6;x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);
 // björkblad: brett nedtill, sågad kant, spets
 const blad=(a,b,g,l,f,h)=>{const C=Math.cos(g),S=Math.sin(g),P=(u,v)=>[a+C*u-S*v,b+S*u+C*v],p=[[0,0]];const n=6,br=t=>l*.40*Math.sin(Math.PI*Math.min(1,.10+t*.86)**.62);for(let i=1;i<=n;i++){const t=i/n;p.push([l*(t-.10),br(t-.10)]);p.push([l*(t-.03),br(t-.06)*1.13])}
  const Q=[...p,[l*1.10,0],...p.slice(1).reverse().map(q=>[q[0],-q[1]])];x.beginPath();Q.forEach((q,i)=>x[i?'lineTo':'moveTo'](...P(...q)));x.closePath();x.fillStyle=f;x.fill();x.lineJoin='round';x.lineWidth=.28;x.strokeStyle='rgba(8,28,58,.7)';x.stroke();
  linje(x,[P(0,0),P(l*.5,0),P(l*.95,0)],.75,.4,h);for(const u of[-1,1])for(const t of[.2,.4,.6])linje(x,[P(l*t,0),P(l*(t+.1),u*l*.12),P(l*(t+.17),u*l*.24*(1.1-t))],.42,.26,h)};
 const kv=kurva([[6,15.6],[24,14.2],[42,15.4],[60,16],[78,14.6]],8);linje(x,kv,1.7,1,'#e9d9b4');m.strokeStyle='#fff';m.lineWidth=.8;m.beginPath();kv.forEach((p,i)=>m[i?'lineTo':'moveTo'](...p));m.stroke();
 const V=['#f6f8f6','#6f97bd'],I=['#a9cbe4','#2f659b'];
 for(const[a,b,g,l,k]of[[14,15,-.72,11,V],[21,14.6,.76,11,I],[31,14.6,-.80,11.4,I],[39,15,.74,11.6,V],[49,15.6,-.78,11.4,V],[57,16,.72,11,I],[66,15.6,-.72,10.6,I],[69,15.4,.66,10,V]])blad(a,b,g,l,...k);
 // hängen
 for(const[a,b]of[[8,11.8],[8.6,19]]){drag(x,a+3,b,Math.PI+(b<15?.5:-.5),7,2.8,0,.7);x.fillStyle='#e7c06a';x.fill();x.lineWidth=.25;x.strokeStyle='#5a3a10';x.stroke()}
 return[x,m]};
/* ---------- hörnen: snöflinga med sex armar ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2+.3;x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);
 for(let i=0;i<6;i++){const g=i*TAU/6+TAU/12,P=(r,v=0)=>[c+Math.cos(g)*r-Math.sin(g)*v,c+Math.sin(g)*r+Math.cos(g)*v];linje(x,[P(0),P(6),P(11.2)],1.7,1.3,'#ffffff');
  for(const[r,l]of[[4.4,2.6],[7.2,3.2]])for(const u of[-1,1])linje(x,[P(r),P(r+l*.4,u*l*.42),P(r+l*.8,u*l*.85)],1.3,.9,'#e4eff7');prick(x,...P(11.4),1.05,'#bcd8ec')}
 x.beginPath();for(let i=0;i<6;i++)x[i?'lineTo':'moveTo'](c+Math.cos(i*TAU/6)*2.7,c+Math.sin(i*TAU/6)*2.7);x.closePath();x.fillStyle='#a9cbe4';x.fill();prick(x,c,c,1,'#ffffff');return[x,m]};
const LAND={kropp,ben,kant,horn,falt:'#0f2338'};
