import {character} from './rig.js';
import * as T from 'three';
import {puppet,nova} from './cast.js';
import {channels,hello,listen,sample,validate,put} from './motion.js';

const $=s=>document.getElementById(s);
const canvas=document.querySelector('canvas');
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
const scene=new T.Scene(),cam=new T.OrthographicCamera(-2,2,2,-2,.01,20);
cam.position.z=6;
scene.add(new T.HemisphereLight(0xfffaff,0xffdfdd,1.86));
for(const [color,power,x,y,z] of [[0xfff1d8,2.29,-4,5,5],[0xd6ecff,.92,3,2,4],[0xffdfca,3,1,3,-3]]){
 const lamp=new T.DirectionalLight(color,power);
 lamp.position.set(x,y,z);scene.add(lamp);
}
const characters=[puppet(false),puppet(true),nova()];
for (const c of characters)scene.add(c.root);
let comparing=false,redo=[],which=0, time=1.22, angle=0, pitch=0, drag, running=false, start=0, preset=0, pending=0;
let keys=structuredClone(hello),base=structuredClone(hello),values=[],undo=[],dirty=false;
const body={width:1,waist:1,hair:true,move:0};
const controls=channels.map((id,i)=>{
 const label=document.createElement('label');
 label.append(id[0].toUpperCase()+id.slice(1));
 const input=document.createElement('input'),out=document.createElement('input');
 Object.assign(input,{type:'range',min:0,max:100,id});
 Object.assign(out,{type:'number',min:0,max:100});
 out.setAttribute('aria-label',id+' value');
 out.onchange=()=>{input.value=out.value;out.value=input.value;input.oninput();keep()};
 input.onchange=()=>{if(keep())message('Saved locally · Recover restores the latest motion.')}
 input.oninput=()=>{stop();values[i]=+input.value/100;dirty=true;message('Preview only · set a keyframe to save your change.');draw()};
 label.append(input,out);$('controls').append(label);return [input,out];
});
function message(t){$('status').textContent=t}
function draw(){
 if($('shot').classList.contains('preview'))return;
 $('take').textContent=comparing?(which>=3?'A06  /  A08':'PIP  /  SOL'):['PIP','SOL','NOVA','A06','A08'][which];
 characters.forEach((c,j)=>{
   c.root.visible=comparing?(which>=3?j>=3:j<2):j===which;
   c.root.position.x=comparing?(j-(which>=3?3.5:.5))*(which>=3?(realistic.zoom?1.64:2.95):3.5):0;
   if(!c.root.visible)return;
   c.root.rotation.set(pitch,angle,0,'YXZ');c.pose(values,time,j>=3?realistic:body);
 });
 renderer.render(scene,cam);
 controls.forEach(([input,out],i)=>{input.value=Math.round(values[i]*100);if(document.activeElement!==out)out.value=input.value});
 $('time').value=Math.round(time*100);
 $('clock').value=time.toFixed(2)+' / 4 s';
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
}
function seek(t){time=t;values=sample(keys,t);dirty=false;draw()}
function ticks(){
 $('ticks').replaceChildren(...keys.map(([t])=>{
  const b=document.createElement('b');b.style.left=t*25+'%';return b;
 }));
}
function stop(){cancelAnimationFrame(pending);running=false;$('play').textContent='Play'}
function play(t){
 if(!running)return;
 seek(((t-start)/1000+4)%4);pending=requestAnimationFrame(play);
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
 if(!$('intro').hidden)return;
 if(running)return stop();
 if(!keep())return;
 start=performance.now()-1000*time;running=true;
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
  e.preventDefault();$(e.shiftKey?'redo':'undo').click()
 }
});
$('time').oninput=e=>{stop();seek(+e.target.value/100);message('Set a keyframe after editing.')};
function load(data,n){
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
canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,pitch,e.pointerId]};
canvas.onpointermove=e=>{
 if(drag?.[4]!==e.pointerId)return;
 angle=drag[2]+(e.clientX-drag[0])*.011;pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.009,-.7,.7);draw();
};
canvas.onlostpointercapture=canvas.onpointercancel=()=>drag=null;
window.addEventListener('blur',()=>drag=null);
canvas.onpointerup=e=>{canvas.onpointermove(e);drag=null};
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowRight'?.22:-.22;draw()}};
$('center').onclick=()=>{angle=pitch=0;draw()};
function size(){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 renderer.setSize(w,h,false);
 if(!w||!h)return;
 const half=Math.max(which>=3?(realistic.zoom?1.49:2.45):which===2&&!comparing?2.56:1.95,(which>=3?(realistic.zoom?.91:1.55)*(comparing?2:1):(comparing?3.65:1.88))*h/w);
 cam.top=half+.28;cam.bottom=.28-half;cam.right=half*w/h;cam.left=-cam.right;cam.updateProjectionMatrix();draw();
}
load(hello,0);size();
new ResizeObserver(size).observe(canvas);
function bodyUI(){
 for(const k of ['waist','width']){
  $(k).value=Math.round(body[k]*100);
  $(k).nextElementSibling.value=$(k).value+'%';
 }
 $('bun').setAttribute('aria-pressed',body.hair);
 $('dance').selectedIndex=body.move;
 draw();
}
function remember(){
 try{localStorage.setItem('studio-nova',JSON.stringify(body))}catch{}
 bodyUI();
}
try{
 const saved=JSON.parse(localStorage.getItem('studio-nova'));
 if(saved&&saved.width>=.82&&saved.width<=1.2&&saved.waist>=.85&&saved.waist<=1.15&&
    typeof saved.hair==='boolean'&&Number.isInteger(saved.move)&&saved.move>=0&&saved.move<6){
    Object.assign(body,{width:+saved.width,waist:+saved.waist,hair:saved.hair,move:saved.move})
 }
}catch{}
bodyUI();
for(const k of ['waist','width']){
 $(k).oninput=e=>{body[k]=+e.target.value/100;bodyUI()};
 $(k).onchange=remember;
}
$('bun').onclick=()=>{body.hair=!body.hair;remember()};
$('dance').onchange=e=>{body.move=e.target.selectedIndex;remember();if(!running)$('play').click()};
$('neutral').onclick=()=>{Object.assign(body,{width:1,waist:1,hair:true,move:0});remember()};
const realistic={zoom:false,rig:false,shape:[0,0,0,0,0],move:'Still',gaze:0};
const lite=matchMedia('(max-width:900px), (pointer:coarse)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio,lite?1.15:1.65));
const names=['Pip','Sol','Nova','A06','A08'];
const approved={"14ca17eca0676db117269254d224d4c87375488a7d43e8a6b1d8de5754542c79":3,"cadd8cd1fe4852fc6f2770dc7747e9d80c982a2cfa2ed69508ac91f464a8fd4d":3,"e36c5c59e9080e6fc6fa824ff71e0b39504c2f66fd824912cc3765c85e7d32d1":4,"12dae537882c92e5b9f03a410a1a45e8ecaf49998e4f860dc9e98ebf253a5ef9":4};
const files=new Map();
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
  if(ready.size)await select(ready.has(3)?3:4,ready.size===2);
 }catch{message('Choose one R26 edition per character. Other GLBs are not supported.')}
};
function preview(){
 stop();
 $('shot').classList.add('preview');
 $('editing').hidden=true;
 $('body').hidden=$('anatomy').hidden=true;
 $('intro').hidden=false;
 $('cast').value=3;
 $('compare').setAttribute('aria-pressed',false);
 $('take').textContent='A06 · R14 RENDER';
 $('play').parentElement.hidden=true;
 $('watch').hidden=false;
 message('Load both R26 files together for synchronized comparison.');
}

let token=0;
const bundled=document.body.hasAttribute('data-local');
async function bundledModel(id){
 const script=document.createElement('script');
 script.src=names[id]+(lite?'-lite':'')+'.glb.js';
 try{
  await new Promise((ok,no)=>{script.onload=ok;script.onerror=no;document.head.append(script)});
  const data=window[names[id]];
  delete window[names[id]];
  return Uint8Array.fromBase64?Uint8Array.fromBase64(data).buffer:Uint8Array.from(atob(data),x=>x.charCodeAt(0)).buffer;
 }finally{script.remove()}
}
$('demo').onclick=e=>{e.preventDefault();select(0,true)};
async function select(i,pair=false){
 const nonce=++token;
 stop();
 try{
  const list=pair?(i>=3?[3,4]:[0,1]):[i];
  for(const id of list){
   if(characters[id])continue;
   message('Opening '+names[id]+'…');
   if(!files.has(id)&&!bundled){

     if(i===3&&!files.has(3))preview();
     else {if(!characters[which]||!$('intro').hidden)preview();$('cast').value=$('intro').hidden?which:3;message('Open a local '+names[id]+' R26 file to continue.');$('models').click()}
     return;
   }
   const c=await character(files.has(id)?await files.get(id).arrayBuffer():await bundledModel(id));
   if(nonce!==token){c.dispose();return}
   characters[id]=c;c.root.visible=false;scene.add(c.root);
  }
  if(nonce!==token)return;
  $('shot').classList.remove('preview');
  $('editing').hidden=$('play').parentElement.hidden=false;
  $('intro').hidden=$('watch').hidden=true;
  which=i;comparing=pair;
  $('body').hidden=i!==2||pair;
  $('anatomy').hidden=i<3;
  $('cast').value=i;
  $('compare').setAttribute('aria-pressed',pair);
  $('shot').classList.toggle('alt',i===1||i>=3);
  $('shot').classList.remove('waiting');
  message(pair?'Same pose, time and view.':'Drag to turn · Space plays.');
  size();
 }catch(err){
  if(nonce!==token)return;
  $('cast').value=which;
  $('shot').classList.remove('waiting');
  message('Could not load the character. Choose another or retry.');
  console.error(err);
 }
}
$('compare').onclick=()=>$('intro').hidden?select(which,!comparing):$('models').click();
$('cast').onchange=e=>select(+e.target.value);
for(const k of ['zoom','rig']){
 $(k).onclick=()=>{realistic[k]=!realistic[k];$(k).setAttribute('aria-pressed',realistic[k]);size()};
}
$('pose').onchange=e=>{realistic.move=e.target.value;draw();if(!running&&realistic.move!=='Still')$('play').click()};
$('gaze').oninput=e=>{realistic.gaze=e.target.value*.01;draw()};
const fields=['Shoulders','Chest','Waist','Hips','Legs'].map((title,k)=>{
 const label=document.createElement('label');
 label.innerHTML=title+'<input type="range" min="-6" max="6" value="0"><output>0%</output>';
 const field=label.querySelector('input');
 field.oninput=()=>{realistic.shape[k]=field.value*.01;field.nextElementSibling.value=field.value+'%';draw()};
 $('regions').append(label);return field;
});
$('clearShape').onclick=()=>{for(const input of fields){input.value=0;input.oninput()}};
window.publicView=()=>!$('intro').hidden?'a06':comparing?(which>=3?'pair':'compare'):names[which].toLowerCase();
const route=location.hash.slice(1);
const initial=names.findIndex(n=>n.toLowerCase()===route);
select(route==='compare'?0:initial<0?3:initial,['compare','pair'].includes(route));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
