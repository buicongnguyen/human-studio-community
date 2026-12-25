/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The mouth for speech and song. Text becomes sounds, sounds become shapes, and neighbours mix: each sound pulls
// the mouth towards its shape, strongest in its own time and a little before and after. Lips that must meet
// (m, b, p) or touch the teeth (f, v) always do. How loud it is only opens the jaw; it never picks the shape.
import {hanzi} from './hanzi.js';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
export const shapes={
 P:{mouthPress:.55},
 F:{mouthRaise:.6,mouthPress:.15},
 S:{jawOpen:.03,mouthRaise:.3,mouthOpenLips:.25,mouthStretch:.3},
 C:{jawOpen:.06,mouthFunnel:.45,mouthPucker:.35},
 T:{jawOpen:.13,mouthOpenLips:.18},
 D:{jawOpen:.13,mouthOpenLips:.32,mouthRaise:.12},
 K:{jawOpen:.22,mouthOpenLips:.12},
 R:{jawOpen:.12,mouthFunnel:.12,mouthPucker:.4},
 A:{jawOpen:.72,mouthOpenLips:.12,mouthUpperUp:.12},
 E:{jawOpen:.42,mouthOpenLips:.2,mouthStretch:.32,mouthSmile:.1},
 I:{jawOpen:.14,mouthOpenLips:.28,mouthStretch:.5,mouthSmile:.22},
 O:{jawOpen:.5,mouthFunnel:.22,mouthPucker:.55},
 U:{jawOpen:.1,mouthPucker:.95},
 '@':{jawOpen:.3,mouthOpenLips:.15},
 _:{jawOpen:0}
};
/** What is being said and how strong a surprise is go along with the weights, out of sight. The natural face of a grown-up
 *  (live-face.js) makes a mouth and a tongue of its own from that; everybody else uses the weights. */
export const SAID=Symbol('said'),WIDE=Symbol('wide');
const tell=(mouth,said)=>Object.defineProperty(mouth,SAID,{value:{mouth,...said}}),songs=new WeakSet();
/** A song opens the jaw wider than talking. */
export const isSong=list=>songs.has(list);
export const names=[...new Set(Object.values(shapes).flatMap(s=>Object.keys(s)))];
const vowel=v=>'AEIOU@'.includes(v);
// The tongue makes these. The lips do what the neighbours do.
const LIPS={T:.12,K:.12,D:.45,R:.7,S:.75,C:1},JAW={T:.5,K:.4,D:.6,R:.6,S:1,C:.9};

// ---- Text to sounds. Rules first to last at each place; `^` is the start of a word and `$` its end.
const compile=list=>list.map(([from,to])=>[new RegExp(from,'y'),to]);
const read=(word,rules)=>{
 let out='';
 for(let i=0;i<word.length;){
  let hit=null;for(const [r,to] of rules){r.lastIndex=i;const m=r.exec(word);if(m&&m[0]){hit=[m[0].length,to];break}}
  if(hit){out+=hit[1];i+=hit[0]}else i++;
 }
 return out;
};
const V='[aeiouy]',C='[bcdfghjklmnpqrstvwxz]';
const common=[['[bpm]+','P'],['[fv]+','F'],['[szç]+','S'],['[tdnl]+','T'],['[kqgxc]+','K'],['r+','R'],['j','C'],['w','U'],['h','']];
const english={rules:compile([
 ['tion|sion','C@T'],['tch','C'],['igh','AI'],['eigh','EI'],['ough','O'],['augh','O'],['sch','SK'],['ch|sh','C'],['th','D'],['ph','F'],['wh','U'],['ck','K'],['ng','K'],['qu','KU'],
 ['(?<![a-z])kn','T'],['(?<![a-z])wr','R'],['mb(?![a-z])','P'],['gh',''],['dge|g(?=[eiy])','C'],['c(?=[eiy])','S'],['x','KS'],
 ['oo','U'],['ou','AU'],['ow(?![a-z])','OU'],['ow','AU'],['oi|oy','OI'],['ee|ea|ie','I'],['ai|ay|ei|ey','EI'],['au|aw','O'],['oa','OU'],['ue|ew|ui','U'],
 ['[eiu]r(?!'+V+')','@R'],['ar(?!'+V+')','AR'],['or(?!'+V+')','OR'],
 ['a(?='+C+'e(?![a-z]))','EI'],['i(?='+C+'e(?![a-z]))','AI'],['o(?='+C+'e(?![a-z]))','OU'],['u(?='+C+'e(?![a-z]))','U'],['e(?='+C+'e(?![a-z]))','I'],
 ["(?<=[a-z]{2})e(?![a-z'])",''],['(?<=^'+C+'{1,3})y$','AI'],['y(?=[aeiou])','I'],['o(?![a-z])','OU'],['a','A'],['e','E'],['[iy]','I'],['o','O'],['u','A'],...common]),
 words:{the:'D@',a:'@',to:'TU',you:'IU',your:'IOR',are:'AR',is:'IS',was:'UAS',of:'AF',one:'UAT',two:'TU',do:'TU',who:'U',we:'UI',he:'I',she:'CI',me:'PI',be:'PI',my:'PAI',i:'AI',says:'SES',said:'SET',have:'AF',love:'TAF',some:'SAP',come:'KAP',they:'DEI',there:'DER',what:'UAT',would:'UUT',could:'KUT',good:'KUT',mew:'PIU',together:'TUKEDR',today:'TUTEI',grandma:'KRTAPA',grandpa:'KRTPA',mom:'PAP',cookies:'KUKIS',course:'KORS',really:'RITI',big:'PIK',hello:'ETOU',morning:'PORTIK'}};
const french={rules:compile([
 ['eaux?|aux?','O'],['oin','UE'],['oi','UA'],['ou[xtsp]?(?![a-z])|ou','U'],['œu|eu','U'],['ch','C'],['ph','F'],['gn','T'],['qu','K'],['ill','I'],['th','T'],
 ['(?:om|on)(?!['+'aeiouyéèêmn'+'])s?','O'],['(?:am|an|em|en)(?![aeiouyéèêmn])','A'],['(?:ain|ein|in|im|yn|un|um)(?![aeiouyéèêmn])','E'],['ent(?![a-zé])','T'],
 ['ai|ei|[éèêë]','E'],['[gj](?=[eiyéèê])|j','C'],['c(?=[eiyéèê])','S'],['es?(?![a-zà-ÿ])',''],['[tdspxz]+(?![a-zà-ÿ])',''],['[aàâ]','A'],['e','@'],['[iyîï]','I'],['[oô]','O'],['[uùûü]','U'],...common]),words:{je:'C@',le:'T@',de:'T@',ne:'T@',que:'K@',et:'E',est:'E',les:'TE',des:'TE',mes:'PE',tu:'TU',vous:'FU',nous:'TU',merci:'PERSI'}};
const spanish={rules:compile([['ch','C'],['ll','I'],['qu','K'],['gu(?=[eiéí])','K'],['v','P'],['[gj](?=[eiéí])|j','K'],['c(?=[eiéí])','S'],['ñ','T'],['y(?=[aeiouáéíóú])','I'],['[aá]','A'],['[eé]','E'],['[iyí]','I'],['[oó]','O'],['[uúü]','U'],...common]),words:{}};
const portuguese={rules:compile([['ão|am(?![a-z])','AU'],['õe','OI'],['ch|x','C'],['[nl]h','T'],['qu(?=[eiéê])','K'],['gu(?=[eiéê])','K'],['ou','OU'],['[gj](?=[eiéí])|j','C'],['c(?=[eiéí])','S'],['es?(?![a-zà-ÿ])','I'],['o(?=s?(?![a-zà-ÿ]))','U'],['[aáàâã]','A'],['[eéê]','E'],['[iyí]','I'],['[oóôõ]','O'],['[uúü]','U'],...common]),words:{}};
// Tones away, but â ê ô ă ơ ư đ stay letters of their own.
const plain=w=>w.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g,'').normalize('NFC');
const vietnamese={prepare:plain,rules:compile([['ngh?','K'],['nh|tr|th','T'],['ch','C'],['kh|gh','K'],['ph','F'],['gi(?=[a-zăâêôơư])|gi','I'],['qu','KU'],['x','S'],['đ','T'],['[ươ]{2}','@'],['uô','UO'],['[iy]ê','IE'],['o(?=[aăe])','U'],['(?<=[aăâeêơ])[ou](?![a-zăâêôơư])','U'],['[aă]','A'],['â','@'],['[eê]','E'],['[iy]','I'],['[oô]','O'],['[ơư]','@'],['u','U'],...common]),words:{}};
const HEAD=['K','K','T','T','T','T','P','P','P','S','S','','C','C','C','K','T','P',''],HEART=['A','E','IA','IE','@','E','I@','IE','O','UA','UE','UE','IO','U','U@','UE','UI','IU','@','I','I'],TAIL='_KKKTTTTKPTTTPTPPSTSKSSKTPT';
const korean=c=>{const n=c.codePointAt(0)-0xac00;if(n<0||n>=11172)return '';const f=n%28;return HEAD[Math.floor(n/588)]+HEART[Math.floor(n%588/28)]+(f?({16:'P',17:'P',18:'P',26:'P',10:'P',14:'P',21:'K',1:'K',2:'K',24:'K'}[f]??'T'):'')};
const KANA={'あいうえお':['',''],'かきくけこがぎぐげご':'K','さしすせそざじずぜぞ':'S','たちつてとだぢづでど':'T','なにぬねの':'T','はひふへほ':'','ばびぶべぼぱぴぷぺぽ':'P','まみむめも':'P','らりるれろ':'T'},kana=new Map();
for(const [row,c] of Object.entries(KANA))[...row].forEach((k,i)=>kana.set(k,(k==='ふ'?'F':'しじち'.includes(k)?'C':typeof c==='string'?c:'')+'AIUEO'[i%5]));
for(const [k,v] of Object.entries({や:'IA',ゆ:'IU',よ:'IO',わ:'UA',を:'O',ん:'T',っ:'T',ゃ:'A',ゅ:'U',ょ:'O',ぁ:'A',ぃ:'I',ぅ:'U',ぇ:'E',ぉ:'O'}))kana.set(k,v);
/** The language of a line, from its letters. For Latin letters without marks the page decides. */
export function tongue(text,hint='en'){
 if(/[가-힣]/.test(text))return 'ko';if(/[ぁ-ヿ]/.test(text))return 'ja';if(/[一-鿿]/.test(text))return hint==='ja'?'ja':'zh';
 if(/[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text))return 'vi';
 if(/[ñ¿¡]/i.test(text))return 'es';if(/[ãõ]/i.test(text))return 'pt';if(/[œèêëàùûîç]|\b(je|tu|nous|vous|est|les)\b/i.test(text)&&hint!=='pt')return 'fr';
 return ['fr','es','pt','vi'].includes(hint)?hint:'en';
}
const latin={en:english,fr:french,es:spanish,pt:portuguese,vi:vietnamese};
/** The sounds of one word, as a string of shape letters. */
export function sounds(word,lang='en'){
 word=word.toLowerCase().normalize('NFC');
 if(/[가-힣ぁ-ヿ一-鿿]/.test(word)){
  let out='';
  for(const c of word){
   const k=c>='ァ'&&c<='ヶ'?String.fromCodePoint(c.codePointAt(0)-96):c;
   if(c==='ー'){out+=out.at(-1)??'';continue}
   if('ゃゅょぁぃぅぇぉ'.includes(k)&&/[IUE]$/.test(out))out=out.slice(0,-1);
   out+=korean(c)||kana.get(k)||(/[一-鿿]/.test(c)?hanzi(c):'');
  }
  return out;
 }
 const book=latin[lang]||english;word=word.replace(/[’]/g,"'").replace(/[^\p{L}']/gu,'');
 if(!word)return '';
 const bare=word.replace(/'/g,'');
 return book.words[bare]??(read(book.prepare?book.prepare(bare):bare,book.rules)||(/\p{L}/u.test(bare)?'@':''));
}

// ---- Sounds in time
// Words that hold an i or u although another vowel follows: vui, mùa, dịu, khuya; día; lua, dia, muito. The spelling tells.
const FALL={
 vi:(w,run,end)=>end&&/(?<!q)u[ai]$|(?<!g)i[au]$|y[au]$/.test(plain(w)),
 es:(w,run,end)=>end&&/[íú][aeo][sn]?$/.test(w),
 pt:(w,run,end)=>run==='UI'||end&&/[iu][aou]s?$/.test(w)&&!/[áéíóúâêôãõ]|[qg]u.s?$/.test(w)
};
/** For each sound how long it lasts: 0 a consonant, 1 the vowel that is held, .45 the short ones around it. An I or U in front of
 *  another vowel is the y or w of you, wake, yêu, hoa: short. In I, day, oh, now the second one is short. */
export function lasting(list,falls){
 const all=[...list],long=all.map(()=>0),last=all.map(vowel).lastIndexOf(true);
 for(let i=0,e;i<all.length;i=e+1){
  for(e=i;e<all.length&&vowel(all[e]);)e++;if(e===i)continue;
  let k=i;while(k<e-1&&'IU'.includes(all[k]))k++;if(e-i>1&&falls?.(all.slice(i,e).join(''),e>last))k=e-2;
  for(let j=i;j<e;j++)long[j]=j===k?1:.45;
 }
 return long;
}
/** The same without the y and w: the first vowel of a row is held, as the Studio always did it. The plain weights stay with that, so that
 *  children, and grown-ups without natural movement, do not change. A list has the sounds in this time as `plain`. */
const firstHeld=list=>[...list].map((v,i,all)=>!vowel(v)?0:i&&vowel(all[i-1])?.45:1);
const timed=rows=>{const make=long=>rows.flatMap(r=>lay(r.s,r.a,r.b,long(r)));return Object.assign(make(r=>r.long),{plain:make(r=>firstHeld(r.s))})};
/** The sounds of a word, and how long each lasts. A sign of Korean, Japanese or Chinese is a syllable and has a held vowel of its own. */
export function saying(word,lang='en'){
 const list=sounds(word,lang),w=word.toLowerCase().normalize('NFC').replace(/[^\p{L}]/gu,''),rule=FALL[lang];
 if(/[가-힣ぁ-ヿ一-鿿]/.test(word)){const signs=word.match(/.[ゃゅょぁぃぅぇぉャュョァィゥェォー]*/gu).map(c=>sounds(c,lang));if(signs.join('')===list)return [list,signs.flatMap(s=>lasting(s))]}
 return [list,lasting(list,rule&&((run,end)=>rule(w,run,end)))];
}
/** Put the sounds of a word between two moments. Consonants are short, also in a long sung word; the held vowel lasts. */
export function lay(list,from,to,long=lasting(list)){
 const all=[...list],D=to-from,cons=all.filter(v=>!vowel(v)).length,sum=long.reduce((a,b)=>a+b,0);
 const short=cons?Math.min(sum?.085:D/cons,(sum?.55:1)*D/cons):0;let left=D-cons*short,t=from;
 // The short part of a double vowel stays short, however long the note.
 const spans=long.map(l=>l===0?short:l<1?Math.min(.17,left*l/sum):0),rest=left-long.reduce((a,l,i)=>a+(l&&l<1?spans[i]:0),0),firsts=long.filter(l=>l===1).length;
 return all.map((v,i)=>{const d=long[i]===1?rest/firsts:spans[i],row={v,t,e:t+d};t+=d;return row});
}
/** A written line in `seconds`. With a recording, `curve` (50 loudness values a second) tells when somebody speaks. */
export function line(text,seconds,hint='en',curve=null){
 const lang=tongue(text,hint),rows=[];let at=0;
 for(const {0:w,index:c} of text.matchAll(/[^\s、。！？]+[、。！？]*/g)){
  const [s,long]=saying(w,lang);if(!s)continue;
  const size=[...s].reduce((a,v,i)=>a+(vowel(v)?vowel(s[i-1]||'')?.5:1:.42),0);
  rows.push({s,long,c,t:at,e:at+=size});at+=.08;
  if(/[,;:.!?…、。！？]$/.test(w)&&!curve)at+=1.1;
 }
 if(!rows.length)return [];
 const end=rows.at(-1).e;let when=x=>x/end*seconds;
 if(curve?.length){
  // Only the time in which a voice is heard counts.
  const sum=[0];for(const v of curve)sum.push(sum.at(-1)+(v>.1?1:.02));
  when=x=>{const goal=x/end*sum.at(-1);let a=0,b=sum.length-1;while(b-a>1){const m=a+b>>1;if(sum[m]<=goal)a=m;else b=m}return (a+(goal-sum[a])/((sum[b]-sum[a])||1))/50};
 }
 const words=rows.map(r=>({c:r.c,t:when(r.t),e:when(r.e)}));
 return Object.assign(timed(rows.map(({s,long},i)=>({s,long,a:words[i].t,b:words[i].e}))),{words});
}
/** The sounds of a song with a time for every word. `voice(t)` tells when the singer is heard: a caption often starts early. */
export function sung(words,lang='en',voice=null){
 const list=timed(words.map(({w,t,e})=>{
  let a=t,b=e;
  if(voice){while(a<e&&voice(a)<.1)a+=.02;while(b>a&&voice(b)<.1)b-=.02;if(b-a<.08){a=t;b=e}}
  const [s,long]=saying(w,lang);return {s,long,a,b};
 }));
 songs.add(list);return list;
}

// ---- The shape at a moment
const BEFORE=.09,AFTER=.1,near=(s,t)=>t<s.t?(s.t-t)/BEFORE:t>s.e?(t-s.e)/AFTER:0;
/** Weights by name. `loud` from 0 to 1 opens the jaw more or less; leave it out for even speech. */
export function shapeAt(said,t,loud=.55){
 const list=said.plain??said;
 const out=Object.fromEntries(names.map(n=>[n,0]));let jaw=0,lips=0,shut=0,kind;
 // Lists are in order of time: look only at the sounds around.
 let a=0,b=list.length;while(a<b){const m=a+b>>1;if(list[m].e<t-.35)a=m+1;else b=m}
 for(let i=a;i<list.length&&list[i].t<t+.35;i++){
  const s=list[i],d=near(s,t),pull=Math.exp(-((1.5*d)**1.7));
  // Round lips come early.
  const early='OUC'.includes(s.v)&&t<s.t?Math.exp(-((1.05*d)**1.7)):pull;
  const j=pull*(JAW[s.v]??1),l=early*(LIPS[s.v]??1);jaw+=j;lips+=l;
  for(const [n,v] of Object.entries(shapes[s.v]))out[n]+=v*(n==='jawOpen'?j:l);
  if('PF'.includes(s.v)){
   const mid=(s.t+s.e)/2,half=Math.max(.026,(s.e-s.t)/2-.01),k=smooth(1-(Math.abs(t-mid)-half)/.055);
   if(k>shut){shut=k;kind=s.v}
  }
 }
 // Far from any sound the mouth rests.
 jaw=Math.max(jaw,.6);lips=Math.max(lips,.6);
 const gate=smooth(loud/.1),open=gate*(.45+.7*clamp(loud)),wide=gate*(.8+.3*clamp(loud));
 for(const n of names){const v=out[n]/(n==='jawOpen'?jaw:lips);out[n]=clamp(v*(n==='jawOpen'?open:wide)*(1-shut)+(shut?(shapes[kind][n]||0)*shut:0))}
 return tell(out,{list:said,t,loud});
}
/** Any mixture of the shapes, for sound that nobody has written down. */
export function mix(parts){
 const out=Object.fromEntries(names.map(n=>[n,0]));
 for(const [v,w] of Object.entries(parts))for(const [n,x] of Object.entries(shapes[v]))out[n]+=x*w;
 for(const n of names)out[n]=clamp(out[n]);return tell(out,{parts});
}
/** Listens to unknown sound. Give it loudness in decibels for each step of `hz`; it answers with weights. */
export function listener(){
 let level=0,peak=.2,front=0,mean=null,spread=6,hiss=0,shut=0;
 return (bins,hz,dt=1/60)=>{
  const band=(a,b)=>{let s=0,n=0;for(let i=Math.max(1,Math.round(a/hz));i<=Math.min(bins.length-1,b/hz);i++,n++)s+=10**(bins[i]/10);return 10*Math.log10(s/(n||1)+1e-12)};
  const voice=band(250,3400),low=band(300,950),high=band(1500,2900),s=band(4200,8000),next=clamp((voice+72)/38);
  const k=r=>1-Math.exp(-dt/r);
  level+=(next-level)*k(next>level?.018:.05);peak=Math.max(level,peak-dt*.35);
  if(next>.15){
   // Voices and recordings differ, so compare with what was normal lately.
   const d=high-low;mean??=d;mean+=(d-mean)*k(2.5);spread+=(Math.abs(d-mean)*1.6-spread)*k(3);
   front+=(clamp((d-mean)/Math.max(3,spread),-1,1)-front)*k(.05);
  }
  hiss+=(clamp((s-Math.max(low,high)+2)/8)*(next>.08?1:0)-hiss)*k(.025);
  // A sudden gap after a clear voice: the lips have probably met.
  shut+=((level<.45*peak&&peak>.3?1:0)-shut)*k(.03);
  const o=smooth(level/.75)*(1-hiss),r=Math.max(0,-front),i=Math.max(0,front),parts={A:o*(1-.75*r-.7*i),O:o*r*.55,U:o*r*.4,E:o*i*.5,I:o*i*.35,S:hiss*.9},out=mix(parts);
  for(const n of names)out[n]*=1-shut;out.mouthPress=clamp(out.mouthPress+shut*.35);
  for(const v in parts)parts[v]*=1-shut;parts.P=shut;
  return {mouth:out,level};
 };
}

// ---- The rest of the face
const chance=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
/** Blinks at uneven times, quick to close and slower to open, now and then two in a row. */
export function blinkAt(t,seed=0){
 const every=3.4,one=(at)=>{const d=t-at;return d<0?smooth(1+d/.075):smooth(1-(d-.04)/.15)};let most=0;
 for(let c=Math.floor(t/every)-1;c<=Math.floor(t/every)+1;c++){const n=c+seed*57,at=(c+.15+.7*chance(n))*every;most=Math.max(most,one(at),chance(n+.5)<.15?one(at+.34):0)}
 return most;
}
/** Small life in brows and head, tied to the words: some of them are stressed. Values from -1 to 1. */
export function accentAt(words,t){
 let brow=0,nod=0;
 for(const [i,w] of words.entries()){
  if(t<w.t-.2||t>w.t+.75)continue;
  const p=chance(i+3);if(p<.62||w.e-w.t<.16)continue;
  const d=t-w.t,k=d<.1?smooth((d+.16)/.26):smooth(1-(d-.1)/.42);
  brow=Math.max(brow,k*(.45+.55*p));if(p>.78)nod=Math.max(nod,k);
 }
 return {brow,nod,sway:.6*Math.sin(.83*t)+.4*Math.sin(1.37*t+1.2)};
}
/** All face shapes by name, from the mouth and a feeling. Feelings use the whole face: cheeks lift the lower lids in
 *  a smile, surprise opens the eyes, worry draws the brows. Round lips and a wide open jaw leave less of a smile. */
export function living({mouth={},smile=0,brow=0,worry=0,wide=0,blink=0}){
 const m=n=>mouth[n]??0,s=smile*(1-.55*clamp(m('mouthPucker')+m('mouthFunnel')))*(1-.3*m('jawOpen')),awake=1-blink,cheek=.28*Math.max(0,s-.3)*awake,out={};
 for(const n of names)if(n!=='mouthSmile'&&n!=='mouthStretch')out[n]=m(n);
 Object.assign(out,{
  // Nobody smiles quite evenly.
  mouthSmileLeft:.78*s+m('mouthSmile'),mouthSmileRight:.73*s+m('mouthSmile'),mouthStretchLeft:m('mouthStretch'),mouthStretchRight:m('mouthStretch'),
  mouthFrownLeft:.4*worry*(1-m('jawOpen')),mouthFrownRight:.4*worry*(1-m('jawOpen')),
  browInnerUp:.5*brow+.6*worry,browOuterUpLeft:.62*brow+.3*wide,browOuterUpRight:.57*brow+.3*wide,browDownLeft:.22*worry,browDownRight:.22*worry,
  eyeBlinkLeft:blink,eyeBlinkRight:blink,eyeSquintLeft:cheek,eyeSquintRight:cheek,eyeWideLeft:.75*wide*awake,eyeWideRight:.75*wide*awake
 });
 for(const n in out)out[n]=clamp(out[n]);
 if(mouth[SAID])Object.defineProperty(out,SAID,{value:mouth[SAID]});if(wide)Object.defineProperty(out,WIDE,{value:wide});
 return out;
}
/** For checks and other programs: a shape with both sides of the face. */
export const both=v=>Object.fromEntries(Object.entries(shapes[v]).flatMap(([n,x])=>/Smile|Stretch/.test(n)?[[n+'Left',x],[n+'Right',x]]:[[n,x]]));
/** Every face shape that speech, song and feelings use. */
export const FACE=Object.keys(living({}));
