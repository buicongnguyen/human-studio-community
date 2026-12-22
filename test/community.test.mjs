import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

// Only the approved procedural Community exports, never the fitted research rigs.
const approved = {
  "s06.glb": "e22e26b375dd8de79ca1e9eac8d0f0c05fc9a8896a461d3d801a4c540d65aefa",
  "s08.glb": "057c46698e815eb01a8401e44bb1f2abdd7f6a399639c97c5f7502cb6836ea95",
  "s06-lite.glb": "61fe6de77538241190f1701e85a092b5163d87e3e0a3cff626c98532e33bbe89",
  "s08-lite.glb": "59ae73782503f0f0f84da5525f13ec72fc85af89bfa483c3b90648dbefc6b430",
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
