// Sverige: dalahäst med kurbits, blått fält, gul kant, kanelbullar i hörnen.
// Undvik tre kronor (riksvapnet) och samiska mönster.
/* ---------- hästen ---------- */
const HAST=[[94,13],[99,11],[106,22],[114,34,1],[126,39],[136,51],[142,68],[151,83],[172,86],[202,86],[229,90],[244,101],[251,122],[250,150],[246,180],[243,205],[239,211],[211,211],[207,205],[206,182],[203,160,1],[175,164],[146,164],[121,161,1],[119,182],[118,205],[114,211],[88,211],[84,205],[83,180],[80,156],[79,136],[83,118],[85,105],[72,109],[55,107,1],[46,98],[39,81],[47,70,1],[72,56],[92,44,1],[92,28]];
const BORTRE=[[[112,140],[113,206,1],[137,206,1],[141,140]],[[184,140],[186,206,1],[213,206,1],[216,140]]];
const RIKT=[[95,40,128,20,8],[60,72,140,18,8],[50,90,170,14,7],[84,72,120,20,8],[112,50,100,24,9],[125,80,100,26,9],[100,100,95,26,9],[92,140,88,28,9],[98,190,90,30,8],[150,100,8,30,9],[190,100,2,30,9],[230,105,35,26,9],[242,135,85,28,9],[226,190,90,30,8],[215,160,100,26,9],[160,140,4,30,9]];
const ROD=['#74190f','#b8321f','#dc5233'],MORK='#5a1712',KONT='rgba(70,12,8,.14)',BLA=['#1c568a','#6fa6ca'],GUL='#efbd3c',GRON='#3c7a4a',DOV='#7c1a14';
const VIT='#f7efdc';
const inne=(()=>{const x=duk(300,236,1);mjuk(x,HAST);return(a,b)=>x.isPointInPath(a,b)})();
// målad träyta: långa drag som följer formen, ljusare uppåt
const maladyta=(x,guide)=>{
 for(const p of fro([.34,.42],9000,guide,inne,[30,10,226,204])){const t=Math.max(0,Math.min(1,.82-(p.y-30)/210-(p.x>225?(p.x-225)/90:0)+G()*.09)),[m,n,l]=ROD,c=t<.5?bl(m,n,t*2):bl(n,l,t*2-1);
  drag(x,p.x-Math.cos(p.a)*p.l*.5,p.y-Math.sin(p.a)*p.l*.5,p.a+G()*.05,p.l*1.25,p.w*1.1,G()*.06,.7);x.fillStyle=c;x.fill();x.lineWidth=.5;x.strokeStyle=KONT;x.stroke()}};
// ett kurbitsblad: runt i ytteränden och smalt in mot blomman. Mörkt drag, ljusare inuti, vit kant på ena sidan.
const kblad=(x,a,b,g,l,w,bo,[m,l2]=BLA)=>{const c=Math.cos(g),s=Math.sin(g),P=(u,v)=>[a+c*u-s*(v+bo*u*u/l),b+s*u+c*(v+bo*u*u/l)],n=bo<0?1:-1,
  form=(k,sk,o)=>{x.beginPath();x.moveTo(...P(0,0));x.bezierCurveTo(...P(l*.35*k,-w*.16*sk+o*.3),...P(l*.55*k,-w*.62*sk+o),...P(l*.86*k,-w*.5*sk+o));x.bezierCurveTo(...P(l*1.04*k,-w*.36*sk+o),...P(l*1.04*k,w*.36*sk+o),...P(l*.86*k,w*.5*sk+o));x.bezierCurveTo(...P(l*.55*k,w*.62*sk+o),...P(l*.35*k,w*.16*sk+o*.3),...P(0,0))};
 form(1,1,0);x.fillStyle=m;x.fill();form(.93,.58,n*w*.14);x.fillStyle=l2;x.fill();form(.86,.22,n*w*.27);x.fillStyle=VIT;x.fill()};
// rosett: ytterblad, innerblad, mitt
const ros=(x,a,b,r,[y,i,m],n=8)=>{for(const[R0,f,w,v]of[[r,y,.95,0],[r*.70,i,.62,.5]])for(let j=0;j<n;j++){const g=(j+v)*TAU/n;drag(x,a+Math.cos(g)*r*.12,b+Math.sin(g)*r*.12,g,R0,r*w*5.6/n,0,.5);x.fillStyle=f;x.fill();x.lineWidth=r*.035;x.strokeStyle='rgba(20,20,30,.45)';x.stroke()}
 x.beginPath();x.arc(a,b,r*.24,0,TAU);x.fillStyle=m;x.fill();x.lineWidth=r*.05;x.stroke()};
const prick=(x,a,b,r,f=VIT)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=f;x.fill()};
// en rad runda blommor på en slinga: blå vågkant, vitt, grön ring, gul mitt, röda prickar emellan
const slinga=(x,P,r)=>{const L=[[1.34,BLA[0]],[1.06,BLA[1]],[.86,VIT],[.56,GRON],[.34,GUL]];for(const[k,f]of L)for(const[a,b]of P)prick(x,a,b,r*k,f);
 for(let i=1;i<P.length;i++)prick(x,(P[i][0]+P[i-1][0])/2,(P[i][1]+P[i-1][1])/2,r*.40,DOV)};
const kropp=()=>{const x=duk(300,236,6);
 for(const p of BORTRE){mjuk(x,p);x.fillStyle=MORK;x.fill()}
 x.save();mjuk(x,HAST);x.clip();x.fillStyle=ROD[1];x.fillRect(0,0,300,236);maladyta(x,riktare(RIKT));
 // tömmar och grimma: enkla vita drag
 for(const[p,w]of[[[[57,60],[62,80],[70,112]],3.6],[[[106,30],[107,54],[102,78],[87,106]],3.6],[[[45,97],[66,93],[84,86],[103,72]],3.4],[[[66,95],[90,92],[112,100],[132,99],[151,83]],3.8]])linje(x,p.flatMap((q,i)=>i<p.length-1?[0,.2,.4,.6,.8].map(t=>{const g=k=>p[Math.max(0,Math.min(p.length-1,k))],c=(u,v,w,z)=>.5*(2*v+(w-u)*t+(2*u-5*v+4*w-z)*t*t+(3*v-u-3*w+z)*t**3);return[0,1].map(n=>c(g(i-1)[n],q[n],g(i+1)[n],g(i+2)[n]))}):[q]),w,w*.85,VIT);
 // manen: blå och grön kant, vitt fält med röda lågor och ett gult band med prickar
 const M=[[113,31,1],[127,37],[138,50],[144,68],[153,84,1],[141,87],[126,82],[116,70],[112,52]];
 for(const[k,f]of[[1,BLA[0]],[.89,BLA[1]],[.80,GRON],[.69,VIT]]){mjuk(x,M.map(([a,b,c])=>[lerp(141,a,k),lerp(58,b,k),c]));x.fillStyle=f;x.fill()}
 for(const[a,b,g,l,w,bo,f]of[[121.5,48,1.22,24,4,-.26,'#b8321f'],[127,46.5,1.16,30,5.4,-.22,GUL],[133.5,51,1.14,26,4,-.18,'#b8321f']]){drag(x,a,b,g,l,w,bo,.3);x.fillStyle=f;x.fill()}
 for(const t of[.2,.4,.6,.8])prick(x,127+Math.cos(1.16)*30*t+Math.sin(1.16)*6.6*t*t,46.5+Math.sin(1.16)*30*t-Math.cos(1.16)*6.6*t*t,.85,'#3a100b');
 // bröstslingan och sadelgjorden
 slinga(x,[[82,133],[97,132.5],[112,129],[126.5,123.5],[140,116],[152,107]],8);
 slinga(x,[[186,133],[181,146],[175,159]],6.2);
 // sadeln: en halv blomma som hänger från ryggen
 const sx=199,sy=84,bage=(k,r,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(sx,sy,42*k,36*k,0,0,TAU);x.fill();for(let i=0;i<=5;i++){const g=Math.PI*i/5;prick(x,sx+Math.cos(g)*42*k,sy+Math.sin(g)*36*k,r,f)}};
 bage(.98,12.6,BLA[0]);bage(.95,10.4,BLA[1]);bage(.89,9.4,GRON);bage(.80,9,VIT);bage(.64,7,'#b8321f');bage(.58,6.4,VIT);
 for(let i=0;i<5;i++){const g=Math.PI*(i+1)/6+(i-2)*-.02;kblad(x,sx+Math.cos(g)*7,sy+Math.sin(g)*6,g,22,8.4,0)}
 prick(x,sx,sy,8.6,GUL);prick(x,sx,sy,4.6,'#b8321f');
 for(let i=0;i<5;i++){const g=Math.PI*(i+.5)/5;prick(x,sx+Math.cos(g)*40,sy+Math.sin(g)*34.5,3.1,DOV)}
 x.restore();
 // ögat: en liten mörk oval, inget mer. Vitöga och pupill såg obehagligt ut.
 x.fillStyle='#2a0f0a';x.beginPath();x.ellipse(78,68,4.7,2.3,.38,0,TAU);x.fill();
 return x};
/* ---------- marken: gräs och prästkragar som står still ---------- */
const ben=()=>{const x=duk(300,236,6);fr=31;
 const topp=[];for(let i=0;i<=26;i++)topp.push([62+i*7.4,i%2?203+G()*2.5:209+G()*1.5,1]);const P=[[60,219,1],...topp,[258,219,1]];
 for(const[a,h]of[[64,28],[160,33],[176,24],[254,31]])linje(x,[[a,216],[a+1.5,216-h*.5],[a,216-h]],5,4.4,'#5b8a44');
 mjuk(x,P);x.fillStyle='#3f6e3a';x.fill();x.save();mjuk(x,P);x.clip();
 for(let i=0;i<70;i++){const a=60+i*2.9+G(),h=8+R()*9;drag(x,a,220,-Math.PI/2+G()*.35,h,3.4,G()*.1,.8);x.fillStyle=bl('#2f5b33','#9db350',R());x.fill()}x.restore();
 for(const[a,h,r]of[[64,28,10],[160,33,10.5],[177,22,8.5],[254,31,10]])ros(x,a,216-h,r,[VIT,'#f1e8d0','#efbd3c'],11);return x};
/* ---------- kanten: kurbits på gult ---------- */
const PER=84,BOTTEN='#dca02a',KBLA=['#17466f','#4c86b0'];
// ett helt motiv per varv, luft i båda ändar: inget får sticka ut över varvets kant
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12),c=PER/2;x.fillStyle=BOTTEN;x.fillRect(0,0,PER,T);
 for(const s of[-1,1]){
  for(const[d,l,w,bo]of[[-.98,15,6.6,.42],[-.36,23,7.4,.34],[.36,23,7.4,-.34],[.98,15,6.6,-.42]])kblad(x,c+s*5,15+Math.sin(d)*3,s>0?d:Math.PI-d,l,w,s*bo,KBLA);
  linje(x,[[c+s*9,15],[c+s*20,15],[c+s*31,15]],1.3,1,KBLA[0]);
  for(const u of[-1,0,1]){drag(x,c+s*30,15,s>0?u*.8:Math.PI-u*.8,u?7:9,3.6,s*-u*.2,.4);x.fillStyle=u?'#b03222':'#f7efdc';x.fill()}
  for(const[a,b,r]of[[29,7.6,1],[33.5,8.6,.8],[29,22.4,1],[33.5,21.4,.8]])prick(x,c+s*a,b,r,'#fff6df')}
 ros(x,c,15,9.6,['#b03222','#f7efdc',KBLA[0]]);m.strokeStyle='#fff';m.lineWidth=.8;m.beginPath();m.arc(c,15,10,0,TAU);m.stroke();
 return[x,m]};
/* ---------- hörnen: kanelbulle ovanifrån ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2;fr=9;x.fillStyle=BOTTEN;x.fillRect(0,0,T,T);for(const y of[x,m]){y.translate(c,c);y.scale(.86,.86);y.translate(-c+.4,-c+.4)}
 m.strokeStyle='#fff';m.lineWidth=.9;m.beginPath();m.arc(c,c,11.6,0,TAU);m.stroke();
 x.beginPath();for(let i=0;i<=60;i++){const t=i/60*TAU,r=11.4+.35*Math.sin(t*3+1);x[i?'lineTo':'moveTo'](c+Math.cos(t)*r,c+Math.sin(t)*r)}x.fillStyle='#8a4f22';x.fill();
 const sp=t=>{const r=10.6-t/TAU*3.0;return[c+Math.cos(t+.6)*r,c+Math.sin(t+.6)*r]};
 for(let i=0;i<150;i++){const t=i/150*TAU*3.1,[a,b]=sp(t),l=Math.sin(t+.6)<0?1:0,g=t+.6+Math.PI/2;drag(x,a-Math.cos(g)*1.3,b-Math.sin(g)*1.3,g,2.6,2.5,0,.8);x.fillStyle=bl('#b9732f','#e6ac5c',Math.max(0,Math.min(1,.45-.45*Math.sin(t+.6)+G()*.2)));x.fill()}
 const L=[];for(let i=0;i<=90;i++){const t=i/90*TAU*3.0,r=9.1-t/TAU*3.0;L.push([c+Math.cos(t+.6)*r,c+Math.sin(t+.6)*r])}x.beginPath();L.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.lineWidth=.85;x.strokeStyle='#4f2610';x.stroke();
 for(let i=0;i<30;i++){const t=R()*TAU,r=Math.sqrt(R())*9.8;x.save();x.translate(c+Math.cos(t)*r,c+Math.sin(t)*r);x.rotate(R()*3);x.fillStyle='rgba(70,34,12,.55)';x.fillRect(-.5,-.3,1.25,1.2);x.fillStyle='#fffaf0';x.fillRect(-.6,-.6,1.15,1.05);x.restore()}
 return[x,m]};
// kropp = det som rör sig, ben = det som står still, kant = ett varv av mönstret, horn = hörnrutan, falt = fältets färg.
const LAND={kropp,ben,kant,horn,falt:'#0c3557',skylt:'#0c3557'};
