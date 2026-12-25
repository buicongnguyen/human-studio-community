/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Natural movement for the grown-ups of the Studio: feet that stand flat, ankles inside the shoes, calm shoulders, arms
// that turn without getting thin, better teeth, and a face from GNM. One switch for everything. When it is off, nothing of this runs.
// Each part is one function that takes a finished character and gives back what it wants to do, and when:
//   open()         before the body or the clothes are measured and made anew      fit(profile)   after that, and in each pose
//   undo()         before the next pose, the last part first                      pose(...)      after each pose
//   settle()       after something moved an arm of a finished pose                free()         when the character leaves
//   contact()      after the eyes have turned to the camera                       save(vrm)      before the character goes into a file
import {codes,lookup} from './catalog.js';
import {bodyOf} from './bodies.js';
import {faceData} from './gnm.js';
import {liveFace,room,trim} from './live-face.js';
import {fineMouth} from './fine-mouth.js';
import {ankles,ankleData} from './ankles.js';
import {soles} from './soles.js';
import {shoulders} from './shoulders.js';
import {twists} from './twists.js';

/** All parts, in the order in which they work on a pose. `human` parts do not fit the White Clay and Android bodies. A part
 *  with `load` needs a file: it comes when the character is on the screen already, and still takes its place in this order.
 *  `room` prepares the character for it before the first picture, and `trim` takes away what a saved file does not need of that.
 *  `values`: it looks at what a pose is given, the others only at the joints. */
export const parts=[
 {name:'face',make:liveFace,load:faceData,room,trim,values:true},
 {name:'mouth',make:fineMouth},
 {name:'ankles',make:ankles,load:ankleData,human:true},
 {name:'soles',make:soles},
 {name:'shoulders',make:shoulders,human:true},
 {name:'twists',make:twists,human:true}
];

const KEY='natural';let own;
/** The switch. It belongs to this device, not to a saved project, and it is on until somebody turns it off. */
export const isNatural=()=>{if(own!=null)return own;try{return localStorage.getItem(KEY)!=='off'}catch{return true}};
export function setNatural(on){own=null;try{localStorage.setItem(KEY,on?'on':'off')}catch{}if(isNatural()!==on)own=on}
/** Another page of the Studio has changed it. */
export const onNatural=act=>addEventListener('storage',e=>{if(e.key===KEY||e.key===null){own=null;act(isNatural())}});

/** Only the grown-ups of the catalog. Children, imported models and anything unknown stay as they are. */
export function grownUp(src){const kit=typeof src==='string'?lookup(src):null;return kit&&(codes.includes(kit.id)||codes.includes(kit.motion))?kit:null}

/** Gives a dressed character its natural parts as `actor.natural`. The last step of building it. */
export function naturalize(actor,src,style={},{on=isNatural(),list=parts}={}){
 const kit=grownUp(src);
 // Face Fit measures the plain head, so it must stay plain.
 if(!on||!kit||style.raw||actor.natural)return actor;
 const human=bodyOf(src,style)==='human',mine=list.filter(p=>human||!p.human),used=new Map(),{fit,applyStyle,pose,settle,contact,dispose}=actor;
 const each=(hook,...all)=>{for(const {name} of mine)used.get(name)?.[hook]?.(...all)};
 const undo=()=>{for(const {name} of [...mine].reverse())used.get(name)?.undo?.()};
 let shape={},last=null,gone=false,first=false,wait=mine.filter(p=>p.load),busy=null;
 const add=(name,hooks)=>{used.set(name,hooks||{});hooks?.fit?.(shape)};
 // One part that fails leaves the others and the character alone.
 const make=(part,data)=>{try{add(part.name,part.make(actor,{kit,src,style,data,shape}))}catch(err){console.error(part.name,err)}};
 // Each pose asks for a fit, and most of them change nothing.
 actor.fit=profile=>{const key=JSON.stringify([profile,actor.portrait]);if(key!==last)each('open');fit?.(profile);last=key;shape=profile||{};each('fit',shape)};
 actor.applyStyle=look=>{each('open');applyStyle(look);last=null;each('fit',shape)};
 actor.pose=(...all)=>{undo();pose(...all);for(const p of mine)if(!first||p.values)used.get(p.name)?.pose?.(...all)};
 // The first one brings the helper joints to the arm. The shoulders and the turns come after it.
 actor.settle=()=>{settle?.();each('settle')};
 actor.contact=camera=>{contact?.(camera);each('contact')};
 actor.dispose=()=>{gone=true;each('free');used.clear();dispose()};
 actor.natural={
  has:name=>used.has(name),part:name=>used.get(name),add,undo,save:vrm=>each('save',vrm),
  /** For a file, when all parts are there. */
  trim(){for(const p of mine)p.trim?.(actor)},
  /** A pose from somewhere else: `act` moves the joints, the parts do the rest. `before` is a pose that `act` starts from. What
   *  the parts would do to its joints is not needed, so they work only once. */
  around(act,before){if(before){first=true;try{before()}finally{first=false}}undo();act();each('pose')},
  /** The parts that need a file. Gives true when the picture has to be drawn again. Without a connection the
   *  character stays as it is, and the next call tries again. `names`: only these, if somebody does not need all. */
  complete:names=>busy??=(async()=>{
   let some=false;
   await Promise.all(wait.filter(p=>!names||names.includes(p.name)).map(async part=>{
    try{const data=await part.load(kit,actor,style);
     // A moment for the picture and for fingers between two large steps.
     await new Promise(next=>setTimeout(next));if(gone)return;wait=wait.filter(p=>p!==part);make(part,data);some=true}catch(err){console.error(part.name,err)}
   }));
   busy=null;return some;
  })(),
  /** For two people who touch each other: see meet() in duet.js. */
  again:()=>used.get('shoulders')?.again?.()
 };
 // They measure somebody in the ordinary form, with borrowed clothes already in place.
 fit?.({});for(const part of mine){part.room?.(actor);if(!part.load)make(part)}
 return actor;
}
