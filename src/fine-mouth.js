/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Teeth that look like teeth. As the characters come, the back ones are almost black but keep their shine, which looks like
// metal, the upper row stays behind the lip in a laugh, and the lower row stands up in the corners of an open mouth. Here
// the shade is softer and the shine is wet, the upper front teeth come a little lower, the lower row stays level and sinks
// behind the lip, the tongue goes down with the jaw, and a laugh with an open mouth lifts the upper lip.
import * as T from 'three';
import {releaseImage} from './finish.js';
import {mouthLight} from './mouth-light.js';

const {smoothstep:ramp,clamp}=T.MathUtils;
/** The front of the teeth, half the width of the row and how far the jaw takes them. */
export const depths=(position,jaw)=>{let front=-Infinity,wide=0,far=0;for(let i=0;i<position.length;i+=3){front=Math.max(front,position[i+2]);wide=Math.max(wide,Math.abs(position[i]));far=Math.max(far,Math.abs(jaw[i+1]))}return {front,wide,far}};
/** How far each point of the teeth comes down, in metres: the upper row, which does not go with the jaw, most at the front.
 *  The lower row climbs to the back by a centimetre. It gets level with the lips. */
export function lower(position,jaw,most=.0024,under=.003){
 const n=position.length/3,out=new Float32Array(n),{front,wide,far}=depths(position,jaw);
 for(let i=0;i<n;i++){const upper=Math.hypot(jaw[3*i],jaw[3*i+1],jaw[3*i+2])<.02*far,back=(front-position[3*i+2])/wide;out[i]=upper?most*(1-ramp(back,.2,.8)):under*(1+.95*ramp(back,.04,.42))}
 return out;
}
/** The lower side teeth stand in the shadow of the cheek and the lip. 1 for the upper row and the lower front teeth. With a smaller
 *  `to` it begins beside the four front teeth, or one white tooth shows alone in the far corner of an open mouth. */
export function shadow(position,jaw,most=.78,to=.42){
 const n=position.length/3,out=new Float32Array(n),{front,wide,far}=depths(position,jaw);
 for(let i=0;i<n;i++)out[i]=1-most*ramp(Math.abs(jaw[3*i+1])/far,.02,.2)*ramp((front-position[3*i+2])/wide,.08,to);
 return out;
}
/** Less light at the back of the mouth: one number for each point, `front` at the lips and `back` in the throat. */
export function shade(position,front,back,from,to){
 const n=position.length/3,out=new Float32Array(n);let near=-Infinity,far=Infinity;
 for(let i=0;i<n;i++){near=Math.max(near,position[3*i+2]);far=Math.min(far,position[3*i+2])}
 for(let i=0;i<n;i++)out[i]=front+(back-front)*ramp((near-position[3*i+2])/(near-far),from,to);
 return out;
}
/** The way of the teeth while the jaw opens. The lower row turned up at the back; now all of it goes down with the jaw. */
export function level(jaw,size=1){
 const out=Float32Array.from(jaw);let far=0;for(let i=1;i<jaw.length;i+=3)far=Math.max(far,Math.abs(jaw[i]));
 for(let i=0;i<jaw.length;i+=3){const d=Math.abs(jaw[i+1])/far;if(d>.1)out[i+1]+=Math.sign(jaw[i+1])*far*(d**.4-d)*ramp(d,.1,.35);for(let c=0;c<3;c++)out[i+c]*=size}
 return out;
}
/** The way of the tongue while the jaw opens. It used to stay up; now it lies down on the lower teeth, its root half as far. */
export function lying(position,size=1){
 const out=new Float32Array(position.length);let near=-Infinity,far=Infinity;for(let i=2;i<position.length;i+=3){near=Math.max(near,position[i]);far=Math.min(far,position[i])}
 for(let i=0;i<position.length;i+=3){const s=(position[i+2]-far)/(near-far);out[i+1]=-size*(.009+.011*ramp(s,0,.5));out[i+2]=-.005*size*s}
 return out;
}
/** How much more the upper lip lifts: a little in every open mouth, more in a laugh. A closed smile and round lips stay as they are.
 *  The natural face lifts it itself in a smile, so it needs less `more`. */
export const lift=(smile,open,round=0,more=.14)=>(.12+more*clamp(smile,0,1))*ramp(open,.04,.32)*(1-clamp(round,0,1));
/** The picture of the teeth is gray. Only its white parts get lighter and a little warm, the gums stay. */
const LIGHT=[250,244,230].map(most=>Float32Array.from({length:256},(_,v)=>most*Math.sqrt(v/255)-v));
export function whiten(data){
 for(let i=0;i<data.length;i+=4){
  const r=data[i],g=data[i+1],b=data[i+2];if(r<8)continue;
  const red=(r-(g+b)/2)/(r+1);if(red>=.3)continue;
  const white=red<=.12?1:1-ramp(red,.12,.3);
  data[i]+=white*LIGHT[0][r];data[i+1]+=white*LIGHT[1][g];data[i+2]+=white*LIGHT[2][b];
 }
 return data;
}
/** How dark the lining of the cheeks is, for each point of the head: 0 at the lips and outside, 1 deep inside. It has its own
 *  place in the picture of the skin, where it is painted bright red. */
export function depth(position,uv){
 const out=new Float32Array(position.length/3),inside=[];let front=-Infinity;
 for(let i=0;i<out.length;i++)if(uv[2*i]>.755&&uv[2*i]<.925&&uv[2*i+1]>.855){inside.push(i);front=Math.max(front,position[3*i+2])}
 for(const i of inside)out[i]=ramp(front-position[3*i+2],.003,.012);
 return out;
}
// Light hardly gets there. The picture belongs to this character alone, so it is darkened in place, before it is drawn first.
function darken(head,map){
 if(!map?.image||map.flipY||typeof document==='undefined')return;
 let canvas=map.image;
 if(!canvas.getContext){const old=canvas;canvas=document.createElement('canvas');canvas.width=old.width;canvas.height=old.height;canvas.getContext('2d',{willReadFrequently:true})?.drawImage(old,0,0);map.image=canvas;releaseImage(old)}
 const {position,uv}=head.geometry.attributes,index=head.geometry.index.array,at=new Float32Array(2*uv.count);for(let i=0;i<uv.count;i++){at[2*i]=uv.getX(i);at[2*i+1]=uv.getY(i)}
 const deep=depth(position.array,at),{width:w,height:h}=canvas,x0=Math.floor(.75*w),y0=Math.floor(.85*h),shade=document.createElement('canvas');shade.width=w-x0;shade.height=h-y0;
 const pen=shade.getContext('2d'),skin=canvas.getContext('2d');if(!pen||!skin)return;
 pen.fillStyle='#fff';pen.fillRect(0,0,w,h);pen.lineWidth=w/512;pen.lineJoin='round';
 for(let t=0;t<index.length;t+=3){
  const on=[index[t],index[t+1],index[t+2]],d=(deep[on[0]]+deep[on[1]]+deep[on[2]])/3;if(d<.02)continue;
  const v=Math.round(255*(1-.8*d)),red=Math.round(v*(1-.4*d));pen.fillStyle=pen.strokeStyle=`rgb(${v},${red},${red})`;pen.beginPath();for(const i of on)pen.lineTo(at[2*i]*w-x0,at[2*i+1]*h-y0);pen.closePath();pen.fill();pen.stroke();
 }
 skin.save();skin.globalCompositeOperation='multiply';skin.drawImage(shade,x0,y0);skin.restore();shade.width=shade.height=1;map.needsUpdate=true;
}
function lighter(map){
 if(!map?.image||typeof document==='undefined')return map;
 const {width:w,height:h}=map.image,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const pen=canvas.getContext('2d',{willReadFrequently:true});pen.drawImage(map.image,0,0);const all=pen.getImageData(0,0,w,h);if(!all?.data)return map;whiten(all.data);pen.putImageData(all,0,0);
 const out=map.clone();out.source=new T.TextureSource(canvas);out.needsUpdate=true;return out;
}
/** Before the look is painted, and before a picture is drawn. */
export function fineMouth(actor){
 const {model}=actor,teeth=model.getObjectByName('mesh_teeth'),tongue=model.getObjectByName('mesh_tongue'),head=model.getObjectByName('mesh_head');
 const opening=mesh=>mesh?.geometry.morphAttributes.position?.[mesh.morphTargetDictionary?.jawOpen],jaw=opening(teeth);if(!jaw||!head?.morphTargetDictionary)return;
 const p=teeth.geometry.attributes.position,down=lower(p.array,jaw.array),dark=shadow(p.array,jaw.array),lie=opening(tongue),first=[jaw.array,lie?.array];
 jaw.array=level(jaw.array);if(lie)lie.array=lying(tongue.geometry.attributes.position.array,1.3);
 for(const [mesh,values,tint] of [[teeth,shade(p.array,.98,.4,.1,.7).map((v,i)=>v*dark[i]),[1,.975,.925]],tongue&&[tongue,shade(tongue.geometry.attributes.position.array,.42,.08,.03,.5),[1,.93,.93]]].filter(Boolean)){
  const c=new Float32Array(3*values.length);values.forEach((v,i)=>{for(let k=0;k<3;k++)c[3*i+k]=v*tint[k]});
  mesh.geometry.setAttribute('color',new T.BufferAttribute(c,3));
  const material=actor.materialOf(mesh);material.vertexColors=true;material.roughness=mesh===teeth?.5:.6;material.needsUpdate=true;
  if(mesh===teeth){const old=material.map;material.map=lighter(old);if(material.map!==old){old.dispose();releaseImage(old.image)}}
 }
 darken(head,actor.materialOf(head).map);mouthLight(actor.materialOf(head));
 let version=-1,more=0,gone=false;
 const at=n=>head.morphTargetInfluences[head.morphTargetDictionary[n]]||0,lips=model.children.filter(o=>o.morphTargetDictionary?.mouthUpperUp!=null).map(o=>[o.morphTargetInfluences,o.morphTargetDictionary.mouthUpperUp]);
 return {
  // Sliders and a fitted face place the teeth anew each time.
  fit(){if(gone||p.version===version)return;for(let i=0;i<down.length;i++)p.array[3*i+1]-=down[i];p.needsUpdate=true;version=p.version},
  undo(){if(more>0&&!gone)for(const l of lips)l[0][l[1]]=l[2];more=0},
  pose(){
   if(gone)return;more=lift((at('mouthSmileLeft')+at('mouthSmileRight'))/2,at('jawOpen'),at('mouthPucker')+at('mouthFunnel'));
   if(more>0)for(const l of lips){const [a,i]=l;l[2]=a[i];a[i]=Math.min(1,a[i]+more)}
  },
  /** The natural face has come and brings its own places for teeth and tongue: these are as in the file again. */
  leave(){if(gone)return;if(p.version===version)for(let i=0;i<down.length;i++)p.array[3*i+1]+=down[i];[jaw.array]=first;if(lie)lie.array=first[1];this.undo();gone=true}
 };
}
