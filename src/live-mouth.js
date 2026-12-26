/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Teeth and tongue that fit the natural face. In GNM the teeth stand less than 2 mm behind the lips and the upper row is level;
// ours stood 5 mm behind them and climbed to the back. live-face.js calls this in the place of fine-mouth.js. Full heads have the
// teeth of GNM itself, see gnm-teeth.js; what is said here of teeth is for the light heads of phones, and for all when that file is missing.
import * as T from 'three';
import {depths,shade,shadow,level,lift} from './fine-mouth.js';
import {PLACE,TONGUE,tongues,rounded} from './live-speech.js';
const {smoothstep:ramp,clamp}=T.MathUtils;
const upper=(jaw,i,far)=>Math.hypot(jaw[3*i],jaw[3*i+1],jaw[3*i+2])<.02*far;
/** How much the edge of the upper row rises, in metres for each half width of the row. */
export function climb(position,jaw){
 const {front,wide,far}=depths(position,jaw),edge=Array(6).fill(9);
 for(let i=0;i<position.length;i+=3){const k=Math.floor((front-position[i+2])/wide*5-.6);if(k>=0&&k<6&&upper(jaw,i/3,far))edge[k]=Math.min(edge[k],position[i+1])}
 let up=0,all=0;edge.forEach((y,k)=>{if(y<9){up+=(k-2.5)*y;all+=(k-2.5)**2}});return all?Math.max(0,5*up/all):0;
}
/** How far each point of the teeth comes down, in metres. The lower row also climbs to the back, and stood in the corners of an open
 *  mouth: it gets level with the lips. The upper row climbs by half a centimetre, and in a laugh its last teeth stood in the corners
 *  like fangs: with `flat` only so much of its slope is left. */
export function lowered(position,jaw,flat=0,most=.0034,under=.0075){
 const n=position.length/3,out=new Float32Array(n),{front,wide,far}=depths(position,jaw),slope=flat&&Math.max(0,climb(position,jaw)-flat);
 for(let i=0;i<n;i++){const back=(front-position[3*i+2])/wide;out[i]=upper(jaw,i,far)?flat?most+slope*clamp(back-.3,0,1.2):most*(1-ramp(back,.2,.8)):under*(1+.95*ramp(back,.04,.42))}
 return out;
}
/** So far behind the lower lip of a calm face the edge of the upper front teeth stands, in metres; then they meet at f. */
export const REACH=.004;
/** How far it is now. It differs by 2 mm between our heads. */
export function behind(teeth,jaw,head,index,drop){
 const {front,far}=depths(teeth,jaw),edge=[],skin=[];let low=Infinity;
 for(let x=-9;x<=9;x+=2){let best=-1;for(let i=0;i<teeth.length;i+=3)if(upper(jaw,i/3,far)&&Math.abs(1e3*teeth[i]-x)<1&&teeth[i+2]>front-.012&&(best<0||teeth[i+1]<teeth[best+1]))best=i;if(best>=0){edge.push(new T.Vector3().fromArray(teeth,best));low=Math.min(low,teeth[best+1])}}
 for(let k=0;k<index.length;k+=3){const t=[index[k],index[k+1],index[k+2]];if(t.every(i=>drop[3*i+1]<-.4*far&&Math.abs(head[3*i])<.02&&head[3*i+2]>front-.02&&head[3*i+1]>low-.03))skin.push(new T.Triangle(...t.map(i=>new T.Vector3().fromArray(head,3*i))))}
 // One tooth has few points: only those at its edge count.
 const at=new T.Vector3(),all=edge.filter(p=>p.y<low+.0016).map(p=>Math.min(...skin.map(t=>t.closestPointToPoint(p,at).distanceTo(p)))).sort((a,b)=>a-b);return all[all.length>>1];
}
/** How far each point comes forward, from 0 to 1: the front teeth most, the last ones not at all. */
export function forward(position,jaw){const n=position.length/3,{front,wide}=depths(position,jaw);return Float32Array.from({length:n},(_,i)=>1-ramp((front-position[3*i+2])/wide,.2,1.3))}
/** 1 for all that goes with the jaw, 0 for the upper row. */
export function lowerRow(jaw){let far=0;for(let i=1;i<jaw.length;i+=3)far=Math.max(far,Math.abs(jaw[i]));return Float32Array.from({length:jaw.length/3},(_,i)=>ramp(Math.abs(jaw[3*i+1])/far,.1,.3))}
/** Below the lower teeth lies a wide gum that nobody sees. With a slim chin it came through the skin like two wounds, so it is made
 *  small: narrower, shorter and farther back the deeper it lies. The way of each point as x y z; the crowns and the upper row stay. */
export function tuck(position,jaw){
 const n=position.length/3,out=new Float32Array(3*n),low=lowerRow(jaw),mid=[...low.keys()].filter(i=>low[i]===1&&Math.abs(position[3*i])<.006);
 const front=mid.reduce((a,i)=>Math.max(a,position[3*i+2]),-Infinity),top=mid.reduce((a,i)=>position[3*i+2]>front-.008?Math.max(a,position[3*i+1]):a,-Infinity);
 for(let i=0;i<n;i++){const deep=top-position[3*i+1],k=low[i]*ramp(deep,.005,.018);if(!k)continue;out[3*i]=-.4*k*position[3*i];out[3*i+1]=low[i]*.75*Math.max(0,deep-.008);out[3*i+2]=-.007*k*ramp(position[3*i+2],front-.04,front-.005)}
 return out;
}
/** How much narrower the lower side teeth stand: always a little, so that the upper row reaches over them as in people, and more in
 *  a slim lower face. `form` has the sliders from -1 to 1. */
export const narrow=form=>.1+.13*Math.max(0,form?.taper||0)+.13*Math.max(0,-form?.jaw||0)+.1*Math.max(0,-form?.round||0)+.1*Math.max(0,-form?.chinWide||0);
/** The tongue lies down on the lower teeth when the jaw opens and gets flat, so that one can see the dark behind it; its root goes
 *  down half as far. */
export function lying(position,size=1){
 const out=new Float32Array(position.length);let near=-Infinity,far=Infinity,over=-Infinity,under=Infinity;for(let i=2;i<position.length;i+=3){near=Math.max(near,position[i]);far=Math.min(far,position[i]);over=Math.max(over,position[i-1]);under=Math.min(under,position[i-1])}
 for(let i=0;i<position.length;i+=3){const s=(position[i+2]-far)/(near-far);out[i+1]=-size*(.012+.012*ramp(s,0,.5)+.014*(position[i+1]-under)/(over-under||1));out[i+2]=-.005*size*s}
 return out;
}
const TEETH=.8;
/** Colors for each point. Those that are there already may be on the graphics card, so they are written over. */
function tinted(mesh,c){const had=mesh.geometry.attributes.color;if(had?.array.length===c.length){had.array.set(c);had.needsUpdate=true}else mesh.geometry.setAttribute('color',new T.BufferAttribute(c,3))}
/** Our own teeth, moved. `add(mesh,name,array)` gives a mesh one more movement, `replace(mesh,name,array)` another way for one that it has. */
function ownTeeth(actor,head,{add,replace}){
 const teeth=actor.model.getObjectByName('mesh_teeth'),slots=teeth?.morphTargetDictionary;if(slots?.jawOpen==null)return null;
 const p=teeth.geometry.attributes.position,jaw=teeth.geometry.morphAttributes.position[slots.jawOpen].array,drop=head.geometry.morphAttributes.position[head.morphTargetDictionary.jawOpen].array;
 // The bone under the chin goes down less than the skin of the chin, and the teeth sit on the bone.
 const way=level(jaw,TEETH),down=lowered(p.array,way),flat=lowered(p.array,way,.0018),row=lowerRow(way),out=forward(p.array,way),small=tuck(p.array,way),dim=shadow(p.array,way,.88,.32);
 replace(teeth,'jawOpen',way);
 // What lies in the dark is as red as the cheek beside it. The side teeth stand in the shade of the corner of the mouth.
 const c=new Float32Array(p.array.length);shade(p.array,.98,.4,.1,.7).map((v,i)=>v*dim[i]).forEach((v,i)=>{const deep=1-ramp(v,.05,.3);for(let k=0;k<3;k++)c[3*i+k]=v*([1,.975,.925][k]*(1-deep)+deep*[1.3,.55,.5][k])});
 tinted(teeth,c);actor.materialOf(teeth).roughness=.5;
 const room=new Float32Array(p.array.length);add(teeth,PLACE,room);
 const mouth=Object.entries(head.morphTargetDictionary).filter(([n])=>/^(mouth|jaw)/.test(n)).map(([,i])=>i),weights=head.morphTargetInfluences;let version=-1,had=-1;
 return {
  // Sliders and a fitted face place the teeth anew each time.
  fit(){
   if(p.version===version)return false;
   for(let i=0;i<down.length;i++)p.array[3*i+1]-=down[i];
   const slim=narrow(actor.portrait?.form),far=clamp(behind(p.array,way,head.geometry.attributes.position.array,head.geometry.index.array,drop)-REACH,.001,.005);
   for(let i=0;i<down.length;i++){
    room[3*i+1]=down[i]-flat[i];room[3*i+2]=far*out[i]*(1-row[i]);p.array[3*i+2]+=.6*far*out[i]*row[i];
    for(let c=0;c<3;c++)p.array[3*i+c]+=small[3*i+c];
    const x=p.array[3*i];p.array[3*i]=x*(1-slim*row[i]*ramp(Math.abs(x),.004,.016));
   }
   p.needsUpdate=true;version=p.version;
   // Movements lie in a picture on the graphics card. It is made anew when the teeth stand elsewhere.
   if(Math.abs(far-had)<=2e-5)return false;had=far;teeth.geometry.dispose();return true;
  },
  pose(){let most=0;for(const i of mouth)most=Math.max(most,Math.abs(weights[i]));teeth.morphTargetInfluences[slots[PLACE]]=ramp(most,0,.12)},
  undo(){teeth.morphTargetInfluences[slots[PLACE]]=0},
  /** For a VRM file: the upper teeth stand in their place for good, which nobody sees behind closed lips. Its programs add a smile and a sound
   *  up, and with this movement in both of them the teeth came out of the mouth. */
  save(vrm){if(!vrm)return;for(let i=0;i<room.length;i++)p.array[i]+=room[i];room.fill(0);p.needsUpdate=true}
 };
}
/** `row`: the teeth of GNM, which come with the same questions as our own. */
export function liveMouth(actor,head,{add,replace,size,row=null}){
 row??=ownTeeth(actor,head,{add,replace});if(!row)return null;
 const {model}=actor,teeth=model.getObjectByName('mesh_teeth'),tongue=model.getObjectByName('mesh_tongue'),soft=tongue?.geometry.attributes.position;
 if(tongue){
  if(tongue.morphTargetDictionary?.jawOpen!=null){replace(tongue,'jawOpen',lying(soft.array,size));for(const n of TONGUE)add(tongue,n,new Float32Array(soft.array.length))}
  // The tongue is darker than the lip, or it flashes red when it goes up for a moment.
  const c=new Float32Array(soft.array.length);shade(soft.array,.38,.1,.05,.6).forEach((v,i)=>{for(let k=0;k<3;k++)c[3*i+k]=v*[.85,.5,.5][k]});tinted(tongue,c);actor.materialOf(tongue).roughness=.8;
 }
 const weights=head.morphTargetInfluences,at=n=>weights[head.morphTargetDictionary[n]]||0,lips=model.children.filter(o=>o.morphTargetDictionary?.mouthUpperUp!=null).map(o=>[o.morphTargetInfluences,o.morphTargetDictionary.mouthUpperUp]);
 let seen=-1,stood=[];
 /** Has the row moved against the tongue, by .2 mm or more? Only then does the tongue need new places, which takes some thousandths of a second. */
 const apart=row=>{let y=-9,z=-9;for(let i=0;i<soft.array.length;i+=3){y=Math.max(y,soft.array[i+1]);z=Math.max(z,soft.array[i+2])}const now=[row[0]-y,row[1]-z,row[2]],yes=!now.every((v,k)=>Math.abs(v-stood[k])<2e-4);if(yes)stood=now;return yes};
 return {
  fit(){
   const moved=row.fit();
   // The sliders place the tongue anew too. It has a count of its own: they do not shape the teeth of GNM.
   if(soft&&soft.version!==seen){for(let i=0;i<soft.array.length;i+=3){soft.array[i]*=.92;soft.array[i+2]+=.002}soft.needsUpdate=true;seen=soft.version}
   if(moved&&tongue&&(moved===true||apart(moved)))tongues(tongue,teeth);
  },
  /** After the face has its weights. */
  pose(){
   const more=lift((at('mouthSmileLeft')+at('mouthSmileRight'))/2,at('jawOpen'),rounded(at('mouthPucker'),at('mouthFunnel')),.08);
   if(more>0)for(const [a,i] of lips)a[i]=Math.min(1,a[i]+more);
   row.pose();
  },
  undo:row.undo,save:row.save
 };
}
