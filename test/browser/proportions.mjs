/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Natural proportions in the real page, on a desktop and on phones: sliders, the button, Undo, projects, body modes,
// clothes and hair, a page that is loaded again, and the texts of all languages inside their buttons.
// npm run build, npm start, then: node test/browser/proportions.mjs [http://127.0.0.1:4173/] [folder for pictures]
// PLAYWRIGHT names a folder that has playwright-core.
import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
const {chromium}=createRequire((process.env.PLAYWRIGHT||process.cwd())+'/package.json')('playwright-core');
const URL0=process.argv[2]||'http://127.0.0.1:4173/',shots=process.argv[3],browser=await chromium.launch({channel:'chromium',headless:true,args:(process.env.BROWSER_ARGS||'').split(' ').filter(Boolean)});
let failed=0;const check=(name,ok,info='')=>{if(!ok)failed++;console.log((ok?'ok   ':'FAIL ')+name+(info===''||ok&&typeof info!=='string'?'':'  '+JSON.stringify(info)))};
const fresh=async(more={})=>{const p=await (await browser.newContext({viewport:{width:1366,height:768},acceptDownloads:true,...more})).newPage();await p.addInitScript(()=>{if(!localStorage.getItem('detail'))localStorage.setItem('detail','{"set":"light"}')});p.setDefaultTimeout(20000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>m.type()==='error'&&p.errs.push(m.text().slice(0,200)));p.on('dialog',d=>d.accept());return p};
const loaded=p=>p.waitForFunction(()=>!document.getElementById('play').disabled&&!document.getElementById('shot').classList.contains('waiting'));
const settled=p=>p.waitForFunction(()=>!document.getElementById('status').textContent.endsWith('…')&&!document.querySelector('[aria-busy=true]'));
const step=(p,name)=>p.click(`[data-panel="${name}"]`),pressed=(p,box)=>p.$eval(box,b=>b.querySelector('[aria-pressed=true]')?.textContent??null);
const body=p=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#bodyPanel input[type=range]')].map(i=>[i.id.slice(4),+i.value]))),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/** The sliders that are elsewhere now. */
const moved=(a,b)=>Object.keys(a).filter(k=>a[k]!==b[k]),BUST=['cupsize','bustHeight','bustSpacing','muscle','proportions','shoulderMuscle'];
/** Arrow keys on a slider: each press is a whole change, as with a finger. */
const keys=async(p,k,times,key='ArrowRight')=>{await p.$eval('#fit-'+k,i=>{const part=[...document.querySelectorAll('#partSliders>div')].find(d=>d.contains(i));if(part?.hidden){const n=[...part.parentElement.children].indexOf(part);document.querySelectorAll('#parts button')[n].click()}});await p.focus('#fit-'+k);for(let i=0;i<times;i++)await p.keyboard.press(key)};
/** A quick change of a slider, in one step of Undo. */
const drag=(p,k,...values)=>p.$eval('#fit-'+k,(i,values)=>{for(const v of values){i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))}i.dispatchEvent(new Event('change',{bubbles:true}))},values);
/** Detail is light here: fine hair and skin come later than the person and would change the picture. The character as a number, without the texts that lie over it. */
const picture=async p=>{await p.evaluate(()=>new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f))));return createHash('md5').update(await p.locator('#shot canvas').screenshot({style:'#status,#take,#dock,#lyrics,#circles{visibility:hidden!important}'})).digest('hex')};
const file=async(p,button)=>{await step(p,'Save');const [d]=await Promise.all([p.waitForEvent('download',{timeout:60000}),p.click(button)]);return d.path()};
const box=(p,s)=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,shown:!!e.offsetParent}});
const shot=async(p,name)=>{if(shots)await p.screenshot({path:shots+'/'+name+'.png'})};
try{
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);await step(p,'Body');const first=await body(p);
 check('off at first',await pressed(p,'#proportions')==='Off');const kept=await p.evaluate(()=>Object.keys(localStorage));check('nothing is kept before somebody touches it',!kept.some(k=>k.startsWith('natural-body')),kept);
 for(const b of ['#proportions button >> nth=0','#proportions button >> nth=1','#newBody']){const r=await box(p,b);check(b+' is large enough',r.w>=44&&r.h>=44&&r.shown,r)}
 check('one Undo on a large screen, always in sight',!(await box(p,'#undoNew')).shown&&await p.$eval('#undoBody',e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));
 check('no body, nothing to undo',await p.$eval('#undoBody',b=>b.disabled));await shot(p,'desktop-start');
 await keys(p,'weight',12);let now=await body(p);check('off: only the slider itself',same(moved(first,now),['weight']),moved(first,now));for(let i=0;i<12;i++)await p.click('#undoBody');check('and back',same(await body(p),first));
 await p.click('#proportions button:has-text("On")');check('the switch moves nothing',same(await body(p),first));
 await keys(p,'weight',30);now=await body(p);const others=moved(first,now).filter(k=>k!=='weight');check('others follow',others.length>=5&&others.includes('neckGirth')&&!others.some(k=>BUST.includes(k)),others.join(' '));check('the number beside a slider that followed',await p.$eval('#fit-neckGirth',i=>i.nextElementSibling.textContent===i.value+'%'));
 await keys(p,'weight',30,'ArrowLeft');check('there and back is the same body',same(await body(p),first));
 // With the mouse, as one step of Undo.
 await p.$eval('#fit-height',i=>i.scrollIntoView({block:'center'}));const r=await box(p,'#fit-height');const undo=await p.$eval('#undoBody',b=>b.disabled);await p.mouse.move(r.x+r.w/2,r.y+r.h/2);await p.mouse.down();for(let i=1;i<9;i++)await p.mouse.move(r.x+r.w/2+i*9,r.y+r.h/2);await p.mouse.up();now=await body(p);check('taller by mouse: longer bones, the same girths',now.height>30&&now.thighLength>=0&&now.waist===first.waist&&now.weight===first.weight,moved(first,now).map(k=>k+' '+now[k]).join(' '));
 await p.focus('#fit-height');await p.keyboard.press('Control+z');check('Ctrl+Z takes it back in one step',same(await body(p),first));
 const before=await picture(p),seen=new Set([before]);for(let i=0;i<5;i++){await p.click('#newBody');seen.add(await picture(p))}check('five taps, five pictures',seen.size===6,seen.size);check('it says how to go back',(await p.$eval('#status',e=>e.textContent)).includes('Undo'));
 now=await body(p);check('bust and muscle stay',BUST.every(k=>now[k]===first[k]));check('no body type is marked',await pressed(p,'#buildPreset')===null);await shot(p,'desktop-new');
 const project=await file(p,'#saveProject'),text=readFileSync(project,'utf8');check('the project holds the body and nothing else about it',JSON.parse(text).shape.shinLength===(now.shinLength||undefined)&&!/natural|held/.test(text));
 const glb=readFileSync(await file(p,'#glb'));check('and it can be saved as a 3D file',glb.toString('latin1',0,4)==='glTF'&&glb.length>1e6,glb.length);
 await step(p,'Body');for(let i=0;i<5;i++)await p.click('#undoBody');check('five times Undo',same(await body(p),first));check('and the first picture again',await picture(p)===before);
 await p.setInputFiles('#projectFile',project);await p.waitForFunction(()=>document.getElementById('status').textContent.startsWith('Project opened'));check('the project brings the body back',same(await body(p),now),moved(now,await body(p)));
 await step(p,'Body');await p.click('#buildPreset button:has-text("Balanced")');check('body types work as before',same(await body(p),first)&&await pressed(p,'#buildPreset')==='Balanced');
 await drag(p,'shinLength',10,30);await drag(p,'waist',50);now=await body(p);await p.reload();await loaded(p);await step(p,'Body');check('after loading again: the switch and the body',await pressed(p,'#proportions')==='On'&&same(await body(p),now));
 await drag(p,'thighLength',50);const more=await body(p);check('what was set by hand still stays',more.shinLength===30&&more.waist===50&&more.upperArmLength!==now.upperArmLength,moved(now,more));
 // Somebody else has a body of their own.
 await step(p,'Character');await p.click('#cast button:has-text("M02")');await p.waitForFunction(()=>document.getElementById('take').textContent.includes('M02'));await settled(p);await step(p,'Body');const man=await body(p);await p.click('#newBody');const changed=await body(p);check('a man, too',moved(man,changed).length>8);
 await step(p,'Character');await p.click('#cast button:has-text("A06")');await p.waitForFunction(()=>document.getElementById('take').textContent.includes('A06'));await settled(p);check('and nobody else changes',same(await body(p),more));
 check('no errors',!p.errs.length,p.errs);await p.context().close()}
{const p=await fresh();await p.goto(URL0+'#a06');await loaded(p);
 // All that somebody can wear, with a new body in each.
 const wear=async(name,act)=>{await step(p,'Character');await act();await settled(p);await step(p,'Body');const a=await picture(p);for(let i=0;i<2;i++)await p.click('#newBody');await drag(p,'hipWidth',44);await drag(p,'height',-50);const b=await picture(p);check(name+' follows a new body',a!==b&&!p.errs.length,p.errs);p.errs.length=0};
 await p.evaluate(()=>localStorage.setItem('natural-body','on'));await p.reload();await loaded(p);
 await wear('the other kit',()=>p.click('#outfit button:has-text("Jersey")'));await wear('the hair of somebody else',()=>p.click('#haircut button:has-text("Ponytail")'));await wear('the tank top',()=>p.click('#outfit button:has-text("Tank")'));
 await wear('other hair',()=>p.click('#haircut button:has-text("Long curls")'));await wear('a costume',()=>p.click('#costume button:has-text("Kimono")'));await wear('an own design',()=>p.click('#ideas button >> nth=2'));
 // An outfit from the library, when the server has it (LIBRARY=its folder).
 await step(p,'Character');await p.$eval('#library',e=>e.scrollIntoView());const card=await p.waitForSelector('#library button',{timeout:4000}).catch(()=>null);p.errs.length=0;if(card)await wear('an outfit from the library',()=>card.click());else console.log('     (no library here)');
 for(const mode of ['White Clay','Android','Human']){await step(p,'Body');await p.click(`#bodyMode button:has-text("${mode}")`);await settled(p);const a=await body(p),x=await picture(p);await p.click('#newBody');check(mode+': a new body',!same(a,await body(p))&&x!==await picture(p)&&!p.errs.length,p.errs)}
 // Two people beside each other, a dance, and natural movement off and on: the body stays.
 const now=await body(p);await p.click('#compare');await settled(p);await step(p,'Motion');await p.click('#natural button:has-text("Off")');await p.waitForFunction(()=>document.getElementById('status').textContent==='Natural movement is off.');await p.click('#natural button:has-text("On")');await p.waitForFunction(()=>document.getElementById('status').textContent==='Natural movement is on.');
 await p.click('#dances button >> nth=1');await p.waitForTimeout(500);await step(p,'Body');await p.click('#newBody');await p.click('#undoBody');check('the body stays while people dance side by side',same(await body(p),now)&&!p.errs.length,p.errs);
 const park=await p.context().newPage(),errs=[];park.on('pageerror',e=>errs.push(e.message));await park.goto(URL0+'explore.html#c06');await park.waitForFunction(()=>/WASD/.test(document.getElementById('tip').textContent)&&!document.getElementById('tip').hidden);check('Explore opens with this body',!errs.length,errs);
 await park.goto(URL0+'story.html');await park.waitForFunction(()=>!document.getElementById('play').disabled);check('the Family Story has no body controls',!await park.$('#newBody,#proportions,[id^=fit-]')&&!errs.length,errs);await p.context().close()}
for(const [name,viewport] of [['phone',{width:390,height:844}],['small',{width:360,height:640}],['flat',{width:844,height:390}]]){
 const p=await fresh({viewport,isMobile:true,hasTouch:true,deviceScaleFactor:2});await p.goto(URL0+'#a08');await loaded(p);await p.tap('[data-panel="Body"]');
 await p.$eval('#naturalBody',e=>e.scrollIntoView({block:'start'}));const [a,b]=[await box(p,'#newBody'),await box(p,'#undoNew')];
 check(name+': Undo beside the button',b.shown&&Math.abs(a.y-b.y)<2&&b.x>a.x+a.w-1&&a.w>b.w,[a,b]);check(name+': large enough for a thumb',[a,b,await box(p,'#proportions button >> nth=0')].every(r=>r.h>=44&&r.w>=44),[a,b]);
 const first=await body(p);await p.tap('#proportions button:has-text("On")');await p.tap('#newBody');await p.tap('#newBody');check(name+': the character is in sight while tapping',await p.evaluate(()=>{const s=document.getElementById('shot').getBoundingClientRect(),n=document.getElementById('newBody').getBoundingClientRect();return s.height>120&&s.bottom>60&&s.top<innerHeight-60&&n.top<innerHeight}));await shot(p,name);
 check(name+': a new body',moved(first,await body(p)).length>8);await p.tap('#undoNew');await p.tap('#undoNew');check(name+': and back',same(await body(p),first)&&await p.$eval('#undoNew',e=>e.disabled));
 for(const lang of ['en','fr','ja','ko','vi','es','pt','zh']){
  await p.selectOption('#language',lang);await p.waitForTimeout(60);
  const bad=await p.evaluate(()=>[...document.querySelectorAll('#naturalBody h2,#naturalBody p,#naturalBody button')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+3||e.getBoundingClientRect().right>innerWidth+1).map(e=>e.textContent)),text=await p.$eval('#newBody',e=>e.textContent);
  check(`${name}: ${lang} fits`,!bad.length&&(lang==='en')===(text==='New natural body'),[text,...bad]);if(lang==='fr'||lang==='vi')await shot(p,name+'-'+lang);
 }
 check(name+': the page does not move sideways',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));check(name+': no errors',!p.errs.length,p.errs);await p.context().close()}
}catch(e){failed++;console.log('FAIL '+e.message.split('\n')[0]+(e.stack.match(/proportions\.mjs:\d+/)||[''])[0])}
await browser.close();process.exitCode=failed?1:0;
