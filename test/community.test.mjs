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
  "s06.glb": "47202684ff19b3f482bf5b4da62350f59de9e6f53f42cee7253387409c3d56bb",
  "s08.glb": "36d614d2ea2965fe74477eee14b8d2ab3d7282199cae924d27c44843b729b248",
  "s06-lite.glb": "eb566d7e992ba4e387705243e4fbe38fee891b783e966a3c4cf5c62dc29109ae",
  "s08-lite.glb": "ee4d9bc90ea34f9dda9dd2f7032d8bdbfaae73b183b8a3b170dcbcdd8928f1d0",
  "c06-lite.glb": "27a5b0465cbfe46d1bb9a085a4495e9404e88a8a8de3cdb623363c061263316d",
  "c06.glb": "ff773ced60645f28423acda6717d194366ed540636e6097e6d1e25d098774aa8",
  "c08-lite.glb": "b0a01d1a01e88302f0ca7c7047acbf840707688236cb515f4bdd9357663f200e",
  "c08.glb": "44d4fb96f8b19d85fa1d1df08afd5aeaed83cc88b9d0c3b508fed30909f57db6"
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
