/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
import * as T from 'three';

const PI=Math.PI;
const ball=new T.SphereGeometry(1,32,22);
const swatches=new Map();
function paint(c){
  if(!swatches.has(c))swatches.set(c,new T.MeshStandardMaterial({color:c,roughness:.69}));
  return swatches.get(c);
}
function group(parent,x=0,y=0,z=0){
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
}
function shape(p,c,x,y,z,a,b,d,g=ball){
  const m=new T.Mesh(g,paint(c));m.position.set(x,y,z);m.scale.set(a,b,d);p.add(m);return m;
}
function arc(p,c,pts,r){
  const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
  return shape(p,c,0,0,0,1,1,1,new T.TubeGeometry(path,20,r,9,false));
}
export function puppet(alt){
  const root=new T.Group(),face=group(root,0,.3,0);
  const skin=alt?0x995033:0xf4ad7a, hair=alt?0x261e38:0x522933;
  const top=alt?0x408e93:0xe7623b,trim=alt?0xb8e9cd:0xffc579;
  const cream=0xfff2d9,dark=0x271931;
  shape(root,top,0,-1.19,-.07,.95,.82,.58);
  shape(root,skin,0,-.46,0,.28,.39,.27);
  shape(root,trim,0,-.61,0,.48,.14,.43);
  shape(root,top,0,-.67,0,.57,.17,.49);
  for(let j=0;j<2;j++)shape(root,cream,0,-.91-j*.24,.498,.053,.053,.027);
  const eyes=[],brows=[];
  shape(face,skin,0,.09,0,alt?.716:.78,alt?.844:.8,.701);
  for(const sign of [-1,1]){
   shape(face,skin,sign*.716,.004,-.018,.16,.207,.12);
   shape(face,alt?0x7e3628:0xdd7657,sign*.768,.006,.083,.068,.115,.042);
   if(alt) shape(face,0xfab246,sign*.775,-.186,.062,.052,.094,.053);
   const eye=group(face,sign*.291,.057,.646);
   eye.rotation.y=sign*.37;eyes.push(eye);
   shape(eye,cream,0,0,0,.154,.186,.07);
   shape(eye,dark,-sign*.024,0,.055,.095,.13,.05);
   shape(eye,0xffffff,-sign*.024-.025,.048,.1,.029,.035,.01);
   const brow=group(face,sign*.295,.32,.625);brow.rotation.y=sign*.37;brows.push(brow);
   arc(brow,hair,[[-.115,0,0],[0,.04,0],[.115,.003,0]],.032);
   for(let j=0;j<3;j++)shape(face,alt?0x723224:0xc16b49,sign*(.377+j*.045),-.156+(j%2)*.04,.591-j*.029,.014,.014,.012);
   if(alt){
     const rim=new T.TorusGeometry(.217,.018,10,42);
     shape(face,0xeab870,sign*.29,.044,.746,1,1,1,rim).rotation.y=sign*.31;
   }
  }
  if(alt)arc(face,0xf4c675,[[-.088,.05,.815],[0,.08,.815],[.088,.05,.815]],.018);
  shape(face,alt?0xab5b39:0xf19861,0,-.094,.688,.096,.083,.093);
  const mouth=group(face,0,-.292,.628);mouth.rotation.x=.44;
  const well=shape(mouth,0x57202b,0,0,0,1,1,.022);
  const tongue=shape(mouth,0xe67777,0,0,.018,.093,.025,.013);
  const teeth=shape(mouth,cream,0,0,.017,.126,.02,.013);
  const seam=arc(mouth,0x652432,[[-.19,.05,-.018],[0,-.033,.015],[.19,.05,-.018]],.019);
  shape(face,hair,0,.412,-.278,.833,.777,.607);
  if(alt){
    for(let i=0;i<11;i++){
      const t=-1.24+2.48*i/10;
      shape(face,hair,.74*Math.sin(t),.175+.644*Math.cos(t),.357-.33*t*t,.274,.262,.287);
    }
    shape(face,hair,-.4,1.108,-.28,.447,.426,.384);
    shape(face,trim,-.4,.904,-.25,.486,.101,.42);
  }else{
    shape(face,hair,0,.69,.073,.846,.462,.65);
    for(let i=0;i<5;i++){
      const u=(i-2);
      shape(face,hair,.254*u,.702+.052*u,.559-.076*u*u,.241,.32,.177).rotation.z=-.69;
    }
    for(const s of [-1,1]){
      shape(face,hair,s*.712,.29,-.078,.113,.325,.251);
      shape(face,hair,s*.614,-.212,-.391,.29,.619,.352);
    }
    shape(face,trim,.569,.593,.49,.136,.037,.042).rotation.z=.61;
  }
  const arm=group(root,1.005,-.874,.315);
  shape(arm,top,0,.354,0,.209,.56,.196);
  shape(arm,trim,0,.778,0,.21,.093,.2);
  const hand=group(arm,0,.996,0);
  shape(hand,skin,0,0,0,.186,.216,.12);
  for(let j=0;j<4;j++)shape(hand,skin,(j-1.5)*.092,.174,0,.05,.134+.045*Math.sin(j),.058).rotation.z=(1.5-j)*.16;
  shape(hand,skin,-.159,.023,.029,.07,.134,.073).rotation.z=.68;
  return {root,pose([smile,blink,jaw,brow,turn,tilt,wave]){
   face.rotation.set(.025,(turn-.5)*1.3,(tilt-.5)*.57,'YXZ');
   eyes.forEach(e=>e.scale.y=1-.947*blink);
   brows.forEach((b,i)=>{b.position.y=.262+.122*brow;b.rotation.z=(i-.5)*(.4-.6*brow)});
   const w=.106+.105*smile,h=.028+.106*jaw;
   seam.visible=jaw<.22;
   well.scale.set(w,h,.024);seam.scale.set(w*5.83,smile+.23,1);
   seam.position.y=.008;
   teeth.visible=jaw>.22;teeth.scale.set(w*.77,h*.205,.013);teeth.position.y=h*.52;
   tongue.visible=jaw>.25;tongue.position.y=-h*.5;tongue.scale.set(w*.62,h*.3,.014);
   arm.position.x=.82+.185*wave;
   arm.rotation.z=-2.94+wave*2.76;
   hand.rotation.z=(wave-.81)*2.71;
  }};
}

// Nova shares the expression language but has a separate articulated body.
export function nova(){
 const head=puppet(false);
 const face=head.root.children.find(o=>o.isGroup);
 const root=new T.Group();
 root.add(face);face.position.y=1.64;face.scale.setScalar(.69);
 const ink=0x303254, mint=0x2e9e96, seam=0x93ffda, skin=0xf4ad7a, shoe=0xfff2db;
 const torso=group(root,0,.55);
 const jacket=shape(torso,mint,0,0,0,.55,.72,.37);
 const collar=shape(torso,seam,0,.54,0,.32,.095,.29);
 shape(root,skin,0,1.16,0,.21,.27,.20);
 const belt=shape(torso,ink,0,-.49,0,.46,.21,.341);
 const limbs=[-1,1].map(s=>{
  const shoulder=group(torso,s*.46,.29);
  shape(shoulder,mint,0,-.225,0,.19,.4,.19);
  const elbow=group(shoulder,0,-.54);
  shape(elbow,ink,0,-.21,0,.138,.32,.142);
  shape(elbow,seam,0,-.412,0,.14,.066,.144);
  shape(elbow,skin,0,-.57,0,.139,.18,.135);
  shape(elbow,skin,-s*.105,-.55,.07,.069,.10,.061);
  const hip=group(root,s*.23,0);
  shape(hip,ink,0,-.34,0,.231,.52,.244);
  const knee=group(hip,0,-.79);
  shape(knee,ink,0,-.328,0,.172,.47,.182);
  shape(knee,seam,0,-.646,0,.16,.095,.162);
  shape(knee,shoe,0,-.8,.086,.196,.157,.313);
  shape(knee,mint,0,-.878,.086,.202,.093,.321);
  return {s,shoulder,elbow,hip,knee};
 });
 const bun=shape(face,0x522933,0,1,-.37,.43,.41,.45);
 return {root,pose(values,t,body){
   head.pose(values);
   const {waist,width,hair,move}=body;
   bun.visible=hair;
   const phase=t*Math.PI*2;
   const beat=Math.sin(phase), pulse=Math.sin(phase*2);
   const [stride,swing,lift,bend,twist]=[
    [0,0,0,0,0],[.43,.47,0,.46,.12],[.22,.28,.52,.29,.36],
    [.18,.6,1.8,.14,.24],[.35,.25,.18,.72,.2],[.08,.36,.73,.36,.48]
   ][move];
   torso.rotation.y=twist*beat;
   jacket.scale.x=.55*(width*.75+waist*.25);
   jacket.scale.z=.37*waist;
   belt.scale.set(.46*waist,.21,.341*waist);
   collar.rotation.y=-torso.rotation.y;
   for(const {s,shoulder,elbow,hip,knee} of limbs){
     const w=move===0&&s===1?values[6]:0;
     shoulder.position.x=s*.46*(width*.75+waist*.25);
     shoulder.rotation.x=s*swing*beat;
     shoulder.rotation.z=s*(.25+lift*(1+.23*pulse)+w*2.5);
     elbow.rotation.x=-.24-.32*lift;
     elbow.rotation.z=s*w*.42*beat;
     hip.rotation.x=-s*stride*beat-bend*.25;
     knee.rotation.x=bend*Math.max(0,s*pulse);
   }
 }};
}
