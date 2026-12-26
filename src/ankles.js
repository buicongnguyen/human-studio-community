/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The foot inside the shoe. The characters come without it, so a stretched foot showed the floor between the hem and the shoe.
// It begins a little above the hem and ends inside the shoe: as a plain sock below trousers, as skin below a bare leg.
import * as T from 'three';
import {supported,blend,bounds} from './body.js';
import {shade} from './garments.js';
import {wholeBody,drawnParts} from './lining.js';
import {studioMaterial} from './studio-light.js';
import {hangs} from './weights.js';

// From here to there above the floor, for someone of the usual height, how far in front of the joint, and how deep below the skin.
export const TOP=.19,LOW=.03,TOES=.075,DEEP=.004;
const HIGH=.33,footed=/(Left|Right)(Leg|Foot|ToeBase)/,shoeOf=model=>model.children.find(o=>o.isMesh&&/^mesh_(sneakers|shoes)-/.test(o.name));
/** Faces around the ankles that no other part draws. `ankle` is how far forward the joint of the foot lies. */
export function ankleFaces({index,owner},base,faces,ankle,legs){
 const out=[],fits=i=>{const v=3*owner[i],y=base[v+1];return legs[i]&&y>LOW&&y<TOP&&base[v+2]<ankle+TOES};
 for(let t=0;t<index.length;t+=3){
  const v=[index[t],index[t+1],index[t+2]];
  if(v.every(fits)&&!faces.has(v.map(i=>owner[i]).sort((a,b)=>a-b).join()))out.push(...v);
 }
 return out;
}
/** The white sneakers still hold a strip of the gray sock of the sport clothes, in the last rows of their picture. */
export function withoutSock(index,uv){
 const out=[];for(let t=0;t<index.length;t+=3){const v=[index[t],index[t+1],index[t+2]];if(!v.every(i=>uv[2*i]>.77&&uv[2*i+1]>.985))out.push(...v)}
 return out;
}
/** The faces of a mesh that lie below `top`, with only the points and the body changes that they need. */
export function lowerPart({index,owner,uv,bone,weight},{base,deltas,stride},rows,top){
 const faces=[],points=new Map(),verts=new Map(),at=(map,k)=>{if(!map.has(k))map.set(k,map.size);return map.get(k)};
 for(let t=0;t<index.length;t+=3)if([0,1,2].every(k=>base[3*owner[index[t+k]]+1]<top))for(let k=0;k<3;k++)faces.push(at(verts,index[t+k]));
 const from=[...verts.keys()],pick=(a,size)=>{const o=new a.constructor(size*from.length);from.forEach((v,i)=>{for(let k=0;k<size;k++)o[size*i+k]=a[size*v+k]});return o};
 const skin={index:Uint16Array.from(faces),owner:Uint16Array.from(from,v=>at(points,owner[v])),uv:pick(uv,2),bone:pick(bone,4),weight:pick(weight,4)};
 const own=[...points.keys()],wide=3*own.length,few=(a,start=0,out=new a.constructor(wide))=>{own.forEach((v,i)=>{for(let k=0;k<3;k++)out[3*i+k]=a[start+3*v+k]});return out};
 const less=new Int16Array(rows*wide);for(let r=0;r<rows;r++)few(deltas,r*stride,less.subarray(r*wide,(r+1)*wide));
 return {skin,base:few(base),deltas:less,stride:wide};
}
const from=(o,end,start)=>{const p=o.geometry.attributes.position;let y=start;for(let i=0;i<p.count;i++)y=end(y,p.getY(i));return y};
/** A foot shows only between a low shoe and a hem. A boot hides it, and so does a gown that reaches the floor and never leaves it. One that hangs is lifted by the legs. */
export function showing(model){
 const shoe=shoeOf(model);if(!shoe||from(shoe,Math.max,0)>TOP)return false;
 const floor=from(shoe,Math.min,1);return !model.children.some(o=>o!==shoe&&o.isMesh&&o.visible&&!hangs(o.geometry)&&/^mesh_(wear|costume|jeans|leggings|cloth|own)/.test(o.name)&&from(o,Math.min,9)<floor+.04);
}
/** Only a character whose ankles show needs the file. */
export const ankleData=async(kit,actor)=>actor.sliders&&showing(actor.model)?wholeBody(kit,actor.sliders):null;
export function ankles(actor,{data}){
 const {model,sliders:controls}=actor,body=model.getObjectByName('mesh_body'),shoe=shoeOf(model);
 if(!data||!body||!shoe)return;
 const {skin,base,deltas,stride}=lowerPart(data.skin,data,2*controls.length,HIGH);
 const names=body.skeleton.bones.map(b=>b.name),legs=Uint8Array.from(skin.owner,(_,i)=>{let s=0;for(let k=4*i;k<4*i+4;k++)if(footed.test(names[skin.bone[k]]))s+=skin.weight[k];return +(s>32768)});
 // The joint of the foot in the bind pose, where the whole figure is measured.
 const foot=names.indexOf('LeftFoot'),ankle=new T.Matrix4().copy(body.skeleton.boneInverses[foot]).invert().elements[14];
 const seen=drawnParts(skin,stride/3,body.geometry.attributes.uv.array,body.geometry.index.array),index=ankleFaces(skin,base,seen.faces,ankle,legs);if(!index.length)return;
 // Is the leg above it bare?
 let bare=0,all=0;for(let i=0;i<skin.owner.length;i++){const y=base[3*skin.owner[i]+1];if(legs[i]&&y>.2&&y<.3){all++;if(seen.point[skin.owner[i]]>=0)bare++}}
 // Below a gown that hangs nobody wears trousers. There the skin goes on a little deeper, and this ends below it.
 const gown=model.children.some(o=>o.visible&&hangs(o.geometry)),naked=gown||bare>.6*all,under=v=>gown?.008*T.MathUtils.smoothstep(base[3*v+1],.11,TOP-.02):0,used=[...new Set(index)],slot=new Map(used.map((v,i)=>[v,i])),geometry=new T.BufferGeometry(),pick=(a,size)=>{const o=new a.constructor(size*used.length);used.forEach((v,i)=>{for(let k=0;k<size;k++)o[size*i+k]=a[size*v+k]});return o};
 geometry.setIndex(new T.BufferAttribute(Uint16Array.from(index,v=>slot.get(v)),1));
 geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(3*used.length),3));geometry.setAttribute('normal',new T.BufferAttribute(new Float32Array(3*used.length),3));
 geometry.setAttribute('uv',new T.BufferAttribute(pick(skin.uv,2),2));geometry.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(pick(skin.bone,4)),4));geometry.setAttribute('skinWeight',new T.BufferAttribute(pick(skin.weight,4),4,true));
 const material=naked?actor.materialOf(body):studioMaterial(new T.MeshStandardMaterial({name:'plain-socks',color:0x26272b,roughness:.95,metalness:0}));
 const mesh=new T.SkinnedMesh(geometry,material);mesh.name=naked?'mesh_under-skin-ankles':'mesh_under-socks';mesh.frustumCulled=false;mesh.castShadow=body.castShadow;mesh.receiveShadow=body.receiveShadow;
 mesh.bind(body.skeleton,body.bindMatrix);model.add(mesh);actor.addSurface(mesh);
 if(!naked&&/^mesh_sneakers-/.test(shoe.name)){
  const g=shoe.geometry,at=g.attributes.uv,uv=new Float32Array(2*at.count);for(let i=0;i<at.count;i++){uv[2*i]=at.getX(i);uv[2*i+1]=at.getY(i)}
  g.setIndex(withoutSock(g.index.array,uv));
 }
 // From above one looks into the shoe: its inside is there too.
 const leather=actor.materialOf(shoe);if(leather.side!==T.DoubleSide){leather.side=T.DoubleSide;leather.needsUpdate=true}
 const now=new Float32Array(stride),light=new Float32Array(3*skin.owner.length),sums=new Float32Array(stride);let last;
 return {fit(profile){
  const stamp=JSON.stringify(profile);if(stamp===last)return;last=stamp;
  const active=[],shown=supported(profile),scale=1+(shown.height||0)*.00075;controls.forEach((name,i)=>{const w=shown[name];if(w)active.push([(2*i+Number(w>0))*stride,Math.abs(w)/(100*1e4)])});
  blend(now,base,deltas,0,active,scale);shade(now,skin.owner,skin.index,light,sums);
  const p=geometry.attributes.position,m=geometry.attributes.normal;
  // Where the bare leg goes on, the two meet without a step.
  used.forEach((v,i)=>{const deep=naked&&seen.point[skin.owner[v]]>=0?0:DEEP+under(skin.owner[v]);for(let k=0;k<3;k++){m.array[3*i+k]=light[3*v+k];p.array[3*i+k]=now[3*skin.owner[v]+k]-deep*light[3*v+k]}});
  p.needsUpdate=m.needsUpdate=true;bounds(geometry);
 }};
}
