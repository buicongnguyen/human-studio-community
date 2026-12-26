/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Weight in the body and the clothes. Each soft part (belly, thighs, calves, upper arms) and each loose edge (sleeves, hem of a
// shirt) gets a joint of its own that comes a little late and swings out. Skin and clothes share one rule, by their place
// alone, so they stay together. The joints only turn, by a few degrees, so saved files move the same way. The chest has its
// own movement in secondary-motion.js, and this stays away from it. Grown-ups only, see natural.js.
import * as T from 'three';
import {bounce} from './secondary-motion.js';
import {asMade,asWorn,change,hangs} from './weights.js';
import {LateBone} from './late.js';
const {smoothstep:ramp}=T.MathUtils,amount={off:0,natural:.6,extra:1,super:1.6},H=1/120,HALF=.5,AXES=['x','y','z'];
/** hz: how fast it swings; calm: how soon it stops (1 is without swinging); most: the largest way at its middle, in metres for someone of 1.7 m. */
export const soft={
 belly:{hz:4.5,calm:.3,most:.008,gain:.45},thigh:{hz:5.5,calm:.3,most:.009,gain:.4},calf:{hz:7,calm:.32,most:.005,gain:.35},arm:{hz:6,calm:.3,most:.006,gain:.4},
 sleeve:{hz:3.6,calm:.35,most:.009,gain:.35,cloth:true},hem:{hz:2.6,calm:.32,most:.014,gain:.3,cloth:true},
 // These hang free. `air` holds them back while the person moves on, in seconds.
 cape:{hz:1.3,calm:.45,most:.15,gain:.6,air:.05,cloth:true},tail:{hz:2.2,calm:.25,most:.07,gain:.5,air:.02,cloth:true}
};
const loose=/^mesh_(tee-(?!.*(fitted|bra|sport))|sweater-|wear-.*(coat|cardigan|tunic|kimono|sweater|jacket|shirt|dress|skirt)|costume-(apron|skirt|hem|coat|tabard))/,skipped=/^mesh_(hair|fringe|head|brows|lashes|teeth|tongue|eyes|cornea|sneakers|glasses|costume-ribbon|weapon)/;
/** Up and down along a limb: nothing at both ends, everything in the middle. */
export const swell=f=>ramp(f,.12,.45)*(1-ramp(f,.6,.95));
/** `moving`: this person goes into a file with a movement. On screen the tailor moves capes and tails by himself. A file cannot do that, so there they get joints too. */
export function bodySwing(actor,{moving=false}={}){
 const {model}=actor,body=model.getObjectByName('mesh_body');if(!body)return;
 const {bones,boneInverses}=body.skeleton,names=bones.map(b=>b.name),bind=n=>new T.Matrix4().copy(boneInverses[names.indexOf(n)]).invert(),at=n=>new T.Vector3().setFromMatrixPosition(bind(n)),q0=new T.Vector3();
 if(['Hips','Spine','Spine1','Head','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','LeftArm','LeftForeArm'].some(n=>names.indexOf(n)<0))return;
 let size=1,parts=[];
 // Each part: where it hangs from, its middle, which joints it takes from, and how much of a point belongs to it. `carrier`
 // is the joint that says how the part as a whole moves.
 const describe=()=>{
  size=(at('Head').y-at('LeftToeBase').y)/1.5;const list=[],hips=at('Hips'),waist=at('Spine1');
  const limb=(name,kind,a,b,from,rule)=>{const A=at(a),way=at(b).sub(A),long=way.length();way.normalize();list.push({name,...soft[kind],kind,carrier:a,pivot:A,middle:A.clone().addScaledVector(way,(kind==='sleeve'?.45:.5)*long),from,share:p=>rule(q0.copy(p).sub(A).dot(way)/long)})};
  for(const s of ['Left','Right']){
   limb(s+'Thigh','thigh',s+'UpLeg',s+'Leg',RegExp('^'+s+'UpLeg'),swell);
   limb(s+'Calf','calf',s+'Leg',s+'Foot',RegExp('^'+s+'Leg'),f=>ramp(f,.05,.3)*(1-ramp(f,.45,.8)));
   limb(s+'UpperArm','arm',s+'Arm',s+'ForeArm',RegExp('^'+s+'(Arm|ForeArmJoint)'),swell);
   limb(s+'Sleeve','sleeve',s+'Arm',s+'ForeArm',RegExp('^'+s+'Arm'),f=>ramp(f,.2,.6));
  }
  const pivot=new T.Vector3(0,(hips.y+waist.y)/2,waist.z-.01*size),front=.1*size;
  list.push({name:'Belly',kind:'belly',...soft.belly,carrier:'Spine',pivot,middle:pivot.clone().add(new T.Vector3(0,0,front)),from:/^(Hips|Spine1?)$/,share:p=>ramp(p.z-pivot.z,.02*size,.1*size)*ramp(p.y,hips.y-.03*size,hips.y+.06*size)*(1-ramp(p.y,waist.y+.02*size,waist.y+.12*size))});
  const top=new T.Vector3(0,waist.y+.03*size,waist.z);
  // The hem in four sides: each swings away from the body and never into it. A robe that reaches the knees stays with the legs there.
  for(const [side,x,z] of [['Front',0,1],['Back',0,-1],['Left',1,0],['Right',-1,0]])list.push({name:'Hem'+side,out:new T.Vector3(x,0,z),kind:'hem',...soft.hem,carrier:'Hips',pivot:top,middle:new T.Vector3(0,hips.y-.03*size,waist.z),from:/^(Hips|Spine1?|(Left|Right)(UpLeg|Leg).*)$/,share:p=>{const a=p.x-top.x,b=p.z-top.z,c=Math.max(0,a*x+b*z),down=top.y-p.y;return c*c/(a*a+b*b+1e-9)*ramp(down,.02*size,Math.max(.08*size,top.y-hips.y+.03*size))*(1-ramp(down,.32*size,.5*size))}});
  if(moving)for(const [kind,first] of [['cape','Spine2'],['tail','Hips']]){
   const o=model.getObjectByName('mesh_costume-'+kind);if(!o)continue;const box=new T.Box3().setFromBufferAttribute(o.geometry.attributes.position),high=box.max.y,long=high-box.min.y,from=new T.Vector3((box.min.x+box.max.x)/2,high-.06*long,kind==='tail'?box.max.z:(box.min.z+box.max.z)/2);
   list.push({name:kind==='cape'?'Cape':'Tail',kind,...soft[kind],only:o.name,carrier:first,out:new T.Vector3(0,0,-1),pivot:from,middle:new T.Vector3(from.x,box.min.y,(box.min.z+box.max.z)/2),from:/./,share:p=>2*ramp(from.y-p.y,0,1.1*long)});
  }
  return list;
 };
 parts=describe();
 const list=[],own=new Map(),grown=new WeakMap(),done=new WeakSet(),v=new T.Vector3(),made=[];
 const seat=j=>{const k=names.indexOf(j.joint);j.b.matrix.copy(boneInverses[k]).multiply(new T.Matrix4().makeTranslation(j.part.pivot));j.b.matrix.decompose(j.b.position,j.b.quaternion,j.b.scale);j.rest.copy(j.b.quaternion);j.back.makeTranslation(-j.part.pivot.x,-j.part.pivot.y,-j.part.pivot.z)};
 // A soft joint for each pair of part and joint, made when the first point needs it.
 const jointFor=(part,name,skeleton)=>{
  const key=part.name+'_'+name;let j=own.get(key);
  if(!j){const parent=actor.joints.get(name)?.[0]??bones[names.indexOf(name)];if(!parent)return -1;j={b:new LateBone(),part,joint:name,rest:new T.Quaternion(),back:new T.Matrix4()};j.b.name='Soft_'+key;parent.add(j.b);seat(j);own.set(key,j);list.push(j)}
  let i=skeleton.bones.indexOf(j.b);if(i<0){i=skeleton.bones.length;skeleton.bones.push(j.b);skeleton.boneInverses.push(j.back)}return i;
 };
 // Clothes change while someone wears them, and the body under them comes later. Each new mesh is done once.
 const tend=()=>{
  let fresh=false;
  for(const o of model.children){
   if(!o.isSkinnedMesh||done.has(o.geometry)||skipped.test(o.name))continue;const g=o.geometry,{position:p,skinIndex:I,skinWeight:W}=g.attributes;done.add(g);if(!p||!I||!W)continue;
   let skeleton=grown.get(o.skeleton);if(!skeleton){skeleton={bones:[...o.skeleton.bones],boneInverses:[...o.skeleton.boneInverses]};grown.set(o.skeleton,skeleton)}
   const count=skeleton.count??=skeleton.bones.length,label=skeleton.names??=skeleton.bones.map(b=>b.name),mine=parts.filter(z=>z.only?z.only===o.name:!z.cloth||loose.test(o.name)&&!(z.kind==='hem'&&hangs(g))),takes=label.map(n=>{const l=mine.filter(z=>z.from.test(n));return l.length?l:null}),index=new Uint16Array(4*p.count),weight=new Float32Array(4*p.count);let some=false;
   for(let i=0;i<p.count;i++){
    let any=false;for(let k=0;k<4;k++){const b=index[4*i+k]=I.getComponent(i,k),w=weight[4*i+k]=W.getComponent(i,k);if(w>.02&&b<count&&takes[b])any=true}
    if(!any)continue;
    const sum=new Map(),from=new Map(),add=(b,w)=>w>0&&sum.set(b,(sum.get(b)||0)+w);let mixed=false;v.fromBufferAttribute(p,i).applyMatrix4(o.bindMatrix);
    for(let k=4*i;k<4*i+4;k++){const b=index[k],w=weight[k];if(!(w>0))continue;let left=w;
     if(w>.02&&takes[b])for(const z of takes[b]){const s=HALF*z.share(v)*w;if(s<.004)continue;const j=jointFor(z,label[b],skeleton);if(j<0)continue;from.set(j,b);add(j,Math.min(s,left));left-=Math.min(s,left);mixed=true}
     add(b,left)}
    if(!mixed)continue;some=true;
    // Four joints for each point. The soft ones make room: they give their share back, so nothing stands differently at rest.
    while(sum.size>4){let least;for(const j of from.keys())if(least===undefined||sum.get(j)<sum.get(least))least=j;if(least===undefined)break;const w=sum.get(least),b=from.get(least);sum.delete(least);from.delete(least);add(b,w)}
    const best=[...sum].sort((a,b)=>b[1]-a[1]).slice(0,4),all=best.reduce((t,e)=>t+e[1],0)||1;for(let k=0;k<4;k++){index[4*i+k]=best[k]?.[0]??0;weight[4*i+k]=(best[k]?.[1]??0)/all}
   }
   if(some){change(g,{skinIndex:new T.BufferAttribute(index,4),skinWeight:new T.BufferAttribute(weight,4)});fresh=true}
  }
  if(!fresh)return;
  // One bigger skeleton in the place of the old one, for all meshes that shared it.
  for(const o of model.children){const s=o.isSkinnedMesh&&grown.get(o.skeleton);if(!s||s.bones.length===s.count)continue;
   if(s.made?.bones.length!==s.bones.length){s.made?.dispose();s.made=new T.Skeleton([...s.bones],[...s.boneInverses]);made.push(s.made);grown.set(s.made,s)}
   o.bind(s.made,o.bindMatrix)}
 };
 const inside=new T.Matrix4(),m=new T.Matrix4(),turn=new T.Quaternion(),q=new T.Quaternion(),place=new T.Vector3(),lever=new T.Vector3(),axis=new T.Vector3(),way=new T.Vector3();let ready=false,still=true,stamp;
 const rest=()=>{if(!still)for(const j of list)j.b.quaternion.copy(j.rest);still=true;ready=false};
 // Another body has its joints in other places.
 const fit=()=>{
  asWorn(model);
  const next=names.reduce((t,_,i)=>{const e=boneInverses[i].elements;return t+(i+1)*(e[12]+3*e[13]+7*e[14])},0);
  // The body makes new matrices for all joints of its skeleton, and these are among them.
  if(next!==stamp||list.some(j=>j.back.elements[13]!==-j.part.pivot.y)){stamp=next;const now=describe();for(const [i,z] of parts.entries())if(now[i]?.name===z.name)Object.assign(z,{pivot:now[i].pivot,middle:now[i].middle,share:now[i].share});for(const j of list)seat(j);still=false;rest()}
  tend();
 };
 const follow=dt=>{
  tend();const by=amount[bounce()]??1;if(!by||!list.length||!(dt>=0))return rest();
  for(const z of parts)actor.joints.get(z.carrier)[0].updateWorldMatrix(true,false);inside.copy(model.matrixWorld).invert();
  for(const z of parts){
   const k=z.at??=names.indexOf(z.carrier);place.copy(z.middle).applyMatrix4(m.multiplyMatrices(inside,actor.joints.get(z.carrier)[0].matrixWorld).multiply(boneInverses[k]));
   z.now??=new T.Vector3();z.speed??=new T.Vector3();z.last??=new T.Vector3();z.off??=new T.Vector3();z.wind??=new T.Vector3();
   if(!ready||place.distanceTo(z.last)>.3*size){z.now.copy(place);z.speed.set(0,0,0);z.wind.set(0,0,0)}
   else if(dt>0){
    // A mass on a spring behind its place in the body.
    const w=2*Math.PI*z.hz,n=Math.max(1,Math.ceil(dt/H)),h=dt/n;way.copy(place).sub(z.last).divideScalar(dt);
    for(const a of AXES){let x=z.now[a],s=z.speed[a],to=z.last[a];const d=way[a];for(let i=0;i<n;i++){to+=d*h;s+=h*(w*w*(to-x)-2*z.calm*w*(s-d));x+=h*s}z.now[a]=x;z.speed[a]=s}
    if(z.air){const keep=Math.exp(-6*dt);z.wind.multiplyScalar(keep).addScaledVector(way,-(1-keep)*z.air*by)}
   }
   z.last.copy(place);
   // As it stands in the body at rest, and never further than the part may go: it gets harder towards the end.
   turn.setFromRotationMatrix(m).invert();z.off.copy(z.now).sub(place).multiplyScalar(z.gain*by);if(z.air)z.off.add(z.wind);z.off.applyQuaternion(turn);const far=z.off.length(),most=z.most*size*Math.min(1.4,.5+.5*by);if(far>1e-7)z.off.multiplyScalar(most*Math.tanh(far/most)/far);
   if(z.out)z.off.addScaledVector(z.out,-Math.min(0,z.off.dot(z.out)));
   // All joints of a part make the same turn.
   lever.copy(z.middle).sub(z.pivot);axis.crossVectors(lever,z.off);const s=axis.length();z.turn??=new T.Quaternion();if(s<1e-9)z.turn.identity();else z.turn.setFromAxisAngle(axis.divideScalar(s),s/lever.lengthSq()/HALF);
  }
  ready=true;still=false;
  for(const j of list)j.b.quaternion.copy(j.rest).multiply(j.part.turn);
 };
 fit();rest();
 return {open:()=>asMade(model),fit,late:follow,rest,joints:()=>list.map(j=>j.b),free(){for(const s of made)s.dispose()},parts,list};
}
