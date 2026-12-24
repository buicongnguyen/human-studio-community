/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {readPack} from '../src/recorded.js';

const D=180/Math.PI,Q=T.Quaternion,V=T.Vector3;
for(const file of ['actions','story'])test('no foot of '+file+'.moves turns further than an ankle can',()=>{
 const pack=readPack(new Uint8Array(gunzipSync(readFileSync(new URL('../web/'+file+'.moves',import.meta.url)))));
 for(const [name,clip] of Object.entries(pack.clips))for(const side of ['Left','Right']){
  const at=(j,i)=>new Q().fromArray(pack.turns,clip.start+4*(pack.joints.indexOf(side+j)*(clip.frames+1)+i)).normalize();
  const down=new Q().setFromUnitVectors(new V(0,-1,0),new V(...clip.next[side+'Leg']).normalize());let last;
  for(let i=0;i<=clip.frames;i++){
   const foot=at('Leg',i).multiply(down).invert().multiply(at('Foot',i)),ahead=new V(0,0,1).applyQuaternion(foot),turn=Math.atan2(ahead.x,ahead.z)*D,point=Math.asin(-ahead.y)*D,where=`${name} ${side} ${i}`;
   assert.ok(Math.abs(turn)<46,where+' turned '+turn);
   assert.ok(point>-42&&point<60,where+' pointed '+point);
   assert.ok(new V(0,1,0).applyQuaternion(foot).y>.4,where+' upside down');
   assert.ok(at('Foot',i).angleTo(at('ToeBase',i))*D<48,where+' toes');
   if(last)assert.ok(last.angleTo(foot)*D<45,where+' jumps '+last.angleTo(foot)*D);
   last=foot;
  }
 }
});
