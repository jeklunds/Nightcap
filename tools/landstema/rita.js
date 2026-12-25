// node rita.js nz  ->  arbete/nz/*.png (rena teckningar) och farger.json. Kör sedan: python3 press.py nz
const {chromium}=require('playwright'),fs=require('fs'),land=process.argv[2]||'nz',ut=`${__dirname}/arbete/${land}`;
(async()=>{fs.mkdirSync(ut,{recursive:true});const b=await chromium.launch(),p=await b.newPage();let fel=0;p.on('pageerror',e=>{fel=1;console.error(e.message)});
 for(const f of['verkstad.js',`lander/${land}.js`])await p.addScriptTag({path:`${__dirname}/${f}`});
 const[farger,r]=await p.evaluate(()=>{const u={kropp:LAND.kropp(),ben:LAND.ben()};if(LAND.bak)u.bak=LAND.bak();[u.horn,u.hornm]=LAND.horn();return[{falt:LAND.falt||'#0c0e0e',botten:BOTTEN,band:LAND.band,rund:LAND.rund??.35,val:LAND.val||''},Object.fromEntries(Object.entries(u).map(([n,x])=>[n,x.canvas.toDataURL()]))]});
 fs.writeFileSync(`${ut}/farger.json`,JSON.stringify(farger));
 fs.rmSync(`${ut}/bak.png`,{force:true});for(const[n,d]of Object.entries(r))fs.writeFileSync(`${ut}/${n}.png`,Buffer.from(d.split(',')[1],'base64'));await b.close();process.exit(fel)})();
