/* Human Studio Community · SPDX-License-Identifier: MPL-2.0 */
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core');
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio']});
const url=process.argv[2]||'http://127.0.0.1:4173/';
try{
for(const phone of [false,true]){
 const errors=[];
 const p=await browser.newPage(phone?{viewport:{width:360,height:740},hasTouch:true,isMobile:true}:{viewport:{width:1366,height:768}});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))});
 await p.addInitScript(()=>localStorage.detail=JSON.stringify({set:'fine',off:[]}));
 await p.route('**/m03*.glb*',async r=>{await new Promise(f=>setTimeout(f,1200));await r.continue().catch(()=>{})});
 await p.goto(url+'#pair');
 await p.waitForFunction(()=>document.querySelector('#compare').ariaPressed==='true');
 const hit=async sel=>p.locator(sel).evaluate(b=>b.click());
 await hit('[data-panel="Motion"]');
 await hit('#duets button:first-child');
 await hit('#partner button:nth-child(7)');
 await hit('#view button:nth-child(3)');
 await hit('#weapon button:nth-child(2)');
 await p.waitForFunction(()=>document.querySelector('#take').textContent.includes('M03'));
 await hit('[data-panel="Scene"]');await hit('#surface button:last-child');
 await p.waitForTimeout(3200);await hit('#surface button:first-child');
 console.log(phone?'phone':'desktop',errors);
 await p.close();
 assert.deepEqual(errors,[]);
}
}finally{await browser.close()}
