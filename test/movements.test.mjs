/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// "My movements": files of many kinds become the same movement, damaged ones become a sentence, and a person moves with
// them like with the recorded moves. All files are made here.
import './canvas.mjs';
delete globalThis.BroadcastChannel; // It would keep the test program open.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {Quaternion as Q,Vector3 as V} from 'three';
import {bvh,glb,fbx,under,line,naming,stand,wave,travel,body} from './movement-files.mjs';
import {readFile,kindOf} from '../src/own/read.js';
import {openFbx} from '../src/own/fbx.js';
import {writeMove,readMove,pack,unpack,range,clipOf,fingerprint,BODY,FPS,MOST} from '../src/own/file.js';
import {moveOf,forget,inSong} from '../src/own/acts.js';
import {movementStore} from '../src/own/store.js';
import {sentences} from '../src/own/trouble.js';
import {entries,languages,translate} from '../src/languages.js';
import {project} from '../src/project.js';
import {routine,moment} from '../src/actions.js';
import {codes} from '../src/catalog.js';
import {hello} from '../src/motion.js';
const {dressed,pose}=await import('./actor.mjs');
const {exportRig}=await import('../src/export.js');
const DEG=180/Math.PI,read=(name,bytes)=>readFile(name,bytes,{fbx:()=>openFbx}),one=async(bytes,name='walk.bvh')=>(await read(name,bytes)).moves[0].move;
const code=async(bytes,name='a.bvh')=>{try{await read(name,bytes);return null}catch(e){return e.code??e.stack}};
/** The largest difference of a joint from the made-up movement, in degrees. The arms start from another pose, so they are measured on a person. */
const off=(m,opt={},only=/Spine|Hips|Head|Leg|Foot/)=>{let worst=0;const q=new Q();for(let i=0;i<=m.frames;i+=5){const now=stand(k=>wave(k,opt.still?0:i/FPS));m.joints.forEach((r,j)=>{if(only.test(r)&&now.rot.has(r))worst=Math.max(worst,q.fromArray(m.turns,4*(j*(m.frames+1)+i)).angleTo(now.rot.get(r))*DEG)})}return worst};
const text=bytes=>new TextDecoder().decode(bytes),bytes=s=>new TextEncoder().encode(s);

const WALK=(await one(bvh())).walk;
test('the made-up person really walks',()=>{
 const slide=[];for(let t=0;t<4;t+=1/30){const [a,b]=[t,t+1/30].map(x=>stand(k=>wave(k,x),travel(x)).at),low=['LeftFoot','RightFoot'].sort((x,y)=>a.get(x).y-a.get(y).y)[0];slide.push(Math.abs(a.get(low).z-b.get(low).z))}
 assert.ok(slide.sort((x,y)=>x-y)[60]<.004);assert.ok(travel(4).z>2.5&&WALK>1.2);
});
test('the same movement comes out of every kind of file, with the joint names of many programs',async()=>{
 for(const names of Object.keys(naming))for(const [kind,make] of [['bvh',bvh],['glb',glb],['fbx',(o)=>fbx(o,{binary:true})]]){
  const {moves,print}=await read('My walk.'+kind,make({names})),{move,name}=moves[0],what=kind+' '+names;
  assert.equal(name,'My walk',what);assert.match(print,/^[0-9a-f]{16}$/);assert.equal(move.frames,60,what);assert.ok(Math.abs(move.walk-WALK)<.04,what+' walk '+move.walk);
  // One of the styles has no joint in the middle of the back: it takes its turn from the neighbours.
  assert.ok(off(move,{},names==='classic'?/Hips|Head|Leg|Foot/:undefined)<.6,what+' '+off(move));assert.ok(BODY.every(b=>move.joints.includes(b)),what);
  assert.deepEqual(move.notes,names==='numbered'?['guessed']:[],what);assert.equal(move.fingers,!['numbered','under','classic'].includes(names)&&move.joints.length>22,what);
 }
});
test('rest poses, units, the way up, directions and speeds of the pictures do not matter',async()=>{
 const list=[['bvh',{rest:'A',unit:100,up:'z',facing:130,fps:120}],['bvh',{rest:'I',unit:39.37,fps:24,facing:-90}],['bvh',{up:'z',fps:60,facing:180}],['glb',{rest:'A',unit:100}],['glb',{rest:'I',facing:90,fps:60}],['glb',{up:'z',unit:100}],['fbx',{rest:'A',up:'z',fps:24}],['fbx',{unit:1,rest:'I',facing:180}]];
 for(const [kind,o] of list){const m=await one({bvh,glb,fbx}[kind](o),'a.'+kind);assert.equal(m.frames,60,JSON.stringify(o));assert.ok(Math.abs(m.walk-WALK)<.04&&off(m)<1,kind+' '+JSON.stringify(o)+' '+off(m))}
 for(const m of [await one(bvh({},{order:'YXZ',comma:true})),await one(bvh({},{order:'XYZ'})),await one(glb({unit:100},{armature:.01,bind:true}),'a.glb'),await one(glb({},{start:true,bind:true}),'a.glb'),await one(glb({},{text:true}),'a.gltf'),await one(glb({names:'numbered'},{vrma:true}),'a.vrma'),await one(fbx({},{texture:true}),'a.fbx')])assert.ok(off(m)<.6,''+off(m));
});
test('toes, fingers and the way of the hips can be missing, a pose alone is held, and names can lie about the kind',async()=>{
 for(const o of [{toes:false},{fingers:false},{toes:false,fingers:false},{names:'numbered',toes:false}]){const m=await one(bvh(o));assert.ok(off(m,{},/Hips|Leg|Head/)<.6,JSON.stringify(o)+' '+off(m));assert.equal(m.joints.length>22,o.fingers!==false&&o.names!=='numbered')}
 const still=await one(bvh({hipsMove:false}));assert.equal(still.walk,0);assert.ok(still.lift.every(v=>v===0));
 for(const make of [bvh,glb]){const m=await one(make({seconds:0}),'a');assert.equal(m.frames,15);assert.ok(off(m,{still:true})<1);assert.equal(m.loop,false)}
 assert.ok(off(await one(glb(),'walk.bvh'))<.6);assert.equal(kindOf(bvh()),'bvh');assert.equal(kindOf(fbx()),'fbx');assert.equal(kindOf(fbx({},{binary:true})),'fbx');
});
test('a file can have several movements, and more than one person',async()=>{
 const two=(await read('pack.glb',glb({},{clips:3}))).moves;assert.deepEqual(two.map(m=>[m.name,m.index]),[['Clip 1',0],['Clip 2',1],['Clip 3',2]]);
 // The second person stands two metres away and does nothing.
 const m=await one(glb({names:'prefixed'},{edit:j=>{const n=j.nodes.length;for(const o of j.nodes.slice())j.nodes.push({...o,name:o.name+'_1',...(o.children&&{children:o.children.map(c=>c+n)}),...(o.name==='Armature'?{translation:[2,0,0]}:{})});j.scenes[0].nodes.push(2*n-1)}}),'a.glb');
 assert.deepEqual(m.notes,['people']);assert.ok(off(m)<.6);
 const long=await one(bvh({seconds:MOST+4,fingers:false}));assert.equal(long.frames,MOST*FPS);assert.deepEqual(long.notes,['cut']);
});
test('what does not fit gets its own sentence',async()=>{
 const good=text(bvh()),lines=good.split('\n'),row=lines.length-30,bad=f=>{const l=lines.slice();l[row]=l[row].split(' ').map((v,i)=>i===20?f:v).join(' ');return bytes(l.join('\n'))};
 const cases=[['empty',new Uint8Array()],['type',bytes('hello world'),'a.txt'],['type',Uint8Array.of(137,80,78,71,13,10,26,10),'a.png'],['damaged',bytes('hello'),'a.bvh'],['numbers',bad('NaN')],['numbers',bad('1e999')],['damaged',bytes('HIERARCHY\nROOT a\n{\nOFFSET 0 0')],
  ['still',bytes(good.slice(0,good.indexOf('MOTION'))+'MOTION\nFrames: 0\nFrame Time: 0.03\n')],['bones',bvh({joints:n=>!/^RightUpLeg|^RightLeg|^RightFoot|^RightToe/.test(n)})],['bones',bvh({joints:n=>!/Arm|Hand/.test(n)})],['bones',bvh({names:'numbered',joints:n=>!/Left/.test(n)})],
  ['damaged',glb().subarray(0,5000),'a.glb'],['damaged',glb().subarray(0,15),'a.glb'],['still',glb({},{edit:j=>{delete j.animations}}),'a.glb'],['alone',glb({},{text:true,edit:()=>{}}).length&&bytes(text(glb({},{text:true})).replace(/data:application[^"]+/,'walk.bin')),'a.gltf'],
  ['packed',glb({},{edit:j=>{j.extensionsRequired=['EXT_meshopt_compression'];for(const v of j.bufferViews)v.extensions={EXT_meshopt_compression:{buffer:0}}}}),'a.glb'],['numbers',glb({},{edit:(j,bin)=>{bin.writeFloatLE(NaN,j.bufferViews[1].byteOffset+40)}}),'a.glb'],
  ['joints',glb({},{edit:j=>{for(let i=0;i<7000;i++)j.nodes.push({name:'x'+i})}}),'a.glb'],['damaged',glb({},{edit:j=>{j.nodes[3].children=[0]}}),'a.glb'],['damaged',fbx({},{binary:true}).subarray(0,4000),'a.fbx'],['damaged',bytes('; FBX 7.4.0 project file\nObjects: {'),'a.fbx']];
 for(const [want,b,name] of cases)assert.equal(await code(b,name),want,want+' '+(name||''));
 // Two broken numbers in the head: a picture every million seconds, and more pictures than there are.
 assert.ok(['damaged','numbers','still',null].includes(await code(bytes(good.replace(/Frame Time: .*/,'Frame Time: 1000000')))));assert.ok(['damaged',null].includes(await code(bytes(good.replace(/Frames: .*/,'Frames: 999999999')))));
 for(const c of new Set(cases.map(c=>c[0])))assert.ok(sentences[c],c);
});
test('files with random damage end in a sentence or in a movement that is valid, never in another error',async()=>{
 let seed=11;const random=n=>(seed=seed*48271%2147483647)%n,seen=new Map();
 for(const [name,good] of [['a.bvh',bvh({seconds:.6,fingers:false})],['a.glb',glb({seconds:.6,fingers:false})],['a.vrma',glb({seconds:.4},{vrma:true})],['a.fbx',fbx({seconds:.4,fingers:false},{binary:true})]])for(let k=0;k<80;k++){
  let b=good.slice();const way=k%4;if(way===0)b=b.subarray(0,random(b.length));else for(let i=0;i<[0,1,6,40][way];i++)b[random(way===1?Math.min(4000,b.length):b.length)]=random(256);
  const c=await code(b,name);assert.ok(c===null||Object.hasOwn(sentences,c),name+' '+k+' '+c);seen.set(c,(seen.get(c)||0)+1);
  if(c===null)for(const {move} of (await read(name,b)).moves){assert.ok(move.turns.every(Number.isFinite)&&move.move.every(Number.isFinite)&&move.lift.every(Number.isFinite)&&move.frames<=MOST*FPS);readMove(writeMove(move))}
 }
 assert.ok(seen.size>=3);
});
test('a kept movement is small, comes back the same, and damaged data is refused',async()=>{
 const m=await one(bvh({seconds:10})),data=writeMove(m),packed=await pack(data),back=readMove(await unpack(packed));
 assert.ok(packed.length<m.frames*110,packed.length+' bytes');assert.deepEqual([back.frames,back.joints,back.loop,back.fingers],[m.frames,m.joints,m.loop,m.fingers]);
 assert.ok(m.turns.every((v,i)=>Math.abs(v-back.turns[i])<2e-4)&&m.move.every((v,i)=>Math.abs(v-back.move[i])<1e-4));
 const line=data.indexOf(10),head=JSON.parse(text(data.subarray(0,line))),again=h=>{const a=bytes(JSON.stringify({...head,...h})+'\n'),out=new Uint8Array(a.length+data.length-line-1);out.set(a);out.set(data.subarray(line+1),a.length);return out},refused=b=>assert.throws(()=>readMove(b),e=>e.code==='damaged');
 assert.equal(readMove(again({})).frames,300);
 for(const h of [{format:'x'},{frames:1e9},{frames:299},{frames:-1},{unit:0},{joints:['Hips']},{joints:[...head.joints.slice(1),'Tail']},{lift:null},{move:[1]},{move:head.move.map(()=>1e9)},{next:{Hips:[0,0,0]}},{next:null},{palm:{Hips:'x'}},{walk:null}])refused(again(h));
 refused(new Uint8Array());refused(data.subarray(0,data.length-2));const wild=data.slice();wild.fill(77,line+200,line+260);refused(wild);
 // Two hundred megabytes of nothing in a small file.
 await assert.rejects(unpack(await pack(new Uint8Array(2e7))),e=>e.code==='damaged');await assert.rejects(unpack(bytes('no')),e=>e.code==='damaged');
 assert.notEqual(fingerprint(bytes('a')),fingerprint(bytes('b')));assert.equal(fingerprint(bvh()),fingerprint(bvh()));
});
test('begin and end, round and round, and once',async()=>{
 const m=await one(bvh({seconds:4})),same=(c,i,m2,k)=>c.turns.slice(4*i,4*i+4).every((v,x)=>Math.abs(v-m2.turns[4*k+x])<1e-6);
 assert.deepEqual(range(120,1,2),[30,60]);assert.deepEqual(range(120,3,1),[0,120]);assert.deepEqual(range(120,1.9,2),[0,120]);assert.deepEqual(range(120,-5,99),[0,120]);assert.deepEqual(range(120,NaN,NaN),[0,120]);
 const part=clipOf(m,{from:1,to:2.5});assert.equal(part.frames,45);assert.ok(same(part,0,m,30)&&same(part,45,m,75));assert.ok(Math.abs(part.move[2]+part.move[3*45+2])<.05,'the way is around the middle');
 const round=clipOf(m,{from:.3,to:2.9,loop:true}),n=round.frames,q=new Q(),p=new Q();
 round.next&&m.joints.forEach((r,j)=>{const o=4*j*(n+1);assert.ok(q.fromArray(round.turns,o).angleTo(p.fromArray(round.turns,o+4*n))<.001,r+' closes')});assert.ok(Math.abs(round.move[0]-round.move[3*n])<1e-6&&Math.abs(round.lift[0]-round.lift[n])<1e-6);
 const row={key:'k',name:'Walk',from:0,to:4},once=moveOf({...row,loop:false},m),loop=moveOf({...row,to:1,loop:true},m);
 assert.deepEqual([once.kind,once.single,loop.kind,loop.seconds],['once',true,'dance',4]);assert.equal(moment(once.id,9),once.once-.001);assert.equal(moment(loop.id,9),9);assert.equal(moment('Salsa',99),99);
 assert.equal(routine(once.id),once);forget(once);forget(loop);assert.equal(routine(once.id),undefined);
});
test('a movement that plays once comes again during a song: all its pictures, then a calm way back to the first one',async()=>{
 const m=await one(bvh({seconds:4})),row={key:'k',name:'Walk',from:.5,to:3.5},act=moveOf({...row,loop:false},m),id=inSong(act.id),twin=routine(id),n=twin.clip.frames,joints=m.joints.length,q=new Q(),p=new Q();
 assert.notEqual(id,act.id);assert.equal(inSong(act.id),id,'made once');assert.deepEqual([twin.own,twin.label,twin.single,n],['k','Walk',false,90+24]);assert.equal(moment(id,20),20,'it does not stop');assert.equal(moment(act.id,20),act.once-.001,'without a song it still does');
 for(let j=0;j<joints;j++){
  const at=(t,i)=>4*(j*(n+1)+i);let own=0,back=0;
  for(let i=0;i<n;i++){
   const step=q.fromArray(twin.clip.turns,at(0,i)).angleTo(p.fromArray(twin.clip.turns,at(0,i+1)))*DEG;if(i<90)own=Math.max(own,step);else back=Math.max(back,step);
   if(i<=90)assert.ok(q.fromArray(m.turns,4*(j*(m.frames+1)+15+i)).angleTo(p.fromArray(twin.clip.turns,at(0,i)))<1e-3,m.joints[j]+' picture '+i);
  }
  assert.ok(q.fromArray(twin.clip.turns,at(0,0)).angleTo(p.fromArray(twin.clip.turns,at(0,n)))<1e-3,m.joints[j]+' closes');assert.ok(back<(/Hand./.test(m.joints[j])?12:Math.max(3,1.3*own)),m.joints[j]+' jumps '+back+' '+own);
 }
 for(const [l,wide,k] of [[twin.clip.move,3,0],[twin.clip.move,3,2],[twin.clip.lift,1,0]])assert.ok(Math.abs(l[k]-l[wide*n+k])<1e-6);
 // On a person: at each moment of a song the body moves, and nowhere faster than in the movement itself.
 const a=await dressed('c06-lite.glb',{});await a.natural?.complete();const size=a.model.getWorldScale(new V()).x,hands=t=>{show(a,id,moment(id,t));return ['LeftHand','RightHand','LeftFoot','RightFoot'].map(n=>a.joints.get(n)[0].getWorldPosition(new V()).divideScalar(size))};
 let was=hands(19),own=0,back=0;const steps=[];for(let i=1;i<=n;i++){const now=hands(19+i/FPS),step=Math.max(...now.map((v,k)=>v.distanceTo(was[k])));if(moment(id,19+i/FPS)*FPS%n>90)back=Math.max(back,step);else own=Math.max(own,step);steps.push(step);was=now}
 for(let i=0;i+15<=n;i+=15)assert.ok(Math.max(...steps.slice(i,i+15))>.2*own,'stands still at '+(19+i/FPS));assert.ok(back>.2*own&&back<1.2*own,'jumps '+back+' '+own);
 // Who lies on the floor at the end needs longer to get up.
 const down=moveOf({...row,key:'down',from:0,loop:false},await one(bvh({seconds:3,motion:(j,t)=>j==='Hips'?new Q().setFromAxisAngle(new V(1,0,0),-Math.PI/2*Math.min(1,t/2.5)):new Q(),way:t=>new V(0,-.83*Math.min(1,t/2.5),0)}))),longer=routine(inSong(down.id)).clip.frames-down.clip.frames;assert.ok(longer>48&&longer<=60,'getting up takes '+longer);forget(down);
 // A loop and the moves of the Studio stay themselves, and nothing is left behind.
 const loop=moveOf({...row,loop:true},m);for(const same of [loop.id,'Salsa','Jab','Walk'])assert.equal(inSong(same),same);forget(act);forget(loop);assert.equal(routine(id),undefined);a.dispose();
});
const X=new V(1,0,0),Z=new V(0,0,1),turn=(axis,degrees)=>new Q().setFromAxisAngle(axis,degrees/DEG),span=(l,k)=>{const o=l.filter((_,i)=>i%3===k);return Math.max(...o)-Math.min(...o)};
test('a skeleton may point anywhere at rest: the movement says which way is up',async()=>{
 for(const [name,r] of [['along x',turn(Z,90)],['along z',turn(X,-90)],['upside down',turn(Z,180)]])for(const o of [{},{unit:100,facing:70}]){
  const m=await one(bvh(o,{folded:r}));assert.ok(off(m)<1&&Math.abs(m.walk-WALK)<.04,name+' '+off(m)+' '+m.walk);assert.deepEqual(m.notes,[]);
 }
 // Up is z in the movement only.
 const m=await one(bvh({up:'z',facing:40},{folded:turn(X,-90)}));assert.ok(off(m)<1,'z '+off(m));
 // But a person who really lies, or stands on the head, is not put on the feet.
 for(const [name,degrees] of [['on the back',-90],['on the head',180]])for(const make of [bvh,glb]){
  const now=turn(X,degrees),l=await one(make({motion:n=>n==='Hips'?now:new Q(),way:()=>new V(0,degrees===180?-.1:-.83,0)}),'a'),q=new Q().fromArray(l.turns,0);
  assert.ok(q.angleTo(now)*DEG<1,name+' '+q.angleTo(now)*DEG);assert.ok(l.whole&&l.lift.every(v=>Math.abs(v)<.02),name+' '+l.lift[0]);
 }
});
test('a skeleton whose bones all lie in one line at rest is not taken for a person who stands',async()=>{
 // Trunk and legs look straight, but the toes point down or up and the shoulders along the back. Somebody who squats all the time
 // is not in any picture of the movement as a person who stands.
 const squat=(n,t)=>{const k=75+10*Math.sin(3*t),p=n.replace(/^(Left|Right)/,'');return n==='Hips'?turn(X,35):n==='Neck'?turn(X,-25):p==='UpLeg'?turn(X,-35-k):p==='Leg'?turn(X,2*k):p==='Foot'?turn(X,-k):p==='Arm'?wave(n,t):new Q()};
 for(const [name,motion,most] of [['walks',wave,9],['squats',squat,9]]){
  const m=await one(bvh({motion,seconds:3,...(motion===squat&&{way:()=>new V(0,-.55,0)})},{folded:line})),q=new Q();
  for(let i=0;i<=m.frames;i+=5){const now=stand(k=>motion(k,i/FPS));m.joints.forEach((r,j)=>{if(/Hips|Spine|Neck|Leg|Foot|Toe|Shoulder/.test(r)){const d=q.fromArray(m.turns,4*(j*(m.frames+1)+i)).angleTo(now.rot.get(r))*DEG;assert.ok(d<most,name+' '+r+' '+d.toFixed(0))}})}
  // The shin of somebody who squats does not turn the foot of our people.
  const a=await dressed('c06-lite.glb',{}),act=moveOf({key:'l',name:'l',from:0,to:3,loop:false},m),at=k=>a.joints.get(k)[0].getWorldPosition(new V());
  for(const t of [.4,1.2,2]){show(a,act.id,t);a.root.updateMatrixWorld(true);const file=stand(k=>motion(k,t)).at;for(const s of ['Left','Right'])for(const [x,y] of [['Foot','ToeBase'],['Leg','Foot']]){const d=at(s+y).sub(at(s+x)).angleTo(file.get(s+y).clone().sub(file.get(s+x)))*DEG;assert.ok(d<25,name+' '+s+x+' '+d.toFixed(0))}}
  forget(act);a.dispose();
 }
});
test('the way and the jumps are there with a joint above the hips',async()=>{
 const leap={motion:()=>new Q(),way:t=>new V(0,Math.max(0,.5*Math.sin(Math.PI*t)),0)};
 for(const name of ['Reference','Root','Armature']){
  const w=await one(under(bvh({unit:100}),name));assert.ok(Math.abs(w.walk-WALK)<.04&&off(w)<.6,name+' '+w.walk);
  const [a,b]=[await one(bvh(leap)),await one(under(bvh(leap),name))];assert.ok(Math.max(...a.lift)>.5&&a.lift.every((v,i)=>Math.abs(v-b.lift[i])<1e-3),name+' '+Math.max(...b.lift));
 }
 // Places of joints below the hips do not count: many programs write zeros.
 const lines=text(bvh({fingers:false})).split('\n'),k=lines.findIndex(l=>l.includes('JOINT Head'))+3;assert.match(lines[k],/CHANNELS 3/);
 const at=lines.slice(0,k).filter(l=>l.includes('CHANNELS')).reduce((s,l)=>s+ +l.trim().split(' ')[1],0);lines[k]=lines[k].replace('CHANNELS 3','CHANNELS 6 Xposition Yposition Zposition');
 const m=await one(bytes(lines.map((l,i)=>i>lines.indexOf('MOTION')+2&&l?l.split(' ').toSpliced(at,0,'0','0','0').join(' '):l).join('\n')));assert.ok(off(m)<.6,''+off(m));
});
test('a floor that slopes a little is followed, a jump keeps its height',async()=>{
 const way=f=>t=>travel(t).add(new V(0,f(t),0)),high=async f=>(await one(bvh({seconds:6,way:way(f)}))).lift.map(v=>v*950);
 for(const f of [t=>.012*t,t=>.03*Math.sin(t),t=>-.02*t]){const l=await high(f);assert.ok(l.every(v=>v<9&&v>-9),'mm '+Math.min(...l).toFixed(0)+' to '+Math.max(...l).toFixed(0))}
 const l=await high(t=>.01*t+(t>2.5&&t<3.1?.3*Math.sin((t-2.5)/.6*Math.PI):0));assert.ok(Math.abs(Math.max(...l)-300)<25,'the jump '+Math.max(...l));assert.ok([...l.slice(0,70),...l.slice(100)].every(v=>Math.abs(v)<12),'before and after');
});
test('slow recordings, other texts and names with two endings are read, and what is left out is counted',async()=>{
 const slow=text(bvh({seconds:1,fps:10})).replace(/Frame Time: .*/,'Frame Time: 1.5'),m=await one(bytes(slow));assert.equal(m.frames,15*FPS);assert.equal((await one(bytes(slow.replace('1.5','33.333')))).frames,Math.max(15,Math.round(10*.033333*FPS)));assert.equal(await code(bytes(slow.replace('1.5','90000'))),'damaged');
 const wide=(big,s)=>{const b=new Uint8Array(2*s.length+2),v=new DataView(b.buffer);v.setUint16(0,0xfeff,!big);for(let i=0;i<s.length;i++)v.setUint16(2*i+2,s.charCodeAt(i),!big);return b};for(const big of [false,true])assert.ok(off(await one(wide(big,text(bvh()))))<.6);
 for(const [file,name] of [['walk.bvh.txt','walk'],['Tanz Nr.12.bvh','Tanz Nr.12'],['   .glb','Movement'],['.bvh','Movement']])assert.equal((await read(file,bvh())).moves[0].name,name,file);
 const pack=await read('pack.glb',glb({seconds:.5,fingers:false},{clips:62,edit:j=>{j.animations[0].name='  '}}));assert.deepEqual([pack.moves.length,pack.left,pack.odd,pack.moves[0].name],[60,2,0,'pack']);
 // Many lists out of the same bytes: a small file, and more memory than a phone has.
 const bomb=n=>glb({},{edit:j=>{const v=j.bufferViews.push({buffer:0,byteLength:4e4})-1,list=j.animations[0];for(let i=0;i<n;i++){const count=1e4-i;list.samplers.push({input:0,output:j.accessors.push({bufferView:v,componentType:5121,normalized:true,count,type:'VEC4'})-1});list.channels.push({sampler:list.samplers.length-1,target:{node:0,path:'rotation'}})}}});
 assert.equal(await code(bomb(5),'a.glb'),null);assert.equal(await code(bomb(800),'a.glb'),'memory');
});
const limbs=['Left','Right'].flatMap(s=>[['Arm','ForeArm'],['ForeArm','Hand'],['Hand','HandMiddle1'],['HandIndex1','HandIndex2'],['HandRing2','HandRing3']].map(l=>l.map(n=>s+n)));
const lines=a=>{a.root.updateMatrixWorld(true);const at=n=>a.joints.get(n)[0].getWorldPosition(new V());return limbs.map(([x,y])=>at(y).sub(at(x)).normalize())};
const lowest=a=>{a.root.updateMatrixWorld(true);const v=new V();let low=Infinity;for(const shoe of a.model.children.filter(o=>o.visible&&/^mesh_(sneakers|shoes)-/.test(o.name)))for(let i=0;i<shoe.geometry.attributes.position.count;i+=3){shoe.getVertexPosition(i,v);low=Math.min(low,v.applyMatrix4(shoe.matrixWorld).y)}return low};
const show=(a,move,t,profile={})=>pose(a,'Studio',profile,{move,t});
test('arms, hands and fingers of a person point where they point in the file',async()=>{
 const a=await dressed('c06-lite.glb',{});await a.natural?.complete();
 for(const [name,b] of [['T',bvh()],['folded at rest',bvh({facing:100,unit:100},{folded:true})],['folded, on its side, no fingers',bvh({fingers:false,up:'z'},{folded:true})],['A',glb({rest:'A',up:'z'},{bind:true})],['I',fbx({rest:'I'})],['vrma',glb({},{vrma:true})]]){
  const act=moveOf({key:name,name,from:0,to:2,loop:false},await one(b,'a'));let worst=0;
  for(let i=0;i<60;i+=6){show(a,act.id,i/FPS);const truth=stand(k=>wave(k,i/FPS)).at,now=lines(a);limbs.forEach(([x,y],k)=>{if(act.fingers||!/Hand/.test(x))worst=Math.max(worst,now[k].angleTo(truth.get(y).clone().sub(truth.get(x)))*DEG)})}
  assert.ok(worst<3,name+' '+worst.toFixed(1)+' degrees');forget(act);
 }
 a.dispose();
});
for(const id of codes)test(id+' walks in an own movement with shoes on the floor and feet that stand still',async()=>{
 const a=await dressed(id+'-lite.glb',{});await a.natural?.complete();
 // Feet that really stand: the hips glide between two steps of a slow, simple walk.
 const act=moveOf({key:'w',name:'w',from:0,to:3,loop:false},await one(glb({rest:'A',seconds:3}),'a.glb')),size=a.model.getWorldScale(new V()).x,off=[];
 show(a,'Still',0);const floor=lowest(a);
 for(const profile of [{},{height:80,footLength:60}]){show(a,'Still',0,profile);const own=lowest(a);for(let i=0;i<24;i++){show(a,act.id,3*(i+.5)/24,profile);off.push(Math.abs(lowest(a)-own)/size*1000)}}
 off.sort((x,y)=>x-y);assert.ok(off[24]<5&&off.at(-1)<21,off.map(v=>v.toFixed(0)).join(' '));
 // The end stays, and standing afterwards is as it was before.
 show(a,act.id,moment(act.id,50));const end=lines(a);show(a,act.id,2.999);assert.ok(lines(a).every((d,k)=>d.angleTo(end[k])<.01));show(a,'Still',0);assert.ok(Math.abs(lowest(a)-floor)<1e-4);
 forget(act);a.dispose();
});
const skin=a=>{a.root.updateMatrixWorld(true);const v=new V();let low=Infinity;for(const o of a.model.children)if(o.isSkinnedMesh&&o.visible&&!/hair/.test(o.name))for(let i=0;i<o.geometry.attributes.position.count;i+=5){o.getVertexPosition(i,v);low=Math.min(low,v.applyMatrix4(o.matrixWorld).y)}return low};
for(const id of ['c06','f01','m02'])test(id+' lies on the floor, stands on the head, and swings the arms past the hips without a jolt',async()=>{
 const a=await dressed(id+'-lite.glb',{});await a.natural?.complete();show(a,'Still',0);const size=a.model.getWorldScale(new V()).x,floor=skin(a),cm=v=>(v-floor)/size*100,at=n=>a.joints.get(n)[0].getWorldPosition(new V());
 for(const [what,degrees,y,hips] of [['on the back',-90,-.83,[5,25]],['on the front',90,-.8,[5,25]],['on the head',180,-.1,[60,110]]]){
  const act=moveOf({key:what,name:what,from:0,to:1,loop:false},await one(bvh({motion:n=>n==='Hips'?turn(X,degrees):new Q(),way:()=>new V(0,y,0)})));
  show(a,act.id,.5);const low=cm(skin(a)),h=cm(at('Hips').y);assert.ok(Math.abs(low)<5&&h>hips[0]&&h<hips[1],what+': lowest '+low.toFixed(1)+' cm, hips '+h.toFixed(0)+' cm');forget(act);
 }
 // Arms that hang straight down with the thumb to the leg, and swing. The hips of our people are wider than the ones of the
 // file, so the hand would go through the thigh. It has to stay on one side: before, it changed sides 175 to 306 mm in one step.
 const swing=(n,t)=>{const [,s,p]=/^(Left|Right)(Arm|ForeArm)$/.exec(n)||[],k=s==='Left'?1:-1;return p==='Arm'?turn(X,k*25*Math.sin(2*Math.PI*t/1.1)).multiply(turn(Z,-k*90)).multiply(turn(X,60)):p?turn(X,-12):new Q()},m=await one(glb({motion:swing,seconds:2.2,way:()=>new V()}),'a.glb'),act=moveOf({key:'s',name:'s',from:0,to:2.2,loop:false},m);
 const long=['Left','Right'].map(s=>[at(s+'ForeArm').distanceTo(at(s+'Arm')),at(s+'Hand').distanceTo(at(s+'ForeArm'))]),dir=(r,t)=>{const i=Math.min(m.frames-1,Math.floor(t*FPS)),o=4*(m.joints.indexOf(r)*(m.frames+1)+i);return new V(...m.next[r]).applyQuaternion(new Q().fromArray(m.turns,o).slerp(new Q().fromArray(m.turns,o+4),t*FPS-i))};let last=null,worst=0,far=0;
 for(let i=0;i<130;i++){
  show(a,act.id,i/60);a.root.updateMatrixWorld(true);const now=['Left','Right'].map((s,k)=>at(s+'Hand').sub(at(s+'Arm')).sub(dir(s+'Arm',i/60).multiplyScalar(long[k][0]).add(dir(s+'ForeArm',i/60).multiplyScalar(long[k][1]))));
  now.forEach((d,k)=>{far=Math.max(far,d.length()/size*1000);if(last)worst=Math.max(worst,d.clone().sub(last[k]).length()/size*1000)});last=now;
 }
 assert.ok(far>100,'the hips are in the way '+far.toFixed(0));assert.ok(worst<110,'a step of '+worst.toFixed(0)+' mm that is not in the file');forget(act);a.dispose();
});
test('a project remembers the name, the file and the part of a movement, and only on request the movement itself',()=>{
 const base={format:'hs-project/1',id:'c06',shape:{},style:{},move:'Still',gaze:0,time:0,keys:hello},movement={name:'Morning walk',file:'walk 7.bvh',print:'0123456789abcdef',index:0,from:0,to:2.5,loop:true};
 assert.equal(project(base).movement,undefined);assert.deepEqual(project({...base,movement}).movement,movement);assert.equal(project({...base,movement:{...movement,data:'QUJD',more:1}}).movement.data,'QUJD');assert.equal(project({...base,movement:{...movement,more:1}}).movement.more,undefined);
 for(const m of [null,'x',{},{...movement,name:''},{...movement,file:7},{...movement,file:'x'.repeat(121)},{...movement,name:'x'.repeat(61)},{...movement,print:'../x'},{...movement,index:60},{...movement,index:.5},{...movement,from:3},{...movement,to:500},{...movement,to:'1'},{...movement,loop:1},{...movement,data:'<b>'},{...movement,data:7},{...movement,data:'A'.repeat(5.7e6)}])assert.throws(()=>project({...base,movement:m}),/Invalid/);
 assert.throws(()=>project({...base,move:'my:x:1'}),/Invalid project/);
});
// The exporter wants pictures that it can write.
const make=document.createElement;document.createElement=(...all)=>Object.assign(make(...all),{toBlob:done=>done(new Blob([new Uint8Array(8)],{type:'image/png'}))});
globalThis.HTMLCanvasElement??=class{static [Symbol.hasInstance](x){return x?.width>0}};
globalThis.FileReader??=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.()})}readAsDataURL(b){b.arrayBuffer().then(r=>{this.result='data:'+b.type+';base64,'+Buffer.from(r).toString('base64');this.onloadend?.()})}};
test('a saved character has the own movement in it, and the file can be read again',async()=>{
 const m=await one(bvh()),parse=async blob=>{const b=new Uint8Array(await blob.arrayBuffer()),n=new DataView(b.buffer).getUint32(12,true);return {b,json:JSON.parse(text(b.subarray(20,20+n)))}};
 for(const loop of [false,true]){
  const act=moveOf({key:'e',name:'Mein Tänzchen',from:0,to:2,loop},m),{b,json}=await parse(await exportRig({src:'c06-lite.glb',profile:{},style:{},move:act.id,gaze:0,keys:hello,animated:true}));
  assert.deepEqual(json.animations.map(a=>a.name),['Studio Mein Tänzchen']);const end=Math.max(...json.animations[0].samplers.map(s=>json.accessors[s.input].max[0]));assert.ok(Math.abs(end-(loop?4:2))<.01,'length '+end);
  const notes=JSON.stringify(json);assert.ok(notes.includes('Own movement: Mein Tänzchen')&&notes.includes('from the person who saved'));
  const again=(await read('mine.glb',b)).moves[0].move,a=await dressed('c06-lite.glb',{}),back=moveOf({key:'b',name:'b',from:0,to:2,loop:false},again);let worst=0;
  if(!loop)for(let i=3;i<57;i+=9){show(a,act.id,i/FPS);const x=lines(a);show(a,back.id,i/FPS);lines(a).forEach((d,k)=>worst=Math.max(worst,d.angleTo(x[k])*DEG))}
  assert.ok(worst<4,'after one more round '+worst.toFixed(1));forget(act);forget(back);a.dispose();
 }
});
test('without a place to keep them, movements last as long as the page',async()=>{
 const s=await movementStore(),row={key:'a-0',name:'A',index:0,frames:30,added:1},data=new ArrayBuffer(8);
 assert.equal(s.keeps,false);assert.equal(await s.put(row,data),false);assert.equal(await s.put({...row,key:'b-0',added:2},data),false);assert.deepEqual((await s.list()).map(r=>r.key),['b-0','a-0']);
 await s.change({...row,name:'B'});assert.equal((await s.list())[1].name,'B');assert.equal(await s.data('a-0'),data);assert.ok(s.only('a-0'));await s.remove('a-0');assert.deepEqual((await s.list()).map(r=>r.key),['b-0']);assert.equal(await s.free(),null);
});
test('every word is there in all languages, and only one adult of the Studio can take a file',()=>{
 const src=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8'),panel=src('src/own/panel.js'),page=src('web/index.html'),part=page.slice(page.indexOf('<section id="myMovements">'),page.indexOf('</section>',page.indexOf('<section id="myMovements">')));
 const words=[...Object.values(sentences).map(s=>s.replace('{0}','60')),...[...panel.matchAll(/'((?:[A-Z][^'\n]*[a-z][.:]?|Loop|Once|Undo))'/g)].map(m=>m[1]).filter(w=>!/^(Files|Escape)$/.test(w)),...[...part.matchAll(/>([^<>]*[a-z][^<>]*)</g)].map(m=>m[1]),
  'BVH, GLB, glTF, VRMA and FBX files with one person, up to 20 MB. The first 2 minutes are used.','Reading my dance.bvh…','Movement added: my dance','3 movements added.','Already in the list: my dance','The page uses the first 60 movements of a file. Left out: 2','Left out, because they are not movements of a person: 3','Choose a valid .studio.json file. The limit is 128 KB, or 6 MB with a movement in it.','Goes 1.5 m.','Your movements take 430 KB on this device.','Your movements take 1.2 MB on this device. About 6.4 GB are free.','This is another movement. The project needs “my dance”.','Put my movement into the file, 80 KB more','Project opened. Its movement is not on this device.'].map(w=>w.trim()).filter(w=>w.length>2);
 assert.ok(words.length>50,words.length+' texts');
 for(const w of words)for(const lang of Object.keys(languages))if(lang!=='en')assert.notEqual(translate(w,lang),w,lang+': '+w);
 assert.ok(translate('Your movements take 1.2 MB on this device. About 6.4 GB are free.','ja').includes('1.2 MB')&&translate('Your movements take 1.2 MB on this device. About 6.4 GB are free.','ja').includes('6.4 GB'));
 assert.ok(part.includes('Nothing is uploaded'));for(const key of entries.keys())assert.ok(!/^Your motion file|GLB or FBX motion/.test(key));
 // The story with its children has no way to a file of the visitor.
 for(const f of readdirSync(new URL('../src/story/',import.meta.url)))assert.ok(!/own\/(panel|read|acts)/.test(src('src/story/'+f)),f);assert.ok(!src('src/explore.js').includes('own/'));
 assert.match(src('src/app.js'),/may:\(\)=>[^\n]*!comparing&&!files\.has\(which\)/);
});
