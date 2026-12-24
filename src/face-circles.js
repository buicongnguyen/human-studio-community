/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Circles on the face that can be dragged. They set the same values as the face sliders, so
// the same limits apply. A soft glow shows what a circle or a slider changes.
import * as T from 'three';
import {chinDepth,faceGroups} from './face-shape.js';
import {translate} from './languages.js';

const CHIN=.107;
// Places are in meters from the middle between the eyes. Below the mouth they follow the
// length of the face. `x` grows away from the middle, `up` and `down` are on the screen.
export const circles=[
 {id:'brow',x:.034,y:.021,up:'brows'},
 {id:'eye',x:.047,y:-.001,out:'eyes',up:'open'},
 {id:'bridge',x:0,y:-.012,front:'bridge'},
 {id:'nose',x:.017,y:-.041,out:'nose',up:'tip'},
 {id:'cheek',x:.062,y:-.032,out:'width',side:.8},
 {id:'mouth',x:.026,y:-.072,out:'mouth',up:'corners'},
 {id:'lip',x:0,y:-.082,down:'lips'},
 {id:'full',x:.046,y:-.055,out:'cheeks',side:.6},
 {id:'jaw',x:.05,y:-.082,low:true,out:'jaw',down:'length',side:.8},
 {id:'chin',x:.015,y:-.102,low:true,out:'round',down:'chin'}
];
export const controlsOf=c=>[c.out,c.up,c.down,c.front].filter(Boolean);
const names=Object.assign({},...Object.values(faceGroups));
const groupOf=key=>Object.keys(faceGroups).find(g=>key in faceGroups[g]);

// Slider values for a drag of (dx, dy) pixels. A short way changes nothing, so a circle with
// two directions can be moved in one of them, and zero is easy to find again.
export function dragged(circle,start,dx,dy,{side=1,profile=0,full=80}={}){
 const past=d=>Math.sign(d)*Math.max(0,Math.abs(d)-5);
 const way={out:past(dx)*side,up:-past(dy),down:past(dy),front:Math.abs(profile)>.5?past(dx)*Math.sign(profile):-past(dy)};
 const next={};
 for(const k of Object.keys(way))if(circle[k]&&way[k]){
  const v=T.MathUtils.clamp(Math.round((start[circle[k]]||0)+100*way[k]/full),-100,100);
  next[circle[k]]=Math.abs(v)<4?0:v;
 }
 return next;
}
// The nearest circle within reach. Neighbors share the space between them.
export function nearest(points,x,y,reach){
 let best=null,near=reach;
 for(const p of points){const d=Math.hypot(p.x-x,p.y-y);if(p.shown&&d<=near){near=d;best=p}}
 return best;
}

const head=actor=>actor?.model.getObjectByName('mesh_head');
function anchors(actor){
 const p=head(actor).geometry.attributes.position.array,eye=actor.eye,low=chinDepth(p,eye)/CHIN||1;
 const find=(x,y)=>{
  let best=0,near=Infinity;
  for(let i=0;i<p.length;i+=3){
   if(p[i+2]<.05)continue;
   // Prefer the skin in front to the inside of the mouth and nose.
   const d=(p[i]-x)**2+(p[i+1]-eye-y)**2-.0004*p[i+2];
   if(d<near){near=d;best=i/3}
  }
  return best;
 };
 return new Map(circles.map(c=>{const y=c.low?c.y*low:c.y;return [c.id,{1:find(c.x,y),'-1':find(-c.x,y)}]}));
}
const arrows={x:'M5 12h14M8 9l-3 3 3 3m8-6 3 3-3 3',y:'M12 5v14M9 8l3-3 3 3m-6 8 3 3 3-3'};

export function faceCircles({shot,canvas,scene,cam,actor,values,enabled,change,open,redraw}){
 const box=document.createElement('div'),tag=document.createElement('b');
 box.id='circles';box.setAttribute('aria-hidden','true');box.hidden=true;
 const points=circles.map(c=>{
  const el=document.createElement('i');
  el.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(c.out?arrows.x:'')+(c.up||c.down||c.front?arrows.y:'')+'"/></svg>';
  box.append(el);return {c,el,x:0,y:0,shown:false};
 });
 box.append(tag);canvas.after(box);
 let on=true,found=null,owner=null,side=1,profile=0,hot=null,drag=null,timer,lit=null;

 const v=new T.Vector3(),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),to=new T.Vector3(),right=new T.Vector3();
 const place=(mesh,i,out)=>mesh.getVertexPosition(i,out).applyMatrix4(mesh.matrixWorld);

 // The glow is a second skin over the same points, so it follows every pose and expression.
 const material=new T.MeshBasicMaterial({color:0xa98dff,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,toneMapped:false});
 material.onBeforeCompile=s=>{
  s.vertexShader='attribute float glow;varying float vGlow;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGlow=glow;');
  s.fragmentShader='varying float vGlow;\n'+s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );','if(vGlow<.03)discard;\nvec4 diffuseColor=vec4(diffuse,.62*smoothstep(.03,.9,vGlow));');
 };
 let skin=null;
 function cover(){
  const mesh=head(owner),keys=lit;
  if(skin&&(skin.geometry!==mesh?.geometry||!keys)){skin.removeFromParent();skin=null}
  if(!keys||!mesh||!owner.faceReach)return;
  const count=mesh.geometry.attributes.position.count;
  if(!mesh.geometry.attributes.glow)mesh.geometry.setAttribute('glow',new T.BufferAttribute(new Uint8Array(count),1,true));
  const glow=mesh.geometry.attributes.glow,all=keys.map(owner.faceReach);
  for(let i=0;i<count;i++)glow.array[i]=Math.max(...all.map(w=>w[i]));
  glow.needsUpdate=true;
  if(skin)return;
  skin=new T.SkinnedMesh(mesh.geometry,material);
  skin.name='face-glow';skin.frustumCulled=false;skin.renderOrder=2;
  skin.bind(mesh.skeleton,mesh.bindMatrix);
  skin.morphTargetInfluences=mesh.morphTargetInfluences;skin.morphTargetDictionary=mesh.morphTargetDictionary;
  skin.onBeforeRender=()=>{skin?.matrixWorld.copy(mesh.matrixWorld);skin?.bindMatrixInverse.copy(mesh.bindMatrixInverse)};
  scene.add(skin);
 }
 function light(keys){
  if(!on)keys=null;
  if(String(lit)===String(keys))return;
  lit=keys;cover();
 }
 // Leave the glow for a moment, so a short step can be seen too.
 function fade(){clearTimeout(timer);timer=setTimeout(()=>{light(null);mark(null);redraw()},700)}
 function mark(p){
  if(hot!==p){hot?.el.classList.remove('hot');p?.el.classList.add('hot');hot=p}
  canvas.classList.toggle('on-circle',!!p);
  tag.hidden=!p?.shown;
  if(tag.hidden)return;
  const now=values(),lang=document.documentElement.lang;
  tag.textContent=controlsOf(p.c).map(k=>translate(names[k],lang)+' '+(now[k]||0)+'%').join(' · ');
  const half=tag.offsetWidth/2+4;
  tag.style.left=T.MathUtils.clamp(p.x,half,Math.max(half,canvas.clientWidth-half))+'px';
  tag.style.top=(p.y>58?p.y-46:p.y+24)+'px';
 }
 // After every picture: put the circles where the face is now.
 function update(){
  // A new character has no measured face before its first picture.
  let now=enabled()?actor():null;if(!now?.eye)now=null;
  if(now!==owner){
   owner=now;found=null;drag=null;
   light(null);mark(null);
  }
  const mesh=head(owner);
  box.hidden=!on||!mesh;
  if(box.hidden)return;
  found??=anchors(owner);
  const w=canvas.clientWidth,h=canvas.clientHeight,at=(id,s,out)=>place(mesh,found.get(id)[s],out);
  at('cheek',1,X).sub(at('cheek',-1,v)).normalize();
  at('bridge',1,Y).sub(at('chin',1,v)).normalize();
  Z.crossVectors(X,Y).normalize();
  cam.getWorldDirection(to).negate();right.setFromMatrixColumn(cam.matrixWorld,0);
  // One side is enough: both halves of the face change together. Take the one that is in view.
  const turn=X.dot(to);if(!drag&&Math.abs(turn)>.12)side=Math.sign(turn);
  profile=Z.dot(right);
  for(const p of points){
   at(p.c.id,side,v);
   const across=p.c.x?p.c.side||.35:0,facing=(across*side*turn+Math.sqrt(1-across*across)*Z.dot(to));
   v.project(cam);p.x=(v.x+1)*w/2;p.y=(1-v.y)*h/2;
   p.shown=facing>.12&&p.x>0&&p.x<w&&p.y>0&&p.y<h;
   p.el.hidden=!p.shown;p.el.style.transform='translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px)';
  }
  mark(hot);
 }
 const hit=e=>{
  if(box.hidden)return null;
  const r=canvas.getBoundingClientRect();
  return nearest(points,e.clientX-r.left,e.clientY-r.top,e.pointerType==='mouse'?15:24);
 };
 const outward=()=>side*(Math.sign(X.dot(right))||1);
 function finish(save){
  const d=drag;drag=null;
  if(d.moved)change(save?{}:d.start,true);
  fade();
 }
 const again=e=>{const copy=new PointerEvent('pointerdown',e);passing=true;try{canvas.dispatchEvent(copy)}finally{passing=false}};
 let passing=false;
 // Before the camera controls see it. Beside the circles, a drag turns the character as always.
 shot.addEventListener('pointerdown',e=>{
  if(passing||e.target!==canvas)return;
  if(drag){
   // A second finger means zoom. Undo the first one's change and hand both to the camera.
   const first=drag.last;finish(false);clearTimeout(timer);light(null);mark(null);
   if(e.pointerType==='touch'&&first.pointerType==='touch')again(first);
   return;
  }
  const p=e.button?null:hit(e);if(!p)return;
  e.stopPropagation();clearTimeout(timer);
  const now=values(),keys=controlsOf(p.c);
  drag={p,id:e.pointerId,last:e,x:e.clientX,y:e.clientY,moved:false,start:Object.fromEntries(keys.map(k=>[k,now[k]||0])),
   side:outward(),profile,full:e.pointerType==='mouse'?90:70};
  open(groupOf(keys[0]));light(keys);mark(p);redraw();
 },true);
 addEventListener('pointermove',e=>{
  if(!drag){
   if(e.pointerType!=='mouse'||e.buttons)return;
   const p=e.target===canvas?hit(e):null;
   if(p){if(p!==hot){clearTimeout(timer);light(controlsOf(p.c));mark(p);redraw()}}
   else if(canvas.classList.contains('on-circle')){canvas.classList.remove('on-circle');fade()}
   return;
  }
  if(e.pointerId!==drag.id)return;
  drag.last=e;
  const next=dragged(drag.p.c,drag.start,e.clientX-drag.x,e.clientY-drag.y,drag),now=values();
  const full={...drag.start,...next};
  if(Object.keys(full).every(k=>(now[k]||0)===full[k]))return;
  drag.moved=true;change(full,false);
 });
 addEventListener('pointerup',e=>{if(drag&&e.pointerId===drag.id)finish(true)});
 addEventListener('pointercancel',e=>{if(drag&&e.pointerId===drag.id)finish(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&drag){e.stopImmediatePropagation();finish(false)}},true);
 return {
  update,
  // The character is about to change: keep what the drag has done so far.
  release(){if(drag)finish(true)},
  get on(){return on},
  set on(next){on=next;if(!on){light(null);mark(null)}update()},
  // A slider moves: show its part of the face, and its circle.
  slide(key){
   if(!on||!owner)return;
   clearTimeout(timer);light([key]);mark(points.find(p=>controlsOf(p.c).includes(key)));
  },
  fade,
  // Pictures and videos show the character only.
  clean(){clearTimeout(timer);light(null);mark(null)}
 };
}
