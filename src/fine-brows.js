/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fine brows and lashes in place of the drawn ones. They take the names of the old parts, so that every other module knows
// them, and only those face shapes that move them. A part of the grown-ups, see natural.js.
import * as T from 'three';
import {hairMaterial} from './studio-light.js';
import {living} from './brow-hairs.js';
import {away} from './away.js';
import {picture,numbers,plainBytes,print} from './fine-hair.js';
import {learn} from './renderer.js';
import {forgetWith} from './leave.js';
import {untuck,forehead} from './scalp.js';
const view=new T.Vector4(),spare=new T.Color();
/** From two metres a lash is a tenth of a point of the screen wide and would break into dots. So no hair is drawn thinner than
 *  a point, and what is too wide is made up for by letting the skin through. Files hold a plain solid material. */
function thinMaterial(name){
 const flat=name==='Fine brows',edge=flat?'-sign(hairway.w)':'dot(normalize(transformedNormal),hairSide)'; // A brow hair is a ribbon, a lash is round.
 const material=hairMaterial(new T.MeshStandardMaterial({name,vertexColors:true,side:T.DoubleSide,depthWrite:false,blending:T.CustomBlending,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor})),before=material.onBeforeCompile,high={value:0};
 material.onBeforeRender=renderer=>{high.value=renderer.getCurrentViewport(view).w};material.customProgramCacheKey=()=>name;
 material.onBeforeCompile=function(shader,renderer){
  before.call(this,shader,renderer);shader.uniforms.hairView=high;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 hairway;\nvarying float vThin;\nuniform float hairView;').replace('#include <project_vertex>',`#include <project_vertex>
  vThin=1.0;
  if(hairView>0.0){
   vec3 hairAlong=hairway.xyz;
   #ifdef USE_SKINNING
    hairAlong=(skinMatrix*vec4(hairAlong,0.0)).xyz;
   #endif
   float hairPoint=2.0*gl_Position.w/(projectionMatrix[1][1]*hairView),hairHalf=abs(hairway.w)*length(modelViewMatrix[1].xyz),hairLeast=.55*hairPoint;
   vec3 hairSide=cross((modelViewMatrix*vec4(hairAlong,0.0)).xyz,mvPosition.xyz);float hairSee=length(hairSide);
   if(hairHalf<hairLeast&&hairSee>0.0){
    vec4 hairMid=mvPosition;hairSide/=hairSee;
    mvPosition.xyz+=hairSide*${edge}*(hairLeast-hairHalf);
    vThin=hairHalf/hairLeast;gl_Position=projectionMatrix*mvPosition;
   }
  }`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float vThin;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal*=faceDirection;').replace('#include <opaque_fragment>','diffuseColor.a*=vThin;\n#include <opaque_fragment>');
 };
 return material;
}
// The colour of the hairs in a picture: its mean, where it is not clear. Linear light.
function pigment(image){
 const {data}=picture(image),c=new T.Color(),sum=[0,0,0];let n=0;
 for(let i=0;i<data.length;i+=16){const a=data[i+3]/255;if(a<.2)continue;c.setRGB(data[i]/255,data[i+1]/255,data[i+2]/255,T.SRGBColorSpace);sum[0]+=a*c.r;sum[1]+=a*c.g;sum[2]+=a*c.b;n+=a}
 return new T.Color(...(n?sum.map(v=>v/n):[1,1,1]));
}
// The picture mixes hairs with skin and shade. A single hair in the light is brighter than its mean.
// A picture painted from a photo has the color of the hairs already. Drawn lashes are black on everybody; real ones are a darker
// kind of the brow.
const lighter={brows:2.6,lashes:1.5};
const partsOf=({model})=>{const find=re=>model.children.find(o=>o.isMesh&&re.test(o.name));return {head:find(/^mesh_head$/),eyes:find(/^mesh_eyes$/),brows:find(/^mesh_brows-/),lashes:find(/^mesh_lashes-/)}};
/** What the growing needs: the face without sliders. A fitted face is already in the head itself. */
export function browStart(actor,{style,fit,applyStyle}){
 const {head,eyes,brows,lashes}=partsOf(actor);
 if(!head||!eyes||![brows,lashes].every(o=>o?.visible&&o.material.map?.image&&o.morphTargetDictionary))return null;
 // The style comes back when the character is dressed for good.
 if(style.portrait||style.face){const {portrait,face,...calm}=style;applyStyle(calm);fit?.({})}
 // They grow on the skin itself, not on a scalp that was moved in below the hair.
 const {attributes:a,index}=head.geometry,skin=a.position.array.slice(),tucked=actor.tucked?.length===skin.length,box=eyes.geometry.boundingBox,eye=box.getCenter(new T.Vector3());eye.z=box.max.z;if(tucked)for(let i=0;i<skin.length;i++)skin[i]-=actor.tucked[i];
 const slot=n=>head.geometry.morphAttributes.position[head.morphTargetDictionary[n]].array.slice(),b=brows.geometry;
 return {tucked,eye,image:brows.material.map.image,eyes:eyes.geometry.attributes.position.array.slice(),brow:{position:b.attributes.position.array.slice(),index:b.index.array,uv:numbers(b.attributes.uv)},
  head:{position:skin,normal:a.normal.array.slice(),index:index.array,skinIndex:a.skinIndex.array,skinWeight:numbers(a.skinWeight),blink:[slot('eyeBlinkLeft'),slot('eyeBlinkRight')]}};
}
// The same head grows the same hairs, also under another shirt. So the last results stay, as with the hair. Each person gets a copy:
// the hairs move with the face from then on.
const KEPT=3,kept=[];forgetWith(()=>{kept.length=0});
async function grow(head,eyes,brow,options){
 const key=[...Object.values(options),head.index.length,print([[head.position,1],[head.blink[0],1],[head.blink[1],1],[eyes,1],[brow.position,1],[brow.uv,1],[brow.picture.data,7]])].join(),at=kept.findIndex(k=>k.key===key);
 const own=at<0?{key,grown:away('growFace',head,eyes,brow,options)}:kept.splice(at,1)[0];kept.unshift(own);kept.length=Math.min(KEPT,kept.length);
 own.grown.catch(()=>{const i=kept.indexOf(own);if(i>=0)kept.splice(i,1)});return structuredClone(await own.grown);
}
export async function browData(kit,actor,style,{image,eyes,brow,head},face){
 const hairs=await grow(head,eyes,{...brow,picture:picture(image)},{level:kit.suffix?'lite':'full',male:kit.family==='male'});
 if(!hairs.lashes.index.length||!hairs.brows.index.length)throw Object.assign(Error('No place for brows or lashes'),{final:true});
 // The natural face brings movements of its own. The hairs take part in all that the old parts have.
 await face;
 const {head:skin,eyes:_,...olds}=partsOf(actor),shapes=skin.geometry.morphAttributes.position,slots=skin.morphTargetDictionary,grown=living(hairs);
 const parts=Object.entries(olds).map(([name,old])=>{
  const own=hairs[name],n=own.tone.length,geometry=new T.BufferGeometry(),color=new Uint16Array(4*n);
  for(let i=0;i<n;i++){const v=65535*Math.min(1,own.tone[i]/1.5);color[4*i]=color[4*i+1]=color[4*i+2]=v;color[4*i+3]=65535}
  for(const [k,size] of [['position',3],['normal',3],['hairway',4],['skinIndex',4],['skinWeight',4]])geometry.setAttribute(k,new T.BufferAttribute(own[k==='hairway'?'tangent':k],size));
  geometry.setAttribute('color',new T.BufferAttribute(color,4,true));geometry.setIndex(new T.BufferAttribute(own.index,1));
  // A shape that moves no hair by a twentieth of a millimetre is left out.
  const moves=[],spare=new Float32Array(3*n);
  for(const [shape,i] of Object.entries(old.morphTargetDictionary)){const from=shapes[slots[shape]]?.array;if(from&&grown.reaches(from)&&grown.move(name,null,from,spare).some(v=>Math.abs(v)>5e-5))moves.push({shape,i,from,attr:new T.BufferAttribute(spare.slice(),3)})}
  geometry.morphAttributes.position=moves.map(m=>Object.assign(m.attr,{name:m.shape}));geometry.morphTargetsRelative=true;
  const material=thinMaterial('Fine '+name),mesh=new T.SkinnedMesh(geometry,material);
  mesh.name=old.name;mesh.frustumCulled=false;mesh.renderOrder=1;mesh.castShadow=old.castShadow;mesh.receiveShadow=old.receiveShadow;mesh.bind(old.skeleton,old.bindMatrix);mesh.updateMorphTargets();
  mesh.morphTargetDictionary=Object.fromEntries(moves.map((m,k)=>[m.shape,k]));
  return {name,own,mesh,material,geometry,moves};
 });
 await learn(actor,parts.map(p=>p.mesh));
 return {grown,parts,drop(){for(const p of parts){p.geometry.dispose();p.material.dispose()}}};
}
export function fineBrows(actor,{data:{grown,parts},begun}){
 const {model}=actor,{head,eyes,...olds}=partsOf(actor),at=head.geometry.attributes;
 if(begun?.tucked)untuck(actor,forehead(begun.head.position,begun.eye));
 for(const p of parts)p.old=olds[p.name];
 for(const p of parts){actor.removeSurface(p.old);p.old.removeFromParent();model.add(p.mesh);actor.addSurface(p.mesh)}
 let stamp=null,rough=false;
 const go=()=>{for(const {old,mesh,moves} of parts)for(const [k,m] of moves.entries())mesh.morphTargetInfluences[k]=old.morphTargetInfluences[m.i]};
 // A saved file has no use for the way of the hairs.
 const {strip}=actor;actor.strip=()=>{strip?.();for(const {geometry} of parts)geometry.deleteAttribute('hairway')};
 return {
  bytes:()=>parts.reduce((n,{geometry:g,moves,old})=>n+g.attributes.position.count*(12+12+8+8+16+12*moves.length)+4*g.index.count-plainBytes(old.geometry),-3e5), // Without the two old pictures.
  fit(){
   const now=[at.position.version,eyes.geometry.attributes.position.version].join();if(now===stamp&&!(rough&&!actor.sliding))return;stamp=now;const rest=rough&&!actor.sliding;rough=!!actor.sliding;
   if(!grown.shape(at.position.array,eyes.geometry.attributes.position.array)&&!rest)return;
   for(const {name,geometry,moves} of parts){
    // While a slider moves, the hairs only go along. How a smile or a blink moves them is worked out when it rests.
    if(!rough){for(const m of moves)grown.move(name,at.position.array,m.from,m.attr.array);geometry.dispose()}// The graphics copy of the face shapes is only made again for a new geometry.
    geometry.attributes.position.needsUpdate=geometry.attributes.hairway.needsUpdate=geometry.attributes.normal.needsUpdate=true;
    geometry.computeBoundingBox();geometry.computeBoundingSphere();
   }
  },
  style(){for(const p of parts){const {map,color}=p.old.material;if(p.map!==map){p.map=map;p.mean=pigment(map.image);p.light=1.5*(map.name.startsWith('Portrait')?1:lighter[p.name])}p.material.color.copy(color).multiply(p.mean).multiplyScalar(p.light)}
   const [brow,lash]=['brows','lashes'].map(n=>parts.find(p=>p.name===n).material.color);lash.lerp(spare.copy(brow).multiplyScalar(.6),.5)},
  // The face is still set on the old parts. The new ones have fewer shapes, in another order. The lids follow the eyes, also after
  // the pose, and the lashes stand on them.
  pose:go,contact:go,follow:go,
  free(){for(const {old} of parts){old.geometry.dispose();old.material.dispose()}}
 };
}
