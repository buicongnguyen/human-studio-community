/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Reads web/gnm.face, the movements of the natural face. They come from GNM Head v4 (Copyright 2026 Google LLC, Apache License 2.0,
// https://github.com/google/GNM), changed: tools/face carried them over to the heads of the Studio and mixed them. The licence is
// in web/GNM-LICENSE.txt. The file is loaded once, for the first grown-up that is on the screen.
import {unpack} from './body.js';
import {teethData} from './gnm-teeth.js';

/** For saved files. */
export const CREDIT='Movements of the face: from GNM Head v4, Copyright 2026 Google LLC, Apache License 2.0 (https://github.com/google/GNM), changed for Human Studio Community';
let once=null;
const movements=()=>once??=unpack('gnm.face').then(readFace).catch(err=>{once=null;throw err});
/** So long a face waits for its teeth, in milliseconds. */
const PATIENCE=1500;
/** `kit` is the entry of a character. A full one also gets the teeth of GNM, in a file of their own. Without that file, or when it comes much later
 *  than the face, this person keeps its teeth. */
export async function faceData(kit){
 const row=kit?.suffix===''?teethData().catch(err=>{console.error('teeth',err);return null}):null,face=await movements(),teeth=row&&await Promise.race([row,new Promise(f=>setTimeout(f,PATIENCE,null))]);
 return teeth?{...face,teeth}:face;
}
/** The form of the file is described in tools/face/mix.py. */
export function readFace(bytes){
 const line=bytes.indexOf(10),{step,points,light,shapes}=JSON.parse(new TextDecoder().decode(bytes.subarray(0,line))),n=(bytes.length-line-1)/2,low=bytes.subarray(line+1,line+1+n),high=bytes.subarray(line+1+n);
 let next=0;
 const row=out=>{let v=0;for(let i=0;i<out.length;i++,next++){const z=low[next]|high[next]<<8;out[i]=v+=z&1?-(z+1>>1):z>>1}return out};
 const small=row(new Uint16Array(light)),all=new Map(shapes.map(([name,k])=>[name,{at:row(new Uint16Array(k)),way:[0,1,2].map(()=>row(new Int16Array(k)))}]));
 return {names:[...all.keys()],points,light,
  /** How far each point of a head goes in one full movement, in metres. The light heads of phones have some of the points of a full one. */
  shape(name,count=points,size=1){
   const {at,way}=all.get(name),full=new Float32Array(3*points);for(let c=0;c<3;c++)for(let i=0;i<at.length;i++)full[3*at[i]+c]=way[c][i]*step*size;
   if(count===points)return full;
   const out=new Float32Array(3*light);for(let i=0;i<light;i++)for(let c=0;c<3;c++)out[3*i+c]=full[3*small[i]+c];return out;
  },
  /** The same points of a full head, on a head with `count` points. Those that it does not have are left out. */
  spots:(list,count=points)=>count===points?list:list.map(i=>small.indexOf(i)).filter(i=>i>=0)
 };
}
