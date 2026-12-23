/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
import {secondaryMotion} from '../src/secondary-motion.js';
import {outline} from '../src/tank-edge.js';
import {bakeSkinTint} from '../src/finish.js';
import {catalog} from '../src/catalog.js';
import {club} from '../src/club.js';

const women=catalog.filter(c=>c.family==='female').flatMap(c=>[c.id,c.id+'-lite']);
const TURNS=6;
const at=(a,i)=>new T.Vector3().fromArray(a,3*i);

// Signed height of a point over the nearest triangles of a surface. Above 0 is outside.
function heights(points,geo){
 const p=geo.attributes.position.array,idx=geo.index.array,tri=new T.Triangle(),q=new T.Vector3(),n=new T.Vector3();
 const mid=[];for(let i=0;i<idx.length;i+=3)mid.push([0,1,2].map(k=>(p[3*idx[i]+k]+p[3*idx[i+1]+k]+p[3*idx[i+2]+k])/3));
 return points.map(v=>{
  let best=Infinity,h=0;
  mid.forEach((m,j)=>{
   if(Math.abs(m[0]-v.x)>.05||Math.abs(m[1]-v.y)>.05||Math.abs(m[2]-v.z)>.05)return;
   tri.set(at(p,idx[3*j]),at(p,idx[3*j+1]),at(p,idx[3*j+2]));
   const d=tri.closestPointToPoint(v,q).distanceTo(v);
   if(d<best){best=d;tri.getNormal(n);h=q.sub(v).dot(n)>0?-d:d}
  });
  return h;
 });
}
for(const id of women)test(id+' • the tank covers the skin at every bust size and its openings are even',async()=>{
 const a=await dressed(id+'.glb',{outfit:'tank',haircut:'ponytail01',footwear:'bare'});
 try{
  const top=a.model.getObjectByName('mesh_base-top').geometry,body=a.model.getObjectByName('mesh_body'),skin=body.geometry;
  const {skinIndex,skinWeight}=skin.attributes;
  const arm=i=>[0,1,2,3].some(k=>/Arm|Hand/.test(body.skeleton.bones[skinIndex.getComponent(i,k)].name)&&skinWeight.getComponent(i,k)>.3);
  for(const [cupsize,support] of [[-100,0],[17,0],[71,0],[100,0],[100,1],[118,0],[118,1]]){
   a.fit({cupsize,support});
   const p=top.attributes.position.array,net=outline({p,n:p.length/3,index:top.index.array});
   assert.equal(net.loops.length,4);
   const point=v=>at(p,net.first[v]),height=l=>l.reduce((s,v)=>s+point(v).y,0)/l.length;
   const rims=net.loops.sort((x,y)=>height(x)-height(y)).slice(1),edge=rims.flat().map(point);
   // The side of the bust, where skin used to come through.
   const s=skin.attributes.position.array,near=[];
   for(const i of new Set(skin.index.array)){
    const v=at(s,i);
    if(arm(i)||v.y<1.1||v.y>1.27||Math.abs(v.x)>.165||v.z<.06||edge.some(e=>e.distanceTo(v)<.02))continue;
    near.push(v);
   }
   const worst=Math.max(-1,...heights(near,top));
   assert.ok(worst<.0005,`cup ${cupsize} support ${support}: skin ${(worst*1000).toFixed(1)} mm outside`);
   // The front of the neckline as seen by the viewer. A clean U turns about half a
   // circle in total. Saw teeth turn back and forth all the way.
   const line=rims.find(l=>l.some(v=>point(v).x>0)&&l.some(v=>point(v).x<0)).map(point);
   const start=line.findIndex((v,i)=>v.z>.02&&line.at(i-1).z<=.02),walk=[];
   for(let i=0;i<line.length;i++){
    const v=line[(start+i)%line.length];
    if(v.z<=.02)break;
    const u=new T.Vector2(v.x,v.y);
    if(!walk.length||u.distanceTo(walk.at(-1))>.004)walk.push(u);
   }
   let turn=0;
   for(let i=1;i<walk.length-1;i++){
    const p=walk[i].clone().sub(walk[i-1]),q=walk[i+1].clone().sub(walk[i]);
    turn+=Math.abs(Math.atan2(p.cross(q),p.dot(q)));
   }
   assert.ok(walk.length>15&&turn<TURNS,`cup ${cupsize}: neckline turns ${turn.toFixed(1)} rad`);
  }
 }finally{a.dispose()}
});

test('hair and chest carry on when a clip loops, and still reset when the time bar goes back',async()=>{
 for(const haircut of ['ponytail01','long01']){
  const a=await dressed('f01-lite.glb',{outfit:'tank',haircut});
  try{
   const hair=a.model.children.find(o=>o.name.startsWith('mesh_hair-'));
   for(const move of ['Dance','Run','Walk',club[7].id]){
    const seconds=club.find(c=>c.id===move)?.seconds??4,n=Math.round(seconds*60);
    const step=(t,period=seconds)=>{pose(a,'Studio',{},{move,t});secondaryMotion(a,t,{move,profile:{}},0,period)};
    step(0);
    const shader={...T.ShaderLib.standard,uniforms:{}};hair.material.onBeforeCompile(shader);
    const v=shader.uniforms.hsFollow.value,size=()=>Math.hypot(v.x,v.y,v.z);
    let last=[0,0,0],loop=0,usual=0;
    for(let i=1;i<3*n;i++){
     step(i%n*seconds/n);
     const d=Math.hypot(v.x-last[0],v.y-last[1],v.z-last[2]);
     if(i%n)usual=Math.max(usual,d);else loop=Math.max(loop,d);
     last=[v.x,v.y,v.z];
    }
    assert.ok(usual>.0003&&loop<=1.5*usual,`${haircut} ${move}: ${1000*loop} mm at the loop, ${1000*usual} mm else`);
    step(2.2);step(2.23);step(2.26);assert.ok(size()>0);
    step(1.2);assert.equal(size(),0,'scrubbing back while it plays');
    step(1.23);step(1.26);assert.ok(size()>0);
    step(1.2,0);assert.equal(size(),0,'scrubbing back while it is paused');
   }
  }finally{a.dispose()}
 }
});

test('hair swings out after a walker in Explore stops',async()=>{
 const a=await dressed('f01-lite.glb',{outfit:'tank',haircut:'ponytail01'});
 try{
  const frame=(t,move,phase)=>{pose(a,'Studio',{},{move,t,phase});secondaryMotion(a,t,{move,profile:{},phase})};
  frame(0,'Run',0);
  const shader={...T.ShaderLib.standard,uniforms:{}};
  a.model.children.find(o=>o.name.startsWith('mesh_hair-')).material.onBeforeCompile(shader);
  const v=shader.uniforms.hsFollow.value,size=()=>Math.hypot(v.x,v.y,v.z);
  for(let i=1;i<=60;i++)frame(i/60,'Run',i/40%1);
  assert.ok(size()>.001);
  frame(61/60,'Idle',null);assert.ok(size()>.0005,'does not snap to rest');
  for(let i=62;i<240;i++)frame(i/60,'Idle',null);
  assert.ok(size()<.003,'comes to rest');
  frame(4.01,'SitIdle',null);assert.equal(size(),0,'sitting down is a cut');
 }finally{a.dispose()}
});

test('a photo never moves the skin away from its color, on any character',async()=>{
 const photos=['#f4dcd2','#e0beaa','#b48264','#5f3e2e'].map(c=>new T.Color(c));
 const gap=(a,b)=>[...'rgb'].reduce((s,c)=>s+Math.abs(a[c]-b[c]),0);
 for(const {id,skin} of catalog){
  const base=new T.Color(skin),a=await dressed(id+'-lite.glb');
  try{
   const {color}=a.model.getObjectByName('mesh_head').material;
   for(const photo of photos){
    a.applyStyle({portrait:{width:0,length:0,skin:'#'+photo.getHexString()}});
    const shown=base.clone().multiply(color).convertLinearToSRGB(),want=photo.clone().convertLinearToSRGB();
    const before=gap(base.clone().convertLinearToSRGB(),want),after=gap(shown,want);
    assert.ok(after<=before+.002,`${id} #${photo.getHexString()}: ${before} → ${after}`);
    if(before>.1)assert.ok(after<before-.02,id+' does respond');
   }
   a.applyStyle({portrait:{width:0,length:0,skin:'#'+base.getHexString()}});
   for(const c of 'rgb')assert.ok(Math.abs(color[c]-1)<.01,'the same tone changes nothing');
   // Files cannot hold a tint above 1.
   a.applyStyle({portrait:{width:0,length:0,skin:'#ffffff'}});
   assert.ok(color.r>1);bakeSkinTint(a.model);
   for(const name of ['mesh_head','mesh_body'])assert.ok(Math.max(...a.model.getObjectByName(name).material.color.toArray())<=1);
  }finally{a.dispose()}
 }
});
