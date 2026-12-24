/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The body under the clothes: complete, below the cloth, smooth, in underwear, and only for grown-ups.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import './canvas.mjs';
import {dressed,page,pose} from './actor.mjs';
import {readFigure} from '../src/garments.js';
import {lined,readUnder,split,drawnParts} from '../src/lining.js';
import {catalog} from '../src/catalog.js';
import {secondaryMotion} from '../src/secondary-motion.js';

const file=name=>new Uint8Array(gunzipSync(readFileSync(new URL('../web/'+name,import.meta.url)))),under=file('under.skin');
const mesh=(a,name)=>a.model.children.find(o=>o.name==='mesh_'+name);
const count=o=>o.geometry.index.count/3;

test('with the shared file the skin of every character is closed from the neck to the feet',()=>{
 const levels=readUnder(under);
 for(const {id} of catalog){
  const data=file(id+'.figure'),{controls}=JSON.parse(new TextDecoder().decode(data.subarray(0,data.indexOf(10)))),{skins,base}=readFigure(data,id,controls);
  skins.forEach((skin,k)=>{
   const edges=new Map();
   for(const part of [skin,levels[k]])for(let t=0;t<part.index.length;t++){
    const a=part.owner[part.index[t]],b=part.owner[part.index[t%3===2?t-2:t+1]],key=a<b?a+'/'+b:b+'/'+a;edges.set(key,(edges.get(key)||0)+1);
   }
   const open=[...edges].filter(([,n])=>n===1).map(([key])=>base[3*key.split('/')[0]+1]),top=Math.max(...open);
   assert.ok(open.length>10&&open.every(y=>y>top-.12),id+' has a hole at '+Math.min(...open).toFixed(2));
   assert.ok([...edges.values()].every(n=>n<3),id+' has a face twice');
  });
 }
});
test('a damaged file is refused',()=>{
 assert.throws(()=>readUnder(under.subarray(0,under.length-2)));assert.throws(()=>readUnder(new Uint8Array(9)));
 const more=new Uint8Array(under.length+1);more.set(under);assert.throws(()=>readUnder(more));
});
test('faces are cut along the line, and none is lost',()=>{
 const rows=[[0,0,0],[1,1,0],[2,2,0]],{inside,outside}=split([0,1,2],rows,[1,-1,-3]);
 assert.equal(inside.length,3);assert.equal(outside.length,6);assert.deepEqual(rows.slice(3),[[0,1,.5],[0,2,.25]]);
 assert.deepEqual(split([0,1,2],rows.slice(0,3),[1,1,1]),{inside:[0,1,2],outside:[]});
});
test('a point of the drawn skin is found again by its place in the picture',()=>{
 const skin={owner:[7,8,9],uv:[0,0,.5,0,0,.5]},{point,faces}=drawnParts(skin,10,new Float32Array([0,.5,.5,0,0,0,.9,.9]),[2,1,0]);
 assert.deepEqual([point[7],point[8],point[9],point[1]],[2,1,0,-1]);assert.ok(faces.has('7,8,9'));
});
for(const [src,style] of [['c06.glb',{}],['m02-lite.glb',{}],['m03-lite.glb',{outfit:'santa'}]])test(src+' '+(style.outfit||'')+' • skin and underwear fill what the clothes hide',async()=>{
 const a=await dressed(src,style),open=page.images;
 assert.equal(await lined(a,src,style),true);
 const skin=mesh(a,'under-skin'),cloth=mesh(a,'under-cloth'),body=mesh(a,'body');
 assert.ok(count(skin)>500&&count(cloth)>200);assert.equal(skin.material,body.material);assert.notEqual(cloth.material,body.material);
 for(const o of [skin,cloth]){
  const {position:p,normal:n,skinIndex:b,skinWeight:w}=o.geometry.attributes;
  for(let i=0;i<p.count;i++){
   let sum=0;for(let k=0;k<4;k++){sum+=w.array[4*i+k];assert.ok(b.array[4*i+k]<112)}
   if(sum!==65535||![p,n].every(q=>Number.isFinite(q.getX(i)+q.getY(i)+q.getZ(i))))assert.fail('point '+i);
  }
 }
 // It is made once, follows the body sliders and comes back.
 assert.equal(await lined(a,src,style),true);assert.equal(a.model.children.filter(o=>o.name==='mesh_under-skin').length,1);
 const p=skin.geometry.attributes.position,before=p.array.slice(),moved=()=>p.array.reduce((m,v,i)=>Math.max(m,Math.abs(v-before[i])),0);
 a.fit({weight:100});assert.ok(moved()>.005,'moves '+moved());a.fit({});assert.ok(moved()<1e-5,'comes back within '+moved());
 pose(a,'Studio',{},{t:1,move:'Walk'});
 a.dispose();assert.ok(page.images<open,page.images+' of '+open);
});
test('the form is smooth: no point stands out of the chest or the hips',async()=>{
 for(const src of ['c06.glb','m01.glb']){
  const a=await dressed(src,{});await lined(a,src,{});
  for(const o of [mesh(a,'under-skin'),mesh(a,'under-cloth')]){
   const p=o.geometry.attributes.position.array,n=o.geometry.attributes.normal.array,ix=o.geometry.index.array,at=new Map(),near=new Map(),sides=new Map();
   const own=Array.from({length:p.length/3},(_,i)=>{const key=[0,1,2].map(k=>Math.round(p[3*i+k]*1e4)).join();if(!at.has(key))at.set(key,i);return at.get(key)});
   for(let t=0;t<ix.length;t++){const x=own[ix[t]],y=own[ix[t%3===2?t-2:t+1]];for(const [q,r] of [[x,y],[y,x]])(near.get(q)??near.set(q,new Set()).get(q)).add(r);const key=x<y?x+'/'+y:y+'/'+x;sides.set(key,(sides.get(key)||0)+1)}
   // The edge of a piece has neighbours on one side only.
   const rim=new Set([...sides].filter(([,k])=>k===1).flatMap(([key])=>key.split('/').map(Number)));
   for(const [v,list] of near){
    if(rim.has(v)||p[3*v+2]<.05||p[3*v+1]<.6||Math.abs(p[3*v])>.12||list.size<4)continue;
    let out=0,edge=0;for(const m of list)for(let k=0;k<3;k++){out+=(p[3*v+k]-p[3*m+k])*n[3*v+k]/list.size}
    for(const m of list)edge+=Math.hypot(...[0,1,2].map(k=>p[3*v+k]-p[3*m+k]))/list.size;
    // Large faces of a thigh are simply round. Details have small ones.
    if(edge<.012)assert.ok(out/edge<.2,`${src} ${(out*1e3).toFixed(1)} mm at ${[...p.subarray(3*v,3*v+3)].map(x=>x.toFixed(2))}`);
   }
  }
  a.dispose();
 }
});
test('other bodies and children are left alone, and a character that closes while it loads is not touched',async()=>{
 const child={sliders:[],model:{getObjectByName:()=>({})}};
 assert.equal(await lined(child,'kids/k07f.glb',{}),false);
 const clay=await dressed('c06-lite.glb',{bodyMode:'white-clay'});assert.equal(await lined(clay,'c06-lite.glb',{bodyMode:'white-clay'}),false);clay.dispose();
 const a=await dressed('c06-lite.glb',{}),job=lined(a,'c06-lite.glb',{});a.dispose();assert.equal(await job,false);assert.equal(mesh(a,'under-skin'),undefined);
});
test('skin that arrives while the clay look is on is clay now and skin afterwards',async()=>{
 const a=await dressed('c06-lite.glb',{}),real=mesh(a,'body').material;pose(a,'Clay');assert.notEqual(mesh(a,'body').material,real);
 await lined(a,'c06-lite.glb',{});pose(a,'Clay');assert.equal(mesh(a,'under-skin').material,mesh(a,'body').material);
 pose(a,'Studio');assert.equal(mesh(a,'under-skin').material,real);assert.equal(mesh(a,'under-cloth').material.name,'plain-underwear');a.dispose();
});
test('the underwear moves with the top, whichever came first',async()=>{
 for(const early of [true,false]){
  const a=await dressed('c06-lite.glb',{}),move=()=>{const s={move:'Walk',mode:'Studio',profile:{},bounce:'extra'};for(const t of [1,1.03]){pose(a,'Studio',{},{move:'Walk',t});secondaryMotion(a,t,s)}};
  if(early)move();await lined(a,'c06-lite.glb',{});if(!early)move();
  const keys=[mesh(a,'under-cloth'),mesh(a,'body')].map(o=>o.material.customProgramCacheKey().split('/secondary/').length-1);
  assert.deepEqual(keys,[1,1]);a.dispose();
 }
});
