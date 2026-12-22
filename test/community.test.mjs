/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

// Only the approved procedural Community exports, never the fitted research rigs.
const approved = {
  "s06.glb": "a8cd0bdbea8066fb89aaf4f91d5deb5e806df7d3b7acd83125a311c638591b2a",
  "s08.glb": "2691709a3eee26e0bf5cd8c9193f66e2839e811d9f6345c5af1e9dd76f9deb26",
  "s06-lite.glb": "8ebfdccc581f6065928839657537b6e8c59f61b9bd42e752b04fa46577b96d71",
  "s08-lite.glb": "7c3718af7d4c09570e0a553b9f5e875ca21c8c98377a9fd634cf7056486ff9cf",
  "c06-lite.glb": "7a4ac4c318d55186a5538974feb3fa4cdf3fc2f89d7fd61eeacdc9f1a9f91b6a",
  "c06.glb": "f0af2a2936f0c801ea849694ebe81407c215bae6de985f18b7307106546d2b27",
  "c08-lite.glb": "55e5678159cc7c888c72b683269c0a2831faa75475fbbd2b7335728c08ff4fd7",
  "c08.glb": "c5fcb5709b2e182514229ae43a07f65d9788baba3720354a870be1b6d44da018"
}
for (const [file, digest] of Object.entries(approved)) {
  test(file + ' is self-contained and matches the reviewed rig', () => {
    const b = readFileSync(new URL('../web/' + file, import.meta.url))
    assert.equal(createHash('sha256').update(b).digest('hex'), digest)
    const j = JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12)))
    assert.match(j.asset.extras.humanStudio.definition.name, file.startsWith('s')?/Studio/:/Community/)
    if(file.startsWith("s"))checkHem(b,j)
    assert.equal(j.skins[0].joints.length, 112)
    assert.equal(j.meshes.find(m => m.name === 'head').extras.targetNames.length, 30)
    assert.ok(!j.animations?.length)
    assert.ok([...j.images, ...j.buffers].every(x => !x.uri))
  })
}
import { communityPart } from '../src/rig.js'

test('only shirts are tinted; teeth and eyes never receive body offsets', () => {
  for (const name of ['mesh_teeth','mesh_eyes','mesh_cornea','mesh_tongue','Teeth','Mouth']) {
    assert.equal(communityPart(name),'other')
  }
  for (const name of ['mesh_tee-fitted','mesh_tee-cropped']) assert.equal(communityPart(name),'shirt')
  for (const name of ['mesh_body','mesh_leggings-sport','mesh_shorts']) assert.equal(communityPart(name),'body')
})

// Count outer-thigh vertices inside the first 6–65 mm above each shorts hem.
function checkHem(b,j){
 const start=28+b.readUInt32LE(12)
 function positions(name){
   const m=j.meshes.find(m=>m.name===name)
   const a=j.accessors[m.primitives[0].attributes.POSITION]
   return new Float32Array(b.buffer,b.byteOffset+start+(j.bufferViews[a.bufferView].byteOffset||0),a.count*3)
 }
 const skin=positions('body'), shorts=positions('shorts-denim')
 for(const side of [-1,1]){
   let hem=Infinity,overlap=0
   for(let i=0;i<shorts.length;i+=3)if(shorts[i]*side>.14)hem=Math.min(hem,shorts[i+1])
   for(let i=0;i<skin.length;i+=3){
     const x=skin[i]*side,y=skin[i+1]
     if(x>.14&&x<.215&&y>hem+.006&&y<hem+.065)overlap++
   }
   assert.ok(overlap>=5,'Outer thigh must extend inside each shorts leg')
 }
}
