// Nightcap: fungerar offline. Ändra VERSION när filer ändras så uppdateras cachen.
importScripts('version.js');
const VERSION='nightcap-v'+self.NC_VERSION;
const FILES=[
 "./",
 "version.js",
 "index.html",
 "style.css",
 "manifest.webmanifest",
 "i18n.js",
 "packs/base.js",
 "packs/base-world.js",
 "packs/base-science.js",
 "packs/base-culture.js",
 "packs/base-more.js",
 "packs/base-extra.js",
 "packs/base-compare.js",
 "packs/compare-more.js",
 "packs/base-ny-1.js",
 "packs/base-ny-2.js",
 "packs/base-ny-3.js",
 "packs/oceanic.js",
 "packs/culture-se.js",
 "packs/culture-au.js",
 "packs/culture-fi.js",
 "packs/culture-il.js",
 "packs/culture-ny.js",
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
 "img/land-au.webp",
 "img/land-fi.webp",
 "img/land-il.webp",
 "img/land-se.webp",
 "img/logo-nightcap.webp",
 "img/mark.webp",
 "img/med-au.webp",
 "img/med-fi.webp",
 "img/med-il.webp",
 "img/med-se.webp",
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
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Nätet först (max 4 s), cachen som reserv: nya filer syns direkt när det finns nät, och appen funkar ändå offline.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    try{
      const r=await Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,4000))]);
      if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}
      return r;
    }catch(_){
      return (await caches.match(e.request,{ignoreSearch:true}))||(await caches.match('index.html'));
    }
  })());
});
