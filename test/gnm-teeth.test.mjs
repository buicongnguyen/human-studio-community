/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The teeth and gums of GNM in the mouths of the grown-ups, with our own tongue: the file, their place behind the lips, what saved files hold,
// and who keeps the old teeth.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {still,posed,toLip,edge as rims} from './mouth-line.mjs';
const {dressed,plain,page}=await import('./actor.mjs');
const {codes,assets}=await import('../src/catalog.js');
const {readTeeth,teethData,DEEPER}=await import('../src/gnm-teeth.js');
const {row,visemes,BEHIND}=await import('../src/live-speech.js');
const {ROOM}=await import('../src/live-face.js');
const {red}=await import('../src/mouth-lining.js');
const {living,shapeAt}=await import('../src/mouth.js');
const {faceStarts}=await import('../src/face-shape.js');
const {exportRig}=await import('../src/export.js');
const {hello}=await import('../src/motion.js');
const packed=readFileSync(new URL('../web/gnm.teeth',import.meta.url)),data=readTeeth(new Uint8Array(gunzipSync(packed))),{at,color,index}=data,N=data.points,lower=i=>!!data.lower[i];
const mesh=(a,n)=>a.model.getObjectByName('mesh_'+n),natural=async(src,style={})=>{const a=await dressed(src,style);assert.equal(await a.natural.complete(['face']),true);return a};
const span=(p,k,on=()=>true)=>{let a=1e9,b=-1e9;for(let i=0;i<p.length/3;i++)if(on(i)){a=Math.min(a,p[3*i+k]);b=Math.max(b,p[3*i+k])}return [a,b]};
const say=(v,smile=0)=>living({mouth:shapeAt([{v,t:0,e:.6}],.3),smile});
/** The middle of the line where the lips meet. */
const middle=a=>{const p=mesh(a,'head').geometry.attributes.position.array;return [0,1,2].map(c=>(p[3*558+c]+p[3*695+c])/2)};
// The three faces of a person: what is said and how strong the smile is, or a feeling.
const FACES=[['calm',{}],['smile .5',living({smile:.5})],['smile 1',living({smile:1})],['f in a smile',say('F',1)],['laugh',{},'laugh'],['surprise',{},'surprise'],['anger',{},'anger'],...[...'PSCTDKRAEIOU'].map(v=>[v,say(v)]),['A in a smile',say('A',.5)]];
const show=(a,[,face,name])=>still(a)(name?living({}):face,name&&{name,size:1,at:0});

test('without their file, or when it comes too late, the old teeth stay and the face is there all the same; the next person has the new ones',async()=>{
 const error=console.error;console.error=()=>{};page.change.set('gnm.teeth',()=>new Response('',{status:404}));
 try{
  const a=await natural('c06.glb');assert.ok(a.natural.has('face')&&mesh(a,'head').morphTargetDictionary.mouthSeal!=null);assert.equal(mesh(a,'teeth').userData.from,undefined);assert.ok(mesh(a,'teeth').morphTargetDictionary.teethPlace>=0&&mesh(a,'teeth').material.map);show(a,FACES[4]);a.dispose();
 }finally{console.error=error;page.change.clear()}
 // Four seconds late: the face does not wait so long. As soon as the file is there everybody else has it.
 const from=performance.now();page.change.set('gnm.teeth',()=>new Promise(f=>setTimeout(()=>f(new Response(packed)),4000)));
 try{const a=await natural('c06.glb');assert.ok(performance.now()-from<3900&&mesh(a,'head').morphTargetDictionary.mouthSeal!=null);assert.equal(mesh(a,'teeth').userData.from,undefined);show(a,FACES[4]);a.dispose()}finally{page.change.clear()}
 await teethData();const b=await natural('c06.glb');assert.equal(mesh(b,'teeth').userData.from,'GNM');b.dispose();
});
test('the file is small, exact, and names its source',()=>{
 assert.ok(assets.includes('gnm.teeth')&&packed.length<45*1024,packed.length+' bytes');
 const {about,step}=JSON.parse(gunzipSync(packed).toString('utf8').split('\n')[0]);assert.match(about,/^Teeth and gums from GNM Head v4.*Copyright 2026 Google LLC.*Apache License 2\.0.*changed/);assert.ok(step<=.01);
 assert.equal(Math.max(...index),N-1);assert.equal(index.length%3,0);assert.equal(color.length,3*N);assert.ok(at.every(Number.isFinite)&&color.every(v=>v>=0&&v<=1));for(const k in data.moves)assert.equal(data.moves[k].length,3*N,k);
 assert.throws(()=>readTeeth(new Uint8Array(20)));
});
test('an even row: level, the pointed teeth hardly longer than the middle ones, the middle of the row in the middle of the face',()=>{
 const up=i=>!lower(i)&&color[3*i+1]>.5*color[3*i],low=(a,b)=>span(at,1,i=>up(i)&&at[3*i]>a&&at[3*i]<b&&at[3*i+2]>-24)[0];
 const l=[low(1,7),low(9,13),low(14,19)],r=[low(-7,-1),low(-13,-9),low(-19,-14)];for(let k=0;k<3;k++)assert.ok(Math.abs(l[k]-r[k])<.7,'left and right '+l+' '+r);
 assert.ok(Math.min(l[2],r[2])>Math.min(l[0],r[0])-.3,'pointed '+l+' '+r);assert.ok(Math.max(l[1],r[1])<Math.min(l[0],r[0])+.7,'the short ones '+l+' '+r);const [a,b]=span(at,0,up);assert.ok(Math.abs(a+b)<1.6,a+' '+b);
});
test('the jaw carries the lower row as one piece that turns, and the upper row stays',()=>{
 const d=data.moves.jawOpen,list=[];for(let i=0;i<N;i++){const go=Math.hypot(d[3*i],d[3*i+1],d[3*i+2]);if(lower(i)){if(i%60===0)list.push(i)}else assert.equal(go,0)}
 const far=(i,j,w)=>Math.hypot(...[0,1,2].map(c=>at[3*i+c]+w*d[3*i+c]-at[3*j+c]-w*d[3*j+c]));for(const i of list)for(const j of list)assert.ok(Math.abs(far(i,j,1)-far(i,j,0))<.02);
 // GNM: the front goes down 24 mm and the back 7 when the jaw is fully open.
 const drop=(a,b)=>span(d,1,i=>lower(i)&&at[3*i+2]>a&&at[3*i+2]<b)[0];assert.ok(Math.abs(drop(-7,0)+24.5)<1.5&&drop(-60,-55)>-12,drop(-7,0)+' '+drop(-60,-55));
});
test('the back teeth of the upper row fade evenly from the pointed one on, warm; the lower ones behind it are as dark as the lining, each one as a whole',()=>{
 // Single teeth: points that hang together. The gum has points of its own, dark in green.
 const up=Int32Array.from({length:N},(_,i)=>i),root=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i};for(let t=0;t<index.length;t+=3){const [a,b,c]=[0,1,2].map(k=>root(index[t+k]));up[b]=a;up[root(c)]=a}
 const groups=new Map();for(let i=0;i<N;i++)if(at[3*i]>0){const r=root(i);groups.has(r)?groups.get(r).push(i):groups.set(r,[i])}const mean=(g,f)=>g.reduce((s,i)=>s+f(i),0)/g.length;
 for(const low of [false,true]){
  const row=[...groups.values()].filter(g=>g.length>40&&g.length<90&&lower(g[0])===low&&mean(g,i=>color[3*i+1])>(low?.18:.3)*mean(g,i=>color[3*i])).sort((a,b)=>mean(b,i=>at[3*i+2])-mean(a,i=>at[3*i+2]));assert.equal(row.length,8);
  const light=row.map(g=>mean(g,i=>color[3*i]));assert.ok(light[0]<.7,'not too white '+light[0]);for(let k=1;k<8;k++)assert.ok(light[k]/light[k-1]>(low?.18:.62)&&light[k]/light[k-1]<1.05,(low?'lower ':'upper ')+k+' '+light);assert.ok(light[7]<.4*light[0]);
  for(const g of row.slice(4)){const [r,G,b]=[0,1,2].map(k=>mean(g,i=>color[3*i+k]));assert.ok(b<(low?.7:.62)*r&&G<.85*r&&G>(low?.18:.55)*r,'warm '+[r,G,b])}
  if(!low)continue;
  // Seen from the side one of the lower back teeth stood there alone, a gray ball in the middle of a surprised mouth.
  assert.ok(light[1]>.85*light[0]&&light[2]>.4*light[0]&&row.slice(3).every(g=>red(.02).every((v,k)=>Math.abs(mean(g,i=>color[3*i+k])-v)<.03)),'the color of the cheek from the fourth on '+light);
  // Point by point it would be a jagged piece: the darkest and the lightest place of one tooth.
  for(const g of row.slice(4))assert.ok(g.every(i=>color[3*i]>.09&&color[3*i]<.19&&color[3*i+1]<.06),'one tooth, one light '+[Math.min(...g.map(i=>color[3*i])),Math.max(...g.map(i=>color[3*i])),Math.max(...g.map(i=>color[3*i+1]))]);
 }
});
const lining=uv=>i=>uv.getX(i)>.755&&uv.getX(i)<.925&&uv.getY(i)>.855;
/** How far points stand in front of the outer skin, seen from the middle of the mouth, in mm. */
function through(p,q,index,inside,from){
 const tri=[];let far=0;for(let t=0;t<index.length;t+=3){const k=[index[t],index[t+1],index[t+2]];if(k.some(inside))continue;const [a,b,c]=k.map(i=>3*i);if(Math.max(p[a+2],p[b+2],p[c+2])>from[2]-.01&&Math.min(p[a+1],p[b+1],p[c+1])<from[1]+.04)tri.push(a,b,c)}
 for(let i=0;i<q.length;i+=6){const d=[q[i]-from[0],q[i+1]-from[1],q[i+2]-from[2]],L=Math.hypot(...d);
  for(let t=0;t<tri.length;t+=3){const a=tri[t],b=tri[t+1],c=tri[t+2],e=p[b]-p[a],f=p[b+1]-p[a+1],g=p[b+2]-p[a+2],h=p[c]-p[a],j=p[c+1]-p[a+1],k=p[c+2]-p[a+2],u=d[1]*k-d[2]*j,v=d[2]*h-d[0]*k,w=d[0]*j-d[1]*h,D=e*u+f*v+g*w;if(Math.abs(D)<1e-16)continue;
   const x=from[0]-p[a],y=from[1]-p[a+1],z=from[2]-p[a+2],s=(x*u+y*v+z*w)/D;if(s<0||s>1)continue;const X=y*g-z*f,Y=z*e-x*g,Z=x*f-y*e,r=(d[0]*X+d[1]*Y+d[2]*Z)/D,o=(h*X+j*Y+k*Z)/D;if(r>=0&&s+r<=1&&o>0&&o<1)far=Math.max(far,(1-o)*L)}}
 return far*1000;
}
test('all adults: the row lies behind the lips, goes with the chin, meets the lower lip in f, and nothing comes through the skin, also with a slim chin',async()=>{
 for(const code of codes){const a=await natural(code+'.glb'),head=mesh(a,'head'),teeth=mesh(a,'teeth'),inside=lining(head.geometry.attributes.uv),weight=(o,n)=>o.morphTargetInfluences[o.morphTargetDictionary[n]];
  assert.equal(teeth.userData.from,'GNM');assert.equal(teeth.morphTargetInfluences.length,ROOM.teeth);assert.equal(teeth.skeleton.bones[teeth.geometry.attributes.skinIndex.getX(7)].name,'Head');assert.deepEqual(Object.keys(teeth.morphTargetDictionary),['jawOpen','jawForward','jawLeft']);
  for(const face of [{},faceStarts.Heart]){a.applyStyle({face});a.fit({});const slim=face===faceStarts.Heart,p=teeth.geometry.attributes.position.array;assert.ok(p.every(Number.isFinite));
   // The edges of the front teeth stand some mm below the line of the lips and behind them.
   const m=middle(a);let edge=9,front=-9;for(let i=0;i<p.length;i+=3)if(!lower(i/3)&&Math.abs(p[i])<.006){front=Math.max(front,p[i+2]);if(p[i+2]>m[2]-.012)edge=Math.min(edge,p[i+1])}
   assert.ok(m[1]-edge>.0012&&m[1]-edge<.0045,code+' edge '+(m[1]-edge));assert.ok(m[2]-front>.001&&m[2]-front<.007,code+' depth '+(m[2]-front));
   const from=[0,m[1]-.008,m[2]-.028],bad=[];
   for(const f of FACES){show(a,f);const far=through(posed(head),posed(teeth),head.geometry.index.array,inside,from);if(far>(slim?.8:.3))bad.push(f[0]+' '+far.toFixed(2));assert.equal(weight(teeth,'jawOpen'),weight(head,'jawOpen'))}
   assert.deepEqual(bad,[],code+(slim?' slim':''));
   if(!slim){const rest=head.geometry.attributes.position.array,down=o=>o.geometry.morphAttributes.position[o.morphTargetDictionary.jawOpen].array,rim=rims(p,down(teeth));
    for(const [smile,most] of [[0,.8],[.5,1.5]]){still(a)(say('F',smile));const skin=posed(head),t=posed(teeth),all=rim.map(i=>toLip(T,skin,rest,head.geometry.index.array,down(head),new T.Vector3().fromArray(t,3*i))).sort((x,y)=>x-y),d=all[all.length>>1];assert.ok(Math.abs(d)<most,code+' f, smile '+smile+': '+d)}}
   show(a,FACES[0]);assert.ok(teeth.morphTargetInfluences.every(v=>v===0));
  }a.dispose();
 }
});
test('seen from 45 degrees the row reaches nearly as far as the lips, also in a flat mouth',async()=>{
 for(const code of codes){const a=await natural(code+'.glb'),h=mesh(a,'head').geometry.attributes.position.array,p=mesh(a,'teeth').geometry.attributes.position.array;
  // How far a point lies to the side. The far corner of the lips is the end of the mouth. Without the rule for flat mouths more than 8 mm of dark were left.
  for(const s of [1,-1]){const far=(q,i)=>(s*q[3*i]+q[3*i+2])*1e3*Math.SQRT1_2;let row=-1e3;for(let i=0;i<N;i++)if(!lower(i)&&at[3*i+2]>-24)row=Math.max(row,far(p,i));const gap=Math.max(far(h,556),far(h,2777))-row;assert.ok(gap>3&&gap<6.8,code+' '+gap)}
  a.dispose()}
});
/** What one sees between the lips, in mm2: the lower teeth that are lighter than the red of the cheek behind them. `turn` to the side and `down` from above, in degrees. */
function alone(a,turn,down=0){
 const c=Math.cos(turn*Math.PI/180),s=Math.sin(turn*Math.PI/180),C=Math.cos(down*Math.PI/180),S=Math.sin(down*Math.PI/180),W=240,H=160,deep=new Float32Array(W*H).fill(-9),what=new Float32Array(W*H),mid=middle(a);
 for(const n of ['head','tongue','teeth']){const m=mesh(a,n).geometry,p=posed(mesh(a,n)),x=i=>(c*(p[3*i]-mid[0])-s*(p[3*i+2]-mid[2]))*4e3+W/2,far=i=>s*(p[3*i]-mid[0])+c*(p[3*i+2]-mid[2]),y=i=>(C*(p[3*i+1]-mid[1])-S*far(i))*4e3+H*.6,z=i=>C*far(i)+S*(p[3*i+1]-mid[1]);
  for(let t=0;t<m.index.count;t+=3){const k=[0,1,2].map(e=>m.index.array[t+e]),[A,B,G]=k.map(x),[D,E,F]=k.map(y),Z=k.map(z),area=(B-A)*(F-D)-(G-A)*(E-D);if(area<=0)continue;const light=n==='teeth'&&lower(k[0])?Math.max(...k.map(i=>color[3*i+1])):0;
   for(let Y=Math.max(0,Math.ceil(Math.min(D,E,F)));Y<=Math.min(H-1,Math.max(D,E,F));Y++)for(let X=Math.max(0,Math.ceil(Math.min(A,B,G)));X<=Math.min(W-1,Math.max(A,B,G));X++){const u=((X-A)*(F-D)-(G-A)*(Y-D))/area,v=((B-A)*(Y-D)-(X-A)*(E-D))/area;if(u<0||v<0||u+v>1)continue;const d=Z[0]+u*(Z[1]-Z[0])+v*(Z[2]-Z[0]);if(d>deep[Y*W+X]){deep[Y*W+X]=d;what[Y*W+X]=light}}}}
 return what.reduce((sum,v)=>sum+(v>.085),0)/16;
}
test('no single lower tooth stands in an open mouth: in surprise, o and a, from the front and from both sides, on every head',async()=>{
 // On M03 there were up to 5 mm2 of them in surprise and 8 in o, and beside them 45 of gray back teeth.
 // Somebody taller, who looks down by 5 degrees, sees a little of them in o, as in people.
 assert.ok(DEEPER>1.2);const bad=[];
 for(const code of codes){const a=await natural(code+'.glb');for(const f of [FACES[5],['O',say('O')],['A',say('A')],['@',say('@')]]){show(a,f);for(const down of [0,5])for(const turn of [-45,-25,0,25,45]){const v=alone(a,turn,down);if(v>(down?f[0]==='O'?7:1.6:.3))bad.push(code+' '+f[0]+' '+turn+' '+down+' '+v.toFixed(1))}}a.dispose()}
 assert.deepEqual(bad,[]);
});
/** Seen from the front: the lowest place of a surface in each column of a quarter of a millimetre, up to 17 mm to both sides. */
const COLUMNS=Array.from({length:137},(_,n)=>(n-68)*.00025);
function under(p,index,on){
 const out=COLUMNS.map(()=>9);for(let t=0;t<index.length;t+=3){const k=[index[t],index[t+1],index[t+2]];if(!k.every(on))continue;const x=k.map(i=>p[3*i]),y=k.map(i=>p[3*i+1]);
  for(let n=Math.max(0,Math.ceil(Math.min(...x)/.00025+68));n<=Math.min(136,Math.max(...x)/.00025+68);n++)for(let e=0;e<3;e++){const j=(e+1)%3,c=COLUMNS[n];if((x[e]-c)*(x[j]-c)<=0&&x[e]!==x[j])out[n]=Math.min(out[n],y[e]+(y[j]-y[e])*(c-x[e])/(x[j]-x[e]))}}
 return out;
}
/** How deep the dark goes between the tips on average, in mm: from the line that rests on the tips up to the row. */
function between(row){
 const all=row.map((y,n)=>[n,y]).filter(([,y])=>y<8),line=[];for(const q of all){while(line.length>1){const [a,b]=line.at(-2),[c,d]=line.at(-1);if((c-a)*(q[1]-b)-(d-b)*(q[0]-a)<=0)line.pop();else break}line.push(q)}
 let sum=0,k=0;for(const [n,y] of all){while(k<line.length-2&&line[k+1][0]<n)k++;const [a,b]=line[k],[c,d]=line[k+1];sum+=y-b-(d-b)*(n-a)/(c-a)}return 1e3*sum/all.length;
}
test('while people speak their upper teeth are one quiet line, on every head as far below the lip',async()=>{
 for(const code of codes){const a=await natural(code+'.glb'),head=mesh(a,'head'),teeth=mesh(a,'teeth'),up=i=>!lower(i)&&at[3*i+2]>-26,drop=head.geometry.morphAttributes.position[head.morphTargetDictionary.jawOpen].array,mid=middle(a),rest=head.geometry.attributes.position.array.slice();
  // The upper lip: what does not go down with the jaw, near the line of the lips.
  const lip=i=>Math.abs(drop[3*i+1])<.004&&Math.abs(rest[3*i+1]-mid[1])<.014&&rest[3*i+2]>mid[2]-.012,seen=()=>{const l=under(posed(head),head.geometry.index.array,lip),r=under(posed(teeth),index,up);return {row:r,list:l.map((y,n)=>y>8||r[n]>8||Math.abs(COLUMNS[n])>.0115||Math.abs(COLUMNS[n])<.0012?null:1e3*(y-r[n])).filter(v=>v!==null)}};
  show(a,FACES[0]);const calm=seen(),mean=calm.list.reduce((x,y)=>x+y)/calm.list.length;assert.ok(calm.list.length>70&&mean>1.6&&mean<2.7,code+' at rest '+mean);assert.ok(between(calm.row)<.48,code+' dark between the tips '+between(calm.row));
  for(const v of 'IETDS'){still(a)(say(v));const {list}=seen();assert.ok(Math.min(...list)>.9&&Math.max(...list)<6,code+' '+v+' '+Math.min(...list)+' '+Math.max(...list))}
  a.dispose();
 }
});
test('in a closed mouth it is dark, so no tooth is a white dot at the corners of calm lips',async()=>{
 const a=await natural('s06.glb'),{color:shade}=a.materialOf(mesh(a,'teeth')),light=f=>{show(a,f);return shade.r},is=smile=>['',living({smile})];
 for(const f of [FACES[0],is(.25),['',{},'sad'],['P',say('P')]])assert.ok(light(f)<.1,f[0]+' '+light(f));for(const f of [is(.5),['',{},'laugh'],['',{},'surprise'],...[...'AEIOFTDS@'].map(v=>[v,say(v)])])assert.ok(light(f)>.8,f[0]+' '+light(f));
 a.dispose();
});
test('the teeth follow the sliders of face and body, and are the same for somebody who was tall before their file came',async()=>{
 const a=await natural('f01.glb'),teeth=mesh(a,'teeth'),wide=(b=a)=>{const p=mesh(b,'teeth').geometry.attributes.position.array,[x,X]=span(p,0),[y,Y]=span(p,1);return [X-x,(y+Y)/2-middle(b)[1],Y-y]},rest=wide();
 a.fit({height:100});const tall=wide(),points=teeth.geometry.attributes.position.array.slice(),ways=teeth.geometry.morphAttributes.position[0].array.slice();for(let k=0;k<3;k++)assert.ok(Math.abs(tall[k]-1.075*rest[k])<[.0012,.0004,.0004][k],'taller '+k+' '+tall[k]+' '+rest[k]);
 const late=await dressed('f01.glb',{});late.fit({height:100});await late.natural.complete(['face']);late.fit({height:100});mesh(late,'teeth').geometry.attributes.position.array.forEach((v,i)=>assert.ok(Math.abs(v-points[i])<2e-4,'late '+(v-points[i])));mesh(late,'teeth').geometry.morphAttributes.position[0].array.forEach((v,i)=>assert.ok(Math.abs(v-ways[i])<2e-4));late.dispose();
 a.applyStyle({face:{mouthUp:100}});a.fit({});const up=wide();assert.ok(Math.abs(up[1]-rest[1])<.0006,'goes up with the lips');a.applyStyle({face:{mouth:100}});a.fit({});assert.ok(wide()[0]>rest[0]*1.01);a.applyStyle({});a.fit({});assert.ok(wide().every((v,k)=>Math.abs(v-rest[k])<1e-5));a.dispose();
});
test('our own tongue keeps its place when a slider moves, reaches the palate of the new teeth and not through it, and lies low in O and surprise',async()=>{
 for(const code of ['m02','c08']){const a=await natural(code+'.glb'),tongue=mesh(a,'tongue'),teeth=mesh(a,'teeth'),where=()=>{const p=tongue.geometry.attributes.position.array;return [span(p,2)[1],span(p,0)[1],span(p,1)[1]]};
  assert.equal(tongue.userData.from,undefined);const was=where();a.fit({weight:60});assert.ok(where().every((v,k)=>Math.abs(v-was[k])<4e-4),'heavier '+where()+' '+was);a.fit({});assert.ok(where().every((v,k)=>Math.abs(v-was[k])<1e-6),'back '+where()+' '+was);
  const roof=row(teeth.geometry.attributes.position.array,index,i=>!lower(i),-1),gap=()=>{const p=posed(tongue);let far=-9;for(let i=0;i<p.length;i+=3){if(Math.abs(p[i])>.008)continue;const y=roof(p[i],p[i+2]);if(y!==null)far=Math.max(far,p[i+1]-y)}return 1e3*far};
  still(a)(say('A'));const low=gap();for(const v of 'TK'){still(a)(say(v));assert.ok(gap()<1.2&&gap()>low+10,code+' '+v+' '+gap()+' '+low)}for(const [f,more] of [[['O',say('O')],1],[['',{},'surprise'],8]]){show(a,f);assert.ok(gap()<low+more,code+' low '+gap()+' '+low)}
  // And of somebody else's mouth: taller, heavier, with other lips.
  const profile={height:100,weight:60};a.applyStyle({face:{mouthUp:100,mouth:-60}});a.fit(profile);const other=row(teeth.geometry.attributes.position.array,index,i=>!lower(i),-1);a.pose([0,0,0,0,.5,.5,0],0,{shape:[0,0,0,0,0],mode:'Studio',move:'Still',gaze:0,profile,face:say('T')});{const p=posed(tongue);let far=-9;for(let i=0;i<p.length;i+=3){const y=Math.abs(p[i])>.008?null:other(p[i],p[i+2]);if(y!==null)far=Math.max(far,1e3*(p[i+1]-y))}assert.ok(far>-3&&far<1.2,code+' other mouth '+far)}
  a.dispose()}
});
test('light heads and people without natural movement keep the teeth that they had, and a light head never asks for the file',async()=>{
 const from=page.requests.length,light=await natural('c06-lite.glb');assert.equal(mesh(light,'teeth').userData.from,undefined);assert.ok(mesh(light,'teeth').morphTargetDictionary.teethPlace>=0);assert.ok(page.requests.slice(from).includes('gnm.face')||page.requests.includes('gnm.face'));assert.ok(!page.requests.slice(from).includes('gnm.teeth'));light.dispose();
 const old=await plain('c06.glb',{}),{geometry,material}=mesh(old,'teeth');assert.ok(geometry.attributes.position.count<N&&material.map&&!mesh(old,'teeth').userData.from);old.dispose();
});
test('the lamp behind the head does not shine on the new teeth either: the rule is there from the first picture on',async()=>{
 const key=(a,n)=>String(a.materialOf(mesh(a,n)).customProgramCacheKey()),a=await dressed('m02.glb',{}),material=a.materialOf(mesh(a,'teeth')),was=key(a,'teeth');assert.ok(was.endsWith('/teeth')&&key(a,'head').endsWith('/mouth'));
 const {map,vertexColors}=material,size=mesh(a,'teeth').geometry.attributes.color.itemSize;assert.ok(map&&vertexColors);await a.natural.complete(['face']);
 // Everything that would ask the graphics card for a new program is as before: a picture, colors of three numbers, 31 movements.
 assert.equal(a.materialOf(mesh(a,'teeth')),material);assert.ok(material.map&&material.map!==map&&material.vertexColors);assert.equal(key(a,'teeth'),was);assert.equal(mesh(a,'teeth').geometry.attributes.color.itemSize,size);assert.equal(mesh(a,'teeth').geometry.morphAttributes.position.length,ROOM.teeth);
 const shader={fragmentShader:'#include <lights_physical_pars_fragment>'};material.onBeforeCompile(shader);assert.match(shader.fragmentShader,/vColor\.r/);a.dispose();
});
test('in a saved VRM figure the lower teeth go as far as the jaw, our own ones farther',()=>{
 const file=from=>({meshes:[{extras:{targetNames:['jawOpen','tongueTip']}},{extras:{targetNames:['jawOpen']}}],nodes:[{name:'mesh_tongue',mesh:0},{name:'mesh_teeth',mesh:1,...(from&&{extras:{from}})}]});
 const jaw=f=>{const all={};assert.ok(visemes(f,all));return all.aa.morphTargetBinds.find(b=>b.node===1).weight};assert.ok(Math.abs(jaw(file())/jaw(file('GNM'))-BEHIND)<1e-6);
});
// The exporter wants pictures that it can write, and reads turned ones back.
const make=document.createElement;document.createElement=(...all)=>Object.assign(make(...all),{toBlob:done=>done(new Blob([new Uint8Array(8)],{type:'image/png'}))});
globalThis.HTMLCanvasElement??=class{static [Symbol.hasInstance](x){return x?.width>0}};
globalThis.FileReader??=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.()})}readAsDataURL(b){b.arrayBuffer().then(r=>{this.result='data:'+b.type+';base64,'+Buffer.from(r).toString('base64');this.onloadend?.()})}};
test('saved, moving and VRM files have the new teeth, with their colors, their movements and the notice, and the upper row in its place',async()=>{
 const read=async more=>{const f=Buffer.from(await (await exportRig({src:'c06.glb',profile:{},style:{},move:'Sing',gaze:0,keys:hello,...more})).arrayBuffer()),g=JSON.parse(f.subarray(20,20+f.readUInt32LE(12))),from=28+f.readUInt32LE(12);
  return {g,number(id,i,c){const a=g.accessors[id],v=g.bufferViews[a.bufferView];assert.equal(a.componentType,5126);return f.readFloatLE(from+(v.byteOffset||0)+(a.byteOffset||0)+i*(v.byteStride||12)+4*c)}}};
 const a=await natural('c06.glb'),here=mesh(a,'teeth').geometry.attributes;
 for(const more of [{animated:false},{animated:true},{animated:false,vrm:true}]){const {g,number}=await read(more),node=g.nodes.find(n=>n.name==='mesh_teeth'),m=g.meshes[node.mesh],part=m.primitives[0],{POSITION,NORMAL,COLOR_0}=part.attributes,own=JSON.stringify(more);
  assert.equal(node.extras.from,'GNM');assert.deepEqual(m.extras.targetNames,['jawOpen','jawForward','jawLeft'],own);assert.equal(part.targets.length,3);assert.equal(g.accessors[POSITION].count,N);assert.ok(COLOR_0>=0&&part.attributes.JOINTS_0>=0);
  const {pbrMetallicRoughness:look}=g.materials[part.material];assert.equal(look.baseColorTexture,undefined);assert.deepEqual(look.baseColorFactor??[1,1,1,1],[1,1,1,1],'the full colors '+own);assert.ok(g.nodes.some(n=>/^Teeth and gums: from GNM Head v4.*Apache License 2\.0/.test(n.extras?.teeth)));
  assert.equal(g.nodes.find(n=>n.name==='mesh_tongue').extras?.from,undefined);
  // Whoever shows the file has lamps that cast no shadow in the mouth: what lies in the dark is turned to the lips, or it shines like metal.
  let dark=0,off=0;for(let i=0;i<N;i++){if(Math.max(...[0,1,2].map(c=>number(COLOR_0,i,c)))<.1){dark++;assert.ok(number(NORMAL,i,2)>.9,own+' '+i)}for(let c=0;c<3;c++)off=Math.max(off,Math.abs(number(POSITION,i,c)-here.position.array[3*i+c]))}assert.ok(dark>50);
  if(!more.vrm)assert.ok(off<1e-6,own+' '+off);
  else{const {preset}=g.extensions.VRMC_vrm.expressions,names=n=>g.meshes[g.nodes[n].mesh].extras.targetNames,jaw=(key,n)=>preset[key].morphTargetBinds.find(b=>g.nodes[b.node].name===n&&names(b.node)[b.index]==='jawOpen')?.weight||0;
   for(const key of ['aa','oh','happy','surprised'])assert.ok(jaw(key,'mesh_head')>.03&&Math.abs(jaw(key,'mesh_teeth')-jaw(key,'mesh_head'))<1e-6,key);for(const key in preset)assert.ok(!preset[key].morphTargetBinds.some(b=>names(b.node)[b.index]==='teethPlace'),key);
   // The T-pose moves nothing inside the head.
   assert.ok(off<2e-3,'in its place '+off)}
 }a.dispose();
});
