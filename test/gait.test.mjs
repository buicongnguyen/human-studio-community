/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';

// The lowest point of each shoe over one cycle, in millimetres, and how far a standing shoe slides.
function soles(a,move,profile){
 const m=a.model,v=new T.Vector3(),inv=new T.Matrix4(),pts={L:[],R:[]},N=40;
 pose(a,'Studio',profile,{move:'Still',t:0});
 m.traverse(o=>{if(!o.isSkinnedMesh||!o.visible||/hair|costume/.test(o.name))return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<.045)pts[p.getX(i)>0?'L':'R'].push([o,i])});
 const c=a.steps.cycle(move==='Run'),rep=Math.max(1,Math.round(4/c.seconds)),frames=[],knees=[];
 for(let k=0;k<N;k++){
  pose(a,'Studio',profile,{move,t:k/N*4/rep});m.updateMatrixWorld(true);inv.copy(m.matrixWorld).invert();
  frames.push(['L','R'].map(s=>pts[s].map(([o,i])=>{o.getVertexPosition(i,v);return v.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv)})));
  for(const s of ['Left','Right']){const [h,q,f]=['UpLeg','Leg','Foot'].map(n=>new T.Vector3().setFromMatrixPosition(a.joints.get(s+n)[0].matrixWorld));knees.push(q.clone().sub(h).angleTo(f.sub(q))*180/Math.PI)}
 }
 const low=f=>f.reduce((b,p,i)=>p.y<f[b].y?i:b,0),lowest=frames.map(f=>1000*Math.min(...f.map(s=>s[low(s)].y))),slip=[];
 for(let k=0;k<N;k++)for(const s of [0,1]){const f=frames[k][s],g=frames[(k+1)%N][s],i=low(f);if(f[i].y<.006&&g[i].y<.006)slip.push(1000*Math.hypot(g[i].z-f[i].z+c.metres/N,g[i].x-f[i].x))}
 return {c,lowest,slip:slip.sort((x,y)=>x-y),knees};
}
for(const [id,profile] of [['c06-lite',{}],['m01-lite',{}],['f01-lite',{height:60,weight:60}]])test(id+' walks and runs on the floor',async()=>{
 const a=await dressed(id+'.glb',{});
 try{
  const w=soles(a,'Walk',profile),r=soles(a,'Run',profile);
  assert.ok(w.c.seconds>.9&&w.c.seconds<1.25&&w.c.metres>1.1&&w.c.metres<1.8,JSON.stringify(w.c));
  assert.ok(r.c.metres/r.c.seconds>1.8*w.c.metres/w.c.seconds,'a run is faster');
  assert.ok(Math.min(...w.lowest)>-9&&Math.max(...w.lowest)<12,'walk '+Math.min(...w.lowest)+' '+Math.max(...w.lowest));
  assert.ok(Math.min(...r.lowest)>-14,'run '+Math.min(...r.lowest));
  assert.ok(Math.max(...r.lowest)>10,'both feet leave the floor in a run');
  assert.ok(w.slip.length>15&&w.slip[Math.floor(w.slip.length*.8)]<4,'standing foot slides '+w.slip.map(x=>x.toFixed(1)));
  assert.ok(Math.max(...w.knees)>50&&Math.max(...w.knees)<80,'knee '+Math.max(...w.knees));
 }finally{a.dispose()}
});
test('the walk closes its cycle and swings each arm with the other leg',async()=>{
 const a=await dressed('c06-lite.glb',{}),all=()=>[...a.joints.values()].map(([b])=>b.quaternion.clone());
 pose(a,'Studio',{},{move:'Walk',t:0});const first=all();pose(a,'Studio',{},{move:'Walk',t:4});
 all().forEach((q,i)=>assert.ok(q.angleTo(first[i])<.02));
 let sum=0;for(let k=0;k<24;k++){pose(a,'Studio',{},{move:'Walk',t:k/24*4/Math.round(4/a.steps.cycle().seconds)});a.model.updateMatrixWorld(true);const z=n=>new T.Vector3().setFromMatrixPosition(a.joints.get(n)[0].matrixWorld).z;sum+=(z('LeftHand')-z('LeftArm'))*(z('LeftFoot')-z('LeftUpLeg'))}
 assert.ok(sum<0,'arm and leg of one side move against each other');
 a.dispose();
});
test('the licence of the walk is part of the site',()=>{
 const text=readFileSync(new URL('../web/GAIT-LICENSE.txt',import.meta.url),'utf8');
 assert.match(text,/MIT License/);assert.match(text,/Permission is hereby granted/);
 assert.match(readFileSync(new URL('../build.mjs',import.meta.url),'utf8'),/GAIT-LICENSE/);
});
