/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Shoes that stand on the floor, feet that lie flat, and ankles that are there.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {Quaternion,Vector3} from 'three';
const {dressed,plain,pose,page}=await import('./actor.mjs');
const {codes}=await import('../src/catalog.js');
const {routine}=await import('../src/actions.js');
const {corners,jump}=await import('../src/soles.js');
const {near,heel}=await import('../src/flat-feet.js');
const {ankleFaces,withoutSock,lowerPart,showing}=await import('../src/ankles.js');
const show=(a,move,t,profile={})=>pose(a,'Studio',profile,{move,t}),size=a=>a.model.getWorldScale(new Vector3()).x;
const lowest=a=>{
 a.root.updateMatrixWorld(true);const v=new Vector3();let low=Infinity;
 for(const shoe of a.model.children.filter(o=>o.visible&&/^mesh_(sneakers|shoes)-/.test(o.name))){const n=shoe.geometry.attributes.position.count;for(let i=0;i<n;i+=3){shoe.getVertexPosition(i,v);low=Math.min(low,v.applyMatrix4(shoe.matrixWorld).y)}}
 return low;
};
test('only corners that can reach the floor are kept',()=>{
 const box=[];for(const x of [-1,0,1])for(const y of [0,1,2])for(const z of [-2,0,2])box.push(x,y,z);
 const few=corners(box,[...Array(27).keys()]);assert.ok(few.length>=4&&few.length<=12);for(const i of few)assert.equal(box[3*i+1],0);
 assert.deepEqual(corners(box,[]),[]);
});
test('small lifts are errors, jumps stay',()=>{
 assert.equal(jump(-.1),0);assert.equal(jump(.037),0);assert.ok(jump(.0401)<.001);assert.ok(Math.abs(jump(.5)-.5)<.001);
 for(let l=0;l<.4;l+=.005)assert.ok(jump(l+.005)>=jump(l));
 assert.equal(near(0),1);assert.equal(near(.2),0);assert.equal(heel(.1),0);assert.equal(heel(.8),.8);
});
for(const id of codes)test('the shoes of '+id+' stand on the floor while dancing',async()=>{
 const src=id+'-lite.glb',old=await plain(src,{}),a=await dressed(src,{}),act=routine('Salsa'),times=Array.from({length:16},(_,i)=>act.once*(i+.5)/16);
 const run=(who,profile={})=>{show(who,'Still',0,profile);const floor=lowest(who);return times.map(t=>{show(who,'Salsa',t,profile);return Math.abs(lowest(who)-floor)/size(who)*1000})},worst=l=>Math.max(...l);
 const before=run(old),now=run(a);assert.ok(worst(now)<10,'now '+worst(now).toFixed(1)+' mm');assert.ok(now.sort((x,y)=>x-y)[8]<4);assert.ok(worst(before)>worst(now),'before '+worst(before).toFixed(1));
 // Also with another body. Afterwards the first one is back.
 const tall=run(a,{height:100,footLength:100});assert.ok(worst(tall)<10,'other sliders '+worst(tall).toFixed(1));
 assert.ok(worst(run(a))<10);old.dispose();a.dispose();
});
for(const [who,outfit] of [['m02-lite','swordsman'],['c06-lite','kimono'],['m01-lite','knight'],['s06-lite','karate']])test('other shoes and bare feet stand as well: '+who+' '+outfit,async()=>{
 const a=await dressed(who+'.glb',{outfit}),floorOf=()=>{a.root.updateMatrixWorld(true);const v=new Vector3();let low=Infinity;for(const o of a.model.children)if(o.visible&&o.isSkinnedMesh&&/^mesh_(sneakers|shoes|body|costume)/.test(o.name)){const used=new Set(o.geometry.index.array);for(const i of used)if(o.geometry.attributes.position.getY(i)<.12){o.getVertexPosition(i,v);low=Math.min(low,v.applyMatrix4(o.matrixWorld).y)}}return low};
 show(a,'Still',0);const floor=floorOf(),off=[];for(const move of ['Salsa','Boxing'])for(let i=0;i<10;i++){show(a,move,routine(move).once*(i+.5)/10);off.push(Math.abs(floorOf()-floor)/size(a)*1000)}
 off.sort((x,y)=>x-y);assert.ok(off[10]<8&&off[18]<25,off.map(x=>x.toFixed(0)).join(' '));a.dispose();
});
test('the foot that stands lies flat',async()=>{
 for(const id of ['f01','m02']){
  const both=[];
  for(const make of [plain,dressed]){
   const a=await make(id+'-lite.glb',{}),rest={},b=n=>a.joints.get(n)[0],turn=n=>b(n).getWorldQuaternion(new Quaternion());
   show(a,'Still',0);a.root.updateMatrixWorld(true);for(const n of ['LeftFoot','RightFoot'])rest[n]=turn(n).invert();
   // How far the lower foot leans to its side, in degrees. A raised heel does not count.
   const lean=['Salsa','Boxing','SwordAttack'].flatMap(move=>Array.from({length:30},(_,i)=>{
    show(a,move,routine(move).once*(i+.5)/30);a.root.updateMatrixWorld(true);const y=n=>new Vector3().setFromMatrixPosition(b(n).matrixWorld).y,n=(y('LeftToeBase')<y('RightToeBase')?'Left':'Right')+'Foot';
    return Math.abs(Math.asin(new Vector3(1,0,0).applyQuaternion(turn(n).multiply(rest[n])).y))*57.3})).sort((x,y)=>x-y);
   both.push(lean);a.dispose();
  }
  const [old,now]=both;assert.ok(old[45]>8&&now[45]<2&&now[81]<5,id+' middle '+old[45].toFixed(1)+' now '+now[45].toFixed(1)+' and 90% '+now[81].toFixed(1));
 }
});
test('a flip still leaves the floor, nobody hops, and a dance closes its loop',async()=>{
 const old=await plain('f01-lite.glb',{}),a=await dressed('f01-lite.glb',{}),hips=who=>who.joints.get('Hips')[0].position;
 const line=(who,move)=>{const n=Math.round(routine(move).once*30);return Array.from({length:n},(_,i)=>{show(who,move,(i+.01)/30);return hips(who).y/who.home.y})},shake=l=>Math.max(...l.slice(1,-1).map((v,i)=>Math.abs(l[i]-2*v+l[i+2])))*900;
 for(const move of ['Salsa','Charleston','IndianStage','Boxing','Backflip','JumpKick']){
  const was=line(old,move),now=line(a,move);assert.ok(shake(now)<shake(was)+4,move+' '+shake(was).toFixed(1)+' '+shake(now).toFixed(1));
  if(/flip|Jump/.test(move))assert.ok(Math.abs(Math.max(...was)-Math.max(...now))<.04,move);
  else if(routine(move).kind==='dance'){show(a,move,0);const p=hips(a).clone();show(a,move,routine(move).once);assert.ok(p.distanceTo(hips(a))<.002,move+' at the end of the loop')}
 }
 old.dispose();a.dispose();
});
test('the ankle takes only faces that nobody draws, from the shoe to above the hem',()=>{
 const base=[0,.1,.02, .01,.1,.02, 0,.12,.02, 0,.5,.02, 0,.1,.2, .01,.12,.02],owner=[0,1,2,3,4,5],legs=[1,1,1,1,1,1],faces=new Set(['1,2,5']);
 assert.deepEqual(ankleFaces({index:[0,1,2, 1,2,3, 0,1,4, 1,2,5],owner},base,faces,.02,legs),[0,1,2]);
 assert.deepEqual(withoutSock([0,1,2,3,4,5],[.1,.1,.2,.1,.1,.2,.8,.995,.9,.999,.85,.99]),[0,1,2]);
 const less=lowerPart({index:Uint16Array.of(3,1,2, 0,1,2),owner:Uint16Array.of(3,0,1,2),uv:new Uint16Array(8),bone:Uint8Array.from({length:16},(_,i)=>i),weight:new Uint16Array(16)},{base:Float32Array.from(base),deltas:Int16Array.from({length:18},(_,i)=>i),stride:18},1,.33);
 assert.deepEqual([...less.skin.index],[0,1,2]);assert.deepEqual([...less.skin.bone],[12,13,14,15,4,5,6,7,8,9,10,11]);assert.deepEqual([...less.deltas],[6,7,8,0,1,2,3,4,5]);assert.equal(less.stride,9);
});
for(const more of ['','-lite'])test('every grown-up has ankles inside the shoes, also with other sliders'+more,async()=>{
 for(const id of codes){
  const a=await dressed(id+more+'.glb',{}),before=a.model.children.length;await a.natural.complete();
  const sock=a.model.children.find(o=>/^mesh_under-(socks|skin-ankles)$/.test(o.name)),shoe=a.model.children.find(o=>/^mesh_sneakers-/.test(o.name));
  // The sport shoes come with a sock up to the calf.
  if(!showing(a.model)){assert.ok(!sock&&!/^(c0|f0|m01)/.test(id),id);a.dispose();continue}
  assert.ok(sock,id);assert.equal(a.model.children.length,before+1);
  for(const profile of [{},{height:100,weight:80},{height:-100,ankle:-80,footWidth:80},{footLength:100,calf:100}]){
   a.fit(profile);const p=sock.geometry.attributes.position,n=sock.geometry.attributes.normal,w=sock.geometry.attributes.skinWeight;shoe.geometry.computeBoundingBox();const box=shoe.geometry.boundingBox;
   for(let i=0;i<p.count;i++){
    assert.ok(Math.abs(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))-1)<.01);assert.ok(Math.abs(w.getX(i)+w.getY(i)+w.getZ(i)+w.getW(i)-1)<.002);
    if(p.getY(i)<box.max.y-.02)assert.ok(p.getY(i)>box.min.y&&p.getZ(i)>box.min.z&&p.getZ(i)<box.max.z&&Math.abs(p.getX(i))<box.max.x,id+' leaves the shoe '+JSON.stringify(profile));
   }
  }
  a.dispose();
 }
});
test('bare feet, high boots and gowns down to the floor get no sock, low shoes do',async()=>{
 for(const [src,outfit,wanted] of [['m01-lite.glb','karate',false],['m01-lite.glb','knight',false],['c06-lite.glb','kimono',false],['c06-lite.glb','chef',true],['c06-lite.glb','s',false]]){
  const a=await dressed(src,{outfit});page.requests.length=0;await a.natural.complete();
  assert.equal(a.model.children.some(o=>/^mesh_under-(socks|skin-ankles)$/.test(o.name)),wanted,outfit);assert.equal(page.requests.some(f=>f.endsWith('.figure')),wanted,'no file for nothing: '+outfit);a.dispose();
 }
});
