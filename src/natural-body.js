/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Body sliders that belong together. When one slider moves, others follow a little, as sizes of real bodies go together
// in GNM Body of Google (body-links.js, docs/natural-body.md). Only sums: no page and no 3D here. Every body is found as a
// difference from the body before, so long legs stay long. The page around it is natural-panel.js.
import {LINKS} from './body-links.js';
// The size that a slider stands for. Bones and girths are two worlds: these data say nothing about weight and height.
const STANDS={
 bones:{height:'height',torsoLength:'torso',neckLength:'neckFace',thighLength:'thigh',shinLength:'shin',upperArmLength:'upperArm',forearmLength:'forearm',shoulderWidth:'shoulderWidth',chestWidth:'shoulderWidth',handSize:'handLength',footLength:'footLength'},
 soft:{weight:'volume',neckGirth:'neckGirth',chestWidth:'chestGirth',chestDepth:'chestGirth',waist:'waistGirth',belly:'waistGirth',hipWidth:'hipGirth',hipDepth:'hipGirth',seat:'hipGirth',upperArm:'upperArmGirth',forearm:'forearmGirth',thigh:'thighGirth',calf:'calfGirth',ankle:'ankleGirth',footWidth:'footWidth'}};
// These lead, but never follow. The total height is the user's own, a wider chest changes bones and girths at once, and
// the data have no size for a belly or a seat apart from waist and hips.
const LEADERS=['height','chestWidth','belly','seat'];
/** All sliders that lead or follow. Muscle, the overall body form and the bust are in none of these data: they always move alone. */
// (Marked as pure, so that pages without body sliders leave all of this out.)
export const linked=/* @__PURE__ */(()=>[...new Set(Object.values(STANDS).flatMap(Object.keys))])();
export const followers=/* @__PURE__ */(()=>linked.filter(k=>!LEADERS.includes(k)))();
// How far others go at most, as a share of the way of the slider that is moved. A hand says less about a body than a hip,
// so a hand that is moved takes the others less far. (When a hip is moved, the hand may go half as far, like the others.)
const SHARE=.5,ENDS={neckGirth:.25,forearm:.25,handSize:.25,ankle:.25,footWidth:.25,footLength:.25};
// FREE: what a step of a slider costs, so that no slider goes far for nothing. KEEP: the size that the user asked for stays.
// EACH: what a size counts by itself, beside its links. BLUR: mixes of sizes below what a tape can tell do not count.
const FAR=100,FREE=3e-5,KEEP=30,EACH=1,BLUR=.05;
// A new body: our sliders reach less far than the girths of real people differ, and none goes farther than ROOM.
const SOFTER=.8,ROOM=60,THIN=18.5,DRAWS=8;
const round=v=>Math.round(v)||0,times=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function solve(A,b){
 const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let i=0;i<n;i++){
  let p=i;for(let k=i+1;k<n;k++)if(Math.abs(M[k][i])>Math.abs(M[p][i]))p=k;[M[i],M[p]]=[M[p],M[i]];
  for(let k=i+1;k<n;k++){const f=M[k][i]/M[i][i];for(let j=i;j<=n;j++)M[k][j]-=f*M[i][j]}
 }
 for(let i=n-1;i>=0;i--){for(let j=i+1;j<n;j++)M[i][n]-=M[i][j]*M[j][n];M[i][n]/=M[i][i]}
 return M.map(r=>r[n]);
}
const worlds=/* @__PURE__ */(()=>Object.entries(STANDS).map(([name,stands])=>{
 const {sizes,sd,link}=LINKS[name],n=sizes.length,C=sizes.map(()=>Array(n).fill(1+BLUR));let at=0;
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)C[i][j]=C[j][i]=link[at++]/1000;
 // `odd`: how unlike real people a mix of differences is, the inverse of the links.
 return {name,sizes,sd,C,odd:sizes.map((_,i)=>solve(C,sizes.map((_,j)=>+(i===j)))),stands,follow:followers.filter(k=>k in stands),place:Object.fromEntries(Object.entries(stands).map(([k,s])=>[k,sizes.indexOf(s)]))};
}))();
/** Only the eight adults have a table. Children and everything else are refused. */
export const grown=id=>typeof id==='string'&&Object.hasOwn(LINKS.adults,id);
function person(id){if(!grown(id))throw Error('Natural proportions are for the eight adults only');return LINKS.adults[id]}
/** The body that a character comes with. */
export const own=id=>({...person(id).own});
// What a slider at `v` adds to the sizes of the original body, in usual spreads. Down and up have their own table.
const adds=(world,table,v)=>table[+(v>0)].map((a,i)=>a*Math.abs(v)/100/world.sd[i]);
/** What all sizes usually are when some are known: the conditional mean. */
function usual({C},known,values){
 const w=solve(known.map(i=>known.map(j=>C[i][j])),values);
 return C.map((row,i)=>known.includes(i)?values[known.indexOf(i)]:known.reduce((s,k,j)=>s+row[k]*w[j],0));
}
/** Slider values that bring the sizes nearest to `want`, so that what is missing is as little odd as can be. One slider after
 *  the other, until nothing moves. `count`: what each size counts by itself. `room`: how far a slider may go down and up. */
function reach(world,table,from,want,count,keys,room){
 const now=want.map(()=>0),v=keys.map(k=>from[k]||0),start=[...v],at=v.map((x,j)=>adds(world,table[keys[j]],x));
 const pull=y=>y.map((x,i)=>times(world.odd[i],y)+count[i]*x);
 // One step of each slider, down and up, stays the same all the time.
 const steps=keys.map(k=>[-1,1].map(side=>{const step=adds(world,table[k],side).map(x=>x*side),p=pull(step);return {side,step,p,bend:times(p,step)+FREE}}));
 for(let turn=0,most=1;turn<200&&most>.01;turn++){
  most=0;
  keys.forEach((k,j)=>{
   const aim=want.map((w,i)=>w-now[i]+at[j][i]),lo=Math.max(-FAR,start[j]-room[j][0]),hi=Math.min(FAR,start[j]+room[j][1]);let best=null;
   for(const {side,step,p,bend} of steps[j]){
    const a=Math.max(lo,side<0?-FAR:0),b=Math.min(hi,side<0?0:FAR);if(a>b)continue;
    const x=Math.min(b,Math.max(a,(times(p,aim)+FREE*start[j])/bend)),left=aim.map((q,i)=>q-step[i]*x),cost=times(pull(left),left)+FREE*(x-start[j])**2;if(!best||cost<best.cost-1e-12)best={x,cost};
   }
   const next=adds(world,table[k],best.x);next.forEach((s,i)=>{now[i]+=s-at[j][i]});at[j]=next;most=Math.max(most,Math.abs(best.x-v[j]));v[j]=best.x;
  });
 }
 return v;
}
const put=(shape,keys,values)=>keys.forEach((k,j)=>{const v=round(values[j]);if(v)shape[k]=v;else delete shape[k]});
/** The other sliders follow the change of `field`, as sizes go together in real bodies. `shape` has the new value already.
 *  `body`: the body before, else the one the character comes with. `held`: the sliders set by hand, which stay where they
 *  are, else all that differ from `body`. `still`: sliders that cannot move now. */
export function together(id,shape,field,{body=person(id).own,held,still=[]}={}){
 const p=person(id),out={...shape};if(!linked.includes(field))return out;
 const way=k=>(shape[k]||0)-(body[k]||0),hand=new Set(held??linked.filter(way));hand.add(field);
 for(const world of worlds){
  const {name,stands,place,sizes}=world,mine=[...hand].filter(k=>k in stands),given=sizes.map(()=>0),limit=Math.max(0,...mine.map(k=>Math.abs(way(k))*(ENDS[k]??SHARE)));
  for(const k of mine){const a=adds(world,p[name][k],shape[k]||0),b=adds(world,p[name][k],body[k]||0);a.forEach((x,i)=>{given[i]+=x-b[i]})}
  // The height is known, too: it stays what it is, or what the user makes of it.
  const taken=mine.map(k=>place[k]),known=[...new Set(name==='bones'?[0,...taken]:taken)],goal=usual(world,known,known.map(i=>given[i])),keys=world.follow.filter(k=>!hand.has(k)&&!still.includes(k));
  // A girth slider goes the way in which its own size usually goes, never back to balance another one. (That way may be down:
  // with the weight set by hand, stronger thighs mean a slimmer waist.) What is set by hand is not set twice.
  const room=keys.map(k=>{const g=goal[place[k]];return taken.includes(place[k])?[0,0]:name==='bones'?[limit,limit]:[g<0?limit:0,g>0?limit:0]});
  put(out,keys,reach(world,p[name],body,goal.map((g,i)=>g-given[i]),goal.map((_,i)=>known.includes(i)?KEEP:EACH),keys,room));
 }
 return out;
}
const pick=shape=>Object.fromEntries(linked.filter(k=>shape[k]).map(k=>[k,shape[k]]));
/** The linked sliders of a body that is on screen, and which of them were set by hand, in this order. */
export const start=(shape,held=[])=>({shape:pick(shape),held:[...held],before:null});
/** One slider goes to a value. All sliders set by hand are counted again, one after the other in the order in which they
 *  were first touched, from the body before the first of them. So they bring that body back when they all come back,
 *  whatever happened in between. (All at once would not need an order, but a second slider then makes others jump by up
 *  to 38 steps as soon as it is touched.) `on`: whether others follow. */
export function move(id,now,field,value,{on=true,still}={}){
 person(id);if(!linked.includes(field))return now;
 const first=now.before??now,held=[...new Set([...now.held,field])],at=k=>k===field?value:now.shape[k]||0;
 if(held.every(k=>at(k)===(first.shape[k]||0)))return first;
 let body=first.shape;
 held.forEach((k,i)=>{if(at(k)!==(body[k]||0)){const shape={...body,[k]:at(k)};body=pick(on?together(id,shape,k,{body,held:[...first.held,...held.slice(0,i+1)],still}):shape)}});
 return {shape:body,held,before:first};
}
/** The same after the page was closed: `data` is what JSON made of it. Null if it is damaged. */
export function again(data){
 const read=(d,before)=>{
  if(!Array.isArray(d?.held)||!d.held.every(k=>linked.includes(k))||!d.shape||!Object.entries(d.shape).every(([k,v])=>linked.includes(k)&&Number.isFinite(v)&&Math.abs(v)<=FAR))throw Error('Not a body');
  return {shape:pick(d.shape),held:[...new Set(d.held)],before};
 };
 try{return read(data,data.before?read(data.before,null):null)}catch{return null}
}
// Numbers that look random, but are the same for the same seed. Bell-shaped, and never beyond twice the usual spread.
function dice(seed){
 let a=seed>>>0;const next=()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
 return ()=>{for(;;){const v=Math.sqrt(-2*Math.log(1-next()))*Math.cos(2*Math.PI*next());if(Math.abs(v)<=2)return v}};
}
/** The differences of one drawn person, with their links. */
function drawn({C},roll){
 const n=C.length,L=C.map(()=>Array(n).fill(0)),z=C.map(()=>roll());
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let s=C[i][j];for(let k=0;k<j;k++)s-=L[i][k]*L[j][k];L[i][j]=i===j?Math.sqrt(s):s/L[j][j]}
 return L.map(r=>times(r,z));
}
/** Litres for the square of the height: how slim a body is. 18.5 to 25 is usual for healthy adults. Within .06 of the mesh. */
export function slim(id,shape){
 const p=person(id),sum=(tables,of)=>Object.entries(tables).reduce((s,[k,rows])=>k==='height'?s:s+of(rows[+(shape[k]>0)])*Math.abs(shape[k]||0)/100,0);
 // The slider for the height makes the whole body larger: the litres grow with its cube.
 return (p.volume+sum(p.soft,r=>r[0])+sum(p.litres,r=>r))/100/((p.height+sum(p.bones,r=>r[0]))/1e4)**2*(1+(shape.height||0)*.00075);
}
/** A new natural body near the one this character comes with: only linked sliders, the same for the same seed. `amount`: 0
 *  is the character itself, 1 differs as much as two people do. Of a few drawn bodies the one nearest to real people is
 *  taken: what is unusual about a character then seldom grows. One thinner than the character and than usual gets what it
 *  lacks. `draws`: how many are drawn; other numbers are for measuring only. */
export function another(id,seed,amount=.75,draws=DRAWS){
 const p=person(id),body=pick(p.own),out={...body},roll=dice(seed),far=Math.min(1,Math.max(0,amount)),[bones,soft]=worlds;
 const near=world=>{
  let best,least=Infinity;
  for(let n=0;n<draws;n++){
   const goal=drawn(world,roll).map(x=>x*far*(world===soft?SOFTER:1)),y=goal.map((x,i)=>x+p.off[world.name][i]/100),odd=times(world.odd.map(r=>times(r,y)),y);
   if(odd<least){least=odd;best=goal}
  }
  return best;
 },make=(world,goal)=>{const keys=[...(world===bones?['height']:[]),...world.follow];put(out,keys,reach(world,p[world.name],body,goal,goal.map(()=>0),keys,keys.map(()=>[ROOM,ROOM])))};
 let goal=near(bones);make(bones,goal);goal=near(soft);make(soft,goal);
 const least=Math.min(THIN,slim(id,p.own))+.06;
 for(let n=0;far&&n<20&&slim(id,out)<least;n++){goal=goal.map((x,i)=>x+.1*soft.C[i][0]);make(soft,goal)}
 // In about 1 of 50 bodies of the slim women that is not enough. The slider for the weight does the rest.
 const thin=()=>far&&slim(id,out)<least,most=(p.own.weight||0)+ROOM;while(thin()&&(out.weight||0)<most)put(out,['weight'],[(out.weight||0)+1]);
 // In a few of a thousand draws even that is not enough. Then the next draw counts.
 return thin()?another(id,(seed+2654435769)>>>0,amount,draws):out;
}
