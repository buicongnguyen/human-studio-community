/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// A dress without straps for the women of the Studio. The fitted tank top stays complete in the background and
// follows the body. What is worn is cut from it, and the tailor adds the skirt, the belt and the trimming.
import * as T from 'three';
import {cutGarment} from './cut.js';
import {tailor} from './tailor.js';

/** `actor` already wears the tank top and the shorts. */
export function gown(actor,design,{small=false}={}){
 const {model}=actor,find=n=>model.children.find(o=>o.name.startsWith('mesh_'+n)),body=find('body'),top=find('base-top'),shorts=find('shorts-denim'),shoes=find('sneakers-'),full=top.geometry;
 const {bones,boneInverses}=body.skeleton,joint=n=>new T.Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b=>b.name===n)].clone().invert());
 const arm=joint('LeftArm'),s=arm.x,arms=bones.map(b=>{for(let p=b;p;p=p.parent)if(/^(Left|Right)(Arm|ForeArm|Hand)/.test(p.name))return 1;return 0});
 // The upper edge runs from one arm to the other, a little higher in front of the chest than behind.
 const edge=(x,z)=>arm.y-design.edge*s+.1*s*T.MathUtils.smoothstep(z,0,.5*s)*(1-.45*Math.exp(-((x/(.16*s))**2)))
  // On the back it covers the place where the straps of the tank top begin: there is no skin below them.
  +.11*s*T.MathUtils.smoothstep(-z,.05*s,.4*s);
 const heights=g=>{const p=g.attributes.position;return Array.from({length:p.count},(_,i)=>edge(p.getX(i),p.getZ(i))-p.getY(i))};
 const cut=cutGarment(full,[heights(full)]);top.geometry=cut.geo;
 // Skin well below the edge is covered on all sides. The arms stay.
 const g=body.geometry,p=g.attributes.position,under=heights(g),low=full.boundingBox.min.y+.1,ix=actor.wholeSkin,keep=[];
 const hidden=i=>{let a=0;for(let k=0;k<4;k++)a+=arms[g.attributes.skinIndex.getComponent(i,k)]*g.attributes.skinWeight.getComponent(i,k);return a<.12&&under[i]>.045&&p.getY(i)>low};
 for(let t=0;t<ix.length;t+=3)if(!(hidden(ix[t])&&hidden(ix[t+1])&&hidden(ix[t+2])))keep.push(ix[t],ix[t+1],ix[t+2]);
 g.setIndex(new T.BufferAttribute(new ix.constructor(keep),1));
 const costume=tailor(actor,{...design,cut:true},{top,bottom:shorts,shoes,body,head:find('head'),hair:find('hair-')},{small});
 for(const mesh of costume.meshes){model.add(mesh);actor.addSurface(mesh)}
 actor.costume=costume;
 const fit=actor.fit,apply=actor.applyStyle,dispose=actor.dispose;let last;
 actor.fit=profile=>{
  fit(profile);
  const stamp=JSON.stringify([profile,actor.portrait]);
  if(stamp===last)return;
  last=stamp;cut.follow();costume.refit();actor.refreshSeat();
 };
 // The colors of the tank top do not reach the dress.
 actor.applyStyle=look=>{apply(look);top.material.color.set(0xffffff);shorts.material.color.set(design.under)};
 actor.dispose=()=>{for(const t of costume.textures)t.dispose();full.dispose();dispose()};
 actor.applyStyle({});actor.fit({});
 return actor;
}
