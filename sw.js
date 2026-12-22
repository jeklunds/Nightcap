// Nightcap: fungerar offline. Ändra VERSION när filer ändras så uppdateras cachen.
importScripts('version.js','packs/registry.js');
const VERSION='nightcap-v'+self.NC_VERSION;
// Nedladdade länder ligger i en egen cache som INTE rensas vid uppdatering (appen skriver dit, se loader.js)
const PACK_CACHE='nightcap-packs';
// Följer med appen: grundspelet och de inbyggda länderna. Resten laddas ner av användaren.
const PACKS=self.NC_REGISTRY.packs.filter(p=>p.core).map(p=>p.file);
const FILES=[
 "./",
 "version.js",
 "index.html",
 "style.css",
 "manifest.webmanifest",
 "i18n.js",
 "loader.js",
 "packs/registry.js",
 "engine.js",
 "stats.js",
 "sfx.js",
 "app.js",
 "img/cat-film.webp",
 "img/cat-food.webp",
 "img/cat-geo.webp",
 "img/cat-hist.webp",
 "img/cat-lang.webp",
 "img/cat-misc.webp",
 "img/cat-music.webp",
 "img/cat-nat.webp",
 "img/cat-sci.webp",
 "img/cat-sport.webp",
 "img/cat-tech.webp",
 "img/cat-trophy.webp",
 "img/logo-nightcap.webp",
 "img/mark.webp",
 "img/tex-brass.webp",
 "img/tex-leather.webp",
 "img/tex-slate.webp",
 "img/tex-wood.webp",
 "img/vinnare.webp",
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
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.concat(PACKS).map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==PACK_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Nätet först (max 4 s), cachen som reserv: nya filer syns direkt när det finns nät, och appen funkar ändå offline.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    try{
      const r=await Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,4000))]);
      if(r.ok&&new URL(e.request.url).origin===location.origin){
        const cp=r.clone(),cp2=r.clone();
        // länder man inte valt att ladda ner ska inte råka bli kvar i den vanliga cachen
        const u=new URL(e.request.url).pathname;
        if(!u.includes('/packs/countries/')||PACKS.some(f=>u.endsWith('/'+f)))caches.open(VERSION).then(c=>c.put(e.request,cp));
        // är filen ett nedladdat land, håll den färsk där också
        caches.open(PACK_CACHE).then(async c=>{if(await c.match(e.request,{ignoreSearch:true}))c.put(e.request,cp2)});
      }
      return r;
    }catch(_){
      return (await caches.match(e.request,{ignoreSearch:true}))||(await caches.match('index.html'));
    }
  })());
});
