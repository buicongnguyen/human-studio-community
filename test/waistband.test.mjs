/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {plain} from './actor.mjs';

// A strong hip move pushed the skin of A08 through her leggings. Looked at as they are made, before the first fit
// tucks this skin away: the natural parts call that fit at once.
for(const id of ['c08','c06-lite','f01'])test('skin under the waistband of '+id+' follows the leggings',async()=>{
 const a=await plain(id+'.glb',{}),skin=a.model.getObjectByName('mesh_body').geometry.attributes,cloth=a.model.getObjectByName('mesh_leggings-sport').geometry;
 const g=cloth.attributes,top=cloth.boundingBox.max.y,used=new Set(a.model.getObjectByName('mesh_body').geometry.index.array);
 const read=(o,i)=>{const m=new Map();let all=0;for(let k=0;k<4;k++){const w=o.skinWeight.getComponent(i,k),b=o.skinIndex.getComponent(i,k);all+=w;m.set(b,(m.get(b)||0)+w)}assert.ok(Math.abs(all-1)<.01,'weights '+all);return m};
 let seen=0;
 for(const i of used){
  const x=skin.position.getX(i),y=skin.position.getY(i),z=skin.position.getZ(i);
  if(Math.abs(x)>.2||y>top||y<top-.12)continue;
  let least=1e9,j;for(let k=0;k<g.position.count;k++){const d=Math.hypot(g.position.getX(k)-x,g.position.getY(k)-y,g.position.getZ(k)-z);if(d<least){least=d;j=k}}
  if(least>.015)continue;
  const s=read(skin,i),c=read(g,j);let apart=0;for(const b of new Set([...s.keys(),...c.keys()]))apart+=Math.abs((s.get(b)||0)-(c.get(b)||0))/2;
  assert.ok(apart<.32,`skin ${i} differs by ${apart.toFixed(2)}`);seen++;
 }
 assert.ok(seen>10,'compared '+seen);
 a.dispose();
});
