/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Which joint of a file is which part of a person. Names come first: most programs say left, right and the part, only
// with other words and in another order. What a word means also depends on its neighbours: the "shoulder" above an
// "elbow" is the upper arm, above an "arm" it is the collar bone. So the words are read along the limb. Without known
// names the shape decides, but only if it leaves no doubt about left and right.
import {Vector3} from 'three/src/math/Vector3.js';

export const FINGERS=['Thumb','Index','Middle','Ring','Pinky'];
const SIDES=['Left','Right'],V=Vector3;
const words=text=>new Set(text.split(' '));
const side={left:'Left',l:'Left',lft:'Left',lf:'Left',right:'Right',r:'Right',rgt:'Right',rt:'Right'};
// Words of a program or a scene. They say nothing about the part.
const noise=words('mixamorig cc base bip bip01 valve biped character def org sk skel skeleton bone bn jnt jt j c b bind avatar rig armature human humanoid actor ref');
// Joints that only help the skin or an animator.
const helper=words('twist roll ik fk pole target ctrl control ctl end nub helper corrective mch null dummy socket attach offset share tweak root tip aux volume muscle effector constraint site metacarpal carpal palm cup');
const HIGH=words('upleg upperleg thigh thighbend legupper femur'),LOW=words('lowerleg lowleg shin shinbend calf knee leglower tibia foreleg'),FOOT=words('ankle foot feet'),TOE=words('toe toes ball foottoe balltoe');
const ARM=words('arm uparm upperarm shldr shldrbend armupper humerus'),FORE=words('forearm lowerarm lowarm elbow armlower forearmbend'),HAND=words('hand wrist'),COLLAR=words('clavicle collar collarbone scapula shoulder');
const legs=new Set([...HIGH,...LOW,...FOOT,'leg','hip']),arms=new Set([...ARM,...FORE,...HAND,...COLLAR]);
const glued=new Set([...legs,...arms,...TOE,...FINGERS.map(f=>f.toLowerCase()),'mid','finger','little']);

/** What a name says: the side, the part in small letters, the last number, and whether it is only a helper. */
export function readName(name,loose=false){
 const out={side:null,part:'',digits:'',helper:false};
 for(let word of name.split(/[|:]/).pop().match(/[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\d+/g)||[]){
  if(/\d/.test(word)){out.digits=word;continue}
  word=word.toLowerCase();
  // "leftarm" and "lthigh": the side sticks to the part.
  const [,a,b]=/^(left|right)(.+)$/.exec(word)||(/^[lr]/.test(word)&&glued.has(word.slice(1))&&!glued.has(word)?[0,word[0],word.slice(1)]:[]);
  if(a){out.side=side[a];word=b}
  else if(Object.hasOwn(side,word)){out.side=side[word];continue}
  if(helper.has(word)&&!(word==='metacarpal'&&out.part==='thumb')||word==='joint'&&!loose){out.helper=true;continue}
  if(!noise.has(word)&&word!=='joint'&&word!=='metacarpal')out.part+=word;
 }
 return out;
}
const finger=({side,part,digits})=>{
 if(!side)return null;
 if(part==='finger')return digits?FINGERS[+digits[0]]:null;
 const [,f]=/(thumb|index|middle|mid|ring|pinky|pinkie|little)/.exec(part)||[];
 return f?FINGERS[f==='thumb'?0:f==='index'?1:f.startsWith('mid')?2:f==='ring'?3:4]:null;
};
export function tree(nodes){
 const kids=nodes.map(()=>[]);nodes.forEach((n,i)=>{if(n.parent>=0)kids[n.parent].push(i)});
 const above=i=>{const l=[];for(i=nodes[i].parent;i>=0;i=nodes[i].parent)l.push(i);return l},depth=i=>above(i).length;
 const below=i=>{const l=[];const go=k=>{for(const c of kids[k]){l.push(c);go(c)}};go(i);return l};
 const shared=(a,b)=>{const up=new Set([a,...above(a)]);for(const i of [b,...above(b)])if(up.has(i))return i;return -1};
 return {kids,above,below,shared,depth};
}
/** The joints of one person by their names, or null. `people` counts how many there are in the file. */
export function byName(nodes,loose=false){
 const {kids,above,below,shared,depth}=tree(nodes),info=nodes.map(n=>n.end?null:readName(n.name,loose));
 const is=(i,s,set)=>info[i]&&!info[i].helper&&info[i].side===s&&set.has(info[i].part);
 // Highest joints of a side with one of these words. A wrist above a hand is the hand.
 const tops=(s,set)=>nodes.flatMap((_,i)=>is(i,s,set)&&!above(i).some(k=>is(k,s,set))?[i]:[]);
 // The parts of a limb from its end upwards. Joints with the same word are one part, and its upper end counts.
 const limb=(i,s,set)=>{const out=[];for(const k of [i,...above(i)])if(is(k,s,set)){const {part}=info[k];if(out.at(-1)?.part===part)out.at(-1).i=k;else out.push({part,i:k})}return out};
 const leg=(foot,s)=>{
  const [f,low,high]=limb(foot,s,legs);
  if(!low||!high||!FOOT.has(f.part)||!(LOW.has(low.part)||low.part==='leg')||!(HIGH.has(high.part)||high.part==='hip'||high.part==='leg'))return null;
  const toe=below(f.i).find(k=>is(k,s,TOE)||f.part==='ankle'&&is(k,s,FOOT));
  return {UpLeg:high.i,Leg:low.i,Foot:f.i,...(toe===undefined?{}:{ToeBase:toe})};
 };
 const arm=(end,s)=>{
  const all=limb(end,s,arms),hand=HAND.has(all[0]?.part)?all.shift():null,[fore,upper,collar]=all;
  if(!fore||!upper||!FORE.has(fore.part)||!(ARM.has(upper.part)||upper.part==='shoulder'))return null;
  return {Arm:upper.i,ForeArm:fore.i,...(hand?{Hand:hand.i}:{}),...(collar&&COLLAR.has(collar.part)?{Shoulder:collar.i}:{})};
 };
 const both=(find,ends)=>{
  const [l,r]=SIDES.map(s=>ends(s).map(i=>find(i,s)).filter(Boolean)),pairs=[];
  // Two people in one file: those limbs belong together that meet first on the way up.
  for(const a of l){let best=null;for(const b of r){const at=shared(Object.values(a)[0],Object.values(b)[0]),d=at<0?-1:depth(at);if(!best||d>best.d)best={a,b,at,d}}if(best&&best.at>=0)pairs.push(best)}
  return pairs;
 };
 const lower=both(leg,s=>tops(s,FOOT)),upper=both(arm,s=>{const h=tops(s,HAND);return h.length?h:nodes.flatMap((_,i)=>is(i,s,FORE)&&!below(i).some(k=>is(k,s,FORE))?[i]:[])});
 for(const low of lower){
  // The arms that hang on the same person: they meet the legs closest.
  let mine=null;for(const up of upper){const at=shared(low.at,up.at),d=at<0?-1:depth(at);if(d>=0&&(!mine||d>mine.d))mine={up,at,d}}
  if(!mine)continue;
  const map=new Map(),{up}=mine,put=(s,part)=>{for(const [k,i] of Object.entries(part))map.set(s+k,i)};
  put('Left',low.a);put('Right',low.b);put('Left',up.a);put('Right',up.b);
  // Some files hang the legs on the first joint of the spine. The pelvis is then the one with the name.
  map.set('Hips',low.at);
  const chest=below(up.at),named=(i,re)=>info[i]&&!info[i].helper&&!info[i].side&&re.test(info[i].part),first=re=>chest.find(i=>named(i,re))??nodes.findIndex((_,i)=>named(i,re)&&shared(i,up.at)>=0);
  let head=first(/^head$/),neck=head>=0?above(head).filter(k=>named(k,/^neck/)).at(-1)??-1:first(/^neck/);
  if(head<0&&neck<0){
   // Neck and head can also be the last joints of a spine that only counts its joints.
   const more=[];for(let i=up.at;i!==undefined;i=kids[i].find(k=>info[k]&&!info[k].helper&&!info[k].side&&info[k].part===info[up.at]?.part))more.push(i);
   if(more.length<2)continue;
   head=more.at(-1);if(more.length>2)neck=more[1];
  }
  if(neck>=0)map.set('Neck',neck);if(head>=0)map.set('Head',head);
  for(const s of SIDES){
   const hand=map.get(s+'Hand');if(hand===undefined)continue;
   const rows=FINGERS.map(f=>below(hand).filter(k=>info[k]&&!info[k].helper&&info[k].side===s&&finger(info[k])===f)).map(l=>(l.length>3&&/^0*$/.test(info[l[0]].digits)?l.slice(1):l).slice(0,3)); // A joint before the first one is in the palm.
   // A hand with one joint for all fingers is not a hand that moves its fingers.
   if([1,2,4].every(k=>rows[k].length>1))FINGERS.forEach((f,k)=>rows[k].forEach((i,n)=>map.set(s+'Hand'+f+(n+1),i)));
  }
  return {map,spine:spineOf(nodes,map,up.at),people:new Set(lower.map(l=>l.at)).size,guessed:false};
 }
 return null;
}
// The joints between the pelvis and the place where the arms meet, whatever their names are.
function spineOf(nodes,map,chest){
 const {above,shared}=tree(nodes),at=shared(map.get('Hips'),chest),way=[];
 for(const i of [chest,...above(chest)]){if(i===at)break;way.unshift(i)}
 return way.filter(i=>i!==map.get('Hips'));
}

/** The joints of a person by their shape, or null. `place` has where each joint is while the person stands upright, and
 *  `knees(a,b)` tells from the movement which way two legs bend, for files without toes. */
export function byShape(nodes,place,knees){
 const {kids,above,below}=tree(nodes),far=(a,b)=>place[a].distanceTo(place[b]),way=(a,b)=>place[b].clone().sub(place[a]);
 const size=nodes.reduce((m,_,i)=>Math.max(m,far(0,i)),0);if(!size||nodes.length>4000)return null;
 // Joints in the same spot count once. The way with the most length is the limb.
 const memo=new Map();
 const chain=i=>{
  if(memo.has(i))return memo.get(i);
  memo.set(i,{list:[i],length:0});let best={list:[],length:-1};
  for(const k of kids[i]){const c=chain(k),length=c.length+far(i,k);if(length>best.length)best={list:c.list,length}}
  const out=best.length<0?{list:[i],length:0}:{list:best.list.length&&far(i,best.list[0])<size*1e-3?best.list:[i,...best.list],length:best.length};
  memo.set(i,out);return out;
 };
 const alike=(a,b)=>Math.min(a.length,b.length)>.8*Math.max(a.length,b.length)&&Math.abs(a.list.length-b.list.length)<2;
 const pairs=i=>{const out=[],l=kids[i].map(chain).filter(c=>c.length>size*.12);for(let a=0;a<l.length;a++)for(let b=a+1;b<l.length;b++)if(alike(l[a],l[b]))out.push([l[a],l[b]]);return out};
 const found=[];
 for(let hip=0;hip<nodes.length;hip++)for(const [a,b] of pairs(hip)){
  const [la,lb]=[a,b].map(c=>way(c.list[0],c.list.at(-1)).normalize());if(la.angleTo(lb)>1)continue;
  const down=la.clone().add(lb).normalize(),wide=way(b.list[0],a.list[0]);wide.addScaledVector(down,-wide.dot(down));if(wide.length()<size*.03)continue;wide.normalize();
  for(const chest of below(hip))for(const [c,d] of pairs(chest)){
   if([a,b].some(l=>l.list.includes(chest)||l.list.includes(c.list[0]))||way(hip,chest).normalize().dot(down)>-.75)continue;
   const reach=way(d.list[0],c.list[0]);reach.addScaledVector(down,-reach.dot(down));if(reach.length()<size*.03||Math.abs(reach.normalize().dot(wide))<.9)continue;
   const top=kids[chest].map(chain).filter(h=>h.list[0]!==c.list[0]&&h.list[0]!==d.list[0]&&h.length>size*.03&&way(chest,h.list.at(-1)).normalize().dot(down)<-.7);
   if(top.length!==1)continue;
   found.push({hip,chest,down,wide,legs:[a,b],arms:reach.dot(wide)>0?[c,d]:[d,c],head:top[0].list});
  }
 }
 if(found.length!==1)return null;
 const [{hip,chest,down,wide,legs:pair,arms:hands,head}]=found;
 // Two long parts of nearly the same length. `ratio` is the usual one between the upper and the lower part.
 const split=(list,ends,ratio)=>{
  let best=null;
  for(const w of ends)for(let s=0;s<Math.min(3,w-1);s++)for(let e=s+1;e<w;e++){
   const a=far(list[s],list[e]),b=far(list[e],list[w]);if(!a||!b)continue;
   const off=Math.abs(Math.log(a/b/ratio))+.5*s*Number(far(list[0],list[s])>.6*a)-.2*(a+b)/size;if(Math.abs(Math.log(a/b/ratio))<.42&&(!best||off<best.off))best={off,s,e,w};
  }
  return best&&[best.s,best.e,best.w].map(k=>list[k]);
 };
 const map=new Map([['Hips',hip]]),ahead=[],parts=[];
 for(const c of pair){
  // The leg goes down. The foot goes ahead.
  let end=1;while(end<c.list.length&&way(c.list[end-1],c.list[end]).normalize().dot(down)>.72)end++;
  if(end>3&&nodes[c.list[end-1]].end)end--;
  const leg=split(c.list,[end-1],1);if(!leg)return null;
  const toe=c.list[end];parts.push({leg,toe});
  if(toe!==undefined){const f=way(leg[2],toe);f.addScaledVector(down,-f.dot(down));if(f.length()>far(leg[1],leg[2])*.12)ahead.push(f.normalize())}
 }
 // Up is against the legs. Ahead and the side of the first leg say whether it is the left one.
 const front=ahead.length===2&&ahead[0].dot(ahead[1])>.6?ahead[0].clone().add(ahead[1]).normalize():null,turn=knees?.(...parts.map(p=>p.leg));
 const left=f=>new V().crossVectors(down.clone().negate(),f).dot(wide);
 let sure=front?left(front):0;if(Math.abs(sure)<.6)sure=turn||0;
 // Toes and knees that disagree: better no answer than legs that bend backwards.
 if(!sure||turn&&Math.sign(turn)!==Math.sign(sure))return null;
 const order=sure>0?SIDES:['Right','Left'];
 for(const [n,s] of order.entries()){
  const {leg,toe}=parts[n],list=hands[n].list,open=list.findIndex(i=>kids[i].filter(k=>chain(k).length>size*.01).length>2);
  const arm=split(list,open>1?[open]:list.map((_,k)=>k).slice(2),1.12);if(!arm)return null;
  ['UpLeg','Leg','Foot'].forEach((k,i)=>map.set(s+k,leg[i]));if(toe!==undefined&&front)map.set(s+'ToeBase',toe);
  ['Arm','ForeArm','Hand'].forEach((k,i)=>map.set(s+k,arm[i]));if(arm[0]!==list[0])map.set(s+'Shoulder',list[0]);
 }
 const top=head.filter(i=>!nodes[i].end);if(!top.length)return null;
 if(top.length>1){map.set('Neck',top[0]);map.set('Head',top[1])}else map.set('Head',top[0]);
 return {map,spine:spineOf(nodes,map,chest),people:1,guessed:true};
}
