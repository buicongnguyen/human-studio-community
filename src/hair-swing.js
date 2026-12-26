/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Long hair that hangs and swings. Plain hair tilts with the head like a board, and sways on the screen only. Here it
// gets joints of its own: strings of them all around the head. They hang down whatever the head does, lag behind a
// movement, and lie on the back and the shoulders. Joints are kept in saved files, so films move the same way.
import * as T from 'three';
import {bounce} from './secondary-motion.js';
import {LateBone} from './late.js';
// A crop and small curls end above the neck and stay with the head: they would only shake there.
const SHORT=.055,{clamp,lerp,smoothstep:ramp}=T.MathUtils;
// The hair has a place where it would lie if nobody moved, and a spring pulls it there. How far it may be away from that place,
// as a share of its length: with the head up, and with the head down in a flip. Upwards it is much less, or a fast turn
// lifts all of it like a wing. ROUND: how far it goes around the body, to each side, as an angle. BEND: the sharpest bend, as a
// cosine, and SHARP where the body is in the way. STEEP: how far a joint may stand out from the way it would take at rest.
// FAST: how many radians a part may turn in a second, seen from the head.
const FAR=.3,FLIP=.8,RISE=.12,ROUND=.6,BEND=.8,SHARP=.4,STEEP=1.25,FAST=12,H=1/90,COS=Math.cos(ROUND),SIN=Math.sin(ROUND),UP=Math.cos(STEEP),OUT=Math.sin(STEEP);
// Parts of a costume that fly or stand off the body. Hair hangs below a cape and below a hood, as it was made.
const LOOSE=/-(veil|wings|halo|tail|cape|(band|belt|sash|scarf)-(left|right))$/;
/** The space that the body takes up, as a filled volume: hems and folds have faces that look inwards, so faces alone do
 *  not say where outside is. `places` holds the corners of triangles, nine numbers for each. The result gives for a place
 *  how far outside the body it is (inside: less than 0), and the way out. */
export function solid(places,cell=.016,wide=6){
 const low=[9,9,9],high=[-9,-9,-9];for(let i=0;i<places.length;i++){const k=i%3;low[k]=Math.min(low[k],places[i]);high[k]=Math.max(high[k],places[i])}
 const size=low.map((l,k)=>{low[k]=l-wide*cell;return Math.ceil((high[k]-low[k])/cell)+wide+1}),[X,Y,Z]=size,full=new Uint8Array(X*Y*Z),id=(a,b,c)=>(a*Y+b)*Z+c;
 for(let t=0;t<places.length;t+=9){
  const e=k=>Math.hypot(places[t+3*k]-places[t+3*((k+1)%3)],places[t+3*k+1]-places[t+3*((k+1)%3)+1],places[t+3*k+2]-places[t+3*((k+1)%3)+2]),n=Math.ceil(Math.max(e(0),e(1),e(2))/(.7*cell))||1;
  for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,v=j/n,c=[0,1,2].map(k=>Math.floor((places[t+k]*(1-u-v)+places[t+3+k]*u+places[t+6+k]*v-low[k])/cell));full[id(...c)]=1}
 }
 // What has body in front and behind is body too. The sides do not count: they are open where the arms begin.
 for(let y=0;y<Y;y++){
  const seen=new Uint8Array(X*Z);
  for(let x=0;x<X;x++)for(const way of [1,-1]){let hit=0;for(let k=0;k<Z;k++){const z=way>0?k:Z-1-k;if(full[id(x,y,z)])hit=1;if(hit)seen[x*Z+z]|=way>0?1:2}}
  for(let x=0;x<X;x++)for(let z=0;z<Z;z++)if(seen[x*Z+z]===3)full[id(x,y,z)]=1;
 }
 // How far each cell is from the other kind.
 const far=new Float32Array(X*Y*Z).fill(9);
 for(const kind of [0,1]){
  const near=new Int32Array(X*Y*Z).fill(-1);let edge=[];const gap=(n,a,b,c)=>{const z=n%Z,y=Math.floor(n/Z)%Y,x=Math.floor(n/Z/Y);return (x-a)**2+(y-b)**2+(z-c)**2};
  for(let i=0;i<full.length;i++)if(full[i]===kind){near[i]=i;edge.push(i)}
  for(let pass=0;pass<14&&edge.length;pass++){const next=[];for(const n of edge){const c=n%Z,b=Math.floor(n/Z)%Y,a=Math.floor(n/Z/Y),own=near[n];for(const [x,y,z] of around){const A=a+x,B=b+y,C=c+z;if(A<0||B<0||C<0||A>=X||B>=Y||C>=Z)continue;const m=id(A,B,C);if(full[m]===kind)continue;if(near[m]<0||gap(own,A,B,C)<gap(near[m],A,B,C)){near[m]=own;next.push(m)}}}edge=next}
  for(let i=0;i<full.length;i++)if(full[i]!==kind&&near[i]>=0){const z=i%Z,y=Math.floor(i/Z)%Y,x=Math.floor(i/Z/Y);far[i]=(kind?1:-1)*(Math.sqrt(gap(near[i],x,y,z))-.5)*cell}
 }
 return (p,out)=>{
  const x=(p.x-low[0])/cell-.5,y=(p.y-low[1])/cell-.5,z=(p.z-low[2])/cell-.5,a=Math.floor(x),b=Math.floor(y),c=Math.floor(z);if(a<0||b<0||c<0||a>X-2||b>Y-2||c>Z-2)return 9;
  const u=x-a,v=y-b,w=z-c,n=id(a,b,c),at=(i,j,k)=>Math.min(.2,far[n+(i*Y+j)*Z+k]);
  const A=at(0,0,0),B=at(0,0,1),C=at(0,1,0),D=at(0,1,1),E=at(1,0,0),F=at(1,0,1),G=at(1,1,0),J=at(1,1,1),l=(p,q,t)=>p+(q-p)*t;
  const ab=l(A,B,w),cd=l(C,D,w),ef=l(E,F,w),gj=l(G,J,w);
  out.set(l(ef,gj,v)-l(ab,cd,v),l(cd,gj,u)-l(ab,ef,u),l(l(B-A,D-C,v),l(F-E,J-G,v),u)).normalize();
  return l(l(ab,cd,v),l(ef,gj,v),u);
 };
}
const around=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
/** The points of a hood that lies on the back: a large part of the cloth there stands well off the skin, with more cloth below it. `place` and `skin` are
 *  flat lists of places, `neck` the joint of the neck. Null for any other cloth. */
export function hoodOf(place,skin,neck,size){
 const back=(p,i)=>p[i+1]>neck.y-.25*size&&p[i+1]<neck.y+.12*size&&p[i+2]<neck.z&&Math.abs(p[i])<.17*size,own=[],out=new Uint8Array(place.length/3),high=new Float32Array(place.length/3),least=new Map(),cell=(i,a=0,b=0)=>(Math.floor(place[i]/(.02*size))+a)*4096+Math.floor(place[i+1]/(.02*size))+b;let all=0,off=0;
 for(let i=0;i<skin.length;i+=3)if(skin[i+1]>neck.y-.33*size&&skin[i+2]<neck.z+.04*size)own.push(skin[i],skin[i+1],skin[i+2]);
 for(let i=0;i<place.length;i+=3){
  if(!back(place,i))continue;all++;let d=9;for(let k=0;k<own.length;k+=3)d=Math.min(d,(own[k]-place[i])**2+(own[k+1]-place[i+1])**2+(own[k+2]-place[i+2])**2);
  d=high[i/3]=Math.sqrt(d)/size;off+=d>.05;const c=cell(i);least.set(c,Math.min(least.get(c)??9,d));
 }
 for(let i=0;i<place.length;i+=3)if(high[i/3]>.03)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(high[i/3]>(least.get(cell(i,a,b))??9)+.02)out[i/3]=1;
 return off>.15*all?out:null;
}
/** Strings of joints for hair below `from`. For each point: two strings and two joints of each, with their shares. */
export function strings(p,{from,cz,step=.07,wide=.62,held}){
 const n=p.length/3,skip=Math.max(1,Math.floor(n/40000)),angle=i=>Math.atan2(p[3*i],cz-p[3*i+2]),low=[];// 0 is the back, positive the left side.
 for(let i=0;i<n;i+=skip)if(p[3*i+1]<from&&!(held?.[i]>.5))low.push(i);
 if(low.length<40)return null;
 const turns=low.map(angle).sort((a,b)=>a-b),A=turns[Math.floor(.01*turns.length)],B=turns[Math.floor(.99*turns.length)],many=Math.max(1,Math.round((B-A)/wide)+1),place=c=>many>1?A+(B-A)*c/(many-1):(A+B)/2;
 const list=[];
 for(let c=0;c<many;c++){
  const own=low.filter(i=>Math.abs(angle(i)-place(c))<(many>1?.6*(B-A)/(many-1):9)),ys=own.map(i=>p[3*i+1]).sort((a,b)=>a-b),end=own.length>12?ys[Math.floor(.04*ys.length)]:from-.06,rows=clamp(Math.round((from-end)/step),1,9),nodes=[];
  for(let r=0;r<=rows;r++){const y=lerp(from,end,r/rows),s=[0,0,0];let w=0;for(const i of own){const k=Math.exp(-(((p[3*i+1]-y)/(.4*step))**2));if(k>.01){w+=k;s[0]+=k*p[3*i];s[2]+=k*p[3*i+2]}}
   const last=nodes.at(-1);nodes.push(w>.5?[s[0]/w,y,s[2]/w]:last?[last[0],y,last[2]]:[Math.sin(place(c))*.09,y,cz-Math.cos(place(c))*.09])}
  list.push({nodes,from,end});
 }
 const share=i=>{ // [string, joint, weight] up to four times.
  const y=p[3*i+1],f=many>1?clamp((angle(i)-A)/(B-A)*(many-1),0,many-1):0,c=Math.min(many-1,Math.floor(f)),out=[];
  // A lock which ends high should not drag the tips of the longer one beside it.
  const both=[[c,1-(f-c)],[c+1,f-c]];
  if(many>1){
   const weights=both.map(([k,w])=>w&&k<many?w*(1-ramp(list[k].end-y,.3*step,1.5*step)):0);
   const sum=weights[0]+weights[1];if(sum>1e-6){both[0][1]=weights[0]/sum;both[1][1]=weights[1]/sum}
  }
  for(const [k,w] of both){if(w<.002||k>=many)continue;const s=list[k],rows=s.nodes.length-1,g=clamp((from-y)/(from-s.end)*rows,0,rows-.001),r=Math.floor(g),d=g-r-.5,o=d<0?r-1:r+1,m=o<0||o>=rows?0:Math.abs(d);out.push([k,r,w*(1-m)]);if(m>.002)out.push([k,o,w*m])}
  return out;
 };
 return {list,share};
}
const feel={off:null,natural:{drag:9,pull:.8,far:1},extra:{drag:6.5,pull:.7,far:1.2},super:{drag:4.5,pull:.55,far:1.6}};
/** How much a hairstyle keeps to the head: 1 is a helmet. The first number is for the roots, the second for the tips. */
const firm=(name,long)=>/curls/.test(name)?[.7,.3]:/braid/.test(name)?[.35,.1]:long<.16?[.75,.4]:[.4,.06];
/** A part of the grown-ups, see natural.js. Short hair gives nothing to do. */
export function hairSwing(actor){
 const {model,joints}=actor,hair=model.children.find(o=>o.isSkinnedMesh&&o.visible&&/^mesh_hair-/.test(o.name)),eyes=model.getObjectByName('mesh_eyes'),body=model.getObjectByName('mesh_body');
 if(!hair||!eyes||!body)return;
 const box=eyes.geometry.boundingBox??(eyes.geometry.computeBoundingBox(),eyes.geometry.boundingBox),bone=n=>joints.get(n)[0],{bones,boneInverses}=hair.skeleton,names=bones.map(b=>b.name),at=n=>new T.Vector3().setFromMatrixPosition(new T.Matrix4().copy(boneInverses[names.indexOf(n)]).invert());
 if(names.indexOf('Head')<0)return;
 const tall=()=>(at('Head').y-at('LeftToeBase').y)/1.5;let size=tall();const p=hair.geometry.attributes.position,from=(box.min.y+box.max.y)/2-(/ponytail/.test(hair.name)?0:.06*size),middle=()=>(at('Neck').z+at('Head').z)/2,at0=at('Head'),crown=at0.y;let cz=middle();
 const tied=/ponytail|braid/.test(hair.name),combed=()=>{
  const corners=[],v=new T.Vector3(),low=from-.1*size,near=y=>y>low-.06*size&&y<from+.03*size;
  for(const o of model.children.filter(o=>/^mesh_(head|body)$/.test(o.name))){const {position:q}=o.geometry.attributes,x=o.geometry.index;for(let t=0;t<x.count;t+=3){const f=[0,1,2].map(k=>x.getX(t+k));if(f.every(i=>near(q.getY(i))))for(const i of f)corners.push(q.getX(i),q.getY(i),q.getZ(i))}}
  if(!corners.length)return null;
  const skin=solid(corners,.01*size),out=new Float32Array(p.count);
  for(let i=0;i<p.count;i++){const y=p.array[3*i+1];if(y<from&&y>low-.04*size)out[i]=(1-ramp(skin(v.fromArray(p.array,3*i),v)/size,.018,.034))*ramp(y,low-.04*size,low)}
  return out;
 };
 let lowest=9;for(let i=1;i<p.array.length;i+=3)lowest=Math.min(lowest,p.array[i]);if(lowest>from-SHORT*size)return;
 // Hair that is combed up to a tie, or back to a plait, lies on the head and stays there. Only the tail swings.
 const held=tied?combed():null,made=strings(p.array,{from,cz,step:.07*size,held,wide:tied?9:undefined});if(!made)return;
 const {list,share}=made,long=from-Math.min(...list.map(s=>s.end)),[root,tip]=firm(hair.name,long/size),head=bone('Head'),headBack=boneInverses[names.indexOf('Head')],all=[...bones],inverses=[...boneInverses],first=[];
 for(const [c,s] of list.entries()){
  first.push(all.length);let parent=head;s.bones=[];
  for(let r=0;r<s.nodes.length-1;r++){const b=new LateBone();b.name='Hair_'+(c+1)+'_'+(r+1);parent.add(b);parent=b;s.bones.push(b);all.push(b);inverses.push(new T.Matrix4())}
 }
 // Weights: above `from` the hair stays with the head, as it was.
 const g=hair.geometry,oldI=g.attributes.skinIndex,oldW=g.attributes.skinWeight,index=new Uint16Array(4*p.count),weight=new Float32Array(4*p.count);
 for(let i=0;i<p.count;i++){
  if(p.array[3*i+1]>=from){for(let k=0;k<4;k++){index[4*i+k]=oldI.getComponent(i,k);weight[4*i+k]=oldW.getComponent(i,k)}continue}
  const h=held?.[i]||0,rows=share(i).map(([c,r,w])=>[first[c]+r,w*(1-h)]);if(h){rows.push([names.indexOf('Head'),h]);rows.sort((a,b)=>b[1]-a[1]);rows.length=Math.min(4,rows.length)}
  const sum=rows.reduce((t,r)=>t+r[1],0);rows.forEach(([j,w],k)=>{index[4*i+k]=j;weight[4*i+k]=w/sum});
 }
 // Where each joint lies, in points of the hair: with another body or face the joints go along.
 const near=list.map(s=>s.nodes.map(()=>[])),pick=Math.max(1,Math.floor(p.count/6000));
 for(let i=0;i<p.count;i+=pick)if(p.array[3*i+1]<from&&!(held?.[i]>.5))for(const [c,r,w] of share(i))near[c][r].push([i,w]);
 const mean=l=>{const v=new T.Vector3();let s=0;for(const [i,w] of l){s+=w;v.x+=w*p.getX(i);v.y+=w*p.getY(i);v.z+=w*p.getZ(i)}return s?v.multiplyScalar(1/s):null},start=near.map(c=>c.map(mean)),plain=list.map(s=>s.nodes.map(q=>new T.Vector3(...q)));
 // Switched off, the hair is held as it was: by the head and the back.
 const newI=new T.BufferAttribute(index,4),newW=new T.BufferAttribute(weight,4),hold=on=>{const I=on?newI:oldI;if(g.attributes.skinIndex===I)return;g.setAttribute('skinIndex',I);g.setAttribute('skinWeight',on?newW:oldW)};
 // The graphics card gives numbers back only while they belong to the geometry. So it lets go of them before others are shown.
 let shown=true;const change=on=>{if(on===shown)return;g.dispose();hold(shown=on)};hold(true);
 const plain0=hair.skeleton,skeleton=new T.Skeleton(all,inverses);hair.bind(skeleton,hair.bindMatrix);
 // The body, without the arms and without what lies loosely around it.
 let field,stamp,known,lid=[];
 const solidParts=()=>model.children.filter(o=>o.isSkinnedMesh&&o.visible&&/^mesh_(body|tee-|base-top|leggings|jeans|shorts|wear|costume|head)/.test(o.name)&&!LOOSE.test(o.name));
 // A style that is put on again gives the same body. Measuring it takes a moment, so some of its numbers are compared first.
 const print=()=>[hair,...solidParts()].map(o=>{const a=o.geometry.attributes.position.array;let n=a.length;for(let i=0;i<a.length;i+=61)n=(n*31+a[i])%1e6;return o.name+n}).join()+names.map((_,i)=>boneInverses[i].elements[13]).join();
 // While a slider moves, the joints go along, and the volume of the body waits until it rests: that takes much longer.
 const measure=(whole=true)=>{
  known=whole?print():null;
  const points=[],spot=new T.Vector3(),n=new T.Vector3(),placesOf=o=>{const {position:q}=o.geometry.attributes,out=new Float32Array(3*q.count);for(let i=0;i<q.count;i++)spot.fromBufferAttribute(q,i).applyMatrix4(o.bindMatrix).toArray(out,3*i);return out},skin=whole&&placesOf(body);
  // Another body shape: the joints of the body lie elsewhere, and all is a little larger or smaller.
  size=tall();cz=middle();at0.copy(at('Head'));const start0=from+at0.y-crown;high=at('Spine1').y;low=at('Spine').y-.02*size;neck=at('Neck').y;for(const m of arms){if(m.names){m.rest[0].copy(at(m.names[0]));m.rest[1].copy(at(m.names[1]))}else m.rest.forEach((v,i)=>v.set(0,at0.y+(.07+.07*i)*size,cz+.02*size));m.r0=m.wide[0]*size;m.r1=m.wide[1]*size}
  if(whole){lid=[];for(const o of model.children)if(o.visible&&/-cape$/.test(o.name))lid.push(...placesOf(o))}
  if(whole)for(const o of solidParts()){
   const {attributes:{position,skinIndex:I,skinWeight:W},index:list}=o.geometry,own=o.skeleton.bones.map(b=>/ForeArm|Hand|^(Left|Right)Arm/.test(b.name)?1:b.name==='Head'||/Eye|jaw/i.test(b.name)||tied&&b.name==='Neck'?2:0),use=new Uint8Array(position.count),place=placesOf(o),hood=/^mesh_wear/.test(o.name)?hoodOf(place,skin,at('Neck'),size):null;
   for(let i=0;i<position.count;i++){let arm=0,top=0;for(let k=0;k<4;k++){const t=own[I.getComponent(i,k)],w=W.getComponent(i,k);if(t===1)arm+=w;if(t===2)top+=w}
    if(hood?.[i])lid.push(place[3*i],place[3*i+1],place[3*i+2]);use[i]=!hood?.[i]&&arm<=.75&&top<=.6&&place[3*i+1]>=start0-long-.12*size}
   for(let t=0;t<list.count;t+=3){const f=[list.getX(t),list.getX(t+1),list.getX(t+2)];if(f.every(i=>use[i]))for(const i of f)points.push(place[3*i],place[3*i+1],place[3*i+2])}
  }
  // A coat is thicker than the shirt under it: hair that would hang inside comes out and lies on it.
  const worn=model.children.some(o=>o.visible&&/^mesh_(wear|costume)/.test(o.name));
  if(whole)field=points.length?solid(points,.016*size):()=>9;
  // The joints of the strings, and how close to the body each one may come: as close as it was made.
  for(const [c,s] of list.entries()){
   // (The tip has no points of its own. It goes along with the last joint.)
   s.at=plain[c].map((q,r)=>{while(r&&!start[c][r])r--;const now=mean(near[c][r]),was=start[c][r];return now&&was?q.clone().add(now).sub(was):q.clone()});
   // Below a hood or a cape it has less room to swing, or it would come out through the cloth.
   if(whole){
    const under=s.at.map(q=>{let d=9;for(let i=0;i<lid.length;i+=3)d=Math.min(d,(lid[i]-q.x)**2+(lid[i+1]-q.y)**2+(lid[i+2]-q.z)**2);return Math.sqrt(d)/size});
    s.free=under.map(d=>lerp(.2,1,ramp(d,.06,.12)));s.room=s.at.map((q,r)=>clamp(field(q,n),(worn?lerp(0,.013,ramp(under[r],.03,.065)):-.03)*size,(tied?.04:.03)*size));
   }
   s.arms=s.at.map(q=>arms.map(m=>{near2(q,...m.rest);return v.length()}));s.side=s.at.map(q=>new T.Vector3(q.x,0,q.z-cz).normalize());s.long=s.at.slice(1).map((q,r)=>q.distanceTo(s.at[r]));s.reach=s.long.reduce((l,d)=>[...l,l.at(-1)+d],[0]);s.way=s.at.slice(1).map((q,r)=>q.clone().sub(s.at[r]).normalize());
   s.lies=s.way.map((_,r)=>1-ramp((s.at[r].y+s.at[r+1].y)/2,neck-.04*size,neck+.16*size));
   for(const k of ['now','speed','goal','goal0','seen','last','dir'])s[k]??=s.at.map(()=>new T.Vector3());
   s.bones.forEach((b,r)=>{const i=first[c]+r;inverses[i].makeTranslation(-s.at[r].x,-s.at[r].y,-s.at[r].z);skeleton.boneInverses[i].copy(inverses[i]);
    if(r)b.position.subVectors(s.at[r],s.at[r-1]);else{b.matrix.copy(inverses[i]).invert().premultiply(headBack);b.matrix.decompose(b.position,b.quaternion,b.scale);s.rest0=b.quaternion.clone()}});
  }
 };
 const parts=['Spine2','Spine','Hips'].map(n=>({bone:bone(n),back:boneInverses[names.indexOf(n)],to:new T.Matrix4(),from:new T.Matrix4()}));
 let high,low,neck;const mixed=new T.Matrix4(),mixedTo=new T.Matrix4();
 // Neck, shoulders and upper arms: thickest at the joint of the shoulder, and a centimetre more, because hair between two strings cuts the corner. No joint of the hair is pushed further than it lay at first.
 const thick=/braid/.test(hair.name)?.023:0,arms=[['Neck','Head',.07,.066],...['Left','Right'].flatMap(s=>[[s+'Shoulder',s+'Arm',.097,.107],[s+'Arm',s+'ForeArm',.1,.056]])].map(([a,b,r0,r1])=>({names:[a,b],a:bone(a),b:bone(b),from:new T.Vector3(),to:new T.Vector3(),wide:[r0+thick,r1+thick],r0:0,r1:0,rest:[at(a),at(b)]})),skull={wide:[.08,.08],from:new T.Vector3(),to:new T.Vector3(),rest:[new T.Vector3(),new T.Vector3()]},near2=(x,a,b)=>{v.subVectors(b,a);const k=clamp(u.subVectors(x,a).dot(v)/v.lengthSq(),0,1);u.copy(a).addScaledVector(v,k);v.subVectors(x,u);return k};
 const pose0=new T.Matrix4(),turn=new T.Quaternion(),chest=new T.Quaternion(),q=new T.Quaternion(),w=new T.Quaternion(),v=new T.Vector3(),u=new T.Vector3(),out=new T.Vector3(),HIGH=new T.Vector3(0,1,0);let ready=false;
 // Only the joints that the hair needs, each after the one that it hangs on. The rest of the body is worked out when it is drawn.
 const places=new Map([[model,null]]),reach=b=>{if(!places.has(b)){reach(b.parent);places.set(b,new T.Matrix4())}};for(const b of [head,...parts.map(z=>z.bone),...arms.flatMap(m=>[m.a,m.b])])reach(b);arms.push(skull);
 // The body as it stands now, in the frame of the model.
 const read=()=>{
  for(const [b,m] of places)if(m){b.updateMatrix();const up=places.get(b.parent);if(up)m.multiplyMatrices(up,b.matrix);else m.copy(b.matrix)}
  const local=(b,m)=>m.copy(places.get(b));for(const z of parts){local(z.bone,z.to).multiply(z.back);z.from.copy(z.to).invert()}
  for(const m of arms)if(m.a){m.from.setFromMatrixPosition(local(m.a,pose0));m.to.setFromMatrixPosition(local(m.b,pose0))}
  local(head,pose0).multiply(headBack);turn.setFromRotationMatrix(pose0);chest.setFromRotationMatrix(parts[0].to);skull.from.copy(skull.rest[0]).applyMatrix4(pose0);skull.to.copy(skull.rest[1]).applyMatrix4(pose0);
 };
 // Pushes a place out of a thick line. A little inside: the nearest way. Deep inside: outwards from the body and up, whatever
 // side is nearer, so that hair does not jump from one side of an arm to the other.
 const off=new T.Vector3(),aside=(x,m,own,way)=>{
  const near=near2(x,m.from,m.to),d=v.length(),r=Math.min(own,lerp(m.r0,m.r1,near));if(d>=r)return;const k=d<1e-5?1:ramp((r-d)/r,.15,.6);
  if(k<1)off.copy(v).multiplyScalar((r-d)/d*(1-k));else off.set(0,0,0);
  if(k){u.subVectors(m.to,m.from).normalize();n.copy(way).addScaledVector(HIGH,.5);n.addScaledVector(u,-n.dot(u)).normalize();const b=v.dot(n);off.addScaledVector(n,k*(Math.sqrt(Math.max(0,b*b-d*d+r*r))-b))}
  x.add(off);
 };
 // Hair in front of the body or in it finds its place outside, on its own side: nothing is remembered here, so nothing can
 // be caught at a wrong place or jump back from there.
 const p0=new T.Vector3(),p1=new T.Vector3(),p2=new T.Vector3(),n=new T.Vector3(),outside=(x,room,way)=>{for(let i=0;i<6;i++){const d=field(x,out);if(d>room-5e-4*size)return;x.addScaledVector(way??out,room-d)}},lay=(x,s,r)=>{
  // Chest, waist and hips each move their own part of the body; in between it is a mixture, without a step.
  const y=v.copy(x).applyMatrix4(parts[1].from).y,a=ramp(y,high-.05*size,high+.05*size),c=1-ramp(y,low-.05*size,low+.05*size),b=Math.max(0,1-a-c);
  const mix=(key,to)=>{const [p,q,r]=parts,e=to.elements,f=p[key].elements,g=q[key].elements,h=r[key].elements;for(let i=0;i<16;i++)e[i]=a*f[i]+b*g[i]+c*h[i];return to};
  p0.copy(x).applyMatrix4(mix('from',mixed));p1.copy(p0);const side=s.side[r],w=1-ramp(p1.y,neck-.05*size,neck+.15*size);
  if(w){ // The shoulders keep it from winding itself around to the other side.
   const X=p1.x,Z=p1.z-cz,along=X*side.x+Z*side.z,across=X*side.z-Z*side.x,l=Math.abs(across);
   if(l*COS>along*SIN){const m=Math.max(0,along*COS+l*SIN),A=m*COS,B=Math.sign(across)*m*SIN;p1.x+=w*(side.x*A+side.z*B-X);p1.z+=w*(side.z*A-side.x*B-Z)}
  }
  // Hair that has slid to another place lies a little higher: between two strings it cuts the corner.
  const room=s.room[r]+.018*size*ramp(p1.distanceTo(s.at[r]),.03*size,.12*size);
  // A little inside: the nearest way out. Deep inside that may be the wrong one, and it goes out on its own side: hair of the
  // back must not come out at the chest. In between it is a mixture, so that nothing jumps.
  const d0=field(p1,out);
  if(d0<room){
   const k=ramp(-d0/size,.005,.03);p2.copy(p1);
   if(k<1)outside(p1,room,null);if(k){outside(p2,room,side);p1.lerp(p2,k);if(k<1)outside(p1,room,null)}
  }
  if(!p1.equals(p0)){mix('to',mixedTo);x.add(p1.applyMatrix4(mixedTo)).sub(p0.applyMatrix4(mixedTo))}
  p1.copy(side).transformDirection(parts[0].to);for(let i=0;i<arms.length;i++)aside(x,arms[i],s.arms[r][i],p1);
 };
 // The way of a joint by the weight of the hair alone, and as the head holds it.
 const goal=(s,r,to)=>{
  const k=lerp(root,tip,Math.min(1,r/Math.max(2,s.way.length-1))),w=s.way[r];
  to.set(w.x,0,w.z).applyQuaternion(turn);to.y=Math.min(-.2,w.y);to.normalize();
  // Blend from skull to chest at the nape. Remove the component of gravity
  // pressing through the back. Side locks should still fall freely.
  const f=tied?1:ramp(-s.side[r+1].z,0,.5);
  if(f){
   q.copy(turn).slerp(chest,s.lies[r]);
   if(tied)v.copy(s.side[r+1]);else v.set(0,0,-1);
   v.applyQuaternion(q);const load=-to.dot(v);
   if(load>0)to.addScaledVector(v,load*f).addScaledVector(u.copy(w).applyQuaternion(q),.5*load*f).normalize();
  }
  to.multiplyScalar(1-k);
  return to.add(u.copy(w).applyQuaternion(turn).multiplyScalar(k)).normalize();
 };
 // Puts a joint at its distance from the one above. It may not fold back from the way `to`.
 const join=(x,above,l,to)=>{
  x.sub(above);const a=x.dot(to),b=Math.sqrt(Math.max(0,x.lengthSq()-a*a));
  if(b*UP>a*OUT){const m=Math.max(0,a*UP+b*OUT);x.addScaledVector(to,-a).multiplyScalar(b>1e-9?m*OUT/b:0).addScaledVector(to,m*UP)}
  return x.addScaledVector(to,.1*l).setLength(l).add(above);
 };
 // Solve one row at a time; the rest length and contact constraints still
 // take precedence. There may be nine segments, not just eight.
 const rows=Math.max(...list.map(s=>s.nodes.length));
 const gather=(r,key)=>{
  for(let odd=0;odd<2;odd++)for(let c=odd;c+1<list.length;c+=2){
   const A=list[c],B=list[c+1],a=A[key][r],b=B[key][r];if(!a||!b)continue;
   const max=1.3*A.at[r].distanceTo(B.at[r]),d=v.subVectors(b,a).length();
   if(d>max){v.multiplyScalar(.5*(d-max)/d);a.add(v);b.sub(v)}
  }
 };
 const line=new T.Vector3(),drape=()=>{
  for(const s of list)s.goal[0].copy(s.at[0]).applyMatrix4(pose0);
  for(let r=1;r<rows;r++){
   for(const s of list)if(s.goal[r])s.goal[r].copy(goal(s,r-1,s.dir[r])).multiplyScalar(s.long[r-1]).add(s.goal[r-1]);
   for(let i=0;i<2;i++){
    gather(r,'goal');
    for(const s of list)if(s.goal[r]){lay(s.goal[r],s,r);join(s.goal[r],s.goal[r-1],s.long[r-1],s.dir[r])}
   }
  }
 };
 const aim=new T.Vector3(),step=(h,k,{drag,pull})=>{
  // A pendulum: long hair swings slowly.
  const keep=Math.exp(-drag*h),rate=pull*lerp(210,95,clamp(long/size/.5,0,1))*h;
  for(const {now,speed,goal,goal0} of list)for(let r=1;r<now.length;r++){aim.lerpVectors(goal0[r],goal[r],k).sub(now[r]);now[r].addScaledVector(speed[r].addScaledVector(aim,rate*(1+2/r)).multiplyScalar(keep),h)}
 };
 // What is shown: the place of rest, and from there as far as the hair may be away. It comes softly to that limit.
 const soft=(x,most)=>most*Math.tanh(x/most),back=new T.Quaternion(),bend=(x,a,b,l,most)=>{v.subVectors(x,a).normalize();u.subVectors(a,b).normalize();const c=v.dot(u);if(c<most){v.addScaledVector(u,-c).normalize().multiplyScalar(Math.sqrt(1-most*most)).addScaledVector(u,most);x.copy(a).addScaledVector(v,l)}},shape=(far,dt)=>{
  const up=ramp(u.copy(HIGH).applyQuaternion(turn).y,.1,.75),most=lerp(FLIP,Math.min(FLIP,FAR*far),up),rise=lerp(FLIP,RISE*far,up);
  for(const {now,speed,goal,seen,reach,free} of list)for(let r=1;r<now.length;r++){
   const o=seen[r].subVectors(now[r],goal[r]),l=o.length(),m=most*reach[r]*free[r];if(l<1e-9)continue;
   if(l>2*m){now[r].addScaledVector(o,2*m/l-1);speed[r].multiplyScalar(.8)}
   o.multiplyScalar(soft(l,m)/l);if(o.y>0)o.y=soft(o.y,rise*reach[r]);
  }
  // Neighbours hold together, as hair does.
  for(let r=1;r<rows;r++){let last=null;for(let c=0;c<list.length;c++){const s=list[c].seen[r],next=list[c+1]?.seen[r];if(!s){last=null;continue}const own=p0.copy(s);if(last)s.lerp(last,.25);if(next)s.addScaledVector(v.subVectors(next,own),.25);last=(last??new T.Vector3()).copy(own)}}
  for(const s of list){
   s.seen[0].copy(s.goal[0]);
   for(let r=1;r<s.seen.length;r++)s.seen[r].add(s.goal[r]);
  }
  for(let r=1;r<rows;r++)for(let i=0;i<=3;i++){
   if(i<3)gather(r,'seen');
   for(const s of list){
    const {goal,seen:t,long}=s,x=t[r];if(!x)continue;
    const l=long[r-1];line.subVectors(goal[r],goal[r-1]).normalize();
    join(x,t[r-1],l,line);if(r>1)bend(x,t[r-1],t[r-2],l,i<3?BEND:SHARP);
    if(i<3)lay(x,s,r);
   }
  }
  for(const s of list){
   const {seen:t,long,last}=s;
   // Seen from the head no part turns faster than this. It is a limit for flips and for a body that hits the hair.
   back.copy(turn).invert();p0.copy(t[0]);
   for(let r=1;r<t.length;r++){
    v.subVectors(t[r],p0).normalize().applyQuaternion(back);p0.copy(t[r]);const d=last[r-1];
    if(dt>=0){const a=d.angleTo(v),k=FAST*dt/a;if(k<1){const b=Math.sin(a);if(b>.05)v.multiplyScalar(Math.sin(k*a)/b).addScaledVector(d,Math.sin((1-k)*a)/b);else v.copy(d).addScaledVector(s.side[r],k).normalize()}}
    d.copy(v);t[r].copy(t[r-1]).addScaledVector(v.applyQuaternion(turn),long[r-1]);
   }}
 };
 const show=()=>{
  for(const s of list){
   // The first joint turns outwards, over the side of the head, and not the shortest way: that one changes from one side to
   // the other when the head is upside down.
   w.setFromUnitVectors(v.copy(s.way[0]),n.copy(v).add(s.side[0]).normalize());off.copy(n).applyQuaternion(turn);const on=turn.clone().multiply(w);
   for(const [r,b] of s.bones.entries()){
    if(r)off.copy(s.way[r]).applyQuaternion(on);u.subVectors(s.seen[r+1],s.seen[r]).normalize();const next=q.setFromUnitVectors(off,u).multiply(on).normalize();
    // In the frame of the joint above it.
    if(r)b.quaternion.copy(on).invert().multiply(next);else b.quaternion.copy(s.rest0).multiply(w.copy(turn).invert().multiply(next));
   on.copy(next);
   }
  }
 };
 const rest=()=>{for(const s of list)s.bones.forEach((b,r)=>r?b.quaternion.identity():b.quaternion.copy(s.rest0));ready=false};
 /** `dt` seconds have passed. Without a number the hair comes to rest in the pose that is shown. */
 const follow=dt=>{
  const next=p.version+'|'+actor.stamp;if(next!==stamp){if(actor.sliding)measure(false);else{stamp=next;if(print()!==known){measure();ready=false}}}
  const how=feel[bounce('natural')],free=(actor.swing??50)/50;change(!!how);if(!how)return rest();
  read();for(const s of list)[s.goal,s.goal0]=[s.goal0,s.goal];drape();
  const jump=!ready||!(dt>=0)||list[0].goal[0].distanceTo(list[0].goal0[0])>.35*size;
  if(jump)for(const {now,speed,goal} of list)for(const [r,x] of now.entries()){x.copy(goal[r]);speed[r].set(0,0,0)}
  else{const n=Math.ceil(dt/H-.01),now={pull:how.pull*(1.5-.5*free),drag:how.drag*(1.4-.4*free)};for(let i=1;i<=n;i++)step(dt/n,i/n,now)}
  ready=true;shape(how.far*lerp(.6,1,Math.min(1,free))*lerp(1,1.3,Math.max(0,free-1)),jump?NaN:dt);show();
 };
 const {strip}=actor;actor.strip=()=>{strip?.();rest()};
 // From here on secondary-motion.js leaves the hair alone, and only says what else moves it.
 actor.strings={
  /** Wind, or a blow: metres in a second, along a way in the frame of the model. */
  blow(way,speed){for(const s of list)for(let r=1;r<s.now.length;r++)s.speed[r].addScaledVector(way,speed*Math.min(1,.35+.65*r/(s.now.length-1)))},
  /** The whole person has turned by this angle. The hair stays behind a little. */
  turn(angle){angle=clamp(angle,-.25,.25)*.7;if(!ready||Math.abs(angle)<1e-5)return;q.setFromAxisAngle(HIGH,-angle);const c=u.copy(at0).applyMatrix4(pose0);for(const s of list)for(let r=1;r<s.now.length;r++)s.now[r].sub(c).applyQuaternion(q).add(c)}
 };
 measure();stamp=p.version+'|'+actor.stamp;rest();
 return {
  // Borrowed hair is fitted by its joints, and knows only its own.
  open:()=>hold(false),fit:()=>hold(shown),late:follow,rest,list,joints:()=>list.flatMap(s=>s.bones),
  /** The hair as it was before. */
  free(){delete actor.strings;change(false);hair.bind(plain0,hair.bindMatrix);for(const s of list)s.bones[0].removeFromParent();skeleton.dispose()}
 };
}
