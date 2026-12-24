/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {dances,fights,flips,swords,signs,pairs,couples,partOf,routine,packFile,coupleFile} from '../src/actions.js';
import {readPack,recorded} from '../src/recorded.js';
import {codes} from '../src/catalog.js';
import {project} from '../src/project.js';
import {hello} from '../src/motion.js';
const web=name=>readFileSync(new URL('../web/'+name,import.meta.url)),solo=[...dances,...fights,...flips,...swords],all=[...solo,...pairs];
const [recordings,close]=[packFile,coupleFile].map(f=>readPack(gunzipSync(web(f)))),pack={...recordings,clips:{...recordings.clips,...close.clips}};

test('every name has a recording of the stated length, a source and all translations',()=>{
 const {moves:recipe,pairs:two}=JSON.parse(readFileSync(new URL('../tools/moves/recipe.json',import.meta.url))),credits=web('motion-credits.txt').toString();
 const rows=readFileSync(new URL('../src/languages.js',import.meta.url),'utf8').split('\n').map(l=>l.split('|'));
 assert.deepEqual(Object.keys(pack.clips).sort(),[...all.map(a=>a.id),...pairs.map(a=>a.id+'~2')].sort());
 assert.deepEqual(Object.keys(close.clips).sort(),couples.flatMap(a=>[a.id,a.id+'~2']).sort());
 for(const a of [...all,...signs]){
  assert.equal(rows.find(r=>r[0]===a.label)?.filter(Boolean).length,8,a.label);if(signs.includes(a))continue;
  assert.equal(pack.clips[a.id].seconds,a.once,a.id);assert.ok(a.seconds>=4);
  if(couples.includes(a)){assert.ok(credits.split('\n').find(l=>/computed, not recorded/.test(l)&&/moves for two/.test(l)).includes(a.label),a.label);continue}
  const name=f=>f.replace(/^.*\/|\.bvh$/g,''),r=two[a.id];
  const from=!r?name(recipe[a.id].file):r.stage?[...new Set(['a','b'].flatMap(k=>[r[k],...r[k].acts||[]].map(t=>name(t.file))))].sort().join(', '):name(r.a)+' and '+name(r.b);
  assert.ok(credits.includes(from+' ('+a.label+')'),a.id);
 }
});
test('projects keep their move, and old dances become new ones',()=>{
 const open=move=>project({format:'hs-project/1',id:codes[0],move,time:0,keys:hello,style:{},shape:{},gaze:0}).move;
 for(const a of [...all,...signs])assert.equal(open(a.id),a.id);
 for(const id of ['Dance','ClubHarbourSalsa','ClubNightMarket','ClubNeonLocks','ClubSidewalkShuffle','ClubSwingExchange','ClubDiscoRelay','ClubPartyRewind','ClubCarnivalLights','ClubTopRockRally','ClubGingaCircle','ClubMidnightCrossover','ClubFestivalFinale'])
  assert.ok(dances.includes(routine(id))&&open(id)===routine(id).id,id);
 for(const id of ['constructor','__proto__','Nothing'])assert.equal(routine(id),undefined);
});
for(const id of codes)for(const lod of ['','-lite'])test(id+lod+' performs every move: loops, stands still on planted feet, never jumps',()=>{
 const buf=web(id+lod+'.glb'),{nodes}=JSON.parse(buf.toString('utf8',20,20+buf.readUInt32LE(12)));
 const model=new T.Group(),joints=new Map();
 const bones=nodes.slice(0,112).map(n=>{
  const b=new T.Bone();b.name=n.name;b.position.fromArray(n.translation);b.quaternion.fromArray(n.rotation);
  joints.set(n.name,[b,b.quaternion.clone()]);return b;
 });
 bones.forEach((b,i)=>{for(const j of nodes[i].children||[])if(bones[j])b.add(bones[j])});
 for(const b of bones)if(!b.parent)model.add(b);
 model.updateMatrixWorld(true);
 const watch=['LeftHand','RightHand','LeftToeBase','RightToeBase','Hips'],spot=n=>joints.get(n)[0].getWorldPosition(new T.Vector3());
 const floor=Math.min(spot('LeftToeBase').y,spot('RightToeBase').y),play=recorded({model,joints,home:joints.get('Hips')[0].position.clone()},pack);
 for(const a of [...all,...pairs.map(p=>({...p,id:partOf(p.id,true)}))]){
  const clip=pack.clips[a.id],n=Math.round(a.once*60),paths=watch.map(()=>[]);
  for(let i=0;i<=n;i++){play(a.id,i*a.once/n);model.updateMatrixWorld(true);watch.forEach((w,k)=>paths[k].push(spot(w)))}
  for(const [k,p] of paths.entries()){
   assert.ok(p.every(v=>v.toArray().every(Number.isFinite)),a.id);
   assert.ok(clip.open||p[0].distanceTo(p[n])<1e-4,a.id+' does not close at '+watch[k]);
   // Metres per second between two pictures. A fast kick reaches about 10.
   for(let i=1;i<(clip.open?n:n+1);i++)assert.ok(p[i].distanceTo(p[i-1])*60<(flips.includes(a)?20:14),a.id+' '+watch[k]+' jumps at '+i);
  }
  const low=Math.min(...paths[2].map(v=>v.y),...paths[3].map(v=>v.y));
  assert.ok(Math.abs(low-floor)<.03,a.id+' floor '+(low-floor));
  // The foot that stands stays on its spot for most of the time. A Lindy hop is partly in the air.
  const slide=[];for(let i=1;i<=n;i++)slide.push(Math.min(...[2,3].map(k=>Math.hypot(paths[k][i].x-paths[k][i-1].x,paths[k][i].z-paths[k][i-1].z))));
  slide.sort((x,y)=>x-y);
  // Jumps stand only for a part of the time. Flips hardly stand at all, but a foot that does stand must not slide.
  const part=flips.includes(a)?.1:clip.open&&solo.includes(a)?.25:.6;
  assert.ok(slide[Math.floor(n*part)]<(part===.1?.0005:part===.25?.0025:a.id==='LindyHop'?.002:.001),a.id+' slides '+slide[Math.floor(n*part)]);
 }
});
