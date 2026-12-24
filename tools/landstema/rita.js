// node rita.js nz  ->  arbete/nz/*.png (rena teckningar). Kör sedan: python3 press.py nz
const {chromium}=require('playwright'),fs=require('fs'),land=process.argv[2]||'nz',ut=`${__dirname}/arbete/${land}`;
(async()=>{fs.mkdirSync(ut,{recursive:true});const b=await chromium.launch(),p=await b.newPage();let fel=0;p.on('pageerror',e=>{fel=1;console.error(e.message)});
 for(const f of['verkstad.js',`lander/${land}.js`])await p.addScriptTag({path:`${__dirname}/${f}`});
 const[falt,val,r]=await p.evaluate(()=>{const u={};u.kropp=LAND.kropp();u.ben=LAND.ben();[u.kant,u.kantm]=LAND.band?bandkant(BOTTEN,LAND.band):LAND.kant();[u.horn,u.hornm]=LAND.horn();if(LAND.band)[u.band,u.bandm]=bandhorn(LAND.band);return[LAND.falt||'#0c0e0e',(LAND.val||'')+(LAND.band?' band':''),Object.fromEntries(Object.entries(u).map(([n,x])=>[n,x.canvas.toDataURL()]))]});
 fs.writeFileSync(`${ut}/falt.txt`,falt);fs.writeFileSync(`${ut}/val.txt`,val);
 for(const[n,d]of Object.entries(r))fs.writeFileSync(`${ut}/${n}.png`,Buffer.from(d.split(',')[1],'base64'));await b.close();process.exit(fel)})();
