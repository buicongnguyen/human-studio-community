/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// GLB, glTF and VRM animation. Only the joints and their movement are read: no meshes and no pictures, so a phone does
// not have to unpack them.
import {Matrix4} from 'three/src/math/Matrix4.js';
import {Quaternion} from 'three/src/math/Quaternion.js';
import {Vector3} from 'three/src/math/Vector3.js';
import {trouble} from './trouble.js';
const SIZE={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},TYPE={5120:[1,'getInt8',127],5121:[1,'getUint8',255],5122:[2,'getInt16',32767],5123:[2,'getUint16',65535],5125:[4,'getUint32',4294967295],5126:[4,'getFloat32']};
export const CLIPS=60; // Movements of one file.
/** One curve of a movement: its value at a time. Turns take the short way. */
export function curve(times,values,size,kind='LINEAR'){
 const n=times.length,cubic=kind==='CUBICSPLINE';let at=0;
 const a=new Quaternion(),b=new Quaternion();
 return (t,out)=>{
  if(at>=n||times[at]>t)at=0;while(at+1<n&&times[at+1]<=t)at++;
  const i=at,j=Math.min(n-1,i+1),d=times[j]-times[i],k=kind==='STEP'||d<=0?0:Math.min(1,Math.max(0,(t-times[i])/d));
  if(cubic){
   const k2=k*k,k3=k2*k,read=(f,part,c)=>values[(3*f+part)*size+c],v=[];
   for(let c=0;c<size;c++)v.push((2*k3-3*k2+1)*read(i,1,c)+(k3-2*k2+k)*d*read(i,2,c)+(3*k2-2*k3)*read(j,1,c)+(k3-k2)*d*read(j,0,c));
   out.fromArray(v);if(size===4)out.normalize();
  }else if(size===4)out.copy(a.fromArray(values,4*i).normalize()).slerp(b.fromArray(values,4*j).normalize(),k);
  else out.set(...[0,1,2].map(c=>values[3*i+c]*(1-k)+values[3*j+c]*k));
 };
}
function fromText(text){const raw=atob(text),out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out}
export function openGltf(bytes,{joints=6000}={}){
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);let json,bin;
 try{
  if(view.getUint32(0,true)===0x46546c67){
   for(let at=12;at+8<=bytes.length;){
    const length=view.getUint32(at,true),type=view.getUint32(at+4,true),part=bytes.subarray(at+8,at+8+length);
    if(part.length<length)throw 0;
    if(type===0x4e4f534a)json??=JSON.parse(new TextDecoder().decode(part));else if(type===0x004e4942)bin??=part;
    at+=8+length+(length%4?4-length%4:0);
   }
  }else json=JSON.parse(new TextDecoder().decode(bytes));
  if(!json)throw 0;
 }catch{throw trouble('damaged')}
 if(!json.asset)throw trouble('type');if(!Array.isArray(json.nodes))throw trouble('still');
 if(json.nodes.length>joints)throw trouble('joints');
 const buffers=(json.buffers||[]).map((b,i)=>{
  if(b.uri===undefined)return i?null:bin;
  const [,data]=/^data:[^,]*;base64,(.*)$/s.exec(b.uri)||[];if(data===undefined)throw trouble('alone');
  try{return fromText(data)}catch{throw trouble('damaged')}
 });
 const kept=new Map();let total=0;
 const read=n=>{
  const a=json.accessors?.[n],same=JSON.stringify([a?.bufferView,a?.byteOffset||0,a?.componentType,a?.type,a?.count,!!a?.normalized]);
  // Two lists of a file can be the same bytes.
  if(kept.has(same))return kept.get(same);
  const v=json.bufferViews?.[a?.bufferView];
  if(v?.extensions?.EXT_meshopt_compression||v?.extensions?.KHR_meshopt_compression)throw trouble('packed');
  const size=SIZE[a?.type],[width,get,most]=TYPE[a?.componentType]||[],data=v&&buffers[v.buffer??0];if(!size||!width||!data||a.sparse)throw trouble('damaged');
  const step=v.byteStride||size*width,from=(v.byteOffset||0)+(a.byteOffset||0),count=a.count;
  if(!(count>=0)||count*size>2e7||count&&from+(count-1)*step+size*width>data.length)throw trouble('damaged');
  // A small file can ask for the same bytes again and again.
  total+=count*size;if(total>3e7)throw trouble('memory');
  const d=new DataView(data.buffer,data.byteOffset,data.byteLength),out=new Float32Array(count*size);
  for(let i=0;i<count;i++)for(let k=0;k<size;k++){const x=d[get](from+i*step+k*width,true);if(!Number.isFinite(x))throw trouble('numbers');out[i*size+k]=most&&a.normalized?Math.max(-1,x/most):x}
  kept.set(same,out);return out;
 };
 const nodes=json.nodes.map(n=>{
  const out={name:String(n.name??''),parent:-1,p:new Vector3(),q:new Quaternion(),s:new Vector3(1,1,1)};
  if(n.matrix)new Matrix4().fromArray(n.matrix).decompose(out.p,out.q,out.s);
  else{if(n.translation)out.p.fromArray(n.translation);if(n.rotation)out.q.fromArray(n.rotation).normalize();if(n.scale)out.s.fromArray(n.scale)}
  return out;
 });
 json.nodes.forEach((n,i)=>{for(const c of n.children||[]){if(!nodes[c]||c===i||nodes[c].parent>=0)throw trouble('damaged');nodes[c].parent=i}});
 // Where the skin was bound. Some files are saved in the middle of a movement, and only this knows the pose at rest.
 let bind=null;
 for(const skin of json.skins||[])if(skin.inverseBindMatrices!==undefined&&Array.isArray(skin.joints)){
  try{const m=read(skin.inverseBindMatrices);bind??=new Map();skin.joints.forEach((j,k)=>{if(!bind.has(j)&&16*k+16<=m.length)bind.set(j,new Matrix4().fromArray(m,16*k).invert())})}catch(e){if(e.code!=='packed')throw e}
 }
 const clips=(json.animations||[]).slice(0,CLIPS).map(a=>{
  const rows=[];let from=Infinity,to=-Infinity,moves=false;
  for(const c of a.channels||[]){
   const {node,path}=c.target||{},s=a.samplers?.[c.sampler];if(node===undefined||path!=='rotation'&&path!=='translation')continue;
   if(!s||!nodes[node])throw trouble('damaged');
   const times=read(s.input),values=read(s.output),size=path==='rotation'?4:3;
   if(!times.length||values.length<times.length*size*(s.interpolation==='CUBICSPLINE'?3:1)||times.some((t,i)=>i&&t<times[i-1]))throw trouble('damaged');
   from=Math.min(from,times[0]);to=Math.max(to,times.at(-1));if(size===3)moves=true;
   rows.push([node,size,curve(times,values,size,s.interpolation)]);
  }
  return {name:String(a.name??''),seconds:to-from,moves,turns:rows.filter(r=>r[1]===4).length,pose(t,q,p){for(const [node,size,at] of rows)at(from+t,size===4?q[node]:p[node])}};
 }).filter(c=>c.turns&&c.seconds>=0);
 if(!clips.length)throw trouble('still');
 return {kind:'gltf',nodes,bind,human:humanoid(json),clips,left:Math.max(0,json.animations.length-CLIPS)};
}
/** VRM files say themselves which joint is which. */
function humanoid(json){
 const x=json.extensions||{},list=x.VRMC_vrm_animation?.humanoid?.humanBones||x.VRMC_vrm?.humanoid?.humanBones||(Array.isArray(x.VRM?.humanoid?.humanBones)?Object.fromEntries(x.VRM.humanoid.humanBones.map(b=>[b.bone,b])):null);
 if(!list)return null;
 const map=new Map(),part={hips:'Hips',neck:'Neck',head:'Head',UpperLeg:'UpLeg',LowerLeg:'Leg',Foot:'Foot',Toes:'ToeBase',Shoulder:'Shoulder',UpperArm:'Arm',LowerArm:'ForeArm',Hand:'Hand'},spine=[];
 for(const [name,b] of Object.entries(list)){
  if(!json.nodes[b?.node])continue;
  if(part[name])map.set(part[name],b.node);
  else if(['spine','chest','upperChest'].includes(name))spine.push([['spine','chest','upperChest'].indexOf(name),b.node]);
  const [,s,rest]=/^(left|right)(.+)$/.exec(name)||[];if(!s)continue;
  const Side=s[0].toUpperCase()+s.slice(1);
  if(part[rest])map.set(Side+part[rest],b.node);
  const [,f,k]=/^(Thumb|Index|Middle|Ring|Little)(Metacarpal|Proximal|Intermediate|Distal)$/.exec(rest)||[];
  if(f)map.set(Side+'Hand'+(f==='Little'?'Pinky':f)+(k==='Metacarpal'?1:k==='Distal'?3:k==='Intermediate'?2:f==='Thumb'&&list[s+'ThumbMetacarpal']?2:1),b.node);
 }
 return {map,spine:spine.sort((a,b)=>a[0]-b[0]).map(r=>r[1])};
}
