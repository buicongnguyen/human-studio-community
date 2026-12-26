/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The setting for detail in the real pages: chosen while somebody dances, with a switch for each part, with files that are
// saved light or detailed, without the worker, on a small screen, and with Explore and the Family Story open beside the Studio.
// npm run build, npm start, then: node test/browser/detail.mjs [http://127.0.0.1:4173/]
// PLAYWRIGHT names a folder that has playwright-core. GRAPHICS=1 uses the graphics card.
import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core');
const URL0=process.argv[2]||'http://127.0.0.1:4173/',browser=await chromium.launch({channel:'chromium',headless:true,args:process.env.GRAPHICS?['--use-angle=d3d11','--ignore-gpu-blocklist']:[]});
let failed=0;const check=(name,ok,info='')=>{if(!ok)failed++;console.log((ok?'ok   ':'FAIL ')+name+(info===''?'':'  '+JSON.stringify(info)))};
const ready=p=>{p.setDefaultTimeout(30000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));return p};
const fresh=async(set,more={})=>{const c=await browser.newContext({viewport:{width:1366,height:768},acceptDownloads:true,...more});if(set)await c.addInitScript(s=>{if(!localStorage.getItem('detail'))localStorage.setItem('detail',JSON.stringify(s))},set);return ready(await c.newPage())};
const loaded=p=>p.waitForFunction(()=>!document.getElementById('play').disabled&&!document.getElementById('shot').classList.contains('waiting'));
const settled=p=>p.waitForFunction(()=>!document.getElementById('status').textContent.endsWith('…'));
const step=(p,name)=>p.click(`[data-panel="${name}"]`),pressed=(p,box)=>p.$eval(box,b=>b.querySelector('[aria-pressed=true]')?.textContent??null);
const said=(p,text)=>p.waitForFunction(t=>document.getElementById('status').textContent===t,text),choose=async(p,word)=>{await step(p,'Scene');await p.click(`#detail button:has-text("${word}")`)};
const kept=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('detail')||'null'));
/** The hair in a saved character: points, joints, and the size of the file. */
const hairIn=async p=>{await step(p,'Save');const [d]=await Promise.all([p.waitForEvent('download',{timeout:90000}),p.click('#glb')]),f=readFileSync(await d.path()),g=JSON.parse(f.subarray(20,20+f.readUInt32LE(12))),n=g.nodes.find(n=>/^mesh_hair-/.test(n.name||''));
 return {points:g.accessors[g.meshes[n.mesh].primitives[0].attributes.POSITION].count,joints:g.nodes.filter(n=>/^Hair_\d/.test(n.name||'')).length,size:f.length}};
const fineCame=p=>p.waitForFunction(()=>!document.getElementById('fileDetailRow').hidden,null,{timeout:60000});
try{
{const p=await fresh({set:'light'});const asked=[];p.on('request',r=>asked.push(r.url().split('/').pop()));await p.goto(URL0+'#a06');await loaded(p);await step(p,'Scene');
 check('the setting is in sight',await p.$eval('#detail',b=>{const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight})&&await pressed(p,'#detail')==='Light');
 const boxes=await p.$$eval('#detail button,#detailParts button',l=>l.map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]}));check('large enough for a thumb',boxes.length>=6&&boxes.every(([w,h])=>w>=44&&h>=44),boxes);
 check('light has no switches to use',await p.$$eval('#detailParts button',l=>l.every(b=>b.disabled)));const plain=await hairIn(p);
 check('light loads nothing more',!asked.some(f=>f.startsWith('hair-worker')),plain);
 await step(p,'Motion');await p.click('#dances button >> nth=1');const dance=await pressed(p,'#dances');
 await choose(p,'Detailed');await said(p,'Detail changed.');await fineCame(p);check('detailed without loading the page',await pressed(p,'#detail')==='Detailed',(await kept(p)).set);
 await step(p,'Motion');check('the dance goes on',await pressed(p,'#dances')===dance,dance);
 const fine=await hairIn(p),told=await p.$eval('#fileSize',e=>e.textContent);check('a detailed file has fine hair with joints',fine.points>10*plain.points&&fine.joints>30&&!plain.joints,fine);
 const more=parseFloat(told.match(/[\d.]+/)[0]);check('the page says how much larger it is',Math.abs(more-(fine.size-plain.size)/1e6)<.25*more+.2,[told,(fine.size-plain.size)/1e6]);
 await p.click('#fileDetail button:has-text("Light")');const small=await hairIn(p);check('and a light file can be saved',small.points===plain.points&&!small.joints&&Math.abs(small.size-plain.size)<2e5,small);await p.click('#fileDetail button:has-text("Detailed")');
 await step(p,'Scene');await p.click('#detailParts button:has-text("Fine hair")');await said(p,'Detail changed.');await settled(p);const swing=await hairIn(p);check('each part has its own switch',swing.points===plain.points&&swing.joints>30,swing);
 await p.reload();await loaded(p);await step(p,'Scene');check('kept after a reload',await pressed(p,'#detail')==='Detailed'&&await p.$eval('#detailParts button',b=>b.getAttribute('aria-pressed'))==='false');
 await p.click('#detailParts button:has-text("Fine hair")');for(const word of ['Light','Detailed','Light','Detailed','Light'])await choose(p,word);await said(p,'Detail changed.');await settled(p);await p.waitForTimeout(500);const last=await hairIn(p);check('many quick changes end with the last one',last.points===plain.points&&!last.joints,last);
 check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh(null);await p.goto(URL0+'#a06');await loaded(p);await p.waitForFunction(()=>'slow' in JSON.parse(localStorage.getItem('detail')||'{}'),null,{timeout:60000});const first=await kept(p);await settled(p);await p.waitForTimeout(500);
 await step(p,'Scene');check('automatic measures once and says what it chose',await pressed(p,'#detail')==='Automatic'&&(await p.$eval('#detailNote',e=>e.textContent)).startsWith('Automatic chose '+(first.slow?'Light':'Detailed')),first);
 const f=await hairIn(p);check('and the person is shown that way',first.slow?!f.joints:f.joints>30,f);
 await p.reload();await loaded(p);await p.waitForTimeout(8000);check('the result stays',JSON.stringify(await kept(p))===JSON.stringify(first));check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh({set:'fine'});await p.route('**/hair-worker.js*',r=>r.abort());await p.goto(URL0+'#a08');await loaded(p);
 // Saving a file has words of its own, so this comes first.
 await p.waitForFunction(()=>document.getElementById('status').textContent.startsWith('Some details could not'),null,{timeout:20000}).then(()=>check('without the worker the page says that something is missing',true),()=>check('without the worker the page says that something is missing',false));
 // The fallback ponytail uses one chain of three joints, not several competing locks.
 await step(p,'Motion');await p.click('#dances button >> nth=0');await p.waitForTimeout(500);const f=await hairIn(p);check('the plain ponytail stays on one chain',f.points===4049&&f.joints===3&&!p.errs.length,[f,p.errs]);
 await p.context().close()}
{const p=await fresh({set:'light'});await p.goto(URL0+'#a06');await loaded(p);let asked=0;const no=r=>{asked++;return r.abort()};await p.route(/\.glb/,no);
 await choose(p,'Detailed');await said(p,'Could not change the detail. Please retry.');await p.waitForTimeout(2500);check('a change that fails is not tried again by itself',asked>0&&asked<4,asked);
 await p.unroute(/\.glb/,no);await choose(p,'Detailed');await said(p,'Detail changed.').then(()=>check('and pressing the button tries again',true),()=>check('and pressing the button tries again',false));
 await fineCame(p);await choose(p,'Automatic');const note=()=>p.$eval('#detailNote',e=>e.textContent),first=await note();await p.waitForFunction(()=>'slow' in JSON.parse(localStorage.getItem('detail')||'{}'),null,{timeout:60000});await settled(p);
 check('Automatic measures when it is chosen, and says so until it knows',first.startsWith('Automatic is still')&&(await note()).startsWith('Automatic chose'),[first,await note()]);await p.context().close()}
{const p=await fresh({set:'fine'});await p.goto(URL0+'#a06');await loaded(p);await fineCame(p);const words={};
 for(const lang of await p.$$eval('#language option',l=>l.map(o=>o.value))){await p.selectOption('#language',lang);await step(p,'Scene');words[lang]=await p.$$eval('#detail button,#detailParts button,#detailNote',l=>l.map(e=>e.textContent));}
 check('eight languages',Object.keys(words).length===8&&Object.entries(words).every(([l,w])=>l==='en'||w.every((x,i)=>x&&x!==words.en[i])),words);await p.context().close()}
{const p=await fresh({set:'light'});await p.goto(URL0+'#a06');await loaded(p);
 const park=ready(await p.context().newPage()),asked=[];await park.goto(URL0+'explore.html#c06');await park.waitForFunction(()=>/WASD/.test(document.getElementById('tip').textContent)&&!document.getElementById('tip').hidden);await park.waitForTimeout(500);
 const story=ready(await p.context().newPage()),parts=[];await story.goto(URL0+'story.html');await story.waitForFunction(()=>!document.getElementById('play').disabled);
 const list=out=>r=>{const f=r.url().split('/').pop();if(f.includes('.'))out.push(f)};park.on('request',list(asked));story.on('request',list(parts));
 await p.bringToFront();await choose(p,'Detailed');await said(p,'Detail changed.');await park.waitForTimeout(6000);
 check('Explore follows in its own window',asked.some(f=>f.startsWith('hair-worker')),asked);check('the story changes the grown-ups and leaves the children',parts.some(f=>f.startsWith('hair-worker'))&&!parts.some(f=>/^k\d\d/.test(f)),parts);
 check('no errors',!p.errs.length&&!park.errs.length&&!story.errs.length,[p.errs,park.errs,story.errs]);await p.context().close()}
{const p=await fresh(null,{viewport:{width:390,height:844},isMobile:true,hasTouch:true});const asked=[];p.on('request',r=>asked.push(r.url().split('/').pop()));await p.goto(URL0+'#a06');await loaded(p);await p.waitForTimeout(3000);
 check('a phone starts light and is not measured',!asked.some(f=>f.startsWith('hair-worker'))&&(await kept(p))===null);await choose(p,'Detailed');await said(p,'Detail changed.');await fineCame(p);
 const own=await hairIn(p);check('its own long hair keeps the published look and swings',own.points<9000&&own.joints>10,own);
 await step(p,'Character');await p.click('#haircut button:has-text("Long waves")');await loaded(p);await settled(p);await p.waitForTimeout(3000);await loaded(p);const f=await hairIn(p);check('and shows all of it when somebody asks',f.points>50000&&f.points<110000,f);
 const wide=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);check('nothing sticks out',wide<=0,wide);check('no errors',!p.errs.length,p.errs);await p.context().close()}
}catch(e){failed++;console.log('FAIL '+e.message.split('\n')[0])}
await browser.close();process.exitCode=failed?1:0;
