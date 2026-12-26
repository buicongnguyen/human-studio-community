/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {dressed} from './actor.mjs';
import {growForm,forms,plaitLine} from '../src/hair-forms.js';
import {tied} from '../src/hair-mesh.js';
import {surface} from '../src/hair-flow.js';
/** The old hair and the head of a real character, as fine-hair.js hands them over. */
async function real(src,cut){
 const a=await dressed(src,{haircut:cut});a.fit({});const o=a.model.children.find(o=>o.name.startsWith('mesh_hair-')),h=a.model.getObjectByName('mesh_head').geometry,e=a.model.getObjectByName('mesh_eyes').geometry;e.computeBoundingBox();
 const {min,max}=e.boundingBox,p=h.attributes.position.array.slice();if(a.tucked?.length===p.length)for(let i=0;i<p.length;i++)p[i]-=a.tucked[i];const g=o.geometry.attributes,w=g.skinWeight;
 return {hair:{position:g.position.array.slice(),index:o.geometry.index.array,skinIndex:g.skinIndex.array,skinWeight:Float32Array.from({length:4*w.count},(_,i)=>w.getComponent(i>>2,i%4))},head:{position:p,normal:h.attributes.normal.array,index:h.index.array},eye:[(min.x+max.x)/2,(min.y+max.y)/2,max.z]};
}
const afro=await real('m01.glb','afro01'),cap=await real('f01.glb','afro01'),plait=await real('f01.glb','braid01');plait.guide=cap.hair;
const grow=(r,form,more={})=>growForm(r.hair,r.head,{form,guide:r.guide,eye:r.eye,triangles:60000,...more});
const all={afro:[afro,grow(afro,'afro')],plait:[plait,grow(plait,'plait')]};
for(const [form,[r,g]] of Object.entries(all)){
 test(form+': whole numbers, inside the budget, the same every time',()=>{
  const n=g.tone.length;for(const k of ['position','normal','tangent','uv','tone','skinWeight'])assert.ok(g[k].every(Number.isFinite),k);
  assert.ok(g.index.every(i=>i<n)&&g.index.length/3<60000*1.03&&g.index.length/3>40000,'triangles '+g.index.length/3);
  for(let i=0;i<n;i+=11)assert.ok(Math.abs(g.skinWeight.slice(4*i,4*i+4).reduce((a,b)=>a+b)-1)<1e-4);
  assert.deepEqual(grow(r,form).position,g.position);
 });
 test(form+': no hair and no hair colour on the face and the ears',()=>{
  const [,y,z]=r.eye,P=g.position,H=r.head.position;let face=0;
  for(let i=0;i<P.length;i+=3)if(P[i+2]>z-.05&&Math.abs(P[i])<.055&&P[i+1]<y+.03&&P[i+1]>y-.12)face++;assert.equal(face,0);
  for(let i=0;i<H.length;i+=3)if(H[i+2]>z-.05&&Math.abs(H[i])<.055&&H[i+1]<y+.03)assert.ok(g.scalp[i/3]<.05);
  // The outermost points at the height of the ears are the ears.
  for(const s of [-1,1]){let best=-1,far=0;for(let i=0;i<H.length;i+=3)if(Math.abs(H[i+1]-y+.015)<.02&&H[i+2]<z-.07&&s*H[i]>far){far=s*H[i];best=i/3}assert.ok(g.scalp[best]<.05,'ear')}
 });
 test(form+': follows the old hair into another shape and back',()=>{
  const h=tied({...g}),p=g.position.slice(),q=g.normal.slice(),t=g.tangent.slice();h.tie(r.hair.position.map((v,i)=>v+[.1,-.2,.05][i%3]),p,q,t);
  for(let i=0;i<p.length;i+=17)assert.ok(Math.abs(p[i]-g.position[i]-[.1,-.2,.05][i%3])<1e-4);
 });
}
test('the hair of the afro stands away from the head on all sides',()=>{
 const [r,g]=all.afro,[x,y,z]=r.eye;let up=-9,back=9;for(let i=0;i<g.position.length;i+=3){up=Math.max(up,g.position[i+1]);back=Math.min(back,g.position[i+2])}
 let top=-9,behind=9;for(let i=0;i<r.head.position.length;i+=3){top=Math.max(top,r.head.position[i+1]);if(r.head.position[i+1]>y)behind=Math.min(behind,r.head.position[i+2])}
 assert.ok(up-top>.015&&up-top<.06&&behind-back>.015&&behind-back<.07,[up-top,behind-back].join());
});
test('the plait hangs where the old one hung, and its strands change sides',()=>{
 const [r,g]=all.plait,line=plaitLine(surface(r.hair),r.eye);assert.ok(line.length>20);
 const wide=[];for(const c of line.slice(6,24)){let n=0,a=0,far=0;for(let i=0;i<g.position.length;i+=3)if(Math.abs(g.position[i+1]-c[1])<.004&&g.position[i+2]<-.02&&Math.abs(g.position[i]-c[0])<.06){n++;a+=g.position[i]-c[0];far=Math.max(far,Math.abs(g.position[i]-c[0]))}assert.ok(n>20,'a gap at '+c[1]);assert.ok(Math.abs(a/n)<.012&&far<.05);wide.push(far)}
 // Strands bulge out in turn: the width goes up and down.
 let turns=0;for(let i=2;i<wide.length;i++)if((wide[i]-wide[i-1])*(wide[i-1]-wide[i-2])<0)turns++;assert.ok(turns>=4,'turns '+turns);
});
test('light hair does not look patchy: the ground of the afro is nearly as light as its coils',()=>{
 const g=all.afro[1],mean=ground=>{let s=0,n=0;g.layer.forEach((l,i)=>{if((l===0)===ground){s+=g.tone[i];n++}});return s/n};const [low,coils]=[mean(true),mean(false)];assert.ok(low>.62*coils&&low<coils&&coils>.85&&coils<1.05,low+' '+coils);
});
test('only these two styles have a form of their own',()=>assert.deepEqual(Object.keys(forms).sort(),['afro01','braid01']));
