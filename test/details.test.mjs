/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Direction, place and real pixels: what a check of sizes alone lets through.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {dressed,pose} from './actor.mjs';
import {secondaryMotion} from '../src/secondary-motion.js';
import {builds,bustLevels,choose,clean} from '../src/body.js';
import {finishLook,releaseImage} from '../src/finish.js';
import {spreadHair} from '../src/hair-map.js';
import {joinNormals,levelSeams,smoothJoins} from '../src/seams.js';
import {hairMaterial} from '../src/studio-light.js';

const {smoothstep:ramp,clamp}=T.MathUtils;
const mesh=(a,name)=>a.model.children.find(o=>o.name.startsWith('mesh_'+name));
const uniforms=o=>{const s={...T.ShaderLib.standard,uniforms:{}};o.material.onBeforeCompile(s);return s};
const points=o=>{
 const p=o.geometry.attributes.position,v=new T.Vector3(),out=[];
 for(let i=0;i<p.count;i++)out.push(o.applyBoneTransform(i,v.fromBufferAttribute(p,i)).clone());
 return out;
};
// The formulas of the vertex shader, and proof that the shader still has them.
const CLOTH=(x,y,z,s)=>ramp(z*s,.045,.105)*(1-ramp(Math.abs(x*s),.103,.16))*(1-ramp(Math.abs(y*s-.736),.041,.102));
const LOCKS=(y,[top,scale])=>{const d=clamp((top-y)*scale,0,1);return d*d*(2-d)};
const same=(shader,...lines)=>{for(const line of lines)assert.ok(shader.vertexShader.includes(line),line)};
async function moved(style,turn){
 const a=await dressed('f01.glb',{outfit:'tank',haircut:'long01',...style}),hips=a.joints.get('Hips')[0];
 const step=(t,x)=>{
  pose(a,'Studio',{},{move:'Idle',t:0});hips.position.x+=x;
  for(const [name,angle] of Object.entries(turn))a.joints.get(name)[0].rotateY(angle);
  secondaryMotion(a,t,{move:'Idle',profile:{}});
 };
 for(let i=0;i<4;i++)step(i/60,0);
 for(let i=0;i<4;i++)step((4+i)/60,.012*(i+1));
 return a;
}
test('hair and chest trail behind a sudden sideways step, also with a turned head or chest',async()=>{
 for(const haircut of ['long01','ponytail01'])for(const turn of [{},{Head:1.2},{Spine1:.9,Head:-.6}]){
  const a=await moved({haircut},turn);
  try{
   a.model.updateMatrixWorld(true);
   for(const [name,weigh] of [['hair-',(p,u)=>LOCKS(p.y,u.hsLocks.value.toArray())],['base-top',(p,u)=>CLOTH(p.x,p.y,p.z,u.hsFollow.value.w)]]){
    const o=mesh(a,name),{uniforms:u}=uniforms(o),f=u.hsFollow.value,p=o.geometry.attributes.position;
    const from=new T.Vector3(),to=new T.Vector3(),sum=new T.Vector3();
    for(let i=0;i<p.count;i+=3){
     const w=weigh(from.fromBufferAttribute(p,i),u);
     if(w<.3)continue;
     to.copy(from).add(new T.Vector3(f.x,f.y,f.z).multiplyScalar(w));
     sum.add(o.applyBoneTransform(i,to).sub(o.applyBoneTransform(i,from)));
    }
    assert.ok(sum.length()>.001,name+' moves');sum.normalize();
    assert.ok(sum.x<-.9,name+' '+JSON.stringify(turn)+' goes '+sum.toArray().map(v=>v.toFixed(2)));
   }
  }finally{a.dispose()}
 }
});
test('only the lengths of the hair and the bust move: not the scalp, face, belly, collar or arms',async()=>{
 for(const id of ['f01','c08-lite'])for(const haircut of ['long01','ponytail01']){
  const a=await dressed(id+'.glb',{outfit:'tank',haircut});
  try{
   for(let i=0;i<9;i++){pose(a,'Studio',{},{move:'Dance',t:i/30});secondaryMotion(a,i/30,{move:'Dance',profile:{}})}
   const hair=mesh(a,'hair-'),top=mesh(a,'base-top'),locks=uniforms(hair),cloth=uniforms(top),h=a.height*.01;
   same(locks,'clamp((hsLocks.x-position.y)*hsLocks.y,0.0,1.0)','drop*drop*(2.0-drop)','transformed+=hsFollow.xyz*weight');
   same(cloth,'position*hsFollow.w','smoothstep(.045,.105,p.z)*(1.0-smoothstep(.103,.16,abs(p.x)))','1.0-smoothstep(.041,.102,abs(p.y-.736))','transformed+=hsFollow.xyz*f');
   const range=locks.uniforms.hsLocks.value.toArray(),p=hair.geometry.attributes.position;
   let tip=0;
   for(let i=0;i<p.count;i++){
    const w=LOCKS(p.getY(i),range);tip=Math.max(tip,w);
    if(p.getY(i)>a.eye)assert.equal(w,0,'scalp');
   }
   assert.ok(tip>.95);
   const s=cloth.uniforms.hsFollow.value.w;
   let apex=0,peak=0,at;
   const q=top.geometry.attributes.position;
   for(let i=0;i<q.count;i++){
    const [x,y,z]=[q.getX(i),q.getY(i),q.getZ(i)],w=CLOTH(x,y,z,s);
    if(w>.05)assert.ok(y>.62*h&&y<.86*h&&z>0,'only the bust, not '+[x,y,z]);
    if(Math.abs(x)>.03&&Math.abs(x)<.12&&y>.6*h&&y<.85*h&&z>peak){peak=z;at=y;apex=w}
   }
   assert.ok(apex>.9,'the bust itself moves '+at);
   assert.match(uniforms(mesh(a,'body')).vertexShader,/#ifndef USE_MORPHTARGETS/);
   if(mesh(a,'head').material!==mesh(a,'body').material)assert.ok(!uniforms(mesh(a,'head')).uniforms.hsFollow,'face');
  }finally{a.dispose()}
 }
});
test('a larger bust moves further, and support holds it',async()=>{
 const a=await dressed('f01.glb',{outfit:'tank'});
 try{
  const peak=profile=>{
   let most=0;
   for(let i=0;i<=60;i++){
    pose(a,'Studio',profile,{move:'Run',t:i/30});secondaryMotion(a,i/30,{move:'Run',profile});
    const f=uniforms(mesh(a,'base-top')).uniforms.hsFollow.value;most=Math.max(most,Math.hypot(f.x,f.y,f.z));
   }
   return most;
  };
  const sizes=['A','C','D','H'].map(k=>peak({cupsize:bustLevels[k]}));
  for(let i=1;i<sizes.length;i++)assert.ok(sizes[i]>sizes[i-1]*1.04,sizes.join());
  assert.ok(peak({cupsize:bustLevels.H,support:1})<sizes[3]*.7);
 }finally{a.dispose()}
});
test('a body type keeps the sports bra setting',()=>{
 assert.equal(choose(builds.Fuller,{support:1,weight:3}).support,1);
 assert.equal(clean(choose(builds.Fuller,{support:1})).weight,builds.Fuller.weight);
 assert.ok(!('support' in choose(builds.Fuller,{support:0})));
});

// A canvas with real pixels. Scaling takes the closest pixel.
function page(){
 const made=[],doc={createElement(){
  let w=1,h=1,data=new Uint8ClampedArray(4);
  const c={ownerDocument:doc,get width(){return w},set width(v){w=v;data=new Uint8ClampedArray(4*w*h)},get height(){return h},set height(v){h=v;data=new Uint8ClampedArray(4*w*h)},
   get data(){return data},getContext:()=>({canvas:c,
    drawImage(im,x,y,dw=im.width,dh=im.height){for(let j=0;j<dh;j++)for(let i=0;i<dw;i++){const k=4*(Math.floor(j*im.height/dh)*im.width+Math.floor(i*im.width/dw));data.set(im.data.subarray(k,k+4),4*(j*w+i))}},
    getImageData(x,y,a,b){const out=new Uint8ClampedArray(4*a*b);for(let j=0;j<b;j++)out.set(data.subarray(4*((y+j)*w+x),4*((y+j)*w+x+a)),4*j*a);return {data:out,width:a,height:b}},
    putImageData(im,x,y){for(let j=0;j<im.height;j++)data.set(im.data.subarray(4*j*im.width,4*(j+1)*im.width),4*((y+j)*w+x))}})};
  made.push(c);return c;
 }};
 return {doc,made};
}
test('the finished maps reach the materials: lifted legs, softer hair, no dark edge, freed images',t=>{
 const old=globalThis.document,{doc}=page();globalThis.document=doc;t.after(()=>{globalThis.document=old});
 const n=256,picture=paint=>{const im={width:n,height:n,open:true,data:new Uint8ClampedArray(4*n*n),close(){this.open=false}};for(let y=0;y<n;y++)for(let x=0;x<n;x++)im.data.set(paint(x,y),4*(y*n+x));return im};
 const skin=picture((x,y)=>y<n/2?[190,150,125,255]:[165,128,104,255]),cards=picture(x=>x%8<2?[240,240,240,255]:[0,0,0,0]);
 const make=(name,image)=>{
  const g=new T.PlaneGeometry(1,1),map=new T.Texture(image);map.flipY=false;map.anisotropy=4;map.wrapS=T.RepeatWrapping;
  const o=new T.Mesh(g,new T.MeshStandardMaterial({map}));o.name=name;return o;
 };
 const body=make('mesh_body',skin),hair=make('mesh_hair-long01',cards),shorts=make('mesh_shorts-denim',null),model=new T.Group();
 model.add(body,hair,shorts);
 const first=body.material.map;
 finishLook({model});
 assert.equal(body.material.map,first,'head and body go on sharing one texture');
 const at=(x,y)=>[...first.image.data.subarray(4*(y*n+x),4*(y*n+x)+3)];
 const leg=at(Math.round(.19*n),Math.round(.72*n)),arm=at(Math.round(.158*n),Math.round(.174*n));
 assert.ok(leg[1]>140,'lifted '+leg);assert.deepEqual(arm,[190,150,125]);
 assert.deepEqual(at(3,250),[165,128,104],'outside the legs');
 const map=hair.material.map;
 assert.ok(map.isDataTexture&&map.version>0);
 assert.equal(map.wrapS,T.RepeatWrapping);assert.equal(map.anisotropy,4);assert.equal(map.flipY,false);
 const strand=[...map.image.data.subarray(0,4)],gap=[...map.image.data.subarray(16,20)];
 assert.ok(strand[0]<212&&strand[0]>170);assert.equal(gap[3],0);
 assert.ok(Math.abs(gap[0]-strand[0])<=1,'clear pixels take the color of the hair');
 assert.ok(!skin.open&&!cards.open);
 const again=map.image;finishLook({model});assert.equal(hair.material.map.image,again,'once only');
 const bitmap={open:true,close(){this.open=false}};releaseImage(bitmap);assert.ok(!bitmap.open);
 releaseImage(first.image);assert.equal(first.image.width*first.image.height,1);releaseImage(null);
 const empty=new Uint8ClampedArray(16);spreadHair(empty,2,2);assert.ok(empty.every(v=>!v));
});
test('two pieces of the skin map meet in one color, and the change stays close to the cut',()=>{
 // A strip of skin 40 cm long, cut in the middle. The halves lie apart on the map.
 const position=[],uv=[],index=[],w=200,h=100,data=new Uint8ClampedArray(4*w*h);
 for(let half=0;half<2;half++)for(let k=0;k<=20;k++)for(let s=0;s<2;s++){position.push(s*.05,(half*20+k)*.01,0);uv.push((half ? .55:.05)+k/20*.4,.3+s*.4)}
 for(let half=0;half<2;half++)for(let k=0;k<20;k++){const a=half*42+2*k;index.push(a,a+1,a+2,a+1,a+3,a+2)}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)data.set(x<100?[180,140,120,255]:[150,110,90,255],4*(y*w+x));
 const before=data.slice();
 assert.ok(levelSeams(data,w,h,{position,uv,index}));
 const red=x=>data[4*(50*w+x)];
 assert.ok(Math.abs(red(88)-red(111))<=4,'the step of 30 is gone: '+red(88)+' '+red(111));
 assert.equal(red(20),180);assert.equal(red(180),150);
 for(let x=1;x<w;x++)if(Math.abs(x-100)>12)assert.ok(Math.abs(red(x)-red(x-1))<=5,'no new edge at '+x);
 for(const y of [5,95])for(let x=0;x<w;x++)assert.equal(data[4*(y*w+x)],before[4*(y*w+x)]);
 // One piece without a cut is left alone.
 assert.equal(levelSeams(before,w,h,{position:position.slice(0,126),uv:uv.slice(0,84),index:index.slice(0,120)}),false);
});
test('cuts in the map are smooth in the light, hems stay sharp, and the neck is one surface',async()=>{
 const cut=smoothJoins([[0,0,0,0,0,0,0,0,0],[0,0,1,.1,0,.995,0,0,-1]]),n=[0,0,1,1,0,0,0,0,-1];
 joinNormals(cut,n);assert.ok(Math.abs(n[0]-n[3])<1e-9&&n[0]>.5);assert.deepEqual(n.slice(6),[0,0,-1]);
 for(const [id,style] of [['f01',{outfit:'tank',footwear:'bare'}],['c06-lite',{outfit:'s'}],['m01',{}]]){
  const a=await dressed(id+'.glb',style);
  try{
   a.fit({weight:35});
   const head=mesh(a,'head').geometry.attributes,body=mesh(a,'body').geometry.attributes,places=new Map();
   let pairs=0,neck=0;
   const key=(p,i)=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2e4)).join();
   const gap=(p,i,q,j)=>Math.hypot(p.getX(i)-q.getX(j),p.getY(i)-q.getY(j),p.getZ(i)-q.getZ(j));
   for(let i=0;i<body.position.count;i++){
    const k=key(body.position,i),j=places.get(k);
    if(j===undefined)places.set(k,i);
    else if(body.position.getY(i)<.5){pairs++;assert.ok(gap(body.normal,i,body.normal,j)<1e-5,id+' cut at '+k)}
   }
   for(let i=0;i<head.position.count;i++){const j=places.get(key(head.position,i));if(j!==undefined){neck++;assert.ok(gap(head.normal,i,body.normal,j)<1e-5,id+' neck')}}
   if(style.footwear==='bare')assert.ok(pairs>100);
   assert.ok(neck>30,id+' '+neck);
  }finally{a.dispose()}
 }
});
test('hair cards keep a soft sheen without a hard rim',()=>{
 const m=hairMaterial(new T.MeshStandardMaterial({metalness:.4,roughness:.2})),s={...T.ShaderLib.standard,uniforms:{}};
 m.onBeforeCompile(s);
 assert.equal(m.metalness,0);assert.ok(m.roughness>=.8);
 for(const kind of ['direct','indirect']){
  const gain=Number(s.fragmentShader.match(new RegExp('reflectedLight\\.'+kind+'Specular \\*= ([\\d.]+)'))?.[1]);
  assert.ok(gain>.05&&gain<=.35,kind+' '+gain);
 }
});

// Closest vertex of `solid` and the signed distance along its normal.
function field(o,keep){
 const at=points(o),n=o.geometry.attributes.normal,m=new T.Matrix4(),used=[...new Set(o.geometry.index.array)].filter(i=>keep(at[i]));
 const normal=used.map(i=>{
  const {skinIndex:s,skinWeight:w}=o.geometry.attributes,sum=new T.Vector3(),v=new T.Vector3();
  for(let k=0;k<4;k++)sum.addScaledVector(v.fromBufferAttribute(n,i).transformDirection(m.multiplyMatrices(o.skeleton.bones[s.getComponent(i,k)].matrixWorld,o.skeleton.boneInverses[s.getComponent(i,k)])),w.getComponent(i,k));
  return sum.normalize();
 });
 return p=>{
  let best=Infinity,k=-1;
  for(let j=0;j<used.length;j++){const d=p.distanceToSquared(at[used[j]]);if(d<best){best=d;k=j}}
  return [Math.sqrt(best),p.clone().sub(at[used[k]]).dot(normal[k])];
 };
}
test('hands stay out of the clothes in everyday moves, on slim and full figures',async()=>{
 for(const [id,style] of [['f01',{outfit:'tank'}],['c06-lite',{outfit:'c'}],['m01',{outfit:'casual'}]]){
  const a=await dressed(id+'.glb',style);
  try{
   const low=a.model.children.find(o=>/^mesh_(shorts|leggings|jeans)/.test(o.name));
   for(const profile of [{},{weight:60,...(id[0]==='m'?{}:{hipWidth:43})}])for(const move of ['Idle','Talk','SitIdle','Walk'])for(const t of [0,1.3,2.7]){
    pose(a,'Studio',profile,{move,t});a.root.updateMatrixWorld(true);
    // Bones are in world space, vertices in the space of the figure.
    const s=a.model.getWorldScale(new T.Vector3()).x,inside=field(low,()=>true);
    for(const side of ['Left','Right'])for(const joint of ['Hand','HandIndex1','HandMiddle2','HandPinky1']){
     const p=a.model.worldToLocal(a.joints.get(side+joint)[0].getWorldPosition(new T.Vector3()));
     const [far,depth]=inside(p);
     assert.ok(far>.05||depth>.002,[id,move,t,side+joint,(depth*1000).toFixed(1)+' mm',s.toFixed(1)].join(' '));
    }
   }
  }finally{a.dispose()}
 }
});
test('a dance keeps its own arms, and looking twice gives the same pose',async()=>{
 const a=await dressed('f01.glb',{outfit:'tank'});
 try{
  const arm=()=>a.joints.get('LeftArm')[0].quaternion.toArray();
  const hand=()=>a.model.worldToLocal(a.joints.get('RightHand')[0].getWorldPosition(new T.Vector3())).x;
  pose(a,'Studio',{},{move:'Idle',t:1});const idle=arm(),near=hand();
  pose(a,'Studio',{},{move:'Dance',t:1});const slim=arm();
  pose(a,'Studio',{weight:80},{move:'Dance',t:1});assert.ok(arm().every((v,i)=>Math.abs(v-slim[i])<1e-6));
  pose(a,'Studio',{hipWidth:100,thigh:100},{move:'Idle',t:1});assert.ok(hand()<near-.003,'wider hips hold the arms wider');
  pose(a,'Studio',{},{move:'Idle',t:1});assert.ok(arm().every((v,i)=>Math.abs(v-idle[i])<1e-6));
 }finally{a.dispose()}
});
test('sitting down lays the tank over the shorts, and standing up restores it exactly',async()=>{
 for(const id of ['f01','c06-lite']){
  const a=await dressed(id+'.glb',{outfit:'tank'}),top=mesh(a,'base-top'),shorts=mesh(a,'shorts-denim');
  try{
   for(const profile of [{},builds.Fuller]){
    pose(a,'Studio',profile,{move:'Idle',t:0});
    const stand=[top.geometry.attributes.position.array.slice(),top.geometry.attributes.normal.array.slice()];
    pose(a,'Studio',profile,{move:'SitIdle',t:0});a.root.updateMatrixWorld(true);
    const cloth=points(top),pants=points(shorts),inside=field(shorts,()=>true),rest=top.geometry.attributes.position;
    const floor=pants.reduce((y,p)=>Math.min(y,p.y),Infinity);
    const hem=stand[0].reduce((y,v,i)=>i%3===1?Math.min(y,v):y,Infinity);
    let buried=0,seen=0;
    for(const i of new Set(top.geometry.index.array)){
     if(stand[0][3*i+1]>hem+.12)continue;
     assert.ok(cloth[i].y>floor-.002,id+' hangs below the seat');
     const [far,depth]=inside(cloth[i]);
     if(far<.03){seen++;if(depth<-.002)buried++}
    }
    assert.ok(seen>40&&buried<=seen*.02,id+' '+buried+' of '+seen);
    assert.ok(rest.array.some((v,i)=>v!==stand[0][i]));
    pose(a,'Studio',profile,{move:'Idle',t:0});
    assert.deepEqual(rest.array,stand[0]);assert.deepEqual(top.geometry.attributes.normal.array,stand[1]);
   }
  }finally{a.dispose()}
 }
});
test('the tank covers the skin behind it, with and without support',async()=>{
 for(const id of ['f01','c06-lite']){
  const a=await dressed(id+'.glb',{outfit:'tank'});
  try{
   for(const profile of [{},{cupsize:118},{cupsize:118,support:1},builds.Fuller]){
    a.fit(profile);
    const skin=mesh(a,'body').geometry,cloth=mesh(a,'base-top').geometry,p=cloth.attributes.position,q=skin.attributes.position;
    const t=[];for(let i=0;i<cloth.index.count;i+=3)t.push([0,1,2].map(k=>new T.Vector3().fromBufferAttribute(p,cloth.index.getX(i+k))));
    let checked=0,worst=Infinity;
    for(const i of new Set(skin.index.array)){
     const x=q.getX(i),y=q.getY(i),z=q.getZ(i);
     if(Math.abs(x)>.137||y<1.12||y>1.285||z<.046)continue;
     let front=-Infinity;
     for(const [A,B,C] of t){
      const d=(B.y-C.y)*(A.x-C.x)+(C.x-B.x)*(A.y-C.y),u=((B.y-C.y)*(x-C.x)+(C.x-B.x)*(y-C.y))/d,v=((C.y-A.y)*(x-C.x)+(A.x-C.x)*(y-C.y))/d;
      if(u>=0&&v>=0&&u+v<=1)front=Math.max(front,u*A.z+v*B.z+(1-u-v)*C.z);
     }
     checked++;worst=Math.min(worst,front-z);
    }
    assert.ok(checked>10&&worst>.007,id+' '+JSON.stringify(profile)+' '+(worst*1000).toFixed(1)+' mm of '+checked);
   }
  }finally{a.dispose()}
 }
});
test('support rounds the cups and bridges the middle, and leaves collar and waist alone',async()=>{
 const a=await dressed('f01.glb',{outfit:'tank'});
 try{
  const p=mesh(a,'base-top').geometry.attributes.position;
  const shape=profile=>{
   a.fit(profile);
   let apex=0,middle=0;
   for(let i=0;i<p.count;i++){const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i);if(y<1.17||y>1.28)continue;if(x>.05&&x<.12)apex=Math.max(apex,z);if(x<.012)middle=Math.max(middle,z)}
   return {apex,middle,all:p.array.slice()};
  };
  const free=shape({cupsize:118}),held=shape({cupsize:118,support:1});
  assert.ok(held.middle>free.middle+.004,'a bridge of fabric in the middle');assert.ok(held.apex>free.apex+.003);
  let most=0;
  for(let i=0;i<free.all.length;i+=3){
   const d=Math.hypot(free.all[i]-held.all[i],free.all[i+1]-held.all[i+1],free.all[i+2]-held.all[i+2]);
   if(free.all[i+1]>1.43||free.all[i+1]<1.0)assert.ok(d<.0005);
   most=Math.max(most,d);
  }
  assert.ok(most>.004&&most<.05,'visible, not extreme: '+most);
 }finally{a.dispose()}
});
test('the tee falls over the waistband of the leggings all the way round',async()=>{
 for(const id of ['f01','c06','s06-lite']){
  const a=await dressed(id+'.glb',{outfit:'c'});
  try{
   for(const profile of [{},builds.Fuller]){
    a.fit(profile);
    const tee=mesh(a,'tee-fitted').geometry.attributes.position,pants=mesh(a,'leggings-sport').geometry.attributes.position;
    for(let k=0;k<12;k++){
     const lie=p=>{const v=[];for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)-.02;if(Math.abs(x)<.26&&Math.floor((Math.atan2(z,x)/Math.PI+1)*6)%12===k)v.push(p.getY(i))}return v};
     assert.ok(Math.min(...lie(tee))<Math.max(...lie(pants))-.02,id+' side '+k);
    }
   }
  }finally{a.dispose()}
 }
});
