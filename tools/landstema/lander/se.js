// Sverige: dalahäst med kurbits, blått fält, blågul banderoll, kanelbullar i hörnen.
// Undvik tre kronor (riksvapnet) och samiska mönster.
/* ---------- hästen ---------- */
const HAST=[[94,28],[91,17],[93.5,4,1],[102,12],[107.5,24],[116,34,1],[127,40],[137,51],[142,68],[151,83],[172,86],[202,86],[229,90],[244,101],[251,122],[250,150],[246,180],[243,205],[239,211],[211,211],[207,205],[206,182],[203,160,1],[175,164],[146,164],[121,161,1],[119,182],[118,205],[114,211],[88,211],[84,205],[83,180],[80,156],[79,136],[83,118],[85,105],[74,109],[63,111],[51,109],[43,102],[39,92],[41,82],[49,73],[62,63],[76,53],[88,42],[94,35]];
const ORA2=[[104,30],[106,16],[114.5,7,1],[118.5,19],[119,36]];                     // örat längst bort
const BORTRE=[[[112,140],[113,206,1],[137,206,1],[141,140]],[[184,140],[186,206,1],[213,206,1],[216,140]]];
const RIKT=[[95,40,128,20,8],[60,72,140,18,8],[50,90,170,14,7],[84,72,120,20,8],[112,50,100,24,9],[125,80,100,26,9],[100,100,95,26,9],[92,140,88,28,9],[98,190,90,30,8],[150,100,8,30,9],[190,100,2,30,9],[230,105,35,26,9],[242,135,85,28,9],[226,190,90,30,8],[215,160,100,26,9],[160,140,4,30,9]];
const ROD=['#74190f','#b8321f','#dc5233'],MORK='#5a1712',KONT='rgba(70,12,8,.14)',BLA=['#1c568a','#6fa6ca'],GUL='#efbd3c',GRON='#3c7a4a',DOV='#7c1a14';
const inne=(()=>{const x=duk(300,236,1);mjuk(x,HAST);return(a,b)=>x.isPointInPath(a,b)})();
// en rad runda blommor på en slinga: blå vågkant, vitt, grön ring, gul mitt, röda prickar emellan
const slinga=(x,P,r)=>{const L=[[1.34,BLA[0]],[1.06,BLA[1]],[.86,VIT],[.56,GRON],[.34,GUL]];for(const[k,f]of L)for(const[a,b]of P)prick(x,a,b,r*k,f);
 for(let i=1;i<P.length;i++)prick(x,(P[i][0]+P[i-1][0])/2,(P[i][1]+P[i-1][1])/2,r*.40,DOV)};
const NED=15,SK=1.07;                                         // figuren står på ramens kant: marken slutar vid 234
const kropp=()=>{const x=duk(300,236,6);x.translate(0,NED);x.translate(162,211);x.scale(SK,SK);x.translate(-162,-211);
 for(const p of[...BORTRE,ORA2]){mjuk(x,p);x.fillStyle=MORK;x.fill()}
 x.save();mjuk(x,HAST);x.clip();x.fillStyle=ROD[1];x.fillRect(0,0,300,236);maladyta(x,{guide:riktare(RIKT),inne,box:[30,10,226,204],ton:(a,b)=>.90-(b-30)/200-(a>225?(a-225)/90:0),farger:ROD,kont:KONT});
 // tömmar och grimma: enkla vita drag
 for(const[p,w]of[[[[57,64],[63,84],[70,112]],3.6],[[[106,30],[107,54],[102,78],[87,106]],3.6],[[[41,97],[64,95],[84,87],[103,72]],3.4],[[[66,95],[90,92],[112,100],[132,99],[151,83]],3.8]])linje(x,kurva(p,5),w,w*.85,VIT);
 // manen: blå och grön kant, vitt fält med penseldrag i rött och blått, som på hästarna från Nusnäs
 const M=[[113,31,1],[127,37],[138,50],[144,68],[153,84,1],[141,87],[126,82],[116,70],[112,52]];
 for(const[k,f]of[[1,BLA[0]],[.89,BLA[1]],[.80,GRON],[.69,VIT]]){mjuk(x,M.map(([a,b,c])=>[lerp(141,a,k),lerp(58,b,k),c]));x.fillStyle=f;x.fill()}
 [[118.5,36.5,1.62,15],[124.5,41,1.80,17],[130.5,46.5,1.98,18.5],[135.8,53,2.16,18.5],[139.4,60.5,2.34,17],[142.6,68.5,2.52,14.5]].forEach(([a,b,g,l],i)=>{drag(x,a-Math.cos(g)*3,b-Math.sin(g)*3,g,l+3,4.5,.05,.9);x.fillStyle=i%2?BLA[0]:'#b8321f';x.fill()});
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
 x.fillStyle='#2a0f0a';x.beginPath();x.ellipse(79,67,4.9,2.5,.42,0,TAU);x.fill();
 return x};
/* ---------- marken: sommaräng som står still, utan mässingstråd ---------- */
const ben=()=>duk(300,236,6);
const bak=()=>{const x=duk(300,236,6);fr=31;const Y=235,F=['#234d2b','#8fb04c'];
 gras(x,40,284,Y,t=>30*Math.sin(Math.PI*(.12+.76*t))**.7,95,F);
 for(const[a,h,r,v]of[[50,40,9.5,-3],[152,46,10.5,2],[176,33,8,-2],[263,52,10.5,3],[283,30,8,2]]){linje(x,kurva([[a-v,Y],[a-v*.2,Y-h*.5],[a,Y-h]]),2.8,2.2,'#6f9a44');ros(x,a,Y-h,r,['#fffdf4','#f4eeda','#f2bf34'],11)}
 gras(x,44,280,Y,t=>15*Math.sin(Math.PI*(.12+.76*t))**.7,70,['#2f6132','#a9c25a']);return x};
const BOTTEN='#dca02a';
/* ---------- hörnen: kanelbulle ovanifrån ---------- */
const horn=()=>{const x=duk(T,T,12),m=duk(T,T,12),c=T/2;fr=9;for(const y of[x,m]){y.translate(c,c);y.scale(.8,.8);y.translate(-c+.4,-c+.4)}
// mörk kant, få och breda varv och stora korn pärlsocker: tunna spiraler syns inte i 30 pixlar
 prick(x,c,c,13.6,'#4a210c');prick(x,c,c,12.3,'#a55a22');
 const sp=t=>{const r=10.9-t/TAU*4.3;return[c+Math.cos(t+.6)*r,c+Math.sin(t+.6)*r]};
 for(let i=0;i<150;i++){const t=i/150*TAU*2.4,[a,b]=sp(t),g=t+.6+Math.PI/2;drag(x,a-Math.cos(g)*1.6,b-Math.sin(g)*1.6,g,3.4,3.7,0,.8);x.fillStyle=bl('#b9692a','#f2c078',Math.max(0,Math.min(1,.5-.45*Math.sin(t+.6)+G()*.18)));x.fill()}
 x.beginPath();for(let i=0;i<=90;i++){const t=i/90*TAU*2.3,r=8.8-t/TAU*4.3;if(r<0)break;x[i?'lineTo':'moveTo'](c+Math.cos(t+.6)*r,c+Math.sin(t+.6)*r)}x.lineWidth=1.5;x.strokeStyle='#4a210c';x.stroke();
 for(let i=0;i<15;i++){const t=i*2.4+G()*.3,r=Math.sqrt((i+.5)/15)*10.6;x.save();x.translate(c+Math.cos(t)*r,c+Math.sin(t)*r);x.rotate(R()*3);x.fillStyle='rgba(60,26,8,.7)';x.fillRect(-.9,-.6,2.3,2.1);x.fillStyle='#fffdf6';x.fillRect(-1.05,-1,2.1,1.9);x.restore()}
 return[x,m]};
// kropp = det som rör sig, ben = det som står still, kant = ett varv av mönstret, horn = hörnrutan, falt = fältets färg.
const LAND={kropp,bak,ben,horn,band:[['#1f5f9f',1],['#ffca2e',1],['#1f5f9f',1]],falt:'#0c3557',skylt:'#0c3557'};
