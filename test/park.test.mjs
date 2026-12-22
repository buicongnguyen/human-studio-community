import test from 'node:test'
import assert from 'node:assert/strict'
import {stride,advance} from '../src/stride.js'
test('stance follows travel and swing clears the floor',()=>{
 for(const length of [1,1.26]){
  assert.equal(stride(.25,length,.11)[1],0)
  assert.equal(stride(.75,length,.11)[1],.11)
  assert.equal(stride(0,length,.11)[0]-stride(.5,length,.11)[0],length/2)
 }
})
test('obstacles and perimeter block forward travel',()=>{
 const p={x:0,z:0}
 for(let i=0;i<300;i++)advance(p,0,-.1,[[0,-2,.6]])
 assert.ok(Math.abs(p.z+1.4)<1e-6)
 advance(p,20,0,[]);assert.equal(p.x,18)
})
