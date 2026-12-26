/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The inside of the lips and cheeks. In the picture of the skin it is bright red, on one man a brown that looked like slate, and lamps without
// a shadow lit it from behind. Every grown-up gets one dark red instead, by how deep a place lies behind the lips, and light comes to it only
// through the lips. Painted into the picture and into the normals, so saved files have it too.
import {MathUtils} from 'three';
import {everyPoint} from './skin-map.js';
const {smoothstep:ramp}=MathUtils,inMouth=(uv,i)=>uv[2*i]>.755&&uv[2*i]<.925&&uv[2*i+1]>.855;
const known=new WeakMap();
/** How deep each point of a head lies in the mouth, in metres behind the edge where the skin of the lips ends. Skin has -1. */
export function depths(position,uv){
 const n=position.length/3,out=new Float32Array(n).fill(-1),skin=new Set(),inside=[],edge=[],key=i=>[0,1,2].map(c=>Math.round(position[3*i+c]*1e4)).join();
 for(let i=0;i<n;i++)if(inMouth(uv,i))inside.push(i);else skin.add(key(i));for(const i of inside)if(skin.has(key(i)))edge.push(i);
 for(const i of inside){let d=edge.length?9:1;for(const j of edge)d=Math.min(d,(position[3*i]-position[3*j])**2+(position[3*i+1]-position[3*j+1])**2+(position[3*i+2]-position[3*j+2])**2);out[i]=Math.sqrt(d)}
 return out;
}
const plain=a=>Float32Array.from({length:2*a.count},(_,i)=>i%2?a.getY(i>>1):a.getX(i>>1));
/** The same for the geometry of a head, measured once: no slider moves the lining against the lips by much. */
export function depthsOf(g){let d=known.get(g);if(!d)known.set(g,d=depths(g.attributes.position.array,plain(g.attributes.uv)));return d}
/** The lining behind the lips, the cheek beside the teeth and the back of the mouth, as light and not as a screen counts it. The cheek is what one sees
 *  from the side between the last tooth and the corner of a smile: nearly black, it read as a missing tooth. */
const NEAR=[.07,.012,.011],CHEEK=[.16,.03,.027],DEEP=[.03,.005,.005];
export const red=d=>{const side=ramp(d,.004,.011),far=ramp(d,.034,.064);return NEAR.map((v,c)=>v+side*(CHEEK[c]-v)+far*(DEEP[c]-CHEEK[c]))};
const toLight=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,toScreen=v=>255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055);
const STEP=2e-4;let table;
/** Paints it. `data` holds the part {x,y,w,h} of a picture `W` points wide; the edge of the lips keeps half of its own color. */
export function paintLining(data,{x,y,w,h},W,{index,uv},deep){
 table??={light:Float32Array.from({length:256},(_,v)=>toLight(v)),red:Array.from({length:400},(_,k)=>red(k*STEP)),screen:Array.from({length:400},(_,k)=>red(k*STEP).map(toScreen))};
 const inside=[];for(let t=0;t<index.length;t+=3)if(deep[index[t]]>=0&&deep[index[t+1]]>=0&&deep[index[t+2]]>=0)inside.push(index[t],index[t+1],index[t+2]);
 everyPoint({index:inside,uv:uv.map((v,i)=>i%2?(v*W-y)/h:(v*W-x)/w)},w,h,2,(at,_x,_y,i,j,k,a,b,c)=>{
  const d=a*deep[i]+b*deep[j]+c*deep[k],on=ramp(d,-.002,.002),n=Math.min(399,Math.round(d/STEP)),p=4*at;
  for(let e=0;e<3;e++)data[p+e]=on===1?table.screen[n][e]:toScreen(table.light[data[p+e]]*(1-on)+table.red[n][e]*on);
 });
 return data;
}
/** The same in the picture of a head, which belongs to this character alone, before it is drawn first. */
export function redLining(head,map){
 if(!map?.image||map.flipY||typeof document==='undefined')return;
 let canvas=map.image;const {width:W,height:H}=canvas,own=canvas.getContext;if(!own){canvas=document.createElement('canvas');canvas.width=W;canvas.height=H}
 const pen=canvas.getContext('2d',{willReadFrequently:true});if(!pen)return;if(!own)pen.drawImage(map.image,0,0);
 const x=Math.floor(.75*W),y=Math.floor(.85*H),part={x,y,w:Math.min(W-x,Math.ceil(.18*W)),h:H-y},all=pen.getImageData(x,y,part.w,part.h);if(!all?.data)return;
 paintLining(all.data,part,W,{index:head.geometry.index.array,uv:plain(head.geometry.attributes.uv)},depthsOf(head.geometry));pen.putImageData(all,x,y);
 if(!own){map.image.close?.();map.image=canvas}map.needsUpdate=true;
}
/** Light comes into a mouth only through the lips. So the deeper a point lies, the more it is turned to them, as the teeth are. Changes `normal`. */
export function turnedOut(normal,deep,way=[0,-.35,.94]){
 deep.forEach((d,i)=>{if(d<=0)return;const k=ramp(d,0,.004),n=[0,1,2].map(c=>normal[3*i+c]*(1-k)+way[c]*k),l=Math.hypot(...n)||1;for(let c=0;c<3;c++)normal[3*i+c]=n[c]/l});return normal;
}
/** And no movement turns them away again. `turns` says how the direction of each point changes. */
export function keptOut(turns,deep){deep.forEach((d,i)=>{if(d<=0)return;const k=1-ramp(d,0,.004);for(let c=0;c<3;c++)turns[3*i+c]*=k});return turns}
