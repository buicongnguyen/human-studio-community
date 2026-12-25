/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Step 1 of the natural face. The other steps and the files that they need are named in carry.py.
//   node tools/face/heads.mjs <work folder>
// Writes the head of F01 as the Studio has it, and which point of a full head each point of a light head is. The heads
// of all eight grown-ups have the same points in the same order, and so have the light ones.
import {writeFileSync,mkdirSync} from 'node:fs';import {join} from 'node:path';
import {plain} from '../../test/actor.mjs';
const [to]=process.argv.slice(2);if(!to)throw Error('Name a work folder.');mkdirSync(to,{recursive:true});
const read=async src=>{const a=await plain(src,{});a.fit({});const g=a.model.getObjectByName('mesh_head').geometry,{position:{array:p},uv}=g.attributes;return {a,g,p,uv:Float32Array.from({length:2*uv.count},(_,i)=>i%2?uv.getY(i>>1):uv.getX(i>>1))}};
const full=await read('f01.glb'),light=await read('f01-lite.glb'),slots=full.a.model.getObjectByName('mesh_head').morphTargetDictionary;
const same=[];for(let i=0;i<light.p.length;i+=3){let best=9,at=0;for(let k=0;k<full.p.length;k+=3){const d=Math.hypot(light.p[i]-full.p[k],light.p[i+1]-full.p[k+1],light.p[i+2]-full.p[k+2])+1e-4*Math.hypot(light.uv[2*i/3]-full.uv[2*k/3],light.uv[2*i/3+1]-full.uv[2*k/3+1]);if(d<best){best=d;at=k/3}}same.push(at)}
const joint=n=>full.a.joints.get(n)[0].getWorldPosition(full.a.root.position.clone()).toArray();
writeFileSync(join(to,'f01.json'),JSON.stringify({p:[...full.p],ix:[...full.g.index.array],uv:[...full.uv],jaw:[...full.g.morphAttributes.position[slots.jawOpen].array],left:joint('LeftEye'),right:joint('RightEye'),light:same}));
console.log(full.p.length/3,'points,',same.length,'in a light head');process.exit(0);
