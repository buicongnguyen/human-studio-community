/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {dressed} from './actor.mjs';
import {growFace,living,balls,lidLines,smoothLine} from '../src/brow-hairs.js';
// Node has no pictures. This one has hair everywhere, so the brow is as wide as the old mesh.
const full={data:new Uint8Array(4*16*16).fill(255),width:16,height:16},heads=new Map();
async function head(id){
 if(heads.has(id))return heads.get(id);
 const a=await dressed(id+'.glb',{}),find=n=>a.model.children.find(o=>o.name.startsWith('mesh_'+n)),h=find('head'),b=find('brows-').geometry,g=h.geometry,shape=n=>g.morphAttributes.position[h.morphTargetDictionary[n]].array;a.fit({});
 const out={shape,eyes:find('eyes').geometry.attributes.position.array.slice(),brow:{position:b.attributes.position.array.slice(),index:b.index.array,uv:b.attributes.uv.array,picture:full},
  head:{position:g.attributes.position.array.slice(),normal:g.attributes.normal.array.slice(),index:g.index.array,skinIndex:g.attributes.skinIndex.array,skinWeight:g.attributes.skinWeight.array,blink:[shape('eyeBlinkLeft'),shape('eyeBlinkRight')]}};
 heads.set(id,out);return out;
}
const grow=(h,more)=>{const g=growFace(h.head,h.eyes,h.brow,more);return Object.assign(g,living(g))},far=(a,b)=>a.reduce((d,v,i)=>Math.max(d,Math.abs(v-b[i])),0);
const inside=(P,eyes)=>{const two=balls(eyes);let n=0;for(let i=0;i<P.length;i+=3)n+=two.some(({c,r})=>Math.hypot(P[i]-c[0],P[i+1]-c[1],P[i+2]-c[2])<r*.985);return n};
for(const [id,male] of [['c06',false],['m02',true]])test('brows and lashes of '+id+' are whole, in budget and the same every time',async()=>{
 const h=await head(id),g=grow(h,{male}),again=grow(h,{male}),lite=grow(h,{male,level:'lite'});
 for(const [x,most] of [[g,22000],[lite,13000]]){const n=(x.brows.index.length+x.lashes.index.length)/3;assert.ok(n>.5*most&&n<=most,'triangles '+n)}
 for(const p of [g.brows,g.lashes]){
  const n=p.tone.length;assert.equal(p.position.length,3*n);assert.ok(p.index.every(i=>i<n));
  for(const k of ['position','normal','tangent','tone','skinWeight'])assert.ok(p[k].every(Number.isFinite),k);
  for(let i=0;i<n;i+=5)assert.ok(Math.abs(p.skinWeight.slice(4*i,4*i+4).reduce((a,b)=>a+b)-1)<1e-4);
 }
 assert.deepEqual(g.lashes.position,again.lashes.position);assert.deepEqual(g.brows.position,again.brows.position);
 // Both eyes and both brows have some, and lower lashes are shorter.
 for(const s of [1,-1])for(const p of [g.brows,g.lashes])assert.ok(p.position.filter((_,i)=>i%3===0).filter(x=>x*s>.01).length>p.tone.length*.45);
 const long=up=>{const l=g.sets.flatMap(s=>s.hairs).filter(q=>q.upper===up).map(q=>Math.hypot(...q.rows.at(-1).q));return l.reduce((a,b)=>a+b)/l.length};assert.ok(long(false)<.7*long(true)&&long(true)<.0095);
});
test('men have fewer and shorter lashes',async()=>{const h=await head('c06');assert.ok(grow(h,{male:true}).lashes.index.length<grow(h).lashes.index.length)});
test('a blink takes the lashes down and never into the eyeball',async()=>{
 for(const id of ['c06','m02']){
  const h=await head(id),g=grow(h),P=g.lashes.position,out=new Float32Array(P.length);assert.equal(inside(P,h.eyes),0);
  g.move('lashes',h.head.position,h.shape('eyeBlinkLeft'),out);
  let tip=0,left=0,right=0;for(let i=0;i<out.length;i+=3){if(P[i]>0)left=Math.min(left,out[i+1]);else right=Math.max(right,Math.abs(out[i+1]));tip=Math.max(tip,Math.abs(out[i+2]))}
  assert.ok(left<-.008&&right<1e-6,'only the left eye moves');
  for(const w of [.25,.5,.75,1])assert.equal(inside(P.map((v,i)=>v+w*out[i]),h.eyes),0,id+' '+w);
 }
});
test('hairs follow the head into a new shape and back',async()=>{
 const h=await head('c06'),g=grow(h),b=g.brows.position.slice(),l=g.lashes.position.slice(),to=v=>v.map((x,i)=>1.05*x+[.01,-.02,.03][i%3]);
 g.shape(to(h.head.position),to(h.eyes));assert.ok(far(g.brows.position,to(b))<1e-4&&far(g.lashes.position,to(l))<1e-4);
 g.shape(h.head.position,h.eyes);assert.ok(far(g.brows.position,b)<1e-6&&far(g.lashes.position,l)<1e-6);
 // Raised brows go up by what the skin goes up.
 const out=new Float32Array(b.length);g.move('brows',h.head.position,h.shape('browOuterUpLeft'),out);const up=Math.max(...out);assert.ok(up>.003&&up<.012,'up '+up);
 // Each hair keeps its shape there: its two ends go nearly the same way.
 const I=g.brows.index;let most=0;for(let t=0;t<I.length;t+=3)for(let k=0;k<3;k++)most=Math.max(most,Math.abs(out[3*I[t]+k]-out[3*I[t+2]+k]));assert.ok(most<.0006,'bent by '+most);
});
test('the lines of the lids are smooth on every adult',async()=>{
 for(const id of ['c06','c08','s06','s08','f01','m01','m02','m03']){
  const h=await head(id);for(const ball of balls(h.eyes)){
   const {up,low}=lidLines(h.head,ball),P=h.head.position,shut=P.map((v,i)=>v+h.head.blink[ball.side>0?0:1][i]);assert.ok(up.length>=40&&up.length===low.length,id+' '+up.length);
   for(const A of [P,shut]){const at=smoothLine(h.head.index,A,up);for(let u=.1;u<.95;u+=.02){const a=at(u-.02),b=at(u),c=at(u+.02);assert.ok(Math.abs(a[1]-2*b[1]+c[1])<.0007,id+' step at '+u)}}
  }
 }
});
test('a shape that is far from the hairs is told apart without working it out',async()=>{
 const h=await head('c06'),g=grow(h);assert.ok(g.reaches(h.shape('eyeBlinkLeft'))&&g.reaches(h.shape('browInnerUp')));
 const chin=h.shape('eyeBlinkLeft').map((v,i)=>h.head.position[i-i%3+1]<h.eyes[1]-.05?.01:0);assert.equal(g.reaches(chin),false);
});
test('each lash is a round tube that is seen from outside, and tells how thick it is',async()=>{
 for(const id of ['c06','m02']){
  const {lashes:{position:P,normal:N,tangent:D,index:I},sets}=grow(await head(id)),v=(A,s,i)=>[0,1,2].map(k=>A[s*i+k]),dot=(a,b)=>a.reduce((s,x,k)=>s+x*b[k],0),less=(a,b)=>a.map((x,k)=>x-b[k]);let n=0;
  for(const {rows,sides} of sets.flatMap(s=>s.hairs))for(const [k] of rows.entries()){
   if(k===rows.length-1){assert.equal(D[4*n+3],0);n++;continue}
   const ring=Array.from({length:sides},(_,j)=>v(P,3,n+j)),mid=[0,1,2].map(k=>ring.reduce((s,p)=>s+p[k],0)/sides);
   for(const p of ring){const r=D[4*n+3],out=less(p,mid),m=v(N,3,n);assert.ok(r>1e-6&&Math.abs(Math.hypot(...out)-r)<1e-6,'thick by '+r);assert.ok(Math.abs(dot(out,m)/r-1)<.01,'the light comes from outside');assert.ok(Math.abs(dot(m,v(D,4,n)))<1e-3);n++}
  }
  assert.equal(3*n,P.length);
  for(let t=0;t<I.length;t+=3){const [a,b,c]=[0,1,2].map(k=>v(P,3,I[t+k])),[x,y]=[less(b,a),less(c,a)],face=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];assert.ok(dot(face,v(N,3,I[t]))>0,'inside out')}
 }
});
