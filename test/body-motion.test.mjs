/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {codes,controlsFor,fields,clean} from '../src/body.js'
const get=file=>readFileSync(new URL('../web/'+file,import.meta.url))
test('safe body profile',()=>{
 assert.deepEqual(clean({weight:200,height:-500,neckLength:'abc',calf:NaN,other:4}),{weight:100,height:-100})
 assert.equal(new Set(fields).size,31)
})
for(const id of codes){
 for(const variant of [id,id+'-lite'])test(variant+' body, garments and joints match the shipped topology',()=>{
   const b=get(variant+'.glb'),j=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
   const pack=gunzipSync(get(variant+'.body')),end=pack.indexOf(10)
   const {controls,parts}=JSON.parse(pack.toString('utf8',0,end))
   assert.deepEqual(parts,j.meshes.map(m=>[m.name,3*j.accessors[m.primitives[0].attributes.POSITION].count]))
   const data=new Int16Array(Uint8Array.from(pack.subarray(end+1)).buffer)
   const stride=parts.reduce((n,p)=>n+p[1],336)
   assert.equal(data.length,stride*2*controls.length)
   for(const name of controlsFor(id)){
     const k=controls.indexOf(name)*2
     assert.ok(k>=0)
     for(const i of [k,k+1])assert.ok(data.subarray(i*stride,(i+1)*stride-336).some(x=>x!==0),name)
   }
 })
 test(id+' motion coverage and finite samples',()=>{
   const clips=JSON.parse(gunzipSync(get(id+'.moves')))
   assert.deepEqual(Object.keys(clips),['Walk','Run','Idle','Talk','LookAround','Skip','SitIdle'])
   for(const tracks of Object.values(clips)){
     assert.equal(tracks.length,113)
     for(const [,type,t,v] of tracks){
       assert.ok(t.every((x,i)=>Number.isFinite(x)&&(!i||x>t[i-1])))
       assert.ok(v.every(Number.isFinite))
       assert.equal(v.length,t.length*(type==='rotation'?4:3))
     }
   }
 })
}
