/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The closed upper lid: skin and not a dark patch, one thin line at its edge, nothing else changed. For all eight adults and the light characters.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import './canvas.mjs';
import {paintLids,calmLids,lidAt,lidArea,closedLids,calmed} from '../src/lids.js';
import {lidLines} from '../src/brow-hairs.js';
import {codes} from '../src/catalog.js';
const {dressed,plain}=await import('./actor.mjs');const {character}=await import('../src/rig.js');
const MID=1058.4,luma=(d,p)=>.3*d[p]+.6*d[p+1]+.1*d[p+2],tones=[[228,187,160],[95,60,40],[244,214,200]];
/** The place of both eyes with lashes, shade, stripes and a light spot painted on the lid, as in the pictures of the characters. */
function eyes(W,tone){
 const a=lidArea(W),to=2048/W,d=new Uint8ClampedArray(4*a.w*a.h),at=(x,far,side=1)=>4*(Math.floor((MID+side*far)/to-a.y)*a.w+Math.floor(x/to)-a.x);
 for(let j=0,p=0;j<a.h;j++)for(let i=0;i<a.w;i++,p+=4){
  const x=(a.x+i+.5)*to,far=Math.abs((a.y+j+.5)*to-MID),[fold,edge]=lidAt(far);let k=1+.03*Math.sin(j*2.1+i);
  if(far>50&&far<100&&x>fold-3&&x<1719)k=(x>edge?.3:.62)*(1+.2*Math.sin(j*1.7));if(Math.abs(x-1711)<2&&Math.abs(far-72)<1.5)k=1.05;
  for(let c=0;c<3;c++)d[p+c]=tone[c]*k*(c&&k<.9?.9:1);d[p+3]=255;
 }
 return {a,d,to,at};
}
test('the lid gets the color of the skin above it, without stripes, and one thin dark line',()=>{
 for(const W of [2048,1024])for(const tone of tones){
  const {a,d,to,at}=eyes(W,tone),own=luma(tone,0),old=d.slice();paintLids(d,W,a);
  for(const side of [1,-1])for(let far=57;far<85;far+=1){
   const [fold,edge]=lidAt(far),name=[W,tone,side,far].join();let last=null;
   for(let x=fold+2+to;x<edge-1.2-to/2;x+=1){const p=at(x,far,side),k=luma(d,p)/own;assert.ok(k>.64&&k<.95,name+' lid '+k);assert.ok(d[p]/d[p+2]>=tone[0]/tone[2]*.99,name+' not gray')
    const q=at(x,far+to,side);assert.ok(Math.abs(luma(d,p)-luma(d,q))<own*.08,name+' stripe')}
   const row=[];for(let x=fold;x<edge+4;x+=to/2)row.push(luma(d,at(x,far,side))/own);const low=Math.min(...row);assert.ok(low<.6,name+' line '+low);
   // On the outside of the lid no more than its last point and a half is dark.
   assert.ok(row.filter((k,i)=>k<.6&&fold+i*to/2<edge).length*to/2<=1.5+to/2,name+' wide line');
  }
  // Nothing beside the lids: brow side, nose, temple, lower lid.
  for(let j=0,p=0;j<a.h;j++)for(let i=0;i<a.w;i++,p+=4){const x=(a.x+i+.5)*to,far=Math.abs((a.y+j+.5)*to-MID);if(far<46||far>108||x<lidAt(far)[0]-9||x>1721)for(let c=0;c<4;c++)assert.equal(d[p+c],old[p+c],[x,far]+'')}
 }
});
test('the end of the painted lashes outside the eye goes into the skin around it, and skin without one stays as it is',()=>{
 for(const W of [2048,1024])for(const tone of tones){
  const {a,d,to,at}=eyes(W,tone),own=luma(tone,0),spot=(x,far)=>Math.max(0,1-Math.hypot((far-108)/9,(x-1716)/6));
  for(let j=0,p=0;j<a.h;j++)for(let i=0;i<a.w;i++,p+=4){const k=spot((a.x+i+.5)*to,Math.abs((a.y+j+.5)*to-MID));if(k)for(let c=0;c<3;c++)d[p+c]*=1-Math.min(.45,k)*(c?1.1:.8)}
  assert.ok(luma(d,at(1716,108))/own<.65);paintLids(d,W,a);
  for(const side of [1,-1])for(let far=102;far<126;far+=2)for(let x=1708;x<1722;x+=2)assert.ok(luma(d,at(x,far,side))/own>.85,[W,tone,side,far,x,luma(d,at(x,far,side))/own]+'');
 }
});
test('the light spot of the eye that was painted on the lid is gone, in color and relief',()=>{
 const {a,d,at}=eyes(2048,tones[0]);paintLids(d,2048,a);const p=at(1711,72),q=at(1711,69);assert.ok(Math.abs(luma(d,p)-luma(d,q))<4);
 const n=new Uint8ClampedArray(4*a.w*a.h).fill(255);for(let i=0;i<n.length;i+=4){n[i]=90;n[i+1]=170;n[i+2]=220}
 calmLids(n,2048,a);for(const far of [60,70,80]){const [fold,edge]=lidAt(far);for(let x=fold;x<edge+3;x++){const k=at(x,far);assert.deepEqual([...n.slice(k,k+3)],[128,128,255])}}
 assert.equal(n[at(1685,70)],90);assert.equal(n[at(1727,70)],90);
});
test('fold and edge lie where the heads have them: all adults, full and light',async()=>{
 for(const id of codes)for(const end of ['','-lite']){
  const a=await character(id+end+'.glb'),head=a.model.getObjectByName('mesh_head'),g=head.geometry,D=head.morphTargetDictionary,P=g.attributes.position.array,I=g.index.array,uv=g.attributes.uv,S=g.morphAttributes.position,bones=head.skeleton,late=end?1.4:0;
  const eye=['LeftEye','RightEye'].map(n=>bones.boneInverses[bones.bones.findIndex(b=>b.name===n)].clone().invert().elements.slice(12,15)),size=Math.hypot(...eye[0].map((v,k)=>v-eye[1][k]))/.0592;let sum=0,n=0;
  for(const s of [0,1])for(const [t,b,c] of lidLines({position:P,index:I,blink:[S[D.eyeBlinkLeft].array,S[D.eyeBlinkRight].array]},{c:eye[s],r:.0137*size,side:s?-1:1}).up){
   const [x,y]=['getX','getY'].map(k=>2048*[1-b-c,b,c].reduce((q,f,j)=>q+f*uv[k](I[3*t+j]),0)),far=Math.abs(y-MID);if(far<56||far>86)continue;
   const off=Math.abs(x-lidAt(far)[1]-late*(far<70));sum+=off;n++;assert.ok(off<(end?3.2:1.7),id+end+' '+[x,far,off]);
  }
  assert.ok(n>40&&sum/n<(end?1.5:.5),id+end+' '+sum/n);a.dispose();
 }
});
test('it is painted once, below the colors: for every grown-up, also in the other bodies, not for children, the plain head of Face Fit or without natural movement',async()=>{
 const usual=globalThis.document,puts=[],bitmap=globalThis.createImageBitmap;
 // Pictures of the usual size, which count what is painted on them where the lids are.
 const canvas=()=>{const c={width:0,height:0};c.getContext=()=>new Proxy({},{get:(_,name)=>name==='getImageData'?(x,y,w,h)=>({width:w,height:h,data:new Uint8ClampedArray(4*w*h).fill(150)}):name==='putImageData'?(d,x,y)=>{const a=lidArea(c.width);if(d.width===a.w&&x===a.x&&y===a.y)puts.push(c.width)}:name==='canvas'?Object.assign(c,{ownerDocument:globalThis.document}):name==='createLinearGradient'?()=>({addColorStop(){}}):name==='createImageData'?(w,h)=>({width:w,height:h,data:new Uint8ClampedArray(4*w*h)}):()=>{},set:()=>true});return c};
 globalThis.document={createElement:canvas};globalThis.createImageBitmap=async()=>({width:1024,height:1024,close(){}});
 try{
  const image=()=>({width:2048,height:2048,closed:0,close(){this.closed++}}),map={image:image(),flipY:false},normalMap={image:image(),flipY:false},[first,second]=[map.image,normalMap.image],head={material:{map,normalMap}},actor={model:{getObjectByName:n=>n==='mesh_head'?head:null}};
  closedLids(actor);assert.deepEqual(puts,[2048,2048]);assert.notEqual(map.image,first);assert.equal(first.closed,1);assert.equal(second.closed,1);assert.ok(calmed.has(normalMap)&&!calmed.has(map));
  // A canvas is painted where it is.
  const own=map.image;closedLids(actor);assert.equal(map.image,own);
  const count=async(make,want,name)=>{puts.length=0;const a=await make();assert.equal(puts.length,want,name);a.dispose()};
  for(const src of ['c06.glb','m02-lite.glb'])await count(()=>dressed(src,{skin:'#bb8457'}),2,src);
  await count(()=>dressed('m01.glb',{bodyMode:'white-clay'}),2,'clay');await count(()=>dressed('c06.glb',{raw:true}),0,'raw');await count(()=>plain('c06.glb',{}),0,'switch off');await count(()=>dressed('c06.glb',{},{on:false}),0,'off in a file');
  const {child}=await import('../src/story/people.js'),{children}=await import('../src/story/list.js');await count(()=>child(children[0][0]),0,'child');
 }finally{globalThis.document=usual;globalThis.createImageBitmap=bitmap}
});
test('fine skin does not mix a relief with calm lids and one without',()=>{
 const text=readFileSync(new URL('../src/fine-skin.js',import.meta.url),'utf8');assert.match(text,/share\(\[family,'relief',[^\]]*calmed\.has\(old\)\]/);assert.match(text,/kit\.id,base,calmed\.has\(old\),mark\(data\)/);
});
