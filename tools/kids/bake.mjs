/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Offline only. Children for family stories, from MakeHuman's own age shapes (CC0).
//   node tools/kids/bake.mjs <human-studio folder> <output folder> [id]
// They always wear their clothes: skin below the clothes is not in the file, and its part of the picture is
// painted over. There are no body controls, and the files do not open in the adult editor.
import {registerHooks} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const [root,out,only]=process.argv.slice(2),here=fileURLToPath(new URL('.',import.meta.url));
const HS=pathToFileURL(resolve(root)+'/').href;
registerHooks({resolve(id,ctx,next){return id==='three'?{shortCircuit:true,url:HS+'node_modules/three/build/three.module.js'}:next(id,ctx)}});
const {openStudio,buildCharacter}=await import(HS+'tools/character/studio.mjs');
const {detailStack}=await import(HS+'src/human/shape.js');
const {createDefinition}=await import(HS+'src/human/definition.js');
const {measure,girthAt}=await import(HS+'src/human/measure.js');
const {Vector3}=await import(HS+'node_modules/three/build/three.module.js');
const {writeGlb}=await import(HS+'src/human/glb.js');
const studio=await openStudio(),{shape}=studio.library,kids=JSON.parse(readFileSync(join(here,'kids.json')));
const targets=resolve(root,'.tools/blender-user/extensions/user_default/mpfb/data/targets/macrodetails'),cache=new Map();
// One line per point: number, x, y, z in decimetres.
function target(name){
 if(!cache.has(name))cache.set(name,gunzipSync(readFileSync(join(targets,name+'.target.gz'))).toString().split('\n').filter(l=>/^\d/.test(l)).map(l=>l.trim().split(/\s+/).map(Number)));
 return cache.get(name);
}
const add=(name,weight,to)=>{for(const [v,x,y,z] of target(name)){to[3*v]+=.1*weight*x;to[3*v+1]+=.1*weight*y;to[3*v+2]+=.1*weight*z}};
if(only==='check'){
 // Our reading of the files against the adult pack.
 await studio.library.ensureBody('female',25);
 const a=new Float32Array(shape.base.length),b=a.slice();add('asian-female-young',1,a);shape.macro['female-young'].add('asian-young',1,b);
 console.log('largest difference in mm',Math.max(...a.map((v,i)=>Math.abs(v-b[i])))*1000,'largest value',Math.max(...a)*1000);process.exit();
}
// MakeHuman's ages: baby 1, child 10, young 25 years.
const ages=y=>(y<=10?[['baby',(10-y)/9],['child',(y-1)/9]]:[['child',(25-y)/15],['young',(y-10)/15]]).filter(([,w])=>w>1e-6);
// The directions of the bones stay those of the adults, so that every move fits. Read them before the shapes change.
for(const sex of ['female','male'])await studio.library.ensureBody(sex,25);
let kid,head=[1,1],body={};
// MakeHuman's own children have heads that are 3 to 10 % too narrow.
// Children are made to the measures of growth.json. The skin weights of the head give a soft end at the neck.
const {rig,core}=studio.library,share=new Float32Array(shape.base.length/3);
{const own=new Set(['Head','LeftEye','RightEye'].map(n=>rig.index[n])),{skinIndex,skinWeight}=core.arrays;
 for(let i=0;i<skinIndex.length;i++)if(own.has(skinIndex[i]))share[i>>3]+=skinWeight[i]/65535;
 const most=Math.max(...share);if(most<.9)for(let i=0;i<share.length;i++)share[i]=Math.min(1,share[i]/most)}
function growHead(to){
 const p=rig.point(to,rig.index.Head,0),[wide,high]=head;
 for(let i=0;i<share.length;i++)if(share[i])for(const [k,s] of [wide,high,wide].entries()){const c=[p.x,p.y,p.z][k];to[3*i+k]+=(to[3*i+k]-c)*(s-1)*share[i]}
}
const growth=JSON.parse(readFileSync(join(here,'growth.json')));
function sizes(c){
 const at=n=>c.pose.world[rig.index[n]],m=measure(shape,rig,c.vertices,c.pose),eye=at('LeftEye').y,z=at('Head').z;
 let girth=0;for(let d=.005;d<.06;d+=.006){const o=new Vector3(0,eye+d,z);girth=Math.max(girth,girthAt(shape,c.vertices,o,new Vector3(0,1,.12),o)?.value||0)}
 return {height:m.height,headGirth:girth,headHeight:m.headHeight,inseam:m.inseam,hand:m.hand,foot:m.foot,chest:m.chest,waist:m.waist,upperArm:m.upperArm,neck:m.neck,
  eyeLine:(eye-(m.height+shape.extent(c.vertices)[0]-m.headHeight))/m.headHeight};
}
// Move each control until the measure fits. The controls are the small, even ones of the shape library.
const FIT={inseam:['thighLength','shinLength'],hand:['handSize'],foot:['footLength'],chest:['chestWidth','chestDepth'],waist:['waist'],upperArm:['upperArm']};
async function grow(d){
 head=[1.15,1.1];body={};
 const goal=growth[kid.years],of=id=>(id==='headGirth'?goal.headGirth[kid.sex]:goal[id])/100;let c,m;
 for(let round=0;round<9;round++){
  c=await buildCharacter(studio,{...d,seed:d.seed+round});m=sizes(c);
  if(round===8)break;
  head=[head[0]*of('headGirth')/m.headGirth,head[1]*of('headHeight')/m.headHeight];
  for(const [id,list] of Object.entries(FIT))for(const k of list)body[k]=Math.max(-.9,Math.min(.9,(body[k]||0)+2.2*(of(id)/m[id]-1)));
 }
 return {c,m,goal,of};
}
shape.evaluate=(person,height=.5,to=new Float32Array(shape.base.length))=>{
 to.set(shape.base);
 for(const [age,w] of ages(kid.years)){
  for(const [look,share] of Object.entries(person.look))if(share)add(`${look}-${kid.sex}-${age}`,w*share,to);
  const name=`universal-${kid.sex}-${age}-averagemuscle-averageweight`;add(name,w,to);
  const h=`height/${kid.sex}-${age}-averagemuscle-averageweight-${height<.5?'min':'max'}height`;
  if(height!==.5)add(h,w*Math.abs(height-.5)*2,to);
 }
 for(const [name,w] of detailStack({...person.values,...body},{sex:kid.sex,seed:person.seed}))shape.detail.add(name,w,to);
 growHead(to);
 return to;
};
if(out!=='measure')mkdirSync(out,{recursive:true});
const temp=mkdtempSync(join(tmpdir(),'kids-'));
for(const [n,[id,k]] of Object.entries(kids).entries()){
 if(only&&only!==id)continue;
 kid=k;
 const d=createDefinition(k.sex==='female'?'adult-female-01':'adult-male-01',1);
 Object.assign(d,{name:k.name,seed:7000+n,look:{caucasian:.12,asian:.88,african:0},body:{heightCm:growth[k.years].height,age:25},face:k.face,quality:'desktop',rig:'enhanced'});
 // The female picture has no beard shadow, so boys use it too.
 d.skin.id='young-asian-female';d.hair={style:k.hair[0],color:k.hair[1]};d.brows={style:'brows-10',color:'#6b5145'};d.lashes.style='lashes-1';
 d.outfit={...d.outfit,top:null,bottom:null,...k.outfit};
 if(!(d.outfit.outfit||d.outfit.top&&d.outfit.bottom)||!d.outfit.shoes)throw Error(id+' is not dressed');
 const {c,m,of}=await grow(d);
 console.log(id,Object.keys(m).map(k=>k+' '+(k==='eyeLine'?m[k].toFixed(2):(m[k]*100).toFixed(1)+(growth[kid.years][k]?'/'+(of(k)*100).toFixed(1):''))).join('  '),'head',head.map(v=>v.toFixed(2)).join(),Object.entries(body).map(([k,v])=>k+' '+v.toFixed(2)).join(' '));
 if(out==='measure')continue;
 c.buildMorphs();
 // Shirt and trousers each hide their own skin and leave a strip at the waist. No skin of the trunk or the thighs stays.
 {const p=c.parts.find(p=>p.id==='body'),trunk=new Set(['Hips','Spine','Spine1','LeftUpLeg','RightUpLeg'].map(n=>rig.index[n])),n=p.positions.length/3;
  const inner=i=>{let s=0;for(let k=0;k<4;k++){let b=p.skinIndex[4*i+k];if(trunk.has(b)||/^(Hips|Spine1?|(Left|Right)UpLeg|Belly|Breast)/.test(rig.joints?.[b]?.name||''))s+=p.skinWeight[4*i+k]}return s/65535>.3};
  const index=[];for(let t=0;t<p.index.length;t+=3)if(![0,1,2].some(k=>inner(p.index[t+k])))index.push(p.index[t],p.index[t+1],p.index[t+2]);
  const used=[...new Set(index)].sort((a,b)=>a-b),slot=new Map(used.map((v,i)=>[v,i]));console.log(id,'body triangles',p.index.length/3,'to',index.length/3);
  for(const [key,a] of Object.entries(p))if(key!=='index'&&(ArrayBuffer.isView(a)||Array.isArray(a))&&a.length&&a.length%n===0){const w=a.length/n;p[key]=a.constructor.from(used.flatMap(v=>Array.from(a.slice(w*v,w*v+w))))}
  p.index=p.index.constructor.from(index,v=>slot.get(v))}
 const {map:skin,normalMap:relief}=c.materials(d).head;
 const uv=c.parts.filter(p=>p.id==='head'||p.id==='body').map(p=>Array.from(p.index,i=>[p.uv[2*i],1-p.uv[2*i+1]]));
 writeFileSync(join(temp,'uv.json'),JSON.stringify(uv));
 const image=name=>{
  const from=resolve(root,'public/human/textures',name),to=join(temp,id+'-'+name);
  execFileSync('python',[join(here,'image.py'),from,to,...name===skin||name===relief?[join(temp,'uv.json')]:[]]);
  return new Uint8Array(readFileSync(to));
 };
 // The definition names an adult base. The file only says who this is.
 c.definition={name:k.name,rig:'enhanced'};
 const {glb,report}=await writeGlb(Object.assign(Object.create(c),{materials:()=>{
  const list=c.constructor.prototype.materials.call(c,d);
  // Plain colours instead of the printed logo.
  for(const [id,color] of Object.entries(k.colors||{}))list[id]={...list[id],map:null,color,gain:1};
  return list;
 },tints:()=>c.constructor.prototype.tints.call(c,d)}),{texture:async name=>image(name),profile:'enhanced'});
 writeFileSync(join(out,id+'.glb'),glb);
 console.log(id,'height',c.solved.height.toFixed(3),'range',c.solved.range,(glb.length/1e6).toFixed(2)+' MB',report.triangles,'triangles',c.parts.map(p=>p.id).join(' '));
}
