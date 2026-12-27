/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {travelled,along} from './recorded.js';
import * as T from 'three';
import {createRenderer,drawn,ready} from './renderer.js';
import {lined} from './lining.js';
import {onNatural,builtWith} from './natural.js';
import {onDetail,judge} from './detail.js';
import {Stopped} from './change.js';
import {whenLeft,unload} from './leave.js';
import {dressed} from './wardrobe.js';
import {park} from './park.js';
import {savedStyle,linkedMode,withMode} from './project.js';
import {bodyOf} from './bodies.js';
import {catalog,codes,row} from './catalog.js';
import {saved} from './body.js';
import {advance} from './stride.js';
import {secondaryMotion} from './secondary-motion.js';
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),who=$('who'),tip=$('tip');
const renderer=createRenderer({canvas,antialias:true}),INTERRUPTED='Graphics interrupted. Reload to restart.';
whenLeft(renderer,{
 free(){token++;if(actor){scene.remove(actor.root);actor.dispose();actor=null}unload(scene)},
 again(){load(asked||who.value)},
 failed(){tip.hidden=false;tip.textContent=INTERRUPTED}
});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.04,110);
scene.background=new T.Color(0xc2e3ef);scene.fog=new T.FogExp2(0xc2e3ef,.035);
scene.add(new T.HemisphereLight(0xfffaf2,0xffdbbc,1.66));
const sun=new T.DirectionalLight(0xfff4dc,2);sun.position.set(-4,7,3);scene.add(sun);
const blocks=park(scene),pos=new T.Vector3();
const way=new T.Vector3();
const shadow=new T.Mesh(new T.CircleGeometry(.43,32),new T.MeshBasicMaterial({color:0x553a23,transparent:true,opacity:.26}));
shadow.rotation.x=-Math.PI/2;shadow.scale.y=.57;scene.add(shadow);
const lite=matchMedia('(pointer:coarse),(max-width:900px)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio,lite?1.2:1.65));
let current,asked,actor,walk,token=0,yaw=0,pitch=.19,phase=0,blend=0,heading=0,zoom=3.6,last=0;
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
 const t=++token;asked=id;tip.hidden=false;tip.textContent='Opening character…';
 try{
   const src=id+(lite?'-lite':'')+'.glb',mode=visit[id];
   let look=savedStyle(id),note='';
   if(mode)look=withMode(look,mode);
   const how={wanted:()=>t===token},next=await dressed(src,look,how).catch(err=>{
    if(err instanceof Stopped||bodyOf(src,look)==='human')throw err;
    console.error(err);note=look.bodyMode==='android'?'Could not load the Android body. Walking as Human.':'Could not load the White Clay body. Walking as Human.';
    look=withMode(look,'human');
    return dressed(src,look,how);
   });
   // The park goes on while the graphics learn this person.
   if(t===token)await ready(next,scene);
   if(t!==token){next.dispose();return}
   pose.profile=saved(id);next.fit(pose.profile);next.applyStyle(look);
   const step=grounding(next);
   if(actor){scene.remove(actor.root);actor.dispose()}
   actor=next;walk=step;scene.add(actor.root);current=who.value=id;who.blur();
   const search=mode?'?body='+mode:'';
   history.replaceState(null,'',location.pathname+search+'#'+id);$('home').href='index.html'+search+'#'+row(id).route;
   tip.textContent=note||(lite?'Left stick to move · Drag to look':'WASD to move  /  Shift to run  /  Drag to look');
   setTimeout(()=>{if(token===t)tip.hidden=true},5500);
   // The body under the clothes comes when the walk has begun.
   setTimeout(()=>{if(actor!==next)return;const parts=next.natural?.complete();lined(next,src,look).catch(err=>console.error(err));
    parts?.then(()=>judge(()=>{if(actor!==next||next.builtWith!==builtWith())return false;frame(performance.now());drawn(renderer)}))},900);
 }catch(err){if(t===token){asked=who.value=current||id;tip.textContent='Could not load. Choose another walker.'}if(!(err instanceof Stopped))console.error(err)}
}
who.replaceChildren(...catalog.map(c=>new Option(c.label,c.id)));
who.onchange=()=>load(who.value);
// Somebody came back to this page while there was no connection.
addEventListener('online',()=>{if(!actor)load(asked||who.value)});
// The switches are in the Studio. If that is open beside this page, the walker follows. So does a device that turns out to be slow.
const again=()=>{if(current&&actor?.builtWith!==builtWith())load(current)};onNatural(again);onDetail(again);
canvas.addEventListener('webglcontextlost',()=>{clear();tip.hidden=false;tip.textContent=INTERRUPTED});
canvas.addEventListener('webglcontextrestored',()=>{tip.hidden=true});
import {addRoutines,routine} from './actions.js';
import {onPress} from './press.js';
const activity=$('activity');addRoutines(activity);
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
 const soles=feet.map(f=>v.setFromMatrixPosition(f.matrixWorld).applyMatrix4(inv).y);
 return motion=>{
   // Walk, run and the recorded moves stand on the floor already, and may jump.
   if(motion==='Walk'||motion==='Run'||routine(motion)&&routine(motion).kind!=='sign')return;
   read();
   const gap=Math.min(...feet.map((f,i)=>v.setFromMatrixPosition(f.matrixWorld).applyMatrix4(inv).y-soles[i]));
   if(motion!=='SitIdle')a.joints.get('Hips')[0].position.y-=T.MathUtils.clamp(gap,-.12,motion==='Skip'?.012:.1);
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
 const pace=actor.steps.cycle(!!fast);
 const d=Math.hypot(x,f),speed=d>.11?pace.metres/pace.seconds*dt/Math.max(d,1):0;
 if(speed&&activity.value!=='Idle'){
   if(seated)pos.x-=Math.sign(pos.x)*.9;
   seated=false;
   activity.value='Idle';
 }
 const co=Math.cos(yaw),si=Math.sin(yaw);
 const moved=speed?advance(pos,(co*x-si*f)*speed,(-si*x-co*f)*speed,blocks):0;
 if(speed)heading+=Math.atan2(Math.sin(yaw+Math.atan2(x,-f)-heading),Math.cos(yaw+Math.atan2(x,-f)-heading))*Math.min(1,dt*14);
 phase=(phase+moved/pace.metres)%1; // One cycle covers its own length, so that no foot slides.
 blend+=((moved>.00001?1:0)-blend)*Math.min(1,dt*14);
 pose.move=moved>.00001?(fast?'Run':'Walk'):activity.value;
 pose.phase=moved>.00001?phase:null;pose.dt=dt;
 actor.pose([.13,now%4600<105?.85:0,0,.05,.5,.5,0],now*.001,pose);walk(pose.move);
 secondaryMotion(actor,now*.001,pose,heading);
 actor.root.scale.setScalar(1/2.4);actor.root.rotation.y=heading;actor.root.position.copy(pos);actor.root.position.y=.86-.25/2.4;
 // The raised path and grass have different top surfaces in park.js.
 const floor=Math.abs(pos.x)<=2.07||Math.abs(pos.z+6)<=2.07?0:-.02;
 actor.root.position.y+=floor;travelled(actor,way);shadow.position.set(pos.x+way.x,floor+.006,pos.z+way.z);
 if(routine(pose.move))along(way,.3);else way.set(0,0,0);
 const dist=zoom*Math.max(1,.59/cam.aspect),r=Math.cos(pitch)*dist;
 // Keep the follower in front of intervening trunks, posts and benches.
 let reach=r;
 for(const [x,z,radius] of blocks){
   const u=x-pos.x,v=z-pos.z,t=u*si+v*co;
   if(t>0&&t<reach+.4&&Math.abs(u*co-v*si)<radius)reach=Math.min(reach,Math.max(.8,t-radius));
 }
 cam.position.set(pos.x+way.x+si*reach,Math.max(.23,1+Math.sin(pitch)*dist+(r-reach)*.35),pos.z+way.z+co*reach);
 cam.lookAt(pos.x+way.x,.91,pos.z+way.z);
 actor.contact(cam);
 renderer.render(scene,cam);
}
renderer.setAnimationLoop(frame);
