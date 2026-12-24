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
   {name:'pompom',...fur,make:k=>{const top=k.brow+2.15*k.s;return k.ball(.85*k.s,top-.527*k.s,k.skull.o.z-.21*k.s,.2*k.s,.14)}}]},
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
