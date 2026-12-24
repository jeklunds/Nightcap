// Storbritannien: vakten med björnskinnsmössa, som en målad träleksak. Marinblått fält, röd kant med de fyra landsdelarnas blommor, tekoppar i hörnen.
// Undvik Londonbussen (TfL tar betalt för den), kungakronan, regementenas plymer och märken, och Union Jack som mönster. Inget vapen.
const ROD=['#7d0f1a','#c4222d','#ee6455'],BLA=['#10162c','#222c4d','#5a6b99'],HUD=['#c9875f','#f0bf97','#ffe3c4'],VITT=['#b9b3a8','#f3ecdc','#fffdf6'],GULD='#e0aa3c',MORK='#1a0c0a';
const C=196,sp=P=>P.map(([a,b,c])=>[2*C-a,b,c]).reverse();            // speglar en form kring mittlinjen
/* ---------- mössan: päls i långa drag från hjässan och nedåt. Rör sig ---------- */
const HATT=[[160,90],[155.5,76],[153.5,58],[155,38],[162.5,20],[176,11],[196,7.6],[216,11],[229.5,20],[237,38],[238.5,58],[236.5,76],[232,90],[221,88],[209,84],[196,82.6],[183,84],[171,88]];
const pals=(a,b)=>Math.atan2(b+16-Math.max(0,b-40)*-.5,(a-C)*(1.15-Math.max(0,Math.min(1,(b-6)/84))*.5));   // stråna strålar ut från hjässan och hänger sedan rakt ned
const kropp=()=>{const x=duk(300,236,6);mjuk(x,HATT);x.fillStyle='#0a0c12';x.fill();
 for(const p of fro([.28,.46],9000,(a,b)=>[pals(a,b),15+(b-6)*.09,4.4],inuti(HATT),[150,2,92,92]).sort((q,r)=>r.y-q.y)){const u=(p.x-C)/42,v=(p.y-6)/84;
  // glansen: ett mjukt band uppe till vänster och en smal strimma till höger
  const t=Math.max(0,Math.min(1,.17+.60*Math.exp(-(((u+.46)/.30)**2))*Math.exp(-(((v-.34)/.36)**2))+.26*Math.exp(-(((u-.74)/.17)**2))*(1-v*.6)+.10*(1-v)**2+G()*.10)),l=Math.max(5,Math.min(p.l*1.15,(91.5+G()*.6+13*Math.abs(u)**1.8-p.y)/(.65*Math.sin(p.a))));
  drag(x,p.x-Math.cos(p.a)*l*.35,p.y-Math.sin(p.a)*l*.35,p.a+G()*.11,l,p.w*(.8+R()*.4),G()*.08,.45);x.fillStyle=t<.4?bl('#0a0c12','#2b313f',t/.4):bl('#2b313f','#97a4bd',(t-.4)/.6);x.fill();x.lineWidth=.45;x.strokeStyle='rgba(4,5,9,.55)';x.stroke()}
 // tofsar i ytterkanten och luggen: luddigt ritas luddigt
 fr=41;for(let i=0;i<54;i++){const g=Math.PI*(.90+1.20*i/53),a=C+Math.cos(g)*40.5,b=47+Math.sin(g)*40,l=7+R()*4;drag(x,a,b,pals(a,b)+G()*.14,l,3.4,G()*.1,.6);x.fillStyle=bl('#1a1e28','#566178',R()*.8*(1-(i/53)*.5));x.fill()}
 for(let i=0;i<34;i++){const t=i/33,a=162+t*68,b=80+Math.abs(t-.5)**1.8*19;drag(x,a,b,Math.PI/2-(t-.5)*.35+G()*.13,5.5+R()*3,3.6,G()*.1,.7);x.fillStyle=bl('#0d1017','#353e4f',R()*.8);x.fill()}
 return x};
/* ---------- vakten står still ---------- */
const lodrat=(l=22,w=5)=>()=>[Math.PI/2+G()*.04,l,w];
const ben=()=>{const x=duk(300,236,6);fr=23;const rund=(m,k)=>(a,b)=>.86-Math.abs((a-m)/k)**1.6*.62-(a-m)/k*.16;
 // sockeln: grönmålad träplatta med guldlinje
 const S=[[143,224],[150,218.5],[172,216.5],[196,216],[220,216.5],[242,218.5],[249,224],[249,229],[241,233.5],[196,235],[151,233.5],[143,229]];
 malad(x,S,()=>[G()*.04,22,4],(a,b)=>b<223?.86:.42,['#17452c','#2f7446','#76b26c']);x.save();mjuk(x,S);x.clip();linje(x,kurva([[142,226.5],[168,229.6],[196,230.3],[224,229.6],[250,226.5]]),2.2,2.2,GULD);x.restore();
 // benen: mörkblå byxor med röd revär, blanka stövlar
 for(const s of[0,1]){const m=P=>s?sp(P):P;
  malad(x,m([[163,166,1],[196,166,1],[195.4,212,1],[166,212,1]]),lodrat(24,4.6),(a,b)=>.62-Math.abs((s?2*C-a:a)-178)/34,BLA);linje(x,m([[168.6,168],[169.6,190],[170.6,212]]),3.4,3.4,'#d43540');
  malad(x,m([[164,222],[162,215],[167,209],[180,207.5],[192,209],[194.6,216],[194,222.5],[180,224.5]]),()=>[G()*.05,14,4],(a,b)=>.50-(b-208)/26,['#08090d','#1d212b','#8b97ad']);linje(x,m(kurva([[169,214],[175,211.6],[183,211.6]])),2.4,1.4,'#c9d2e2')}
 // jackan
 const J=[[176,112],[196,110],[216,112],[231,118],[237,128],[235,146],[237,176,1],[155,176,1],[157,146],[155,128],[161,118]];
 malad(x,J,(a,b)=>[Math.PI/2+(a-C)*.004+G()*.04,20,5],rund(C-3,48),ROD);
 // vit passpoal, knappar och skört
 linje(x,[[C,116],[C,146],[C,176]],2.6,2.6,VITT[1]);linje(x,[[157,174.6],[C,175],[235,174.6]],2.2,2.2,VITT[1]);
 for(const b of[125,133.4,141.8,167.4]){prick(x,C+6.4,b,3,'#6b4308');prick(x,C+6.4,b-.2,2.4,GULD);prick(x,C+5.7,b-.9,.9,'#fff0b8')}
 // bältet
 const B=[[156,148.5],[176,151],[196,151.6],[216,151],[236,148.5],[236.4,156],[216,158.8],[196,159.4],[176,158.8],[155.6,156]];malad(x,B,()=>[G()*.03,18,3.4],(a,b)=>.92-Math.abs(a-C+6)/70,VITT,{w:1.1});
 mjuk(x,fyra(187,149.6,205,161.4));x.fillStyle=GULD;x.fill();x.lineWidth=1.2;x.strokeStyle='#6b4308';x.stroke();mjuk(x,fyra(190.4,152.6,201.6,158.4));x.fillStyle='#f6d683';x.fill();x.lineWidth=.8;x.stroke();
 // armarna rakt ned, med mörkblå uppslag, knappar och vita handskar
 for(const s of[0,1]){const m=P=>s?sp(P):P,u=a=>s?2*C-a:a;
  malad(x,m([[142.5,178],[141,186],[144,193],[150,195.5],[156,193],[158.4,185],[157.6,178]]),lodrat(10,3.6),(a,b)=>.94-(b-178)/40,VITT,{w:1.2});linje(x,m([[149.6,186],[150,190],[150.2,194]]),1.1,.7,'rgba(70,60,50,.6)');
  malad(x,m([[163,117],[153,118.5],[145,126],[141.4,140],[140.4,158],[141.6,179,1],[158.6,179,1],[160.4,160],[163,142],[166,128]]),lodrat(20,4.6),(a,b)=>.92-Math.abs(u(a)-150.5)/22-(s?.20:0)-(b-118)/260,ROD);
  malad(x,m([[140.4,164,1],[150,161.4],[160.2,164,1],[159,180,1],[141.4,180,1]]),lodrat(12,4),(a,b)=>.50-Math.abs(u(a)-149)/40,BLA,{w:1});linje(x,m(kurva([[140.6,164.4],[150,161.9],[160,164.4]])),2.2,2.2,VITT[1]);for(const b of[168.6,174.6])prick(x,u(150),b,2,GULD);
  // axelklaffen
  malad(x,m([[159,116.6],[176,112.4],[179,117.2],[162,123]]),()=>[G()*.04,12,3],()=>.42,BLA,{w:1.4,ut:VITT[1]})}
 // kragen
 malad(x,[[178,110,1],[214,110,1],[215.6,120.5],[196,124],[176.4,120.5]],()=>[G()*.03,14,3],(a,b)=>.5-Math.abs(a-C)/60,BLA,{w:1.6,ut:VITT[1]});
 // huvudet: håret syns bara när mössan hoppar
 for(const s of[-1,1]){mjuk(x,[[C+s*22,88],[C+s*28,86],[C+s*29,94],[C+s*25,102],[C+s*21,101]]);x.fillStyle=HUD[1];x.fill();x.lineWidth=1.2;x.strokeStyle='rgba(90,40,20,.8)';x.stroke();linje(x,kurva([[C+s*25.6,90],[C+s*26,95],[C+s*23.6,99]]),1.2,.8,'rgba(150,80,50,.7)')}
 const H=[[172.6,84],[173,96],[176.4,107],[185,115.4],[196,118],[207,115.4],[215.6,107],[219,96],[219.4,84],[216,68],[207,59],[196,57],[185,59],[176,68]];
 malad(x,H,(a,b)=>[Math.PI/2+(a-C)*.01+G()*.06,16,6],(a,b)=>.92-Math.abs((a-C+5)/30)**2*.7-(b-90)/190,HUD,{kont:'rgba(150,80,50,.06)',ut:'rgba(90,40,20,.8)'});
 const HAR=[[172,86],[170.6,74],[175,62],[185,55.6],[196,53.6],[208,56],[217.4,63],[221.4,74],[220,86],[216.4,78],[210,72.6],[201,75.6],[190,71],[181,74.4],[175.6,79]];
 malad(x,HAR,(a,b)=>[Math.atan2(1.1,(a-190)/14)+G()*.1,13,3.6],(a,b)=>.86-(b-54)/50-(a-C)/120,['#5e2a10','#b0602a','#e6a158'],{ut:'rgba(60,24,8,.85)'});
 // ansiktet: allvarlig min, små mörka ögon, mustasch, rosiga kinder
 for(const s of[-1,1]){x.globalAlpha=.42;prick(x,C+s*14,103.4,5.6,'#e2664f');x.globalAlpha=1;x.fillStyle=MORK;x.beginPath();x.ellipse(C+s*9.4,95.4,2.5,3.1,0,0,TAU);x.fill();prick(x,C+s*9.4-.8,94.2,.85,'#fff6e0')}
 linje(x,kurva([[C-1.6,96],[C-3,101.4],[C,103.2],[C+2.8,101.6]]),1.6,1.3,'rgba(150,76,46,.9)');
 for(const s of[-1,1]){mjuk(x,[[C,104.4],[C+s*5,104.2],[C+s*9.6,106.6],[C+s*13,105.4,1],[C+s*10.4,109.6],[C+s*5.6,109.6],[C,107.6]]);x.fillStyle='#a55423';x.fill();x.lineWidth=.8;x.strokeStyle='rgba(60,24,8,.85)';x.stroke()}
 linje(x,[[C-4,111.6],[C,111.9],[C+4,111.6]],1.7,1.7,'#8c3a2c');
 // hakremmen av mässing: går upp längs kinderna så att den räcker när mössan hoppar
 const K=kurva([[C-22.4,70],[C-22.6,88],[C-18,104],[C-9,113.6],[C,116],[C+9,113.6],[C+18,104],[C+22.6,88],[C+22.4,70]],8);linje(x,K,5,5,'#6b4308');linje(x,K,3.6,3.6,GULD);K.forEach((p,i)=>i%4===2&&prick(x,...p,1.1,'#fff0b8'));
 return x};
/* ---------- kanten: ros, tistel, påsklilja och klöver ---------- */
const PER=84,BOTTEN='#b01e2a';
const blomrand='#3d0810';
const rosen=(x,a,b,r)=>{for(let i=0;i<5;i++){const g=i*TAU/5-Math.PI/2+TAU/10;drag(x,a+Math.cos(g)*r*.55,b+Math.sin(g)*r*.55,g,r*.52,r*.42,0,.9);x.fillStyle='#8cc46a';x.fill()}
 for(let i=0;i<5;i++){x.save();x.translate(a,b);x.rotate(i*TAU/5-Math.PI/2);mjuk(x,[[r*.10,0,1],[r*.34,-r*.46],[r*.78,-r*.50],[r*.99,-r*.22],[r*.90,0],[r*.99,r*.22],[r*.78,r*.50],[r*.34,r*.46]]);x.fillStyle='#fffaf0';x.fill();x.lineWidth=.55;x.strokeStyle=blomrand;x.stroke();for(const u of[-.3,0,.3])linje(x,[[r*.34,u*r*.5],[r*.52,u*r*.8],[r*.72,u*r]],.55,.3,'#d9a7a0');x.restore()}
 prick(x,a,b,r*.30,'#7a4a08');prick(x,a,b,r*.25,'#f2b92f');prick(x,a-r*.06,b-r*.07,r*.09,'#fff2b0')};
const tisteln=(x,a,b,r)=>{const P=(u,v)=>[a+u*r,b+v*r];linje(x,[P(0,.5),P(0,.8),P(.02,1.06)],1.5,1.2,'#8cc46a');
 for(const s of[-1,1]){x.beginPath();[[0,.80],[.30,.42],[.46,.60],[.72,.34],[.70,.66],[.98,.66],[.62,.92],[.24,.98]].forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](...P(s*u,v)));x.closePath();x.fillStyle='#8cc46a';x.fill();x.lineWidth=.5;x.strokeStyle=blomrand;x.stroke()}
 for(let i=0;i<13;i++){const g=-Math.PI/2+(i-6)*.155;drag(x,...P((i-6)*.035,-.10),g,r*(.98-Math.abs(i-6)*.028),1.9,0,.9);x.fillStyle=i%2?'#c99be6':'#a565cf';x.fill()}
 for(let i=0;i<7;i++){const g=-Math.PI/2+(i-3)*.21;drag(x,...P((i-3)*.05,-.06),g,r*.66,1.7,0,.9);x.fillStyle='#e6c6f6';x.fill()}
 mjuk(x,[P(-.34,-.10),P(0,-.16),P(.34,-.10),P(.44,.20),P(.28,.50),P(0,.58),P(-.28,.50),P(-.44,.20)]);x.fillStyle='#6fae55';x.fill();x.lineWidth=.55;x.strokeStyle=blomrand;x.stroke();
 for(const[u,v]of[[-.2,.04],[.02,.02],[.22,.04],[-.1,.20],[.12,.20],[0,.36]])linje(x,[P(u-.09,v+.02),P(u,v+.12),P(u+.09,v+.02)],.6,.6,'#d8efae')};
const liljan=(x,a,b,r)=>{for(let i=0;i<6;i++){x.save();x.translate(a,b);x.rotate(i*TAU/6-Math.PI/2);mjuk(x,[[r*.12,0,1],[r*.40,-r*.30],[r*.74,-r*.28],[r*1.02,0,1],[r*.74,r*.28],[r*.40,r*.30]]);x.fillStyle=i%2?'#ffd63d':'#ffe678';x.fill();x.lineWidth=.5;x.strokeStyle=blomrand;x.stroke();linje(x,[[r*.4,0],[r*.65,0],[r*.9,0]],.5,.3,'#c98a12');x.restore()}
 x.beginPath();for(let i=0;i<=48;i++){const g=i/48*TAU,q=r*(.40+.045*Math.cos(g*12));x[i?'lineTo':'moveTo'](a+Math.cos(g)*q,b+Math.sin(g)*q)}x.closePath();x.fillStyle='#f0861c';x.fill();x.lineWidth=.5;x.strokeStyle='#7a2f08';x.stroke();prick(x,a,b,r*.26,'#b9500f');prick(x,a,b,r*.10,'#ffd63d')};
const klovern=(x,a,b,r)=>{linje(x,kurva([[a,b+r*.12],[a+r*.10,b+r*.6],[a+r*.34,b+r*1.0]]),1.9,1.5,'#eef3d4');linje(x,kurva([[a,b+r*.12],[a+r*.10,b+r*.6],[a+r*.33,b+r*.97]]),1.2,1,'#3f9447');
 for(const g of[-Math.PI/2,Math.PI*.86,Math.PI*.14]){x.save();x.translate(a,b+r*.08);x.rotate(g);mjuk(x,[[r*.04,0,1],[r*.36,-r*.44],[r*.74,-r*.48],[r*.98,-r*.24],[r*.86,0,1],[r*.98,r*.24],[r*.74,r*.48],[r*.36,r*.44]]);x.fillStyle='#3f9447';x.fill();x.lineWidth=.95;x.strokeStyle='#eef3d4';x.stroke();mjuk(x,[[r*.2,0,1],[r*.44,-r*.28],[r*.74,-r*.32],[r*.80,-r*.16],[r*.68,0,1],[r*.80,r*.16],[r*.74,r*.32],[r*.44,r*.28]]);x.fillStyle='#74c063';x.fill();linje(x,[[r*.08,0],[r*.4,0],[r*.76,0]],.7,.4,'#e6f6c0');x.restore()}};
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12);x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);rosen(x,10.5,15,8.8);tisteln(x,31.5,14.6,9.4);liljan(x,52.5,15,9.2);klovern(x,73.3,14.6,8.7);return[x,m]};
/* ---------- hörnen: en kopp te med ånga ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12);x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);const M='#3d0810';x.translate(15,15);x.scale(.88,.88);x.translate(-14.2,-15);
 for(const a of[9.6,13.4,17.2])linje(x,kurva([[a,10.2],[a+1.1,8.7],[a+.1,7],[a-.9,5.4],[a+.3,3.4]],12),1.7,1,'#ffe9dc');
 x.lineWidth=3;x.strokeStyle=M;x.beginPath();x.ellipse(21.6,16,3.4,3,0,0,TAU);x.stroke();x.lineWidth=1.8;x.strokeStyle='#fffaf0';x.stroke();
 mjuk(x,[[3.6,23.2],[8,22],[14,21.6],[20,22],[24.4,23.2],[21,26],[14,26.6],[7,26]]);x.fillStyle='#fffaf0';x.fill();x.lineWidth=.6;x.strokeStyle=M;x.stroke();linje(x,kurva([[6,24],[14,25],[22,24]]),1,1,'#2d55a8');
 mjuk(x,[[4.6,12,1],[21.4,12,1],[20.4,18],[16.8,22.6],[13,23.2],[9.2,22.6],[5.6,18]]);x.fillStyle='#fffaf0';x.fill();x.save();mjuk(x,[[4.6,12,1],[21.4,12,1],[20.4,18],[16.8,22.6],[13,23.2],[9.2,22.6],[5.6,18]]);x.clip();x.fillStyle='#2d55a8';x.fillRect(4,15,18,2.6);x.fillStyle='rgba(120,90,70,.22)';x.fillRect(17,11,6,13);for(const a of[7,10,13,16,19])prick(x,a,16.3,.8,'#ffe08a');x.restore();
 mjuk(x,[[4.6,12,1],[21.4,12,1],[20.4,18],[16.8,22.6],[13,23.2],[9.2,22.6],[5.6,18]]);x.lineWidth=.6;x.strokeStyle=M;x.stroke();
 x.beginPath();x.ellipse(13,12,8.4,2.1,0,0,TAU);x.fillStyle='#fffaf0';x.fill();x.stroke();x.beginPath();x.ellipse(13,12.2,6.8,1.35,0,0,TAU);x.fillStyle='#a4551c';x.fill();return[x,m]};
const LAND={kropp,ben,kant,horn,falt:'#161f45',val:'uppratt'};
