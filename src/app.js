/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {glasses,frames} from './glasses.js';
import {hairTones} from './outfit-ui.js';
import {children} from './story/list.js';
import {photoPreview} from './portrait.js';
import {palettes} from './face-color.js';
import {faceGroups,faceStarts} from './face-shape.js';
import {faceCircles} from './face-circles.js';
import {travelled,along} from './recorded.js';
import {dances as danceList,fights as fightList,flips as flipList,swords as swordList,pairs as duetList,signs as signList,partOf,weaponFor,routine,strikes,moment} from './actions.js';
import {strike,react,still as calm,strikesOn,setStrikes} from './strikes.js';
import {isNatural,setNatural,onNatural,builtWith,parts as naturalParts} from './natural.js';
import {detail,setDetail,setPart,partOn,wants,level,labels as detailLabels,onDetail,judge,trial as trialStep,unmeasured,spare,tooMuch} from './detail.js';
import {skinPanel,withSkin} from './skin-panel.js';
import {forget} from './fine-skin.js';
import {ownMovements} from './own/panel.js';
import {inSong} from './own/acts.js';
import {feelingButtons} from './feeling-buttons.js';
import {arm,weapons} from './weapons.js';
import {lined} from './lining.js';
import {meet} from './duet.js';
import {choices} from './choices.js';
import {changes,Stopped} from './change.js';
import {whenLeft,unload} from './leave.js';
import {catalog,pairFor,wardrobe,bodies} from './catalog.js';
import {costumesFor} from './costumes.js';
import {libraryId,libraryPanel} from './library.js';
import {outfitPanel} from './outfit-ui.js';
import {singer} from './song.js';
import {secondaryMotion,bounce,setBounce} from './secondary-motion.js';
import {dressed} from './wardrobe.js';
import {WEAK} from './android.js';
import {bodyOf} from './bodies.js';
import {exportRig,clipsOf,download} from './export.js';
let song,recording,exporting=false,faceDots;
import './language-ui.js';
import {createRenderer,drawn,ready} from './renderer.js';
import {project,savedStyle,linkedMode,withMode} from './project.js';
import {codes,editor} from './body.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {character} from './rig.js';
import * as T from 'three';

import {living,accentAt,blinkAt} from './mouth.js';
import {isEmbrace,mood,roles} from './embrace.js';
import {expressions,expression,channels,hello,listen,sample,validate,put} from './motion.js';

const $=s=>document.getElementById(s);
const canvas=document.querySelector('#shot canvas');
const renderer=createRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
const scene=new T.Scene(),cam=new T.OrthographicCamera(-2,2,2,-2,.01,20);
cam.position.z=7;
scene.add(new T.HemisphereLight(0xfffaff,0xffdfdd,1.86));
for(const [color,power,x,y,z] of [[0xfff1d8,2.29,-4,5,5],[0xd6ecff,.92,3,2,4],[0xffdfca,3,1,3,-3]]){
 const lamp=new T.DirectionalLight(color,power);
 lamp.position.set(x,y,z);scene.add(lamp);
}
// Keep public and local model slot IDs stable. Slots 0–2 are retired.
const labels=catalog.map(c=>c.label);
const pairs=Object.fromEntries(labels.map((_,i)=>[i+3,pairFor(i+3)]));
const characters=[];
/** Lets one of them go, with everything that this person holds in the memory. */
function drop(i){const c=characters[i];if(!c)return;calm(c,true);scene.remove(c.root);c.dispose();delete characters[i]}
/** Lets everybody go but these. */
const only=list=>{for(let i=3;i<characters.length;i++)if(!list.includes(i))drop(i)};
// In a hug the taller one has another part than the smaller one. The height slider counts, too.
const tall=i=>catalog[i-3].height*(1+(bodyEditor.get(i-3)?.height||0)*.00075),cast2=(i,move)=>roles(pairs[i],move,tall);
let inspection=null,comparing=false,redo=[],which=3, time=1.22, angle=0, pitch=0, drag, running=false, start=0, preset=0, pending=0;
let keys=structuredClone(hello),base=structuredClone(hello),values=[],undo=[],dirty=false;
const realistic={mode:'Studio',rig:false,shape:[0,0,0,0,0],move:'Still',gaze:0};
let second=0;// The moment that is on the screen, in seconds of the movement.
const controls=channels.map((id,i)=>{
 const label=document.createElement('label');
 label.append(id[0].toUpperCase()+id.slice(1));
 const input=document.createElement('input'),out=document.createElement('input');
 Object.assign(input,{type:'range',min:0,max:100,id});
 Object.assign(out,{type:'number',min:0,max:100});
 out.setAttribute('aria-label',id[0].toUpperCase()+id.slice(1));
 out.onchange=()=>{if(!out.value){out.value=input.value;return}input.value=out.value;out.value=input.value;input.oninput();keep()};
 input.onchange=()=>{if(keep())message('Face animation saved on this device.')}
 input.oninput=()=>{timelineMode();stop();if(i<4)lead();values[i]=+input.value/100;dirty=true;message('Preview only · Set keyframe keeps it.');draw()};
 label.append(input,out);$('controls').append(label);return [input,out];
});
for(const name of Object.keys(expressions)){
 const button=document.createElement('button');button.textContent=name;
 button.onclick=()=>{
  timelineMode();stop();lead();values=expression(name,values);dirty=true;draw();
  message('Preview only · Set keyframe keeps it.');
 };
 $('looks').append(button);
}
// Who moves the face of the time bar, or opens a take for it, wants to see it. So a feeling ends.
function lead(){if(feeling.value)feeling.value=null}
function message(t){$('status').textContent=t}
let hide;
new MutationObserver(()=>{
 const text=$('status').textContent;
 $('status').classList.toggle('show',!!text);clearTimeout(hide);
 if(!text.endsWith('…'))hide=setTimeout(()=>$('status').classList.remove('show'),Math.max(4500,text.length*90));
}).observe($('status'),{childList:true});
const follow=new T.Vector3(),airSize=new T.Vector3();
function draw(){
 if($('shot').classList.contains('preview'))return;
 const pair=cast2(which,realistic.move);
 // Two people who have to come again, after somebody has been on another page.
 if(comparing&&pair.some(i=>!characters[i]))return;
 $('take').textContent=comparing?pair.map(i=>labels[i-3].split(' ')[0]).join('  /  '):labels[which-3];
 const vocal=song?.active?song.sample():null;
 const round=vocal?Math.min(vocal.open,vocal.round):0;
 const spread=vocal?vocal.open-round:0,life=vocal&&accentAt(vocal.words,vocal.t);
 const accent=vocal ? .5+.5*Math.sin(vocal.t*3.6):0;
 const pose=vocal?[.07+spread*(.23+.12*accent),Math.max(0,1-Math.abs(vocal.t%3.7-2)/.11),
   .79*vocal.open,.06+.23*vocal.open*accent,.5+.05*life.sway,.5+.07*life.sway,.3]:values;
 const face=vocal&&living({mouth:vocal.mouth,smile:.34+.2*life.brow,brow:.08+.55*life.brow+(vocal.words.length?0:.2*vocal.open*accent),blink:blinkAt(vocal.t)});
 const settings=vocal?{...realistic,move:routine(realistic.move)?inSong(realistic.move):'Sing',pucker:.58*round,round,spread,squint:spread*accent,face}:realistic;
 const act=routine(settings.move),length=act?.seconds??4,seconds=vocal?vocal.t:time*length/4,together=comparing&&act?.kind==='pair';second=seconds;
 characters.forEach((c,j)=>{
   c.root.visible=comparing?pair.includes(j):j===which;
   c.root.position.set(comparing&&!together?(pair.indexOf(j)-.5)*(inspection==='Head'?1.59:2.95):0,0,0).applyQuaternion(cam.quaternion);
   if(!c.root.visible)return;
   c.root.rotation.set(pitch,angle,0,'YXZ');if(j>=3)settings.profile=bodyEditor.get(j-3);
   const second=pair.indexOf(j)===1,close=together&&!vocal&&isEmbrace(settings.move)?mood(settings.move,seconds,second,pose):null;
   c.pose(close?.values??pose,moment(settings.move,seconds),j>=3?{...settings,...(close&&{pucker:close.pucker}),move:partOf(settings.move,second)}:settings);
   if(j>=3)arm(c,weaponFor(settings.move,settings.weapon));
 });
 if(together&&pair.every(i=>characters[i]?.touch))meet(...pair.map(i=>characters[i]),settings.move,seconds);
 if(!vocal&&strikes(settings.move)&&strikesOn()){
  const people=together?pair.map(i=>characters[i]):characters.filter((c,j)=>j>=3&&c.root.visible);
  if(people.every(c=>c?.joints)){
   for(const c of people)strike(c,{time:seconds,move:settings.move,period:running?length:0,foe:together?people.find(o=>o!==c):null,scene,camera:cam,size:c.model.getWorldScale(airSize).y});
   if(together){react(people[1],people[0]);react(people[0],people[1])}
  }
  characters.forEach(c=>{if(c&&!people.includes(c))calm(c)});
 }else characters.forEach(c=>c&&calm(c));
 characters.forEach((c,j)=>{
   if(!c.root.visible)return;
   if(j>=3)settings.profile=bodyEditor.get(j-3);
   secondaryMotion(c,seconds,settings,0,running&&!vocal?length:0);
   // Two people look at each other, not at the camera.
   if(j>=3&&realistic.contact&&!together)c.contact(cam);
 });
 const dancer=characters[which];
 if(!comparing&&dancer?.home&&routine(settings.move))along(travelled(dancer,follow));else if(together){
  // The camera goes with the middle between two people.
  travelled(characters[pair[0]],follow);follow.add(travelled(characters[pair[1]],new T.Vector3())).multiplyScalar(.5);
 }else follow.set(0,0,0);
 if(recording)faceDots?.clean();
 cam.position.add(follow);cam.updateMatrixWorld();
 renderer.render(scene,cam);
 faceDots?.update(); // Where this picture shows the face.
 cam.position.sub(follow);cam.updateMatrixWorld();
 recordFrame();
 controls.forEach(([input,out],i)=>{input.value=Math.round(values[i]*100);if(document.activeElement!==out)out.value=input.value});
 $('time').value=Math.round(time*100);
 const whole=routine(realistic.move)?.seconds??4;
 $('clock').value=whole===4?time.toFixed(2)+' / 4 s':(time*whole/4).toFixed(1)+' / '+Number(whole.toFixed(1))+' s';
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
}
function seek(t){time=t;values=sample(keys,t);dirty=false;draw()}
function ticks(){
 $('ticks').replaceChildren(...keys.map(([t])=>{
  const b=document.createElement('b');b.style.left=t*25+'%';return b;
 }));
}
// The landing page starts on the song. Looking around keeps it. An edit, an action or
// the time bar switches Play to the timeline for good.
let welcome=false;
function offerSong(on){
 if($('play').hasAttribute('data-song')===on)return;
 $('play').toggleAttribute('data-song',on);
 if(on)$('play').setAttribute('aria-describedby','welcomeTitle');
 else $('play').removeAttribute('aria-describedby');
 $('play').textContent=on?'Play song':'Play';
}
function timelineMode(){welcome=false;offerSong(false)}
function stop(){
 finishRecording();
 if(song?.active)song.close();
 cancelAnimationFrame(pending);
 if(running){$('play').textContent='Play';$('play').classList.remove('on')}
 if(running){running=false;faceDots?.update()}
}
function play(t){
 if(!running)return;
 const act=routine(realistic.move),at=(t-start)/1000*4/(act?.seconds??4);
 // A movement that plays once rests in its last picture.
 if(act?.single&&at>=4){stop();return seek(4)}
 seek((at+4)%4);pending=requestAnimationFrame(play);
}
let undoTarget='timeline';
function keep(pause=true){
 if(pause)stop();
 if(!dirty)return true;
 const next=structuredClone(keys);
 put(next,time,values);
 if(next.length>241){message('Maximum 241 frames. Edit an existing key.');return false}
 redo=[];undo.push(keys);if(undo.length>40)undo.shift();
 undoTarget='timeline';keys=next;persist();dirty=false;ticks();draw();message('Keyframe saved at '+time.toFixed(2)+' s.');return true;
}
$('key').onclick=()=>{time=Math.round(time*100)/100;dirty=true;keep()};
$('play').onclick=()=>{
 if(song?.active)return song.toggle();
 if(!$('intro').hidden)return;
 if($('play').hasAttribute('data-song'))return song.playWelcome();
 if(running)return stop();
 timelineMode();
 if(!keep())return;
 if(time>=4&&routine(realistic.move)?.single)time=0;
 start=performance.now()-250*time*(routine(realistic.move)?.seconds??4);running=true;
 $('play').textContent='Pause';$('play').classList.add('on');pending=requestAnimationFrame(play);
};
$('undo').onclick=()=>{stop();if(!undo.length)return;redo.push(keys);keys=undo.pop();persist();ticks();seek(time);message('Undid last edit.')};
// Keep the previous session recoverable until its take is opened, even across reloads.
let firstWrite=true;
function persist(){
 try{
  if(firstWrite){
   const previous=localStorage.getItem('studio-take');
   if(previous&&!localStorage.getItem('studio-take-backup'))localStorage.setItem('studio-take-backup',previous);
   firstWrite=false;
  }
  localStorage.setItem('studio-take',JSON.stringify({format:'hs-motion/1',keys}));
 }catch{message('Cannot save on this device. Changes last until you close the page.')}
}
$('restore').onclick=()=>{
 try{
  const previous=localStorage.getItem('studio-take-backup'),current=localStorage.getItem('studio-take');
  const recovered=validate(JSON.parse(previous||current));
  load(recovered.keys,2);lead();
  if(previous){
   localStorage.setItem('studio-take',previous);
   if(current&&current!==previous)localStorage.setItem('studio-take-backup',current);
   else localStorage.removeItem('studio-take-backup');
  }
  firstWrite=false;
 }
 catch{message('No saved motion on this device.')}
};
$('redo').onclick=()=>{stop();if(!redo.length)return;undo.push(keys);keys=redo.pop();persist();ticks();seek(time)};
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
  if(e.defaultPrevented||e.isComposing||e.altKey||e.target.isContentEditable||e.target.closest('textarea,select,input:not([type=range])'))return;
  const step=steps.dataset.step,action=e.shiftKey?'redo':'undo';
  if(step==='Body'){
   if(!e.shiftKey&&!$('undoBody').disabled){e.preventDefault();$('undoBody').click()}
  }else if(step==='Face'){
   if(undoTarget==='shape'){
    if(!$(action+'Face').disabled){e.preventDefault();$(action+'Face').click()}
   }else if(!song.active&&(e.shiftKey?redo:undo).length){e.preventDefault();$(action).click()}
  }
 }
});
$('time').oninput=e=>{timelineMode();stop();seek(+e.target.value/100)};
// Let go of the bar: hair and clothes that hang come to the place that they have in the middle of the move.
$('time').onchange=()=>{if(!running&&characters.filter(c=>c?.root.visible&&c.natural?.land()).length)draw()};
function load(data,n){
 timelineMode();
 stop();base=structuredClone(data);keys=structuredClone(base);preset=n;undo=[];redo=[];
 document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.preset===n));
 ticks();seek(n===2?0:1.22);message('Move a slider to change the face.');
}
$('reset').onclick=()=>{load(base,preset);lead()};
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{load([hello,listen][+b.dataset.preset],+b.dataset.preset);lead()});
$('file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  if(f.size>131072)throw Error('Choose a motion file smaller than 128 KiB.');
  const take=validate(JSON.parse(await f.text()));
  load(take.keys,2);lead();message('Loaded '+take.keys.length+' keyframes.');
 }catch{message('Could not open this file. Use an expression file saved here, under 128 KB.')}
};
$('save').onclick=()=>{
 if(!keep())return;
 const a=document.createElement('a');
 const take=validate({format:'hs-motion/1',keys});
 a.href=URL.createObjectURL(new Blob([JSON.stringify(take)],{type:'application/json'}));
 a.download='human-studio-motion.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);message('Expression file saved.');
};
const orbit=new OrbitControls(cam,canvas);
orbit.minZoom=.45;orbit.maxZoom=9;
orbit.target.set(0,.28,0);cam.position.set(0,.28,7);orbit.update();
orbit.addEventListener('change',draw);
// Who goes to another page of the Studio leaves nobody behind in the memory. On the way back everything is as it was.
// `gone`: the people of the screen went in this way, and are not back yet. `open`: what was still loading then.
let visit,gone=false,open=null;
const desk=document.querySelectorAll('.rail,aside,.tools,#dock,.bar');
/** While nobody is there, nobody can be changed: only the camera and the links work, and a press anywhere asks for the people again. */
function vacant(on){gone=on;for(const e of desk)e.inert=on;$('play').disabled=on||!characters[which]}
function retry(){if(gone&&!change.now){refused=null;renew()}}
/** The people of the screen are there again. A near view had nobody to look at in the meantime. A camera that was turned by hand stays. */
function arrived(list){
 vacant(false);size();if(views.value)show(views.value);
 for(const i of list)if(!files.has(i))fillSkin(i,looks[i-3]);
}
whenLeft(renderer,{
 free(){
  if(song?.active){finishRecording();song.pause()}else stop();
  // Who is still loading stops, too.
  if(change.now?.again)open=change.now;
  visit=change.begin({kind:'away'});faceDots?.release();if(characters[which])vacant(true);only([]);unload(scene);
 },
 again(){
  change.end(visit);
  // Somebody else had been chosen, or nobody had come yet. New clothes need the person first.
  if(open?.kind==='cast')return open.again();
  // Whoever has come since then was in no picture yet.
  refused=null;draw();renew();
 },
 failed(){message(LOST)}
});
// Somebody came back while there was no connection.
addEventListener('online',retry);addEventListener('click',retry);
// The graphics can stop, when they have too much to do or no memory left. Most browsers start them again.
const LOST='The 3D picture stopped. If it does not come back, reload the page.';let losses=0,lastLoss=-Infinity;
// Two losses on two days say nothing about the device.
canvas.addEventListener('webglcontextlost',()=>{const t=Date.now();losses=t-lastLoss<3e5?losses+1:1;lastLoss=t;message(LOST)});
canvas.addEventListener('webglcontextrestored',()=>{
 draw();message(losses>1&&level()==='fine'&&detail()!=='auto'?'The 3D picture is back. If it stops again, choose Light under Detail.':'The 3D picture is back.');
 if(losses>1){const before=asked;asked='slow';if(!tooMuch())asked=before}
});
function view(degrees=0,height=.28,zoom=1){
 inspection=null;
 const a=degrees*Math.PI/180;
 cam.position.set(7*Math.sin(a),height,7*Math.cos(a));
 orbit.target.set(0,height,0);cam.zoom=zoom;cam.updateProjectionMatrix();orbit.update();draw();
}
// Measure the current pose, not just the rest height. Orthographic framing
// uses world-space joint positions, including the seated pelvis and head.
function inspect(region){
 inspection=region;
 cam.position.set(0,.28,7);orbit.target.set(0,.28,0);orbit.update();draw();
 const target=new T.Vector3();
 const actor=characters[which];
 if(!actor||comparing&&pairs[which].some(i=>!characters[i]))return;
 const head=region==='Head';
 const bone=actor.joints.get(head?'Head':'Hips')[0];
 bone.getWorldPosition(target);

 const half=cam.top-cam.bottom;
 // Close enough to reach the circles with a finger.
 const close=head&&shaping(),eyes=close&&actor.joints.get('LeftEye')?.[0].getWorldPosition(new T.Vector3()).y;
 const vertical=close?.38:head ? .51:.81;
 const horizontal=(close?.3:head ? .54:.93)+(comparing?(head ? .795:1.475):0);
 if(comparing){
  const other=characters[pairs[which].find(id=>id!==which)];
  const point=other.joints.get(head?'Head':'Hips')[0].getWorldPosition(new T.Vector3());
  target.lerp(point,.5);
 }
 target.sub(follow);
 const zoom=Math.min(half/(2*vertical),(cam.right-cam.left)/(2*horizontal));
 if(eyes)target.y=eyes-.07;else target.y+=head ? .135:-.13;
 cam.zoom=T.MathUtils.clamp(zoom,.45,9);
 orbit.target.copy(target);cam.position.copy(target).add(new T.Vector3(0,0,7));
 cam.updateProjectionMatrix();orbit.update();draw();
}
// The face can be shaped on screen: one person of the Studio, with the Face panel open.
const shaping=()=>!!faceDots?.on&&steps.dataset.step==='Face'&&!comparing&&!files.has(which)&&!!characters[which]?.faceReach;
const views=choices($('view'),show);
function show(v){
 if(v==='Head'||v==='Hips')inspect(v);
 else if(v==='Upper')view(0,1.27,1.7);
 else view(Number(v));
 views.value=v;
 // Narrow screens scroll the strip. Keep the chosen view in sight.
 const strip=$('view'),button=views.get(v);
 strip.scrollLeft=button.offsetLeft-strip.offsetLeft-(strip.clientWidth-button.offsetWidth)/2;
}
// A camera that was turned by hand is no longer one of the named views.
let turning=false;
orbit.addEventListener('start',()=>{turning=true});
orbit.addEventListener('end',()=>{turning=false});
orbit.addEventListener('change',()=>{if(turning)views.value=null});
function setting(id,items,pick){
 const list=choices($(id),pick);
 list.fill(items.map(v=>[v,v]));list.value=items[0];
}
setting('surface',['Textured','Clay','Wire'],v=>{realistic.mode=v;draw()});
const lights=scene.children.filter(o=>o.isLight);
const looksOfLight={Studio:[0xfff1d8,0xffdfca,1],Daylight:[0xfffdf8,0xd0eaff,1.13],Sunset:[0xffb579,0xff9955,.86],Cinematic:[0xe1efff,0x78fff4,.64]};
setting('lights',Object.keys(looksOfLight),v=>{
 const [key,rim,intensity]=looksOfLight[v];
 lights[0].intensity=1.86*intensity;lights[1].color.setHex(key);lights[3].color.setHex(rim);
 lights[2].intensity=intensity*.92;draw()
});
const backdrops=['Slate','Porcelain','Warm grey'];
let backdrop=0;
setting('backdrop',backdrops,v=>{$('shot').dataset.bg=backdrop=backdrops.indexOf(v)});
canvas.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','+','-'].includes(e.key))return;
 e.preventDefault();
 if(e.key.startsWith('Arrow')){
  cam.position.sub(orbit.target).applyAxisAngle(cam.up,e.key==='ArrowLeft'?-.2:.2).add(orbit.target);
 }else cam.zoom=T.MathUtils.clamp(cam.zoom*(e.key==='+'?1.2:1/1.2),.45,9);
 views.value=null;
 cam.updateProjectionMatrix();orbit.update();draw();
};
function size(){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 renderer.setSize(w,h,false);
 if(!w||!h)return;
 const half=Math.max(catalog[which-3].family==='male'?2.73:2.45,1.55*(comparing?2:1)*h/w);
 cam.top=half;cam.bottom=-half;cam.right=half*w/h;cam.left=-cam.right;cam.updateProjectionMatrix();draw();
}
load(hello,0);seek(0);size();$('shot').classList.add('waiting');
new ResizeObserver(()=>{
 size();
 if(inspection)inspect(inspection);
}).observe(canvas);
const lite=matchMedia('(max-width:900px), (pointer:coarse)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio,lite?1.15:1.65));
const names=Object.fromEntries(catalog.map((c,i)=>[i+3,c.route.toUpperCase()]));
const cast=choices($('cast'),id=>select(+id));
for(const [i,c] of catalog.entries()){
 const face=document.createElement('i');face.style.setProperty('--n',i);
 cast.add(i+3,c.label,face);
}
// Children stay dressed and have no body settings, so they open in the family story.
for(const [i,[id,label]] of children.entries()){
 const a=document.createElement('a'),face=document.createElement('i'),text=document.createElement('span');
 face.style.setProperty('--n',i);text.textContent=label;a.href='story.html?child='+id;a.append(face,text);$('kidCards').append(a);
}
$('kidsOpen').onclick=()=>{const open=$('kids').hidden;$('kids').hidden=!open;$('kidsOpen').setAttribute('aria-expanded',open)};
const approved={"14ca17eca0676db117269254d224d4c87375488a7d43e8a6b1d8de5754542c79":3,"cadd8cd1fe4852fc6f2770dc7747e9d80c982a2cfa2ed69508ac91f464a8fd4d":3,"e36c5c59e9080e6fc6fa824ff71e0b39504c2f66fd824912cc3765c85e7d32d1":4,"12dae537882c92e5b9f03a410a1a45e8ecaf49998e4f860dc9e98ebf253a5ef9":4};
const files=new Map();
function markEditions(){
 for(const id of [3,4])cast.get(id).querySelector('span').textContent=labels[id-3]+(files.has(id)?' · Local':'');
 $('restoreCommunity').hidden=!files.size;
}
$('restoreCommunity').onclick=()=>{
 for(const id of files.keys())drop(id);
 files.clear();markEditions();select(which>=3?which:3,which>=3&&comparing);
};
markEditions();
$('open').onclick=()=>$('models').click();
$('models').onchange=async e=>{
 const list=[...e.target.files];e.target.value='';
 try{
  const ready=new Map();
  for(const file of list){
    if(file.size>30000000)throw Error();
    const hash=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
    const id=approved[Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')];
    if(!id||ready.has(id))throw Error();
    ready.set(id,file);
  }
  for(const [id,file] of ready){
   if(files.get(id)!==file)drop(id);
   files.set(id,file);pairs[id]=pairFor(id);
  }
  markEditions();
  if(ready.size)await select(ready.has(3)?3:4,ready.size===2);
 }catch{message('Choose one R26 edition per character. Other GLBs are not supported.')}
};
function preview(){
 stop();
 $('shot').classList.add('preview');
 $('editing').hidden=true;
 $('anatomy').hidden=true;
 $('intro').hidden=false;
 cast.value=3;showPanel('Character');
 $('compare').setAttribute('aria-pressed',false);
 $('take').textContent='A06 · R14 RENDER';
 $('play').parentElement.hidden=$('record').hidden=true;
 $('watch').hidden=false;
 message('Load both R26 files together for synchronized comparison.');
}

// `refused`: what people could not be built with. That is not tried again until somebody asks for it.
let refused=null;
const change=changes(()=>{syncTools();if(!change.now)queueMicrotask(()=>{if(!change.now)renew(true)})}),WAIT='Wait until the character is ready.';
const poses=choices($('pose'),perform),dances=choices($('dances'),perform),fights=choices($('fights'),perform),flips=choices($('flips'),perform),swords=choices($('swords'),perform),mine=ownMovements({$,phone:lite,message,play:perform,current:()=>realistic.move,open:()=>showPanel('Motion'),busy:()=>exporting,song:()=>!!song?.active,may:()=>$('intro').hidden&&!comparing&&!files.has(which)&&!!characters[which],
 leave(){stop();setMove(rest.value);draw()},show(id,at){if(song.active){setMove(id);return draw()}timelineMode();stop();setMove(id);seek(at)}}),duets=choices($('duets'),perform),signs=choices($('signs'),perform);
const actions=[poses,dances,signs,fights,flips,swords,duets,mine];
const still=[['Still','A-pose'],['TPose','T-pose']];
poses.fill(still.concat(Object.entries({Idle:'Idle',Walk:'Walk',Run:'Run',Skip:'Skip',LookAround:'Look around',Talk:'Talk',SitIdle:'Sit',Wave:'Wave',Sway:'Sway',Reach:'Reach',Sing:'Sing gesture'})));
// Natural movement. It is built into a person, so the people on the screen are built once more, with all they wear and do.
const nature=choices($('natural'),name=>{if((name==='on')===isNatural())return;setNatural(name==='on');asked='movement';renew()});
nature.fill([['on','On'],['off','Off']]);nature.value=isNatural()?'on':'off';
// How much detail they have is built in as well. Each costly part has a switch of its own.
const levels=choices($('detail'),name=>{asked='detail';setDetail(name);renew()}),costly=[...new Set(naturalParts.flatMap(p=>p.wants||[]))],inFile=choices($('fileDetail'),()=>{});
levels.fill([['light','Light'],['fine','Detailed'],['auto','Automatic']]);inFile.fill([['fine','Detailed'],['light','Light']]);inFile.value='fine';
for(const list of [levels,inFile])list.get('light').dataset.word='Light (detail)';
const switches=costly.map(part=>{
 const button=document.createElement('button');button.textContent=detailLabels[part];button.onclick=()=>{asked='detail';setPart(part,!partOn(part));renew()};$('detailParts').append(button);
 return ()=>{button.setAttribute('aria-pressed',partOn(part));button.disabled=level()==='light'};
});
function syncDetail(){
 levels.value=detail();for(const show of switches)show();
 const fine=level()==='fine';$('detailNote').textContent=unmeasured()?'Automatic is still finding out how quick this device is.':detail()==='auto'?fine?'Automatic chose Detailed for this device.':'Automatic chose Light for this device.':fine?'Every hair by itself. Long hair, the kimono and long coats hang and swing. Fine skin and nails. For quick devices.':'Quick on every device.';
 syncFile();
}
// A detailed file is larger, and most of all one with many moves. People see by how much, and can save the light one.
function syncFile(){
 const natural=characters[which]?.natural,more=pack=>{const clips=clipsOf(realistic.move,pack);return natural?.bytes({clips:clips.length,pictures:clips.reduce((n,c)=>n+c.frames+1,0)})||0},size=n=>Math.max(.1,n/1e6).toFixed(n<1e7?1:0),one=more();
 $('fileDetailRow').hidden=!one;$('fileSize').hidden=one<=0;if(one>0)$('fileSize').textContent=`Detailed adds about ${size(one)} MB, or ${size(more(true))} MB with all fighting moves.`;
}
// What was asked for last, for the words at the bottom.
let asked='movement';
const said={movement:['Changing the movement…',()=>isNatural()?'Natural movement is on.':'Natural movement is off.','Could not change the movement. Please retry.'],
 detail:['Changing the detail…',()=>'Detail changed.','Could not change the detail. Please retry.'],
 slow:['Changing the detail…',()=>'People are shown lighter, so that they move smoothly here.','Could not change the detail. Please retry.']};
// Somebody who takes the place of the person on the screen: that one stays there until the fine parts are ready, if this takes a
// moment only. Then everything changes in one step. What takes longer comes later, as with a person who has just opened.
async function soon(c,most=1200){
 if(level()==='fine'&&c.natural)await Promise.race([c.natural.complete(),new Promise(f=>setTimeout(f,most))]);
 await ready(c,scene);
}
// People who need no change are measured at once, the others when they have come.
onDetail(()=>{if(level()==='light')forget();syncDetail();renew();if(!change.now)tryOut()});
const outdated=i=>i>=3&&!!characters[i]&&!files.has(i)&&characters[i].builtWith!==builtWith();
// Automatic looks once whether this device is quick enough: the first person dances for a moment that nobody sees.
function trial(){
 const c=characters[which];if(change.now||comparing||exporting||recording||song?.active||which<3||!c?.natural)return false;
 if(running)draw();else{
  const t=(trial.step=(trial.step||0)+1)/30,now=trialStep(realistic,bodyEditor.get(which-3));c.pose(values,t,now);secondaryMotion(c,t,now,0,0);renderer.render(scene,cam);
 }
 drawn(renderer);
}
const tryOut=()=>judge(trial,{after(){if(!running)draw()},slow(){asked='slow'}});
async function renew(again=false){
 const back=gone,on=isNatural(),list=comparing?pairs[which]:[which],[doing,done,failed]=back?['Opening '+names[which]+'…',()=>'','Could not load. Check your connection and try again.']:said[asked];nature.value=on?'on':'off';
 // A change that is still loading needs the people who are there, and comes back here at its end.
 if(change.now)return;
 // Who is not on the screen opens again when needed.
 for(let i=3;i<characters.length;i++)if(outdated(i)&&!list.includes(i))drop(i);
 const old=list.filter(i=>outdated(i)||back&&!characters[i]);
 // They may also have come with a choice that could not be carried out to the end.
 if(!old.length){if(back)arrived(list);return}
 if(again&&refused===builtWith())return;
 const request=change.begin({kind:'natural'});message(doing);
 try{
  let note='';
  const came=await Promise.allSettled(old.map(async i=>{const c=await (back?person(i,request,text=>{note=text}):dressed(await bundledModel(i),looks[i-3],waits(request)));if(change.latest(request))await soon(c);return c})),next=came.map(r=>r.value),bad=came.find(r=>r.reason);
  if(bad||!change.latest(request)){for(const c of next)c?.dispose();if(bad)throw bad.reason;return}
  faceDots.release();
  for(const [k,i] of old.entries()){
   drop(i);characters[i]=next[k];scene.add(next[k].root);if(files.has(i))continue;if(!back)fillSkin(i,looks[i-3]);
   // Colors, glasses and the face may have changed in the meantime.
   next[k].applyStyle(looks[i-3]);
  }
  refused=null;syncStyle();
  if(back)arrived(list);else draw();
  message(note||done());
 }catch(err){
  if(!change.latest(request))return;
  console.error(err);refused=builtWith();if(asked==='movement'&&!back){setNatural(!on);nature.value=on?'off':'on'}message(failed);
 }finally{change.end(request)}
 // The look that was on its way when the page was left, or that was chosen since.
 if(back&&!gone&&open&&!change.now){const next=open;open=null;next.again()}
}
onNatural(()=>{asked='movement';renew()});
syncDetail();
const feeling=feelingButtons($,()=>second,held=>{
 realistic.feeling=held;draw();
 // The face needs a file. If that did not come with the character, this is the next try.
 const actor=characters[which],n=actor?.natural;
 if(held&&n&&!n.has('face'))n.complete().then(()=>{if(characters[which]!==actor)return;if(!n.has('face'))message('Could not load. Check your connection and try again.');else if(!running)draw()});
});
const spring=choices($('bounce'),name=>{setBounce(name);draw()});
spring.fill([['off','Off'],['natural','Natural'],['extra','Extra'],['super','Super']]);spring.value=bounce();
for(const a of danceList)dances.add(a.id,a.label);
for(const a of fightList)fights.add(a.id,a.label);
for(const a of flipList)flips.add(a.id,a.label);
for(const a of swordList)swords.add(a.id,a.label);
const air=choices($('strikes'),name=>{setStrikes(name==='on');draw()});air.fill([['on','On'],['off','Off']]);air.value=strikesOn()?'on':'off';
for(const a of duetList)duets.add(a.id,a.label);
for(const a of signList)signs.add(a.id,a.label);
// The second person of the moves for two. Everybody can be with everybody.
// The camera and the pose keep the loaded pair until both replacements are ready.
const partner=choices($('partner'),id=>{if(+id!==which)select(which,true,[which,+id])});
for(const [i,c] of catalog.entries()){const face=document.createElement('i');face.style.setProperty('--n',i);partner.add(i+3,c.label,face)}
function with2(i){
 partner.value=pairs[i].find(id=>id!==i);
 partner.each((button,key)=>{button.hidden=+key===i;button.disabled=files.has(i)||files.has(+key)});
}
const weapon=choices($('weapon'),kind=>{setWeapon(kind);draw()});
weapon.fill([['none','None'],['knife','Knife'],['sword','Sword'],['spear','Spear']]);weapon.value='none';
function setWeapon(kind){realistic.weapon=weapon.value=weapons.includes(kind)?kind:'none'}
poses.value='Still';
// The pose that GLB files start in. It follows the pose on screen, and changes it when nothing else plays.
const rest=choices($('rest'),v=>{if(standing(realistic.move)){setMove(v);draw()}});
rest.fill(still);rest.value='Still';
const standing=move=>still.some(([key])=>key===move);

// A build stops at its next step when somebody has chosen something else.
const waits=request=>({wanted:()=>change.latest(request)});
async function bundledModel(id){return codes[id-3]+(lite?'-lite':'')+'.glb'}
$('demo').onclick=e=>{e.preventDefault();select(3,true)};
// The body under the clothes comes a moment later, so that a person opens as fast as before.
function fillSkin(id,style){
 const actor=characters[id];
 setTimeout(async()=>{
  if(characters[id]!==actor)return;
  const fine=detailed(id,actor);
  try{if(await lined(actor,await bundledModel(id),style)&&characters[id]===actor&&!running)draw()}catch(err){console.error(err)}
  await fine;syncFile();
 },600);
}
// The parts that need a file or the worker. What did not come is asked for once more, and then the page says so.
async function detailed(id,actor,again=false){
 const came=await actor.natural?.complete();if(characters[id]!==actor)return;
 if(came){if(!running)draw();syncFile()}
 if(!actor.natural?.missing())tryOut();else if(again)message('Some details could not be loaded. The usual form is shown.');else setTimeout(()=>{if(characters[id]===actor)detailed(id,actor,true)},4000);
}
// While a slider moves, only what is quick goes along with it. The rest is worked out when it stands still for a moment.
let resting;
addEventListener('input',e=>{
 const c=characters[which];if(e.target.type!=='range'||!c?.natural)return;
 c.sliding=true;clearTimeout(resting);resting=setTimeout(()=>{for(const c of characters)if(c)c.sliding=false;if(!running&&characters[which])draw()},150);
},true);
// Builds somebody in the saved look. What of it is out of reach is left out, and `note` hears about it. The choice stays saved for
// the next visit.
async function person(id,request,note){
 if(files.has(id))return character(await files.get(id).arrayBuffer());
 const src=await bundledModel(id),look=looks[id-3];
 try{return await dressed(src,look,waits(request))}
 catch(err){
  const library=libraryId(look.outfit);if(!change.latest(request)||!library&&bodyOf(src,look)==='human')throw err;
  console.error(err);
  const {outfit,...plain}=look,other=library?plain:withMode(look,'human'),c=await dressed(src,other,waits(request));
  if(change.latest(request)){looks[id-3]=other;visiting.add(id);note(library?'The outfit could not load. Open the page again to try once more.':NO_BODY[look.bodyMode])}
  return c;
 }
}
let lately=[];
// `again`: how this choice starts once more, if somebody leaves the page while it is loading.
async function select(i,pair=false,requested=pairs[i],again=()=>select(i,pair,requested)){
 faceDots?.release();open=null;
 const nonce=change.begin({kind:'cast',which:i,again});
 if(pair||files.has(i))timelineMode();
 $('play').disabled=!characters[which];
 stop();
 try{
  const list=pair?requested:[i];
  let note='';
  cast.value=i;
  // The new ones need the room of those who would go now anyway.
  only([...list,...comparing?pairs[which]:[which]]);
  for(const id of list){
   if(characters[id])continue;
   cast.get(i).setAttribute('aria-busy',true);
   message('Opening '+names[id]+'…');
   const c=await person(id,nonce,text=>{note=text});
   // The graphics get what they need of this person bit by bit. Asked for all of it in one picture, the page would stand still.
   if(change.latest(nonce))await ready(c,scene);
   if(!change.latest(nonce)){c.dispose();return}
   characters[id]=c;c.root.visible=false;scene.add(c.root);
  }
  if(!change.latest(nonce))return;
  $('shot').classList.remove('preview');
  $('editing').hidden=$('play').parentElement.hidden=false;
  $('intro').hidden=$('watch').hidden=true;
  if(pair)pairs[i]=list;
  if(i!==which){undoTarget='timeline';faceFrom=null;skinBars.cancel()}
  which=i;comparing=pair;vacant(false);with2(i);
  for(const id of list)if(id>=3&&!files.has(id))characters[id].applyStyle(looks[id-3]);
  if(i>=3)for(const [key,options] of Object.entries(wardrobe[catalog[i-3].family]))clothes[key].fill(Object.entries(options));
  syncStyle();
  $('shot').classList.toggle('paired',pair&&i>=3);
  if(i>=3)bodyEditor.select(i-3);
  $('bodyPanel').hidden=files.has(i);
  $('sing').hidden=files.has(i);
  $('myMovements').hidden=files.has(i)||pair;
  // The person of before stays ready, if there is room. A phone keeps nobody else.
  lately=[...list,...lately.filter(j=>!list.includes(j))];only(lately.slice(0,Math.max(list.length,1+spare())));
  // Two people have no movement of a visitor. Then nothing plays any more.
  const alone=pair&&routine(realistic.move)?.own;if(alone)stop();
  setMove(files.has(i)?'Still':alone?rest.value:realistic.move);
  for(const list of actions)list.each((button,key)=>{button.disabled=files.has(i)&&!['Still','Walk','Sway','Reach'].includes(key)});
  $('anatomy').hidden=false;
  syncTools();
  $('compare').setAttribute('aria-pressed',pair);
  $('shot').classList.toggle('alt',true);
  $('shot').classList.remove('waiting');
  message(note||(pair?routine(realistic.move)?.kind==='pair'?'Two people together.':'Same pose, time and view.':matchMedia('(pointer:coarse)').matches?'Drag to turn · Pinch to zoom.':'Drag to turn · Space plays.'));
  for(const id of list)if(id>=3&&!files.has(id))fillSkin(id,looks[id-3]);
  size();show(views.value??'0');rememberPerson();return true;
 }catch(err){
  if(!change.latest(nonce))return;
  cast.value=which;with2(which);syncStyle(); // A haircut that this load cancelled is no longer marked.
  $('shot').classList.remove('waiting');
  if(!gone&&!characters.slice(3).some(Boolean))preview();message('Could not load. Check your connection and try again.');
  console.error(err);
 }finally{
  if(change.latest(nonce))$('play').disabled=!characters[which];
  if(change.latest(nonce)||!(change.now?.kind==='cast'&&change.now.which===i))cast.get(i).removeAttribute('aria-busy');
  change.end(nonce);
 }
}
$('compare').onclick=()=>$('intro').hidden?select(which,!comparing):$('models').click();
$('rig').onclick=()=>{realistic.rig=!realistic.rig;$('rig').setAttribute('aria-pressed',realistic.rig);draw()};
function setMove(move){realistic.move=move;const size=routine(move)?.own?mine.size():null;$('withMovement').hidden=!size;$('movementSize').textContent=size?'Put my movement into the file, '+size+' more':'';for(const list of actions)list.value=move;if(standing(move))rest.value=move;syncFile()}
async function perform(next){
 mine.newer();
 // A dance joins the song that is playing. Any other action ends it.
 if(song.active&&routine(next)?.kind==='dance'){setMove(next);draw();return message('Dancing to the song.')}
 timelineMode();
 if(!keep())return setMove(realistic.move);
 const kind=routine(next)?.kind;
 // A move for two needs the second person.
 if(kind==='pair'&&!comparing&&!files.has(which)){
  const before=realistic.move;setMove(next);
  // Who leaves the page while the second person is loading gets both on return, and the move.
  let left=false;const again=()=>{left=true;setMove(before);return perform(next)};
  if(!await select(which,true,undefined,again)){if(!left&&realistic.move===next)setMove(before);return}
  if(realistic.move!==next)return;
 }
 setMove(next);seek(0);
 if(kind==='pair'&&comparing)message('Two people together.');
 if(!standing(next))$('play').click();
}
function contact(on){
 realistic.contact=on;
 $('contact').setAttribute('aria-pressed',on);
 $('contact').textContent='Eye contact · '+(on?'On':'Off');
 $('gaze').disabled=$('gazeRow').hidden=on;
 draw();
}
$('contact').onclick=()=>contact(!realistic.contact);
$('gaze').oninput=e=>{realistic.gaze=e.target.value*.01;draw()};
const bodyEditor=editor(draw);
song=singer($,draw,stop,message,()=>{timelineMode();finishRecording();draw();message('Expression timeline ready.')});
const panels=[...document.querySelectorAll('[data-panel]')],steps=document.querySelector('main');
let away=null; // the camera to go back to after working on the face
function showPanel(name){
 const last=steps.dataset.step;
 if(last==='Body'&&name!=='Body')bodyEditor.endPreview();
 steps.dataset.step=name;
 // Facial keys need the time bar. Other panels keep the song on Play until something is edited.
 if(!song.active)offerSong(welcome&&name!=='Face');
 for(const button of panels)button.setAttribute('aria-pressed',button.dataset.panel===name);
 for(const section of document.querySelectorAll('aside [data-tool]'))section.hidden=section.dataset.tool!==name;
 $('panelTitle').textContent=name;$('dots').hidden=name!=='Face';
 $('scroll').scrollTop=0;
 const next=following(name);
 $('next').hidden=!next;
 if(next)$('next').querySelector('b').textContent=next.dataset.panel;
 if(name==='Face'&&last!=='Face'){
  away={view:views.value,position:cam.position.clone(),target:orbit.target.clone(),zoom:cam.zoom};
  show('Head');
  if(shaping()&&!running&&!song.active&&!recording)message('Drag a circle to shape the face.');
 }else if(name!=='Face'&&last==='Face'){
  // Restore only when the close-up was left as it was.
  if(away&&views.value==='Head'){
   if(away.view)show(away.view);
   else{
    inspection=views.value=null;
    cam.position.copy(away.position);orbit.target.copy(away.target);cam.zoom=away.zoom;
    cam.updateProjectionMatrix();orbit.update();draw();
   }
  }
  away=null;
 }
}
const following=name=>panels.slice(panels.findIndex(b=>b.dataset.panel===name)+1).find(b=>!b.disabled);
$('next').onclick=()=>showPanel(following(steps.dataset.step).dataset.panel);
function syncTools(){
 // A cancelled download can finish much later. Only the active selection is busy.
 cast.each((button,key)=>{if(change.now?.kind!=='cast'||+key!==change.now.which)button.removeAttribute('aria-busy')});
 $('stylePanel').hidden=files.has(which);
 const local=files.has(which);
 $('saveProject').disabled=which<3||local||comparing||!!change.now;
 for(const id of ['glb','animated','fightPack','vrm'])$(id).disabled=local||comparing||exporting||!!change.now;
 $('exportNote').hidden=!local&&!comparing;
 if(local||comparing)$('exportNote').textContent=blocked();
 $('buildFiles').hidden=$('photoShape').hidden=$('faceLook').hidden=local;
 $('record').hidden=$('saveVideo').hidden=local||!window.MediaRecorder||!canvas.captureStream;
 for(const button of panels){
  const tool=button.dataset.panel;
  button.disabled=tool==='Body'&&files.has(which);
  if(button.disabled&&button.matches('[aria-pressed=true]'))showPanel('Character');
 }
 // One list only: the feelings, or the expressions of a face without natural movement. The sliders below set keyframes for both.
 const felt=which>=3&&!local&&isNatural();$('feelings').hidden=$('keyFace').hidden=!felt;$('expressions').hidden=felt;
 for(const id of ['rig','finish'])$(id).hidden=which<3;
 syncBody();
}
for(const button of panels)button.onclick=()=>showPanel(button.dataset.panel);
$('grid').onclick=()=>$('grid').setAttribute('aria-pressed',$('shot').classList.toggle('showGrid'));
$('capture').onclick=$('savePicture').onclick=()=>{
 if(gone||change.now&&!characters[which])return message(WAIT);
 const out=document.createElement('canvas');
 out.width=canvas.width;out.height=canvas.height;faceDots.clean();
 const ctx=out.getContext('2d'),bg=backdrop;
 const [center,edge]=[['#8a93a2','#414855'],['#fff','#c6cfda'],['#f4e9dd','#968981']][bg];
 ctx.save();
 ctx.scale(out.width,out.height);
 const y=bg ? .5 : .4;
 const gradient=ctx.createRadialGradient(.5,y,0,.5,y,Math.SQRT2*(1-y));
 gradient.addColorStop(0,center);gradient.addColorStop(bg?1:.88,edge);
 ctx.fillStyle=gradient;ctx.fillRect(0,0,1,1);ctx.restore();
 draw();ctx.drawImage(canvas,0,0);
 out.toBlob(blob=>{
  if(!blob)return message('Picture could not be saved.');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);link.download='Human-Studio.png';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);message('Picture saved.');
 });
};

function recordFrame(){
 if(!recording)return;
 const {ctx,out}=recording;
 ctx.fillStyle=['#596272','#e5eaf0','#bbaea4'][backdrop];
 ctx.fillRect(0,0,out.width,out.height);
 ctx.drawImage(canvas,0,0,out.width,out.height);
}
function recordLabel(on){
 $('record').classList.toggle('on',on);
 $('record').firstElementChild.textContent=$('saveVideo').textContent=on?'Stop & save':'Record video';
}
$('record').onclick=$('saveVideo').onclick=()=>{
 if(recording){finishRecording();return}
 if(song.active&&$('music').paused)return message('Resume the song before recording.');
 if(!song.active&&!running)$('play').click();
 if(!song.active&&!running)return;
 let stream;
 try{
  const out=document.createElement('canvas'),scale=Math.min(1,1280/canvas.width,720/canvas.height);
  out.width=Math.max(2,2*Math.round(canvas.width*scale/2));
  out.height=Math.max(2,2*Math.round(canvas.height*scale/2));
  const ctx=out.getContext('2d');
  stream=out.captureStream(30);
  const audio=song.active?song.recordAudio():null;
  if(audio)stream.addTrack(audio);
  const mimeType=['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m));
  const recorder=new MediaRecorder(stream,mimeType?{mimeType}:{});
  const chunks=[];
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  recorder.onstop=()=>{
   stream.getTracks().forEach(t=>t.stop());
   if(recording?.recorder!==recorder)return;
   clearTimeout(recording.timer);recording=null;
   recordLabel(false);
   if(!chunks.length)return message('No frames recorded.');
   const ext=recorder.mimeType.includes('mp4')?'mp4':'webm';
   download(new Blob(chunks,{type:recorder.mimeType}),'Studio.'+ext);
   message('Video saved · '+ext.toUpperCase());
  };
  recorder.start(1000);
  recording={ctx,out,recorder,timer:setTimeout(finishRecording,90000)};
  recordLabel(true);
  message('Recording · up to 90 seconds');draw();
 }catch{
  stream?.getTracks().forEach(t=>t.stop());
  message('Recording unavailable. Try current Chrome.');
 }
};
function finishRecording(){
 if(recording?.recorder.state==='recording')recording.recorder.stop();
}
$('music').addEventListener('ended',finishRecording);
$('music').addEventListener('pause',()=>{if(song.active)finishRecording()});
const blocked=()=>files.has(which)?'Local files cannot be exported here.':'Turn off Compare to save one character.';
async function saveRig(animated,vrm=false,pack=false){
 if(change.now)return message(WAIT);
 if(exporting)return;
 if(which<3||comparing||files.has(which)){
  return message(blocked());
 }
 if(animated&&!keep())return;
 const id=which;
 const style={...looks[id-3]},profile={...bodyEditor.edited(id-3)},move=partOf(realistic.move,cast2(id,realistic.move).indexOf(id)===1),weapon=realistic.weapon,gaze=realistic.contact?0:realistic.gaze;
 const track=structuredClone(keys),start=rest.value;
 exporting=true;syncTools();
 message('Preparing your file…');
 try{
  const src=await bundledModel(id);
  const blob=await exportRig({src,profile,style,move,weapon,gaze,feeling:feeling.value,keys:track,animated,vrm,rest:start,pack,fine:inFile.value==='fine'});
  download(blob,names[id]+(style.bodyMode?'-'+style.bodyMode:'')+(vrm?'.vrm':(pack?'-fighting':animated?'-motion':'-rig')+(start==='TPose'?'-tpose':'')+'.glb'));
  message('3D file saved · '+(vrm?'VRM':'GLB')+' · '+(blob.size/1e6).toFixed(1)+' MB');
 }catch(err){console.error(err);message('Could not save. Choose the character again and retry.')}
 finally{exporting=false;syncTools()}
}
$('vrm').onclick=()=>saveRig(false,true);
$('glb').onclick=()=>saveRig(false);
$('animated').onclick=()=>saveRig(true);
$('fightPack').onclick=()=>saveRig(true,false,true);
const looks=codes.map(savedStyle);
// Body mode. A mode that came from a link, or that replaced one that could not load, is not saved.
const visiting=new Set(),NO_BODY={android:'Could not load the Android body. Choose it again in Body.','white-clay':'Could not load the White Clay body. Choose it again in Body.'};
const modes=choices($('bodyMode'),mode=>{if(mode==='human'||bodies[codes[which-3]]?.includes(mode))changeLook(withMode(looks[which-3],mode),true)});
modes.fill([['human','Human'],['white-clay','White Clay'],['android','Android']]);
// The other body on screen, or nothing for the person.
const worn=()=>files.has(which)?undefined:looks[which-3]?.bodyMode;
function syncBody(){
 const code=codes[which-3],on=worn();
 $('modePanel').hidden=!bodies[code]||files.has(which);
 // While another body loads, its button is the marked one, and it shows that it is busy.
 modes.value=change.now?.mode??on??'human';
 modes.each((button,key)=>button.setAttribute('aria-busy',key===change.now?.mode));
 $('clothesNote').hidden=!on;$('modeNote').hidden=$('plateNote').hidden=on!=='android';$('clayNote').hidden=on!=='white-clay';
 bodyEditor.limit(on==='android'?(WEAK[code]??[]):[]);
 $('supportRow').hidden=!!on;
 lookControls(change.now?.kind!=='look');faceDots.update();
 exploreLink();
}
// Explore loads its own character. While one is on its way, the link names that one, never the
// one it replaces. A new haircut or outfit is saved only when it has loaded, so the link waits.
function exploreLink(){
 const now=change.now,next=now?.which??which,mode=now?.mode??(visiting.has(next)?looks[next-3]?.bodyMode||'human':'');
 if(now?.kind==='look'&&!mode)$('explore').removeAttribute('href');
 else $('explore').href='explore.html'+(mode?'?body='+mode:'')+'#'+codes[next-3];
 $('explore').setAttribute('aria-disabled',!$('explore').hasAttribute('href'));
}
function settle(id){
 visiting.delete(id);
 const url=new URL(location.href);
 if(!url.searchParams.has('body'))return;
 url.searchParams.delete('body');history.replaceState(null,'',url);
}
const channelsStyle=['hair','shirt','bottom'];
const clothes={};
for(const key of ['haircut','outfit','footwear'])clothes[key]=choices($(key),v=>{
 const style={...looks[which-3]};
 // The look the character comes with needs no saved setting.
 if(v===own(key))delete style[key];else style[key]=v;
 if(style.outfit!=='tank')delete style.footwear;
 if(key==='outfit')delete style.variant;
 changeLook(style);
});
clothes.footwear.fill([['shoes','Sneakers'],['bare','Barefoot']]);
// A costume takes the place of the outfit. A click on the worn one takes it off.
const inCostume=style=>style?.outfit==='mine'||!!libraryId(style?.outfit)||Object.hasOwn(costumesFor('female'),style?.outfit||'');
const costumeButtons=choices($('costume'),v=>{
 const {footwear,outfit,variant,...style}=looks[which-3];
 changeLook(outfit===v?style:{...style,outfit:v});
});
// Some costumes come in more than one color.
const variants=choices($('variant'),v=>{const {variant,...style}=looks[which-3];changeLook(v==='main'?style:{...style,variant:v})});
const library=libraryPanel({box:$('library'),note:$('libraryNote'),family:()=>catalog[which-3]?.family,worn:()=>looks[which-3]?.outfit,
 wear(outfit){const {footwear,outfit:_,variant,...style}=looks[which-3];message('Getting the outfit…');return changeLook(outfit?{...style,outfit}:style)}});
costumeButtons.fill(Object.entries(costumesFor('female')).map(([k,c])=>[k,c.label]));
const own=key=>key==='footwear'?'shoes':catalog[which-3][key==='haircut'?'hair':'kit'];
// While a slider moves, show a quick version. Save when it is let go.
let outfitFrame;
const outfits=outfitPanel({look:()=>looks[which-3],wear:style=>changeLook(style),message,
 keep(style){cancelAnimationFrame(outfitFrame);if(characters[which])characters[which].draft=false;setStyle(style)},
 live(style){looks[which-3]=style;if(characters[which])characters[which].draft=true;cancelAnimationFrame(outfitFrame);outfitFrame=requestAnimationFrame(()=>{syncStyle();draw()})}});
const glassKinds=choices($('glasses'),v=>{const {glasses:_,...style}=looks[which-3];setStyle(v==='none'?style:{...style,glasses:v})});
glassKinds.fill([['none','None'],...Object.entries(glasses)]);
const frameTones=choices($('frame'),v=>setStyle({...looks[which-3],frame:v}));
for(const [name,value] of Object.entries(frames)){const b=frameTones.add(value,name);b.title=name;b.style.setProperty('--tone',value)}
// Presets for the face. "Original" removes the setting.
const tones={},named={...palettes,hair:hairTones};
for(const [key,palette] of Object.entries(named)){
 const group=tones[key]=choices($('tone-'+key),value=>{
  const style={...looks[which-3]};
  if(value)style[key]=value;else delete style[key];
  setStyle(style);
 });
 for(const [name,value] of [['Original',''],...Object.entries(palette)]){
  const button=group.add(value,name);
  button.title=name;if(value)button.style.setProperty('--tone',value);
 }
}
// Fine skin is worked out beside the page. Until it is ready the person keeps the skin of before.
const skinBars=skinPanel($('skinSliders'),async(values,last)=>{
 const id=which,actor=characters[id];if(!last){looks[id-3]=withSkin(looks[id-3],values);syncStyle()}else if(setStyle(withSkin(looks[id-3],values))===undefined)return;
 if(!actor)return;
 message('Changing the skin…');
 // The second call is for what was chosen while the first one was ending.
 const first=await actor?.natural?.complete(),more=await actor?.natural?.complete();if(!actor||characters[id]!==actor)return;
 if((first||more)&&!running)draw();syncFile();if(id===which)message(actor.skinFault?'Could not change the skin. Please retry.':'Skin changed.');
});
const faceSliders=new Map(),facePanels=new Map();let faceFrame;
const faceParts=choices($('faceParts'),name=>facePanels.get(name).scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
for(const [group,controls] of Object.entries(faceGroups)){
 // All of them are on the page. The buttons above only go to a part.
 const panel=document.createElement('div'),title=document.createElement('h3');title.textContent=group;panel.append(title);
 for(const [key,name] of Object.entries(controls)){
  const label=document.createElement('label'),input=document.createElement('input'),output=document.createElement('output');
  input.type='range';input.min=-100;input.max=100;input.id='face-'+key;
  label.append(name,input,output);panel.append(label);faceSliders.set(key,input);
  input.oninput=()=>{output.textContent=input.value+'%';faceDots.slide(key);shapeFace(false)};
  input.onchange=()=>{shapeFace(true);faceDots.fade()};
 }
 facePanels.set(group,panel);faceParts.add(group,group);$('faceSliders').append(panel);
}
faceParts.value='Face';
// The way back, for this visit. A drag counts as one step.
const faceHistory=new Map();let faceFrom=null;
const stepsOf=()=>{if(!faceHistory.has(which))faceHistory.set(which,{undo:[],redo:[]});return faceHistory.get(which)};
function keepFace(face,to='undo'){
 undoTarget='shape';
 const steps=stepsOf()[to];
 const was=faceFrom||looks[which-3]?.face||{};faceFrom=null;
 if(JSON.stringify(was)!==JSON.stringify(face)){steps.push(was);if(steps.length>60)steps.shift()}
 const {face:_,...rest}=looks[which-3];
 return setStyle(Object.keys(face).length?{...rest,face}:rest);
}
const faceButtons=()=>{for(const k of ['undo','redo'])$(k+'Face').disabled=!stepsOf()[k].length||faceSliders.get('jaw').disabled;if(starts.value&&JSON.stringify(looks[which-3]?.face)!==JSON.stringify(faceStarts[starts.value]))starts.value=null};
const newFace=face=>{stepsOf().redo=[];return keepFace(face)};
const faceStep=(from,to)=>{const face=stepsOf()[from].pop();if(face)keepFace(face,to)};
$('undoFace').onclick=()=>faceStep('undo','redo');$('redoFace').onclick=()=>faceStep('redo','undo');
const starts=choices($('faceStarts'),name=>newFace({...faceStarts[name]}));
for(const name of Object.keys(faceStarts))starts.add(name,name);
// Both the sliders and the circles on the face end here.
function shapeFace(save){
 if(!faceFrom)faceFrom=looks[which-3]?.face||{};
 const face=Object.fromEntries([...faceSliders].map(([k,i])=>[k,+i.value]).filter(([,v])=>v));
 const {face:_,...rest}=looks[which-3],style=Object.keys(face).length?{...rest,face}:rest;
 cancelAnimationFrame(faceFrame);
 if(save)return newFace(face);
 looks[which-3]=style;
 faceFrame=requestAnimationFrame(()=>{syncStyle();draw()});
}
faceDots=faceCircles({shot:$('shot'),canvas,scene,cam,redraw:draw,
 actor:()=>characters[which],
 values:()=>Object.fromEntries([...faceSliders].map(([k,i])=>[k,+i.value])),
 enabled:()=>shaping()&&!running&&!song.active&&!recording&&!faceSliders.get('jaw').disabled&&!document.body.classList.contains('focus'),
 change(face,save){for(const [k,v] of Object.entries(face)){const input=faceSliders.get(k);input.value=v;input.nextElementSibling.textContent=v+'%'}shapeFace(save)},
 open(group){message('');faceParts.value=group;facePanels.get(group)?.scrollIntoView({block:'nearest'})}});
try{if(localStorage.getItem('face-circles')==='off')faceDots.on=false}catch{}
$('dots').setAttribute('aria-pressed',faceDots.on);
$('dots').onclick=()=>{
 faceDots.on=!faceDots.on;$('dots').setAttribute('aria-pressed',faceDots.on);
 try{localStorage.setItem('face-circles',faceDots.on?'on':'off')}catch{}
 if(views.value==='Head')show('Head');else draw();
 if(faceDots.on)message('Drag a circle to shape the face.');
};
$('clearFace').onclick=()=>newFace({});
function syncStyle(){
 const colors=looks[which-3];
 if(!colors||files.has(which))return;
 $('footwearRow').hidden=colors.outfit!=='tank'||!!colors.bodyMode;
 for(const key in clothes)clothes[key].value=colors[key]||own(key);
 const mine=costumesFor(catalog[which-3].family);costumeButtons.each((button,key)=>{button.hidden=!Object.hasOwn(mine,key)});
 costumeButtons.value=inCostume(colors)?colors.outfit:null;
 const tints=mine[colors.outfit]?.colors;$('variantRow').hidden=!tints||!!colors.bodyMode;
 if(tints){variants.fill([['main',mine[colors.outfit].main||'Black'],...Object.entries(tints).map(([k,c])=>[k,c.label])]);variants.value=colors.variant||'main'}
 library.sync();
 if(inCostume(colors))clothes.outfit.value=null;
 outfits.sync();
 for(const key of ['shirt','bottom'])$('color-'+key).disabled=inCostume(colors)||!!worn();
 for(const key of channelsStyle){
  $('color-'+key).value=colors[key]||'#ffffff';
  $('color-'+key).parentElement.classList.toggle('plain',!colors[key]);
 }
 glassKinds.value=colors.glasses||'none';$('frameRow').hidden=!colors.glasses;frameTones.value=colors.frame||'';
 for(const [key,palette] of Object.entries(named)){
  tones[key].value=colors[key]||'';
  // A color from an older version or a changed file may have no name.
  $('name-'+key).textContent=colors[key]?Object.keys(palette).find(n=>palette[n]===colors[key])||'':'Original';
 }
 faceButtons();skinBars.show(colors);
 for(const [key,input] of faceSliders){input.value=colors.face?.[key]||0;input.nextElementSibling.textContent=input.value+'%'}
 $('clearFace').hidden=!colors.face;
 $('portraitReset').hidden=!colors.portrait&&!colors.fit;
 characters[which]?.applyStyle(colors);
}
function setStyle(colors){
 if(which<3||files.has(which))return;
 const code=codes[which-3];
 if(colors.bodyMode&&!bodies[code]?.includes(colors.bodyMode))return;
 looks[which-3]=colors;
 const kept=visiting.has(which)?withMode(colors,savedStyle(code).bodyMode):colors;
 let saved=true;
 // Without storage the link to Explore has to carry the body, as it does for a linked visit.
 try{localStorage.setItem('look-'+code,JSON.stringify(kept))}catch{saved=false;visiting.add(which)}
 syncStyle();syncBody();draw();
 if(!saved)message('Cannot save on this device. Changes last until you close the page.');
 return saved;
}
for(const key of channelsStyle)$('color-'+key).oninput=e=>setStyle({...looks[which-3],[key]:e.target.value});
function lookControls(on){
 for(const el of document.querySelectorAll('#stylePanel input,#stylePanel button,#photoShape button,#faceLook button,#faceLook input'))
  el.disabled=!on||worn()&&(!!el.closest('#outfit,#costume,#variant,#library,#ideas,#myOutfits,#designer')||['color-shirt','color-bottom'].includes(el.id))||inCostume(looks[which-3])&&['color-shirt','color-bottom'].includes(el.id);
 outfits.sync();faceButtons();if(which>2&&looks[which-3])skinBars.show(looks[which-3],on);
}
// `chosen`: the body mode was picked by a person or a project, so it is saved from now on.
// `job`: all that has to start once more, if somebody leaves the page while it is loading.
async function changeLook(style,chosen=false,job=null){
 faceDots.release();
 const id=which,prior=characters[id],current=looks[id-3];
 if(id<3||files.has(id)||style.bodyMode&&!bodies[codes[id-3]]?.includes(style.bodyMode))return false;
 const again=job??(()=>which===id&&changeLook(style,chosen));
 // A photo can be ready just when this person comes back to the page. Then the look follows at once.
 if(!prior){if(gone&&change.now?.kind!=='cast'&&open?.kind!=='cast'){open={kind:'look',again};retry()}return false}
 const swap=current.bodyMode!==style.bodyMode,same=current.haircut===style.haircut&&current.outfit===style.outfit&&current.footwear===style.footwear&&current.variant===style.variant&&
  (current.fit===style.fit||JSON.stringify(current.fit)===JSON.stringify(style.fit));
 const before=change.now; // A character or look that is still loading is cancelled here.
 const request=change.begin({kind:'look',mode:swap&&same?style.bodyMode||'human':undefined,again});
 cast.value=id;with2(id);
 if(same&&!swap){
  if(chosen)settle(id);
  change.end(request);
  if(setStyle(style)&&before)message(chosen?'Stopped. The body stays as it was.':'Look changed.');
  // Fine skin that was changed in another tab or by a project.
  detailed(id,prior);
  return true;
 }
 message(swap?'Changing the body…':'Changing the look…');
 try{
  const next=await dressed(await bundledModel(id),style,waits(request));if(change.latest(request))await soon(next,current.haircut===style.haircut?1200:500);
  if(!change.latest(request)||which!==id){next.dispose();return false}
  drop(id);characters[id]=next;scene.add(next.root);fillSkin(id,style);
  if(chosen)settle(id);
  if(setStyle(style))message(swap?'Body changed.':'Look changed.');
  return true;
 }catch(e){
  if(change.latest(request)){syncStyle();message(swap&&NO_BODY[style.bodyMode]||'Could not change the look. Please retry.')}
  if(!(e instanceof Stopped))console.error(e);return false;
 }
 finally{change.end(request)}
}
$('clearColors').onclick=()=>{
 // The face keeps its shape and colors.
 const kept=Object.entries(looks[which-3]).filter(([key])=>['portrait','face','fit','bodyMode','complexion',...Object.keys(palettes)].includes(key));
 const style=Object.fromEntries(kept);
 // Hair that was fitted as a ponytail belongs to the face.
 if(style.fit?.hair.pulled)style.haircut='ponytail01';
 changeLook(style);
};
$('saveProject').onclick=async()=>{
 if(change.now)return message(WAIT);
 if(comparing||which<3||files.has(which))return message(blocked());
 if(dirty)time=Math.round(time*100)/100;
 if(!keep(false))return;
 const id=codes[which-3],own=!!routine(realistic.move)?.own;
 // Snapshot the same person and time even if a movement file takes a while.
 const snapshot=structuredClone({format:'hs-project/1',id,shape:bodyEditor.edited(which-3),style:looks[which-3],
  move:own?rest.value:realistic.move,...(feeling.value&&{feeling:feeling.value}),...(weapon.value==='none'?{}:{weapon:weapon.value}),contact:!!realistic.contact,gaze:realistic.gaze,time,keys});
 const movement=own||standing(realistic.move)?await mine.forProject($('movementInProject').checked,id).catch(()=>null):null;
 const data=project({...snapshot,...(movement?{movement}:{})});
 download(new Blob([JSON.stringify(data)],{type:'application/json'}),id+'.studio.json');
 message('Project saved. Open it here to continue, or send it to a friend.');
};
$('loadProject').onclick=()=>$('projectFile').click();
$('projectFile').onchange=async e=>{
 const f=e.target.files[0],prior=change.id;e.target.value='';
 if(!f)return;
 try{
  if(f.size>6e6)throw Error();
  const data=project(JSON.parse(await f.text()));
  // Only a movement makes a project large.
  if(f.size>131072&&!data.movement?.data)throw Error();
  const i=3+codes.indexOf(data.id);
  if(files.has(i))return message('Restore Community models before opening this project.');
  if(!change.latest(prior))return message('Character changed. Choose the file again.');
  if(!confirm('Replace the expression timeline and saved build and colors for '+names[i]+'?'))return;
  // All of it starts once more, if somebody leaves the page while it is loading.
  const put=async()=>{
  const selection=change.id+1;
  if(!await select(i,false,undefined,put)||!change.latest(selection))return;
  if(!await changeLook(data.style,true,put)||which!==i)return;
  bodyEditor.apply(data.shape);contact(!!data.contact);
  const own=await mine.fromProject(data.movement,data.id);if(which!==i)return;
  setMove(own??data.move);setWeapon(data.weapon);feeling.value=data.feeling;
  realistic.gaze=data.gaze;$('gaze').value=Math.round(data.gaze*100);
  load(data.keys,2);seek(data.time);
  // A dance may have gone a long way already. The near views look for the person again.
  if(['Head','Hips'].includes(views.value))show(views.value);
  if(data.movement&&!own){showPanel('Motion');$('movementMissing').scrollIntoView({block:'center'})}
  message(data.movement&&!own?'Project opened. Its movement is not on this device.':'Project opened · press Play to preview.');
  };
  await put();
 }catch{message('Choose a valid .studio.json file. The limit is 128 KB, or 6 MB with a movement in it.')}
};
const routeFor=i=>catalog[i-3]?.route||'a06';
window.publicView=()=>{
 if(!$('intro').hidden)return 'a06';
 if(!comparing)return routeFor(which);
 const people=pairs[which],second=people.find(i=>i!==which);
 const group=catalog[which-3].pair;
 return catalog.findIndex(c=>c.pair===group)+3===which&&pairFor(which).includes(second)?group:'pair-'+routeFor(which)+'-'+routeFor(second);
};
let firstVisit=true;
function rememberPerson(){
 const view=window.publicView(),url=new URL(location.href);
 if(!(firstVisit&&['','sing','club','compare'].includes(route)))url.hash=view;
 firstVisit=false;
 if(comparing||!visiting.has(which))url.searchParams.delete('body');
 if(url.href!==location.href)try{history.replaceState(null,'',url)}catch{}
 for(const a of document.querySelectorAll('a[href*="fit.html?"]')){
  const fit=new URL(a.href);fit.searchParams.set('back',routeFor(which));a.href=fit.href;
 }
}
photoPreview($,()=>which,async(portrait,unread)=>{
 const style={...looks[which-3]};
 if(portrait){
  // The photo replaces what was set by hand.
  delete style.fit;
  style.portrait=portrait;delete style.face;if(portrait.skin)delete style.skin;
 }else{delete style.portrait;delete style.fit}
 if(!await changeLook(style))return;
 message(unread?'Face shape matched. The two cheeks differ too much to match the skin.':portrait?'Face shape matched to your photo.':'Face shape is back to the original.');
});
contact(true);
const route=location.hash.slice(1);
// Only the landing page and explicit sing link open on the vocal demo.
// Shared poses, motion previews and project edits keep the silent timeline.
if(!route||route==='sing'){
 welcome=true;offerSong(true);
}
if(route==='club')setMove(danceList[0].id);
showPanel(route==='sing'||route==='club'?'Motion':'Character');
const initial=route==='club'?3+codes.indexOf('f01'):route==='sing'?5:catalog.findIndex(c=>c.route===route)+3;
const group=catalog.findIndex(c=>c.pair===route);
const requested=route.startsWith('pair-')?route.slice(5).split('-').map(name=>catalog.findIndex(c=>c.route===name)+3):[];
const duo=requested.length===2&&requested.every(i=>i>=3)&&requested[0]!==requested[1];
const first=duo?requested[0]:route==='compare'?3:group>=0?group+3:Math.max(3,initial),both=duo||route==='compare'||group>=0;
const linked=both?null:linkedMode(codes[first-3],location.search);
if(linked&&linked!==(looks[first-3].bodyMode||'human')){
 looks[first-3]=withMode(looks[first-3],linked);visiting.add(first);
}
const returned=new URLSearchParams(location.search).get('from')==='fit'&&!!looks[0].fit;
if(returned){
 showPanel('Face');
 const url=new URL(location.href);url.searchParams.delete('from');history.replaceState(null,'',url);
}
// A link from the outfit library puts one of its outfits on.
const wanted=new URLSearchParams(location.search).get('outfit'),order=!both&&wanted&&libraryId('library:'+wanted)?'library:'+wanted:null;
if(wanted!=null){const url=new URL(location.href);url.searchParams.delete('outfit');history.replaceState(null,'',url)}
const opening=()=>select(first,both,duo?requested:undefined,opening).then(done=>{
 if(done&&order){const {footwear,outfit,variant,...style}=looks[first-3];message('Getting the outfit…');changeLook(withMode({...style,outfit:order},'human'),true)}
 if(done&&returned){show('Head');message('Your photo face is on A06. Now change anything you like.')}});
opening();
// Another tab changed a look, for example Face Fit. Take it over, or the next change here would undo it.
addEventListener('storage',e=>{
 const i=codes.findIndex(id=>e.key==='look-'+id);if(i<0)return;
 const id=i+3,style=savedStyle(codes[i]);
 if(id===which&&characters[id]&&!files.has(id))return changeLook(style,true);
 looks[i]=style;
 // Somebody who is just coming back to the page is being built in the look of before, so that starts once more.
 if(gone&&id===which&&change.now&&change.now.kind!=='away'){const next=change.now.again??renew;change.end(change.now.id);return void next()}
 if(!files.has(id)&&!comparing)drop(id);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishRecording();if(document.hidden)song.active?song.pause():stop()});
