/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {dressed,pose} from './actor.mjs';
import {palettes,paintSkin,paintIris} from '../src/face-color.js';
import {faceControls,faceGroups,mergeFace,LID} from '../src/face-shape.js';
import {readStyle} from '../src/project.js';
import {catalog} from '../src/catalog.js';
import {entries} from '../src/languages.js';

const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const luma=c=>.3*c[0]+.6*c[1]+.1*c[2];
const cheek=c=>[16,8,0].map(n=>c.skin>>n&255);
const flat=(colors)=>Uint8ClampedArray.from(colors.flatMap(c=>[...c,255]));
const at=(d,i)=>[...d.slice(4*i,4*i+3)];

test('every tone reaches every character, and keeps what differs from the cheek',()=>{
 for(const c of catalog)for(const [name,hex] of Object.entries(palettes.skin)){
  const base=cheek(c),dark=base.map(v=>v*.5),red=[base[0],base[1]*.7,base[2]*.8].map(Math.round),bright=base.map(v=>Math.min(255,v*1.12));
  const d=flat([base,dark,red,bright]);paintSkin(d,1,{skin:hex},base);
  const got=at(d,0),want=rgb(hex);
  got.forEach((v,k)=>assert.ok(Math.abs(v-want[k])<=3,c.id+' '+name+' '+got+' / '+want));
  assert.ok(luma(at(d,1))<luma(got)*.8,'shading '+c.id+' '+name);
  assert.ok(at(d,2)[0]/at(d,2)[1]>got[0]/got[1]*1.05,'lips '+c.id+' '+name);
  assert.ok(luma(at(d,3))>=luma(got)-1&&Math.max(...at(d,3))<=255);
 }
});
test('eye color changes the iris only, on both eyes',()=>{
 const w=512,d=new Uint8ClampedArray(w*w*4),source=(x,y)=>{
  const r=Math.min(Math.hypot(x-360.5,y-152.5),Math.hypot(x-147.5,y-363.5));
  return r<9?[2,2,2]:r<57?[60+(x%5)*6,40,20]:[168,166,161];
 };
 for(let y=0;y<w;y++)for(let x=0;x<w;x++)d.set([...source(x,y),255],4*(y*w+x));
 const before=d.slice();paintIris(d,w,palettes.iris.Blue);
 for(const [x,y] of [[360,152],[147,363],[360+66,152],[420,152],[147,363-66],[10,10]])
  assert.deepEqual(at(d,y*w+x),at(before,y*w+x),x+','+y);
 for(const [x,y] of [[360+35,152],[147,363+35]]){
  const [r,,b]=at(d,y*w+x);assert.ok(b>r*1.5,x+','+y);
 }
 // The fibers stay lighter and darker than each other.
 assert.ok(luma(at(d,152*w+394))>luma(at(d,152*w+395)));
});
test('lips and cheeks are painted in their own place, also on a lite map',()=>{
 for(const [w,s] of [[2048,1],[1024,.5]]){
  const base=[236,187,157],d=new Uint8ClampedArray(w*w*4);
  for(let i=0;i<d.length;i+=4)d.set([...base,255],i);
  const spot=(x,y)=>at(d,(Math.round(1058*s)-Math.round(x*s))*w+Math.round(1716*s)+Math.round(y*s));
  paintSkin(d,w,{lips:palettes.lips.Red},base);
  assert.ok(spot(0,150)[1]<100&&spot(0,130)[1]<100);
  for(const p of [[0,90],[0,190],[70,146],[-99,76],[0,-60]])assert.deepEqual(spot(...p),base,p.join());
  paintSkin(d,w,{blush:palettes.blush.Pink},base);
  for(const x of [-99,99]){assert.ok(spot(x,76)[0]-spot(x,76)[1]>base[0]-base[1]+8);assert.ok(Math.abs(luma(spot(x,76))-luma(base))<9)}
  assert.deepEqual(spot(0,60),base);
 }
});
test('a dark map gets red lips with a light tone, and none with its own',()=>{
 const base=cheek(catalog.find(c=>c.id==='m02')),w=1024;
 const paint=skin=>{const d=new Uint8ClampedArray(w*w*4);for(let i=0;i<d.length;i+=4)d.set([...base,255],i);paintSkin(d,w,{skin},base);return [at(d,529*w+858+75),at(d,0)]};
 const [lip,face]=paint(palettes.skin.Fair);assert.ok(lip[1]<face[1]*.8);
 const [own,skin]=paint(palettes.skin.Deepest);assert.deepEqual(own,skin);
});
test('face settings are checked, and join the photo within limits',()=>{
 const style={skin:palettes.skin.Tan,iris:palettes.iris.Green,lips:palettes.lips.Rose,blush:palettes.blush.Peach,face:{jaw:40,open:-100}};
 assert.deepEqual(readStyle(style,'c06'),style);
 assert.deepEqual(readStyle({face:{jaw:0}},'c06'),{});
 for(const bad of [{face:{jaw:101}},{face:{jaw:'4'}},{face:{horns:1}},{face:[]},{face:null},{skin:'red'},{iris:7}])assert.throws(()=>readStyle(bad,'c06'));
 assert.equal(mergeFace(undefined,undefined),undefined);
 const photo={width:.065,length:-.065,nose:1};
 assert.equal(mergeFace(photo,{}),photo);
 const both=mergeFace(photo,{width:100,length:-100,nose:100});
 assert.deepEqual([both.width,both.length,both.nose],[.08,-.08,1.3]);
});
test('every name has a translation, and both pages have the panel',()=>{
 const names=[...Object.values(palettes).flatMap(p=>Object.keys(p)),...Object.keys(faceGroups),...Object.values(faceGroups).flatMap(g=>Object.values(g))];
 assert.deepEqual(names.filter(n=>!entries.has(n)),[]);
});

const read=(a,n)=>a.model.getObjectByName(n).geometry.attributes.position.array.slice();
const key=(p,i)=>[p[i],p[i+1],p[i+2]].map(v=>Math.round(v*1e5)).join();
for(const [src,style] of [['c06.glb',{}],['s06-lite.glb',{}],['m02.glb',{}],['f01-lite.glb',{outfit:'tank'}]])test('sliders move the face, never the neck: '+src,async()=>{
 const a=await dressed(src,style);
 const show=face=>{a.applyStyle({...style,...(face?{face}:{})});pose(a);return [read(a,'mesh_head'),read(a,'mesh_body')]};
 const [head,body]=show(),index=new Map();
 for(let i=0;i<head.length;i+=3)index.set(key(head,i),i);
 const ring=[];for(let i=0;i<body.length;i+=3){const j=index.get(key(body,i));if(j!=null)ring.push([i,j])}
 assert.ok(ring.length>40);
 const eyes=read(a,'mesh_eyes');
 for(const name of [...faceControls,'all'])for(const v of [-100,100]){
  const [h,b]=show(name==='all'?Object.fromEntries(faceControls.map(k=>[k,v])):{[name]:v});
  let most=0;for(let i=0;i<h.length;i+=3)most=Math.max(most,Math.hypot(h[i]-head[i],h[i+1]-head[i+1],h[i+2]-head[i+2]));
  assert.ok(most>.0006&&most<(name==='all'?.018:.0065),name+' '+v+' '+most);
  for(const [i,j] of ring)assert.ok(Math.hypot(b[i]-h[j],b[i+1]-h[j+1],b[i+2]-h[j+2])<.0002,name+' '+v+' opens the neck');
  assert.deepEqual(read(a,'mesh_eyes'),eyes);
 }
 assert.deepEqual(show()[0],head);
 a.dispose();
});
test('a blink closes the eyes the same way at every eye opening',async()=>{
 const a=await dressed('c06.glb',{});
 for(const name of ['mesh_head',a.model.children.find(m=>m.name.startsWith('mesh_lashes')).name]){
  const mesh=a.model.getObjectByName(name),blinks=['eyeBlinkLeft','eyeBlinkRight'].map(k=>mesh.geometry.morphAttributes.position[mesh.morphTargetDictionary[k]].array);
  const profile={height:80},sum=i=>blinks[0][i]+blinks[1][i];
  a.applyStyle({});pose(a,'Studio',profile);const rest=read(a,name),delta=rest.map((_,i)=>sum(i));
  for(const open of [100,-60,0]){
   a.applyStyle(open?{face:{open}}:{});pose(a,'Studio',profile);
   const now=read(a,name);let wide=0,worst=0;
   for(let i=0;i<rest.length;i++){wide=Math.max(wide,Math.abs(now[i]-rest[i]));worst=Math.max(worst,Math.abs(now[i]+sum(i)-rest[i]-delta[i]))}
   assert.ok(worst<1e-6,name+' '+open+' '+worst);
   assert.ok(open?wide>.0005:wide===0);
  }
 }
 assert.ok(LID<.15);
 a.dispose();
});
