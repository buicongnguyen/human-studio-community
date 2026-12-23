/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {createRenderer} from '../renderer.js';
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
import {incoming,pictureLink,fromClipboard,openLink,messages} from './incoming.js';
const $=id=>document.getElementById(id);

const render=createRenderer({alpha:true,antialias:true,canvas:$('view')});
const camera=new T.PerspectiveCamera(23,.8,.01,10),orbit=new OrbitControls(camera,$('view'));
orbit.minDistance=.42;orbit.maxDistance=2.8;orbit.enablePan=false;
const left=scene(),right=scene(),clay=new T.MeshStandardMaterial({color:0xd0cabc,roughness:.85,side:T.DoubleSide});
const wire=new T.MeshBasicMaterial({color:0x194b4a,wireframe:true});
let mode='style',exp='rest',actors,selected,row,photo,clip=null,busy=true,frame,pending,unsaved=false;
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
 for(const id of ['choose','chooseVideo','useCamera','link','paste'])$(id).disabled=busy;
 $('run').disabled=busy||!photo;
 $('clear').disabled=busy||!photo&&!row;
 $('guides').disabled=!row?.ref.canvas;
 // One next step at a time: first the fit, then the Studio.
 $('next').hidden=!row;$('use').disabled=busy;$('run').classList.toggle('primary',!row);
 $('settings').disabled=busy||!row;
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
  build(fit,['fit',style,level,tinted].join(' '),()=>{after(fit,row,level,style);fit.crown=lift});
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
 photo=row=clip=null;unsaved=false;
 $('frames').replaceChildren();$('frames').hidden=true;finishDetection();
 $('ref').width=$('ref').height=1;
 $('ref').hidden=true;$('hint').hidden=false;
 $('guides').checked=$('wide').checked=false;
 $('lift').value=2;$('strength').value=100;
 mode='style';exp='rest';
 active('modes','mode',mode);active('expressions','exp',exp);
 show();turn(0);
 say('Choose, paste or drop a photo or a short video, or use the camera.');
}
async function task(fn){
 if(busy)return;
 busy=true;cancelAnimationFrame(frame);appearance.pause();
 try{show();await fn()}catch(e){say(e.message||'Please try another portrait.')}
 finally{busy=false;sync()}
}
// A copied picture arrives as PNG, several times larger than the photo it came from.
async function readPhoto(file,limit=12){
 if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>limit*1e6)throw Error('Choose a JPEG, PNG or WebP up to '+limit+' MB.');
 const bitmap=await createImageBitmap(file).catch(()=>{throw Error('Could not read this image.')});
 try{usePicture(bitmap,bitmap.width,bitmap.height)}finally{bitmap.close()}
}
function usePicture(image,width,height){
 if(width*height>24e6||Math.min(width,height)<100)throw Error('Use a photo at least 100 px across and under 24 MP.');
 const scale=Math.min(1,1200/Math.max(width,height));
 const c=document.createElement('canvas');
 c.width=Math.round(width*scale);c.height=Math.round(height*scale);
 c.getContext('2d',{willReadFrequently:true}).drawImage(image,0,0,c.width,c.height);
 reset();photo=c;
 const ref=$('ref');ref.width=c.width;ref.height=c.height;
 ref.getContext('2d').drawImage(c,0,0);
 ref.hidden=false;$('hint').hidden=true;
 say('Photo ready. Fit face & hair to compare the results.');
}
// Every way to a new face asks this first, so that unsaved work is not lost by accident.
function replace(){
 if(!row||!unsaved||confirm('Replace this face?\n\nIt is not saved in the Studio yet.'))return true;
 say(describe());return false;
}
// Something pasted, dropped or linked.
async function take(found,limit){
 if(!found)throw Error(messages.empty);
 if(!replace())return;
 if(found.file){
  if(/^video\//.test(found.file.type))return useClip(await fromVideo(found.file,say));
  return readPhoto(found.file,limit);
 }
 say('Opening the picture link…');
 const image=await openLink(found.link);
 usePicture(image,image.naturalWidth,image.naturalHeight);
 $('link').value='';
}
function receive(){
 const link=$('link'),box=$('photo'),label=()=>{$('paste').textContent=link.value.trim()?'Open':'Paste'};
 link.oninput=label;
 $('add').onsubmit=e=>{
  e.preventDefault();
  task(async()=>{
   if(!link.value.trim())return take(await fromClipboard(),60);
   const address=pictureLink(link.value);
   if(!address)throw Error(messages.link);
   await take({link:address});
  }).then(label);
 };
 addEventListener('paste',e=>{
  const found=incoming(e.clipboardData);
  // Other text goes into the box as usual.
  if(!found&&e.target===link)return;
  e.preventDefault();
  if(found?.link&&e.target===link)link.value=found.link;
  task(()=>take(found,60)).then(label);
 });
 // Links and pictures of this page can be dragged too. They are not new faces.
 let own=false;
 addEventListener('dragstart',()=>{own=true});addEventListener('dragend',()=>{own=false});
 const outside=e=>!own&&[...e.dataTransfer?.types||[]].some(t=>/^(Files|text\/uri-list|text\/html)$/.test(t));
 const mark=on=>box.classList.toggle('dropping',on);
 // Always take the drop: otherwise the browser leaves this page to show the file.
 addEventListener('dragover',e=>{
  if(!outside(e))return;
  e.preventDefault();e.dataTransfer.dropEffect=busy?'none':'copy';mark(!busy);
 });
 addEventListener('dragleave',e=>{if(!e.relatedTarget)mark(false)});
 addEventListener('drop',e=>{
  mark(false);
  if(!outside(e))return;
  e.preventDefault();
  const found=incoming(e.dataTransfer);
  task(()=>take(found)).then(label);
 });
}
// Views from a video or the camera. The best one takes the place of the photo.
function useClip(found){
 reset();clip=found;photo=found.ref.canvas;
 const ref=$('ref');ref.width=photo.width;ref.height=photo.height;
 ref.getContext('2d').drawImage(photo,0,0);
 ref.hidden=false;$('hint').hidden=true;
 const n=found.refs.length;
 $('frames').replaceChildren(...found.refs.map(({canvas,p})=>{
  // Only the face, so that it can be seen at this size.
  const c=document.createElement('canvas'),xs=p.map(v=>v.x),ys=p.map(v=>v.y),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,s=1.25*Math.max(w,h);
  c.width=c.height=112;c.getContext('2d').drawImage(canvas,x+w/2-s/2,y+h/2-s/2,s,s,0,0,112,112);return c;
 }));
 $('frames').hidden=n<2;
 say(n>1?n+' good front views found. Fit face & hair joins them.':'One good front view found. A longer clip, looking at the camera, gives more.');
}
async function askCamera(){
 if(!replace())return;
 const box=$('camera');let stop=false;
 box.onclose=()=>{stop=true};
 const tell=(text,share=0)=>{if($('cameraHint').textContent!==text)$('cameraHint').textContent=text;$('cameraBar').value=share};
 try{
  say('Allow the camera to continue…');
  const found=await fromCamera($('live'),{tell,stopped:()=>stop,open(){tell('Loading the face models…');box.showModal()}});
  if(found)useClip(found);else say(stop?'Camera closed.':'No clear front view found.');
 }finally{box.onclose=null;if(box.open)box.close()}
}
function describe(){
 if(!row.before)return 'Your saved face is open.';
 const error=[row.before,row.after].map(x=>mae(row.ref,x).toFixed(2)).join(' → ');
 const cut=row.hair.valid?row.hair.cut:'Template hair';
 return cut+' · Front error '+error+'% of eye spacing at full fit, with hair held fixed. Not a likeness score.';
}
async function run(){
 if(!photo)return;
 say('Loading models and measuring the portrait…');
 const loop=solver(render),study=actors[1],view=$('view');
 // Measuring borrows this canvas. Keep the last picture on screen in the meantime.
 const still=document.createElement('canvas');
 draw();still.width=view.width;still.height=view.height;
 still.getContext('2d').drawImage(view,0,0);view.after(still);view.style.visibility='hidden';
 try{
  const result=await solve(photo,study,loop.snap,n=>say('Refining the face · '+n+' / 4'),clip);
  if(!result.geo.valid)throw Error('Try another portrait with a relaxed expression.');
  if(!result.hair.valid)result.hair={valid:false,pulled:false,lift:2};
  if(result.hair.pulled&&!actors[2])actors[2]=await make(true);
  for(const a of actors)restoreMaps(a,true);
  row=result;unsaved=true;
  $('lift').value=row.hair.lift;
  appearance.bind(row.appearance,photo);
  $('strength').value=100;
  exp='rest';mode='style';active('modes','mode',mode);active('expressions','exp',exp);
  guide($('ref'),row.ref,$('guides').checked);
  say(describe());
 }finally{
  finishDetection();loop.close();
  view.style.visibility='';still.remove();still.width=still.height=1;
  for(const a of actors)a.built=null;
  // The measuring scene temporarily borrows this mesh.
  if(selected===study)right.add(study.model);
  resize();show();turn(0);
 }
}
async function save(ext,level=false){
 say('Preparing '+ext.toUpperCase()+'…');
 const blob=await packed(row,ext==='vrm',+$('strength').value/100,level||ext==='vrm');
 download(blob,'Human-Studio-Face-Fit'+(level?'-tpose':'')+'.'+ext);
 say('Export ready. '+describe());
}

// Back to the editor, where clothes, body, colors and motion are. The face goes along.
const studio='./?from=fit#a06';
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
 row=reopen(actors[1],saved);
 $('lift').value=row.hair.lift;$('strength').value=100*fit.strength;
 appearance.bind(row.appearance,null);
 show();say('Your saved face is open. Change it here, or choose another photo.');
}
async function start(){
 sync();
 actors=await Promise.all([make(),make()]);
 left.add(actors[0].model);
 new ResizeObserver(resize).observe($('stage'));
 // A phone may drop the graphics context in the background. Redraw when it comes back.
 $('view').addEventListener('webglcontextrestored',later);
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
  if(unsaved&&confirm('Use this face in the Studio?\n\nCancel goes back without it.'))return $('use').click();
  if(busy)return;
  const kept=!unsaved;unsaved=false;location.href=kept?studio:'./#a06';
 };
 // The browser's own back button, or a closed tab.
 addEventListener('beforeunload',e=>{if(unsaved)e.preventDefault()});
 $('choose').onclick=()=>$('file').click();
 $('file').onchange=()=>{
  const file=$('file').files[0];$('file').value='';
  if(file)task(async()=>{if(replace())await readPhoto(file)});
 };
 $('chooseVideo').onclick=()=>$('videoFile').click();
 $('videoFile').onchange=()=>{
  const file=$('videoFile').files[0];$('videoFile').value='';
  if(file)task(async()=>{if(replace())useClip(await fromVideo(file,say))});
 };
 $('useCamera').onclick=()=>task(askCamera);$('closeCamera').onclick=()=>$('camera').close();
 receive();
 $('run').onclick=()=>task(run);
 $('clear').onclick=reset;
 // Stay busy until the saved face is there. Otherwise it could replace a photo chosen meanwhile.
 reset();
 await reopenSaved().catch(e=>{console.error(e);reset()});
 busy=false;sync();
}
start().catch(()=>say('Could not load A06. Check your connection and reload.'));
