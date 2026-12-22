// Sverige: dalahäst med kurbits, blått fält, gul kant, kanelbullar i hörnen.
// Undvik tre kronor (riksvapnet) och samiska mönster.
// Hästens färg: 'rod' eller 'gul'. Båda visas för Joel, den som inte väljs tas bort.
const FARG=window.FARG||'rod';
/* ---------- hästen ---------- */
const HAST=[[110,10,1],[101,22],[96,32,1],[86,38],[66,54],[43,76],[37,86],[42,97],[56,99],[74,92],[89,95],[83,112],[79,132],[83,154],[84,180],[82,211,1],[113,211,1],[113,186],[118,163],[142,154],[176,153],[205,159],[211,180],[210,211,1],[241,211,1],[243,184],[250,152],[252,122],[246,100],[230,87],[196,84],[162,86],[143,78],[133,58],[125,40],[118,28]];
const BORTRE=[[[108,140],[109,206,1],[137,206,1],[142,140]],[[180,140],[183,206,1],[215,206,1],[216,140]]];
const RIKT=[[95,40,128,20,8],[60,72,140,18,8],[50,90,170,14,7],[84,72,120,20,8],[112,50,100,24,9],[125,80,100,26,9],[100,100,95,26,9],[92,140,88,28,9],[98,190,90,30,8],[150,100,8,30,9],[190,100,2,30,9],[230,105,35,26,9],[242,135,85,28,9],[226,190,90,30,8],[215,160,100,26,9],[160,140,4,30,9]];
const FALT={rod:{f:['#74190f','#b8321f','#dc5233'],b:'#5a1712',kont:'rgba(70,12,8,.16)',blad:['#1f5a8c','#7fb0cf'],gul:'#efbd3c'},gul:{f:['#8a5a10','#d99c1f','#f4c749'],b:'#7d520f',kont:'rgba(96,58,6,.28)',blad:['#1b4f80','#6fa3c6'],gul:'#b7331f'}}[FARG];
const VIT='#f7efdc';
const inne=(()=>{const x=duk(300,236,1);mjuk(x,HAST);return(a,b)=>x.isPointInPath(a,b)})();
// målad träyta: långa drag som följer formen, ljusare uppåt
const maladyta=(x,guide)=>{
 for(const p of fro([.34,.42],9000,guide,inne,[30,10,226,204])){const t=Math.max(0,Math.min(1,.82-(p.y-30)/210-(p.x>225?(p.x-225)/90:0)+G()*.09)),[m,n,l]=FALT.f,c=t<.5?bl(m,n,t*2):bl(n,l,t*2-1);
  drag(x,p.x-Math.cos(p.a)*p.l*.5,p.y-Math.sin(p.a)*p.l*.5,p.a+G()*.05,p.l*1.25,p.w*1.1,G()*.06,.7);x.fillStyle=c;x.fill();x.lineWidth=.5;x.strokeStyle=FALT.kont;x.stroke()}};
// ett kurbitsblad: runt i ytteränden och smalt in mot blomman. Mörkt drag, ljusare inuti, vit kant på ena sidan.
const kblad=(x,a,b,g,l,w,bo,[m,l2]=FALT.blad)=>{const c=Math.cos(g),s=Math.sin(g),P=(u,v)=>[a+c*u-s*(v+bo*u*u/l),b+s*u+c*(v+bo*u*u/l)],n=bo<0?1:-1,
  form=(k,sk,o)=>{x.beginPath();x.moveTo(...P(0,0));x.bezierCurveTo(...P(l*.35*k,-w*.16*sk+o*.3),...P(l*.55*k,-w*.62*sk+o),...P(l*.86*k,-w*.5*sk+o));x.bezierCurveTo(...P(l*1.04*k,-w*.36*sk+o),...P(l*1.04*k,w*.36*sk+o),...P(l*.86*k,w*.5*sk+o));x.bezierCurveTo(...P(l*.55*k,w*.62*sk+o),...P(l*.35*k,w*.16*sk+o*.3),...P(0,0))};
 form(1,1,0);x.fillStyle=m;x.fill();form(.93,.58,n*w*.14);x.fillStyle=l2;x.fill();form(.86,.22,n*w*.27);x.fillStyle=VIT;x.fill()};
// rosett: ytterblad, innerblad, mitt
const ros=(x,a,b,r,[y,i,m],n=8)=>{for(const[R0,f,w,v]of[[r,y,.95,0],[r*.70,i,.62,.5]])for(let j=0;j<n;j++){const g=(j+v)*TAU/n;drag(x,a+Math.cos(g)*r*.12,b+Math.sin(g)*r*.12,g,R0,r*w*5.6/n,0,.5);x.fillStyle=f;x.fill();x.lineWidth=r*.035;x.strokeStyle='rgba(20,20,30,.45)';x.stroke()}
 x.beginPath();x.arc(a,b,r*.24,0,TAU);x.fillStyle=m;x.fill();x.lineWidth=r*.05;x.stroke()};
const prick=(x,a,b,r,f=VIT)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=f;x.fill()};
const kropp=()=>{const x=duk(300,236,6);
 for(const p of BORTRE){mjuk(x,p);x.fillStyle=FALT.b;x.fill()}
 // bortre örat
 mjuk(x,[[124,16,1],[113,28],[113,40],[126,42],[127,28]]);x.fillStyle=FALT.b;x.fill();
 x.save();mjuk(x,HAST);x.clip();x.fillStyle=FALT.f[1];x.fillRect(0,0,300,236);maladyta(x,riktare(RIKT));
 // manen: målade slingor längs nacken
 for(let i=0;i<9;i++){const t=i/8,a=lerp(113,146,t**1.1),b=lerp(27,80,t);kblad(x,a+3,b-1,2.45-.25*t,lerp(17,25,t),6.4,.28,i%2?FALT.blad:[FALT.gul,'#fbe39b'])}
 // hovar
 for(const[a,b]of[[80,115],[208,243]]){x.fillStyle='#2a1712';x.fillRect(a,204,b-a,9);x.fillStyle=FALT.gul;x.fillRect(a,201.4,b-a,2.2)}
 // sadeln: rosett och kurbitsblad åt båda håll
 for(const s of[-1,1])for(const[d,l,w,bo]of[[-1.05,29,12,.34],[-.55,38,14,.26],[0,44,14,.02],[.55,38,14,-.26],[1.05,27,12,-.34]])kblad(x,180+s*9,116+Math.sin(d)*7,s>0?d:Math.PI-d,l*(s>0?1:.92),w,s*bo);
 ros(x,180,116,17,[VIT,FARG==='rod'?FALT.gul:'#cf4a32',FARG==='rod'?'#a62c20':'#f4c749']);
 for(const s of[-1,1])for(const[a,b,r]of[[58.5,0,1.7],[56.5,-7,1.4],[56.5,7,1.4]])prick(x,180+s*a*(s>0?1:.94),116+b,r);
 // benen: små slingor
 for(const[a,s]of[[98,1],[226,-1]]){for(const u of[-1,1])kblad(x,a,190,-Math.PI/2+u*.55,24,7,-u*.22);prick(x,a,193,2.6,FALT.gul);prick(x,a,163,1.5);prick(x,a,157.5,1.1)}
 // bröstrem och grimma
 const rem=(p,w)=>{mjuk(x,p,0);x.lineWidth=w;x.strokeStyle='#17365a';x.stroke();x.lineWidth=w*.62;x.strokeStyle=FALT.gul;x.stroke()};
 rem([[80,122],[98,121],[118,108],[134,88],[143,76]],6);for(let i=0;i<7;i++){const t=(i+.6)/7,q=t<.5?[lerp(82,112,t*2),lerp(123,114,t*2)]:[lerp(112,140,t*2-1),lerp(113,82,t*2-1)];ros(x,q[0],q[1]+(t<.5?4:3),4.2,[VIT,'#2e6da0',FALT.gul],6)}
 rem([[62,57],[67,75],[72,94]],4);rem([[93,29],[94,58],[88,96]],4);rem([[66,72],[80,69],[93,62]],4);ros(x,93.5,62,4.6,[VIT,'#2e6da0',FALT.gul],6);
 // mun, näsborre, öra
 linje(x,[[41,91],[48,90.5],[55,88]],1.8,1,'#4a100b');prick(x,46,82,1.7,'#4a100b');drag(x,109,38,-1.75,17,6,.05,.5);x.fillStyle='#4a100b';x.fill();
 x.restore();
 // ögat
 x.fillStyle=VIT;x.beginPath();x.ellipse(80,54,5,3.9,-.6,0,TAU);x.fill();prick(x,80,54.2,3.1,'#140b07');prick(x,79,53,.9);x.lineWidth=1.6;x.strokeStyle='#4a100b';x.beginPath();x.ellipse(80,54,5.8,4.7,-.6,Math.PI*.95,Math.PI*1.95);x.stroke();
 return x};
/* ---------- marken: gräs och prästkragar som står still ---------- */
const ben=()=>{const x=duk(300,236,6);fr=31;
 const topp=[];for(let i=0;i<=26;i++)topp.push([62+i*7.4,i%2?203+G()*2.5:209+G()*1.5,1]);const P=[[60,219,1],...topp,[258,219,1]];
 for(const[a,h]of[[64,28],[160,33],[176,24],[254,31]])linje(x,[[a,216],[a+1.5,216-h*.5],[a,216-h]],5,4.4,'#5b8a44');
 mjuk(x,P);x.fillStyle='#3f6e3a';x.fill();x.save();mjuk(x,P);x.clip();
 for(let i=0;i<70;i++){const a=60+i*2.9+G(),h=8+R()*9;drag(x,a,220,-Math.PI/2+G()*.35,h,3.4,G()*.1,.8);x.fillStyle=bl('#2f5b33','#9db350',R());x.fill()}x.restore();
 for(const[a,h,r]of[[64,28,10],[160,33,10.5],[177,22,8.5],[254,31,10]])ros(x,a,216-h,r,[VIT,'#f1e8d0','#efbd3c'],11);return x};
/* ---------- kanten: kurbits på gult ---------- */
const PER=84,GUL='#dca02a',BLA=['#17466f','#4c86b0'];
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12);fr=5;x.fillStyle=GUL;x.fillRect(0,0,PER,T);
 for(let q=-1;q<2;q++){const o=q*PER;
  for(const s of[-1,1]){const c=o+42;
   for(const[d,l,w,bo]of[[-.98,15,6.6,.42],[-.36,23,7.4,.34],[.36,23,7.4,-.34],[.98,15,6.6,-.42]])kblad(x,c+s*5,15+Math.sin(d)*3,s>0?d:Math.PI-d,l,w,s*bo,BLA);
   linje(x,[[c+s*9,15],[c+s*22,15],[c+s*35,15]],1.3,1,'#17466f');
   for(const u of[-1,1]){drag(x,c+s*31,15,s>0?u*.75:Math.PI-u*.75,8,3.4,s*-u*.2,.4);x.fillStyle='#b03222';x.fill()}
   for(const[a,b,r]of[[31,7.2,1],[34,9.4,.8],[31,22.8,1],[34,20.6,.8]])prick(x,c+s*a,b,r,'#fff6df')}
  ros(x,o+42,15,9.6,['#b03222','#f7efdc','#17466f']);ros(x,o,15,6,['#f7efdc','#4c86b0','#b03222'],7);
  for(const[a,r]of[[42,10],[0,6.4],[PER,6.4]]){m.strokeStyle='#fff';m.lineWidth=.8;m.beginPath();m.arc(o+a,15,r,0,TAU);m.stroke()}}
 return[x,m]};
/* ---------- hörnen: kanelbulle ovanifrån ---------- */
const horn=()=>{const x=duk(T,T,12),c=T/2;fr=9;x.fillStyle='#123f66';x.fillRect(0,0,T,T);
 x.beginPath();for(let i=0;i<=60;i++){const t=i/60*TAU,r=11.4+.35*Math.sin(t*3+1);x[i?'lineTo':'moveTo'](c+Math.cos(t)*r,c+Math.sin(t)*r)}x.fillStyle='#8a4f22';x.fill();
 const sp=t=>{const r=10.6-t/TAU*3.0;return[c+Math.cos(t+.6)*r,c+Math.sin(t+.6)*r]};
 for(let i=0;i<150;i++){const t=i/150*TAU*3.1,[a,b]=sp(t),l=Math.sin(t+.6)<0?1:0,g=t+.6+Math.PI/2;drag(x,a-Math.cos(g)*1.3,b-Math.sin(g)*1.3,g,2.6,2.5,0,.8);x.fillStyle=bl('#b9732f','#e6ac5c',Math.max(0,Math.min(1,.45-.45*Math.sin(t+.6)+G()*.2)));x.fill()}
 const L=[];for(let i=0;i<=90;i++){const t=i/90*TAU*3.0,r=9.1-t/TAU*3.0;L.push([c+Math.cos(t+.6)*r,c+Math.sin(t+.6)*r])}x.beginPath();L.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.lineWidth=.85;x.strokeStyle='#4f2610';x.stroke();
 for(let i=0;i<30;i++){const t=R()*TAU,r=Math.sqrt(R())*9.8;x.save();x.translate(c+Math.cos(t)*r,c+Math.sin(t)*r);x.rotate(R()*3);x.fillStyle='rgba(70,34,12,.55)';x.fillRect(-.5,-.3,1.25,1.2);x.fillStyle='#fffaf0';x.fillRect(-.6,-.6,1.15,1.05);x.restore()}
 return[x]};
// kropp = det som rör sig, ben = det som står still, kant = ett varv av mönstret, horn = hörnrutan, falt = fältets färg.
const LAND={kropp,ben,kant,horn,falt:'#0c3557',skylt:'#0c3557'};
