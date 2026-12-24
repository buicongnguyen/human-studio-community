/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// More hairstyles. One file fits every character, because it is bound to the head of the base mesh (tools/hair).
import * as T from 'three';
import {unpack,supported,blend,bounds} from './body.js';
import {readFigure,readOutfit,fitPoints,shade,texture} from './garments.js';

const clean=new Set(['curls-long','curls-bob','curls-short','waves-long']);
/** Moves strands in front of the eyes up to the brows. The rest of a fringe follows less and less. */
export function clearEyes(p,eye,unit=1){
 for(let i=0;i<p.length;i+=3){
  const x=Math.abs(p[i]),y=p[i+1]-eye.y,front=T.MathUtils.smoothstep(p[i+2]-eye.z,-.03*unit,-.005*unit);
  const wide=1-T.MathUtils.smoothstep(x,.046*unit,.07*unit),k=front*wide;if(!k)continue;
  // Heights from 7 cm above the eyes to 8 cm below them are pressed together above the lids.
  const top=.075*unit,edge=.021*unit,low=-.09*unit;if(y>=top)continue;
  p[i+1]+=k*(edge+(top-edge)*T.MathUtils.clamp((y-low)/(top-low),0,1)-y);
 }
}
// The usual colour of the hair of this character: its picture, times its tint.
function usual({material,geometry}){
 const image=material.map?.image,color=material.color.clone(),uv=geometry.attributes.uv;if(!image?.data)return color;
 const {width:w,height:h,data}=image,c=new T.Color(),sum=[0,0,0];let n=0;
 for(let i=0;i<uv.count;i+=3){
  const at=4*(Math.min(h-1,Math.floor((uv.getY(i)%1+1)%1*h))*w+Math.min(w-1,Math.floor((uv.getX(i)%1+1)%1*w)));
  if(data[at+3]<128)continue;c.setRGB(data[at]/255,data[at+1]/255,data[at+2]/255,T.SRGBColorSpace);sum[0]+=c.r;sum[1]+=c.g;sum[2]+=c.b;n++;
 }
 if(!n)return color;
 // The new pictures have a middle light of .72.
 const own=.48;return color.setRGB(...['r','g','b'].map((k,i)=>Math.min(1,color[k]*sum[i]/n/own)));
}
export async function combed(actor,kit,id){
 const {model,sliders:controls}=actor,old=model.children.find(o=>o.name.startsWith('mesh_hair-')),eyes=model.getObjectByName('mesh_eyes');
 const [figure,file]=await Promise.all([unpack(kit.id+'.figure'),unpack('hair/'+id+'.hair')]);
 const {base,deltas,stride}=readFigure(figure,kit.id,controls),{parts:[part],images:[image]}=readOutfit(file,id,new Set(['hair']));
 const map=await texture(image.map,kit.suffix?512:1024,true),{skeleton,bindMatrix,material}=old,color=usual(old);
 const g=new T.BufferGeometry(),{owner,index,uv}=part,n=owner.length,spread=(a,k)=>{const out=new a.constructor(k*n);for(let i=0;i<n;i++)for(let d=0;d<k;d++)out[k*i+d]=a[k*owner[i]+d];return out};
 g.setIndex(new T.BufferAttribute(index,1));for(const k of ['position','normal'])g.setAttribute(k,new T.BufferAttribute(new Float32Array(3*n),3));
 g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(spread(part.bone,4)),4));g.setAttribute('skinWeight',new T.BufferAttribute(spread(part.weight,4),4,true));
 // The colour settings know this material already.
 material.map=map;material.normalMap=null;material.color.copy(color);material.side=T.DoubleSide;material.alphaTest=.42;material.needsUpdate=true;actor.recolor(material);
 const mesh=new T.SkinnedMesh(g,material);mesh.name='mesh_hair-'+id;mesh.frustumCulled=false;mesh.bind(skeleton,bindMatrix);
 actor.replaceSurface(old,mesh);old.removeFromParent();model.add(mesh);
 const {fit,dispose}=actor,now=new Float32Array(stride),points=new Float32Array(part.on.length),sums=new Float32Array(part.on.length);let last;
 actor.fit=profile=>{
  fit(profile);
  const stamp=JSON.stringify([profile,actor.portrait]);if(stamp===last)return;last=stamp;
  const set=supported(profile),active=[],scale=1+(set.height||0)*.00075;
  controls.forEach((k,i)=>{const w=set[k];if(w)active.push([(2*i+Number(w>0))*stride,Math.abs(w)/1e6])});
  blend(now,base,deltas,0,active,scale);fitPoints(part,now,points);
  if(!clean.has(id))clearEyes(points,eyes.geometry.boundingBox.getCenter(new T.Vector3()).setZ(eyes.geometry.boundingBox.max.z),scale);
  const {position,normal}=g.attributes;
  owner.forEach((v,i)=>{for(let k=0;k<3;k++)position.array[3*i+k]=points[3*v+k]});
  shade(points,owner,index,normal.array,sums);
  // Thin locks are lit like the round head of hair that they are part of.
  const c=g.boundingBox?.getCenter(new T.Vector3())??new T.Vector3(),mid=eyes.geometry.boundingBox.getCenter(c);mid.y+=.03;mid.z-=.09;
  for(let i=0;i<3*n;i+=3){
   const a=normal.array,p=position.array,x=p[i]-mid.x,y=Math.max(-.02,p[i+1]-mid.y),z=p[i+2]-mid.z,l=Math.hypot(x,y,z)||1,s=a[i]*x+a[i+1]*y+a[i+2]*z<0?-.45:.45;
   const v=[a[i]*s+.8*x/l,a[i+1]*s+.8*y/l,a[i+2]*s+.8*z/l],m=Math.hypot(...v)||1;for(let k=0;k<3;k++)a[i+k]=v[k]/m;
  }
  position.needsUpdate=normal.needsUpdate=true;bounds(g);
 };
 actor.fit({});
 actor.dispose=()=>{map.dispose();g.dispose();dispose()};
 return actor;
}
