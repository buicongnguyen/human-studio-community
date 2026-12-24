/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// One warm living room, made of a few simple forms. Metres, floor at 0.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const paint=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export function room(){
 const g=new T.Group(),mat=(color,more)=>new T.MeshStandardMaterial({color,roughness:.85,...more});
 const put=(geo,m,x,y,z,{cast=true,ry=0}={})=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=cast;o.receiveShadow=true;g.add(o);return o};
 const box=(w,h,d,r=.02)=>new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1));
 const wood=paint(1024,1024,(c,w,h)=>{
  for(let i=0;i<8;i++){const x=i*w/8;for(let j=-1;j<3;j++){const y=(j+(i*.37%1))*h/2,l=56+((i*7+j*13+8)%5)*3;c.fillStyle=`hsl(29 38% ${l}%)`;c.fillRect(x,y,w/8,h/2);c.strokeStyle='#00000012';for(let k=0;k<9;k++){c.beginPath();const q=x+6+k*14;c.moveTo(q,y);c.bezierCurveTo(q+5,y+h/6,q-5,y+h/3,q+2,y+h/2);c.stroke()}c.strokeStyle='#5a3a2255';c.lineWidth=2;c.strokeRect(x,y,w/8,h/2);c.lineWidth=1}}});
 wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(5,5);
 put(new T.PlaneGeometry(9,9).rotateX(-Math.PI/2),mat(0xffffff,{map:wood,roughness:.6}),0,0,0,{cast:false});
 const wall=mat(0xe9dfd0);
 put(new T.PlaneGeometry(9,3.2),wall,0,1.6,-2.1,{cast:false});
 put(new T.PlaneGeometry(9,3.2),wall,-3.2,1.6,0,{cast:false,ry:Math.PI/2});put(new T.PlaneGeometry(9,3.2),wall,3.2,1.6,0,{cast:false,ry:-Math.PI/2});
 // Behind the film camera. From outside it cannot be seen.
 put(new T.PlaneGeometry(9,3.2),wall,0,1.6,4.5,{cast:false,ry:Math.PI});
 put(new T.BoxGeometry(9,.11,.03),mat(0xfaf6ee),0,.055,-2.08,{cast:false});
 // A window with hills and a bright sky.
 const view=paint(512,512,(c,w,h)=>{const s=c.createLinearGradient(0,0,0,h);s.addColorStop(0,'#8ecbf0');s.addColorStop(.7,'#e4f4fb');c.fillStyle=s;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(const [x,y,r] of [[120,120,34],[160,110,44],[205,125,32],[360,190,26],[392,182,34]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}for(const [y,a,col] of [[350,30,'#a9cf9a'],[400,-26,'#83b878'],[450,18,'#649f62']]){c.fillStyle=col;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=16)c.lineTo(x,y+a*Math.sin(x/90+y));c.lineTo(w,h);c.fill()}});
 put(new T.PlaneGeometry(1.5,1.3),new T.MeshBasicMaterial({map:view}),-.95,1.62,-2.085,{cast:false});
 const white=mat(0xfdfaf4);for(const [w,h,x,y] of [[1.66,.08,-.95,2.3],[1.66,.08,-.95,.94],[.08,1.4,-1.74,1.62],[.08,1.4,-.16,1.62],[.04,1.3,-.95,1.62],[1.5,.04,-.95,1.72]])put(new T.BoxGeometry(w,h,.06),white,x,y,-2.05);
 const cloth=mat(0xd98f6a,{side:T.DoubleSide});for(const x of [-1.98,.08]){const p=new T.PlaneGeometry(.52,1.9,26,1),a=p.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.035*Math.sin(a.getX(i)*48));p.computeVertexNormals();put(p,cloth,x,1.5,-1.97)}
 put(new T.CylinderGeometry(.016,.016,2.7).rotateZ(Math.PI/2),mat(0x7a5638),-.95,2.47,-1.97);
 // Sofa, cushions and a rug.
 const blue=mat(0x5f8a93),sofa=new T.Group();
 for(const [w,h,d,x,y,z] of [[1.75,.24,.8,0,.3,0],[1.75,.62,.2,0,.58,-.32],[.2,.5,.8,-.9,.37,0],[.2,.5,.8,.9,.37,0],[.78,.15,.62,-.4,.46,.05],[.78,.15,.62,.4,.46,.05]]){const o=new T.Mesh(box(w,h,d,.07),blue);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;sofa.add(o)}
 for(const [x,c,r] of [[-.6,0xf0c069,.25],[.62,0xe58b6b,-.3]]){const o=new T.Mesh(box(.38,.38,.13,.06),mat(c));o.position.set(x,.68,-.12);o.rotation.set(-.25,r,r);o.castShadow=true;sofa.add(o)}
 sofa.position.set(1.75,0,-1.5);sofa.rotation.y=-.22;g.add(sofa);
 const rug=paint(512,512,(c)=>{for(const [r,col] of [[256,'#c9795c'],[238,'#f3e3c8'],[196,'#dc9b72'],[180,'#f3e3c8'],[110,'#6d98a0'],[96,'#f3e3c8']]){c.fillStyle=col;c.beginPath();c.arc(256,256,r,0,7);c.fill()}});
 put(new T.CircleGeometry(1.45,64).rotateX(-Math.PI/2),mat(0xffffff,{map:rug,roughness:1}),0,.006,.05,{cast:false});
 // Shelf with books, a lamp, a plant and pictures.
 const oak=mat(0xb98a5c);for(const y of [.05,.5,.95,1.4])put(box(.95,.035,.3),oak,-2.6,y,-1.88);for(const x of [-3.07,-2.13])put(box(.035,1.42,.3),oak,x,.7,-1.88);
 const colors=[0xc65b4e,0x4f7f9b,0xe0b04f,0x6d9a6b,0x8a6a9c,0xe6dcc8];let n=0;for(const y of [.52,.97])for(let x=-3;x<-2.3;){const w=.035+(n*7%4)*.009,h=.22+(n*5%5)*.022;put(new T.BoxGeometry(w,h,.18),mat(colors[n++%6]),x+w/2,y+h/2,-1.88);x+=w+.004}
 put(new T.SphereGeometry(.12,24,16),mat(0xe0b04f),-2.3,.19,-1.85);
 put(new T.CylinderGeometry(.13,.17,.24,28,1,true),mat(0xfff0cf,{emissive:0xffd999,emissiveIntensity:.7,side:T.DoubleSide}),2.88,1.42,-1.75,{cast:false});put(new T.CylinderGeometry(.013,.013,1.4),mat(0x55443a),2.88,.7,-1.75);put(new T.CylinderGeometry(.13,.14,.03,28),mat(0x55443a),2.88,.015,-1.75);
 put(new T.CylinderGeometry(.15,.11,.27,24),mat(0xe8e0d2),.52,.135,-1.8);
 const leaf=mat(0x4f8a55,{side:T.DoubleSide});for(let i=0;i<11;i++){const p=new T.PlaneGeometry(.11,.66,2,8),a=p.attributes.position;for(let k=0;k<a.count;k++){const d=(a.getY(k)+.33)/.66;a.setXYZ(k,a.getX(k)*Math.sin(Math.PI*(.1+.88*d)),d*.6,.3*d*d+Math.abs(a.getX(k))*.3)}p.computeVertexNormals();put(p,leaf,.52,.25,-1.8,{ry:i*2.4}).rotation.x=-.02*(i%4)}
 const frame=(x,y,w,h,draw)=>{put(new T.BoxGeometry(w+.06,h+.06,.03),oak,x,y,-2.075);put(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:paint(256,Math.round(256*h/w),draw),roughness:.9}),x,y,-2.055,{cast:false})};
 frame(1.15,1.62,.44,.56,(c,w,h)=>{c.fillStyle='#f6ecd8';c.fillRect(0,0,w,h);c.fillStyle='#e58b6b';c.beginPath();c.arc(w/2,h*.38,58,0,7);c.fill();c.fillStyle='#5f8a93';c.beginPath();c.moveTo(0,h);c.quadraticCurveTo(w*.3,h*.45,w*.62,h*.8);c.quadraticCurveTo(w*.8,h*.6,w,h*.76);c.lineTo(w,h);c.fill()});
 frame(1.86,1.72,.56,.4,(c,w,h)=>{c.fillStyle='#fdf8ec';c.fillRect(0,0,w,h);c.lineWidth=5;c.lineCap='round';for(const [x,s,col] of [[60,1,'#c65b4e'],[128,.62,'#e0a63f'],[190,.95,'#4f7f9b']]){const b=h-22;c.strokeStyle=col;c.beginPath();c.arc(x,b-98*s,17*s,0,7);c.moveTo(x,b-80*s);c.lineTo(x,b-34*s);c.moveTo(x-22*s,b-60*s);c.lineTo(x+22*s,b-60*s);c.moveTo(x-15*s,b);c.lineTo(x,b-34*s);c.lineTo(x+15*s,b);c.stroke()}});
 // Warm sun from the window side, soft sky, and a light from the camera side for the faces.
 const sun=new T.DirectionalLight(0xffe6c4,2.1);sun.position.set(-2.2,3.6,3.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.2,near:.5,far:10});sun.shadow.bias=-.0004;sun.shadow.normalBias=.018;sun.shadow.radius=5;
 const fill=new T.DirectionalLight(0xdcebff,.8);fill.position.set(3,2.2,4);
 g.add(new T.HemisphereLight(0xfff6ea,0xd9b797,1.7),sun,sun.target,fill);
 return g;
}
