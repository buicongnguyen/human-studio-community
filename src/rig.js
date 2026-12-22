import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const gauss=x=>Math.exp(-x*x);
export async function character(src){
 const loader=new GLTFLoader();
 const file=typeof src==='string'?await loader.loadAsync(src):await loader.parseAsync(src,'');
 const model=file.scene, root=new T.Group(),pivot=new T.Group();
 root.add(pivot);pivot.add(model);
 const bones=model.getObjectByName('Body').skeleton.bones;
 if(bones.length!==112)throw Error('Wrong rig');
 const lines=new T.SkeletonHelper(model);
 lines.material.depthTest=false;lines.renderOrder=10;
 root.add(lines);
 const skin=[],face=[];
 const joints=new Map(bones.map(b=>[b.name,[b,b.quaternion.clone()]]));
 const q=new T.Quaternion(),e=new T.Euler();
 function rot(name,x,y,z){
   const [b,rest]=joints.get(name);
   b.quaternion.copy(rest).premultiply(q.setFromEuler(e.set(x,y,z)));
 }
 model.traverse(o=>{
   if(!o.isMesh)return;
   o.frustumCulled=false;
   const a=o.geometry.attributes.position;
   if(['Body','Shorts','Jersey','Collar','Trainers'].includes(o.name)){
     skin.push([a,a.array.slice()]);return;
   }
   if(!['Face','Brows','Lashes','Mouth','Teeth'].includes(o.name))return;
   const offsets=Array.from({length:4},()=>new Float32Array(a.array.length));
   for(let i=0;i<a.count;i++){
     const x=a.getX(i),y=a.getY(i),z=a.getZ(i),ax=Math.abs(x),k=i*3;
     if(z<.086)continue;
     const eye=gauss((ax-.030)/.019);
     if(o.name==='Lashes'||o.name==='Face'){
       const h=y-1.565;
       const blink=o.name==='Lashes'?1:eye**.5*gauss(h/.012);
       offsets[0][k+1]=-h*blink;
       offsets[0][k+2]=.003*blink;
     }
     if(o.name==='Brows'||o.name==='Face')offsets[1][k+1]=.004*(o.name==='Brows'?1:eye*gauss((y-1.583)/.011));
     const lip=gauss((y-1.499)/.016)*gauss((ax-.019)/.016);
     if(o.name==='Face'){
       offsets[2][k+1]=.0048*lip;
       offsets[2][k]=Math.sign(x)*.003*lip;
     }
     if(!['Brows','Lashes'].includes(o.name))
       offsets[3][k+1]=-.008*T.MathUtils.smoothstep(1.502-y,0,.01)*gauss((y-1.482)/.031)*gauss(x/.043);
   }
   o.geometry.morphAttributes.position=offsets.map(v=>new T.BufferAttribute(v,3));
   o.geometry.morphTargetsRelative=true;o.updateMorphTargets();face.push(o);
 });
 let last='';
 return {root,dispose(){root.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})},pose([smile,blink,jaw,brow,turn,tilt,wave],t,c){
   const zoom=c.zoom;
   pivot.scale.setScalar(zoom?7.6:2.48);
   model.position.y=zoom?-1.52:-.84;
   pivot.position.y=.25;
   lines.visible=c.rig;
   const key=c.shape.join();
   if(key!==last){
     last=key;
     const [shoulder,chest,waist,hip,leg]=c.shape;
     for(const [a,base] of skin){
       for(let i=0;i<a.count;i++){
        const k=i*3,x=base[k],y=base[k+1],z=base[k+2];
        const core=1-T.MathUtils.smoothstep(Math.abs(x),.17,.31);
        const d=(chest*gauss((y-1.24)/.089)+waist*gauss((y-1.035)/.085)+hip*gauss((y-.88)/.085))*core;
        const r=leg*gauss((y-.51)/.25)*core;
        a.setXYZ(i,x*(1+d+shoulder*gauss((y-1.35)/.09)*T.MathUtils.smoothstep(Math.abs(x),.06,.15))+r*(x-Math.sign(x)*.094),y,z+(z-.023)*(d+r));
       }
       a.needsUpdate=true;
     }
   }

   for(const o of face){
    const a=o.morphTargetInfluences;
    a[0]=blink;a[1]=brow;a[2]=smile;a[3]=jaw;
   }
   const cycle=Math.sin(2*Math.PI*t),step=c.move==='Walk'?cycle*.28:0;
   rot('Head',0,(turn-.5)*.72,(tilt-.5)*.42);
   rot('Spine1',0,c.move==='Sway'?.12*cycle:0,0);
   for(const [side,s] of [['Left',1],['Right',-1]]){
     rot(side+'Eye',0,c.gaze,0);
     rot(side+'UpLeg',s*step,0,0);
     rot(side+'Leg',Math.max(0,-s*step)*.92,0,0);
     rot(side+'Arm',-s*step,0,s*(c.move==='Reach'?wave*.85:0));
     rot(side+'ForeArm',0,0,s*(c.move==='Reach'?wave*.57:0));
   }
 }};
}
