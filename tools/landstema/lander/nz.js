// Nya Zeeland: kiwi, vit ormbunke på svart, pohutukawa i hörnen.
// Ormbunken är en krans av blad. Rita aldrig ett ensamt stående blad, det liknar skyddade idrottsmärken.
/* ---------- kiwin ---------- */
const S=1.6,OX=156,OY=112,k=p=>p.map(q=>[OX+q[0]*S,OY+q[1]*S,q[2]]),K1=(a,b)=>[OX+a*S,OY+b*S];
const KROPP=[[72,8],[72,-16],[62,-38],[44,-54],[22,-61],[0,-58],[-18,-48],[-31,-37],[-45,-36],[-57,-31],[-65,-21],[-67,-10],[-61,-1],[-51,4],[-40,12],[-27,25],[-8,34],[16,38],[40,39],[58,33],[69,22]];
const NOS=[[-58,-20,1],[-68,-15],[-76,-3],[-84,14],[-90,31],[-92,39,1],[-88.5,37],[-80,20],[-70,5],[-57,-5,1]];
const RIKT=[[-66,-14,-14,6,4],[-58,-26,-8,7,4.4],[-46,-33,8,9,5],[-55,-8,20,7,4.2],[-52,2,38,8,4.6],[-42,-14,24,11,5.6],[-32,-34,14,13,6],[-38,8,46,12,6],[-26,-10,28,16,7],[-18,-44,-10,17,7],[2,-54,2,20,8],[22,-58,16,22,8.4],[44,-50,36,22,8.4],[62,-34,58,22,8.4],[70,-12,80,21,8],[70,10,100,19,7.6],[-22,20,50,15,7],[-4,-20,22,21,8],[20,-28,30,23,8.6],[46,-22,52,23,8.6],[4,8,44,20,8],[30,4,52,22,8.4],[54,8,74,22,8.2],[-6,28,54,16,7],[18,32,64,17,7.4],[44,33,80,18,7.6],[62,24,98,18,7.4]];
const guide=riktare(RIKT);
const inne=(()=>{const x=duk(300,236,1);mjuk(x,k(KROPP));return(a,b)=>x.isPointInPath(...K1(a,b))})();
// ljuset i teckningen: uppifrån vänster. 0 = skugga, 1 = ljus
const ton=(x,y)=>{const u=(x-8)/66,v=(y+10)/50,h=x<-34?.12:0;return Math.max(0,Math.min(1,.50-.30*u*.55-.52*v+h))};
const ben=x=>{
 const F={f:['#a8794d','#7c5535'],m:'#3a2415',l:'#d9ab74',klo:'#efe0c2'};
 [[48,34,46,56,42,68,1],[14,38,-10,58,-17,69,0]].forEach(([a,b,c,d,e,f,bak])=>{
  const[p,q,r]=[K1(a,b),K1(c,d),K1(e,f)];x.lineWidth=11;x.strokeStyle=F.f[bak];x.beginPath();x.moveTo(...p);x.quadraticCurveTo(...K1((a+c)/2+2,(b+d)/2+1),...q);x.stroke();x.lineWidth=9.5;x.beginPath();x.moveTo(...q);x.lineTo(...r);x.stroke();
  for(const[an,l]of[[8,10],[196,19],[178,26],[160,20]]){const t=an*Math.PI/180,z=[r[0]+Math.cos(t)*l*S,r[1]+Math.sin(t)*l*S*.42+2];drag(x,r[0]-Math.cos(t)*3,r[1]+1,Math.atan2(z[1]-r[1],z[0]-r[0]),Math.hypot(z[0]-r[0],z[1]-r[1])+3,8.6,0,.9);x.fillStyle=F.f[bak];x.fill();x.lineWidth=1.1;x.strokeStyle=F.m;x.stroke();
   drag(x,z[0]-Math.cos(t)*3,z[1]-.3,t+(Math.cos(t)<0?-.25:.25),8,3.4,0,.8);x.fillStyle=F.klo;x.fill();x.lineWidth=.9;x.stroke()}
  // fjäll som tvärstreck
  x.strokeStyle=F.m;x.lineWidth=1.5;for(let i=0;i<9;i++){const t=.30+i*.085,u=t<.72?t/.72:0,P=t<.72?[lerp(p[0],q[0],u),lerp(p[1],q[1],u)]:[lerp(q[0],r[0],(t-.72)/.28),lerp(q[1],r[1],(t-.72)/.28)],A=t<.72?Math.atan2(q[1]-p[1],q[0]-p[0]):Math.atan2(r[1]-q[1],r[0]-q[0]),n=[-Math.sin(A)*4.6,Math.cos(A)*4.6];x.beginPath();x.moveTo(P[0]+n[0],P[1]+n[1]);x.quadraticCurveTo(P[0]+Math.cos(A)*2.6,P[1]+Math.sin(A)*2.6,P[0]-n[0],P[1]-n[1]);x.stroke()}
  x.strokeStyle=F.l;x.lineWidth=1.7;x.beginPath();x.moveTo(p[0]-3,p[1]+6);x.lineTo(q[0]-3,q[1]-2);x.stroke()
 })};
const huvud=x=>{
 const n=k(NOS);mjuk(x,n);x.fillStyle='#ecd3ac';x.fill();x.save();mjuk(x,n);x.clip();
 mjuk(x,k([[-57,-10,1],[-70,-3],[-79,12],[-87,28],[-92,41,1],[-84,34],[-72,12],[-55,2,1]]));x.fillStyle='#c08d63';x.fill();linje(x,k([[-60,-17],[-70,-9],[-79,7],[-86,22]]),3.4,1.6,'#fff3d8');
 x.restore();linje(x,k([[-58,-11],[-69,-4],[-78,11],[-85.5,27],[-90,37]]),1.7,1.2,'#5a3522');mjuk(x,n);x.lineWidth=1.3;x.strokeStyle='#4a2a19';x.stroke();
 x.fillStyle='#4a2a19';x.beginPath();x.ellipse(...K1(-88.6,33.4),1.7,1,1.2,0,TAU);x.fill()};
const oga=x=>{const[a,b]=K1(-54,-19);x.fillStyle='#e9b765';x.beginPath();x.ellipse(a,b,6.6,6.2,0,0,TAU);x.fill();x.fillStyle='#140b07';x.beginPath();x.arc(a,b,5,0,TAU);x.fill();x.fillStyle='#fff8e6';x.beginPath();x.arc(a-1.7,b-1.8,1.6,0,TAU);x.fill();
 x.lineWidth=1.8;x.strokeStyle='#2c170d';x.beginPath();x.arc(a,b,7.4,Math.PI*1.02,Math.PI*1.86);x.stroke()};
const harstran=(x,f)=>{fr=5;for(let i=0;i<9;i++){const[a,b]=K1(-62+G()*2.5,-13+G()*6),t=(150+i*9+G()*4)*Math.PI/180,l=15+R()*13;linje(x,[[a,b],[a+Math.cos(t)*l*.5,b+Math.sin(t)*l*.5-1.5],[a+Math.cos(t)*l,b+Math.sin(t)*l+2]],1.2,.7,f)}};
const kropp=()=>{
 const x=duk(300,236,6);mjuk(x,k(KROPP));x.fillStyle='#4a2b1a';x.fill();
  // målade fjädrar i tre lager: mörka, mellan, ljusa
  const P=fro([.36,.50],12000,guide,inne,[-70,-64,146,106]);for(const p of P){const t=Math.max(0,Math.min(1,ton(p.x,p.y)+G()*.13)),[a,b]=K1(p.x,p.y),l=p.l*S*1.30,w=p.w*S*.66,g=p.a+G()*.10,bo=G()*.10,c=t<.45?bl('#33190f','#77452a',t/.45):bl('#77452a','#bf8449',(t-.45)/.55);
   drag(x,a-Math.cos(g)*l*.3,b-Math.sin(g)*l*.3,g,l,w,bo);x.fillStyle=c;x.fill();x.lineWidth=.8;x.strokeStyle='rgba(38,19,10,.55)';x.stroke();
   drag(x,a-Math.cos(g)*l*.22-Math.sin(g)*-w*.12,b-Math.sin(g)*l*.22-w*.12,g,l*.66,w*.30,bo);x.fillStyle=bl('#99602f','#e3b06c',Math.min(1,t*1.15));x.globalAlpha=.35+.55*t;x.fill();x.globalAlpha=1}
  huvud(x);
  // kort fjäderkrage över näbbfästet
  fr=21;for(let i=0;i<13;i++){const[a,b]=K1(-55.5+G()*.8-2.4*Math.sin(i/12*Math.PI),-23+i*1.65);drag(x,a+3,b,(158+i*3+G()*7)*Math.PI/180,10+R()*4,4.6,0);x.fillStyle=bl('#8f5e36','#d9a566',R());x.fill();x.lineWidth=.7;x.strokeStyle='rgba(38,19,10,.7)';x.stroke()}
  oga(x);harstran(x,'#e6c48c');return x};
/* ---------- ormbunksblad ---------- */
const blad=(x,x0,y0,L,H,typ)=>{const n=15,sp=t=>[x0+L*t,y0-H*(.40-.98*t+.38*t*t)],an=t=>{const a=sp(t),b=sp(t+.01);return Math.atan2(b[1]-a[1],b[0]-a[0])};
 for(let i=n;i>=0;i--){const t=.03+.93*i/n,l=H*.60*Math.sin(Math.PI*Math.min(1,.22+.76*t))**.8*(1-.15*t)+.8;for(const u of i==n?[0]:[-1,1]){const[a,b]=sp(t),g=an(t)+u*(1.12-.42*t),w=L/n*1.02*(1-.35*t);
  if(typ==='vit'){drag(x,a,b,g,l,w,-u*.10,.5);x.fillStyle=u<0?'#f6f1e2':'#d3d2c6';x.fill();x.lineWidth=.22;x.strokeStyle='#4b4d49';x.stroke();drag(x,a,b,g,l*.8,w*.28,-u*.10,.5);x.fillStyle=u<0?'#c9cbc0':'#9fa59e';x.fill()}
  if(typ==='mork'){drag(x,a,b,g,l,w,-u*.10,.5);x.fillStyle=u<0?'#3d4644':'#242b2a';x.fill();x.lineWidth=.22;x.strokeStyle='#090b0b';x.stroke();drag(x,a,b,g,l*.8,w*.22,-u*.10,.5);x.fillStyle='#66716c';x.globalAlpha=.7;x.fill();x.globalAlpha=1}}}
 return[0,.12,.25,.38,.5,.62,.75,.88,1].map(sp)};
const PER=84;                                           // ett varv i kanten: ett vitt och ett svart blad
// ormbunksblad: brett vid foten och smalt mot spetsen, med tydliga mellanrum mellan flikarna. Utan mellanrummen läses det som en fjäder.
const ormbunke=(x,m,a,b,l,w,bo,[f,h,mork,kl=.22])=>{const P=t=>[a+l*t,b+bo*Math.sin(Math.PI*t)],n=8;
 for(const u of[-1,1])for(let i=n-1;i>=0;i--){const t=.07+i*.112+(u>0?.03:0),[p,q]=P(t),k=w*(i?1-t*.86:.80),g=u*(1.18-t*.42);
  drag(x,p,q,g,k,4,u*-.10,.75);x.fillStyle=f;x.fill();x.lineWidth=kl;x.strokeStyle=mork;x.stroke();linje(x,[0,.4,.8].map(s=>[p+Math.cos(g)*k*s,q+Math.sin(g)*k*s]),.6,.35,h)}
 drag(x,...P(.90),-bo*.03,l*.10,3,0,.8);x.fillStyle=f;x.fill();x.lineWidth=kl;x.strokeStyle=mork;x.stroke();
 const S=[0,.2,.4,.6,.8,.97].map(P);linje(x,kurva(S),1.5,.8,h);m.strokeStyle='#fff';m.lineWidth=.62;m.beginPath();S.forEach((p,i)=>m[i?'lineTo':'moveTo'](...p));m.stroke()};
const kant=()=>{const x=duk(PER,T,12),m=duk(PER,T,12);x.fillStyle='#0b0d0e';x.fillRect(0,0,PER,T);
 // det svarta bladet har ljus kontur, annars försvinner det mot botten
 // båda bladen är hela inom varvet, så att inget klipps av i hörnen
 ormbunke(x,m,2.5,15.4,40,14.4,-.9,['#eef1ea','#9fb0a6','#2a3330']);ormbunke(x,m,44,14.6,37.5,13.6,.9,['#121516','#121516','#eef1ea',.74]);
 return[x,m]};
// hörnen: pohutukawa, det röda julträdets blomma, som en krans av ståndare
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2;fr=3;x.fillStyle='#0b0d0e';x.fillRect(0,0,T,T);x.translate(c,c);x.scale(.84,.84);x.translate(-c+.3,-c+.3);
 for(const[n,r0,r1,f]of[[30,10.5,13,'#7d1019'],[30,8,11.6,'#c4202c'],[18,5,8.4,'#ef5a4e']])for(let i=0;i<n;i++){const t=(i+G()*.22)*TAU/n+(r1===8.4?.1:0),r=r0+R()*(r1-r0),b=t+G()*.10,p=[c+r*Math.cos(b),c+r*Math.sin(b)];linje(x,[[c+1.4*Math.cos(t),c+1.4*Math.sin(t)],[c+r*.5*Math.cos((t+b)/2),c+r*.5*Math.sin((t+b)/2)],p],.85,.7,f);x.fillStyle='#f3c659';x.beginPath();x.arc(p[0],p[1],0.62,0,TAU);x.fill()}
 x.fillStyle='#5d7a35';x.beginPath();x.arc(c,c,2,0,TAU);x.fill();x.fillStyle='#b9cf6e';x.beginPath();x.arc(c-.3,c-.4,1,0,TAU);x.fill();return[x,m]};
// kropp = det som rör sig, ben = det som står still, kant = ett varv av mönstret, horn = hörnrutan.
const LAND={kropp,ben:()=>{const x=duk(300,236,6);ben(x);return x},kant,horn};
