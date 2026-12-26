/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// node tools/costume/trousers.mjs: the whole trousers for below a coat that hangs. The files of the outfits
// leave out what a coat hides. Several outfits wear the same trousers and each hides another part, so together they
// have all of it. Writes web/trousers.outfit, without pictures: the picture comes from the outfit itself.
import * as T from 'three';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync,gzipSync} from 'node:zlib';
import {readOutfit,readFigure,fitPoints} from '../../src/garments.js';
import {readUnder} from '../../src/lining.js';
import {isLong} from '../../src/hanging.js';
const web=new URL('../../web/',import.meta.url),raw=n=>new Uint8Array(gunzipSync(readFileSync(new URL(n,web)))),parts=[],data=[],credits=[];
// Each file was made simpler on its own, so the triangles differ a little. A triangle of the next file is taken where
// the trousers so far leave a part of it open, seen on a body: a point more than 2 mm from their surface.
const figure=raw('f01.figure'),{base,skins}=readFigure(figure,'f01',JSON.parse(new TextDecoder().decode(figure.subarray(0,figure.indexOf(10)))).controls);
// The whole skin: the hips are in a file of their own.
const hips=readUnder(raw('under.skin'))[0],skin=Object.fromEntries(['owner','bone','weight','index'].map(k=>[k,[...skins[0][k],...hips[k]].map((v,i)=>k==='index'&&i>=skins[0].index.length?v+skins[0].owner.length:v)]));
const tri=new T.Triangle(),near=new T.Vector3(),open=(faces,[a,b,c])=>{
 const middle=a.clone().add(b).add(c).divideScalar(3);
 return [middle,...[a,b,c].map(p=>p.clone().lerp(middle,.35))].some(p=>!faces.some(([x,y,z])=>{if(Math.min(x.distanceToSquared(p),y.distanceToSquared(p),z.distanceToSquared(p))>.02)return false;tri.set(x,y,z).closestPointToPoint(p,near);return near.distanceToSquared(p)<4e-6}));
};
// What every outfit hides, the seat of the trousers most of all, comes from the body itself: its own skin, 14 mm further out.
const LOW=.45,HIGH=.97,OUT=.014;
const patch=(out,points,faces)=>{
 const place=v=>new T.Vector3().fromArray(base,3*v),normal=new Map(),ix=skin.index,own=skin.owner,first=new Map(own.map((v,i)=>[v,i])),v=new T.Vector3(),ray=new T.Ray(),bary=new T.Vector3();
 for(let t=0;t<ix.length;t+=3){const [a,b,c]=[0,1,2].map(k=>place(own[ix[t+k]])),n=b.sub(a).cross(c.sub(a));for(let k=0;k<3;k++){const o=own[ix[t+k]];normal.set(o,(normal.get(o)||new T.Vector3()).add(n))}}
 for(const n of normal.values())n.normalize();
 const covered=(p,n)=>{ray.origin.copy(p).addScaledVector(n,-.004);ray.direction.copy(n);return faces.some(([a,b,c])=>ray.intersectTriangle(a,b,c,false,v)&&v.distanceTo(p)<.09)},bare=new Map(),uvs=faces.map((_,i)=>[0,1,2].map(k=>out.uv.slice(2*out.index[3*i+k],2*out.index[3*i+k]+2)));
 // The picture goes on from the nearest triangle, but not far: it ends somewhere.
 const picture=p=>{let best=9,at;faces.forEach((f,i)=>{tri.set(...f).closestPointToPoint(p,near);const d=near.distanceToSquared(p);if(d<best){best=d;at=i}});tri.set(...faces[at]).closestPointToPoint(p,near).lerp(p,Math.min(1,.03/(Math.sqrt(best)||1)));tri.getBarycoord(near,bary);return [0,1].map(k=>bary.x*uvs[at][0][k]+bary.y*uvs[at][1][k]+bary.z*uvs[at][2][k])};
 const isBare=o=>{if(!bare.has(o)){const p=place(o);bare.set(o,p.y>LOW&&p.y<HIGH&&Math.abs(p.x)<.3&&!covered(p,normal.get(o)))}return bare.get(o)},made=new Map(),add=o=>{if(!made.has(o)){
   const n=normal.get(o),key='skin '+o,i=first.get(o);points.set(key,points.size);out.on.push(o,o,o);out.share.push(1,0,0);out.offset.push(...n.toArray().map(x=>OUT*x));for(const k of ['bone','weight'])out[k].push(...skin[k].slice(4*i,4*i+4));made.set(o,out.owner.length);out.owner.push(points.size-1);out.uv.push(...picture(place(o)))}return made.get(o)};
 for(let t=0;t<ix.length;t+=3){const f=[0,1,2].map(k=>own[ix[t+k]]);if(f.some(isBare)&&f.every(o=>base[3*o+1]>LOW-.03&&base[3*o+1]<HIGH+.03&&Math.abs(base[3*o])<.3))out.index.push(...f.map(add))}
};
const bytes=(T,a)=>Buffer.from(T.from(a).buffer);
for(const [name,from] of [['rehmanpolanski_viking_pants',['knight','swordsman','pirate']],['toigo_wool_pants',['santa','chef']]]){
 const points=new Map(),corners=new Map(),edges=new Map(),own=[],out={on:[],share:[],offset:[],bone:[],weight:[],owner:[],uv:[],index:[]};let scale,faces=[];
 for(const id of from){
  const {meta,parts}=readOutfit(raw('outfits/'+id+'.outfit'),id),p=parts.find(p=>p.name===name);
  scale??=p.scale;if(!credits.some(c=>c.name===name))credits.push(meta.credits.find(c=>c.name===name));
  // The same point has the same three points of the body and the same offset, to the millimetre, in every file.
  const row=(a,n,i)=>Array.from(a.subarray(n*i,n*i+n)),same=Array.from({length:p.on.length/3},(_,i)=>[...row(p.on,3,i),...row(p.offset,3,i).map(v=>Math.round(v*1e3))].join());
  const add=v=>{
   const i=p.owner[v],key=same[i];if(!points.has(key)){points.set(key,points.size);for(const [k,n] of [['on',3],['share',3],['offset',3],['bone',4],['weight',4]])out[k].push(...row(p[k],n,i))}
   const o=points.get(key),uv=row(p.uv,2,v),corner=o+'|'+uv.map(x=>Math.round(x*2048));if(!corners.has(corner)){corners.set(corner,out.owner.length);out.owner.push(o);out.uv.push(...uv)}
   return corners.get(corner);
  };
  const at=fitPoints(p,base),more=[],long=parts.find(p=>isLong(p.name)),mine=[];
  for(let t=0;t<p.index.length;t+=3){const v=[0,1,2].map(k=>p.index[t+k]),face=v.map(i=>new T.Vector3().fromArray(at,3*p.owner[i]));mine.push(face);if(faces.length&&!open(faces,face))continue;more.push(face);out.index.push(...v.map(add))}
  if(long){let hem=9;fitPoints(long,base).forEach((v,i)=>{if(i%3===1)hem=Math.min(hem,v)});own.push({id,hem,mine})}
  faces=[...faces,...more];console.log(id,more.length);
 }
 const cut=out.index.length/3;patch(out,points,faces);
 for(let t=0;t<out.index.length;t+=3)for(let k=0;k<3;k++){const e=[out.owner[out.index[t+k]],out.owner[out.index[t+(k+1)%3]]].sort((a,b)=>a-b).join();edges.set(e,(edges.get(e)||0)+1)}
 // Below the hem an outfit hides its trousers in the boots, and other boots hide another part. What only some of the
 // outfits have there comes last, in groups: `low` says how many corners each group has and who wears it.
 const groups=new Map(own.length?[[own.map(o=>o.id).join(),[]]]:[]),all=fitPoints({...out,scale},base);
 for(let t=0;t<out.index.length;t+=3){const v=out.index.slice(t,t+3),face=v.map(i=>new T.Vector3().fromArray(all,3*out.owner[i])),top=Math.max(...face.map(p=>p.y)),who=own.filter(o=>top>o.hem||!open(o.mine,face)).map(o=>o.id).join();if(!who)continue;groups.has(who)||groups.set(who,[]);groups.get(who).push(...v)}
 out.index=[...groups.values()].flat();const low=[...groups].map(([ids,list])=>[ids.split(','),list.length]);console.log(JSON.stringify(low));
 const twice=[...edges.values()].filter(n=>n>2).length;
 parts.push({name,slot:'bottom',points:points.size,vertices:out.owner.length,indices:out.index.length,low,scale,map:0,normal:0});
 data.push(bytes(Uint16Array,out.on),bytes(Float32Array,out.share),bytes(Float32Array,out.offset),bytes(Uint8Array,out.bone),bytes(Uint16Array,out.weight),bytes(Uint16Array,out.owner),bytes(Float32Array,out.uv),bytes(Uint16Array,out.index));
 console.log(name,points.size,'points',cut,'+',out.index.length/3-cut,'faces',[...edges.values()].filter(n=>n===1).length,'open edges',twice,'used by three faces');
}
const file=gzipSync(Buffer.concat([Buffer.from(JSON.stringify({version:1,id:'trousers',label:'Trousers',credits,hidden:0,pressed:0,parts})+'\n'),...data]),{level:9});
writeFileSync(new URL('trousers.outfit',web),file);console.log(file.length,'bytes');
