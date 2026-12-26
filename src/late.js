/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Cloth and soft parts come a little late, so they need to know how much time has passed since the last picture. A pose
// only says at which time of its move it is. This finds out: whether the move goes on, begins, repeats or was cut.
import {routine} from './actions.js';
import {Bone,MathUtils} from 'three';
// The longest step, the longest pause that still belongs to one movement, and the run-up of a new one, in seconds.
const STEP=.12,PAUSE=.5,RUN=.8,H=1/20,REST=20;
const quiet=move=>!move||move==='Still'||move==='TPose';
/** A joint of the cloth or of a soft part. While the body is being posed, many steps go through all of its joints, and none
 *  of them needs these, so they are left out there. Drawing the picture brings them to their place. */
export class LateBone extends Bone{updateWorldMatrix(parents,children){if(parents)super.updateWorldMatrix(parents,children)}}
/** About how many bytes one such joint adds to a saved file with so many clips and pictures. */
export const inFile=({clips,pictures})=>900+750*clips+16*pictures;
/** `show(...pose)` poses the person, `follow(dt)` moves on what comes late. Without a number it comes to rest. */
export function late(show,follow){
 let last,act,since=REST,busy=false,jumped=null;
 return {
  pose(values,t=0,c={}){
   if(busy)return show(values,t,c);
   const {move}=c;
   // Somebody poses this person in several steps, and tells the time at the end.
   if(c.told){show(values,t,c);return}
   const known=routine(move),length=known?.seconds??4,once=known?known.once:4;let dt=c.dt>0?c.dt:move===act?t-last:NaN;
   if(dt)jumped=null;
   // The end of a repeated move leads on to its beginning. A step back moves the legs too, only the other way.
   if(!(c.dt>0)&&dt<0&&dt+length<=PAUSE&&dt+length>=0)dt+=length;
   dt=Math.abs(dt);since++;
   if(quiet(move)){show(values,t,c);follow()}
   else if(dt<=PAUSE||since<REST&&move===act){show(values,t,c);follow(Math.min(dt,STEP));if(dt>STEP)jumped=[values,t,c]}
   else{
    // A new movement: what came before belongs to it. So it does not begin with cloth that hangs straight down.
    const repeats=!known||known.kind==='dance';let step;busy=true;since=0;
    try{for(let i=Math.round(RUN/H);i>0;i--){const s=t-i*H;if(s<0&&!repeats)continue;show(values,MathUtils.euclideanModulo(s,once),{...c,dt:0});follow(step);step=H}}finally{busy=false}
    show(values,t,c);follow(step);
   }
   last=t;act=move;
  },
  /** Many quick jumps, as with the time bar, get no run-up of their own. At the end of them this gives one to the picture
   *  that is shown. False when it needs none. */
  land(){if(!jumped)return false;const now=jumped;jumped=null;since=REST;act=null;this.pose(...now);return true},
  /** For a person who is posed in several steps: the time at the end of them. */
  at(t){const dt=Math.abs(t-last);follow(dt<=PAUSE?Math.min(dt,STEP):undefined);last=t;act=null}
 };
}
