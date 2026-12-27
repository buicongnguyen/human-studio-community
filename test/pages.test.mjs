/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Who is in the memory while somebody uses the pages. The scripts of the pages run as they are; only the people are made of nothing.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {stage,none} from './stage.mjs';
import * as change from '../src/change.js';
import * as catalog from '../src/catalog.js';
import * as motion from '../src/motion.js';
const rest=(ms=1)=>new Promise(f=>setTimeout(f,ms)),{goOn}=change;
/** Somebody made of nothing. `alive` has all who were not let go. */
function crowd(){
 const alive=new Set(),built=[],never=new Set();let busy=0;const make=async(src,style,how)=>{
  busy++;try{for(let step=0;step<3;step++){await rest();goOn(how)}if(never.has(src)||people.refuse?.(src,style))throw Error('no connection')}finally{busy--}
  const one=Object.assign(none(),{src,style,natural:null,complete:null,builtWith:people.with,dispose(){assert.ok(alive.delete(one),src+' leaves twice')}});
  alive.add(one);people.most=Math.max(people.most||0,alive.size);built.push(src);return one};
 const people={with:'',never,alive,built,make,async calm(){do await rest(5);while(busy);await rest(5)},names:()=>[...alive].map(c=>c.src).sort()};return people;
}
const usual=(people,hooks,wrong)=>({addEventListener:(type,act)=>((hooks.heard??={})[type]??=[]).push(act),...change,...catalog,...motion,ready:async()=>{},whenLeft:(_,h)=>{Object.assign(hooks,h);return ()=>false},unload:()=>{hooks.unloaded=(hooks.unloaded||0)+1},builtWith:()=>people.with,isNatural:()=>true,level:()=>'light',detail:()=>'light',
 savedStyle:()=>({}),bodyOf:()=>'human',routine:()=>null,console:{...console,error:e=>wrong.push(e)},dressed:people.make});
async function studio(more={},early=false){
 const people=crowd(),hooks={},wrong=[],p=await stage('app.js',{...usual(people,hooks,wrong),character:src=>people.make('file'),spare:()=>1,libraryId:()=>null,roles:pair=>pair,...more},['characters','select','which','comparing','pairs','change','renew','files','changeLook','looks','visiting','gone','show','draw','fillSkin','song','recording','asked','perform','setMove','realistic','vacant']);
 const wait=async()=>{for(let i=0;i<600&&(p.change.now||i<8);i++)await rest();assert.equal(p.change.now,null,'nothing is loading any more')};
 if(!early)await wait();return {people,...people,p,hooks,wrong,wait,shown:()=>p.characters.filter(Boolean).map(c=>c.src).sort()};
}
test('Studio: one person more than is shown stays, or nobody, also after everybody has been there',async()=>{
 for(const spare of [1,0]){
  const s=await studio({spare:()=>spare});
  for(let i=3;i<11;i++){await s.p.select(i);assert.deepEqual(s.names(),s.shown(),'nobody is lost sight of');assert.ok(s.alive.size<=1+spare,s.names().join())}
  assert.equal(s.p.which,10);assert.deepEqual(s.wrong,[]);
 }
});
test('Studio: eight quick presses build one person to the end',async()=>{
 const s=await studio(),before=s.built.length;for(let i=3;i<11;i++){s.p.select(i);await rest()}await s.wait();
 assert.equal(s.p.which,10);assert.equal(s.built.length,before+1,s.built.join());assert.deepEqual(s.names(),s.shown());assert.ok(s.alive.size<=2);assert.deepEqual(s.wrong,[]);
});
test('Studio: a press while the graphics learn somebody leaves nobody behind',async()=>{
 let hold,go;const s=await studio({ready:()=>hold});hold=new Promise(f=>go=f);
 s.p.select(5);while(!s.built.includes(catalog.codes[2]+'.glb'))await rest();hold=null;const last=s.p.select(6);go();await last;await s.wait();
 assert.equal(s.p.which,6);assert.deepEqual(s.names(),s.shown());
});
test('Studio: a page that is left holds nobody, and everybody who was shown is there on return',async()=>{
 for(const pair of [false,true]){
  const s=await studio();await s.p.select(6);await s.p.select(4,pair);const shown=(pair?s.p.pairs[4]:[4]).map(i=>catalog.codes[i-3]+'.glb').sort();
  for(let visit=1;visit<3;visit++){
   s.hooks.free();assert.equal(s.alive.size,0,'nobody stays');assert.equal(s.hooks.unloaded,visit);
   s.hooks.again();await s.wait();assert.deepEqual(s.names(),shown);assert.deepEqual(s.shown(),shown);assert.deepEqual([s.p.which,s.p.comparing],[4,pair]);
  }
  assert.deepEqual(s.wrong,[]);
 }
});
test('Studio: who was still loading when the page was left comes on return',async()=>{
 const s=await studio();s.p.select(8);await rest();s.hooks.free();await s.calm();assert.equal(s.alive.size,0,'a build that ends later stays away');
 s.hooks.again();await s.wait();assert.equal(s.p.which,8);assert.deepEqual(s.names(),s.shown());assert.ok(s.p.characters[8]);
});
test('Studio: the person of before stays until the next one is there, also when that one never comes',async()=>{
 const s=await studio(),[first,,third]=catalog.codes.map(c=>c+'.glb'),coming=s.p.select(5);await rest();assert.ok(s.names().includes(first),'the screen is not empty meanwhile');await coming;
 s.never.add('m01.glb');await s.p.select(catalog.codes.indexOf('m01')+3);assert.equal(s.p.which,5);assert.ok(s.names().includes(third));assert.equal(s.wrong.length,1);assert.deepEqual(s.names(),s.shown());
});
test('Studio: another detail that comes for one of two people only changes nobody and leaves nobody behind',async()=>{
 const s=await studio();await s.p.select(4,true);const before=s.names(),two=s.p.pairs[4].map(i=>s.p.characters[i]);s.never.add(before[1]);s.people.with='hair';await s.p.renew();await s.wait();
 assert.deepEqual(s.names(),before);assert.deepEqual(s.p.pairs[4].map(i=>s.p.characters[i]),two);assert.equal(s.wrong.length,1);
 s.never.clear();s.p.select(4,true);await s.wait();s.people.with='brows';await s.p.renew();await s.wait();assert.deepEqual(s.names(),before);assert.ok([...s.alive].every(c=>c.builtWith==='brows'));
});
test('Studio: a person from an own file comes back from that file',async()=>{
 const s=await studio();s.p.files.set(3,{arrayBuffer:async()=>new ArrayBuffer(8)});for(const i of [4,5,3])await s.p.select(i);assert.ok(s.names().includes('file'));
 s.hooks.free();assert.equal(s.alive.size,0);s.hooks.again();await s.wait();assert.deepEqual(s.names(),['file']);assert.deepEqual(s.wrong,[]);
});
test('Studio: lost graphics are told, and Automatic goes down only when it happens again',async()=>{
 let asked=0;const s=await studio({tooMuch:()=>{asked++;return true}}),canvas=s.p.$('#shot canvas'),status=()=>s.p.$('status').textContent;
 canvas.say('webglcontextlost');assert.match(status(),/^The 3D picture stopped/);canvas.say('webglcontextrestored');assert.equal(status(),'The 3D picture is back.');assert.equal(asked,0);
 canvas.say('webglcontextlost');canvas.say('webglcontextrestored');assert.equal(asked,1);s.hooks.failed();assert.match(status(),/^The 3D picture stopped/);
});
// Somebody comes back, and the person cannot be loaded. `s.on()` is the moment when the connection is there again.
async function lost(more){
 const s=await studio(more);s.on=()=>{for(const act of s.hooks.heard.online)act()};await s.p.select(6);const file=s.p.characters[6].src;s.hooks.free();s.never.add(file);s.hooks.again();await s.wait();await s.calm();
 assert.equal(s.alive.size,0);assert.equal(s.p.gone,true);assert.match(s.p.$('status').textContent,/^Could not load/);assert.equal(s.p.$('play').disabled,true);return Object.assign(s,{file});
}
test('Studio: without a connection on return nothing else changes, and the person comes with the connection',async()=>{
 let switched=0;const s=await lost({setNatural:()=>{switched++}}),tries=s.wrong.length;await rest(30);assert.equal(s.wrong.length,tries,'it does not try again and again');assert.ok(tries<=2);assert.equal(switched,0,'Natural movement stays as it was');
 s.on();await s.wait();assert.equal(s.alive.size,0);s.never.clear();s.on();await s.wait();assert.deepEqual(s.names(),[s.file]);assert.equal(s.p.gone,false);assert.equal(s.p.$('play').disabled,false);assert.equal(s.p.which,6);
 const before=s.built.length;s.on();await s.wait();assert.equal(s.built.length,before,'later connections change nothing');
});
test('Studio: another person can be chosen when the one of before does not come back',async()=>{
 const s=await lost();await s.p.select(7);await s.wait();assert.equal(s.p.which,7);assert.equal(s.p.gone,false);assert.deepEqual(s.names(),s.shown());assert.equal(s.p.$('play').disabled,false);
 // And one that does not come either leaves the page as it is.
 const t=await lost();t.never.add(catalog.codes[4]+'.glb');await t.p.select(7);await t.wait();assert.equal(t.p.which,6);assert.equal(t.p.gone,true);assert.ok(!t.p.$('shot').classList.contains('preview'),'no picture of the first visit');t.never.clear();t.on();await t.wait();assert.deepEqual(t.names(),[t.file]);
});
test('Studio: a look that was on its way when the page was left comes on return, and so does one that is chosen meanwhile',async()=>{
 const wears=s=>s.p.characters[s.p.which]?.style.outfit;
 let s=await studio();await s.p.select(6);s.p.changeLook({outfit:'kimono'});await rest();s.hooks.free();await s.calm();assert.equal(s.alive.size,0);s.hooks.again();await s.wait();await s.calm();assert.equal(wears(s),'kimono');assert.equal(s.p.looks[3].outfit,'kimono');assert.deepEqual(s.names(),s.shown());
 // Left twice before the look could start again.
 s=await studio();await s.p.select(6);s.p.changeLook({outfit:'kimono'});await rest();for(let i=0;i<2;i++){s.hooks.free();s.hooks.again();await rest()}await s.wait();await s.calm();assert.equal(wears(s),'kimono');
 // A photo that is ready while the person is on the way back.
 s=await studio();await s.p.select(6);s.hooks.free();s.hooks.again();await rest();s.p.changeLook({outfit:'tank'});s.p.changeLook({outfit:'santa'});await s.wait();await s.calm();assert.equal(wears(s),'santa');assert.deepEqual(s.names(),s.shown());
 // Somebody else is chosen after the look, so the look is not wanted any more.
 s=await studio();await s.p.select(6);s.p.changeLook({outfit:'kimono'});await rest();s.hooks.free();s.hooks.again();await rest();s.p.select(7);await s.wait();await s.calm();assert.equal(s.p.which,7);assert.equal(wears(s),undefined);s.hooks.free();s.hooks.again();await s.wait();await s.calm();assert.equal(wears(s),undefined);
 // Without a connection it waits, too.
 s=await lost();s.p.changeLook({outfit:'kimono'});await s.wait();s.never.clear();s.on();await s.wait();await s.calm();assert.equal(wears(s),'kimono');
});
test('Studio: two people who were loading, and the first person of all, come on return with all that was asked for',async()=>{
 let s=await studio();await s.p.select(4);s.p.select(4,true,[4,9]);await rest();s.hooks.free();await s.calm();s.hooks.again();await s.wait();assert.equal(s.p.comparing,true);assert.deepEqual([...s.p.pairs[4]],[4,9]);assert.deepEqual(s.names(),s.shown());assert.equal(s.alive.size,2);
 // The page is left before anybody has come. The link asks for an outfit of the library.
 const search='?outfit=hero',libraryId=v=>v?.startsWith?.('library:')?v.slice(8):null;s=await studio({libraryId,withMode:style=>style,URLSearchParams,location:{hash:'',search,pathname:'/',href:'http://web/'+search}},true);
 s.hooks.free();assert.equal(s.p.gone,false,'nobody was there');await s.calm();s.hooks.again();await s.wait();await s.calm();await s.wait();assert.equal(s.p.characters[3].style.outfit,'library:hero');assert.deepEqual(s.names(),s.shown());
});
test('Studio: what is out of reach is left out on return as well, and stays saved',async()=>{
 const libraryId=v=>v?.startsWith?.('library:')?v.slice(8):null,s=await studio({libraryId});await s.p.select(6);await s.p.changeLook({outfit:'library:hero'});assert.equal(s.p.characters[6].style.outfit,'library:hero');
 s.people.refuse=(src,style)=>libraryId(style?.outfit);s.hooks.free();s.hooks.again();await s.wait();assert.equal(s.p.characters[6].style.outfit,undefined);assert.equal(s.p.gone,false);assert.match(s.p.$('status').textContent,/^The outfit could not load/);assert.ok(s.p.visiting.has(6));
});
test('Studio: the picture waits for the person, and everybody who goes takes the air of a strike along',async()=>{
 const calmed=[],s=await studio({calm:(c,forGood)=>{if(forGood)calmed.push(c)}}),click=()=>s.p.$('savePicture').onclick();
 for(const id of ['capture','savePicture'])assert.equal(typeof s.p.$(id).onclick,'function');
 await s.p.select(6);const all=[...s.alive];s.hooks.free();assert.deepEqual(new Set(calmed.filter(c=>all.includes(c))),new Set(all));click();assert.match(s.p.$('status').textContent,/^Wait until/);s.hooks.again();await s.wait();click();assert.doesNotMatch(s.p.$('status').textContent,/^Wait until/);
});
test('Studio: two losses on two days say nothing about the device',async()=>{
 let asked=0,now=1e12;const s=await studio({tooMuch:()=>{asked++;return true},Date:{now:()=>now}}),canvas=s.p.$('#shot canvas'),lose=()=>{canvas.say('webglcontextlost');canvas.say('webglcontextrestored')};
 lose();now+=864e5;lose();assert.equal(asked,0);assert.equal(s.p.$('status').textContent,'The 3D picture is back.');now+=6e4;lose();assert.equal(asked,1);
});
test('Studio: who is let go does not stand in the scene any more',async()=>{
 const inside=new Set(),scene=Object.assign(none(),{add(...l){for(const o of l)inside.add(o)},remove(...l){for(const o of l)inside.delete(o)}}),gone=[];
 const s=await studio({T:Object.assign(none(),{Scene:function(){return scene}}),calm:(c,forGood)=>{if(forGood)gone.push(c)}});
 for(const i of [4,5,6])await s.p.select(i);s.hooks.free();s.hooks.again();await s.wait();
 assert.ok(gone.length>3);for(const c of gone)assert.ok(!inside.has(c.root),c.src+' is still drawn');for(const c of s.alive)assert.ok(inside.has(c.root),c.src);
});
test('Studio: on return a near view looks at the person again, a camera that was turned by hand stays, and an own file gets no skin',async()=>{
 for(const view of ['Head',null]){
  const picks=[],seen=[],filled=[];let sizes=0;const s=await studio({createRenderer:()=>Object.assign(none(),{setSize(){sizes++}}),choices:el=>{const c=Object.assign(none(),{value:null});picks.push([el,c]);return c}});
  s.p.files.set(3,{arrayBuffer:async()=>new ArrayBuffer(8)});await s.p.select(3);picks.find(([el])=>el===s.p.$('view'))[1].value=view;s.p.show=v=>seen.push(v);s.p.fillSkin=i=>filled.push(i);
  s.hooks.free();const before=sizes;s.hooks.again();await s.wait();assert.deepEqual(s.names(),['file']);assert.deepEqual(seen,view?[view]:[]);assert.ok(sizes>before,'the size is set, and the picture drawn');assert.deepEqual(filled,[]);
 }
});
test('Studio: a look that came back once is not asked for again',async()=>{
 const wears=s=>s.p.characters[s.p.which]?.style.outfit,back=async s=>{s.hooks.free();s.hooks.again();await s.wait();await s.calm();await s.wait()};
 // A later look counts.
 let s=await studio();await s.p.select(6);s.p.changeLook({outfit:'kimono'});await rest();await back(s);assert.equal(wears(s),'kimono');await s.p.changeLook({outfit:'tank'});await back(s);assert.equal(wears(s),'tank');
 // Somebody else was chosen, and then the first one again.
 s=await studio();await s.p.select(6);s.p.changeLook({outfit:'kimono'});await rest();s.hooks.free();s.hooks.again();await rest();await s.p.select(7);await s.p.select(6);await back(s);assert.equal(wears(s),undefined);
 // Nobody could come. A new look tries at once.
 s=await lost();s.never.clear();s.p.changeLook({outfit:'kimono'});await s.wait();await s.calm();await s.wait();assert.equal(wears(s),'kimono');assert.equal(s.p.gone,false);
});
test('Studio: no picture is saved before the first person has come, or when nobody could come back',async()=>{
 for(const open of [()=>studio({},true),lost]){const s=await open();s.p.$('status').textContent='';s.p.$('savePicture').onclick();assert.match(s.p.$('status').textContent,/^Wait until/);await s.wait()}
});
test('Studio: losses ten minutes apart are not counted together, and the last wish stays when nothing gets lighter',async()=>{
 let asked=0,now=1e12;const s=await studio({tooMuch:()=>{asked++;return false},Date:{now:()=>now}}),canvas=s.p.$('#shot canvas'),lose=()=>{canvas.say('webglcontextlost');canvas.say('webglcontextrestored')},wish=s.p.asked;
 lose();now+=6e5;lose();assert.equal(asked,0);now+=1e3;lose();assert.equal(asked,1);assert.equal(s.p.asked,wish);
});
test('Studio: a song and its recording stop when the page is left',async()=>{
 const said=[],s=await studio();s.p.song=Object.assign(none(),{active:true,pause(){said.push('pause')}});s.p.recording={recorder:{state:'recording',stop(){said.push('stop')}}};s.hooks.free();assert.deepEqual(said,['stop','pause']);
});
test('Studio: a body that is out of reach is left out, and the person comes as Human',async()=>{
 const {withMode}=await import('../src/project.js'),s=await studio({savedStyle:()=>({bodyMode:'android'}),bodyOf:(src,look)=>look?.bodyMode||'human',linkedMode:()=>null,withMode},true);s.people.refuse=(src,style)=>style?.bodyMode==='android';await s.wait();
 assert.ok(s.p.characters[3]);assert.equal(s.p.looks[0].bodyMode,undefined);assert.ok(s.p.visiting.has(3));assert.match(s.p.$('status').textContent,/^Could not load the Android body/);
});
test('Studio: while two people come again nothing is drawn, and a slider of the outfit changes nobody',async()=>{
 let panel;const s=await studio({outfitPanel:own=>{panel=own;return none()},routine:()=>({kind:'pair'}),travelled:(c,out)=>(assert.ok(c.root),out)});await s.p.select(4,true);s.hooks.free();assert.doesNotThrow(()=>s.p.draw());assert.doesNotThrow(()=>panel.live({}));s.hooks.again();await s.wait();assert.deepEqual(s.names(),s.shown());
});
test('Studio: the person of before goes before the next one is built, not after',async()=>{
 const s=await studio();await s.p.select(4);s.people.most=0;await s.p.select(5);assert.equal(s.people.most,2);
});
test('Studio: while nobody is there nothing can be chosen, and a press anywhere asks for the people again',async()=>{
 const desk=[{inert:false},{inert:false}],inert=()=>desk.map(e=>e.inert).join(),s=await studio({queried:q=>q.startsWith('.rail')?desk:null}),press=()=>{for(const act of s.hooks.heard.click)act()};
 assert.equal(inert(),'false,false');await s.p.select(6);const file=s.p.characters[6].src;s.hooks.free();assert.equal(inert(),'true,true');s.hooks.again();await s.wait();assert.equal(inert(),'false,false');
 press();await s.wait();const n=s.built.length;press();await s.wait();assert.equal(s.built.length,n,'a press changes nothing while everybody is there');
 s.hooks.free();s.never.add(file);s.hooks.again();await s.wait();assert.equal(inert(),'true,true');press();await s.wait();assert.equal(s.alive.size,0);s.never.clear();press();await s.wait();assert.equal(inert(),'false,false');assert.deepEqual(s.names(),[file]);
});
test('Studio: the first of two people who came back with a choice that failed is shown, and can play',async()=>{
 const s=await studio();await s.p.select(4);s.p.select(4,true,[4,9]);await rest();s.hooks.free();await s.calm();s.never.add(catalog.codes[6]+'.glb');const filled=[];s.p.fillSkin=i=>filled.push(i);s.hooks.again();await s.wait();await s.calm();await s.wait();
 assert.equal(s.p.gone,false);assert.equal(s.p.comparing,false);assert.equal(s.p.$('play').disabled,false);assert.deepEqual(s.names(),[catalog.codes[1]+'.glb']);assert.deepEqual(filled,[4]);
});
test('Studio: a move for two that was loading comes back with the move, and one that fails puts the old move back',async()=>{
 const kind=m=>m==='Hug'?{kind:'pair'}:null,s=await studio({routine:kind});await s.p.select(4);s.p.setMove('Walk');const done=s.p.perform('Hug');await rest();s.hooks.free();s.hooks.again();await done;await s.wait();await s.calm();assert.equal(s.p.comparing,true);assert.equal(s.p.realistic.move,'Hug');
 const t=await studio({routine:kind});await t.p.select(9);await t.p.select(4);t.p.setMove('Walk');t.never.add(catalog.codes[t.p.pairs[4].find(i=>i!==4)-3]+'.glb');await t.p.perform('Hug');await t.wait();assert.equal(t.p.realistic.move,'Walk');assert.equal(t.p.comparing,false);
});
test('Studio: a look that another tab saves while the person is coming back is worn',async()=>{
 let kept={};const s=await studio({savedStyle:()=>kept});await s.p.select(6);s.hooks.free();s.hooks.again();await rest();kept={outfit:'tank'};for(const act of s.hooks.heard.storage)act({key:'look-'+catalog.codes[3]});await s.wait();await s.calm();
 assert.equal(s.p.characters[6].style.outfit,'tank');assert.equal(s.p.gone,false);assert.deepEqual(s.names(),s.shown());
 // Also one of two people who had just been chosen.
 s.p.select(6,true,[6,9]);await rest();s.hooks.free();await s.calm();s.hooks.again();await rest();kept={outfit:'santa'};for(const act of s.hooks.heard.storage)act({key:'look-'+catalog.codes[3]});await s.wait();await s.calm();
 assert.equal(s.p.characters[6].style.outfit,'santa');assert.equal(s.p.comparing,true);assert.deepEqual(s.names(),s.shown());
});
test('Studio: who came before the graphics is drawn when they are there',async()=>{
 let n=0;const s=await studio({createRenderer:()=>Object.assign(none(),{render(){n++}})});await s.p.select(6);s.hooks.free();s.p.vacant(false);await s.p.select(7);n=0;s.hooks.again();assert.ok(n>0);await s.wait();assert.equal(s.p.which,7);
});
// ---- The other pages
test('Explore: the walker goes and comes, and quick choices build one',async()=>{
 const people=crowd(),hooks={},wrong=[],codes=catalog.codes,p=await stage('explore.js',{...usual(people,hooks,wrong),linkedMode:()=>({id:codes[0]}),location:{hash:'#'+codes[0],search:'',pathname:'/',href:'http://web/'}},['load','actor','current']);
 await p.load(codes[1]);await people.calm();assert.deepEqual(people.names(),[codes[1]+'.glb']);
 const before=people.built.length;for(const id of codes)p.load(id);await people.calm();assert.equal(people.built.length,before+1);assert.deepEqual(people.names(),[codes.at(-1)+'.glb']);
 hooks.free();assert.equal(people.alive.size,0);assert.equal(p.actor,null);assert.equal(hooks.unloaded,1);
 hooks.again();await people.calm();assert.deepEqual(people.names(),[codes.at(-1)+'.glb']);
 p.load(codes[2]);hooks.free();await people.calm();assert.equal(people.alive.size,0,'who was still loading stays away');assert.deepEqual(wrong,[]);
 hooks.again();await people.calm();assert.deepEqual(people.names(),[codes[2]+'.glb'],'and comes on return');
 hooks.free();people.never.add(codes[2]+'.glb');hooks.again();await people.calm();assert.equal(people.alive.size,0);people.never.clear();for(let i=0;i<2;i++){for(const act of hooks.heard.online)act();await people.calm();assert.deepEqual(people.names(),[codes[2]+'.glb'],'with the connection')}
});
test('Story: everybody goes and comes, with the own voice, and quick choices build one',async()=>{
 const people=crowd(),hooks={},wrong=[],cast=(id,dress,how)=>people.make(id,dress,how),kids=await import('../src/story/people.js'),script=await import('../src/story/script.js'),p=await stage('story/app.js',{...usual(people,hooks,wrong),...script,isChild:kids.isChild,children:kids.children,adults:kids.adults,costumes:{},adult:cast,child:cast},['people','cast','story','stop']);
 await people.calm();const all=p.people.map(q=>q.id).sort();assert.deepEqual(people.names(),all);const voice=p.story.lines[0].voice={seconds:1,buffer:{},curve:[]};
 const before=people.built.length,first=p.people[0];for(const id of ['c08','s06','s08']){first.id=id;p.cast(first)}await people.calm();assert.equal(people.built.length,before+1);assert.equal(people.alive.size,all.length);assert.ok(people.names().includes('s08'));
 hooks.free();assert.equal(people.alive.size,0);assert.equal(hooks.unloaded,1);assert.equal(p.story.lines[0].voice,voice);
 hooks.again();await people.calm();assert.equal(people.alive.size,all.length);assert.ok(p.people.every(q=>q.actor));
 p.cast(first);hooks.free();await people.calm();assert.equal(people.alive.size,0,'who was still loading stays away');assert.deepEqual(wrong,[]);
 people.never.add(first.id);hooks.again();await people.calm();assert.equal(people.alive.size,all.length-1);people.never.clear();const built=people.built.length;for(const act of hooks.heard.online)act();await people.calm();assert.equal(people.built.length,built+1,'only who is missing');assert.equal(people.alive.size,all.length);
});
test('Face Fit: the heads go when nothing is open, and stay with a photo or a face that is not saved',async()=>{
 const people=crowd(),hooks={},wrong=[],p=await stage('fit/app.js',{...usual(people,hooks,wrong),make:()=>people.make('head'),scene:none,savedStyle:()=>({})},['actors','photo','unsaved','busy']);
 await people.calm();assert.equal(people.alive.size,2);assert.equal(p.busy,false);
 for(const open of ['photo','unsaved']){const old=p[open];p[open]=open==='photo'?none():true;hooks.free();assert.equal(people.alive.size,2,open);hooks.again();await people.calm();assert.equal(people.built.length,2);p[open]=old}
 hooks.free();assert.equal(people.alive.size,0);hooks.again();assert.equal(p.busy,true,'nothing can be chosen until they are there');await people.calm();assert.equal(people.alive.size,2);assert.equal(p.busy,false);assert.deepEqual(wrong,[]);
 // Without a connection they come later, also when the page is left once more in between.
 people.refuse=()=>true;hooks.free();hooks.again();await people.calm();assert.equal(people.alive.size,0);hooks.free();people.refuse=null;hooks.again();await people.calm();assert.equal(people.alive.size,2);assert.equal(p.busy,false);
 people.refuse=()=>true;hooks.free();hooks.again();await people.calm();people.refuse=null;for(const act of hooks.heard.online)act();await people.calm();assert.equal(people.alive.size,2);assert.equal(p.busy,false);
});
test('Explore, Story and Face Fit: a connection that comes back starts nothing that is there or on its way, and what is running stops when the page is left',async()=>{
 const codes=catalog.codes,on=hooks=>{for(const act of hooks.heard.online)act()};
 {const people=crowd(),hooks={},p=await stage('explore.js',{...usual(people,hooks,[]),linkedMode:()=>({id:codes[0]}),location:{hash:'#'+codes[0],search:'',pathname:'/',href:'http://web/'}},['load']);
  await people.calm();const n=people.built.length;on(hooks);await people.calm();assert.equal(people.built.length,n);
  // Who could not come is not asked for later.
  people.never.add(codes[3]+'.glb');await p.load(codes[3]);people.never.clear();hooks.free();hooks.again();await people.calm();assert.deepEqual(people.names(),[codes[0]+'.glb']);
  hooks.failed();assert.match(p.$('tip').textContent,/^Graphics interrupted/);assert.equal(p.$('tip').hidden,false);p.$('canvas').say('webglcontextrestored');assert.equal(p.$('tip').hidden,true)}
 {const people=crowd(),hooks={},cast=(id,dress,how)=>people.make(id,dress,how),kids=await import('../src/story/people.js'),script=await import('../src/story/script.js'),p=await stage('story/app.js',{...usual(people,hooks,[]),...script,isChild:kids.isChild,children:kids.children,adults:kids.adults,costumes:{},adult:cast,child:cast},['people','stop','recorder']);
  await people.calm();const n=people.built.length;hooks.free();hooks.again();const coming=p.people.map(q=>q.wanted);on(hooks);assert.deepEqual(p.people.map(q=>q.wanted),coming);await people.calm();assert.equal(people.built.length,n+p.people.length);p.recorder=none();hooks.free();assert.equal(p.stop.cancel,true);hooks.failed();assert.match(p.$('status').textContent,/^The 3D view stopped/)}
 {const people=crowd(),hooks={},p=await stage('fit/app.js',{...usual(people,hooks,[]),make:()=>people.make('head'),scene:none,savedStyle:()=>({})},['photo','busy','halt']);
  await people.calm();const photo=p.photo=none();on(hooks);assert.equal(p.busy,false);await people.calm();assert.equal(people.built.length,2);assert.equal(p.photo,photo);p.busy=true;hooks.free();assert.equal(p.halt,true);hooks.failed();assert.match(p.$('status').textContent,/^The 3D picture stopped/)}
});
test('Story and Face Fit: the picture is drawn when the graphics are there again',async()=>{
 let n=0;const renderer=Object.assign(none(),{render(){n++}}),two={requestAnimationFrame:act=>{act();return 1},cancelAnimationFrame(){},createRenderer:()=>renderer,drawsWith:()=>renderer};
 {const people=crowd(),hooks={},cast=(id,dress,how)=>people.make(id,dress,how),kids=await import('../src/story/people.js'),script=await import('../src/story/script.js'),p=await stage('story/app.js',{...usual(people,hooks,[]),...two,...script,isChild:kids.isChild,children:kids.children,adults:kids.adults,costumes:{},adult:cast,child:cast},[]);
  await people.calm();n=0;p.$('view').say('webglcontextrestored');assert.ok(n>0,'story')}
 {const people=crowd(),hooks={},p=await stage('fit/app.js',{...usual(people,hooks,[]),...two,make:()=>people.make('head'),scene:none,savedStyle:()=>({})},['photo']);
  await people.calm();p.photo=none();hooks.free();n=0;hooks.again();assert.ok(n>0,'Face Fit')}
});
