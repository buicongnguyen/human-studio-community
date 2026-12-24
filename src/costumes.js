/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The designs. Drawings are in shoulder widths: x from the middle, y from the shoulder down, and `h` is the
// length of the sweater. Sleeves and trousers are rings of colour: [where it starts, colour].
const box=(c,color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
const line=(c,color,width,...pts)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
const shape=(c,color,...pts)=>{c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const dot=(c,color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const star=(c,color,x,y,r)=>shape(c,color,...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,q=i%2?r*.42:r;return [x+q*Math.sin(a),y-q*Math.cos(a)]}));
const flower=(c,color,x,y,r)=>{for(let i=0;i<5;i++){const a=i*Math.PI*.4;dot(c,color,x+r*.62*Math.sin(a),y-r*.62*Math.cos(a),r*.46)}dot(c,'#f3cf62',x,y,r*.3)};
const buttons=(c,color,x,from,to,n,r=.055)=>{for(let i=0;i<n;i++)dot(c,color,x,from+(to-from)*i/(n-1),r)};

const GOLD='#d9a531',LEATHER='#4a2f20',WHITE='#f3f1ea';
const fur={color:'#f6f4ee',kind:'fur'};
// Velvet: deep red, with a soft light along the folds.
const VELVET='#a81420';
const glow=(c,x,y,r,h)=>{const g=c.createLinearGradient(x-r,0,x+r,0);g.addColorStop(0,'rgba(226,64,74,0)');g.addColorStop(.5,'rgba(226,64,74,.42)');g.addColorStop(1,'rgba(226,64,74,0)');c.fillStyle=g;c.fillRect(x-r,y,2*r,h)};
const velvet=(c,w,h)=>{c.fillStyle=VELVET;c.fillRect(0,0,w,h);for(let i=0;i<10;i++){const x=(i+.25)*w/10;glow(c,x,0,w*.03,h);c.fillStyle='rgba(70,4,14,.32)';c.fillRect(x+w*.042,0,w*.014,h)}};
// A little above the knee.
const skirtEnd=k=>{const hip=k.joint('LeftUpLeg').y;return hip-.64*(hip-k.joint('LeftLeg').y)};
export const costumes={
 hero:{label:'Superhero',legs:[[-1,'#17766f'],[.6,'#f0a63a']],shoes:'#f0a63a',
  top:{base:'#17766f',sleeve:[[-1,'#17766f'],[.72,'#f0a63a']],
   front(c,h){shape(c,'#5b3a9c',[-1.6,0],[1.6,0],[1.6,.42],[0,1.3],[-1.6,.42]);star(c,'#ffe9a8',0,.72,.36);line(c,'#f0a63a',.07,[-1.6,.42],[0,1.3],[1.6,.42])},back(c){}},
  extras:[{name:'cape',color:'#6a3fb5',make:k=>k.cape(4.1*k.s)},{name:'belt',color:'#f0a63a',make:k=>k.belt(k.waist,.2*k.s)},
   {name:'cuff-left',color:'#5b3a9c',make:k=>k.band('Left',.55*k.s,.09*k.s)},{name:'cuff-right',color:'#5b3a9c',make:k=>k.band('Right',.55*k.s,.09*k.s)}]},
 santa:{label:'Santa',legs:[[-1,'#b3202a'],[.74,'#221d1d']],shoes:'#221d1d',
  top:{base:'#b3202a',sleeve:[[-1,'#b3202a']],front(c,h){box(c,WHITE,-.13,0,.26,h);buttons(c,'#2b2323',0,.75,1.5,3)},back(){}},
  extras:[{name:'coat',color:'#b3202a',make:k=>k.skirt(k.waist,k.hem-.55*k.s,.12)},{name:'hem',...fur,make:k=>k.hemFur(k.hem-.55*k.s,.12,k.waist)},
   {name:'belt',color:'#221d1d',kind:'leather',make:k=>k.belt()},{name:'buckle',color:GOLD,kind:'metal',make:k=>k.buckle()},
   {name:'collar',...fur,make:k=>k.collar(.13*k.s)},{name:'cuff-left',...fur,make:k=>k.cuff('Left')},{name:'cuff-right',...fur,make:k=>k.cuff('Right')},
   {name:'hat',color:'#b3202a',make:k=>k.droop(k.dome(k.brow+.05*k.s,2.1*k.s,{point:.8}),k.scalp-.1*k.s,.85*k.s)},{name:'hat-fur',...fur,make:k=>k.headFur(k.brow+.05*k.s,.15*k.s)},
   {name:'pompom',...fur,make:k=>{const top=k.brow+2.15*k.s;return k.ball(.85*k.s,top-.527*k.s,k.skull.o.z-.21*k.s,.2*k.s,.14)}}],
  // Women wear a velvet dress. `edge` is how far below the shoulder it begins, in shoulder widths.
  dress:{edge:.42,under:'#7d141e',shoes:'#221d1d',
   top:{base:VELVET,sleeve:[[-1,VELVET]],front(c,h){for(const x of [-.62,.62]){glow(c,x*.75,0,.34,h);line(c,'#7a0d18',.022,[x,0],[x*.8,h])}glow(c,0,0,.2,h)},back(c,h){for(const x of [-.5,.5])glow(c,x,0,.3,h);line(c,'#7a0d18',.022,[0,0],[0,h])}},
   extras:[{name:'skirt',make:k=>k.party(skirtEnd(k),.36),draw:velvet},{name:'hem',...fur,make:k=>k.partyFur(skirtEnd(k),.36,.18*k.s)},
    {name:'rim',...fur,make:k=>k.rim(.13*k.s)},{name:'belt',color:'#1d1a1b',kind:'leather',make:k=>k.belt(k.waist,.27*k.s)},{name:'buckle',color:'#d5d7da',kind:'metal',make:k=>k.buckle(k.waist,.15*k.s,.16*k.s)},
    {name:'cuff-left',draw:velvet,make:k=>k.wrist('Left')},{name:'cuff-right',draw:velvet,make:k=>k.wrist('Right')},
    {name:'band',color:VELVET,make:k=>k.crown()},{name:'bow',color:VELVET,make:k=>k.bow()}]}},
 pirate:{label:'Pirate',legs:[[-1,'#ded3b8'],[.52,'#33241c']],shoes:'#33241c',
  top:{base:'#8f2430',sleeve:[[-1,'#8f2430'],[.76,GOLD],[.79,'#25304f']],
   front(c,h){shape(c,WHITE,[-.36,0],[.36,0],[.24,h],[-.24,h]);line(c,GOLD,.07,[-.42,0],[-.28,h]);line(c,GOLD,.07,[.42,0],[.28,h]);buttons(c,GOLD,-.52,.75,2.3,5);buttons(c,GOLD,.52,.75,2.3,5);line(c,'#c9c2b2',.03,[0,.4],[0,h]);line(c,LEATHER,.17,[-.9,.25],[.85,2.5])},
   back(c,h){line(c,LEATHER,.17,[.9,.25],[-.85,2.5]);line(c,GOLD,.05,[0,1.2],[0,h])}},
  extras:[{name:'coat',make:k=>k.skirt(k.waist,k.hem-1.1*k.s,.2,11),draw(x,w,h){x.fillStyle='#8f2430';x.fillRect(0,0,w,h);x.fillStyle=GOLD;x.fillRect(0,h*.93,w,h*.035);for(const u of [0,w-w*.045]){x.fillStyle=WHITE;x.fillRect(u,0,w*.045,h)}for(const u of [w*.045,w*.947]){x.fillStyle=GOLD;x.fillRect(u,0,w*.008,h)}}},
   {name:'belt',color:LEATHER,kind:'leather',make:k=>k.belt()},{name:'buckle',color:GOLD,kind:'metal',make:k=>k.buckle()},
   {name:'hat',color:'#2a2226',make:k=>k.dome(k.brow+.05*k.s,1.05*k.s)},{name:'brim',color:'#2a2226',make:k=>k.brim(k.brow+.06*k.s,.52*k.s,(th,d)=>k.s*d**1.2*(.42-.4*Math.cos(3*th)))},
   {name:'hat-band',color:GOLD,kind:'metal',make:k=>k.headband(k.brow+.13*k.s,.1*k.s,.035*k.s,.045*k.s)}]},
 chef:{label:'Chef',legs:[[-1,'#3b3d46']],shoes:'#26262a',
  top:{base:WHITE,sleeve:[[-1,WHITE],[.8,'#c23b3b'],[.83,WHITE]],front(c,h){line(c,'#c9c6bd',.035,[.42,.3],[.42,h]);buttons(c,'#2f2f36',-.36,.7,2,5,.065);buttons(c,'#2f2f36',.36,.7,2,5,.065);shape(c,'#c23b3b',[-.33,.2],[.33,.2],[.12,.55],[-.12,.55]);shape(c,'#a52f30',[-.1,.45],[.1,.45],[.17,.82],[-.17,.82])},back(){}},
  extras:[{name:'apron',make:k=>k.skirt(k.waist,k.hem-1.2*k.s,.07,10),draw(x,w,h){for(let i=0;i<24;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#f5f2ec':'#c8413f';x.fillRect(i*w/24,j*h/8,w/24+1,h/8+1)}}},
   {name:'belt',color:WHITE,make:k=>k.belt(k.waist,.16*k.s,.03*k.s)},{name:'hat-band',color:WHITE,make:k=>k.headband(k.brow+.25*k.s,.42*k.s,.03*k.s,.04*k.s)},{name:'hat',color:'#fbfaf5',make:k=>k.puff(k.brow+.44*k.s,1.05*k.s)}]},
 knight:{label:'Knight',legs:[[-1,'#8d949e'],[.45,'#c5ccd6'],[.53,'#8d949e']],shoes:'#8d949e',
  top:{base:'#8d949e',sleeve:[[-1,'#c5ccd6'],[.22,'#8d949e'],[.47,'#c5ccd6'],[.56,'#8d949e'],[.78,'#c5ccd6']],
   front(c,h){shape(c,'#e9ebee',[-.8,.2],[.8,.2],[.86,h],[-.86,h]);box(c,'#b72b33',-.13,.75,.26,1.25);box(c,'#b72b33',-.48,1.05,.96,.26);line(c,GOLD,.06,[-.8,.2],[-.86,h]);line(c,GOLD,.06,[.8,.2],[.86,h])},
   back(c,h){shape(c,'#e9ebee',[-.8,.1],[.8,.1],[.86,h],[-.86,h])}},
  extras:[{name:'tabard',make:k=>k.skirt(k.waist,k.hem-.85*k.s,.1),draw(x,w,h){x.fillStyle='#e9ebee';x.fillRect(0,0,w,h);x.fillStyle=GOLD;x.fillRect(0,h*.92,w,h*.04)}},
   {name:'belt',color:LEATHER,kind:'leather',make:k=>k.belt()},{name:'buckle',color:GOLD,kind:'metal',make:k=>k.buckle()},
   {name:'helmet',color:'#c3cad4',kind:'metal',make:k=>k.dome(k.brow,.8*k.s)},{name:'helmet-band',color:GOLD,kind:'metal',make:k=>k.headband(k.brow+.05*k.s,.14*k.s,.03*k.s,.045*k.s)},{name:'plume',color:'#b72b33',kind:'fur',make:k=>k.plume(k.brow,.8*k.s)}]},
 space:{label:'Astronaut',legs:[[-1,'#eef0f2'],[.5,'#e8792c'],[.55,'#eef0f2']],shoes:'#d5d9de',
  top:{base:'#eef0f2',sleeve:[[-1,'#eef0f2'],[.3,'#2f78c4'],[.36,'#eef0f2'],[.8,'#e8792c']],
   front(c,h){box(c,'#c9ced5',-.45,1.05,.9,.62);box(c,'#28344a',-.4,1.1,.8,.52);dot(c,'#e84e3c',-.23,1.24,.07);dot(c,'#f2c23a',0,1.24,.07);dot(c,'#4fc06a',.23,1.24,.07);box(c,'#7fd3ef',-.28,1.4,.56,.12);line(c,'#e8792c',.09,[-.75,.2],[-.62,h]);line(c,'#e8792c',.09,[.75,.2],[.62,h])},
   back(c,h){line(c,'#e8792c',.09,[-.75,.2],[-.62,h]);line(c,'#e8792c',.09,[.75,.2],[.62,h])}},
  extras:[{name:'ring',color:'#c3cad4',kind:'metal',make:k=>k.collar(.1*k.s)},{name:'belt',color:'#c9ced5',make:k=>k.belt(k.waist,.2*k.s)},{name:'pack',color:'#dfe3e8',make:k=>k.pack()},
   {name:'cuff-left',color:'#c3cad4',kind:'metal',make:k=>k.band('Left')},{name:'cuff-right',color:'#c3cad4',kind:'metal',make:k=>k.band('Right')}]},
 wolf:{label:'Wolf',legs:[[-1,'#6f7b92'],[.8,'#dfe3ea']],shoes:'#59647a',
  top:{base:'#6f7b92',sleeve:[[-1,'#6f7b92'],[.82,'#dfe3ea']],front(c,h){c.fillStyle='#dfe3ea';c.beginPath();c.ellipse(0,h*.62,.55,h*.42,0,0,7);c.fill()},back(){}},
  extras:[{name:'collar',color:'#dfe3ea',kind:'fur',make:k=>k.collar(.19*k.s)},{name:'cuff-left',color:'#dfe3ea',kind:'fur',make:k=>k.cuff('Left',.11*k.s)},{name:'cuff-right',color:'#dfe3ea',kind:'fur',make:k=>k.cuff('Right',.11*k.s)},
   {name:'ears',color:'#6f7b92',kind:'fur',make:k=>k.ears()},{name:'tail',color:'#6f7b92',kind:'fur',make:k=>k.tail()}]},
 angel:{label:'Angel',legs:[[-1,'#f4f2ec']],shoes:'#e8dcb4',
  top:{base:'#f7f5ef',sleeve:[[-1,'#f7f5ef'],[.84,GOLD]],front(c,h){line(c,'#8fc3e8',.24,[-.85,.25],[.7,2.6]);line(c,GOLD,.05,[-.98,.33],[.57,2.68])},back(c,h){line(c,'#8fc3e8',.24,[.85,.25],[-.7,2.6])}},
  extras:[{name:'robe',make:k=>k.skirt(k.waist,k.hem-1.5*k.s,.2,12),draw(x,w,h){x.fillStyle='#f7f5ef';x.fillRect(0,0,w,h);x.fillStyle=GOLD;x.fillRect(0,h*.93,w,h*.03)}},
   {name:'belt',color:GOLD,kind:'metal',make:k=>k.belt(k.waist,.12*k.s,.035*k.s)},{name:'wings',make:k=>k.wings(),draw(x,w,h){const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#bcd0ea');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#a9bdd8';x.lineWidth=5;x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()}},{name:'halo',color:'#ffd75e',kind:'glow',make:k=>k.halo()}]},
 kimono:{label:'Kimono',legs:[[-1,'#f1e6e4']],shoes:'#7c2b45',
  top:{base:'#c63a6b',sleeve:[[-1,'#c63a6b']],
   front(c,h){for(const [x,y] of [[-.75,.8],[.72,1.25],[-.6,1.7]])flower(c,'#fbd9e4',x,y,.17);shape(c,WHITE,[-.42,0],[.42,0],[0,1.05]);line(c,'#f6e3b6',.15,[.42,0],[-.35,1.75]);line(c,'#f6e3b6',.15,[-.42,0],[.02,1.05])},
   back(c,h){for(const [x,y] of [[-.5,.7],[.55,1],[0,1.5]])flower(c,'#fbd9e4',x,y,.2)}},
  extras:[{name:'robe',make:k=>k.skirt(k.waist,k.floor+.6*k.s,.025,14),draw(x,w,h){x.fillStyle='#c63a6b';x.fillRect(0,0,w,h);for(let i=0;i<16;i++)flower(x,'#fbd9e4',(i*.381966%1)*w,h*(.25+.62*(i/16)),h*.055);x.fillStyle='#f6e3b6';x.fillRect(0,h*.96,w,h*.04);x.fillRect(w*.035,0,w*.012,h)}},
   {name:'obi',color:GOLD,make:k=>k.belt(k.waist+.12*k.s,.62*k.s,.06*k.s)},{name:'cord',color:'#8a2546',make:k=>k.belt(k.waist+.12*k.s,.08*k.s,.1*k.s)},
   {name:'sleeve-left',color:'#c63a6b',make:k=>k.bell('Left')},{name:'sleeve-right',color:'#c63a6b',make:k=>k.bell('Right')}]},
 hoodie:{label:'Hoodie',legs:[[-1,'#3a4252']],shoes:'#eceff2',
  top:{base:'#e07b2e',sleeve:[[-1,'#e07b2e'],[.86,'#bd6222']],front(c,h){shape(c,'#cb6c26',[-.5,h-1.35],[.5,h-1.35],[.74,h-.72],[.74,h-.35],[-.74,h-.35],[-.74,h-.72]);line(c,'#b45d20',.03,[-.5,h-1.35],[-.74,h-.72]);line(c,'#b45d20',.03,[.5,h-1.35],[.74,h-.72]);line(c,'#fbf4ea',.05,[-.17,.42],[-.2,1.15]);line(c,'#fbf4ea',.05,[.17,.42],[.2,1.05]);box(c,'#bd6222',-1.5,h-.2,3,.3)},back(c,h){box(c,'#bd6222',-1.5,h-.2,3,.3)}},
  extras:[{name:'hood',color:'#e07b2e',make:k=>k.collar(.2*k.s)}]}
};
// Only for the women of the Studio. The family story knows the list above and nothing else.
const INK='#1b191d',SATIN='#f4f3f1';
const sheen=(c,x,y,r,h)=>{const g=c.createLinearGradient(x-r,0,x+r,0);g.addColorStop(0,'rgba(120,114,130,0)');g.addColorStop(.5,'rgba(120,114,130,.34)');g.addColorStop(1,'rgba(120,114,130,0)');c.fillStyle=g;c.fillRect(x-r,y,2*r,h)};
const lace=(ground='#201d22',thread='#4d4852')=>(c,w,h)=>{c.fillStyle=ground;c.fillRect(0,0,w,h);for(let j=0;j<9;j++)for(let i=0;i<12;i++){const x=(i+(j%2)/2)*w/12,y=(j+.5)*h/9;c.strokeStyle=thread;c.lineWidth=2;for(let k=0;k<5;k++){c.beginPath();c.arc(x+9*Math.sin(k*1.257),y-9*Math.cos(k*1.257),6,0,7);c.stroke()}}};
// Rabbit ears: white fur outside and pink inside. The middle of the picture is the back of the ear.
const rabbit=(c,w,h)=>{c.fillStyle='#fbf3f2';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f9c3d2');g.addColorStop(1,'#f08fb0');c.fillStyle=g;for(const x of [0,w]){c.beginPath();c.ellipse(x,h*.47,w*.17,h*.4,0,0,7);c.fill()}};
const PINK='#ee86ab';
const bunny=({main=INK,seam='#0c0b0e',under='#1d1b20',trim=main,ears=lace(),light=sheen})=>({edge:.42,under,shoes:main,
  top:{base:main,sleeve:[[-1,main]],front(c,h){for(const x of [-.45,.45]){light(c,x,0,.3,h);line(c,seam,.024,[x*1.35,0],[x*1.1,h])}},back(c,h){for(const x of [-.5,.5])light(c,x,0,.3,h);line(c,seam,.024,[0,0],[0,h])}},
  extras:[{name:'collar',color:SATIN,make:k=>k.choker(.3*k.s)},{name:'tie',color:trim,make:k=>k.tie()},
   {name:'cuff-left',color:SATIN,make:k=>k.wrist('Left',.74,.97,.05*k.s)},{name:'cuff-right',color:SATIN,make:k=>k.wrist('Right',.74,.97,.05*k.s)},
   {name:'band',color:trim,make:k=>k.crown(.09*k.s)},{name:'ears',draw:ears,make:k=>k.bunny()}]});
const blush=(c,x,y,r,h)=>{const g=c.createLinearGradient(x-r,0,x+r,0);g.addColorStop(0,'rgba(255,214,226,0)');g.addColorStop(.5,'rgba(255,214,226,.5)');g.addColorStop(1,'rgba(255,214,226,0)');c.fillStyle=g;c.fillRect(x-r,y,2*r,h)};
const women={
 bunny:{label:'Bunny',dress:bunny({}),colors:{
  ears:{label:'Pink ears',dress:bunny({trim:PINK,ears:rabbit})},
  pink:{label:'All pink',dress:bunny({main:PINK,seam:'#c95f86',under:'#e27a9f',ears:rabbit,light:blush})}}}
};
// A dancer with flying ribbons, after the heavenly maidens (tennyo) of Japanese pictures. An own design.
const dancer=({pale='#f4f8ff',main='#7fb6ea',deep='#3f78c4',gold='#d9b25f'}={})=>{
 const fade=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,deep);g.addColorStop(.35,main);g.addColorStop(1,pale);c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle=gold;for(const x of [0,w*.96])c.fillRect(x,0,w*.04,h)};
 const long=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);for(const [d,k] of [[0,pale],[.25,main],[.5,pale],[.75,main],[1,pale]])g.addColorStop(d,k);c.fillStyle=g;c.fillRect(0,0,w,h)};
 const petals=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,pale);g.addColorStop(.55,pale);g.addColorStop(1,main);c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<10;i++){const x=(i+.25)*w/10;c.fillStyle='rgba(60,80,130,.10)';c.fillRect(x,0,w*.018,h)}c.fillStyle=gold;c.fillRect(0,h*.955,w,h*.018)};
 const v=(k,x,y,z)=>k.hips.clone().set(x,y,z),behind=k=>k.waistBack();
 return {edge:.4,under:pale,shoes:pale,
  top:{base:pale,sleeve:[[-1,pale]],front(c,h){shape(c,main,[-.62,0],[0,1.15],[.62,0]);line(c,gold,.045,[-.62,0],[0,1.15],[.62,0]);for(const x of [-.5,.5])sheen(c,x,.6,.25,h)},back(c,h){for(const x of [-.4,.4])sheen(c,x,0,.25,h)}},
  extras:[{name:'skirt',make:k=>k.party(skirtEnd(k),.4),draw:petals},{name:'belt',color:deep,make:k=>k.belt(k.waist,.34*k.s)},{name:'cord',color:gold,kind:'metal',make:k=>k.belt(k.waist,.06*k.s,.075*k.s)},
   {name:'back-bow',color:deep,make:k=>k.loops(behind(k),{a:v(k,0,0,-1)},.55*k.s,'hips',.22)},
   ...[-1,1].map(e=>({name:'sash-'+(e<0?'right':'left'),draw:fade,make:k=>k.ribbon({from:behind(k).add(v(k,e*.08*k.s,-.06*k.s,-.05*k.s)),bone:'Hips',way:v(k,e*.3,-1,-.42),long:5.6*k.s,wide:.17*k.s,seed:e+2,points:17})})),
   ...[-1,1].map(e=>({name:'side-'+(e<0?'right':'left'),draw:fade,make:k=>k.ribbon({from:k.beltAt(e*1.15),bone:'Hips',way:v(k,e*.55,-1,-.1),side:v(k,0,0,1),long:3.6*k.s,wide:.09*k.s,seed:3*e+5})})),
   {name:'scarf',draw:long,sheer:.82,make:k=>k.scarf()},
   {name:'cuff-left',color:deep,make:k=>k.wrist('Left',.7,.92,.03*k.s)},{name:'cuff-right',color:deep,make:k=>k.wrist('Right',.7,.92,.03*k.s)},
   {name:'rim',color:gold,kind:'metal',make:k=>k.choker(.09*k.s)},
   {name:'band',color:deep,make:k=>k.crown(.07*k.s)},{name:'bow',color:deep,make:k=>k.bow(.36*k.s)},
   ...[-1,1].map(e=>({name:'hair-'+(e<0?'right':'left'),draw:fade,make:k=>k.ribbon({from:k.headBack(e),bone:'Head',way:v(k,e*.45,-1,-.6),long:2.9*k.s,wide:.07*k.s,seed:e+7,points:12})}))]};
};
women.ribbon={label:'Ribbon dancer',main:'Sky blue',dress:dancer(),colors:{
 cherry:{label:'Cherry blossom',dress:dancer({pale:'#fff5f8',main:'#f3a3be',deep:'#d0557f'})},
 night:{label:'Starry night',dress:dancer({pale:'#d9ddf5',main:'#5a63b8',deep:'#262a5e'})}}};
// Fighters and heroes in the manner of games, all of them own designs. Real garments, and what flies or shines is added.
const plain=(main,end=main)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,main);g.addColorStop(1,end);c.fillStyle=g;c.fillRect(0,0,w,h)};
const V=(k,x,y,z)=>k.hips.clone().set(x,y,z),both=f=>[-1,1].map(e=>f(e,e<0?'right':'left'));
// Two loose ends of a belt or a band.
const ends=(name,bone,from,way,long,wide,draw)=>both((e,side)=>({name:name+'-'+side,draw,make:k=>k.ribbon({from:from(k,e),bone,way:way(k,e),long:long*(e<0?1:.86)*k.s,wide:wide*k.s,seed:3*e+name.length,points:12})}));
const fall=(k,e)=>V(k,e*.32,-1,.12),fly=(k,e)=>V(k,e*.35,-.8,-.9);
const heroes={
 karate:{label:'Karate fighter',barefoot:true,extras:[{name:'belt',color:'#1c1b20',make:k=>k.belt(k.waist,.2*k.s,.07*k.s)},{name:'knot',color:'#1c1b20',make:k=>k.ball(0,k.waist,k.beltAt(0).z+.02*k.s,.13*k.s,0,'hips')},
  ...ends('belt','Hips',(k,e)=>k.beltAt(e*.08),fall,1.7,.09,plain('#1c1b20')),
  {name:'headband',color:'#2456b8',make:k=>k.headband(k.brow+.14*k.s,.2*k.s,.03*k.s,.03*k.s)},...ends('band','Head',(k,e)=>k.headBack(e*.35).setY(k.brow+.12*k.s),fly,3.4,.09,plain('#2456b8','#5f8fe6'))]},
 flame:{label:'Flame fighter',barefoot:true,extras:[{name:'belt',color:'#c8201c',make:k=>k.belt(k.waist,.2*k.s,.07*k.s)},{name:'knot',color:'#c8201c',make:k=>k.ball(0,k.waist,k.beltAt(0).z+.02*k.s,.13*k.s,0,'hips')},
  ...ends('belt','Hips',(k,e)=>k.beltAt(e*.08),fall,2,.1,plain('#c8201c','#f58a1f'))]},
 brawler:{label:'Street brawler',extras:[{name:'headband',color:'#f0ede6',make:k=>k.headband(k.brow+.14*k.s,.17*k.s,.03*k.s,.03*k.s)},...ends('band','Head',(k,e)=>k.headBack(e*.35).setY(k.brow+.12*k.s),fly,2.2,.08,plain('#f0ede6','#c9c4b8'))]},
 commando:{label:'Arena commando',extras:[{name:'belt',color:'#2a2822',kind:'leather',make:k=>k.belt(k.waist,.2*k.s,.05*k.s)},{name:'buckle',color:'#b9bcae',kind:'metal',make:k=>k.buckle()},
  {name:'beret-band',color:'#1f211b',kind:'leather',make:k=>k.headband(k.brow+.2*k.s,.09*k.s,.03*k.s,.04*k.s)},{name:'beret',color:'#7e2a2a',make:k=>{const y=k.brow+.24*k.s,high=k.scalp+.1*k.s-y,g=k.puff(y,high);for(let i=0;i<g.p.length;i+=3){const d=Math.min(1,(g.p[i+1]-y)/high),x=g.p[i]/k.s;g.p[i]-=.16*k.s*d;if(x<0)g.p[i+1]+=.3*k.s*d*x}return g}}]},
 swordsman:{label:'Fantasy swordsman',extras:[{name:'belt',color:LEATHER,kind:'leather',make:k=>k.belt()},{name:'buckle',color:'#cfd3da',kind:'metal',make:k=>k.buckle()},
  {name:'pauldron',color:'#aab2c0',kind:'metal',make:k=>k.pauldron()},{name:'wrap',color:'#b3262e',make:k=>k.choker(.42*k.s,.09*k.s)},
  ...ends('scarf','Spine2',(k,e)=>k.neckBack(e),(k,e)=>V(k,e*.25,-.75,-.75),6.2,.2,plain('#b3262e','#e0584f'))]},
 mage:{label:'Star mage',extras:[{name:'sash',color:GOLD,make:k=>k.belt(k.waist,.26*k.s,.06*k.s)},...ends('sash','Hips',(k,e)=>k.beltAt(e*.25),fall,3.4,.15,plain('#d9a531','#fff1c2')),
  {name:'hat',color:'#3a2c70',make:k=>k.droop(k.dome(k.brow+.05*k.s,2.6*k.s,{point:.85}),k.scalp+.3*k.s,.5*k.s)},{name:'brim',color:'#3a2c70',make:k=>k.brim(k.brow+.07*k.s,.75*k.s,(th,d)=>-.12*k.s*d*d+.05*k.s*d*Math.sin(3*th))},
  {name:'hat-band',color:GOLD,kind:'metal',make:k=>k.headband(k.brow+.16*k.s,.13*k.s,.035*k.s,.05*k.s)},
  {name:'veil',sheer:.8,draw(c,w,h){const g=c.createLinearGradient(0,0,0,h);for(const [d,q] of [[0,'#f3ecff'],[.25,'#8f7ad6'],[.5,'#f3ecff'],[.75,'#8f7ad6'],[1,'#f3ecff']])g.addColorStop(d,q);c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<26;i++)star(c,'#fff3b8',w*(.12+.76*(i*.381966%1)),h*(i+.5)/26,w*.05)},make:k=>k.scarf()}]}
};
women.kungfu={label:'Kung fu fighter',extras:[{name:'sash',color:'#e0b03e',make:k=>k.belt(k.waist,.3*k.s,.05*k.s)},...ends('sash','Hips',(k,e)=>k.beltAt(1.1+e*.12),(k,e)=>V(k,.45+e*.12,-1,.05),3.6,.13,plain('#e0b03e','#fbe7a8')),
 {name:'cuff-left',color:'#e0b03e',make:k=>k.wrist('Left',.62,.92,.03*k.s)},{name:'cuff-right',color:'#e0b03e',make:k=>k.wrist('Right',.62,.92,.03*k.s)},
 {name:'headband',color:'#c9372c',make:k=>k.crown(.08*k.s)},...ends('band','Head',(k,e)=>k.headBack(e),fly,3,.08,plain('#c9372c','#f08a6a'))]};
/** The keys of the costumes that only grown-ups have, with a file of garments. */
export const grown=[...Object.keys(heroes),'kungfu'];
// Grown-ups wear real garments (see garments.js) with these parts of the drawings above. The children of the story keep the
// drawings, which are cut for them.
export const garments={hero:['cape','belt'],santa:[],pirate:['belt','buckle'],chef:['apron','belt'],knight:['belt','buckle'],
 space:['pack'],wolf:['collar','cuff-left','cuff-right','ears','tail'],angel:['wings','halo'],kimono:[],hoodie:[]};
const TRIM='#d9a531',FELT='#2a2226';
const instead={kimono:[{name:'obi',color:GOLD,make:k=>k.belt(k.waist+.12*k.s,.62*k.s,.13*k.s)},{name:'cord',color:'#8a2546',make:k=>k.belt(k.waist+.12*k.s,.08*k.s,.17*k.s)}],
 pirate:[{name:'hat',color:FELT,make:k=>k.dome(k.brow+.05*k.s,.8*k.s)},{name:'brim',make:k=>k.tricorn(k.brow+.06*k.s,.75*k.s),draw(c,w,h){c.fillStyle=FELT;c.fillRect(0,0,w,h);c.fillStyle=TRIM;c.fillRect(0,h*.93,w,h*.07)}}],
 space:[{name:'ring',color:'#c3cad4',kind:'metal',make:k=>k.choker(.13*k.s,.13*k.s)}]};
export const extrasOf=name=>(heroes[name]||women[name])?.extras??[...costumes[name].extras.filter(e=>garments[name].includes(e.name)),...instead[name]||[]];
export const costumesFor=family=>({...costumes,...heroes,...family==='female'&&women});
