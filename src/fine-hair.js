/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fine hair: thousands of thin ribbons that grow over the hair mesh of a character and follow it into every shape. They grow
// beside the page, and until they are there the plain hair is seen. A part of the grown-ups, see natural.js.
import * as T from 'three';
import {unpack} from './body.js';
import {readFigure,readOutfit,fitPoints} from './garments.js';
import {tied} from './hair-mesh.js';
import {away} from './away.js';
import {fibres,strandMaterial} from './hair-light.js';
import {ramp} from './hair-flow.js';
import {studioMaterial} from './studio-light.js';
import {followLocks} from './secondary-motion.js';
import {learn} from './renderer.js';
import {forgetWith} from './leave.js';
import {untuck,forehead} from './scalp.js';
/** Triangles for one head of hair, and for the light files of phones, if somebody wants fine hair there. */
export const budget={full:140000,lite:70000};
/** Hairstyles that are not grown from their picture, but built: small curls all around, and a plait. */
const forms={afro01:'afro',braid01:'plait'};
/** Haircuts that keep the published look: the short crop on M02, the slicked back hair of M01, and
 *  the long hair in the files for phones, which has too few points to grow from. */
export const keeps=(cut,{id,suffix})=>cut==='short01'&&id==='m02'||cut==='short04'&&id==='m01'||cut==='long01'&&!!suffix;
export const picture=image=>{
 const {width,height}=image;if(image.data)return {data:image.data,width,height};
 const c=document.createElement('canvas');c.width=width;c.height=height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(image,0,0);const {data}=g.getImageData(0,0,width,height);c.width=c.height=1;return {data,width,height};
};
// The mean colour of the picture where the mesh shows it.
function middle({data,width:w,height:h},uv,index,areas){
 const c=new T.Color(),sum=[0,0,0];let n=0;
 for(let t=0;t<index.length;t+=3)for(const [a,b] of [[.33,.33],[.1,.45],[.45,.1],[.45,.45]]){
  const g=1-a-b,u=a*uv[2*index[t]]+b*uv[2*index[t+1]]+g*uv[2*index[t+2]],v=a*uv[2*index[t]+1]+b*uv[2*index[t+1]+1]+g*uv[2*index[t+2]+1],i=4*(Math.min(h-1,Math.floor((v-Math.floor(v))*h))*w+Math.min(w-1,Math.floor((u-Math.floor(u))*w)));
  if(data[i+3]<128)continue;const k=areas[t/3];c.setRGB(data[i]/255,data[i+1]/255,data[i+2]/255,T.SRGBColorSpace);sum[0]+=k*c.r;sum[1]+=k*c.g;sum[2]+=k*c.b;n+=k;
 }
 return n?sum.map(v=>v/n):[1,1,1];
}
const areasOf=(P,I)=>Float32Array.from({length:I.length/3},(_,t)=>{const [a,b,c]=[0,1,2].map(k=>3*I[3*t+k]),x=[0,1,2].map(k=>P[b+k]-P[a+k]),y=[0,1,2].map(k=>P[c+k]-P[a+k]);return Math.hypot(x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0])});
export const numbers=a=>a.normalized?Float32Array.from({length:a.count*a.itemSize},(_,i)=>a.getComponent(i/a.itemSize|0,i%a.itemSize)):a.array;
// Community moves the scalp in, so that it does not show through flat hair. Along the hairline and the parting the skin is
// seen again: there it comes back to its place. So does the whole forehead, or an eye shows through it.
function bareSkin(actor,p,lines,eye){
 const front=forehead(p,eye);untuck(actor,i=>{let d=9;for(const q of lines)d=Math.min(d,(q[0]-p[i])**2+(q[1]-p[i+1])**2+(q[2]-p[i+2])**2);return Math.max(1-ramp(Math.sqrt(d),.014,.03),front(i))});
}
// Between the roots the scalp takes a shade of the hair, soft at the edge. It is a colour on the points of the head, so saved files have it too.
const tinted=from=>{const material=studioMaterial(from.clone());material.vertexColors=true;return material};
function scalpTint(actor,kit,head,share,material){
 const g=head.geometry,n=g.attributes.position.count,had=g.attributes.color,size=had?.itemSize||3,color=new Float32Array(size*n).fill(1),skin=new T.Color();let last;
 if(had)for(let i=0;i<color.length;i++)color[i]=had.getComponent(i/size|0,i%size);
 const plain=color.slice(),now=new T.BufferAttribute(color,size),{dispose}=actor;g.setAttribute('color',now);
 // Head and body can share one material. The body has no such colours, so the head gets its own, with the same tint.
 const from=actor.materialOf(head);material.copy(from);material.vertexColors=true;head.material=material;actor.replaceSurface(head,head);
 actor.dispose=()=>{dispose();material.dispose()};
 return (hair,chosen)=>{
  material.color.copy(from.color);
  skin.set(chosen||kit.skin||0xe4bba1);const rate=[...'rgb'].map((k,i)=>Math.min(1,.85*hair[i]/skin[k])),key=rate.join();if(key===last)return;last=key;
  for(let i=0;i<n;i++)for(let k=0;k<3;k++)color[size*i+k]=plain[size*i+k]*rate[k]**(.92*share[i]);
  now.needsUpdate=true;
 };
}
// Growing takes a second or two. The last results stay in memory: a new shirt or colour builds the person again with the same hair.
// (A hat cuts triangles away and leaves the points, so they count too.)
const KEPT=3,kept=[];forgetWith(()=>{kept.length=0});
export const print=list=>{let h=7;for(const [a,step] of list){const w=a instanceof Uint8Array||a instanceof Uint8ClampedArray?a:new Uint32Array(a.buffer,a.byteOffset,a.length);for(let i=0;i<w.length;i+=step)h=Math.imul(h^w[i],16777619)}return h>>>0};
function grow(name,hair,head,options){
 const key=[name,options.triangles,...options.eye,print([[hair.position,1],[Uint32Array.from(hair.index),1],[hair.uv,1],[hair.picture.data,101],[head.position,1]])].join(),at=kept.findIndex(k=>k.key===key);
 const own=at<0?{key,grown:away(options.form?'growForm':'growStrands',hair,head,options).then(tied)}:kept.splice(at,1)[0];kept.unshift(own);kept.length=Math.min(KEPT,kept.length);
 own.grown.catch(()=>{const i=kept.indexOf(own);if(i>=0)kept.splice(i,1)});return own.grown;
}
// The hairline for a plait: the edge of the short cap on the same head.
async function capOn(sliders,kit){
 const [figure,file]=await Promise.all([unpack(kit.id+'.figure'),unpack('hair/afro01.hair')]),{base}=readFigure(figure,kit.id,sliders),{parts:[part]}=readOutfit(file,'afro01',new Set(['hair'])),p=fitPoints(part,base),position=new Float32Array(3*part.owner.length);
 part.owner.forEach((v,i)=>{for(let k=0;k<3;k++)position[3*i+k]=p[3*v+k]});return {position,index:part.index};
}
/** What the growing needs, taken while the character is new: in the ordinary form, and without a second colour in the picture. */
export function hairStart(actor,{kit}){
 const {model}=actor,old=model.children.find(o=>o.name.startsWith('mesh_hair-')),head=model.getObjectByName('mesh_head'),eyes=model.getObjectByName('mesh_eyes'),image=old?.material.map?.image;
 if(!old?.visible||!image||!head||!eyes||keeps(old.name.slice(10),kit))return null;
 const {attributes:a,index}=old.geometry,skin=head.geometry,scalp=skin.attributes.position.array.slice(),box=eyes.geometry.boundingBox,eye=box.getCenter(new T.Vector3());eye.z=box.max.z;
 const tucked=actor.tucked?.length===scalp.length;if(tucked)for(let i=0;i<scalp.length;i++)scalp[i]-=actor.tucked[i];
 return {name:old.name,image,eye,tucked,sliders:actor.sliders,hair:{position:a.position.array.slice(),index:index.array,uv:numbers(a.uv),skinIndex:a.skinIndex.array,skinWeight:numbers(a.skinWeight)},head:{position:scalp,normal:skin.attributes.normal.array.slice(),index:skin.index.array}};
}
export async function hairData(kit,actor,style,{name,image,eye,sliders,hair,head}){
 const form=forms[name.slice(10)];
 const grown=await grow(name,{...hair,picture:picture(image)},head,{triangles:kit.suffix?budget.lite:budget.full,eye:eye.toArray(),...form&&{form,guide:form==='plait'?await capOn(sliders,kit):null}});
 const geometry=new T.BufferGeometry(),n=grown.tone.length;
 for(const [k,size] of [['position',3],['normal',3],['tangent',4],['uv',2],['skinIndex',4],['skinWeight',4]])geometry.setAttribute(k,new T.BufferAttribute(k==='position'||k==='normal'||k==='tangent'?grown[k].slice():grown[k],size));
 geometry.setAttribute('color',new T.BufferAttribute(new Uint16Array(4*n),4,true));geometry.setIndex(new T.BufferAttribute(grown.index,1));
 const {map,light}=fibres(),material=strandMaterial(map),mesh=new T.SkinnedMesh(geometry,material);followLocks(actor,material);
 // The skin of the head is drawn in a new way too, see scalpTint.
 const now=actor.model.getObjectByName('mesh_head'),own=tinted(actor.materialOf(now)),skin=actor.likeSkin?.(own)??own,g=new T.BufferGeometry(),like=new T.SkinnedMesh(g,skin),had=now.geometry.attributes.color;
 Object.assign(g.attributes,now.geometry.attributes,{color:had||new T.BufferAttribute(new Float32Array(3),3)});g.morphAttributes=now.geometry.morphAttributes;
 for(const m of [mesh,like])m.receiveShadow=now.receiveShadow;
 await learn(actor,[mesh,like]);
 return {grown,mesh,light,skin,drop(){geometry.dispose();material.dispose();skin.dispose()}};
}
// What only the screen needs goes, and the shares of the joints take half the room.
const slim=g=>{g.deleteAttribute('tangent');const w=g.attributes.skinWeight;if(w.array instanceof Uint16Array)return;const out=new Uint16Array(w.array.length);
 for(let i=0;i<out.length;i+=4){let left=65535;for(let k=3;k>0;k--)left-=out[i+k]=Math.round(65535*w.array[i+k]);out[i]=left}g.setAttribute('skinWeight',new T.BufferAttribute(out,4,true))};
const hairBytes=g=>g.attributes.position.count*(12+12+8+8+8+8)+4*g.index.count;
/** What a plain mesh takes in a file: points, triangles, and the shapes of the face. A shape that is there more than once is an empty
 *  place, see room() in live-face.js. */
export const plainBytes=({attributes,index,morphAttributes:{position=[]}})=>[...Object.values(attributes),index,...position.filter(a=>position.indexOf(a)===position.lastIndexOf(a))].reduce((n,a)=>n+a.array.byteLength,0);
export function fineHair(actor,{kit,data:{grown,mesh,light,skin},begun:{eye,tucked,head:{position:scalp}}}){
 const {model}=actor,old=model.children.find(o=>o.name.startsWith('mesh_hair-')),head=model.getObjectByName('mesh_head'),{attributes:a,index}=old.geometry;
 if(tucked)bareSkin(actor,scalp,grown.bare,eye);
 const tint=scalpTint(actor,kit,head,grown.scalp,skin),{geometry,material}=mesh,n=grown.tone.length;
 mesh.name=old.name;mesh.frustumCulled=false;mesh.castShadow=old.castShadow;mesh.receiveShadow=old.receiveShadow;mesh.bind(old.skeleton,old.bindMatrix);
 // Where two people touch each other, the plain mesh is measured: it has the same shape with much less points.
 Object.defineProperty(mesh,'plain',{value:old});
 actor.removeSurface(old);old.removeFromParent();model.add(mesh);actor.addSurface(mesh);
 // A file has no use for the shine that is worked out along the strands, and needs less room for the joints.
 const {strip}=actor;actor.strip=()=>{strip?.();slim(geometry)};
 // The old mesh stays out of sight. The body goes on shaping it, and the new hair follows.
 const now=geometry.attributes;let stamp=null;
 // The colour is the tint of the old hair times the mean of its picture. Highlights and tips colour whole hairs.
 let last,shown,mean;const areas=areasOf(a.position.array,index.array),uv=numbers(a.uv);
 return {
  fit(){
   const p=old.geometry.attributes.position;if(p.version===stamp)return;stamp=p.version;
   grown.tie(p.array,now.position.array,now.normal.array,now.tangent.array);
   for(const k of ['position','normal','tangent'])now[k].needsUpdate=true;geometry.computeBoundingBox();geometry.computeBoundingSphere();
  },
  // The second colour goes on single hairs here, and not into the picture of the old mesh.
  look:({streak,...rest})=>rest,
  style(look){
   if(shown!==old.material.map){shown=old.material.map;mean=middle(picture(shown.image),uv,index.array,areas)}
   const streak=look.streak,base=old.material.color,one=[...'rgb'].map((k,i)=>mean[i]*base[k]/light),color=look.streakColor||'#e0b36a',key=[...one,streak,color].join();tint(one.map(v=>v*light),look.skin);if(key===last)return;last=key;
   const c=now.color.array,p=grown.position,second=new T.Color(streak?color:0),two=[...'rgb'].map(k=>.42*second[k]/light);let low=9,high=-9;for(let i=1;i<p.length;i+=3){low=Math.min(low,p[i]);high=Math.max(high,p[i])}
   const peak=Math.min(1,1.35*Math.max(...one,...streak?two:[0]));material.color.setRGB(peak,peak,peak);
   for(let i=0;i<n;i++){
    const own=grown.mark[i],f=!streak?0:streak==='tips'?1-ramp((p[3*i+1]-low)/(high-low)+.14*(own-.5)+.05*(grown.warm[i]-.5),.16,.5):.85*ramp(own+.5*(grown.warm[i]-.5),.66,.9);
    for(let k=0;k<3;k++)c[4*i+k]=65535*Math.min(1,grown.tone[i]*(1+(1-k)*.07*(grown.warm[i]-.5))*(one[k]+(two[k]-one[k])*f)/peak);
    c[4*i+3]=65535*Math.min(1,grown.tone[i]/1.3);
   }
   now.color.needsUpdate=true;
  },
  // The picture of the plain hair is not needed in the file any more.
  bytes:()=>hairBytes(geometry)-plainBytes(old.geometry)-(kit.suffix?1.5e5:7e5),
  // Nobody else knows the plain hair any more.
  free(){old.geometry.dispose();old.material.dispose()}
 };
}
