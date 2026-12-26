/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The body under the clothes of a grown-up. Clothed characters come without the skin that the cloth covers, so a look
// into a sleeve, or a saved file in another program, showed a hole. This closes it with a plain form: chest and hips
// smoothed like a shop figure, always in plain underwear, a little deeper than the cloth so that nothing comes through.
import * as T from 'three';
import {unpack,supported,blend,bounds} from './body.js';
import {readFigure,shade} from './garments.js';
import {studioMaterial} from './studio-light.js';
import {lookup} from './catalog.js';
import {bodyOf} from './bodies.js';
import {followCloth} from './secondary-motion.js';
import {firstWeights,coverOf} from './weights.js';

const SMOOTH=[1786,8458],{smoothstep:ramp}=T.MathUtils;
/** Cut triangles along the line where `value` is 0. New points lie between two old ones: [a,b,share of b]. */
export function split(index,rows,value){
 const inside=[],outside=[],cuts=new Map();
 const at=(a,b)=>{
  if(a>b)[a,b]=[b,a];const key=a+'/'+b;
  if(!cuts.has(key)){cuts.set(key,rows.length);rows.push([a,b,value[a]/(value[a]-value[b])])}
  return cuts.get(key);
 };
 for(let t=0;t<index.length;t+=3){
  const v=[index[t],index[t+1],index[t+2]],up=v.map(i=>value[i]>0),n=up.filter(Boolean).length;
  if(n===3)inside.push(...v);else if(!n)outside.push(...v);
  else{
   // `a` is alone on its side.
   const k=up.indexOf(n===1),a=v[k],b=v[(k+1)%3],c=v[(k+2)%3],p=at(a,b),q=at(a,c),[one,two]=n===1?[inside,outside]:[outside,inside];
   one.push(a,p,q);two.push(p,b,c,p,c,q);
  }
 }
 return {inside,outside};
}
const spot=(uv,i)=>Math.round(uv[2*i]*2e5)+'/'+Math.round(uv[2*i+1]*2e5);
const face=(owner,index,t)=>[owner[index[t]],owner[index[t+1]],owner[index[t+2]]].sort((a,b)=>a-b).join();
/** What of the whole body is drawn already: for each point of the base mesh the drawn one or -1, and the drawn faces.
 *  Both have the same place in the skin picture, whatever the clothes did to the form. */
export function drawnParts(skin,count,uv,index){
 const at=new Map(),point=new Int32Array(count).fill(-1),own=new Int32Array(uv.length/2).fill(-1),faces=new Set();
 skin.owner.forEach((v,i)=>at.set(spot(skin.uv,i),v));
 for(const i of new Set(index)){own[i]=at.get(spot(uv,i))??-1;if(own[i]>=0)point[own[i]]=i}
 for(let t=0;t<index.length;t+=3)faces.add(face(own,index,t));
 return {point,faces};
}
const POINTS=13380;
/** The faces that the figure files leave out, for the full and the light mesh. */
export function readUnder(data){
 const fail=()=>{throw Error('Invalid body')},end=data.subarray(0,4096).indexOf(10);if(end<=0)fail();
 const meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));if(meta?.version!==1||meta.skins?.length!==2)fail();
 let at=end+1;
 const take=(Type,n)=>{const size=Type.BYTES_PER_ELEMENT*n;if(!Number.isSafeInteger(n)||n<=0||at+size>data.length)fail();const out=new Type(Uint8Array.from(data.subarray(at,at+size)).buffer);at+=size;return out};
 const skins=meta.skins.map(({vertices:n,indices})=>{
  const s={index:take(Uint16Array,indices),owner:take(Uint16Array,n),uv:take(Float32Array,2*n),bone:take(Uint8Array,4*n),weight:take(Uint16Array,4*n)};
  if(indices%3||s.index.some(i=>i>=n)||s.owner.some(v=>v>=POINTS)||s.bone.some(b=>b>=112)||!s.uv.every(Number.isFinite))fail();
  return s;
 });
 if(at!==data.length)fail();
 return skins;
}
const join=(a,b)=>{const out=new a.constructor(a.length+b.length);out.set(a);out.set(b,a.length);return out};
const whole=(a,b)=>({index:join(a.index,b.index.map(i=>i+a.owner.length)),owner:join(a.owner,b.owner),uv:join(a.uv,b.uv),bone:join(a.bone,b.bone),weight:join(a.weight,b.weight)});
// The whole body of a character, for the full and the light mesh. Whoever asks while it is on its way gets the same one.
const bodies=new Map();
export function wholeBody(kit,controls){
 const key=kit.id+kit.suffix,known=bodies.get(key)?.deref();if(known)return known;
 const body=Promise.all([unpack(kit.id+'.figure'),unpack('under.skin')]).then(([figure,under])=>{
  const level=kit.suffix?1:0,{base,skins,deltas,stride}=readFigure(figure,kit.id,controls);return {base,deltas,stride,skin:whole(skins[level],readUnder(under)[level])};
 });
 bodies.set(key,new WeakRef(body));body.catch(()=>bodies.delete(key));return body;
}
const ready=new WeakMap();
/** Give a dressed grown-up the body under the clothes. Other bodies and children stay as they are.
 *  With `apart` the underwear also covers the strips of skin that belong to the clothes, for a file where someone can
 *  take the clothes off. */
export function lined(actor,src,style={},{apart=false}={}){
 const kit=lookup(src);
 if(!kit?.public||bodyOf(src,style)!=='human'||!actor.sliders||!actor.model.getObjectByName('mesh_body'))return Promise.resolve(false);
 if(!ready.has(actor))ready.set(actor,build(actor,kit,apart));
 return ready.get(actor);
}
// Round the marked points off: each one goes to the middle of its neighbours, a little further to get there sooner.
function rounded(p,list,around,passes){
 for(let pass=0;pass<passes;pass++)for(const v of list){
  const n=around[v];let x=0,y=0,z=0;for(let i=0;i<n.length;i++){const j=3*n[i];x+=p[j];y+=p[j+1];z+=p[j+2]}
  const k=3*v,f=1.8/n.length;p[k]+=x*f-1.8*p[k];p[k+1]+=y*f-1.8*p[k+1];p[k+2]+=z*f-1.8*p[k+2];
 }
}
// The cloth right above a point of the body, or a little below it: `find(at,way,i)` gives the nearest face that looks
// the same way, on the same side of the middle: never the cloth of the other leg.
const CELL=.04,LOW=.025,HIGH=.09;
function clothOver(actor){
 const cells=new Map(),id=(a,b,c)=>(a+500)+1000*(b+500)+1e6*(c+500),cell=v=>Math.floor(v/CELL),faces=[],ray=new T.Ray(),from=new T.Vector3(),to=new T.Vector3(),spot=new T.Vector3();
 for(const mesh of actor.model.children){
  if(!mesh.isSkinnedMesh||!mesh.visible||/^mesh_(head|hair|body|under|neck|fringe|eyes|cornea|teeth|tongue|brows|lashes|glasses)/.test(mesh.name))continue;
  const {position}=mesh.geometry.attributes,index=coverOf(mesh.geometry);if(!index)continue;
  for(let t=0;t<index.count;t+=3){
   const on=[0,1,2].map(k=>index.getX(t+k)),v=on.map(i=>new T.Vector3().fromBufferAttribute(position,i)),[low,high]=[Math.min,Math.max].map(f=>['x','y','z'].map(k=>cell(f(v[0][k],v[1][k],v[2][k]))));
   for(let a=low[0];a<=high[0];a++)for(let b=low[1];b<=high[1];b++)for(let c=low[2];c<=high[2];c++){const key=id(a,b,c);(cells.get(key)??cells.set(key,[]).get(key)).push(faces.length)}
   faces.push({mesh,on,v,out:new T.Triangle(...v).getNormal(new T.Vector3())});
  }
 }
 return (at,way,i)=>{
  to.fromArray(way,3*i);from.fromArray(at,3*i).addScaledVector(to,-LOW);ray.set(from,to);
  let best=null,near=HIGH;const tried=new Set();
  for(let far=0;far<=LOW+HIGH&&far<LOW+near+CELL;far+=CELL/4){
   const key=id(...ray.at(far,spot).toArray().map(cell));if(tried.has(key))continue;tried.add(key);
   for(const f of cells.get(key)||[]){const {v,out}=faces[f];if(out.dot(to)<.1||!ray.intersectTriangle(...v,false,spot)||spot.x*at[3*i]<-1e-4)continue;const d=Math.abs(spot.distanceTo(from)-LOW);if(d<near){near=d;best={...faces[f],share:T.Triangle.getBarycoord(spot,...v,new T.Vector3())}}}
  }
  return best;
 };
}
// The joints that carry a place of the cloth, with their shares.
function carriers({mesh,on,share}){
 const {skinIndex:b,skinWeight:w}=firstWeights(mesh.geometry),part=share.toArray(),sum=new Map();
 on.forEach((i,k)=>{for(let c=0;c<4;c++){const x=w.getComponent(i,c)*part[k],n=b.getComponent(i,c);if(x>0)sum.set(n,(sum.get(n)||0)+x)}});
 return sum;
}
// Keep the four strongest joints, in whole parts that add up to 65535.
function settle(sum,bone,weight,i){
 const top=[...sum].sort((p,q)=>q[1]-p[1]).slice(0,4),all=top.reduce((t,[,x])=>t+x,0);let left=65535;
 for(let c=3;c>=0;c--){const x=c?Math.min(left,Math.round((top[c]?.[1]||0)/all*65535)):left;bone[4*i+c]=top[c]?.[0]||0;weight[4*i+c]=x;left-=x}
}
async function build(actor,kit,apart){
 let gone=false;const dispose=actor.dispose;actor.dispose=()=>{gone=true;dispose()};
 const controls=actor.sliders,{base,skin,deltas,stride}=await wholeBody(kit,controls);
 // A moment for the picture between the two large steps.
 await new Promise(next=>setTimeout(next));
 if(gone)return false;
 const {model}=actor,body=model.getObjectByName('mesh_body'),{skeleton,bindMatrix}=body,names=skeleton.bones.map(b=>b.name),{owner}=skin,n=owner.length,tall=kit.height/100;
 // Which part of the body a point belongs to.
 const limb=new Uint8Array(n);
 for(let i=0;i<n;i++){let foot=0,arm=0,low=0;for(let k=4*i;k<4*i+4;k++){const w=skin.weight[k]/65535,name=names[skin.bone[k]];if(/Foot|Toe|Hand/.test(name))foot+=w;if(/^(Left|Right)(Arm|ForeArm|Hand)/.test(name))arm+=w;if(/ForeArm|^(Left|Right)Leg/.test(name))low+=w}limb[i]=foot>.5?3:arm>.55?2:low>.5?1:0}
 const y=i=>base[3*owner[i]+1],x=i=>Math.abs(base[3*owner[i]]),z=i=>base[3*owner[i]+2];
 let crotch=Infinity;for(let i=0;i<n;i++)if(x(i)<.006&&!limb[i])crotch=Math.min(crotch,y(i));
 // Plain underwear: shorts, and for women a band around the chest.
 const wear=new Float32Array(n),band=[.655*tall,.8*tall],shorts=[crotch-.055,crotch+.2];
 for(let i=0;i<n;i++){
  const at=([low,high])=>Math.min(y(i)-low,high-y(i));
  wear[i]=limb[i]>1?-.05:Math.max(at(shorts),kit.family==='female'?at(band):-.05)||1e-6;
 }
 // Smoothing of the chest and the hips, and how the points hang together.
 const near=new Map(),link=(a,b)=>(near.get(a)??near.set(a,new Set()).get(a)).add(b);
 for(let t=0;t<skin.index.length;t+=3)for(let k=0;k<3;k++){const a=owner[skin.index[t+k]],b=owner[skin.index[t+(k+1)%3]];link(a,b);link(b,a)}
 const around=Array.from({length:stride/3},(_,v)=>near.has(v)?Uint16Array.from(near.get(v)):null);
 // The two places that a shop figure does not have are closed first, as a skin stretched over their edge.
 const middle=SMOOTH.map(k=>[0,1,2].map(d=>base[3*k+d])),flat=[],soft=[],share=[];
 for(let i=0,seen=new Set();i<n;i++){
  const v=owner[i];if(limb[i]>1||seen.has(v))continue;seen.add(v);
  const spot=middle.some(([a,b,c])=>Math.hypot(base[3*v]-a,y(i)-b,z(i)-c)<.04),lap=x(i)<.045&&z(i)>-.045&&y(i)<crotch+.1&&y(i)>crotch-.03;
  if(spot||lap)flat.push(v);
  const chest=ramp(y(i),.64*tall,.68*tall)*(1-ramp(y(i),.79*tall,.83*tall))*ramp(z(i),-.01,.05),hips=(1-ramp(Math.abs(y(i)-crotch-.04),.09,.17))*(1-ramp(x(i),.09,.15)),w=Math.max(chest,hips);
  if(w>.01){soft.push(v);share.push(w)}
 }
 const now=new Float32Array(stride),light=new Float32Array(3*n),sums=new Float32Array(stride),out=new Float32Array(stride),pull=new Float32Array(stride),part=new Uint8Array(stride/3);
 for(let i=0;i<n;i++)part[owner[i]]=limb[i];
 const make=(name,material)=>{
  const mesh=new T.SkinnedMesh(new T.BufferGeometry(),material);mesh.name=name;mesh.frustumCulled=false;
  mesh.bind(skeleton,bindMatrix);model.add(mesh);actor.addSurface(mesh);return mesh;
 };
 const cloth=studioMaterial(new T.MeshStandardMaterial({name:'plain-underwear',color:0x34373d,roughness:.92,metalness:0}));
 // How deep the body lies below the clothes. The light clothes have larger faces, which cut corners at a bent knee.
 const deep=kit.suffix?.014:.01,slim=kit.suffix?.018:.01,steps=kit.suffix?1:3;
 let meshes=null,parts=[],drawn,ring,free,shape,last;
 // Faces of the drawn skin below the clothes, where the underwear goes. A point counts only with all its neighbours.
 let covered=new Set();
 function worn(find){
  const at=new Float32Array(stride),way=new Float32Array(stride),{position,normal}=body.geometry.attributes,zone=new Set(),hit=new Set();
  drawn.forEach((j,v)=>{if(j>=0)for(let k=0;k<3;k++){at[3*v+k]=position.array[3*j+k];way[3*v+k]=normal.array[3*j+k]}});
  for(let i=0;i<n;i++)if(wear[i]>-.02&&drawn[owner[i]]>=0)zone.add(owner[i]);
  for(const v of zone)if(find(at,way,v))hit.add(v);
  covered=new Set([...hit].filter(v=>around[v].every(m=>hit.has(m)||!zone.has(m))));
  const out=[];for(let t=0;t<skin.index.length;t+=3){const v=[skin.index[t],skin.index[t+1],skin.index[t+2]];if(v.some(i=>covered.has(owner[i]))&&v.every(i=>drawn[owner[i]]>=0))out.push(...v)}
  return out;
 }
 // The body moves with the cloth right above it. With the same joints the two never cross, not even below a wide coat.
 // Next to the skin that can be seen it keeps its own joints.
 function carry(find){
  const bone=skin.bone.slice(),weight=skin.weight.slice(),way=new Float32Array(stride),mix=new Map();
  shade(now,owner,skin.index,light,sums);
  for(let i=0;i<n;i++)for(let k=0;k<3;k++)way[3*owner[i]+k]=light[3*i+k];
  for(const v of free){const hit=find(now,way,v);if(hit)mix.set(v,carriers(hit))}
  // Between two pieces of cloth: like the points next to it.
  for(let pass=0;pass<4;pass++)for(const [v,sum] of free.filter(v=>!mix.has(v)).map(v=>{
   const sum=new Map(),list=[...around[v]].filter(m=>mix.has(m));for(const m of list)for(const [b,x] of mix.get(m))sum.set(b,(sum.get(b)||0)+x/list.length);return [v,sum];
  }))if(sum.size)mix.set(v,sum);
  for(let i=0;i<n;i++){
   const cloth=mix.get(owner[i]),d=Math.min(steps,ring.get(owner[i])??steps)/steps;if(!cloth?.size)continue;
   const sum=new Map([...cloth].map(([b,x])=>[b,x*d]));
   if(d<1)for(let c=0;c<4;c++){const b=skin.bone[4*i+c],x=skin.weight[4*i+c]/65535*(1-d);if(x)sum.set(b,(sum.get(b)||0)+x)}
   settle(sum,bone,weight,i);
  }
  return {bone,weight};
 }
 // What the clothes hide. A cut sleeve or another skirt changes it.
 function cut(){
  shape=body.geometry.index;
  const seen=drawnParts(skin,stride/3,body.geometry.attributes.uv.array,shape.array);drawn=seen.point;
  const left=[];
  for(let t=0;t<skin.index.length;t+=3){const v=[skin.index[t],skin.index[t+1],skin.index[t+2]];if(seen.faces.has(face(owner,skin.index,t))||v.some(i=>limb[i]===3))continue;left.push(...v)}
  const find=clothOver(actor),strips=apart?worn(find):[];
  ring=new Map();let list=[...new Set(left.map(i=>owner[i]))];const inner=new Set(list);
  free=list.filter(v=>drawn[v]<0);list=list.filter(v=>drawn[v]>=0);for(const v of list)ring.set(v,0);
  for(let d=1;d<4&&list.length;d++){const next=[];for(const v of list)for(const m of around[v])if(inner.has(m)&&!ring.has(m)){ring.set(m,d);next.push(m)}list=next}
  const joints=carry(find),rows=Array.from({length:n},(_,i)=>[i,i,0]),{inside,outside}=split(left,rows,wear);
  if(strips.length)inside.push(...split(strips,rows,wear.map((w,i)=>seen.point[owner[i]]>=0&&!covered.has(owner[i])?-Math.abs(w):w)).inside);
  parts=[outside,inside].map(index=>{
   const used=[...new Set(index)],slot=new Map(used.map((v,i)=>[v,i])),g=new T.BufferGeometry(),from=used.map(v=>rows[v]),near4=from.map(([a,b,t])=>t<.5?a:b),four=a=>{const o=new a.constructor(4*used.length);near4.forEach((v,i)=>{for(let k=0;k<4;k++)o[4*i+k]=a[4*v+k]});return o};
   g.setIndex(new T.BufferAttribute(Uint16Array.from(index,v=>slot.get(v)),1));
   for(const [name,size] of [['position',3],['normal',3],['uv',2]])g.setAttribute(name,new T.BufferAttribute(new Float32Array(size*used.length),size));
   from.forEach(([a,b,t],i)=>{for(let k=0;k<2;k++)g.attributes.uv.array[2*i+k]=skin.uv[2*a+k]*(1-t)+skin.uv[2*b+k]*t});
   g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(four(joints.bone)),4));g.setAttribute('skinWeight',new T.BufferAttribute(four(joints.weight),4,true));
   return {g,from};
  });
  meshes??=[make('mesh_under-skin',actor.materialOf(body)),make('mesh_under-cloth',cloth)];
  meshes.forEach((m,k)=>{m.geometry.dispose();m.geometry=parts[k].g;m.visible=parts[k].g.index.count>0});
 }
 function place(profile){
  const active=[],shown=supported(profile),scale=1+(shown.height||0)*.00075;
  controls.forEach((name,i)=>{const w=shown[name];if(w)active.push([(2*i+Number(w>0))*stride,Math.abs(w)/(100*1e4)])});
  blend(now,base,deltas,0,active,scale);
  // Sitting bends the drawn skin for a moment. Measure it as it stands.
  actor.seatFit?.(false);
  if(!meshes||shape!==body.geometry.index)cut();
  const skinned=body.geometry.attributes.position.array;
  out.set(now);
  // The edge is the edge of the skin that can be seen. Where that is drawn in below a waistband, the rest goes along.
  pull.fill(0);
  drawn.forEach((j,v)=>{if(j>=0)for(let k=0;k<3;k++)pull[3*v+k]=skinned[3*j+k]-now[3*v+k]});
  for(let pass=0;pass<14;pass++)for(let i=0;i<free.length;i++){
   const v=free[pass%2?free.length-1-i:i],list=around[v];
   for(let k=0;k<3;k++){let s=0;for(let m=0;m<list.length;m++)s+=pull[3*list[m]+k];pull[3*v+k]=s/list.length*.97}
  }
  for(let i=0;i<stride;i++)out[i]+=pull[i];
  const fixed=v=>drawn[v]>=0;
  rounded(out,flat.filter(v=>!fixed(v)),around,240);
  const step=new Float32Array(3*soft.length);
  for(let pass=0;pass<14;pass++){
   for(let i=0;i<soft.length;i++){const v=soft[i],list=around[v],w=.6*share[i];for(let k=0;k<3;k++){let s=0;for(let m=0;m<list.length;m++)s+=out[3*list[m]+k];step[3*i+k]=out[3*v+k]+(s/list.length-out[3*v+k])*w}}
   for(let i=0;i<soft.length;i++)if(!fixed(soft[i]))for(let k=0;k<3;k++)out[3*soft[i]+k]=step[3*i+k];
  }
  shade(out,owner,skin.index,light,sums);
  const sunk=out.slice(),done=new Uint8Array(stride/3);
  for(let i=0;i<n;i++){const v=owner[i];if(done[v])continue;done[v]=1;const d=(part[v]===1||part[v]===2?slim:deep)*(fixed(v)?0:Math.min(steps,ring.get(v)??steps)/steps)-(covered.has(v)?.002:0);for(let k=0;k<3;k++)sunk[3*v+k]-=d*light[3*i+k]}
  parts.forEach(({g,from})=>{
   const p=g.attributes.position,m=g.attributes.normal;
   from.forEach(([a,b,t],i)=>{let l=0;for(let k=0;k<3;k++){p.array[3*i+k]=sunk[3*owner[a]+k]*(1-t)+sunk[3*owner[b]+k]*t;const q=light[3*a+k]*(1-t)+light[3*b+k]*t;m.array[3*i+k]=q;l+=q*q}l=Math.sqrt(l)||1;for(let k=0;k<3;k++)m.array[3*i+k]/=l});
   p.needsUpdate=m.needsUpdate=true;if(from.length)bounds(g);
  });
 }
 const fit=actor.fit;
 actor.fit=profile=>{
  fit(profile);
  const stamp=JSON.stringify([profile,actor.portrait]);
  if(actor.draft&&meshes||stamp===last&&shape===body.geometry.index)return;
  last=stamp;place(profile);
 };
 actor.fit({});followCloth(actor,cloth);
 return true;
}
