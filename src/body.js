import * as T from 'three';
export const groups={
 'Build':'weight muscle proportions',
 'Neck & shoulders':'neckGirth neckLength shoulderWidth shoulderMuscle',
 'Torso':'chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing',
 'Waist & pelvis':'waist belly hipWidth hipDepth seat',
 'Arms & hands':'upperArmLength forearmLength upperArm forearm handSize fingerLength',
 'Legs & feet':'thighLength shinLength thigh calf ankle footWidth footLength'
};
export const fields=Object.values(groups).join(' ').split(' ');
export const codes=['c06','c08','s06','s08'];
export function clean(input){
 const result={};
 for(const k of fields.concat('height'))if(Number.isFinite(input?.[k])&&input[k])result[k]=T.MathUtils.clamp(input[k],-100,100);
 return result;
}
export function saved(id){
 try{return clean(JSON.parse(localStorage.getItem('body62-'+id)))}catch{return {}}
}
export async function unpack(url){
 const response=await fetch(url);
 if(!response.ok)throw Error(url);
 return new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
export function fitBody(actor,data){
 const end=data.indexOf(10),meta=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
 const deltas=new Int16Array(data.slice(end+1).buffer);
 let size=0;
 const parts=meta.parts.map(([id,length])=>{
   const geometry=actor.model.getObjectByName('mesh_'+id).geometry;
   const attr=geometry.attributes.position;
   if(attr.array.length!==length)throw Error('Incorrect rig data');
   const start=size;size+=length;
   return {start,attr,geometry,original:attr.array.slice(),normal:geometry.attributes.normal.array.slice()};
 });
 const bones=Array.from(actor.joints.values(),([bone])=>[bone,bone.position.clone()]);
 const stride=size+bones.length*3;
 if(deltas.length!==stride*2*meta.controls.length)throw Error('Incorrect shape data');
 let last='';
 return shape=>{
   const key=JSON.stringify(shape);
   if(key===last)return;
   last=key;
   const active=[];
   for(const [i,name] of meta.controls.entries()){
     const v=shape[name];
     if(v)active.push([(i*2+Number(v>0))*stride,Math.abs(v)/2000000]);
   }
   const scale=1+(shape.height||0)*.00075;
   const change=(v,index)=>{
     for(let j=0;j<active.length;j++)v+=deltas[active[j][0]+index]*active[j][1];
     return v*scale;
   };
   for(const {start,attr,geometry,original,normal} of parts){
     const target=attr.array;
     for(let i=0;i<target.length;i++)target[i]=change(original[i],start+i);
     attr.needsUpdate=true;
     if(active.length)geometry.computeVertexNormals();
     else {geometry.attributes.normal.array.set(normal);geometry.attributes.normal.needsUpdate=true}
     geometry.computeBoundingBox();geometry.computeBoundingSphere();
   }
   const root=actor.model;
   for(let i=0;i<bones.length;i++){
     const [b,p]=bones[i],k=size+3*i;
     b.position.set(change(p.x,k),change(p.y,k+1),change(p.z,k+2));
     b.quaternion.copy(actor.joints.get(b.name)[1]);
   }
   // Inverse bind transforms are in model space, never in camera/preview space.
   const inv=new T.Matrix4(),tmp=new T.Matrix4();
   root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();
   const skeleton=root.getObjectByName('mesh_body').skeleton;
   skeleton.bones.forEach((b,i)=>skeleton.boneInverses[i].copy(tmp.multiplyMatrices(inv,b.matrixWorld)).invert());
   actor.home.copy(bones[0][0].position);
   actor.height=meta.height*scale;
   actor.eye=root.getObjectByName('mesh_eyes').geometry.boundingBox.getCenter(new T.Vector3()).y;
 };
}
export function editor(redraw){
 const $=id=>document.getElementById(id),inputs=new Map(),history=[],profiles=codes.map(saved);
 let index=0,before=false,baseline,job;
 const show=()=>{
   const data=profiles[index];
   for(const [k,input] of inputs){input.value=data[k]||0;input.nextElementSibling.textContent=input.value+'%'}
   $('stature').textContent='Height target · '+Math.round([166,171,169,166][index]*(1+(data.height||0)*.00075))+' cm';
   $('undoBody').disabled=!history.length;
   $('beforeBody').setAttribute('aria-pressed',before);$('beforeBody').textContent=before?'Show edits':'Original';
 };
 const commit=()=>{
   try{localStorage.setItem('body62-'+codes[index],JSON.stringify(profiles[index]))}catch{$('stature').textContent='Storage unavailable · preview only'}
 };
 function update(next){
   history.push(profiles[index]);if(history.length>32)history.shift();
   profiles[index]=clean(next);before=false;show();commit();redraw();
 }
 function field(parent,k){
   const label=document.createElement('label');
   const title=({cupsize:'Bust volume',seat:'Seat volume',thigh:'Thigh girth',upperArm:'Upper arm girth',forearm:'Forearm girth',belly:'Abdomen'})[k]||k.replace(/[A-Z]/g,c=>' '+c.toLowerCase()).replace(/^./,c=>c.toUpperCase());
   label.innerHTML=title+'<input type="range" min="-100" max="100" value="0"><output>0%</output>';
   const input=label.querySelector('input');input.id='fit-'+k;
   input.oninput=()=>{
     baseline??=profiles[index];before=false;profiles[index]=clean({...profiles[index],[k]:+input.value});
     show();cancelAnimationFrame(job);job=requestAnimationFrame(redraw);
   };
   input.onchange=()=>{if(baseline){const v=profiles[index];profiles[index]=baseline;baseline=null;update(v)}};
   parent.append(label);inputs.set(k,input);
 }
 field($('regions'),'height');
 for(const [group,names] of Object.entries(groups)){
   const panel=document.createElement('details');panel.innerHTML='<summary>'+group+'</summary>';
   for(const k of names.split(' '))field(panel,k);
   $('regions').append(panel);
 }
 $('buildPreset').onchange=e=>{
   const data=[{}, {muscle:76,weight:-14,shoulderWidth:30,calf:25,thigh:24},{weight:49,hipWidth:35,chestDepth:42,waist:24},{height:42,thighLength:34,shinLength:28,weight:-20}];
   update(data[e.target.selectedIndex-1]);e.target.selectedIndex=0;
 };
 $('undoBody').onclick=()=>{if(history.length){profiles[index]=history.pop();before=false;show();commit();redraw()}};
 $('beforeBody').onclick=()=>{before=!before;show();redraw()};
 $('clearShape').onclick=()=>update({});
 show();
 return {select(i){index=i;history.length=0;baseline=null;before=false;show()},get(i){return before&&i===index?{}:profiles[i]}};
}
