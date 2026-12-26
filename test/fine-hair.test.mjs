/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {growHair,growStrands,once,layers,lockOf} from '../src/hair-strands.js';
import {agree,closer} from '../src/hair-line.js';
import {surface,flowField,follow} from '../src/hair-flow.js';
import {budget} from '../src/fine-hair.js';

// A round head with the eyes at height 1.57, and hair like a hood around it: open in front, and long behind.
function ball(r,hood,U=48,V=24){
 const position=[],normal=[],uv=[],index=[],mid=[0,1.6,0];
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
  const a=i/U*2*Math.PI-Math.PI,b=Math.min(j/V,.5)*Math.PI,n=[Math.sin(a)*Math.sin(b),Math.cos(b),Math.cos(a)*Math.sin(b)];
  if(!hood){const c=j/V*Math.PI;n[0]=Math.sin(a)*Math.sin(c);n[1]=Math.cos(c);n[2]=Math.cos(a)*Math.sin(c)}
  position.push(mid[0]+r*n[0],mid[1]+r*n[1]-(hood?Math.max(0,j/V-.5)*.6:0),mid[2]+r*n[2]);normal.push(...n);uv.push(i/U,j/V);
 }
 for(let j=0;j<V;j++)for(let i=0;i<U;i++){
  const a=j*(U+1)+i,b=a+U+1;if(hood&&j>=7&&Math.abs(i+.5-U/2)<9)continue;
  index.push(a,b,a+1,a+1,b,b+1);
 }
 return {position:Float32Array.from(position),normal:Float32Array.from(normal),uv:Float32Array.from(uv),index:Uint32Array.from(index)};
}
const size=128,data=new Uint8Array(4*size*size);
for(let y=0;y<size;y++)for(let x=0;x<size;x++)data.set([90+60*(x%4>1),70+50*(x%4>1),50,255],4*(y*size+x));
const head=ball(.09),shell=ball(.1,true),n=shell.position.length/3,picture={data,width:size,height:size};
const hair={...shell,picture,skinIndex:Uint16Array.from({length:4*n},(_,i)=>[1,2,0,0][i%4]),skinWeight:Float32Array.from({length:4*n},(_,i)=>[.75,.25,0,0][i%4])};
const grow=(more={})=>growHair(hair,head,{triangles:20000,eye:[0,1.57,.09],...more});

test('the drawn strands show the way from the crown down to the tips',()=>{
 const mesh=surface(hair),field=flowField(mesh,hair.uv,picture);
 const t=mesh.area.length-9,way=follow(mesh,field,t,.3,.3,{down:false,fall:()=>[0,-1,0]});
 assert.ok(way.rows.at(-1)[1]>way.rows[0][1]+.15,'goes up to the top');
 assert.equal(follow(mesh,field,t,.3,.3,{fall:()=>[0,-1,0]}).why,'edge');
});
test('fine hair is whole, stays in its budget, and is the same every time',()=>{
 const h=grow(),m=h.tone.length,again=grow();
 assert.ok(h.strands>300,'strands '+h.strands);
 const triangles=h.index.length/3;assert.ok(triangles>8000&&triangles<=20000*1.02,'triangles '+triangles);
 for(const k of ['position','normal','tangent','uv','tone','warm','skinWeight'])assert.ok(h[k].every(Number.isFinite),k);
 assert.ok(h.index.every(i=>i<m)&&h.mark.every(v=>v>=0&&v<=1)&&h.layer.every(l=>l<layers.length));
 for(let i=0;i<m;i+=7){
  assert.ok(Math.abs(h.skinWeight[4*i]-.75)<1e-5&&h.skinIndex[4*i]===1&&h.skinIndex[4*i+1]===2);
  assert.ok(Math.abs(Math.hypot(...h.normal.slice(3*i,3*i+3))-1)<1e-4&&Math.abs(Math.hypot(...h.tangent.slice(4*i,4*i+3))-1)<1e-4);
 }
 for(const k of ['position','index','tone','uv'])assert.deepEqual(h[k],again[k],k);
 assert.notDeepEqual(grow({seed:8}).position,h.position);
});
test('fine hair follows the old hair into a new shape and back',()=>{
 const h=grow(),p=h.position.slice(),q=h.normal.slice(),t=h.tangent.slice(),off=(a,b)=>a.reduce((d,v,i)=>Math.max(d,Math.abs(v-b[i])),0);
 h.tie(hair.position,p,q,t);assert.ok(off(p,h.position)<1e-5&&off(q,h.normal)<1e-3&&off(t,h.tangent)<1e-3);
 h.tie(hair.position.map((v,i)=>v*1.1+[.2,-.1,.3][i%3]),p,q,t);
 // A larger body: what lies along the hair grows with it, what stands off keeps its distance.
 for(let i=0;i<p.length;i++)assert.ok(Math.abs(p[i]-(h.position[i]*1.1+[.2,-.1,.3][i%3]))<.002);
 h.tie(hair.position,p,q,t);assert.ok(off(p,h.position)<1e-5);
});
test('single bent locks become many hairs that stay near their lock',()=>{
 // Twenty-four waves, each drawn as a ladder with two points in a row, over a small cap.
 const position=[...shell.position],uv=[...shell.uv],index=[...shell.index];
 for(let k=0;k<24;k++){
  const a=k/24*6.28+.2,b=position.length/3;
  for(let j=0;j<12;j++){const r=.112+.006*Math.sin(j*1.3),y=1.68-j*.025;for(const s of [-1,1])position.push(r*Math.sin(a+s*.05),y,r*Math.cos(a+s*.05));uv.push(k/24,j/11,(k+.9)/24,j/11);if(j){const i=b+2*j;index.push(i-2,i-1,i,i-1,i+1,i)}}
 }
 const m=position.length/3,h=growHair({position:Float32Array.from(position),uv:Float32Array.from(uv),index:Uint32Array.from(index),picture,skinIndex:new Uint16Array(4*m),skinWeight:Float32Array.from({length:4*m},(_,i)=>+(i%4===0))},head,{triangles:20000,eye:[0,1.57,.09]});
 assert.ok(h.index.length/3>12000&&h.index.length/3<=20000*1.05,'triangles '+h.index.length/3);
 const own=h.tri.reduce((s,t)=>s+(t>=shell.index.length/3),0);assert.ok(own>h.tri.length/2,'most hairs belong to the locks');
 assert.ok(h.position.every(v=>Number.isFinite(v)&&Math.abs(v)<2));
});
test('a lock with a clear tip is still one lock, and the skin of a phone file gets more points for the hairline',()=>{
 // Twenty-four waves again. The picture is empty where they end.
 const position=[...shell.position],uv=shell.uv.map((v,i)=>i%2?v*.8:v),index=[...shell.index],coords=[...uv];
 for(let k=0;k<24;k++){const a=k/24*6.28+.2,b=position.length/3;for(let j=0;j<12;j++){for(const s of [-1,1])position.push(.112*Math.sin(a+s*.05),1.68-j*.025,.112*Math.cos(a+s*.05));coords.push(k/24,j/11,(k+.9)/24,j/11);if(j){const i=b+2*j;index.push(i-2,i-1,i,i-1,i+1,i)}}}
 const clear=data.map((v,i)=>i%4===3&&i>=4*size*Math.floor(size*.9)?0:v),m=position.length/3,h=growHair({position:Float32Array.from(position),uv:Float32Array.from(coords),index:Uint32Array.from(index),picture:{data:clear,width:size,height:size},skinIndex:new Uint16Array(4*m),skinWeight:Float32Array.from({length:4*m},(_,i)=>+(i%4===0))},head,{triangles:20000,eye:[0,1.57,.09]});
 const own=h.tri.reduce((s,t)=>s+(t>=shell.index.length/3),0);assert.ok(own>h.tri.length/2,'hairs along the locks '+own+' of '+h.tri.length);
 const few=ball(.09,false,16,8),more=closer(few,[0,1.57,.09],1);assert.equal(closer(head,[0,1.57,.09],1),head);assert.equal(more.index.length,4*few.index.length);assert.deepEqual(more.position.slice(0,few.position.length),few.position);
});
test('hairs with tips close together share a lock, and so their tone and height',()=>{
 const one=lockOf([.05,1.2,-.1],.015),two=lockOf([.0501,1.2,-.1],.015);assert.deepEqual(one,two);assert.ok(one[3]>=0&&one[3]<1);
 assert.ok(new Set(Array.from({length:40},(_,i)=>lockOf([i*.01,1.2,0],.015)[3])).size>15);
});
test('the limits hold, and all layers together are the whole',()=>{
 assert.ok(budget.full<=150000&&budget.lite<=75000);assert.ok(Math.abs(layers.reduce((s,l)=>s+l.share,0)-1)<1e-9);
});
test('the scalp takes the colour of the hair at the roots and nowhere on the face',()=>{
 const {scalp}=grow();assert.equal(scalp.length,head.position.length/3);assert.ok(scalp.every(v=>v>=0&&v<=1)&&scalp.some(v=>v>.8));
 for(let i=0;i<scalp.length;i++)if(head.position[3*i+2]>.05&&head.position[3*i+1]<1.6)assert.ok(scalp[i]<.05,'face '+i);
});
test('single hairs are marked for the far view, and what a worker gives is only numbers',()=>{
 const h=growStrands(hair,head,{triangles:20000,eye:[0,1.57,.09]});let stray=0;
 for(let i=3;i<h.tangent.length;i+=4){assert.equal(Math.abs(h.tangent[i]),1);stray+=h.tangent[i]<0}
 assert.ok(stray>0&&stray<h.tone.length*.3);structuredClone(h);
});
test('a hood whose triangles lie there twice gets the same hair as one without copies',()=>{
 const twice={...hair,index:Uint32Array.from([...hair.index,...hair.index])},a=growStrands(hair,head,{triangles:20000,eye:[0,1.57,.09]}),b=growStrands(twice,head,{triangles:20000,eye:[0,1.57,.09]});
 assert.deepEqual(once(hair.position,twice.index),once(hair.position,hair.index));assert.deepEqual(b.position,a.position);
});
test('one odd piece does not break the hairline',()=>{
 const line=Array.from({length:20},(_,i)=>({at:[i*.004,0,0],long:.004,ok:i<14&&i!==6}));
 assert.deepEqual(agree(line,e=>e.ok,1).map(e=>line.indexOf(e)),Array.from({length:14},(_,i)=>i));
});
