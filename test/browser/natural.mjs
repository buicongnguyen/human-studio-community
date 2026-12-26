/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The switch for natural movement in the real pages: changed while somebody dances, while files are late or missing,
// for two people, and with Explore and the Family Story open beside the Studio.
// npm run build, npm start, then: node test/browser/natural.mjs [http://127.0.0.1:4173/]
// PLAYWRIGHT names a folder that has playwright-core.
import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core');
const URL0=process.argv[2]||'http://127.0.0.1:4173/',browser=await chromium.launch({channel:'chromium',headless:true});
let failed=0;const check=(name,ok,info='')=>{if(!ok)failed++;console.log((ok?'ok   ':'FAIL ')+name+(info===''?'':'  '+JSON.stringify(info)))};
const fresh=async(more={})=>{const p=await (await browser.newContext({viewport:{width:1366,height:768},acceptDownloads:true,...more})).newPage();return ready(p)};
const ready=p=>{p.setDefaultTimeout(20000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));return p};
const loaded=p=>p.waitForFunction(()=>!document.getElementById('play').disabled&&!document.getElementById('shot').classList.contains('waiting'));
const settled=p=>p.waitForFunction(()=>!document.getElementById('status').textContent.endsWith('…'));
const step=(p,name)=>p.click(`[data-panel="${name}"]`),status=p=>p.$eval('#status',e=>e.textContent),pressed=(p,box)=>p.$eval(box,b=>b.querySelector('[aria-pressed=true]')?.textContent??null);
const turn=async(p,on)=>{await step(p,'Motion');await p.click(`#natural button:has-text("${on?'On':'Off'}")`)},said=(p,text)=>p.waitForFunction(t=>document.getElementById('status').textContent===t,text);
const file=async(p,button)=>{await step(p,'Save');const [d]=await Promise.all([p.waitForEvent('download',{timeout:60000}),p.click(button)]);return readFileSync(await d.path())};
/** The names of the parts in a saved character. */
const names=async p=>{const f=await file(p,'#glb');return JSON.parse(f.subarray(20,20+f.readUInt32LE(12))).nodes.map(n=>n.name||'')},natural=l=>l.some(n=>/^mesh_under-(socks|skin-ankles)$/.test(n));
const hold=async(p,url)=>{let go;const gate=new Promise(r=>go=r);await p.route(url,async r=>{await gate;await r.continue().catch(()=>{})});return go};
try{
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);await step(p,'Motion');
 check('on from the start',await pressed(p,'#natural')==='On');
 const box=await p.$eval('#natural button',b=>{const r=b.getBoundingClientRect();return [r.width,r.height]});check('large enough for a thumb',box[0]>=44&&box[1]>=44,box);
 check('in sight without scrolling',await p.$eval('#natural',b=>{const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));
 check('a saved character has natural parts',natural(await names(p)));const one=JSON.parse(await file(p,'#saveProject'));
 await step(p,'Motion');await p.click('#dances button >> nth=1');const dance=await pressed(p,'#dances');
 await turn(p,false);await said(p,'Natural movement is off.');check('off without loading the page',await pressed(p,'#natural')==='Off'&&await pressed(p,'#dances')===dance,dance);
 check('and kept on this device',await p.evaluate(()=>localStorage.getItem('natural'))==='off');check('a saved character is plain now',!natural(await names(p)));
 const two=JSON.parse(await file(p,'#saveProject'));check('the switch is no part of a project',JSON.stringify(Object.keys(one))===JSON.stringify(Object.keys(two))&&!JSON.stringify(two).includes('natural'));
 await p.reload();await loaded(p);await step(p,'Motion');check('still off after a reload',await pressed(p,'#natural')==='Off');
 await turn(p,true);await said(p,'Natural movement is on.');check('and on again',natural(await names(p)));
 for(let i=0;i<5;i++)await turn(p,i%2);await settled(p);await p.waitForTimeout(300);check('many quick changes end with the last one',await pressed(p,'#natural')==='Off'&&!natural(await names(p)),await status(p));
 check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // Another person is on the way while the switch moves.
 const go=await hold(p,'**/m01.glb');await step(p,'Character');await p.click('#cast button:has-text("M01")');await p.waitForTimeout(150);await turn(p,false);await p.waitForTimeout(200);go();
 await p.waitForFunction(()=>document.getElementById('take').textContent.includes('M01'));await said(p,'Natural movement is off.').catch(()=>{});await p.waitForTimeout(300);
 check('somebody who was on the way follows',!natural(await names(p)),await status(p));
 await step(p,'Character');await p.click('#cast button:has-text("A06")');await p.waitForFunction(()=>document.getElementById('take').textContent.includes('A06'));await settled(p);
 check('and the one from before, when it comes back',!natural(await names(p)));check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // Clothes, hair and the body stay when the movement changes.
 await step(p,'Character');await p.click('#costume button >> nth=4');await settled(p);const look=await p.evaluate(()=>localStorage.getItem('look-c06')),worn=await names(p);
 await turn(p,false);await said(p,'Natural movement is off.');const now=await names(p),extra=worn.filter(n=>!now.includes(n)&&n);
 check('the same clothes',await p.evaluate(()=>localStorage.getItem('look-c06'))===look&&extra.every(n=>/^mesh_under-/.test(n)),extra);
 await step(p,'Motion');await p.click('#duets button >> nth=0');await p.waitForFunction(()=>!document.querySelector('[aria-busy=true]'));await settled(p);
 await turn(p,true);await said(p,'Natural movement is on.');check('two people change together',(await p.$eval('#take',e=>e.textContent)).includes('/'),await status(p));
 check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // Without a connection: the person stays, and the switch says what is true.
 await p.route('**/c06.glb',r=>r.abort());await turn(p,false);await said(p,'Could not change the movement. Please retry.');check('a file that is missing leaves everything as it was',await pressed(p,'#natural')==='On'&&await p.evaluate(()=>localStorage.getItem('natural'))==='on');
 await p.unroute('**/c06.glb');await turn(p,false);await said(p,'Natural movement is off.');check('and the next try works',await pressed(p,'#natural')==='Off');await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);await p.waitForTimeout(1200);
 // A color, the glasses and the face, changed while the switch is still loading, are on the person who comes.
 const go=await hold(p,'**/c06.glb');await turn(p,false);await p.waitForTimeout(150);
 const red=()=>p.evaluate(()=>{const e=document.getElementById('color-shirt');e.value='#ff0000';e.oninput({target:e})}),shot=async()=>{await p.waitForTimeout(700);const s=(await p.locator('#shot canvas').screenshot()).toString('base64');return p.evaluate(async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const d=new OffscreenCanvas(300,300).getContext('2d');d.drawImage(i,0,0,300,300);return [...d.getImageData(0,0,300,300).data]},s)};await p.addStyleTag({content:'#status{visibility:hidden}'});const plain=await shot();
 await red();await p.evaluate(()=>{document.querySelectorAll('#glasses button')[1].click();const j=document.getElementById('face-jaw');j.value=100;j.oninput();j.onchange()});go();await said(p,'Natural movement is off.');const one=await shot();await red();const two=await shot(),far=(a,b)=>a.filter((v,i)=>Math.abs(v-b[i])>24).length;
 check('a look chosen in the meantime is on the screen',far(plain,two)>2000&&far(one,two)<40,[far(plain,two),far(one,two)]);check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh(),go=await hold(p,'**/m02.glb');await p.goto(URL0+'#men');await p.waitForFunction(()=>/M01/.test(document.getElementById('take').textContent)).catch(()=>{});await p.waitForTimeout(1800);
 // Two people from a link: the first one is there and the second one not yet.
 await p.evaluate(()=>[...document.querySelectorAll('#natural button')].find(b=>b.textContent==='Off').click());await p.waitForTimeout(400);go();await loaded(p);await settled(p);await p.waitForTimeout(600);
 const seen=[await p.$eval('#take',e=>e.textContent),await status(p)];check('two people who are on the way come both',/M01.*M02|M02.*M01/.test(seen[0])&&!/^Could not/.test(seen[1]),seen);check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.route('**/*.figure',r=>r.abort());await p.goto(URL0+'#m01');await loaded(p);await p.waitForTimeout(1500);
 check('a person dances without the files that come later',await p.$eval('#play',b=>!b.disabled)&&!p.errs.length,p.errs);check('and can be saved',(await names(p)).includes('mesh_teeth'));await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 const park=ready(await p.context().newPage()),asked=[];await park.goto(URL0+'explore.html#c06');await park.waitForFunction(()=>/WASD/.test(document.getElementById('tip').textContent)&&!document.getElementById('tip').hidden);await park.waitForTimeout(500);
 const story=ready(await p.context().newPage()),parts=[];await story.goto(URL0+'story.html');await story.waitForFunction(()=>!document.getElementById('play').disabled);
 const list=out=>r=>{const f=r.url().split('/').pop();if(f.includes('.'))out.push(f)};park.on('request',list(asked));story.on('request',list(parts));
 await p.bringToFront();await turn(p,false);await said(p,'Natural movement is off.');await park.waitForTimeout(2500);
 check('Explore follows in its own window',asked.some(f=>/^c06(-lite)?\.glb/.test(f)),asked);check('the story changes the grown-ups and leaves the children',parts.some(f=>/^c06(-lite)?\.glb/.test(f))&&!parts.some(f=>/^k\d\d/.test(f)),parts);
 check('no errors',!p.errs.length&&!park.errs.length&&!story.errs.length,[p.errs,park.errs,story.errs]);await p.context().close()}
{const p=await fresh({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('blocked')};Storage.prototype.getItem=()=>{throw Error('blocked')}});await p.goto(URL0+'#a06');await loaded(p);
 await turn(p,false);await said(p,'Natural movement is off.');check('works without storage, on a small screen',await pressed(p,'#natural')==='Off'&&!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);await step(p,'Save');const data=JSON.parse(await file(p,'#saveProject'));p.on('dialog',d=>d.accept());await step(p,'Face');
 // A dance that has gone two metres already, opened while the face is near.
 await p.setInputFiles('#projectFile',{name:'a.studio.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...data,id:'s06',style:{},shape:{},move:'Salsa',time:2.67}))});await said(p,'Project opened · press Play to preview.');await p.waitForTimeout(300);
 const seen=()=>p.evaluate(()=>{const r=document.querySelector('#shot canvas').getBoundingClientRect(),l=[...document.querySelectorAll('#circles i')].filter(i=>!i.hidden).map(i=>{const b=i.getBoundingClientRect();return [(b.x+b.width/2-r.x)/r.width,(b.y+b.height/2-r.y)/r.height]});return [l.length,...[0,1].map(k=>+(l.reduce((s,q)=>s+q[k],0)/l.length).toFixed(2))]}),[n,x,y]=await seen();
 check('a project with a dance that travels opens with the face in sight',n>5&&Math.abs(x-.5)<.12&&Math.abs(y-.5)<.2,[n,x,y]);check('no errors',!p.errs.length,p.errs);await p.context().close()}
}catch(e){failed++;console.log('FAIL '+e.message.split('\n')[0])}
await browser.close();process.exitCode=failed?1:0;
