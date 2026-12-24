/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Glasses, built on the eyes, the nose and the ears of whoever wears them. They follow every face setting.
import * as T from 'three';
export const glasses={round:'Round',square:'Square',cat:'Cat eye',aviator:'Pilot sunglasses',sun:'Dark sunglasses',sport:'Sport'};
export const frames={Black:'#1c1b1f',Brown:'#5b3a26',Gold:'#c79a45',Silver:'#b9bec6',Red:'#a5242c',Blue:'#28508c',Pink:'#e58aa8',White:'#efece6'};
// Outline of a lens for an angle, in half widths of the lens: out and up. `rim` is the thickness in millimetres.
const power=(n,h)=>a=>{const c=Math.cos(a),s=Math.sin(a),r=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n);return [r*c,r*s*h]};
const kinds={
 round:{size:23.5,at:power(2,.96),rim:1.1,metal:true},
 square:{size:26,at:power(4.5,.7),rim:2},
 cat:{size:26.5,at:a=>{const [x,y]=power(2.8,.68)(a);return [x*(1+.07*Math.max(0,y)),y+.24*Math.max(0,x)**2*Math.max(0,y+.25)]},rim:2},
 aviator:{size:28.5,at:a=>{const [x,y]=power(2.6,.84)(a);return [x*(y<0?1-.16*y*y:1)-(y<0?-.1*y*0:0),y<0?y*(1.08+.12*x):y*.86]},rim:.9,metal:true,lens:['#2d3a34',.72],bar:true},
 sun:{size:28,at:power(3.6,.76),rim:2.4,lens:['#141519',.88]},
 sport:{size:31,at:a=>{const [x,y]=power(3,.6)(a);return [x,y*(1-.12*x)+.1*x]},rim:1.5,lens:['#1d3f66',.8],curved:.3}
};
const N=48;
// A tube along points. `flat` makes it wider than thick.
function tube(path,r,closed){
 const n=path.length,p=[],index=[],K=8,t=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),up=new T.Vector3(0,0,1);
 for(let i=0;i<n;i++){
  t.subVectors(path[closed?(i+1)%n:Math.min(n-1,i+1)],path[closed?(i+n-1)%n:Math.max(0,i-1)]).normalize();
  // Arms of the glasses run along the depth, rims across it.
  a.crossVectors(t,Math.abs(t.z)>.9?b.set(0,1,0):up).normalize();b.crossVectors(a,t);
  for(let k=0;k<K;k++){const w=2*Math.PI*k/K,q=path[i].clone().addScaledVector(a,r*Math.cos(w)).addScaledVector(b,r*Math.sin(w));p.push(q.x,q.y,q.z)}
 }
 for(let i=0;i<(closed?n:n-1);i++)for(let k=0;k<K;k++){const A=i*K+k,B=i*K+(k+1)%K,C=(i+1)%n*K+k,D=(i+1)%n*K+(k+1)%K;index.push(A,C,B,B,C,D)}
 return {p,index};
}
function join(list){
 const p=[],index=[];for(const g of list){const from=p.length/3;p.push(...g.p);index.push(...g.index.map(i=>i+from))}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(index);g.computeVertexNormals();return g;
}
/** Places on the head, in metres: pupils, front of the lids, bridge of the nose, and the top of the ears. */
export function faceOf(head,eyes){
 const p=head.geometry.attributes.position,e=eyes.geometry.attributes.position,eye=new T.Vector3();let n=0;
 for(let i=0;i<e.count;i++)if(e.getX(i)>0){eye.x+=e.getX(i);eye.y+=e.getY(i);n++}
 eye.x/=n;eye.y/=n;const unit=eye.x/.0315;
 let front=-Infinity,bridge=-Infinity,temple=0,ear=0,back=0,brow=-Infinity;
 for(let i=0;i<p.count;i++){
  const x=Math.abs(p.getX(i)),y=(p.getY(i)-eye.y)/unit,z=p.getZ(i);
  if(x<.05*unit&&x>.016*unit&&Math.abs(y+.004)<.016)front=Math.max(front,z);
  if(x<.055*unit&&x>.012*unit&&y>0&&y<.024)brow=Math.max(brow,z);
  if(x<.004*unit&&Math.abs(y-.002)<.006)bridge=Math.max(bridge,z);
 }
 for(let i=0;i<p.count;i++){
  const x=Math.abs(p.getX(i)),y=(p.getY(i)-eye.y)/unit,z=p.getZ(i);
  if(Math.abs(y-.004)<.012&&z>front-.055*unit&&z<front-.02*unit)temple=Math.max(temple,x);
  if(Math.abs(y)<.02&&z<front-.07*unit&&x>ear){ear=x;back=z}
 }
 return {eye,unit,front:Math.max(front,brow-.004*unit),bridge,temple,ear,back};
}
export function shapeGlasses(kind,{eye,unit,front,bridge,temple,back}){
 const k=kinds[kind],mm=.001*unit,size=k.size*mm,cx=Math.max(eye.x,size+7.5*mm),cy=eye.y-(k.size>27?3:1)*mm;
 // In front of the lashes, and never inside the bridge of the nose.
 const z0=Math.max(front+6*mm,bridge+1.2*mm),bend=k.curved??.12;
 const deep=x=>z0-bend*Math.max(0,x-8*mm)**2/(70*mm);
 const rims=[],lens=[];
 for(const side of [-1,1]){
  const ring=Array.from({length:N},(_,i)=>{const [x,y]=k.at(i/N*2*Math.PI),X=cx+x*size;return new T.Vector3(side*X,cy+y*size,deep(X))});
  rims.push(tube(ring,k.rim*mm,true));
  const p=[side*cx,cy,deep(cx)+.8*mm],index=[];for(const q of ring)p.push(q.x,q.y,q.z);
  for(let i=0;i<N;i++){const a=1+i,b=1+(i+1)%N;index.push(...(side>0?[0,a,b]:[0,b,a]))}
  lens.push({p,index});
  // The arm: from the outer corner back to the ear, and down behind it.
  const [hx,hy]=k.at(.42),X=cx+hx*size,y=cy+hy*size,hinge=new T.Vector3(side*X,y,deep(X)),wide=Math.max(X-1*mm,temple+1.5*mm),end=Math.min(back-10*mm,front-84*mm),earY=eye.y+6*mm;
  rims.push(tube([hinge,new T.Vector3(side*(X+1*mm),y,deep(X)-2*mm),new T.Vector3(side*wide,y*.8+earY*.2,deep(X)-14*mm),new T.Vector3(side*(temple+2*mm),y*.4+earY*.6,(deep(X)+end)/2),
   new T.Vector3(side*(temple+1.5*mm),earY,end+8*mm),new T.Vector3(side*(temple+0*mm),earY-8*mm,end-4*mm),new T.Vector3(side*(temple-1*mm),earY-22*mm,end-10*mm)],(k.metal?.9:1.5)*mm));
 }
 const inner=(up)=>{const [x,y]=k.at(Math.PI-up);return new T.Vector3(cx+x*size,cy+y*size,deep(cx+x*size))},bow=(up,lift)=>{const q=inner(up);return Array.from({length:9},(_,i)=>{const t=i/8*2-1;return new T.Vector3(t*q.x,q.y+lift*mm*(1-t*t),q.z+.8*mm*(1-t*t))})};
 rims.push(tube(bow(.28,2.4),(k.metal?1:1.7)*mm));if(k.bar)rims.push(tube(bow(.95,1),.9*mm));
 return {frame:join(rims),lens:join(lens)};
}
/** Puts glasses on a character, or takes them off. Call it after each change of the face or the settings. */
export function wearGlasses(actor){
 const {model}=actor,head=model.getObjectByName('mesh_head'),eyes=model.getObjectByName('mesh_eyes');let now;
 const drop=()=>{if(!now)return;for(const m of now.meshes){m.removeFromParent();actor.removeSurface(m);m.geometry.dispose();m.material.dispose()}now=null};
 const {fit,applyStyle,dispose}=actor;if(!head||!eyes)return;let look={};
 const update=()=>{
  const kind=Object.hasOwn(glasses,look.glasses??'')?look.glasses:null;if(!kind)return drop();
  const stamp=[kind,look.frame,head.geometry.attributes.position.version,eyes.geometry.attributes.position.version].join();
  if(now?.stamp===stamp)return;
  const old=now,shape=shapeGlasses(kind,faceOf(head,eyes)),{metal,lens=['#dfeaf0',.13]}=kinds[kind];
  if(old?.kind===kind){
   for(const [i,g] of [shape.frame,shape.lens].entries()){const m=now.meshes[i];m.geometry.attributes.position.array.set(g.attributes.position.array);m.geometry.attributes.normal.array.set(g.attributes.normal.array);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.normal.needsUpdate=true;g.dispose()}
  }else{
   drop();const bone=head.skeleton.bones.findIndex(b=>b.name==='Head');
   const make=(name,g,material)=>{
    const n=g.attributes.position.count,ix=new Uint16Array(4*n),w=new Float32Array(4*n);for(let i=0;i<n;i++){ix[4*i]=bone;w[4*i]=1}
    g.setAttribute('skinIndex',new T.BufferAttribute(ix,4));g.setAttribute('skinWeight',new T.BufferAttribute(w,4));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(2*n),2));
    material.name=name;const m=new T.SkinnedMesh(g,material);m.name='mesh_'+name;m.frustumCulled=false;m.bind(head.skeleton,head.bindMatrix);model.add(m);actor.addSurface(m);return m};
   now={kind,meshes:[make('glasses-frame',shape.frame,new T.MeshStandardMaterial({roughness:metal?.3:.42,metalness:metal?.75:.05})),
    make('glasses-lens',shape.lens,new T.MeshStandardMaterial({color:lens[0],transparent:true,opacity:lens[1],roughness:.08,metalness:.1,side:T.DoubleSide,depthWrite:false}))]};
  }
  now.stamp=stamp;now.meshes[0].material.color.set(look.frame||(metal?'#c79a45':'#1c1b1f'));
 };
 actor.fit=profile=>{fit(profile);update()};
 actor.applyStyle=style=>{applyStyle(style);look=style||{};update()};
 actor.dispose=()=>{dispose()};
}
