/* Human Studio Community · SPDX-License-Identifier: MPL-2.0 */
// Run on the locally built site: node test/browser/keep.mjs http://127.0.0.1:4173/
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core');
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--use-angle=d3d11']});
const url=process.argv[2]||'http://127.0.0.1:4173/';
try{
for(const phone of [false,true]){
 const p=await browser.newPage(phone?{viewport:{width:360,height:740},hasTouch:true,isMobile:true}:{viewport:{width:1366,height:768}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const hit=s=>p.locator(s).first().evaluate(e=>e.click()),step=s=>hit('[data-panel="'+s+'"]');
 const ready=()=>p.waitForFunction(()=>!document.getElementById('play')?.disabled&&!document.getElementById('shot').classList.contains('waiting'));
 const save=async s=>{const [d]=await Promise.all([p.waitForEvent('download'),hit('#'+s)]);return JSON.parse(readFileSync(await d.path()))};
 await p.goto(url+'#a06');await ready();await step('Body');
 const original=(await save('exportBuild')).shape;
 await hit('#newBody');await hit('#newBody');await hit('#undoNew');await hit('#undoNew');
 assert.deepEqual((await save('exportBuild')).shape,original);
 await hit('#buildPreset button:has-text("Athletic")');
 const project=await save('saveProject');assert.notDeepEqual(project.shape,original);
 await hit('#beforeBody');assert.deepEqual(await save('saveProject'),project);
 assert.deepEqual((await save('exportBuild')).shape,project.shape);
 await step('Face');assert.equal(await p.getAttribute('#beforeBody','aria-pressed'),'false');
 const slide=(sel,v)=>p.locator(sel).evaluate((e,n)=>{e.value=n;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))},v);
 for(const t of [13,37,66,92]){await slide('#time',t);await hit('#key')}
 const n=await p.locator('#ticks b').count();
 await slide('#face-jaw',42);await p.keyboard.press('Control+z');
 assert.equal(await p.inputValue('#face-jaw'),'0');assert.equal(await p.locator('#ticks b').count(),n);
 await step('Body');await p.keyboard.press('Control+z');
 assert.deepEqual((await save('exportBuild')).shape,original);
 await p.reload();await ready();await step('Face');await slide('#smile',73);await hit('#restore');
 assert.equal(await p.locator('#ticks b').count(),n);
 await step('Motion');
 const track=new URL('../../web/good-morning-little-village.m4a',import.meta.url);
 const open=()=>p.setInputFiles('#songFile',{name:'check.m4a',mimeType:'audio/mp4',buffer:readFileSync(track)});
 await open();await hit('#songWords');await p.fill('#songText','Line one\nLine two');
 // One keystroke: browsers group longer runs differently, especially during playback.
 await p.keyboard.type('!');await p.keyboard.press('Control+z');assert.equal(await p.inputValue('#songText'),'Line one\nLine two');
 await hit('#songUse');await hit('#songTap');await hit('#songTap');
 await p.waitForFunction(()=>Object.keys(localStorage).some(k=>k.startsWith('studio-words-')));
 await step('Save');await save('saveProject');assert.equal(await p.locator('#songBar').evaluate(e=>e.hidden),false);
 const lyrics=await save('songKeep');
 await step('Character');await hit('#cast button:nth-child(5)');await p.waitForFunction(()=>location.hash==='#m01');
 await p.reload();await ready();assert.equal(await p.evaluate(()=>window.publicView()),'m01');
 await step('Motion');await open();await p.waitForFunction(()=>!document.getElementById('songKeep').hidden);
 assert.deepEqual(await save('songKeep'),lyrics);
 const fit=await p.locator('a[href*="fit.html"]').first().getAttribute('href');await p.goto(new URL(fit,url).href);
 await p.waitForFunction(()=>document.querySelector('a.home').hash==='#m01');await hit('nav a.home');
 await p.waitForURL('**/#m01');await ready();
 await p.goto(url+'?pairTest=1#a06');await ready();await hit('#compare');
 await p.waitForFunction(()=>document.getElementById('compare').ariaPressed==='true');await hit('#partner button:nth-child(5)');
 await p.waitForFunction(()=>location.hash==='#pair-a06-m01');await p.reload();await ready();
 assert.equal(await p.evaluate(()=>window.publicView()),'pair-a06-m01');
 assert.match(await p.textContent('#take'),/M01/);assert.deepEqual(errors,[]);
 console.log(phone?'phone':'desktop','edits, recovery, song and return links OK',n,'keys');await p.close();
}
}finally{await browser.close()}
