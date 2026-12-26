/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Long clothes that hang on the body. As it comes, the skirt of a kimono is fixed to the shins, so it moves like two
// trouser legs and the feet come through. Here it hangs from the hips like cloth: strings of joints all around, held
// together sideways, pulled down by their weight. Two things push it from within. Each place of the cloth has a place on
// the legs, `go`, where they would take it if it was fixed to them: the cloth never comes further in than that, so it lies
// on a leg that comes forward and hangs free behind it. And the legs, the feet and the floor are solid bodies, for a leg
// that crosses to the other side. The joints only turn, so saved files move the same way. Grown-ups only, see natural.js.
import * as T from 'three';
import {bounce} from './secondary-motion.js';
import {asMade,asWorn,change,setCover,firstWeights} from './weights.js';
import {LateBone} from './late.js';
const {smoothstep:ramp,clamp,lerp}=T.MathUtils,H=1/60,LAP=1/90,MANY=20,ROUNDS=4,RUB=.25,SIDE=.2,STIFF=.75,GRAVITY=9.8,OVER=.4,BACK=.008,MORE=2,leg=/^(Hips|(Left|Right)(UpLeg|Leg|Foot|ToeBase))/;
const feel={off:{drag:30,keep:3},natural:{drag:7,keep:1.5},extra:{drag:4.5,keep:1},super:{drag:2.6,keep:.6}};
// Looked at in motion, one by one. The robes of the angel and the mage stay as they are: the hips come through. So does the
// short tunic of the knight: it ends on the thigh, and a raised one comes out below it.
const tried=/^(mindfront_(kimono|cardigan_long_open_front)|punkduck_winter_coat)$/;
/** Is this one of the garments that hang? By the name of the part in the file of the outfit. */
export const isLong=name=>tried.test(name.replace(/^mesh_wear-/,''));
/** Is it a skirt, a robe or a long coat? Its cloth goes across the middle between the legs, and does so near its hem or halfway to the knee, which trousers never do. */
export function isSkirt(p,index,{hip,knee,mid=0,size=1}){
 let low=9,across=0;for(let i=1;i<p.length;i+=3)low=Math.min(low,p[i]);
 if(low>hip-.2*size)return false;
 for(let t=0;t<index.length;t+=3){const v=[index[t],index[t+1],index[t+2]],y=v.reduce((s,i)=>s+p[3*i+1]/3,0);if(y>Math.max(low+.1*size,hip-.27*size)||y<knee-.05*size)continue;const x=v.map(i=>p[3*i]-mid);if(Math.min(...x)<0&&Math.max(...x)>0)across++}
 return across>=4;
}
// What the cloth touches. Six tubes: thigh, shin and foot of both sides. Each is a row of numbers: both ends, the way to the
// front and to the left of that part of the leg, and both radii. A skirt does not fall in between two legs, it lies over
// both. So the thighs count as one body together with the room between them, and the shins as well.
const LEGS=['Left','Right'].flatMap(s=>[[s,'UpLeg','Leg',.09,.07],[s,'Leg','Foot',.07,.055]]),WIDE=14,BODIES=[[0,3],[1,4],[2,2],[5,5]],hit={x:0,y:0,z:0,d:0,r:0,fx:0,fy:0,fz:0,sx:0,sy:0,sz:0};
/** From the nearest place of the tubes `a` and `b`, or of the room between them, to a point: way, distance, radius, front and side there. */
export function nearest(t,a,b,x,y,z){
 a*=WIDE;b*=WIDE;
 let dx=t[a+3]-t[a],dy=t[a+4]-t[a+1],dz=t[a+5]-t[a+2],k=((x-t[a])*dx+(y-t[a+1])*dy+(z-t[a+2])*dz)/(dx*dx+dy*dy+dz*dz||1);k=k<0?0:k>1?1:k;
 let px=t[a]+k*dx,py=t[a+1]+k*dy,pz=t[a+2]+k*dz,r=t[a+12]+k*(t[a+13]-t[a+12]),s=0;
 if(a!==b){
  dx=t[b+3]-t[b];dy=t[b+4]-t[b+1];dz=t[b+5]-t[b+2];k=((x-t[b])*dx+(y-t[b+1])*dy+(z-t[b+2])*dz)/(dx*dx+dy*dy+dz*dz||1);k=k<0?0:k>1?1:k;
  const gx=t[b]+k*dx-px,gy=t[b+1]+k*dy-py,gz=t[b+2]+k*dz-pz;s=((x-px)*gx+(y-py)*gy+(z-pz)*gz)/(gx*gx+gy*gy+gz*gz||1);s=s<0?0:s>1?1:s;
  px+=s*gx;py+=s*gy;pz+=s*gz;r+=s*(t[b+12]+k*(t[b+13]-t[b+12])-r);
 }
 hit.x=x-px;hit.y=y-py;hit.z=z-pz;hit.d=Math.sqrt(hit.x*hit.x+hit.y*hit.y+hit.z*hit.z);hit.r=r;
 hit.fx=t[a+6]+s*(t[b+6]-t[a+6]);hit.fy=t[a+7]+s*(t[b+7]-t[a+7]);hit.fz=t[a+8]+s*(t[b+8]-t[a+8]);hit.sx=t[a+9]+s*(t[b+9]-t[a+9]);hit.sy=t[a+10]+s*(t[b+10]-t[a+10]);hit.sz=t[a+11]+s*(t[b+11]-t[a+11]);
 return hit;
}
export function hanging(actor){
 const {model,joints}=actor,body=model.getObjectByName('mesh_body');if(!body)return;
 const {bones,boneInverses}=body.skeleton,names=bones.map(b=>b.name),at=n=>new T.Vector3().setFromMatrixPosition(new T.Matrix4().copy(boneInverses[names.indexOf(n)]).invert()),bone=n=>joints.get(n)?.[0]??bones[names.indexOf(n)];
 if(['Hips','LeftUpLeg','RightUpLeg','LeftLeg','LeftFoot','LeftToeBase','Head'].some(n=>names.indexOf(n)<0))return;
 let size,hip,knee;const look=()=>{size=(at('Head').y-at('LeftToeBase').y)/1.5;hip=at('LeftUpLeg');knee=at('LeftLeg')};look();
 const mid=at('Hips').x,hips=bone('Hips'),hipsBack=boneInverses[names.indexOf('Hips')],v=new T.Vector3(),u=new T.Vector3(),q=new T.Quaternion();
 const cloths=model.children.filter(g=>g.isSkinnedMesh&&g.visible&&isLong(g.name)&&isSkirt(g.geometry.attributes.position.array,g.geometry.index.array,{hip:hip.y,knee:knee.y,mid,size}));if(!cloths.length)return;
 // The legs as tubes that get thinner, as thick as the skin of this body. Another body shape is measured again.
 const tubes=['Left','Right'].flatMap(s=>[['UpLeg','Leg'],['Leg','Foot'],['Foot','ToeBase']].map(([a,b])=>({a:bone(s+a),b:bone(s+b),rest:[at(s+a),at(s+b)],line:[at(s+a),at(s+b)],side:s,off:[a,b].map(n=>boneInverses[names.indexOf(s+n)]),foot:a==='Foot',own:RegExp('^'+s+a),r0:0,r1:0})));
 // A foot is a tube along the sole, from the heel to the tip of what it wears.
 const shoe=t=>{
  const mine=RegExp('^'+t.side+'(Foot|Toe)'),x=[],z=[],y=[];
  for(const o of model.children){if(!o.isSkinnedMesh||!o.visible||cloths.includes(o))continue;const {position:p,skinIndex:I,skinWeight:W}=o.geometry.attributes,is=o.skeleton.bones.map(b=>mine.test(b.name));
   for(let i=0;i<p.count;i++){let w=0;for(let k=0;k<4;k++)if(is[I.getComponent(i,k)])w+=W.getComponent(i,k);if(w>.9){x.push(p.getX(i));y.push(p.getY(i));z.push(p.getZ(i))}}}
  const a=at(t.side+'Foot'),b=at(t.side+'ToeBase'),end=(l,f)=>l.sort((a,b)=>a-b)[Math.floor(f*(l.length-1))];if(!x.length){t.r0=.045*size;t.r1=.04*size;t.line=t.rest;return}
  const half=clamp((end(x,.97)-end(x,.03))/2,.03*size,.07*size),cx=(end(x,.97)+end(x,.03))/2,low=end(y,0);
  t.r0=t.r1=half;t.rest[0].set(lerp(a.x,cx,.5),Math.max(low+half,a.y-.05*size),end(z,0)+half);t.rest[1].set(cx,Math.max(low+.8*half,b.y),end(z,1)-half);t.line=t.rest;
 };
 // What the cloth hides goes along with it. Around the hips the legs take over at another height in the skin and in the
 // trousers than in the cloth: they would come through, or push it out like a shelf. So there they do it like the cloth,
 // which begins with nothing at the hips and takes until close to the knee.
 const above=()=>hip.y+.035*size,ours=y=>ramp(above()-.05*size-y,0,OVER*size),led=new WeakSet(),hidden=/^mesh_(under-(skin|cloth)$|wear-.*pants)/;
 const lead=()=>{
  for(const mesh of model.children){const g=mesh.geometry;if(!hidden.test(mesh.name)||led.has(g))continue;led.add(g);
   const p=g.attributes.position,{skinIndex:I,skinWeight:W}=firstWeights(g),label=mesh.skeleton.bones.map(b=>b.name),mine=label.map(n=>/^(Left|Right)(UpLeg|Leg|Foot|Toe)/.test(n)),[hipAt,left,right]=['Hips','LeftUpLeg','RightUpLeg'].map(n=>label.indexOf(n)),index=new Uint16Array(4*p.count),weight=new Float32Array(4*p.count);
   for(let i=0;i<p.count;i++){
    const sum=new Map();let legs=0;for(let k=0;k<4;k++){const b=I.getComponent(i,k),w=W.getComponent(i,k);if(w)sum.set(b,(sum.get(b)||0)+w);if(mine[b])legs+=w}
    const x=p.getX(i),y=p.getY(i),c=y>above()+.1*size?0:over(x,y,p.getZ(i)),want=legs+c*(ours(y)-legs);
    if(Math.abs(want-legs)>.005){const rest=1-legs,side=ramp(x-mid,-.05*size,.05*size);
     if(want<legs)sum.set(hipAt,(sum.get(hipAt)||0)+legs-want);else for(const [b,w] of sum)if(!mine[b])sum.set(b,w*(1-want)/rest);
     if(legs>.05)for(const [b,w] of sum)if(mine[b])sum.set(b,w*want/legs);else;else for(const [b,s] of [[left,side],[right,1-side]])sum.set(b,(sum.get(b)||0)+(want-legs)*s)}
    const best=[...sum].sort((a,b)=>b[1]-a[1]).slice(0,4),all=best.reduce((s,e)=>s+e[1],0)||1;best.forEach(([b,w],k)=>{index[4*i+k]=b;weight[4*i+k]=w/all})}
   change(g,{skinIndex:new T.BufferAttribute(index,4),skinWeight:new T.BufferAttribute(weight,4)},true)}
 };
 /** How much of the cloth is over this place, seen from the middle of the body: 0 in the opening of a coat. */
 const over=(x,y,z,fade=1e-6)=>{const a=Math.atan2(x-mid,z-hip.z)/(2*Math.PI)*MANY,l=Math.floor(a),f=a-l;let c=0;for(const {there,low} of all)if(y>low)c=Math.max(c,ramp(y,low,low+fade)*((1-f)*there[(l%MANY+MANY)%MANY]+f*there[((l+1)%MANY+MANY)%MANY]));return c};
 // The thighs are drawn a little thinner than they are. So a deep bend of the hip does not show them.
 // More so where the cloth covers them, and less in the opening of a coat. Boots most of all, they stick out.
 // Trousers that end in boots go in there well below the edge, or their end sticks out in points when a knee bends. The skin
 // in them goes in with them. The inner sides of the thighs stay: no cloth lies on them, and the opening of a coat shows them.
 const BOOTS=2,PANTS=1,SKIN=3,kind=mesh=>/^mesh_shoes-.*boots/.test(mesh.name)?BOOTS:/pants/.test(mesh.name)?PANTS:mesh.name==='mesh_under-skin'?SKIN:0,drawn=new WeakMap(),SINK=.16;let shaft=-1,whole=false;
 /** By how much, for the way `v` from the middle of tube `i` to a place of the mesh. */
 const thin=(what,i,f,x,y,z)=>{const c=(what===BOOTS?.2:.12)*over(x,y,z,.02*size);if(i%3)return c+(what===PANTS||what===SKIN&&whole?.35*(1-ramp(y,shaft-.015*size,shaft+.005*size)):0);
  const inner=(i?v.x:-v.x)/(v.length()||1);return (SINK*(1-ramp(f,.7,1))+c)*ramp(f,-.15,.1)*(1-ramp(inner,.2,.8)*(1-ramp(f,.3,.7)))};
 const sink=()=>{
  if(!model.children.some(mesh=>(hidden.test(mesh.name)||kind(mesh)===BOOTS)&&drawn.get(mesh)!==mesh.geometry.attributes.position.version))return;
  shaft=-1;whole=false;for(const mesh of model.children)if(mesh.visible){if(kind(mesh)===PANTS)whole=true;if(kind(mesh)===BOOTS){const p=mesh.geometry.attributes.position;for(let i=0;i<p.count;i++)shaft=Math.max(shaft,p.getY(i))}}
  for(const mesh of model.children){const what=kind(mesh);if(!hidden.test(mesh.name)&&what!==BOOTS||drawn.get(mesh)===mesh.geometry.attributes.position.version)continue;
   // By the joints that it came with: the soft parts give it more of them.
   const p=mesh.geometry.attributes.position,{skinIndex:I,skinWeight:W}=firstWeights(mesh.geometry),label=mesh.skeleton.bones.map(b=>b.name);if(what===PANTS)tuck(mesh);
   for(const [n,t] of tubes.entries()){if(t.foot)continue;const [a,b]=t.rest,mine=label.map(l=>t.own.test(l));for(let i=0;i<p.count;i++){let w=0;for(let k=0;k<4;k++)if(mine[I.getComponent(i,k)])w+=W.getComponent(i,k);if(w<.01)continue;
    u.subVectors(b,a);v.fromBufferAttribute(p,i).sub(a);const f=v.dot(u)/u.lengthSq();v.addScaledVector(u,-f);const less=w*thin(what,n,f,p.getX(i),p.getY(i),p.getZ(i));if(less)p.setXYZ(i,p.getX(i)-less*v.x,p.getY(i)-less*v.y,p.getZ(i)-less*v.z)}}
   p.needsUpdate=true;drawn.set(mesh,p.version)}
 };
 // Whole trousers were never made to go below just this coat. Where they come closer than 6 mm to it, as it was made, they go in. The inner side of a cloth of two layers does not count.
 const tuck=pants=>{
  const cell=.05*size,key=(x,y,z)=>x+99*(y+999*z),of=i=>Math.floor(i/cell),near=new Map(),p=pants.geometry.attributes.position,c=new T.Vector3(),least=.006*size;
  for(const mesh of cloths){const {position:q,normal:n}=mesh.geometry.attributes;for(let i=0;i<q.count;i++){if(n.getX(i)*(q.getX(i)-mid)+n.getZ(i)*(q.getZ(i)-hip.z)<0)continue;const k=key(of(q.getX(i)),of(q.getY(i)),of(q.getZ(i)));near.get(k)?.push([q,n,i])??near.set(k,[[q,n,i]])}}
  // More than once: after a move another point of the coat can be the nearest.
  for(let i=0;i<p.count;i++)for(let again=0;again<3;again++){v.fromBufferAttribute(p,i);let best=cell*cell,at;const [X,Y,Z]=[of(v.x),of(v.y),of(v.z)];
   for(let x=X-1;x<=X+1;x++)for(let y=Y-1;y<=Y+1;y++)for(let z=Z-1;z<=Z+1;z++)for(const e of near.get(key(x,y,z))||[]){const d=c.fromBufferAttribute(e[0],e[2]).distanceToSquared(v);if(d<best){best=d;at=e}}
   if(!at)break;u.fromBufferAttribute(at[1],at[2]);const out=v.dot(u)-c.fromBufferAttribute(at[0],at[2]).dot(u)+least;if(out<=1e-4)break;v.addScaledVector(u,-out);p.setXYZ(i,v.x,v.y,v.z)}
 };
 // The legs with what they wear. The skin below the clothes is a mesh of its own, which comes a moment later.
 const worn=()=>model.children.filter(o=>o.isSkinnedMesh&&o.visible&&!cloths.includes(o)&&!/^mesh_(head|hair|fringe|eyes|cornea|teeth|tongue|brows|lashes|glasses|costume|weapon)/.test(o.name));
 const wide=()=>{
  const seen=tubes.map(()=>Array.from({length:PARTS},()=>[[],[],[]]));for(const t of tubes)if(!t.foot)[t.a,t.b].forEach((b,i)=>t.rest[i].copy(at(b.name)));
  for(const mesh of worn()){const p=mesh.geometry.attributes.position,{skinIndex:I,skinWeight:W}=firstWeights(mesh.geometry),owner=mesh.skeleton.bones.map(b=>tubes.findIndex(t=>!t.foot&&t.own.test(b.name)));
   for(let i=0;i<p.count;i++){let k=0;for(let j=1;j<4;j++)if(W.getComponent(i,j)>W.getComponent(i,k))k=j;const t=owner[I.getComponent(i,k)];if(!(t>=0))continue;
    const [a,b]=tubes[t].rest;u.subVectors(b,a);const f=v.fromBufferAttribute(p,i).sub(a).dot(u)/u.lengthSq();if(f<.08||f>.95)continue;v.addScaledVector(u,-f).divideScalar(drawn.get(mesh)===p.version?1-thin(kind(mesh),t,f,p.getX(i),p.getY(i),p.getZ(i)):1).toArray().forEach((x,j)=>seen[t][Math.floor(f*PARTS)][j].push(x))}}
  // The flesh is more behind the bones than before them, and a knee is thinner than a thigh. So each tube has its own line, and gets as thick as the leg is there.
  const part=(l,f)=>l.sort((a,b)=>a-b)[Math.floor(f*(l.length-1))],line=(l,add=0)=>{const n=l.length;if(!n)return [0,0];let x=0,y=0,xx=0,xy=0;for(const [f,z] of l){x+=f;y+=z;xx+=f*f;xy+=f*z}const m=n>1?(n*xy-x*y)/(n*xx-x*x):0,c=(y-m*x)/n,up=add*Math.max(0,...l.map(([f,z])=>z-c-m*f));return [c+up,c+m+up]};
  tubes.forEach((t,i)=>{if(t.foot)return shoe(t);const parts=seen[i].map((l,n)=>[(n+.5)/PARTS,l]).filter(([,l])=>l[0].length>3),mid=[0,1,2].map(j=>line(parts.map(([f,l])=>{const s=[...l[j]];return [f,(part(s,.03)+part(s,.97))/2]})));
   t.line=t.rest.map((r,e)=>r.clone().add(u.set(mid[0][e],mid[1][e],mid[2][e])));
   const [x,y]=line(parts.map(([f,l])=>[f,part(l[0].map((_,n)=>Math.hypot(...[0,1,2].map(j=>l[j][n]-lerp(mid[j][0],mid[j][1],f)))),.93)]),.7);t.r0=x||.06*size;t.r1=y||.06*size});
 };const PARTS=6;
 /** How far the first `rows` joints of the string `x` are inside of the straight line from the waist to a place further down which holds the cloth out: down to the row `last` at the knees, and below them the next one. `p`: the `many` places that hold it, `at`: where the string begins, `out`: the ways outwards, from `from` on. */
 const dents=new Float64Array(12),taut=(p,x,at,many,last,rows,out,from)=>{
  dents.fill(0);for(let r=1;r<rows;r++){const k=at+3*r,o=from+3*r;for(let j=r+1;j<many;j++){const f=r/j,e=at+3*j;let d=0;for(let a=0;a<3;a++)d+=(p[at+a]+f*(p[e+a]-p[at+a])-x[k+a])*out[o+a];if(d>dents[r])dents[r]=d;if(j>=last)break}}
  return dents};
 const all=cloths.map(mesh=>lattice(mesh));
 function lattice(mesh){
  const g=mesh.geometry,p=g.attributes.position,old={i:g.attributes.skinIndex,w:g.attributes.skinWeight},label=mesh.skeleton.bones.map(b=>b.name),n=p.count,carried=new Float32Array(n);
  for(let i=0;i<n;i++)for(let k=0;k<4;k++)if(leg.test(label[old.i.getComponent(i,k)]))carried[i]+=old.w.getComponent(i,k);
  // From just above the joints of the legs down to the hem. A hem in the air ends there.
  const lowest=()=>{let end=9;for(let i=0;i<n;i++)if(carried[i]>.5)end=Math.min(end,p.getY(i));return end};let top=above(),end=lowest();const band=.07*size;
  const rows=clamp(Math.round((top-end)/(.105*size)),2,9),wide=rows+1,cz=hip.z,angle=i=>Math.atan2(p.getX(i)-mid,p.getZ(i)-cz)/(2*Math.PI)*MANY,mine=[];for(let i=0;i<n;i++)if(carried[i]>.5&&p.getY(i)<top+band)mine.push(i);
  const nodes=Array.from({length:MANY},()=>Array.from({length:wide},()=>[]));// Which points of the cloth say where each joint is.
  for(const i of mine){const a=angle(i),r=(top-p.getY(i))/(top-end)*rows;for(const c of [Math.floor(a),Math.floor(a)+1]){const x=1-Math.abs(a-c);for(const y of [Math.floor(r),Math.floor(r)+1]){const w=x*(1-Math.abs(r-y));if(y>=0&&y<=rows&&w>.02)nodes[(c%MANY+MANY)%MANY][y].push([i,w*w])}}}
  // Where a coat is open there is no cloth, and nothing holds both edges together. `out` is the way outwards, x and z.
  const there=nodes.map(c=>c.filter(l=>l.length).length>rows*.5),list=nodes.map((points,c)=>({there:there[c],points,at:[],way:[],bones:[],out:[Math.sin(c/MANY*2*Math.PI),Math.cos(c/MANY*2*Math.PI)],rest0:new T.Quaternion()}));
  const skeleton={bones:[...mesh.skeleton.bones],inverses:[...mesh.skeleton.boneInverses]},first=[];// The same matrices as the body has, not copies: another body shape moves the joints.
  for(const [c,s] of list.entries()){first.push(skeleton.bones.length);let parent=hips;for(let r=0;r<rows;r++){const b=new LateBone();b.name='Cloth_'+(c+1)+'_'+(r+1);if(s.there){parent.add(b);parent=b;s.bones.push(b);skeleton.bones.push(b);skeleton.inverses.push(new T.Matrix4())}}}
  const index=new Uint16Array(4*n),weight=new Float32Array(4*n),hipAt=label.indexOf('Hips');
  for(let i=0;i<n;i++){
   const sum=new Map(),add=(b,w)=>w>1e-4&&sum.set(b,(sum.get(b)||0)+w),y=p.getY(i),hold=ramp(y,top,top+band);
   for(let k=0;k<4;k++){const b=old.i.getComponent(i,k),w=old.w.getComponent(i,k),mineToo=leg.test(label[b])&&carried[i]>.5;if(!mineToo){add(b,w);continue}
    // Over the hips the cloth goes with the hips, and no longer with one of the legs.
    if(y>=top){add(b,w*hold);add(hipAt,w*(1-hold));continue}
    const a=angle(i),low=Math.floor(a),f=a-low,at=clamp((top-y)/(top-end)*rows,0,rows-.001),r=Math.floor(at),d=at-r-.5,to=d<0?r-1:r+1,m=to<0||to>=rows?0:Math.abs(d);let l=(low%MANY+MANY)%MANY,h=(l+1)%MANY,x=1-f;if(!there[l])x=0;if(!there[h])x=1;if(!there[l]&&!there[h]){add(hipAt,w);continue}
    for(const [c,s] of [[l,x],[h,1-x]])if(s>0){add(first[c]+r,w*s*(1-m));if(m)add(first[c]+to,w*s*m)}}
   const best=[...sum].sort((a,b)=>b[1]-a[1]).slice(0,4),t=best.reduce((s,e)=>s+e[1],0)||1;best.forEach(([b,w],k)=>{index[4*i+k]=b;weight[4*i+k]=w/t});
  }
  const made=new T.Skeleton(skeleton.bones,skeleton.inverses);change(g,{skinIndex:new T.BufferAttribute(index,4),skinWeight:new T.BufferAttribute(weight,4)});mesh.bind(made,mesh.bindMatrix);
  // The body under the clothes goes along with the upper faces only, so the legs get joints of their own.
  const whole=g.index,upper=[];for(let t=0;t<whole.count;t+=3){const v=[0,1,2].map(k=>whole.getX(t+k));if(v.every(i=>[0,1,2,3].every(k=>index[4*i+k]<label.length)))upper.push(...v)}
  setCover(g,new T.BufferAttribute(new whole.array.constructor(upper),1));
  // Places of the joints, now and one step before, string after string from the top to the hem. `held`: it lies on something.
  // `rest`: where they were made. `long`: how far from the one above. `far`: from the one beside. `room`: how close to each of the four bodies.
  // `go` and `out`: the place on the legs and the way outwards there, for this step, and for this picture and the one before.
  // `share`: how much the hips, the thighs and the shins have of it. `sag`: what the weight does to the shape it was made in.
  const N=MANY*wide,row=()=>new Float64Array(3*N),cloth={mesh,list,rows,wide,there:there.map(Number),low:end,now:row(),old:row(),way:row(),seen:row(),flow:row(),rest:row(),go:row(),go0:row(),go1:row(),out:row(),out0:row(),out1:row(),sag:row(),base:new Float64Array(3*MANY*(wide+MORE)),round:new Float64Array(N),air:new Float64Array(MANY*(wide+MORE)),dent:new Float64Array(MANY*(wide+MORE)),press:new Float64Array(N),near:new Float64Array(2*MANY*(wide+MORE)),sole:new Float64Array(6*N),share:new Float64Array(5*MANY*(wide+MORE)),comes:new Float64Array(N),deep:new Float64Array(N),shin:new Uint8Array(N),held:new Uint8Array(N),long:new Float64Array(N),far:new Float64Array(N),room:new Float64Array(4*N),spare:new Float64Array(2*N),away:new Uint8Array(4*N),dispose:()=>made.dispose()};
  // How close cloth may come to a leg that pushes it out. Further away near the feet, for the ankles.
  const free=y=>size*lerp(.035,.1,ramp(knee.y+.1*size-y,0,.4*size));
  cloth.measure=still=>{
   top=above();end=cloth.low=lowest();cloth.bends=Math.ceil((top-knee.y)/(top-end)*rows);cloth.drop=Array.from({length:wide},(_,r)=>hip.y-lerp(top,end,r/rows));
   for(const [c,s] of list.entries()){
    s.at=s.points.map((l,r)=>{const y=lerp(top,end,r/rows);if(!l.length)return null;const m=new T.Vector3();let w=0;for(const [i,k] of l){w+=k;m.x+=k*p.getX(i);m.z+=k*p.getZ(i)}return m.multiplyScalar(1/w).setY(y)});
    s.at.forEach((a,r)=>{s.at[r]=a??(s.at.slice(0,r).reverse().find(Boolean)??s.at.slice(r).find(Boolean))?.clone().setY(lerp(top,end,r/rows))??new T.Vector3(mid,lerp(top,end,r/rows),cz)});
    s.way=s.at.slice(1).map((a,r)=>a.clone().sub(s.at[r]).normalize());
    s.at.forEach((a,r)=>{const i=c*wide+r;a.toArray(cloth.rest,3*i);cloth.long[i]=r?a.distanceTo(s.at[r-1]):0;
     // As close to a leg as it was made, but no closer. Over the hips the legs that are drawn do not go so far.
     BODIES.forEach(([x,y],b)=>{const h=nearest(still,x,y,a.x,a.y,a.z);cloth.room[4*i+b]=x===y?h.r+SOLE*size:Math.min(h.d,h.r+.034*size);if(b<2)cloth.spare[2*i+b]=Math.max(0,cloth.room[4*i+b]-h.r-free(a.y))});
     cloth.deep[i]=.03*size*(1-ramp(top-a.y,.05*size,.3*size));cloth.shin[i]=+(a.y<knee.y);
     if(r&&r<rows)cloth.round[i]=Math.max(0,s.out[0]*(2*a.x-s.at[r-1].x-s.at[r+1].x)+s.out[1]*(2*a.z-s.at[r-1].z-s.at[r+1].z));
     // The weight pulls everything straight down. The part of it that would change the shape at rest is taken away.
     if(r){const w=s.way[r-1];cloth.sag.set([GRAVITY*w.y*w.x,GRAVITY*(w.y*w.y-1),GRAVITY*w.y*w.z],3*i)}});
    for(let r=0;r<wide+MORE;r++){const i=c*(wide+MORE)+r,a=u.copy(s.at[Math.min(r,rows)]).addScaledVector(v.subVectors(s.at[rows],s.at[rows-1]),Math.max(0,r-rows)),by=ours(a.y),left=ramp(s.out[0],-.5,.5),low=1-ramp(a.y,knee.y-.06*size,knee.y+.06*size);
     // The air between the cloth and the legs.
     a.toArray(cloth.base,3*i);cloth.air[i]=Math.max(0,Math.min(...[0,1].map(b=>{const h=nearest(still,b,b+3,a.x,a.y,a.z);cloth.near[2*i+b]=Math.min(.02*size,h.d-h.r);return h.d-h.r}))-free(a.y));cloth.share.set([1-by,by*left*(1-low),by*left*low,by*(1-left)*(1-low),by*(1-left)*low],5*i)}
    for(let r=0;r<wide+MORE;r++)aside.set([s.out[0],0,s.out[1]],3*r);cloth.dent.set(taut(cloth.base,cloth.base,3*c*(wide+MORE),wide+MORE,cloth.bends,wide+MORE-1,aside,0).subarray(0,wide+MORE),c*(wide+MORE));
    s.bones.forEach((b,r)=>{const i=first[c]+r;made.boneInverses[i].makeTranslation(-s.at[r].x,-s.at[r].y,-s.at[r].z);if(r)b.position.subVectors(s.at[r],s.at[r-1]);else{b.matrix.copy(made.boneInverses[i]).invert().premultiply(hipsBack);b.matrix.decompose(b.position,b.quaternion,b.scale);s.rest0.copy(b.quaternion)}});
   }
   for(let c=0;c<MANY;c++)for(let r=0;r<wide;r++)cloth.far[c*wide+r]=list[c].at[r].distanceTo(list[(c+1)%MANY].at[r]);
   for(let c=0;c<MANY;c++)if(list[c].there)for(let r=2;r<wide;r++){const e=(c+1)%MANY;between({now:cloth.rest,sole:cloth.sole},c*wide+r,e*wide+r,list[e].there,still)}
   cloth.ring=cloth.drop.map((_,r)=>{let l=0;for(let c=0;c<MANY;c++)l+=cloth.far[c*wide+r];return l});
  };
  return cloth;
 }
 const toes=['LeftToeBase','RightToeBase'].map(bone),tops=[0,0,0,0],ground=[0,0,0,0],risen=[0,0,0,0],inside=new T.Matrix4(),m=new T.Matrix4(),pose=new T.Matrix4(),yaw=new T.Quaternion(),turn=new T.Quaternion(),UP=new T.Vector3(0,1,0),TURNS=16+WIDE*tubes.length,ALL=TURNS+60;let ready=false,stamp,settled;
 // One picture: the matrix of the hips, the six tubes, and how the hips, both thighs and both shins stand. `legs` is what counts in the step that is calculated now.
 const before=new Float64Array(ALL),next=new Float64Array(ALL),still=new Float64Array(ALL),now=new Float64Array(ALL),legs=now.subarray(16);
 const stand=(out,j,{elements:e})=>{for(let a=0;a<3;a++)for(let b=0;b<4;b++)out[TURNS+12*j+4*a+b]=e[4*b+a]};
 const read=out=>{
  for(const b of toes)b.updateWorldMatrix(true,false);inside.copy(model.matrixWorld).invert();m.multiplyMatrices(inside,hips.matrixWorld).multiply(hipsBack).toArray(out);stand(out,0,m);
  for(const [i,t] of tubes.entries()){const k=16+WIDE*i;m.multiplyMatrices(inside,t.a.matrixWorld).multiply(t.off[0]);if(!t.foot)stand(out,1+i-+(i>2),m);v.copy(t.line[0]).applyMatrix4(m).toArray(out,k);const e=m.elements;out.set([e[8],e[9],e[10],e[0],e[1],e[2],t.r0,t.r1],k+6);
   m.multiplyMatrices(inside,t.b.matrixWorld).multiply(t.off[1]);v.copy(t.line[1]).applyMatrix4(m).toArray(out,k+3)}
 };
 const upright=(out,dx=0,dy=0,dz=0)=>{out.fill(0);for(const k of [0,5,10,15])out[k]=1;out[12]=dx;out[13]=dy;out[14]=dz;for(const [i,{line:[a,b],r0,r1}] of tubes.entries())out.set([a.x+dx,a.y+dy,a.z+dz,b.x+dx,b.y+dy,b.z+dz,0,0,1,1,0,0,r0,r1],16+WIDE*i)};
 /** Where the legs would take each place of the cloth, and which way is out there. A bent leg makes the way over it shorter
  *  or longer, and cloth does not stretch: the string is laid along that way with its own length, and on over the knee. */
 const way=new Float64Array(3*(10+MORE)),aside=new Float64Array(3*(10+MORE)),e=new Float64Array(12),shift=new Float64Array(10),less=new Float64Array(10+MORE),ROUND=[0,.1,.3];
 const lay=({list,wide,rest,base,round,air,near,dent,press,share,long,go0,go1,out0,out1,bends})=>{
  go0.set(go1);out0.set(out1);const raw=wide+MORE,L=next.subarray(16),{elements:E}=Y.makeRotationFromQuaternion(yaw);
  for(let c=0;c<MANY;c++){if(!list[c].there)continue;const [ox,oz]=list[c].out;
   for(let r=0;r<raw;r++){const i=c*raw+r,k=3*i,o=3*r;e.fill(0);
    for(let j=0;j<5;j++){const w=share[5*i+j];if(w)for(let a=0;a<12;a++)e[a]+=w*next[TURNS+12*j+a]}
    for(let a=0;a<3;a++){way[o+a]=e[4*a]*base[k]+e[4*a+1]*base[k+1]+e[4*a+2]*base[k+2]+e[4*a+3];aside[o+a]=e[4*a]*ox+e[4*a+2]*oz}
    // Where a body bends, points that go half with the hips and half with the thighs sink in. A lap is flat, so there they go up onto the thighs.
    if(lift&&r){const h=nearest(L,0,3,way[o],way[o+1],way[o+2]);let ax=ox*h.sx+oz*h.fx,ay=ox*h.sy+oz*h.fy,az=ox*h.sz+oz*h.fz;const l=1/(Math.sqrt(ax*ax+ay*ay+az*az)||1);ax*=l;ay*=l;az*=l;
     const w=lift*ramp(ay,.2,.7)*ramp(base[k+1]-knee.y,.03*size,.15*size);if(w){const along=h.x*ax+h.y*ay+h.z*az,R=.8*h.r,need=w*Math.max(0,Math.sqrt(Math.max(0,R*R-Math.max(0,h.d*h.d-along*along)))-along);way[o]+=need*ax;way[o+1]+=need*ay;way[o+2]+=need*az;const f=w*ramp(need,0,.03*size);aside[o]+=f*(ax-aside[o]);aside[o+1]+=f*(ay-aside[o+1]);aside[o+2]+=f*(az-aside[o+2])}}
    // A leg that comes forward takes up the air below the cloth first. Then the cloth lies on it.
    let ax=aside[o],ay=aside[o+1],az=aside[o+2];const l=1/(Math.sqrt(ax*ax+ay*ay+az*az)||1);ax=aside[o]*=l;ay=aside[o+1]*=l;az=aside[o+2]*=l;less[r]=0;if(r){const t=k-3*r,dx=base[k]-base[t],dy=base[k+1]-base[t+1],dz=base[k+2]-base[t+2],
     gx=way[o]-way[0]-E[0]*dx-E[4]*dy-E[8]*dz,gy=way[o+1]-way[1]-E[1]*dx-E[5]*dy-E[9]*dz,gz=way[o+2]-way[2]-E[2]*dx-E[6]*dy-E[10]*dz,s=clamp(gx*ax+gy*ay+gz*az,0,air[i]);way[o]-=s*ax;way[o+1]-=s*ay;way[o+2]-=s*az;less[r]=s/(air[i]||1);
     // In the middle the cloth goes half with one leg and half with the other. Where they part, it goes around the one that is in front.
     const low=+(base[k+1]<knee.y),h=nearest(L,low,low+3,way[o],way[o+1],way[o+2]);let bx=ox*h.sx+oz*h.fx,by=ox*h.sy+oz*h.fy,bz=ox*h.sz+oz*h.fz;const m=1/(Math.sqrt(bx*bx+by*by+bz*bz)||1);bx*=m;by*=m;bz*=m;
     const along=h.x*bx+h.y*by+h.z*bz,R=h.r+lerp(near[2*i+low],.02*size,ramp(Math.sqrt(gx*gx+gy*gy+gz*gz),.005*size,.03*size))-.03*size*(1-ramp(base[t+1]-base[k+1],.05*size,.3*size)),in2=1-Math.max(0,h.d*h.d-along*along)/(R*R);if(in2>0){const need=(1-lift)*ramp(in2,0,.3)*Math.min(.15*size,Math.max(0,R*Math.sqrt(in2)-along));if(need){way[o]+=need*bx;way[o+1]+=need*by;way[o+2]+=need*bz;const f=ramp(need,0,.04*size);aside[o]+=f*(bx-aside[o]);aside[o+1]+=f*(by-aside[o+1]);aside[o+2]+=f*(bz-aside[o+2])}}}}
   // And it is pulled straight from the waist to there by its weight, so it has no dent above a raised thigh. Not behind somebody on a chair, there it goes around the seat.
   taut(way,way,0,raw,bends,raw-1,aside,0);for(let r=1;r<raw;r++){const s=(1-lift*ramp(-oz,.2,.6))*Math.max(0,dents[r]-dent[c*raw+r]);for(let a=0;a<3;a++)way[3*r+a]+=s*aside[3*r+a]}
   for(let r=0,q=0,f=0;r<wide;r++){const k=3*(c*wide+r);
    // Along that way until it is one length away from the joint above. In a crease the way hardly gets further away.
    if(r)for(let more=long[c*wide+r],d=0;;q++,f=0){let s=0,e=0;for(let a=0;a<3;a++){const n=way[3*q+3+a],x=n-go1[k-3+a],y=(1-f)*(n-way[3*q+a]);s+=x*x;e+=y*y}
     const end=Math.sqrt(s),on=Math.max(.25*Math.sqrt(e),end-d);if(on>=more||q===raw-2){f+=(1-f)*more/(on||1);break}more-=on;d=end}
    let l=0;for(let a=0;a<3;a++){go1[k+a]=way[3*q+a]+f*(way[3*q+3+a]-way[3*q+a]);const n=aside[3*q+a]+Math.min(1,f)*(aside[3*q+3+a]-aside[3*q+a]);out1[k+a]=n;l+=n*n}press[c*wide+r]=less[q]+Math.min(1,f)*(less[q+1]-less[q]);
    l=1/(Math.sqrt(l)||1);for(let a=0;a<3;a++)out1[k+a]*=l}
   // Between two joints cloth is straight, but the seat of somebody who sits is round. So there the joints go out by what
   // is missing, if it is more than in the shape the cloth was made in. Hardly so at the hips.
   const t=3*c*wide;for(let r=1;r<wide-1;r++){const k=t+3*r;let s=0;for(let a=k;a<k+3;a++)s+=(2*go1[a]-go1[a-3]-go1[a+3])*out1[a];shift[r]=lift*(ROUND[r]??.5)*Math.min(.06*size,Math.max(0,s-round[c*wide+r]))}
   for(let r=1;r<wide;r++){const k=t+3*r,s=r<wide-1?shift[r]:0;for(let a=0;a<3;a++)go1[k+a]+=s*out1[k+a];go1[k+1]=Math.max(go1[k+1],Math.min(rest[k+1],FLOOR))}}
 };
 // The place `k` of the way from the picture before to this one.
 /** How the hips stand in this picture, without their tilt: cloth hangs straight down from them. */
 let tall=1;const level=A=>{pose.fromArray(A);turn.setFromRotationMatrix(pose);u.copy(UP).applyQuaternion(turn);tall=ramp(u.y,.5,.9);yaw.setFromUnitVectors(u,UP).multiply(turn);back.copy(yaw).invert()};
 // Both thighs are bent, on a chair or in a crouch: 1. Straight down is 0. Then the cloth lies on them and goes along.
 const bent=L=>ramp(both(slope(0,L),slope(3,L)),.6,1.2),Y=new T.Matrix4(),place=k=>{for(let i=0;i<ALL;i++)now[i]=before[i]+k*(next[i]-before[i]);
  for(const {go,go0,go1,out,out0,out1} of all)for(let i=0;i<go.length;i++){go[i]=go0[i]+k*(go1[i]-go0[i]);out[i]=out0[i]+k*(out1[i]-out0[i])}
  // Above this height nothing touches a foot. `risen`: it has left the floor.
  for(const b of [2,3]){tops[b]=topOf(legs,b);risen[b]=ramp(tops[b]-ground[b],.01*size,.05*size)}
  level(now);Y.makeRotationFromQuaternion(yaw);
  if(since<2)for(let g=0;g<guest.length;g+=GUEST){for(const j of [0,3])v.fromArray(guest,g+j).applyMatrix4(pose).toArray(guests,g+j);guests[g+6]=guest[g+6];guests[g+7]=guest[g+7]}
  lap=bent(legs);
  let d=0,l=0,r=0;for(let j=0;j<3;j++){const x=legs[j+3]-legs[j],y=legs[3*WIDE+j+3]-legs[3*WIDE+j];d+=x*y;l+=x*x;r+=y*y}apart=ramp(Math.acos(clamp(d/Math.sqrt(l*r||1),-1,1)),1.2,2)};
 const topOf=(L,b)=>{const k=BODIES[b][0]*WIDE;return Math.max(L[k+1],L[k+4])+L[k+12]+.02*size};
 // Between legs that are far apart, in a high kick, cloth has no room to hang: 1 there. Then it goes along with them too.
 let apart=0,lap=0,lift=0;const back=new T.Quaternion();
 const slope=(i,L)=>{i*=WIDE;u.set(L[i+3]-L[i],L[i+4]-L[i+1],L[i+5]-L[i+2]).applyQuaternion(back);return Math.atan2(u.z,-u.y)};
 // What two legs have in common: the smaller bend, and nothing when one goes forward and the other back.
 const both=(a,b)=>a*b>0?Math.abs(a)<Math.abs(b)?a:b:Math.abs(a-b)<Math.PI?0:Math.abs(a)>Math.abs(b)?a:b;
 // Somebody who stands close, for a dance or a hug: four more bodies, the thighs and shins. They are kept as seen from
 // the hips, because both people are moved together after their pose, so they are one picture late.
 const GUEST=8,guest=new Float64Array(4*GUEST),guests=new Float64Array(4*GUEST);let since=9;
 const beside=you=>{
  since=0;hips.updateWorldMatrix(true,false);inside.copy(model.matrixWorld).invert();m.multiplyMatrices(inside,hips.matrixWorld).multiply(hipsBack).invert().multiply(inside);
  for(const [i,[s,a,b,r0,r1]] of LEGS.entries()){const k=GUEST*i;for(const [n,j] of [[a,0],[b,3]])v.setFromMatrixPosition(you.joints.get(s+n)[0].matrixWorld).applyMatrix4(m).toArray(guest,k+j);guest[k+6]=r0*size;guest[k+7]=r1*size}
 };
 const FLOOR=.004,FAR=.035,SOLE=.022;let wx=0,wy=0,wz=0,quick=BACK;
 /** How far a place is outside of its place on the legs. Below the knee it may also hang behind a foot that goes up: there the way out of the hips counts as well. `nx`, `ny` and `nz` are the nearer way out. */
 let nx=0,ny=0,nz=0;const outside=({go,out,shin},i,X)=>{const k=3*i,dx=X[k]-go[k],dy=X[k+1]-go[k+1],dz=X[k+2]-go[k+2],d=dx*out[k]+dy*out[k+1]+dz*out[k+2];nx=out[k];ny=out[k+1];nz=out[k+2];
  if(shin[i]&&d<0&&ny>.1){const e=dx*wx+dy*wy+dz*wz-FAR*size*6*(1-ramp(ny,.1,.5));if(e>d){nx=wx;ny=wy;nz=wz;return e}}return d};
 const face=([ox,oz])=>{const e=Y.elements;wx=e[0]*ox+e[8]*oz;wy=e[1]*ox+e[9]*oz;wz=e[2]*ox+e[10]*oz};
 /** Out of the legs, the feet and the floor. `ox` and `oz` say which side of the cloth it is. With `half` it is the point halfway to the joint above: between two joints cloth is straight, and a bent knee is not. */
 const push=(cloth,i,ox,oz,half,first)=>{const inn=(.02+.1*ramp(cloth.out[3*i+1],.2,.7))*size*Math.max(lap,apart);
  const {now:P,old,room,held,rest,away,deep,spare,press}=cloth,k=3*i;let x=P[k],y=P[k+1],z=P[k+2];if(half){x=.5*(x+P[k-3]);y=.5*(y+P[k-2]);z=.5*(z+P[k-1])}const fx=x,fy=y,fz=z;
  // As fast as the leg comes, and slowly where the cloth is on the wrong side, after a flip.
  if(!half){const d=outside(cloth,i,P);if(d<0){const s=Math.min(-d,cloth.comes[i]+quick*size);x+=s*nx;y+=s*ny;z+=s*nz}}
  for(let b=0;b<(half?2:4);b++){
   if(b>1&&y>tops[b])continue;
   // What is far from a leg at the beginning of a step stays away from it in this step.
   const e=4*i+b;if(first)away[e]=0;else if(away[e]&&(!half||away[e-4]))continue;
   const n=nearest(legs,BODIES[b][0],BODIES[b][1],x,y,z),R=b>1?room[e]:(half?.5*(room[e]+room[e-4]-deep[i]-deep[i-1]):room[e]-deep[i])-Math.max(inn*(b?.25:1),b>1?0:half?.5*(press[i]*spare[2*i+b]+press[i-1]*spare[2*i-2+b]):press[i]*spare[2*i+b]),{d}=n;if(b>1&&d>=R)continue;
   // Outwards, seen from this part of the leg: over a raised thigh that is up.
   let ax=ox*n.sx+oz*n.fx,ay=ox*n.sy+oz*n.fy,az=ox*n.sz+oz*n.fz;const l=1/(Math.sqrt(ax*ax+ay*ay+az*az)||1);ax*=l;ay*=l;az*=l;
   // A hem lies on the foot and does not run away in front of it.
   if(b>1){const e=1/(d||1),vx=n.x*e+.3*ax,vy=n.y*e+.3*ay+.5,vz=n.z*e+.3*az,s=(R-d)/(Math.sqrt(vx*vx+vy*vy+vz*vz)||1);x+=s*vx;y+=s*vy;z+=s*vz;continue}
   // What lies behind a leg, seen from outside, has been overtaken by it. The way out is always outwards, or cloth would stay between the legs.
   const along=n.x*ax+n.y*ay+n.z*az,beside=d*d-along*along;if(first&&(along>R+FAR||beside>(R+FAR)*(R+FAR)))away[e]=1;if(beside>=R*R)continue;const need=Math.sqrt(R*R-Math.max(0,beside))-along;if(need<=0)continue;
   if(d<R&&along+Math.max(0,n.y)>.35*R){const s=(R-d)/(d||1);x+=s*n.x;y+=s*n.y;z+=s*n.z}else{const s=Math.min(need,(half?.004:.008)*size);x+=s*ax;y+=s*ay;z+=s*az}
  }
  if(since<2)for(let g=0;g<guests.length;g+=GUEST){const G=guests,dx=G[g+3]-G[g],dy=G[g+4]-G[g+1],dz=G[g+5]-G[g+2];let k=((x-G[g])*dx+(y-G[g+1])*dy+(z-G[g+2])*dz)/(dx*dx+dy*dy+dz*dz||1);k=k<0?0:k>1?1:k;
   const nx=x-G[g]-k*dx,ny=y-G[g+1]-k*dy,nz=z-G[g+2]-k*dz,d=Math.sqrt(nx*nx+ny*ny+nz*nz),R=G[g+6]+k*(G[g+7]-G[g+6]);if(d<R){const s=(R-d)/(d||1);x+=s*nx;y+=s*ny;z+=s*nz}}
  if(half){const dx=x-fx,dy=y-fy,dz=z-fz;if(dx*dx+dy*dy+dz*dz>1e-10)for(const j of half>1?[k-3,k]:[k]){P[j]+=dx;P[j+1]+=dy;P[j+2]+=dz;old[j]+=dx;old[j+1]+=dy;old[j+2]+=dz}return}
  const floor=Math.min(rest[k+1],FLOOR);if(y<floor)y=floor;
  // A push moves the cloth but does not throw it. Where it lies on something it rubs.
  const dx=x-fx,dy=y-fy,dz=z-fz;if(dx*dx+dy*dy+dz*dz>1e-10){P[k]=x;P[k+1]=y;P[k+2]=z;old[k]+=dx;old[k+1]+=dy;old[k+2]+=dz;held[i]=1}
 };
 // A heel fits between two strings and comes through there. So the cloth between them goes over the feet too: `n` joints
 // beside each other and below each other, by the place in the middle of them. Not all the way at once, or the hem jumps.
 const quad=[0,0,0,0],heel=({now:P,old,held,sole},n,test,still)=>{
  let x=0,y=0,z=0;for(let j=0;j<n;j++){const k=3*quad[j];x+=P[k]/n;y+=P[k+1]/n;z+=P[k+2]/n}
  for(let b=2;b<4;b++){if(!still&&y>tops[b])continue;const f=BODIES[b][0],h=nearest(still||legs,f,f,x,y,z),e=6*quad[0]+2*test+b-2;if(still){sole[e]=Math.min(SOLE*size,h.d-h.r);continue}const R=h.r+lerp(sole[e],SOLE*size,risen[b]);if(h.d>=R)continue;
   const l=(1-lap)*.7*(R-h.d)/(h.d||1),dx=l*h.x,dy=l*h.y,dz=l*h.z;x+=dx;y+=dy;z+=dz;for(let j=0;j<n;j++){const k=3*quad[j];P[k]+=dx;P[k+1]+=dy;P[k+2]+=dz;old[k]+=dx;old[k+1]+=dy;old[k+2]+=dz;held[quad[j]]=1}}
 };
 const between=(cloth,i,j,both,still)=>{quad[0]=i;quad[1]=i-1;heel(cloth,2,0,still);if(!both)return;quad[1]=j;heel(cloth,2,1,still);quad[2]=i-1;quad[3]=j-1;heel(cloth,4,2,still)};
 // A coat is held at the waist, so it cannot swing right below it, neither out nor around the body: that would look like a
 // shelf. The first rows stay near the way from their place on the legs to the one where they hang straight down. NEAR says
 // how near, HANG how much of that way is free. Both grow from row to row, and further down the cloth is free.
 const NEAR=[0,.008,.03,.07],HANG=[0,.1,.4,1],stay=({rest,go},i,r,P)=>{
  if(r>=NEAR.length)return;const k=3*i,t=k-3*r,e=Y.elements,f=HANG[r],dx=rest[k]-rest[t],dy=rest[k+1]-rest[t+1],dz=rest[k+2]-rest[t+2];
  const hx=f*(e[0]*dx+e[4]*dy+e[8]*dz+P[t]-go[k]),hy=f*(e[1]*dx+e[5]*dy+e[9]*dz+P[t+1]-go[k+1]),hz=f*(e[2]*dx+e[6]*dy+e[10]*dz+P[t+2]-go[k+2]);let x=P[k]-go[k],y=P[k+1]-go[k+1],z=P[k+2]-go[k+2];
  const n=clamp((x*hx+y*hy+z*hz)/(hx*hx+hy*hy+hz*hz||1),0,1);x-=n*hx;y-=n*hy;z-=n*hz;const d=Math.sqrt(x*x+y*y+z*z),s=1-NEAR[r]*size/(d||1);if(s>0){P[k]-=s*x;P[k+1]-=s*y;P[k+2]-=s*z}};
 const hold=(P,i,long)=>{const k=3*i,dx=P[k]-P[k-3],dy=P[k+1]-P[k-2],dz=P[k+2]-P[k-1],s=long[i]/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);P[k]=P[k-3]+s*dx;P[k+1]=P[k-2]+s*dy;P[k+2]=P[k-1]+s*dz};
 // The same at the end: what would go into the floor lies on it, further out.
 const land=(P,i,{long,rest,out},more=.02)=>{hold(P,i,long);const k=3*i,floor=Math.min(rest[k+1],FLOOR);if(P[k+1]>=floor-1e-6)return;
  const up=Math.max(floor,P[k-2])-floor,flat=Math.sqrt(Math.max(0,long[i]*long[i]-up*up));let x=P[k]-P[k-3]+more*out[k],z=P[k+2]-P[k-1]+more*out[k+2];const s=flat/(Math.hypot(x,z)||1);P[k]=P[k-3]+s*x;P[k+1]=P[k-2]-up;P[k+2]=P[k-1]+s*z};
 // Cloth does not fold back sharply: a joint keeps away from the last one but one.
 const stiff=(P,i,long)=>{const k=3*i,dx=P[k]-P[k-6],dy=P[k+1]-P[k-5],dz=P[k+2]-P[k-4],d=Math.sqrt(dx*dx+dy*dy+dz*dz),least=STIFF*(1-Math.max(lap,apart))*(long[i]+long[i-1]);if(d<least&&d>1e-6){const s=.5*(least-d)/d;P[k]+=s*dx;P[k+1]+=s*dy;P[k+2]+=s*dz}};
 // A closed skirt is too narrow for a high kick. Real cloth slides up the leg, here it becomes wider for that moment.
 const span=new Float64Array(10),give=cloth=>{const L=hip.y-knee.y;for(let r=0;r<cloth.wide;r++){const d=cloth.drop[r],s=+(d>L),k=clamp(s?d/L-1:d/L,0,1);let l=0;for(let j=0;j<3;j++){const a=s*WIDE+j,b=a+3*WIDE,w=legs[a]+k*(legs[a+3]-legs[a])-legs[b]-k*(legs[b+3]-legs[b]);l+=w*w}span[r]=clamp((2*Math.sqrt(l)+6.3*legs[s*WIDE+12])/cloth.ring[r],1,MOST)*1.25}},MOST=1.8;
 // Cloth was cut to a shape, and goes back to that shape where nothing pushes it.
 let was=H;
 const step=(h,{drag,keep})=>{
  // The way of the last step, for a step of this length.
  const slow=Math.exp(-drag*h)*h/was,fast=4.5*h*size,along=Math.max(apart,lap),e=Y.elements,roll=1-Math.exp(-h/.04);was=h;
  for(const cloth of all){const {list,rows,wide,now:P,old,way,rest,go,out,shin,sag,held,long,far,dent,bends}=cloth;
   for(let i=0;i<way.length;i++)way[i]=P[i]-old[i];
   // Behind, the first rows, which stay near their place, also go along when a leg pushes the cloth out further down: from there it is straight up to the waist. Only a little, or they jump there in a deep squat.
   if(lift<1)for(let c=0;c<MANY;c++)if(list[c].there&&list[c].out[1]<0){const t=3*c*wide,by=(1-lift)*ramp(-list[c].out[1],0,.5);taut(P,go,t,wide,bends,Math.min(NEAR.length,rows),out,t);for(let r=1;r<NEAR.length&&r<rows;r++){const s=by*clamp(dents[r]-dent[c*(wide+MORE)+r],0,.03*size);for(let a=0;a<3;a++)go[t+3*r+a]+=s*out[t+3*r+a]}}
   for(let c=0;c<MANY;c++){if(!list[c].there)continue;const f=c*wide,t=3*f,L=3*wide*(list[(c+MANY-1)%MANY].there?(c+MANY-1)%MANY:c),R=3*wide*(list[(c+1)%MANY].there?(c+1)%MANY:c);
    old[t]=P[t];old[t+1]=P[t+1];old[t+2]=P[t+2];P[t]=go[t];P[t+1]=go[t+1];P[t+2]=go[t+2];let lx=0,ly=0,lz=0;
    for(let r=1;r<=rows;r++){const i=f+r,k=3*i;const a=L+3*r,b=R+3*r;let vx=way[k]+SIDE*(way[a]+way[b]-2*way[k]),vy=way[k+1]+SIDE*(way[a+1]+way[b+1]-2*way[k+1]),vz=way[k+2]+SIDE*(way[a+2]+way[b+2]-2*way[k+2]);
     // Cloth is not elastic: a piece loses what it moves differently from the pieces beside it and above it.
     if(r>1){vx+=RUB*(lx-vx);vy+=RUB*(ly-vy);vz+=RUB*(lz-vz)}lx=vx;ly=vy;lz=vz;
     let s=slow*(held[i]?.4:1);const l=s*Math.sqrt(vx*vx+vy*vy+vz*vz);if(l>fast)s*=fast/l;held[i]=0;old[k]=P[k];old[k+1]=P[k+1];old[k+2]=P[k+2];
     const back=Math.min(.4,keep*lerp(260,45,r/rows)*h*h),x=P[k]+s*vx,y=P[k+1]+s*vy-GRAVITY*h*h,z=P[k+2]+s*vz,dx=rest[k]-rest[t],dy=rest[k+1]-rest[t+1],dz=rest[k+2]-rest[t+2],hh=h*h,sx=sag[k],sy=sag[k+1],sz=sag[k+2];
     P[k]=x+back*(e[0]*dx+e[4]*dy+e[8]*dz+P[t]-x)-hh*(e[0]*sx+e[4]*sy+e[8]*sz);P[k+1]=y+back*(e[1]*dx+e[5]*dy+e[9]*dz+P[t+1]-y)-hh*(e[1]*sx+e[5]*sy+e[9]*sz);P[k+2]=z+back*(e[2]*dx+e[6]*dy+e[10]*dz+P[t+2]-z)-hh*(e[2]*sx+e[6]*sy+e[10]*sz);
     // What lies on top of a raised leg goes along with it, and does not crumple up there.
     const on=shin[i]?along:Math.max(along,ramp(out[k+1],.2,.7));if(on){const f=.5*on;P[k]+=f*(go[k]-P[k]);P[k+1]+=f*(go[k+1]-P[k+1]);P[k+2]+=f*(go[k+2]-P[k+2])}
     // After a flip the hem lies rolled up on the back of the legs, and rubs there for long. When the person stands, it falls down on its own side.
     if(tall){const l=long[i],w=roll*tall*ramp((P[k+1]-P[k-2]-go[k+1]+go[k-2])/l,.8,1.4);if(w){let gx=go[k]-go[k-3]+.3*l*out[k],gy=go[k+1]-go[k-2],gz=go[k+2]-go[k-1]+.3*l*out[k+2];const f=l/(Math.sqrt(gx*gx+gy*gy+gz*gz)||1);gx=w*(P[k-3]+f*gx-P[k]);gy=w*(P[k-2]+f*gy-P[k+1]);gz=w*(P[k-1]+f*gz-P[k+2]);P[k]+=gx;P[k+1]+=gy;P[k+2]+=gz;old[k]+=gx;old[k+1]+=gy;old[k+2]+=gz}}}
   }
   give(cloth);
   for(let round=0;round<ROUNDS;round++){
    for(let c=0;c<MANY;c++){const e=(c+1)%MANY;if(!list[c].there||!list[e].there)continue;
     for(let r=1;r<=rows;r++){const a=3*(c*wide+r),b=3*(e*wide+r),dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],d=Math.sqrt(dx*dx+dy*dy+dz*dz),l=far[c*wide+r],want=d<.3*l?.3*l:d>span[r]*l?span[r]*l:d;if(d<1e-6||want===d)continue;const s=.4*(want-d)/d;P[b]+=s*dx;P[b+1]+=s*dy;P[b+2]+=s*dz;P[a]-=s*dx;P[a+1]-=s*dy;P[a+2]-=s*dz}}
    for(let c=0;c<MANY;c++){if(!list[c].there)continue;const [sx,sz]=list[c].out;face(list[c].out);for(let r=1;r<=rows;r++){if(r>1)stiff(P,c*wide+r,long);hold(P,c*wide+r,long);push(cloth,c*wide+r,sx,sz,0,!round);if(round===1||round===3)push(cloth,c*wide+r,sx,sz,Math.min(r,2));stay(cloth,c*wide+r,r,P)}}
    const high=Math.max(tops[2],tops[3]);if(round&&lap<1)for(let c=0;c<MANY;c++){const e=(c+1)%MANY;if(!list[c].there)continue;for(let r=rows;r>1;r--){const i=c*wide+r,j=e*wide+r;if(P[3*i+1]>high&&P[3*j+1]>high)break;between(cloth,i,j,list[e].there)}}
   }
   // The strings do not get longer.
   for(let c=0;c<MANY;c++)if(list[c].there)for(let r=1;r<=rows;r++)land(P,c*wide+r,cloth,.02+.05*lap);
  }
 };
 const on=new T.Quaternion(),then=new T.Quaternion(),off=new T.Quaternion();
 // Cloth that is pushed from many sides trembles a little. What is shown goes on in its own way and turns only gradually to
 // the place that was worked out, so that the trembling does not show. Nothing comes late by that while the way is straight.
 // Where a leg comes quickly it would be late: it is brought out of the leg again, with strings of the same length.
 // Somebody who sits still has cloth on the knees that lies still: there it turns even more slowly.
 const calm=dt=>{let fast=0;if(dt>0&&lap)for(let i=16;i<TURNS;i+=WIDE)for(let a=i;a<i+6;a++)fast=Math.max(fast,Math.abs(next[a]-before[a])/dt);
  const near=dt>0?1-Math.exp(-dt/(CALM*(1+7*lap*(1-ramp(fast,.05*size,.3*size))))):1,turn=near*near/(2-near);
  for(const cloth of all){const {now:P,seen:S,flow:F,list,wide}=cloth;for(let i=0;i<P.length;i++){if(near===1){S[i]=P[i];F[i]=0;continue}const x=S[i]+F[i]*dt,e=P[i]-x;S[i]=x+near*e;F[i]+=turn*e/dt}
   if(near<1)for(let c=0;c<MANY;c++){if(!list[c].there)continue;face(list[c].out);S.set(P.subarray(3*c*wide,3*c*wide+3),3*c*wide);for(let r=1;r<wide;r++){const i=c*wide+r,least=Math.min(0,outside(cloth,i,P)),d=outside(cloth,i,S);if(d<least){const s=least-d;S[3*i]+=s*nx;S[3*i+1]+=s*ny;S[3*i+2]+=s*nz}stay(cloth,i,r,S);land(S,i,cloth,.002)}}}},CALM=.025;
 const show=()=>{turn.setFromRotationMatrix(pose);for(const {list,wide,seen:P} of all)for(const [c,s] of list.entries()){if(!s.there)continue;on.copy(turn);for(const [r,b] of s.bones.entries()){const k=3*(c*wide+r);v.copy(s.way[r]).applyQuaternion(on);u.set(P[k+3]-P[k],P[k+4]-P[k+1],P[k+5]-P[k+2]).normalize();then.copy(q.setFromUnitVectors(v,u)).multiply(on).normalize();off.copy(on).invert().multiply(then);if(r)b.quaternion.copy(off);else b.quaternion.copy(s.rest0).multiply(off);on.copy(then)}}};
 const rest=()=>{for(const {list} of all)for(const s of list)s.bones.forEach((b,r)=>r?b.quaternion.identity():b.quaternion.copy(s.rest0));ready=false};
 const measure=()=>{look();wide();upright(still);for(const b of [2,3])ground[b]=topOf(still.subarray(16),b);for(const c of all)c.measure(still.subarray(16))},mark=()=>actor.stamp+'|'+model.children.some(o=>o.name==='mesh_under-skin')+'|'+all.map(c=>c.mesh.geometry.attributes.position.version).join();
 /** `dt` seconds have passed. Without a number the cloth comes to rest in the pose that is shown. */
 const follow=dt=>{
  const how=feel[bounce()];since++;
  if(mark()!==stamp){rest();measure();stamp=mark()}sink();
  if(ready)before.set(next);read(next);level(next);lift=bent(next.subarray(16));for(const c of all)lay(c);
  const lost=ready&&[12,13,14].some(k=>Math.abs(before[k]-next[k])>.35*size);
  if(!ready||lost||!(dt>=0)){
   const same=ready&&!lost&&settled&&next.every((x,i)=>Math.abs(x-before[i])<1e-6);before.set(next);for(const c of all){c.go0.set(c.go1);c.out0.set(c.out1);c.comes.fill(0)}place(1);
   if(same){calm();show();return}
   // Straight into the shape it has in this pose. Then the legs and its weight do the rest.
   for(const {list,rest,wide,rows,now:P,old,go} of all)for(const [c,s] of list.entries())if(s.there){
    const t=3*c*wide,along=Math.max(apart,lap);P.set(go.subarray(t,t+3),t);for(let r=1;r<=rows;r++){const k=t+3*r;v.set(rest[k]-rest[t],rest[k+1]-rest[t+1],rest[k+2]-rest[t+2]).applyMatrix4(Y).add(u.fromArray(P,t)).lerp(u.fromArray(go,k),along).toArray(P,k)}old.set(P.subarray(t,t+3*wide),t)}
   quick=1;for(let i=0;i<70;i++)step(LAP,{drag:9,keep:i<50?4:how.keep});quick=BACK;settled=true;
  }else{
   settled=false;
   // Whole steps for each picture, so that the cloth is as far as the body, and does not tremble.
   // Over a lap it lies on many places at once, and that takes smaller ones.
   const n=Math.ceil(dt/(lap>0?LAP:H)-.01);
   for(const {go0,go1,out1,comes} of all)for(let i=0,k=0;i<comes.length;i++,k+=3)comes[i]=Math.max(0,(go1[k]-go0[k])*out1[k]+(go1[k+1]-go0[k+1])*out1[k+1]+(go1[k+2]-go0[k+2])*out1[k+2])/(n||1);
   for(let i=1;i<=n;i++){place(i/n);step(dt/n,how)}
   if(!n){place(1);for(const {list,wide,now:P,go} of all)for(let c=0;c<MANY;c++)if(list[c].there)P.set(go.subarray(3*c*wide,3*c*wide+3),3*c*wide)}
  }
  calm(settled?0:dt);ready=true;show();
 };
 measure();lead();stamp=mark();rest();
 return {open:()=>asMade(model),fit:()=>{asWorn(model);lead()},late:follow,rest,beside,joints:()=>all.flatMap(c=>c.list.flatMap(s=>s.bones)),free(){for(const c of all)c.dispose()},all,tubes,legs};
}
