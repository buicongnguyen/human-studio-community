/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
import * as T from 'three';
import {unpack,supported,lineTop} from './body.js';
import {studioMaterial} from './studio-light.js';
import {evenEdges,hideCovered} from './tank-edge.js';

export function readSport(data,key,controls){
 const end=data.subarray(0,4096).indexOf(10);
 const fail=()=>{throw Error('Invalid sport outfit')};
 if(end<=0)fail();
 const meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 if(meta.version!==1||meta.key!==key||meta.controls.join()!==controls.join()||
    meta.parts.map(a=>a[0]).join()!=='body,base-top,shorts-denim,sneakers-white')fail();
 let at=end+1;
 function take(Type,n){
   const len=Type.BYTES_PER_ELEMENT*n;
   if(!Number.isSafeInteger(n)||n<=0||at+len>data.length)fail();
   const copy=new Type(Uint8Array.from(data.subarray(at,at+len)).buffer);at+=len;return copy;
 }
 const covered=take(Uint16Array,meta.covered);
 let stride=0;
 const parts=meta.parts.map(([id,n,len])=>{
   if(!Number.isInteger(n)||n>15000||len%3)fail();
   const index=take(Uint16Array,len),p=take(Float32Array,n*3),normal=take(Float32Array,n*3),
    uv=take(Float32Array,n*2),bone=take(Uint8Array,n*4),weight=take(Uint16Array,n*4);
   if(index.some(i=>i>=n)||bone.some(b=>b>=112)||![p,uv,normal].every(a=>a.every(Number.isFinite)))fail();
   for(let i=0;i<weight.length;i+=4)if(weight[i]+weight[i+1]+weight[i+2]+weight[i+3]!==65535)fail();
   const start=stride;stride+=p.length;
   return {id,n,start,index,p,normal,uv,bone,weight};
 });
 const deltas=take(Int16Array,2*controls.length*stride);
 if(at!==data.length||covered.length%3||covered.some(i=>i>=parts[0].n))fail();
 const {seam}=meta;
 if(!seam?.length||seam.some(([i,j])=>!Number.isInteger(i)||i<0||i>=parts[0].n||!Number.isInteger(j)||j<0))fail();
 return {covered,parts,deltas,stride,seam};
}

// Stretch the bottom 16 cm, then drape over the fitted waistband. Polar
// samples follow the shorts' height and hip width, not a fixed waist size.
export function drape(top,shorts,scale){
 const a=top.attributes.position,b=shorts.attributes.position;
 const low=top.boundingBox.min.y,high=shorts.boundingBox.max.y;
 const rings=[],z0=.022*scale;
 for(let i=0;i<b.count;i++){
   const y=b.getY(i),x=b.getX(i),z=b.getZ(i)-z0,r=Math.hypot(x,z);
   if(y>=low-.095*scale&&r>.05)rings.push([x/r,z/r,y,r]);
 }
 for(let i=0;i<a.count;i++){
   const x=a.getX(i),z=a.getZ(i)-z0;
   const h=(a.getY(i)-low)/scale;
   if(h>=.175)continue;
   const y=a.getY(i)-.05*scale*(1-T.MathUtils.smoothstep(h,.022,.175));
   const r=Math.hypot(x,z);
   if(!r)continue;
   let outside=r;
   for(const [u,v,yy,d] of rings){
     const cos=(x*u+z*v)/r;
     if(cos<.86)continue;
     outside=Math.max(outside,d+.015*scale-.36*scale*(1-cos)-.32*Math.abs(yy-y));
   }
   const ratio=1+(outside/r-1)*(1-T.MathUtils.smoothstep(y,high,high+.081*scale));
   const back=(1-T.MathUtils.smoothstep(Math.abs(x),.013,.064))*T.MathUtils.smoothstep(-z,.055,.1);
   const blend=1-T.MathUtils.smoothstep(h,.053,.175);
   a.setXYZ(i,x*ratio*(1+.012*blend),y,z0+z*ratio-.024*scale*back*blend);
 }
 a.needsUpdate=true;top.computeVertexNormals();top.computeBoundingBox();top.computeBoundingSphere();
}

// Relax the densely packed vertices at the fabric peaks. Smoothing depth
// alone leaves a tiny folded triangle where the mesh changes direction.
function smoothFabric(geo,scale){
 const p=geo.attributes.position.array,idx=geo.index.array;
 const sum=new Float32Array(p.length),counts=new Uint16Array(p.length/3);
 for(let pass=0;pass<3;pass++){
   sum.fill(0);counts.fill(0);
   for(let i=0;i<idx.length;i++){
     const a=idx[i],b=idx[i%3===2?i-2:i+1];
     counts[a]++;counts[b]++;
     for(let k=0;k<3;k++){
       sum[a*3+k]+=p[b*3+k];sum[b*3+k]+=p[a*3+k];
     }
   }
   for(let j=0;j<p.length;j+=3){
     const x=Math.abs(p[j])/scale,y=p[j+1]/scale,z=p[j+2]/scale;
     if(!counts[j/3]||z<.08||x>.154||y<1.07||y>1.36)continue;
     const w=.69*T.MathUtils.smoothstep(z,.08,.135)*(1-T.MathUtils.smoothstep(Math.abs(y-1.219),.061,.092))*
       (1-T.MathUtils.smoothstep(x,.112,.154));
     for(let k=j;k<j+3;k++)p[k]+=w*(sum[k]/counts[j/3]-p[k]);
   }
 }
}

export async function tank(actor,kit,style){
 const key=kit.id+kit.suffix,controls=actor.sliders;
 const {parts,covered,deltas,stride,seam}=readSport(await unpack(key+'.sport'),key,controls);
 const {model}=actor,old=model.getObjectByName('mesh_body'),bare=style.footwear==='bare';
 const shoe=model.getObjectByName('mesh_sneakers-white');
 const top=studioMaterial(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.79}));
 const shorts=studioMaterial(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.83}));
 const head=model.getObjectByName('mesh_head'),anchor=head.geometry.attributes;
 const materials=[old.material,top,shorts,shoe.material];
 if(seam.some(([,j])=>j>=anchor.position.count))throw Error('Wrong head');
 // The old fit still drives the face and skeleton. Only attach the new visible surfaces.
 for(const o of [...model.children])if(/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|sneakers-)/.test(o.name))o.removeFromParent();
 const visible=parts.slice(0,bare?3:4);
 const drawn=hideCovered(bare?parts[0].index:covered,parts[0],parts[1]),even=evenEdges(parts[1],kit.suffix?0:.0015);
 for(const [i,part] of visible.entries()){
   const {index,p,normal,uv,bone,weight}=part;
   const g=part.geo=new T.BufferGeometry();
   g.setIndex(new T.BufferAttribute(i?index:drawn,1));
   g.setAttribute('position',new T.BufferAttribute(p.slice(),3));
   // Preserve the bind normals: computeVertexNormals overwrites its buffer.
   // Reusing it as the next fit's padding direction makes every reset drift.
   g.setAttribute('normal',new T.BufferAttribute(normal.slice(),3));
   g.setAttribute('uv',new T.BufferAttribute(uv,2));
   g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(bone),4));
   g.setAttribute('skinWeight',new T.BufferAttribute(weight,4,true));
   const obj=new T.SkinnedMesh(g,materials[i]);
   obj.name='mesh_'+part.id;obj.frustumCulled=false;
   obj.bind(old.skeleton,old.bindMatrix);
   model.add(obj);actor.addSurface(obj);
 }
 const fit=actor.fit,apply=actor.applyStyle;
 actor.applyStyle=look=>{
   apply(look);top.color.set(look.shirt||kit.color||0x256b78);shorts.color.set(look.bottom||0x24304b);
 };
 const body=parts[0].geo.attributes;
 const hem=parts[2].p.reduce((y,v,i)=>i%3===1?Math.min(y,v):y,Infinity);
 for(const [i,j] of seam)for(const k of ['skinIndex','skinWeight']){
   for(let d=0;d<4;d++)body[k].setComponent(i,d,anchor[k].getComponent(j,d));
 }
 let last;
 actor.fit=profile=>{
   fit(profile);
   const stamp=JSON.stringify([profile,actor.portrait]);
   if(stamp===last)return;
   last=stamp;
   profile=supported(profile);
   const active=[];
   controls.forEach((name,i)=>{
     const w=profile[name];if(w)active.push([(2*i+Number(w>0))*stride,Math.abs(w)/2000000]);
   });
   const scale=1+(profile.height||0)*.00075;
   for(const {geo,p,start,normal} of visible){
     const pos=geo.attributes.position;
     for(let i=0;i<p.length;i++){
       let value=p[i];
       for(let k=0;k<active.length;k++)value+=deltas[active[k][0]+start+i]*active[k][1];
       pos.array[i]=value*scale;
     }
     if(pos===body.position)for(const [i,j] of seam)pos.copyAt(i,anchor.position,j);
     if(pos===body.position)for(let i=0;i<p.length;i+=3){
       const x=p[i],y=p[i+1],z=p[i+2],side=Math.sign(x);
       if(Math.abs(x)>.215)continue;
       // Compress only skin well inside the opaque front panel. Simplified
       // triangles can otherwise cut through its lining at large sizes.
       const hidden=(1-T.MathUtils.smoothstep(Math.abs(x),.107,.137))*
         (1-T.MathUtils.smoothstep(Math.abs(y-1.211),.049,.092))*T.MathUtils.smoothstep(z,.046,.103);
       pos.array[i+2]-=.016*hidden*scale;
       // A small clearance inside the leg opening. Keep the visible
       // silhouette below the hem; avoid shrinking the hands in A-pose.
       const depth=y-hem;
       const w=T.MathUtils.smoothstep(depth,-.005,.069)*(1-T.MathUtils.smoothstep(depth,.13,.18));
       pos.array[i]-=.14*(x-side*.1)*w*scale;
       pos.array[i+2]-=.13*(z-.018)*w*scale;
       const waist=T.MathUtils.smoothstep(depth,.115,.157)*(1-T.MathUtils.smoothstep(depth,.266,.35));
       pos.array[i]-=.158*x*waist*scale;
       pos.array[i+2]-=.173*(z-.012)*waist*scale;
     }
     if(geo===parts[1].geo)for(let i=0;i<p.length;i+=3){
       // Keep fabric above the coarser shoulder and torso triangles.
       const band=T.MathUtils.smoothstep(p[i+1]-hem,.21,.28);
       const underarm=T.MathUtils.smoothstep(Math.abs(p[i]),.075,.134)*(1-T.MathUtils.smoothstep(Math.abs(p[i+1]-1.2),.065,.12));
       const pad=((kit.suffix?.005:.0022)*band-.01*(1-band)+underarm*.007)*scale;
       for(let j=i;j<i+3;j++)pos.array[j]+=normal[j]*pad;
     }
     if(geo===parts[1].geo)lineTop(pos.array,scale,profile.support,true);
     pos.needsUpdate=true;
     geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();
     if(pos===body.position)for(const [i,j] of seam)body.normal.copyAt(i,anchor.normal,j);
   }
   smoothFabric(parts[1].geo,scale);
   even(parts[1].geo.attributes.position.array,parts[1].geo.attributes.normal.array,scale);
   drape(parts[1].geo,parts[2].geo,scale);
   actor.refreshSeat();
 };
 actor.applyStyle(style);actor.fit({});
 return actor;
}
