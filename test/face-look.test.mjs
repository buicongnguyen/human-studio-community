/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {dressed,pose} from './actor.mjs';
import {palettes,paintSkin,paintIris} from '../src/face-color.js';
import {faceControls,faceGroups,faceStarts,readFace,mergeFace,LID} from '../src/face-shape.js';
import {tuckScalp} from '../src/scalp.js';
import {readStyle} from '../src/project.js';
import {Vector3} from 'three';
import {character} from '../src/rig.js';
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
 // The pupil takes a trace of the color, and stays black next to the iris.
 for(const [name,hex] of Object.entries(palettes.iris)){
  const e=before.slice();paintIris(e,w,hex);
  for(const [x,y] of [[360,152],[147,363]])assert.ok(luma(at(e,y*w+x))<luma(at(e,y*w+x+35))/8,name);
 }
 for(const [x,y] of [[360+66,152],[420,152],[147,363-66],[10,10]])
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
 const names=[...Object.values(palettes).flatMap(p=>Object.keys(p)),...Object.keys(faceGroups),...Object.keys(faceStarts),...Object.values(faceGroups).flatMap(g=>Object.values(g))];
 assert.deepEqual(names.filter(n=>!entries.has(n)),[]);
 for(const f of Object.values(faceStarts))assert.deepEqual(readFace(f),f);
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
  assert.ok(most>.0006&&most<(name==='all'?.02:name.startsWith('ears')?.0085:.0065),name+' '+v+' '+most);
  for(const [i,j] of ring)assert.ok(Math.hypot(b[i]-h[j],b[i+1]-h[j+1],b[i+2]-h[j+2])<.0002,name+' '+v+' opens the neck');
  // Only two sliders and all together move the eyeballs.
  if(!['eyeSize','eyeSpace','all'].includes(name))assert.deepEqual(read(a,'mesh_eyes'),eyes);
 }
 assert.deepEqual(show()[0],head);
 a.dispose();
});
test('eye size and eye distance move eyeball, lids, lashes and eye joint together',async()=>{
 for(const src of ['c06-lite.glb','m01.glb']){
  const a=await dressed(src,{}),lashes=a.model.children.find(m=>m.name.startsWith('mesh_lashes')).name,parts=['mesh_eyes','mesh_cornea',lashes,'mesh_head'].filter(n=>a.model.getObjectByName(n));
  const show=face=>{a.applyStyle(face?{face}:{});pose(a);a.model.updateMatrixWorld(true);return {p:Object.fromEntries(parts.map(n=>[n,read(a,n)])),joint:(({bones,boneInverses})=>new Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b=>b.name==='LeftEye')].clone().invert()))(a.model.getObjectByName('mesh_eyes').skeleton)}};
  const base=show(),c=base.joint;
  for(const face of [{eyeSize:100},{eyeSize:-100},{eyeSpace:100},{eyeSpace:-100}]){
   const now=show(face),by=now.joint.clone().sub(c),grow=(face.eyeSize||0)*9e-4;
   assert.ok(Math.abs(by.x-(face.eyeSpace||0)*3e-5)<2e-4,src+' joint '+by.x);
   for(const n of parts){
    // Everything near the eye takes part in the same turn-free move and growth.
    const p=base.p[n],q=now.p[n];let worst=0,count=0;
    for(let i=0;i<p.length;i+=3){const d=[p[i]-c.x,p[i+1]-c.y,p[i+2]-c.z];if(p[i]<0||Math.hypot(...d)>.0175)continue;count++;worst=Math.max(worst,Math.hypot(q[i]-p[i]-by.x-grow*d[0],q[i+1]-p[i+1]-grow*d[1],q[i+2]-p[i+2]-grow*d[2]))}
    assert.ok(count>20,n);assert.ok(worst<4e-4,[src,JSON.stringify(face),n,worst].join(' '));
   }
  }
  a.dispose();
 }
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
test('a dark eye stays dark: no white film in front, a black pupil and no rim of the old color',async()=>{
 const a=await dressed('c08.glb',{}),shell=a.model.getObjectByName('mesh_cornea').material;
 assert.ok(shell.transparent);assert.equal(shell.color.getHex(),0);a.dispose();
 const w=512,d=new Uint8ClampedArray(w*w*4),source=r=>r<14?[2,3,2]:r<54?[45,85,45]:r<64?[30,62,34]:[168,166,161];
 for(let y=0;y<w;y++)for(let x=0;x<w;x++)d.set([...source(Math.min(Math.hypot(x-360.5,y-152.5),Math.hypot(x-147.5,y-363.5))),255],4*(y*w+x));
 paintIris(d,w,palettes.iris['Dark brown']);
 assert.ok(Math.max(...at(d,152*w+360))<8);
 for(const r of [20,40,57,61]){const [red,green]=at(d,152*w+360+r);assert.ok(red>green*1.3,'green left at '+r)}
 assert.deepEqual(at(d,152*w+360+67),[168,166,161]);
});
test('shaved hair at the temple goes away on a lighter tone, and only there',()=>{
 const base=cheek(catalog.find(c=>c.id==='m02')),w=1024,kit={stubble:true};
 const paint=(skin,k)=>{const d=new Uint8ClampedArray(w*w*4);for(let i=0;i<d.length;i+=4)d.set([...base.map(v=>v*(i%8?.35:.7)),255],i);paintSkin(d,w,{skin},base,k);
  return (x,y)=>luma(at(d,(529-Math.round(x/2))*w+858+Math.round(y/2)))};
 const clean=paint(palettes.skin.Light,kit),old=paint(palettes.skin.Light),want=luma(rgb(palettes.skin.Light));
 for(const x of [-130,130])for(let y=-134;y<-126;y+=2){assert.ok(clean(x,y)>want*.85,x+','+y);assert.ok(old(x,y)<want*.85)}
 // Under the hair, at the brow and on the beard the map keeps its own shading.
 for(const [x,y] of [[0,-215],[70,-40],[150,90],[238,-60]])assert.equal(clean(x,y),old(x,y),x+','+y);
 // It fades in above the brow, without an edge.
 assert.ok(Math.abs(clean(88,-86)-old(88,-86))<6);
 const own=paint(palettes.skin.Deepest,kit);assert.ok(own(130,-134)<luma(rgb(palettes.skin.Deepest))*.85);
});
for(const [src,haircut] of [['s06.glb','bob01'],['f01-lite.glb','bob02'],['c06.glb','bob02'],['c08.glb','long01']])test('the brow stays whole under '+haircut+': '+src,async()=>{
 const a=await dressed(src,{haircut}),plain=await character(src),g=n=>a.model.children.find(m=>m.name.startsWith(n)).geometry,p=g('mesh_head').attributes.position.array,q=plain.model.getObjectByName('mesh_head').geometry.attributes.position.array;
 const box=g('mesh_eyes').boundingBox,y=(box.min.y+box.max.y)/2;let worst=0;
 for(let i=0;i<p.length;i+=3){const d=Math.hypot(p[i]-q[i],p[i+1]-q[i+1],p[i+2]-q[i+2]);if(q[i+2]>box.max.z-.035&&q[i+1]<y+.045)worst=Math.max(worst,d)}
 assert.ok(worst<.003,(worst*1000).toFixed(1)+' mm at the brow');
});
for(const [src,style] of [['m02-lite.glb',{}],['m01-lite.glb',{haircut:'short04'}],['m03-lite.glb',{haircut:'short01'}],['c06.glb',{}],['c06-lite.glb',{}],['s06-lite.glb',{haircut:'ponytail01'}]])test('hair lies over the skull: '+src+' '+(style.haircut||''),async()=>{
 const a=await dressed(src,style);pose(a);
 const g=n=>a.model.children.find(m=>m.name.startsWith(n)).geometry,head=g('mesh_head'),hair=g('mesh_hair');
 const center=g('mesh_eyes').boundingBox.getCenter(new Vector3());center.x=0;center.z-=.09;
 const more=tuckScalp(head.attributes.position.array,head.index.array,hair.attributes.position.array,hair.index.array,center,{gap:0});
 let worst=0;for(let i=0;i<more.length;i+=3)worst=Math.max(worst,Math.hypot(more[i],more[i+1],more[i+2]));
 assert.ok(worst<.0015,'the scalp is still '+(worst*1000).toFixed(1)+' mm above the hair');
 // The ears and the face are the ones of the file.
 const plain=await character(src);pose(plain);
 const p=head.attributes.position.array,q=plain.model.getObjectByName('mesh_head').geometry.attributes.position.array;let moved=0;
 for(let i=0;i<p.length;i+=3){
  const d=Math.hypot(p[i]-q[i],p[i+1]-q[i+1],p[i+2]-q[i+2]);if(d>1e-6)moved++;
  const up=p[i+1]-center.y;
  if(up<-.06||up<.02&&Math.abs(q[i])>.0781||up<.006&&q[i+2]>center.z)assert.ok(d<1e-6);
 }
 assert.ok(moved>20);plain.dispose();a.dispose();
});
