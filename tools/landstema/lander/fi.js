// Finland: timrad bastu i snö med ångan ur skorstenen, en vihta av björkris på väggen och en stäva. Vit och blå banderoll, snöflingor i hörnen.
// Undvik Mumin (varumärke), samiska mönster och riksvapnets lejon.
const TRA=['#5a2415','#a5502c','#d98a50'],SNO=['#a9c3dc','#e6eff5','#ffffff'],LOV=['#3c7430','#74ab42','#c3dd6c'],KONT='rgba(40,16,8,.16)',MORK='#2e120b';
const former=p=>{const x=duk(300,236,1);mjuk(x,p);return(a,b)=>x.isPointInPath(a,b)};
const yta=(x,P,guide,box,ton,farger,kont=KONT,tat=[.34,.42])=>{x.save();mjuk(x,P);x.clip();x.fillStyle=farger[1];x.fillRect(0,0,300,236);maladyta(x,{guide,inne:former(P),box,ton,farger,kont,tat});x.restore()};
const kontur=(x,P,w=1.4,f='rgba(38,16,10,.8)')=>{mjuk(x,P);x.lineWidth=w;x.strokeStyle=f;x.stroke()};
const ruta=(a,b,c,d)=>[[a,b,1],[c,b,1],[c,d,1],[a,d,1]];
/* ---------- ångan: runda målade bollar som växer uppåt ---------- */
const kropp=()=>{const x=duk(300,236,6);fr=9;puffar(x,[[284,24,9],[277,13,10.5],[262,13,9],[269,25,12],[255,32,10],[248,43,7.6],[245.5,53,5.4]],['#8fb0cd','#dbe7f0','#ffffff'],'rgba(52,84,118,.9)');return x};
/* ---------- granarna bakom bastun: nattmörka med snö på grenarna, utan mässingstråd så att de håller sig i bakgrunden ---------- */
const gran=(x,a,b,h,w)=>{const N=6;linje(x,[[a,b+2],[a,b-h*.1],[a,b-h*.2]],6,5,'#3a2a26');
 for(let r=N-1;r>=0;r--){const y1=b-h*.07-h*.93*(1-(r+1.15)/(N+.15)),y0=Math.max(b-h,y1-h*(.17+.055*r)),hw=w*.5*(.26+.74*(r+1)/N),n=2+Math.ceil(r*.8),K=[];
  // en våning: spetsig upptill, nedre kanten i mjuka hängande flikar
  for(let i=0;i<=n*2;i++){const u=i/n-1,in_=i%2;K.push([a+u*hw*(in_?.94:1),y1-(1-Math.abs(u))*h*-.022-(in_?h*.030:0)+Math.abs(u)*-h*.012,in_?0:1])}
  const P=[[a,y0,1],[a-hw*.42,lerp(y0,y1,.56)],...K,[a+hw*.42,lerp(y0,y1,.56)]];mjuk(x,P);x.fillStyle='#225463';x.fill();x.save();mjuk(x,P);x.clip();
  for(let i=0;i<26;i++){const u=R()*2-1,p=a+u*hw*.8,q=lerp(y0,y1,.25+R()*.7);drag(x,p,q,Math.PI/2-u*.75,h*.09,h*.022+1,0,.8);x.fillStyle=bl('#14384a','#4a8a90',Math.max(0,Math.min(1,.55-u*.45+G()*.2)));x.fill()}
  // snön ligger på våningens övre del
  const S=[[a,y0-2,1],[a-hw*1.02,y1-h*.012,1]];for(let i=0;i<=n+2;i++){const u=-1+2*i/(n+2);S.push([a+u*hw*.80,lerp(y0,y1,.62)+(i%2?h*.012:h*.052)-(1-Math.abs(u))*h*.035])}S.push([a+hw*1.02,y1-h*.012,1]);mjuk(x,S);x.fillStyle='#d5e3ee';x.fill();x.save();mjuk(x,S);x.clip();x.fillStyle='rgba(96,136,170,.55)';x.beginPath();x.moveTo(a+hw*.10,y0-4);x.lineTo(a+hw*1.4,y0-4);x.lineTo(a+hw*1.4,y1+6);x.lineTo(a+hw*.24,y1+6);x.closePath();x.fill();x.restore();x.restore()}};
const bak=()=>{const x=duk(300,236,6);fr=12;gran(x,277,232,112,42);gran(x,112,232,164,70);gran(x,66,232,112,50);return x};
/* ---------- vihtan: björkris som hänger med bladen nedåt på en träpinne. Bukettform som smalnar av nedtill och hänger fri från marken, annars läses den som en gran ---------- */
const vihta=(x,a,b)=>{fr=52;const topp=b+33,H=58,halv=t=>5+16*Math.sin(Math.PI*(.06+.80*t));
 // skuggan på väggen
 x.save();x.globalAlpha=.42;mjuk(x,[[a-2,b+8],[a+9,b+8],[a+12,topp],[a+27,topp+18],[a+30,topp+36],[a+18,topp+58],[a+8,topp+66],[a-10,topp+56],[a-14,topp+24]]);x.fillStyle='#1c0a06';x.fill();x.restore();
 // mörkt ris bakom bladen
 mjuk(x,[[a-4,topp-2],[a+4,topp-2],[a+15,topp+14],[a+18,topp+30],[a+11,topp+48],[a,topp+56],[a-11,topp+48],[a-18,topp+30],[a-15,topp+14]]);x.fillStyle='#1d4a22';x.fill();
 for(let i=-4;i<=4;i++)linje(x,kurva([[a+i*.9,topp-8],[a+i*2.4,topp+8],[a+i*4.2,topp+24]]),2,1.2,'#8a5a34');
 // björkblad: brett vid skaftet, spets, ljus och mörk halva
 const blad=(p,q,g,l,t)=>{const C=Math.cos(g),S=Math.sin(g),P=(u,v,k)=>[p+C*u-S*v,q+S*u+C*v,k],c=t<.5?bl(LOV[0],LOV[1],t*2):bl(LOV[1],LOV[2],t*2-1);
  mjuk(x,[P(0,0,1),P(l*.14,-l*.34),P(l*.42,-l*.40),P(l*.74,-l*.18),P(l*1.05,0,1),P(l*.74,l*.18),P(l*.42,l*.40),P(l*.14,l*.34)]);x.fillStyle=c;x.fill();x.save();x.clip();x.beginPath();x.moveTo(...P(-1,0));x.lineTo(...P(l*1.1,0));x.lineTo(...P(l*1.1,l));x.lineTo(...P(-1,l));x.fillStyle='rgba(10,44,20,.30)';x.fill();x.restore();
  mjuk(x,[P(0,0,1),P(l*.14,-l*.34),P(l*.42,-l*.40),P(l*.74,-l*.18),P(l*1.05,0,1),P(l*.74,l*.18),P(l*.42,l*.40),P(l*.14,l*.34)]);x.lineWidth=.9;x.strokeStyle='rgba(12,36,16,.85)';x.stroke();linje(x,[P(l*.04,0),P(l*.5,0),P(l*.92,0)].map(v=>v.slice(0,2)),1.1,.5,'rgba(232,244,180,.8)')};
 const L=[];for(let i=0;i<900&&L.length<40;i++){const t=.04+R()*.96,u=R()*2-1,p=a+u*halv(t),q=topp+t*(H-14);if(L.some(o=>Math.hypot(o[0]-p,(o[1]-q)*.9)<6.2))continue;L.push([p,q,u,t])}L.sort((m,n)=>n[1]-m[1]);
 for(const[p,q,u,t]of L)blad(p,q,Math.PI/2-u*(.95-.55*t)+G()*.30,13.5+R()*3,Math.max(0,Math.min(1,.70-u*.24-t*.10+G()*.18)));
 // skaftet: mörka kvistar, två band av snöre och en ögla över pinnen
 mjuk(x,[[a-5.8,b+9,1],[a+5.8,b+9,1],[a+5,topp+3],[a-5,topp+3]]);x.fillStyle='#3a2114';x.fill();for(const[u,f]of[[-3.8,'#6e432a'],[-1.3,'#a9744a'],[1.3,'#7f5033'],[3.8,'#b98458']])linje(x,[[a+u*1.15,b+8.5+Math.abs(u)*.3],[a+u,b+20],[a+u,topp+3]],2.7,2.5,f);
 linje(x,kurva([[a-3.6,b+14],[a-6,b+5],[a,b-2.4],[a+6,b+5],[a+3.6,b+14]]),1.8,1.8,'#f0ddb0');
 for(const q of[b+14,b+16.4,topp-2.6,topp-.2])linje(x,kurva([[a-6.4,q],[a,q+1.3],[a+6.4,q]]),2.7,2.7,'#f0ddb0');
 prick(x,a,b,3.6,MORK);prick(x,a-.2,b-.3,2.7,'#dfb27a')};
/* ---------- bastun, vihtan och stävan står still ---------- */
const ben=()=>{const x=duk(300,236,6);fr=23;
 const V=122,H=272,TAK=116,MARK=214,NOCK=[197,52];
 x.save();x.translate(207,214);x.scale(.86,.86);x.translate(-204,-214);
 // skorstenen
 yta(x,ruta(240,44,262,96),()=>[G()*.05,11,6],[238,42,26,56],(a,b)=>.80-(a-240)/40,['#4d4a4c','#8b8582','#c3bcb2']);kontur(x,ruta(240,44,262,96));yta(x,[[235,45],[237,40],[251,38.5],[265,40],[267,45],[265,49],[237,49]],()=>[0,12,4],[233,37,36,13],()=>.95,SNO,'rgba(70,110,150,.06)');
 // timmerväggen: en stock i taget
 x.save();mjuk(x,[[V,TAK,1],[NOCK[0],NOCK[1]+6,1],[H,TAK,1],[H,MARK,1],[V,MARK,1]]);x.clip();
 for(let i=0;i<13;i++){const b=MARK-13-i*13;yta(x,ruta(V-2,b,H+2,b+13),()=>[G()*.03,26,3.6],[V-4,b-1,H-V+8,15],(p,q)=>1.02-(q-b)/12.5,TRA);linje(x,[[V,b+13],[(V+H)/2,b+13.2],[H,b+13]],2.6,2.6,MORK)}
 // skugga under taket
 x.globalAlpha=.42;x.strokeStyle='#1c0a06';x.lineWidth=20;x.beginPath();x.moveTo(V-14,TAK+6);x.lineTo(NOCK[0],NOCK[1]+4);x.lineTo(H+14,TAK+6);x.stroke();x.globalAlpha=1;x.restore();
 // stockändar i knuten
 for(const s of[V-3,H+3])for(let i=0;i<8;i++){const b=MARK-6.5-i*13;prick(x,s,b,6.9,MORK);prick(x,s,b,5.9,'#c98650');x.strokeStyle='#7a3f20';x.lineWidth=.9;for(const r of[4,2]){x.beginPath();x.arc(s+.3,b,r,0,TAU);x.stroke()}}
 // dörren
 const D=ruta(142,136,184,214);yta(x,D,()=>[Math.PI/2+G()*.02,30,5],[140,134,46,82],(a,b)=>.86-(b-136)/190,['#123a66','#2560a0','#5f97cc']);for(const a of[152.5,163,173.5])linje(x,[[a,137],[a,175],[a,213]],1.5,1.5,'#0d2947');
 for(const b of[176,204])linje(x,[[142,b],[158,b],[172,b]],3.4,2.2,'#1d1a1c');kontur(x,D,2.6,'#ecd9b8');kontur(x,D,.8);prick(x,178,188,2.6,'#e0b252');
 // rutan i dörren lyser varmt
 const F=ruta(152,144,174,166);mjuk(x,F);x.fillStyle='#f2b13c';x.fill();x.save();mjuk(x,F);x.clip();for(let i=0;i<30;i++){const a=150+R()*26,b=142+R()*26,d=Math.hypot(a-163,b-157)/18;drag(x,a,b,G()*.3,10,4.6,0,.8);x.fillStyle=bl('#fff0b0','#e08a25',Math.min(1,d));x.fill()}x.restore();
 linje(x,[[163,144],[163,155],[163,166]],2.6,2.6,'#ecd9b8');linje(x,[[152,155],[163,155],[174,155]],2.6,2.6,'#ecd9b8');kontur(x,F,3,'#ecd9b8');kontur(x,ruta(150,142,176,168),.9);
 vihta(x,228,103);
 // taket: vindskivor och tjock snö med mjuk kant
 for(const s of[-1,1]){const P=(a,b)=>[NOCK[0]+s*a,b];const B=[[...P(0,54),1],[...P(94,119),1],[...P(90,127),1],[...P(0,66),1]];mjuk(x,B);x.fillStyle='#e9d5b2';x.fill();x.lineWidth=1.2;x.strokeStyle='rgba(38,16,10,.8)';x.stroke()}
 const S=[[197,33],[206,37],[232,57],[262,79],[288,98],[298,109],[296,118],[287,121],[277,115],[268,114],[258,103],[248,101],[238,90],[226,86],[214,74],[204,67],[197,62],[189,67],[178,75],[168,85],[156,88],[146,100],[136,101],[126,113],[117,113],[107,121],[98,118],[96,109],[106,98],[132,79],[162,57],[188,37]];
 yta(x,S,(a,b)=>[(a<197?-1:1)*.63+G()*.05,20,6.4],[94,30,206,94],(a,b)=>{const t=33+Math.abs(a-197)*.78;return 1.08-(b-t)/34-(a>197?.10:0)},SNO,'rgba(70,110,150,.05)');kontur(x,S,1.2,'rgba(60,95,135,.7)');
 // marken: snö
 const M=[[22,227],[32,218],[54,212],[86,213],[118,208],[150,211],[200,209],[250,211],[282,208],[295,217],[296,228],[278,234.5],[150,235],[40,234.5]];
 yta(x,M,()=>[G()*.06,24,5],[0,206,300,30],(a,b)=>1.05-(b-209)/40,SNO,'rgba(70,110,150,.05)');
 // det varma ljuset från dörrens fönster på snön
 x.save();mjuk(x,M);x.clip();const lj=x.createRadialGradient(163,213,2,163,217,44);lj.addColorStop(0,'rgba(255,186,84,.70)');lj.addColorStop(1,'rgba(255,186,84,0)');x.fillStyle=lj;x.fillRect(110,205,110,32);x.restore();
 x.restore();
 // stävan till vänster: laggar, två band och skopan
 x.save();x.translate(72,223);x.scale(1.3,1.3);x.translate(-229,-223);
 const SX=229,K=[[SX-18,187,1],[SX+18,187,1],[SX+14,221],[SX,223.5],[SX-14,221]];
 for(const[w,v,f]of[[5,4,MORK],[3.4,2.6,'#d9a566']])linje(x,kurva([[SX+6,190],[SX+18,179],[SX+31,172]]),w,v,f);
 yta(x,K,()=>[Math.PI/2+G()*.02,18,5],[SX-20,185,40,42],(a,b)=>.95-(a-SX+18)/62,['#7a4a22','#c68d50','#eec48a']);for(const a of[-9,0,9])linje(x,[[SX+a,189],[SX+a*.94,205],[SX+a*.86,221]],1.2,1.2,'#7a4a22');
 x.save();mjuk(x,K);x.clip();for(const b of[196.5,211])for(const[w,f]of[[4.4,'#2f3036'],[2.6,'#5b5d66']]){x.lineWidth=w;x.strokeStyle=f;x.beginPath();x.moveTo(SX-20,b);x.quadraticCurveTo(SX,b+5,SX+20,b);x.stroke()}x.restore();kontur(x,K);x.beginPath();x.ellipse(SX,187,18,4.2,0,0,TAU);x.fillStyle='#2b5f8f';x.fill();x.lineWidth=2.2;x.strokeStyle='#d9a566';x.stroke();x.lineWidth=.8;x.strokeStyle=MORK;x.beginPath();x.ellipse(SX,187,19.2,5.4,0,0,TAU);x.stroke();
 x.restore();
 // snö framför
 yta(x,[[40,226],[50,220.5],[66,219.5],[84,220],[100,221],[108,226],[92,231],[54,231]],()=>[G()*.06,20,5],[38,217,72,16],(a,b)=>1.05-(b-218)/40,SNO,'rgba(70,110,150,.05)');
 return x};
const BOTTEN='#1d5291';
/* ---------- hörnen: snöflinga med sex armar ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2;x.translate(c,c);x.scale(.93,.93);x.translate(-c,-c);
 for(let i=0;i<6;i++){const g=i*TAU/6+TAU/12,P=(r,v=0)=>[c+Math.cos(g)*r-Math.sin(g)*v,c+Math.sin(g)*r+Math.cos(g)*v];linje(x,[P(0),P(6),P(11.2)],1.7,1.3,'#ffffff');
  for(const[r,l]of[[4.4,2.6],[7.2,3.2]])for(const u of[-1,1])linje(x,[P(r),P(r+l*.4,u*l*.42),P(r+l*.8,u*l*.85)],1.3,.9,'#e4eff7');prick(x,...P(11.4),1.05,'#bcd8ec')}
 x.beginPath();for(let i=0;i<6;i++)x[i?'lineTo':'moveTo'](c+Math.cos(i*TAU/6)*2.7,c+Math.sin(i*TAU/6)*2.7);x.closePath();x.fillStyle='#a9cbe4';x.fill();prick(x,c,c,1,'#ffffff');return[x,m]};
const LAND={kropp,bak,ben,horn,band:[['#fffdf6',1],['#2f74bd',1],['#fffdf6',1]],falt:'#0f2338'};
