/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Calm shoulders, and arms that keep their form when they turn.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
const {dressed,plain,pose}=await import('./actor.mjs');
const {codes}=await import('../src/catalog.js');
const {kept,sink,reweigh,under}=await import('../src/shoulders.js');
const {firstWeights}=await import('../src/weights.js');
const {around,SHARES}=await import('../src/twists.js');
const {partOf}=await import('../src/actions.js');
const {meet,palm}=await import('../src/duet.js');
const V=T.Vector3,deg=180/Math.PI,show=(a,move,t)=>pose(a,'Studio',{},{move,t}),at=(a,n)=>new V().setFromMatrixPosition(a.joints.get(n)[0].matrixWorld),size=a=>a.model.getWorldScale(new V()).x;
// How high the cloth stands half way between the neck and the arm, seen from the neck, in millimetres.
const top=(a,s='Left')=>{
 a.root.updateMatrixWorld(true);const mesh=a.model.children.find(o=>/^mesh_(tee-|base-top)/.test(o.name)),j=at(a,s+'Arm'),n=at(a,'Neck'),v=new V(),way=j.clone().sub(n);let high=-Infinity;
 for(let i=0;i<mesh.geometry.attributes.position.count;i++){mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld);const t=v.clone().sub(n).dot(way)/way.lengthSq();if(t>.55&&t<.8&&v.distanceTo(j)<.2*size(a))high=Math.max(high,v.y-n.y)}return high/size(a)*1000;
};
test('the arm keeps its share outside the joint and below it, and loses it towards the neck',()=>{
 assert.equal(kept(.2,.05),1);assert.equal(kept(-.15,.05),0);assert.equal(kept(-.15,-.06),1);for(let x=-.2;x<.2;x+=.01)assert.ok(kept(x+.01,.05)>=kept(x,.05));
 assert.equal(sink(-45),0);assert.equal(sink(60),0);assert.equal(sink(-90),12);
 const names=['Spine2','LeftShoulder','LeftArm','Neck','Head'],sides={Left:{at:[.2,1.4,0],way:1,to:1},Right:{at:[-.2,1.4,0],way:-1,to:1}};
 const out=reweigh([.1,1.46,0],Uint16Array.of(2,0,3,4),Float32Array.of(.5,.3,.15,.05),names,sides),now=n=>[0,1,2,3].reduce((t,k)=>t+(out.bone[k]===n?out.share[k]:0),0);
 assert.ok(Math.abs(out.share.reduce((x,y)=>x+y)-1)<1e-6);assert.ok(now(2)<.01);assert.ok(now(1)>.45);assert.ok(now(0)>.29);
 // Skin below a sleeve moves as much as the cloth above it, skin far away from it by its own place.
 const c={places:[.1,1.4,0, .2,1.4,0, .1,1.4,.1],loose:[0,1,0],index:[0,1,2],near:[0,1,2],faces:new Map([[0,[0]],[1,[0]],[2,[0]]])};
 const at=under([c],new V(.15,1.39,.01),.9);assert.ok(Math.abs(at.loose-.5)<1e-6&&Math.abs(at.far-.01)<1e-6);assert.equal(under([c],new V(.15,1.3,.01),.9).loose,.9);assert.equal(under([],new V(),.3).loose,.3);
 assert.equal(reweigh([.4,1.46,0],Uint16Array.of(2,0,0,0),Float32Array.of(1,0,0,0),names,sides),null);
});
for(const id of codes)test('no hump on the shoulder of '+id+' when the arms hang',async()=>{
 const src=id+'-lite.glb',old=await plain(src,{}),a=await dressed(src,{});
 for(const who of [old,a])show(who,'Still',0);assert.ok(Math.abs(top(a)-top(old))<.01,'the rest pose stays');
 for(const who of [old,a])show(who,'Walk',.5);assert.ok(top(a)<top(old)-9,'before '+top(old).toFixed(0)+' now '+top(a).toFixed(0));assert.ok(at(a,'LeftHand').distanceTo(at(old,'LeftHand'))/size(a)<.055);
 for(const o of a.model.children)if(o.isSkinnedMesh){const w=o.geometry.attributes.skinWeight;for(let i=0;i<w.count;i+=7){let s=0;for(let k=0;k<4;k++)s+=w.getComponent(i,k);assert.ok(Math.abs(s-1)<.01,o.name)}}
 old.dispose();a.dispose();
});
test('sliders and clothes measure the weights that a mesh came with',async()=>{
 const a=await dressed('c06-lite.glb',{outfit:'swordsman'}),b=await plain('c06-lite.glb',{outfit:'swordsman'}),body=o=>o.model.getObjectByName('mesh_body').geometry;
 assert.deepEqual([...firstWeights(body(a)).skinWeight.array],[...body(b).attributes.skinWeight.array]);assert.notEqual(body(a).attributes.skinWeight,firstWeights(body(a)).skinWeight);
 for(const who of [a,b]){who.fit({weight:100,shoulder:60});who.fit({chest:40})}
 for(const o of a.model.children)if(/^mesh_(body|costume)/.test(o.name)){const p=o.geometry.attributes.position.array,q=b.model.children.find(x=>x.name===o.name).geometry.attributes.position.array;p.forEach((v,i)=>assert.ok(Math.abs(v-q[i])<(o.name==='mesh_body'?.0065:1e-6),o.name))}
 a.dispose();b.dispose();
});
test('skin under a sleeve lies a little deeper, once, and is back for whoever measures it',async()=>{
 const a=await dressed('m01-lite.glb',{}),b=await plain('m01-lite.glb',{}),p=o=>o.model.getObjectByName('mesh_body').geometry.attributes.position,deep=()=>{const x=p(a),y=p(b);let most=0,n=0;for(let i=0;i<x.count;i++){const d=Math.hypot(x.getX(i)-y.getX(i),x.getY(i)-y.getY(i),x.getZ(i)-y.getZ(i));if(d>1e-5)n++;most=Math.max(most,d)}return [n,most]};
 for(const profile of [{},{weight:80,height:50},{}]){for(const who of [a,b])for(let i=0;i<3;i++)pose(who,'Studio',profile,{move:'Walk',t:i});const [n,most]=deep();assert.ok(n>20&&n<600&&most<.0065&&most>.004,n+' '+most)}
 const v=p(a).version;show(a,'Walk',1);show(a,'Salsa',1);assert.equal(p(a).version,v,'nothing is sent to the graphics card in each picture');a.dispose();b.dispose();
});
test('the skin below a collar stays there when a shoulder rises, on everybody',async()=>{
 const v=new V(),face=new T.Triangle(),spot=new V(),out=new V(),posed=o=>{const p=new Float32Array(3*o.geometry.attributes.position.count);for(let i=0;i<p.length/3;i++)o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld).toArray(p,3*i);return p},corners=(p,f)=>face.set(...f.map(i=>new V().fromArray(p,3*i)));
 for(const id of codes){
  const heights=async build=>{
   const a=await build(id+'.glb',{}),skin=a.model.getObjectByName('mesh_body'),tee=a.model.children.find(o=>/^mesh_tee-/.test(o.name)),faces=tee.geometry.index.array;let u;
   show(a,partOf('Still'),0);a.root.updateMatrixWorld(true);u=(at(a,'Head').y-at(a,'LeftToeBase').y)/1.5;const p=posed(skin),q=posed(tee),neck=at(a,'Neck'),near=[];
   for(let i=0;i<p.length/3;i++){const s=v.fromArray(p,3*i).clone();if(s.distanceTo(neck)>.09*u)continue;let best=.014*u,on=null;for(let t=0;t<faces.length;t+=3){if(Math.abs(q[3*faces[t]]-s.x)>.05*u||Math.abs(q[3*faces[t]+2]-s.z)>.05*u)continue;const f=[faces[t],faces[t+1],faces[t+2]],d=corners(q,f).closestPointToPoint(s,spot).distanceTo(s);if(d<best){best=d;on=f}}if(on&&corners(q,on).getNormal(out).dot(face.a.clone().sub(s))>0)near.push([i,on])}
   let low=1;for(const t of [0,.15,2.9,5.6]){show(a,partOf('Salsa'),t);a.root.updateMatrixWorld(true);const p=posed(skin),q=posed(tee);for(const [i,f] of near){corners(q,f).getNormal(out);low=Math.min(low,out.dot(face.a.clone().sub(v.fromArray(p,3*i)))/u)}}
   a.dispose();return [near.length,low];
  },[n,low]=await heights(dressed),[,before]=await heights(plain);
  assert.ok(n>20&&low>-.001,id+' '+n+' '+low+' '+before);assert.ok(before<-.0015,id+' '+before);
 }
});
test('a hand with a bent arm stays where it was, and nothing twitches',async()=>{
 const old=await plain('m01-lite.glb',{}),a=await dressed('m01-lite.glb',{}),spots=who=>{who.root.updateMatrixWorld(true);return ['LeftArm','RightArm','LeftForeArm','RightForeArm','LeftHand','RightHand'].map(n=>at(who,n))};let most=0,seen=0;
 const shake=l=>Math.max(...l.slice(1,-1).flatMap((v,i)=>v.map((p,k)=>p.clone().multiplyScalar(-2).add(l[i][k]).add(l[i+2][k]).length())))/size(a)*1000;
 for(const n of ['Boxing','Salsa','Walk','Talk']){
  const [was,now]=[old,a].map(who=>Array.from({length:70},(_,i)=>{show(who,n,i/30+.01);const h=at(who,'Hips'),l=spots(who);return l.map(p=>p.clone().sub(h))}));assert.ok(shake(now)<shake(was)+5,n+' '+shake(was).toFixed(1)+' '+shake(now).toFixed(1));
  if(n==='Boxing')was.forEach((l,i)=>[0,1].forEach(s=>{const [x,y,z]=[l[s],l[2+s],l[4+s]];if(y.clone().sub(x).angleTo(z.clone().sub(y))*deg>76){seen++;most=Math.max(most,z.distanceTo(now[i][4+s])/size(a)*1000)}}));
 }
 assert.ok(seen>20&&most<6,seen+' '+most.toFixed(1)+' mm');old.dispose();a.dispose();
});
test('a hanging hand goes down with the shoulder, but not nearer to the hip',async()=>{
 const old=await plain('m01-lite.glb',{}),a=await dressed('m01-lite.glb',{}),v=new V();
 for(let t=0;t<2;t+=.13)for(const s of ['Left','Right']){const [was,now]=[old,a].map(who=>{show(who,'Walk',t);who.root.updateMatrixWorld(true);const h=at(who,'Hips'),way=at(who,'LeftUpLeg').sub(at(who,'RightUpLeg')).normalize();v.copy(at(who,s+'Hand')).sub(h);return [v.dot(way)*(s==='Left'?1:-1)/size(who)*1000,v.y/size(who)*1000]});
  assert.ok(now[0]>was[0]-3,s+' '+t.toFixed(2)+' '+was[0].toFixed(0)+' '+now[0].toFixed(0));assert.ok(now[1]<was[1]+1&&now[1]>was[1]-35)}
 old.dispose();a.dispose();
});
test('hands that hold each other still meet',async()=>{
 const gap=async make=>{const two=[await make('m01-lite.glb',{}),await make('c06-lite.glb',{})],out=[];
  for(const move of ['HoldHands','SlowDance','Handshake'])for(const t of [1.5,2.5]){two.forEach((c,i)=>pose(c,'Studio',{},{move:partOf(move,!!i),t}));meet(...two,move,t);two.forEach(c=>c.root.updateMatrixWorld(true));let best=9;for(const x of ['LeftHand','RightHand'])for(const y of ['LeftHand','RightHand'])best=Math.min(best,palm(two[0],x).point.distanceTo(palm(two[1],y).point));out.push(best/size(two[0])*1000)}
  two.forEach(c=>c.dispose());return out};
 const old=await gap(plain),now=await gap(dressed);now.forEach((d,i)=>assert.ok(d<old[i]+4,old[i].toFixed(1)+' now '+d.toFixed(1)+' mm'));
});
const turned=(a,n)=>{const [b,q]=a.joints.get(n);return around(q.clone().invert().multiply(b.quaternion))*deg};
test('an angle is read from any quaternion',()=>{for(const d of [-170,-90,0,45,135,179])for(const s of [1,-1]){const q=new T.Quaternion().setFromAxisAngle(new V(0,1,0),d/deg);q.set(q.x*s,q.y*s,q.z*s,q.w*s);assert.ok(Math.abs(around(q)*deg-d)<1e-3)}});
test('the helpers of the arm take even shares of a turn',async()=>{
 const a=await dressed('f01-lite.glb',{});let most=0;
 for(const n of ['IndianStage','Walk','SitIdle','Talk','SignComeHere','ModernDance','Reach','Salsa'])for(let t=.1;t<3;t+=.37){
  show(a,n,t);for(const settle of [false,true]){if(settle)a.settle();for(const s of ['Left','Right']){const arm=turned(a,s+'Arm'),hand=turned(a,s+'Hand');most=Math.max(most,Math.abs(arm),Math.abs(hand));
   for(const [k,v] of [['ArmRoot',SHARES.ArmRoot*arm],['ArmTwist',SHARES.ArmTwist*arm],['ForeArmTwist',SHARES.ForeArmTwist*hand],['ForeArmTip',SHARES.ForeArmTip*hand]])assert.ok(Math.abs(turned(a,s+k)-v)<.01,n+' '+s+k)}}
 }
 assert.ok(most>80);a.dispose();
});
test('a turned arm keeps more of its form',async()=>{
 const v=new V(),thin=(a,from,drive,to)=>{show(a,'Still',0);a.root.updateMatrixWorld(true);
  const o=a.model.getObjectByName('mesh_body'),p=at(a,from),way=at(a,to).sub(p),L=way.length(),n=o.geometry.attributes.position.count;way.divideScalar(L);
  const out=()=>Array.from({length:n},(_,i)=>{o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld).sub(p);const h=v.dot(way);return [h/L,v.addScaledVector(way,-h).length()/L]});
  const rest=out(),d=a.joints.get(drive)[0],q=d.parent.getWorldQuaternion(new T.Quaternion()).invert();d.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(way.clone().applyQuaternion(q),90/deg));a.settle();a.root.updateMatrixWorld(true);const now=out();
  // Mean distance from the axis in slices of the limb, against the rest.
  let least=1;for(let k=1;k<9;k++){let s=0,t=0;rest.forEach(([h,r],i)=>{if(r<.3&&h>=k/10&&h<(k+1)/10){s+=r;t+=now[i][1]}});if(s)least=Math.min(least,t/s)}return least};
 for(const src of ['c06.glb','m02.glb']){const a=await plain(src,{}),b=await dressed(src,{});for(const l of [['LeftForeArm','LeftHand','LeftHand'],['RightForeArm','RightHand','RightHand']]){const x=thin(a,...l),y=thin(b,...l);assert.ok(y>x+.015,src+' '+l[0]+' '+x.toFixed(3)+' '+y.toFixed(3))}a.dispose();b.dispose()}
});
