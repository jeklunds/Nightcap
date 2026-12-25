// Nightcap version 40: fungerar offline. Versionen och de två listorna skrivs hit av tools/register.js.
//
// Appens filer ligger i en cache per version (APP). Frågepaketen ligger i en egen cache som överlever nya versioner (se bibliotek.js).
// Varje fil har ett fingeravtryck. Därför går det att veta exakt vilka filer som är nya: resten tas från den gamla versionen, och det som
// redan har hämtats ligger kvar om hämtningen avbryts. Telefonen byter version först när allt är på plats, så gamla och nya filer blandas aldrig.
const VERSION='40';
const APP='nightcap-v40-c601dc28';
const PACKS='nightcap-paket';
// [fil, fingeravtryck, byte]
const FILES=[
["./","c925fc9c",1770],
["version.js","b09c8538",167],
["index.html","c925fc9c",1770],
["style.css","e7b00b57",72941],
["manifest.webmanifest","704ea3ee",582],
["i18n.js","f5eedccd",39192],
["packs/register.js","bc9452d2",18847],
["bibliotek.js","e76b210d",5904],
["engine.js","decf63e6",24676],
["stats.js","a6fe9f27",14287],
["katalog.js","dc676a65",2450],
["sfx.js","3987aa42",6527],
["krita.js","cc1ce164",7593],
["app.js","fc208948",126481],
["img/cat-art.webp","57665c8f",5814],
["img/cat-body.webp","685ed5c7",5740],
["img/cat-faith.webp","be130d8c",5962],
["img/cat-film.webp","c9044758",8254],
["img/cat-food.webp","d52cdc92",8098],
["img/cat-geo.webp","93a39120",8844],
["img/cat-hist.webp","f3575008",8262],
["img/cat-lang.webp","c248fb11",8194],
["img/cat-life.webp","7a7dd67f",5572],
["img/cat-misc.webp","eae1b499",7788],
["img/cat-music.webp","689e0718",7760],
["img/cat-nat.webp","72bc668d",8242],
["img/cat-oceanic.webp","5861de49",6014],
["img/cat-people.webp","392d33c3",6118],
["img/cat-sci.webp","8999cea7",8138],
["img/cat-sport.webp","ad5e1b57",8456],
["img/cat-tech.webp","c58abffe",8506],
["img/cat-trad.webp","1050a776",5968],
["img/cat-trophy.webp","7617139d",7956],
["img/fx-droppe.webp","c77742a6",898],
["img/fx-glimt.webp","0b021dd3",1564],
["img/fx-mossa.webp","6ddfd3de",6956],
["img/fx-mynt.webp","9af18e74",2062],
["img/fx-ring.webp","5134c15b",8704],
["img/fx-sejdel.webp","59a2ffe3",17930],
["img/fx-skum.webp","4290b0b6",9222],
["img/fx-spik.webp","93e4457b",730],
["img/fx-stjarna.webp","72493f16",2444],
["img/fx-streck.webp","62c68066",1464],
["img/fx-telefon.webp","873ea014",6616],
["img/fx-under.webp","e2c79bcb",3012],
["img/fx-underfel.webp","8baf3aac",3354],
["img/krita-bok.webp","9511d722",4208],
["img/krita-glob.webp","076e14ec",5224],
["img/krita-klocka.webp","64090a70",3210],
["img/krita-kugge.webp","634cca45",4758],
["img/krita-mane.webp","9725679e",3332],
["img/krita-penna.webp","86ef6179",3032],
["img/krita-stapel.webp","6fe1d2d6",4046],
["img/logo-nightcap.webp","516a8af0",81332],
["img/tex-brass.webp","32a9a19c",13192],
["img/tex-slate.webp","a08027d6",7106],
["img/tex-wood.webp","cc2d556a",45170],
["img/tit-hala.webp","f481958f",5942],
["img/tit-kvall.webp","7a124185",5836],
["img/tit-lager.webp","473da4c4",6012],
["img/tit-stam.webp","bbbd8278",5480],
["img/tit-svar.webp","e2ba5372",5804],
["img/tit-svit.webp","5a39e674",6008],
["img/tit-tag.webp","3ace31a2",5980],
["img/tit-traff.webp","3282b047",6140],
["img/tit-tvaa.webp","936bbcfb",6208],
["img/tit-valt.webp","323262f0",5786],
["img/typ-classic.webp","1830c6c3",16582],
["img/typ-clues.webp","58dd15b2",15594],
["img/typ-mixed.webp","9c795ab0",15910],
["img/typ-number.webp","8e6b7e2c",15134],
["img/typ-order.webp","4dd5ba66",14884],
["img/typ-p1.webp","e898c177",15694],
["img/typ-p2.webp","a7b453a2",16338],
["img/typ-p3.webp","e223559f",15972],
["fonts/alegreya-sans-400.woff2","123cd4a1",23708],
["fonts/alegreya-sans-400-ext.woff2","0b02ba71",21276],
["fonts/alegreya-sans-400i.woff2","385d736d",24380],
["fonts/alegreya-sans-400i-ext.woff2","fe502f59",21900],
["fonts/alegreya-sans-500.woff2","005c64e2",23928],
["fonts/alegreya-sans-500-ext.woff2","bdb8ca23",21500],
["fonts/alegreya-sans-700.woff2","403b0911",23976],
["fonts/alegreya-sans-700-ext.woff2","1d21b0dc",21868],
["fonts/young-serif.ttf","3d30572b",102084],
["icons/apple-touch-icon.png","826be7ea",58356],
["icons/icon-192.png","2bd470e6",65748],
["icons/icon-512.png","78b89fd5",446996],
["icons/icon-maskable.png","a8d76a60",376498]
];
// [fil, fingeravtryck, kB, grundspelet, på från början, plakettens bilder, kB]
const PAKET=[
["packs/bas/geo.json","0fa88393",99,1,1],
["packs/bas/hist.json","5b30c1ae",98,1,1],
["packs/bas/sci.json","5839cd05",91,1,1],
["packs/bas/nat.json","c5ea98c3",87,1,1],
["packs/bas/body.json","46b307b4",89,1,1],
["packs/bas/food.json","ba55abd3",93,1,1],
["packs/bas/film.json","903aed69",101,1,1],
["packs/bas/music.json","e42b40e7",100,1,1],
["packs/bas/art.json","aab90fc0",92,1,1],
["packs/bas/sport.json","f41b58e8",101,1,1],
["packs/bas/tech.json","74c54e6f",90,1,1],
["packs/bas/lang.json","e73741d6",83,1,1],
["packs/bas/faith.json","13b66472",88,1,1],
["packs/bas/misc.json","464272ea",86,1,1],
["packs/resa/oceanic.json","e31381e0",62,0,1],
["packs/land/au.json","955f7609",85,0,1,["img/land/au/ram.webp?h=cfc62289","img/land/au/falt.webp?h=cfc62289","img/land/au/ben.webp?h=cfc62289","img/land/au/kropp.webp?h=cfc62289"],105],
["packs/land/fi.json","777ada18",86,0,1,["img/land/fi/ram.webp?h=a6bb41d6","img/land/fi/falt.webp?h=a6bb41d6","img/land/fi/ben.webp?h=a6bb41d6","img/land/fi/kropp.webp?h=a6bb41d6"],93],
["packs/land/fr.json","f616e8c3",92,0,1,["img/land/fr/ram.webp?h=de0c68ef","img/land/fr/falt.webp?h=de0c68ef","img/land/fr/ben.webp?h=de0c68ef","img/land/fr/kropp.webp?h=de0c68ef"],125],
["packs/land/il.json","2b8878a8",85,0,1,["img/land/il/ram.webp?h=abec1d55","img/land/il/falt.webp?h=abec1d55","img/land/il/ben.webp?h=abec1d55","img/land/il/kropp.webp?h=abec1d55"],131],
["packs/land/it.json","166b739d",88,0,1,["img/land/it/ram.webp?h=f7ec57d1","img/land/it/falt.webp?h=f7ec57d1","img/land/it/ben.webp?h=f7ec57d1","img/land/it/kropp.webp?h=f7ec57d1"],93],
["packs/land/jp.json","36fad89e",87,0,1,["img/land/jp/ram.webp?h=8b06bb97","img/land/jp/falt.webp?h=8b06bb97","img/land/jp/ben.webp?h=8b06bb97","img/land/jp/kropp.webp?h=8b06bb97"],85],
["packs/land/nz.json","88a6895c",87,0,1,["img/land/nz/ram.webp?h=eccd9744","img/land/nz/falt.webp?h=eccd9744","img/land/nz/ben.webp?h=eccd9744","img/land/nz/kropp.webp?h=eccd9744"],137],
["packs/land/gb.json","418f0343",87,0,1,["img/land/gb/ram.webp?h=a8386125","img/land/gb/falt.webp?h=a8386125","img/land/gb/ben.webp?h=a8386125","img/land/gb/kropp.webp?h=a8386125"],90],
["packs/land/se.json","2a1315ac",90,0,1,["img/land/se/ram.webp?h=860c47ed","img/land/se/falt.webp?h=860c47ed","img/land/se/ben.webp?h=860c47ed","img/land/se/kropp.webp?h=860c47ed"],109],
["packs/land/de.json","0834e406",94,0,1,["img/land/de/ram.webp?h=916494ee","img/land/de/falt.webp?h=916494ee","img/land/de/ben.webp?h=916494ee","img/land/de/kropp.webp?h=916494ee"],94],
["packs/land/us.json","74ea3009",90,0,1,["img/land/us/ram.webp?h=a2957c8d","img/land/us/falt.webp?h=a2957c8d","img/land/us/ben.webp?h=a2957c8d","img/land/us/kropp.webp?h=a2957c8d"],91]
];

// ---------- Hämtning ----------
const hela=u=>new URL(u,location.href).href,vag=u=>new URL(u,location.href).pathname;
const avtryck=async data=>[...new Uint8Array(await crypto.subtle.digest('SHA-1',data))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,8);
const stammer=async(r,h)=>await avtryck(await r.clone().arrayBuffer())===h;
const sov=ms=>new Promise(ok=>setTimeout(ok,ms));
const full=e=>!!e&&e.name==='QuotaExceededError';          // telefonen har inte plats för mer

// Läser en hel fil från nätet. Kommer inget på 15 sekunder är nätet borta, även om telefonen inte har märkt det.
async function las(u,cache){
  const stopp=new AbortController(),bitar=[];let vakt,n=0;
  const lever=()=>{clearTimeout(vakt);vakt=setTimeout(()=>stopp.abort(),15e3)};
  lever();
  try{
    const r=await fetch(new Request(u,{cache,signal:stopp.signal}));
    if(!r.ok)throw new Error(r.status+' '+u);
    for(const l=r.body.getReader();;lever()){const{done,value}=await l.read();if(done)break;bitar.push(value);n+=value.length}
    // Bitarna sätts ihop för hand. En Blob vore kortare, men den går inte att läsa i sw.js i Safari.
    const hel=new Uint8Array(n);n=0;
    for(const b of bitar){hel.set(b,n);n+=b.length}
    return[hel,r.headers.get('content-type')||''];
  }finally{clearTimeout(vakt)}
}
// Hämtar en fil och sparar den, men bara om den har rätt fingeravtryck (h): strax efter ett släpp kan servern lämna ut den gamla filen.
async function hamta(c,u,h){
  for(let n=0;;n++){
    try{
      const[hel,typ]=await las(u,n?'reload':'default');
      if(h&&await avtryck(hel)!==h)throw new Error('fel innehåll: '+u);
      return await c.put(u,new Response(hel,{headers:{'content-type':typ}}));
    }catch(e){if(n>2||full(e))throw e}
    await sov(n*1000);
  }
}

// Berättar för startsidan hur långt hämtningen har kommit, eller att den inte får plats
async function beratta(p,full){
  for(const k of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))k.postMessage({nc:'hamtar',v:VERSION,p,full});
}

async function installera(){
  const app=await caches.open(APP),paket=await caches.open(PACKS),gamla=[],ko=[];
  for(const k of await caches.keys())if(k!==APP&&k.startsWith('nightcap-v'))gamla.push(await caches.open(k));
  let allt=0,klart=0,fel=0,sist;
  const behovs=(b,finns,f)=>{allt+=b;if(finns)klart+=b;else ko.push([b,f])};

  // Appens filer: är filen likadan i den gamla versionen kopieras den, annars hämtas den
  await Promise.all(FILES.map(async([f,h,b])=>{
    const har=await app.match(f);
    for(const g of gamla){
      const r=await g.match(f);
      if(r&&await stammer(r,h)){if(!har)await app.put(f,r);return}
    }
    behovs(b,har,()=>hamta(app,f,h));
  }));

  // Frågorna: allt som redan finns på telefonen, och första gången grundspelet och de länder som är på från början.
  // Den gamla filen får ligga kvar tills versionen byts, för appen som är igång använder den.
  const sparat=(await paket.keys()).map(r=>r.url),har=new Set(sparat),antal={};
  for(const u of sparat)antal[vag(u)]=(antal[vag(u)]||0)+1;
  for(const[f,h,kb,bas,std,bilder,bkb]of PAKET){
    if(!(bas||antal[vag(f)]||(std&&!self.registration.active)))continue;
    const u=f+'?h='+h,finns=har.has(hela(u));
    if(!finns||antal[vag(f)]>1)behovs(kb*1024,finns,()=>hamta(paket,u,h));
    // Saknas bilderna går det att spela ändå, och appen försöker igen
    const nya=(bilder||[]).filter(b=>!har.has(hela(b)));
    if(nya.length)behovs(bkb*1024,false,()=>Promise.all(nya.map(b=>hamta(paket,b))).catch(()=>{}));
  }

  const procent=()=>allt?Math.floor(100*klart/allt):100;
  if(ko.length)beratta(procent());
  // Fyra filer i taget. Går en fil inte att hämta tas de andra ändå, så att så mycket som möjligt är klart till nästa försök. Efter fyra fel är nätet borta, och är telefonen full är det ingen idé att fortsätta.
  await Promise.all([1,2,3,4].map(async()=>{
    while(ko.length&&fel<4){
      const[b,f]=ko.shift();
      try{await f();klart+=b;beratta(procent())}catch(e){fel+=full(e)?4:1;if(!full(sist))sist=e}
    }
  }));
  if(fel)throw sist;
}
self.addEventListener('install',e=>e.waitUntil(installera().then(()=>self.skipWaiting(),async e=>{if(full(e))await beratta(0,true);throw e})));

// ---------- Byte ----------
async function stada(){
  for(const k of await caches.keys())if(k!==APP&&k.startsWith('nightcap-v'))await caches.delete(k);
  const c=await caches.open(PACKS),keys=await c.keys(),har=new Set(keys.map(r=>r.url));
  for(const[f,h,,,,bilder]of PAKET){
    const ny=[f+'?h='+h].concat(bilder||[]).map(hela);
    for(const r of keys)for(const u of ny)if(har.has(u)&&vag(r.url)===vag(u)&&r.url!==u)await c.delete(r);
  }
}
self.addEventListener('activate',e=>e.waitUntil(stada().then(()=>self.clients.claim())));

// ---------- Start ----------
// Appen startar direkt från telefonen och väntar aldrig på nätet. Samtidigt frågar vi om det finns en ny version.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const page=e.request.mode==='navigate',p=vag(e.request.url);
  if(/\/packs\/.+\.json$/.test(p))return; // frågepaketen sköter bibliotek.js
  if(page)e.waitUntil(self.registration.update().catch(()=>{}));
  e.respondWith((async()=>{
    // Landens plakettbilder har fingeravtryck i adressen och ligger bredvid frågorna
    if(/\/img\/land\//.test(p)){const c=await caches.open(PACKS);return(await c.match(e.request))||fetch(e.request).catch(async()=>(await c.match(e.request,{ignoreSearch:true}))||Response.error())}
    const c=await caches.open(APP),own=(await c.match(e.request,{ignoreSearch:true}))||(page&&await c.match('index.html'));
    if(own)return own;
    // Filen saknas på telefonen. Hör den till versionen sparas den igen.
    const r=await fetch(e.request),x=FILES.find(f=>hela(f[0])===e.request.url.split('?')[0]);
    if(r.ok&&x&&await stammer(r,x[1]))await c.put(x[0],r.clone()).catch(()=>{});
    return r;
  })());
});
