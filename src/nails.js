/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Fingernails. In the skin picture they are a pale smudge a few points wide. Here each nail is measured on the finger itself
// and painted where it lies, so the same rule fits all grown-ups. Plain arithmetic, because it runs beside the page.
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ramp=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const minus=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],plus=(a,b,s)=>[a[0]+s*b[0],a[1]+s*b[1],a[2]+s*b[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const fingers=['Thumb','Index','Middle','Ring','Pinky'];
/** What the nails need of a body, as plain numbers: only the points of the last joints of the fingers. */
export function handsOf(mesh){
 const {position:p,normal:n,uv,skinIndex:I,skinWeight:W}=mesh.geometry.attributes,ix=mesh.geometry.index.array,{bones,boneInverses}=mesh.skeleton,joints={},tips={};
 bones.forEach((b,i)=>{if(!/Hand/.test(b.name))return;if(/3$/.test(b.name))tips[i]=b.name;joints[b.name]=[12,13,14].map(k=>boneInverses[i].clone().invert().elements[k])});
 const slot=new Map(),position=[],normal=[],place=[],finger=[],index=[];
 for(let i=0;i<p.count;i++)for(let k=0;k<4;k++){
  const name=tips[I.getComponent(i,k)];if(!name||W.getComponent(i,k)<=.5)continue;
  slot.set(i,finger.length);finger.push(name);position.push(p.getX(i),p.getY(i),p.getZ(i));normal.push(n.getX(i),n.getY(i),n.getZ(i));place.push(uv.getX(i),uv.getY(i));
 }
 for(let t=0;t<ix.length;t+=3)if(slot.has(ix[t])&&slot.has(ix[t+1])&&slot.has(ix[t+2]))for(let k=0;k<3;k++)index.push(slot.get(ix[t+k]));
 return {joints,finger,position,normal,uv:place,index};
}
/** For each point of the picture that lies on a nail: its number, how much nail, how much half-moon and how much free edge. */
export function nailMarks({joints,finger,position,normal,uv,index},width,height){
 const marks=new Map(),inside=new Set(),point=i=>[position[3*i],position[3*i+1],position[3*i+2]];
 for(const side of ['Left','Right']){
  const at=n=>joints[side+'Hand'+n],wrist=at('');let back=unit(cross(minus(at('Index1'),wrist),minus(at('Pinky1'),wrist)));
  // Away from the palm: the ends of the fingers bend towards it.
  if(dot(back,minus(unit(minus(at('Middle3'),at('Middle1'))),unit(minus(at('Middle1'),wrist))))>0)back=back.map(v=>-v);
  for(const name of fingers){
   const from=at(name+'3'),way=unit(minus(from,at(name+'2'))),own=finger.flatMap((n,i)=>n===side+'Hand'+name+'3'?[i]:[]);
   if(own.length<8)continue; // Gloves.
   const along=i=>dot(minus(point(i),from),way),long=Math.max(...own.map(along));
   // The thumb is turned: its nail looks away from where the fingers lie.
   let up=name==='Thumb'?plus(minus(from,at('Middle1')),back,.075):back;up=unit(plus(up,way,-dot(up,way)));
   const across=cross(up,way),tip=own.filter(i=>along(i)>.35*long),mid=[0,1,2].map(k=>tip.reduce((s,i)=>s+position[3*i+k],0)/tip.length),half=Math.max(...tip.map(i=>Math.abs(dot(minus(point(i),mid),across)))),mine=new Set(own);
   const a=[0,1,2].map(()=>({x:0,y:0,s:0,t:0,n:0}));
   // First the points inside the faces, then a border of one point for the places where the picture is cut across a nail.
   for(const border of [0,1.2])for(let f=0;f<index.length;f+=3){
    if(!mine.has(index[f])||!mine.has(index[f+1])||!mine.has(index[f+2]))continue;
    for(let k=0;k<3;k++){const i=index[f+k],c=a[k];c.x=uv[2*i]*width-.5;c.y=uv[2*i+1]*height-.5;c.n=dot([normal[3*i],normal[3*i+1],normal[3*i+2]],up);c.s=dot(minus(point(i),mid),across)/half;c.t=along(i)/long}
    const [A,B,C]=a,area=(B.x-A.x)*(C.y-A.y)-(C.x-A.x)*(B.y-A.y);if(!area)continue;
    const wide=border/Math.abs(area),ga=wide*Math.hypot(C.x-B.x,C.y-B.y)+1e-6,gb=wide*Math.hypot(C.x-A.x,C.y-A.y)+1e-6,gc=wide*Math.hypot(B.x-A.x,B.y-A.y)+1e-6;
    const x0=Math.max(0,Math.floor(Math.min(A.x,B.x,C.x)-border)),x1=Math.min(width-1,Math.ceil(Math.max(A.x,B.x,C.x)+border)),y0=Math.max(0,Math.floor(Math.min(A.y,B.y,C.y)-border)),y1=Math.min(height-1,Math.ceil(Math.max(A.y,B.y,C.y)+border));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
     const b=((x-A.x)*(C.y-A.y)-(C.x-A.x)*(y-A.y))/area,c=((B.x-A.x)*(y-A.y)-(x-A.x)*(B.y-A.y))/area;if(b<-gb||c<-gc||b+c>1+ga)continue;
     const i=y*width+x;if(!border)inside.add(i);else if(inside.has(i))continue;
     const mix=k=>A[k]+b*(B[k]-A[k])+c*(C[k]-A[k]),s=mix('s'),t=mix('t');if(mix('n')<.1)continue;
     // A rounded shape, from the middle of the last joint almost to the tip.
     const l=(t-.7)/.29,r=(Math.abs(s/.69)**2.8+Math.abs(l)**2.8)**(1/2.8),nail=1-ramp(r,.86,1.06);if(nail<.01)continue;
     const moon=(1-ramp(Math.hypot(s/.5,(l+1)/.42),.7,1.05))*(name==='Pinky'?.4:1),edge=ramp(l+.12*s*s,.72,.84),old=marks.get(i);
     if(!old||old[0]<nail)marks.set(i,[nail,moon,edge]);
    }
   }
  }
 }
 return marks;
}
/** Paint nails over skin: a little lighter and pinker than the skin beside them, so they suit every tone. */
export function paintNails(data,marks){
 // The skin at the nails is smudged. What is taken is the mean of all nails, one color for one person.
 const mean=[0,0,0];let n=0;for(const [i,[nail]] of marks)if(nail>.5){n++;for(let k=0;k<3;k++)mean[k]+=data[4*i+k]}if(!n)return;
 const bed=mean.map((c,k)=>clamp(c/n*[1.03,.96,.98][k],0,255)),pale=bed.map(c=>c+(255-c)*.22),free=bed.map((c,k)=>c+([250,238,226][k]-c)*.55);
 for(const [i,[nail,moon,edge]] of marks)for(let k=0;k<3;k++){let c=bed[k]+(pale[k]-bed[k])*moon*.7;c+=(free[k]-c)*edge;data[4*i+k]+=(c-data[4*i+k])*nail*.9}
}
