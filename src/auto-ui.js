/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';
import {createRenderer} from './renderer.js';
import {whenLeft,unload} from './leave.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const $=id=>document.getElementById(id);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.001,100);
const renderer=createRenderer({antialias:true,canvas:$('stage')});
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));
renderer.setClearColor(0x303646);
const orbit=new OrbitControls(cam,renderer.domElement);
scene.add(new T.HemisphereLight(0xffffff,0xcfdbff,2));
const key=new T.DirectionalLight(0xffe7d8,1.9);
key.position.set(3,6,4);scene.add(key);
const model=new T.Group();scene.add(model);
let dirty=true;
whenLeft(renderer,{free(){unload(scene)},again(){dirty=true}});
renderer.domElement.addEventListener('webglcontextrestored',()=>{dirty=true});
let helper,rig,mixer,clip;
const resize=()=>{
 dirty=true;
 const {clientWidth:w,clientHeight:h}=renderer.domElement;
 if(!w||!h)return;
 if(rig)cam.position.sub(orbit.target).multiplyScalar(Math.min(cam.aspect,1)/Math.min(w/h,1)).add(orbit.target);
 renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
};
new ResizeObserver(resize).observe(renderer.domElement);resize();
function draw(){renderer.render(scene,cam)}
orbit.addEventListener('change',()=>{dirty=true});
const timer=new T.Timer();
timer.connect(document);
renderer.setAnimationLoop(time=>{
 const dt=timer.update(time).getDelta();
 if(mixer&&$('play').checked){mixer.update(Math.max(0,Math.min(.05,dt)));dirty=true}
 if(dirty&&(!model.children.length||rig)){draw();dirty=false}
});
function clear(){
 dirty=true;
 if(helper){scene.remove(helper);helper.dispose();helper=null}
 mixer=null;rig?.dispose();rig=null;
 const resources=new Set();
 for(const mesh of model.children)if(mesh.isMesh){
  resources.add(mesh.geometry);
  for(const mat of [].concat(mesh.material)){
   resources.add(mat);
   for(const t of Object.values(mat))if(t?.isTexture)resources.add(t);
  }
 }
 for(const o of resources)o.dispose();
 model.clear();
}
function solve(points){
 return new Promise((resolve,reject)=>{
  const worker=new Worker('rig-worker.js');
  worker.onmessage=({data})=>{worker.terminate();data.error?reject(Error(data.error)):resolve(data)};
  worker.onerror=()=>{worker.terminate();reject(Error('Rig worker unavailable.'))};
  worker.postMessage(points,[points.buffer]);
 });
}
function motion(){
 const tracks=[];
 for(const side of ['Left','Right']){
  const s=side==='Left'?1:-1;
  for(const [bone,axis,angle] of [['Arm','z',.35],['ForeArm','z',.8],['UpLeg','x',-.37],['Leg','x',.54]]){
   const values=[],times=[];
   for(let i=0;i<=48;i++){
    const f=Math.sin(Math.PI*i/24),v=axis==='z'?s*f*f:Math.max(0,s*f);
    const a=new T.Euler();a[axis]=angle*v;
    times.push(i/24);values.push(...new T.Quaternion().setFromEuler(a));
   }
   tracks.push(new T.QuaternionKeyframeTrack(side+bone+'.quaternion',times,values));
  }
 }
 return new T.AnimationClip('Rig check',2,tracks);
}
async function load(file){
 if(file.size>24000000)throw Error('Choose a GLB under 24 MB.');
 const bytes=await file.arrayBuffer(),header=new DataView(bytes);
 if(bytes.byteLength<28||header.getUint32(4,true)!==2||header.getUint32(0,true)!==0x46546c67||header.getUint32(8,true)!==bytes.byteLength)throw Error('Choose a binary GLB.');
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,header.getUint32(12,true))));
 if(json.skins?.length||json.animations?.length)throw Error('Already rigged or animated. Use a static model.');
 if(json.nodes?.length>2048||json.images?.length>48||json.meshes?.length>128)throw Error("Too many parts or images for Lite.");
 if(json.extensionsUsed?.length||json.buffers?.length!==1||json.buffers[0].uri||json.images?.some(i=>i.uri)||
    json.meshes?.some(m=>m.primitives.some(p=>p.targets||(p.mode??4)!==4)))
  throw Error('Use a self-contained, uncompressed triangle GLB without extensions or shape keys.');
 const limit=matchMedia('(pointer:coarse)').matches?80000:180000;
 if(!json.accessors?.every(a=>Number.isSafeInteger(a.count)&&a.count>=0&&a.count<limit*8&&!a.sparse)||
    json.accessors.reduce((n,a)=>n+a.count,0)>limit*20)throw Error('Model too complex for Lite.');
 const manager=new T.LoadingManager();
 manager.setURLModifier(url=>{if(!url.startsWith('blob:'))throw Error('Embedded data only.');return url});
 const {scene:input}=await new GLTFLoader(manager).parseAsync(bytes,'');
 input.updateMatrixWorld(true);
 const meshes=[];let count=0;
 input.traverse(o=>{
  if(!o.isMesh)return;
  if(o.isSkinnedMesh||o.isInstancedMesh||o.matrixWorld.determinant()<=0)throw Error('Apply transforms and remove existing rigs or instances.');
  const p=o.geometry.attributes.position;
  if(!p||p.itemSize!==3||!(p.array instanceof Float32Array)||p.isInterleavedBufferAttribute||p.normalized)throw Error('Use standard float positions.');
  if(meshes.length>=128)throw Error('Use at most 128 mesh parts.');
  count+=p.count;meshes.push(o);
 });
 if(!count||count>limit)throw Error('Use 1–'+limit+' vertices.');
 const points=new Float32Array(count*3);
 let cursor=0;
 for(const m of meshes){
  const geometry=m.geometry.clone().applyMatrix4(m.matrixWorld);
  const mesh=new T.SkinnedMesh(geometry,m.material);mesh.name='Part'+model.children.length;
  model.add(mesh);points.set(geometry.attributes.position.array,cursor);cursor+=geometry.attributes.position.count*3;
  m.geometry.dispose();
 }
 const start=performance.now();
 const {indices,weights,bones,h,center}=await solve(points);
 const elapsed=Math.round(performance.now()-start);
 const joints=bones.map(b=>{const joint=new T.Bone();joint.name=b.name;joint.position.fromArray(b.p);return joint});
 for(const [i,b] of bones.entries())if(b.parent>=0){
  joints[i].position.sub(new T.Vector3().fromArray(bones[b.parent].p));joints[b.parent].add(joints[i]);
 }
 model.add(joints[0]);model.updateMatrixWorld(true);
 rig=new T.Skeleton(joints);
 cursor=0;
 for(const mesh of model.children)if(mesh.isMesh){
  const g=mesh.geometry,end=cursor+4*g.attributes.position.count;
  g.setAttribute('skinIndex',new T.BufferAttribute(indices.slice(cursor,end),4));
  g.setAttribute('skinWeight',new T.BufferAttribute(weights.slice(cursor,end),4));
  mesh.bind(rig,new T.Matrix4());mesh.frustumCulled=false;cursor=end;
 }
 helper=new T.SkeletonHelper(joints[0]);helper.material.depthTest=false;helper.renderOrder=20;
 helper.visible=$('bones').checked;scene.add(helper);
 orbit.target.fromArray(center);cam.position.copy(orbit.target);cam.position.z+=h*1.95/Math.min(cam.aspect,1);
 cam.near=h*.005;cam.far=h*100;cam.updateProjectionMatrix();orbit.update();
 clip=motion();mixer=new T.AnimationMixer(model);mixer.clipAction(clip).play();
 $('note').textContent=count.toLocaleString()+' vertices · '+bones.length+' bones · '+elapsed+' ms to rig. Check joints before export.';
}
$('bones').onchange=()=>{dirty=true;if(helper)helper.visible=$('bones').checked};
$('file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 await processFile(()=>f);
};
$('demo').onclick=()=>processFile(async()=>{
 const r=await fetch('./rig-sample.glb');
 if(!r.ok)throw Error('Sample unavailable. Try your own GLB.');
 return r.blob();
});
async function processFile(source){
 clear();$('demo').disabled=$('save').disabled=$('file').disabled=true;
 $('note').textContent='Fitting locally…';
 try{await load(await source());$('save').disabled=false}
 catch(err){clear();$('note').textContent=err.message}
 finally{$('demo').disabled=$('file').disabled=false}
};
$('save').onclick=async()=>{
 $('save').disabled=$('file').disabled=true;
 $('demo').disabled=true;
 const active=mixer,time=active.time;mixer=null;active.setTime(0);
 try{
  const data=await new GLTFExporter().parseAsync(model,{binary:true,trs:true,animations:$('include').checked?[clip]:[]});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'model/gltf-binary'}));
  a.download='human-studio-rig.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }catch{$('note').textContent='Export failed. Try a simpler file.'}
 finally{active.setTime(time);dirty=true;mixer=active;$('demo').disabled=false;$('save').disabled=$('file').disabled=false}
};
