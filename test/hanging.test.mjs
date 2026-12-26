/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Long clothes hang from the hips, and the legs push them from inside.
import './canvas.mjs';
import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {dressed,pose,page} from './actor.mjs';
const {setDetail,setPart}=await import('../src/detail.js');
const {setBounce}=await import('../src/secondary-motion.js');
const {isLong,nearest}=await import('../src/hanging.js');
const {withTrousers}=await import('../src/trousers.js');
const {readOutfit,readFigure,fitPoints}=await import('../src/garments.js');
const {readUnder,lined}=await import('../src/lining.js');
const {bodyWeights}=await import('../src/weights.js');
const {routine,partOf}=await import('../src/actions.js');
const {maleBuilds}=await import('../src/body.js');
const {meet}=await import('../src/duet.js');
globalThis.matchMedia??=()=>({matches:true});
const {children,child,adult}=await import('../src/story/people.js');
after(()=>setDetail('auto'));

const web=new URL('../web/',import.meta.url),raw=n=>new Uint8Array(gunzipSync(readFileSync(new URL(n,web)))),outfit=id=>readOutfit(raw('outfits/'+id+'.outfit'),id),ids=readdirSync(new URL('outfits/',web)).map(f=>f.replace('.outfit',''));
const long={kimono:{outfit:'kimono'},pirate:{outfit:'pirate'},swordsman:{outfit:'swordsman'},santa:{outfit:'santa',coat:true}};
const clothOf=a=>a.model.children.find(o=>o.name.startsWith('mesh_wear-')&&isLong(o.name));
const make=async(src,style,level='fine')=>{setDetail(level);const a=await dressed(src,style);await a.natural?.complete();return a};
const points=(a,o=clothOf(a),every=5)=>{a.root.updateMatrixWorld(true);const inside=a.model.matrixWorld.clone().invert(),out=[];for(let i=0;i<o.geometry.attributes.position.count;i+=every)out.push(o.getVertexPosition(i,new T.Vector3()).applyMatrix4(o.matrixWorld).applyMatrix4(inside));return out};
const far=(p,q)=>p.map((v,i)=>v.distanceTo(q[i])).sort((a,b)=>b-a),cloths=a=>a.natural.part('cloth').all;

test('which clothes hang',async()=>{
 // The jackets of the karate and the fire costume are the kimono cut short: they stay as they are.
 const short=['flame','karate'];assert.deepEqual(ids.filter(id=>outfit(id).parts.some(p=>isLong(p.name))),[...short,...Object.keys(long)].sort());
 for(const id of short){const a=await make('f01.glb',{outfit:id});assert.ok(!a.natural.has('cloth')||!a.natural.part('cloth').all);a.dispose()}
 for(const n of ['mesh_wear-rehmanpolanski_viking_tunic','mesh_wear-toigo_wool_pants','mesh_wear-','mesh_under-skin'])assert.ok(!isLong(n));
});

for(const [name,style] of Object.entries(long))test(name+': stands as it was made, and moves without falling apart',async()=>{
 const src=name==='kimono'?'f01.glb':'m01.glb',a=await make(src,style),plain=await make(src,style,'light');
 try{
  assert.ok(a.natural.has('cloth')&&!plain.natural.has('cloth'));assert.equal(cloths(a).length,1);
  pose(a);pose(plain);const still=far(points(a),points(plain));
  assert.ok(still[still.length>>1]<.002,'middle '+still[still.length>>1]);assert.ok(still[0]<.02,'most '+still[0]);
  // The strings keep their length, nothing goes below the floor, and no joint of the cloth gets into a leg. Close to the
  // hips the skin below the cloth bends as softly as the cloth does, so the first two rows are allowed to.
  const {list,wide,now,long,room}=cloths(a)[0],{legs}=a.natural.part('cloth');let deep=0,all=0,low=9;
  for(let i=0;i<150;i++){
   pose(a,'Studio',{},{move:'Salsa',t:i/30});
   for(const [c,s] of list.entries())if(s.there)for(let r=1;r<wide;r++){
    const k=c*wide+r,p=now.subarray(3*k-3,3*k+3);assert.ok(p.every(Number.isFinite));assert.ok(Math.abs(Math.hypot(p[3]-p[0],p[4]-p[1],p[5]-p[2])-long[k])<1e-4,'a string got longer');
    low=Math.min(low,p[4]);if(r>2)for(const b of [0,1,3,4]){const n=nearest(legs,b,b,p[3],p[4],p[5]);all++;deep+=n.d<Math.min(n.r,room[4*k+b%3])-.02}}
  }
  assert.ok(deep/all<.004,'share '+deep/all);assert.ok(low>-.02,'down to '+low);
  // It comes to rest and does not tremble.
  for(let i=0;i<150;i++)pose(a,'Studio',{},{move:'Salsa',t:3,dt:1/30});const before=points(a);pose(a,'Studio',{},{move:'Salsa',t:3,dt:1/30});assert.ok(far(points(a),before)[0]<.004);
 }finally{a.dispose();plain.dispose()}
});

test('no shelf at the hips: the cloth leaves the published shape little by little',async()=>{
 setPart('soft',false);try{for(const [src,style] of [['f01.glb',long.kimono],['m01.glb',long.pirate]]){
  const a=await make(src,style),b=await make(src,style,'light'),o=clothOf(a),p=o.geometry.attributes.position,hip=new T.Vector3().setFromMatrixPosition(b.joints.get('LeftUpLeg')[0].matrixWorld),rows=[];
  try{pose(b);b.root.updateMatrixWorld(true);hip.setFromMatrixPosition(b.joints.get('LeftUpLeg')[0].matrixWorld).applyMatrix4(b.model.matrixWorld.clone().invert());
   // Up to 3 cm over the joints of the hips it is the same. Below them it goes straight from the waist to where a leg
   // pushes it out, so it may be a little further out than the published cloth, which lies inside of a raised thigh.
   // With a shelf it was 6 to 10 cm at once, 3 cm below the joints. The next test looks at the outline itself.
   const at=(low,high)=>Array.from({length:p.count},(_,i)=>i).filter(i=>i%3===0&&Math.abs(p.getX(i))<.25&&p.getY(i)>hip.y+low&&p.getY(i)<hip.y+high),bands=[[.07,.14],[-.05,-.01],[-.15,-.11]].map(b=>at(...b));
   const of=(x,list)=>{const o=clothOf(x),inside=x.model.matrixWorld.clone().invert();return list.map(i=>o.getVertexPosition(i,new T.Vector3()).applyMatrix4(o.matrixWorld).applyMatrix4(inside))};
   for(const move of ['Salsa','LindyHop','ModernDance'])for(let i=0;i<45;i++){for(const x of [a,b]){pose(x,'Studio',{},{move,t:i/30});x.root.updateMatrixWorld(true)}if(i%3)continue;rows.push(bands.map(l=>{const d=far(of(a,l),of(b,l));return d[Math.floor(.1*d.length)]}))}
   const most=[0,1,2].map(k=>Math.max(...rows.map(r=>r[k])));assert.ok(most[0]<.002&&most[1]<.05&&most[2]<.12,src+' '+most.map(x=>x.toFixed(3)))
  }finally{a.dispose();b.dispose()}
 }}finally{setPart('soft',true)}
});

// The hips and what is in front of them, in lengths of the model. `side` points to the left.
const frame=a=>{a.root.updateMatrixWorld(true);const inside=a.model.matrixWorld.clone().invert(),J=n=>a.joints.get(n)[0].getWorldPosition(new T.Vector3()).applyMatrix4(inside),l=J('LeftUpLeg'),r=J('RightUpLeg'),side=l.clone().sub(r).setY(0).normalize(),front=side.clone().cross(new T.Vector3(0,1,0));return {inside,J,l,r,side,front,mid:l.clone().add(r).multiplyScalar(.5)}};
const middle=(l,f=.5)=>l.sort((a,b)=>a-b)[Math.floor(f*(l.length-1))];

test('cloth goes straight down over a raised thigh and makes no shelf there',async()=>{
 for(const src of ['c06.glb','m01.glb'])for(const move of ['Salsa','IndianDance']){
  const a=await make(src,long.kimono),o=clothOf(a),g=o.geometry.attributes,arm=o.skeleton.bones.map(b=>/Arm|Hand|Shoulder/.test(b.name)),list=[],jumps=[],v=new T.Vector3();
  for(let i=0;i<g.position.count;i++){let w=0;for(let k=0;k<4;k++)if(arm[g.skinIndex.getComponent(i,k)])w+=g.skinWeight.getComponent(i,k);if(w<.1)list.push(i)}
  try{
   for(let i=0,n=30*routine(move).seconds;i<n;i++){pose(a,'Studio',{},{move,t:i/30});if(i<15||i%2)continue;const {inside,J,l,r,side,front,mid}=frame(a),m=inside.multiply(o.matrixWorld),P=list.map(k=>o.getVertexPosition(k,v).applyMatrix4(m).sub(mid)&&[v.dot(side),v.y,v.dot(front)]);
    for(const [hip,knee] of [[l,J('LeftLeg')],[r,J('RightLeg')]]){
     const way=knee.sub(hip),bend=Math.atan2(way.dot(front),-way.y)*180/Math.PI,x=hip.clone().sub(mid).dot(side),line=Array(16).fill(-9);if(bend<20||bend>75)continue;
     // The outline in steps of 3 cm: how far does it jump out within 6 cm?
     for(const p of P)if(Math.abs(p[0]-x)<.06&&p[2]>.02){const k=Math.floor((.12-p[1])/.03);if(k>=0&&k<16)line[k]=Math.max(line[k],p[2])}
     jumps.push(Math.max(...line.slice(2).map((z,k)=>line[k]>-9?z-line[k]:0)))}}
   const says=src+' '+move+' '+jumps.length+': '+[.5,.9].map(f=>middle(jumps,f).toFixed(3));assert.ok(jumps.length>5,says);assert.ok(middle(jumps)<.07&&middle(jumps,.9)<.105,says);
  }finally{a.dispose()}
 }
});

test('after a cartwheel the back of a kimono falls down again',async()=>{
 for(const [src,profile] of [['f01.glb',{}],['c06.glb',{}],['m02.glb',maleBuilds.Fuller]]){
  const a=await make(src,long.kimono);a.fit(profile);const {list,wide,now}=cloths(a)[0];
  try{
   let up=0,low=0;for(let t=0;t<1.98;t+=1/60){pose(a,'Studio',{},{move:'CartwheelFlip',t,dt:1/60,profile});const {J,mid}=frame(a);
    // The body stands again: 0.3 seconds after that, the hem is below the middle of the calves.
    up=J('Head').sub(mid).normalize().y>.7&&t>1.2?up+1/60:0;if(up<.3)continue;
    const calf=(J('LeftLeg').y+J('RightLeg').y+J('LeftFoot').y+J('RightFoot').y)/4,hem=list.flatMap((s,c)=>s.there&&s.out[1]<-.7?[now[3*(c*wide+wide-1)+1]]:[]);assert.ok(middle(hem)<calf,src+' at '+t.toFixed(2)+' the hem is at '+middle(hem).toFixed(2)+', the calf at '+calf.toFixed(2));low++}
   assert.ok(low>3,'too few pictures: '+low);
  }finally{a.dispose()}
 }
});

test('the end of a dance leads on to its beginning, and a cut starts anew',async()=>{
 const a=await make('f01.glb',long.kimono),round=routine('Salsa').seconds,n=Math.round(round*30);
 try{
  let last,most=0,wrap=0;for(let i=0;i<2*n;i++){pose(a,'Studio',{},{move:'Salsa',t:(i/30)%round});const now=points(a);if(last){const way=far(now,last)[0];if(i%n===0)wrap=way;else most=Math.max(most,way)}last=now}
  assert.ok(wrap<1.2*most,'at the end '+wrap+', otherwise '+most);
  const cut=()=>{pose(a,'Studio',{},{move:'Walk',t:1});pose(a,'Studio',{},{move:'Salsa',t:2});return points(a)},once=cut();for(let i=0;i<9;i++)pose(a,'Studio',{},{move:'Salsa',t:2+i/30});assert.ok(far(cut(),once)[0]<1e-6,'the same picture looks different');
 }finally{a.dispose()}
});

test('on a chair a kimono lies over the knees and hangs down to the feet',async()=>{
 const a=await make('f01.glb',long.kimono);
 try{pose(a,'Studio',{},{move:'SitIdle',t:1});const p=points(a),knee=a.joints.get('LeftLeg')[0].getWorldPosition(new T.Vector3()).applyMatrix4(a.model.matrixWorld.clone().invert());
  assert.ok(p.some(v=>v.y>knee.y&&Math.abs(v.z-knee.z)<.08),'nothing over the knees');assert.ok(Math.min(...p.filter(v=>v.z>knee.z-.08).map(v=>v.y))<.12,'the hem does not come down')}finally{a.dispose()}
});

test('trousers are complete below a coat that moves',async()=>{
 setDetail('fine');const figure=raw('m01.figure'),{base,skins}=readFigure(figure,'m01',JSON.parse(new TextDecoder().decode(figure.subarray(0,figure.indexOf(10)))).controls),hips=readUnder(raw('under.skin'))[0];
 const at=v=>new T.Vector3().fromArray(base,3*v),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),ray=new T.Ray(),hit=new T.Vector3();
 const legs=[skins[0],hips].flatMap(({index,owner})=>{const l=[];for(let t=0;t<index.length;t+=9){const [a,b,c]=[0,1,2].map(k=>at(owner[index[t+k]])),m=a.clone().add(b).add(c).divideScalar(3);if(m.y>.5&&m.y<.92&&Math.abs(m.x)<.25)l.push([m,b.sub(a).cross(c.sub(a)).normalize()])}return l});
 for(const id of ['pirate','swordsman','santa']){
  const plain=outfit(id),whole=await withTrousers(plain),holes=o=>{const p=o.parts.find(p=>p.slot==='bottom'||/pants/.test(p.name)),q=fitPoints(p,base);let n=0;for(const [m,way] of legs){ray.origin.copy(m).addScaledVector(way,-.004);ray.direction.copy(way);let on=false;for(let t=0;t<p.index.length&&!on;t+=3)on=!!ray.intersectTriangle(A.fromArray(q,3*p.owner[p.index[t]]),B.fromArray(q,3*p.owner[p.index[t+1]]),C.fromArray(q,3*p.owner[p.index[t+2]]),false,hit)&&hit.distanceTo(m)<.12;n+=!on}return n/legs.length};
  const [before,now]=[holes(plain),holes(whole)];assert.ok(now<.03,id+' '+now);assert.ok(before>.1,id+' had no holes');
  // A still file and the light setting keep the published ones.
  assert.equal(await withTrousers(plain,{file:'still'}),plain);assert.equal(await withTrousers(plain,{fine:false}),plain);setPart('cloth',false);assert.equal(await withTrousers(plain),plain);setPart('cloth',true);
 }
 for(const id of ['space','karate','flame','knight']){const plain=outfit(id),next=await withTrousers(plain);for(const [i,p] of plain.parts.entries())assert.equal(next.parts[i],p,id)}
});

test('without the file of the trousers a person opens all the same, and the next one asks again',async()=>{
 setDetail('fine');const {withTrousers:fresh}=await import('../src/trousers.js?again'),plain=outfit('pirate'),report=console.error;page.change.set('trousers.outfit',()=>{throw Error('offline')});
 try{console.error=()=>{};assert.equal(await fresh(plain),plain)}finally{console.error=report;page.change.delete('trousers.outfit')}
 const whole=await fresh(plain),count=o=>o.parts.find(p=>/pants/.test(p.name)).index.length;assert.ok(count(whole)>count(plain));
 // An outfit from the library that wears them has another name.
 const other=await fresh({...plain,meta:{...plain.meta,id:'from the library'}});assert.ok(count(other)>count(plain));
});

test('the skin below gets only joints that exist, on every body and with every strength of the movement',async()=>{
 try{for(const b of ['off','super']){setBounce(b);const a=await make('f01.glb',long.kimono);await lined(a,'f01.glb',long.kimono);
  for(let i=0;i<4;i++){a.fit({height:i});pose(a,'Studio',{height:i},{move:'Salsa',t:i/30+.01});for(const o of a.model.children)if(o.isSkinnedMesh){const I=o.geometry.attributes.skinIndex;for(let k=0;k<I.array.length;k++)assert.ok(I.array[k]<o.skeleton.bones.length,o.name)}}a.dispose()}
 }finally{setBounce('extra')}
});

test('light is the published character: no new joint, no other weight, no whole trousers',async()=>{
 for(const [src,style] of [['f01.glb',long.kimono],['m01.glb',long.pirate]]){
  const a=await make(src,style,'light');try{let n=0;a.root.traverse(o=>{if(/^(Cloth|Soft)_/.test(o.name))n++});assert.equal(n,0);const g=clothOf(a).geometry;assert.equal(bodyWeights(g).skinIndex,g.attributes.skinIndex)}finally{a.dispose()}
 }
});

test('children stay the same, to the last digit, and grown-ups in a story have the hanging clothes too',async()=>{
 const run=async level=>{setDetail(level);const out=[];for(const {id} of children){const a=await child(id,'pirate');assert.ok(!a.natural);for(const [move,t] of [['Listen',1],['Explain',.7]]){a.pose({list:[[move,1,t]],time:t,face:{}});for(const o of a.model.children)if(o.isSkinnedMesh)for(const p of points(a,o,37))out.push(...p)}a.dispose()}return out};
 assert.deepEqual(await run('fine'),await run('light'));
 setDetail('fine');const a=await adult('m01','pirate');try{assert.ok(a.studio.natural.has('cloth'));for(let i=0;i<9;i++)a.pose({list:[['Listen',1,i/30]],time:i/30,face:{}});assert.ok(points(a).every(p=>p.toArray().every(Number.isFinite)))}finally{a.dispose()}
});

test('two people dance, and the long clothes stay out of the legs of the other one',async()=>{
 const a=await make('f01.glb',long.kimono),b=await make('m01.glb',{});let inside=0,all=0;const d=new T.Vector3(),v=new T.Vector3();
 try{for(let i=0;i<60;i++){const t=i/30;for(const [x,second] of [[a,false],[b,true]]){x.root.position.set(0,0,0);x.root.rotation.set(0,0,0);pose(x,'Studio',{},{move:partOf('SlowDance',second),t})}meet(a,b,'SlowDance',t);
   b.root.updateMatrixWorld(true);const o=clothOf(a),unit=a.model.getWorldScale(new T.Vector3()).y,tubes=['Left','Right'].flatMap(s=>[[s+'UpLeg',s+'Leg',.075],[s+'Leg',s+'Foot',.05]]).map(([p,q,r])=>[b.joints.get(p)[0].getWorldPosition(new T.Vector3()),b.joints.get(q)[0].getWorldPosition(new T.Vector3()),r*unit]);
   for(const p of points(a)){v.copy(p).applyMatrix4(a.model.matrixWorld);all++;for(const [p0,p1,r] of tubes){d.subVectors(p1,p0);const k=Math.min(1,Math.max(0,(v.x-p0.x)*d.x+(v.y-p0.y)*d.y+(v.z-p0.z)*d.z)/d.lengthSq());if(v.distanceTo(d.multiplyScalar(k).add(p0))<r){inside++;break}}}}
  assert.ok(inside/all<.004,'inside '+inside/all);
 }finally{a.dispose();b.dispose()}
});

test('a couple stands as close as with the light clothes',async()=>{
 const way=[];for(const level of ['light','fine']){const two=[await make('f01.glb',long.kimono,level),await make('m01.glb',long.pirate,level)];
  try{for(const move of ['SlowDance','Hug'])for(let i=0;i<20;i++){const t=1.5+i/30;for(const [k,x] of two.entries()){x.root.position.set(0,0,0);x.root.rotation.set(0,0,0);pose(x,'Studio',{},{move:partOf(move,!!k),t})}meet(...two,move,t);if(i===19)way.push(two.map(x=>new T.Vector3().setFromMatrixPosition(x.joints.get('Hips')[0].matrixWorld)).reduce((a,b)=>a.distanceTo(b)))}}finally{for(const x of two)x.dispose()}}
 const [dance,hug,dance2,hug2]=way;assert.ok(Math.abs(dance-dance2)<1e-6&&Math.abs(hug-hug2)<1e-6,way.join(' '));
});
