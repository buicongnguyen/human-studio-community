/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {MathUtils} from 'three';

// Each slider ends inside the range of real adult faces, so any mix stays a person.
export const faceGroups={
 'Face':{width:'Face width',length:'Face length',jaw:'Jaw width',round:'Jaw roundness',taper:'Slim lower face'},
 'Cheeks':{cheekbones:'Cheekbones',cheeks:'Cheek fullness'},
 'Chin':{chin:'Chin length',chinOut:'Chin forward',chinWide:'Chin width'},
 'Eyes':{eyes:'Eye width',open:'Eye opening',tilt:'Eye tilt',brows:'Brow height',arch:'Brow arch',browTurn:'Brow angle'},
 'Nose':{nose:'Nose width',bridge:'Nose bridge',noseOut:'Nose forward',tip:'Nose tip height',noseLong:'Nose length'},
 'Mouth':{mouth:'Mouth width',lips:'Lip fullness',upper:'Upper lip',lower:'Lower lip',corners:'Mouth corners',mouthUp:'Mouth height'}
};
// Whole shapes to start from. Every slider can go on from there.
export const faceStarts={
 Soft:{round:60,cheeks:55,jaw:-55,open:50,browTurn:-85,brows:20,lips:35,bridge:-25,corners:55,tip:25},
 Oval:{length:35,width:-35,taper:60,cheekbones:30,jaw:-45,browTurn:-50,corners:30,noseLong:-15,nose:-25},
 Heart:{taper:100,cheekbones:70,chinWide:-70,jaw:-60,tilt:45,browTurn:-35,upper:35,tip:45,nose:-35,open:35,corners:35},
 Defined:{cheekbones:100,cheeks:-100,jaw:25,chinOut:50,bridge:60,arch:70,tilt:50,browTurn:-20,nose:-30,lips:25},
 Round:{width:70,round:100,cheeks:100,length:-65,chin:-50,nose:20,open:35,browTurn:-70,corners:40},
 Strong:{jaw:100,chinWide:90,chinOut:70,chin:35,brows:-35,browTurn:-20,bridge:60,cheekbones:40,length:25}
};
export const faceControls=Object.values(faceGroups).flatMap(g=>Object.keys(g));
const finer=['taper','cheekbones','cheeks','chinOut','chinWide','tilt','arch','browTurn','noseOut','tip','noseLong','upper','lower','corners','mouthUp'];
const step=MathUtils.smoothstep,clamp=MathUtils.clamp;

export function readFace(face){
 if(!face||typeof face!=='object'||Array.isArray(face))throw Error('Invalid face');
 const result={};
 for(const [key,v] of Object.entries(face)){
  if(!faceControls.includes(key)||!Number.isFinite(v)||Math.abs(v)>100)throw Error('Invalid face');
  if(v)result[key]=v;
 }
 return result;
}
// The sliders add to what a photo measured. Both together have a limit too.
export function mergeFace(portrait,face){
 if(!face||!Object.values(face).some(Boolean))return portrait;
 const v=key=>(face[key]||0)/100,out={...portrait};
 for(const key of ['width','length'])out[key]=clamp((portrait?.[key]||0)+.05*v(key),-.08,.08);
 for(const key of ['nose','mouth','eyes','lips','brows'])out[key]=clamp((portrait?.[key]||0)+v(key),-1.3,1.3);
 out.form=Object.fromEntries(['jaw','round','chin','bridge','open',...finer].map(key=>[key,v(key)]));
 return out;
}
// Lowest point of the front of the chin, as a distance below the eyes.
export function chinDepth(p,eyeY){
 let low=0;
 for(let i=0;i<p.length;i+=3){
  const down=eyeY-p[i+1];
  if(Math.abs(p[i])<.012&&p[i+2]>.108&&down>low&&down<.15)low=down;
 }
 return low;
}
// The open edge at the bottom of the head, where the neck of the body continues.
export function neckEdge(p,index,eyeY){
 const ids=new Map(),own=[],edges=new Map();
 for(let i=0;i<p.length;i+=3){
  const key=[0,1,2].map(k=>Math.round(p[i+k]*1e5)).join();
  if(!ids.has(key))ids.set(key,i);
  own.push(ids.get(key));
 }
 for(let i=0;i<index.length;i+=3)for(let k=0;k<3;k++){
  const a=own[index[i+k]],b=own[index[i+(k+1)%3]];
  if(a===b)continue;
  const key=a<b?a+'/'+b:b+'/'+a;edges.set(key,(edges.get(key)||0)+1);
 }
 const ring=new Set();
 for(const [key,n] of edges)if(n===1)for(const i of key.split('/').map(Number)){
  // It climbs at the sides and back. The other open edges, eyes and mouth, are at the front.
  const down=eyeY-p[i+1];if(down>.1||down>.06&&p[i+2]<.06)ring.add(i);
 }
 return [...ring];
}
// How far each point of the head may move: 0 at the neck edge, 1 from 25 mm away.
export function neckHold(p,index,eyeY,reach=.025){
 const ring=neckEdge(p,index,eyeY),hold=new Float32Array(p.length/3).fill(1);
 for(let i=0;i<p.length;i+=3){
  if(eyeY-p[i+1]<.03)continue;
  let d=1;
  for(const j of ring)d=Math.min(d,(p[i]-p[j])**2+(p[i+1]-p[j+1])**2+(p[i+2]-p[j+2])**2);
  hold[i/3]=step(Math.sqrt(d),0,reach);
 }
 return hold;
}
// Smooth, wide fields in meters, fading before the ring where head and neck meet.
const bell=(a,b)=>Math.exp(-a*a-b*b);
export function formShift(form,x,down,z,chin,out,part='head'){
 const ax=Math.abs(x),side=Math.sign(x);
 out[0]=out[1]=out[2]=0;
 const front=step(z,.064,.123);
 if(form.tilt)out[1]+=form.tilt*.0026*clamp((ax-.032)/.015,-1,1)*bell(down/.013,(ax-.032)/.022)*front;
 if(form.arch)out[1]+=form.arch*.0026*(1-2*Math.min(1,Math.abs(ax-.036)/.018))*bell((down+.021)/.011,(ax-.034)/.026)*front;
 if(form.browTurn)out[1]+=form.browTurn*.0032*clamp((ax-.034)/.018,-1,1)*bell((down+.021)/.012,(ax-.032)/.026)*front;
 // Teeth and tongue go up and down with the mouth.
 if(form.mouthUp)out[1]+=form.mouthUp*.003*bell((down-.072)/.018,x/.036)*(part==='head'?front:1);
 // Lashes and brows belong to the eyes and follow nothing below them.
 if(part!=='head')return out;
 if(form.taper)out[0]-=side*form.taper*.0048*(1-(1-Math.min(ax/.055,1))**2)*step(down,.045,chin-.012)*(1-step(down,chin,chin+.045))*step(z,-.01,.05);
 if(form.cheekbones){
  const t=form.cheekbones*bell((down-.028)/.013,(ax-.053)/.018)*step(z,.02,.07);
  out[0]+=side*.0026*t;out[1]+=.0008*t;out[2]+=.0024*t;
 }
 if(form.cheeks){const t=form.cheeks*bell((down-.056)/.019,(ax-.046)/.018)*step(z,.03,.08);out[0]+=side*.0034*t;out[2]+=.0028*t}
 if(form.chinOut)out[2]+=form.chinOut*.0045*bell((down-chin+.012)/.017,x/.026)*step(z,.07,.11);
 if(form.chinWide)out[0]+=side*form.chinWide*.0036*(1-(1-Math.min(ax/.02,1))**2)*bell((down-chin+.008)/.018,Math.max(0,ax-.02)/.016)*step(z,.05,.1);
 if(form.noseOut)out[2]+=form.noseOut*.0036*bell((down-.036)/.013,x/.014)*step(z,.108,.132);
 if(form.tip)out[1]+=form.tip*.0028*bell((down-.038)/.011,x/.014)*step(z,.108,.132);
 if(form.noseLong)out[1]-=form.noseLong*.0032*bell((down-.042)/.014,x/.021)*front;
 if(form.corners)out[1]+=form.corners*.0026*bell((down-.072)/.009,(ax-.025)/.009)*front;
 if(form.jaw||form.round){
  const deep=step(z,-.01,.03),across=(end)=>1-(1-Math.min(ax/end,1))**2;
  out[0]+=side*form.jaw*.0045*across(.06)*step(down,.036,.07)*(1-step(down,chin-.012,chin+.045))*deep;
  out[0]+=side*form.round*.004*across(.038)*step(down,chin-.045,chin-.014)*(1-step(down,chin,chin+.045))*deep;
 }
 if(form.chin)
  out[1]-=form.chin*.0035*step(down,.084,chin-.002)*(1-step(down,chin+.002,chin+.034))*(1-step(ax,.02,.07))*step(z,.03,.09);
 if(form.bridge){
  const a=x/.0125,b=(down-.012)/.026,t=Math.max(0,1-a*a-b*b)**2;
  out[2]+=form.bridge*.0024*t*step(z,.1,.135);
 }
 return out;
}
// Eyes open or close a little along the path of the blink. The blink itself gets longer or
// shorter by the same amount, so closed eyes still meet.
export const LID=.12;
export function openLids(target,lids,open){
 for(const {rest,attr} of lids){
  for(let i=0;i<rest.length;i++){
   target[i]-=open*LID*rest[i];
   attr.array[i]=rest[i]*(1+open*LID);
  }
  attr.needsUpdate=true;
 }
}
