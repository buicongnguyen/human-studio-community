/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Makes files of movements for the tests: one made-up person and one made-up movement, written the way different programs
// do it. What comes out of the Studio has to be the same for all of them.
import * as T from 'three';
const Q=T.Quaternion,V=T.Vector3,X=new V(1,0,0),Y=new V(0,1,0),Z=new V(0,0,1);
const turn=(axis,degrees)=>new Q().setFromAxisAngle(axis,degrees*Math.PI/180);
export const FINGERS=['Thumb','Index','Middle','Ring','Pinky'];
// Name, parent, place in metres while the person stands in a T-pose and looks along z. Left is +x.
export const body=[['Hips',null,0,.95,0],['Spine','Hips',0,1.05,0],['Spine1','Spine',0,1.15,-.01],['Spine2','Spine1',0,1.27,-.01],['Neck','Spine2',0,1.48,-.01],['Head','Neck',0,1.58,.01],['HeadEnd','Head',0,1.78,.01]];
for(const [s,k] of [['Left',1],['Right',-1]]){
 body.push([s+'UpLeg','Hips',.09*k,.9,0],[s+'Leg',s+'UpLeg',.09*k,.5,.01],[s+'Foot',s+'Leg',.09*k,.09,-.01],[s+'ToeBase',s+'Foot',.09*k,.02,.11],[s+'ToeEnd',s+'ToeBase',.09*k,.02,.18],
  [s+'Shoulder','Spine2',.03*k,1.42,0],[s+'Arm',s+'Shoulder',.17*k,1.42,-.01],[s+'ForeArm',s+'Arm',.44*k,1.42,-.01],[s+'Hand',s+'ForeArm',.69*k,1.42,-.01]);
 for(const [f,z] of [['Index',.03],['Middle',.01],['Ring',-.01],['Pinky',-.03]])for(const [i,x] of [.79,.825,.85,.87].entries())body.push([s+'Hand'+f+(i<3?i+1:'End'),i?s+'Hand'+f+i:s+'Hand',x*k,1.42,z]);
 for(const [i,[x,y,z]] of [[.72,1.41,.03],[.75,1.4,.06],[.78,1.4,.08],[.8,1.4,.1]].entries())body.push([s+'HandThumb'+(i<3?i+1:'End'),i?s+'HandThumb'+i:s+'Hand',x*k,y,z]);
}
/** The movement: how each joint turns against its parent, in the frame of the body. It walks, bends the arms, and closes a hand. */
export function wave(name,t,{fingers=true}={}){
 const s=name.startsWith('Left')?1:-1,part=name.replace(/^(Left|Right)/,''),step=Math.PI*t+(s>0?0:Math.PI),swing=Math.max(0,-Math.sin(step)),thigh=24*Math.cos(step)+14*swing*(1+Math.cos(step));
 if(name==='Hips')return turn(Y,8*Math.sin(Math.PI*t));
 if(name==='Spine1')return turn(X,8).multiply(turn(Y,-12*Math.sin(Math.PI*t)));
 if(name==='Head')return turn(Y,15*Math.sin(2*t));
 // The leg that goes back stands on the floor, the one that comes forward bends its knee.
 if(part==='UpLeg')return turn(X,-thigh);
 if(part==='Leg')return turn(X,50*swing);
 if(part==='Foot')return turn(X,thigh-40*swing);
 if(part==='Arm')return turn(Z,-s*(62-20*Math.sin(t))).multiply(turn(Y,-s*20));
 if(part==='ForeArm')return turn(Y,-s*(35+25*Math.sin(2*t))).multiply(turn(X,20*Math.sin(t)));
 if(part==='Hand')return turn(Z,s*12*Math.sin(3*t));
 if(fingers&&/Hand(Index|Middle|Ring|Pinky)[123]/.test(part))return turn(Z,-s*(20+30*(1-Math.cos(t))/2));
 return new Q();
}
/** Where each joint is and how it is turned, for any set of turns against the parent. */
export function stand(turns,hips=new V()){
 const rot=new Map(),at=new Map(),rest=new Map(body.map(b=>[b[0],new V(...b.slice(2))]));
 for(const [n,up] of body){
  if(!up){rot.set(n,turns(n));at.set(n,rest.get(n).clone().add(hips));continue}
  at.set(n,rest.get(n).clone().sub(rest.get(up)).applyQuaternion(rot.get(up)).add(at.get(up)));rot.set(n,rot.get(up).clone().multiply(turns(n)));
 }
 return {rot,at};
}
// The way of the hips: the lower foot is on the floor and does not slide. The steps repeat after two seconds.
const STEP=240,way=(()=>{
 const feet=['Left','Right'].flatMap(s=>['Foot','ToeBase'].map(j=>s+j)),low=feet.map(f=>body.find(b=>b[0]===f)[3]),list=[[0,0]];let last=null;
 for(let i=0;i<=2*STEP;i++){
  const {at}=stand(n=>wave(n,i/STEP)),up=feet.map((f,k)=>at.get(f).y-low[k]),k=up.indexOf(Math.min(...up)),z=feet.map(f=>at.get(f).z);
  if(last)list.push([0,list.at(-1)[1]+last[k]-z[k]]);list.at(-1)[0]=-up[k];last=z;
 }
 return list;
})();
export const travel=t=>{const i=Math.min(2*STEP,Math.round(t%2*STEP));return new V(.02*Math.sin(Math.PI*t),way[i][0],way[i][1]+Math.floor(t/2)*way[2*STEP][1])};
const same=n=>n,sided=(name,make)=>{const [,s,part]=/^(Left|Right)?(.*)$/.exec(name);return make(s,part)};
const finger=part=>/^Hand(Thumb|Index|Middle|Ring|Pinky)(\d|End)$/.exec(part);
/** How programs name the joints. A name of null leaves the joint out. */
export const naming={
 plain:same,
 prefixed:n=>'mixamorig:'+n,
 classic:n=>({Hips:'Hips',Spine:'Chest',Spine1:null,Spine2:'Chest2',Neck:'Neck',Head:'Head'})[n]??sided(n,(s,p)=>({UpLeg:'Hip',Leg:'Knee',Foot:'Ankle',ToeBase:'Toe',Shoulder:'Collar',Arm:'Shoulder',ForeArm:'Elbow',Hand:'Wrist'})[p]?s+({UpLeg:'Hip',Leg:'Knee',Foot:'Ankle',ToeBase:'Toe',Shoulder:'Collar',Arm:'Shoulder',ForeArm:'Elbow',Hand:'Wrist'})[p]:null),
 biped:n=>({Hips:'Bip01 Pelvis',Spine:'Bip01 Spine',Spine1:'Bip01 Spine1',Spine2:'Bip01 Spine2',Neck:'Bip01 Neck',Head:'Bip01 Head'})[n]??sided(n,(s,p)=>{const f=finger(p),k='Bip01 '+(s||'')[0]+' ';if(!s)return null;return f?f[2]==='End'?null:k+'Finger'+FINGERS.indexOf(f[1])+(f[2]==='1'?'':f[2]-1):({UpLeg:'Thigh',Leg:'Calf',Foot:'Foot',ToeBase:'Toe0',Shoulder:'Clavicle',Arm:'UpperArm',ForeArm:'Forearm',Hand:'Hand'})[p]?k+({UpLeg:'Thigh',Leg:'Calf',Foot:'Foot',ToeBase:'Toe0',Shoulder:'Clavicle',Arm:'UpperArm',ForeArm:'Forearm',Hand:'Hand'})[p]:null}),
 small:n=>({Hips:'pelvis',Spine:'spine_01',Spine1:'spine_02',Spine2:'spine_03',Neck:'neck_01',Head:'head'})[n]??sided(n,(s,p)=>{if(!s)return null;const f=finger(p),e='_'+s[0].toLowerCase(),w={UpLeg:'thigh',Leg:'calf',Foot:'foot',ToeBase:'ball',Shoulder:'clavicle',Arm:'upperarm',ForeArm:'lowerarm',Hand:'hand'}[p];return f?f[2]==='End'?null:f[1].toLowerCase()+'_0'+f[2]+e:w?w+e:null}),
 dotted:n=>({Hips:'hips',Spine:'spine',Spine1:'spine.001',Spine2:'chest',Neck:'neck',Head:'head'})[n]??sided(n,(s,p)=>{if(!s)return null;const f=finger(p),e='.'+s[0],w={UpLeg:'thigh',Leg:'shin',Foot:'foot',ToeBase:'toe',Shoulder:'shoulder',Arm:'upper_arm',ForeArm:'forearm',Hand:'hand'}[p];return f?f[2]==='End'?null:(f[1]==='Thumb'?'':'f_')+f[1].toLowerCase()+'.0'+f[2]+e:w?w+e:null}),
 short:n=>({Hips:'hip',Spine:'abdomenLower',Spine1:'abdomenUpper',Spine2:'chestUpper',Neck:'neckLower',Head:'head'})[n]??sided(n,(s,p)=>{const f=finger(p),k=s?.[0].toLowerCase(),w={UpLeg:'ThighBend',Leg:'Shin',Foot:'Foot',ToeBase:'Toe',Shoulder:'Collar',Arm:'ShldrBend',ForeArm:'ForearmBend',Hand:'Hand'}[p];return !s?null:f?f[2]==='End'?null:k+(f[1]==='Middle'?'Mid':f[1])+f[2]:w?k+w:null}),
 under:n=>({Hips:'pelvis',Spine:'spine1',Spine1:'spine2',Spine2:'spine3',Neck:'neck',Head:'head'})[n]??sided(n,(s,p)=>{const w={UpLeg:'hip',Leg:'knee',Foot:'ankle',ToeBase:'foot',Shoulder:'collar',Arm:'shoulder',ForeArm:'elbow',Hand:'wrist'}[p];return s&&w?s.toLowerCase()+'_'+w:null}),
 // Nothing to go by but the shape.
 numbered:n=>/Hand./.test(n)?null:'joint_'+body.findIndex(b=>b[0]===n)
};
/** The person in the form of a program. rest: T, A or I (arms down). up: y or z. facing: degrees. unit: how many of them make a metre. */
export function made({names='plain',rest='T',up='y',facing=0,unit=1,seconds=2,fps=30,hipsMove=true,fingers=true,toes=true,crooked=false,joints=null,motion=wave,way=travel}={}){
 const name=naming[names],arm={T:0,A:45,I:80}[rest];
 let list=body.map(b=>b[0]).filter(n=>name(n)!==null&&(fingers||!/Hand./.test(n))&&(toes||!/Toe/.test(n))&&(!joints||joints(n)));
 const parent=n=>{let u=body.find(b=>b[0]===n)[1];while(u&&!list.includes(u))u=body.find(b=>b[0]===u)[1];return u};
 const space=(up==='z'?turn(X,90):new Q()).multiply(turn(Y,facing)),lay=v=>v.clone().applyQuaternion(space).multiplyScalar(unit);
 // How the arms hang at rest, against the T-pose.
 const own=stand(n=>/^(Left|Right)Arm$/.test(n)?turn(Z,(n[0]==='L'?-1:1)*arm):new Q());
 // Any turn of the joints themselves, as in files where the bones have axes of their own.
 let seed=7;const random=()=>(seed=(seed*16807)%2147483647)/2147483647-.5,axes=new Map(list.map(n=>[n,crooked.isQuaternion?crooked.clone():crooked.call?crooked(n):crooked?new Q(random(),random(),random(),random()).normalize():new Q()]));
 const rot=new Map(list.map(n=>[n,space.clone().multiply(axes.get(n))]));
 // `rot` is the turn of a joint in the file at rest. In a movement it turns by what the body does.
 const frames=Array.from({length:Math.round(seconds*fps)+1},(_,i)=>{
  const now=stand(n=>motion(n,i/fps,{fingers}),hipsMove?way(i/fps):new V()),r=new Map(list.map(n=>[n,space.clone().multiply(now.rot.get(n)).multiply(own.rot.get(n).clone().invert()).multiply(axes.get(n))]));
  return {rot:r,hips:lay(now.at.get('Hips'))};
 });
 const place=new Map(list.map(n=>[n,lay(own.at.get(n))]));
 return {list,name,parent,place,rot,frames,fps};
}
const local=(map,n,up)=>up?map.get(up).clone().invert().multiply(map.get(n)):map.get(n).clone();
/** A BVH. In a `folded` one the joints have axes of their own, as in many recordings: with all turns at zero the skeleton
 *  is a knot, and only the movement shows a person. */
/** The same BVH with one more joint above the hips, as several programs write it. */
export function under(bytes,name='Reference'){
 const [head,rest]=new TextDecoder().decode(bytes).split('MOTION\n'),rows=rest.split('\n').map((l,i)=>i>1&&l.trim()?'0 0 0 0 0 0 '+l:l);
 return new TextEncoder().encode('HIERARCHY\nROOT '+name+'\n{\n\tOFFSET 0 0 0\n\tCHANNELS 6 Xposition Yposition Zposition Zrotation Xrotation Yrotation\n'+head.replace('HIERARCHY\n','').replace('ROOT ','JOINT ')+'}\nMOTION\n'+rows.join('\n'));
}
/** For `folded`: all bones lie along x at rest, on the right side against it. Feet and shoulders point along the trunk then. */
export const line=n=>{const at=n=>new V(...body.find(b=>b[0]===n).slice(2)),k=body.find(b=>b[1]===n)?.[0];return new Q().setFromUnitVectors(new V(n.startsWith('Right')?-1:1,0,0),k?at(k).sub(at(n)).normalize():Y)};
// `folded`: the skeleton is a tangle at rest. With a turn instead of `true` it is a straight person who points somewhere else.
export function bvh(options={},{order='ZXY',comma=false,folded=false}={}){
 const m=made({...options,crooked:folded}),text=[],n6=v=>comma?v.toFixed(6).replace('.',','):v.toFixed(6),rows=[],kids=n=>m.list.filter(k=>m.parent(k)===n),still=new Map(m.list.map(n=>[n,folded?new Q():m.rot.get(n).clone()]));
 // The turns of a BVH are zero at rest, so the space is in the places alone.
 const at=n=>{const up=m.parent(n),d=up?m.place.get(n).clone().sub(m.place.get(up)):new V();return up&&folded?d.applyQuaternion(m.rot.get(up).clone().invert()):d};
 const write=(n,deep)=>{
  const pad='\t'.repeat(deep),up=m.parent(n);rows.push(n);
  text.push(pad+(up?'JOINT ':'ROOT ')+m.name(n),pad+'{',pad+'\tOFFSET '+at(n).toArray().map(n6).join(' '),pad+'\tCHANNELS '+(up?3:'6 Xposition Yposition Zposition')+' '+[...order].map(a=>a+'rotation').join(' '));
  const l=kids(n);for(const k of l)write(k,deep+1);
  if(!l.length)text.push(pad+'\tEnd Site',pad+'\t{',pad+'\t\tOFFSET '+at(n).multiplyScalar(.4).toArray().map(n6).join(' '),pad+'\t}');
  text.push(pad+'}');
 };
 text.push('HIERARCHY');write('Hips',0);text.push('MOTION','Frames: '+m.frames.length,'Frame Time: '+n6(1/m.fps));
 const e=new T.Euler();
 for(const f of m.frames){
  const turned=new Map(m.list.map(n=>[n,f.rot.get(n).clone().multiply(still.get(n).clone().invert())]));
  text.push(rows.flatMap(n=>{const up=m.parent(n);e.setFromQuaternion(local(turned,n,up),order);const v=[...order].map(a=>e[a.toLowerCase()]*180/Math.PI);return up?v:[...f.hips.toArray(),...v]}).map(n6).join(' '));
 }
 return new TextEncoder().encode(text.join('\n')+'\n');
}
/** A GLB. `clips` are more movements, `edit(json)` changes the file before it is written, `start` saves it in the pose of the first picture. */
export function glb(options={},{clips=1,edit,start=false,bind=false,armature=1,vrma=false,text=false}={}){
 const m=made({crooked:true,...options}),parts=[],views=[],accessors=[];let size=0;
 const add=(list,type,n)=>{const b=Buffer.from(Float32Array.from(list).buffer);views.push({buffer:0,byteOffset:size,byteLength:b.length});size+=b.length;parts.push(b);accessors.push({bufferView:views.length-1,componentType:5126,count:list.length/n,type});return accessors.length-1};
 const at=(n,f)=>{const up=m.parent(n);return up?m.place.get(n).clone().sub(m.place.get(up)).applyQuaternion(m.rot.get(up).clone().invert()):f?f.hips.clone():m.place.get(n).clone()};
 const nodes=m.list.map(n=>({name:m.name(n),translation:at(n,start?m.frames[0]:null).toArray(),rotation:local(start?m.frames[0].rot:m.rot,n,m.parent(n)).toArray(),children:m.list.flatMap((k,i)=>m.parent(k)===n?[i]:[])})).map(n=>n.children.length?n:(delete n.children,n));
 // A parent that makes the file larger or smaller, as many programs write it.
 nodes.push({name:'Armature',scale:[armature,armature,armature],children:[0]});
 const times=add(m.frames.map((_,i)=>i/m.fps),'SCALAR',1),animations=Array.from({length:clips},(_,c)=>{
  const samplers=[],channels=[],put=(node,path,list,type,n)=>{samplers.push({input:times,output:add(list,type,n)});channels.push({sampler:samplers.length-1,target:{node,path}})};
  m.list.forEach((n,i)=>put(i,'rotation',m.frames.flatMap(f=>local(f.rot,n,m.parent(n)).toArray()),'VEC4',4));
  if(options.hipsMove!==false)put(0,'translation',m.frames.flatMap(f=>f.hips.toArray()),'VEC3',3);
  return {name:clips>1?'Clip '+(c+1):'take',samplers,channels};
 });
 const json={asset:{version:'2.0'},scene:0,scenes:[{nodes:[nodes.length-1]}],nodes,animations,accessors,bufferViews:views};
 if(bind){const list=m.list.flatMap(n=>new T.Matrix4().compose(m.place.get(n),m.rot.get(n),new V(1,1,1)).invert().toArray());json.skins=[{joints:m.list.map((_,i)=>i),inverseBindMatrices:add(list,'MAT4',16)}]}
 if(vrma){
  const human={},word={UpLeg:'UpperLeg',Leg:'LowerLeg',Foot:'Foot',ToeBase:'Toes',Shoulder:'Shoulder',Arm:'UpperArm',ForeArm:'LowerArm',Hand:'Hand'};
  m.list.forEach((n,i)=>{const [,s,p]=/^(Left|Right)?(.*)$/.exec(n),f=finger(p),k=s?.toLowerCase();const name=!s?{Hips:'hips',Spine:'spine',Spine1:'chest',Spine2:'upperChest',Neck:'neck',Head:'head'}[n]:f?f[2]==='End'?null:k+(f[1]==='Pinky'?'Little':f[1])+(f[1]==='Thumb'?['Metacarpal','Proximal','Distal']:['Proximal','Intermediate','Distal'])[f[2]-1]:word[p]&&k+word[p];if(name)human[name]={node:i}});
  json.extensionsUsed=['VRMC_vrm_animation'];json.extensions={VRMC_vrm_animation:{specVersion:'1.0',humanoid:{humanBones:human}}};
 }
 const bin=Buffer.concat(parts);json.buffers=[{byteLength:bin.length}];edit?.(json,bin);
 if(text){json.buffers=[{byteLength:bin.length,uri:'data:application/octet-stream;base64,'+bin.toString('base64')}];return new Uint8Array(Buffer.from(JSON.stringify(json)))}
 const words=Buffer.from(JSON.stringify(json)),a=Buffer.concat([words,Buffer.alloc((4-words.length%4)%4,32)]),b=Buffer.concat([bin,Buffer.alloc((4-bin.length%4)%4)]),head=Buffer.alloc(20),next=Buffer.alloc(8);
 head.writeUInt32LE(0x46546c67,0);head.writeUInt32LE(2,4);head.writeUInt32LE(28+a.length+b.length,8);head.writeUInt32LE(a.length,12);head.writeUInt32LE(0x4e4f534a,16);next.writeUInt32LE(b.length,0);next.writeUInt32LE(0x004e4942,4);
 return new Uint8Array(Buffer.concat([head,a,next,b]));
}
/** An FBX, written as text or as bytes from the same tree. `texture` names a picture next to the file, as many programs do. */
export function fbx(options={},{binary=false,texture=false,start=false}={}){
 const m=made({crooked:true,unit:100,...options}),SECOND=46186158000,links=[],objects=[],id=n=>1000+m.list.indexOf(n),e=new T.Euler(),deg=q=>{e.setFromQuaternion(q,'ZYX');return [e.x,e.y,e.z].map(v=>v*180/Math.PI)};
 const P=(name,type,more,flag,...v)=>['P',[name,type,more,flag,...v]],curve=(i,values)=>['AnimationCurve',[i,['','AnimCurve'],''],[['Default',[0]],['KeyVer',[4008]],['KeyTime',[BigInt64Array.from(m.frames,(_,k)=>BigInt(Math.round(k/m.fps*SECOND)))]],['KeyValueFloat',[Float32Array.from(values)]]]];
 let next=100000;
 objects.push(['AnimationStack',[1,['take','AnimStack'],''],[]],['AnimationLayer',[2,['Base','AnimLayer'],''],[]]);links.push(['OO',2,1]);
 const move=(n,what,rows)=>{const node=next++;objects.push(['AnimationCurveNode',[node,[what==='Lcl Rotation'?'R':'T','AnimCurveNode'],''],[['Properties70',[],['X','Y','Z'].map((a,k)=>P('d|'+a,'Number','','A',rows[0][k]))]]]);links.push(['OO',node,2],['OP',node,id(n),what]);['X','Y','Z'].forEach((a,k)=>{const c=next++;objects.push(curve(c,rows.map(r=>r[k])));links.push(['OP',c,node,'d|'+a])})};
 for(const n of m.list){
  const up=m.parent(n),f=start?m.frames[0]:null,t=up?m.place.get(n).clone().sub(m.place.get(up)).applyQuaternion(m.rot.get(up).clone().invert()):f?f.hips:m.place.get(n),rest=local(m.rot,n,up);
  // The turn at rest is written apart from the turn of the movement.
  const turned=q=>deg(rest.clone().invert().multiply(q));
  objects.push(['Model',[id(n),[m.name(n),'Model'],'LimbNode'],[['Version',[232]],['Properties70',[],[P('RotationActive','bool','','',1),P('PreRotation','Vector3D','Vector','',...deg(rest)),P('Lcl Translation','Lcl Translation','','A',...t.toArray()),P('Lcl Rotation','Lcl Rotation','','A',...(f?turned(local(f.rot,n,up)):[0,0,0]))]]]]);
  links.push(['OO',id(n),up?id(up):0]);move(n,'Lcl Rotation',m.frames.map(f=>turned(local(f.rot,n,up))));if(!up)move(n,'Lcl Translation',m.frames.map(f=>f.hips.toArray()));
 }
 if(texture){objects.push(['Material',[3,['skin','Material'],''],[['Version',[102]],['ShadingModel',['phong']]]],['Texture',[4,['skin','Texture'],''],[['FileName',['C:\\pictures\\skin.png']],['RelativeFilename',['skin.png']]]]);links.push(['OP',4,3,'DiffuseColor'],['OO',3,id('Hips')])}
 const tree=[['FBXHeaderExtension',[],[['FBXHeaderVersion',[1003]],['FBXVersion',[7400]]]],['GlobalSettings',[],[['Version',[1000]],['Properties70',[],[P('UpAxis','int','Integer','',options.up==='z'?2:1),P('UnitScaleFactor','double','Number','',1)]]]],['Objects',[],objects],['Connections',[],links.map(l=>['C',l])]];
 if(!binary){
  const word=v=>Array.isArray(v)?'"'+v[1]+'::'+v[0]+'"':typeof v==='string'?'"'+v+'"':String(v),out=['; FBX 7.4.0 project file'];
  const write=([name,props,kids],deep)=>{const pad='\t'.repeat(deep),list=ArrayBuffer.isView(props[0]);out.push(pad+name+': '+(list?'*'+props[0].length+' {':props.map(word).join(',')+(kids?' {':'')));if(list)out.push(pad+'\ta: '+Array.from(props[0],v=>String(v)).join(','),pad+'}');else if(kids){for(const k of kids)write(k,deep+1);out.push(pad+'}')}};
  for(const n of tree)write(n,0);return new TextEncoder().encode(out.join('\n')+'\n');
 }
 const parts=[],push=b=>{parts.push(b);size+=b.length};let size=0;const head=Buffer.alloc(27);head.write('Kaydara FBX Binary  \x00\x1a\x00','latin1');head.writeUInt32LE(7400,23);push(head);
 const prop=v=>{
  if(ArrayBuffer.isView(v)){const b=Buffer.alloc(13);b.write(v instanceof BigInt64Array?'l':'f');b.writeUInt32LE(v.length,1);b.writeUInt32LE(0,5);b.writeUInt32LE(v.byteLength,9);return Buffer.concat([b,Buffer.from(v.buffer,v.byteOffset,v.byteLength)])}
  if(typeof v==='number'){const whole=Number.isInteger(v),b=Buffer.alloc(9);b.write(whole?'L':'D');if(whole)b.writeBigInt64LE(BigInt(v),1);else b.writeDoubleLE(v,1);return b}
  const s=Buffer.from(Array.isArray(v)?v[0]+'\x00\x01'+v[1]:v,'latin1'),b=Buffer.alloc(5);b.write('S');b.writeUInt32LE(s.length,1);return Buffer.concat([b,s]);
 };
 const write=([name,props,kids])=>{const h=Buffer.alloc(13+name.length),list=Buffer.concat(props.map(prop));h.writeUInt32LE(props.length,4);h.writeUInt32LE(list.length,8);h[12]=name.length;h.write(name,13);push(h);push(list);if(kids?.length){for(const k of kids)write(k);push(Buffer.alloc(13))}h.writeUInt32LE(size,0)};
 for(const n of tree)write(n);push(Buffer.alloc(13+160));return new Uint8Array(Buffer.concat(parts));
}
