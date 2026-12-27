/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {createRenderer} from '../renderer.js';
import {whenLeft,unload} from '../leave.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {make,solver,solve,after,before,regroom,scene,reopen} from './engine.js';
import {mae,finishDetection} from './measure.js';
import {controls} from './controls.js';
import {restoreMaps,applyAppearance} from './materials.js';
import {guide} from './guide.js';
import {download} from '../export.js';
import {packed} from './export.js';
import {packFit,openFit,withFit} from './saved.js';
import {savedStyle} from '../project.js';
import {fromVideo,fromCamera} from './video.js';
import {incoming,pictures,pictureLink,fromClipboard,openLink,messages} from './incoming.js';
import {camera as cameras} from './views.js';
import {solveViews,deepen} from './photos.js';
import {places,seen} from './places.js';
import {fromTurn,turnByCamera} from './turn.js';
import {overlay} from './overlay.js';
import {finishLooks,quality} from './looks.js';
import {measured} from './checks.js';
import {translatePage,said} from './words.js';
const $=id=>document.getElementById(id);

const render=createRenderer({alpha:true,antialias:true,canvas:$('view')});
const camera=new T.PerspectiveCamera(23,.8,.01,10),orbit=new OrbitControls(camera,$('view'));
// A photo and a face that is not saved yet stay in the page. What is running stops, as with the Stop button. Without a photo the heads
// go, too, and are made again, with the saved face on them.
whenLeft(render,{
 free(){
  if(busy)halt=true;finishLooks();
  if(!busy&&!photo&&!unsaved){for(const a of actors.filter(Boolean)){a.model.removeFromParent();a.dispose()}actors=selected=null}
  unload(left,right,...actors?.filter(Boolean).map(a=>a.model)||[]);
 },
 again(){resize();if(!actors&&(!busy||missing))come()},
 failed(){say(LOST)}
});
let missing=false;
function come(){missing=false;busy=true;sync();heads().then(first).catch(err=>{console.error(err);missing=true;say(FAILED)})}
addEventListener('online',()=>{if(missing)come()});
const FAILED='Could not load A06. Check your connection and reload.';
const LOST='The 3D picture stopped. If it does not come back, reload the page.';
orbit.minDistance=.42;orbit.maxDistance=2.8;orbit.enablePan=false;
const left=scene(),right=scene(),clay=new T.MeshStandardMaterial({color:0xd0cabc,roughness:.85,side:T.DoubleSide});
const wire=new T.MeshBasicMaterial({color:0x194b4a,wireframe:true});
let mode='style',exp='rest',actors,selected,row,photo,clip=null,busy=true,frame,pending,unsaved=false;
let shoot,halt=null,joined=null; // halt: set by the Stop button. joined: the last fit of three photos, while these photos are still there.
const appearance=controls(full=>{
 if(!row||busy)return;
 unsaved=true;
 if(full||mode!=='style'||!row.appearance.enabled){
  mode='style';active('modes','mode',mode);show();
 }else{
  applyAppearance(selected,row.appearance);draw();
 }
});
const say=text=>$('status').textContent=text;
// Long work says what it does and how far it is, and can be stopped at any time.
const step=(text,share)=>{if(text)say(text);const bar=$('bar');bar.hidden=false;if(share===undefined)bar.removeAttribute('value');else bar.value=share};
const check=()=>{if(halt)throw Error('Stopped. Nothing was changed.')};
const trio=places({free:()=>!busy,act:(name,place)=>name==='choose'?choose(place.side):name==='flip'?task(()=>flip(place)):(trio.put(place,null),changed(),tellPhotos())});
const over=overlay({again:pins=>{$('go').scrollIntoView({block:'center'});task(()=>run(pins))}});
// The photos are other ones now: the view over them and the points moved by hand belong to the old ones.
function changed(){joined=null;over.clear();trio.tell();sync()}
const ready={one:'Photo ready. Fit face & hair to compare the results.',three:'Three photos ready. Fit face & hair joins them.',none:'Choose, paste or drop a photo or a short video, or use the camera.',bad:'This does not work yet. The reason is below.'};
const tellPhotos=()=>say(trio.bad()?ready.bad:photo&&trio.both()?ready.three:photo?ready.one:trio.all.some(p=>p.canvas)?'Photo ready.':ready.none);
const active=(id,key,v)=>{for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset[key]===String(v))};
function draw(){
 if(!actors)return;
 const w=$('view').clientWidth,h=$('view').clientHeight;
 if(!w||!h)return;
 render.setScissorTest(true);
 [left,right].forEach((s,i)=>{
  const x=Math.floor(i*w/2),width=Math.floor((i+1)*w/2)-x;
  render.setScissor(x,0,width,h);render.setViewport(x,0,width,h);render.render(s,camera);
 });
 render.setScissorTest(false);
}
// One render per screen refresh, however many pointer events arrive.
function later(){
 pending??=requestAnimationFrame(()=>{pending=null;draw()});
}
function resize(){
 const {clientWidth:w,clientHeight:h}=$('stage');
 if(!w||!h)return;
 render.setPixelRatio(Math.min(devicePixelRatio,2));render.setSize(w,h,false);
 camera.aspect=w/h*.5;camera.updateProjectionMatrix();draw();
}
function turn(v){
 active('angles','yaw',v);
 const a=v*Math.PI/180,wide=$('wide').checked;
 const d=wide?2.50:.894;
 orbit.target.set(0,actors[0].eye-(wide?.25:.019),.058);
 camera.position.copy(orbit.target).add(new T.Vector3(d*Math.sin(a),0,d*Math.cos(a)));
 orbit.update();later();
}
function display(a){
 const weights={rest:{},blink:{eyeBlinkLeft:1,eyeBlinkRight:1},smile:{mouthSmileLeft:.7,mouthSmileRight:.7},vowel:{jawOpen:.45,mouthOpenLips:.24}};
 const plain=mode==='clay'?clay:mode==='wire'?wire:null;
 for(const {o,material} of a.parts){
  o.visible=!plain||!/^mesh_(hair-|lashes-|brows-|cornea)/.test(o.name);
  o.material=plain||material;
  o.morphTargetInfluences?.fill(0);
  if(o.morphTargetInfluences)for(const [key,value] of Object.entries(weights[exp])){
   const n=o.morphTargetDictionary[key];if(n!=null)o.morphTargetInfluences[n]=value;
  }
 }
}
function sync(){
 for(const id of ['choose','chooseVideo','useCamera','chooseAll','turnVideo','turnCamera','link','paste','language'])$(id).disabled=busy;
 trio.sync();over.busy(busy);
 $('run').disabled=busy||!photo;
 $('clear').disabled=busy||!row&&!trio.all.some(p=>p.canvas);
 $('guides').disabled=!row?.ref.canvas;
 // One next step at a time: first the fit, then the Studio.
 $('next').hidden=!row;$('use').disabled=busy;$('run').classList.toggle('primary',!row||!!photo&&!$('notes').querySelector('.warn,.stop')&&trio.both()&&!joined);
 $('settings').disabled=busy||!row;$('depth').hidden=!row?.depth;
 for(const group of ['angles','modes'])for(const b of $(group).children)b.disabled=busy;
 $('wide').disabled=busy;
 $('lift').disabled=mode!=='style';
 orbit.enabled=!busy;
}
// Rebuild a head only when its own inputs change. Expressions, angles and colors do not.
function build(a,key,fn){
 if(a.built===key)return;
 a.built=null;fn();a.built=key;
}
function show(){
 const [base,loose,tied]=actors;
 const style=mode==='style',level=+$('strength').value/100;
 const fit=style&&row?.hair.pulled?tied:loose;
 if(selected!==fit){
  selected?.model.removeFromParent();selected=fit;right.add(fit.model);
 }
 if(row){
  const lift=row.hair.lift=+$('lift').value,tinted=style&&row.appearance.enabled;
  build(base,'basic '+style,()=>before(base,row,style));
  build(fit,['fit',style,level,tinted,!!row.c.views].join(' '),()=>{after(fit,row,level,style);fit.crown=lift});
  if(style&&fit.crown!==lift){regroom(fit,row);fit.crown=lift}
  if(tinted)applyAppearance(fit,row.appearance);
 }else for(const a of [base,fit])build(a,'template',()=>a.reset());
 display(base);display(fit);draw();
 $('pct').textContent=Math.round(level*100)+'%';
 $('mm').textContent=$('lift').value+' mm';
 $('label').textContent=row?'After · Face Fit':'A06 · Preview';
 $('labels').firstElementChild.textContent=row?'Before · Basic fit':'A06 · Original';
 sync();
}
function reset(){
 cancelAnimationFrame(frame);
 appearance.bind(null,null);
 for(const a of actors){restoreMaps(a,true);a.built=null}
 if(photo)photo.width=photo.height=1;
 for(const {canvas} of clip?.refs||[])if(canvas!==photo)canvas.width=canvas.height=1;
 photo=row=clip=null;unsaved=false;trio.put(trio.all[0],null);changed();
 $('frames').replaceChildren();$('frames').hidden=true;finishDetection();
 $('ref').width=$('ref').height=1;
 $('ref').hidden=true;$('hint').hidden=false;
 $('guides').checked=$('wide').checked=false;
 $('lift').value=2;$('strength').value=100;
 mode='style';exp='rest';
 active('modes','mode',mode);active('expressions','exp',exp);
 show();turn(0);
 say(ready.none);
}
async function task(fn){
 if(busy)return;
 busy=true;halt=null;cancelAnimationFrame(frame);appearance.pause();
 try{show();await fn()}catch(e){say(halt?'Stopped. Nothing was changed.':e.message||'Please try another portrait.')}
 finally{busy=false;halt=null;$('bar').hidden=true;stoppable(false);sync()}
}
// While something long runs, Stop takes the place of the button that started it.
function stoppable(on){$('stop').hidden=!on;$('run').hidden=on}
// One photo at a time is opened, made smaller and let go, so that a phone never holds several large ones.
async function openPhoto(file){
 if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>60e6)throw Error('Choose a JPEG, PNG or WebP up to 60 MB.');
 const url=URL.createObjectURL(file),unreadable=()=>Error('Could not read this image.');
 try{
  // An <img> tells its size before it is unpacked, and shrinks a very large photo without unpacking all of it.
  const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(unreadable());i.src=url}),{naturalWidth:w,naturalHeight:h}=img;
  if(w*h>24e6)return smaller(img,w,h);
  const bitmap=await createImageBitmap(file).catch(()=>{throw unreadable()});
  try{return smaller(bitmap,bitmap.width,bitmap.height)}finally{bitmap.close()}
 }finally{URL.revokeObjectURL(url)}
}
function smaller(image,width,height){
 if(width*height>120e6||Math.min(width,height)<100)throw Error('Use a photo at least 100 px across and under 120 MP.');
 const scale=Math.min(1,1200/Math.max(width,height));
 const c=document.createElement('canvas');
 c.width=Math.round(width*scale);c.height=Math.round(height*scale);
 c.getContext('2d',{willReadFrequently:true}).drawImage(image,0,0,c.width,c.height);
 return c;
}
function usePhoto(c,seen){
 reset();photo=c;trio.put(trio.all[0],{canvas:c,seen});
 const ref=$('ref');ref.width=c.width;ref.height=c.height;
 ref.getContext('2d').drawImage(c,0,0);
 ref.hidden=false;$('hint').hidden=true;trio.tell();
}
// Photos in any order. The angle of each one decides where it belongs. `side`: the place they were given to.
async function takePhotos(list,side){
 const all=[],lost=[];stoppable(true);
 for(const [i,open] of list.entries()){
  step(list.length>1?'Finding the angle of each photo · '+(i+1)+' / '+list.length:'Finding the angle of the photo…',list.length>1?i/list.length:undefined);
  let canvas;
  // One file that does not open, or shows no face, must not cost the person the others.
  try{canvas=await open()}catch(e){check();if(list.length<2)throw e;lost.push([open.file,e.message]);continue}
  // Without the model for faces one photo from the front can still be shown, and the fit asks for the model again.
  const found=await seen(canvas).catch(e=>{check();if(list.length>1||side&&side!=='front')throw e;return null});check();
  if(list.length>1&&found.faces!==1){canvas.width=canvas.height=1;lost.push([open.file,'One clear face required']);continue}
  all.push({canvas,seen:found});
 }
 if(!all.length)throw Error(lost[0][1]);
 settle(all,side);if(lost.length)trio.lost(lost);
}
// Each photo to its place. A new front photo is a new face.
function settle(all,side){
 const at=all[0].seen?trio.sort(all,side):[0];
 if(at[0]!==undefined){if(!replace())return;usePhoto(all[at[0]].canvas,all[at[0]].seen)}
 trio.fill(all,at,side);joined=null;over.clear();
 tellPhotos();
}
const files=(list,side)=>takePhotos(list.slice(0,9).map(f=>Object.assign(()=>openPhoto(f),{file:f.name})),side);
// The file box is one for all places.
let wanted;
function choose(side){wanted=side;$(side==='front'?'file':'files').click()}
// A mirrored photo of the left side is one of the right side. Then the two change places.
async function flip(place){
 const {width,height}=place.canvas,c=document.createElement('canvas');c.width=width;c.height=height;
 const g=c.getContext('2d',{willReadFrequently:true});g.setTransform(-1,0,0,1,width,0);g.drawImage(place.canvas,0,0);
 step('Finding the angle of the photo…');const next={canvas:c,seen:await seen(c)},yaw=next.seen.faces===1?next.seen.yaw:0;
 if(!place.i){if(!replace())return;usePhoto(c,next.seen)}
 else if(!yaw||yaw>0===(place.i===1))trio.put(place,next);
 else{const other=trio.all[3-place.i],was=other.canvas&&{canvas:other.canvas,seen:other.seen};other.canvas=null;trio.put(other,next);trio.put(place,was)}
 changed();say('The photo is flipped now.');
}
// Every way to a new face asks this first, so that unsaved work is not lost by accident.
function replace(){
 if(!row||!unsaved||confirm(said('Replace this face?')+'\n\n'+said('It is not saved in the Studio yet.')))return true;
 say(describe());return false;
}
// Something pasted, dropped or linked.
async function take(found,side){
 if(!found)throw Error(messages.empty);
 if(found.file)return /^video\//.test(found.file.type)?frontClip(found.file):files([found.file],side);
 step('Opening the picture link…');
 const image=await openLink(found.link);
 await takePhotos([()=>smaller(image,image.naturalWidth,image.naturalHeight)],side);
 $('link').value='';
}
async function frontClip(file){
 if(!replace())return;
 stoppable(true);useClip(await fromVideo(file,step,check));
}
function receive(){
 const link=$('link'),label=()=>{$('paste').textContent=link.value.trim()?'Open':'Paste'};
 link.oninput=label;
 $('add').onsubmit=e=>{
  e.preventDefault();
  task(async()=>{
   if(!link.value.trim())return take(await fromClipboard());
   const address=pictureLink(link.value);
   if(!address)throw Error(messages.link);
   await take({link:address});
  }).then(label);
 };
 addEventListener('paste',e=>{
  const found=incoming(e.clipboardData),all=pictures(e.clipboardData);
  // Other text goes into the box as usual.
  if(!found&&e.target===link)return;
  e.preventDefault();
  if(found?.link&&e.target===link)link.value=found.link;
  task(()=>all.length>1?files(all):take(found)).then(label);
 });
 // Links and pictures of this page can be dragged too. They are not new faces.
 let own=false;
 addEventListener('dragstart',()=>{own=true});addEventListener('dragend',()=>{own=false});
 const outside=e=>!own&&[...e.dataTransfer?.types||[]].some(t=>/^(Files|text\/uri-list|text\/html)$/.test(t));
 const place=e=>e.target.closest?.('.place')?.dataset.side,mark=side=>trio.hover(side);
 // Always take the drop: otherwise the browser leaves this page to show the file.
 addEventListener('dragover',e=>{
  if(!outside(e))return;
  e.preventDefault();e.dataTransfer.dropEffect=busy?'none':'copy';mark(busy?null:place(e)||'any');
 });
 addEventListener('dragleave',e=>{if(!e.relatedTarget)mark(null)});
 addEventListener('drop',e=>{
  mark(null);
  if(!outside(e))return;
  e.preventDefault();
  const found=incoming(e.dataTransfer),all=pictures(e.dataTransfer),side=place(e);
  task(()=>all.length>1?files(all):take(found,side)).then(label);
 });
}
// Views from a video or the camera. The best one takes the place of the photo.
function useClip(found){
 const {canvas,...face}=found.ref;usePhoto(canvas,{faces:1,...measured(face,quality(canvas,face.p))});clip=found;
 const n=found.refs.length;
 $('frames').replaceChildren(...found.refs.map(({canvas,p})=>{
  // Only the face, so that it can be seen at this size.
  const c=document.createElement('canvas'),xs=p.map(v=>v.x),ys=p.map(v=>v.y),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,s=1.25*Math.max(w,h);
  c.width=c.height=112;c.getContext('2d').drawImage(canvas,x+w/2-s/2,y+h/2-s/2,s,s,0,0,112,112);return c;
 }));
 $('frames').hidden=n<2;
 say(n>1?n+' good front views found. Fit face & hair joins them.':'One good front view found. A longer clip, looking at the camera, gives more.');
}
// The front view alone, or all three views in one slow turn.
async function askCamera(turning){
 if(!turning&&!replace())return;
 const box=$('camera');let stop=false,told;
 box.onclose=()=>{stop=true};
 const tell=(text,share=0)=>{if(told!==text)$('cameraHint').textContent=told=text;$('cameraBar').value=share};
 try{
  say('Allow the camera to continue…');
  const found=await (turning?turnByCamera:fromCamera)($('live'),{tell,stopped:()=>stop,open(){tell('Loading the face models…');box.showModal()}});
  if(found)turning?settle(found):useClip(found);else say(stop?'Camera closed.':'No clear front view found.');
 }finally{box.onclose=null;if(box.open)box.close()}
}
function describe(){
 if(!row.before)return 'Your saved face is open.';
 if(row.photos)return 'Three photos joined. Look at the face over each photo below.';
 if(row.c.views)return 'Photo fitted. One photo does not show the depth, so nose and chin go halfway to what is usual for people. If the side view looks wrong, switch off Usual depth below.';
 const error=[row.before,row.after].map(x=>mae(row.ref,x).toFixed(2)).join(' → ');
 const cut=row.hair.valid?row.hair.cut:'Template hair';
 return cut+' · Front error '+error+'% of eye spacing at full fit, with hair held fixed. Not a likeness score.';
}
// `pins`: the points that a person moved in the view over the photos, by photo.
async function run(pins=[]){
 if(!photo)return;
 stoppable(true);step('Loading models and measuring the portrait…',0);
 const loop=solver(render),study=actors[1],view=$('view'),list=trio.photos(),many=list.length>1,moved=pins.some(p=>p?.size);
 shoot??=cameras(render);
 // Measuring borrows this canvas. Keep the last picture on screen in the meantime.
 const still=document.createElement('canvas');
 draw();still.width=view.width;still.height=view.height;
 still.getContext('2d').drawImage(view,0,0);view.after(still);view.style.visibility='hidden';
 try{
  const result=await(many?solveViews(list,study,{snap:loop.snap,shoot},share=>step(share<.2?'Fitting the front photo…':'Joining the three photos…',share),
    {pins,clip,check,start:moved&&joined?{c:joined.c,poses:joined.photos.map(v=>v.pose)}:null})
   :solve(photo,study,loop.snap,n=>{check();step('Refining the face · '+n+' / 4',n*.17)},clip));
  if(!result.geo.valid)throw Error('Try another portrait with a relaxed expression.');
  // One photo: the shape seen from the front is ready, now the depth. Without it the face is still a good one.
  const laid=many?result.photos:await deepen(photo,study,result,shoot,share=>step('Finding the depth of the face…',.6+.4*share),{check}).then(v=>v&&[v],e=>console.error(e));
  check();
  if(!result.hair.valid)result.hair={valid:false,pulled:false,lift:2};
  if(result.hair.pulled&&!actors[2])actors[2]=await make(true);
  if(result.usual)Object.assign(result,{depth:result.c.views,laid});$('usual').checked=true;
  if(laid)over.show({...result,photos:laid},study,shoot,list,pins);else over.clear();
  for(const a of actors)restoreMaps(a,true);
  row=result;unsaved=true;joined=many?result:null;
  $('lift').value=row.hair.lift;
  appearance.bind(row.appearance,photo);
  $('strength').value=100;
  exp='rest';mode='style';active('modes','mode',mode);active('expressions','exp',exp);
  guide($('ref'),row.ref,$('guides').checked);
  if(many)trio.done(row);else trio.tell();
  say(describe());
 }catch(e){if(!halt)trio.refused(e.reasons);throw e}
 finally{
  finishLooks();loop.close();
  view.style.visibility='';still.remove();still.width=still.height=1;
  for(const a of actors)a.built=null;
  // The measuring scene temporarily borrows this mesh.
  if(selected===study)right.add(study.model);
  resize();show();turn(0);
 }
}
// The depth of a face from one photo is a guess. Without it the face is the one that the photo itself gave.
function guess(on){
 const {views,...c}=row.c,study=actors[1];row.usual=on;row.c=on?{...c,views:row.depth}:c;unsaved=true;
 if(row.laid){over.show({...row,photos:row.laid},study,shoot,[photo]);study.built=null;if(selected===study)right.add(study.model);resize()}
 show();say(describe());
}
async function save(ext,level=false){
 say('Preparing '+ext.toUpperCase()+'…');
 const blob=await packed(row,ext==='vrm',+$('strength').value/100,level||ext==='vrm');
 download(blob,'Human-Studio-Face-Fit'+(level?'-tpose':'')+'.'+ext);
 say('Export ready. '+describe());
}

// Back to the editor, where clothes, body, colors and motion are. The face goes along.
import {catalog} from '../catalog.js';
const studio='./?from=fit#a06';
const previous=new URLSearchParams(location.search).get('back');
const back='./#'+(catalog.find(c=>c.route===previous)?.route||'a06');
for(const a of document.querySelectorAll('a.home'))a.href=back;
function keep(){
 const style=withFit(savedStyle('c06'),packFit(row,+$('strength').value/100));
 try{localStorage.setItem('look-c06',JSON.stringify(style))}
 catch{throw Error('This browser does not let the page save the face. Use Save GLB instead.')}
 unsaved=false;
}
async function reopenSaved(){
 const fit=savedStyle('c06').fit;
 if(!fit)return;
 const saved=openFit(fit);
 say('Opening your saved face…');
 if(saved.hair.pulled)actors[2]??=await make(true);
 row=reopen(actors[1],saved);if(row.usual)row.depth=row.c.views;$('usual').checked=true;
 $('lift').value=row.hair.lift;$('strength').value=100*fit.strength;
 appearance.bind(row.appearance,null);
 show();say('Your saved face is open. Change it here, or choose another photo.');
}
async function heads(){const two=await Promise.all([make(),make()]);left.add(two[0].model);actors=two}
// Stay busy until the saved face is there. Otherwise it could replace a photo chosen meanwhile.
async function first(){
 reset();
 await reopenSaved().catch(e=>{console.error(e);reset()});
 busy=false;sync();
}
async function start(){
 translatePage();sync();
 await heads();
 new ResizeObserver(resize).observe($('stage'));
 // A phone may drop the graphics context in the background. Redraw when it comes back.
 $('view').addEventListener('webglcontextlost',()=>{if(!busy)say(LOST)});
 $('view').addEventListener('webglcontextrestored',()=>{if(!busy)say('The 3D picture is back.');later()});
 orbit.addEventListener('change',later);
 orbit.addEventListener('start',()=>active('angles','yaw','none'));
 for(const b of $('angles').children)b.onclick=()=>turn(+b.dataset.yaw);
 for(const b of $('expressions').children)b.onclick=()=>{exp=b.dataset.exp;active('expressions','exp',exp);show()};
 for(const b of $('modes').children)b.onclick=()=>{mode=b.dataset.mode;active('modes','mode',mode);show()};
 $('wide').onchange=()=>{
  // Preserve manual yaw and pitch while changing the framing.
  const wide=$('wide').checked;
  const offset=camera.position.clone().sub(orbit.target).setLength(wide?2.50:.894);
  orbit.target.y=actors[0].eye-(wide?.25:.019);
  camera.position.copy(orbit.target).add(offset);
  orbit.update();later();
 };
 $('usual').onchange=()=>task(()=>guess($('usual').checked));
 $('guides').onchange=()=>guide($('ref'),row.ref,$('guides').checked);
 for(const id of ['strength','lift'])$(id).oninput=()=>{
  unsaved=true;
  cancelAnimationFrame(frame);frame=requestAnimationFrame(show);
 };
 for(const k of ['glb','vrm'])$(k).onclick=()=>task(()=>save(k));
 $('glbT').onclick=()=>task(()=>save('glb',true));
 $('use').onclick=()=>task(async()=>{keep();location.href=studio});
 for(const a of document.querySelectorAll('a.home'))a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||!row)return;
  e.preventDefault();
  if(unsaved&&confirm(said('Use this face in the Studio?')+'\n\n'+said('Cancel goes back without it.')))return $('use').click();
  // Without the heads nothing is open that could be lost.
  if(busy&&actors)return;
  const kept=!unsaved;unsaved=false;location.href=kept?studio:back;
 };
 // The browser's own back button, or a closed tab.
 addEventListener('beforeunload',e=>{if(unsaved)e.preventDefault()});
 $('choose').onclick=()=>choose('front');$('chooseAll').onclick=()=>choose();
 for(const id of ['file','files'])$(id).onchange=()=>{
  const all=[...$(id).files];$(id).value='';
  if(all.length)task(()=>files(all,all.length===1?wanted:undefined));
 };
 $('chooseVideo').onclick=()=>$('videoFile').click();
 $('videoFile').onchange=()=>{
  const file=$('videoFile').files[0];$('videoFile').value='';
  if(file)task(()=>frontClip(file));
 };
 $('turnVideo').onclick=()=>$('turnFile').click();
 $('turnFile').onchange=()=>{
  const file=$('turnFile').files[0];$('turnFile').value='';
  if(file)task(async()=>{stoppable(true);settle(await fromTurn(file,step,check))});
 };
 $('stop').onclick=()=>{halt=true;say('Stopping…');finishLooks()};
 $('useCamera').onclick=()=>task(()=>askCamera());$('turnCamera').onclick=()=>task(()=>askCamera(true));$('closeCamera').onclick=()=>$('camera').close();
 receive();
 $('run').onclick=()=>task(()=>run());
 $('clear').onclick=()=>{trio.clear();reset()};
 await first();
}
start().catch(()=>say(FAILED));
