/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Switching bodies and characters while files arrive late, in the wrong order, broken or not at all.
// npm run build, npm start, then: node test/browser/switching.mjs [http://127.0.0.1:4173/]
// PLAYWRIGHT names a folder that has playwright-core. APP replaces app.js, to prove that a defect is noticed.
import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core');
const URL0=process.argv[2]||'http://127.0.0.1:4173/',browser=await chromium.launch({channel:'chromium',headless:true});
let failed=0;const check=(name,ok,info='')=>{if(!ok)failed++;console.log((ok?'ok   ':'FAIL ')+name+(info===''?'':'  '+JSON.stringify(info)))};
const fresh=async()=>{
 const p=await (await browser.newContext({viewport:{width:1366,height:768},acceptDownloads:true})).newPage();p.setDefaultTimeout(9000);
 p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));if(process.env.APP)await p.route('**/app.js*',r=>r.fulfill({path:process.env.APP,contentType:'text/javascript'}));return p;
};
const loaded=p=>p.waitForFunction(()=>!document.getElementById('play').disabled&&!document.getElementById('shot').classList.contains('waiting'));
const settled=p=>p.waitForFunction(()=>!document.getElementById('status').textContent.endsWith('…'));
const step=(p,name)=>p.click(`[data-panel="${name}"]`),status=p=>p.$eval('#status',e=>e.textContent);
const pressed=(p,box)=>p.$eval(box,b=>b.querySelector('[aria-pressed=true]')?.textContent??null);
const stored=(p,id)=>p.evaluate(id=>JSON.parse(localStorage.getItem('look-'+id)),id);
try{
const hold=async(p,url)=>{let go;const gate=new Promise(r=>go=r);await p.route(url,async r=>{await gate;await r.continue().catch(()=>{})});return go};
const locked=p=>p.evaluate(()=>['saveProject','glb','animated','vrm'].every(i=>document.getElementById(i).disabled));
const open=p=>p.evaluate(()=>['saveProject','glb','animated','vrm'].every(i=>!document.getElementById(i).disabled));
const project=async p=>{await step(p,'Save');const [d]=await Promise.all([p.waitForEvent('download'),p.click('#saveProject')]);const x=JSON.parse(readFileSync(await d.path(),'utf8'));return x.id+' '+(x.style.bodyMode||'human')};
const pick=(p,t)=>p.click(`#cast button:has-text("${t}")`),body=(p,t)=>p.click(`#bodyMode button:has-text("${t}")`);
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // M01 is asked first and answers last. M02 answers first and must win.
 const go=await hold(p,'**/m01.glb');await pick(p,'M01');await p.waitForTimeout(150);await pick(p,'M02');
 await p.waitForFunction(()=>document.getElementById('take').textContent.includes('M02'));check('the newer character opens',await open(p),await pressed(p,'#cast'));
 go();await p.waitForTimeout(1500);check('the late answer changes nothing',(await project(p))==='m02 human',await p.$eval('#take',e=>e.textContent));
 check('no button stays busy',await p.evaluate(()=>!document.querySelector('[aria-busy=true]')));check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 const go=await hold(p,'**/c06.android');await step(p,'Body');await body(p,'Android');await p.waitForTimeout(200);
 check('locked while Android loads',await locked(p));check('Explore asks for the body on its way',(await p.getAttribute('#explore','href'))==='explore.html?body=android#c06');check('Android is marked busy',await p.$eval('#bodyMode [aria-busy=true]',e=>e.textContent)==='Android');
 await body(p,'Human');check('going back unlocks at once',await open(p),await status(p));
 go();await p.waitForTimeout(1200);check('still Human after the late answer',(await project(p))==='c06 human'&&await stored(p,'c06').then(s=>!s?.bodyMode));
 await step(p,'Body');await body(p,'Android');await settled(p);check('retry works',(await project(p))==='c06 android',await status(p));check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // An Android request is overtaken by a new character, then by the way back.
 const go=await hold(p,'**/c06.android');await step(p,'Body');await body(p,'Android');await p.waitForTimeout(150);await step(p,'Character');await pick(p,'M01');
 await p.waitForFunction(()=>document.getElementById('take').textContent.includes('M01'));go();await p.waitForTimeout(1000);
 check('M01 stays, as Human',(await project(p))==='m01 human');check('A06 kept Human in storage',!(await stored(p,'c06'))?.bodyMode);check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 await p.route('**/c06.android',r=>r.fulfill({status:200,body:Buffer.from('not a body')}));await step(p,'Body');await body(p,'Android');await settled(p);
 check('a damaged file ends as Human, unlocked',(await project(p))==='c06 human'&&await open(p),await status(p));await p.unroute('**/c06.android');
 await step(p,'Body');await body(p,'Android');await settled(p);check('and works on the next try',(await project(p))==='c06 android');await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // A haircut is cancelled by a character that then fails to load.
 const go=await hold(p,'**/s06.glb');await p.route('**/m01.glb',r=>r.abort());await p.click('#haircut button:has-text("Ponytail")');await p.waitForTimeout(150);await pick(p,'M01');await settled(p);
 check('the haircut that never came is not marked',await pressed(p,'#haircut')==='Long hair'&&await open(p),await status(p));
 check('and Explore names A06 again',(await p.getAttribute('#explore','href'))==='explore.html#c06');go();await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 const go=await hold(p,'**/m01.glb');await pick(p,'M01');await p.waitForTimeout(150);
 check('locked while M01 loads, and Explore already names it',await locked(p)&&(await p.getAttribute('#explore','href'))==='explore.html#m01');go();await settled(p);check('then unlocked',await open(p));await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 const go=await hold(p,'**/s06.glb');await p.click('#haircut button:has-text("Ponytail")');await p.waitForTimeout(150);
 check('wardrobe buttons wait',await p.evaluate(()=>[...document.querySelectorAll('#stylePanel button')].every(b=>b.disabled)));go();await settled(p);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 const go=await hold(p,'**/s06.glb');await p.click('#haircut button:has-text("Ponytail")');await p.waitForTimeout(200);
 check('a loading haircut locks saving and Explore',await locked(p)&&await p.evaluate(()=>!document.getElementById('explore').hasAttribute('href')));
 go();await settled(p);check('and unlocks both',await open(p)&&(await p.getAttribute('#explore','href'))==='explore.html#c06',await status(p));check('no errors',!p.errs.length,p.errs);await p.context().close()}

{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // From one body to the other: the first answers last and must not win.
 const go=await hold(p,'**/c06.clay');await step(p,'Body');await body(p,'White Clay');await p.waitForTimeout(150);
 check('White Clay is marked busy, and saving waits',await p.$eval('#bodyMode [aria-busy=true]',e=>e.textContent)==='White Clay'&&await locked(p));
 await body(p,'Android');await settled(p);go();await p.waitForTimeout(900);
 check('the newer body stays',(await project(p))==='c06 android'&&(await stored(p,'c06')).bodyMode==='android',await status(p));
 await step(p,'Body');await body(p,'White Clay');await settled(p);check('Android to White Clay',(await project(p))==='c06 white-clay');
 await step(p,'Character');await p.click('#compare');await settled(p);check('Compare keeps the body',await p.$eval('#take',e=>e.textContent)==='A06  /  A08'&&(await stored(p,'c06')).bodyMode==='white-clay');
 await p.click('#compare');await settled(p);check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.route('**/m01.clay',r=>r.abort());await p.goto(URL0+'?body=white-clay#m01');await loaded(p);
 check('a link whose file is missing opens the person and says so',(await project(p))==='m01 human'&&!await stored(p,'m01'),await status(p));
 await p.unroute('**/m01.clay');await step(p,'Body');await body(p,'White Clay');await settled(p);check('and works on the next try',(await project(p))==='m01 white-clay');await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // A06 is chosen again while Compare still waits for A08.
 const go=await hold(p,'**/c08.glb');await p.click('#compare');await p.waitForTimeout(150);await step(p,'Body');await body(p,'White Clay');await p.waitForFunction(()=>document.getElementById('status').textContent==='Body changed.');
 check('cancelled Compare unlocks before the late request returns',await p.evaluate(()=>!document.querySelector('[aria-busy=true]')));go();await p.waitForTimeout(700);
 check('nothing stays busy after a cancelled Compare',await p.evaluate(()=>!document.querySelector('[aria-busy=true]')));await p.context().close()}
{const p=await fresh();await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('blocked')};Storage.prototype.getItem=()=>{throw Error('blocked')}});await p.goto(URL0+'#a06');await loaded(p);
 await step(p,'Body');await body(p,'White Clay');await settled(p);await p.waitForTimeout(100);
 check('without storage the page says so',(await status(p)).startsWith('Cannot save on this device'),await status(p));
 const href=await p.getAttribute('#explore','href');check('and Explore still gets the body',href==='explore.html?body=white-clay#c06',href);
 const files=[];p.on('request',r=>files.push(r.url().split('/').pop()));await p.goto(URL0+href);await p.waitForFunction(()=>/WASD/.test(document.getElementById('tip').textContent));check('Explore opens White Clay',files.includes('c06.clay')&&!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'explore.html?body=android#constructor');await p.waitForFunction(()=>/WASD/.test(document.getElementById('tip').textContent));
 check('an odd address opens the park all the same',!p.errs.length,p.errs);await p.context().close()}

}catch(e){failed++;console.log('FAIL '+e.message.split('\n')[0])}
await browser.close();process.exitCode=failed?1:0;
