/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
// Eight bars, four phrases. No recorded dance tracks are loaded.
export const club=[
 ['Harbour salsa',104,'sasw'],['Night market',112,'wsps'],
 ['Neon locks',116,'plhl'],['Sidewalk shuffle',120,'frhw'],
 ['Swing exchange',108,'jgjp'],['Disco relay',132,'dfrs'],
 ['Party rewind',144,'ydpd'],['Carnival lights',144,'asdh'],
 ['Top rock rally',116,'fhfl'],['Ginga circle',132,'cgac'],
 ['Midnight crossover',116,'jslp'],['Festival finale',136,'rhay']
].map(([label,bpm,order])=>({id:'Club'+label.replace(/ (.)/g,(_,c)=>c.toUpperCase()),label,bpm,order,seconds:1920/bpm}));
export const routine=id=>club.find(c=>c.id===id);
export function addClub(menu){
 const group=document.createElement('optgroup');group.label='Club · 8 bars';
 for(const c of club)group.append(new Option(c.label+' · '+c.bpm+' BPM',c.id));
 menu.append(group);
}
// stride, lift, side, hip sway, twist, elbow spread, reach, accent, lean
const steps={
 s:[.23,.17,.09,.053,.29,.47,.4,.3,.02],
 a:[.15,.22,.17,.066,.21,.66,.52,.38,.03],
 w:[.18,.26,.21,.055,.14,.52,.28,.2,.1],
 p:[.08,.09,.13,.038,.36,.6,.61,.45,.06],
 l:[.11,.15,.08,.044,.22,.85,.76,.35,.08],
 h:[.17,.26,.18,.05,.31,.45,.51,.2,.19],
 f:[.29,.22,.22,.05,.19,.45,.26,.16,.1],
 r:[.42,.38,.02,.025,.2,.27,.43,.34,.14],
 j:[.3,.16,.18,.06,.27,.77,.29,.76,.02],
 g:[.31,.23,.11,.048,.38,.48,.57,.27,.09],
 d:[.09,.15,.17,.06,.27,.63,.28,1.25,.01],
 y:[.08,.12,.1,.034,.1,.84,.17,1.45,0],
 c:[.32,.23,.21,.075,.42,.43,.76,.32,.23]
};
export function dancer(actor){
 const joint=n=>actor.joints.get(n)[0],hips=joint('Hips');
 const local=new T.Quaternion(),inv=new T.Quaternion(),dir=new T.Vector3(),axis=new T.Vector3(0,1,0);
 const arms=['Left','Right'].map((side,i)=>({sign:i?-1:1,arm:joint(side+'Arm'),fore:joint(side+'ForeArm'),
   thigh:joint(side+'UpLeg'),shin:joint(side+'Leg'),foot:joint(side+'Foot'),rest:new T.Quaternion()}));
 // Rotate from the existing bone direction to preserve its authored twist.
 function aim(bone,x,y,z){
   bone.parent.getWorldQuaternion(local).premultiply(inv).invert();
   dir.set(x,y,z).normalize().applyQuaternion(local);
   axis.set(0,1,0).applyQuaternion(bone.quaternion);
   bone.quaternion.premultiply(local.setFromUnitVectors(axis,dir));
 }
 return (clip,t)=>{
  const beat=((t*clip.bpm/60)%32+32)%32,i=Math.floor(beat/8)%4;
  const code=clip.order[i],a=steps[code],b=steps[clip.order[(i+1)%4]];
  const blend=T.MathUtils.smoothstep(beat%8,7,8);
  const v=k=>a[k]+(b[k]-a[k])*blend;
  const p=beat*Math.PI,side=Math.sin(p),pulse=Math.sin(p)**2,turn=Math.sin(p/2);
  const lock=side+(Math.tanh(5*side)-side)*Math.sin(p/8)**2*Number(code==='l');
  const scale=actor.home.y/.92;
  hips.position.copy(actor.home);
  hips.position.x+=side*v(3)*scale;
  hips.position.y-=scale*(.012+.033*pulse);
  hips.rotateY(turn*v(4)*.48);
  joint('Spine').rotateX(v(8)*pulse).rotateZ(-side*v(3)*1.4);
  joint('Spine1').rotateY(-v(4)*lock);
  joint('Head').rotateX(.07*pulse).rotateY(.13*side);
  actor.model.getWorldQuaternion(inv).invert();
  let floor=Infinity;
  for(const {sign:s,arm,fore,thigh,shin,foot,rest} of arms){
    const lift=Math.max(0,-s*side)**2,accent=(code==='y'?Math.abs(turn):Math.max(0,s*turn))**2;
    const high=accent*v(7),swing=s*lock;
    aim(arm,s*(v(5)+.2*side*side),-.86+high+.22*swing,v(6)-.31*swing);
    aim(fore,s*(.18+.27*turn-.32*accent),-.18+high+.4*swing,.69+.22*side);
    foot.getWorldQuaternion(rest);
    const shift=-side*v(3)*1.18+s*lift*v(2);
    const step=lift*v(0),knee=.16+v(1)*lift+.11*pulse;
    aim(thigh,shift,-1,knee+step);
    aim(shin,shift,-1,step-knee);
    foot.quaternion.copy(shin.getWorldQuaternion(local).invert()).multiply(rest);
    actor.model.worldToLocal(foot.getWorldPosition(dir));
    floor=Math.min(floor,dir.y);
  }
  hips.position.y+=T.MathUtils.clamp(actor.home.y+arms[0].thigh.position.y-arms[0].shin.position.length()-arms[0].foot.position.length()+.007-floor,-.09,.09);
 };
}
