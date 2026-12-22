/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {seatFit} from '../src/body.js';

test('seated correction follows both thighs, stays local and resets exactly',()=>{
 const model=new T.Group();
 const add=name=>{const item=new T.Object3D();item.name=name;model.add(item);return item};
 const left=add('LeftUpLeg'),right=add('RightUpLeg');
 const body=add('mesh_body'),pants=add('mesh_leggings-sport');
 for(const part of [body,pants]){
  part.geometry=new T.BufferGeometry();
  part.geometry.setAttribute('position',new T.Float32BufferAttribute([0,.96,.12, .1,.91,.11, .1,.62,.12,0,1.16,.1].slice(0,part===body?12:9),3));
  part.geometry.computeBoundingBox();
 }
 const fit=seatFit(model);
 const cloth=pants.geometry.attributes.position,skin=body.geometry.attributes.position;
 const original=cloth.array.slice(),base=skin.array.slice();
 left.rotation.x=1.5;
 fit(true);
 assert.deepEqual(cloth.array,original);
 right.rotation.x=1.5;
 fit(true);
 assert.ok(cloth.getZ(1)>original[5]&&skin.getZ(1)<base[5]);
 assert.deepEqual(skin.array.slice(6),base.slice(6));
 const version=cloth.version;
 fit(true);
 assert.equal(cloth.version,version);
 fit(false);
 assert.deepEqual(cloth.array,original);
 assert.deepEqual(skin.array,base);
});
