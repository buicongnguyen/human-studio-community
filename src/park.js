/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
export function park(scene){
 const blocks=[],dummy=new T.Object3D(),groups=new Map();
 let seed=401;
 function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 function add(type,x,y,z,w,h,d,color,spin=0){
   if(!groups.has(type))groups.set(type,[]);
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,spin,0);dummy.updateMatrix();
   groups.get(type).push([dummy.matrix.clone(),new T.Color(color)]);
 }
 const box=(...args)=>add('box',...args),ball=(...args)=>add('ball',...args);
 box(0,-.12,0,140,.2,140,0x96bc71);
 box(0,-.051,0,4,.1,41,0xedd6ae);box(0,-.055,-6,41,.1,4,0xedd6ae);
 for(const s of [-1,1]){
   box(2*s,-.02,0,.14,.04,40,0xffecca);
   box(0,-.03,-6+s*2,40,.04,.14,0xffecca);
   for(let i=-3;i<=3;i++){
     const z=i*5+1;
     if(Math.abs(z+6)<3)continue;
     const x=3*s;
     blocks.push([x,z,.46]);box(x,1.22,z,.1,2.45,.1,0x26444a);
     ball(x,2.54,z,.2,.25,.2,0xfff6c9);
     box(x,2.79,z,.38,.07,.38,0x204043);
   }
 }
 for(let i=0;i<155;i++){
   const x=rnd()*51-25.5,z=rnd()*51-25.5;
   if(Math.abs(x)<5||Math.abs(z+6)<3||Math.abs(x)<7&&Math.abs(z)<10)continue;
   const h=1.6+rnd()*1.6;
   blocks.push([x,z,.61]);add('trunk',x,h*.5,z,.17,h,.17,0x6f4c34);
   const pink=i%5===0;
   ball(x,h+.72,z,1.46,1.6,1.46,pink?0xe69899:0x387966);
   ball(x-.56,h+1.53,z,1.26,1.32,1.23,pink?0xffbcbc:0x65a16a);
   ball(x+.58,h+1.34,z,1.08,1.21,1.3,pink?0xffd3cc:0x92b95c);
   ball(x,.01,z,1.48,.04,1.19,0x69995b);
 }
 for(const z of [3,-1,-13,12]){
   const x=z>0?4:-4;
   for(let k=-2;k<=2;k++){
    box(x+k*.12,.46,z,.106,.09,2,0xad653a);
    if(k%2===0)blocks.push([x,z+k*.4,.64]);
   }
   for(const s of [-1,1])box(x,.23,z+s*.8,.46,.45,.08,0x25414a);
   for(let k=0;k<3;k++)box(x+Math.sign(x)*.27,.61+.15*k,z,.09,.12,2,0x965633);
 }
 for(let i=0;i<440;i++){
   const x=(i%2?1:-1)*(2.26+rnd()*.45),z=rnd()*38-19;
   if(Math.abs(z+6)<2.3)continue;
   ball(x,.09,z,.21,.17,.21,0x50845a);
   ball(x,.24,z,.071,.063,.071,[0xffad46,0xfffae1,0xea7569][i%3]);
 }
 for(let i=0;i<48;i++){
   const a=i*Math.PI/24,h=3+rnd()*11;
   box(33*Math.sin(a),h/2,33*Math.cos(a),4,h,5,i%2?0xf7d6b2:0x789999,a);
   ball(54*Math.sin(a),-4,54*Math.cos(a),15,10+rnd()*11,14,0x6f9e98);
 }
 for(const [type,list] of groups){
   const geo=type==='box'?new T.BoxGeometry():type==='ball'?new T.IcosahedronGeometry(1,0):new T.CylinderGeometry(.8,1,1,7);
   const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial(),list.length);
   list.forEach(([mat,c],i)=>{mesh.setMatrixAt(i,mat);mesh.setColorAt(i,c)});scene.add(mesh);
 }
 return blocks;
}
