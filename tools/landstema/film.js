// Visar rörelsen som en filmremsa: övre raden rätt svar, nedre raden fel svar. Kör efter press.py.
// node film.js <kod>  ->  ut/film_<kod>.png
// Värdena är "plak" i packs/land/<kod>.json, eller i vantar.json för ett land som inte är i spelet än.
const {chromium}=require('playwright'),fs=require('fs'),land=process.argv[2]||'nz',N=9;
const las=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{},k=las(`${__dirname}/../../packs/land/${land}.json`).plak||las(`${__dirname}/vantar.json`)[land];
if(!k){console.error(`${land} finns varken i spelet eller i vantar.json`);process.exit(1)}
const bild=n=>`url(data:image/webp;base64,${fs.readFileSync(`${__dirname}/ut/${land}/${n}.webp`,'base64')})`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:N*182,height:440}});
 await p.setContent(`<style>body{margin:0;background:#1c0b05;font:12px sans-serif;color:#fff}div{display:flex}section{position:relative;width:180px;height:218px;margin:1px;background:${k.skylt||'#333'}}
  section i{position:absolute;right:8px;bottom:8px;width:152px;height:120px;background:var(--ben) center/100% 100%}section .kropp{background-image:var(--kropp);transform-origin:${k.led};opacity:${k.vila??1}}:root{--ben:${bild('ben')};--kropp:${bild('kropp')}}</style>`+
  ['ratt','fel'].map(r=>`<div>${[...Array(N)].map((_,i)=>`<section data-r="${r}" data-t="${i/(N-1)}">${r} ${(i/(N-1)).toFixed(2)}<i></i><i class="kropp"></i></section>`).join('')}</div>`).join(''));
 // samma steg som step() i app.js
 await p.evaluate(k=>document.querySelectorAll('section').forEach(e=>{const[ms,...v]=k[e.dataset.r],a=e.querySelector('.kropp').animate(v.map(([offset,g,x=0,y=0,s=1,syns])=>({offset,transform:`translate(${x}%,${y}%) rotate(${g}deg) scale(${s})`,easing:'ease-in-out',...(syns==null?{}:{opacity:syns})})),{duration:ms,fill:'both'});a.pause();a.currentTime=ms*e.dataset.t}),k);
 await p.screenshot({path:`${__dirname}/ut/film_${land}.png`});await b.close();console.log(`Titta själv: tools/landstema/ut/film_${land}.png`)})();
