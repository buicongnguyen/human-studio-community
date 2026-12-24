/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import './canvas.mjs';
import {dressed,pose,page} from './actor.mjs';
import {ideas,patterns,places,bottoms,lengths,weave,readDesign} from '../src/design.js';
import {cutGarment} from '../src/cut.js';
import {readOutfits} from '../src/outfit-ui.js';
import {costumes,costumesFor} from '../src/costumes.js';
import {readStyle} from '../src/project.js';
import {streaks} from '../src/streaks.js';
import {palettes,paintSkin} from '../src/face-color.js';
import {entries} from '../src/languages.js';

const mesh=(a,part)=>a.model.children.find(o=>o.name.startsWith('mesh_'+part)),design=n=>readDesign(ideas[n].design||ideas[n]);
const sound=o=>{const {position:p,normal:n,skinWeight:w}=o.geometry.attributes,ix=o.geometry.index.array;assert.ok(ix.length&&ix.every(i=>i<p.count)&&p.array.every(Number.isFinite)&&n.array.every(Number.isFinite),o.name);for(let i=0;i<p.count;i++){let s=0;for(let k=0;k<4;k++)s+=w.getComponent(i,k);assert.ok(Math.abs(s-1)<.002,o.name)}};
test('scissors cut through triangles and follow the garment',()=>{
 const g=new T.PlaneGeometry(1,1,4,4),n=g.attributes.position.count;
 g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(4*n),4));g.setAttribute('skinWeight',new T.BufferAttribute(Float32Array.from({length:4*n},(_,i)=>i%4?0:1),4));
 const p=g.attributes.position,{geo,follow}=cutGarment(g,[Array.from({length:n},(_,i)=>.1-p.getY(i))]);
 const top=()=>Math.max(...Array.from({length:geo.attributes.position.count},(_,i)=>geo.attributes.position.getY(i)));
 assert.ok(Math.abs(top()-.1)<1e-6);
 for(let i=0;i<n;i++)p.setY(i,p.getY(i)*2);follow();assert.ok(Math.abs(top()-.2)<1e-6);
});
for(const id of ['c06-lite','m01-lite','f01-lite'])test('every own outfit fits '+id+', also on another body',async()=>{
 for(const name of Object.keys(ideas)){
  const a=await dressed(id+'.glb',{outfit:'mine',design:design(name)});
  try{for(const body of [{},{weight:80,height:50}]){a.fit(body);a.model.children.filter(o=>/^mesh_(costume-|sweater|jeans|sneakers)/.test(o.name)).forEach(sound)}pose(a,'Studio',{},{move:'Walk',t:.4})}finally{a.dispose()}
 }
 assert.equal(page.images,0);
});
test('designs are read with care',()=>{
 for(const name of Object.keys(ideas)){const d=design(name);assert.deepEqual(readDesign(JSON.parse(JSON.stringify(d))),d,name)}
 for(const bad of [null,5,'x',[],{pattern:'__proto__'},{sleeve:1e9,main:'red'}]){let d;try{d=readDesign(bad)}catch{continue}if(d)assert.ok(Object.hasOwn(patterns,d.pattern)&&/^#[0-9a-f]{6}$/i.test(d.main),JSON.stringify([bad,d]))}
 for(const text of [null,'','{','[1,null]','{"a":1}'])assert.ok(Array.isArray(readOutfits(text)),text);
 for(const f of Object.values(weave))for(let i=0;i<50;i++){const v=f(i*.37-9,i*.21-5);assert.ok(v>=0&&v<=1)}
});
test('new names exist in every language',()=>{
 for(const n of [...Object.values(patterns),...Object.values(places),...Object.values(bottoms),...Object.values(lengths),...Object.values(streaks),...Object.keys(palettes.skin),...Object.values(costumesFor('female')).map(c=>c.label),...Object.values(ideas).map(i=>i.label).filter(Boolean)])
  assert.ok(entries.has?entries.has(n):entries[n],n);
});
test('the bunny belongs to the women of the Studio, and is no part of a story',()=>{
 assert.ok(!Object.hasOwn(costumes,'bunny')&&!Object.hasOwn(costumesFor('male'),'bunny')&&Object.hasOwn(costumesFor('female'),'bunny'));
 assert.equal(readStyle({outfit:'bunny'},'f01').outfit,'bunny');
 let kept;try{kept=readStyle({outfit:'bunny'},'m01').outfit}catch{}assert.notEqual(kept,'bunny');
});
test('Santa is a dress for women, and the warm coat in a story and for men',async()=>{
 for(const [id,style,coat] of [['c06-lite',{outfit:'santa'},false],['c06-lite',{outfit:'santa',coat:true},true],['m01-lite',{outfit:'santa'},true]]){
  const a=await dressed(id+'.glb',style);assert.equal(!!mesh(a,'wear-punkduck_winter_coat'),coat,id);assert.equal(!!mesh(a,'costume-rim'),!coat,id);a.dispose();
 }
});
test('the skirt of the dress lies on the lap and hides what is below it',async()=>{
 const a=await dressed('f01-lite.glb',{outfit:'santa'}),skirt=mesh(a,'costume-skirt'),p=skirt.geometry.attributes.position,rest=p.array.slice(),kit=a.costume.kit(),v=new T.Vector3();
 pose(a,'Studio',{},{move:'SitIdle',t:0});a.costume.flow(0);a.model.updateMatrixWorld(true);
 const at=(o,i)=>{o.getVertexPosition(i,v);return v.clone().applyMatrix4(o.matrixWorld)},knee=new T.Vector3().setFromMatrixPosition(a.joints.get('LeftLeg')[0].matrixWorld),hip=new T.Vector3().setFromMatrixPosition(a.joints.get('LeftUpLeg')[0].matrixWorld);
 // The lower edge between the knees hangs below the thighs.
 const front=[];for(let i=0;i<p.count;i++)if(rest[3*i+1]<kit.waist-.98*(kit.waist-Math.min(...Array.from({length:p.count},(_,k)=>rest[3*k+1])))&&rest[3*i+2]>kit.hips.z+.05&&Math.abs(rest[3*i])<.3*kit.s)front.push(at(skirt,i).y);
 assert.ok(front.length&&Math.max(...front)<Math.min(knee.y,hip.y),front+' '+knee.y+' '+hip.y);
 a.costume.rest();assert.deepEqual(p.array.slice(),rest);a.dispose();
});
test('the lightest skins are smooth, and lips keep their color',()=>{
 const base=[190,140,115],spot=base.map(v=>Math.round(v*.93)),lip=[165,85,85],w=4;
 const run=hex=>{const d=Uint8ClampedArray.from([base,spot,lip,base].flatMap(c=>[...c,255]));paintSkin(d,w,{skin:hex},base);return d};
 const plain=run(palettes.skin.Porcelain);
 for(const n of ['Milk white','Rosy white','Ivory']){const d=run(palettes.skin[n]);assert.ok(d[0]-d[4]<.6*(plain[0]-plain[4])+1,n+' spot');assert.ok(d[8]/d[9]>1.15*d[0]/d[1],n+' lips')}
});
