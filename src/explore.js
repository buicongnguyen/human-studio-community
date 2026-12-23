/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {createRenderer} from './renderer.js';
import {dressed} from './wardrobe.js';
import {park} from './park.js';
import {savedStyle,linkedMode,withMode} from './project.js';
import {bodyOf} from './bodies.js';
import {catalog,codes,row} from './catalog.js';
import {saved} from './body.js';
import {advance} from './stride.js';
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),who=$('who'),tip=$('tip');
const renderer=createRenderer({canvas,antialias:true});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.04,110);
scene.background=new T.Color(0xc2e3ef);scene.fog=new T.FogExp2(0xc2e3ef,.035);
scene.add(new T.HemisphereLight(0xfffaf2,0xffdbbc,1.66));
const sun=new T.DirectionalLight(0xfff4dc,2);sun.position.set(-4,7,3);scene.add(sun);
const blocks=park(scene),pos=new T.Vector3();
const shadow=new T.Mesh(new T.CircleGeometry(.43,32),new T.MeshBasicMaterial({color:0x553a23,transparent:true,opacity:.26}));
shadow.rotation.x=-Math.PI/2;shadow.scale.y=.57;scene.add(shadow);
const lite=matchMedia('(pointer:coarse),(max-width:900px)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio,lite?1.2:1.65));
let current,actor,walk,token=0,yaw=0,pitch=.19,phase=0,blend=0,heading=0,zoom=3.6,last=0;
const run=$('run'),pad=$('pad'),keys=new Set();
let stick,look,sx=0,sz=0;
function clear(){
 cancelRun();
 const old=[stick,look];stick=look=null;sx=sz=0;keys.clear();$('nub').style.transform='';
 for(const p of old)if(p?.el.hasPointerCapture(p.id))p.el.releasePointerCapture(p.id);
 run.setAttribute('aria-pressed','false');
}
for(const name of ['blur','pagehide','resize'])window.addEventListener(name,clear);
document.addEventListener('visibilitychange',clear);
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
}
window.addEventListener('resize',resize);resize();
function pointer(el,joystick){
 el.onpointerdown=e=>{
   if((joystick?stick:look)||e.button!==0)return;
   el.setPointerCapture(e.pointerId);
   const p={el,id:e.pointerId,x:e.clientX,y:e.clientY};
   if(joystick){stick=p;el.onpointermove(e)}else look=p;
 };
 el.onpointermove=e=>{
   const p=joystick?stick:look;if(!p||p.id!==e.pointerId)return;
   if(joystick){
     const b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
     const d=Math.max(34,Math.hypot(x,y));sx=x/d;sz=-y/d;
     $('nub').style.transform='translate('+sx*28+'px,'+(-sz*28)+'px)';
   }else{
     yaw-=(e.clientX-p.x)*.007;pitch=T.MathUtils.clamp(pitch+(e.clientY-p.y)*.005,-.12,1.12);
     p.x=e.clientX;p.y=e.clientY;
   }
 };
 el.onpointercancel=el.onlostpointercapture=el.onpointerup=e=>{
   if(joystick&&stick?.id===e.pointerId){stick=null;sx=sz=0;$('nub').style.transform=''}
   if(!joystick&&look?.id===e.pointerId)look=null;
 };
}
pointer(pad,true);pointer(canvas,false);
canvas.onwheel=e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom+e.deltaY*.003,2,6)};
window.onkeydown=e=>{
 if(e.target.tagName==='SELECT'||e.ctrlKey||e.metaKey||e.altKey)return;
 if(/^(Arrow\w+|Key[WASD]|ShiftLeft|ShiftRight)$/.test(e.code)){keys.add(e.code);e.preventDefault()}
};
window.onkeyup=e=>keys.delete(e.code);
const cancelRun=onPress(run,()=>run.setAttribute('aria-pressed',run.getAttribute('aria-pressed')!=='true'));
$('reset').onclick=()=>{clear();seated=false;activity.value='Idle';pos.set(0,0,0);phase=yaw=heading=blend=0;pitch=.19;zoom=3.6};
async function load(id){
 const t=++token;tip.hidden=false;tip.textContent='Opening character…';
 try{
   const src=id+(lite?'-lite':'')+'.glb',mode=visit[id];
   let look=savedStyle(id),note='';
   if(mode)look=withMode(look,mode);
   const next=await dressed(src,look).catch(err=>{
    if(bodyOf(src,look)==='human')throw err;
    console.error(err);note=look.bodyMode==='android'?'Could not load the Android body. Walking as Human.':'Could not load the White Clay body. Walking as Human.';
    look=withMode(look,'human');
    return dressed(src,look);
   });
   if(t!==token){next.dispose();return}
   pose.profile=saved(id);next.fit(pose.profile);next.applyStyle(look);
   const step=grounding(next);
   if(actor){scene.remove(actor.root);actor.dispose()}
   actor=next;walk=step;scene.add(actor.root);current=who.value=id;who.blur();
   const search=mode?'?body='+mode:'';
   history.replaceState(null,'',location.pathname+search+'#'+id);$('home').href='index.html'+search+'#'+row(id).route;
   tip.textContent=note||(lite?'Left stick to move · Drag to look':'WASD to move  /  Shift to run  /  Drag to look');
   setTimeout(()=>{if(token===t)tip.hidden=true},5500);
 }catch(err){if(t===token){who.value=current||id;tip.textContent='Could not load. Choose another walker.'}console.error(err)}
}
who.replaceChildren(...catalog.map(c=>new Option(c.label,c.id)));
who.onchange=()=>load(who.value);
canvas.addEventListener('webglcontextlost',()=>{clear();tip.hidden=false;tip.textContent='Graphics interrupted. Reload to restart.'});
import {addClub} from './club.js';
import {onPress} from './press.js';
const activity=$('activity');addClub(activity);
let seated=false;
activity.onchange=()=>{activity.blur();
 if(seated)pos.x-=Math.sign(pos.x)*.9;
 seated=activity.value==='SitIdle';
 if(activity.value==='SitIdle'){
 const benches=[3,-1,-13,12].map(z=>[z>0?4:-4,z]).sort(([x,z],[a,b])=>Math.hypot(x-pos.x,z-pos.z)-Math.hypot(a-pos.x,b-pos.z));
 const [x,z]=benches[0];pos.set(x-Math.sign(x)*.08,0,z);heading=yaw=-Math.sign(x)*Math.PI/2;
}};
function grounding(a){
 const feet=['LeftFoot','LeftToeBase','RightFoot','RightToeBase'].map(n=>a.joints.get(n)[0]);
 const inv=new T.Matrix4(),v=new T.Vector3();
 function read(){
   a.model.updateWorldMatrix(true,true);inv.copy(a.model.matrixWorld).invert();
 }
 read();
 const up=new T.Vector3(0,1,0);
 const contacts=feet.map(()=>({anchor:null}));
 const soles=feet.map(f=>v.setFromMatrixPosition(f.matrixWorld).applyMatrix4(inv).y);
 const hair=a.model.children.find(o=>o.name.startsWith('mesh_hair'));
 const p=hair?.geometry.attributes.position,base=p?.array.slice(),bounds=hair?.geometry.boundingBox;
 return (motion,t)=>{
   read();let gap=1;
   let support=-1;
   feet.forEach((f,i)=>{
     v.setFromMatrixPosition(f.matrixWorld).applyMatrix4(inv);
     const depth=v.y-soles[i];
     if(depth<gap){gap=depth;support=i}
     contacts[i].point??=new T.Vector3();
     contacts[i].point.copy(v);
   });
   // Pin the supporting foot horizontally only while it stays near the floor.
   const hip=a.joints.get('Hips')[0];
   for(let i=0;i<contacts.length;i++){
     const c=contacts[i];
     if(i!==support||gap>.035||!['Walk','Run'].includes(motion)){c.anchor=null;continue}
     const p=v.copy(c.point).applyAxisAngle(up,heading).add(pos);
     if(!c.anchor)c.anchor=p.clone();
     v.subVectors(c.anchor,p);v.y=0;v.clampLength(0,.045).applyAxisAngle(up,-heading);
     hip.position.add(v);
   }
   if(motion!=='SitIdle')a.joints.get('Hips')[0].position.y-=T.MathUtils.clamp(gap,-.12,motion==='Run'||motion==='Skip'?.012:.1);
   if(p&&bounds.max.y-bounds.min.y>.26&&(blend>.001||p.swung)){
     p.swung=blend>.001;
     const sway=p.swung?.06*blend*Math.sin(t*Math.PI*2-.6):0;
     for(let i=0;i<p.count;i++){
       const w=Math.max(0,(bounds.max.y-base[i*3+1])/(bounds.max.y-bounds.min.y)-.38);
       p.setX(i,base[i*3]+w*w*sway);
     }
     p.needsUpdate=true;
   }
 };
}
const start=location.hash.slice(1);
// The editor passes a body that is not saved. It belongs to this one walker.
const visit={[start]:linkedMode(start,location.search)};
load(codes.includes(start)?start:'s06');
const pose={shape:[0,0,0,0,0],mode:'Studio',move:'Still',gaze:0};
const pressed=(a,b)=>Number(keys.has(a)||keys.has(b));

let idleFrame=0;
function frame(now){
 if(!actor||document.hidden)return;
 const dt=Math.min(.06,(now-last)*.001);
 if(lite&&blend<.001&&now-idleFrame<40)return;
 last=now;
 idleFrame=now;
 const x=sx+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft'),f=sz+pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown');
 const fast=run.getAttribute('aria-pressed')==='true'||pressed('ShiftLeft','ShiftRight');
 const d=Math.hypot(x,f),speed=d>.11?(fast?3.05:1.32)*dt/Math.max(d,1):0;
 if(speed&&activity.value!=='Idle'){
   if(seated)pos.x-=Math.sign(pos.x)*.9;
   seated=false;
   activity.value='Idle';
 }
 const co=Math.cos(yaw),si=Math.sin(yaw);
 const moved=speed?advance(pos,(co*x-si*f)*speed,(-si*x-co*f)*speed,blocks):0;
 if(speed)heading+=Math.atan2(Math.sin(yaw+Math.atan2(x,-f)-heading),Math.cos(yaw+Math.atan2(x,-f)-heading))*Math.min(1,dt*14);
 phase=(phase+moved/((fast?2.16:1.57)*actor.home.y/.93))%1;
 blend+=((moved>.00001?1:0)-blend)*Math.min(1,dt*14);
 pose.move=moved>.00001?(fast?'Run':'Walk'):activity.value;
 pose.phase=moved>.00001?phase:null;pose.dt=dt;
 actor.pose([.13,now%4600<105?.85:0,0,.05,.5,.5,0],now*.001,pose);walk(pose.move,phase);
 actor.root.scale.setScalar(1/2.4);actor.root.rotation.y=heading;actor.root.position.copy(pos);actor.root.position.y=.86-.25/2.4;
 // The raised path and grass have different top surfaces in park.js.
 const floor=Math.abs(pos.x)<=2.07||Math.abs(pos.z+6)<=2.07?0:-.02;
 actor.root.position.y+=floor;shadow.position.set(pos.x,floor+.006,pos.z);
 const dist=zoom*Math.max(1,.59/cam.aspect),r=Math.cos(pitch)*dist;
 // Keep the follower in front of intervening trunks, posts and benches.
 let reach=r;
 for(const [x,z,radius] of blocks){
   const u=x-pos.x,v=z-pos.z,t=u*si+v*co;
   if(t>0&&t<reach+.4&&Math.abs(u*co-v*si)<radius)reach=Math.min(reach,Math.max(.8,t-radius));
 }
 cam.position.set(pos.x+si*reach,Math.max(.23,1+Math.sin(pitch)*dist+(r-reach)*.35),pos.z+co*reach);
 cam.lookAt(pos.x,.91,pos.z);
 actor.contact(cam);
 renderer.render(scene,cam);
}
renderer.setAnimationLoop(frame);
