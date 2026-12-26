/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// Grows thin ribbons along the flow of a hairstyle: a calm layer below, layers of finer hair above it, single hairs that
// stand off, and short ones where the hair begins on the skin. Only numbers here, no graphics.
import {surface,flowField,follow,dice,noise,ramp,mix,clamp,dot,cross,norm} from './hair-flow.js';
import {closer,skinFinder,hairline,agree,distances,shadeScalp} from './hair-line.js';
import {ribbon,pack,sheet,tied,MM} from './hair-mesh.js';
import {findLocks,growLocks} from './hair-locks.js';
/** share: part of all triangles. wide: half width in mm. high: mm above the old surface. tone: how light. back: mm that it stays
 *  behind the hairline. step: mm between points where the hair is straight. */
export const layers=[
 {name:'under',share:.12,wide:[1.8,3],high:[-3.6,-2.2],tone:[.66,.74],back:5,curl:.4,turn:.08,step:48},
 {name:'inner',share:.24,wide:[.6,1.1],high:[-2.2,-.4],tone:[.8,.92],back:4,curl:.8,turn:.3,step:44},
 {name:'outer',share:.26,wide:[.3,.62],high:[-.4,.9],tone:[.9,1.04],back:2.5,curl:1,turn:.45,step:40},
 {name:'top',share:.13,wide:[.14,.3],high:[.7,1.9],tone:[.96,1.1],back:1.5,curl:1.6,turn:.7,step:36},
 {name:'loose',share:.03,wide:[.07,.11],high:[1,3.4],tone:[.9,1.02],back:0,curl:4,turn:1,step:24},
 {name:'hairline',share:.16,wide:[.06,.13],high:[-.3,1],tone:[.9,1.06],back:0,curl:1.4,turn:1,step:22},
 {name:'parting',share:.06,wide:[.14,.36],high:[-.3,.8],tone:[.9,1.04],back:0,curl:1,turn:.6,step:26}];
const hash=(i,j,k)=>{const v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
/** The lock that a tip belongs to: its middle and a number of its own. */
export function lockOf(p,size,flat=1){
 const at=[p[0]/size,p[1]*flat/size,p[2]/size],i=at.map(Math.floor);let best=null,far=9;
 for(let x=-1;x<2;x++)for(let y=flat?-1:0;y<(flat?2:1);y++)for(let z=-1;z<2;z++){
  const a=i[0]+x,b=flat?i[1]+y:0,c=i[2]+z,m=[a+hash(a,b,c),flat?b+hash(b,c,a):0,c+hash(c,a,b)],d=(m[0]-at[0])**2+(flat?(m[1]-at[1])**2:0)+(m[2]-at[2])**2;
  if(d<far){far=d;best=[m[0]*size,flat?m[1]*size/flat:p[1],m[2]*size,hash(a+7,b+3,c+5)]}
 }
 return best;
}
/** `hair` {position,index,uv,skinIndex,skinWeight,picture}, `head` {position,normal,index}, `eye` [x,y,z] between the eyes.
 *  Gives the arrays of the new mesh and `tie`, with which it follows the old mesh into every new shape. */
export const growHair=(...all)=>tied(growStrands(...all));
/** The same without `tie`: only plain numbers, which can come from a worker. */
export function growStrands(hair,skull,{triangles=150000,seed=7,eye=[0,1.57,.1],unit=1,fine:detail=1}={}){
 const {data,width:w,height:h}=hair.picture,random=dice(seed),head=closer(skull,eye,unit),skin=skinFinder(head),some=([a,b])=>mix(a,b,random());
 const alpha=(u,v)=>data[4*(clamp(Math.floor((v-Math.floor(v))*h),0,h-1)*w+clamp(Math.floor((u-Math.floor(u))*w),0,w-1))+3];
 // Parts of the mesh where the picture shows no hair do not count, or the hairline would be looked for at their edge.
 const all=hair.index,uv=hair.uv,seen=[];
 // Waves and curls are drawn as single bent locks. Those get hairs along the lock, and count as a whole: with a clear tip left out they
 // would not be known as locks any more.
 const whole=surface({position:hair.position,index:Uint32Array.from(all)}),bent=new Set(findLocks(whole,uv).map(l=>l.piece));
 for(let t=0;t<all.length;t+=3){let n=bent.has(whole.piece[t/3])?7:0;if(!n)for(const [a,b,c] of [[.34,.33,.33],[.8,.1,.1],[.1,.8,.1],[.1,.1,.8],[.45,.45,.1],[.1,.45,.45],[.45,.1,.45]])n+=alpha(a*uv[2*all[t]]+b*uv[2*all[t+1]]+c*uv[2*all[t+2]],a*uv[2*all[t]+1]+b*uv[2*all[t+1]+1]+c*uv[2*all[t+2]+1])>70;if(n>1)seen.push(all[t],all[t+1],all[t+2])}
 let mesh=surface({position:hair.position,index:Uint32Array.from(seen)});const locks=findLocks(mesh,uv);
 if(!locks.length)mesh=surface({position:hair.position,index:once(hair.position,seen)});
 const {I,P,area}=mesh,out=sheet(),size=new Float32Array(mesh.pieces);area.forEach((v,t)=>{size[mesh.piece[t]]+=v});
 const strip=new Uint8Array(mesh.pieces);for(const l of locks)strip[l.piece]=1;
 const largest=Math.max(...size.filter((_,k)=>!strip[k]),0);
 const mid=[eye[0],eye[1]+.02*unit,eye[2]-.09*unit],ownPart=locks.length?.25:1;
 if(locks.length)growLocks(out,mesh,locks,{triangles:triangles*(1-ownPart),random,mid,unit,skin,detail});
 const before=out.index.length/3,budgetAll=triangles*ownPart;
 const field=flowField(mesh,uv,hair.picture,{rounds:18});
 const open=(t,b,c)=>{const [i,j,k]=[I[3*t],I[3*t+1],I[3*t+2]],a=1-b-c;return alpha(a*uv[2*i]+b*uv[2*j]+c*uv[2*k],a*uv[2*i+1]+b*uv[2*j+1]+c*uv[2*k+1])>70};
 // Roughly where the tips are. Hair falls to both sides of a parting, which stands highest in front in an even style.
 // In an uneven one it goes out from the crown. Hair that meets the forehead straight on is combed to the back.
 const tops=[];let left=9,right=-9,low=9;for(let i=0;i<P.length;i+=3){left=Math.min(left,P[i]);right=Math.max(right,P[i]);low=Math.min(low,P[i+1]);if(P[i+2]>mid[2])tops.push([P[i+1],P[i],P[i+2]])}
 tops.sort((a,b)=>b[0]-a[0]);tops.length=Math.max(1,Math.floor(tops.length*.05));
 const parting=tops.reduce((s,v)=>s+v[1],0)/tops.length,even=Math.abs(left+right-2*eye[0])<.006*unit;
 const outer=skinFinder({position:P,index:I,normal:mesh.N}),fieldAt=q=>{const v=[0,1,2].map(k=>3*I[3*q.t+k]),w=[1-q.b-q.c,q.b,q.c],d=[0,0,0];for(let k=0;k<3;k++){const s=k&&dot(field.subarray(v[0],v[0]+3),field.subarray(v[k],v[k]+3))<0?-w[k]:w[k];for(let j=0;j<3;j++)d[j]+=s*field[v[k]+j]}return norm(d)};
 const begin0=hairline(mesh,head,skin,outer,eye,mid,unit),front=begin0.line.filter(e=>e.at[1]>eye[1]+.045*unit&&e.at[2]>mid[2]+.02*unit),wide0=front.reduce((s,e)=>s+e.long,0);
 const straight=front.reduce((s,e)=>s+e.long*Math.abs(dot(e.way,fieldAt(e.place))),0)/(wide0||1),back=locks.length>0||wide0>.05*unit&&straight>.6;
 const short=eye[1]-low<.108*unit&&!locks.length; // A short cut is made of short hairs that all grow from the skin below. On every head: 7.8 to 10.4 cm, a bob begins at 11.2.
 const split=even&&!back&&!short,high=eye[1]+.05*unit,partAt=z=>parting+unit*(.0016*Math.sin(z*70/unit+1)+.0009*Math.sin(z*190/unit));
 // How far a point is from the parting, and how open the parting is there. It closes at the crown.
 const wall=split?p=>p[1]>high&&p[2]>mid[2]-.07*unit?p[0]-partAt(p[2]):null:null,partOpen=p=>split&&p[1]>high?ramp(p[2],mid[2]-.055*unit,mid[2]+.005*unit):0;
 const fall=back?p=>{const k=ramp(p[2],mid[2]-.09*unit,mid[2]-.03*unit);return norm([0,.75*k-1,-.25-.75*k])}:p=>{
  const x=p[0]-mid[0],z=p[2]-mid[2],l=Math.hypot(x,z)||1;
  if(split)return norm([.3*x/l+.6*clamp((p[0]-partAt(p[2]))/(.002*unit),-1,1)*(p[1]>high),-1,.15*z/l]);
  const u=p[0]-parting,v=p[2]-mid[2]+.02*unit,m=Math.hypot(u,v)||1,k=ramp(p[1],eye[1]+.04*unit,eye[1]+.09*unit);return norm([k*u/m+.2*x/l,-1+.6*k,k*v/m+.1*z/l]);};
 // A fringe that parts in the middle leaves a gap there. Near its edge the hairs fall straight down.
 if(short&&!back){
  const spots=[],sum=[0,0,0,0];for(let i=0;i<P.length;i+=3){if(P[i+1]<eye[1]+.03*unit||P[i+2]<mid[2]+.05*unit||mesh.own[i/3]!==i/3)continue;spots.push(i);
   const x=P[i]-parting,side=+(x>0);if(Math.abs(x)<.028*unit&&Math.abs(x)>.004*unit){sum[side]+=field[i]*(dot(field.subarray(i,i+3),fall(P.subarray(i,i+3)))<0?-1:1);sum[2+side]++}}
  if(sum[2]&&sum[3]&&sum[1]/sum[3]-sum[0]/sum[2]>.5){
   for(const i of spots){const N0=mesh.N.subarray(i,i+3),d=[0,-1,.25],s=dot(d,N0),k=.9*(1-ramp(Math.abs(P[i]-parting),.008*unit,.032*unit)),old=field.subarray(i,i+3),turn=dot(old,fall(P.subarray(i,i+3)))<0?-1:1,v=norm(d.map((x,j)=>x-s*N0[j]));field.set(norm(v.map((x,j)=>k*x+(1-k)*turn*old[j])),i)}
   for(let i=0;i<P.length/3;i++)if(mesh.own[i]!==i)field.copyWithin(3*i,3*mesh.own[i],3*mesh.own[i]+3);
  }
 }
 // How far the hair stands off the skin 25 mm behind the edge.
 const stands=e=>{const q=outer(e.at.map((v,d)=>v-.025*unit*e.way[d]+.008*unit*e.place.normal[d])),s=q&&skin(q.at);return s?s.far:0};
 // Hair that only hangs past the face or the neck, or a fringe, has its tips or its side at the edge, not its roots.
 // Short hair that lies flat on the skin in front begins there, whichever way it seems to run. Under a fringe nothing begins.
 const flat=e=>short&&e.place.far<.0065*unit&&stands(e)<.006*unit&&e.at[1]>eye[1]+.02*unit;
 const grows=e=>{if(flat(e))return true;if(short&&e.at[1]>eye[1]+.03*unit&&e.at[2]>mid[2]&&e.place.far>.0065*unit)return false;const d=fieldAt(e.place),run=dot(d,e.way)*(dot(d,fall(e.place.at))<0?-1:1);return run<.45&&(e.at[2]>mid[2]||run<-.6)&&(split||back||run<-.6||(short&&stands(e)<.009*unit||e.at[1]<eye[1]+.035*unit&&follow(mesh,field,e.place.t,e.place.b,e.place.c,{down:false,fall,most:.05*unit}).length<.035*unit))};
 for(const e of begin0.line)e.flat=flat(e);
 const edge=agree(begin0.line,grows,unit),{far,rim}=distances(mesh,skin,{...begin0,line:edge},eye,unit),between=(a,q)=>{const t=3*q[6];return (1-q[7]-q[8])*a[I[t]]+q[7]*a[I[t+1]]+q[8]*a[I[t+2]]},edgeOf=q=>between(far,q);
 // Seeds lie evenly over the surface.
 const sum=new Float64Array(area.length+1);for(let t=0;t<area.length;t++)sum[t+1]=sum[t]+(strip[mesh.piece[t]]?0:area[t]);
 const total=sum[area.length],find=v=>{let a=0,b=area.length;while(b-a>1){const m=a+b>>1;if(sum[m]<=v)a=m;else b=m}return a};
 const pace=.01*unit;
 // The triangles beside the parting, for the hairs that begin there.
 const beside0=[0],besides=[];if(split)for(let t=0;t<area.length;t++){if(area[t]<1e-10)continue;const c=[0,1,2].map(d=>(P[3*I[3*t]+d]+P[3*I[3*t+1]+d]+P[3*I[3*t+2]+d])/3);if(partOpen(c)>.05&&Math.abs(c[0]-partAt(c[2]))<.014*unit){besides.push(t);beside0.push(beside0.at(-1)+area[t]*(c[2]>mid[2]+.06*unit?4:1))}}
 // Ribbons much shorter than the others of the same piece only make a mess.
 const usual=new Float32Array(mesh.pieces),members=Array.from({length:mesh.pieces},()=>[]);for(let t=0;t<area.length;t++)members[mesh.piece[t]].push(t);
 members.forEach((list,k)=>{if(strip[k])return;const probe=[];for(let i=0;i<24;i++){const t=list[Math.floor((i+.5)/24*list.length)];probe.push(follow(mesh,field,t,.3,.3,{down:false,fall,open,wall}).length+follow(mesh,field,t,.3,.3,{fall,open}).length)}usual[k]=probe.sort((a,b)=>a-b)[12]});
 // The great pieces carry the style. Small ones close to them are filling, which lies a little lower.
 const centre=t=>[0,1,2].map(d=>(P[3*I[3*t]+d]+P[3*I[3*t+1]+d]+P[3*I[3*t+2]+d])/3),carry=new Map(),box=.012*unit,at=v=>Math.floor(v/box);
 for(const [k,list] of members.entries())if(!strip[k]&&size[k]>=.3*largest)for(const t of list){const c=centre(t);for(const q of [c,...[0,1,2].map(j=>c.map((v,d)=>(v+P[3*I[3*t+j]+d])/2))]){const key=q.map(at).join();(carry.get(key)??carry.set(key,[]).get(key)).push(q)}}
 const beside=c=>{const m=c.map(at);for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const q of carry.get([m[0]+x,m[1]+y,m[2]+z].join())??[])if(Math.hypot(q[0]-c[0],q[1]-c[1],q[2]-c[2])<box)return true;return false};
 const fills=members.map((list,k)=>!strip[k]&&size[k]<.3*largest&&list.reduce((n,t)=>n+beside(centre(t)),0)>.6*list.length),filling=t=>fills[mesh.piece[t]];
 // Where broad ribbons already lie, in cells of a few millimetres.
 const roots=[],taken=new Set(),cell=.0036*unit,spot=(x,y,z)=>Math.floor(x/cell)*73856093^Math.floor(y/cell)*19349663^Math.floor(z/cell)*83492791;
 const reach=[0];for(const e of edge)reach.push(reach.at(-1)+e.long*(split&&Math.abs(e.at[0]-parting)<.014*unit&&e.at[1]>high-.02*unit?11:e.at[1]>eye[1]+.035*unit&&e.at[2]>mid[2]+.02*unit?1.5:1));
 const tall=Math.max(...usual),hangs=eye[1]-low>.3*unit;
 const at3=(a,v,w)=>w[0]*a[v[0]]+w[1]*a[v[1]]+w[2]*a[v[2]],ragged=p=>.5+.5*noise(p[0]*260/unit,p[1]*260/unit,p[2]*260/unit),comb=p=>clamp(.5+1.2*noise(p[0]*230/unit,p[1]*14/unit,p[2]*230/unit),0,1),besidePart=(p,wide)=>partOpen(p)>.05&&Math.abs(p[0]-partAt(p[2]))<wide;
 const inEar=earOf(head,eye,unit);
 const ear=p=>short&&p[1]<eye[1]+.045*unit&&Math.abs(p[2]-mid[2]+.015*unit)<.03*unit;
 // The shell stays back from open edges, which would look cut out. Between the pieces on top and at the sides it must close. Behind the
 // tips of a bob it ends in points, not in a straight line.
 if(total>0)shell(out,mesh,strip,{field,skin,eye,unit,even:short,down:(v,w,p)=>Math.max(1-ramp(at3(far,v,w),.004*unit,(back?.04:.026)*unit),partOpen(p)*(1-ramp(Math.abs(p[0]-partAt(p[2])),.006*unit,.032*unit))),
  fine:(v,w,p)=>at3(far,v,w)<.012*unit||besidePart(p,.016*unit)||!hangs&&!short&&!locks.length&&p[1]<eye[1]-.06*unit&&(at3(rim,v,w)<.02*unit||p[1]<low+.3*(eye[1]-low)),
  keep:(v,w,p)=>at3(far,v,w)>((back?.006:.0026)+(back?.004:.002)*ragged(p))*unit&&(!locks.length&&at3(far,v,w)>.02*unit&&(p[1]>eye[1]+.08*unit||!short&&p[1]>eye[1]-.03*unit&&p[2]<mid[2]+.04*unit)||at3(rim,v,w)>(p[1]<eye[1]?(hangs?.02*unit:short?.05*tall:.055*Math.min(tall,.3*unit)*comb(p)+.0008*unit):(ear(p)?.017:short?.006:.004)*unit))&&(hangs||p[1]>low+(short?.22:.04+.14*comb(p))*(eye[1]-low))&&!inEar(p)&&!besidePart(p,(.0002+.0009*ragged(p))*unit)});
 const ribbons=budgetAll-(out.index.length/3-before);
 if(total>0)for(const [number,layer] of layers.entries()){
  const budget=ribbons*layer.share,start=out.index.length/3,fine=layer.name==='hairline',brief=short&&number&&!fine,line0=layer.name==='parting';if(fine&&!edge.length||line0&&!besides.length)continue;
  // The golden step visits every region again and again, evenly.
  let g=random(),deep=0,baby=false,out0=null;
  for(let tries=0;tries<60000&&out.index.length/3-start<budget;tries++){
   g=(g+.6180339887498949)%1;let t=find(g*total),b=random(),c=random(),root=null;if(b+c>1){b=1-b;c=1-c}
   if(fine){
    // From a place beside the hairline into the hair, and on from there with the others.
    const v=g*reach.at(-1);let k=0,z=edge.length;while(z-k>1){const m=k+z>>1;if(reach[m]<=v)k=m;else z=m}
    const e=edge[k],f=random(),ahead=mix(back?2.5:3.5,back?-10:-14,random()**.6)*MM*unit,p=[0,1,2].map(d=>mix(e.from[d],e.to[d],f)),close=split&&p[1]>high-.02*unit?1-ramp(Math.abs(p[0]-parting),.004*unit,.022*unit):0,into=(4+13*random()+18*close*random())*MM*unit-Math.min(0,ahead);
    const in1=outer(p.map((v,d)=>v-into*e.way[d]));if(!in1||in1.far>.03*unit)continue;({t,b,c}=in1);
    deep=clamp(-ahead/(.011*unit),0,1);out0=e.flat?e.way.map(v=>-v):null;
    baby=ahead>-2.5*MM*unit&&random()<.65;const wild=ahead+2.6*MM*unit*noise(p[0]*110/unit,p[1]*110/unit,p[2]*110/unit);root=p.map((v,d)=>v+wild*e.way[d]);
   }
   if(line0){const v=g*beside0.at(-1);let k=0,z=besides.length;while(z-k>1){const m=k+z>>1;if(beside0[m]<=v)k=m;else z=m}t=besides[k]}
   if(!open(t,b,c)||short&&size[mesh.piece[t]]<.02*largest)continue;
   if(!number&&filling(t))continue;
   if(!number&&tries<20000){const v=[I[3*t],I[3*t+1],I[3*t+2]],w=[1-b-c,b,c];if(taken.has(spot(...[0,1,2].map(d=>w[0]*P[3*v[0]+d]+w[1]*P[3*v[1]+d]+w[2]*P[3*v[2]+d]))))continue}
   const off=number*17.3,sway=p=>layer.curl*(brief?3:1)*(.045*noise(p[0]*55/unit+off,p[1]*9/unit,p[2]*55/unit)+.02*noise(p[0]*160/unit,p[1]*22/unit+off,p[2]*160/unit));
   const up=fine?{rows:[],why:'skin',length:0}:follow(mesh,field,t,b,c,{down:false,fall,sway,open,wall,step:pace,over:(even?0:number?.008:.028)*unit,most:brief?random()*.05*unit:2}),to=follow(mesh,field,t,b,c,{fall:out0?()=>out0:fall,sway,open,step:pace,most:baby?(.01+.022*random())*unit:fine?(short?.03+.02*random():(.05+.1*random())*(1+2.5*(1-ramp(root[1],eye[1]+.01*unit,eye[1]+.04*unit))))*unit:brief?(.03+.03*random())*unit:line0?(.04+.09*random())*unit:2});
   if(line0&&up.why!=='ridge')continue;
   let path=[...up.rows.reverse(),...to.rows.slice(fine?0:1)];const full=up.length+to.length;if(path.length<4||!fine&&!line0&&full<(brief||!number&&tries>5000?.015*unit:.4*usual[mesh.piece[t]]))continue;
   smooth(path,short?2:6);
   // Uneven ends: whole locks end earlier or later, and each hair a little by itself.
   const end=path.at(-1),lock=lockOf(end,(short?.009:.015)*unit,short?1:0),long=ramp(full,.25*unit,.4*unit),cut=full*clamp(full/(.4*unit),.4,1)*(mix(.075,.028,long)*lock[3]+(brief?.1:mix(.14,.06,long))*random()**mix(2.2,3,long))+(number?0:mix(short?.012:.04,.01,long)*unit),skip=up.why==='ridge'?0:layer.back*MM*unit*(.2+1.6*random());
   let gone=0;const keep=[],whole=up.why==='ridge'||up.why==='over';
   for(let i=0;i<path.length;i++){if(i)gone+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1],path[i][2]-path[i-1][2]);if(gone>=skip&&gone<=full-cut)keep.push(path[i])}
   if(keep.length<4)continue;path=keep;
   // The broad ribbons stay away from the hairline, or it looks cut out.
   if(number<2){const min=(number?back?2.6:.4:back?6:2.4)*MM*unit*(.4+random());let best=[0,0],from=0;
    for(let i=0;i<=path.length;i++)if(i===path.length||edgeOf(path[i])<min||!number&&between(rim,path[i])<.006*unit){if(i-from>best[1]-best[0])best=[from,i];from=i+1}
    path=path.slice(...best);if(path.length<4)continue;
    if(!number)for(let i=1;i<path.length;i++)for(let k=0;k<4;k++)taken.add(spot(...[0,1,2].map(d=>mix(path[i-1][d],path[i][d],k/4))))}
   const wave=random()*6.3,wild=layer.curl*(brief?.0013:.0006)*unit,from=path[0].slice(0,3),near=up.why!=='ridge'&&up.why!=='long'&&!fine&&skin(from),rooted=near&&near.far<.03*unit&&edgeOf(path[0])<.008*unit;
   if(rooted&&number){
    // The hair begins on the skin, some of it a little further out than the old edge.
    const next=path[Math.min(2,path.length-1)],d=norm([0,1,2].map(k=>from[k]-next[k])),ahead=(number>2?1+3*random()**2:0)*MM*unit;
    if(ahead>0){const first=path[0].slice();for(let k=0;k<3;k++)first[k]+=ahead*d[k];path.unshift(first)}
   }

   const D=fine&&root.map((v,k)=>v-from[k]),lift=(some(layer.high)-(filling(t)?2:0))*MM*unit,bulge=1.5*MM*unit*(2*lock[3]-1),L=path.reduce((s,q,i)=>i?s+Math.hypot(q[0]-path[i-1][0],q[1]-path[i-1][1],q[2]-path[i-1][2]):0,0),pull=(number?.5:.15)*(.5+.5*random()),gap=line0?(1.1*random()-.4)*MM*unit:(.1+(number?.8:3)*random()**2)*MM*unit,lie=random();
   let s=0,line=[];const sunk=[];
   for(let i=0;i<path.length;i++){
    const q=path[i];if(i)s+=Math.hypot(q[0]-path[i-1][0],q[1]-path[i-1][1],q[2]-path[i-1][2]);
    const r=q.slice(),u=s/L,rise=rooted?ramp(s,0,.05*unit):whole?1:ramp(s,-.01*unit,.03*unit),up1=lift*rise+bulge*ramp(u,.1,.5)-(brief&&!rooted?.0035*unit*(1-ramp(s,0,.018*unit)):!rooted&&!whole&&!fine&&up.why==='edge'?.007*unit*(1-ramp(s,0,.035*unit)):0)+(brief?(.001+.004*lie)*unit*ramp(u,.2,1):0)+wild*Math.sin(wave+s*17/unit)*ramp(s,.02*unit,.15*unit);
    const across=wild*1.6*Math.sin(wave*1.7+s*(11+5*Math.sin(wave))/unit)*ramp(s,0,.1*unit),a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],S=norm(cross([b[0]-a[0],b[1]-a[1],b[2]-a[2]],[q[3],q[4],q[5]]));
    for(let k=0;k<3;k++)r[k]=q[k]+up1*q[3+k]+across*(S[k]||0);
    // Tips of a lock come together.
    if(!fine){const w=pull*ramp(u,.3,1);r[0]+=w*(lock[0]-end[0]);r[2]+=w*(lock[2]-end[2])}
    if(fine){const w=Math.max(0,1-s/(.055*unit))**2;for(let k=0;k<3;k++)r[k]+=w*D[k]}
    // Close to the hairline and to the parting the old surface stands off like the rim of a helmet. Lay the hair down on the skin there.
    const e=edgeOf(q),open1=wall?partOpen(q):0,x=open1?Math.abs(q[0]-partAt(q[2])):1,groove=open1*(1-ramp(x,0,.024*unit))**1.3,down=Math.max(1-ramp(e,.001*unit,(back?.034:.02)*unit),fine?1-ramp(s,.004*unit,.035*unit):0,rooted?1-ramp(s,.002*unit,.035*unit):0,groove);
    if(open1&&x<.004*unit)r[0]+=Math.sign(q[0]-partAt(q[2])||1)*gap*open1*(1-x/(.004*unit));
    if(down>0){const f=skin(r);if(f&&f.far<.03*unit){const above=(.3+(number>1?1.3:number?.7:.2)*lie+Math.max(0,s-.01*unit)*18)*MM*unit;for(let k=0;k<3;k++)r[k]=mix(r[k],f.at[k]+above*f.normal[k],down)}}
    // Nothing goes under the skin.
    if(number<2&&r[1]>eye[1]-.1*unit||s<.05*unit&&r[1]>eye[1]+.03*unit){const f=skin(r),least=(number?.7+.3*number:.3)*MM*unit;if(f){const h=dot([0,1,2].map(k=>r[k]-f.at[k]),f.normal);if(h<least&&h>-.02*unit)for(let k=0;k<3;k++)r[k]+=(least-h)*f.normal[k]}}
    if(short&&inEar(r))sunk.push(i);else if(number>1&&r[2]>eye[2]-.06*unit&&r[1]<eye[1]+.06*unit&&r[1]>eye[1]-.09*unit){const f=skin(r);if(f&&f.far<.02*unit&&dot([0,1,2].map(k=>r[k]-f.at[k]),f.normal)<-.0003*unit)sunk.push(i)}
    line.push(r);
   }
   // On the face a hair that dives into the skin would come out again as a loose dash, and so would one behind the rim of the ear. Its
   // longest free part stays.
   if(sunk.length){let from=-1,best=[0,0];for(const to of [...sunk,line.length]){if(to-from-1>best[1]-best[0])best=[from+1,to];from=to}line=line.slice(...best);if(line.length<4)continue}
   if(number&&(rooted||fine||whole))roots.push(line[0]);
   smooth(line,3);
   const W=some(layer.wide)*(baby?.75:fine?1+2.2*deep:1)*MM*unit/Math.sqrt(detail),tone=some(layer.tone)*(1+.14*(2*lock[3]-1))*(1+.05*noise(end[0]*60/unit,1.3,end[2]*60/unit)),grow=(whole||rooted||fine?.012:.05)*unit,begin=number===0?whole?.12:.05:fine?.3:rooted?.2:whole?.2:.06,ends=number?.72:.88,first=layer.turn*(random()*2-1),roll=.25*layer.turn;
   const wide=(s,u)=>W*mix(begin,1,ramp(s,0,number?grow:.02*unit))*(1-.96*ramp(u,ends,1));wide.full=W;
   const dark=rooted||fine?.84:whole?.8:.62;
   ribbon(out,line,{layer:number,stray:layer.name==='loose'||fine&&baby,wide,step:layer.step*(brief?.45:1)*MM*unit/Math.sqrt(detail)*1.15,lean:s=>first+roll*Math.sin(wave+s*21/unit),round:number?.22:.05,tilt:.35*(lock[3]-.5)+.12*(random()-.5),slope:.55*(hash(lock[3]*91,3,number>3?1:0)-.5)+.3*(random()-.5),warm:random(),mark:lock[3],shift:Math.floor(random()*16)/16,flip:random()<.5?-1:1,phase:random()*7,unit,
    shade:(s,u)=>clamp(tone*mix(dark,1,ramp(s,0,(rooted||fine?.03:.022)*unit))*mix(.94,1.06,u)*(number?1:mix(1.25,1,ramp(s,.005*unit,.06*unit))),0,1.3)});
  }
 }
 // Along these lines the skin shows between the hairs.
 const bare=edge.map(e=>e.at);if(split)for(let i=0;i<P.length;i+=3)if(partOpen([P[i],P[i+1],P[i+2]])>.1&&Math.abs(P[i]-parting)<.01*unit)bare.push([P[i],P[i+1],P[i+2]]);
 // The skin of the parting is nearly as dark as the hair, from a little behind its front end.
 const start=edge.filter(e=>Math.abs(e.at[0]-parting)<.014*unit&&e.at[1]>high-.02*unit),behind=p=>{let d=9,s=1;for(const e of start){const l=Math.hypot(...p.map((v,k)=>v-e.at[k]));if(l<d){d=l;s=ramp(p.reduce((n,v,k)=>n-(v-e.at[k])*e.way[k],0),-.004*unit,.012*unit)}}return s};
 const parted=p=>.94*partOpen(p)*(1-ramp(Math.abs(p[0]-partAt(p[2])),.008*unit,.018*unit))*behind(p);
 return {...pack(out,mesh,hair),bare,scalp:shadeScalp(head,begin0,roots,eye,mid,unit,parted).slice(0,skull.position.length/3)};
}
// Is a place behind the rim of an ear? An ear is what stands out further than the head just above it.
function earOf({position:P},eye,unit){
 const wide=[0,0],ears=[0,1].map(()=>[9,-9,9,-9,0]);
 for(const pass of [0,1])for(let i=0;i<P.length;i+=3){
  const s=+(P[i]>eye[0]),x=Math.abs(P[i]-eye[0]),y=(P[i+1]-eye[1])/unit,z=(P[i+2]-eye[2])/unit;if(z>-.05||z<-.15||y<-.06||y>.045)continue;
  if(!pass){if(y>.026)wide[s]=Math.max(wide[s],x)}else if(x>wide[s]+.002*unit){const e=ears[s];e[0]=Math.min(e[0],y);e[1]=Math.max(e[1],y);e[2]=Math.min(e[2],z);e[3]=Math.max(e[3],z);e[4]=Math.max(e[4],x)}
 }
 return p=>{const [a,b,c,d,far]=ears[+(p[0]>eye[0])],y=(p[1]-eye[1])/unit,z=(p[2]-eye[2])/unit;return far>0&&Math.abs(p[0]-eye[0])<far&&((2*y-a-b)/(b-a))**2+((2*z-c-d)/(d-c))**2<.8};
}
/** Leaves out triangles that lie there twice, or have no surface. Hair would end where two copies meet. */
export function once(position,index){
 const known=new Set(),corner=i=>[0,1,2].map(k=>Math.round(position[3*i+k]*2e4)).join(),out=[];
 for(let t=0;t<index.length;t+=3){const three=[index[t],index[t+1],index[t+2]],c=three.map(corner).sort(),key=c.join(' ');if(c[0]!==c[1]&&c[1]!==c[2]&&!known.has(key)){known.add(key);out.push(...three)}}
 return Uint32Array.from(out);
}
// Under everything lies the old surface itself, a little deeper and darker: no gap between ribbons can show the skin.
// Each triangle has its own corners, so that the drawn hairs on it run along the flow. It goes down to the skin with the hairs above it.
// Near the hairline and the parting it is cut in smaller pieces, so that it ends close to the first hairs.
function shell(out,{P,I,N,own,piece,area},strip,{field,skin,eye,unit,even,down,keep,fine}){
 const mean=(A,v,w)=>[0,1,2].map(d=>w[0]*A[3*v[0]+d]+w[1]*A[3*v[1]+d]+w[2]*A[3*v[2]+d]);
 for(let t=0;t<I.length;t+=3){
  if(strip[piece[t/3]])continue;
  const v=[0,1,2].map(k=>own[I[t+k]]),D=[0,0,0];
  for(const i of v){const s=field[3*i]*field[3*v[0]]+field[3*i+1]*field[3*v[0]+1]+field[3*i+2]*field[3*v[0]+2]<0?-1:1;for(let d=0;d<3;d++)D[d]+=s*field[3*i+d]}
  norm(D);const X=norm(cross(D,[N[3*v[0]],N[3*v[0]+1],N[3*v[0]+2]]));
  const lay=(w,n)=>{
   const q=mean(P,v,w),p=q.map((x,d)=>x-.0034*unit*n[d]);if(p[1]<eye[1]-.1*unit)return p;
   const f=skin(p);if(!f||f.far>.03*unit)return p;const k=down(v,w,q);for(let d=0;d<3;d++)p[d]=mix(p[d],f.at[d]+.0002*unit*f.normal[d],k);
   const h=dot(p.map((x,d)=>x-f.at[d]),f.normal);if(h<.0002*unit)for(let d=0;d<3;d++)p[d]+=(.0002*unit-h)*f.normal[d];return p;
  };
  const cut=(a,b,c,deep)=>{
   const all=[a,b,c],in1=all.map(w=>keep(v,w,mean(P,v,w))),size=area[t/3]/4**deep/unit/unit;
   // Small pieces near the hairline, and with short hair very small ones where the ground ends: there its edge is seen, and would be made of steps.
   if(deep<3&&size>8e-6&&all.some(w=>fine(v,w,mean(P,v,w)))||even&&deep<6&&size>1e-6&&in1.includes(true)&&in1.includes(false)){const [ab,bc,ca]=[[a,b],[b,c],[c,a]].map(([x,y])=>x.map((q,k)=>(q+y[k])/2));cut(a,ab,ca,deep+1);cut(ab,b,bc,deep+1);cut(ca,bc,c,deep+1);cut(ab,bc,ca,deep+1);return}
   if(in1.includes(false))return;
   for(const w of all){
    const n=norm(mean(N,v,w)),p=lay(w,n);out.index.push(out.position.length/3);
    out.position.push(...p);out.normal.push(...n);out.tangent.push(...D,1);out.tone.push(.72);out.warm.push(.5);out.mark.push(.3);out.uv.push(dot(p,X)*110/unit,dot(p,D)*1.6/unit);out.tri.push(t/3);out.layer.push(0);out.spots.push([t/3,w[1],w[2]]);
   }
  };
  cut([1,0,0],[0,1,0],[0,0,1],0);
 }
}
// Rounds a way. The ends stay.
function smooth(rows,times){for(let pass=0;pass<times;pass++){let last=rows[0].slice(0,6);for(let i=1;i<rows.length-1;i++){const now=rows[i].slice(0,6);for(let k=0;k<6;k++)rows[i][k]=.5*now[k]+.25*(last[k]+rows[i+1][k]);last=now}}}
