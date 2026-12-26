/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Natural movement for the grown-ups of the Studio: feet that stand flat, ankles inside the shoes, calm shoulders, arms
// that turn without getting thin, better teeth, and a face from GNM. One switch for everything. When it is off, nothing of this runs.
// The costly parts have switches of their own, see detail.js: fine hair, fine brows and lashes, fine skin and nails, hair that swings.
// Each part is one function that takes a finished character and gives back what it wants to do, and when:
//   open()         before the body or the clothes are measured and made anew      fit(profile)   after that, and in each pose
//   undo()         before the next pose, the last part first                      pose(...)      after each pose
//   settle()       after something moved an arm of a finished pose                free()         when the character leaves
//   contact()      after the eyes have turned to the camera                       follow()       after somebody else has turned them
//   look(style)    gives the style that the parts below may see                   style(style)   after they have put it on
//   ready()        works on what takes long, beside the page; true: draw again    save(vrm)      before the character goes into a file
//   beside(you)    after both people of a pair move stand in their places
//   late(dt)       after a pose, with the time since the last one: for what comes a little late. No number: come to rest
//   rest()         back to the rest, before a file is written      joints()       the joints that come late, for a file
//   bytes(moving)  about how much larger a file gets by this part, without the movement of its joints
import {codes,lookup} from './catalog.js';
import {bodyOf} from './bodies.js';
import {faceData} from './gnm.js';
import {liveFace,room,trim} from './live-face.js';
import {fineMouth} from './fine-mouth.js';
import {ankles,ankleData} from './ankles.js';
import {soles} from './soles.js';
import {shoulders} from './shoulders.js';
import {twists} from './twists.js';
import {hanging} from './hanging.js';
import {bodySwing} from './body-swing.js';
import {late,inFile} from './late.js';
import {plan,wants} from './detail.js';
import {hairStart,hairData,fineHair} from './fine-hair.js';
import {browStart,browData,fineBrows} from './fine-brows.js';
import {fineSkin} from './fine-skin.js';
import {hairSwing} from './hair-swing.js';

/** All parts, in the order in which they work on a pose. `human` parts do not fit the White Clay and Android bodies. A part
 *  with `wants` belongs to the fine level of detail and is made when that is wanted, or one of a list. A part
 *  with `load` needs a file or a long sum: it comes when the character is on the screen already, and still takes its place in
 *  this order. `begin` takes what the sum needs from the character while it is new. `after`: this part is built on that one.
 *  When the character has gone by then, `drop` of what was loaded is called. `lively` parts have no use in a file without a
 *  movement: there the clothes follow the joints of the body, in any program. `room` prepares the character for a part before
 *  the first picture, and `trim` takes away what a saved file does not need of that. `values`: it looks at what a pose is
 *  given, the others only at the joints. */
export const parts=[
 {name:'face',make:liveFace,load:faceData,room,trim,values:true},
 {name:'hair',wants:'hair',begin:hairStart,load:hairData,make:fineHair},
 {name:'brows',wants:'brows',after:'face',begin:browStart,load:browData,make:fineBrows},
 {name:'mouth',make:fineMouth},
 {name:'ankles',make:ankles,load:ankleData,human:true},
 {name:'soles',make:soles},
 {name:'shoulders',make:shoulders,human:true},
 {name:'twists',make:twists,human:true},
 {name:'skin',wants:['skin','nails'],make:fineSkin,human:true},
 {name:'cloth',wants:'cloth',make:hanging,human:true,lively:true},
 {name:'soft',wants:'soft',make:(actor,{file})=>bodySwing(actor,{moving:file==='moving'}),human:true,lively:true},
 {name:'swing',wants:'swing',after:'hair',make:hairSwing}
];

const KEY='natural';let own;
/** The switch. It belongs to this device, not to a saved project, and it is on until somebody turns it off. */
export const isNatural=()=>{if(own!=null)return own;try{return localStorage.getItem(KEY)!=='off'}catch{return true}};
export function setNatural(on){own=null;try{localStorage.setItem(KEY,on?'on':'off')}catch{}if(isNatural()!==on)own=on}
/** Another page of the Studio has changed it. */
export const onNatural=act=>addEventListener('storage',e=>{if(e.key===KEY||e.key===null){own=null;act(isNatural())}});

/** Only the grown-ups of the catalog. Children, imported models and anything unknown stay as they are. */
export function grownUp(src){const kit=typeof src==='string'?lookup(src):null;return kit&&(codes.includes(kit.id)||codes.includes(kit.motion))?kit:null}

/** What a grown-up is built with now, in one word. Somebody with another `actor.builtWith` is out of date. */
export const builtWith=()=>(isNatural()?'natural ':'')+plan();

/** Gives a dressed character its natural parts as `actor.natural`. The last step of building it. `fine` off leaves out the
 *  costly ones. `file` says that this person goes into a file: a `moving` or a `still` one. */
export function naturalize(actor,src,style={},{on=isNatural(),fine=true,file='',list=parts}={}){
 const kit=grownUp(src);
 // Face Fit measures the plain head, so it must stay plain.
 if(!kit||style.raw||actor.natural)return actor;
 actor.builtWith=builtWith();
 const human=bodyOf(src,style)==='human',mine=list.filter(p=>(human||!p.human)&&(p.wants?fine&&[].concat(p.wants).some(wants):on)&&!(p.lively&&file==='still'));if(!mine.length)return actor;
 const used=new Map(),begun=new Map(),{fit,applyStyle,pose,settle,contact,dispose}=actor;
 const each=(hook,...all)=>{for(const {name} of mine)used.get(name)?.[hook]?.(...all)};
 const undo=()=>{for(const {name} of [...mine].reverse())used.get(name)?.undo?.()},joints=()=>mine.flatMap(({name})=>used.get(name)?.joints?.()??[]);
 const lost=new Set();let shape={},worn=style,last=null,gone=false,first=false,wait=mine.filter(p=>p.load||p.after),busy=null;
 const add=(name,hooks)=>{used.set(name,hooks||{});hooks?.fit?.(shape);hooks?.style?.(worn)};
 // One part that fails leaves the others and the character alone.
 const make=(part,data)=>{const next=mine.filter(p=>p.after===part.name&&used.has(p.name));for(const p of next){used.get(p.name).free?.();used.delete(p.name)}// They take theirs from this one.
  try{add(part.name,part.make(actor,{kit,src,style,data,begun:begun.get(part.name),file,shape}))}catch(err){console.error(part.name,err)}
  for(const p of next)make(p)};
 // Each pose asks for a fit, and most of them change nothing.
 const refit=actor.fit=profile=>{const key=JSON.stringify([profile,actor.portrait]);if(key!==last)each('open');fit?.(profile);last=key;shape=profile||{};each('fit',shape)};
 actor.applyStyle=look=>{worn=look||{};each('open');applyStyle(mine.reduce((l,p)=>used.get(p.name)?.look?.(l)??l,worn));last=null;each('fit',shape);each('style',worn)};
 const time=late((...all)=>{undo();pose(...all);for(const p of mine)if(!first||p.values)used.get(p.name)?.pose?.(...all)},dt=>each('late',dt));
 actor.pose=time.pose;
 // The first one brings the helper joints to the arm. The shoulders and the turns come after it.
 actor.settle=()=>{settle?.();each('settle')};
 actor.contact=camera=>{contact?.(camera);each('contact')};
 actor.dispose=()=>{gone=true;each('free');used.clear();dispose()};
 actor.natural={
  has:name=>used.has(name),part:name=>used.get(name),add,undo,
  /** For a file, when all parts are there. */
  trim(){for(const p of mine)p.trim?.(actor)},
  /** A pose from somewhere else: `act` moves the joints, the parts do the rest. `before` is a pose that `act` starts from, and
   *  says `told`. What the parts would do to its joints is not needed, so they work only once. */
  around(act,at=0,before){if(before){first=true;try{before()}finally{first=false}}undo();act();each('pose');time.at(at)},
  /** Somebody has turned the eyes by hand. */
  follow:()=>each('follow'),
  /** After the last of many quick jumps in time. True when the picture has to be drawn again. */
  land:()=>time.land(),
  /** Everything that came late goes back to its rest. */
  rest:()=>each('rest'),
  joints,
  /** The parts that need a file, and all sums beside the page. Gives true when the picture has to be drawn again. Without a connection the
   *  character stays as it is, and the next call tries again. `names`: only these, if somebody does not need all. */
  complete:names=>busy??=(async()=>{
   let some=false,dress=false;const all=new Map(),asked=p=>!names||names.includes(p.name);
   // The skin does not wait for the hair. What the late parts change comes after them.
   const works=()=>Promise.all(mine.filter(asked).map(async({name})=>{try{if(await used.get(name)?.ready?.())some=true}catch(err){console.error(name,err)}})),early=works();
   for(const part of wait.filter(asked))all.set(part.name,(async()=>{
    // The one it is built on does not fail: it says so and goes on. Until that is there, this one can work already.
    const base=all.get(part.after);
    try{
     const data=await part.load?.(kit,actor,style,begun.get(part.name),base);await base;
     // A moment for the picture and for fingers between two large steps.
     await new Promise(f=>setTimeout(f));
     if(gone){data?.drop?.();return}
     // Without that file it waits for the next call as well.
     if(part.load&&lost.has(part.after)){data?.drop?.();lost.add(part.name);return}
     wait=wait.filter(p=>p!==part);lost.delete(part.name);
     // It measures the person as before a change of the body, and may move the skin. So the next pose fits everything anew, or the end of this.
     each('open');make(part,data);last=null;begun.delete(part.name);some=true;if(used.get(part.name)?.look)dress=true;
    }catch(err){console.error(part.name,err);if(err.final){wait=wait.filter(p=>p!==part);begun.delete(part.name)}else lost.add(part.name)}
   })());
   await Promise.all(all.values());
   // The page gets a moment before the picture is drawn with all of them.
   if(some&&fine)await new Promise(f=>setTimeout(f));if(dress&&!gone)actor.applyStyle(worn);
   await early;await works();if(some&&last===null&&!gone)refit(shape);
   busy=null;return some&&!gone;
  })(),
  /** Something could not be loaded. The next call of complete() tries again. */
  missing:()=>!gone&&lost.size>0,
  beside:you=>each('beside',you),
  /** Into a file go only ordinary pictures. A part that fails leaves the character as it would be without it. */
  async save(vrm){for(const {name} of mine)try{await used.get(name)?.save?.(vrm)}catch(err){console.error(name,err)}},
  /** How many bytes the costly parts add to a saved file, a still one or one with {clips,pictures}. */
  bytes:moving=>mine.reduce((sum,{name})=>sum+(used.get(name)?.bytes?.(moving)||0),moving?joints().length*inFile(moving):0),
  /** For two people who touch each other: see meet() in duet.js. */
  again:()=>used.get('shoulders')?.again?.()
 };
 // They measure somebody in the ordinary form, with borrowed clothes already in place.
 fit?.({});for(const part of mine){part.room?.(actor);if(!wait.includes(part))make(part)}
 for(const part of mine)if(part.begin){
  each('open');last=null;let start=null;try{start=part.begin(actor,{kit,src,style,fit,applyStyle})}catch(err){console.error(part.name,err)}
  if(start)begun.set(part.name,start);else wait=wait.filter(p=>p!==part);
 }
 return actor;
}
