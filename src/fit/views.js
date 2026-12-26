/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
// Fits one head to a front photo and photos of the turned face. The face model errs in its own way on every angle. So its points on a photo are only
// ever compared with its points on a render of our head from the same place, and what is left moves the head and the cameras together.
import * as T from 'three';
import {scene,after,verify} from './engine.js';
import {zero} from './solve.js';
import {neckLine,shiftFace} from './wear.js';
import {PIVOT,straightened,project,turn,angles} from './camera.js';
import {SIZE,COLS,knot} from './lattice.js';
import {MARKS,pack,unpack} from './sums.js';
import {sums} from './sums-away.js';
import {look} from './looks.js';

// Learned on pictures of rendered heads whose shape is known, never on a person. noise: millimetres the face model errs in the middle and at the rim of a face, from the front and turned;
// neighbours err alike, so all of them count as `crowd` times fewer. waves, even, depth, nose: how faces differ, see leaning(). far: the usual distance of the camera, distance: how much it differs, apart: within one sitting. sides: how uneven an even face comes out by chance, in millimetres. trust: how much more a mark counts that was moved by hand.
export const usual={noise:[[.45,1.4],[.7,2.3]],crowd:18,waves:[[4,45],[2.5,20],[1.2,10]],even:.6,depth:1.2,nose:2,simple:.5,rounds:7,far:900,distance:.7,apart:.2,loose:4,trust:8,sides:1.1,count:3};
export const W=512,H=640,SCALE=1.9;
/** Pictures of our own head from any place, with the renderer of the page. `only`: just the parts with these names, and nothing behind them. */
export function camera(renderer){
 const s=scene(),cam=new T.PerspectiveCamera(20,W/H,.01,10),back=new T.Color('#d7ddda');
 return (a,{R,far},hair=false,only=null)=>{
  s.background=only?null:back;
  if(renderer.getPixelRatio()!==1)renderer.setPixelRatio(1);
  if(renderer.domElement.width!==W||renderer.domElement.height!==H)renderer.setSize(W,H,false);
  renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
  const mid=new T.Vector3(0,a.eye,PIVOT/1000),d=far/1000;
  cam.fov=2*Math.atan(H/2/SCALE/far)*180/Math.PI;cam.near=Math.max(.02,d-.25);cam.far=d+3;cam.updateProjectionMatrix();
  cam.up.set(R[3],R[4],R[5]);cam.position.set(R[6],R[7],R[8]).multiplyScalar(d).add(mid);cam.lookAt(mid);
  const hidden=a.model.children.filter(o=>o.isMesh&&o.visible&&(only?!only.test(o.name):o===a.hair&&!hair));
  for(const o of hidden)o.visible=false;s.add(a.model);renderer.render(s,cam);a.model.removeFromParent();for(const o of hidden)o.visible=true;
  return renderer.domElement;
 };
}
const plane=({x,y})=>[(x-W/2)/SCALE,(y-H/2)/SCALE];
// The surface of the head as it is now, and as it was before the fit.
function skin(a){
 return ['mesh_head','mesh_brows-'].map(name=>a.parts.find(p=>p.o.name.startsWith(name))).map(p=>({name:p.o.name,rest:p.rest,index:p.geometry.index.array,normal:p.normal,now:p.o.geometry.attributes.position.array,hold:p.hold??=neckLine(p.o.name,p.rest,p.geometry,a.eye)}));
}
// Which point of the head lies under each mark: the nearest triangle in front, or else the nearest corner.
function under(parts,eye,{R,far},marks){
 const hits=marks.map(()=>({z:-1e9})),flat=parts.map(({now})=>{
  const n=now.length/3,xy=new Float64Array(2*n),z=new Float64Array(n);
  for(let i=0;i<n;i++){const v=[now[3*i]*1000,(now[3*i+1]-eye)*1000,now[3*i+2]*1000-PIVOT],q=project(R,far,v);xy[2*i]=q[0];xy[2*i+1]=q[1];z[i]=turn(R,v)[2]}
  return {xy,z};
 });
 parts.forEach((part,o)=>{
  const {xy,z}=flat[o];
  for(let t=0;t<part.index.length;t+=3){
   const i=part.index[t],j=part.index[t+1],k=part.index[t+2],ax=xy[2*i],ay=xy[2*i+1],bx=xy[2*j]-ax,by=xy[2*j+1]-ay,cx=xy[2*k]-ax,cy=xy[2*k+1]-ay,area=bx*cy-by*cx;
   if(area>-1e-9)continue; // y goes down here: what faces the camera turns this way.
   const lx=Math.min(0,bx,cx)+ax,hx=Math.max(0,bx,cx)+ax,ly=Math.min(0,by,cy)+ay,hy=Math.max(0,by,cy)+ay;
   for(let m=0;m<marks.length;m++){
    const px=marks[m][0],py=marks[m][1];if(px<lx||px>hx||py<ly||py>hy)continue;
    const u=((px-ax)*cy-(py-ay)*cx)/area,v=(bx*(py-ay)-by*(px-ax))/area;if(u<0||v<0||u+v>1)continue;
    const depth=z[i]*(1-u-v)+z[j]*u+z[k]*v;if(depth>hits[m].z)hits[m]={z:depth,part,ids:[i,j,k],share:[1-u-v,u,v]};
   }
  }
 });
 return hits.map((h,m)=>{
  if(!h.part){const part=parts[0],{xy,z}=flat[0];let d=1e9,b=0;for(let i=0;i<z.length;i++){const e=(xy[2*i]-marks[m][0])**2+(xy[2*i+1]-marks[m][1])**2;if(e<d&&z[i]>-20){d=e;b=i}}h={part,ids:[b,b,b],share:[1,0,0]}}
  return place(h,eye);
 });
}
function place({part,ids,share},eye){
 const mix=(a,s=1)=>[0,1,2].map(k=>ids.reduce((sum,i,n)=>sum+share[n]*a[3*i+k],0)*s),rest=mix(part.rest,1000),now=mix(part.now,1000);
 return {name:part.name,from:{ids,share},spot:[rest[0],eye*1000-rest[1],rest[2]],at:[now[0],now[1]-eye*1000,now[2]-PIVOT],normal:mix(part.normal),hold:part.hold?ids.reduce((s,i,n)=>s+share[n]*part.hold[i],0):1};
}
// What the fit from the front does at each knot of the free shape, in millimetres.
function settled(a,row){
 const {rest}=a.parts.find(p=>p.o.name==='mesh_head'),basic=row.original?.mesh_head,{views,...c}=row.c,near=[],from=[];
 for(let i=0;i<SIZE/3;i++){
  const [x,y,z]=knot(i%COLS,Math.floor(i/COLS)),p=[x/1000,a.eye-y/1000,z/1000];from.push(...p);
  if(c.retain&&basic){let d=1e9,b=0;for(let j=0;j<rest.length;j+=3){const e=(rest[j]-p[0])**2+(rest[j+1]-p[1])**2+(rest[j+2]-p[2])**2;if(e<d){d=e;b=j}}near.push(...basic.slice(b,b+3))}
 }
 const now=from.slice();shiftFace('mesh_head',now,from,a.eye,c,1,near.length?near:null);
 return now.map((v,i)=>(v-from[i])*(i%3===1?-1000:1000));
}
// Best move and scale of the picture for given marks.
function placed(photo,marks,weight){
 let n=0,ax=0,ay=0,bx=0,by=0;
 for(let i=0;i<MARKS;i++){const w=weight[i];n+=w;ax+=w*photo[i][0];ay+=w*photo[i][1];bx+=w*marks[i][0];by+=w*marks[i][1]}
 ax/=n;ay/=n;bx/=n;by/=n;let up=0,down=0;
 for(let i=0;i<MARKS;i++){const w=weight[i],x=marks[i][0]-bx,y=marks[i][1]-by;up+=w*(x*(photo[i][0]-ax)+y*(photo[i][1]-ay));down+=w*(x*x+y*y)}
 const s=up/down;return {s,x:ax-s*bx,y:ay-s*by};
}
// Two sheets for all pictures of a fit: a phone does not give back many hundred of them in time. What is drawn is copied by look() at once.
const sheets=[],sheet=n=>{const c=sheets[n]??=Object.assign(document.createElement('canvas'),{width:W,height:H});c.getContext('2d').setTransform(1,0,0,1,0,0);return c};
// The face model errs a little differently on every crop of a picture. The middle of several looks is steadier.
const looks=[[0,.85],[-12,.85],[12,.85],[6,.95],[-6,.75]];
async function steady(picture,ways=looks){
 const sum=Array.from({length:MARKS},()=>[0,0]),c=sheet(1),g=c.getContext('2d');
 const seen=(await Promise.all(ways.map(([tilt,size])=>{
  const m=new DOMMatrix().translate(W/2,H/2).rotate(tilt).scale(size).translate(-W/2,-H/2),b=m.inverse();
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#d7ddda';g.fillRect(0,0,W,H);g.setTransform(m);g.drawImage(picture,0,0);
  return look(c).then(faces=>faces.length===1&&faces[0].p.slice(0,MARKS).map(p=>plane(b.transformPoint(new DOMPoint(p.x,p.y)))));
 }))).filter(Boolean);
 if(!seen.length)return null;
 for(const marks of seen)marks.forEach((q,i)=>{sum[i][0]+=q[0]/seen.length;sum[i][1]+=q[1]/seen.length});
 return sum;
}
// Hair pulls the marks at the rim one way and a bare head the other way, by several millimetres. Between both they are right for most people.
// Long dark hair next to a turned face can also hide it from the face model. Then the bare head has to do.
export const sight=(a,shoot,count=3)=>async(pose,again=false)=>{
 const pair=await Promise.all([true,false].map(hair=>{const c=sheet(0);c.getContext('2d').drawImage(shoot(a,pose,hair),0,0);return steady(c,looks.slice(0,count))})),got=pair.filter(Boolean);
 if(!got.length&&!again)return sight(a,shoot,count)(pose,true);
 if(!got.length)throw Error('The fit lost the face. Try other photos.');
 return got[0].map((_,i)=>[0,1].map(e=>got.reduce((s,v)=>s+v[i][e],0)/got.length));
};
// Where each mark sits, on the untouched head from the front.
export async function origin(a,see){a.reset();return under(skin(a),a.eye,front,await see(front))}
export const front={R:[1,0,0,0,1,0,0,0,1],far:950};
// The photo cut like our own pictures of the head, so that the face model has the same task on both.
export async function cut({canvas,p},pose,home){
 const f=placed(p.slice(0,MARKS).map(({x,y})=>[x,y]),home.map(h=>project(pose.R,pose.far,h.at)),home.map(h=>Math.max(.05,turn(pose.R,h.normal)[2]))),z=SCALE/f.s,c=sheet(0),g=c.getContext('2d');
 g.fillStyle='#d7ddda';g.fillRect(0,0,W,H);g.setTransform(z,0,0,z,W/2-z*f.x,H/2-z*f.y);g.imageSmoothingQuality='high';g.drawImage(canvas,0,0);
 const marks=await steady(c);if(!marks)throw Error('The face is not clear enough in one of the photos.');
 return {marks,f};
}
/** `views`: the photos, front first, each {canvas, p, matrix} with what look() found, and maybe `pins`: a Map from the number of a mark to [x, y in the photo, share of 0 to 1, place on the skin]. `a`: a head of the fitting page, `row`: its fit to the front photo alone. The option `start`, {c, poses}, goes on from an earlier fit of the same photos. With the option `still` only the cameras are found, for the face of `row` as it is. More photos than three make it steadier.
 * `progress` gets a share from 0 to 1 many times. `options.check` throws when the person has stopped the fit. Returns the settings, what is known about each photo, and `known`: what another fit of the same photos need not find again. */
export async function fitViews(views,a,shoot,row,progress=()=>{},options={}){
 const away=options.away||sums();
 try{return await fitWith(away,views,a,shoot,row,progress,options)}finally{if(!options.away)away.close()}
}
async function fitWith(away,views,a,shoot,row,progress,options){
 const o={...usual,...options},see=sight(a,shoot,o.count),{home,bias}=o.known||{home:await origin(a,see),bias:(await look(shoot(a,front)))[0].matrix};
 // What the sums have to know. Work is counted in photos looked at, the last look at the finished face included.
 const {waves,even,depth,nose,simple,far,distance,apart,still}=o,people=!still&&o.people,rule={waves,even,depth,nose,simple,far,distance,apart,still,people,base:people?settled(a,row):null};
 const all=views.length*(1+(o.rounds+1)+(o.sides&&!o.still?3:0));let done=0;const tick=()=>{o.check?.();progress(Math.min(1,++done/all))};
 let state={x:null,cams:views.map(v=>({R:straightened(v.matrix,bias),far:o.far}))},best=null,step=1;
 const photos=o.known?.photos||[];if(!photos.length)for(const [v,view] of views.entries()){
  const photo=await cut(view,state.cams[v],home),{f}=photo;photo.sure=Array(MARKS).fill(1);photo.loose=Array(MARKS).fill(o.loose);photo.hand=Array(MARKS).fill(0);photos.push(photo);
  // Points that a person moved by hand: a place of the skin, where it belongs in the photo, and how much this holds. The face model has no say in them.
  photo.skin=new Map();for(const [i,[x,y,share,place]] of view.pins||[]){photo.marks[i]=[(x-f.x)/f.s,(y-f.y)/f.s];photo.skin.set(i,place);photo.sure[i]=1+(o.trust-1)*share;photo.loose[i]=o.loose/(1-.95*share);photo.hand[i]=share}
  tick();
 }
 // The other photos no longer hold such a point back with all their weight.
 const known={home,bias,photos};
 for(let i=0;i<MARKS;i++){const most=Math.max(...photos.map(p=>p.hand[i]));if(most)for(const p of photos)if(!p.hand[i])p.sure[i]=1-.8*most}
 let c={...zero(),...row.c,views:Array(SIZE).fill(0)};
 // One photo: every setting of its own fit stays as it is, also in the saved file. Only the free shape is looked for.
 if(people)c.views=await away.typical(rule.base);else{delete c.retain;delete c.retainCore}
 const open=x=>people?{...c,views:unpack(x).views}:unpack(x),core=people?SIZE:Infinity;
 if(o.start){c=o.start.c;state.cams=views.map((_,v)=>o.start.poses[v]||state.cams[v])}
 state.x=pack(c);
 const log=[];
 rounds:for(let round=0;round<=o.rounds;round++){
  const loud=round<2&&!o.start?2-.5*round:1; // At first the cameras move more than the face.
  let geo,less=0;
  // Where the surface would fold, go only a part of the way.
  for(;;){c=o.still?row.c:open(state.x);after(a,{...row,c},1,false);geo=verify(a);if(geo.valid||less++>5)break;const from=best?.state.x;state={...state,x:state.x.map((v,i)=>from?from[i]+(v-from[i])*.7:i<state.x.length-core?v:v*.8)}}
  const parts=skin(a),seen=[];let cost=await away.lean(state,rule);
  for(const [v,photo] of photos.entries()){
   const pose=state.cams[v];let marks;
   // Our own head was not recognized in this pose: the best state so far is the answer.
   try{marks=await see(pose)}catch(e){o.check?.();if(best?.geo.valid)break rounds;throw e}
   const here=under(parts,a.eye,pose,marks);
   // On the rim the marks slide over the skin, but not to the other side of the nose.
   const spots=home.map((h,i)=>turn(pose.R,here[i].normal)[2]>.1&&Math.hypot(...here[i].spot.map((x,k)=>x-h.spot[k]))<30?here[i]:place({part:parts.find(p=>p.name===h.name),...h.from},a.eye));
   for(const [i,s] of photo.skin){spots[i]=place({part:parts.find(p=>p.name===s.name),...s.from},a.eye);marks[i]=project(pose.R,pose.far,spots[i].at)}
   const [mid,rim]=o.noise[v?1:0],base=home.map(({spot:[x,y]})=>1/(loud*Math.sqrt(o.crowd)*(mid+rim*(Math.hypot(x,(y-20)*.6)/77)**3)));
   // One over the expected error of each mark. A mark far off, under hair or a hand, counts less.
   let w=base,fit,r;
   for(let k=0;k<3;k++){
    fit=placed(photo.marks,marks,w.map((x,i)=>(x*(1-photo.hand[i]))**2)); // Points moved by hand change the face, not the camera.
    r=marks.map((q,i)=>[(photo.marks[i][0]-fit.x)/fit.s-q[0],(photo.marks[i][1]-fit.y)/fit.s-q[1]]);
    w=base.map((b,i)=>photo.sure[i]*b/Math.sqrt(1+(r[i][0]**2+r[i][1]**2)*b*b*o.crowd/photo.loose[i]**2));
   }
   for(let i=0;i<MARKS;i++)cost+=(photo.sure[i]*photo.loose[i])**2/o.crowd*Math.log1p((r[i][0]**2+r[i][1]**2)*base[i]**2*o.crowd/photo.loose[i]**2);
   seen.push({marks,spots,r,w,fit,sure:photo.sure,hand:photo.hand});tick();
  }
  log.push({cost,geo:geo.valid,max:geo.max,cams:state.cams.map(p=>({...angles(p.R),far:p.far})),miss:seen.map(rms)});
  // A folded surface is never the answer.
  if(!best||!best.geo.valid||geo.valid&&(cost<best.cost||best.loud>1))best={cost,loud,state,seen,c,geo};
  if(round===o.rounds)break;
  // Go on from the best state. If the last step made it worse, take half of it.
  if(best.state!==state){step*=.5;if(step<.2)break}else step=Math.min(1,step*1.3);
  state=await away.advance(best.state,best.seen.map(({marks,spots,r,w,hand})=>({marks,spots,r,w,hand})),rule,step);
 }
 if(o.sides&&!o.still){
  const {values,size,keep}=await away.steadySides(best.c.views,o.sides),c={...best.c,views:values};after(a,{...row,c},1,false);
  if(verify(a).valid)return {...await fitViews(views,a,shoot,{...row,c},()=>tick(),{...options,away,sides:0,still:true,rounds:2,start:{c,poses:best.state.cams},known}),sides:{size,keep},log};
 }
 return {c:best.c,geo:best.geo,cost:best.cost,log,known,views:best.state.cams.map((p,v)=>({...angles(p.R),far:p.far,miss:rms(best.seen[v]),mouth:mouthGap(best.seen[v]),pose:p,...laid(photos[v].f,best.seen[v],p)}))};
}
/** How the photo lies on our own picture of the head, shoot(): a place of the head's plane in millimetres is s * place + x, y in pixels of the photo. `marks`: the points of the face on the head, `places`: where on the skin they are, `skin`: these places in the plane; at the rim of a turned face the two differ a little, `front`: does the skin there face the camera? */
const laid=(f,{fit,marks,spots},{R,far})=>({on:{s:f.s*fit.s,x:f.s*fit.x+f.x,y:f.s*fit.y+f.y},marks,skin:spots.map(({at})=>project(R,far,at)),places:spots.map(({name,from})=>({name,from})),front:spots.map(({normal})=>turn(R,normal)[2]>.12)});
const rms=({r,w,sure})=>{let s=0,n=0;r.forEach(([x,y],i)=>{const k=(w[i]/sure[i])**2;s+=k*(x*x+y*y);n+=k});return Math.sqrt(s/n)};
// How far the lips of the fitted face lie beside those of the photo, in millimetres, without a shift of the whole mouth.
const lips=[61,146,91,181,84,17,314,405,321,375,291,185,40,39,37,0,267,269,270,409,78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95];
const mouthGap=({r})=>{const n=lips.length,[a,b]=[0,1].map(k=>lips.reduce((s,i)=>s+r[i][k],0)/n);return Math.sqrt(lips.reduce((s,i)=>s+(r[i][0]-a)**2+(r[i][1]-b)**2,0)/n)};
