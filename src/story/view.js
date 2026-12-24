/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The camera in the hand of the viewer: drag to turn, pinch or scroll to zoom. It stays in the room and never looks up
// from below.
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
// The front wall can be seen from inside only, so a camera for a narrow picture may stand behind it.
export const ROOM={x:[-3.05,3.05],y:[.15,3],z:[-1.9,8]};
const held={x:[-1.6,1.6],y:[.6,2],z:[-1.2,1.4]},clamp=(v,[a,b])=>Math.min(b,Math.max(a,v));
/** Brings a camera that is outside the room back along its line to the point that it looks at. */
export function inside(at,to){
 let k=1;
 for(const a of ['x','y','z']){
  const d=at[a]-to[a],[low,high]=ROOM[a];
  if(at[a]>high)k=Math.min(k,(high-to[a])/d);else if(at[a]<low)k=Math.min(k,(low-to[a])/d);
 }
 if(k<1)for(const a of ['x','y','z'])at[a]=to[a]+(at[a]-to[a])*k;
 return at;
}
export function freeView(cam,canvas,taken,moved){
 const orbit=new OrbitControls(cam,canvas);let busy=false;
 Object.assign(orbit,{enableDamping:false,minDistance:.7,maxDistance:8,maxPolarAngle:1.5,minPolarAngle:.25,rotateSpeed:.6,zoomSpeed:.8});
 const change=()=>{if(!busy)moved()};
 orbit.addEventListener('start',taken);orbit.addEventListener('change',change);
 const place=()=>{busy=true;for(const a of ['x','y','z'])orbit.target[a]=clamp(orbit.target[a],held[a]);inside(cam.position,orbit.target);orbit.update();busy=false};
 canvas.tabIndex=0;
 canvas.addEventListener('keydown',e=>{
  const turn={ArrowLeft:-.15,ArrowRight:.15}[e.key],zoom={'+':.88,'=':.88,'-':1.14}[e.key];if(!turn&&!zoom)return;
  e.preventDefault();taken();const v=cam.position.clone().sub(orbit.target);
  if(turn)v.applyAxisAngle(cam.up,turn);else v.setLength(clamp(v.length()*zoom,[.7,8]));
  cam.position.copy(orbit.target).add(v);moved();
 });
 return {place,/** Turning begins from where the film camera is now. */from(to){orbit.target.copy(to)}};
}
