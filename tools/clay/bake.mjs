/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Makes the White Clay bodies, offline: node tools/clay/bake.mjs <human-studio folder> <output folder> [id...]
// The surface is the complete CC0 MakeHuman body that the character itself was made with, so it starts
// on the exact edge of the character's head and hangs on the same 112 joints with the same weights.
// Skin detail is smoothed away, the soles reach the floor, and every body slider gets its own offsets.
// Everything here is a fixed linear step, equal for every character: no per-character numbers.
import {registerHooks} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {keepVisible} from '../../src/neckline.js';
const [studioDir,out,...ids]=process.argv.slice(2),web=new URL('../../web/',import.meta.url);
const HS=pathToFileURL(resolve(studioDir)+'/').href;
registerHooks({resolve(id,ctx,next){return id==='three'?{shortCircuit:true,url:HS+'tools/human/inspector/node_modules/three/build/three.module.js'}:next(id,ctx)}});
const {openStudio,buildCharacter}=await import(HS+'tools/character/studio.mjs');
const {writeGlb}=await import(HS+'src/human/glb.js');
const UNIT=1/16000,STEP=20000;
const studio=await openStudio(),{core,lod}=studio.library,{bodyIndex,bodyVertex}=core.arrays,split=core.meta.headTriangles*3;
const skin=studio.library.skin('enhanced');
const smooth=(x,a,b)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const parse=b=>JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
const weld=index=>Array.from(index,i=>bodyVertex[i]);
const full=weld(bodyIndex.subarray(split));

// Neighbours, distance from the neck edge in rings, and the edge itself.
function topology(tri){
 const near=new Map(),count=new Map();
 const link=(a,b)=>{if(!near.has(a))near.set(a,new Set());near.get(a).add(b)};
 for(let i=0;i<tri.length;i+=3)for(let k=0;k<3;k++){
  const a=tri[i+k],b=tri[i+(k+1)%3],key=a<b?a+','+b:b+','+a;
  link(a,b);link(b,a);count.set(key,(count.get(key)||0)+1);
 }
 if([...count.values()].some(n=>n>2))throw Error('Not a surface');
 const rim=new Set([...count].filter(([,n])=>n===1).flatMap(([k])=>k.split(',').map(Number)));
 const ring=new Map([...rim].map(v=>[v,0]));
 for(let list=[...rim],d=1;list.length;d++){
  const next=[];
  for(const v of list)for(const n of near.get(v))if(!ring.has(n)){ring.set(n,d);next.push(n)}
  list=next;
 }
 if(ring.size!==near.size)throw Error('Loose piece');
 return {near,rim,ring};
}
const {near,ring}=topology(full);

// How much each point is smoothed. From the unchanged body, once, then the same for every slider.
function plan(V,at,order){
 const how=new Map(),y=n=>at[n][1];
 for(const v of near.keys()){
  const [px,py,pz]=[V[v*3],V[v*3+1],V[v*3+2]],x=Math.abs(px);
  const trunk=1-smooth(x,at.LeftArm[0]*.92,at.LeftArm[0]*1.25);
  // Chest, navel and pelvis become plain forms. Shoulder, limb and spine shapes stay.
  const chest=trunk*smooth(py,y('Spine1')-.03,y('Spine1')+.04)*(1-smooth(py,y('LeftArm')-.05,y('LeftArm')))*smooth(pz,-.01,.05);
  const belly=trunk*(1-smooth(Math.abs(py-y('Spine')),.05,.13))*smooth(pz,0,.06);
  const pelvis=(1-smooth(x,.07,.12))*(1-smooth(Math.abs(py-y('LeftUpLeg')),.08,.16));
  // Nails go too, with a much smaller reach, so that fingers and toes keep their form.
  let tips=0;for(let k=v*4;k<v*4+4;k++)if(/Hand.+[23]$|ToeBase/.test(order[skin.index[k]]))tips+=skin.weight[k]/65535;
  how.set(v,[smooth(ring.get(v),0,7),Math.max(chest,belly,pelvis,.1*tips)]);
 }
 return {how,melt:melter(V,how)};
}
// Heat flow over the surface: a bump much smaller than SPREAD disappears, larger forms stay. It uses
// real lengths and areas, so a dense patch of small triangles is not smoothed less than its surroundings.
const SPREAD=.034;
function melter(V,how){
 const list=[...near.keys()].filter(v=>how.get(v)[0]*how.get(v)[1]>1e-4),slot=new Map(list.map((v,i)=>[v,i]));
 const area=new Map(),pull=new Map(),p=v=>[0,1,2].map(k=>V[v*3+k]),sub=(a,b)=>a.map((x,k)=>x-b[k]);
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 for(let i=0;i<full.length;i+=3)for(let k=0;k<3;k++){
  const [a,b,c]=[full[i+k],full[i+(k+1)%3],full[i+(k+2)%3]],u=sub(p(a),p(c)),w=sub(p(b),p(c)),twice=Math.hypot(...cross(u,w));
  area.set(c,(area.get(c)||0)+twice/6);
  const cot=Math.max(0,dot(u,w)/Math.max(twice,1e-12))/2;
  for(const [from,to] of [[a,b],[b,a]]){
   if(!pull.has(from))pull.set(from,new Map());
   pull.get(from).set(to,(pull.get(from).get(to)||0)+cot);
  }
 }
 const hold=list.map(v=>area.get(v)*2/(SPREAD**2*(how.get(v)[0]*how.get(v)[1])**2));
 const rows=list.map(v=>[...pull.get(v)]),diagonal=rows.map((row,i)=>hold[i]+row.reduce((s,[,w])=>s+w,0));
 return P=>{
  for(let k=0;k<3;k++){
   const x=Float64Array.from(list,v=>P.get(v)[k]);
   const right=rows.map((row,i)=>hold[i]*x[i]+row.reduce((s,[n,w])=>slot.has(n)?s:s+w*P.get(n)[k],0));
   const apply=q=>rows.map((row,i)=>diagonal[i]*q[i]-row.reduce((s,[n,w])=>slot.has(n)?s+w*q[slot.get(n)]:s,0));
   // Conjugate gradients with the diagonal as a guide.
   let r=apply(x).map((v,i)=>right[i]-v),z=r.map((v,i)=>v/diagonal[i]),d=z.slice(),old=r.reduce((s,v,i)=>s+v*z[i],0);
   for(let n=0;n<400&&old>1e-16;n++){
    const q=apply(d),step=old/d.reduce((s,v,i)=>s+v*q[i],0);
    for(let i=0;i<x.length;i++){x[i]+=step*d[i];r[i]-=step*q[i]}
    z=r.map((v,i)=>v/diagonal[i]);const next=r.reduce((s,v,i)=>s+v*z[i],0);
    d=z.map((v,i)=>v+next/old*d[i]);old=next;
   }
   list.forEach((v,i)=>{P.get(v)[k]=x[i]});
  }
 };
}
function shape(V,{how,melt},ankle){
 const P=new Map([...near.keys()].map(v=>[v,[V[v*3],V[v*3+1],V[v*3+2]]]));
 const pass=rate=>{
  const move=new Map();
  for(const [v,list] of near){
   const w=how.get(v)[0];
   if(!w)continue;
   const p=P.get(v),m=[0,0,0];
   for(const n of list){const q=P.get(n);for(let k=0;k<3;k++)m[k]+=q[k]/list.size}
   move.set(v,p.map((c,k)=>c+(m[k]-c)*rate*w));
  }
  for(const [v,p] of move)P.set(v,p);
 };
 melt(P);
 for(let i=0;i<4;i++){pass(.5);pass(-.53)} // Evens the rest without thinning fingers and toes.
 // The person stands on shoe soles. The clay foot reaches down to the same floor.
 const sole=Math.min(...Array.from(P.values(),p=>p[1]));
 for(const p of P.values())if(p[1]<ankle)p[1]-=sole*(1-smooth(p[1],sole+.012,ankle));
 return P;
}
// The recorded clips also turn helper joints, but dances, gestures and the T-pose leave them still.
// The clay follows the main joints only, and passes from one to the next over a wider band.
function binding(order,deep){
 const main=name=>{
  const [,base,kind]=/^(.*?)(Joint|Root|Twist|Tip)?$/.exec(name);
  if(kind!=='Joint')return [[base,1]];
  const [,s,joint]=/^(Left|Right)(.*)$/.exec(base),n=+joint.at(-1);
  const up=/^Hand.+\d$/.test(joint)?(n>1?joint.slice(0,-1)+(n-1):'Hand'):{UpLeg:'Hips',Leg:'UpLeg',Foot:'Leg',Arm:'Shoulder',ForeArm:'Arm',Hand:'ForeArm'}[joint];
  return [[base,.5],[up==='Hips'?up:s+up,.5]];
 };
 let W=new Map();
 for(const v of near.keys()){
  const h=new Map();
  for(let k=v*4;k<v*4+4;k++)if(skin.weight[k])for(const [n,part] of deep(v)<.03?[[order[skin.index[k]],1]]:main(order[skin.index[k]]))h.set(n,(h.get(n)||0)+skin.weight[k]*part);
  const sum=[...h.values()].reduce((a,b)=>a+b,0);
  for(const [n,w] of h)h.set(n,w/sum);
  W.set(v,h);
 }
 const start=W;
 for(let i=0;i<24;i++){
  const next=new Map();
  for(const [v,list] of near){
   const mine=W.get(v),hand=[...start.get(v)].reduce((s,[n,w])=>/Hand|Toe|Foot/.test(n)?s+w:s,0);
   // The neck keeps the weights of the skin it covers. Fingers are short: two steps are enough.
   const rate=.5*smooth(deep(v),.02,.075)*(i<2?1:1-hand);
   if(!rate){next.set(v,mine);continue}
   const h=new Map([...mine].map(([n,w])=>[n,w*(1-rate)]));
   for(const n of list)for(const [name,w] of W.get(n))h.set(name,(h.get(name)||0)+w*rate/list.size);
   next.set(v,h);
  }
  W=next;
 }
 return W;
}
// The collar: a cut around the neck below the lowest edge of the head's skin.
// `rows` are points of the new surface as [[point,share],...], so every slider moves them alike.
const LIP=.0012,TUCK=.0055,INSIDE=.009,FADE=.035;
// `top`: lower edge of the head's skin. `bottom`: where the skin under the shirt ends. The line runs between
// them, as five cosines of the direction, and the higher ones are held small so that it stays plain.
function collarLine(top,bottom){
 const at=top.reduce((s,p)=>s+p[2]/top.length,0),row=(x,z)=>[0,1,2,3,4].map(k=>Math.cos(k*Math.atan2(x,z-at)));
 const line=[0,0,0,0,0],value=(x,z)=>row(x,z).reduce((s,v,k)=>s+v*line[k],0);
 for(let i=0;i<60000;i++){
  const step=line.map((v,k)=>k>1?-v*[0,0,.0005,.002,.004][k]:0);
  for(const [x,y,z] of top){const d=y-.004-value(x,z);if(d<0||i<500)row(x,z).forEach((v,k)=>step[k]+=2*v*d/top.length)}
  for(const [x,y,z] of bottom){const d=y+.013-value(x,z);if(d>0)row(x,z).forEach((v,k)=>step[k]+=v*d/bottom.length)}
  step.forEach((v,k)=>line[k]+=v*.25);
 }
 return {at,line,value};
}
// The shirt collar presses the neck skin of the person in by some millimetres. The clay settles on
// that skin at the collar and returns to its own form over the next centimetres.
function settle(P,skinned,{value}){
 const deep=v=>{const p=P.get(v);return Math.abs(p[0])>.14?1:value(p[0],p[2])-p[1]};
 let sink=new Map([...near.keys()].map(v=>[v,[0,0,0]]));
 const known=new Set([...near.keys()].filter(v=>skinned.has(v)&&deep(v)<.03)),around=[...near.keys()].filter(v=>!known.has(v)&&deep(v)<.07);
 for(const v of known)sink.set(v,skinned.get(v).map((x,k)=>x-P.get(v)[k]));
 for(let i=0;i<60;i++){
  const next=new Map(sink);
  for(const v of around){const m=[0,0,0],list=near.get(v);for(const n of list)for(let k=0;k<3;k++)m[k]+=sink.get(n)[k]/list.size;next.set(v,m)}
  sink=next;
 }
 // The press marks are uneven. An even course of them keeps the collar line plain.
 for(let i=0;i<6;i++){
  const next=new Map(sink);
  for(const v of [...known,...around]){const m=sink.get(v).map(x=>x/2),list=near.get(v);for(const n of list)for(let k=0;k<3;k++)m[k]+=sink.get(n)[k]/list.size/2;next.set(v,m)}
  sink=next;
 }
 for(const [v,d] of sink)sink.set(v,d.map(x=>x*(1-smooth(deep(v),.02,.06))));
 return sink;
}
function collar(tri,V,{value}){
 const above=v=>V[v*3+1]-value(V[v*3],V[v*3+2]),{near,rim}=topology(tri),gone=new Set(rim);
 for(const v of gone)for(const n of near.get(v))if(above(n)>0)gone.add(n);
 for(const v of rim)if(above(v)<=0)throw Error('Collar above the skin edge');
 const rows=[],slot=new Map(),cut=new Set(),index=[];
 const put=(key,row)=>{if(!slot.has(key)){slot.set(key,rows.length);rows.push(row)}return slot.get(key)};
 const whole=v=>put(v,[[v,1]]);
 const split=(a,b)=>{ // a below, b above
  const t=above(a)/(above(a)-above(b)),i=put(a+'/'+b,[[a,1-t],[b,t]]);cut.add(i);return i;
 };
 for(let i=0;i<tri.length;i+=3){
  const t=[tri[i],tri[i+1],tri[i+2]],out=t.map(v=>gone.has(v)),n=out.filter(Boolean).length;
  if(n===3)continue;
  if(!n){index.push(...t.map(whole));continue}
  const k=n===1?out.indexOf(true):out.indexOf(false),[a,b,c]=[t[k],t[(k+1)%3],t[(k+2)%3]];
  if(n===2)index.push(whole(a),split(a,b),split(a,c));
  else{const p=split(b,a),q=split(c,a);index.push(p,whole(b),whole(c),p,whole(c),q)}
 }
 return {rows,cut,index};
}
for(const id of ids.length?ids:['c06','m01'])for(const suffix of ['','-lite']){
 const key=id+suffix,raw=readFileSync(new URL(key+'.glb',web)),d=parse(raw).asset.extras.humanStudio.definition;
 const packed=gunzipSync(readFileSync(new URL(key+'.body',web))),{controls}=JSON.parse(packed.subarray(0,packed.indexOf(10)));
 const c=await buildCharacter(studio,d),tri=suffix?weld(lod['mobile:body']):full,mine=topology(tri);
 // The neck skin as it ships: the lower edge of the head, and what goes on below it.
 const g=parse(raw),shipped=id=>{
  const view=g.bufferViews[g.accessors[g.meshes[g.nodes.find(n=>n.name==='mesh_'+id).mesh].primitives[0].attributes.POSITION].bufferView];
  const {owner}=c.parts.find(p=>p.id===id),from=raw.byteOffset+28+raw.readUInt32LE(12)+(view.byteOffset||0);
  const p=new Float32Array(raw.buffer.slice(from,from+view.byteLength));
  if(owner.length*3!==p.length)throw Error('Other '+id);
  return new Map(Array.from(owner,(v,i)=>[v,Array.from(p.subarray(i*3,i*3+3))]));
 };
 const edge=[...shipped('head')].filter(([v])=>mine.rim.has(v)).map(([,p])=>p),skinned=new Map([...shipped('body'),...shipped('head')]);
 // The same trim of the shoulder skin as in the page, then the open edge that is not the head's.
 const bottomEdge=()=>{
  const mesh=n=>{
   const p=g.meshes[g.nodes.find(x=>x.name==='mesh_'+n).mesh].primitives[0],read=(i,Type,size)=>{
    const a=g.accessors[i],o=raw.byteOffset+28+raw.readUInt32LE(12)+(g.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0);
    return new Type(raw.buffer.slice(o,o+a.count*size*Type.BYTES_PER_ELEMENT));
   };
   return {position:read(p.attributes.POSITION,Float32Array,3),index:read(p.indices,g.accessors[p.indices].componentType===5125?Uint32Array:Uint16Array,1)};
  };
  const body=mesh('body'),shirt=mesh(c.parts.find(p=>p.id.startsWith('tee-')).id),{owner}=c.parts.find(p=>p.id==='body');
  const kept=Array.from(keepVisible(body,shirt,base.at.Neck[1],base.at.LeftArm[0]),i=>owner[i]),count=new Map(),at=new Map(Array.from(owner,(v,i)=>[v,body.position.subarray(i*3,i*3+3)]));
  for(let i=0;i<kept.length;i+=3)for(let k=0;k<3;k++){const a=kept[i+k],b=kept[i+(k+1)%3],key=a<b?a+','+b:b+','+a;count.set(key,(count.get(key)||0)+1)}
  const open=new Set([...count].filter(([,n])=>n===1).flatMap(([k])=>k.split(',').map(Number)));
  return [...open].filter(v=>!mine.rim.has(v)&&at.get(v)[1]>base.at.Neck[1]-.16&&Math.abs(at.get(v)[0])<.12).map(v=>at.get(v));
 };
 const read=async()=>{
  // Joint centres from the inverse binds. Joints are turned, so their own translations do not add up.
  const file=Buffer.from((await writeGlb(c,{textures:false,expressions:false})).glb),g=parse(file),s=g.skins[0],at={};
  const a=g.accessors[s.inverseBindMatrices],from=file.byteOffset+28+file.readUInt32LE(12)+(g.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0);
  const m=new Float32Array(file.buffer.slice(from,from+a.count*64));
  s.joints.forEach((n,i)=>{at[g.nodes[n].name]=[0,1,2].map(k=>-[0,1,2].reduce((sum,r)=>sum+m[i*16+k*4+r]*m[i*16+12+r],0))});
  return {V:Float64Array.from(c.vertices),at,order:g.skins[0].joints.map(n=>g.nodes[n].name)};
 };
 const base=await read(),how=plan(base.V,base.at,base.order);
 if(!(base.at.LeftFoot[1]>.05&&base.at.LeftFoot[1]<.12&&base.at.LeftArm[1]>1.2))throw Error('Joint centres');
 const still=shape(base.V,how,base.at.LeftFoot[1]),flat=new Float64Array(base.V),line=collarLine(edge,bottomEdge());
 const sink=settle(still,skinned,line);
 for(const [v,p] of still)flat.set(p.map((x,k)=>x+sink.get(v)[k]),v*3);
 const {rows,cut,index}=collar(tri,flat,line);
 const blend=(P,row)=>[0,1,2].map(k=>row.reduce((s,[v,w])=>s+(P.get(v)[k]+sink.get(v)[k])*w,0));
 // Outward directions of the unchanged surface. The collar stands LIP off the skin and turns in under it,
 // level toward the middle of the neck, deep enough to stay covered when the neck twists.
 const spots=rows.map(row=>blend(still,row)),normal=spots.map(()=>[0,0,0]);
 for(let i=0;i<index.length;i+=3){
  const [a,b,c]=[0,1,2].map(k=>spots[index[i+k]]),u=b.map((x,k)=>x-a[k]),w=c.map((x,k)=>x-a[k]);
  const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
  for(let k=0;k<3;k++)for(let m=0;m<3;m++)normal[index[i+k]][m]+=n[m];
 }
 const push=spots.map((p,i)=>{
  const below=line.value(p[0],p[2])-p[1],size=Math.hypot(...normal[i]),far=Math.abs(p[0])>.14||below>FADE;
  return normal[i].map(n=>far?0:n/size*LIP*(1-smooth(below,0,FADE)));
 });
 const lip=new Map([...cut].map(i=>[i,rows.length+[...cut].indexOf(i)]));
 for(const i of cut){rows.push(rows[i]);const [x,,z]=spots[i],far=Math.hypot(x,z-line.at);push.push([-x/far*INSIDE,-TUCK,(line.at-z)/far*INSIDE])}
 const open=new Set();
 for(let i=0;i<index.length;i+=3)for(let k=0;k<3;k++)open.add(index[i+k]+','+index[i+(k+1)%3]);
 for(const key of [...open]){
  const [a,b]=key.split(',').map(Number);
  if(open.has(b+','+a))continue;
  if(!cut.has(a)||!cut.has(b))throw Error('Collar edge');
  index.push(b,a,lip.get(a),b,lip.get(a),lip.get(b));
 }
 // The hidden edge of the collar comes first, in the file and in the checks.
 const order=[...lip.values(),...rows.keys()].filter((v,i,a)=>a.indexOf(v)===i),slot=new Map(order.map((v,i)=>[v,i]));
 const make=P=>order.map(i=>blend(P,rows[i]).map((x,k)=>x+push[i][k]));
 const first=make(still),position=new Int16Array(first.flat().map(x=>Math.round(x/UNIT))),W=binding(base.order,v=>{const p=still.get(v);return Math.abs(p[0])>.14?1:line.value(p[0],p[2])-p[1]});
 const used=new Map(),joint=new Uint8Array(order.length*4),weight=new Uint8Array(order.length*4);
 order.forEach((v,i)=>{
  const h=new Map();
  for(const [p,share] of rows[v])for(const [n,w] of W.get(p))h.set(base.order.indexOf(n),(h.get(base.order.indexOf(n))||0)+w*share);
  const list=[...h].sort((a,b)=>b[1]-a[1]).slice(0,4),sum=list.reduce((s,[,w])=>s+w,0);
  const parts=list.map(([,w])=>Math.floor(w/sum*255));
  const rest=list.map(([,w],k)=>[w/sum*255-parts[k],k]).sort((a,b)=>b[0]-a[0]);
  for(let n=255-parts.reduce((s,w)=>s+w,0),k=0;n>0;n--,k++)parts[rest[k][1]]++;
  list.forEach(([j],k)=>{
   if(!parts[k])return;
   if(!used.has(j))used.set(j,used.size);
   joint[i*4+k]=used.get(j);weight[i*4+k]=parts[k];
  });
 });
 const deltas=[];
 for(const name of controls)for(const sign of [-1,1]){
  const def=structuredClone(d);
  // The same steps as the .body files, so both follow a slider alike.
  def.body[name]=(d.body[name]||0)+sign*({weight:.23,muscle:.28,proportions:.2,cupsize:.26,firmness:.3}[name]||.52);
  c.apply(def);
  const now=await read(),next=make(shape(now.V,how,now.at.LeftFoot[1]));
  deltas.push(Buffer.from(Int16Array.from(next.flatMap((p,i)=>p.map((x,k)=>Math.round((x-first[i][k])*STEP)))).buffer));
 }
 const header={format:'hs-clay/1',id,lod:suffix,bones:112,unit:UNIT,step:STEP,rim:cut.size,points:order.length,corners:index.length,neck:{at:+line.at.toFixed(5),line:line.line.map(v=>+v.toFixed(5))},
  joints:[...used.keys()].map(j=>base.order[j]),controls};
 const data=Buffer.concat([Buffer.from(JSON.stringify(header)+'\n'),Buffer.from(position.buffer),Buffer.from(Uint16Array.from(index,v=>slot.get(v)).buffer),joint,weight,...deltas]);
 const file=gzipSync(data,{level:9});
 writeFileSync(resolve(out,key+'.clay'),file);
 console.log(key,'points',order.length,'triangles',index.length/3,'collar',cut.size,'line',line.line.map(v=>v.toFixed(3)).join(),'joints',used.size,'bytes',file.length,'raw',data.length);
}
