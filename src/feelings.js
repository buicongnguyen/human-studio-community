/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The feelings behind the buttons of the Studio, for the natural face of grown-ups. The mixtures start from the whole expressions
// of GNM Head v4 (Google LLC 2026, Apache License 2.0), found in our own channels, and are made larger where the scans are shy. GNM has no
// whole anger and no whole sorrow, and people read its shy disgust as a half open smile: these three are put together from its single movements.
// live-face.js adds what belongs to a smile. A feeling stays whatever the time bar, a song or a dance does: it is a setting of
// `actor.pose`, `feeling:{name,size,at}`.
import * as T from 'three';
import {routine} from './actions.js';
import {isEmbrace} from './embrace.js';

const {smoothstep:ramp}=T.MathUtils,both=(n,l,r=l)=>({[n+'Left']:l,[n+'Right']:r}),LEAST=.5,MOST=1.3;
/** Each feeling at full size. The left and right side differ a little, as in people. A wink is a movement of its own. */
export const FEELINGS={
 calm:{},
 smile:both('mouthSmile',.78),
 laugh:{...both('mouthSmile',.8,.78),jawOpen:.25},
 surprise:{browInnerUp:.28,...both('browOuterUp',.54,.38),...both('eyeWide',.3,.27),jawOpen:.35,mouthFunnel:.28,...both('mouthStretch',.3,.26)},
 // The corners of the mouth say it, not the chin: a raised chin made the face two millimetres shorter.
 sad:{browInnerUp:.9,...both('browDown',.2),...both('mouthFrown',.76,.72),...both('eyeSquint',.2)},
 // Brows down and together, their outer ends up, over open eyes with a firm lower lid, and firm lips. With flat brows it was only a stern face,
 // with narrowed eyes a tired one. The two folds between the brows are light and shade, see mouth-light.js.
 anger:{...both('browDown',1,.96),...both('browOuterUp',.5,.45),...both('eyeWide',.65),...both('eyeSquint',.45),...both('noseSneer',.6,.64),mouthPress:.55,mouthTight:.6,...both('mouthFrown',.35)},
 // Nose and upper lip up, the corners not.
 disgust:{...both('noseSneer',.9,.96),mouthUpperUp:.6,...both('browDown',.5,.55),...both('eyeSquint',.35),mouthShrugLower:.26,...both('mouthFrown',.3)},
 wink:{eyeBlinkLeft:1,faceWinkLeft:1}
};
/** The buttons: a name for files, a word for people. */
export const buttons=[['calm','Calm'],['smile','Smile'],['laugh','Laugh'],['surprise','Surprise'],['sad','Sad'],['anger','Angry'],['disgust','Disgust'],['wink','Wink']];
/** What a file or a button says, or null. `size` makes the whole feeling smaller or larger, `at` is the second of a wink. */
export function readFeeling(data){
 if(!data||typeof data!=='object'||!buttons.some(([n])=>n===data.name))return null;
 const number=(v,or,a,b)=>Number.isFinite(v)?Math.round(100*Math.min(b,Math.max(a,v)))/100:or;return {name:data.name,size:number(data.size,1,LEAST,MOST),at:number(data.at,0,0,3600)};
}
/** These may go beyond a full movement, as far as people do, or 130 % of a feeling would look like 100 %. */
const BEYOND=/^(brow|noseSneer|mouthUpperUp|mouthFrown)/;
/** Adds a feeling to the weights of a face, from 0 to 1.3: the whole of it gets larger. `talk` from 0 to 1: how much the mouth speaks.
 *  Then the feeling leaves the jaw and the lips to it and shows in the rest of the face. Corners drawn down shorten the chin for m, b and p, so
 *  most of that goes first. Two that move the same part do not add up. */
export function feel(out,parts,size,talk=0){
 const k=Math.min(MOST,Math.max(0,size||0));if(k)for(const [n,v] of Object.entries(parts))out[n]=Math.max(out[n]??0,Math.min(BEYOND.test(n)?1.3:1,v*k)*(/^(jaw|mouth(?!Smile|Frown|Dimple))/.test(n)?1-talk:/^mouthFrown/.test(n)?1-.8*Math.min(1,3*talk):/^(mouth|faceWink)/.test(n)?1-.5*talk:1));
 return out;
}
/** The surprise of a story lifts the brows and the lids twice as far as people do. Here it is the feeling of GNM. It can last for
 *  seconds, so the mouth opens only a little. */
export function astonished(w,wide,talk=0){
 for(const s of ['Left','Right']){w['eyeWide'+s]=0;w['browOuterUp'+s]=Math.max(0,w['browOuterUp'+s]-.3*wide)}
 feel(w,LASTING,wide,talk);
}
const LASTING=Object.fromEntries(Object.entries(FEELINGS.surprise).map(([n,v])=>[n,/^(jaw|mouth)/.test(n)?.35*v:v]));
/** How far a wink is at a time. It comes again every four seconds or so, and a movement that repeats still fits together. */
export function winking(t,at,length=4){
 const every=length/Math.max(1,Math.round(length/4)),d=((t-at)%every+every)%every;return 1-ramp(Math.min(d,every-d),.15,.32);
}
const LIDS=['eyeBlinkLeft','eyeBlinkRight'],OPEN=['jawOpen','mouthOpenLips'];
/** What the time bar moves by itself now: the lids and the mouth. A song or a story brings its own `face`, and the move "Sing" its own
 *  mouth, `made`. */
export const bar=(face,made)=>face?[]:made?LIDS:[...LIDS,...OPEN];
/** Puts the feeling into the weights of a face. `talk` from 0 to 1: how much the mouth speaks now. `told`: the smile that belongs to a
 *  sound. `free`: what bar() says. An open jaw and tired lids of the time bar stay in a smile and a laugh only: calm is calm. The eyes
 *  blink by themselves, see live-eyes.js. */
export function hold(w,{name,size,at},t,move,talk=0,told=0,free=[]){
 if(!FEELINGS[name]||isEmbrace(String(move).replace('~2','')))return;// Two people who are close have a face of their own.
 if(name!=='smile'&&name!=='laugh')for(const n of free)w[n]=0;
 if(name==='wink'){const shut=winking(t,at||0,routine(move)?.seconds??4);feel(w,FEELINGS.wink,size*shut,talk);w.eyeBlinkLeft=Math.max(w.eyeBlinkLeft||0,shut);return}
 // The smile and the brows of the time bar would work against the others.
 if(name!=='laugh'&&name!=='smile'){const less=name==='calm'?0:1-Math.min(1,size);for(const n in w)if(/^mouthSmile/.test(n))w[n]=Math.min(w[n],told)+less*Math.max(0,w[n]-told);else if(/^(brow|eyeSquint|eyeWide|mouthFrown|mouthDimple)/.test(n))w[n]*=less}
 feel(w,FEELINGS[name],size,talk);
}
