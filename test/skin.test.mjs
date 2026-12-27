/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fine skin and nails: the sums, who gets them, what is saved, and what stays as it was.
import './canvas.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {dressed,page} from './actor.mjs';
import {readLayout,sharp,page as leaf,moved,MAP,FACE} from '../src/skin-layout.js';
import {openSkin,lipPart,faceDetail,strengths,calm,relief,fineFace,headPage,outlines,flatten,DETAIL} from '../src/skin-map.js';
import {handsOf,nailMarks,paintNails} from '../src/nails.js';
import {usual,complexion,readComplexion,forget} from '../src/fine-skin.js';
import {forgetAll} from '../src/leave.js';
import {withSkin} from '../src/skin-panel.js';
import {skinLight,ready} from '../src/skin-light.js';
import {setDetail,setPart,plan} from '../src/detail.js';
import {workBy,jobs} from '../src/skin-work.js';
import {readStyle,project} from '../src/project.js';
import {children,child} from '../src/story/people.js';
import {codes} from '../src/catalog.js';
import {skinLayout} from '../tools/skin/layout.mjs';

const layout=readLayout(gunzipSync(readFileSync('web/skin.layout')));
const base=[228,187,160],amounts={...usual};
// Skin with spots: one color, a slow change over the picture, and a grain.
const skin=w=>{const d=new Uint8ClampedArray(4*w*w);for(let y=0,i=0;y<w;y++)for(let x=0;x<w;x++,i+=4){const s=14*Math.sin(x*170/w)*Math.cos(y*150/w)+(Math.imul(x*7919+y,2654435761)>>>29)-3;d[i]=base[0]+s;d[i+1]=base[1]+s*.8;d[i+2]=base[2]+s*.6;d[i+3]=255}return d};
const spread=(d,w,where)=>{let n=0,a=0,b=0;for(let y=0;y<w;y++)for(let x=0;x<w;x++){if(!where((x+.5)*MAP/w,(y+.5)*MAP/w))continue;const v=d[4*(y*w+x)+1];n++;a+=v;b+=v*v}return Math.sqrt(b/n-(a/n)**2)};

test('the file with the outline of the skin is what the tool makes',async()=>{
 const made=await skinLayout();assert.deepEqual([...made.index],[...layout.index]);assert.deepEqual([...made.owner],[...layout.owner]);
 assert.ok(layout.uv.length===2*layout.owner.length&&layout.index.length%3===0);assert.ok(readFileSync('web/skin.layout').length<130000);
});
test('which places are open skin',()=>{
 for(const [x,y,name] of [[1788,985,'cheek'],[1650,1058,'forehead'],[500,300,'back'],[1150,1800,'hand'],[1557,1788,'middle finger'],[1535,1850,'ring finger']])assert.ok(openSkin(x,y)>.9,name);
 for(const [x,y,name] of [[1714,1134,'eye'],[1864,1058,'mouth'],[1400,1058,'hair'],[200,800,'inside of the mouth']])assert.ok(openSkin(x,y)<.1,name);
 assert.ok(lipPart(1862,1061)>.9);assert.equal(lipPart(500,300),0);
 // The detail fades out before the border of its picture.
 for(let x=FACE.x;x<FACE.x+FACE.w;x+=4)for(const y of [FACE.y,FACE.y+FACE.h])assert.equal(faceDetail(x,y),0);for(let y=FACE.y;y<FACE.y+FACE.h;y+=4)for(const x of [FACE.x,FACE.x+FACE.w])assert.ok(faceDetail(x,y)<.02);
});
test('calm skin is more even, keeps eyes and hair, and grows with the sliders',()=>{
 const w=512,from=skin(w),open=(x,y)=>x>1650&&x<1850&&y>850&&y<960,run=(more,person={})=>calm(from.slice(),w,w,layout,{...amounts,...more},{base,...person}),was=spread(from,w,open);
 const made=[0,30,60,100].map(v=>spread(run({smooth:v,tone:v}),w,open));for(let i=1;i<4;i++)assert.ok(made[i]<made[i-1]+.05,made.join());
 assert.ok(made[2]<was*.6,was+' '+made);assert.ok(spread(run({},{male:true}),w,open)>made[2],'men keep more of their own skin');
 const now=run({});for(const [x,y] of [[1714,1134],[1864,1058],[200,800]]){const i=4*(Math.floor(y*w/MAP)*w+Math.floor(x*w/MAP));assert.deepEqual([...now.slice(i,i+4)],[...from.slice(i,i+4)])}
 assert.ok(now.every((v,i)=>i%4!==3||v===255));assert.deepEqual(run({}),now,'the same again');
});
test('both sides of a cut in the picture come to one color',()=>{
 // Every piece of the picture gets a color of its own, as on a badly painted skin.
 const w=1024,d=skin(w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const i=4*(y*w+x),s=y<430?14:x<500?-14:0;for(let c=0;c<3;c++)d[i+c]+=s}
 const {uv,owner}=layout,first=new Map(),pairs=[];
 for(let i=0;i<owner.length;i++){const x=uv[2*i]*MAP,y=uv[2*i+1]*MAP;if(openSkin(x,y)<1||x<330&&y>725&&y<950)continue;const o=first.get(owner[i]);if(o===undefined)first.set(owner[i],i);else if(Math.hypot(uv[2*i]-uv[2*o],uv[2*i+1]-uv[2*o+1])>.01)pairs.push([o,i])}
 const at=(a,i)=>{const x=Math.min(w-1,Math.floor(uv[2*i]*w)),y=Math.min(w-1,Math.floor(uv[2*i+1]*w));return a[4*(y*w+x)+1]},gap=a=>{const l=pairs.map(([i,j])=>Math.abs(at(a,i)-at(a,j))).sort((x,y)=>x-y);return l[Math.floor(l.length*.9)]};
 const before=gap(d),after=gap(calm(d.slice(),w,w,layout,amounts,{base}));assert.ok(pairs.length>150&&before>10&&after<before*.35,pairs.length+' places: '+before+', '+after);
});
test('the relief gets a net of fine lines and no ridges at the outlines',()=>{
 const w=512,flat=new Uint8ClampedArray(4*w*w).map((_,i)=>i%4>1?255:128),edges=outlines(layout);assert.ok(edges.length>200);
 const made=relief(flat,w,w,amounts,layout);assert.ok(made.some((v,i)=>i%4<2&&Math.abs(v-128)>2)&&made.every((v,i)=>i%4!==2||v>230));
 const rough=flat.map((v,i)=>i%4<2?190:v);flatten(rough,w,w,edges);
 for(const [u,v] of edges){const i=4*(Math.min(w-1,Math.floor(v*w))*w+Math.min(w-1,Math.floor(u*w)));assert.ok(Math.abs(rough[i]-128)<40,'outline '+rough[i])}
});
test('the detail of the face: its size, nothing at the border, nothing too strong',()=>{
 for(const [small,w,h] of [[false,1456,2128],[true,832,1216]]){
  const {data,width,height}=fineFace(sharp(small));assert.deepEqual([width,height],[w,h]);assert.ok(w*h*4*4/3<=(small?6e6:18e6));
  for(let x=0;x<w;x++)for(const y of [0,h-1])for(let c=0;c<4;c++)assert.equal(data[4*(y*w+x)+c],128);
  let most=0;for(const v of data)most=Math.max(most,Math.abs(v-128));assert.ok(most>40&&most<127,'room left: '+most);
 }
 assert.ok(DETAIL.slope*127<.6);
});
test('ten nails on every grown-up, each about as large as a nail',async()=>{
 const S=1024,count=m=>[...m.values()].filter(x=>x[0]>.5).length;
 for(const id of ['f01','c06','m01','m03','s06-lite']){
  const a=await dressed(id+'.glb',{}),hands=()=>structuredClone(handsOf(a.model.getObjectByName('mesh_body'))),one=hands(),all=count(nailMarks(one,S,S)),names=[...new Set(one.finger)];assert.equal(names.length,10,id);
  for(const name of names){const n=count(nailMarks({...one,finger:one.finger.map(f=>f===name?f:'')},S,S));assert.ok(n>18&&n<90,id+' '+name+' '+n)}
  // Another form of the body moves the hands, not the nails. Without hands, as under gloves, there are none.
  a.fit({weight:140,height:80});assert.ok(Math.abs(count(nailMarks(hands(),S,S))-all)<14,id);assert.equal(nailMarks({...one,finger:one.finger.map(()=>'')},S,S).size,0);a.dispose();
 }
});
test('paint stays on the nails and suits the tone',()=>{
 for(const tone of [[236,196,172],[120,78,58]]){
  const data=new Uint8ClampedArray(36).map((_,i)=>[...tone,255][i%4]),was=data.slice();paintNails(data,new Map([[4,[1,0,0]],[5,[1,0,1]]]));
  for(const i of [0,1,2,3,6,7,8])assert.deepEqual([...data.slice(4*i,4*i+4)],[...was.slice(4*i,4*i+4)]);
  for(let k=0;k<3;k++)assert.ok(Math.abs(data[16+k]-tone[k])<14);assert.ok(data[16]/data[17]>tone[0]/tone[1],'pinker');assert.ok(data[22]>data[18],'the free edge is paler');assert.equal(data[19],255);
 }
 const none=new Uint8ClampedArray(4);paintNails(none,new Map());assert.equal(none[0],0);
});
test('the head of a saved file keeps its picture, only in another place',()=>{
 for(const small of [false,true]){
  const where=leaf(small),w=512,color=skin(w),normal=new Uint8ClampedArray(4*w*w).map((_,i)=>i%4>1?255:128),out=headPage({color,w,h:w,normal,nw:w,nh:w,fine:fineFace(1)},where,{smooth:0,tone:0,glow:0});
  assert.ok(where.width*where.height<=4.7e6);
  for(const [x,y] of [[1788,985],[1650,1058],[1500,900],[700,200],[100,900],[1700,1900]]){
   const [u,v]=moved(where,x/MAP,y/MAP),i=4*(Math.round(v*where.height-.5)*where.width+Math.round(u*where.width-.5)),j=4*(Math.floor(y*w/MAP)*w+Math.floor(x*w/MAP));assert.ok(u>=0&&u<=1&&v>=0&&v<=1);
   for(let c=0;c<3;c++)assert.ok(Math.abs(out.color[i+c]-color[j+c])<9,[x,y,c,out.color[i+c],color[j+c]].join());
  }
 }
});
test('every point of all sixteen heads has a place in that picture',async()=>{
 for(const id of codes)for(const more of ['','-lite']){
  const a=await dressed(id+more+'.glb',{}),{uv}=a.model.getObjectByName('mesh_head').geometry.attributes,where=leaf(!!more),{pieces,width,height}=where;a.dispose();
  for(let i=0;i<uv.count;i++){const [u,v]=moved(where,uv.getX(i),uv.getY(i));assert.ok(u>0&&u<1&&v>0&&v<1&&pieces.some(([,,w,h,x,y,k])=>u*width>=x&&u*width<=x+w*k&&v*height>=y&&v*height<=y+h*k),id+more+' '+i)}
 }
 assert.throws(()=>moved(leaf(false),.2,.2));
});
test('the sliders: usual values are not stored, and old projects open as before',()=>{
 assert.deepEqual(complexion({}),usual);assert.deepEqual(complexion(undefined),usual);assert.deepEqual(complexion({complexion:{glow:0}}),{...usual,glow:0});
 assert.deepEqual(readComplexion({smooth:60,tone:20.4}),{tone:20});for(const bad of [null,[],1,'a',{x:1},{glow:101},{glow:-1},{glow:'5'},{glow:NaN}])assert.throws(()=>readComplexion(bad));
 const old={skin:'#d39a6c',outfit:'tank'};assert.deepEqual(readStyle(old,'c06'),old);assert.deepEqual(readStyle({...old,complexion:{...usual}},'c06'),old);
 assert.deepEqual(readStyle({complexion:{smooth:0,tone:0,glow:0}},'m02'),{complexion:{smooth:0,tone:0,glow:0}});
 assert.deepEqual(withSkin(old,usual),old);assert.deepEqual(withSkin({...old,complexion:{glow:5}},{...usual,smooth:10}),{...old,complexion:{smooth:10}});
});
test('the light of the skin says so when the drawing library has changed',()=>{assert.equal(ready,true);const l=skinLight();assert.equal(l.on(null),false)});

// The same in a character. The pictures of these tests are small, so that a run stays short.
const parts=a=>['head','body'].map(n=>a.materialOf(a.model.getObjectByName('mesh_'+n)));
const log=[];const direct=(job,data)=>{log.push([job,data.w]);return structuredClone(jobs[job](structuredClone(data)))};workBy(direct);
test('light: nobody has it, and nothing is loaded or worked out',async()=>{
 setDetail('light');log.length=0;const a=await dressed('c06.glb',{});await a.natural.complete();assert.equal(a.natural.has('skin'),false);assert.equal(log.length,0);assert.ok(!parts(a).some(m=>m.customProgramCacheKey().includes('/skin')));a.dispose();
});
test('children, White Clay and Android never get it',async()=>{
 setDetail('fine');log.length=0;
 try{
  for(const {id} of children){const a=await child(id);await a.complete?.();a.model.traverse(o=>{if(o.isMesh)assert.ok(![].concat(o.material).some(m=>m.customProgramCacheKey().includes('/skin')),id)});assert.ok(!a.natural);a.dispose()}
  for(const bodyMode of ['white-clay','android']){const a=await dressed('c06-lite.glb',{bodyMode});await a.natural.complete();assert.equal(a.natural.has('skin'),false);a.dispose()}
  const raw=await dressed('c06-lite.glb',{raw:true});assert.ok(!raw.natural);raw.dispose();assert.equal(log.length,0);
 }finally{setDetail('light')}
});
test('comes when it is ready, changes with the sliders, is shared, and leaves nothing behind',async()=>{
 const old=[globalThis.ImageData,console.error];globalThis.ImageData??=class{constructor(data,width,height){Object.assign(this,{data,width,height})}};console.error=()=>{};
 setDetail('fine');log.length=0;const names=()=>log.splice(0).map(([n])=>n).sort().join(),zero={smooth:0,tone:0,glow:0};
 try{
  await dressed('m01-lite.glb',{}).then(a=>a.dispose());const images=page.images;
  const a=await dressed('c06-lite.glb',{}),[head,body]=parts(a),plain=body.normalMap,first=a.skinPicture.image;assert.ok(a.natural.has('skin')&&head.customProgramCacheKey().includes('/skin')&&plain);assert.equal(log.length,0,'the person comes first');
  assert.equal(await a.natural.complete(),true);assert.equal(names(),'fineFace,relief,skin');assert.equal(body.normalMap.name,'Skin relief');assert.equal(head.normalMap,body.normalMap);assert.notEqual(a.skinPicture.image,first);
  assert.equal(await a.natural.complete(),false,'nothing new');
  // A color is painted over the calm skin, and the glow needs no sums.
  a.applyStyle({skin:'#4a3126'});assert.equal(await a.natural.complete(),false);a.applyStyle({skin:'#4a3126',complexion:{glow:90}});assert.equal(await a.natural.complete(),true);assert.equal(names(),'');
  // Somebody else in the same family shares the relief and the detail.
  const b=await dressed('f01-lite.glb',{});await b.natural.complete();assert.equal(names(),'skin');assert.equal(parts(b)[1].normalMap,body.normalMap);b.dispose();
  // All at 0: the skin as it came. The nails have a switch of their own.
  a.applyStyle({complexion:zero});assert.equal(await a.natural.complete(),true);assert.equal(names(),'skin');assert.equal(body.normalMap,plain);
  setPart('nails',false);assert.equal(await a.natural.complete(),true);assert.equal(a.skinPicture.image,first);assert.equal(names(),'skin');setPart('nails',true);
  // Without the worker everything stays, and the next try works.
  workBy(()=>Promise.reject(Error('no worker')));a.applyStyle({});assert.equal(await a.natural.complete(),false);assert.equal(a.skinFault,true);assert.equal(a.skinPicture.image,first);assert.equal(body.normalMap,plain);
  workBy(direct);assert.equal(await a.natural.complete(),true);assert.equal(a.skinFault,false);assert.equal(body.normalMap.name,'Skin relief');
  // Who leaves in the middle takes everything along.
  a.applyStyle({complexion:{smooth:90}});const late=a.natural.complete();a.dispose();await late;await new Promise(f=>setTimeout(f,20));forget();assert.equal(page.images,images,'pictures that stay');
 }finally{setDetail('light');setPart('nails',true);workBy(direct);console.error=old[1];if(!old[0])delete globalThis.ImageData}
});
test('new clothes for the same person: the skin is copied, not worked out again',async()=>{
 const {error}=console,had=globalThis.ImageData;globalThis.ImageData??=class{constructor(data,width,height){Object.assign(this,{data,width,height})}};console.error=()=>{};setDetail('fine');
 try{
  const images=page.images,look={skin:'#4a3126'},a=await dressed('c06-lite.glb',look);await a.natural.complete();log.length=0;
  const b=await dressed('c06-lite.glb',{...look,outfit:'knight'});assert.equal(await b.natural.complete(),true);assert.equal(log.length,0,'worked out again: '+log);
  assert.equal(parts(b)[1].normalMap,parts(a)[1].normalMap);for(const k of ['image','shown'])assert.ok(b.skinPicture[k]&&b.skinPicture[k]!==a.skinPicture[k],k);
  // Another color or another person is not the same skin.
  const c=await dressed('c06-lite.glb',{skin:'#f6ddd2'}),d=await dressed('f01-lite.glb',look);for(const x of [c,d]){log.length=0;await x.natural.complete();assert.equal(log.map(([n])=>n).join(),'skin')}
  // The one before leaves, and the copy stays whole.
  a.dispose();await new Promise(f=>setTimeout(f,20));assert.equal(parts(b)[1].normalMap.name,'Skin relief');assert.equal(await b.natural.complete(),false);
  for(const x of [b,c,d])x.dispose();await new Promise(f=>setTimeout(f,20));
  // Who comes back finds the last two there, the light skin and the other person.
  const e=await dressed('f01-lite.glb',look);log.length=0;await e.natural.complete();assert.ok(!log.some(([n])=>n==='skin'));for(const k of ['image','shown'])assert.ok(e.skinPicture[k].width,'a picture that is closed: '+k);
  // Somebody who switches to Light leaves nothing here.
  setDetail('light');e.dispose();await new Promise(f=>setTimeout(f,20));
  const kept=page.images;setDetail('fine');const f=await dressed('c06-lite.glb',look);await f.natural.complete();f.dispose();await new Promise(f=>setTimeout(f,20));assert.ok(page.images>=kept);assert.ok(page.images>images);forgetAll();assert.equal(page.images,images,'pictures that stay');
 }finally{setDetail('light');console.error=error;if(!had)delete globalThis.ImageData}
});
