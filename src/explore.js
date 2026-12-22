import * as T from 'three';
import {character} from './rig.js';
import {park} from './park.js';
import {advance,gait} from './stride.js';
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),who=$('who'),tip=$('tip');
const renderer=new T.WebGLRenderer({canvas,antialias:true});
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
 if(e.target===who||e.ctrlKey||e.metaKey||e.altKey)return;
 if(/^(Arrow\w+|Key[WASD]|ShiftLeft|ShiftRight)$/.test(e.code)){keys.add(e.code);e.preventDefault()}
};
window.onkeyup=e=>keys.delete(e.code);
run.onclick=()=>run.setAttribute('aria-pressed',run.getAttribute('aria-pressed')!=='true');
$('reset').onclick=()=>{clear();pos.set(0,0,0);phase=yaw=heading=blend=0;pitch=.19;zoom=3.6};
async function load(id){
 const t=++token;tip.hidden=false;tip.textContent='Opening character…';
 try{
   const next=await character(id+(lite?'-lite':'')+'.glb');
   if(t!==token){next.dispose();return}
   const step=gait(next);
   if(actor){scene.remove(actor.root);actor.dispose()}
   actor=next;walk=step;scene.add(actor.root);current=who.value=id;who.blur();
   history.replaceState(null,'','#'+id);$('home').href='index.html#'+id.replace('c','a');
   tip.textContent=lite?'Left stick to move · Drag to look':'WASD to move  /  Shift to run  /  Drag to look';
   setTimeout(()=>{if(token===t)tip.hidden=true},5500);
 }catch(err){if(t===token){who.value=current||id;tip.textContent='Could not load. Choose another walker.'}console.error(err)}
}
who.onchange=()=>load(who.value);
canvas.addEventListener('webglcontextlost',()=>{clear();tip.hidden=false;tip.textContent='Graphics interrupted. Reload to restart.'});
const start=location.hash.slice(1);load(/^[sc]0[68]$/.test(start)?start:'s06');
const pose={shape:[0,0,0,0,0],mode:'Studio',move:'Still',gaze:0};
const pressed=(a,b)=>Number(keys.has(a)||keys.has(b));
let previous='',idleTime=0;
function frame(now){
 const dt=Math.min(.06,(now-last)*.001);last=now;if(!actor||document.hidden)return;
 const x=sx+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft'),f=sz+pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown');
 const fast=run.getAttribute('aria-pressed')==='true'||pressed('ShiftLeft','ShiftRight');
 const d=Math.hypot(x,f),speed=d>.11?(fast?3.05:1.32)*dt/Math.max(d,1):0;
 // Avoid repainting static frames between blinks.
 if(!speed&&blend<.001){
   blend=0;
   const key=[current,yaw,pitch,zoom,cam.aspect,pos.x,pos.z,heading,now%4600<105].join();
   if(key===previous&&now-idleTime<600)return;
   previous=key;idleTime=now;
 }else previous='';
 const co=Math.cos(yaw),si=Math.sin(yaw);
 const moved=advance(pos,(co*x-si*f)*speed,(-si*x-co*f)*speed,blocks);
 if(speed)heading+=Math.atan2(Math.sin(yaw+Math.atan2(x,-f)-heading),Math.cos(yaw+Math.atan2(x,-f)-heading))*Math.min(1,dt*14);
 phase=(phase+moved/(fast?1.26:1))%1;
 blend+=((moved>.00001?1:0)-blend)*Math.min(1,dt*14);
 actor.pose([.13,now%4600<105?.85:0,0,.05,.5,.5,0],0,pose);walk(phase,blend,fast);
 actor.root.scale.setScalar(1/2.4);actor.root.rotation.y=heading;actor.root.position.copy(pos);actor.root.position.y=.86-.25/2.4;
 shadow.position.set(pos.x,.006,pos.z);
 const dist=zoom*Math.max(1,.59/cam.aspect),r=Math.cos(pitch)*dist;
 // Keep the follower in front of intervening trunks, posts and benches.
 let reach=r;
 for(const [x,z,radius] of blocks){
   const u=x-pos.x,v=z-pos.z,t=u*si+v*co;
   if(t>0&&t<reach+.4&&Math.abs(u*co-v*si)<radius)reach=Math.min(reach,Math.max(.8,t-radius));
 }
 cam.position.set(pos.x+si*reach,Math.max(.23,1+Math.sin(pitch)*dist+(r-reach)*.35),pos.z+co*reach);
 cam.lookAt(pos.x,.91,pos.z);
 renderer.render(scene,cam);
}
renderer.setAnimationLoop(frame);
