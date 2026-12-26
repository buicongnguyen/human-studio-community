/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fine skin and nails in the real page: when they come, how long the page stands still, how much memory they take, the three
// sliders, saved files, who does not get them, and all of it together with fine hair and a new body.
// npm run build, npm start, then: node test/browser/skin.mjs [http://127.0.0.1:4173/]
// PLAYWRIGHT names a folder that has playwright-core.
import {createRequire} from 'node:module';import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core');
const URL0=process.argv[2]||'http://127.0.0.1:4173/',only=process.argv[3],browser=await chromium.launch({channel:'chromium',headless:true,args:process.env.GPU?['--use-angle='+process.env.GPU,'--ignore-gpu-blocklist']:[]});
let failed=0;const check=(name,ok,info='')=>{if(!ok)failed++;console.log((ok?'ok   ':'FAIL ')+name+(info===''?'':'  '+JSON.stringify(info)))};
// What the page does with workers, pictures for the graphics card, and long steps.
const watch=()=>{
 const seen=globalThis.seen={jobs:0,done:0,long:[],size:new Map(),bound:new Map()},Own=Worker,P=WebGL2RenderingContext.prototype,{bindTexture,texStorage2D,deleteTexture}=P;
 globalThis.Worker=class extends Own{constructor(...all){super(...all);if(String(all[0]).includes('skin-worker')){seen.jobs++;this.own=true}}terminate(){if(this.own){seen.done++;this.own=false;seen.last=performance.now()}super.terminate()}};
 new PerformanceObserver(l=>{for(const e of l.getEntries())seen.long.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({type:'longtask',buffered:true});
 P.bindTexture=function(t,x){seen.bound.set(t,x);return bindTexture.call(this,t,x)};
 P.texStorage2D=function(t,levels,f,w,h){let n=0;const b=f===this.RGBA16F?8:f===this.R8?1:4;for(let i=0;i<levels;i++)n+=Math.max(1,w>>i)*Math.max(1,h>>i)*b;seen.size.set(seen.bound.get(t),n);return texStorage2D.call(this,t,levels,f,w,h)};
 P.deleteTexture=function(x){seen.size.delete(x);return deleteTexture.call(this,x)};
 globalThis.megabytes=()=>[...seen.size.values()].reduce((a,b)=>a+b,0)/2**20;
};
// Hair and brows are left out where the skin is measured.
const alone={set:'fine',off:['hair','brows','swing']};
const fresh=async({detail=alone,slow,...more}={})=>{
 const c=await browser.newContext({viewport:{width:1366,height:768},acceptDownloads:true,...more}),p=await c.newPage();p.setDefaultTimeout(30000);p.errs=[];p.asked=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('request',r=>p.asked.push(r.url().split('/').pop().split('?')[0]));
 await p.addInitScript(watch);if(detail)await p.addInitScript(d=>{try{if(!localStorage.getItem('detail'))localStorage.setItem('detail',d)}catch{}},JSON.stringify(detail));
 if(slow)await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate',{rate:slow});return p};
const loaded=p=>p.waitForFunction(()=>!document.getElementById('play').disabled&&!document.getElementById('shot').classList.contains('waiting'));
/** All sums are done, and the new pictures have been drawn. */
const fine=(p,jobs=3)=>p.waitForFunction(n=>seen.jobs>=n&&seen.done===seen.jobs&&performance.now()-seen.last>700,jobs,{timeout:60000});
const step=(p,name)=>p.click(`[data-panel="${name}"]`),said=(p,text)=>p.waitForFunction(t=>document.getElementById('status').textContent===t,text),look=(p,id)=>p.evaluate(id=>JSON.parse(localStorage.getItem('look-'+id)||'{}'),id);
const slide=(p,key,v)=>p.$eval('#skin-'+key,(i,v)=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))},v),shown=p=>p.$$eval('#skinSliders input',l=>l.map(i=>[+i.value,i.disabled,i.nextElementSibling.textContent].join()));
const file=async(p,button)=>{await step(p,'Save');const [d]=await Promise.all([p.waitForEvent('download',{timeout:90000}),p.click(button)]);return readFileSync(await d.path())};
const inside=f=>{const g=JSON.parse(f.subarray(20,20+f.readUInt32LE(12)));return {size:+(f.length/1e6).toFixed(2),images:g.images.map(i=>[i.mimeType.slice(6),Math.round(g.bufferViews[i.bufferView].byteLength/1000)].join(' ')),head:g.materials.some(m=>m.name==='Skin of the head'),nodes:g.nodes.map(n=>n.name)}};
const temp=mkdtempSync(join(tmpdir(),'skin-'));
const shots=process.env.SHOTS,shot=(p,name)=>shots&&p.screenshot({path:join(shots,name+'.png')});
const parts={
 async desktop(){
  const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);const start=await p.evaluate(()=>[Math.round(performance.now()),megabytes()]);await fine(p);
  const [last,long,mb]=await p.evaluate(()=>[Math.round(seen.last),seen.long,megabytes()]),after=long.filter(([t])=>t>start[0]);
  check('comes by itself after the person',p.asked.includes('skin.layout')&&p.asked.includes('skin-worker.js'),{shown:start[0],ready:last});
  check('the page never stands still for a tenth of a second',after.filter(([t])=>t>start[0]+500).every(([,d])=>d<=100),{opening:long.filter(([t])=>t<=start[0]+500),skin:after.filter(([t])=>t>start[0]+500)});
  check('at most 90 MB more for the pictures',mb-start[1]<=90,{before:+start[1].toFixed(1),after:+mb.toFixed(1)});
  await step(p,'Face');check('three sliders at the usual skin',JSON.stringify(await shown(p))==='["60,false,60%","60,false,60%","50,false,50%"]',await shown(p));
  check('large enough, one below the other',await p.$$eval('#skinSliders input',l=>l.every(i=>i.getBoundingClientRect().height>=30&&i.getBoundingClientRect().width>150)));
  check('no button for the way back yet',await p.$eval('#clearSkin',b=>b.hidden));await shot(p,'face-panel');
  const jobs=()=>p.evaluate(()=>seen.jobs),was=await jobs();await p.evaluate(()=>{seen.long.length=0});await slide(p,'smooth',0);await fine(p,was+1);const one=await jobs();await slide(p,'tone',10);await fine(p,one+1);check('each change is worked out',await jobs()>one&&one>was,[was,one,await jobs()]);
  check('kept in the look',JSON.stringify((await look(p,'c06')).complexion)==='{"smooth":0,"tone":10}',(await look(p,'c06')).complexion);
  // Many changes, one after the other: the last one counts.
  for(const v of [20,90,35,70,15])await slide(p,'smooth',v);await said(p,'Skin changed.');await p.waitForTimeout(400);await fine(p,1);check('many quick changes end with the last one',(await look(p,'c06')).complexion.smooth===15&&(await p.evaluate(()=>seen.long)).every(([,d])=>d<=100),await p.evaluate(()=>seen.long));
  const data=JSON.parse(await file(p,'#saveProject'));check('a part of the project',data.style.complexion.smooth===15&&data.style.complexion.tone===10,data.style);
  await step(p,'Face');await p.evaluate(()=>{seen.long.length=0});await p.click('#tone-skin button >> nth=9');await p.waitForTimeout(500);console.log('     a new skin color is painted on the page, as before: '+JSON.stringify(await p.evaluate(()=>seen.long)));check('a skin color keeps the sliders',(await look(p,'c06')).complexion.smooth===15&&(await shown(p))[0].startsWith('15'));
  await p.click('#clearSkin');await said(p,'Skin changed.');check('back to the usual skin',!(await look(p,'c06')).complexion&&(await shown(p))[0].startsWith('60'),await look(p,'c06'));
  // An older project has no such numbers, and one with them brings them back.
  const old={...data,style:{skin:'#d39a6c'}};p.on('dialog',d=>d.accept());
  for(const [name,project,want] of [['now',data,'15'],['old',old,'60']]){const at=join(temp,name+'.studio.json');writeFileSync(at,JSON.stringify(project));await step(p,'Save');await p.setInputFiles('#projectFile',at);await said(p,'Project opened · press Play to preview.');await step(p,'Face');check('opens a project: '+name,(await shown(p))[0].startsWith(want),await shown(p))}
  // Slid to nothing: the skin as it came.
  const now=await jobs();for(const k of ['smooth','tone','glow'])await slide(p,k,0);await fine(p,now+1);await p.waitForTimeout(500);const none=await p.evaluate(()=>megabytes());check('no slider, no pictures of the fine skin',none<=start[1]+1,none);
  for(const [lang,word] of [['vi','Mịn màng'],['ja','なめらかさ'],['fr','Lisse'],['zh','光滑'],['ko','매끄러움'],['es','Suavidad'],['pt','Suavidade']]){await p.selectOption('#language',lang);check('in '+lang,(await p.$eval('#skinSliders label',l=>l.firstChild.data))===word)}
  check('no errors',!p.errs.length,p.errs);await p.context().close();
 },
 async files(){
  const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);await fine(p);
  const f=inside(await file(p,'#glb'));check('a saved character has the skin as ordinary pictures',f.head&&f.images.filter(i=>i.startsWith('jpeg')).length>=5,[f.size,f.images]);
  const v=inside(await file(p,'#vrm'));check('and as VRM',v.head,[v.size,v.images.length]);
  await p.evaluate(()=>{localStorage.setItem('detail','{"set":"light","off":[]}')});await p.reload();await loaded(p);const g=inside(await file(p,'#glb'));check('light saves the file of before',!g.head,[g.size,g.images]);
  check('no errors',!p.errs.length,p.errs);await p.context().close();
 },
 async others(){
  const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);await fine(p);await step(p,'Body');
  await p.click('#bodyMode button >> nth=1');await said(p,'Body changed.');const jobs=await p.evaluate(()=>seen.jobs);await p.waitForTimeout(1500);await step(p,'Face');
  check('White Clay has no skin and no sliders',await p.$eval('#skinSliders',b=>b.hidden)&&await p.evaluate(()=>seen.jobs)===jobs);
  await step(p,'Body');await p.click('#bodyMode button >> nth=0');await said(p,'Body changed.');await fine(p,jobs+1);await step(p,'Face');check('and back again',!await p.$eval('#skinSliders',b=>b.hidden));
  check('no errors',!p.errs.length,p.errs);await p.context().close();
  const l=await fresh({detail:{set:'light',off:[]}});await l.goto(URL0+'#a06');await loaded(l);await l.waitForTimeout(2500);await step(l,'Face');
  check('light: nothing is loaded, and the sliders say why',!l.asked.some(f=>/^skin/.test(f))&&(await shown(l)).every(s=>s.includes('true'))&&await l.$eval('#skinSliders p',n=>n.textContent)==='For fine skin, set Detail to Detailed.',await shown(l));
  await l.evaluate(()=>{localStorage.setItem('detail','{"set":"fine","off":["skin","hair","brows","swing"]}')});await l.reload();await loaded(l);await fine(l,1);await step(l,'Face');
  check('nails without fine skin',!l.asked.includes('skin.layout')&&await l.$eval('#skinSliders p',n=>n.textContent)==='Fine skin is switched off under Detail.');check('no errors',!l.errs.length,l.errs);await l.context().close();
  // Without the worker: the person stays, and the next try works.
  const w=await fresh();await w.route('**/skin-worker.js*',r=>r.abort());await w.goto(URL0+'#m02');await loaded(w);await w.waitForTimeout(2500);check('without the worker the person keeps the skin',await w.$eval('#play',b=>!b.disabled)&&!w.errs.length,w.errs);
  await step(w,'Face');await slide(w,'glow',80);await said(w,'Could not change the skin. Please retry.');await w.unroute('**/skin-worker.js*');await slide(w,'glow',90);await said(w,'Skin changed.');check('the next try works',(await look(w,'m02')).complexion.glow===90);await w.context().close();
 },
 async together(){
  const p=await fresh({detail:{set:'fine',off:[]}});await p.goto(URL0+'#a06');await loaded(p);const from=await p.evaluate(()=>performance.now());await fine(p);await p.waitForFunction(()=>parseFloat(document.getElementById('fileSize').textContent.match(/[\d.]+/)?.[0])>5);
  check('hair and skin both come',p.asked.includes('hair-worker.js')&&p.asked.includes('skin-worker.js'));console.log('     long steps with hair and skin: '+JSON.stringify((await p.evaluate(()=>seen.long)).filter(([s])=>s>from)));
  const told=()=>p.$eval('#fileSize',e=>parseFloat(e.textContent.match(/[\d.]+/)[0])),say=await told(),f=inside(await file(p,'#glb'));await p.click('#fileDetail button >> nth=1');const l=inside(await file(p,'#glb'));await p.click('#fileDetail button >> nth=0');
  check('the file has both, and the light one neither',f.head&&!l.head&&f.nodes.some(n=>/^Hair_\d/.test(n))&&!l.nodes.some(n=>/^Hair_\d/.test(n)),[f.size,l.size]);check('the page says how much larger it is',Math.abs(say-(f.size-l.size))<.05*say,[say,+(f.size-l.size).toFixed(2)]);
  const v=inside(await file(p,'#vrm'));check('and as VRM',v.head,v.size);
  const jobs=()=>p.evaluate(()=>seen.jobs);await step(p,'Face');let n=await jobs();for(const k of ['smooth','tone','glow'])await slide(p,k,0);await fine(p,n+1);await said(p,'Skin changed.');await step(p,'Save');check('without fine skin the file is told smaller',await told()<say-.5,[say,await told()]);await step(p,'Face');await p.click('#clearSkin');await said(p,'Skin changed.');
  // A new body does not touch the skin, and the page does not stand still for it.
  await step(p,'Body');n=await jobs();await p.evaluate(()=>{seen.long.length=0});for(let i=0;i<4;i++){await p.click('#newBody');await p.waitForTimeout(250)}check('four new bodies with everything on',await jobs()===n,await p.evaluate(()=>seen.long));
  // One switch builds the person again, with all the others.
  await step(p,'Scene');const names=await p.$$eval('#detailParts button',l=>l.map(b=>b.textContent));check('seven switches',names.join()==='Fine hair,Fine brows and lashes,Fine skin,Fine nails,Kimono and long coats hang,Soft body,Swinging hair',names);
  await p.click('#detailParts button:has-text("Fine skin")');await said(p,'Detail changed.');await step(p,'Face');check('fine skin off: the sliders say why',(await shown(p)).every(s=>s.includes('true'))&&await p.$eval('#skinSliders p',n=>n.textContent)==='Fine skin is switched off under Detail.');
  await step(p,'Scene');n=await jobs();await p.click('#detailParts button:has-text("Fine skin")');await said(p,'Detail changed.');await fine(p,n+1);await step(p,'Face');check('and on again',(await shown(p)).every(s=>s.includes('false')));
  // The Studio keeps the people it has shown on a PC, so the first visit costs pictures. The second one must not.
  const kept=[];for(const who of ['M02','A06','M02','A06']){await step(p,'Character');await p.click('#cast button:has-text("'+who+'")');await loaded(p);await p.waitForTimeout(4000);kept.push(+(await p.evaluate(()=>megabytes())).toFixed(1))}check('a second visit to a person adds no pictures',kept[3]<=kept[1]+.1,kept);await shot(p,'together');
  check('no errors',!p.errs.length,p.errs);await p.context().close();
 },
 async again(){
  // A skin with a chosen color that is kept for the next one stays whole, also on a phone, and the page of another tab follows a slider.
  const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);await fine(p);await step(p,'Face');await p.click('#tone-skin button >> nth=6');await p.waitForTimeout(400);
  const bright=async()=>{await p.waitForTimeout(500);const s=(await p.locator('#shot canvas').screenshot()).toString('base64');return p.evaluate(async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const w=i.width/8|0,d=new OffscreenCanvas(w,w).getContext('2d');d.drawImage(i,(i.width-w)/2,(i.height-w)/2,w,w,0,0,w,w);const a=d.getImageData(0,0,w,w).data;let n=0;for(let k=0;k<a.length;k+=4)n+=a[k];return Math.round(n/w/w)},s)},first=await bright(),seen=[];
  for(const n of [1,0,1]){await step(p,'Character');await p.click('#outfit button >> nth='+n);await said(p,'Look changed.');await p.waitForTimeout(1500);await step(p,'Face');seen.push(await bright())}check('a skin color stays after three changes of clothes',seen.every(v=>Math.abs(v-first)<20),[first,seen]);
  const q=await p.context().newPage();q.errs=[];q.on('pageerror',e=>q.errs.push(e.message));await q.addInitScript(watch);await q.goto(URL0+'#a06');await loaded(q);await fine(q);const jobs=await p.evaluate(()=>globalThis.seen.jobs);await step(q,'Face');await slide(q,'smooth',10);await p.bringToFront();
  await p.waitForFunction(n=>globalThis.seen.jobs>n,jobs).catch(()=>{});await p.waitForTimeout(1200);check('a slider in another tab reaches this one',await p.evaluate(()=>globalThis.seen.jobs)>jobs&&(await shown(p))[0].startsWith('10'),await shown(p));check('no errors',!p.errs.length&&!q.errs.length,[p.errs,q.errs]);await p.context().close();
 },
 async phone(){
  const small={viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:3},p=await fresh({...small,slow:4,detail:null});await p.goto(URL0+'#a06');await loaded(p);const from=await p.evaluate(()=>performance.now());await p.waitForTimeout(3500);
  check('a phone stays light by itself',!p.asked.some(f=>/^skin/.test(f))&&p.asked.includes('c06-lite.glb'));const plain=await p.evaluate(()=>megabytes()),usual=(await p.evaluate(()=>seen.long)).filter(([s])=>s>from);await p.context().close();
  const f=await fresh({...small,slow:4});await f.goto(URL0+'#a06');await loaded(f);const t=await f.evaluate(()=>[performance.now(),megabytes()]);await fine(f);
  const [last,long,mb]=await f.evaluate(()=>[Math.round(seen.last),seen.long,megabytes()]),after=long.filter(([s])=>s>t[0]);
  check('a phone set to Detailed: at most 24 MB more',mb-Math.max(plain,t[1])<=24,{before:+plain.toFixed(1),after:+mb.toFixed(1)});
  console.log('     a processor four times slower: shown after '+Math.round(t[0])+' ms, skin after '+last+' ms, long steps '+JSON.stringify(after)+', and without fine skin '+JSON.stringify(usual));
  check('no longer stop than without it, and none of a tenth of a second',Math.max(0,...after.map(([,d])=>d))<=Math.max(100,...usual.map(([,d])=>d))*1.2);
  await step(f,'Face');check('sliders for a thumb',await f.$$eval('#skinSliders input',l=>l.every(i=>i.getBoundingClientRect().height>=44)));check('nothing is wider than the screen',await f.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await shot(f,'phone-face');
  check('no errors',!f.errs.length,f.errs);await f.context().close();
 }
};
for(const [name,run] of Object.entries(parts))if(!only||only===name)try{console.log(name);await run()}catch(e){failed++;console.log('FAIL '+name+': '+e.message.split('\n').slice(0,3).join(' '))}
rmSync(temp,{recursive:true,force:true});await browser.close();process.exitCode=failed?1:0;
