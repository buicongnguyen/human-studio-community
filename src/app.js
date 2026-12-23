/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {photoPreview} from './portrait.js';
import {club,routine,addClub} from './club.js';
import {catalog,pairFor,wardrobe} from './catalog.js';
import {singer} from './song.js';
import {dressed} from './wardrobe.js';
import {exportRig,download} from './export.js';
let song,recording;
import './language-ui.js';
import {project,savedStyle} from './project.js';
import {codes,editor} from './body.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {character} from './rig.js';
import * as T from 'three';

import {expressions,expression,channels,hello,listen,sample,validate,put} from './motion.js';

const $=s=>document.getElementById(s);
const canvas=document.querySelector('canvas');
if(!canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:false})){location.replace('reel.html');throw Error('WebGL unavailable')}
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:false});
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
let inspection=null,comparing=false,redo=[],which=3, time=1.22, angle=0, pitch=0, drag, running=false, start=0, preset=0, pending=0;
let keys=structuredClone(hello),base=structuredClone(hello),values=[],undo=[],dirty=false;
const realistic={mode:'Studio',zoom:false,rig:false,shape:[0,0,0,0,0],move:'Still',gaze:0};
const controls=channels.map((id,i)=>{
 const label=document.createElement('label');
 label.append(id[0].toUpperCase()+id.slice(1));
 const input=document.createElement('input'),out=document.createElement('input');
 Object.assign(input,{type:'range',min:0,max:100,id});
 Object.assign(out,{type:'number',min:0,max:100});
 out.setAttribute('aria-label',id+' value');
 out.onchange=()=>{if(!out.value){out.value=input.value;return}input.value=out.value;out.value=input.value;input.oninput();keep()};
 input.onchange=()=>{if(keep())message('Saved locally · Recover restores the latest motion.')}
 input.oninput=()=>{stop();values[i]=+input.value/100;dirty=true;message('Preview only · set a keyframe to save your change.');draw()};
 label.append(input,out);$('controls').append(label);return [input,out];
});
for(const name of Object.keys(expressions)){
 const button=document.createElement('button');button.textContent=name;
 button.onclick=()=>{
  stop();values=expression(name,values);dirty=true;draw();
  message(name+' preview · Set keyframe to keep it.');
 };
 $('looks').append(button);
}
function message(t){$('status').textContent=t}
function draw(){
 if($('shot').classList.contains('preview'))return;
 const pair=pairs[which];
 $('take').textContent=comparing?pair.map(i=>labels[i-3].split(' ')[0]).join('  /  '):labels[which-3];
 const vocal=song?.active?song.sample():null;
 const round=vocal?Math.min(vocal.open,vocal.round):0;
 const spread=vocal?vocal.open-round:0;
 const accent=vocal ? .5+.5*Math.sin(vocal.t*3.6):0;
 const pose=vocal?[.07+spread*(.23+.12*accent),Math.max(0,1-Math.abs(vocal.t%3.7-2)/.11),
   .79*vocal.open,.06+.23*vocal.open*accent,.5,.5,.3]:values;
 const settings=vocal?{...realistic,move:routine(realistic.move)?realistic.move:'Sing',pucker:.58*round,round,spread,squint:spread*accent}:realistic;
 characters.forEach((c,j)=>{
   c.root.visible=comparing?pair.includes(j):j===which;
   c.root.position.set(comparing?(pair.indexOf(j)-.5)*(realistic.zoom?1.64:inspection==='Head'?1.59:2.95):0,0,0).applyQuaternion(cam.quaternion);
   if(!c.root.visible)return;
   c.root.rotation.set(pitch,angle,0,'YXZ');if(j>=3)settings.profile=bodyEditor.get(j-3);
   c.pose(pose,vocal?vocal.t:time*(routine(settings.move)?.seconds??4)/4,settings);
   if(j>=3&&realistic.contact)c.contact(cam);
 });
 renderer.render(scene,cam);
 recordFrame();
 controls.forEach(([input,out],i)=>{input.value=Math.round(values[i]*100);if(document.activeElement!==out)out.value=input.value});
 $('time').value=Math.round(time*100);
 const length=routine(realistic.move)?.seconds??4;
 $('clock').value=length===4?time.toFixed(2)+' / 4 s':(time*length/4).toFixed(1)+' / '+Number(length.toFixed(1))+' s';
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
}
function seek(t){time=t;values=sample(keys,t);dirty=false;draw()}
function ticks(){
 $('ticks').replaceChildren(...keys.map(([t])=>{
  const b=document.createElement('b');b.style.left=t*25+'%';return b;
 }));
}
function timelineMode(){
 if(!$('play').hasAttribute('data-song'))return;
 $('play').removeAttribute('data-song');
 $('play').removeAttribute('aria-describedby');
 $('play').textContent='Play';
}
function stop(){
 finishRecording();
 if(song?.active)song.close();
 cancelAnimationFrame(pending);
 if(running)$('play').textContent='Play';
 running=false;
}
function play(t){
 if(!running)return;
 seek(((t-start)/1000*4/(routine(realistic.move)?.seconds??4)+4)%4);pending=requestAnimationFrame(play);
}
function keep(){
 stop();
 if(!dirty)return true;
 const next=structuredClone(keys);
 put(next,time,values);
 if(next.length>241){message('Maximum 241 frames. Edit an existing key.');return false}
 redo=[];undo.push(keys);if(undo.length>40)undo.shift();
 keys=next;persist();dirty=false;ticks();draw();message('Keyframe saved at '+time.toFixed(2)+' s.');return true;
}
$('key').onclick=()=>{time=Math.round(time*100)/100;dirty=true;keep()};
$('play').onclick=()=>{
 if(song?.active)return song.toggle();
 if(!$('intro').hidden)return;
 if($('play').hasAttribute('data-song'))return song.playWelcome();
 if(running)return stop();
 if(!keep())return;
 start=performance.now()-250*time*(routine(realistic.move)?.seconds??4);running=true;
 $('play').textContent='Pause';pending=requestAnimationFrame(play);
};
$('undo').onclick=()=>{stop();if(!undo.length)return;redo.push(keys);keys=undo.pop();persist();ticks();seek(time);message('Undid last edit.')};
function persist(){
 try{localStorage.setItem('studio-take',JSON.stringify({format:'hs-motion/1',keys}))}catch{message('Local storage unavailable. Save JSON instead.')}
}
$('restore').onclick=()=>{
 try{load(validate(JSON.parse(localStorage.getItem('studio-take'))).keys,2)}
 catch{message('No saved motion on this device.')}
};
$('redo').onclick=()=>{stop();if(!redo.length)return;undo.push(keys);keys=redo.pop();persist();ticks();seek(time)};
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
  if(e.target.closest('#bodyPanel')){
   if(!e.shiftKey){e.preventDefault();$('undoBody').click()}
   return;
  }
  e.preventDefault();$(e.shiftKey?'redo':'undo').click()
 }
});
$('time').oninput=e=>{timelineMode();stop();seek(+e.target.value/100);message('Set a keyframe after editing.')};
function load(data,n){
 timelineMode();
 stop();base=structuredClone(data);keys=structuredClone(base);preset=n;undo=[];redo=[];
 $('take').textContent=['01 / HELLO','02 / LISTEN','03 / IMPORT'][n];
 document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.preset===n));
 ticks();seek(n===2?0:1.22);message('Adjust a slider, then set a keyframe.');
}
$('reset').onclick=()=>load(base,preset);
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>load([hello,listen][+b.dataset.preset],+b.dataset.preset));
$('file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  if(f.size>131072)throw Error('Choose a motion file smaller than 128 KiB.');
  const take=validate(JSON.parse(await f.text()));
  load(take.keys,2);message('Loaded '+take.keys.length+' keys on this device.');
 }catch{message('Could not load this file. Use a valid hs-motion/1 JSON under 128 KiB.')}
};
$('save').onclick=()=>{
 if(!keep())return;
 const a=document.createElement('a');
 const take=validate({format:'hs-motion/1',keys});
 a.href=URL.createObjectURL(new Blob([JSON.stringify(take)],{type:'application/json'}));
 a.download='human-studio-motion.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);message('Motion saved. No character or images in the file.');
};
const orbit=new OrbitControls(cam,canvas);
orbit.minZoom=.45;orbit.maxZoom=9;
orbit.target.set(0,.28,0);cam.position.set(0,.28,7);orbit.update();
orbit.addEventListener('change',draw);
canvas.addEventListener('webglcontextrestored',()=>draw());
function view(degrees=0,height=.28,zoom=1){
 inspection=null;
 const a=degrees*Math.PI/180;
 cam.position.set(7*Math.sin(a),height,7*Math.cos(a));
 orbit.target.set(0,height,0);cam.zoom=zoom;cam.updateProjectionMatrix();orbit.update();draw();
}
$('center').onclick=()=>realistic.zoom?$('zoom').click():view();
// Measure the current pose, not just the rest height. Orthographic framing
// uses world-space joint positions, including the seated pelvis and head.
function inspect(region){
 inspection=region;
 cam.position.set(0,.28,7);orbit.target.set(0,.28,0);orbit.update();draw();
 const target=new T.Vector3();
 const actor=characters[which];
 if(!actor)return;
 const head=region==='Head';
 const bone=actor.joints.get(head?'Head':'Hips')[0];
 bone.getWorldPosition(target);

 const half=cam.top-cam.bottom;
 const vertical=head ? .51:.81;
 const horizontal=(head ? .54:.93)+(comparing?(head ? .795:1.475):0);
 if(comparing){
  const other=characters[pairs[which].find(id=>id!==which)];
  const point=other.joints.get(head?'Head':'Hips')[0].getWorldPosition(new T.Vector3());
  target.lerp(point,.5);
 }
 const zoom=Math.min(half/(2*vertical),(cam.right-cam.left)/(2*horizontal));
 target.y+=head ? .135:-.13;
 cam.zoom=T.MathUtils.clamp(zoom,.45,9);
 orbit.target.copy(target);cam.position.copy(target).add(new T.Vector3(0,0,7));
 cam.updateProjectionMatrix();orbit.update();draw();
}
$('view').onchange=e=>{
 const v=e.target.value;
 if(realistic.zoom)$('zoom').click();
 if(v==='Head'||v==='Hips')inspect(v);
 else if(v==='Upper')view(0,1.27,1.7);
 else view(Number(v));
 e.target.selectedIndex=0;
};
$('surface').onchange=e=>{realistic.mode=e.target.value;draw()};
const lights=scene.children.filter(o=>o.isLight);
$('lights').onchange=e=>{
 const [key,rim,intensity]=[[0xfff1d8,0xffdfca,1],[0xfffdf8,0xd0eaff,1.13],[0xffb579,0xff9955,.86],[0xe1efff,0x78fff4,.64]][e.target.selectedIndex];
 lights[0].intensity=1.86*intensity;lights[1].color.setHex(key);lights[3].color.setHex(rim);
 lights[2].intensity=intensity*.92;draw()
};
canvas.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','+','-'].includes(e.key))return;
 e.preventDefault();
 if(e.key.startsWith('Arrow')){
  cam.position.sub(orbit.target).applyAxisAngle(cam.up,e.key==='ArrowLeft'?-.2:.2).add(orbit.target);
 }else cam.zoom=T.MathUtils.clamp(cam.zoom*(e.key==='+'?1.2:1/1.2),.45,9);
 cam.updateProjectionMatrix();orbit.update();draw();
};
function size(){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 renderer.setSize(w,h,false);
 if(!w||!h)return;
 const half=Math.max(realistic.zoom?1.49:catalog[which-3].family==='male'?2.73:2.45,(realistic.zoom?.91:1.55)*(comparing?2:1)*h/w);
 const offset=realistic.zoom?.28:0;
 cam.top=half+offset;cam.bottom=offset-half;cam.right=half*w/h;cam.left=-cam.right;cam.updateProjectionMatrix();draw();
}
load(hello,0);seek(0);size();$('shot').classList.add('waiting');
new ResizeObserver(()=>{
 size();
 if(inspection)inspect(inspection);
}).observe(canvas);
const lite=matchMedia('(max-width:900px), (pointer:coarse)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio,lite?1.15:1.65));
const names=Object.fromEntries(catalog.map((c,i)=>[i+3,c.route.toUpperCase()]));
for(const [i,c] of catalog.entries()){
 const item=$('cast').querySelector('[value="'+(i+3)+'"]');
 if(!item)$('cast').add(new Option(c.label,i+3),$('cast').querySelector('optgroup'));
}
const approved={"14ca17eca0676db117269254d224d4c87375488a7d43e8a6b1d8de5754542c79":3,"cadd8cd1fe4852fc6f2770dc7747e9d80c982a2cfa2ed69508ac91f464a8fd4d":3,"e36c5c59e9080e6fc6fa824ff71e0b39504c2f66fd824912cc3765c85e7d32d1":4,"12dae537882c92e5b9f03a410a1a45e8ecaf49998e4f860dc9e98ebf253a5ef9":4};
const files=new Map();
function markEditions(){
 for(const id of [3,4])$('cast').querySelector('[value="'+id+'"]').textContent=names[id]+(files.has(id)?' · Local':' · Community');
 $('restoreCommunity').hidden=!files.size;
}
$('restoreCommunity').onclick=()=>{
 for(const id of files.keys()){
   if(characters[id]){
     scene.remove(characters[id].root);characters[id].dispose();delete characters[id];
   }
 }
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
   if(files.get(id)!==file&&characters[id]){
     characters[id].dispose();scene.remove(characters[id].root);delete characters[id];
   }
   files.set(id,file);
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
 $('cast').value=3;
 $('compare').setAttribute('aria-pressed',false);
 $('take').textContent='A06 · R14 RENDER';
 $('play').parentElement.hidden=true;
 $('watch').hidden=false;
 message('Load both R26 files together for synchronized comparison.');
}

let token=0;

async function bundledModel(id){return codes[id-3]+(lite?'-lite':'')+'.glb'}
$('demo').onclick=e=>{e.preventDefault();select(3,true)};
async function select(i,pair=false){
 const nonce=++token;
 if(pair||files.has(i))timelineMode();
 $('play').disabled=!characters[which];
 stop();
 try{
  const list=pair?pairs[i]:[i];
  for(const id of list){
   if(characters[id])continue;
   message('Opening '+names[id]+'…');
   const c=files.has(id)?await character(await files.get(id).arrayBuffer()):await dressed(await bundledModel(id),looks[id-3]);
   if(nonce!==token){c.dispose();return}
   characters[id]=c;c.root.visible=false;scene.add(c.root);
  }
  if(nonce!==token)return;
  $('shot').classList.remove('preview');
  $('editing').hidden=$('play').parentElement.hidden=false;
  $('intro').hidden=$('watch').hidden=true;
  which=i;comparing=pair;
  for(const id of list)if(id>=3&&!files.has(id))characters[id].applyStyle(looks[id-3]);
  if(i>=3)for(const [key,options] of Object.entries(wardrobe[catalog[i-3].family])){
   $(key).replaceChildren(new Option('Original',''),...Object.entries(options).map(([k,v])=>new Option(v,k)));
  }
  syncStyle();
  $('shot').classList.toggle('paired',pair&&i>=3);
  if(i>=3)bodyEditor.select(i-3);
  $('bodyPanel').hidden=files.has(i);
  $('sing').hidden=files.has(i);
  $('motionFile').hidden=files.has(i)||pair;
  if(lite)for(let j=3;j<characters.length;j++){
    if(characters[j]&&!list.includes(j)){
      scene.remove(characters[j].root);characters[j].dispose();delete characters[j];
    }
  }
  $('pose').querySelector('[value="Custom"]')?.remove();
  if(realistic.move==='Custom'||files.has(i)){
     realistic.move='Still';$('pose').value='Still';
  }
  for(const option of $('pose').options)option.disabled=files.has(i)&&!['Still','Walk','Sway','Reach'].includes(option.value);
  $('explore').href='explore.html#'+(codes[i-3]||'s06');
  $('anatomy').hidden=false;
  syncTools();
  $('cast').value=i;
  $('compare').setAttribute('aria-pressed',pair);
  $('shot').classList.toggle('alt',true);
  $('shot').classList.remove('waiting');
  message(pair?'Same pose, time and view.':matchMedia('(pointer:coarse)').matches?'Drag to turn · Pinch to zoom.':'Drag to turn · Space plays.');
  size();view();return true;
 }catch(err){
  if(nonce!==token)return;
  $('cast').value=which;
  $('shot').classList.remove('waiting');
  if(!characters.slice(3).some(Boolean))preview();message('Load failed. Try again, or open the rendered reel.');
  console.error(err);
 }finally{
  if(nonce===token)$('play').disabled=!characters[which];
 }
}
$('compare').onclick=()=>$('intro').hidden?select(which,!comparing):$('models').click();
$('cast').onchange=e=>select(+e.target.value);
for(const k of ['zoom','rig']){
 $(k).onclick=()=>{realistic[k]=!realistic[k];if(k==='zoom')view();$(k).setAttribute('aria-pressed',realistic[k]);size()};
}
addClub($('pose'));
$('pose').onchange=e=>{
 const next=e.target.value;
 timelineMode();
 if(!keep()){$('pose').value=realistic.move;return}
 realistic.move=next;seek(0);
 if(next!=='Still')$('play').click();
};
function contact(on){
 realistic.contact=on;
 $('contact').setAttribute('aria-pressed',on);
 $('contact').textContent='Eye contact · '+(on?'On':'Off');
 $('gaze').disabled=on;
 draw();
}
$('contact').onclick=()=>contact(!realistic.contact);
$('gaze').oninput=e=>{realistic.gaze=e.target.value*.01;draw()};
$('importClip').onclick=()=>$('clip').click();
$('clip').onchange=async e=>{
 const f=e.target.files[0],id=token,c=characters[which];e.target.value='';
 if(!f||!c?.setCustom||comparing)return;
 try{
   const {readMotion,retarget}=await import('./import-motion.js');
   const tracks=await readMotion(f);
   if(token!==id||characters[which]!==c)return message('Character changed. Choose the clip again.');
   c.setCustom(retarget(c,tracks));
   if(!$('pose').querySelector('[value="Custom"]'))$('pose').add(new Option('Local clip','Custom'));
   $('pose').value='Custom';$('pose').dispatchEvent(new Event('change'));
   message('Local rotation preview · first compatible clip · no uploads.');
 }catch(err){message('Could not import. Use a self-contained GLB or FBX with Mixamo or Studio bones.')}
};
const bodyEditor=editor(draw);
song=singer($,draw,stop,message,()=>{timelineMode();finishRecording();draw();message('Expression timeline ready.')});
const panels=[...document.querySelectorAll('[data-panel]')];
function showPanel(name){
 if(['Face','Files'].includes(name)){
  timelineMode();
  if(song.active)song.close();
 }
 for(const button of panels)button.setAttribute('aria-pressed',button.dataset.panel===name);
 for(const section of document.querySelectorAll('[data-tool]'))section.hidden=section.dataset.tool!==name;
 $('panelTitle').textContent=name;
 $('scroll').scrollTop=0;
}
function syncTools(){
 $('stylePanel').hidden=files.has(which);
 $('saveProject').disabled=which<3||files.has(which)||comparing;
 $('rigExport').hidden=which<3||files.has(which)||comparing;
 $('record').hidden=files.has(which)||!window.MediaRecorder||!canvas.captureStream;
 for(const button of panels){
  const tool=button.dataset.panel;
  button.disabled=tool==='Body'&&files.has(which);
  if(button.disabled&&button.matches('[aria-pressed=true]'))showPanel('Face');
 }
 for(const id of ['zoom','rig','finish'])$(id).hidden=which<3;
}
for(const button of panels)button.onclick=()=>showPanel(button.dataset.panel);
$('grid').onclick=()=>$('grid').setAttribute('aria-pressed',$('shot').classList.toggle('showGrid'));
$('backdrop').onchange=e=>$('shot').dataset.bg=e.target.selectedIndex;
$('capture').onclick=()=>{
 const out=document.createElement('canvas');
 out.width=canvas.width;out.height=canvas.height;
 const ctx=out.getContext('2d'),bg=$('backdrop').selectedIndex;
 const [center,edge]=[['#8a93a2','#414855'],['#fff','#c6cfda'],['#f4e9dd','#968981']][bg];
 ctx.save();
 ctx.scale(out.width,out.height);
 const y=bg ? .5 : .4;
 const gradient=ctx.createRadialGradient(.5,y,0,.5,y,Math.SQRT2*(1-y));
 gradient.addColorStop(0,center);gradient.addColorStop(bg?1:.88,edge);
 ctx.fillStyle=gradient;ctx.fillRect(0,0,1,1);ctx.restore();
 draw();ctx.drawImage(canvas,0,0);
 out.toBlob(blob=>{
  if(!blob)return message('PNG export failed.');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);link.download='Human-Studio.png';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 });
};

function recordFrame(){
 if(!recording)return;
 const {ctx,out}=recording;
 ctx.fillStyle=['#596272','#e5eaf0','#bbaea4'][$('backdrop').selectedIndex];
 ctx.fillRect(0,0,out.width,out.height);
 ctx.drawImage(canvas,0,0,out.width,out.height);
}
$('record').onclick=()=>{
 if(recording){finishRecording();return}
 if(song.active&&$('music').paused)return message('Resume the song before recording.');
 if(!song.active&&!running){timelineMode();$('play').click()}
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
   $('record').textContent='Record video';
   if(!chunks.length)return message('No frames recorded.');
   const ext=recorder.mimeType.includes('mp4')?'mp4':'webm';
   download(new Blob(chunks,{type:recorder.mimeType}),'Studio.'+ext);
   message('Video saved · '+ext.toUpperCase());
  };
  recorder.start(1000);
  recording={ctx,out,recorder,timer:setTimeout(finishRecording,90000)};
  $('record').textContent='Stop & save';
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
async function saveRig(animated,vrm=false){
 if(which<3||comparing||files.has(which)||realistic.move==='Custom'){
  return message('Choose one public human and a built-in action.');
 }
 if(animated&&!keep())return;
 const id=which;
 const style={...looks[id-3]},profile={...bodyEditor.get(id-3)},move=realistic.move,gaze=realistic.contact?0:realistic.gaze;
 const track=structuredClone(keys);
 $('vrm').disabled=$('glb').disabled=$('animated').disabled=true;
 message('Preparing your rig…');
 try{
  const src=await bundledModel(id);
  const blob=await exportRig({src,profile,style,move,gaze,keys:track,animated,vrm});
  download(blob,names[id]+(vrm?'.vrm':(animated?'-motion':'-rig')+'.glb'));
  message((vrm?'VRM':'GLB')+' ready · see Files for export terms.');
 }catch(err){console.error(err);message('Export failed. Reload the public character and try again.')}
 finally{$('vrm').disabled=$('glb').disabled=$('animated').disabled=false}
}
$('vrm').onclick=()=>saveRig(false,true);
$('glb').onclick=()=>saveRig(false);
$('animated').onclick=()=>saveRig(true);
const looks=codes.map(savedStyle);
const channelsStyle=['hair','shirt','bottom'];
function syncStyle(){
 const colors=looks[which-3];
 if(!colors||files.has(which))return;
 for(const key of ['haircut','outfit'])$(key).value=colors[key]||'';
 for(const key of channelsStyle)$('color-'+key).value=colors[key]||'#ffffff';
 characters[which]?.applyStyle(colors);
}
function setStyle(colors){
 if(which<3||files.has(which))return;
 looks[which-3]=colors;
 try{localStorage.setItem('look-'+codes[which-3],JSON.stringify(colors))}catch{message('Colors available this session only.')}
 syncStyle();draw();
}
for(const key of channelsStyle)$('color-'+key).oninput=e=>setStyle({...looks[which-3],[key]:e.target.value});
let fitting=0;
async function changeLook(style){
 const id=which,prior=characters[id],current=looks[id-3];
 if(id<3||files.has(id))return false;
 const request=++token;
 $('cast').value=id; // This cancels any character that is still loading.
 if(current.haircut===style.haircut&&current.outfit===style.outfit){setStyle(style);return true}
 $('stylePanel').querySelectorAll('input,button,select').forEach(el=>el.disabled=true);
 message('Fitting wardrobe…');fitting++;
 try{
  const next=await dressed(await bundledModel(id),style);
  if(request!==token||which!==id){next.dispose();return false}
  if(realistic.move==='Custom'){realistic.move='Still';$('pose').value='Still';$('pose').querySelector('[value="Custom"]')?.remove()}
  scene.remove(prior.root);prior.dispose();characters[id]=next;scene.add(next.root);
  setStyle(style);message('Wardrobe fitted.');return true;
 }catch(e){if(request===token){syncStyle();message('Cannot fit outfit. Please retry.')}return false}
 finally{if(!--fitting)$('stylePanel').querySelectorAll('input,button,select').forEach(el=>el.disabled=false)}
}
for(const key of ['haircut','outfit'])$(key).onchange=()=>{
 const style={...looks[which-3]};
 for(const field of ['haircut','outfit']){
  if($(field).value)style[field]=$(field).value;
  else delete style[field];
 }
 changeLook(style);
};
$('clearColors').onclick=()=>{const portrait=looks[which-3]?.portrait;changeLook(portrait?{portrait}:{})};
$('saveProject').onclick=()=>{
 if(comparing||which<3||files.has(which)||realistic.move==='Custom')return message('Choose one public human with a built-in action.');
 if(dirty)time=Math.round(time*100)/100;
 if(!keep())return;
 const id=codes[which-3];
 const data=project({format:'hs-project/1',id,shape:bodyEditor.get(which-3),style:looks[which-3],
  move:realistic.move,contact:!!realistic.contact,gaze:realistic.gaze,time,keys});
 download(new Blob([JSON.stringify(data)],{type:'application/json'}),id+'.studio.json');
 message('Share this file to recreate your build, colors and motion.');
};
$('loadProject').onclick=()=>$('projectFile').click();
$('projectFile').onchange=async e=>{
 const f=e.target.files[0],prior=token;e.target.value='';
 if(!f)return;
 try{
  if(f.size>131072)throw Error();
  const data=project(JSON.parse(await f.text()));
  const i=3+codes.indexOf(data.id);
  if(files.has(i))return message('Restore Community models before opening this project.');
  if(prior!==token)return message('Character changed. Choose your project again.');
  if(!confirm('Replace the expression timeline and saved build and colors for '+names[i]+'?'))return;
  const selection=token+1;
  if(!await select(i,false)||selection!==token)return;
  if(!await changeLook(data.style)||which!==i)return;
  bodyEditor.apply(data.shape);contact(!!data.contact);
  realistic.move=$('pose').value=data.move;
  realistic.gaze=data.gaze;$('gaze').value=Math.round(data.gaze*100);
  load(data.keys,2);seek(data.time);message('Project opened · press Play to preview.');
 }catch{message('Choose a valid .studio.json file under 128 KB.')}
};
window.publicView=()=>!$('intro').hidden?'a06':comparing?(catalog[which-3]?.pair||'compare'):names[which].toLowerCase();
photoPreview($,()=>which,portrait=>{
 const style={...looks[which-3]};
 if(portrait)style.portrait=portrait;else delete style.portrait;
 setStyle(style);
 message(portrait?'Preview fitted · only proportions are saved.':'Portrait proportions reset.');
});
contact(true);
const route=location.hash.slice(1);
// Only the landing page and explicit sing link open on the vocal demo.
// Shared poses, motion previews and project edits keep the silent timeline.
if(!route||route==='sing'){
 $('play').setAttribute('data-song','');
 $('play').setAttribute('aria-describedby','welcomeTitle');
 $('play').textContent='Play song';
}
if(route==='club')realistic.move=$('pose').value=club[0].id;
if(route==='sing'||route==='club')showPanel('Motion');
const initial=route==='club'?3+codes.indexOf('f01'):route==='sing'?5:catalog.findIndex(c=>c.route===route)+3;
const group=catalog.findIndex(c=>c.pair===route);
select(route==='compare'?3:group>=0?group+3:Math.max(3,initial),route==='compare'||group>=0);
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishRecording();if(document.hidden)song.active?song.pause():stop()});
