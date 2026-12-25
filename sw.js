// Nightcap version 31: fungerar offline. Numret skrivs hit av tools/register.js, för alla webbläsare märker en ändrad sw.js, men äldre iPhones märker inte en ändrad version.js.
// Appens filer ligger i en cache per version. Frågepaketen ligger i en egen cache som överlever nya versioner (se bibliotek.js).
importScripts('version.js', 'packs/register.js');
const VERSION='nightcap-v'+self.NC_VERSION+'-'+self.NC_REGISTER.h;
const PACKS='nightcap-paket';
const FILES=[
 "./",
 "version.js",
 "index.html",
 "style.css",
 "manifest.webmanifest",
 "i18n.js",
 "packs/register.js",
 "bibliotek.js",
 "engine.js",
 "stats.js",
 "katalog.js",
 "sfx.js",
 "app.js",
 "img/cat-art.webp",
 "img/cat-body.webp",
 "img/cat-faith.webp",
 "img/cat-film.webp",
 "img/cat-food.webp",
 "img/cat-geo.webp",
 "img/cat-hist.webp",
 "img/cat-lang.webp",
 "img/cat-life.webp",
 "img/cat-misc.webp",
 "img/cat-music.webp",
 "img/cat-nat.webp",
 "img/cat-oceanic.webp",
 "img/cat-people.webp",
 "img/cat-sci.webp",
 "img/cat-sport.webp",
 "img/cat-tech.webp",
 "img/cat-trad.webp",
 "img/cat-trophy.webp",
 "img/fx-droppe.webp",
 "img/fx-glimt.webp",
 "img/fx-mossa.webp",
 "img/fx-mynt.webp",
 "img/fx-ring.webp",
 "img/fx-sejdel.webp",
 "img/fx-skum.webp",
 "img/fx-spik.webp",
 "img/fx-stjarna.webp",
 "img/fx-streck.webp",
 "img/fx-telefon.webp",
 "img/fx-under.webp",
 "img/fx-underfel.webp",
 "img/logo-nightcap.webp",
 "img/rum-filt.webp",
 "img/rum-glas.webp",
 "img/rum-klocka.webp",
 "img/rum-kula.webp",
 "img/rum-kulor.webp",
 "img/rum-lampa-bar.webp",
 "img/rum-lampa-biljard.webp",
 "img/rum-list-bar.webp",
 "img/rum-list-biljard.webp",
 "img/rum-pil.webp",
 "img/rum-skinn.webp",
 "img/rum-tavla.webp",
 "img/tex-brass.webp",
 "img/tex-slate.webp",
 "img/tex-wood.webp",
 "img/tit-hala.webp",
 "img/tit-kvall.webp",
 "img/tit-lager.webp",
 "img/tit-stam.webp",
 "img/tit-svar.webp",
 "img/tit-svit.webp",
 "img/tit-tag.webp",
 "img/tit-traff.webp",
 "img/tit-tvaa.webp",
 "img/tit-valt.webp",
 "img/typ-classic.webp",
 "img/typ-clues.webp",
 "img/typ-mixed.webp",
 "img/typ-number.webp",
 "img/typ-order.webp",
 "img/typ-p1.webp",
 "img/typ-p2.webp",
 "img/typ-p3.webp",
 "fonts/alegreya-sans-400.woff2",
 "fonts/alegreya-sans-400-ext.woff2",
 "fonts/alegreya-sans-400i.woff2",
 "fonts/alegreya-sans-400i-ext.woff2",
 "fonts/alegreya-sans-500.woff2",
 "fonts/alegreya-sans-500-ext.woff2",
 "fonts/alegreya-sans-700.woff2",
 "fonts/alegreya-sans-700-ext.woff2",
 "fonts/young-serif.ttf",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable.png"
];
// Paket att spara direkt: allt som redan finns på telefonen, och vid första installationen grundspelet och de länder som är på från början
async function savePacks(){
  const c=await caches.open(PACKS),path=u=>new URL(u,location.href).pathname;
  const have=new Set((await c.keys()).map(r=>path(r.url))),first=!have.size;
  for(const p of self.NC_REGISTER.packs){
    if(!(p.kind==='bas'||have.has(path(p.file))||(first&&p.std)))continue;
    await saveArt(c,p).catch(()=>{}); // saknas bilderna går det att spela ändå, och appen försöker igen
    const u=p.file+'?h='+p.h;
    if(await c.match(u))continue;
    const r=await fetch(new Request(u,{cache:'reload'}));
    if(!r.ok)throw new Error(u);
    await c.put(u,r);
    for(const k of await c.keys())if(path(k.url)===path(p.file)&&k.url!==new URL(u,location.href).href)await c.delete(k);
  }
}
async function saveArt(c,p){
  for(const u of self.NC_PLAK(p))if(!await c.match(u)){const r=await fetch(new Request(u,{cache:'reload'}));if(r.ok)await c.put(u,r)}
}
self.addEventListener('install',e=>{e.waitUntil(Promise.all([caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))),savePacks()]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==PACKS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Appen startar alltid som en hel version. Har nätet samma version hämtas filerna därifrån, men en start väntar högst 1,5 sekunder på nätet sammanlagt.
// Sedan, eller om något inte kommer fram, tas resten ur cachen. Har nätet en nyare version körs den som ligger på telefonen, och den nya hämtas hel
// i bakgrunden (install). Annars kan gamla och nya filer blandas när täckningen är dålig, och då startar appen inte alls.
const WAIT=1500;
let until=0;                                    // så länge frågar vi nätet, sätts när sidan öppnas
async function sameVersion(){
  const r=await fetch('version.js',{cache:'no-store'});
  if(!r.ok)throw new Error(r.status);
  const v=+(/NC_VERSION='(\d+)'/.exec(await r.text())||[])[1];
  if(v>+self.NC_VERSION)self.registration.update().catch(()=>{});
  return v===+self.NC_VERSION;
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(/\/packs\/.+\.json$/.test(new URL(e.request.url).pathname))return; // frågepaketen sköter bibliotek.js
  // Landens plakettbilder har fingeravtryck i adressen och ändras aldrig: ta dem ur cachen direkt, utan att vänta på nätet
  if(/\/img\/land\//.test(e.request.url)){
    e.respondWith((async()=>{const c=await caches.open(PACKS);return(await c.match(e.request))||fetch(e.request).catch(async()=>(await c.match(e.request,{ignoreSearch:true}))||Response.error())})());
    return;
  }
  e.respondWith((async()=>{
    const page=e.request.mode==='navigate',c=await caches.open(VERSION);
    if(page)until=Date.now()+WAIT;
    const own=(await c.match(e.request,{ignoreSearch:true}))||(page&&await c.match('index.html')),left=until-Date.now();
    if(own&&left<=0)return own;
    const net=fetch(e.request,{cache:'no-cache'});
    const keep=r=>{if(r.ok&&new URL(e.request.url).origin===location.origin)c.put(e.request,r.clone()).catch(()=>{});return r};
    if(!own)return net.then(keep);              // finns inte på telefonen, så då finns bara nätet
    const good=Promise.all([net,!page||sameVersion()]).then(([r,same])=>{if(!r.ok||!same)throw new Error(r.status);return r});
    good.catch(()=>{});
    try{return keep(await Promise.race([good,new Promise((_,no)=>setTimeout(no,left))]))}
    catch(_){until=0;return own}
  })());
});
