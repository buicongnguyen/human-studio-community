/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The natural face of grown-ups: the file with the movements, the smile, the calm face, teeth behind the lips.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {middle,still,posed,through} from './mouth-line.mjs';
const {dressed,plain}=await import('./actor.mjs');
const {codes,assets}=await import('../src/catalog.js');
const {readFace}=await import('../src/gnm.js');
const {alive,grown,sealed,trim,ROOM}=await import('../src/live-face.js');
const {narrow,climb,lying}=await import('../src/live-mouth.js');
const {STICK,TONGUE}=await import('../src/live-speech.js');
const {FEELINGS}=await import('../src/feelings.js');
const {living,shapes,shapeAt,line}=await import('../src/mouth.js');
const packed=readFileSync(new URL('../web/gnm.face',import.meta.url)),data=readFace(new Uint8Array(gunzipSync(packed)));
const N=4420,moves=data.names.filter(n=>!/^(lipsClosed|aroundBlink|lowerLid)/.test(n)),top=a=>{let best=0;for(let i=0;i<a.length;i+=3)best=Math.max(best,Math.hypot(a[i],a[i+1],a[i+2]));return best};
const natural=async(src,style={})=>{const a=await dressed(src,style);assert.equal(await a.natural.complete(['face']),true);a.head=a.model.getObjectByName('mesh_head');a.w=n=>a.head.morphTargetInfluences[a.head.morphTargetDictionary[n]];return a};

test('the file is small, exact enough, names its source and has every movement whole',()=>{
 assert.ok(assets.includes('gnm.face')&&packed.length<102400,packed.length+' bytes');
 const {about,step}=JSON.parse(gunzipSync(packed).toString('utf8').split('\n')[0]);assert.match(about,/GNM Head v4.*Copyright 2026 Google LLC.*Apache License 2\.0.*changed/);
 // Half a step in each direction is the largest error.
 assert.ok(step*Math.sqrt(3)/2<2e-5);
 for(const n of data.names){const a=data.shape(n);assert.equal(a.length,3*N);assert.ok(a.every(Number.isFinite)&&top(a)>.0004&&top(a)<.035,n+' '+top(a))}
 for(const n of ['mouthSmile','eyeSquint','browDown','mouthFrown','mouthStretch']){const l=top(data.shape(n+'Left')),r=top(data.shape(n+'Right'));assert.ok(Math.abs(l-r)<.12*l,n)}
 assert.ok(Math.abs(top(data.shape('jawOpen',N,1.1))/top(data.shape('jawOpen'))-1.1)<1e-3);
 assert.throws(()=>readFace(new Uint8Array(20)));
});
test('a calm face stays calm, a smile reaches the eyes, a blink wins over it',()=>{
 for(const v of Object.values(alive({})))assert.equal(v,0);
 const smile={mouthSmileLeft:.9,mouthSmileRight:.9},extra={},a=alive(smile,{},extra);assert.ok(a.eyeSquintLeft>.3&&a.eyeSquintRight>.3&&a.mouthOpenLips>.4&&extra.mouthDimpleLeft>.2);
 const wink=alive({...smile,eyeBlinkLeft:1});assert.equal(wink.eyeSquintLeft,0);assert.ok(wink.eyeSquintRight>.3);const none={};alive({},{},none);for(const v of Object.values(none))assert.equal(v,0);
});
// What a list of weights does to the head, without its own blink and wide eyes.
const shown=w=>{const out={},extra={},sum=new Float32Array(3*N);alive(w,out,extra);const all={...w,...out,...extra};for(const n in all)if(all[n]&&moves.includes(n)){const a=data.shape(n);for(let i=0;i<sum.length;i++)sum[i]+=all[n]*a[i]}return sum};
test('a full smile is the happy face of GNM, at every point of the face; a small one is a small part of it',()=>{
 const {at,way}=JSON.parse(readFileSync(new URL('./data/happy.json',import.meta.url))),bytes=t=>Uint8Array.from(Buffer.from(t,'base64')).buffer,i=new Uint16Array(bytes(at)),d=new Int16Array(bytes(way));
 const like=smile=>{const a=shown(living({smile}));let ab=0,aa=0,bb=0,off=0;i.forEach((p,k)=>{for(let c=0;c<3;c++){const u=a[3*p+c],v=2e-6*d[3*k+c];off=Math.max(off,Math.abs(u-v));ab+=u*v;aa+=u*u;bb+=v*v}});return [ab/Math.sqrt(aa*bb),Math.sqrt(aa/bb),off]};
 const [form,size,off]=like(1);assert.ok(form>.99,'alike '+form);assert.ok(size>.95&&size<1.05,'size '+size);assert.ok(off<6e-4,'off by '+off);
 const [half,big]=like(.5);assert.ok(half>.97&&big>.5&&big<.75,half+' '+big);const [calm,small]=like(.3);assert.ok(calm>.85&&small>.25&&small<.6,calm+' '+small);
});
test('lips that must meet do so in a broad smile too, and a small smile is closed; it parts them step by step, and the chin goes along',()=>{
 const extra={};assert.equal(alive({mouthSmileLeft:.9,mouthSmileRight:.9,...shapes.P},{},extra).mouthOpenLips,0);assert.equal(extra.mouthSeal,1);
 const a=alive(living({smile:.29}),{},extra);assert.equal(a.mouthOpenLips,0);assert.equal(extra.mouthSeal,1);assert.ok(a.jawOpen>.01&&a.mouthSmileLeft>.4);
 let last=0;for(let s=.05;s<=1.001;s+=.05){const o=alive(living({smile:s}));assert.ok(o.mouthSmileLeft>last&&o.mouthSmileLeft-last<.14);last=o.mouthSmileLeft}assert.ok(last>.999);assert.ok(alive(living({smile:.6})).mouthOpenLips>.75);
 assert.ok(grown(0)===0&&Math.abs(grown(.78)-1)<1e-9&&grown(1)>1.05);alive(living({smile:.29,mouth:shapes.A}),{},extra);assert.equal(extra.mouthSeal,0);
 const round=alive({mouthSmileLeft:.75,mouthSmileRight:.75,mouthPucker:.95});assert.ok(round.mouthSmileLeft<.6&&round.mouthOpenLips<.05,'round lips and a broad smile leave room for each other');
});
test('all adults get it: the calm face only closes the lips and turns the eyes ahead, hairs go along, other lists stay the same ones',async()=>{
 for(const code of codes){
  const b=await plain(code+'.glb',{});b.fit({});const rest=b.model.getObjectByName('mesh_head').geometry.attributes.position.array.slice(),a=await natural(code+'.glb'),{head}=a,g=head.geometry,s=head.morphTargetDictionary,{bones,boneInverses}=head.skeleton;
  const eyes=['LeftEye','RightEye'].map(n=>{const e=boneInverses[bones.findIndex(b=>b.name===n)].clone().invert().elements;return [e[12],e[13],e[14]]}),place=g.attributes.position.array;let lips=0;
  for(let i=0;i<3*N;i+=3){const off=Math.hypot(place[i]-rest[i],place[i+1]-rest[i+1],place[i+2]-rest[i+2]);if(off<1e-7)continue;const eye=Math.min(...eyes.map(e=>Math.hypot(...e.map((v,c)=>v-rest[i+c]))));if(eye<.03)assert.ok(off<.004,code+' lid '+off);else{assert.ok(off<.0011,code+' calm face '+off);if(off>3.5e-4&&eye>.05)lips++;if(off>6e-4)assert.ok(Math.abs(rest[i])<.035&&eye>.05,code+' not the lips')}}
  assert.ok(lips>20,code+' lips '+lips);assert.ok(middle(head).gap<middle({geometry:{attributes:{position:{array:rest}},morphAttributes:{position:[]}},morphTargetInfluences:[]}).gap-.6,code+' closed');
  assert.equal(g.morphAttributes.normal.length,g.morphAttributes.position.length);assert.equal(head.morphTargetInfluences.length,g.morphAttributes.position.length);
  for(const n of [...moves,STICK])assert.ok(s[n]!=null,code+' '+n);const part=re=>a.model.children.find(o=>re.test(o.name));assert.ok(part(/^mesh_lashes-/).morphTargetDictionary.eyeLookDownLeft!=null);for(const n of TONGUE)assert.ok(part(/^mesh_tongue$/).morphTargetDictionary[n]!=null);
  let up=0;const smile=g.morphAttributes.position[s.mouthSmileLeft].array;for(let i=1;i<3*N;i+=3)up=Math.max(up,smile[i]);assert.ok(up>.005&&up<.025,code+' '+up);
  const brows=part(/^mesh_brows-/),down=brows.geometry.morphAttributes.position[brows.morphTargetDictionary.browDownLeft].array;let low=0;for(let i=1;i<down.length;i+=3)low=Math.min(low,down[i]);assert.ok(low<-.003,code+' brows '+low);
  const pose=still(a);pose(living({smile:1}));pose({});assert.ok(a.model.children.every(o=>!o.morphTargetInfluences||o.morphTargetInfluences.every(v=>v===0)),code+': calm again');
  a.dispose();b.dispose();
 }
});
test('lashes stay on the edge of the lid: in a blink and a wink they hang down, eyes that look down take them along, nothing is stretched',async()=>{
 for(const id of codes.flatMap(c=>[c,c+'-lite'])){
  const b=await plain(id+'.glb',{}),a=await natural(id+'.glb'),hair=o=>o.model.children.find(p=>/^mesh_lashes-/.test(p.name)),pose=still(a),old=still(b),at=face=>{pose(living({}),face);return posed(hair(a))};
  old(living({}));const rest=posed(hair(b));old(living({blink:1}));const shut=posed(hair(b)),upper=[];for(let i=0;i<rest.length;i+=3)if(rest[i]>0&&rest[i+1]-shut[i+1]>.0025)upper.push(i);
  // The tip is what moves most in the published blink, the root what lies farthest back at the same place of the lid.
  const tips=upper.filter(i=>rest[i+1]-shut[i+1]>.0135),pairs=tips.map(i=>[i,upper.filter(j=>Math.abs(rest[j]-rest[i])<.005).sort((x,y)=>rest[x+2]-rest[y+2])[0]]);assert.ok(tips.length>2,id+' '+tips.length);
  const hang=p=>pairs.reduce((s,[i,j])=>s+p[i+1]-p[j+1],0)/pairs.length*1e3,long=p=>pairs.map(([i,j])=>Math.hypot(p[i]-p[j],p[i+1]-p[j+1],p[i+2]-p[j+2]));
  const calm=at(),up=hang(calm),down=hang(shut);assert.ok(up>1&&down<-1,id+' published '+up+' '+down);
  pose(living({blink:1}));const now=posed(hair(a));let far=0;for(const i of upper)far=Math.max(far,Math.hypot(now[i]-shut[i],now[i+1]-shut[i+1],now[i+2]-shut[i+2]));assert.ok(far<.0025,id+' blink '+1e3*far);assert.ok(Math.abs(hang(now)-down)<1,id+' hangs '+hang(now)+' '+down);
  assert.ok(Math.abs(hang(at({name:'wink',size:1,at:0}))-down)<1.5,id+' wink');
  const o=hair(a),was=long(calm);for(const [n,k] of Object.entries(o.morphTargetDictionary)){const m=o.geometry.morphAttributes.position[k].array,p=calm.map((v,c)=>v+m[c]);long(p).forEach((l,c)=>assert.ok(l>.6*was[c]&&l<1.4*was[c],id+' '+n+' '+l/was[c]));if(n==='eyeLookDownLeft')assert.ok(hang(p)<up-1.5,id+' looks down '+hang(p));if(n==='eyeLookUpLeft')assert.ok(hang(p)>up-.3,id+' looks up '+hang(p))}
  a.dispose();b.dispose();
 }
});
test('all adults: a smile neither shortens the face nor takes the lower lip away; a broad one makes the face a little longer, as in GNM',async()=>{
 for(const code of codes){
  const a=await natural(code+'.glb'),teeth=a.model.getObjectByName('mesh_teeth'),pose=still(a),see=(face,feeling)=>{pose(living(face),feeling);return middle(a.head)},calm=see({}),said=(n,v)=>code+' '+n+' '+v.toFixed(2);
  for(let smile=.05;smile<1;smile+=.05){const s=see({smile});assert.ok(s.tip-calm.tip>-.5&&s.under-calm.under>-.5,said('shorter',s.tip-calm.tip));assert.ok(s.low>.93*calm.low,said('lower lip',s.low/calm.low));assert.ok(s.tip-calm.tip<3.5);if(smile<.31){assert.ok(s.tip-calm.tip<.8,said('chin',s.tip-calm.tip));assert.ok(s.gap<calm.gap+.1,said('open',s.gap))}}
  const s=see({smile:1});assert.ok(s.tip-calm.tip>1.5&&s.tip-calm.tip<3.5,said('chin',s.tip-calm.tip));assert.ok(s.under-calm.under>0&&s.under-calm.under<2,said('under',s.under-calm.under));assert.ok(s.low>.93*calm.low,said('lower lip',s.low/calm.low));assert.ok(s.gap>5,said('no teeth',s.gap));
  const l=see({},{name:'laugh',size:1});assert.ok(l.tip>s.tip&&l.low>.93*calm.low);
  // The upper row is nearly level, so its last teeth do not stand in the corners like fangs.
  const jaw=teeth.geometry.morphAttributes.position[teeth.morphTargetDictionary.jawOpen].array;assert.ok(climb(posed(teeth),jaw)<.0028,said('fangs',1e3*climb(posed(teeth),jaw)));
  // Sliders can be moved again and again: nothing wanders.
  const parts=['mesh_head','mesh_teeth','mesh_tongue','mesh_eyes'].map(n=>a.model.getObjectByName(n).geometry.attributes),where=()=>parts.flatMap(p=>[...p.position.array,...p.normal.array]);a.fit({height:20});a.fit({});const once=where();a.fit({height:20});a.fit({});where().forEach((v,i)=>assert.ok(Math.abs(v-once[i])<1e-6,code+' '+i));a.applyStyle({});a.fit({});where().forEach((v,i)=>assert.ok(Math.abs(v-once[i])<1e-6,code+' '+i));
  a.dispose();
 }
});
test('all adults: with the slimmest chin nothing from inside the mouth comes through the skin',async()=>{
 const face={taper:100,jaw:-100,round:-100,chinWide:-100,chinOut:-100,chin:-100};
 for(const code of codes){
  const a=await natural(code+'.glb',{face});a.fit({});const part=n=>a.model.getObjectByName(n),uv=a.head.geometry.attributes.uv.array,index=a.head.geometry.index.array;
  for(const name of ['smile','laugh']){still(a)({},{name,size:1});const skin=posed(a.head);for(const n of ['mesh_teeth','mesh_tongue'])for(const yaw of [0,.9]){const out=through(skin,uv,index,posed(part(n)),yaw);assert.ok(out<-.35,code+' '+n+' '+name+' '+out)}}
  a.dispose();
 }
});
test('the light heads of phones move like the full ones',async()=>{
 const list=line('Hello, five big boys!',2);
 for(const code of codes){
  const a=await natural(code+'.glb'),b=await natural(code+'-lite.glb'),p=a.head.geometry.attributes.position.count,q=b.head.geometry.attributes.position.count;assert.deepEqual([p,q],[N,data.light]);
  // Which point of the full head it is, from the file. At rest a light head is a little rounder at the back, so the way that a point goes is compared.
  const back=new Map();for(let i=0;i<N;i++){const [k]=data.spots([i],q);if(k!=null)back.set(k,i)}assert.ok(back.size>1800);
  for(const o of [a,b]){still(o)({});o.calm=posed(o.head)}
  for(const [t,smile,feeling] of [[.3,0],[.8,.5],[1.2,1],[1.5,.2,{name:'surprise',size:1}],[.4,0,{name:'anger',size:1}]]){
   for(const o of [a,b])still(o)(living({mouth:shapeAt(list,t),smile}),feeling);const A=posed(a.head),B=posed(b.head);let worst=0,sum=0;
   for(const [k,i] of back){const d=Math.hypot(...[0,1,2].map(c=>A[3*i+c]-a.calm[3*i+c]-B[3*k+c]+b.calm[3*k+c]));worst=Math.max(worst,d);sum+=d}
   assert.ok(worst<.0012&&sum/back.size<5e-5,code+' '+t+' worst '+worst+' mean '+sum/back.size);
  }
  a.dispose();b.dispose();
 }
});
test('before the file comes the mouth is the finer one of everybody, after it teeth and tongue are where the face needs them; joints may move alone',async()=>{
 const a=await dressed('c06.glb',{}),b=await natural('c06.glb'),teeth=o=>o.model.getObjectByName('mesh_teeth').geometry,face=living({smile:.8,mouth:shapes.A});still(a)(face);const early=[...teeth(a).attributes.position.array];
 await a.natural.complete(['face']);still(a)(face);still(b)(face);assert.notDeepEqual([...teeth(a).attributes.position.array],early);
 teeth(a).attributes.position.array.forEach((v,i)=>assert.ok(Math.abs(v-teeth(b).attributes.position.array[i])<1e-6,'the same as for somebody who was never drawn before'));
 const now=()=>b.model.children.filter(o=>o.morphTargetInfluences).map(o=>[...o.morphTargetInfluences]),was=now();b.natural.around(()=>{});assert.deepEqual(now(),was);b.natural.around(()=>{});assert.deepEqual(now(),was);
 a.dispose();b.dispose();
});
test('all adults, large and light: the places for all movements are there before the file comes, so the graphics card needs no new program; a file has no empty ones',async()=>{
 const parts=a=>a.model.children.filter(o=>o.morphTargetDictionary&&ROOM[o.name.match(/^mesh_([a-z]+)/)?.[1]]),count=a=>parts(a).map(o=>[o.name,o.morphTargetInfluences.length]),empty=o=>Object.keys(o.morphTargetDictionary).length<o.morphTargetInfluences.length;
 for(const code of codes)for(const [src,style] of [[code+'.glb'],[code+'-lite.glb'],...(code==='c06'||code==='m01'?[[code+'.glb',{bodyMode:'white-clay'}],[code+'.glb',{bodyMode:'android'}]]:[])]){
  const a=await dressed(src,style??{}),before=count(a);assert.ok(parts(a).length>=5);for(const [n,k] of before)assert.equal(k,ROOM[n.match(/^mesh_([a-z]+)/)[1]],src+' '+n);
  await a.natural.complete();assert.deepEqual(count(a),before,src);a.natural.trim();
  for(const o of parts(a)){const {position,normal}=o.geometry.morphAttributes,n=position.length;assert.ok(!empty(o)&&n===o.morphTargetInfluences.length&&(!normal||normal.length===n),src+' '+o.name);assert.ok(Object.values(o.morphTargetDictionary).every(i=>position[i]?.count===o.geometry.attributes.position.count))}
  a.dispose();
 }
 // Somebody whose file never came is saved as well.
 const a=await dressed('c06-lite.glb',{});assert.ok(parts(a).every(empty));trim(a);assert.ok(!parts(a).some(empty));a.dispose();
});
test('eyes that a slider moved apart do not make the movements of the face larger',async()=>{
 for(const eyeSpace of [100,-100]){
  const early=await natural('c06-lite.glb',{face:{eyeSpace}}),late=await natural('c06-lite.glb');late.applyStyle({face:{eyeSpace}});late.fit({});
  // The lids lie on the eyes, wherever those are. Everything else is the same.
  for(const n of ['mouthSmileLeft','jawOpen','mouthOpenLips','mouthFunnel']){const [p,q]=[early,late].map(a=>a.head.geometry.morphAttributes.position[a.head.morphTargetDictionary[n]].array);let far=0;p.forEach((v,i)=>far=Math.max(far,Math.abs(v-q[i])));assert.ok(far<4e-5,n+' '+eyeSpace+': '+far)}
  early.dispose();late.dispose();
 }
});
test('the lips of every head get their own way to each other, a slim face narrower lower teeth, and the tongue gets flat',()=>{
 const p=[0,.0004,0, 0,-.0004,0, .03,.0004,0, .03,-.0004,0],unit=[0,-.001,0, 0,.001,0, 0,-.001,0, 0,.001,0],one=sealed(unit,p),two=sealed(unit,p.map((v,i)=>i%3===1?2*v:v));
 assert.ok(one[4]>=.0004&&two[4]>=.0008&&two[4]>one[4]);assert.ok(Math.abs(one[1]+one[4])<1e-9);assert.deepEqual([...sealed(new Float32Array(12),p)],Array(12).fill(0));
 assert.ok(narrow({taper:1,jaw:-1,round:-1,chinWide:-1})>.4&&narrow()<.15&&narrow({jaw:1})===narrow());
 const d=lying([0,1.49,.07, 0,1.49,.13, 0,1.5,.13]);assert.ok(d[1]<-.008&&d[1]>-.014&&d[4]<-.02&&d[4]>-.026&&d[7]<d[4]-.009&&1.5+d[7]<1.49);
 for(const [name,parts] of Object.entries(FEELINGS))for(const n in parts)assert.ok(moves.includes(n)||n in living({}),name+' '+n);
});
