/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The teeth and gums of GNM Head v4 (Copyright 2026 Google LLC, Apache License 2.0, https://github.com/google/GNM) in the mouths of the
// grown-ups. web/gnm.teeth holds them, changed by tools/face/teeth.py. The tongue stays our own.
// One rule for every head, also with other face sliders and with a face from a photo: the edge of the upper lip says how high the teeth
// stand, the lower lip how far back, the eyes how large the head is, and the corners of the lips how wide the row is. The lower row sits
// on the jaw as one piece, which turns as in GNM and goes a little farther than the chin of this head.
// Only full heads get them. The light ones of phones and children keep the teeth that they have. live-face.js calls this.
import * as T from 'three';
import {unpack} from './body.js';
import {releaseImage} from './finish.js';
import {FULL} from './fine-mouth.js';
import {behind,REACH} from './live-mouth.js';
const {smoothstep:ramp,clamp}=T.MathUtils,mm=.001;

/** For saved files. */
export const CREDIT='Teeth and gums: from GNM Head v4, Copyright 2026 Google LLC, Apache License 2.0 (https://github.com/google/GNM), changed for Human Studio Community';
let once=null;
export const teethData=()=>once??=unpack('gnm.teeth').then(readTeeth).catch(err=>{once=null;throw err});
/** One movement of the jaw for the points that sit on it: `m` holds three rows of a turn and a shift. */
export function carried(at,m,on){const out=new Float32Array(at.length);for(let i=0;i<at.length;i+=3)if(on[i/3])for(let r=0;r<3;r++)out[i+r]=m[4*r]*at[i]+m[4*r+1]*at[i+1]+m[4*r+2]*at[i+2]+m[4*r+3]-at[i+r];return out}
/** The form of the file is described in tools/face/teeth.py. Places and ways are in mm from the middle of the line where the lips meet. */
export function readTeeth(bytes){
 const line=bytes.indexOf(10),{step,points,triangles,eyes,tips,jaw}=JSON.parse(new TextDecoder().decode(bytes.subarray(0,line))),n=(bytes.length-line-1)/2,low=bytes.subarray(line+1,line+1+n),high=bytes.subarray(line+1+n);
 let next=0;
 const row=count=>{let v=0;const out=new Int32Array(count);for(let i=0;i<count;i++,next++){const z=low[next]|high[next]<<8;out[i]=v+=z&1?-(z+1>>1):z>>1}return out};
 const three=make=>{const out=new Float32Array(3*points);for(let c=0;c<3;c++)row(points).forEach((v,i)=>{out[3*i+c]=make(v)});return out};
 const at=three(v=>v*step),index=Uint16Array.from(row(3*triangles)),color=three(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),lower=Uint8Array.from(row(points));
 return {points,eyes,tips,at,index,color,lower,moves:Object.fromEntries(Object.entries(jaw).map(([name,m])=>[name,carried(at,m,lower)]))};
}
/** Points of a full head. Pairs of upper and lower lip where they meet, from the middle to both sides, the corners, the chin, the skin beside
 *  the lower teeth, and the cheeks beside the corners. */
const MEET=[558,695,558,695,569,570,2789,2790,571,551,2791,2774],CORNERS=[556,2777],CHIN=1724,JAWS=[424,2651],CHEEKS=[563,2782],
/** The edge of the upper lip, from the middle to 12 mm on both sides. With thin lips the first of a pair is the lowest, with thick ones the second. */
EDGE=[[554,558],[553,557],[2775,2788],[549,569],[2771,2789],[548,562],[2769,2780],[547,561],[2770,2781],[550,571],[2772,2791]];
/** The mouth of GNM is so wide, and its chin goes so far when the jaw is fully open, in mm. Our skin moves a little more than the size of the
 *  head says. BACK: the front teeth stand back as far as f and v need it; the last ones stay at the cheeks, or a dark gap opens beside them. */
const WIDE=47.36,FALL=30.5,SKIN=1.042,ROOM=24.8,ROW=68.5,DEEP=13,BACK=[-18,-5];
/** The lower row goes so much farther than the chin. In GNM the lower lip covers it when people speak. Ours goes down a little too far, and single
 *  white teeth stood on it in o, a, in songs and in surprise, most of all from the side. */
export const DEEPER=1.4;
/** So far the upper front teeth stand under the edge of the upper lip in a calm face, in mm. People have 2 to 4, the mean head of GNM .9.
 *  With that one saw only the points of the teeth while our heads speak, with dark between them. */
export const UNDER=2.2;
const highest=p=>{let top=0,back=0;for(let i=0;i<p.length;i+=3){if(p[i+1]>p[top+1])top=i;if(p[i+2]<p[back+2])back=i}return [top,back]},tall=(p,[a,b])=>Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2]);
const known=new WeakMap();
/** A head in the ordinary form of its person, before any slider: how far its eyes are apart, and the way from the top to the back of the skull,
 *  which no slider of the face moves. The file comes later, and by then somebody may be taller. */
export function remember(head){
 if(!head||known.has(head))return;const {bones,boneInverses}=head.skeleton,p=head.geometry.attributes.position.array,ends=highest(p),[a,b]=['LeftEye','RightEye'].map(n=>new T.Vector3().setFromMatrixPosition(new T.Matrix4().copy(boneInverses[bones.findIndex(b=>b.name===n)]).invert()));
 known.set(head,{eyes:a.distanceTo(b),ends,was:tall(p,ends)});
}
/** Where the mouth of a head is and how large: `head` are its points in metres, `eyes` the distance between the eyes of the ordinary form,
 *  `grown` how much taller the person is now. The first number of `size` is across the face. */
export function seat(head,eyes,grown,data){
 const at=[0,0,0];for(const i of MEET)for(let c=0;c<3;c++)at[c]+=head[3*i+c]/MEET.length;
 // The row is as wide as the head is large, and goes half of the way with a wide or a small mouth. In a laugh the cheeks go out by some mm, on every
 // head the same, and the upper row may not be wider than that. A slim chin leaves less room for the lower row: `low`.
 const s=eyes/mm/data.eyes*grown,across=([a,b])=>Math.abs(head[3*b]-head[3*a])/mm,wide=Math.min(Math.sqrt(s*across(CORNERS)/WIDE),(1.26*across(CHEEKS)+14.4)/ROW);
 at[1]=EDGE.reduce((a,p)=>a+Math.min(...p.map(i=>head[3*i+1])),0)/EDGE.length-(UNDER+data.tips)*s*mm;
 // How far the corners of the lips lie behind their middle: 12 mm in GNM, only 6 on some of our heads. So much the row comes forward beside the
 // front teeth, in mm: `flat`.
 const deep=(head[3*MEET[0]+2]+head[3*MEET[1]+2]-head[3*CORNERS[0]+2]-head[3*CORNERS[1]+2])/2/mm/s;
 return {at,size:[wide,s,s],low:clamp(across(JAWS)/ROOM/s,.65,1),flat:clamp(.45*(DEEP-deep),0,2.6)};
}
const OUT=new T.Vector3(0,-.35,.94);
/** Deep in the mouth light comes only from in front, through the lips. The lamps cast no shadow there: the one behind the head made the back teeth
 *  shine like metal. So the darker a point is, the more its surface is turned to the lips. Saved files keep that. */
export function toLips(g){
 const n=g.attributes.normal,c=g.attributes.color,v=new T.Vector3();
 for(let i=0;i<n.count;i++){v.fromBufferAttribute(n,i).lerp(OUT,1-ramp(Math.max(c.getX(i),c.getY(i),c.getZ(i)),.12,.7)).normalize();n.setXYZ(i,v.x,v.y,v.z)}
 n.needsUpdate=true;
}
/** How much light comes in between lips that opened by so much, in metres. Calm lips are not quite closed at their corners: with the full light
 *  the teeth there were white dots. */
export const lit=open=>.05+.95*ramp(open,.0001,.0009);
/** Puts the row into the place of the old one: the mesh stays, its form is new. `head` has the movements of the natural face already. Gives back what
 *  live-mouth.js asks of a row of teeth, or null for a head that is not one of ours. */
export function gnmTeeth(actor,head,data){
 const mesh=actor.model.getObjectByName('mesh_teeth'),slots=head.morphTargetDictionary,place=head.geometry.attributes.position,shapes=head.geometry.morphAttributes.position;
 if(!mesh||!data||place.count!==FULL)return null;remember(head);
 const {eyes,ends,was}=known.get(head),drop=shapes[slots.jawOpen].array,chin=Math.hypot(...drop.subarray(3*CHIN,3*CHIN+3))/mm/(FALL*eyes/mm/data.eyes);
 const old=mesh.geometry,g=new T.BufferGeometry(),n=data.points,names=Object.keys(data.moves),bone=old.attributes.skinIndex.getX(0),attribute=(name,array,size)=>g.setAttribute(name,new T.BufferAttribute(array,size));
 const joint=new Uint8Array(4*n),share=new Float32Array(4*n);for(let i=0;i<4*n;i+=4){joint[i]=bone;share[i]=1}
 g.name=old.name;g.setIndex(new T.BufferAttribute(data.index.slice(),1));attribute('position',new Float32Array(3*n),3);attribute('normal',new Float32Array(3*n),3);attribute('color',data.color.slice(),3);attribute('skinIndex',joint,4);attribute('skinWeight',share,4);
 g.morphTargetsRelative=true;g.morphAttributes.position=names.map(name=>Object.assign(new T.BufferAttribute(new Float32Array(3*n),3),{name}));
 // The sliders of the body need not shape the old row any more. Whoever holds its weights may go on writing them.
 (actor.unworn??=new Set()).add(old);old.dispose();mesh.geometry=g;mesh.morphTargetDictionary=Object.fromEntries(names.map((name,i)=>[name,i]));mesh.morphTargetInfluences=names.map(()=>0);mesh.boundingBox=mesh.boundingSphere=null;mesh.userData.from='GNM';
 // One white point in the place of the old picture: without any picture the graphics card would need a new program, and the page would stand still.
 const material=actor.materialOf(mesh),picture=material.map;if(picture){material.map=Object.assign(new T.DataTexture(new Uint8Array(4).fill(255),1,1),{needsUpdate:true});picture.dispose();releaseImage(picture.image)}
 material.roughness=.36;material.color.set(0xffffff);
 const turn=data.moves.jawOpen.map(v=>v*mm*chin*DEEPER),p=g.attributes.position;let version=-1,wide=0;
 // How far each movement of the head opens the lips: the mean of the pairs in the middle.
 const opens=shapes.map(({array:a})=>{let sum=0;for(let k=0;k<MEET.length;k+=2)sum+=a[3*MEET[k]+1]-a[3*MEET[k+1]+1];return 2*sum/MEET.length}),weights=head.morphTargetInfluences;
 return {
  // Sliders and a fitted face move the lips, and the teeth go with them. The answer: how high and how far in front the row stands, and how large it is.
  fit(){
   if(place.version===version)return false;version=place.version;
   const grown=tall(place.array,ends)/was,{at,size,low,flat}=seat(place.array,eyes,grown,data),row=p.array;
   for(let i=0;i<row.length;i++)row[i]=at[i%3]+data.at[i]*size[i%3]*mm;
   // As far behind the lower lip as the sounds f and v need it. In GNM it is nearer: there the lip of a smile lay 2 to 3 mm deep on the teeth, and our heads differ by 2 mm.
   const now=behind(row,turn,place.array,head.geometry.index.array,drop),far=Number.isFinite(now)?clamp(REACH+.0006-now,-.001,.004):0;
   for(let i=0;i<row.length;i+=3){
    const z=data.at[i+2];row[i+2]-=far*ramp(z,...BACK);if(data.lower[i/3]){row[i]=at[0]+data.at[i]*size[0]*mm*low;continue}
    // Behind a flat mouth the row bends sooner than the lips: from the side one saw a dark hole between the pointed tooth and the far corner.
    const out=flat*size[1]*mm*ramp(-z,6,13)*(1-ramp(-z,18,34));row[i+2]+=out;row[i]+=.35*out*Math.sign(data.at[i]);
   }
   p.needsUpdate=true;
   // How far the parts go does not depend on the place, only on the width of the row. The ways lie in a picture on the graphics card, which is made anew.
   if(Math.abs(size[0]/grown-wide)>=.002){
    wide=size[0]/grown;names.forEach((name,m)=>{const to=g.morphAttributes.position[m].array,from=data.moves[name],k=mm*(name==='jawOpen'?chin*DEEPER:SKIN);for(let i=0;i<to.length;i++)to[i]=from[i]*k*(i%3?size[1]/grown:wide)});
    g.dispose();g.computeVertexNormals();toLips(g);
   }
   (g.boundingBox??=new T.Box3()).setFromBufferAttribute(p);g.boundingBox.getBoundingSphere(g.boundingSphere??=new T.Sphere());
   return [at[1],at[2]-far,.024*size[1]];
  },
  /** After the face has its weights: in a closed mouth it is dark. */
  pose(){let open=0;for(let k=0;k<weights.length;k++)if(weights[k])open+=weights[k]*opens[k];material.color.setScalar(lit(open))},
  undo(){},
  /** A file has the full colors and no empty picture. */
  save(){material.color.set(0xffffff);material.map?.dispose();material.map=null;material.needsUpdate=true;actor.model.userData.teeth=CREDIT}
 };
}
