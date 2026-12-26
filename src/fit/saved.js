/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import {readPortrait,features,tints} from '../face-measure.js';
import {packLattice,readLattice} from './lattice.js';
/** For GLB and VRM files of a face whose depth came from people.js. */
export const CREDIT='Depth of a face fitted to one photo: from a table made from GNM Head v4, Copyright 2026 Google LLC, Apache License 2.0 (https://github.com/google/GNM), changed for Human Studio Community';

// A fitted face as plain settings, so that the editor can build the same head again.
// It holds measurements, colors and faint skin detail. The photo is never part of it.
const SHAPE={chin:7.2,lipY:4.2,noseY:2.6,nose:2.1,mouth:3.4,lips:1.45,eye:1.35,lid:.62,tilt:1,brow:6.4,arch:1.4,tip:1.25};
const HAIR={cover:[0,2],center:[-.008,.008],spread:[.95,1.17],length:[.124,.648],crown:[0,.012],lower:[-3,40]};
const PATCHES={left:51,right:51,forehead:61,nose:29,upper:21,lower:21};
const COLORS='skin cheek forehead nose upper lower iris brow root hair shine liner shadow'.split(' ');
const own=(o,key)=>Object.hasOwn(o,key);
function number(v,low,high){
 // A hair's breadth over a limit is rounding, not a changed file.
 if(!Number.isFinite(v)||v<low-1e-6||v>high+1e-6)throw Error('Invalid face fit');
 return v;
}
const list=(v,n,low,high)=>{
 if(!Array.isArray(v)||v.length!==n)throw Error('Invalid face fit');
 return v.map(x=>number(x,low,high));
};
const flag=v=>{if(typeof v!=='boolean')throw Error('Invalid face fit');return v};
const color=v=>{if(typeof v!=='string'||!/^#[a-f0-9]{6}$/i.test(v))throw Error('Invalid face fit');return v};
const colors=(from,keys)=>Object.fromEntries(keys.filter(k=>own(from,k)).map(k=>[k,color(from[k])]));
const pack=values=>btoa(String.fromCharCode(...new Uint8Array(values.buffer,values.byteOffset,values.length)));
function unpack(text,n){
 if(typeof text!=='string'||text.length>5600)throw Error('Invalid face fit');
 const bytes=Int8Array.from(atob(text),c=>c.charCodeAt(0));
 if(bytes.length!==n*n||bytes.some(v=>Math.abs(v)>8))throw Error('Invalid face fit');
 return bytes;
}
const round=v=>Math.round(v*1e6)/1e6;
const rounded=v=>Array.isArray(v)?v.map(round):typeof v==='number'?round(v):v;
export function packFit(row,strength){
 const {c:{views,...c},usual,hair,appearance:a,ref}=row,basic={},shape={};
 for(const k of ['width','length',...features])if(own(ref.fit,k))basic[k]=round(ref.fit[k]);
 for(const [k,v] of Object.entries(c))shape[k]=rounded(v);
 const groom=!hair.valid?{valid:false,pulled:false,lift:hair.lift}:Object.fromEntries(
  ['valid','pulled','lift','color','curtains','fringe',...Object.keys(HAIR)].map(k=>[k,rounded(hair[k])]));
 return readFit({v:1,strength,shape,...(views?{views:{v:1,shape:packLattice(views),...usual&&{usual:true}}}:{}),basic,colors:colors(ref.colors||{},tints),hair:groom,
  look:{enabled:a.enabled,amount:a.amount,detail:a.detail,makeup:a.makeup,density:round(a.density),contrast:round(a.contrast),
   hasHair:a.hasHair,hasIris:a.hasIris,palette:a.palette,overrides:a.overrides,
   patches:Object.fromEntries(Object.entries(a.patches).map(([k,{values}])=>[k,pack(values)]))}});
}
// The freer shape: from three photos, or `usual` from one photo and people.js. Versions of this page without it leave it away, and show the rest of the same face.
function readViews(v){
 if(v?.v!==1)throw Error('Invalid face fit');
 readLattice(v.shape);return {v:1,shape:v.shape,...own(v,'usual')&&flag(v.usual)&&{usual:true}};
}
// Only known fields and sizes come through, also from a project file or edited storage.
export function readFit(f){
 if(f?.v!==1||!f.shape||!f.basic||!f.hair||!f.look?.palette||!f.look.patches)throw Error('Invalid face fit');
 const shape={arc:list(f.shape.arc,13,-6,6)};
 for(const [k,limit] of Object.entries(SHAPE))shape[k]=number(f.shape[k],-limit,limit);
 for(const k of ['retain','retainCore'])if(own(f.shape,k))shape[k]=number(f.shape[k],0,1);
 const hair={valid:flag(f.hair.valid),pulled:flag(f.hair.pulled),lift:number(f.hair.lift,0,6)};
 if(hair.valid){
  for(const [k,range] of Object.entries(HAIR))hair[k]=number(f.hair[k],...range);
  hair.color=color(f.hair.color);
  hair.curtains=list(f.hair.curtains,2,0,.096);hair.fringe=list(f.hair.fringe,33,-1.5,.1);
 }else hair.pulled=false;
 const l=f.look,look={enabled:flag(l.enabled),hasHair:flag(l.hasHair),hasIris:flag(l.hasIris)};
 for(const k of ['amount','detail','makeup','density','contrast'])look[k]=number(l[k],0,1);
 look.palette=colors(l.palette,COLORS);look.overrides=colors(l.overrides||{},COLORS);
 if(Object.keys(look.palette).length!==COLORS.length)throw Error('Invalid face fit');
 look.patches={};
 for(const [k,n] of Object.entries(PATCHES))if(own(l.patches,k)){unpack(l.patches[k],n);look.patches[k]=l.patches[k]}
 const basic=readPortrait(f.basic);for(const k of tints)delete basic[k];
 return {v:1,strength:number(f.strength,0,1),shape,...(own(f,'views')?{views:readViews(f.views)}:{}),basic,colors:colors(f.colors||{},tints),hair,look};
}
// Back to what the fitting code works with.
export function openFit(f){
 const patches=Object.fromEntries(Object.entries(f.look.patches).map(([k,text])=>[k,{n:PATCHES[k],values:unpack(text,PATCHES[k])}]));
 return {c:{...structuredClone(f.shape),...(f.views?{views:readLattice(f.views.shape)}:{})},...f.views?.usual&&{usual:true},hair:structuredClone(f.hair),ref:{fit:{...f.basic},colors:{...f.colors}},
  appearance:{...f.look,palette:{...f.look.palette},overrides:{...f.look.overrides},patches}};
}
// The fitted face replaces the colors and shape set by hand. Clothes and body stay.
export function withFit(style,fit){
 const {portrait,face,skin,iris,lips,blush,hair,haircut,...rest}=style;
 return {...rest,...(fit.hair.pulled?{haircut:'ponytail01'}:{}),fit};
}
