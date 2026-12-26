/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A movement of the visitor as a move of the Studio, next to the recorded ones. Changing its part or its end makes a new
// move with a new id, because many places keep what they have measured for a move under its id.
import {addRoutine,dropRoutine,routine} from '../actions.js';
import {clipOf,FPS} from './file.js';
const SONG=':song';let count=0;
/** `row` is the entry of the list: key, name, from, to, loop. `quick` is for the pictures while somebody chooses the part. */
export function moveOf(row,move,{quick=false}={}){
 const clip=clipOf(move,{...row,quick}),once=clip.frames/FPS;
 // A dance goes round and round and joins a song. The other kind is shown once, and rests in its last picture.
 const act={id:'my:'+row.key+':'+ ++count,own:row.key,label:row.name,once,clip,joints:move.joints,fingers:move.fingers,...(row.loop?{kind:'dance',seconds:once*Math.ceil(4/once)}:{kind:'once',single:true,seconds:Math.max(4,once)})};
 // Its twin for a song is made when the first song needs it.
 let twin;if(act.single&&!quick)act.again=()=>{
  // Back in .8 seconds, and in up to two when the body has to turn, as from lying on the floor to standing.
  if(!twin){const at=4*move.joints.indexOf('Hips')*(clip.frames+1),turned=2*Math.acos(Math.min(1,Math.abs([0,1,2,3].reduce((s,k)=>s+clip.turns[at+k]*clip.turns[at+4*clip.frames+k],0)))),way=clipOf(move,{...row,loop:true,back:Math.round(24+36*Math.min(1,Math.max(0,turned-.4)))}),once=way.frames/FPS;addRoutine(twin={...act,id:act.id+SONG,once,clip:way,kind:'dance',single:false,again:null,seconds:once*Math.ceil(4/once)})}
  return twin;
 };
 addRoutine(act);return act;
}
/** What somebody does during a song. A movement that plays once would stand still in its last picture until the song ends. So it comes
 *  again there, and in between it goes calmly back to its first picture. */
export const inSong=id=>routine(id)?.again?.().id??id;
export const forget=act=>{if(act){dropRoutine(act.id);dropRoutine(act.id+SONG)}};
