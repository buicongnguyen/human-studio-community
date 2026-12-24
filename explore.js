/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Op=0,gu=1,Bp=2;var na=1,kp=2,Yr=3,yi=0,_n=1,_t=2,Ws=0,jr=1,xu=2,yu=3,_u=4,zp=5;var Xs=100,Vp=101,Hp=102,Gp=103,Wp=104,Xp=200,qp=201,Yp=202,jp=203,Mu=204,bu=205,Zp=206,Kp=207,Jp=208,$p=209,Qp=210,em=211,tm=212,nm=213,im=214,Sl=0,wl=1,Tl=2,Ir=3,Al=4,El=5,Rl=6,Cl=7,Zl=0,sm=1,rm=2,_i=0,vu=1,Su=2,wu=3,Tu=4,Au=5,Eu=6,Ru=7,au="attached",om="detached",Cu=300,Yi=301,ds=302,ia=303,sa=304,Bn=1e3,Dn=1001,Pr=1002,It=1003,Zr=1004;var ra=1005;var Xt=1006,Kl=1007;var Mi=1008;var Tn=1009,Iu=1010,Pu=1011,Kr=1012,Jl=1013,ti=1014,Mn=1015,ni=1016,$l=1017,Ql=1018,qs=1020,Lu=35902,Nu=35899,Uu=1021,Du=1022,zn=1023,ui=1026,bi=1027,ec=1028,tc=1029,ps=1030,nc=1031;var ic=1033,oa=33776,aa=33777,la=33778,ca=33779,sc=35840,rc=35841,oc=35842,ac=35843,lc=36196,cc=37492,hc=37496,uc=37488,fc=37489,ha=37490,dc=37491,pc=37808,mc=37809,gc=37810,xc=37811,yc=37812,_c=37813,Mc=37814,bc=37815,vc=37816,Sc=37817,wc=37818,Tc=37819,Ac=37820,Ec=37821,Rc=36492,Cc=36494,Ic=36495,Pc=36283,Lc=36284,ua=36285,Nc=36286,am=2200,lm=2201,cm=2202,Ds=2300,Fs=2301,bl=2302,lu=2303,Ns=2400,Us=2401,Ro=2402,Uc=2500,hm=2501,Fu=0,fa=1,Jr=2,um=3200;var da=0,fm=1,ji="",St="srgb",gn="srgb-linear",Co="linear",gt="srgb";var vl=7680;var dm=519,pm=512,mm=513,gm=514,Ou=515,xm=516,ym=517,Bu=518,ku=519,zu=35044;var Vu="300 es",Fn=2e3,Lr=2001;function Kx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Jx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jx.Float16Array=Float16Array);function $x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _m(){let n=Nr("canvas");return n.style.display="block",n}var jd={},Ur=null;function Io(...n){let e="THREE."+n.shift();Ur?Ur("log",e,...n):console.log(e,...n)}function Mm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=Mm(n);let e="THREE."+n.shift();if(Ur)Ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=Mm(n);let e="THREE."+n.shift();if(Ur)Ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function On(...n){let e=n.join(" ");e in jd||(jd[e]=!0,Ve(...n))}function bm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vm={[Sl]:Sl,[Tl]:Rl,[Al]:Al,[Ir]:El,[wl]:wl,[Rl]:Tl,[Cl]:Cl,[El]:Ir},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,Ao=Math.PI/180,Os=180/Math.PI;function vi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Hu(n,e){return(n%e+e)%e}function Qx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ey(n,e,t){return n!==e?(t-n)/(e-n):0}function Eo(n,e,t){return(1-t)*n+t*e}function ty(n,e,t,i){return Eo(n,e,1-Math.exp(-t*i))}function ny(n,e=1){return e-Math.abs(Hu(n,e*2)-e)}function iy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ry(n,e){return n+Math.floor(Math.random()*(e-n+1))}function oy(n,e){return n+Math.random()*(e-n)}function ay(n){return n*(.5-Math.random())}function ly(n){n!==void 0&&(Zd=n);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cy(n){return n*Ao}function hy(n){return n*Os}function uy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fy(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function pa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function dy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*h,a*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Wu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var se={DEG2RAD:Ao,RAD2DEG:Os,generateUUID:vi,clamp:ot,euclideanModulo:Hu,mapLinear:Qx,inverseLerp:ey,lerp:Eo,damp:ty,pingpong:ny,smoothstep:iy,smootherstep:sy,randInt:ry,randFloat:oy,randFloatSpread:ay,seededRandom:ly,degToRad:cy,radToDeg:hy,isPowerOfTwo:uy,ceilPowerOfTwo:fy,floorPowerOfTwo:pa,setQuaternionFromProperEuler:dy,normalize:Wu,denormalize:Gu},We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||c!==u||l!==d||h!==p){let g=c*u+l*d+h*p+f*_;g<0&&(u=-u,d=-d,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,c=c*m+u*a,l=l*m+d*a,h=h*m+p*a,f=f*m+_*a}else{c=c*m+u*a,l=l*m+d*a,h=h*m+p*a,f=f*m+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-a*d,e[t+2]=l*p+h*d+a*u-c*f,e[t+3]=h*p-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new G,Kd=new Ne,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],_=s[0],g=s[3],m=s[6],y=s[1],S=s[4],b=s[7],w=s[2],v=s[5],x=s[8];return r[0]=o*_+a*y+c*w,r[3]=o*g+a*S+c*v,r[6]=o*m+a*b+c*x,r[1]=l*_+h*y+f*w,r[4]=l*g+h*S+f*v,r[7]=l*m+h*b+f*x,r[2]=u*_+d*y+p*w,r[5]=u*g+d*S+p*v,r[8]=u*m+d*b+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dh=new Ze,Jd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function py(){let n={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gn]:{primaries:e,whitePoint:i,transfer:Co,toXYZ:Jd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Jd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),n}var it=py();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Nr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},my=0,kn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fh(s[o].image)):r.push(Fh(s[o]))}else r=Fh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var gy=0,Oh=new G,zt=class n extends $n{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Dn,s=Dn,r=Xt,o=Mi,a=zn,c=Tn,l=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=vi(),this.name="",this.source=new kn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Cu;zt.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,b=(d+1)/2,w=(m+1)/2,v=(h+u)/4,x=(f+_)/4,R=(p+g)/4;return S>b&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=v/i,r=x/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=v/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=R/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends $n{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new kn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Po=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ue=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,h,f,u,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,f,u,d,p,_,g)}set(e,t,i,s,r,o,a,c,l,h,f,u,d,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,p=a*h,_=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,_=l*f;t[0]=u+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,_=l*f;t[0]=u-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=a*h,_=a*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+_,t[1]=c*f,t[5]=_*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-_*f}else if(e.order==="XZY"){let u=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+_,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xy,e,yy)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),rs.crossVectors(i,Rn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),rs.crossVectors(i,Rn)),rs.normalize(),Wa.crossVectors(Rn,rs),s[0]=rs.x,s[4]=Wa.x,s[8]=Rn.x,s[1]=rs.y,s[5]=Wa.y,s[9]=Rn.y,s[2]=rs.z,s[6]=Wa.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],_=i[6],g=i[10],m=i[14],y=i[3],S=i[7],b=i[11],w=i[15],v=s[0],x=s[4],R=s[8],N=s[12],T=s[1],L=s[5],M=s[9],A=s[13],C=s[2],E=s[6],P=s[10],I=s[14],D=s[3],U=s[7],F=s[11],B=s[15];return r[0]=o*v+a*T+c*C+l*D,r[4]=o*x+a*L+c*E+l*U,r[8]=o*R+a*M+c*P+l*F,r[12]=o*N+a*A+c*I+l*B,r[1]=h*v+f*T+u*C+d*D,r[5]=h*x+f*L+u*E+d*U,r[9]=h*R+f*M+u*P+d*F,r[13]=h*N+f*A+u*I+d*B,r[2]=p*v+_*T+g*C+m*D,r[6]=p*x+_*L+g*E+m*U,r[10]=p*R+_*M+g*P+m*F,r[14]=p*N+_*A+g*I+m*B,r[3]=y*v+S*T+b*C+w*D,r[7]=y*x+S*L+b*E+w*U,r[11]=y*R+S*M+b*P+w*F,r[15]=y*N+S*A+b*I+w*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15],y=c*d-l*u,S=a*d-l*f,b=a*u-c*f,w=o*d-l*h,v=o*u-c*h,x=o*f-a*h;return t*(_*y-g*S+m*b)-i*(p*y-g*w+m*v)+s*(p*S-_*w+m*x)-r*(p*b-_*v+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=t*a-i*o,S=t*c-s*o,b=t*l-r*o,w=i*c-s*a,v=i*l-r*a,x=s*l-r*c,R=h*_-f*p,N=h*g-u*p,T=h*m-d*p,L=f*g-u*_,M=f*m-d*_,A=u*m-d*g,C=y*A-S*M+b*L+w*T-v*N+x*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return e[0]=(a*A-c*M+l*L)*E,e[1]=(s*M-i*A-r*L)*E,e[2]=(_*x-g*v+m*w)*E,e[3]=(u*v-f*x-d*w)*E,e[4]=(c*T-o*A-l*N)*E,e[5]=(t*A-s*T+r*N)*E,e[6]=(g*b-p*x-m*S)*E,e[7]=(h*x-u*b+d*S)*E,e[8]=(o*M-a*T+l*R)*E,e[9]=(i*T-t*M-r*R)*E,e[10]=(p*v-_*b+m*y)*E,e[11]=(f*b-h*v-d*y)*E,e[12]=(a*N-o*L-c*R)*E,e[13]=(t*L-i*N+s*R)*E,e[14]=(_*S-p*w-g*y)*E,e[15]=(h*w-f*S+u*y)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,p=r*f,_=o*h,g=o*f,m=a*f,y=c*l,S=c*h,b=c*f,w=i.x,v=i.y,x=i.z;return s[0]=(1-(_+m))*w,s[1]=(d+b)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-b)*v,s[5]=(1-(u+m))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(p+S)*x,s[9]=(g-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),c=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let l=1/o,h=1/a,f=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,t.setFromRotationMatrix(Yn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Fn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Fn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Lr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fn,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Fn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Lr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},gr=new G,Yn=new Ue,xy=new G(0,0,0),yy=new G(1,1,1),rs=new G,Wa=new G,Rn=new G,Qd=new Ue,ep=new Ne,vn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ep.setFromEuler(this),this.setFromQuaternion(ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_y=0,tp=new G,xr=new Ne,Ni=new Ue,Xa=new G,go=new G,My=new G,by=new Ne,np=new G(1,0,0),ip=new G(0,1,0),sp=new G(0,0,1),rp={type:"added"},vy={type:"removed"},yr={type:"childadded",child:null},Bh={type:"childremoved",child:null},kh=!0,zh=!0,Pt=class n extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new vn,i=new Ne,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ze}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=kh,this.matrixWorldAutoUpdate=zh,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(sp,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xa.copy(e):Xa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(go,Xa,this.up):Ni.lookAt(Xa,go,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ni),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rp),yr.child=e,this.dispatchEvent(yr),yr.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vy),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rp),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,My),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,by,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh=e}};Pt.DEFAULT_UP=new G(0,1,0);var en=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sy={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new en;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Vh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Hu(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Vh(o,r,e+1/3),this.g=Vh(o,r,e),this.b=Vh(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=St){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let i=Sm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return it.workingToColorSpace(ln.copy(this),e),Math.round(ot(ln.r*255,0,255))*65536+Math.round(ot(ln.g*255,0,255))*256+Math.round(ot(ln.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=St){it.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Rs),jn.s===0&&(jn.h=Rs.h),Rs.s===0&&(Rs.h=jn.h);let i=Eo(jn.h,Rs.h,t),s=Eo(jn.s,Rs.s,t),r=Eo(jn.l,Rs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Pe;Pe.NAMES=Sm;var No=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Uo=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new G,Ui=new G,Hh=new G,Di=new G,_r=new G,Mr=new G,op=new G,Gh=new G,Wh=new G,Xh=new G,qh=new lt,Yh=new lt,jh=new lt,Do=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zn.subVectors(s,t),Ui.subVectors(i,t),Hh.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(Ui),c=Zn.dot(Hh),l=Ui.dot(Ui),h=Ui.dot(Hh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return qh.setScalar(0),Yh.setScalar(0),jh.setScalar(0),qh.fromBufferAttribute(e,t),Yh.fromBufferAttribute(e,i),jh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qh,r.x),o.addScaledVector(Yh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),Ui.subVectors(e,t),Zn.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),Zn.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,i),Mr.subVectors(r,i),Gh.subVectors(e,i);let c=_r.dot(Gh),l=Mr.dot(Gh);if(c<=0&&l<=0)return t.copy(i);Wh.subVectors(e,s);let h=_r.dot(Wh),f=Mr.dot(Wh);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(_r,o);Xh.subVectors(e,r);let d=_r.dot(Xh),p=Mr.dot(Xh);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(Mr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return op.subVectors(r,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(op,a);let m=1/(g+_+u);return o=_*m,a=u*m,t.copy(i).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xo),Ya.subVectors(this.max,xo),br.subVectors(e.a,xo),vr.subVectors(e.b,xo),Sr.subVectors(e.c,xo),!Zh(wy,br,vr,Sr,Ya)))return!1;os.subVectors(vr,br),as.subVectors(Sr,vr),Cs.subVectors(br,Sr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Cs.z,Cs.y,os.z,0,-os.x,as.z,0,-as.x,Cs.z,0,-Cs.x,-os.y,os.x,0,-as.y,as.x,0,-Cs.y,Cs.x,0];return Zh(t,br,vr,Sr,Ya)?(ja.crossVectors(os,as),t=[ja.x,ja.y,ja.z],Zh(t,br,vr,Sr,Ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,qa=new tn,br=new G,vr=new G,Sr=new G,os=new G,as=new G,Cs=new G,xo=new G,Ya=new G,ja=new G,Is=new G,wy=[1,0,0,0,1,0,0,0,1];function Zh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ht=new G,Za=new We,Ty=0,Ee=class extends $n{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ty++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?Dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}};var us=class extends Ee{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fr=class extends Ee{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Ee{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ay=new tn,yo=new G,Kh=new G,cn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ay.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Kh)),this.expandByPoint(yo.copy(e.center).sub(Kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ey=0,Un=new Ue,Jh=new Pt,wr=new G,Cn=new tn,_o=new tn,li=new G,Ka=new G,Ja=new G,et=class n extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kx(e)?Fr:us)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Jh.lookAt(e),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,Cn.min),Ja.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Ka.addVectors(Cn.min,_o.min),Ja.addVectors(Cn.max,_o.max),Cn.expandByPoint(Ka),Cn.expandByPoint(Ja)):(Cn.expandByPoint(_o.min),Cn.expandByPoint(_o.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)li.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)li.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(e,l),li.add(wr)),s=Math.max(s,i.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ee(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new G,c[N]=new G;let h=new G,f=new G,u=new G,d=new We,p=new We,_=new We,g=new G,m=new G;function y(N,T,L){l[N]=l[T]=l[L]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let M=1/(p.x*_.y-_.x*p.y);isFinite(M)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(M),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(M),a[N].add(g),a[T].add(g),a[L].add(g),c[N].add(m),c[T].add(m),c[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,T=S.length;N<T;++N){let L=S[N],M=L.start,A=L.count;for(let C=M,E=Math.min(e.count,M+A);C<E;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new G,w=new G,v=new G,x=new G;function R(N){v.fromBufferAttribute(s,N),x.copy(v);let T=a[N];b.copy(T),b.sub(v.multiplyScalar(v.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),w.crossVectors(x,T);let M=w.dot(c[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,M)}for(let N=0,T=i.count;N<T;++N)l[N]&&R(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ee(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new Ee(u,h,f)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zu,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ap(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=vi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var mn=new G,Br=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ee(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.data.array)}},$h=new G,Ry=new G,Cy=new Ze,Jn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$h.subVectors(i,t).cross(Ry.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cy.getNormalMatrix(e),s=this.coplanarPoint($h).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Iy=0,xn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=jr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=bu,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new G,Qh=new G,$a=new G,Qa=new G,Qn=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Qh.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(Qh);let r=e.distanceTo(t)*.5,o=-this.direction.dot($a),a=Qa.dot(this.direction),c=-Qa.dot($a),l=Qa.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qh).addScaledVector($a,u),d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,g=t.z-o.z,m=i.x-o.x,y=i.y-o.y,S=i.z-o.z,b=Math.abs(c),w=Math.abs(l),v=Math.abs(h),x,R,N,T,L,M,A,C,E,P,I,D;if(b>=w&&b>=v?(N=c,M=f,E=p,D=m,c>=0?(x=l,R=h,T=u,L=d,A=_,C=g,P=y,I=S):(x=h,R=l,T=d,L=u,A=g,C=_,P=S,I=y)):w>=v?(N=l,M=u,E=_,D=y,l>=0?(x=h,R=c,T=d,L=f,A=g,C=p,P=S,I=m):(x=c,R=h,T=f,L=d,A=p,C=g,P=m,I=S)):(N=h,M=d,E=g,D=S,h>=0?(x=c,R=l,T=f,L=u,A=p,C=_,P=m,I=y):(x=l,R=c,T=u,L=f,A=_,C=p,P=y,I=m)),N===0)return null;let U=x/N,F=R/N,B=1/N,O=T-U*M,V=L-F*M,H=A-U*E,W=C-F*E,q=P-U*D,Z=I-F*D,Y=q*W-Z*H,te=O*Z-V*q,le=H*V-W*O;if(s){if(Y<0||te<0||le<0)return null}else if((Y<0||te<0||le<0)&&(Y>0||te>0||le>0))return null;let ie=Y+te+le;if(ie===0)return null;let ce=B*(Y*M+te*E+le*D);return(ie>0?ce<0:ce>0)?null:this.at(ce/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lp=new Ue,Ps=new Qn,el=new cn,cp=new G,tl=new G,nl=new G,il=new G,hp=new G,up=new G,fp=new G,sl=new We,rl=new We,ol=new We,eu=new lt,al=new lt,dp=new G,ll=new G,Kt=class extends Pt{constructor(e=new et,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){al.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(eu.fromBufferAttribute(o[l],t),a?al.addScaledVector(eu,f):al.addScaledVector(eu.sub(i),f))}i.add(al)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(el.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(el,cp)===null||Ps.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(lp.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(lp),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,w=S;b<w;b+=3){let v=a.getX(b),x=a.getX(b+1),R=a.getX(b+2);s=cl(this,m,e,i,l,h,f,v,x,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=a.getX(g),S=a.getX(g+1),b=a.getX(g+2);s=cl(this,o,e,i,l,h,f,y,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,w=S;b<w;b+=3){let v=b,x=b+1,R=b+2;s=cl(this,m,e,i,l,h,f,v,x,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=g,S=g+1,b=g+2;s=cl(this,o,e,i,l,h,f,y,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Py(n,e,t,i,s,r,o,a){let c;if(e.side===_n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===yi,a),c===null)return null;ll.copy(a),ll.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ll);return l<t.near||l>t.far?null:{distance:l,point:ll.clone(),object:n}}function cl(n,e,t,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,tl),n.getVertexAttribute("position",c,nl),n.getVertexAttribute("position",l,il);let h=Py(n,e,t,i,tl,nl,il,dp);if(h){let f=new G;Do.getBarycoord(dp,tl,nl,il,f),s&&(n.getVertexAttribute("uv",a,sl),n.getVertexAttribute("uv",c,rl),n.getVertexAttribute("uv",l,ol),h.uv=new We().addScaledVector(sl,f.x).addScaledVector(rl,f.y).addScaledVector(ol,f.z)),r&&(n.getVertexAttribute("uv1",a,sl),n.getVertexAttribute("uv1",c,rl),n.getVertexAttribute("uv1",l,ol),h.uv1=new We().addScaledVector(sl,f.x).addScaledVector(rl,f.y).addScaledVector(ol,f.z)),o&&(n.getVertexAttribute("normal",a,hp),n.getVertexAttribute("normal",c,up),n.getVertexAttribute("normal",l,fp),h.normal=new G().addScaledVector(hp,f.x).addScaledVector(up,f.y).addScaledVector(fp,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new G,materialIndex:0};Do.getNormal(tl,nl,il,u.normal),h.face=u,h.barycoord=f}return h}var Mo=new lt,pp=new lt,mp=new lt,gp=new lt,bo=new lt,hl=new G,tu=new cn,xp=new Ue,nu=new Qn,Ot=class extends Kt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=au,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hl),this.boundingBox.expandByPoint(hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hl),this.boundingSphere.expandByPoint(hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(s),e.ray.intersectsSphere(tu)!==!1&&(xp.copy(s).invert(),nu.copy(e.ray).applyMatrix4(xp),!(this.boundingBox!==null&&nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nu)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(bo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,bo),i.x=bo.x,i.y=bo.y,i.z=bo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===om?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;pp.fromBufferAttribute(s.attributes.skinIndex,e),mp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=mp.getComponent(r);if(o!==0){let a=pp.getComponent(r);gp.copy(Mo).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(gp,o)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends zt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=It,h=It,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yp=new Ue,Ly=new Ue,Fo=class n{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ly;yp.multiplyMatrices(a,t[r]),yp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new zr(t,e,e,zn,Mn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},zi=class extends Ee{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new Ue,_p=new Ue,ul=[],Mp=new tn,Ny=new Ue,vo=new Kt,So=new cn,Bs=class extends Kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ny)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),Mp.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Mp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),So.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),_p.multiplyMatrices(i,Tr),vo.matrixWorld=_p,vo.raycast(e,ul);for(let o=0,a=ul.length;o<a;o++){let c=ul[o];c.instanceId=r,c.object=this,t.push(c)}ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,ec,Mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new cn,Uy=new We(.5,.5),fl=new G,fs=class{constructor(e=new Jn,t=new Jn,i=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],S=r[13],b=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,m-p,w-y).normalize(),s[1].setComponents(l+o,d+h,m+p,w+y).normalize(),s[2].setComponents(l+a,d+f,m+_,w+S).normalize(),s[3].setComponents(l-a,d-f,m-_,w-S).normalize(),i)s[4].setComponents(c,u,g,b).normalize(),s[5].setComponents(l-c,d-u,m-g,w-b).normalize();else if(s[4].setComponents(l-c,d-u,m-g,w-b).normalize(),t===Fn)s[5].setComponents(l+c,d+u,m+g,w+b).normalize();else if(t===Lr)s[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Uy.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(fl.x=s.normal.x>0?e.max.x:e.min.x,fl.y=s.normal.y>0?e.max.y:e.min.y,fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bp=new Ue,Nl=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(bp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ks=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ul=new G,Dl=new G,vp=new Ue,wo=new Qn,dl=new cn,iu=new G,Sp=new G,zs=class extends Pt{constructor(e=new et,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ul.fromBufferAttribute(t,s-1),Dl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ul.distanceTo(Dl);e.setAttribute("lineDistance",new ut(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;vp.copy(s).invert(),wo.copy(e.ray).applyMatrix4(vp);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){let m=h.getX(_),y=h.getX(_+1),S=pl(this,e,wo,c,m,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(d),m=pl(this,e,wo,c,_,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){let m=pl(this,e,wo,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=pl(this,e,wo,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ul.fromBufferAttribute(a,s),Dl.fromBufferAttribute(a,r),t.distanceSqToSegment(Ul,Dl,iu,Sp)>i)return;iu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(iu);if(!(l<e.near||l>e.far))return{distance:l,point:Sp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var wp=new G,Tp=new G,Vr=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)wp.fromBufferAttribute(t,s),Tp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wp.distanceTo(Tp);e.setAttribute("lineDistance",new ut(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oo=class extends zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hr=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ap=new Ue,cu=new Qn,ml=new cn,gl=new G,Bo=class extends Pt{constructor(e=new et,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,e.ray.intersectsSphere(ml)===!1)return;Ap.copy(s).invert(),cu.copy(e.ray).applyMatrix4(Ap);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,_=d;p<_;p++){let g=l.getX(p);gl.fromBufferAttribute(f,g),Ep(gl,g,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,_=d;p<_;p++)gl.fromBufferAttribute(f,p),Ep(gl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ep(n,e,t,i,s,r,o){let a=cu.distanceSqToPoint(n);if(a<t){let c=new G;cu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends zt{constructor(e=[],t=Yi,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fi=class extends zt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends zt{constructor(e,t,i=ti,s,r,o,a=It,c=It,l,h=ui,f=1){if(h!==ui&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zo=class extends Vi{constructor(e,t=ti,i=Yi,s,r,o=It,a=It,c,l=ui){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vo=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hi=class n extends et{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function p(_,g,m,y,S,b,w,v,x,R,N){let T=b/x,L=w/R,M=b/2,A=w/2,C=v/2,E=x+1,P=R+1,I=0,D=0,U=new G;for(let F=0;F<P;F++){let B=F*L-A;for(let O=0;O<E;O++){let V=O*T-M;U[_]=V*y,U[g]=B*S,U[m]=C,l.push(U.x,U.y,U.z),U[_]=0,U[g]=0,U[m]=v>0?1:-1,h.push(U.x,U.y,U.z),f.push(O/x),f.push(1-F/R),I+=1}}for(let F=0;F<R;F++)for(let B=0;B<x;B++){let O=u+B+E*F,V=u+B+E*(F+1),H=u+(B+1)+E*(F+1),W=u+(B+1)+E*F;c.push(O,V,W),c.push(V,H,W),D+=6}a.addGroup(d,D,N),d+=D,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ho=class n extends et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new G,h=new We;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gr=class n extends et{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],g=i/2,m=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function y(){let b=new G,w=new G,v=0,x=(t-e)/i;for(let R=0;R<=r;R++){let N=[],T=R/r,L=T*(t-e)+e;for(let M=0;M<=s;M++){let A=M/s,C=A*c+a,E=Math.sin(C),P=Math.cos(C);w.x=L*E,w.y=-T*i+g,w.z=L*P,f.push(w.x,w.y,w.z),b.set(E,x,P).normalize(),u.push(b.x,b.y,b.z),d.push(A,1-T),N.push(p++)}_.push(N)}for(let R=0;R<s;R++)for(let N=0;N<r;N++){let T=_[N][R],L=_[N+1][R],M=_[N+1][R+1],A=_[N][R+1];(e>0||N!==0)&&(h.push(T,L,A),v+=3),(t>0||N!==r-1)&&(h.push(L,M,A),v+=3)}l.addGroup(m,v,0),m+=v}function S(b){let w=p,v=new We,x=new G,R=0,N=b===!0?e:t,T=b===!0?1:-1;for(let M=1;M<=s;M++)f.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),p++;let L=p;for(let M=0;M<=s;M++){let C=M/s*c+a,E=Math.cos(C),P=Math.sin(C);x.x=N*P,x.y=g*T,x.z=N*E,f.push(x.x,x.y,x.z),u.push(0,T,0),v.x=E*.5+.5,v.y=P*.5*T+.5,d.push(v.x,v.y),p++}for(let M=0;M<s;M++){let A=w+M,C=L+M;b===!0?h.push(C,C+1,A):h.push(C+1,C,A),R+=3}l.addGroup(m,R,b===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fl=class n extends et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new G,b=new G,w=new G;for(let v=0;v<t.length;v+=3)d(t[v+0],S),d(t[v+1],b),d(t[v+2],w),c(S,b,w,y)}function c(y,S,b,w){let v=w+1,x=[];for(let R=0;R<=v;R++){x[R]=[];let N=y.clone().lerp(b,R/v),T=S.clone().lerp(b,R/v),L=v-R;for(let M=0;M<=L;M++)M===0&&R===v?x[R][M]=N:x[R][M]=N.clone().lerp(T,M/L)}for(let R=0;R<v;R++)for(let N=0;N<2*(v-R)-1;N++){let T=Math.floor(N/2);N%2===0?(u(x[R][T+1]),u(x[R+1][T]),u(x[R][T])):(u(x[R][T+1]),u(x[R+1][T+1]),u(x[R+1][T]))}}function l(y){let S=new G;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(y),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let y=new G;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let b=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(b,1-w)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let S=o[y+0],b=o[y+2],w=o[y+4],v=Math.max(S,b,w),x=Math.min(S,b,w);v>.9&&x<.1&&(S<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,S){let b=y*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function p(){let y=new G,S=new G,b=new G,w=new G,v=new We,x=new We,R=new We;for(let N=0,T=0;N<r.length;N+=9,T+=6){y.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),v.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),R.set(o[T+4],o[T+5]),w.copy(y).add(S).add(b).divideScalar(3);let L=g(w);_(v,T+0,y,L),_(x,T+2,S,L),_(R,T+4,b,L)}}function _(y,S,b,w){w<0&&y.x===1&&(o[S]=y.x-1),b.x===0&&b.z===0&&(o[S]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Go=class n extends Fl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Wo=class n extends et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*u-o;for(let S=0;S<l;S++){let b=S*f-r;p.push(b,-y,0),_.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let S=y+l*m,b=y+l*(m+1),w=y+1+l*(m+1),v=y+1+l*m;d.push(S,b,v),d.push(b,w,v)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rp(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Ys(n[t]);for(let s in i)e[s]=i[s]}return e}function Rp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var wm={clone:Ys,merge:hn},Fy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fy,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Dy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new We().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ol=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xo=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bl=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function To(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function By(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Cp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function ky(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var pi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends pi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Us:r=e,a=2*t-i;break;case Ro:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Us:o=e,c=2*i-t;break;case Ro:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),_=p*p,g=_*p,m=-u*g+2*u*_-u*p,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,S=(-1-d)*g+(1.5+d)*_+.5*p,b=d*g-d*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+y*o[l+w]+S*o[c+w]+b*o[f+w];return r}},qo=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Vl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hl=class extends pi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),_=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*p;return r}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],g=o[c+p],m=d*u+p*2,y=f[m],S=f[m+1],b=e*u+p*2,w=h[b],v=h[b+1],x=Vy(i,t,y,w,s);r[p]=Tm(x,_,S,v,g)}return r}};function Tm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function zy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Vy(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Tm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=zy(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),To(e.settings)&&(i.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break;case lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;To(this.settings)&&(Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;To(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ye("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&$x(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let _=t[f+p];if(_!==t[u+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ip(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Fs;var Gi=class extends wn{constructor(e,t,i){super(e,t,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ds;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Yo.prototype.ValueTypeName="color";var Wi=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Wi.prototype.ValueTypeName="number";var Gl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ne.slerpFlat(r,0,o,l-a,o,l,c);return r}},ei=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};ei.prototype.ValueTypeName="quaternion";ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends wn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ds;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};mi.prototype.ValueTypeName="vector";var gi=class{constructor(e="",t=-1,i=[],s=Uc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Gy(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(wn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=By(c);c=Cp(c,1,h),l=Cp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Wi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return Yo;case"quaternion":return ei;case"bool":case"boolean":return Gi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Gy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hy(n.type);if(n.times===void 0){let i=[],s=[];ky(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),To(n.settings)&&(t.settings={inTangents:hs(n.settings.inTangents,Float32Array),outTangents:hs(n.settings.outTangents,Float32Array)}),t}var hi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Lp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Lp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Lp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new Wl,xi=class{constructor(e){this.manager=e!==void 0?e:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},hu=class extends Error{constructor(e,t){super(e),this.response=t}},Wr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:i,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Bi[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,_=0,g=new ReadableStream({start(m){y();function y(){f.read().then(({done:S,value:b})=>{if(S)m.close();else{_+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let v=0,x=h.length;v<x;v++){let R=h[v];R.onProgress&&R.onProgress(w)}m.enqueue(b),y()}},S=>{m.error(S)})}}});return new Response(g)}else throw new hu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{hi.add(`file:${e}`,l);let h=Bi[e];delete Bi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Bi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=new WeakMap,Xl=class extends xi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Ar.get(o);f===void 0&&(f=[],Ar.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Nr("img");function c(){h(),t&&t(this);let f=Ar.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),hi.remove(`image:${e}`);let u=Ar.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var jo=class extends xi{constructor(e){super(e)}load(e,t,i,s){let r=new zt,o=new Xl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Vs=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zo=class extends Vs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},su=new Ue,Np=new G,Up=new G,Xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(su,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xl=new G,yl=new Ne,ci=new G,Ko=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xl,yl,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,yl,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(xl,yl,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,yl,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new G,Dp=new We,Fp=new We,Wt=class extends Ko{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Fp),t.subVectors(Fp,Dp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uu=class extends Xr{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Jo=class extends Vs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fu=class extends Xr{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends Vs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends Ko{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends Xr{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ru=new WeakMap,Qo=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{ru.has(o)===!0?(s&&s(ru.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return hi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ru.set(c,l),hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});hi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=-90,Rr=1,qr=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Er,Rr,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Er,Rr,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Er,Rr,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Er,Rr,e,t);a.layers=this.layers,this.add(a);let c=new Wt(Er,Rr,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Er,Rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ql=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Ne.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Ne.multiplyQuaternionsFlat(e,o,e,t,e,i),Ne.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},qu="\\[\\]\\.:\\/",Wy=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",Xy="[^"+qu.replace("\\.","")+"]",qy=/((?:WC+[\/:])*)/.source.replace("WC",Yu),Yy=/(WCOD+)?/.source.replace("WCOD",Xy),jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),Zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),Ky=new RegExp("^"+qy+Yy+jy+Zy+"$"),Jy=["material","materials","bones","map"],_l=["__proto__","constructor","prototype"],pu=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wy,"")}static parseTrackName(e){let t=Ky.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(_l.includes(i)||_l.includes(t.objectIndex)||_l.includes(s)||_l.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=pu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ns,endingEnd:Ns};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=lm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case hm:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Uc:default:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===cm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===am){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(i?(s.endingStart=Us,s.endingEnd=Us):(e?s.endingStart=this.zeroSlopeAtStart?Us:Ns:s.endingStart=Ro,t?s.endingEnd=this.zeroSlopeAtEnd?Us:Ns:s.endingEnd=Ro),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let c=0,l=a.length;c!==l;++c)a[c]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=i,this}},$y=new Float32Array(1),ea=class extends $n{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let _=t&&t._propertyBindings[f].binding.parsedPath;p=new Yl(vt.create(i,d,_),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),c.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new qo(new Float32Array(2),new Float32Array(2),1,$y),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?gi.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip.get(a),l=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Uc),c!==void 0){let f=c.actionByRoot.get(r);if(f!==void 0&&f.blendMode===i)return f;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new jl(this,o,t,i);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?gi.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o of i.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var mu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var cs=new G,Ml=new Ue,ou=new Ue,ta=class extends Vr{constructor(e){let t=Em(e),i=new et,s=[],r=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}i.setAttribute("position",new ut(s,3)),i.setAttribute("color",new ut(r,3));let o=new ks({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Pe(255),c=new Pe(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,s=i.getAttribute("position");ou.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(Ml.multiplyMatrices(ou,a.matrixWorld),cs.setFromMatrixPosition(Ml),s.setXYZ(o,cs.x,cs.y,cs.z),Ml.multiplyMatrices(ou,a.parent.matrixWorld),cs.setFromMatrixPosition(Ml),s.setXYZ(o+1,cs.x,cs.y,cs.z),o+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Em(n){let e=[];n.isBone===!0&&e.push(n);for(let t=0;t<n.children.length;t++)e.push(...Em(n.children[t]));return e}function ju(n,e,t,i){let s=Qy(i);switch(t){case Uu:return n*e;case ec:return n*e/s.components*s.byteLength;case tc:return n*e/s.components*s.byteLength;case ps:return n*e*2/s.components*s.byteLength;case nc:return n*e*2/s.components*s.byteLength;case Du:return n*e*3/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case ic:return n*e*4/s.components*s.byteLength;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:case ac:return Math.max(n,16)*Math.max(e,8)/4;case sc:case oc:return Math.max(n,8)*Math.max(e,8)/2;case lc:case cc:case uc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:case ha:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Cc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ua:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qy(n){switch(n){case Tn:case Iu:return{byteLength:1,components:1};case Kr:case Pu:case ni:return{byteLength:2,components:1};case $l:case Ql:return{byteLength:2,components:4};case ti:case Jl:case Mn:return{byteLength:4,components:1};case Lu:case Nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n_(n){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(n.bindBuffer(h,c),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,r_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,h_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,f_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,g_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,x_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L_="gl_FragColor = linearToOutputTexel( gl_FragColor );",N_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,j_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,e1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,t1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,f1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,b1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,A1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,V1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,K1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,uM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_M=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,SM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,EM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,PM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,LM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,DM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:i_,alphahash_pars_fragment:s_,alphamap_fragment:r_,alphamap_pars_fragment:o_,alphatest_fragment:a_,alphatest_pars_fragment:l_,aomap_fragment:c_,aomap_pars_fragment:h_,batching_pars_vertex:u_,batching_vertex:f_,begin_vertex:d_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:g_,bumpmap_pars_fragment:x_,clipping_planes_fragment:y_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:M_,clipping_planes_vertex:b_,color_fragment:v_,color_pars_fragment:S_,color_pars_vertex:w_,color_vertex:T_,common:A_,defaultnormal_vertex:E_,displacementmap_pars_vertex:R_,displacementmap_vertex:C_,emissivemap_fragment:I_,emissivemap_pars_fragment:P_,colorspace_fragment:L_,colorspace_pars_fragment:N_,envmap_fragment:U_,envmap_common_pars_fragment:D_,envmap_pars_fragment:F_,envmap_pars_vertex:O_,envmap_physical_pars_fragment:j_,envmap_vertex:B_,fog_vertex:k_,fog_pars_vertex:z_,fog_fragment:V_,fog_pars_fragment:H_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:W_,lights_lambert_fragment:X_,lights_lambert_pars_fragment:q_,lights_pars_begin:Y_,lights_toon_fragment:Z_,lights_toon_pars_fragment:K_,lights_phong_fragment:J_,lights_phong_pars_fragment:$_,lights_physical_fragment:Q_,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:n1,lights_fragment_end:i1,lightprobes_pars_fragment:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:o1,logdepthbuf_pars_vertex:a1,logdepthbuf_vertex:l1,map_fragment:c1,map_pars_fragment:h1,map_particle_fragment:u1,map_particle_pars_fragment:f1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:g1,morphnormal_vertex:x1,morphtarget_pars_vertex:y1,morphtarget_vertex:_1,normal_fragment_begin:M1,normal_fragment_maps:b1,normal_pars_fragment:v1,normal_pars_vertex:S1,normal_vertex:w1,normalmap_pars_fragment:T1,clearcoat_normal_fragment_begin:A1,clearcoat_normal_fragment_maps:E1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:C1,opaque_fragment:I1,packing:P1,premultiplied_alpha_fragment:L1,project_vertex:N1,dithering_fragment:U1,dithering_pars_fragment:D1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:O1,shadowmap_pars_fragment:B1,shadowmap_pars_vertex:k1,shadowmap_vertex:z1,shadowmask_pars_fragment:V1,skinbase_vertex:H1,skinning_pars_vertex:G1,skinning_vertex:W1,skinnormal_vertex:X1,specularmap_fragment:q1,specularmap_pars_fragment:Y1,tonemapping_fragment:j1,tonemapping_pars_fragment:Z1,transmission_fragment:K1,transmission_pars_fragment:J1,uv_pars_fragment:$1,uv_pars_vertex:Q1,uv_vertex:eM,worldpos_vertex:tM,background_vert:nM,background_frag:iM,backgroundCube_vert:sM,backgroundCube_frag:rM,cube_vert:oM,cube_frag:aM,depth_vert:lM,depth_frag:cM,distance_vert:hM,distance_frag:uM,equirect_vert:fM,equirect_frag:dM,linedashed_vert:pM,linedashed_frag:mM,meshbasic_vert:gM,meshbasic_frag:xM,meshlambert_vert:yM,meshlambert_frag:_M,meshmatcap_vert:MM,meshmatcap_frag:bM,meshnormal_vert:vM,meshnormal_frag:SM,meshphong_vert:wM,meshphong_frag:TM,meshphysical_vert:AM,meshphysical_frag:EM,meshtoon_vert:RM,meshtoon_frag:CM,points_vert:IM,points_frag:PM,shadow_vert:LM,shadow_frag:NM,sprite_vert:UM,sprite_frag:DM},xa=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hi(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Ws});r.uniforms.tEquirect.value=t;let o=new Kt(s,r),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Xt),new qr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Kt(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Yi||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(n,e,t){return new xa(n,{minFilter:Mi,generateMipmaps:e,type:ni,colorSpace:gn,depthBuffer:t})}function Qr(n,e,t){return new di({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:_n,blending:Ws,depthTest:!1,depthWrite:!1})}function Rm(n){return Qr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cm(n){return Qr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var FM=256,Im=256,OM=512,Ju=class{constructor(e){this._cubeMapGenerator=new Bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(pa(6/r),16),FM),a=Math.min(2*o,Im),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=kc(o,!1,!1),i.texture.minFilter=Xt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=BM());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Yi||e.mapping===ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pa(s),Im),OM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function BM(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ie={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},wi={basic:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:hn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:hn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Pe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:hn([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:hn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:hn([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:hn([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:hn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:hn([Ie.lights,Ie.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};wi.physical={uniforms:hn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Fc={r:0,b:0,g:0},kM=new Ue,Km=new Ze;Km.set(-1,0,0,0,1,0,0,0,1);function zM(n,e,t,i,s,r){let o=new Pe(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,p=null;function _(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let x=v.mapping;(x===Yi||x===ds||x===ia||x===sa)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(w):v=e.get(v)}return v}function g(w){let v=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let R=w.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==R){let N=v.image;if(!(N&&(v.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Ju(n)),x.renderTarget=p.fromTexture(v,R,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=R}return x.renderTarget.texture}function m(w){let v=!1,x=_(w);x===null?S(o,a):x&&x.isColor&&(S(x,1),v=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,v){let x=_(v);x&&x.isCubeTexture?(l===void 0&&(l=new Kt(new Hi(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ys(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,N,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kM.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Km),l.material.toneMapped=it.getTransfer(x.colorSpace)!==gt,(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Kt(new Wo(2,2),new di({name:"BackgroundMaterial",uniforms:Ys(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function S(w,v){w.getRGB(Fc,Xu(n)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,v,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),a=v,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:m,addToRenderList:y,dispose:b}}function VM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,M,A,C,E){let P=!1,I=f(L,C,A,M);r!==I&&(r=I,l(r.object)),P=d(L,C,A,E),P&&p(L,C,A,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,b(L,M,A,C),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,M,A,C){let E=C.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let I=L.isInstancedMesh===!0?L.id:0,D=P[I];D===void 0&&(D={},P[I]=D);let U=D[A.id];U===void 0&&(U={},D[A.id]=U);let F=U[E];return F===void 0&&(F=u(c()),U[E]=F),F}function u(L){let M=[],A=[],C=[];for(let E=0;E<t;E++)M[E]=0,A[E]=0,C[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:A,attributeDivisors:C,object:L,attributes:{},index:null}}function d(L,M,A,C){let E=r.attributes,P=M.attributes,I=0,D=A.getAttributes();for(let U in D)if(D[U].location>=0){let B=E[U],O=P[U];if(O===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(O=L.instanceColor)),B===void 0||B.attribute!==O||O&&B.data!==O.data)return!0;I++}return r.attributesNum!==I||r.index!==C}function p(L,M,A,C){let E={},P=M.attributes,I=0,D=A.getAttributes();for(let U in D)if(D[U].location>=0){let B=P[U];B===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(B=L.instanceColor));let O={};O.attribute=B,B&&B.data&&(O.data=B.data),E[U]=O,I++}r.attributes=E,r.attributesNum=I,r.index=C}function _(){let L=r.newAttributes;for(let M=0,A=L.length;M<A;M++)L[M]=0}function g(L){m(L,0)}function m(L,M){let A=r.newAttributes,C=r.enabledAttributes,E=r.attributeDivisors;A[L]=1,C[L]===0&&(n.enableVertexAttribArray(L),C[L]=1),E[L]!==M&&(n.vertexAttribDivisor(L,M),E[L]=M)}function y(){let L=r.newAttributes,M=r.enabledAttributes;for(let A=0,C=M.length;A<C;A++)M[A]!==L[A]&&(n.disableVertexAttribArray(A),M[A]=0)}function S(L,M,A,C,E,P,I){I===!0?n.vertexAttribIPointer(L,M,A,E,P):n.vertexAttribPointer(L,M,A,C,E,P)}function b(L,M,A,C){_();let E=C.attributes,P=A.getAttributes(),I=M.defaultAttributeValues;for(let D in P){let U=P[D];if(U.location>=0){let F=E[D];if(F===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(F=L.instanceColor)),F!==void 0){let B=F.normalized,O=F.itemSize,V=e.get(F);if(V===void 0)continue;let H=V.buffer,W=V.type,q=V.bytesPerElement,Z=W===n.INT||W===n.UNSIGNED_INT||F.gpuType===Jl;if(F.isInterleavedBufferAttribute){let Y=F.data,te=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,le=F.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let ie=0;ie<U.locationSize;ie++)m(U.location+ie,Y.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ie=0;ie<U.locationSize;ie++)g(U.location+ie);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ie=0;ie<U.locationSize;ie++)S(U.location+ie,O/U.locationSize,W,B,te*q,(le+O/U.locationSize*ie)*q,Z)}else{if(F.isInstancedBufferAttribute){for(let Y=0;Y<U.locationSize;Y++)m(U.location+Y,F.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Y=0;Y<U.locationSize;Y++)g(U.location+Y);n.bindBuffer(n.ARRAY_BUFFER,H);for(let Y=0;Y<U.locationSize;Y++)S(U.location+Y,O/U.locationSize,W,B,O*q,O/U.locationSize*Y*q,Z)}}else if(I!==void 0){let B=I[D];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(U.location,B);break;case 3:n.vertexAttrib3fv(U.location,B);break;case 4:n.vertexAttrib4fv(U.location,B);break;default:n.vertexAttrib1fv(U.location,B)}}}}y()}function w(){N();for(let L in i){let M=i[L];for(let A in M){let C=M[A];for(let E in C){let P=C[E];for(let I in P)h(P[I].object),delete P[I];delete C[E]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let M=i[L.id];for(let A in M){let C=M[A];for(let E in C){let P=C[E];for(let I in P)h(P[I].object),delete P[I];delete C[E]}}delete i[L.id]}function x(L){for(let M in i){let A=i[M];for(let C in A){let E=A[C];if(E[L.id]===void 0)continue;let P=E[L.id];for(let I in P)h(P[I].object),delete P[I];delete E[L.id]}}}function R(L){for(let M in i){let A=i[M],C=L.isInstancedMesh===!0?L.id:0,E=A[C];if(E!==void 0){for(let P in E){let I=E[P];for(let D in I)h(I[D].object),delete I[D];delete E[P]}delete A[C],Object.keys(A).length===0&&delete i[M]}}}function N(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:R,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function HM(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function GM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let R=x===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==Mn&&!R&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:w,samples:v}}function WM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Jn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,S=y*4,b=m.clippingState||null;c.value=b,b=h(p,u,S,d);for(let w=0;w!==S;++w)b[w]=t[w];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=d+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,b=d;S!==_;++S,b+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Pm=256,XM=3,qM=20,Jm=256,$m=16,YM=3,jM=new G,ZM=new Pe,zc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=jM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(ZM));let g=new qr(i,s,h);return g.position.copy(a),g.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pm,pa(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===ds?this._setSize(e.image.length===0?Pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kc(e,!1,!1),i=Math.log2(e)-XM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=KM(),this._integrationMaterial=JM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$m);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-YM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Jm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$M());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function KM(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function JM(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$m}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $M(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function QM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ia||d===sa)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new xa(p.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ia||d===sa,_=d===Yi||d===ds;if(p||_){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new zc(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||_&&y&&c(y)?(i===null&&(i=new zc(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===ia?u.mapping=Yi:d===sa&&(u.mapping=ds),u}function c(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function eb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&On("WebGLRenderer: "+i+" extension not supported."),s}}}function tb(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,S=g.count>=65535?Fr:us,b=new S(Math.ceil(y/3)*6,1),w=b.array;if(_!==null){let x=_.array;m=_.version;for(let R=0,N=0;R<y;R+=3){let T=x[R+0],L=x[R+1],M=x[R+2];w[N++]=T,w[N++]=L,w[N++]=L,w[N++]=M,w[N++]=M,w[N++]=T}}else{m=g.version;for(let x=0,R=0;x<y;x+=3){let N=x+0,T=x+1,L=x+2;w[R++]=N,w[R++]=T,w[R++]=T,w[R++]=L,w[R++]=L,w[R++]=N}}b.version=m;let v=r.get(p);v&&e.remove(v),r.set(p,b)}function u(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function nb(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ib(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sb(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let N=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let b=a.attributes.position.count*S,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let v=new Float32Array(b*w*4*f),x=new Po(v,b,w,f);x.type=Mn,x.needsUpdate=!0;let R=S*4;for(let T=0;T<f;T++){let L=g[T],M=m[T],A=y[T],C=b*w*4*T;for(let E=0;E<L.count;E++){let P=E*R;d===!0&&(s.fromBufferAttribute(L,E),v[C+P+0]=s.x,v[C+P+1]=s.y,v[C+P+2]=s.z,v[C+P+3]=0),p===!0&&(s.fromBufferAttribute(M,E),v[C+P+4]=s.x,v[C+P+5]=s.y,v[C+P+6]=s.z,v[C+P+7]=0),_===!0&&(s.fromBufferAttribute(A,E),v[C+P+8]=s.x,v[C+P+9]=s.y,v[C+P+10]=s.z,v[C+P+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new We(b,w)},i.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function rb(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ob={[vu]:"LINEAR_TONE_MAPPING",[Su]:"REINHARD_TONE_MAPPING",[wu]:"CINEON_TONE_MAPPING",[Tu]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Ru]:"NEUTRAL_TONE_MAPPING",[Au]:"CUSTOM_TONE_MAPPING"};function ab(n,e,t,i,s,r){let o=new In(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new et;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let f=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Kt(h,f),d=new Hs(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,y=null,S=[],b=!1,w=performance.now();this.setSize=function(v,x){o.setSize(v,x),a!==null&&a.setSize(v,x),c!==null&&c.setSize(v,x);for(let R=0;R<S.length;R++){let N=S[R];N.setSize&&N.setSize(v,x)}},this.setEffects=function(v){S=v,b=S.length>0&&S[0].isRenderPass===!0;let x=o.width,R=o.height;S.length>0&&a===null&&(a=new In(x,R,{type:ni,depthBuffer:!1,stencilBuffer:!1}),c=new In(x,R,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&S.some(T=>T.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&l===null&&(l=new Vi(x,R),r===!0&&(l.format=bi,l.type=qs)),o.dispose(),o.depthTexture=N?l:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let T=0;T<S.length;T++){let L=S[T];L.setSize&&L.setSize(x,R),N&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(v,x){if(g||v.toneMapping===_i&&S.length===0)return!1;if(y=x,x!==null){let R=x.width,N=x.height;(o.width!==R||o.height!==N)&&this.setSize(R,N)}return b===!1&&v.setRenderTarget(o),m=v.toneMapping,v.toneMapping=_i,!0},this.hasRenderPass=function(){return b},this.end=function(v){v.toneMapping=m,g=!0;let x=performance.now(),R=(x-w)/1e3;w=x;let N=o,T=a;for(let L=0;L<S.length;L++){let M=S[L];M.enabled!==!1&&(M.render(v,T,N,R),M.needsSwap!==!1&&(N=T,T=T===a?c:a))}if(p!==v.outputColorSpace||_!==v.toneMapping){p=v.outputColorSpace,_=v.toneMapping,f.defines={},it.getTransfer(p)===gt&&(f.defines.SRGB_TRANSFER="");let L=ob[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,v.setRenderTarget(y),v.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Qm=new zt,eg=new Vi(1,1),tg=new zo(1),ng=new Po,ig=new Ll,sg=new ko,Lm=[],Nm=[],Um=new Float32Array(16),Dm=new Float32Array(9),Fm=new Float32Array(4);function eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hc(n,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function fb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Fm.set(i),n.uniformMatrix2fv(this.addr,!1,Fm),Yt(t,i)}}function db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Dm.set(i),n.uniformMatrix3fv(this.addr,!1,Dm),Yt(t,i)}}function pb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Um.set(i),n.uniformMatrix4fv(this.addr,!1,Um),Yt(t,i)}}function mb(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function _b(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Gc(n){return n.version===0&&(n.compareFunction=ku,n.needsUpdate=!0),n}function Sb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Gc(eg):r=Qm,t.setTexture2D(e||r,s)}function wb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ig,s)}function Tb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Gc(tg):r=sg,t.setTextureCube(e||r,s)}function Ab(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ng,s)}function Eb(n){switch(n){case 5126:return lb;case 35664:return cb;case 35665:return hb;case 35666:return ub;case 35674:return fb;case 35675:return db;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return xb;case 35669:case 35673:return yb;case 5125:return _b;case 36294:return Mb;case 36295:return bb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Rb(n,e){n.uniform1fv(this.addr,e)}function Cb(n,e){let t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function Ib(n,e){let t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function Pb(n,e){let t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function Lb(n,e){let t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nb(n,e){let t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ub(n,e){let t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Db(n,e){n.uniform1iv(this.addr,e)}function Fb(n,e){n.uniform2iv(this.addr,e)}function Ob(n,e){n.uniform3iv(this.addr,e)}function Bb(n,e){n.uniform4iv(this.addr,e)}function kb(n,e){n.uniform1uiv(this.addr,e)}function zb(n,e){n.uniform2uiv(this.addr,e)}function Vb(n,e){n.uniform3uiv(this.addr,e)}function Hb(n,e){n.uniform4uiv(this.addr,e)}function Gb(n,e,t){let i=this.cache,s=e.length,r=Hc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gc(eg):o=Qm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wb(n,e,t){let i=this.cache,s=e.length,r=Hc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ig,r[o])}function Xb(n,e,t){let i=this.cache,s=e.length,r=Hc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gc(tg):o=sg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qb(n,e,t){let i=this.cache,s=e.length,r=Hc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ng,r[o])}function Yb(n){switch(n){case 5126:return Rb;case 35664:return Cb;case 35665:return Ib;case 35666:return Pb;case 35674:return Lb;case 35675:return Nb;case 35676:return Ub;case 5124:case 35670:return Db;case 35667:case 35671:return Fb;case 35668:case 35672:return Ob;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return zb;case 36295:return Vb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return qb}}var $u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eb(t.type)}},Qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yb(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Om(n,e){n.seq.push(e),n.map[e.id]=e}function jb(n,e,t){let i=n.name,s=i.length;for(Zu.lastIndex=0;;){let r=Zu.exec(i),o=Zu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Om(t,l===void 0?new $u(a,n,e):new Qu(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new ef(a),Om(t,f)),t=f}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);jb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zb=37297,Kb=0;function Jb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var km=new Ze;function $b(n){it._getMatrix(km,it.workingColorSpace,n);let e=`mat3( ${km.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Co:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Jb(n.getShaderSource(e),a)}else return r}function Qb(n,e){let t=$b(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[vu]:"Linear",[Su]:"Reinhard",[wu]:"Cineon",[Tu]:"ACESFilmic",[Eu]:"AgX",[Ru]:"Neutral",[Au]:"Custom"};function tv(n,e){let t=ev[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oc=new G;function nv(){it.getLuminanceCoefficients(Oc);let n=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function sv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ga(n){return n!==""}function Vm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(ov,av)}function av(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tf(t)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(n){return n.replace(lv,cv)}function cv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hv={[na]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function uv(n){return hv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[ds]:"ENVMAP_MODE_REFRACTION"};function dv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pv={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[sm]:"ENVMAP_BLENDING_MIX",[rm]:"ENVMAP_BLENDING_ADD"};function mv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pv[n.combine]||"ENVMAP_BLENDING_NONE"}function gv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=uv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dv(t),f=mv(t),u=iv(t),d=sv(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(_=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?tt.tonemapping_pars_fragment:"",t.toneMapping!==_i?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Qb("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=tf(o),o=Vm(o,t),o=Hm(o,t),a=tf(a),a=Vm(a,t),a=Hm(a,t),o=Gm(o),a=Gm(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+o,S=m+g+a,b=Bm(s,s.VERTEX_SHADER,y),w=Bm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(T){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",M=s.getShaderInfoLog(b)||"",A=s.getShaderInfoLog(w)||"",C=L.trim(),E=M.trim(),P=A.trim(),I=!0,D=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,w);else{let U=zm(s,b,"vertex"),F=zm(s,w,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+U+`
`+F)}else C!==""?Ve("WebGLProgram: Program Info Log:",C):(E===""||P==="")&&(D=!1);D&&(T.diagnostics={runnable:I,programLog:C,vertexShader:{log:E,prefix:_},fragmentShader:{log:P,prefix:g}})}s.deleteShader(b),s.deleteShader(w),x=new $r(s,p),R=rv(s,p)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let R;this.getAttributes=function(){return R===void 0&&v(this),R};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Zb)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var xv=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sf(e),t.set(e,i)),i}},sf=class{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}};function yv(n){return n===ps||n===ha||n===ua}function _v(n,e,t,i,s,r){let o=new Lo,a=new nf,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,R,N,T,L,M){let A=T.fog,C=L.geometry,E=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||E,P),D=u[x.type],U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let F=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,B=F!==void 0?F.length:0,O=0;C.morphAttributes.position!==void 0&&(O=1),C.morphAttributes.normal!==void 0&&(O=2),C.morphAttributes.color!==void 0&&(O=3);let V,H,W,q;if(D){let Ce=wi[D];V=Ce.vertexShader,H=Ce.fragmentShader}else{V=x.vertexShader,H=x.fragmentShader;let Ce=a.getVertexShaderStage(x),Qe=a.getFragmentShaderStage(x);a.update(x,Ce,Qe),W=Ce.id,q=Qe.id}let Z=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),te=L.isInstancedMesh===!0,le=L.isBatchedMesh===!0,ie=!!x.map,ce=!!x.matcap,me=!!I,xe=me&&I.isPMREMTexture===!0,Te=!!x.aoMap,ue=!!x.lightMap,Ge=!!x.bumpMap&&x.wireframe===!1,Be=!!x.normalMap,bt=!!x.displacementMap,dt=!!x.emissiveMap,mt=!!x.metalnessMap,ft=!!x.roughnessMap,Lt=x.anisotropy>0,J=x.clearcoat>0,Rt=x.diffuseRoughness>0,ct=x.dispersion>0,At=x.retroreflectivity>0,_e=x.iridescence>0,Dt=x.sheen>0,Xe=x.transmission>0,Ke=Lt&&!!x.anisotropyMap,X=J&&!!x.clearcoatMap,k=J&&!!x.clearcoatNormalMap,$=J&&!!x.clearcoatRoughnessMap,fe=Rt&&!!x.diffuseRoughnessMap,he=_e&&!!x.iridescenceMap,Me=_e&&!!x.iridescenceThicknessMap,ve=Dt&&!!x.sheenColorMap,oe=Dt&&!!x.sheenRoughnessMap,ae=!!x.specularMap,be=!!x.specularColorMap,De=!!x.specularIntensityMap,j=Xe&&!!x.transmissionMap,re=Xe&&!!x.thicknessMap,de=!!x.gradientMap,ye=!!x.alphaMap,Ae=x.alphaTest>0,Re=!!x.alphaHash,qe=!!x.extensions,pe=_i;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(pe=n.toneMapping);let $e=xe?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ze={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:V,fragmentShader:H,defines:x.defines,customVertexShaderID:W,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:le,batchingColor:le&&L._colorsTexture!==null,instancing:te,instancingColor:te&&L.instanceColor!==null,instancingMorph:te&&L.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ie,matcap:ce,envMap:me,envMapMode:me&&I.mapping,envMapPMREM:xe,envMapMaxLod:xe?$e.length-1:null,envMapSize:xe?$e[0].width:null,aoMap:Te,lightMap:ue,bumpMap:Ge,normalMap:Be,displacementMap:bt,emissiveMap:dt,normalMapObjectSpace:Be&&x.normalMapType===fm,normalMapTangentSpace:Be&&x.normalMapType===da,packedNormalMap:Be&&x.normalMapType===da&&yv(x.normalMap.format),metalnessMap:mt,roughnessMap:ft,anisotropy:Lt,anisotropyMap:Ke,clearcoat:J,clearcoatMap:X,clearcoatNormalMap:k,clearcoatRoughnessMap:$,diffuseRoughness:Rt,diffuseRoughnessMap:fe,dispersion:ct,retroreflection:At,iridescence:_e,iridescenceMap:he,iridescenceThicknessMap:Me,sheen:Dt,sheenColorMap:ve,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:be,specularIntensityMap:De,transmission:Xe,transmissionMap:j,thicknessMap:re,gradientMap:de,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ae,alphaHash:Re,combine:x.combine,mapUv:ie&&d(x.map.channel),aoMapUv:Te&&d(x.aoMap.channel),lightMapUv:ue&&d(x.lightMap.channel),bumpMapUv:Ge&&d(x.bumpMap.channel),normalMapUv:Be&&d(x.normalMap.channel),displacementMapUv:bt&&d(x.displacementMap.channel),emissiveMapUv:dt&&d(x.emissiveMap.channel),metalnessMapUv:mt&&d(x.metalnessMap.channel),roughnessMapUv:ft&&d(x.roughnessMap.channel),anisotropyMapUv:Ke&&d(x.anisotropyMap.channel),clearcoatMapUv:X&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:k&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(x.sheenRoughnessMap.channel),specularMapUv:ae&&d(x.specularMap.channel),specularColorMapUv:be&&d(x.specularColorMap.channel),specularIntensityMapUv:De&&d(x.specularIntensityMap.channel),transmissionMapUv:j&&d(x.transmissionMap.channel),thicknessMapUv:re&&d(x.thicknessMap.channel),alphaMapUv:ye&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Be||Lt),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(ie||ye),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:O,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:ie&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:dt&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_t,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function _(x){let R=[];if(x.shaderID?R.push(x.shaderID):(R.push(x.customVertexShaderID),R.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)R.push(N),R.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(R,x),m(R,x)),R.push(x.customProgramCacheKey),R.join()}function g(x,R){x.push(R.precision),x.push(R.outputColorSpace),x.push(R.envMapMode),x.push(R.envMapPMREM),x.push(R.envMapMaxLod),x.push(R.envMapSize),x.push(R.mapUv),x.push(R.alphaMapUv),x.push(R.lightMapUv),x.push(R.aoMapUv),x.push(R.bumpMapUv),x.push(R.normalMapUv),x.push(R.displacementMapUv),x.push(R.emissiveMapUv),x.push(R.metalnessMapUv),x.push(R.roughnessMapUv),x.push(R.anisotropyMapUv),x.push(R.clearcoatMapUv),x.push(R.clearcoatNormalMapUv),x.push(R.clearcoatRoughnessMapUv),x.push(R.diffuseRoughnessMapUv),x.push(R.iridescenceMapUv),x.push(R.iridescenceThicknessMapUv),x.push(R.sheenColorMapUv),x.push(R.sheenRoughnessMapUv),x.push(R.specularMapUv),x.push(R.specularColorMapUv),x.push(R.specularIntensityMapUv),x.push(R.transmissionMapUv),x.push(R.thicknessMapUv),x.push(R.combine),x.push(R.fogExp2),x.push(R.sizeAttenuation),x.push(R.morphTargetsCount),x.push(R.numSunLights),x.push(R.numDirLights),x.push(R.numPointLights),x.push(R.numSpotLights),x.push(R.numSpotLightMaps),x.push(R.numHemiLights),x.push(R.numRectAreaLights),x.push(R.numSunLightShadows),x.push(R.numDirLightShadows),x.push(R.numPointLightShadows),x.push(R.numSpotLightShadows),x.push(R.numSpotLightShadowsWithMaps),x.push(R.numLightProbeGrids),x.push(R.shadowMapType),x.push(R.toneMapping),x.push(R.numClippingPlanes),x.push(R.numClipIntersection),x.push(R.depthPacking)}function m(x,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let R=u[x.type],N;if(R){let T=wi[R];N=wm.clone(T.uniforms)}else N=x.uniforms;return N}function S(x,R){let N=h.get(R);return N!==void 0?++N.usedTimes:(N=new gv(n,R,x,s),l.push(N),h.set(R,N)),N}function b(x){if(--x.usedTimes===0){let R=l.indexOf(x);l[R]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:v}}function Mv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function bv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,_,g,m){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function c(u,d,p,_,g,m,y){y.reversedDepth===!0&&(g=-g);let S=a(u,d,p,_,g,m);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(u,d,p,_,g,m){let y=a(u,d,p,_,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||bv),i.length>1&&i.sort(d||Xm),s.length>1&&s.sort(d||Xm)}function f(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function vv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new qm,n.set(i,[o])):s>=r.length?(o=new qm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Pe};break;case"SpotLight":t={position:new G,direction:new G,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function wv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Tv=0;function Av(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ev(n){let e=new Sv,t=wv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ue,o=new Ue;function a(l){let h=0,f=0,u=0,d=0,p=0,_=0,g=0,m=0,y=0,S=0,b=0,w=0,v=0,x=0,R=0,N=0;l.sort(Av);for(let L=0,M=l.length;L<M;L++){let A=l[L],C=A.color,E=A.intensity,P=A.distance,I=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ps?I=A.shadow.map.texture:I=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=C.r*E,f+=C.g*E,u+=C.b*E;else if(A.isSunLight){let D=e.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,F=t.get(A);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=I;let B=U.getViewportCount();for(let O=0;O<B;O++)i.sunShadowMatrix[_+O]=U.getMatrix(O),i.sunShadowCascade[_+O]=U._cascadeData[O];_+=B,p++}i.sun[d]=D,d++}else if(A.isDirectionalLight){let D=e.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,F=t.get(A);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.directionalShadow[g]=F,i.directionalShadowMap[g]=I,i.directionalShadowMatrix[g]=A.shadow.matrix,w++}i.directional[g]=D,g++}else if(A.isSpotLight){let D=e.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(C).multiplyScalar(E),D.distance=P,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[y]=D;let U=A.shadow;if(A.map&&(i.spotLightMap[R]=A.map,R++,U.updateMatrices(A),A.castShadow&&N++),i.spotLightMatrix[y]=U.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=I,x++}y++}else if(A.isRectAreaLight){let D=e.get(A);D.color.copy(C).multiplyScalar(E),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[S]=D,S++}else if(A.isPointLight){let D=e.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let U=A.shadow,F=t.get(A);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=A.shadow.matrix,v++}i.point[m]=D,m++}else if(A.isHemisphereLight){let D=e.get(A);D.skyColor.copy(A.color).multiplyScalar(E),D.groundColor.copy(A.groundColor).multiplyScalar(E),i.hemi[b]=D,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==b||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==v||T.numSpotShadows!==x||T.numSpotMaps!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=S,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+R-N,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=N,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=b,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=v,T.numSpotShadows=x,T.numSpotMaps=R,i.version=Tv++)}function c(l,h){let f=0,u=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let b=l[y];if(b.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(b.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function Ym(n){let e=new Ev(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Rv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ym(n),e.set(s,[a])):r>=o.length?(a=new Ym(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Pv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Lv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],jm=new Ue,ma=new G,Ku=new G;function Nv(n,e,t){let i=new fs,s=new We,r=new We,o=new lt,a=new Bl,c=new kl,l={},h=t.maxTextureSize,f={[yi]:_n,[_n]:yi,[_t]:_t},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Cv,fragmentShader:Iv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new et;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let m=this.type;this.render=function(v,x,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===kp&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let N=n.getRenderTarget(),T=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),M=n.state;M.setBlending(Ws),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let A=m!==this.type;A&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(E=>E.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,E=v.length;C<E;C++){let P=v[C],I=P.shadow;if(I===void 0){Ve("WebGLShadowMap:",P,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let D=I.getFrameExtents();s.multiply(D),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,I.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=U,I.map===null||A===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Yr){if(P.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new In(s.x,s.y,{format:ps,type:ni,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),I.map.texture.name=P.name+".shadowMap",I.map.depthTexture=new Vi(s.x,s.y,Mn),I.map.depthTexture.name=P.name+".shadowMapDepth",I.map.depthTexture.format=ui,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=It,I.map.depthTexture.magFilter=It}else P.isPointLight?(I.map=new xa(s.x),I.map.depthTexture=new zo(s.x,ti)):(I.map=new In(s.x,s.y),I.map.depthTexture=new Vi(s.x,s.y,ti)),I.map.depthTexture.name=P.name+".shadowMap",I.map.depthTexture.format=ui,this.type===na?(I.map.depthTexture.compareFunction=U?Bu:Ou,I.map.depthTexture.minFilter=Xt,I.map.depthTexture.magFilter=Xt):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=It,I.map.depthTexture.magFilter=It);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let F=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();P.isPointLight!==!0&&I.updateMatrices(P,R);let B=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:R.layers;for(let O=0;O<F;O++){let V=I.getCamera(O);if(P.isPointLight){let H=I.camera,W=I.matrix,q=P.distance||H.far;q!==H.far&&(H.far=q,H.updateProjectionMatrix()),ma.setFromMatrixPosition(P.matrixWorld),H.position.copy(ma),Ku.copy(H.position),Ku.add(Pv[O]),H.up.copy(Lv[O]),H.lookAt(Ku),H.updateMatrixWorld(),W.makeTranslation(-ma.x,-ma.y,-ma.z),jm.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),I._frustum.setFromProjectionMatrix(jm,H.coordinateSystem,H.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,O),n.clear();else{O===0&&(n.setRenderTarget(I.map),n.clear());let H=I.getViewport(O);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),M.viewport(o)}i=I.getFrustum(O),b(x,R,V,P,B,this.type)}I.isPointLightShadow!==!0&&this.type===Yr&&y(I,R),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(N,T,L)};function y(v,x){let R=e.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new In(s.x,s.y,{format:ps,type:ni}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(x,null,R,u,_,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(x,null,R,d,_,null)}function S(v,x,R,N){let T=null,L=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)T=L;else if(T=R.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let M=T.uuid,A=x.uuid,C=l[M];C===void 0&&(C={},l[M]=C);let E=C[A];E===void 0&&(E=T.clone(),C[A]=E,x.addEventListener("dispose",w)),T=E}if(T.visible=x.visible,T.wireframe=x.wireframe,N===Yr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let M=n.properties.get(T);M.light=R}return T}function b(v,x,R,N,T,L){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===Yr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let C=e.update(v),E=v.material;if(Array.isArray(E)){let P=C.groups;for(let I=0,D=P.length;I<D;I++){let U=P[I],F=E[U.materialIndex];if(F&&F.visible){let B=S(v,F,N,L);v.onBeforeShadow(n,v,x,R,C,B,U),n.renderBufferDirect(R,null,C,B,v,U),v.onAfterShadow(n,v,x,R,C,B,U)}}}else if(E.visible){let P=S(v,E,N,L);v.onBeforeShadow(n,v,x,R,C,P,null),n.renderBufferDirect(R,null,C,P,v,null),v.onAfterShadow(n,v,x,R,C,P,null)}}let A=v.children;for(let C=0,E=A.length;C<E;C++)b(A[C],x,R,N,T,L)}function w(v){v.target.removeEventListener("dispose",w);for(let R in l){let N=l[R],T=v.target.uuid;T in N&&(N[T].dispose(),delete N[T])}}}function Uv(n,e){function t(){let j=!1,re=new lt,de=null,ye=new lt(0,0,0,0);return{setMask:function(Ae){de!==Ae&&!j&&(n.colorMask(Ae,Ae,Ae,Ae),de=Ae)},setLocked:function(Ae){j=Ae},setClear:function(Ae,Re,qe,pe,$e){$e===!0&&(Ae*=pe,Re*=pe,qe*=pe),re.set(Ae,Re,qe,pe),ye.equals(re)===!1&&(n.clearColor(Ae,Re,qe,pe),ye.copy(re))},reset:function(){j=!1,de=null,ye.set(-1,0,0,0)}}}function i(){let j=!1,re=!1,de=null,ye=null,Ae=null;return{setReversed:function(Re){if(re!==Re){let qe=e.get("EXT_clip_control");Re?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),re=Re;let pe=Ae;Ae=null,this.setClear(pe)}},getReversed:function(){return re},setTest:function(Re){Re?Y(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(Re){de!==Re&&!j&&(n.depthMask(Re),de=Re)},setFunc:function(Re){if(re&&(Re=vm[Re]),ye!==Re){switch(Re){case Sl:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case Tl:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case El:n.depthFunc(n.GEQUAL);break;case Rl:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Re}},setLocked:function(Re){j=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,re&&(Re=1-Re),n.clearDepth(Re))},reset:function(){j=!1,de=null,ye=null,Ae=null,re=!1}}}function s(){let j=!1,re=null,de=null,ye=null,Ae=null,Re=null,qe=null,pe=null,$e=null;return{setTest:function(ze){j||(ze?Y(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(ze){re!==ze&&!j&&(n.stencilMask(ze),re=ze)},setFunc:function(ze,Ce,Qe){(de!==ze||ye!==Ce||Ae!==Qe)&&(n.stencilFunc(ze,Ce,Qe),de=ze,ye=Ce,Ae=Qe)},setOp:function(ze,Ce,Qe){(Re!==ze||qe!==Ce||pe!==Qe)&&(n.stencilOp(ze,Ce,Qe),Re=ze,qe=Ce,pe=Qe)},setLocked:function(ze){j=ze},setClear:function(ze){$e!==ze&&(n.clearStencil(ze),$e=ze)},reset:function(){j=!1,re=null,de=null,ye=null,Ae=null,Re=null,qe=null,pe=null,$e=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,S=null,b=null,w=null,v=null,x=null,R=new Pe(0,0,0),N=0,T=!1,L=null,M=null,A=null,C=null,E=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,D=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=D>=1):U.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=D>=2);let F=null,B={},O=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),H=new lt().fromArray(O),W=new lt().fromArray(V);function q(j,re,de,ye){let Ae=new Uint8Array(4),Re=n.createTexture();n.bindTexture(j,Re),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<de;qe++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(re+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Re}let Z={};Z[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(Ir),Be(!1),bt(gu),Y(n.CULL_FACE),ue(Ws);function Y(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function te(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function le(j,re){return j===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===re&&u[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),u[n.DRAW_FRAMEBUFFER]=re,u[n.READ_FRAMEBUFFER]=re,!0):u[j]===re?!1:(n.bindFramebuffer(j,re),u[j]=re,!0)}function ie(j){return j===n.FRAMEBUFFER&&(j=n.DRAW_FRAMEBUFFER),u[j]||null}function ce(j,re){let de=p,ye=!1;if(j){de=d.get(re),de===void 0&&(de=[],d.set(re,de));let Ae=j.textures;if(de.length!==Ae.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,qe=Ae.length;Re<qe;Re++)de[Re]=n.COLOR_ATTACHMENT0+Re;de.length=Ae.length,ye=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,ye=!0);ye&&n.drawBuffers(de)}function me(j){return _!==j?(n.useProgram(j),_=j,!0):!1}let xe={[Xs]:n.FUNC_ADD,[Vp]:n.FUNC_SUBTRACT,[Hp]:n.FUNC_REVERSE_SUBTRACT};xe[Gp]=n.MIN,xe[Wp]=n.MAX;let Te={[Xp]:n.ZERO,[qp]:n.ONE,[Yp]:n.SRC_COLOR,[Mu]:n.SRC_ALPHA,[Qp]:n.SRC_ALPHA_SATURATE,[Jp]:n.DST_COLOR,[Zp]:n.DST_ALPHA,[jp]:n.ONE_MINUS_SRC_COLOR,[bu]:n.ONE_MINUS_SRC_ALPHA,[$p]:n.ONE_MINUS_DST_COLOR,[Kp]:n.ONE_MINUS_DST_ALPHA,[em]:n.CONSTANT_COLOR,[tm]:n.ONE_MINUS_CONSTANT_COLOR,[nm]:n.CONSTANT_ALPHA,[im]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(j,re,de,ye,Ae,Re,qe,pe,$e,ze){if(j===Ws){g===!0&&(te(n.BLEND),g=!1);return}if(g===!1&&(Y(n.BLEND),g=!0),j!==zp){if(j!==m||ze!==T){if((y!==Xs||w!==Xs)&&(n.blendEquation(n.FUNC_ADD),y=Xs,w=Xs),ze)switch(j){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",j);break}else switch(j){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yu:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",j);break}S=null,b=null,v=null,x=null,R.set(0,0,0),N=0,m=j,T=ze}return}Ae=Ae||re,Re=Re||de,qe=qe||ye,(re!==y||Ae!==w)&&(n.blendEquationSeparate(xe[re],xe[Ae]),y=re,w=Ae),(de!==S||ye!==b||Re!==v||qe!==x)&&(n.blendFuncSeparate(Te[de],Te[ye],Te[Re],Te[qe]),S=de,b=ye,v=Re,x=qe),(pe.equals(R)===!1||$e!==N)&&(n.blendColor(pe.r,pe.g,pe.b,$e),R.copy(pe),N=$e),m=j,T=!1}function Ge(j,re){j.side===_t?te(n.CULL_FACE):Y(n.CULL_FACE);let de=j.side===_n;re&&(de=!de),Be(de),j.blending===jr&&j.transparent===!1?ue(Ws):ue(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let ye=j.stencilWrite;a.setTest(ye),ye&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),mt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(j){L!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),L=j)}function bt(j){j!==Op?(Y(n.CULL_FACE),j!==M&&(j===gu?n.cullFace(n.BACK):j===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),M=j}function dt(j){j!==A&&(I&&n.lineWidth(j),A=j)}function mt(j,re,de){j?(Y(n.POLYGON_OFFSET_FILL),(C!==re||E!==de)&&(C=re,E=de,o.getReversed()&&(re=-re,de=-de),n.polygonOffset(re,de))):te(n.POLYGON_OFFSET_FILL)}function ft(j){j?Y(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function Lt(j){j===void 0&&(j=n.TEXTURE0+P-1),F!==j&&(n.activeTexture(j),F=j)}function J(j,re,de){de===void 0&&(F===null?de=n.TEXTURE0+P-1:de=F);let ye=B[de];ye===void 0&&(ye={type:void 0,texture:void 0},B[de]=ye),(ye.type!==j||ye.texture!==re)&&(F!==de&&(n.activeTexture(de),F=de),n.bindTexture(j,re||Z[j]),ye.type=j,ye.texture=re)}function Rt(){let j=B[F];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(j){Ye("WebGLState:",j)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(j){Ye("WebGLState:",j)}}function _e(){try{n.texSubImage2D(...arguments)}catch(j){Ye("WebGLState:",j)}}function Dt(){try{n.texSubImage3D(...arguments)}catch(j){Ye("WebGLState:",j)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(j){Ye("WebGLState:",j)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(j){Ye("WebGLState:",j)}}function X(){try{n.texStorage2D(...arguments)}catch(j){Ye("WebGLState:",j)}}function k(){try{n.texStorage3D(...arguments)}catch(j){Ye("WebGLState:",j)}}function $(){try{n.texImage2D(...arguments)}catch(j){Ye("WebGLState:",j)}}function fe(){try{n.texImage3D(...arguments)}catch(j){Ye("WebGLState:",j)}}function he(j){return f[j]!==void 0?f[j]:n.getParameter(j)}function Me(j,re){f[j]!==re&&(n.pixelStorei(j,re),f[j]=re)}function ve(j){H.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),H.copy(j))}function oe(j){W.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),W.copy(j))}function ae(j,re){let de=l.get(re);de===void 0&&(de=new WeakMap,l.set(re,de));let ye=de.get(j);ye===void 0&&(ye=n.getUniformBlockIndex(re,j.name),n.uniformBlockBinding(re,ye,ye),de.set(j,ye))}function be(j,re,de){let Ae=l.get(re).get(j);c[Ae]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,de),c[Ae]=de)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},F=null,B={},u={},c={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,S=null,b=null,w=null,v=null,x=null,R=new Pe(0,0,0),N=0,T=!1,L=null,M=null,A=null,C=null,E=null,H.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:te,bindFramebuffer:le,getBoundFramebuffer:ie,drawBuffers:ce,useProgram:me,setBlending:ue,setMaterial:Ge,setFlipSided:Be,setCullFace:bt,setLineWidth:dt,setPolygonOffset:mt,setScissorTest:ft,activeTexture:Lt,bindTexture:J,unbindTexture:Rt,compressedTexImage2D:ct,compressedTexImage3D:At,texImage2D:$,texImage3D:fe,pixelStorei:Me,getParameter:he,updateUBOMapping:ae,uniformBlockBinding:be,texStorage2D:X,texStorage3D:k,texSubImage2D:_e,texSubImage3D:Dt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ke,scissor:ve,viewport:oe,reset:De}}function Dv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(X=>p.delete(X)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(X,k){return g?new OffscreenCanvas(X,k):Nr("canvas")}function y(X,k,$){let fe=1,he=Ke(X);if((he.width>$||he.height>$)&&(fe=$/Math.max(he.width,he.height)),fe<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let Me=Math.floor(fe*he.width),ve=Math.floor(fe*he.height);u===void 0&&(u=m(Me,ve));let oe=k?m(Me,ve):u;return oe.width=Me,oe.height=ve,oe.getContext("2d").drawImage(X,0,0,Me,ve),Ve("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Me+"x"+ve+")."),oe}else return"data"in X&&Ve("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),X;return X}function S(X){return X.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:X.generateMipmaps}function b(X){n.generateMipmap(X)}function w(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(X,k,$,fe,he,Me=!1){if(X!==null){if(n[X]!==void 0)return n[X];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let ve;fe&&(ve=e.get("EXT_texture_norm16"),ve||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=k;if(k===n.RED&&($===n.FLOAT&&(oe=n.R32F),$===n.HALF_FLOAT&&(oe=n.R16F),$===n.UNSIGNED_BYTE&&(oe=n.R8),$===n.UNSIGNED_SHORT&&ve&&(oe=ve.R16_EXT),$===n.SHORT&&ve&&(oe=ve.R16_SNORM_EXT)),k===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.R8UI),$===n.UNSIGNED_SHORT&&(oe=n.R16UI),$===n.UNSIGNED_INT&&(oe=n.R32UI),$===n.BYTE&&(oe=n.R8I),$===n.SHORT&&(oe=n.R16I),$===n.INT&&(oe=n.R32I)),k===n.RG&&($===n.FLOAT&&(oe=n.RG32F),$===n.HALF_FLOAT&&(oe=n.RG16F),$===n.UNSIGNED_BYTE&&(oe=n.RG8),$===n.UNSIGNED_SHORT&&ve&&(oe=ve.RG16_EXT),$===n.SHORT&&ve&&(oe=ve.RG16_SNORM_EXT)),k===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RG8UI),$===n.UNSIGNED_SHORT&&(oe=n.RG16UI),$===n.UNSIGNED_INT&&(oe=n.RG32UI),$===n.BYTE&&(oe=n.RG8I),$===n.SHORT&&(oe=n.RG16I),$===n.INT&&(oe=n.RG32I)),k===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),$===n.UNSIGNED_INT&&(oe=n.RGB32UI),$===n.BYTE&&(oe=n.RGB8I),$===n.SHORT&&(oe=n.RGB16I),$===n.INT&&(oe=n.RGB32I)),k===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),$===n.UNSIGNED_INT&&(oe=n.RGBA32UI),$===n.BYTE&&(oe=n.RGBA8I),$===n.SHORT&&(oe=n.RGBA16I),$===n.INT&&(oe=n.RGBA32I)),k===n.RGB&&($===n.UNSIGNED_SHORT&&ve&&(oe=ve.RGB16_EXT),$===n.SHORT&&ve&&(oe=ve.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),k===n.RGBA){let ae=Me?Co:it.getTransfer(he);$===n.FLOAT&&(oe=n.RGBA32F),$===n.HALF_FLOAT&&(oe=n.RGBA16F),$===n.UNSIGNED_BYTE&&(oe=ae===gt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&ve&&(oe=ve.RGBA16_EXT),$===n.SHORT&&ve&&(oe=ve.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(X,k){let $;return X?k===null||k===ti||k===qs?$=n.DEPTH24_STENCIL8:k===Mn?$=n.DEPTH32F_STENCIL8:k===Kr&&($=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===ti||k===qs?$=n.DEPTH_COMPONENT24:k===Mn?$=n.DEPTH_COMPONENT32F:k===Kr&&($=n.DEPTH_COMPONENT16),$}function R(X,k){return S(X)===!0||X.isFramebufferTexture&&X.minFilter!==It&&X.minFilter!==Xt?Math.log2(Math.max(k.width,k.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?k.mipmaps.length:1}function N(X){let k=new WeakRef(X);i.get(X).__ref=k,p.add(k),_.register(X,k,k)}function T(X){let k=i.get(X).__ref;k!==void 0&&(p.delete(k),_.unregister(k))}function L(X){A(X.target)}function M(X){C(X.target)}function A(X){X.removeEventListener("dispose",L),T(X),P(X),X.isVideoTexture&&h.delete(X),X.isHTMLTexture&&f.delete(X)}function C(X){X.removeEventListener("dispose",M),T(X),D(X)}function E(){for(let X of p){let k=X.deref();k!==void 0&&(k.isRenderTarget===!0?C(k):A(k))}p.clear(),f.clear()}function P(X){let k=i.get(X);if(k.__webglInit===void 0)return;let $=X.source,fe=d.get($);if(fe){let he=fe[k.__cacheKey];he.usedTimes--,he.usedTimes===0&&I(X),Object.keys(fe).length===0&&d.delete($)}i.remove(X)}function I(X){let k=i.get(X);n.deleteTexture(k.__webglTexture);let $=X.source,fe=d.get($);delete fe[k.__cacheKey],o.memory.textures--}function D(X){let k=i.get(X);k.__depthDisposeCallback&&k.__depthDisposeCallback();let $=X.depthTexture;if($&&$.renderTarget===X&&A($),X.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(k.__webglFramebuffer[he]))for(let Me=0;Me<k.__webglFramebuffer[he].length;Me++)n.deleteFramebuffer(k.__webglFramebuffer[he][Me]);else n.deleteFramebuffer(k.__webglFramebuffer[he]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[he])}else{if(Array.isArray(k.__webglFramebuffer))for(let he=0;he<k.__webglFramebuffer.length;he++)n.deleteFramebuffer(k.__webglFramebuffer[he]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let he=0;he<k.__webglColorRenderbuffer.length;he++)k.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[he]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let fe=X.textures;for(let he=0,Me=fe.length;he<Me;he++){let ve=i.get(fe[he]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(fe[he])}i.remove(X)}let U=0;function F(){U=0}function B(){return U}function O(X){U=X}function V(){let X=U;return X>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,X}function H(X){let k=[];return k.push(X.wrapS),k.push(X.wrapT),k.push(X.wrapR||0),k.push(X.magFilter),k.push(X.minFilter),k.push(X.anisotropy),k.push(X.internalFormat),k.push(X.format),k.push(X.type),k.push(X.generateMipmaps),k.push(X.mipmapsAutoUpdate),k.push(X.premultiplyAlpha),k.push(X.flipY),k.push(X.unpackAlignment),k.push(X.colorSpace),k.join()}function W(X,k){let $=i.get(X);if(X.isVideoTexture&&Dt(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&$.__version!==X.version){let fe=X.image;if(fe===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ue($,X,k);return}}else X.isExternalTexture&&($.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+k)}function q(X,k){let $=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&$.__version!==X.version){ue($,X,k);return}else X.isExternalTexture&&($.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+k)}function Z(X,k){let $=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&$.__version!==X.version){ue($,X,k);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+k)}function Y(X,k){let $=i.get(X);if(X.version>0&&$.__version!==X.version){Ge($,X,k);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+k)}let te={[Bn]:n.REPEAT,[Dn]:n.CLAMP_TO_EDGE,[Pr]:n.MIRRORED_REPEAT},le={[It]:n.NEAREST,[Zr]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},ie={[pm]:n.NEVER,[ku]:n.ALWAYS,[mm]:n.LESS,[Ou]:n.LEQUAL,[gm]:n.EQUAL,[Bu]:n.GEQUAL,[xm]:n.GREATER,[ym]:n.NOTEQUAL};function ce(X,k){let $=k.magFilter,fe=k.minFilter;if(k.type===Mn&&k.format!==ui&&k.format!==bi&&e.has("OES_texture_float_linear")===!1&&(($!==It||fe!==It&&fe!==Zr)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=It,fe=fe!==It&&fe!==Xt&&k.mipmaps.length>0?Zr:It),n.texParameteri(X,n.TEXTURE_WRAP_S,te[k.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,te[k.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,te[k.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,le[$]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,le[fe]),k.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,ie[k.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===It||k.minFilter!==ra&&k.minFilter!==Mi||k.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");n.texParameterf(X,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function me(X,k){let $=!1;X.__webglInit===void 0&&(X.__webglInit=!0,k.addEventListener("dispose",L),N(k));let fe=k.source,he=d.get(fe);he===void 0&&(he={},d.set(fe,he));let Me=H(k);if(Me!==X.__cacheKey){he[Me]===void 0&&(he[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),he[Me].usedTimes++;let ve=he[X.__cacheKey];ve!==void 0&&(he[X.__cacheKey].usedTimes--,ve.usedTimes===0&&I(k)),X.__cacheKey=Me,X.__webglTexture=he[Me].texture}return $}function xe(X,k,$){return Math.floor(Math.floor(X/$)/k)}function Te(X,k,$,fe){let Me=X.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,k.width,k.height,$,fe,k.data);else{Me.sort((De,j)=>De.start-j.start);let ve=0;for(let De=1;De<Me.length;De++){let j=Me[ve],re=Me[De],de=j.start+j.count,ye=xe(re.start,k.width,4),Ae=xe(j.start,k.width,4);re.start<=de+1&&ye===Ae&&xe(re.start+re.count-1,k.width,4)===ye?j.count=Math.max(j.count,re.start+re.count-j.start):(++ve,Me[ve]=re)}Me.length=ve+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,k.width);for(let De=0,j=Me.length;De<j;De++){let re=Me[De],de=Math.floor(re.start/4),ye=Math.ceil(re.count/4),Ae=de%k.width,Re=Math.floor(de/k.width),qe=ye,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Re,qe,pe,$,fe,k.data)}X.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function ue(X,k,$){let fe=n.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),k.isData3DTexture&&(fe=n.TEXTURE_3D);let he=me(X,k),Me=k.source;t.bindTexture(fe,X.__webglTexture,n.TEXTURE0+$);let ve=i.get(Me);if(Me.version!==ve.__version||he===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&k.image instanceof ImageBitmap)===!1){let pe=it.getPrimaries(it.workingColorSpace),$e=k.colorSpace===ji?null:it.getPrimaries(k.colorSpace),ze=k.colorSpace===ji||pe===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment);let ae=y(k.image,!1,s.maxTextureSize);ae=Xe(k,ae);let be=r.convert(k.format,k.colorSpace),De=r.convert(k.type),j=v(k.internalFormat,be,De,k.normalized,k.colorSpace,k.isVideoTexture);ce(fe,k);let re,de=k.mipmaps,ye=k.isVideoTexture!==!0,Ae=ve.__version===void 0||he===!0,Re=Me.dataReady,qe=R(k,ae);if(k.isDepthTexture)j=x(k.format===bi,k.type),Ae&&(ye?t.texStorage2D(n.TEXTURE_2D,1,j,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,j,ae.width,ae.height,0,be,De,null));else if(k.isDataTexture)if(de.length>0){ye&&Ae&&t.texStorage2D(n.TEXTURE_2D,qe,j,de[0].width,de[0].height);for(let pe=0,$e=de.length;pe<$e;pe++)re=de[pe],ye?Re&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,re.width,re.height,be,De,re.data):t.texImage2D(n.TEXTURE_2D,pe,j,re.width,re.height,0,be,De,re.data);k.generateMipmaps=!1}else ye?(Ae&&t.texStorage2D(n.TEXTURE_2D,qe,j,ae.width,ae.height),Re&&Te(k,ae,be,De)):t.texImage2D(n.TEXTURE_2D,0,j,ae.width,ae.height,0,be,De,ae.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){ye&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,j,de[0].width,de[0].height,ae.depth);for(let pe=0,$e=de.length;pe<$e;pe++)if(re=de[pe],k.format!==zn)if(be!==null)if(ye){if(Re)if(k.layerUpdates.size>0){let ze=ju(re.width,re.height,k.format,k.type);for(let Ce of k.layerUpdates){let Qe=re.data.subarray(Ce*ze/re.data.BYTES_PER_ELEMENT,(Ce+1)*ze/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Ce,re.width,re.height,1,be,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ae.depth,be,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,j,re.width,re.height,ae.depth,0,re.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ae.depth,be,De,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,j,re.width,re.height,ae.depth,0,be,De,re.data);k.layerUpdates.size>0&&k.clearLayerUpdates()}else{ye&&Ae&&t.texStorage2D(n.TEXTURE_2D,qe,j,de[0].width,de[0].height);for(let pe=0,$e=de.length;pe<$e;pe++)re=de[pe],k.format!==zn?be!==null?ye?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,re.width,re.height,be,re.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,j,re.width,re.height,0,re.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Re&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,re.width,re.height,be,De,re.data):t.texImage2D(n.TEXTURE_2D,pe,j,re.width,re.height,0,be,De,re.data)}else if(k.isDataArrayTexture)if(ye){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,j,ae.width,ae.height,ae.depth),Re)if(k.layerUpdates.size>0){let pe=ju(ae.width,ae.height,k.format,k.type);for(let $e of k.layerUpdates){let ze=ae.data.subarray($e*pe/ae.data.BYTES_PER_ELEMENT,($e+1)*pe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,ae.width,ae.height,1,be,De,ze)}k.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,De,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,ae.width,ae.height,ae.depth,0,be,De,ae.data);else if(k.isData3DTexture)ye?(Ae&&t.texStorage3D(n.TEXTURE_3D,qe,j,ae.width,ae.height,ae.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,De,ae.data)):t.texImage3D(n.TEXTURE_3D,0,j,ae.width,ae.height,ae.depth,0,be,De,ae.data);else if(k.isFramebufferTexture){if(Ae)if(ye)t.texStorage2D(n.TEXTURE_2D,qe,j,ae.width,ae.height);else{let pe=ae.width,$e=ae.height;for(let ze=0;ze<qe;ze++)t.texImage2D(n.TEXTURE_2D,ze,j,pe,$e,0,be,De,null),pe>>=1,$e>>=1}}else if(k.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pe=n.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==pe){pe.appendChild(ae),f.add(k),pe.onpaint=Qe=>{let Vt=Qe.changedElements;for(let Xn of f)Vt.includes(Xn.image)&&(Xn.needsUpdate=!0)},pe.requestPaint();return}let $e;try{$e=pe.getElementImageDefaultSize(ae)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;pe.requestPaint();return}let ze=Math.ceil($e.width),Ce=Math.ceil($e.height);if(ze===0||Ce===0)return;(Ae||X.__width!==ze||X.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),X.__width=ze,X.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:ze,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ye&&Ae){let pe=Ke(de[0]);t.texStorage2D(n.TEXTURE_2D,qe,j,pe.width,pe.height)}for(let pe=0,$e=de.length;pe<$e;pe++)re=de[pe],ye?Re&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,be,De,re):t.texImage2D(n.TEXTURE_2D,pe,j,be,De,re);k.generateMipmaps=!1}else if(ye){if(Ae){let pe=Ke(ae);t.texStorage2D(n.TEXTURE_2D,qe,j,pe.width,pe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,De,ae)}else t.texImage2D(n.TEXTURE_2D,0,j,be,De,ae);S(k)&&k.mipmapsAutoUpdate===!0&&b(fe),ve.__version=Me.version,k.onUpdate&&k.onUpdate(k)}X.__version=k.version}function Ge(X,k,$){if(k.image.length!==6)return;let fe=me(X,k),he=k.source;t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+$);let Me=i.get(he);if(he.version!==Me.__version||fe===!0){t.activeTexture(n.TEXTURE0+$);let ve=it.getPrimaries(it.workingColorSpace),oe=k.colorSpace===ji?null:it.getPrimaries(k.colorSpace),ae=k.colorSpace===ji||ve===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let be=k.isCompressedTexture||k.image[0].isCompressedTexture,De=k.image[0]&&k.image[0].isDataTexture,j=[];for(let Ce=0;Ce<6;Ce++)!be&&!De?j[Ce]=y(k.image[Ce],!0,s.maxCubemapSize):j[Ce]=De?k.image[Ce].image:k.image[Ce],j[Ce]=Xe(k,j[Ce]);let re=j[0],de=r.convert(k.format,k.colorSpace),ye=r.convert(k.type),Ae=v(k.internalFormat,de,ye,k.normalized,k.colorSpace),Re=k.isVideoTexture!==!0,qe=Me.__version===void 0||fe===!0,pe=he.dataReady,$e=R(k,re);ce(n.TEXTURE_CUBE_MAP,k);let ze;if(k.isDepthTexture){if(Ae=x(k.format===bi,k.type),qe)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,re.width,re.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,re.width,re.height,0,de,ye,null)}else if(be){Re&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,Ae,re.width,re.height);for(let Ce=0;Ce<6;Ce++){ze=j[Ce].mipmaps;for(let Qe=0;Qe<ze.length;Qe++){let Vt=ze[Qe];k.format!==zn?de!==null?Re?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,0,0,Vt.width,Vt.height,de,Vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,Ae,Vt.width,Vt.height,0,Vt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,0,0,Vt.width,Vt.height,de,ye,Vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,Ae,Vt.width,Vt.height,0,de,ye,Vt.data)}}}else{if(ze=k.mipmaps,Re&&qe){ze.length>0&&$e++;let Ce=Ke(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(De){Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,j[Ce].width,j[Ce].height,de,ye,j[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,j[Ce].width,j[Ce].height,0,de,ye,j[Ce].data);for(let Qe=0;Qe<ze.length;Qe++){let Xn=ze[Qe].image[Ce].image;Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,0,0,Xn.width,Xn.height,de,ye,Xn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,Ae,Xn.width,Xn.height,0,de,ye,Xn.data)}}else{Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,de,ye,j[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,de,ye,j[Ce]);for(let Qe=0;Qe<ze.length;Qe++){let Vt=ze[Qe];Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,0,0,de,ye,Vt.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,Ae,de,ye,Vt.image[Ce])}}}S(k)&&k.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Me.__version=he.version,k.onUpdate&&k.onUpdate(k)}X.__version=k.version}function Be(X,k,$,fe,he,Me){let ve=r.convert($.format,$.colorSpace),oe=r.convert($.type),ae=v($.internalFormat,ve,oe,$.normalized,$.colorSpace),be=i.get(k),De=i.get($);if(De.__renderTarget=k,!be.__hasExternalTextures){let j=Math.max(1,k.width>>Me),re=Math.max(1,k.height>>Me);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Me,ae,j,re,k.depth,0,ve,oe,null):t.texImage2D(he,Me,ae,j,re,0,ve,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,X),_e(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,he,De.__webglTexture,0,At(k)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,he,De.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(X,k,$){if(n.bindRenderbuffer(n.RENDERBUFFER,X),k.depthBuffer){let fe=k.depthTexture,he=fe&&fe.isDepthTexture?fe.type:null,Me=x(k.stencilBuffer,he),ve=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(k),Me,k.width,k.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(k),Me,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,Me,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,X)}else{let fe=k.textures;for(let he=0;he<fe.length;he++){let Me=fe[he],ve=r.convert(Me.format,Me.colorSpace),oe=r.convert(Me.type),ae=v(Me.internalFormat,ve,oe,Me.normalized,Me.colorSpace);_e(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(k),ae,k.width,k.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(k),ae,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,ae,k.width,k.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(X,k,$){let fe=k.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,X),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(k.depthTexture);he.__renderTarget=k;let Me=fe?k.depthTexture.image[0]:k.depthTexture.image;(!he.__webglTexture||Me.width!==k.width||Me.height!==k.height)&&(Me.width=k.width,Me.height=k.height,k.depthTexture.needsUpdate=!0),fe?Y(k.depthTexture,0):W(k.depthTexture,0);let ve=he.__webglTexture,oe=At(k),ae=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,be=k.depthTexture.format===bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(k.depthTexture.format===ui)_e(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ae,ve,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,be,ae,ve,0);else if(k.depthTexture.format===bi)_e(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ae,ve,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,be,ae,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(X){let k=i.get(X),$=X.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==X.depthTexture){let fe=X.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),fe){let he=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,fe.removeEventListener("dispose",he)};fe.addEventListener("dispose",he),k.__depthDisposeCallback=he}k.__boundDepthTexture=fe}if(X.depthTexture&&!k.__autoAllocateDepthBuffer)if($)for(let fe=0;fe<6;fe++)dt(k.__webglFramebuffer[fe],X,fe);else X.texture.mipmaps.length>0?dt(k.__webglFramebuffer[0],X,0):dt(k.__webglFramebuffer,X,0);else if($){k.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[fe]),k.__webglDepthbuffer[fe]===void 0)k.__webglDepthbuffer[fe]=n.createRenderbuffer(),bt(k.__webglDepthbuffer[fe],X,!1);else{let he=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=k.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Me)}}else if(X.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=n.createRenderbuffer(),bt(k.__webglDepthbuffer,X,!1);else{let he=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=k.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(X,k,$){let fe=i.get(X);k!==void 0&&Be(fe.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&mt(X)}function Lt(X){let k=X.texture,$=i.get(X),fe=i.get(k);X.addEventListener("dispose",M),N(X);let he=X.textures,Me=X.isWebGLCubeRenderTarget===!0,ve=he.length>1;if(ve||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=k.version,o.memory.textures++),Me){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(k.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let ae=0;ae<k.mipmaps.length;ae++)$.__webglFramebuffer[oe][ae]=n.createFramebuffer()}else $.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(k.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<k.mipmaps.length;oe++)$.__webglFramebuffer[oe]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ve)for(let oe=0,ae=he.length;oe<ae;oe++){let be=i.get(he[oe]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),o.memory.textures++)}if(X.samples>0&&_e(X)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let ae=he[oe];$.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let be=r.convert(ae.format,ae.colorSpace),De=r.convert(ae.type),j=v(ae.internalFormat,be,De,ae.normalized,ae.colorSpace,X.isXRRenderTarget===!0),re=At(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,j,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),bt($.__webglDepthRenderbuffer,X,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),ce(n.TEXTURE_CUBE_MAP,k);for(let oe=0;oe<6;oe++)if(k.mipmaps.length>0)for(let ae=0;ae<k.mipmaps.length;ae++)Be($.__webglFramebuffer[oe][ae],X,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Be($.__webglFramebuffer[oe],X,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);S(k)?b(n.TEXTURE_CUBE_MAP):k.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let oe=0,ae=he.length;oe<ae;oe++){let be=he[oe],De=i.get(be),j=n.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(j=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,De.__webglTexture),ce(j,be),Be($.__webglFramebuffer,X,be,n.COLOR_ATTACHMENT0+oe,j,0),S(be)&&b(j)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(oe=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,fe.__webglTexture),ce(oe,k),k.mipmaps.length>0)for(let ae=0;ae<k.mipmaps.length;ae++)Be($.__webglFramebuffer[ae],X,k,n.COLOR_ATTACHMENT0,oe,ae);else Be($.__webglFramebuffer,X,k,n.COLOR_ATTACHMENT0,oe,0);S(k)?b(oe):k.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),t.unbindTexture()}X.depthBuffer&&mt(X)}function J(X){let k=X.textures;for(let $=0,fe=k.length;$<fe;$++){let he=k[$];if(S(he)&&he.mipmapsAutoUpdate===!0){let Me=w(X),ve=i.get(he).__webglTexture;t.bindTexture(Me,ve),b(Me),t.unbindTexture()}}}let Rt=[];function ct(X){if(X.samples>0){if(_e(X)===!1){let k=X.textures,$=X.width,fe=X.height,he=n.COLOR_BUFFER_BIT,Me=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(X),oe=k.length>1;if(oe)for(let be=0;be<k.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let be=0;be<k.length;be++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);let De=i.get(k[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,$,fe,0,0,$,fe,he,n.NEAREST),c===!0&&(Rt.length=0,Rt.push(n.COLOR_ATTACHMENT0+be),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&Rt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<k.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);let De=i.get(k[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&c){let k=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[k])}}}function At(X){return Math.min(s.maxSamples,X.samples)}function _e(X){let k=i.get(X);return X.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Dt(X){let k=o.render.frame;h.get(X)!==k&&(h.set(X,k),X.update())}function Xe(X,k){let $=X.colorSpace,fe=X.format,he=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||$!==gn&&$!==ji&&(it.getTransfer($)===gt?(fe!==zn||he!==Tn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",$)),k}function Ke(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(l.width=X.naturalWidth||X.width,l.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(l.width=X.displayWidth,l.height=X.displayHeight):(l.width=X.width,l.height=X.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.getTextureUnits=B,this.setTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=ft,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=_e,this.dispose=E}function Fv(n,e){function t(i,s=ji){let r,o=it.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Iu)return n.BYTE;if(i===Pu)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===Jl)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Du)return n.RGB;if(i===zn)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===bi)return n.DEPTH_STENCIL;if(i===ec)return n.RED;if(i===tc)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===nc)return n.RG_INTEGER;if(i===ic)return n.RGBA_INTEGER;if(i===oa||i===aa||i===la||i===ca)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===rc||i===oc||i===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===cc||i===hc||i===uc||i===fc||i===ha||i===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lc||i===cc)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uc)return r.COMPRESSED_R11_EAC;if(i===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ha)return r.COMPRESSED_RG11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pc||i===mc||i===gc||i===xc||i===yc||i===_c||i===Mc||i===bc||i===vc||i===Sc||i===wc||i===Tc||i===Ac||i===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_c)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Cc||i===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Lc||i===ua||i===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new di({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new Wo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends $n{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new rf,m={},y=t.getContextAttributes(),S=null,b=null,w=[],v=[],x=new We,R=null,N=null,T=new Wt;T.viewport=new lt;let L=new Wt;L.viewport=new lt;let M=[T,L],A=new ql,C=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let W=w[H];return W===void 0&&(W=new Dr,w[H]=W),W.getTargetRaySpace()},this.getControllerGrip=function(H){let W=w[H];return W===void 0&&(W=new Dr,w[H]=W),W.getGripSpace()},this.getHand=function(H){let W=w[H];return W===void 0&&(W=new Dr,w[H]=W),W.getHandSpace()};function P(H){let W=v.indexOf(H.inputSource);if(W===-1)return;let q=w[W];q!==void 0&&(q.update(H.inputSource,H.frame,l||o),q.dispatchEvent({type:H.type,data:H.inputSource}))}function I(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",D);for(let H=0;H<w.length;H++){let W=v[H];W!==null&&(v[H]=null,w[H].disconnect(W))}C=null,E=null,g.reset();for(let H in m)delete m[H];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,b=null,V.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(x.width,x.height,!1),N!==null){let H=N.camera;H.fov=N.fov,H.zoom=N.zoom,H.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",I),s.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,Z=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=y.stencil?bi:ui,Z=y.stencil?qs:ti);let te={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new In(u.textureWidth,u.textureHeight,{format:zn,type:Tn,depthTexture:new Vi(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new In(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(H){for(let W=0;W<H.removed.length;W++){let q=H.removed[W],Z=v.indexOf(q);Z>=0&&(v[Z]=null,w[Z].disconnect(q))}for(let W=0;W<H.added.length;W++){let q=H.added[W],Z=v.indexOf(q);if(Z===-1){for(let te=0;te<w.length;te++)if(te>=v.length){v.push(q),Z=te;break}else if(v[te]===null){v[te]=q,Z=te;break}if(Z===-1)break}let Y=w[Z];Y&&Y.connect(q)}}function U(H,W){W===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(W.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let W=H.near,q=H.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(q=g.depthFar)),A.near=L.near=T.near=W,A.far=L.far=T.far=q,(C!==A.near||E!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,E=A.far),A.layers.mask=H.layers.mask|6,T.layers.mask=A.layers.mask&-5,L.layers.mask=A.layers.mask&-3;let Z=H.parent,Y=A.cameras;U(A,Z);for(let te=0;te<Y.length;te++)U(Y[te],Z);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),N===null&&H.isPerspectiveCamera&&(N={camera:H,fov:H.fov,zoom:H.zoom}),F(H,A,Z)};function F(H,W,q){q===null?H.matrix.copy(W.matrixWorld):(H.matrix.copy(q.matrixWorld),H.matrix.invert(),H.matrix.multiply(W.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(W.projectionMatrix),H.projectionMatrixInverse.copy(W.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Os*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(H){return m[H]};let B=null;function O(H,W){if(h=W.getViewerPose(l||o),p=W,h!==null){let q=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Z=!1;q.length!==A.cameras.length&&(A.cameras.length=0,Z=!0);for(let ie=0;ie<q.length;ie++){let ce=q[ie],me=null;if(d!==null)me=d.getViewport(ce);else{let Te=f.getViewSubImage(u,ce);me=Te.viewport,ie===0&&(e.setRenderTargetTextures(b,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(b))}let xe=M[ie];xe===void 0&&(xe=new Wt,xe.layers.enable(ie),xe.viewport=new lt,M[ie]=xe),xe.matrix.fromArray(ce.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ce.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(me.x,me.y,me.width,me.height),ie===0&&(A.matrix.copy(xe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Z===!0&&A.cameras.push(xe)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let ie=f.getDepthInformation(q[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,s.renderState)}if(Y&&Y.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let ie=0;ie<q.length;ie++){let ce=q[ie].camera;if(ce){let me=m[ce];me||(me=new Vo,m[ce]=me);let xe=f.getCameraImage(ce);me.sourceTexture=xe}}}}for(let q=0;q<w.length;q++){let Z=v[q],Y=w[q];Z!==null&&Y!==void 0&&Y.update(Z,W,l||o)}B&&B(H,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),p=null}let V=new Zm;V.setAnimationLoop(O),this.setAnimationLoop=function(H){B=H},this.dispose=function(){}}},kv=new Ue,rg=new Ze;rg.set(-1,0,0,0,1,0,0,0,1);function zv(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Xu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,S,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),S=y.envMap,b=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vv(n,e,t,i){let s={},r={};function o(y,S){let b=S.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,S){let b=s[y.id];b===void 0&&(p(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",g));let w=S.program;i.updateUBOMapping(y,w);let v=e.render.frame;r[y.id]!==v&&(l(y),r[y.id]=v)}function c(y){let S=n.createBuffer(),b=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],b=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,x=b.length;v<x;v++){let R=b[v];if(Array.isArray(R))for(let N=0,T=R.length;N<T;N++)h(R[N],v,N,w);else h(R,v,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,b,w){if(u(y,S,b,w)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let R=0;for(let N=0;N<x.length;N++){let T=x[N],L=_(T,!0);f(T,y.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function f(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function u(y,S,b,w){let v=y.value,x=S+"_"+b;if(Array.isArray(v)){w[x]===void 0&&(w[x]=[]);let R=w[x],N=!1;for(let T=0;T<v.length;T++)d(v[T],R,T)===!0&&(N=!0);return N}return d(v,w,x)}function d(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let w=S[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,b=0,w=16;for(let x=0,R=S.length;x<R;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let T=0,L=N.length;T<L;T++){let M=N[T],A=Array.isArray(M.value)?M.value:[M.value],C=Array.isArray(S[x])||Array.isArray(M.value),E=b;for(let I=0,D=A.length;I<D;I++){let U=A[I],F=_(U,C),B=b%w,O=B%F.boundary,V=B+O;b+=O,V!==0&&w-V<F.storage&&(b+=w-V),I===0&&(E=b),b+=F.storage}let P=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new P((b-E)/Float32Array.BYTES_PER_ELEMENT),M.__offset=E}}let v=b%w;return v>0&&(b+=w-v),y.__size=b,y.__cache={},this}function _(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let S=y.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Gv(){return Si===null&&(Si=new zr(Hv,16,16,ps,ni),Si.name="DFG_LUT",Si.minFilter=Xt,Si.magFilter=Xt,Si.wrapS=Dn,Si.wrapT=Dn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Vc=class{constructor(e={}){let{canvas:t=_m(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Tn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=d,g=new Set([ic,nc,tc]),m=new Set([Tn,ti,Kr,qs,$l,Ql]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,x=[],R=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,M=null,A=null,C=null,E=null;this._outputColorSpace=St;let P=0,I=0,D=null,U=-1,F=null,B=new lt,O=new lt,V=null,H=new Pe(0),W=0,q=t.width,Z=t.height,Y=1,te=null,le=null,ie=new lt(0,0,q,Z),ce=new lt(0,0,q,Z),me=!1,xe=new fs,Te=new Nl,ue=!1,Ge=!1,Be=new Ue,bt=new G,dt=new lt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Lt(){return D===null?Y:1}let J=i;function Rt(z,K){return t.getContext(z,K)}let ct,At,_e,Dt,Xe,Ke,X,k,$,fe,he,Me,ve,oe,ae,be,De,j,re,de,ye,Ae,Re;try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),J===null){let K="webgl2";if(J=Rt(K,z),J===null)throw Rt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(z){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ye("WebGLRenderer: "+z.message),z}function qe(){ct=new eb(J),ct.init(),ye=new Fv(J,ct),At=new GM(J,ct,e,ye),_e=new Uv(J,ct),At.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),A=J.createFramebuffer(),C=J.createFramebuffer(),E=J.createFramebuffer(),Dt=new ib(J),Xe=new Mv,Ke=new Dv(J,ct,_e,Xe,At,ye,Dt),X=new QM(T),k=new n_(J),Ae=new VM(J,k),$=new tb(J,k,Dt,Ae),fe=new rb(J,$,k,Ae,Dt),j=new sb(J,At,Ke),ae=new WM(Xe),he=new _v(T,X,ct,At,Ae,ae),Me=new zv(T,Xe),ve=new vv,oe=new Rv(ct),De=new zM(T,X,_e,fe,p,c),be=new Nv(T,fe,At),Re=new Vv(J,Dt,At,_e),re=new HM(J,ct,Dt),de=new nb(J,ct,Dt),Dt.programs=he.programs,T.capabilities=At,T.extensions=ct,T.properties=Xe,T.renderLists=ve,T.shadowMap=be,T.state=_e,T.info=Dt}_!==Tn&&(N=new ab(_,t.width,t.height,a,s,r));let pe=new of(T,J);this.xr=pe,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let z=ct.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=ct.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(z){z===void 0||z===Y||(Y=z,this.setSize(q,Z,!1))},this.getSize=function(z){return z.set(q,Z)},this.setSize=function(z,K,ne=!0){if(pe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}q=z,Z=K,t.width=Math.floor(z*Y),t.height=Math.floor(K*Y),ne===!0&&(t.style.width=z+"px",t.style.height=K+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,z,K)},this.getDrawingBufferSize=function(z){return z.set(q*Y,Z*Y).floor()},this.setDrawingBufferSize=function(z,K,ne){q=z,Z=K,Y=ne,t.width=Math.floor(z*ne),t.height=Math.floor(K*ne),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,z,K)},this.setEffects=function(z){if(_===Tn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let K=0;K<z.length;K++)if(z[K].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(B)},this.getViewport=function(z){return z.copy(ie)},this.setViewport=function(z,K,ne,Q){z.isVector4?ie.set(z.x,z.y,z.z,z.w):ie.set(z,K,ne,Q),_e.viewport(B.copy(ie).multiplyScalar(Lt()).round())},this.getScissor=function(z){return z.copy(ce)},this.setScissor=function(z,K,ne,Q){z.isVector4?ce.set(z.x,z.y,z.z,z.w):ce.set(z,K,ne,Q),_e.scissor(O.copy(ce).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(z){_e.setScissorTest(me=z)},this.setOpaqueSort=function(z){te=z},this.setTransparentSort=function(z){le=z},this.getClearColor=function(z){return z.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(z=!0,K=!0,ne=!0){let Q=0;if(z){let ee=!1;if(D!==null){let Se=D.texture.format;ee=g.has(Se)}if(ee){let Se=D.texture.type,Fe=m.has(Se),we=De.getClearColor(),Le=De.getClearAlpha(),He=we.r,je=we.g,at=we.b;Fe?(y[0]=He,y[1]=je,y[2]=at,y[3]=Le,J.clearBufferuiv(J.COLOR,0,y)):(S[0]=He,S[1]=je,S[2]=at,S[3]=Le,J.clearBufferiv(J.COLOR,0,S))}else Q|=J.COLOR_BUFFER_BIT}K&&(Q|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&J.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),M=z},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),N!==null&&N.dispose(),De.dispose(),ve.dispose(),oe.dispose(),Ke.dispose(),Xe.dispose(),X.dispose(),fe.dispose(),$.dispose(),Ae.dispose(),Re.dispose(),he.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Bd),pe.removeEventListener("sessionend",kd),Ts.stop()};function $e(z){z.preventDefault(),Io("WebGLRenderer: Context Lost."),L=!0}function ze(){Io("WebGLRenderer: Context Restored."),L=!1;let z=Dt.autoReset,K=be.enabled,ne=be.autoUpdate,Q=be.needsUpdate,ee=be.type;qe(),Dt.autoReset=z,be.enabled=K,be.autoUpdate=ne,be.needsUpdate=Q,be.type=ee}function Ce(z){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Qe(z){let K=z.target;K.removeEventListener("dispose",Qe),Vt(K)}function Vt(z){Xn(z),Xe.remove(z)}function Xn(z){let K=Xe.get(z).programs;K!==void 0&&(K.forEach(function(ne){he.releaseProgram(ne)}),(z.isShaderMaterial||z.isNodeMaterial)&&he.releaseShaderCache(z))}this.renderBufferDirect=function(z,K,ne,Q,ee,Se){K===null&&(K=mt);let Fe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,we=Yx(z,K,ne,Q,ee);_e.setMaterial(Q,Fe);let Le=ne.index,He=1;if(Q.wireframe===!0){if(Le=$.getWireframeAttribute(ne),Le===void 0)return;He=2}let je=ne.drawRange,at=ne.attributes.position,ke=je.start*He,rt=(je.start+je.count)*He;Se!==null&&(ke=Math.max(ke,Se.start*He),rt=Math.min(rt,(Se.start+Se.count)*He)),Le!==null?(ke=Math.max(ke,0),rt=Math.min(rt,Le.count)):at!=null&&(ke=Math.max(ke,0),rt=Math.min(rt,at.count));let Ft=rt-ke;if(Ft<0||Ft===1/0)return;Ae.setup(ee,Q,we,ne,Le);let Ct,Et=re;if(Le!==null&&(Ct=k.get(Le),Et=de,Et.setIndex(Ct)),ee.isMesh)Q.wireframe===!0?(_e.setLineWidth(Q.wireframeLinewidth*Lt()),Et.setMode(J.LINES)):Et.setMode(J.TRIANGLES);else if(ee.isLine){let rn=Q.linewidth;rn===void 0&&(rn=1),_e.setLineWidth(rn*Lt()),ee.isLineSegments?Et.setMode(J.LINES):ee.isLineLoop?Et.setMode(J.LINE_LOOP):Et.setMode(J.LINE_STRIP)}else ee.isPoints?Et.setMode(J.POINTS):ee.isSprite&&Et.setMode(J.TRIANGLES);if(ee.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Et.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let rn=ee._multiDrawStarts,Oe=ee._multiDrawCounts,pn=ee._multiDrawCount,pt=Le?k.get(Le).bytesPerElement:1,As=Xe.get(Q).currentProgram.getUniforms();for(let on=0;on<pn;on++)As.setValue(J,"_gl_DrawID",on),Et.render(rn[on]/pt,Oe[on])}else if(ee.isInstancedMesh)Et.renderInstances(ke,Ft,ee.count);else if(ne.isInstancedBufferGeometry){let rn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Oe=Math.min(ne.instanceCount,rn);Et.renderInstances(ke,Ft,Oe)}else Et.render(ke,Ft)};function Od(z,K,ne,Q){M!==null&&z.isNodeMaterial&&M.setObject(Q,z),ue===!0&&ae.setState(z,ne,!1),z.transparent===!0&&z.side===_t&&z.forceSinglePass===!1?(z.side=_n,z.needsUpdate=!0,mo(z,K,Q),z.side=yi,z.needsUpdate=!0,mo(z,K,Q),z.side=_t):mo(z,K,Q)}this.compile=function(z,K,ne=null){ne===null&&(ne=z),M!==null&&M.renderStart(z,K,ne),v=oe.get(ne),v.init(K),R.push(v),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),z!==ne&&z.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),v.setupLights(),M!==null&&M.updateLights(v.state.lightsArray),Ge=this.localClippingEnabled,ue=ae.init(this.clippingPlanes,Ge),ue===!0&&ae.setGlobalState(this.clippingPlanes,K),M!==null&&be.render(v.state.shadowsArray,ne,K);let Q=new Set;return z.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Se=ee.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){let we=Se[Fe];Od(we,ne,K,ee),Q.add(we)}else Od(Se,ne,K,ee),Q.add(Se)}),v=R.pop(),M!==null&&M.renderEnd(),Q},this.compileAsync=function(z,K,ne=null){let Q=this.compile(z,K,ne);return new Promise(ee=>{function Se(){if(Q.forEach(function(Fe){let Le=Xe.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&Q.delete(Fe)}),Q.size===0){ee(z);return}setTimeout(Se,10)}ct.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Lh=null;function Xx(z){Lh&&Lh(z)}function Bd(){Ts.stop()}function kd(){Ts.start()}let Ts=new Zm;Ts.setAnimationLoop(Xx),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(z){Lh=z,pe.setAnimationLoop(z),z===null?Ts.stop():Ts.start()},pe.addEventListener("sessionstart",Bd),pe.addEventListener("sessionend",kd),this.render=function(z,K){if(K!==void 0&&K.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;M!==null&&M.renderStart(z,K);let ne=pe.enabled===!0&&pe.isPresenting===!0,Q=N!==null&&(D===null||ne)&&N.begin(T,D);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(K),K=pe.getCamera()),z.isScene===!0&&z.onBeforeRender(T,z,K,D),v=oe.get(z,R.length),v.init(K),v.state.textureUnits=Ke.getTextureUnits(),R.push(v),Be.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Te.setFromArrayCamera(K):xe.setFromProjectionMatrix(Be,Fn,K.reversedDepth),Ge=this.localClippingEnabled,ue=ae.init(this.clippingPlanes,Ge),w=ve.get(z,x.length),w.init(),x.push(w),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Fe=T.xr.getDepthSensingMesh();Fe!==null&&Nh(Fe,K,-1/0,T.sortObjects)}Nh(z,K,0,T.sortObjects),w.finish(),M!==null&&M.updateLights(v.state.lightsArray),T.sortObjects===!0&&w.sort(te,le),ft=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ft&&De.addToRenderList(w,z),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ae.beginShadows();let ee=v.state.shadowsArray;if(be.render(ee,z,K),ue===!0&&ae.endShadows(),(Q&&N.hasRenderPass())===!1){let Fe=w.opaque,we=w.transmissive;if(v.setupLights(),K.isArrayCamera){let Le=K.cameras;if(we.length>0)for(let He=0,je=Le.length;He<je;He++){let at=Le[He];Vd(Fe,we,z,at)}ft&&De.render(z);for(let He=0,je=Le.length;He<je;He++){let at=Le[He];zd(w,z,at,at.viewport)}}else we.length>0&&Vd(Fe,we,z,K),ft&&De.render(z),zd(w,z,K)}D!==null&&I===0&&(Ke.updateMultisampleRenderTarget(D),Ke.updateRenderTargetMipmap(D)),Q&&N.end(T),z.isScene===!0&&z.onAfterRender(T,z,K),Ae.resetDefaultState(),U=-1,F=null,R.pop(),R.length>0?(v=R[R.length-1],Ke.setTextureUnits(v.state.textureUnits),ue===!0&&ae.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,M!==null&&M.renderEnd()};function Nh(z,K,ne,Q){if(z.visible===!1)return;if(z.layers.test(K.layers)){if(z.isGroup)ne=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(K);else if(z.isLight)v.pushLight(z),z.castShadow&&v.pushShadow(z);else if(z.isSprite){let Fe=K.isArrayCamera?Te:xe;if(!z.frustumCulled||z.intersectsFrustum(Fe)){Q&&dt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Be);let we=fe.update(z),Le=z.material;Le.visible&&w.push(z,we,Le,ne,dt.z,null,K)}}else if(z.isMesh||z.isLine||z.isPoints){let Fe=K.isArrayCamera?Te:xe;if(!z.frustumCulled||z.intersectsFrustum(Fe)){let we=fe.update(z),Le=z.material;if(Q&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),dt.copy(z.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),dt.copy(we.boundingSphere.center)),dt.applyMatrix4(z.matrixWorld).applyMatrix4(Be)),Array.isArray(Le)){let He=we.groups;for(let je=0,at=He.length;je<at;je++){let ke=He[je],rt=Le[ke.materialIndex];rt&&rt.visible&&w.push(z,we,rt,ne,dt.z,ke,K)}}else Le.visible&&w.push(z,we,Le,ne,dt.z,null,K)}}}let Se=z.children;for(let Fe=0,we=Se.length;Fe<we;Fe++)Nh(Se[Fe],K,ne,Q)}function zd(z,K,ne,Q){let{opaque:ee,transmissive:Se,transparent:Fe}=z;v.setupLightsView(ne),ue===!0&&ae.setGlobalState(T.clippingPlanes,ne),Q&&_e.viewport(B.copy(Q)),ee.length>0&&Ha(ee,K,ne),Se.length>0&&Ha(Se,K,ne),Fe.length>0&&Ha(Fe,K,ne),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Vd(z,K,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let ke=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new In(1,1,{generateMipmaps:!0,type:ke?ni:Tn,minFilter:Mi,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let Se=v.state.transmissionRenderTarget[Q.id],Fe=Q.viewport||B;Se.setSize(Fe.z*T.transmissionResolutionScale,Fe.w*T.transmissionResolutionScale);let we=T.getRenderTarget(),Le=T.getActiveCubeFace(),He=T.getActiveMipmapLevel();T.setRenderTarget(Se),T.getClearColor(H),W=T.getClearAlpha(),W<1&&T.setClearColor(16777215,.5),T.clear(),ft&&De.render(ne);let je=T.toneMapping;T.toneMapping=_i;let at=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),ue===!0&&ae.setGlobalState(T.clippingPlanes,Q),Ha(z,ne,Q),Ke.updateMultisampleRenderTarget(Se),Ke.updateRenderTargetMipmap(Se),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let rt=0,Ft=K.length;rt<Ft;rt++){let Ct=K[rt],{object:Et,geometry:rn,material:Oe,group:pn}=Ct;if(Oe.side===_t&&Et.layers.test(Q.layers)){let pt=Oe.side;Oe.side=_n,Oe.needsUpdate=!0,Hd(Et,ne,Q,rn,Oe,pn),Oe.side=pt,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(Ke.updateMultisampleRenderTarget(Se),Ke.updateRenderTargetMipmap(Se))}T.setRenderTarget(we,Le,He),T.setClearColor(H,W),at!==void 0&&(Q.viewport=at),T.toneMapping=je}function Ha(z,K,ne){let Q=K.isScene===!0?K.overrideMaterial:null;for(let ee=0,Se=z.length;ee<Se;ee++){let Fe=z[ee],{object:we,geometry:Le,group:He}=Fe,je=Fe.material;je.allowOverride===!0&&Q!==null&&(je=Q),we.layers.test(ne.layers)&&Hd(we,K,ne,Le,je,He)}}function Hd(z,K,ne,Q,ee,Se){M!==null&&ee.isNodeMaterial&&M.setObject(z,ee),z.onBeforeRender(T,K,ne,Q,ee,Se),z.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ee.onBeforeRender(T,K,ne,Q,z,Se),ee.transparent===!0&&ee.side===_t&&ee.forceSinglePass===!1?(ee.side=_n,ee.needsUpdate=!0,T.renderBufferDirect(ne,K,Q,ee,z,Se),ee.side=yi,ee.needsUpdate=!0,T.renderBufferDirect(ne,K,Q,ee,z,Se),ee.side=_t):T.renderBufferDirect(ne,K,Q,ee,z,Se),z.onAfterRender(T,K,ne,Q,ee,Se)}function Gd(z){let K=0;for(let ne of z)ne.texture!==null&&K++;return K}function mo(z,K,ne){K.isScene!==!0&&(K=mt);let Q=Xe.get(z),ee=v.state.lights,Se=v.state.shadowsArray,Fe=ee.state.version,we=he.getParameters(z,ee.state,Se,K,ne,v.state.lightProbeGridArray),Le=he.getProgramCacheKey(we),He=Q.programs;Q.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?K.environment:null,Q.fog=K.fog;let je=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;Q.envMap=X.get(z.envMap||Q.environment,je),Q.envMapRotation=Q.environment!==null&&z.envMap===null?K.environmentRotation:z.envMapRotation,He===void 0&&(z.addEventListener("dispose",Qe),He=new Map,Q.programs=He,Q.programVariants=new Map);let at=He.get(Le);if(at!==void 0){if(Q.currentProgram===at&&Q.lightsStateVersion===Fe)return Xd(z,we),at}else we.uniforms=he.getUniforms(z),M!==null&&z.isNodeMaterial&&M.build(z,ne,we),z.onBeforeCompile(we,T),at=he.acquireProgram(we,Le),He.set(Le,at),Q.uniforms=we.uniforms;let ke=Q.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(ke.clippingPlanes=ae.uniform),Xd(z,we),Q.needsLights=Zx(z),Q.lightsStateVersion=Fe,Q.needsLights&&(ke.ambientLightColor.value=ee.state.ambient,ke.sunLights.value=ee.state.sun,ke.sunLightShadows.value=ee.state.sunShadow,ke.directionalLights.value=ee.state.directional,ke.directionalLightShadows.value=ee.state.directionalShadow,ke.spotLights.value=ee.state.spot,ke.spotLightShadows.value=ee.state.spotShadow,ke.rectAreaLights.value=ee.state.rectArea,ke.ltc_1.value=ee.state.rectAreaLTC1,ke.ltc_2.value=ee.state.rectAreaLTC2,ke.pointLights.value=ee.state.point,ke.pointLightShadows.value=ee.state.pointShadow,ke.hemisphereLights.value=ee.state.hemi,ke.sunShadowMatrix.value=ee.state.sunShadowMatrix,ke.sunShadowCascade.value=ee.state.sunShadowCascade,ke.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ke.spotLightMatrix.value=ee.state.spotLightMatrix,ke.spotLightMap.value=ee.state.spotLightMap,ke.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Gd(v.state.lightProbeGridArray),Q.currentProgram=at,Q.uniformsList=null,at}function qx(z,K,ne,Q,ee){let Se=Xe.get(z),Fe=Se.currentProgram.id+","+Q+","+ee,we=Se.programVariants.get(Fe);return we===void 0?(we=mo(z,K,ne),Se.programVariants.set(Fe,we)):(Se.currentProgram=we,Se.uniformsList=null,Se.outputColorSpace=Q,Se.toneMapping=ee),we}function Wd(z){if(z.uniformsList===null){let K=z.currentProgram.getUniforms();z.uniformsList=$r.seqWithValue(K.seq,z.uniforms)}return z.uniformsList}function Xd(z,K){let ne=Xe.get(z);ne.outputColorSpace=K.outputColorSpace,ne.batching=K.batching,ne.batchingColor=K.batchingColor,ne.instancing=K.instancing,ne.instancingColor=K.instancingColor,ne.instancingMorph=K.instancingMorph,ne.skinning=K.skinning,ne.morphTargets=K.morphTargets,ne.morphNormals=K.morphNormals,ne.morphColors=K.morphColors,ne.morphTargetsCount=K.morphTargetsCount,ne.numClippingPlanes=K.numClippingPlanes,ne.numIntersection=K.numClipIntersection,ne.vertexAlphas=K.vertexAlphas,ne.vertexTangents=K.vertexTangents,ne.toneMapping=K.toneMapping}function Yx(z,K,ne,Q,ee){K.isScene!==!0&&(K=mt),Ke.resetTextureUnits();let Se=K.fog,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?K.environment:null,we=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:it.workingColorSpace,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,He=X.get(Q.envMap||Fe,Le),je=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,at=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ke=!!ne.morphAttributes.position,rt=!!ne.morphAttributes.normal,Ft=!!ne.morphAttributes.color,Ct=_i;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=T.toneMapping);let Et=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,rn=Et!==void 0?Et.length:0,Oe=Xe.get(Q),pn=v.state.lights;if(ue===!0&&(Ge===!0||z!==F)){let Nt=z===F&&Q.id===U;ae.setState(Q,z,Nt)}let pt=!1,As=!1;Q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==pn.state.version||ee.isBatchedMesh&&Oe.batching===!1||!ee.isBatchedMesh&&Oe.batching===!0||ee.isBatchedMesh&&Oe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Oe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Oe.instancing===!1||!ee.isInstancedMesh&&Oe.instancing===!0||ee.isSkinnedMesh&&Oe.skinning===!1||!ee.isSkinnedMesh&&Oe.skinning===!0||ee.isInstancedMesh&&Oe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Oe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Oe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Oe.instancingMorph===!1&&ee.morphTexture!==null||Oe.envMap!==He||Q.fog===!0&&Oe.fog!==Se||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ae.numPlanes||Oe.numIntersection!==ae.numIntersection)||Oe.vertexAlphas!==je||Oe.vertexTangents!==at||Oe.morphTargets!==ke||Oe.morphNormals!==rt||Oe.morphColors!==Ft||Oe.morphTargetsCount!==rn||Oe.numLightProbeGrids!==Gd(v.state.lightProbeGridArray)?pt=!0:(Oe.outputColorSpace!==we||Oe.toneMapping!==Ct)&&(As=!0):(pt=!0,Oe.__version=Q.version);let on=Oe.currentProgram;(pt===!0||As===!0)&&(on=As===!0?qx(Q,K,ee,we,Ct):mo(Q,K,ee),M&&Q.isNodeMaterial&&M.onUpdateProgram(Q,on,Oe));let Ga=!1,ss=!1,Es=!1,ht=on.getUniforms(),Zt=Oe.uniforms;if(_e.useProgram(on.program)&&(Ga=!0,ss=!0,Es=!0),Q.id!==U&&(U=Q.id,ss=!0),Ga||F!==z){_e.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),ht.setValue(J,"projectionMatrix",z.projectionMatrix),ht.setValue(J,"viewMatrix",z.matrixWorldInverse);let Gt=ht.map.cameraPosition;Gt!==void 0&&Gt.setValue(J,bt.setFromMatrixPosition(z.matrixWorld)),At.logarithmicDepthBuffer&&ht.setValue(J,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ht.setValue(J,"isOrthographic",z.isOrthographicCamera===!0),F!==z&&(F=z,ss=!0,Es=!0)}if(Oe.needsLights&&(pn.state.sunShadowMap.length>0&&ht.setValue(J,"sunShadowMap",pn.state.sunShadowMap,Ke),pn.state.directionalShadowMap.length>0&&ht.setValue(J,"directionalShadowMap",pn.state.directionalShadowMap,Ke),pn.state.spotShadowMap.length>0&&ht.setValue(J,"spotShadowMap",pn.state.spotShadowMap,Ke),pn.state.pointShadowMap.length>0&&ht.setValue(J,"pointShadowMap",pn.state.pointShadowMap,Ke)),ee.isSkinnedMesh){ht.setOptional(J,ee,"bindMatrix"),ht.setOptional(J,ee,"bindMatrixInverse");let Nt=ee.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ht.setValue(J,"boneTexture",Nt.boneTexture,Ke))}ee.isBatchedMesh&&(ht.setOptional(J,ee,"batchingTexture"),ht.setValue(J,"batchingTexture",ee._matricesTexture,Ke),ht.setOptional(J,ee,"batchingIdTexture"),ht.setValue(J,"batchingIdTexture",ee._indirectTexture,Ke),ht.setOptional(J,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ht.setValue(J,"batchingColorTexture",ee._colorsTexture,Ke));let qn=ne.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&j.update(ee,ne,on),(ss||Oe.receiveShadow!==ee.receiveShadow)&&(Oe.receiveShadow=ee.receiveShadow,ht.setValue(J,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&K.environment!==null&&(Zt.envMapIntensity.value=K.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Gv()),ss){if(ht.setValue(J,"toneMappingExposure",T.toneMappingExposure),Oe.needsLights&&jx(Zt,Es),Se&&Q.fog===!0&&Me.refreshFogUniforms(Zt,Se),Me.refreshMaterialUniforms(Zt,Q,Y,Z,v.state.transmissionRenderTarget[z.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Nt=b,Gt=0;for(let ai of v.state.lightProbeGridArray)ai.texture!==null&&(Nt.textures[Gt]=ai.texture,Nt.min[Gt]=ai.boundingBox.min,Nt.max[Gt]=ai.boundingBox.max,Nt.resolution[Gt]=ai.resolution,Nt.intensity[Gt]=ai.intensity,Gt++);for(let ai in Nt)Nt[ai].length=Gt;Zt.probesSH.value=Nt.textures,Zt.probesMin.value=Nt.min,Zt.probesMax.value=Nt.max,Zt.probesResolution.value=Nt.resolution,Zt.probesIntensity.value=Nt.intensity}$r.upload(J,Wd(Oe),Zt,Ke)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($r.upload(J,Wd(Oe),Zt,Ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ht.setValue(J,"center",ee.center),ht.setValue(J,"modelViewMatrix",ee.modelViewMatrix),ht.setValue(J,"normalMatrix",ee.normalMatrix),ht.setValue(J,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Nt=Q.uniformsGroups;for(let Gt=0,ai=Nt.length;Gt<ai;Gt++){let Yd=Nt[Gt];Re.update(Yd,on),Re.bind(Yd,on)}}return on}function jx(z,K){z.ambientLightColor.needsUpdate=K,z.sunLights.needsUpdate=K,z.sunLightShadows.needsUpdate=K,z.directionalLights.needsUpdate=K,z.directionalLightShadows.needsUpdate=K,z.pointLights.needsUpdate=K,z.pointLightShadows.needsUpdate=K,z.spotLights.needsUpdate=K,z.spotLightShadows.needsUpdate=K,z.rectAreaLights.needsUpdate=K,z.hemisphereLights.needsUpdate=K}function Zx(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(z,K,ne){let Q=Xe.get(z);Q.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Xe.get(z.texture).__webglTexture=K,Xe.get(z.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,K){let ne=Xe.get(z);ne.__webglFramebuffer=K,ne.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(z,K=0,ne=0){D=z,P=K,I=ne;let Q=null,ee=!1,Se=!1;if(z){let we=Xe.get(z);if(we.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(J.FRAMEBUFFER,we.__webglFramebuffer),B.copy(z.viewport),O.copy(z.scissor),V=z.scissorTest,_e.viewport(B),_e.scissor(O),_e.setScissorTest(V),U=-1;return}else if(we.__webglFramebuffer===void 0)Ke.setupRenderTarget(z);else if(we.__hasExternalTextures)Ke.rebindTextures(z,Xe.get(z.texture).__webglTexture,Xe.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let je=z.depthTexture;if(we.__boundDepthTexture!==je){if(je!==null&&Xe.has(je)&&(z.width!==je.image.width||z.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(z)}}let Le=z.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Se=!0);let He=Xe.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(He[K])?Q=He[K][ne]:Q=He[K],ee=!0):z.samples>0&&Ke.useMultisampledRTT(z)===!1?Q=Xe.get(z).__webglMultisampledFramebuffer:Array.isArray(He)?Q=He[ne]:Q=He,B.copy(z.viewport),O.copy(z.scissor),V=z.scissorTest}else B.copy(ie).multiplyScalar(Y).round(),O.copy(ce).multiplyScalar(Y).round(),V=me;if(ne!==0&&(Q=A),_e.bindFramebuffer(J.FRAMEBUFFER,Q)&&_e.drawBuffers(z,Q),_e.viewport(B),_e.scissor(O),_e.setScissorTest(V),ee){let we=Xe.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+K,we.__webglTexture,ne)}else if(Se){let we=K;for(let Le=0;Le<z.textures.length;Le++){let He=Xe.get(z.textures[Le]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Le,He.__webglTexture,ne,we)}}else if(z!==null&&ne!==0){let we=Xe.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,we.__webglTexture,ne)}U=-1};function qd(z){let K=Xe.get(z);return(K.__readFormat!==z.format||K.__readType!==z.type)&&(K.__readFormat=z.format,K.__readType=z.type,K.__formatReadable=At.textureFormatReadable(z.format),K.__typeReadable=At.textureTypeReadable(z.type)),K}this.readRenderTargetPixels=function(z,K,ne,Q,ee,Se,Fe,we=0){if(!(z&&z.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Xe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le){let He=_e.getBoundFramebuffer(J.READ_FRAMEBUFFER);_e.bindFramebuffer(J.READ_FRAMEBUFFER,Le);try{let je=z.textures[we],at=je.format,ke=je.type;z.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+we);let rt=qd(je);if(rt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=z.width-Q&&ne>=0&&ne<=z.height-ee&&J.readPixels(K,ne,Q,ee,ye.convert(at),ye.convert(ke),Se)}finally{_e.bindFramebuffer(J.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(z,K,ne,Q,ee,Se,Fe,we=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Xe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(K>=0&&K<=z.width-Q&&ne>=0&&ne<=z.height-ee){let He=_e.getBoundFramebuffer(J.READ_FRAMEBUFFER);_e.bindFramebuffer(J.READ_FRAMEBUFFER,Le);let je=z.textures[we],at=je.format,ke=je.type;z.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+we);let rt=qd(je);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ft),J.bufferData(J.PIXEL_PACK_BUFFER,Se.byteLength,J.STREAM_READ),J.readPixels(K,ne,Q,ee,ye.convert(at),ye.convert(ke),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(J.READ_FRAMEBUFFER,He);let Ct=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await bm(J,Ct,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ft),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Se),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Ft),J.deleteSync(Ct),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,K=null,ne=0){let Q=Math.pow(2,-ne),ee=Math.floor(z.image.width*Q),Se=Math.floor(z.image.height*Q),Fe=K!==null?K.x:0,we=K!==null?K.y:0;Ke.setTexture2D(z,0),_e.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,ne,0,0,Fe,we,ee,Se),_e.unbindTexture()},this.copyTextureToTexture=function(z,K,ne=null,Q=null,ee=0,Se=0){let Fe,we,Le,He,je,at,ke,rt,Ft,Ct=z.isCompressedTexture?z.mipmaps[Se]:z.image;if(ne!==null)Fe=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Le=ne.isBox3?ne.max.z-ne.min.z:1,He=ne.min.x,je=ne.min.y,at=ne.isBox3?ne.min.z:0;else{let ht=Math.pow(2,-ee);Fe=Math.floor(z.width*ht),we=Math.floor(z.height*ht),z.isDataArrayTexture?Le=Ct.depth:z.isData3DTexture?Le=Math.floor(Ct.depth*ht):Le=1,He=0,je=0,at=0}Q!==null?(ke=Q.x,rt=Q.y,Ft=Q.z):(ke=0,rt=0,Ft=0);let Et=ye.convert(K.format),rn=ye.convert(K.type),Oe;K.isData3DTexture?(Ke.setTexture3D(K,0),Oe=J.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ke.setTexture2DArray(K,0),Oe=J.TEXTURE_2D_ARRAY):(Ke.setTexture2D(K,0),Oe=J.TEXTURE_2D),_e.activeTexture(J.TEXTURE0),_e.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,K.flipY),_e.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),_e.pixelStorei(J.UNPACK_ALIGNMENT,K.unpackAlignment);let pn=_e.getParameter(J.UNPACK_ROW_LENGTH),pt=_e.getParameter(J.UNPACK_IMAGE_HEIGHT),As=_e.getParameter(J.UNPACK_SKIP_PIXELS),on=_e.getParameter(J.UNPACK_SKIP_ROWS),Ga=_e.getParameter(J.UNPACK_SKIP_IMAGES);_e.pixelStorei(J.UNPACK_ROW_LENGTH,Ct.width),_e.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ct.height),_e.pixelStorei(J.UNPACK_SKIP_PIXELS,He),_e.pixelStorei(J.UNPACK_SKIP_ROWS,je),_e.pixelStorei(J.UNPACK_SKIP_IMAGES,at);let ss=z.isDataArrayTexture||z.isData3DTexture,Es=K.isDataArrayTexture||K.isData3DTexture;if(z.isDepthTexture){let ht=Xe.get(z),Zt=Xe.get(K),qn=Xe.get(ht.__renderTarget),Nt=Xe.get(Zt.__renderTarget);_e.bindFramebuffer(J.READ_FRAMEBUFFER,qn.__webglFramebuffer),_e.bindFramebuffer(J.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Gt=0;Gt<Le;Gt++)ss&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xe.get(z).__webglTexture,ee,at+Gt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xe.get(K).__webglTexture,Se,Ft+Gt)),J.blitFramebuffer(He,je,He+Fe,je+we,ke,rt,ke+Fe,rt+we,J.DEPTH_BUFFER_BIT,J.NEAREST);_e.bindFramebuffer(J.READ_FRAMEBUFFER,null),_e.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ee!==0||z.isRenderTargetTexture||Xe.has(z)){let ht=Xe.get(z),Zt=Xe.get(K);_e.bindFramebuffer(J.READ_FRAMEBUFFER,C),_e.bindFramebuffer(J.DRAW_FRAMEBUFFER,E);for(let qn=0;qn<Le;qn++)ss?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ht.__webglTexture,ee,at+qn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ht.__webglTexture,ee),Es?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Zt.__webglTexture,Se,Ft+qn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Zt.__webglTexture,Se),ee!==0?J.blitFramebuffer(He,je,He+Fe,je+we,ke,rt,ke+Fe,rt+we,J.COLOR_BUFFER_BIT,J.NEAREST):Es?J.copyTexSubImage3D(Oe,Se,ke,rt,Ft+qn,He,je,Fe,we):J.copyTexSubImage2D(Oe,Se,ke,rt,He,je,Fe,we);_e.bindFramebuffer(J.READ_FRAMEBUFFER,null),_e.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Es?z.isDataTexture||z.isData3DTexture?J.texSubImage3D(Oe,Se,ke,rt,Ft,Fe,we,Le,Et,rn,Ct.data):K.isCompressedArrayTexture?J.compressedTexSubImage3D(Oe,Se,ke,rt,Ft,Ct.width,Ct.height,Le,Et,Ct.data):J.texSubImage3D(Oe,Se,ke,rt,Ft,Fe,we,Le,Et,rn,Ct):z.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Se,ke,rt,Fe,we,Et,rn,Ct.data):z.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Se,ke,rt,Ct.width,Ct.height,Et,Ct.data):J.texSubImage2D(J.TEXTURE_2D,Se,ke,rt,Fe,we,Et,rn,Ct);_e.pixelStorei(J.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(J.UNPACK_IMAGE_HEIGHT,pt),_e.pixelStorei(J.UNPACK_SKIP_PIXELS,As),_e.pixelStorei(J.UNPACK_SKIP_ROWS,on),_e.pixelStorei(J.UNPACK_SKIP_IMAGES,Ga),Se===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&J.generateMipmap(Oe),_e.unbindTexture()},this.initRenderTarget=function(z){Xe.get(z).__webglFramebuffer===void 0&&Ke.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Ke.setTextureCube(z,0):z.isData3DTexture?Ke.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Ke.setTexture2DArray(z,0):Ke.setTexture2D(z,0),_e.unbindTexture()},this.resetState=function(){P=0,I=0,D=null,_e.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Wv={Joint:null,Root:-.9,Twist:-.5,Tip:.85};function to(n){let e=[],t=new Ne,i=new Ne,s=new Ne,r=new Ne;for(let[l,[h,f]]of n.joints){let[,u,d]=/^(.+?)(Joint|Root|Twist|Tip)$/.exec(l)||[];if(!u)continue;let p=u.endsWith("ForeArm")&&d!=="Joint",_=n.joints.get(p?u.replace("ForeArm","Hand"):u);if(!_)continue;let g=d==="Joint"?/Hand$/.test(u)?.9:/^(Left|Right)(Arm|UpLeg)$/.test(u)?.05:.5:p&&d==="Twist"?.5:Wv[d];e.push({bone:h,rest:f,source:_,inverse:_[1].clone().invert(),amount:g,joint:d==="Joint"})}let o=l=>(t.set(0,l.y,0,l.w),t.lengthSq()<1e-10?t.identity():t.normalize()),a=(l,h)=>{l.w<0&&l.set(-l.x,-l.y,-l.z,-l.w);let f=h<0;return s.copy(r).slerp(l,Math.abs(h)),f?s.invert():s},c=new Ne;return()=>{for(let{bone:l,rest:h,source:f,inverse:u,amount:d,joint:p}of e)i.copy(u).multiply(f[0].quaternion),o(i),p?(c.copy(i).multiply(s.copy(t).invert()),c.copy(a(c,.5)),l.quaternion.copy(h).multiply(c).multiply(a(t,d))):l.quaternion.copy(h).multiply(a(t,d))}}var Xv={Arm:"ForeArm",ForeArm:"Hand",Hand:"HandMiddle1",UpLeg:"Leg",Leg:"Foot",Foot:"ToeBase"},af=["Left","Right"],qv=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"];function og(n){let e=n.indexOf(10),t=JSON.parse(new TextDecoder().decode(n.subarray(0,e)));if(t.format!=="hs-actions/3")throw Error("Unknown motion file");let i=n.subarray(e+1),s=i.length/2,r=new Int16Array(s),o=0,a=0;for(let c of Object.values(t.clips)){let l=c.frames+1;c.start=a,c.seconds=c.frames/t.fps;for(let h=0;h<t.joints.length;h++,a+=4*l)for(let f=0;f<4;f++)for(let u=0,d=0;u<l;u++,o++)d+=(i[o]|i[o+s]<<8)<<16>>16,r[a+4*u+f]=d}if(o!==s)throw Error("Incomplete motion file");for(let c of Object.values(t.clips))for(let l in c.fingers)c.fingers[l]=new Ne(...c.fingers[l]).normalize();return{...t,turns:r}}var Yv=new G;function ag(n,e){let t=n.joints.get("Hips")[0];return t.parent.updateWorldMatrix(!0,!1),e.copy(t.position).applyMatrix4(t.parent.matrixWorld).sub(Yv.copy(n.home).applyMatrix4(t.parent.matrixWorld)),e.y=0,e}var lg=(n,e=.5)=>n.multiplyScalar(n.length()/(n.length()+e));function cg(n,e){let{joints:t}=n,i=[],s=new Map,r=new Map,o=new Ne,a=new Ne,c=new Ne,l=new G,h=to(n),f=t.get("Hips")[0];f.traverse(C=>{let E=t.get(C.name);E?.[0]===C&&(s.set(C,(s.get(C.parent)||o).clone().multiply(E[1])),/Eye$|(Joint|Root|Twist|Tip)$/.test(C.name)||i.push({bone:C,rest:E[1],row:e.joints.indexOf(C.name),hand:/^(Left|Right)Hand(?=.)/.exec(C.name)?.[0],now:new Ne}))});let u=C=>{let E=JSON.stringify(C.next);if(!r.has(E)){let P=new Map;r.set(E,i.map(({bone:I,rest:D})=>{let U=(P.get(I.parent)||o).clone().multiply(D),F=C.next[I.name],B=F&&t.get(I.name.replace(/(Fore)?Arm$|Hand$|(Up)?Leg$|Foot$/,O=>Xv[O]))?.[0];return B&&U.premultiply(a.setFromUnitVectors(l.copy(B.position).applyQuaternion(U).normalize(),new G(...F))),P.set(I,U),U}))}return r.get(E)},d={LeftHand:new Ne,RightHand:new Ne},p=new Map(i.map(C=>[C.bone,C.now])),_=(C,E)=>{let P=0;for(let I=t.get(C)[0];I!==f;I=I.parent)P+=l.copy(I.position).applyQuaternion(E.get(I.parent)).y;return P},g=(C,E)=>{E.copy(f.position);for(let P=t.get(C)[0];P!==f;P=P.parent)E.add(l.copy(P.position).applyQuaternion(p.get(P.parent)));return E},m=(C,E,P,I)=>{let D=B=>I?se.clamp(B,0,C):(B%C+C)%C,U=P*P,F=U*P;return[[D(E-1),(-P+2*U-F)/2],[D(E),(2-5*U+3*F)/2],[D(E+1),(P+4*U-3*F)/2],[D(E+2),(F-U)/2]]},y=(C,E,P,I)=>E.reduce((D,[U,F])=>D+C[P*U+I]*F,0),S=(C,E)=>{let{home:P}=n,I=u(C);for(let[U,F]of i.entries()){if(F.hand&&C.fingers[F.bone.name]){F.now.copy(d[F.hand]).multiply(C.fingers[F.bone.name]).multiply(I[U]);continue}if(F.row<0){F.now.copy(p.get(F.bone.parent)||o).multiply(F.rest);continue}let B=C.start+F.row*(C.frames+1)*4;c.fromArray(e.turns,B+E[1][0]*4),F.now.set(0,0,0,0);for(let[O,V]of E){a.fromArray(e.turns,B+O*4);let H=a.dot(c)<0?-V:V;F.now.x+=a.x*H,F.now.y+=a.y*H,F.now.z+=a.z*H,F.now.w+=a.w*H}F.now.normalize(),d[F.bone.name]?.copy(F.now),F.now.multiply(I[U])}f.position.set(P.x+y(C.move,E,3,0)*P.y,0,P.z+y(C.move,E,3,2)*P.y);let D=1/0;for(let U of qv)D=Math.min(D,_(U,p)-_(U,s));f.position.y=P.y*(1+Math.max(0,y(C.lift,E,1,0)))-D},b=new Map,w=C=>{if(b.has(C))return b.get(C);let{home:E}=n,P=E.y,I=C.frames,D=[[],[]];for(let F=0;F<I;F++){S(C,m(I,F,0,C.open));for(let[B,O]of af.entries())D[B].push(g(O+"ToeBase",new G))}let U=D.map((F,B)=>{let O=E.y+_(af[B]+"ToeBase",s),V=(le,ie)=>Math.hypot(le.x-ie.x,le.z-ie.z),H=le=>F[C.open?se.clamp(le,0,I-1):(le%I+I)%I],W=F.map((le,ie)=>le.y-O<.045*P&&V(H(ie+1),H(ie-1))*15<.85*P),q=[],Z=W.indexOf(!1),Y=C.open||Z<0?0:Z;for(let le=Y;le<Y+I;){if(!W[le%I]){le++;continue}let ie=le,ce=H(le).clone();for(;ie+1<Y+I&&W[(ie+1)%I]&&V(H(ie+1),ce)<.09*P;)ie++,ce.lerp(H(ie),1/(ie-le+1));ie-le>=2&&q.push({i:le,to:ie,mid:ce}),le=ie+1}let te=new Float32Array(2*I);for(let[le,{i:ie,to:ce,mid:me}]of q.entries()){for(let Be=ie;Be<=ce;Be++)te[2*(Be%I)]=me.x-H(Be).x,te[2*(Be%I)+1]=me.z-H(Be).z;if(C.open&&le+1===q.length){for(let Be=ce+1;Be<I;Be++)te[2*Be]=te[2*ce],te[2*Be+1]=te[2*ce+1];break}let xe=q[(le+1)%q.length],Te=xe.i+(le+1===q.length?I:0),ue=H(ce),Ge=H(xe.i);for(let Be=ce+1;Be<Te;Be++){let bt=se.smoothstep(Be,ce,Te);te[2*(Be%I)]=(me.x-ue.x)*(1-bt)+(xe.mid.x-Ge.x)*bt,te[2*(Be%I)+1]=(me.z-ue.z)*(1-bt)+(xe.mid.z-Ge.z)*bt}}if(C.open&&q.length)for(let le=0;le<q[0].i;le++)te[2*le]=te[2*q[0].i],te[2*le+1]=te[2*q[0].i+1];return te});return b.set(C,U),U},v=new G,x=new G,R=new G,N=new G,T=new G,L=new G,M=(C,E,P)=>{g(C+"UpLeg",v),g(C+"Leg",x),g(C+"Foot",R);let I=x.clone().sub(v),D=R.clone().sub(x),U=I.length(),F=D.length();T.copy(R).sub(v);let B=T.length();T.x+=E,T.z+=P;let O=Math.min(T.length(),Math.max(B,(U+F)*.998));T.normalize();let V=p.get(t.get(C+"UpLeg")[0]),H=p.get(t.get(C+"Leg")[0]);if(L.copy(I).addScaledVector(T,-I.dot(T)),L.length()<1e-5)return;L.normalize();let W=(U*U-F*F+O*O)/(2*O),q=Math.sqrt(Math.max(0,U*U-W*W));N.copy(T).multiplyScalar(W).addScaledVector(L,q),V.premultiply(a.setFromUnitVectors(I.normalize(),l.copy(N).normalize())),N.negate().addScaledVector(T,O),H.premultiply(a.setFromUnitVectors(D.normalize(),N.normalize()))},A=(C,E)=>{let P=e.clips[C],I=w(P),D=se.euclideanModulo(E/P.seconds,1)*P.frames,U=Math.min(P.frames-1,Math.floor(D)),F=m(P.frames,U,D-U,P.open);S(P,F);let B=P.open?F.map(([O,V])=>[Math.min(O,P.frames-1),V]):F;for(let[O,V]of af.entries())M(V,y(I[O],B,2,0),y(I[O],B,2,1));for(let O of i)O.bone.quaternion.copy(p.get(O.bone.parent)||o).invert().multiply(O.now);h()};return A.touch=(C,E)=>{let P=e.clips[C],I=se.euclideanModulo(E/P.seconds,1)*P.frames,D=Math.min(P.frames-1,Math.floor(I)),U=I-D;return(P.touch||[]).map(({a:F,b:B,v:O})=>{let V=H=>O[4*D+H]*(1-U)+O[4*D+4+H]*U;return{a:F,b:B,way:new G(V(0),V(1),V(2)),weight:V(3)}}).filter(F=>F.weight>.001)},A.fist=(C,E="Guard")=>{let P=e.clips[E],I=u(P),D=new Map,U=new Map;for(let[F,B]of i.entries()){if(B.bone.name===C+"Hand"&&U.set(B.bone,I[F]),B.hand!==C+"Hand")continue;if(!P.fingers[B.bone.name]){U.set(B.bone,U.get(B.bone.parent).clone().multiply(B.rest));continue}let O=P.fingers[B.bone.name].clone().multiply(I[F]);U.set(B.bone,O),D.set(B.bone,U.get(B.bone.parent).clone().invert().multiply(O))}return D},A.refresh=()=>{r.clear(),b.clear()},A}function jv(n=globalThis){return typeof n.WeakRef=="function"&&typeof n.FinalizationRegistry=="function"}function hg(n){try{if(!jv())throw Error("Missing weak-reference support");return new Vc(n)}catch(e){throw location.replace("reel.html"),e}}var Wc={female:{haircut:{long01:"Long hair",ponytail01:"Ponytail"},outfit:{c:"Tee & leggings",s:"Jersey & shorts",tank:"Tank top & shorts"}},male:{haircut:{short01:"Short crop",short04:"Slicked back"},outfit:{casual:"Tee & straight jeans",sport:"Jersey & sport shorts"}}},Ti=[{id:"c06",skin:15514525,route:"a06",height:166,label:"A06",family:"female",pair:"pair",alt:"s06",kit:"c",hair:"long01",color:1276272},{id:"c08",skin:14990241,route:"a08",height:171,label:"A08",family:"female",pair:"pair",alt:"s08",kit:"c",hair:"ponytail01",color:10042199},{id:"s06",skin:14990498,route:"s06",height:169,label:"A06 Studio",family:"female",pair:"studio-pair",alt:"c06",kit:"s",hair:"ponytail01",jersey:17},{id:"s08",skin:15448732,route:"s08",height:166,label:"A08 Studio",family:"female",pair:"studio-pair",alt:"c08",kit:"s",hair:"long01",jersey:8},{id:"m01",skin:14002318,route:"m01",height:178,label:"M01",family:"male",pair:"men",alt:"m01alt",kit:"casual",hair:"short01",color:3566217},{id:"m02",skin:6241320,lips:1.34,stubble:!0,route:"m02",height:184,label:"M02",family:"male",pair:"men",alt:"m02alt",kit:"sport",hair:"short04",jersey:2},{id:"m03",skin:15644824,route:"m03",height:181,label:"M03 \xB7 Blond",family:"male",pair:"men-blond",partner:"m01",alt:"m03alt",kit:"casual",hair:"short01",color:2709851,number:3,hairTint:16764556},{id:"f01",skin:14990240,route:"f01",height:168,label:"F01 \xB7 Blonde",family:"female",pair:"women-blonde",partner:"c06",alt:"f01alt",kit:"c",hair:"long01",color:6642332,hairTint:16766348}],ya=Ti.map(n=>n.id),Zv=[...Ti,{...Vn("f01"),id:"f01alt",motion:"f01",kit:"s",hair:"ponytail01",jersey:21},...Ti.filter(n=>n.family==="male").map(n=>({...n,id:n.alt,motion:n.id,kit:n.kit==="sport"?"casual":"sport",jersey:n.kit==="sport"?0:n.number||1,color:9127738}))],js=Object.assign(Object.create(null),{c06:["white-clay","android"],m01:["white-clay","android"]}),lf=new Map;for(let n of Zv)for(let e of["","-lite"]){let t=n.id+e;lf.set(t+".glb",{...n,suffix:e,body:t+".body",moves:(n.motion||n.id)+".moves",public:ya.includes(n.id),...js[n.id]?{clay:t+".clay",android:t+".android"}:{}})}var _a=[...new Set(Array.from(lf,([n,e])=>[n,e.body,e.moves,e.clay,e.android]).flat().filter(Boolean))];_a.push("actions.moves");for(let n of Ti)_a.push(n.id+".costume",n.id+"-lite.costume");for(let n of Ti)_a.push(n.id+".figure");var Kv=["hero","santa","pirate","chef","knight","space","wolf","angel","kimono","hoodie"];_a.push(...Kv.map(n=>"outfits/"+n+".outfit"));for(let n of Ti)n.family==="female"&&_a.push(n.id+".sport",n.id+"-lite.sport");var WE=["k04f","k04f-costume","k04m","k07f","k07m","k11f","k11m"].map(n=>"kids/"+n+".glb"),bn=n=>lf.get(n);function Vn(n){return Ti.find(e=>e.id===n)}function Jv(n,e,t,{position:i,uv:s,index:r}){let o=i,a=o.length/3,c=Array.from({length:a},()=>new Set),l=new Float32Array(a*4),h=y=>o[3*y+1]<.9;for(let y=0;y<r.length;y+=3){let S=[r[y],r[y+1],r[y+2]];if(!S.every(h))continue;let b=(s[2*S[0]]+s[2*S[1]]+s[2*S[2]])/3,w=(s[2*S[0]+1]+s[2*S[1]+1]+s[2*S[2]+1])/3;for(let[v,x]of S.entries()){c[x].add(S[(v+1)%3]).add(S[(v+2)%3]);for(let R of[.3,.6]){let N=Math.min(e-1,Math.max(0,Math.floor((s[2*x]*(1-R)+b*R)*e))),L=4*(Math.min(t-1,Math.max(0,Math.floor((s[2*x+1]*(1-R)+w*R)*t)))*e+N);for(let M=0;M<3;M++)l[4*x+M]+=n[L+M];l[4*x+3]++}}}let f=new Map,u=new Float32Array(a*3),d=new Float32Array(a).fill(1/0),p=[];for(let y=0;y<a;y++)if(l[4*y+3]){let S=[0,1,2].map(b=>Math.round(o[3*y+b]*2e4)).join();(f.get(S)??f.set(S,[]).get(S)).push(y)}for(let y of f.values()){let S=y.filter((b,w)=>!y.slice(0,w).some(v=>Math.hypot(s[2*b]-s[2*v],s[2*b+1]-s[2*v+1])<.004));if(!(S.length<2)){for(let b=0;b<3;b++){let w=S.reduce((v,x)=>v+l[4*x+b]/l[4*x+3],0)/S.length;for(let v of y)u[3*v+b]=Math.max(-46,Math.min(46,w-l[4*v+b]/l[4*v+3]))}for(let b of y)d[b]=0,p.push(b)}}if(!p.length)return null;let _=p.slice(),g=(y,S)=>Math.hypot(o[3*y]-o[3*S],o[3*y+1]-o[3*S+1],o[3*y+2]-o[3*S+2]);for(let y=0;y<3;y++){let S=u.slice();for(let b of _){let w=[b,b,...[...c[b]].filter(v=>d[v]===0)];for(let v=0;v<3;v++)u[3*b+v]=w.reduce((x,R)=>x+S[3*R+v],0)/w.length}}for(let y=0;y<p.length;y++){let S=p[y];for(let b of c[S]){let w=d[S]+g(S,b);w<d[b]-1e-6&&w<.075&&(d[b]=w,p.push(b))}}let m=[...new Set(p)].filter(y=>d[y]>0);for(let y=0;y<40;y++)for(let S of m){let b=1-.5*(d[S]/.075)**2;for(let w=0;w<3;w++){let v=0;for(let x of c[S])v+=u[3*x+w];u[3*S+w]=b*v/c[S].size}}for(let y of m){let S=1-d[y]/.075,b=Math.min(1,S*2.5);for(let w=0;w<3;w++)u[3*y+w]*=b}return u}function ug(n,e,t,i){let s=Jv(n,e,t,i);if(!s)return!1;let{uv:r,index:o}=i,a=new Uint8Array(e*t),c=l=>s[3*l]||s[3*l+1]||s[3*l+2];for(let l of[0,3])for(let h=0;h<o.length;h+=3){let f=o[h],u=o[h+1],d=o[h+2];if(!c(f)&&!c(u)&&!c(d))continue;let p=r[2*f]*e-.5,_=r[2*f+1]*t-.5,g=r[2*u]*e-.5,m=r[2*u+1]*t-.5,y=r[2*d]*e-.5,S=r[2*d+1]*t-.5,b=(g-p)*(S-_)-(y-p)*(m-_);if(Math.abs(b)<1e-6)continue;let w=l*Math.hypot(y-g,S-m)/Math.abs(b),v=l*Math.hypot(p-y,_-S)/Math.abs(b),x=l*Math.hypot(g-p,m-_)/Math.abs(b),R=Math.max(0,Math.ceil(Math.min(p,g,y)-l)),N=Math.min(e-1,Math.floor(Math.max(p,g,y)+l)),T=Math.max(0,Math.ceil(Math.min(_,m,S)-l)),L=Math.min(t-1,Math.floor(Math.max(_,m,S)+l));for(let M=T;M<=L;M++)for(let A=R;A<=N;A++){let C=M*e+A;if(a[C])continue;let E=((g-A)*(S-M)-(y-A)*(m-M))/b,P=((y-A)*(_-M)-(p-A)*(S-M))/b,I=1-E-P;if(!(E<-w-1e-6||P<-v-1e-6||I<-x-1e-6)){if(a[C]=1,l){E=Math.max(0,E),P=Math.max(0,P),I=Math.max(0,I);let D=E+P+I;E/=D,P/=D,I/=D}for(let D=0;D<3;D++)n[4*C+D]+=E*s[3*f+D]+P*s[3*u+D]+I*s[3*d+D]}}}return!0}function Xc(...n){let e=new Map,t=[];n.forEach(([i,s],r)=>{for(let o=0;o<i.length;o+=3){let a=Math.round(i[o]*2e4)+","+Math.round(i[o+1]*2e4)+","+Math.round(i[o+2]*2e4),c=[r,o,s[o],s[o+1],s[o+2]];(e.get(a)??e.set(a,[]).get(a)).push(c)}});for(let i of e.values())for(;i.length>1;){let s=i.shift(),r=i.filter(o=>s[2]*o[2]+s[3]*o[3]+s[4]*o[4]>.97);if(r.length){for(let o of r)i.splice(i.indexOf(o),1);t.push([s,...r].map(o=>[o[0],o[1]]))}}return t}function Ai(n,...e){for(let t of n){let i=0,s=0,r=0;for(let[a,c]of t){let l=e[a];i+=l[c],s+=l[c+1],r+=l[c+2]}let o=Math.hypot(i,s,r);if(!(o<1e-6))for(let[a,c]of t){let l=e[a];l[c]=i/o,l[c+1]=s/o,l[c+2]=r/o}}}var fg=new WeakMap,Zs=(n,e,t)=>fg.set(n,{position:e,normal:t});function jt(n){n.computeVertexNormals();let e=fg.get(n);e&&Ai(e.joins??=Xc([e.position,e.normal]),n.attributes.normal.array)}function Ks(n,e,t,i=1){let s=n.attributes.position,r=e.attributes.position,o=n.boundingBox.min.y,a=e.boundingBox.max.y,c=Array.from({length:64},()=>[]),l=.022*t,h=(f,u)=>Math.floor((Math.atan2(u,f)/Math.PI+1)*32)&63;for(let f=0;f<r.count;f++){let u=r.getY(f),d=r.getX(f),p=r.getZ(f)-l,_=Math.hypot(d,p);u>=o-.095*t&&_>.05&&c[h(d,p)].push([d/_,p/_,u,_])}for(let f=0;f<s.count;f++){let u=s.getX(f),d=s.getZ(f)-l,p=(s.getY(f)-o)/t;if(p>=.175)continue;let _=s.getY(f)-.05*i*t*(1-se.smoothstep(p,.022,.175)),g=Math.hypot(u,d);if(!g)continue;let m=g,y=h(u,d);for(let v=y-6;v<=y+6;v++)for(let[x,R,N,T]of c[v&63]){let L=(u*x+d*R)/g;L<.86||(m=Math.max(m,T+.015*i*t-.36*t*(1-L)-.32*Math.abs(N-_)))}let S=1+(m/g-1)*(1-se.smoothstep(_,a,a+.081*t)),b=(1-se.smoothstep(Math.abs(u),.013,.064))*se.smoothstep(-d,.055,.1),w=1-se.smoothstep(p,.053,.175);s.setXYZ(f,u*S*(1+.012*i*w),_,l+d*S-.024*i*t*b*w)}s.needsUpdate=!0,jt(n),nn(n)}function dg(n,e){let{position:t,skinIndex:i,skinWeight:s}=n.attributes,r=e.attributes.position,{skinIndex:o,skinWeight:a}=e.attributes;e.boundingBox||e.computeBoundingBox();let c=e.boundingBox.max.y,l=c-.2,h=c+.045,f=[];for(let u=0;u<r.count;u++)r.getY(u)>l-.03&&f.push(u);for(let u=0;u<t.count;u++){let d=t.getX(u),p=t.getY(u),_=t.getZ(u);if(p<l||p>h||Math.abs(d)>.21)continue;let g=f.map(x=>[(r.getX(x)-d)**2+(r.getY(x)-p)**2+(r.getZ(x)-_)**2,x]).sort((x,R)=>x[0]-R[0]).slice(0,4),m=(1-se.smoothstep(Math.sqrt(g[0][0]),.012,.06))*se.smoothstep(p,l,l+.05);if(!m)continue;let y=new Map,S=(x,R)=>R&&y.set(x,(y.get(x)||0)+R),b=0;for(let x of g)b+=x[2]=1/(x[0]+1e-6);for(let x=0;x<4;x++){S(i.getComponent(u,x),s.getComponent(u,x)*(1-m));for(let[,R,N]of g)S(o.getComponent(R,x),a.getComponent(R,x)*m*N/b)}let w=[...y].sort((x,R)=>R[1]-x[1]).slice(0,4),v=w.reduce((x,R)=>x+R[1],0);for(let x=0;x<4;x++)i.setComponent(u,x,w[x]?.[0]??0),s.setComponent(u,x,(w[x]?.[1]??0)/v)}i.needsUpdate=s.needsUpdate=!0}var $v={Face:{width:"Face width",length:"Face length",jaw:"Jaw width",round:"Jaw roundness",chin:"Chin length"},Eyes:{eyes:"Eye width",open:"Eye opening",brows:"Brow height"},Nose:{nose:"Nose width",bridge:"Nose bridge"},Mouth:{mouth:"Mouth width",lips:"Lip fullness"}},Qv=Object.values($v).flatMap(n=>Object.keys(n)),ii=se.smoothstep,pg=se.clamp;function gg(n){if(!n||typeof n!="object"||Array.isArray(n))throw Error("Invalid face");let e={};for(let[t,i]of Object.entries(n)){if(!Qv.includes(t)||!Number.isFinite(i)||Math.abs(i)>100)throw Error("Invalid face");i&&(e[t]=i)}return e}function qc(n,e){if(!e||!Object.values(e).some(Boolean))return n;let t=s=>(e[s]||0)/100,i={...n};for(let s of["width","length"])i[s]=pg((n?.[s]||0)+.05*t(s),-.08,.08);for(let s of["nose","mouth","eyes","lips","brows"])i[s]=pg((n?.[s]||0)+t(s),-1.3,1.3);return i.form=Object.fromEntries(["jaw","round","chin","bridge","open"].map(s=>[s,t(s)])),i}function cf(n,e){let t=0;for(let i=0;i<n.length;i+=3){let s=e-n[i+1];Math.abs(n[i])<.012&&n[i+2]>.108&&s>t&&s<.15&&(t=s)}return t}function eS(n,e,t){let i=new Map,s=[],r=new Map;for(let a=0;a<n.length;a+=3){let c=[0,1,2].map(l=>Math.round(n[a+l]*1e5)).join();i.has(c)||i.set(c,a),s.push(i.get(c))}for(let a=0;a<e.length;a+=3)for(let c=0;c<3;c++){let l=s[e[a+c]],h=s[e[a+(c+1)%3]];if(l===h)continue;let f=l<h?l+"/"+h:h+"/"+l;r.set(f,(r.get(f)||0)+1)}let o=new Set;for(let[a,c]of r)if(c===1)for(let l of a.split("/").map(Number)){let h=t-n[l+1];(h>.1||h>.06&&n[l+2]<.06)&&o.add(l)}return[...o]}function Yc(n,e,t,i=.025){let s=eS(n,e,t),r=new Float32Array(n.length/3).fill(1);for(let o=0;o<n.length;o+=3){if(t-n[o+1]<.03)continue;let a=1;for(let c of s)a=Math.min(a,(n[o]-n[c])**2+(n[o+1]-n[c+1])**2+(n[o+2]-n[c+2])**2);r[o/3]=ii(Math.sqrt(a),0,i)}return r}function xg(n,e,t,i,s,r){let o=Math.abs(e),a=Math.sign(e);if(r[0]=r[1]=r[2]=0,n.jaw||n.round){let c=ii(i,-.01,.03),l=h=>1-(1-Math.min(o/h,1))**2;r[0]+=a*n.jaw*.0045*l(.06)*ii(t,.036,.07)*(1-ii(t,s-.012,s+.045))*c,r[0]+=a*n.round*.004*l(.038)*ii(t,s-.045,s-.014)*(1-ii(t,s,s+.045))*c}if(n.chin&&(r[1]-=n.chin*.0035*ii(t,.084,s-.002)*(1-ii(t,s+.002,s+.034))*(1-ii(o,.02,.07))*ii(i,.03,.09)),n.bridge){let c=e/.0125,l=(t-.012)/.026,h=Math.max(0,1-c*c-l*l)**2;r[2]+=n.bridge*.0024*h*ii(i,.1,.135)}return r}var mg=.12;function yg(n,e,t){for(let{rest:i,attr:s}of e){for(let r=0;r<i.length;r++)n[r]-=t*mg*i[r],s.array[r]=i[r]*(1+t*mg);s.needsUpdate=!0}}var tS={Build:"weight muscle proportions","Neck & shoulders":"neckGirth neckLength shoulderWidth shoulderMuscle",Torso:"chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing","Waist & pelvis":"waist belly hipWidth hipDepth seat","Arms & hands":"upperArmLength forearmLength upperArm forearm handSize fingerLength","Legs & feet":"thighLength shinLength thigh calf ankle footWidth footLength"},jc=Object.values(tS).join(" ").split(" ");var hf=["pectoral","dorsi","vShape"],nS=n=>Vn(n)?.family==="male"?jc.filter(e=>!["cupsize","bustHeight","bustSpacing"].includes(e)).concat(hf):jc;function ms(n){if(!n.support)return n;let e=(t,i)=>Math.round((n[t]||0)*(1-Math.abs(i)/100)+i);return{...n,firmness:45,bustHeight:e("bustHeight",35),bustSpacing:e("bustSpacing",-38)}}function uf(n,e,t,i){if(!t&&!i)return;let s=[],r=-1/0,o=0;for(let y=0;y<n.length;y+=3){let S=Math.abs(n[y])/e,b=n[y+1]/e,w=n[y+2]/e;S>.185||b<1.02||b>1.43||w<.045||(s.push({i:y,x:S,y:b,z:w}),S>.045&&S<.135&&b>1.145&&b<1.32&&w>r&&(r=w,o=b))}if(!Number.isFinite(r))return;let a=se.smoothstep,c=.035,l=.028,h=s.filter(y=>y.x>.043&&y.x<.123&&y.z>r-.018&&Math.abs(y.y-o)<.056),f=se.clamp(h.reduce((y,S)=>y+S.x,0)/h.length,.071,.096)-(t?.005:0),u=h.reduce((y,S)=>y+S.y,0)/h.length,d=h.reduce((y,S)=>y+S.z,0)/h.length,p=se.clamp(.088+.32*(d-.14),.082,.11)*(t?1.065:1),_=l*Math.sqrt(5),g=new Map,m=y=>Math.floor(y/_);for(let y of s){let S=m(y.y);(g.get(S)??g.set(S,[]).get(S)).push(y)}for(let{i:y,x:S,y:b,z:w}of s){let v=a(w,.055,.115)*(1-a(S,.117,.166))*(1-a(Math.abs(b-o),.075,.153));if(!v)continue;let x=0,R=0;for(let D=m(b)-1;D<=m(b)+1;D++)for(let U of g.get(D)??[]){let F=((S-U.x)/c)**2+((b-U.y)/l)**2;if(F>=5)continue;let B=Math.exp(-F)*a(U.z,.045,.09);x+=B*U.z,R+=B}let N=x/R,T=(1-a(S,.01,.091))*(1-a(Math.abs(b-o),.03,.115)),L=(t?.91:.72)*(N-w),M=N+.004+T*.003,A=((S-f)/p)**2+((b-u)/(p*1.02))**2,C=d+(t?.01:.004)-p*(.43*A+.06*A*A),E=C+.5*(M-C+Math.hypot(M-C,.008)),P=1-a(A,.34,1.33),I=se.lerp(w+L+.004+T*.003,E,P);n[y+2]+=e*v*(I-w)}}var _g=n=>n==="cupsize"?118:100,iS={Balanced:{chestDepth:18,pectoral:14,waist:9,hipDepth:10,calf:9},Lean:{weight:-45,waist:-17,pectoral:8,thigh:-12,upperArm:-14},Athletic:{muscle:76,shoulderWidth:24,pectoral:40,dorsi:28,vShape:22,upperArm:28,forearm:14,thigh:24,calf:21},Runner:{weight:-24,muscle:28,thigh:24,calf:33,thighLength:12,shinLength:10,waist:-12},"Broad frame":{chestWidth:38,shoulderWidth:54,neckGirth:20,dorsi:32,waist:15,hipWidth:18},Strong:{muscle:82,weight:26,pectoral:52,neckGirth:22,upperArm:44,shoulderMuscle:38,chestDepth:32,thigh:36,calf:22},Fuller:{weight:68,waist:52,belly:41,chestDepth:32,hipWidth:24,hipDepth:23,thigh:28,upperArm:19},"Long legs":{height:24,thighLength:24,shinLength:21,torsoLength:-10,forearmLength:9,upperArmLength:10},Original:{}},sS=n=>Vn(n)?.family==="male"?iS:oS;function rS(n){let e={};for(let t of jc.concat(hf,"height"))Number.isFinite(n?.[t])&&n[t]&&(e[t]=se.clamp(n[t],-100,_g(t)));return n?.support===1&&(e.support=1),e}function Mg(n,e){let t=n?.shape;if(n?.format!=="hs-body/1"||!t||typeof t!="object"||Array.isArray(t))throw Error("Invalid body file.");for(let[i,s]of Object.entries(t))if(!(i==="support"&&s===1&&(!e||Vn(e)?.family==="female"))&&(!((e?nS(e):jc.concat(hf)).includes(i)||i==="height")||!Number.isFinite(s)||s>_g(i)||s<-100))throw Error("Unknown or invalid body control.");return rS(t)}var r3=Object.freeze({A:-100,B:-39,C:0,D:17,E:43,F:71,G:100,H:118}),oS={Balanced:{chestDepth:39,cupsize:17,waist:16,belly:12,hipDepth:24,seat:13,weight:12,thigh:12,calf:9},Athletic:{muscle:76,weight:-8,shoulderWidth:23,shoulderMuscle:21,chestDepth:42,waist:14,hipDepth:28,seat:16,upperArm:18,thigh:26,calf:23},"Long legs":{height:35,thighLength:24,shinLength:22,torsoLength:-9,forearmLength:8,upperArmLength:8,chestDepth:34,waist:14,hipDepth:20,calf:12},Petite:{height:-51,thighLength:-12,shinLength:-8,shoulderWidth:-10,chestDepth:30,waist:18,hipDepth:20,hipWidth:-8},Lean:{weight:-36,muscle:22,hipWidth:-12,chestDepth:27,hipDepth:16,waist:10,upperArm:-12,thigh:-13,calf:-7},Curved:{weight:18,chestDepth:43,cupsize:43,hipWidth:42,hipDepth:39,seat:32,thigh:26,calf:12,waist:5},Fuller:{weight:60,chestWidth:21,chestDepth:49,cupsize:26,waist:47,belly:30,hipWidth:43,hipDepth:42,seat:22,upperArm:27,thigh:37,calf:27},"Broad shoulders":{shoulderWidth:58,shoulderMuscle:30,chestWidth:29,chestDepth:42,waist:19,hipDepth:19,upperArm:20,forearm:12,neckGirth:13},"Long torso":{torsoLength:29,thighLength:-11,shinLength:-10,chestDepth:41,waist:22,belly:12,hipDepth:22,seat:12},Original:{}};function bg(n){try{let e=localStorage.getItem("body62-"+n);if(e!==null)return Mg({format:"hs-body/1",shape:JSON.parse(e)},n)}catch{}return{...sS(n).Balanced}}async function An(n){let e=await fetch(n);if(!e.ok)throw Error(n);return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function ff(n){let e=n.getObjectByName("mesh_leggings-sport")?.geometry;if(!e)return null;let t=e.boundingBox.max.y,i=[];for(let l of[e,n.getObjectByName("mesh_body").geometry]){let h=l.attributes.position,f=[];for(let u=0;u<h.count;u++){let d=h.getX(u),p=h.getY(u),_=h.getZ(u),g=t-p;if(Math.abs(d)>.23||g>.18||g<-.11)continue;let m=se.smoothstep(_,-.07,.06),S=se.smoothstep(.18-g,0,.135)*se.smoothstep(g+.105,0,.085)*m*(l===e?1:-1);if(!S)continue;let b=l===e;f.push([3*u,d,p,_,(b?.018:.13)*d*S,(b?.012:.008)*S,(b?.009:.045)*S])}i.push({attr:h,edits:f})}let s=n.getObjectByName("LeftUpLeg"),r=n.getObjectByName("RightUpLeg"),o=s.quaternion.clone(),a=r.quaternion.clone(),c=0;return l=>{if(!l&&!c)return;let h=Math.min(o.angleTo(s.quaternion),a.angleTo(r.quaternion)),f=l?se.smoothstep(h,.82,1.36):0;if(f!==c){c=f;for(let{attr:u,edits:d}of i){let p=u.array;for(let[_,g,m,y,S,b,w]of d)p[_]=g+f*S,p[_+1]=m+f*b,p[_+2]=y+f*w;u.needsUpdate=!0}}}}var Ma=new Float64Array(0);function gs(n,e,t,i,s,r){let o=n.length;Ma.length<o&&(Ma=new Float64Array(o));for(let a=0;a<o;a++)Ma[a]=e[a];for(let[a,c]of s){let l=a+i;for(let h=0;h<o;h++)Ma[h]+=t[l+h]*c}for(let a=0;a<o;a++)n[a]=Ma[a]*r}function nn(n){let e=n.attributes.position.array,t=n.boundingBox??=new tn,i=1/0,s=1/0,r=1/0,o=-1/0,a=-1/0,c=-1/0;for(let l=0;l<e.length;l+=3){let h=e[l],f=e[l+1],u=e[l+2];h<i&&(i=h),h>o&&(o=h),f<s&&(s=f),f>a&&(a=f),u<r&&(r=u),u>c&&(c=u)}t.min.set(i,s,r),t.max.set(o,a,c),t.getBoundingSphere(n.boundingSphere??=new cn)}function vg(n,e,t){let i=e.indexOf(10),s=JSON.parse(new TextDecoder().decode(e.subarray(0,i))),r=new Int16Array(e.slice(i+1).buffer),o=0,a=s.parts.map(([T,L])=>{let M=n.model.getObjectByName("mesh_"+T).geometry,A=M.attributes.position;if(A.array.length!==L)throw Error("Incorrect rig data");let C=o;o+=L;let E=A.array.slice(),P=M.attributes.normal.array.slice();return Zs(M,E,P),{id:T,start:C,attr:A,geometry:M,original:E,normal:P}}),c=Array.from(n.joints.values(),([T])=>[T,T.position.clone()]),l=n.model.getObjectByName("mesh_body").geometry,h=a.find(T=>T.id==="hair-long01");if(t==="f01-lite.glb"&&h){let T=h.original;for(let L=0;L<T.length;L+=3){let M=se.smoothstep(T[L+1],1.594,1.62)*(1-se.smoothstep(T[L+1],1.65,1.69))*se.smoothstep(T[L+2],.07,.11)*(1-se.smoothstep(Math.abs(T[L]),.028,.06));T[L+2]+=.004*M}}let f=a.find(T=>T.id==="leggings-sport");f?.geometry.attributes.skinWeight&&dg(a.find(T=>T.id==="body").geometry,f.geometry);let u=a.find(T=>T.id==="base-shorts"),d=a.find(T=>T.id==="shorts-denim"),p=d?.geometry.boundingBox.max.y;if(u){let T=u.geometry.boundingBox.min.y;for(let L of a.filter(M=>M===u||M.id==="body")){let M=L===u,A=L.original;for(let C=0;C<A.length;C+=3){if(Math.abs(A[C])>.24)continue;let E=A[C+1]-T,P=se.smoothstep(E,M?-.03:-.045,M?0:.035)*(1-se.smoothstep(E,.14,.24));if(!P)continue;let I=P*(M?.078:-.105);A[C]+=(A[C]-Math.sign(A[C])*.093)*I,A[C+2]+=(A[C+2]-.024)*I}}}let _=o+c.length*3;if(r.length!==_*2*s.controls.length)throw Error("Incorrect shape data");let m=a.find(T=>T.id==="eyes")?.geometry.boundingBox.getCenter(new G).y,y=a.find(T=>T.id==="head"),S=[0,0,0],b,w=y&&m?cf(y.original,m):0;n.moveParts=(T,L={})=>{for(let M of a){let A=T[M.id];if(A){for(let C=0;C<A.length;C++)M.original[C]+=A[C];L[M.id]&&M.normal.set(L[M.id])}}y&&m&&(w=cf(y.original,m)),b=void 0,R="",x.clear()};for(let T of a)if(/^(head|lashes-)/.test(T.id)){let L=n.model.getObjectByName("mesh_"+T.id).morphTargetDictionary;T.lids=["eyeBlinkLeft","eyeBlinkRight"].map(M=>T.geometry.morphAttributes.position?.[L?.[M]]).filter(Boolean).map(M=>({attr:M,rest:M.array.slice()}))}function v({id:T,geometry:L,original:M},A,C,E){let P=C.form;P&&T==="head"&&(b??=Yc(M,L.index.array,m));for(let I=0;I<A.length;I+=3){let D=m-M[I+1],U=se.smoothstep(M[I+2],.064,.123),F=U*se.smoothstep(D,.008,.038)*(1-se.smoothstep(D,.108,.15)),B=M[I],O=Math.abs(B),V=(Y,te)=>Math.exp(-Y*Y-te*te),H=(C.jaw||0)*.05*V((D-.081)/.027,(O-.049)/.032),W=(C.nose||0)*.1*V((D-.041)/.014,B/.024),q=V((D-.072)/.017,B/.038),Z=V(D/.017,(O-.035)/.026);if(A[I]*=1+F*(C.width+H+W+q*(C.mouth||0)*.095),(T==="head"||T.startsWith("lashes-"))&&(A[I]+=E*U*Z*(B-Math.sign(B)*.033)*(C.eyes||0)*.09,A[I+1]-=E*U*q*(D-.071)*(C.lips||0)*.1),(T==="head"||T.startsWith("brows-"))&&(A[I+1]+=E*U*(C.brows||0)*.0025*V((D+.021)/.012,(O-.034)/.028)),A[I+1]-=F*D*E*C.length,P&&T==="head"){xg(P,B,D,M[I+2],w,S);for(let Y=0;Y<3;Y++)A[I+Y]+=E*b[I/3]*S[Y]}}}let x=new Map;n.faceReach=T=>{if(!x.has(T)){let{original:L}=y,M=new Float32Array(L.length/3),A=new Uint8Array(M.length),C=L.slice();if(T==="open")for(let P of y.lids||[])for(let I=0;I<C.length;I++)C[I]+=P.rest[I];else v(y,C,qc(null,{[T]:100}),1);let E=0;for(let P=0;P<M.length;P++)E=Math.max(E,M[P]=Math.hypot(C[3*P]-L[3*P],C[3*P+1]-L[3*P+1],C[3*P+2]-L[3*P+2]));if(E)for(let P=0;P<M.length;P++)A[P]=Math.round(255*M[P]/E);x.set(T,A)}return x.get(T)},n.sliders=s.controls;let R="",N;return T=>{let L=JSON.stringify([T,n.portrait]);if(L===R)return;R=L,T=ms(T);let M=[];for(let[O,V]of s.controls.entries()){let H=T[V];H&&M.push([(O*2+ +(H>0))*_,Math.abs(H)/2e6])}let A=1+(T.height||0)*75e-5,C=(O,V)=>{for(let H=0;H<M.length;H++)O+=r[M[H][0]+V]*M[H][1];return O*A};for(let O of a){let{id:V,start:H,attr:W,geometry:q,original:Z,normal:Y}=O;if(n.unworn?.has(q))continue;let te=W.array;if(gs(te,Z,r,H,M,A),V.startsWith("tee-")&&uf(te,A,T.support,!1),(V==="tee-fitted"||V==="body")&&d&&a.some(me=>me.id==="tee-fitted"))for(let me=0;me<te.length;me+=3){let xe=Z[me+1]-p;if(Math.abs(Z[me])>.225||xe<-.18||xe>.08)continue;let Te=V==="body",ue=se.smoothstep(xe,-.18,-.11)*(1-se.smoothstep(xe,Te?-.01:-.038,Te?.077:.024));te[me]*=1-(Te?.18:.102)*ue,te[me+2]-=(te[me+2]-.021*A)*(Te?.26:.18)*ue}if(V==="body"&&/^f01alt(-lite)?\.glb$/.test(t))for(let me=0;me<te.length;me+=3){let xe=Z[me],Te=Z[me+1];if(Math.abs(xe)>.24||Te<.6||Te>.84)continue;let ue=se.smoothstep(Te,.615,.744);te[me+1]+=.065*ue*A,te[me]-=.105*ue*(xe-Math.sign(xe)*.105)*A,te[me+2]-=.1*ue*(Z[me+2]-.02)*A}let le=n.portrait,ie=le&&m&&/^(head|teeth|tongue|brows-|lashes-)/.test(V),ce=ie&&le.form?.open||0;ie&&v(O,te,le,A),O.lids?.length&&(ce||O.open)&&(yg(te,O.lids,ce),ce!==O.open&&q.dispose(),O.open=ce),W.needsUpdate=!0,ie||M.length||d&&(V==="tee-fitted"||V==="body")||u&&(q===u.geometry||q===l)?jt(q):(q.attributes.normal.array.set(Y),q.attributes.normal.needsUpdate=!0),nn(q)}let E=a.find(O=>O.id==="tee-fitted"),P=a.find(O=>O.id==="leggings-sport");if(E&&P&&!n.unworn?.has(E.geometry)){Ks(E.geometry,P.geometry,A,.7);let O=a.find(H=>H.id==="body"),V=O.attr.array;for(let H=0;H<V.length;H+=3){let[W,q,Z]=O.original.subarray(H,H+3);if(Math.abs(W)>.2||q<.9||q>1.07)continue;let Y=1-se.smoothstep(q,.985,1.07);V[H]*=1-.1*Y,V[H+2]-=(V[H+2]-.02*A)*.2*Y}}let I=[a.find(O=>O.id==="head"),a.find(O=>O.id==="body")];I.every(O=>O&&!n.unworn?.has(O.geometry))&&(N??=Xc(...I.map(O=>[O.original,O.normal])).filter(O=>O.some(V=>V[0])&&O.some(V=>!V[0])),Ai(N,...I.map(O=>O.geometry.attributes.normal.array)));let D=n.model;for(let O=0;O<c.length;O++){let[V,H]=c[O],W=o+3*O;V.position.set(C(H.x,W),C(H.y,W+1),C(H.z,W+2)),V.quaternion.copy(n.joints.get(V.name)[1])}let U=new Ue,F=new Ue;D.updateWorldMatrix(!0,!0),U.copy(D.matrixWorld).invert();let B=D.getObjectByName("mesh_body").skeleton;B.bones.forEach((O,V)=>B.boneInverses[V].copy(F.multiplyMatrices(U,O.matrixWorld)).invert()),n.home.copy(c[0][0].position),n.seatFit=ff(D),n.refreshReach?.(),n.height=s.height*A,n.eye=D.getObjectByName("mesh_eyes").geometry.boundingBox.getCenter(new G).y}}function Zc(n,e,t,i,s){let r=[[],[],[]],o=Math.round(i*e),a=Math.round(s*t),c=Math.max(2,Math.round(e*.012));for(let l=a-c;l<=a+c;l+=2)for(let h=o-c;h<=o+c;h+=2){let f=4*(l*e+h);if(!(n[f+3]<244||n[f+1]<16||n[f+1]>247))for(let u=0;u<3;u++)r[u].push(n[f+u])}return r[0].length<6?null:r.map(l=>l.sort((h,f)=>h-f)[l.length>>1])}function aS(n,e,t){let i=[],s=[];for(let l of[0,1]){let h=f=>l?.762-f:f;i.push(Zc(n,e,t,h(.158),.174),Zc(n,e,t,h(.12),.184)),s.push(Zc(n,e,t,h(.216),.644),Zc(n,e,t,h(.188),.77))}if([...i,...s].some(l=>!l))return null;let o=l=>[0,1,2].map(h=>{let f=l.map(u=>u[h]).sort((u,d)=>u-d);return(f[1]+f[2])/2}),a=o(i),c=o(s);return c[1]>=a[1]-3||a[1]>c[1]*1.45?null:c.map((l,h)=>se.clamp((a[h]-l)*.94,0,Math.min(l*.32,36)))}var Js=se.smoothstep;function pf(n,e){let t=Math.min(n,.762-n);if(e<.49||e>.853||t<.1||n>=.637)return 0;let i=.381-Math.max(0,e-.613)*.6;return Js(t,.1,.127)*(1-Js(t,i,i+.024))*Js(e,.49,.621)*(1-Js(e,.81,.853))*(1-Js(n,.626,.637))}function lS(n,e,t){let i=n.canvas.ownerDocument.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d",{willReadFrequently:!0});if(!s)return!1;s.drawImage(n.canvas,0,0,256,256);let r=aS(s.getImageData(0,0,256,256).data,256,256);if(i.width=i.height=1,!r)return!1;let o=Math.floor(.098*e),a=Math.floor(.489*t),c=n.getImageData(o,a,Math.ceil(.567*e),Math.ceil(.365*t)),l=c.data,h=Float32Array.from({length:256},(f,u)=>Js(u,0,56)*(1-Js(u,212,255)));for(let f=0;f<c.height;f++)for(let u=0;u<c.width;u++){let d=pf((u+o)/e,(f+a)/t);if(!d)continue;let p=4*(f*c.width+u);for(let _=0;_<3;_++){let g=l[p+_];l[p+_]+=d*r[_]*h[g]}}return n.putImageData(c,o,a),!0}var cS=Uint8ClampedArray.from({length:256},(n,e)=>{let t=Math.max(0,e-119);return e-.74*t*t/(t+85)});function hS(n){for(let e=0;e<n.length;e+=4)if(n[e+3])for(let t=e;t<e+3;t++)n[t]=cS[n[t]]}function uS(n,e,t){let i=[8,64,Math.max(e,t)].map(s=>{let r=Math.ceil(e/s),o=new Float64Array(r*Math.ceil(t/s)*4);for(let a=0,c=0;a<t;a++)for(let l=0;l<e;l++,c+=4){let h=n[c+3];if(!h)continue;let f=4*(Math.floor(a/s)*r+Math.floor(l/s));o[f]+=n[c]*h,o[f+1]+=n[c+1]*h,o[f+2]+=n[c+2]*h,o[f+3]+=h}return{size:s,across:r,sums:o}});for(let s=0,r=0;s<t;s++)for(let o=0;o<e;o++,r+=4)if(!n[r+3])for(let{size:a,across:c,sums:l}of i){let h=4*(Math.floor(s/a)*c+Math.floor(o/a));if(l[h+3]){for(let f=0;f<3;f++)n[r+f]=l[h+f]/l[h+3];break}}}function xs(n){n&&(n.close?n.close():n.getContext&&(n.width=n.height=1))}var df=new WeakSet;function Sg(n,e){let t=n.map,i=!e,s=t?.image;if(!s||df.has(t.source)||t.flipY||s.width<256||s.width>2048||s.width!==s.height||typeof document>"u")return;let{width:r,height:o}=s,a=document.createElement("canvas");a.width=r,a.height=o;try{let c=a.getContext("2d",{willReadFrequently:!0});if(!c)return;if(c.drawImage(s,0,0),i){let _=c.getImageData(0,0,r,o);hS(_.data),uS(_.data,r,o);let g=t.clone();g.isDataTexture=!0,g.source=new kn({data:_.data,width:r,height:o}),g.needsUpdate=!0,n.map=g,df.add(g.source),t.dispose(),s.close?.();return}let l=lS(c,r,o),{position:h,uv:f}=e.attributes,u=Math.floor(o/2),d=c.getImageData(0,u,r,o-u),p={position:h.array,uv:f.array.map((_,g)=>g%2?2*_-u/o*2:_),index:e.index.array};if(ug(d.data,r,o-u,p))c.putImageData(d,0,u);else if(!l)return;t.image=a,t.needsUpdate=!0,df.add(t.source),s.close?.()}catch(c){if(c.name!=="SecurityError")throw c}finally{t.image!==a&&(a.width=a.height=1)}}function wg(n){let e=n.model.children.find(s=>s.name.startsWith("mesh_hair-")),t=n.model.getObjectByName("mesh_body");e&&Sg(e.material);let i=n.model.children.some(s=>/^mesh_(?:shorts-denim|base-shorts)$/.test(s.name));!n.clay&&!n.android&&(i||n.costume&&n.designed)&&Sg(t.material,t.geometry)}var fS={"#f6ddd2":.7,"#f5d6ce":.7,"#f3d9c4":.7},Jc=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Zi=(n,e,t)=>.3*n+.6*e+.1*t,Ei=(n,e,t)=>Math.min(t,Math.max(e,n)),si=n=>(n=Ei(n,0,1),n*n*(3-2*n));function dS(n,e,{skin:t,lips:i,blush:s},r,{lips:o=1,stubble:a=!1}={}){let c=t?Jc(t):r,l=Zi(...r),h=Zi(...c);if(t){let p=h/l,_=Ei(p,.4,1.2);a&&p>1&&pS(n,e,r,l,Ei((p-1)/.3,0,1));let g=1-.4*Ei((p-1)/1.5,0,1),m=Math.max(.02,Math.min(1.7,251/Math.max(...c)-1)),y=Float32Array.from({length:256},(w,v)=>{let x=v/l;return x<=1?x**(g+(1-g)*si((.75-x)/.4)):1+m*(1-Math.exp((1-x)/m))}),S=fS[t]||0,b=n.length/4/e;if(S)for(let w=0;w<256;w++){let v=y[w]-1;y[w]=1+v*(1-S*(1-si((Math.abs(w/l-1)-.12)/.3)))}for(let w=0;w<n.length;w+=4){let v=Zi(n[w],n[w+1],n[w+2]),x=_,R=v/l,N=w/4,T=S?pf(N%e/e,Math.floor(N/e)/b):0;T&&v<l&&(v+=.6*T*(l-v));let L=y[Math.round(v)];if(S){let M=Math.hypot(n[w]-r[0]*R,n[w+1]-r[1]*R,n[w+2]-r[2]*R);x*=1-S*(1-si((M-8)/22)),M>8&&(x*=1-.85*T)}for(let M=0;M<3;M++)n[w+M]=c[M]*L+x*(n[w+M]-r[M]*R)}}let f=t&&!i?.8*Ei((h/l-1.15)/.6,0,1):0;if(!i&&!s&&!f)return;let u=e/2048,d=(p,_,g,m,y)=>{for(let S=Math.ceil(p*u);S<=_*u;S++)for(let b=Math.ceil(g*u);b<=m*u;b++)y(4*((Math.round(1058*u)-S)*e+Math.round(1716*u)+b),Math.abs(S/u),b/u)};if(s){let p=Jc(s),_=Zi(...p),g=.3+.35*Ei(1-h/190,0,1);d(-166,166,28,128,(m,y,S)=>{let b=g*si(1-((y-96)/60)**2-((S-72)/46)**2);if(!b)return;let w=.97*Zi(n[m],n[m+1],n[m+2])/_;for(let v=0;v<3;v++)n[m+v]+=b*(p[v]*w-n[m+v])})}if(i||f){let p=(b,w)=>{let v=b/48,x=140+1.5*v,R=o*(w<x?18+5*Math.exp(-(((b-12)/10)**2)):35);return si((1-(v*v+((w-x)/R)**2))/.4)},_=0,g=0;d(-48,48,100,196,(b,w,v)=>{let x=p(w,v);_+=x*Zi(n[b],n[b+1],n[b+2]),g+=x});let m=_/g,y=.5+.5*Ei(h/190,0,1),S=i?Jc(i).map(b=>b*y):c.map((b,w)=>b*[.86,.68,.67][w]);d(-48,48,100,196,(b,w,v)=>{let x=(f||.78)*p(w,v);if(!x)return;let R=Ei(Zi(n[b],n[b+1],n[b+2])/m,.35,1.45);for(let N=0;N<3;N++)n[b+N]+=x*(S[N]*R-n[b+N])})}}var Kc=[[-90,162],[-59,186],[-44,221],[-39,221],[-23,190],[8,226]];function pS(n,e,t,i,s){let r=e/2048;for(let o=Math.ceil(-245*r);o<=245*r;o++)for(let a=Math.ceil(-245*r);a<=50*r;a++){let c=Math.abs(o/r),l=a/r,h=Math.hypot(c,l);if(h<122||h>245)continue;let f=Math.atan2(l,c)*180/Math.PI,u=1;for(;u<Kc.length-1&&f>Kc[u][0];)u++;let[[d,p],[_,g]]=[Kc[u-1],Kc[u]],m=p+(g-p)*Ei((f-d)/(_-d),0,1),y=s*si((h-122)/20)*si((m+18-h)/18)*si((12-f)/14);if(!y)continue;let S=4*((Math.round(1058*r)-o)*e+Math.round(1716*r)+a),b=Zi(n[S],n[S+1],n[S+2])/i;if(b>=.98)continue;let w=1-(1-b)*.12;for(let v=0;v<3;v++)n[S+v]+=y*(t[v]*w-n[S+v])}}var mS=[[360.5,152.5],[147.5,363.5]];function gS(n,e,t){let i=e/512,s=Jc(t).map(o=>.7*o),r=68*i;for(let[o,a]of mS){let c=[],l=0,h=0;for(let f=Math.floor(a*i-r);f<=a*i+r;f++)for(let u=Math.floor(o*i-r);u<=o*i+r;u++){let d=Math.hypot(u-o*i,f-a*i)/i,p=4*(f*e+u),_=Zi(n[p],n[p+1],n[p+2]),g=Math.max(si((59.5-d)/4.5),si((67.5-d)/4)*si((122-_)/25));g&&(c.push([p,g,_]),d>17&&d<55&&(l+=_,h++))}for(let[f,u,d]of c){let p=Ei(d*h/l,0,2)**.8;for(let _=0;_<3;_++)n[f+_]+=u*(s[_]*p-n[f+_])}}}function xS(n,e,t){let{width:i,height:s}=n.image,r=e?.image||document.createElement("canvas");e||(r.width=i,r.height=s);let o=r.getContext("2d",{willReadFrequently:!0});if(!o)return null;o.drawImage(n.image,0,0);let a=o.getImageData(0,0,i,s);if(!a?.data)return null;t(a.data,i),o.putImageData(a,0,0);let c=e||n.clone();return e||(c.source=new kn(r)),c.needsUpdate=!0,c}function Tg(n,e,t){let i={};function s(r,o,a,c){let l=o.map(u=>n.getObjectByName(u)?.material).filter(u=>u?.map);if(!l.length)return;let h=i[r]??={key:"",map:l[0].map,next:null};if(h.key===a)return;let f=a?xS(h.map,h.next,c):null;if(!(a&&!f)){h.key=a;for(let u of l)u.map=f||h.map;f?h.map.dispose():h.next&&(h.next.dispose(),xs(h.next.image)),h.next=f}}return r=>{let{skin:o,lips:a,blush:c,iris:l}=r,h=t();h&&s("skin",["mesh_head","mesh_body"],o||a||c?[o,a,c].join():"",(f,u)=>dS(f,u,r,h,e)),h&&s("iris",["mesh_eyes"],l||"",(f,u)=>gS(f,u,l))}}var Rg="actions.moves",ba=(n,e)=>e.map(([t,i,s])=>{let r=s/30;return{id:t,label:i,once:r,kind:n,seconds:r*Math.ceil(4/r)}}),Cg=ba("dance",[["Salsa","Salsa",171],["Charleston","Charleston",40],["LindyHop","Lindy hop",41],["IndianDance","Indian dance",142],["IndianStage","Indian stage dance",237],["ModernDance","Modern dance",111]]),Ig=ba("fight",[["Guard","Guard",48],["Jab","Jab",27],["Cross","Cross punch",47],["Hook","Hook punch",51],["HookLeft","Left hook",50],["Uppercut","Uppercut",50],["Backfist","Backfist",54],["FrontKick","Front kick",55],["SideKick","Side kick",61],["Roundhouse","Roundhouse kick",57],["SpinKick","Spin kick",57],["AxeKick","Axe kick",65],["DoubleKick","Double kick",79],["Block","Block",60],["DodgeLeft","Dodge left",70],["DodgeRight","Dodge right",62],["Duck","Duck",49],["Taunt","Taunt",100],["SpinCrescent","Spinning crescent kick",56],["Capoeira","Capoeira kick",53],["JumpKick","Jump kick",75],["FlyingKick","Flying kick",81],["JumpSpinKick","Jumping spin kick",78],["Combo","Fight combo",233],["Boxing","Boxing combo",229]]),Pg=ba("flip",[["Backflip","Backflip",72],["CartwheelFlip","Cartwheel and backflip",63],["KickFlip","Kick flip",84],["JumpTwist","Jump twist",96]]),yS=ba("sword",[["SwordGuard","Guard and cut",120],["SwordAttack","Attack",237],["SwordLunge","Lunge",88]]),Ag=ba("pair",[["Handshake","Handshake",63],["HighFive","High five",52],["Conversation","Conversation",176],["Argument","Argument",171],["Comfort","Comfort",120],["Protect","Protect",117],["TugOfWar","Pull by the hand",138],["SpinTogether","Spin together",120],["SalsaCouple","Salsa for two",263],["Sparring","Sparring",270],["BoxingMatch","Boxing match",180],["SwordDuel","Sword duel",240]]);var _S=new Map([...Cg,...Ig,...Pg,...yS,...Ag,...Ag.map(n=>({...n,id:n.id+"~2"}))].map(n=>[n.id,n])),Eg={Dance:"Salsa",ClubHarbourSalsa:"Salsa",ClubNightMarket:"IndianDance",ClubNeonLocks:"ModernDance",ClubSidewalkShuffle:"Charleston",ClubSwingExchange:"LindyHop",ClubDiscoRelay:"LindyHop",ClubPartyRewind:"Charleston",ClubCarnivalLights:"IndianStage",ClubTopRockRally:"Charleston",ClubGingaCircle:"ModernDance",ClubMidnightCrossover:"Salsa",ClubFestivalFinale:"IndianStage"},ys=n=>_S.get(Object.hasOwn(Eg,n)?Eg[n]:n);function Lg(n){for(let[e,t]of[["Dances",Cg],["Fighting",Ig],["Flips and jumps",Pg]]){let i=document.createElement("optgroup");i.label=e;for(let s of t)i.append(new Option(s.label,s.id));n.append(i)}}var $s=14,un=24,MS=.004,bS=[["Hand",.024],["HandThumb2",.013],["HandThumb3",.012],["HandIndex1",.016],["HandIndex2",.011],["HandIndex3",.011],["HandMiddle1",.016],["HandMiddle2",.011],["HandMiddle3",.011],["HandRing1",.015],["HandRing2",.011],["HandRing3",.011],["HandPinky1",.014],["HandPinky2",.01],["HandPinky3",.01]],vS=.02,SS=.022;function Ng(n){let{model:e,joints:t}=n,i=m=>t.get(m)?.[0],s=new G,r=new G,o=new G,a=new G,c=new G,l=new Ne,h=new Ne,f=new Ue,u=[{bone:i("Hips"),own:/^(Hips|Spine)$/},{bone:i("LeftUpLeg"),end:i("LeftLeg"),own:/^LeftUpLeg(Joint|Root|Twist)?$/},{bone:i("RightUpLeg"),end:i("RightLeg"),own:/^RightUpLeg(Joint|Root|Twist)?$/}],d=["Left","Right"].map(m=>({arm:i(m+"Arm"),points:bS.flatMap(([y,S])=>{let b=i(m+y);return b?[[b,S,/3$/.test(y)]]:[]})}));if(u.some(m=>!m.bone)||d.some(m=>!m.arm||m.points.length<4))return null;for(let m of u)Object.assign(m,{axis:new G,e:new G,f:new G,inverse:new Ue,reach:new Float32Array($s*un)});function p(){let m=e.getObjectByName("mesh_body")??e.children.find(y=>y.isSkinnedMesh);for(let y of u){let S=y.end?y.end.position.length():.36;y.end?y.axis.copy(y.end.position).normalize():y.axis.set(0,1,0).transformDirection(f.multiplyMatrices(m.skeleton.boneInverses[m.skeleton.bones.indexOf(y.bone)],m.bindMatrix)),y.low=y.end?-.06:-.15,y.high=y.low+S+(y.end?.06:0),y.e.set(Math.abs(y.axis.x)<.7?1:0,0,Math.abs(y.axis.x)<.7?0:1).addScaledVector(y.axis,-y.axis.getComponent(Math.abs(y.axis.x)<.7?0:2)).normalize(),y.f.crossVectors(y.axis,y.e),y.reach.fill(0)}for(let y of e.children){if(!y.isSkinnedMesh||!y.visible||/^mesh_(hair|head|eyes|brows|lashes|teeth|tongue|sneakers)/.test(y.name))continue;let{position:S,skinIndex:b,skinWeight:w}=y.geometry.attributes,{bones:v,boneInverses:x}=y.skeleton;if(!b||!w)continue;let R=v.map(L=>u.findIndex(M=>M.own.test(L.name))),N=u.map(L=>f.clone().multiplyMatrices(x[v.indexOf(L.bone)],y.bindMatrix)),T=[0,0,0];for(let L=0;L<S.count;L++){T.fill(0);for(let U=0;U<4;U++){let F=R[b.getComponent(L,U)];F>=0&&(T[F]+=w.getComponent(L,U))}let M=T.indexOf(Math.max(...T));if(T[M]<.45)continue;let A=u[M];s.fromBufferAttribute(S,L).applyMatrix4(N[M]);let C=(s.dot(A.axis)-A.low)/(A.high-A.low)*$s-.5,E=s.dot(A.e),P=s.dot(A.f),I=Math.hypot(E,P),D=(Math.atan2(P,E)/Math.PI+1)*un/2;for(let U of[Math.floor(C),Math.ceil(C)])if(U>=0&&U<$s)for(let F of[Math.floor(D),Math.ceil(D)]){let B=U*un+F%un;A.reach[B]=Math.max(A.reach[B],I)}}}for(let{reach:y}of u)for(let S=0;S<2;S++){let b=y.slice(),w=(v,x)=>b[se.clamp(v,0,$s-1)*un+(x+un)%un];for(let v=0;v<$s;v++)for(let x=0;x<un;x++){let R=(w(v-1,x)+w(v+1,x)+w(v,x-1)+w(v,x+1))/4;y[v*un+x]=(w(v,x)+R)/2}}}function _(m,y,S,b,w){s.copy(y).applyMatrix4(m.inverse);let v=s.dot(m.axis),x=Math.min(v-m.low,m.high-v);if(x<=0)return 0;let R=s.dot(m.e),N=s.dot(m.f),T=Math.hypot(R,N),L=se.clamp((v-m.low)/(m.high-m.low)*$s-.5,0,$s-1.001),M=(Math.atan2(N,R)/Math.PI+1)*un/2,A=Math.floor(L),C=L-A,E=Math.floor(M)%un,P=M-Math.floor(M),I=(E+1)%un,D=(1-C)*((1-P)*m.reach[A*un+E]+P*m.reach[A*un+I])+C*((1-P)*m.reach[(A+1)*un+E]+P*m.reach[(A+1)*un+I]);if(!D)return 0;let U=D+S+MS-T+b;return U<=0?0:(b&&(U=U<2*b?U*U/(4*b):U-b),U*=se.smoothstep(x,0,.03),w.copy(m.e).multiplyScalar(R).addScaledVector(m.f,N).normalize().transformDirection(m.bone.matrixWorld),U)}let g=!0;return{refresh(){g=!0},apply(){g&&(p(),g=!1),e.updateWorldMatrix(!0,!0);let m=e.getWorldScale(r).x;for(let y of u)y.inverse.copy(y.bone.matrixWorld).invert();for(let{arm:y,points:S}of d)for(let b=0;b<4;b++){let w=0;o.set(0,0,0);for(let[v,x,R]of S){a.setFromMatrixPosition(v.matrixWorld),R&&a.add(c.copy(a).sub(r.setFromMatrixPosition(v.parent.matrixWorld)).setLength(vS*m));for(let N of u){let T=_(N,a,x,b?0:SS,c);T&&(w=Math.max(w,T),o.addScaledVector(c,T*T))}}if(w<5e-4||!o.lengthSq())break;o.setLength(Math.min(w,.09)*m),r.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(S[0][0].matrixWorld).sub(r),c.copy(a).add(o).normalize(),a.normalize(),y.parent.getWorldQuaternion(h),l.setFromUnitVectors(a,c),y.quaternion.premultiply(h.clone().invert().multiply(l).multiply(h)),y.updateWorldMatrix(!1,!0)}}}}var{sin:yt,cos:Mt,hypot:gf,sqrt:yf,min:fn,max:sn,PI:er}=Math,no=2*er,$t=er/180,Pn=(n,e,t)=>n+(e-n)*t,Je=n=>(n=fn(1,sn(0,n)),n*n*(3-2*n)),xf=(n,e,t=.32)=>sn(n,e)+sn(t-Math.abs(n-e),0)**2/(4*t),wS={leg:73.6,n:62,step:56.71,width:7.8,double:.102,toeout:3.2,sweep:2.74,landing:15,push:48,flex:61,lift:1.75,load:16,bend:5,yaw:4.9,roll:2.52,tilt:3.9,sway:2.3,lean:4.2,curve:2.6,twist:4.15,side:.86,lag:.035,gaze:1,arm:14.15,armBias:.46,elbow:19,spread:7.8},TS={leg:86,n:59,step:73,width:12,double:.102,toeout:5,sweep:1.2,landing:15,push:48,flex:61,lift:1.75,load:16,bend:5,yaw:4,roll:3,tilt:3,sway:2.8,lean:7,curve:2,twist:8,side:1.1,lag:-.02,gaze:1,arm:20,armBias:3,elbow:21,spread:9};function Ki(n,e){e=fn(1,sn(0,e));let t=0;for(;t<n.length-2&&n[t+1][0]<e;)t++;let i=n[t],s=n[t+1],r=s[0]-i[0],o=(e-i[0])/r,a=c=>{if(!c||c===n.length-1)return 0;let l=(n[c][1]-n[c-1][1])/(n[c][0]-n[c-1][0]),h=(n[c+1][1]-n[c][1])/(n[c+1][0]-n[c][0]);return l*h>0?2*l*h/(l+h):0};return Pn(i[1],s[1],o*o*(3-2*o))+r*o*(1-o)*((1-o)*a(t)-o*a(t+1))}var AS=new vn,Jt=(n=0,e=0,t=0)=>new Ne().setFromEuler(AS.set(n*$t,e*$t,t*$t,"ZYX")),io=(n,e,t)=>new G(n,e,t);function ES(n,e){let t=n?TS:wS,i=e.leg/t.leg,s={...t,...e};for(let r of["step","width","sweep","lift","sway"])s[r]=t[r]*i;return s.n=t.n*yf(i),s.height=e.leg*2.1,s}function RS(n){let e=fn(1,sn(-1,(n.step/n.leg-.74)*4)),t=.354-.011*e,i=n.leg*(.857+.02*e);return{...n,rolls:void 0,n:43+(n.n-64)*.14+(n.height-168)*.058,double:t-.5,step:i/(2*t),toeout:.72*n.toeout,width:sn(n.height*.04,n.width*.75),arm:31+.31*(n.arm-16),elbow:79+.18*(n.elbow-20),lean:10+(n.lean-4)*.46,tilt:5+.49*n.tilt,spread:8+.21*n.spread,curve:n.curve*.7,gaze:n.gaze*.48+1,landing:sn(1,n.landing*.68-3.6),flex:102+.38*(n.flex-60),sway:.62*n.sway,roll:n.roll*.82,twist:n.twist*.65+3.6,yaw:n.yaw*.7+2.8,push:50}}var Fg=n=>1.2*n.step/n.n/yf(n.height/175),CS=n=>({seconds:n.n/60,metres:n.step/50}),va=(n,e,t)=>e<0?e:Pn(n.double<0?35*Je((e-14)/67):27*Je((e-20)/50),e,Je(t/.43));function Sa({y:n,z:e,toe:t},i,s,r){let o=(h,f,u)=>[f*Mt(u*$t)+h*yt(u*$t),h*Mt(u*$t)-f*yt(u*$t)],a=o(n,e,s);if(!t)return a;let c=o(n-i.jointY,e-i.ball,r),l=o(i.jointY,i.ball,s);return[Pn(a[0],c[0]+l[0],t),Pn(a[1],c[1]+l[1],t)]}function IS(n){let t=[],i=r=>n.sole.reduce((o,a)=>Sa(a,n,r,va(n,r,0))[1]<Sa(o,n,r,va(n,r,0))[1]?a:o);for(let r=-60,o=0;r<=110;r++){t.push(o);let a=i(r+.5);o-=Sa(a,n,r+1,va(n,r+1,0))[0]-Sa(a,n,r,va(n,r,0))[0]}let s=t[60];return r=>{r=fn(109.99,sn(0,r- -60));let o=fn(t.length-2,Math.floor(r));return Pn(t[o],t[o+1],r-o)-s}}function Og(n,e,t){let i=va(n,e,t);return[(n.rolls??=IS(n))(e),sn(...n.sole.map(s=>-Sa(s,n,e,i)[1])),i]}var _f=(n,e,t)=>[((e-(t>0?0:.5))%1+1)%1,.5,.5+n.double],Bg=n=>[1-Je((n.leg-66)/12),Je((58-n.flex)/10)],wa=n=>Je((n.step/n.leg-.77)/.27)*Je((Fg(n)-1.08)/.45);function kg(n,e,t,i,s,r,o,a,c){let[l,h,f]=Og(n,o,r),u=e*n.toeout;return{s:e,u:t,length:i,end:s,free:r,pitch:o,yaw:u,toe:f,ankle:io(a+l*yt(u*$t),h,c+l*Mt(u*$t))}}function Ug(n,e,t){let[i,s,r]=_f(n,e,t),o=sn(0,(i-r)/(1-r)),a=n.push,c=Je((n.step/n.leg-.67)/.21),l=Je((1.04-Fg(n))/.32),h=.092-.02*l,f=(.5+.113*l)*s,u=n.landing+4.25*c,[d,p]=Bg(n),_=0;if(i<h)_=-u*(1-i/h)**1.83;else if(i>=f){let m=s-f,y=1-f,S=b=>(m+n.double+b*(1-r))/y;_=Ki([[0,0],[.3*m/y,.014*a],[.63*m/y,.033*a],[.83*m/y,.098*a],[m/y,(.278-.08*l+.06*c)*a],[(m+.57*n.double)/y,(.78-.15*l+.017*c)*a],[S(0),1.22*a],[S(.112),a*1.315],[S(.265),a*1.04],[S(.41),.56*a],[S(.55),.21*a],[S(.71),-.53*n.landing],[S(.92),-1.17*u],[1,-u]],(i-f)/y)}_+=(1.5*d+6*p)*Je((i-.47)/.12)*Je((1-i)/.24),o&&(_+=(4*d+6*p)*Je(o/.092)*Je((.64-o)/.4)-6.75*d*Je(o/.13)*Je((.48-o)/.22)),d&&i>f&&(_=Pn(_,Je((i-.38)/.264)*Je((.885-i)/.246)*(a+10),.32*d*Je((1-i)/.17)));let g=(.435+.016*c+fn(.034,sn(-.012,.126*(n.step/n.leg-.63)+.00115*(n.lean-4))))*n.step-2*n.step*i;return g+=2*n.step*Ki([[0,0],[.12,.043],[.28,.228],[.49,.535],[.69,.805],[.85,.951],[1,1]],o),g+=.015*n.step*wa(n)*Je(o/.25)*Je((.8-o)/.42)+n.step*(.05*d+.044*p)*Je(o/.24)*Je((.62-o)/.32),kg(n,t,i,s,r,o,_,t*(n.width*.5+n.sweep*yt(er*o)**2),g)}function Dg(n,e,t){let[i,s,r]=_f(n,e,t),o=sn(0,(i-r)/(1-r)),a=n.landing+8.55-5.2*Je((n.flex-80)/27),c=Je((n.step*1.2/n.n-4.6)/.92),l=1-r,h=Ki([[0,-a],[.165*r,0],[(.5-.135*c)*r,0],[(.63-.135*c)*r,4+4*c],[(.81-.045*c)*r,26+3*c],[.915*r,44],[r,n.push+7],[r+.139*l,n.push+24],[r+.3*l,n.push+13],[r+.5*l,30],[r+.72*l,4],[r+.92*l,-a-3],[1,-a]],i),f=2*n.step*((.327+.042*Je((1.2*n.step/n.n-3.25)/.53)+.01*c)*r-i+Ki([[0,0],[.12,.014+.039*c],[.28,.115-.01*c],[.48,.457],[.7,.793],[.88,.955],[1,1]],o));return f+=n.step*(.063+.0013*(n.flex-85))*Je(o/.284)*Je((.62-o)/.3),kg(n,t,i,s,r,o,h,t*(n.width*.5+n.sweep*yt(er*o)**2),f)}function Qs(n,e,t){let i=e.ankle.x-e.hip.x,s=e.ankle.z-e.hip.z;return e.ankle.y+yf(sn(1,n.l1**2+n.l2**2+2*n.l1*n.l2*Mt(t*$t)-i*i-s*s))}function PS(n,e){let t=e*no,i=n.double<0,s=i?-n.yaw*(.96*Mt(t+.52)+.31*Mt(3*t+.91)):-n.yaw*.99*Mt(t+.17)-2.9*wa(n)*Mt(t+.21),r=i?(1.85*Mt(t+.06)+.67*yt(3*t-.32))*n.roll/2.46:(2.46*yt(t+.43)+.55*yt(3*t-.64)+.04*yt(5*t-.61))*n.roll/3,o=n.tilt+(i?3.7*Mt(2*t+1.48)+1.26*Mt(4*t-.39):1.29*Mt(2*t+.15)+.35*Mt(4*t+.04));return{base:io(n.sway*(i?.76:.68)*(yt(t-.2)+.019*yt(3*t-.4)),0,-.43*Mt(2*t-.56)),turn:Jt(o,s,r),yaw:s,roll:r,tilt:o}}function $c(n,e,t){let i=PS(n,e),s=[1,-1].map(r=>{let o=t(n,e,r);return o.hip=io(r*n.hip/2,0,0).applyQuaternion(i.turn).add(i.base),o});return{...i,legs:s}}function LS(n,e){let t=$c(n,e,Ug),{legs:i}=t,s=fn(10,n.bend+1),r=u=>Qs(n,$c(n,u>0?0:.5,Ug).legs[u>0?0:1],s),o=u=>Qs(n,u,Ki([[0,s],[.23,n.load],[.32,.96*n.load],[.56,n.bend+2],[.705,n.bend],[.85,n.bend+2],[1,n.bend+8]],fn(1,u.u/u.length))),a=i[0].u<=i[1].u?i[0]:i[1],c=o(a);if(a.u>.815*a.length){let u=a.length-a.u;c=Pn(c,r(-a.s)+7*u,Je(1-u/(.185*a.length)))}a.u<.042&&(c=Pn(fn(c,r(a.s)-7*a.u),c,Je(a.u/.042)));for(let u of i)if(u.u>u.length*.82&&u.free<.17){let d=Qs(n,u,4+9*Je((u.u/u.length-.87)/.21)+13*Je((u.u-u.length)/n.double));c=Pn(c,-xf(-c,-d,.4),Je((u.u/u.length-.82)/.13)*(1-Je(u.free/.17)))}c=fn(c,...i.filter(u=>!u.free).map(u=>Qs(n,u,4)));let[l,h]=Bg(n),f=sn(h,l);for(let u of i){let d=u.free;if(d){let p=n.flex+l*6.65+h*6.55-3.2*wa(n),_=d+(.021+.027*wa(n))*sn(l,wa(n))*Je(d/.18)*Je((1-d)/.55),g=Ki([[0,31],[.095,p*(.81+.088*f)],[.26-.044*f,p],[.4,p*(.9-.063*f)],[.62,p*.55],[.86,10],[.96,5],[1,s]],_),m=(1.55+(n.lift-1.55)*Je((d-.24)/.22)*Je((.77-d)/.23))*Ki([[0,0],[.2,1.28],[.48,1],[.63,1.03],[.82,.56],[1,0]],d);u.ankle.y+=xf(m,c-Qs(n,u,g),.45*Je(d*10)*Je((1-d)*10)+1e-5)}u.hip.y+=c}return t.base.y=c,t}function NS(n,e){let t=$c(n,e,Dg),i=n.n/60,s=i*(.5+n.double),r=-n.double*i,o=e%.5*i,a=980.665,c=Qs(n,$c(n,0,Dg).legs[0],18.2);c+=.67*a*(o<=s?-r*o/2-o*o/2+i/4*(o-s/er*yt(er*o/s)):.5*(o-s)*(i*.5-o));for(let l of t.legs){let h=l.free;if(h){let f=Ki([[0,15],[.12,30],[.33,.64*n.flex],[.5,.88*n.flex],[.66,.78*n.flex],[.83,40],[.927,14],[1,19]],h),u=n.leg*.05*Je(h/.1)*Je((1-h)/.13);l.ankle.y+=xf(u,c-Qs(n,l,f),.78),l.hip.y+=c;let d=zg(n,l)[1],p=io(0,-1,0).applyQuaternion(d),_=Math.atan2(-p.z,-p.y)/$t;l.pitch=Pn(l.pitch,_+Ki([[0,6],[.33,9],[.7,1],[1,0]],h),Je(h/.19)*Je((1-h)/.26));let[,g,m]=Og(n,l.pitch,h);l.toe=m,l.ankle.y=sn(g+u,l.ankle.y)}else l.hip.y+=c}return t.base.y=c,t}function zg(n,e){let t=e.yaw*.62-e.s*1.7*yt(e.u*no-.46),i=e.ankle.clone().sub(e.hip).applyQuaternion(Jt(0,-t)),s=gf(i.x,i.y),r=fn(gf(s,i.z),n.l1+n.l2-1e-4),o=Jt(0,t).multiply(Jt(0,0,Math.atan2(i.x,-i.y)/$t)),a=(l,h)=>Math.acos(fn(1,(l*l+r*r-h*h)/(2*l*r)))/$t,c=-Math.atan2(i.z,s)/$t;return[o.clone().multiply(Jt(c-a(n.l1,n.l2))),o.multiply(Jt(c+a(n.l2,n.l1)))]}function US(n,e,{yaw:t,roll:i,tilt:s},r){let o=e*no,a=n.double<0,c=n.twist*Mt(o-no*n.lag),l=n.lean+(a?-3.25*Mt(2*o+.88):.65*Mt(2*o-.92)),h=-n.side*yt(o-.22),f={};for(let[u,d]of r){let p=yt(er*d);f[u]=Jt(Pn(s,l,d)-n.curve*p,Pn(t,c,d)+.85*p*yt(o-.3),Pn(i,h,d)+.6*p*yt(o-.5))}f.Neck=Jt(.6*l+.55*n.gaze+.84*n.curve,.6*c,.4*h),f.Head=Jt(n.gaze+.68*yt(2*o-.56),.21*c,.3*h);for(let[u,d]of[[1,"Left"],[-1,"Right"]]){let p=no*_f(n,e,u)[0],_=n.arm+u*n.armBias,g=fn(1.25,_/22),m=a?19+_*Mt(p+.14)+2.4*yt(2*p-.25):4+.08*n.elbow+_*Mt(p-.22)+.066*_*yt(2*p-.65),y=a?n.elbow-14*Mt(p-.16)-4*yt(2*p):n.elbow-fn(.43*n.elbow,.59*_)*Mt(p-.55)-1.1*yt(2*p-.6),S=.85+.07*_*yt(p+.48);f[d+"Shoulder"]=Jt(l+2*yt(p),c+.265*n.arm*Mt(o-.3),h+u*(S-.13*_*Mt(p-.11))),f[d+"Arm"]=Jt(m,c*.63,u*(n.spread-1.4*Mt(2*p))),f[d+"ForeArm"]=Jt(m-y,c*.52-u*(a?11:3),u*(n.spread*.5+1.6*Mt(p))).multiply(Jt(0,u*g*(5+5.2*yt(p-.22)))),f[d+"Hand"]=f[d+"ForeArm"].clone().multiply(Jt(3+g*4.1*yt(p-.48),u*(3+2*Mt(p-.57)),u*(2+g*2.5*yt(p-.34))))}return f}var mf={Spine:.72,Spine1:1,Spine2:.9,Neck:.14,Head:.03};function DS(n,e,t,i){let s=e*no,r=n.double<0?-.134*n.sway*yt(s-.21)+.032*n.sway*Mt(s-.27):(-.173*n.sway-.019*n.side)*yt(s-.17)+.064*n.sway*Mt(s-.27),o=i.map(({name:c,offset:l,from:h})=>[l.clone().applyQuaternion(t[h]),mf[h]||0]),a=0;for(let c=0;c<3;c++){let l=0,h=0;for(let[f,u]of o){let d=Mt(a*u),p=yt(a*u);l+=f.x*d-f.y*p,h+=u*(f.x*p+f.y*d)}if(h<1e-4)return;a=fn(7*$t,sn(-7*$t,a+(l-r)/h))}for(let c in mf)t[c]?.premultiply(Jt(0,0,a*mf[c]/$t))}function FS(n,e,t,i){e=(e%1+1)%1;let s=(n.double<0?NS:LS)(n,e),r={Hips:s.turn,...US(n,e,s,t)};DS(n,e,r,i);for(let o of s.legs){let a=o.s>0?"Left":"Right",[c,l]=zg(n,o);r[a+"UpLeg"]=c,r[a+"Leg"]=l,r[a+"Foot"]=Jt(o.pitch,o.yaw),r[a+"ToeBase"]=Jt(o.toe,o.yaw)}return{...s,turns:r}}var OS={Arm:"ForeArm",ForeArm:"Hand",UpLeg:"Leg",Leg:"Foot"};function Vg(n,e){let{joints:t,model:i}=n,s=t.get("Hips")[0],r=to(n),o=new Ne,a=[];s.traverse(d=>{t.get(d.name)?.[0]===d&&a.push(d)});let c;function l(){let d=new Map,p=new Map([[s,n.home.clone()]]);for(let E of a)d.set(E,(d.get(E.parent)||o).clone().multiply(t.get(E.name)[1])),E!==s&&p.set(E,E.position.clone().applyQuaternion(d.get(E.parent)).add(p.get(E.parent)));let _=E=>p.get(t.get(E)[0]),g=(E,P)=>_(E).distanceTo(_(P))*100,m=_("LeftFoot"),y=_("LeftToeBase"),S=g("LeftUpLeg","LeftLeg"),b=g("LeftLeg","LeftFoot"),w=y.clone().sub(m).setY(0).normalize(),v=new Map,x=1/0;for(let E of i.children)if(E.isSkinnedMesh&&E.visible&&!/^mesh_(hair|costume)/.test(E.name)){let{position:P,skinIndex:I,skinWeight:D}=E.geometry.attributes,U=E.skeleton.bones.map(F=>/^LeftToe/.test(F.name));if(!I||!D)continue;for(let F=0;F<P.count;F++)if(P.getX(F)>0&&P.getY(F)<m.y){let B=P.getY(F),O=(P.getX(F)-m.x)*w.x+(P.getZ(F)-m.z)*w.z,V=Math.floor(O*200);if(x=fn(x,B),B>=(v.get(V)?.y??1/0))continue;let H=0;for(let W=0;W<4;W++)U[I.getComponent(F,W)]&&(H+=D.getComponent(F,W));v.set(V,{y:B,z:O,toe:H})}}let R=[...v.values()].map(E=>({y:(E.y-m.y)*100,z:E.z*100,toe:E.toe}));R.length||(x=m.y-.07,R.push({y:-7,z:-5,toe:0},{y:-7,z:(y.z-m.z)*100+7,toe:1}));let N=ES(e,{leg:S+b,l1:S,l2:b,hip:Math.abs(_("LeftUpLeg").x-_("RightUpLeg").x)*100,sole:R,ball:gf(y.x-m.x,y.z-m.z)*100,jointY:(y.y-m.y)*100}),T=_("LeftUpLeg").clone().add(_("RightUpLeg")).multiplyScalar(.5),L=new Map,M=io(0,-1,0),A=["Hips","Spine","Spine1","Spine2","Neck","Head"].filter(E=>t.has(E));for(let E of a){let P=/^(Left|Right)(Arm|ForeArm|UpLeg|Leg)$/.exec(E.name),I=d.get(E).clone();if(P&&I.premultiply(new Ne().setFromUnitVectors(_(P[1]+OS[P[2]]).clone().sub(_(E.name)).normalize(),M)),/^(Left|Right)Hand$/.test(E.name)&&I.copy(L.get(E.parent)).multiply(t.get(E.name)[1]),/^(Left|Right)Foot$/.exec(E.name)||/ToeBase$/.test(E.name)){let U=E.name.replace(/Foot|ToeBase/,""),F=_(U+"ToeBase").clone().sub(_(U+"Foot"));I.premultiply(Jt(0,-Math.atan2(F.x,F.z)/$t))}L.set(E,I)}let C=A.slice(1).map((E,P)=>({name:E,from:A[P],offset:_(E).clone().sub(_(A[P])).multiplyScalar(100)}));return{walk:N,run:RS(N),low:x,middle:T,pull:n.home.clone().sub(T),align:L,spine:C,links:A.slice(1,4).map((E,P)=>[E,[.27,.58,1][P]])}}let h=new Map,f=io(0,0,0),u=(d,p)=>{c??=l();let _=d?c.run:c.walk,{base:g,turns:m}=FS(_,p,c.links,c.spine);s.position.set(g.x/100+c.middle.x,g.y/100+c.low,g.z/100+c.middle.z).add(f.copy(c.pull).applyQuaternion(m.Hips));for(let y of a){let S=m[y.name],b=h.get(y.parent);if(!S){h.set(y,(h.get(y)||new Ne).copy(b||o).multiply(y.quaternion));continue}let w=(h.get(y)||new Ne).copy(S).multiply(c.align.get(y));h.set(y,w),y.quaternion.copy(b||o).invert().multiply(w)}r()};return u.refresh=()=>{c=null},u.cycle=d=>(c??=l(),CS(d?c.run:c.walk)),u}var Hg,BS=()=>Hg??=An(Rg).then(og).catch(n=>{throw Hg=null,n});async function Gg(n,e){let[t,i,s]=await Promise.all([An(bn(e).body),An(bn(e).moves),BS()]);n.home=n.joints.get("Hips")[0].position.clone(),n.fit=vg(n,t,e);let r=new en,o=[];for(let[I,D]of n.joints.values()){let U=new Pt;U.name=I.name,U.position.copy(I.position),U.quaternion.copy(D),r.add(U),o.push([I,U])}let a=new ea(r),c={},l=n.joints.get("Hips")[0],h=n.home.clone(),f=new Map;for(let[I,[D,U]]of n.joints)f.set(I,U);for(let[I,D]of Object.entries(JSON.parse(new TextDecoder().decode(i)))){let U=[];for(let[F,B,O,V]of D){if(!f.has(F)||F.endsWith("Eye"))continue;let H=B==="rotation",W=H?ei:mi;U.push(new W(F+(H?".quaternion":".position"),O,V))}c[I]=a.clipAction(new gi(I,-1,U))}let u=cg(n,s),d=to(n),p=Ng(n),_=Vg(n,/^m/.test(e)),g={Walk:!1,Run:!0};n.steps=_;let m=new Map,y=new G,S=new G,b=0,w;n.touch=(I,D)=>u.touch(ys(I).id,D),n.fist=I=>u.fist(I),n.settle=d;let v,x=I=>{v??=["Left","Right"].flatMap(D=>{let U=u.fist(D);return Array.from(u.fist(D,"Salsa"),([F,B])=>[F,B,U.get(F)])});for(let[D,U,F]of v)D.quaternion.slerpQuaternions(U,F,I?.55:.2)};n.refreshReach=()=>{p?.refresh(),u.refresh(),_.refresh(),v=null};let R=new Ne,N=new Ne,T=new Ne,L=new G,M=new G;function A(I,D,U,F,B){let O=n.joints.get(I)[0],V=n.joints.get(D)[0];O.parent.getWorldQuaternion(R).invert(),M.set(U,F,B).normalize().applyQuaternion(N).applyQuaternion(R),L.copy(V.position).normalize().applyQuaternion(O.quaternion),O.quaternion.premultiply(T.setFromUnitVectors(L,M))}let C=null;function E(){a.stopAllAction();for(let[I,D]of n.joints.values())I.quaternion.copy(D);l.position.copy(n.home),C=null,w=null}n.stopMotion=E,n.playMotion=(I,D,U,F)=>{let B=ys(I);if(B){a.stopAllAction(),C=null,u(B.id,D),p?.apply();return}let O=["Wave","Sing"].includes(I),V=c[O?I==="Sing"?"Talk":"Idle":I];if(!V)return;if(C!==V&&(V.reset().play(),C&&U?V.crossFadeFrom(C,.19,!1):C&&C.stop(),C=V),U){if(w&&w!==I&&(I in g||w in g)){b=1;for(let[q,Z]of m)Z.from.copy(Z.now);S.copy(y)}F!=null&&(V.time=F*V.getClip().duration-U),a.update(U)}else{let q=V.getClip().duration,Z=q>4?D:D/4*Math.max(1,Math.round(4/q))*q,Y=Z%q;V.time=Z&&!Y?q:Y,a.update(0)}for(let[q,Z]of o)q.name.endsWith("Eye")||q.quaternion.copy(Z.quaternion);if(l.position.copy(r.getObjectByName("Hips").position).sub(h).multiplyScalar(n.home.y/h.y).add(n.home),I in g){let q=g[I];x(q),_(q,U?F??D/_.cycle(q).seconds:D/4*Math.max(1,Math.round(4/_.cycle(q).seconds))),p?.apply(),P(I,U);return}let H=D*Math.PI*2,W=(q,Z,Y,te)=>n.joints.get(q)[0].rotateX(Z).rotateY(Y).rotateZ(te);I==="Wave"&&n.model.getWorldQuaternion(N),I==="Wave"&&(A("RightArm","RightForeArm",-.82,-.08,.5),A("RightForeArm","RightHand",.32*Math.sin(2*H),1,.25),d()),I==="Sing"&&W("Head",.05*Math.sin(H),.09*Math.cos(H*.5),0),I==="Custom"?d():p?.apply(),P(I,U)};function P(I,D){if(w=D?I:null,!D){b=0;return}b=Math.max(0,b-D/.24);let U=1-se.smoothstep(b,0,1);for(let[F]of n.joints.values()){let B=m.get(F);B||m.set(F,B={now:new Ne,from:new Ne}),b&&F.quaternion.slerpQuaternions(B.from,F.quaternion.clone(),U),B.now.copy(F.quaternion)}b&&l.position.lerpVectors(S,l.position.clone(),U),y.copy(l.position)}n.seatedPose=()=>{let I=Array.from(n.joints.values(),([D])=>[D,D.quaternion.clone()]);for(let[D,U]of n.joints.values())D.quaternion.copy(U);for(let D of c.SitIdle.getClip().tracks){let[U,F]=D.name.split(".");F==="quaternion"&&n.joints.get(U)[0].quaternion.fromArray(D.createInterpolant().evaluate(0)).normalize()}return()=>{for(let[D,U]of I)D.quaternion.copy(U);n.model.updateMatrixWorld(!0)}},n.hasMotion=I=>!!ys(I)||!!c[I]||["Wave","Sing"].includes(I),n.setCustom=I=>{E();let D=I.tracks.filter(U=>U.name.endsWith(".quaternion")&&f.has(U.name.split(".")[0]));if(D.length<6)throw Error("A compatible rig is required");c.Custom&&a.uncacheAction(c.Custom.getClip()),c.Custom=a.clipAction(new gi("Custom",-1,D))}}function Wg(n){n.updateMatrixWorld(!0);let e=n.getWorldQuaternion(new Ne);for(let[t,i]of[["Left",1],["Right",-1]])for(let[s,r]of[["Arm","ForeArm"],["ForeArm","Hand"],["Hand","HandMiddle1"]]){let o=n.getObjectByName(t+s),a=n.getObjectByName(t+r).getWorldPosition(new G).sub(o.getWorldPosition(new G)).normalize(),c=o.parent.getWorldQuaternion(new Ne),l=new Ne().setFromUnitVectors(a,new G(i,0,0).applyQuaternion(e));o.quaternion.premultiply(c.clone().invert().multiply(l).multiply(c)),n.updateMatrixWorld(!0)}}function kS(n,e,t,i){let s=e.position,r=new Map,o=[],a=new Map,c=[];for(let d=0;d<s.length;d+=3){let p=[s[d],s[d+1],s[d+2]].map(_=>Math.round(_*1e4)).join();r.has(p)||r.set(p,d),o.push(r.get(p))}for(let d=0;d<e.index.length;d+=3)for(let p=0;p<3;p++){let _=o[e.index[d+p]],g=o[e.index[d+(p+1)%3]],m=_<g?_+","+g:g+","+_;a.set(m,a.has(m)?null:[_,g])}let l=(d,p)=>p>t-.16&&Math.abs(d)<i;for(let d of a.values()){if(!d||d.some(g=>!l(s[g]/.9,s[g+1])))continue;let[p,_]=d;c.push([s[p],s[p+2],s[_],s[_+2]])}function h(d){let p=n.position[3*d],_=n.position[3*d+1],g=n.position[3*d+2];if(!l(p,_))return null;let m=!1,y=1/0;for(let[S,b,w,v]of c){b>g!=v>g&&p<(w-S)*(g-b)/(v-b)+S&&(m=!m);let x=w-S,R=v-b,N=Math.min(1,Math.max(0,((p-S)*x+(g-b)*R)/(x*x+R*R||1)));y=Math.min(y,Math.hypot(p-S-N*x,g-b-N*R))}return m?0:y}if(c.length<8)return n.index;let f=Array.from({length:n.position.length/3},(d,p)=>h(p)),u=[];for(let d=0;d<n.index.length;d+=3){let p=[n.index[d],n.index[d+1],n.index[d+2]],_=p.map(g=>f[g]);(_.includes(null)||Math.max(..._)<=.035)&&u.push(...p)}return u}function Xg(n){let e=n.getObjectByName("mesh_body"),t=n.children.find(o=>/^mesh_tee-/.test(o.name));if(!e?.geometry.index||!t?.geometry.index)return;let i=o=>{let{bones:a,boneInverses:c}=e.skeleton;return c[a.findIndex(l=>l.name===o)].clone().invert().elements},s=({geometry:o})=>({position:o.attributes.position.array,index:o.index.array}),r=kS(s(e),s(t),i("Neck")[13],Math.abs(i("LeftArm")[12]));r.length<e.geometry.index.count&&e.geometry.setIndex(r)}var zS=new Float64Array(1),C3=new Int32Array(zS.buffer);function Mf(n,e){if(e===Fu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Jr||e===fa){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Jr)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function qg(n){let e=new Map,t=new Map,i=n.clone();return Yg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Yg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Yg(n.children[i],e.children[i],t)}var Qc=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new eh(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new eh(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=qi.extractUrlBase(e);o=qi.resolveURL(l,this.path)}else o=qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Wr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$g){try{o[st.KHR_BINARY_GLTF]=new Hf(e)}catch(f){s&&s(f);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Zf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case st.KHR_MATERIALS_UNLIT:o[f]=new Tf;break;case st.KHR_DRACO_MESH_COMPRESSION:o[f]=new Gf(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[f]=new Wf;break;case st.KHR_MESH_QUANTIZATION:o[f]=new Xf;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function VS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ut(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wf=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $o(h),l.distance=f;break;case"spot":l=new Jo(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Tf=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,i){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(r,r)}return Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,St)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(r[0],r[1],r[2],gn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,St)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kf=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},zf=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},eh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Vf=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let p of f){let _=new Ue,g=new G,m=new Ne,y=new G(1,1,1),S=new Bs(p.geometry,p.material,u);for(let w=0;w<u;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&y.fromBufferAttribute(c.SCALE,w),S.setMatrixAt(w,_.compose(g,m,y));let b=null;for(let w in c)if(w==="_COLOR_0"){let v=c[w];S.instanceColor=new zi(v.array,v.itemSize,v.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(b===null){let x=S.geometry;b=new et,b.name=x.name;for(let R in x.attributes)b.setAttribute(R,x.attributes[R]);for(let R in x.morphAttributes)b.morphAttributes[R]=x.morphAttributes[R];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(let R of x.groups)b.addGroup(R.start,R.count,R.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),S.geometry=b}let v=c[w];b.setAttribute(w,new zi(v.array,v.itemSize,v.normalized))}Pt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},$g="glTF",Ta=12,jg={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$g)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===jg.JSON){let l=new Uint8Array(e,Ta+o,a);this.content=i.decode(l)}else if(c===jg.BIN){let l=Ta+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=Yf[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=Yf[h]||h.toLowerCase();if(o[h]!==void 0){let u=i.accessors[e.attributes[h]],d=so[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let _=d.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}f(d)},a,l,gn,u)})})}},Wf=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Xf=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},th=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,f=(i-t)/h,u=f*f,d=u*f,p=e*l,_=p-l,g=-2*d+3*u,m=d-u,y=1-g,S=m-u+f;for(let b=0;b!==a;b++){let w=o[_+b+a],v=o[_+b+c]*h,x=o[p+b+a],R=o[p+b]*h;r[b]=y*w+S*v+g*x+m*R}return r}},HS=new Ne,qf=class extends th{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return HS.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zg={9728:It,9729:Xt,9984:Zr,9985:Kl,9986:ra,9987:Mi},Kg={33071:Dn,33648:Pr,10497:Bn},bf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},GS={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Ds},vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function WS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),n.DefaultMaterial}function tr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ri(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function XS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(i){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function qS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YS(n){let e,t=n.extensions&&n.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=n.indices+":"+Sf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Sf(n.targets[i]);return e}function Sf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function jf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ZS=new Ue,Zf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return tr(r,a,s),Ri(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=bf[s.type],a=so[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ee(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=bf[s.type],l=so[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(d&&d!==f){let m=Math.floor(u/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(y);S||(_=new l(a,m*d,s.count*d/h),S=new Or(_,d/h),t.cache.add(y,S)),g=new Br(S,c,u%d/h,p)}else a===null?_=new l(s.count*c):_=new l(a,u,s.count*c),g=new Ee(_,c,p);if(s.sparse!==void 0){let m=bf.SCALAR,y=so[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,w=new y(o[1],S,s.sparse.count*m),v=new l(o[2],b,s.sparse.count*c);a!==null&&(g=new Ee(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,R=w.length;x<R;x++){let N=w[x];if(g.setX(N,v[x*c]),c>=2&&g.setY(N,v[x*c+1]),c>=3&&g.setZ(N,v[x*c+2]),c>=4&&g.setW(N,v[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Zg[u.magFilter]||Xt,h.minFilter=Zg[u.minFilter]||Mi,h.wrapS=Kg[u.wrapS]||Bn,h.wrapT=Kg[u.wrapT]||Bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==Xt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=i.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let m=new zt(g);m.needsUpdate=!0,d(m)}),t.load(qi.resolveURL(u,r.path),_,void 0,p)})})}let f=h.then(function(u){return l===!0&&a.revokeObjectURL(c),Ri(u,o),u.userData.mimeType=o.mimeType||jS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Hr,xn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new ks,xn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return wt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){let f=s[st.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],gn),a.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,St)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=_t);let h=r.alphaMode||vf.OPAQUE;if(h===vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Sn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Sn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Sn){let f=r.emissiveFactor;a.emissive=new Pe().setRGB(f[0],f[1],f[2],gn)}return r.emissiveTexture!==void 0&&o!==Sn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Ri(f,r),t.associations.set(f,{materials:e}),r.extensions&&tr(s,f,r),f})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=YS(l),f=s[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Jg(new et,l,t),l.mode===Hn.TRIANGLE_STRIP?u=u.then(d=>Mf(d,fa)):l.mode===Hn.TRIANGLE_FAN&&(u=u.then(d=>Mf(d,Jr))),s[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?WS(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let _=h[d],g=o[d],m,y=l[d];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&b?new Ot(_,y):new Kt(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Hn.LINES)m=new Vr(_,y);else if(g.mode===Hn.LINE_STRIP)m=new zs(_,y);else if(g.mode===Hn.LINE_LOOP)m=new Oo(_,y);else if(g.mode===Hn.POINTS)m=new Bo(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&qS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ri(m,r),g.extensions&&tr(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&tr(s,f[0],r),f[0];let u=new en;r.extensions&&tr(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wt(se.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ri(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let u=new Ue;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Fo(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],_=d.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],_=f[3],g=f[4],m=[];for(let S=0,b=u.length;S<b;S++){let w=u[S],v=d[S],x=p[S],R=_[S],N=g[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=i._createAnimationTracks(w,v,x,R,N);if(T)for(let L=0;L<T.length;L++)m.push(T[L])}let y=new gi(r,void 0,m);return Ri(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,ZS)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new G().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new kr:l.length>1?h=new en:l.length===1?h=l[0]:h=new Pt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),Ri(h,r),r.extensions&&tr(i,h,r),r.matrix!==void 0){let f=new Ue;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new en;i.name&&(r.name=s.createUniqueName(i.name)),Ri(r,i),i.extensions&&tr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++){let u=c[h];u.parent!==null?r.add(qg(u)):r.add(u)}let l=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof xn||u instanceof zt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}_s[r.path]===_s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(_s[r.path]){case _s.weights:h=Wi;break;case _s.rotation:h=ei;break;case _s.translation:case _s.scale:h=mi;break;default:switch(i.itemSize){case 1:h=Wi;break;case 2:case 3:default:h=mi;break}break}let f=s.interpolation!==void 0?GS[s.interpolation]:Fs,u=this._getArrayFromAccessor(i);for(let d=0,p=c.length;d<p;d++){let _=new h(c[d]+"."+_s[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=jf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ei?qf:th;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function KS(n,e,t){let i=e.attributes,s=new tn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),a.normalized){let h=jf(so[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new G,c=new G;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let _=jf(so[u.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new cn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Jg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Yf[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return it.workingColorSpace!==gn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ri(n,e),KS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?XS(n,e.targets,t):n})}function Qg(n){n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_maps>",`
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
   radiance = vec3( 0.0 );
  #endif
  #include <lights_fragment_maps>`).replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  #if NUM_HEMI_LIGHTS > 0
   reflectedLight.directDiffuse /= 0.96;
   reflectedLight.indirectDiffuse /= 0.96;
  #endif`)}function ri(n){return n.isMeshStandardMaterial&&!n.metalness&&!n.isMeshPhysicalMaterial&&(n.onBeforeCompile=Qg),n}function JS(n){Qg(n),n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  reflectedLight.directSpecular *= 0.22;
  reflectedLight.indirectSpecular *= 0.22;
  reflectedLight.directDiffuse *= 0.84;
  reflectedLight.indirectDiffuse *= 1.08;`)}function nh(n){return n.metalness=0,n.roughness=.88,n.alphaToCoverage=!1,n.onBeforeCompile=JS,n}function $S(n,e){let t=Math.atan2(n.x,n.z),i=Math.atan2(n.y,Math.hypot(n.x,n.z)),s=Math.PI/180,r=1-se.smoothstep(Math.max(Math.abs(t),Math.abs(i)),24*s,35*s);return e.set(-se.clamp(i,-15*s,15*s)*r,se.clamp(t,-25*s,25*s)*r,0,"YXZ")}function e0(n){return/^mesh_tee-(fitted|cropped|plain)$/.test(n)?"shirt":/^mesh_(body|shorts|leggings|base-shorts|jeans)(-|$)/.test(n)?"body":"other"}var Gn=n=>Math.exp(-n*n);function QS(n,e){let t=new Pe(e);for(let i of"rgb")n[i]=se.clamp(n[i]/t[i],.12,2.4);return n}async function ih(n){let e=new Qc,t=bn(n),s=(typeof n=="string"?await e.loadAsync(n):await e.parseAsync(n,"")).scene,r=new en,o=new en;t&&Xg(s),r.add(o),o.add(s);let a=(s.getObjectByName("Body")||s.getObjectByName("mesh_body")).skeleton.bones;if(a.length!==112)throw Error("Wrong rig");let c=new ta(s);c.material.depthTest=!1,c.renderOrder=10,c.matrix=new Ue,c.matrixAutoUpdate=!0;let l=[],h=[],f=[],u=new Set,d=s.getObjectByName("mesh_eyes"),p=d?d.geometry.boundingBox.getCenter(new G).y:1.565,_=new wt({color:12695978,side:_t}),g=new Sn({color:2245447,wireframe:!0}),m=new Map(a.map(B=>[B.name,[B,B.quaternion.clone()]])),y=new Ne,S=new vn;function b(B,O,V,H){let[W,q]=m.get(B);W.quaternion.copy(q).premultiply(y.setFromEuler(S.set(O,V,H)))}s.traverse(B=>{if(!B.isMesh)return;B.frustumCulled=!1;let O=e0(B.name);for(let W of Object.values(B.material))W?.isTexture&&u.add(W);t&&ri(B.material),t&&B.name==="mesh_cornea"&&B.material.color.set(0),t&&B.name.startsWith("mesh_hair-")&&(nh(B.material),t.hairTint&&B.material.color.set(t.hairTint)),t?.jersey&&O==="shirt"?nw(B,t.jersey,t.family==="male"):B.name==="mesh_shorts-denim"&&t?.jersey?(B.material.map=null,B.material.color.set(14476011)):O==="shirt"&&typeof n=="string"&&(B.material.map=null,B.material.color.set(t.color)),f.push([B,B.material]);let V=B.geometry.attributes.position;if(B.name.startsWith("mesh_")){B.morphTargetDictionary&&h.push(B),O!=="other"&&l.push([V,V.array.slice()]);return}if(["Body","Shorts","Jersey","Collar","Trainers"].includes(B.name)){l.push([V,V.array.slice()]);return}if(!["Face","Brows","Lashes","Mouth","Teeth"].includes(B.name))return;let H=Array.from({length:4},()=>new Float32Array(V.array.length));for(let W=0;W<V.count;W++){let q=V.getX(W),Z=V.getY(W),Y=V.getZ(W),te=Math.abs(q),le=W*3;if(Y<.086)continue;let ie=Gn((te-.03)/.019);if(B.name==="Lashes"||B.name==="Face"){let me=Z-1.565,xe=B.name==="Lashes"?1:ie**.5*Gn(me/.012);H[0][le+1]=-me*xe,H[0][le+2]=.003*xe}(B.name==="Brows"||B.name==="Face")&&(H[1][le+1]=.004*(B.name==="Brows"?1:ie*Gn((Z-1.583)/.011)));let ce=Gn((Z-1.499)/.016)*Gn((te-.019)/.016);B.name==="Face"&&(H[2][le+1]=.0048*ce,H[2][le]=Math.sign(q)*.003*ce),["Brows","Lashes"].includes(B.name)||(H[3][le+1]=-.008*se.smoothstep(1.502-Z,0,.01)*Gn((Z-1.482)/.031)*Gn(q/.043))}B.geometry.morphAttributes.position=H.map(W=>new Ee(W,3)),B.geometry.morphTargetsRelative=!0,B.updateMorphTargets(),h.push(B)});let w=[];for(let B of h)if(B.name.startsWith("mesh_")){let O=B.morphTargetDictionary;for(let[V,H,W]of[["eyeBlinkLeft",1,1],["eyeBlinkRight",1,1],["browInnerUp",3,.6],["browOuterUpLeft",3,1],["browOuterUpRight",3,1],["mouthSmileLeft",0,1],["mouthSmileRight",0,1],["mouthPucker",7,1],["mouthFunnel",8,.32],["mouthUpperUp",9,.22],["mouthStretchLeft",9,.16],["mouthStretchRight",9,.16],["eyeSquintLeft",10,.15],["eyeSquintRight",10,.15],["jawOpen",2,.72],["mouthOpenLips",2,.38]])O[V]!=null&&w.push([B.morphTargetInfluences,O[V],H,W])}let v=h.filter(B=>!B.name.startsWith("mesh_")),x="0,0,0,0,0",R="Studio",N=[],T=new Set(["skin","iris"]),L;for(let[B,O]of f){let V=B.name.startsWith("mesh_hair-")?"hair":e0(B.name)==="shirt"?"shirt":/^mesh_(shorts|leggings|base-shorts|jeans)(-|$)/.test(B.name)?"bottom":null,H=/^mesh_(head|body)$/.test(B.name)?"skin":B.name==="mesh_eyes"?"iris":B.name.startsWith("mesh_brows-")?"brow":null;H&&N.push([H,O.color,O.color.clone()]),V&&N.push([V,O.color,O.color.clone()])}let M=f.slice(),A=[],C=m.get("Head")[0],E=C.getWorldQuaternion(new Ne).invert(),P=new G,I=new G,D=new Ne,U=new Ne,F={root:r,model:s,joints:m,skinBase:t?.skin==null?null:[16,8,0].map(B=>t.skin>>B&255),tint:B=>N.find(([,O])=>O===B.color)?.[2].clone(),recolor(B){for(let[,O,V]of N)O===B.color&&V.copy(O)},replaceSurface(B,O){M[M.findIndex(([V])=>V===B)]=[O,O.material]},addSurface(B){M.push([B,B.material]),A.push([B,B.material])},removeSurface(B){for(let O of[M,A]){let V=O.findIndex(([H])=>H===B);V>=0&&O.splice(V,1)}},refreshSeat(){F.seatFit=ff(s),F.refreshReach?.()},contact(B){C.getWorldQuaternion(U).multiply(E).invert();for(let O of["LeftEye","RightEye"]){let[V,H]=m.get(O);B.isPerspectiveCamera?B.getWorldPosition(I).sub(V.getWorldPosition(P)):B.getWorldDirection(I).negate(),D.setFromEuler($S(I.applyQuaternion(U),S));let W=V.parent.getWorldQuaternion(y).premultiply(U).normalize();V.quaternion.copy(W).invert().multiply(D).multiply(W).multiply(H)}},applyStyle(B={}){F.portrait=qc(B.portrait,B.face),L??=Tg(s,t,()=>F.skinBase),F.finished&&L(B);for(let[O,V,H]of N)if(V.copy(H),B[O]){if(T.has(O))continue;V.set(B[O])}else if(B.portrait?.[O]){let W=new Pe(B.portrait[O]);O==="iris"&&W.multiplyScalar(1/Math.max(.04,W.r,W.g,W.b)),O==="skin"&&t?.skin!=null&&QS(W,t.skin),V.lerp(W,O==="iris"?.16:O==="skin"?.35:.55)}},dispose(){c.dispose();let B=new Set,O=new Set,V=new Set([_,g]);for(let[H,W]of[...f,...A]){B.add(H.geometry),V.add(W),H.skeleton&&O.add(H.skeleton);for(let q of Object.values(W))q?.isTexture&&u.add(q)}for(let H of[B,V,u,O])for(let W of H)W.dispose();for(let H of u)xs(H.image)},pose(B,O,V){let[H,W,q,Z,Y,te,le]=B;F.fit&&F.fit(V.profile||{}),F.playing&&!F.hasMotion(V.move)&&(F.stopMotion(),F.playing=!1);let ie=V.zoom;if(o.scale.setScalar(ie?7:2.4),s.position.y=ie?-((F.eye??p)-.035):-.86,o.position.y=.25,V.rig&&!c.parent&&s.add(c),!V.rig&&c.parent&&c.removeFromParent(),R!==V.mode){R=V.mode;for(let[Te,ue]of M)Te.material=V.mode==="Clay"?_:V.mode==="Wire"?g:ue}let ce=V.shape.join();if(!F.fit&&ce!==x){x=ce;let[Te,ue,Ge,Be,bt]=V.shape;for(let[dt,mt]of l){for(let ft=0;ft<dt.count;ft++){let Lt=ft*3,J=mt[Lt],Rt=mt[Lt+1],ct=mt[Lt+2],At=1-se.smoothstep(Math.abs(J),.17,.31),_e=(ue*Gn((Rt-1.24)/.089)+Ge*Gn((Rt-1.035)/.085)+Be*Gn((Rt-.88)/.085))*At,Dt=bt*Gn((Rt-.51)/.25)*At;dt.setXYZ(ft,J*(1+_e+Te*Gn((Rt-1.35)/.09)*se.smoothstep(Math.abs(J),.06,.15))+Dt*(J-Math.sign(J)*.094),Rt,ct+(ct-.023)*(_e+Dt))}dt.needsUpdate=!0}}for(let[Te,ue,Ge,Be]of w)Te[ue]=Be*(Ge===7?V.pucker??0:Ge===8?V.round??0:Ge===9?V.spread??0:Ge===10?V.squint??0:B[Ge]);for(let Te of v){let ue=Te.morphTargetInfluences;ue[0]=W,ue[1]=Z,ue[2]=H,ue[3]=q}let me=Math.sin(2*Math.PI*O),xe=V.move==="Walk"?me*.28:0;b("Head",0,(Y-.5)*.72,(te-.5)*.42),b("Spine1",0,V.move==="Sway"?.12*me:0,0);for(let[Te,ue]of[["Left",1],["Right",-1]])b(Te+"Eye",0,V.gaze,0),b(Te+"UpLeg",ue*xe,0,0),b(Te+"Leg",Math.max(0,-ue*xe)*.92,0,0),b(Te+"Arm",-ue*xe,0,ue*(V.move==="Reach"?le*.85:0)),b(Te+"ForeArm",0,0,ue*(V.move==="Reach"?le*.57:0)),F.level&&b(Te+"Hand",0,0,0);if(F.level=V.move==="TPose",F.level&&Wg(s),F.hasMotion?.(V.move)&&(F.playing=!0,F.playMotion(V.move,O,V.dt,V.phase),m.get("Head")[0].rotateY((Y-.5)*.72).rotateZ((te-.5)*.42),V.move==="Sing"&&V.pucker==null))for(let[ue,Ge,Be,bt]of w)Be===2&&(ue[Ge]=bt*(.18+.22*Math.sin(15*O)**2));F.seatFit?.(V.move==="SitIdle")}};return typeof n=="string"&&await Gg(F,n),F}var ew=1-27/512;function tw(n){let e=n.geometry.attributes.position,{skinIndex:t,skinWeight:i}=n.geometry.attributes,{bones:s,boneInverses:r}=n.skeleton,o=[],a=new G;for(let c of["Left","Right"]){let l=p=>new G().setFromMatrixPosition(r[s.findIndex(_=>_.name===c+p)].clone().invert()),h=l("Arm"),f=l("ForeArm").sub(h).normalize(),u=[];for(let p=0;p<e.count;p++){let _=0;for(let g=0;g<4;g++)s[t.getComponent(p,g)].name.startsWith(c+"Arm")&&(_+=i.getComponent(p,g));_>.5&&u.push([p,a.fromBufferAttribute(e,p).sub(h).dot(f)])}let d=u.reduce((p,[,_])=>Math.max(p,_),0);for(let[p,_]of u)_>d-.1&&Math.abs(e.getX(p))>.177&&(o[p]=se.clamp(ew+(_-d+.042)*4,.8,.995))}return o}function nw(n,e,t){let i=e%2===0,s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle=t?"#d2e4ec":"#fffafa",r.fillRect(0,0,512,512),r.fillStyle=i?"#153f4a":"#182649",r.textAlign="center",t||r.fillRect(0,0,512,27);for(let h of[0,256])r.save(),r.translate(h+128,0),r.font="italic bold 48px Georgia",r.fillText(h?"STUDIO":"Stadium",0,181,127),r.fillRect(-59,194,118,4),r.fillStyle=i?"#157566":"#c84a31",r.font="bold "+(h?100:38)+"px system-ui",r.fillText(String(e).padStart(2,"0"),h?0:37,h?299:242),r.restore();let o=n.geometry.attributes.position,a=n.geometry.attributes.uv,c=n.geometry.boundingBox,l=t?null:tw(n);for(let h=0;h<o.count;h++){let f=o.getZ(h)>.01,u=o.getX(h),d=(o.getY(h)-c.min.y)/(c.max.y-c.min.y);if(!t&&d<.18&&(o.setY(h,o.getY(h)-.032*(1-d/.18)),o.setX(h,u*1.032),o.setZ(h,o.getZ(h)*1.045)),t){let p=se.clamp(u,-.23,.23);a.setXY(h,f?.25+p:.75-p,Math.abs(u)>.155?.94:d);continue}a.setXY(h,(f?.25:.75)+se.clamp(f?u:-u,-.235,.235),l[h]??d)}n.material.map=new fi(s),n.material.map.colorSpace=St,n.material.color.set(16777215)}var Kf=/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/,sh=(n,e)=>js[bn(n)?.id]?.includes(e?.bodyMode)?e.bodyMode:"human";async function rh(n,e,t,i,s){let r=bn(n),{outfit:o,shirt:a,bottom:c,bodyMode:l,...h}=e,[f,u]=await Promise.allSettled([An(r[i]),t(n,h)]);if(f.status==="rejected"||u.status==="rejected")throw u.status==="fulfilled"&&u.value.dispose(),f.reason||u.reason;let d=u.value;try{s(d,f.value,r);for(let p of d.model.children)Kf.test(p.name)&&(p.visible=!1);return d}catch(p){throw d.dispose(),p}}function oh(n,e,{reach:t,end:i=0,sunk:s=0}){let{model:r}=n,o=r.getObjectByName("mesh_body"),a=o.geometry.attributes,{position:c}=a,l=o.geometry.index.array,h=[],f=M=>e(c.getX(M),c.getY(M),c.getZ(M));for(let M=0;M<l.length;M+=3){let A=[l[M],l[M+1],l[M+2]];A.every(C=>Math.abs(c.getX(C))<t)&&A.some(C=>f(C)>-i)&&h.push(...A)}if(!h.length)throw Error("Missing throat");let u=[...new Set(h)],d=new Map(u.map((M,A)=>[M,A])),p=new et;for(let[M,A]of Object.entries(a)){let C=new Ee(new A.array.constructor(u.length*A.itemSize),A.itemSize,A.normalized);u.forEach((E,P)=>C.copyAt(P,A,E)),p.setAttribute(M,C)}p.setIndex(h.map(M=>d.get(M)));let _=u.map(M=>i?s*se.smoothstep(-f(M),i*.35,i):0),g=[],m=M=>[c.getX(M),c.getY(M),c.getZ(M)].map(A=>Math.round(A*1e5)).join(),y=new Map;if(i){for(let C=0;C<h.length;C+=3)for(let E of h.slice(C,C+3))if(!(f(E)>-i))for(let P of h.slice(C,C+3)){let I=y.get(m(E)),D=U=>(f(U)-f(E))/Math.hypot(c.getX(U)-c.getX(E),c.getY(U)-c.getY(E),c.getZ(U)-c.getZ(E));f(P)>-i&&(I===void 0||D(P)>D(I))&&y.set(m(E),P)}u.forEach((C,E)=>{let P=y.get(m(C));P!==void 0&&g.push([E,C,P,(-i-f(C))/(f(P)-f(C))])});let{skinIndex:M,skinWeight:A}=p.attributes;for(let[C,E,P,I]of g){let D=new Map;for(let[B,O]of[[E,1-I],[P,I]])for(let V=0;V<4;V++){let H=a.skinIndex.getComponent(B,V);D.set(H,(D.get(H)||0)+a.skinWeight.getComponent(B,V)*O)}let U=[...D].sort((B,O)=>O[1]-B[1]).slice(0,4),F=U.reduce((B,[,O])=>B+O,0);for(let B=3,O=1;B>=0;B--){let[V,H]=U[B]||[0,0];M.setComponent(C,B,V),B?(A.setComponent(C,B,H/F),O-=A.getComponent(C,B)):A.setComponent(C,0,O)}}}let S=new Ot(p,o.material),{position:b,normal:w}=p.attributes;S.name="mesh_neck",S.frustumCulled=!1,r.add(S),S.bind(o.skeleton,o.bindMatrix),n.addSurface(S),n.strip=()=>{for(let M of[...r.children])M.isSkinnedMesh&&!M.visible&&M.removeFromParent()};let v=r.getObjectByName("mesh_head").geometry.attributes,x=[];u.forEach((M,A)=>{for(let C=0;C<v.position.count;C++)if(Math.abs(v.position.getY(C)-c.getY(M))<1e-5&&Math.hypot(v.position.getX(C)-c.getX(M),v.position.getZ(C)-c.getZ(M))<1e-5){x.push([A,C]);break}});let R=new Map,N=new G,T=new G;u.forEach((M,A)=>{_[A]&&R.set(m(M),[...R.get(m(M))||[],A])});let L=[...R.values()];return S.follow=()=>{u.forEach((M,A)=>{w.copyAt(A,a.normal,M),b.copyAt(A,c,M)});for(let[M,A,C,E]of g)for(let[P,I]of[[b,c],[w,a.normal]])P.setXYZ(M,se.lerp(I.getX(A),I.getX(C),E),se.lerp(I.getY(A),I.getY(C),E),se.lerp(I.getZ(A),I.getZ(C),E));for(let M of L){N.set(0,0,0);for(let A of M)N.add(T.fromBufferAttribute(w,A));N.normalize();for(let A of M)b.setXYZ(A,b.getX(A)-_[A]*N.x,b.getY(A)-_[A]*N.y,b.getZ(A)-_[A]*N.z)}for(let[M,A]of x)w.copyAt(M,v.normal,A);b.needsUpdate=w.needsUpdate=!0,p.computeBoundingBox(),p.computeBoundingSphere()},S}var iw="hs-android/1";var i0=[{color:12831444,roughness:.34,metalness:.02},{color:2501684,roughness:.68,metalness:.08},{color:3528424,roughness:.4,metalness:0,emissive:1029323,emissiveIntensity:.55}],s0=1/16e3,sw="ceramic,joint,accent",ch=["Left","Right"],r0=["Thumb","Index","Middle","Ring","Pinky"],rw=["Hips","Spine","Spine1","Spine2",...ch.flatMap(n=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase",...r0.flatMap(e=>[1,2,3].map(t=>"Hand"+e+t))].map(e=>n+e))],ow=/^(chest|waist|pelvis|neck|(Left|Right)(UpperArm|ForeArm|Thigh|Shin|Hand|Foot|(Thumb|Index|Middle|Ring|Pinky)[1-3]))$/,o0="Spine2,Neck,Head",t0=n=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(n),i=+t.at(-1);if(/^Hand.+[1-3]$/.test(t))return e+(i>1?t.slice(0,-1)+(i-1):"Hand");let s={Spine:"Hips",Spine1:"Spine",Spine2:"Spine1",Shoulder:"Spine2",UpLeg:"Hips",Arm:"Shoulder",ForeArm:"Arm",Hand:"ForeArm",Leg:"UpLeg",Foot:"Leg",ToeBase:"Foot"}[t];return/^(Hips|Spine)/.test(s)?s:e+s},aw=n=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(n);return{Hips:"pelvis",Spine:"waist",Spine1:"waist",Spine2:"chest",Shoulder:"chest"}[t]??e+({Arm:"UpperArm",UpLeg:"Thigh",Leg:"Shin",ToeBase:"Foot",HandThumb1:"Hand"}[t]??t.replace(/^Hand(?=.)/,""))},ro=(n,e,t)=>Number.isSafeInteger(n)&&n>=e&&n<=t,nr=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,ah=(n,e)=>Array.isArray(n)&&n.length>0&&n.length<=e&&n.every(t=>typeof t=="string")&&new Set(n).size===n.length;function lw(n,{id:e,suffix:t},i){let s=n.subarray(0,131072).indexOf(10);if(s<2)throw Error("Broken android body");let r=JSON.parse(new TextDecoder().decode(n.subarray(0,s)));if(r?.format!==iw||r.id!==e||r.lod!==t||r.bones!==112||i.length!==112)throw Error("Wrong android body");cw(r,i);let o=r.counts.reduce((u,[d,p])=>u+d*15+p*2,0),a=n.slice(s+1);if(a.length<o)throw Error("Incomplete android body");if(a.length>o)throw Error("Broken android body");let c=r.joints.map(u=>i.indexOf(u)),l=0,h=(u,d)=>new u(a.buffer.slice(l,l+=d*u.BYTES_PER_ELEMENT)),f=r.counts.map(([u,d])=>({position:Float32Array.from(h(Int16Array,u*3),p=>p*s0),index:h(Uint16Array,d),joint:h(Uint8Array,u*4),weight:h(Uint8Array,u*4),blend:h(Uint8Array,u)}));hw(r,f),uw(r,f);for(let u of f)u.joint=u.joint.map(d=>c[d]);return{...r,layers:f}}function cw(n,e){let t=(o,a)=>{throw Error("Wrong android "+o+(a?": "+a:""))};n.unit!==s0&&t("scale"),(!ah(n.joints,112)||n.joints.some(o=>!e.includes(o)))&&t("rig"),(!ah(n.groups,64)||!n.groups.every(o=>ow.test(o)))&&t("groups"),(!Array.isArray(n.materials)||n.materials.join()!==sw)&&t("materials"),(!Array.isArray(n.counts)||n.counts.length!==i0.length||!n.counts.every(o=>Array.isArray(o)&&o.length===2&&ro(o[0],3,65535)&&ro(o[1],3,6e5)&&o[1]%3===0))&&t("counts");let{front:i,back:s,reach:r}=n.neck||{};(!nr(i,1.35,1.6)||!nr(s,i,i+.05)||!nr(r,.06,.1))&&t("neck"),(!Array.isArray(n.parts)||!ah(n.parts.map(o=>o?.name),400))&&t("parts");for(let o of n.parts){let{name:a,side:c,kind:l,joints:h,groups:f,ranges:u,rings:d,pivot:p}=o;(!["plate","ball","sleeve"].includes(l)||!["","Left","Right"].includes(c)||!ah(h,3)||!Array.isArray(f)||f.length!==2||!f.every(_=>ro(_,0,n.groups.length-1))||!Array.isArray(u)||!u.length||p!==void 0&&!e.includes(p))&&t("part",a);for(let _ of u){let[g,m]=n.counts[_?.[0]]||[];(!Array.isArray(_)||_.length!==5||!_.every(y=>ro(y,0,6e5))||!g||_[1]+_[2]>g||_[3]+_[4]>m||_[4]%3)&&t("range",a)}(l==="sleeve"!=!!d||d&&(!Array.isArray(d)||d.length!==2||!ro(d[0],2,64)||!ro(d[1],3,128)||u.length!==1))&&t("rings",a)}}function hw(n,e){if(e.some(({joint:r})=>r.some(o=>o>=n.joints.length)))throw Error("Wrong joint");let t=e.map(({blend:r,index:o})=>({points:new Uint8Array(r.length),corners:new Uint8Array(o.length)})),i=new Set;for(let r of n.parts){let o=f=>{throw Error(f+": "+r.name)},a=r.kind!=="sleeve",c=r.joints.map(f=>n.joints.indexOf(f)),l=r.name==="NeckBoot";(c.includes(-1)||(l?a||r.joints.join()!==o0:r.joints.length!==(a?1:2)||r.joints.includes("Neck")||r.joints.includes("Head")))&&o("Wrong binding"),r.joints.some(f=>/^(Left|Right)/.test(f)&&!f.startsWith(r.side||"-"))&&o("Wrong side");let h=l||r.name==="Collar";r.groups.some((f,u)=>n.groups[f]!==(h?"neck":aw(r.joints[a?0:u])))&&o("Wrong group"),(r.kind==="ball"!=(r.pivot!==void 0)||a&&r.pivot&&t0(r.pivot)!==r.joints[0]||!a&&!l&&t0(r.joints[1])!==r.joints[0])&&o("Wrong neighbour"),r.kind==="plate"&&i.add(r.joints[0]);for(let[f,u,d,p,_]of r.ranges){let{joint:g,weight:m,index:y}=e[f];for(let R=u;R<u+d;R++){t[f].points[R]++&&o("Shared vertex");let N=0;for(let T=R*4;T<R*4+4;T++)N+=m[T],m[T]&&!c.includes(g[T])&&o("Wrong joint");(N!==255||a&&m[R*4]!==255)&&o("Wrong weights")}for(let R=p;R<p+_;R++)(t[f].corners[R]++||y[R]<u||y[R]>=u+d)&&o("Shared triangle");if(a)continue;let[S,b]=r.rings,w=(u+(S-1)*b)*4;(d!==S*b||g[u*4]!==c[0])&&o("Loose sleeve");for(let R=0;R<b*4;R+=4)(m[u*4+R]!==255||g[u*4+R]!==c[0])&&o("Loose sleeve");if(!l){for(let R=0;R<b*4;R+=4)(m[w+R]!==255||g[w+R]!==c[1])&&o("Loose sleeve");continue}let v,x=1;for(let R=0;R<S;R++){v=[0,0,0];for(let N=(u+R*b)*4;N<(u+(R+1)*b)*4;N+=4){let T=[0,0,0];for(let L=N;L<N+4;L++)m[L]&&(T[c.indexOf(g[L])]+=m[L]/255);(T[2]>.85||R===S-1&&T[0]>.85)&&o("Loose throat"),T.forEach((L,M)=>v[M]+=L/b)}(v[0]>x+.05||v[2]>.5)&&o("Loose throat"),x=v[0]}(v[1]<.2||v[0]<.05||v[2]<.02)&&o("Loose throat")}}if(t.some(r=>r.points.includes(0)||r.corners.includes(0)))throw Error("Unnamed geometry");let s=rw.find(r=>!i.has(r));if(s||!n.parts.some(r=>r.name==="NeckBoot"))throw Error("Missing part: "+(s||"NeckBoot"))}function uw(n,e){let t=r=>{let o=[1/0,1/0,1/0],a=o.map(c=>-c);for(let[c,l,h]of r)for(let f=l*3;f<(l+h)*3;f++){let u=e[c].position[f];o[f%3]=Math.min(o[f%3],u),a[f%3]=Math.max(a[f%3],u)}return[o,a.map((c,l)=>c-o[l])]},[i,s]=t(e.map(({blend:r},o)=>[o,0,r.length]));if(!nr(i[1],-.02,.02)||!nr(s[1],1.2,2)||!nr(s[0],.6,2)||!nr(s[2],.12,.6))throw Error("Wrong android size");for(let r of n.parts){let[,o]=t(r.ranges),[a,c,l]=o.sort((h,f)=>h-f);if(!(l<.8&&c>.002&&a>5e-4))throw Error("Flat part: "+r.name)}}function fw(n,e,t){let i=n.parts.find(d=>d.name==="NeckBoot"),[s,r]=i.ranges[0],[o,a]=i.rings,{position:c,joint:l,weight:h}=n.layers[s],f=o0.split(","),u=[];for(let d=r+(o-1)*a;d<r+o*a;d++){let p=1/0,_;for(let[w,v,x]of t)for(let R=0;R<w.count;R++){let N=(w.getX(R)-c[d*3])**2+(w.getY(R)-c[d*3+1])**2+(w.getZ(R)-c[d*3+2])**2;N<p&&(p=N,_=[v,x,R])}let g=[0,0,0],m=[0,0,0],[y,S,b]=_;for(let w=0;w<4;w++)h[d*4+w]&&(g[f.indexOf(e[l[d*4+w]])]+=h[d*4+w]/255),m[Math.max(0,f.indexOf(e[y.getComponent(b,w)]))]+=S.getComponent(b,w);u.push(g.reduce((w,v,x)=>w+Math.abs(v-m[x]),0)/2)}return{mean:u.reduce((d,p)=>d+p,0)/a,worst:Math.max(...u)}}var ir=(n=0,e=0,t=0)=>new G(n,e,t),Qf={UpperArm:["Arm","ForeArm"],ForeArm:["ForeArm","Hand"],Thigh:["UpLeg","Leg"],Shin:["Leg","Foot"]},a0=["Spine","Spine1","Spine2"],dw=.045;for(let n of r0)for(let e of[1,2,3])Qf[n+e]=["Hand"+n+e,"Hand"+n+(e+1)];var pw=n=>/\d$/.test(n);function mw(n,e){let t=n.model.children.filter(h=>h.isSkinnedMesh&&Kf.test(h.name)),i=t[0].skeleton.bones.map(h=>h.name),s={},r=new Map,o={Left:[],Right:[]},a=[];for(let h of ch)for(let[f,[u]]of Object.entries(Qf))s[h+f]=[h+u,[]];let c=new Map(Object.values(s)),l=h=>h.replace(/(Joint|Root|Twist|Tip)$/,"");for(let h of[...t,n.model.getObjectByName("mesh_head")]){let{position:f,skinIndex:u,skinWeight:d}=h.geometry.attributes;for(let p=0;p<f.count;p++){let _={};for(let v=0;v<4;v++){let x=l(i[u.getComponent(p,v)]);_[x]=(_[x]||0)+d.getComponent(p,v)}let g=[f,p],m=f.getY(p),y=Math.abs(f.getX(p));if(m>e.Neck.y-.09&&y<.1&&a.push(g),h.name==="mesh_head")continue;let[S,b]=Object.entries(_).sort((v,x)=>x[1]-v[1])[0];if(b>.6&&c.get(S)?.push(g),h.name.startsWith("mesh_sneakers")&&o[f.getX(p)>0?"Left":"Right"].push(g),["Hips",...a0].reduce((v,x)=>v+(_[x]||0),0)>.5&&y<e.LeftArm.x*1.05&&m<e.LeftArm.y+.02){let v=Math.round(m/dw);r.has(v)||r.set(v,[]),r.get(v).push(g)}}}return{segments:s,shoes:o,neck:a,bands:[...r].filter(([,h])=>h.length>11).sort(([h],[f])=>h-f).map(([,h])=>h)}}var Jf=n=>{let e=new Ue,t={};return n.bones.forEach((i,s)=>{t[i.name]=ir().setFromMatrixPosition(e.copy(n.boneInverses[s]).invert())}),t},lh=([n,e],t=ir())=>t.fromBufferAttribute(n,e),$f=(n,e)=>{let t=n.sort((s,r)=>r-s),i=Math.max(2,Math.ceil(t.length*e));return t.slice(0,i).reduce((s,r)=>s+r,0)/i};function n0(n,e){let t=ir(),i={at:e,ends:{},girth:{},shoes:{},trunk:[]};for(let s of ch){for(let[d,[p,_]]of Object.entries(Qf)){let g=s+d,m=n.segments[g][1],y=e[s+p],S=e[s+_]||y.clone().multiplyScalar(2).sub(e[s+p.slice(0,-1)+2]),b=S.clone().sub(y).normalize(),w=S.distanceTo(y),v=[0,0],x=[0,0],R=0;for(let T of m){let L=lh(T,t).sub(y).dot(b),M=t.addScaledVector(b,-L).length(),A=L>w/2?1:0;R=Math.max(R,L),v[A]+=M,x[A]++}let N=(v[0]+v[1])/m.length;i.girth[g]=[N,...v.map((T,L)=>pw(d)||x[L]<8?N:T/x[L])],i.ends[g]=[y,e[s+_]||y.clone().addScaledVector(b,R)]}let r=e[s+"Foot"],o=e[s+"ToeBase"],a=o.clone().sub(r).setY(0).normalize(),c=ir(a.z,0,-a.x),l=[],h=[];for(let d of n.shoes[s])lh(d,t),l.push(t.dot(a)),h.push(t.dot(c));i.shoes[s]={along:a,across:c,u:[Math.min(...l),Math.max(...l)],w:[Math.min(...h),Math.max(...h)],y:r.y};let f=[e[s+"HandIndex1"].clone().sub(e[s+"Hand"]),e[s+"HandPinky1"].clone().sub(e[s+"Hand"])],u=["Index1","Middle1","Ring1","Pinky1"].reduce((d,p)=>d+i.girth[s+p][0]/4,0);i[s+"Palm"]=new Ue().makeBasis(...f,f[0].clone().cross(f[1]).normalize().multiplyScalar(u)).setPosition(e[s+"Hand"])}for(let s of n.bands){let r=[],o=[],a=[],c=0;for(let l of s)lh(l,t),c+=t.y/s.length,r.push(Math.abs(t.x)),o.push(t.z),a.push(-t.z);i.trunk.push([c,$f(r,.12),$f(o,.12),-$f(a,.12)])}return i.neck=n.neck.map(s=>lh(s)),i}var oo=(n,e,t)=>{let i=1;for(;i<e.length-1&&n>e[i];)i++;let s=(n-e[i-1])/(e[i]-e[i-1]);return t[i-1]+(t[i]-t[i-1])*s};function gw(n,e){let t={},i=m=>[n.at[m],e.at[m]];for(let[m,[y,S]]of Object.entries(n.ends)){let[b,w]=e.ends[m],v=S.clone().sub(y),x=w.clone().sub(b),R=v.length(),N=x.length()/R,[T,L,M]=e.girth[m].map((C,E)=>C/n.girth[m][E]),A=new Ne().setFromUnitVectors(v.normalize(),x.normalize());t[m]=C=>{let E=C.sub(y).dot(v),P=se.lerp(L,M,se.clamp(E/R,0,1));return C.addScaledVector(v,E*(N/P-1)).multiplyScalar(P).applyQuaternion(A).add(b)},t[m].scale=T}for(let m of ch){let y=e[m+"Palm"].clone().multiply(n[m+"Palm"].clone().invert());t[m+"Hand"]=v=>v.applyMatrix4(y),t[m+"Hand"].scale=e.girth[m+"Middle1"][0]/n.girth[m+"Middle1"][0];let S=n.shoes[m],b=e.shoes[m],w=(v,[x,R],[N,T])=>N+(v-x)*(T-N)/(R-x);t[m+"Foot"]=v=>{let x=w(v.dot(S.along),S.u,b.u),R=w(v.dot(S.across),S.w,b.w),N=v.y*b.y/S.y;return v.copy(b.along).multiplyScalar(x).addScaledVector(b.across,R).setY(N)}}let s=["LeftUpLeg",...a0,"LeftArm","Neck"].map(i),[r,o]=[0,1].map(m=>s.map(y=>y[m].y)),a=n.trunk.map(m=>m[0]),c=(m,y)=>m.map(S=>S[y]),l=n.trunk.map((m,y)=>e.trunk[y][1]/m[1]),h=[2,3].map(m=>n.trunk.map((y,S)=>e.trunk[S][m]-y[m])),f=c(n.trunk,2),u=c(n.trunk,3),d=m=>se.clamp(m,a[0],a.at(-1)),p=n.at.LeftArm,_=e.at.LeftArm,g=m=>{let y=d(m.y),S=Math.abs(m.x),b=oo(y,a,f),w=oo(y,a,u),v=se.smoothstep(S,p.x*.55,p.x*.95)*se.smoothstep(m.y,p.y-.13,p.y-.03),x=se.lerp,R=(m.z-w)/(b-w);return m.set(x(m.x*oo(y,a,l),m.x+Math.sign(m.x)*(_.x-p.x),v),x(oo(m.y,r,o),m.y+_.y-p.y,v),x(m.z+x(oo(y,a,h[1]),oo(y,a,h[0]),R),m.z+_.z-p.z,v))};return t.chest=t.waist=t.pelvis=g,t.neck=(m,y)=>{for(let[S,b]of y)m.addScaledVector(e.neck[S],b).addScaledVector(n.neck[S],-b);return m},t}function xw(n,e,t=4){let i=[];n.forEach((r,o)=>{let a=r.distanceToSquared(e);(i.length<t||a<i.at(-1)[1])&&(i.push([o,a]),i.sort((c,l)=>c[1]-l[1]),i.length=Math.min(i.length,t))});let s=i.reduce((r,[,o])=>r+1/(o+1e-6),0);return i.map(([r,o])=>[r,1/(o+1e-6)/s])}var l0=(n,e,t)=>rh(n,e,t,"android",(i,s,r)=>yw(i,lw(s,r,i.model.getObjectByName("mesh_body").skeleton.bones.map(o=>o.name))));function yw(n,e){let{model:t}=n,i=t.getObjectByName("mesh_body"),{skeleton:s}=i;n.fit({});let r=fw(e,s.bones.map(w=>w.name),["mesh_head","mesh_body"].map(w=>{let{position:v,skinIndex:x,skinWeight:R}=t.getObjectByName(w).geometry.attributes;return[v,x,R]}));if(r.mean>.2||r.worst>.4)throw Error("Loose throat");let o=mw(n,Jf(s)),a=n0(o,Jf(s)),c=e.layers.map((w,v)=>{let x=new et;x.setAttribute("position",new Ee(w.position.slice(),3)),x.setAttribute("normal",new Ee(new Float32Array(w.position.length),3)),x.setAttribute("skinIndex",new Ee(w.joint,4)),x.setAttribute("skinWeight",new Ee(w.weight,4,!0)),x.setIndex(new Ee(w.index,1));let R=new Ot(x,new wt({name:"android-"+e.materials[v],side:_t,...i0[v]}));return R.name="mesh_android-"+e.materials[v],R.frustumCulled=!1,R.position.copy(i.position),R.quaternion.copy(i.quaternion),R.scale.copy(i.scale),t.add(R),R.bind(s,i.bindMatrix),n.addSurface(R),R}),{front:l,back:h,reach:f}=e.neck,u=a.at.Neck.z+.01,d=oh(n,(w,v,x)=>v-se.lerp(h,l,se.clamp((x-u)/.1+.5,0,1)),{reach:f}),p=new Map,_=n.fit,g=ir(),m=ir(),y=ir(),S;function b(){let w=n0(o,Jf(s)),v=gw(a,w);for(let x of e.parts){let[R,N]=x.groups.map(T=>v[e.groups[T]]);for(let[T,L,M]of x.ranges){let{position:A,blend:C}=e.layers[T],E=c[T].geometry.attributes.position;for(let P=L;P<L+M;P++){if(g.fromArray(A,P*3),x.pivot)g.sub(a.at[x.pivot]).multiplyScalar(R.scale??1).add(w.at[x.pivot]);else{let I=T*1e6+P;(R===v.neck||N===v.neck)&&!p.has(I)&&p.set(I,xw(a.neck,g));let D=C[P]/255;m.copy(g),D<1&&R(g,p.get(I)),D&&g.lerp(N(m,p.get(I)),D)}E.setXYZ(P,g.x,g.y,g.z)}}}for(let{geometry:x}of c)x.attributes.position.needsUpdate=!0,x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere()}n.fit=w=>{let v=JSON.stringify([w,n.portrait]);v!==S&&(S=v,_(w),b(),d.follow())},n.android={shell:e,meshes:c,neck:d}}var _w="hs-clay/1",c0=1/16e3,td=2e4,Mw={name:"white-clay",color:13290701,roughness:.86,metalness:0,side:_t},ed=(n,e,t)=>Number.isSafeInteger(n)&&n>=e&&n<=t,h0=(n,e)=>Array.isArray(n)&&n.length>0&&n.length<=e&&n.every(t=>typeof t=="string")&&new Set(n).size===n.length,u0=n=>/^(Left|Right)(?!Shoulder|UpLeg)/.exec(n)?.[1];function bw(n,{id:e,suffix:t},i,s){let r=n.subarray(0,16384).indexOf(10),o=y=>{throw Error("Wrong clay "+y)};if(r<2)throw Error("Broken clay body");let a=JSON.parse(new TextDecoder().decode(n.subarray(0,r)));(a?.format!==_w||a.id!==e||a.lod!==t||a.bones!==112||i.length!==112)&&o("body"),(a.unit!==c0||a.step!==td)&&o("scale"),(!h0(a.joints,112)||a.joints.some(y=>!i.includes(y)))&&o("rig"),(!h0(a.controls,64)||a.controls.join()!==s.join())&&o("sliders");let{points:c,corners:l,rim:h,neck:f}=a;(!ed(c,500,2e4)||!ed(l,3e3,12e4)||l%3||!ed(h,20,200))&&o("counts"),Math.abs(f?.at)<.1&&Array.isArray(f.line)&&f.line.length===5&&f.line[0]>1.2&&f.line[0]<1.7&&f.line.slice(1).every(y=>Math.abs(y)<.1)||o("neck");let u=c*3,d=u*2+l*2+c*8+u*2*2*s.length,p=n.slice(r+1);if(p.length<d)throw Error("Incomplete clay body");if(p.length>d)throw Error("Broken clay body");let _=0,g=(y,S)=>new y(p.buffer.slice(_,_+=S*y.BYTES_PER_ELEMENT)),m={...a,position:Float32Array.from(g(Int16Array,u),y=>y*c0),index:g(Uint16Array,l),joint:g(Uint8Array,c*4),weight:g(Uint8Array,c*4),deltas:g(Int16Array,u*2*s.length)};return vw(m),Sw(m),ww(m),m.joint=m.joint.map(y=>i.indexOf(a.joints[y])),m}function vw({position:n,index:e,points:t,rim:i}){let s=y=>{throw Error("Wrong clay surface: "+y)},r=new Map,o=Array.from({length:t},(y,S)=>S),a=y=>{for(;o[y]!==y;)y=o[y]=o[o[y]];return y},c=0;for(let y=0;y<e.length;y+=3){let S=[e[y],e[y+1],e[y+2]];(S.some(x=>x>=t)||new Set(S).size<3)&&s("triangle"),S.some(x=>x<i)!==y>=e.length-i*6&&s("collar");for(let x=0;x<3;x++){let R=S[x]*65536+S[(x+1)%3];r.has(R)&&s("direction"),r.set(R,!0),o[a(S[x])]=a(S[(x+1)%3])}let[b,w,v]=S.map(x=>x*3);c+=n[b]*(n[w+1]*n[v+2]-n[w+2]*n[v+1])+n[b+1]*(n[w+2]*n[v]-n[w]*n[v+2])+n[b+2]*(n[w]*n[v+1]-n[w+1]*n[v])}let l=new Map;for(let y of r.keys()){let S=Math.floor(y/65536),b=y%65536;r.has(b*65536+S)||((S>=i||b>=i||l.has(S))&&s("opening"),l.set(S,b))}let h=0,f=0;do f=l.get(f),h++;while(f&&h<=i);(h!==i||l.size!==i)&&s("neck");let u=a(0);for(let y=0;y<t;y++)a(y)!==u&&s("pieces");let d=[1/0,1/0,1/0],p=d.map(y=>-y);n.forEach((y,S)=>{d[S%3]=Math.min(d[S%3],y),p[S%3]=Math.max(p[S%3],y)});let[_,g,m]=p.map((y,S)=>y-d[S]);Math.abs(d[1])<.001&&g>1.2&&g<2&&_>.6&&_<2&&m>.12&&m<.6&&c>.15&&c<1.2||s("size")}function Sw({joint:n,weight:e,joints:t,points:i}){let s=a=>{throw Error("Wrong clay weights: "+a)},r=new Set;n.some(a=>a>=t.length)&&s("joint");for(let a=0;a<i;a++){let c=0,l=new Set,h=new Set;for(let f=a*4;f<a*4+4;f++){if(!e[f])continue;c+=e[f];let u=t[n[f]];if(e[f]>127&&r.add(u),e[f]<13)continue;u0(u)&&l.add(u0(u));let d=/Hand(Thumb|Index|Middle|Ring|Pinky)[23]/.exec(u);d&&h.add(d[1])}c!==255&&s("sum"),l.size>1&&s("sides"),h.size>1&&s("fingers")}let o=["Left","Right"].flatMap(a=>["Thumb","Index","Middle","Ring","Pinky"].flatMap(c=>[1,2,3].map(l=>a+"Hand"+c+l))).find(a=>!r.has(a));o&&s(o)}function ww({deltas:n,controls:e,points:t}){let i=t*6,s=.08*td;e.forEach((r,o)=>{let a=0;for(let c=o*i;c<(o+1)*i;c++)a=Math.max(a,Math.abs(n[c]));if(!a||a>s)throw Error("Wrong clay slider: "+r)})}var Tw=({at:n,line:e},t,i)=>e.reduce((s,r,o)=>s+r*Math.cos(o*Math.atan2(t,i-n)),0);function Aw({position:n,rim:e},t){let{position:i}=t.attributes,s=t.index.array,r=new G,o=new Qn,a=new G,c=[new G,new G,new G],l=new G;for(let h=0;h<e;h++)l.add(r.fromArray(n,h*3).divideScalar(e));for(let h=0;h<e;h++){r.fromArray(n,h*3),o.origin.set(l.x,r.y,l.z),o.direction.set(r.x-l.x+1e-5,0,r.z-l.z);let f=o.direction.length();o.direction.normalize();let u=0;for(let d=0;d<s.length;d+=3)c.forEach((p,_)=>p.fromBufferAttribute(i,s[d+_])),o.intersectTriangle(c[0],c[1],c[2],!1,a)&&(u=Math.max(u,a.distanceTo(o.origin)));if(!(u>f-.002&&u<f+.018))throw Error("Loose collar")}}var f0=(n,e,t)=>rh(n,e,t,"clay",(i,s,r)=>{let{model:o}=i,a=o.getObjectByName("mesh_body"),{skeleton:c}=a,l=bw(s,r,c.bones.map(v=>v.name),i.sliders),{position:h,deltas:f,rim:u}=l,d=h.length,p=new et,_=new Ee(h.slice(),3);p.setAttribute("position",_),p.setAttribute("normal",new Ee(new Float32Array(d),3)),p.setAttribute("skinIndex",new Ee(l.joint,4)),p.setAttribute("skinWeight",new Ee(l.weight,4,!0)),p.setIndex(new Ee(l.index,1));let g=new Ot(p,new wt(Mw));g.name="mesh_clay",g.frustumCulled=!1,g.position.copy(a.position),g.quaternion.copy(a.quaternion),g.scale.copy(a.scale),o.add(g),g.bind(c,a.bindMatrix),i.addSurface(g),i.fit({});let m=oh(i,(v,x,R)=>x-Tw(l.neck,v,R),{reach:.13,end:.012,sunk:.0045});m.follow(),Aw(l,m.geometry);let{normal:y}=p.attributes,S=new et;S.setAttribute("position",_),S.setAttribute("normal",y),S.setIndex(new Ee(l.index.subarray(0,-u*6),1)),g.shade=()=>{S.computeVertexNormals();for(let v=0;v<u;v++)y.setXYZ(v,0,1,0)};let b=i.fit,w;i.fit=v=>{let x=JSON.stringify([v,i.portrait]);if(x===w)return;w=x,b(v);let R=[],N=1+(v.height||0)*75e-5,T=_.array;l.controls.forEach((L,M)=>{let A=v[L];A&&R.push([(M*2+ +(A>0))*d,Math.abs(A)/100/td])});for(let L=0;L<d;L++){let M=h[L];for(let[A,C]of R)M+=f[A+L]*C;T[L]=M*N}_.needsUpdate=!0,m.follow(),g.shade(),p.computeBoundingBox(),p.computeBoundingSphere()},i.clay={shell:l,mesh:g,neck:m}});var nd=.24,d0=.007,p0=.022;function g0(n,e,t){let{model:i}=n,s=e.geometry,{position:r,normal:o}=s.attributes,a=i.getObjectByName("LeftUpLeg"),c=i.getObjectByName("RightUpLeg");if(!a||!c||!n.seatedPose)return null;let l=n.joints.get("LeftUpLeg")[1],h=n.joints.get("RightUpLeg")[1],f,u,d=0;return p=>{if(!p&&!d)return;let _=Math.min(l.angleTo(a.quaternion),h.angleTo(c.quaternion)),g=p?se.smoothstep(_,.82,1.36):0;if(g!==d){if(!u){f=[r.array.slice(),o.array.slice()];let m=n.seatedPose();try{r.array.set(Ew(i,e,t))}finally{m()}jt(s),u=[r.array.slice(),o.array.slice()]}d=g;for(let[m,y]of[r,o].entries()){let S=f[m],b=u[m];if(g===0||g===1)y.array.set(g?b:S);else for(let w=0;w<S.length;w++)y.array[w]=S[w]+g*(b[w]-S[w]);y.needsUpdate=!0}}}}var m0=new Ue;function id(n,e,t){let{skinIndex:i,skinWeight:s}=n.geometry.attributes,{bones:r,boneInverses:o}=n.skeleton,a=t.elements.fill(0);for(let c=0;c<4;c++){let l=s.getComponent(e,c),h=i.getComponent(e,c);if(l){m0.multiplyMatrices(r[h].matrixWorld,o[h]);for(let f=0;f<16;f++)a[f]+=l*m0.elements[f]}}return t.multiply(n.bindMatrix).premultiply(n.bindMatrixInverse)}function Ew(n,e,t){n.updateMatrixWorld(!0);let{position:i,normal:s}=e.geometry.attributes,r=i.array,o=r.slice(),a=e.geometry.index.array,c=1/0;for(let N=1;N<r.length;N+=3)c=Math.min(c,r[N]);let l=new Ue,h=new G,f=new G,u=[],d=1/0;for(let[N,T]of t){let{position:L,normal:M}=N.geometry.attributes;for(let A of new Set(N.geometry.index.array)){let C=L.getY(A);C>c+(T?nd:0)||C<c-.22||Math.abs(L.getX(A))>.3||(id(N,A,l),h.fromBufferAttribute(L,A).applyMatrix4(l),f.fromBufferAttribute(M,A).transformDirection(l),u.push(h.x,h.y,h.z,f.x,f.y,f.z),T&&(d=Math.min(d,h.y)))}}let p=new Map,_=[],g=[];for(let N=0;N<i.count;N++){let T=[0,1,2].map(L=>Math.round(r[3*N+L]*2e4)).join();p.has(T)||(p.set(T,p.size),g.push(N)),_[N]=p.get(T)}let m=g.map(()=>new Set);for(let N=0;N<a.length;N++){let T=_[a[N]],L=_[a[N%3===2?N-2:N+1]];T!==L&&(m[T].add(L),m[L].add(T))}let y=g.map(N=>1-se.smoothstep(r[3*N+1]-c,nd*.65,nd)),S=g.flatMap((N,T)=>y[T]?[T]:[]),b=new Float32Array(3*g.length),w=new Float32Array(3*g.length),v=[];for(let N of S)id(e,g[N],l),h.fromArray(r,3*g[N]).applyMatrix4(l).toArray(b,3*N);function x(N){let T=b[3*N]+w[3*N],L=b[3*N+1]+w[3*N+1],M=b[3*N+2]+w[3*N+2],A=1/0,C=0,E=0;f.set(0,0,0);for(let P of v[N])A=Math.min(A,(T-u[P])**2+(L-u[P+1])**2+(M-u[P+2])**2);for(let P of v[N]){let I=T-u[P],D=L-u[P+1],U=M-u[P+2],F=Math.exp((A-I*I-D*D-U*U)/(p0*p0));F<.002||(C+=F,E+=F*(I*u[P+3]+D*u[P+4]+U*u[P+5]),f.x+=F*u[P+3],f.y+=F*u[P+4],f.z+=F*u[P+5])}return f.normalize(),A>.01?1:E/C}function R(N){let T=x(N);if(T<d0)for(let M=0;M<3;M++)w[3*N+M]+=Math.min(d0-T,.02)*f.getComponent(M);let L=d+.002-b[3*N+1]-w[3*N+1];L>0&&(w[3*N+1]+=L)}for(let N=0;N<24;N++){if(N%6===0)for(let T of S){let L=b[3*T]+w[3*T],M=b[3*T+1]+w[3*T+1],A=b[3*T+2]+w[3*T+2],C=[],E=.0121;for(let I=0;I<u.length;I+=6)E=Math.min(E,(L-u[I])**2+(M-u[I+1])**2+(A-u[I+2])**2);let P=(Math.sqrt(E)+.03)**2;for(let I=0;I<u.length;I+=6)(L-u[I])**2+(M-u[I+1])**2+(A-u[I+2])**2<P&&C.push(I);v[T]=C}if(N<20){let T=w.slice();for(let L of S)for(let M=0;M<3;M++){let A=0;for(let C of m[L])A+=T[3*C+M];w[3*L+M]=y[L]*(.45*T[3*L+M]+.55*A/m[L].size)}}for(let T of S)R(T)}for(let N=0;N<i.count;N++){let T=_[N];y[T]&&(id(e,N,l).invert(),h.set(b[3*T]+w[3*T],b[3*T+1]+w[3*T+1],b[3*T+2]+w[3*T+2]).applyMatrix4(l).toArray(o,3*N))}return o}var hh=(n,e,t,i)=>Math.hypot(n[e]-t[i],n[e+1]-t[i+1],n[e+2]-t[i+2]);function x0({p:n,n:e,index:t}){let i=new Map,s=new Uint16Array(e),r=[];for(let h=0;h<e;h++){let f=[0,1,2].map(u=>Math.round(n[3*h+u]*1e5)).join();i.has(f)||(i.set(f,i.size),r.push(h)),s[h]=i.get(f)}let o=r.map(()=>new Set),a=new Map;for(let h=0;h<t.length;h++){let f=s[t[h]],u=s[t[h%3===2?h-2:h+1]];f!==u&&(o[f].add(u),o[u].add(f),a.delete(u+"/"+f)||a.set(f+"/"+u,[f,u]))}let c=new Map(a.values()),l=[];for(;c.size;){let h=[];for(let f=c.keys().next().value;c.has(f);){let u=c.get(f);c.delete(f),h.push(f),f=u}l.push(h)}return{point:s,first:r,near:o.map(h=>[...h]),loops:l}}function y0(n,e){let t=s=>s.reduce((r,o)=>r+n.p[3*e.first[o]+1],0)/s.length,i=[...e.loops].sort((s,r)=>t(s)-t(r));if(i.length!==4)throw Error("Invalid tank");return{hem:i[0],rims:i.slice(1)}}var Rw=.032,Cw=.024,Iw=5;function _0(n,e){let t=x0(n),{first:i,near:s,point:r}=t,{p:o}=n,a=[],c=new Int8Array(i.length).fill(-1),{hem:l,rims:h}=y0(n,t),f=new Set(l);for(let _ of[l,...h]){let g=_!==l&&_.some(S=>o[3*i[S]]>0)&&_.some(S=>o[3*i[S]]<0)?Rw:Cw,m=[0];for(let S=0;S<_.length;S++)m.push(m[S]+hh(o,3*i[_[S]],o,3*i[_[(S+1)%_.length]]));let y=m.pop();_.forEach((S,b)=>{c[S]=0;let w=[],v=0;_.forEach((x,R)=>{let N=Math.abs(m[b]-m[R]),T=Math.min(N,y-N);if(T>3*g)return;let L=m[(R+_.length-1)%_.length],M=R+1<_.length?m[R+1]:y,A=Math.exp(-T*T/(2*g*g))*(M-(R?L:L-y))/2;w.push([x,A]),v+=A});for(let x of w)x[1]/=v;a.push([S,w])})}let u=[];for(let _=1,g=a.map(m=>m[0]);_<Iw;_++){let m=[];for(let y of g)for(let S of s[y])c[S]<0&&(c[S]=_,m.push(S));u.push(...g=m)}let d=i.map(()=>[]);r.forEach((_,g)=>d[_].push(g));let p=new Float32Array(3*i.length);return(_,g,m)=>{p.fill(0);let y=(S,b,w=0)=>{let v=0,x=0,R=0;for(let A of d[S])v+=g[3*A],x+=g[3*A+1],R+=g[3*A+2];let N=Math.hypot(v,x,R)||1,T=3*S,L=(p[T]*v+p[T+1]*x+p[T+2]*R)/(N*N),M=L-Math.max(0,L)*w+b*m/N;p[T]-=M*v,p[T+1]-=M*x,p[T+2]-=M*R};for(let[S,b]of a){for(let w=0;w<3;w++){let v=-_[3*i[S]+w];for(let[x,R]of b)v+=R*_[3*i[x]+w];p[3*S+w]=v}y(S,0,1)}for(let S=0;S<14;S++)for(let b of u)for(let w=0;w<3;w++){let v=0;for(let x of s[b])v+=p[3*x+w];p[3*b+w]=v/s[b].length}for(let S of u)y(S,0,1);for(let[S]of a)y(S,f.has(S)?0:e,1);for(let S of[...a.map(b=>b[0]),...u])for(let b of d[S])for(let w=0;w<3;w++)_[3*b+w]+=p[3*S+w]}}var Pw=.034,Lw=.1;function M0(n,e,t){let i=x0(t),{hem:s,rims:r}=y0(t,i),{p:o,normal:a,n:c}=t,l=g=>g.map(m=>3*i.first[m]),h=r.flatMap(l),f=l(s),u=new Uint8Array(e.n),d=1/0,p=-1/0;for(let g=1;g<o.length;g+=3)d=Math.min(d,o[g]),p=Math.max(p,o[g]);for(let g=0;g<e.n;g++){let m=3*g,y=e.p;if(y[m+1]<d||y[m+1]>p)continue;let S=.03,b=-1;for(let w=0;w<3*c;w+=3){if(Math.abs(o[w+1]-y[m+1])>S)continue;let v=hh(y,m,o,w);v<S&&(S=v,b=w)}b<0||a[b]*e.normal[m]+a[b+1]*e.normal[m+1]+a[b+2]*e.normal[m+2]<.4||h.some(w=>hh(y,m,o,w)<Pw)||f.some(w=>hh(y,m,o,w)<Lw)||(u[g]=1)}let _=[];for(let g=0;g<n.length;g+=3)(!u[n[g]]||!u[n[g+1]]||!u[n[g+2]])&&_.push(n[g],n[g+1],n[g+2]);return Uint16Array.from(_)}function sd(n,e,t,i="body,base-top,shorts-denim,sneakers-white"){let s=n.subarray(0,4096).indexOf(10),r=()=>{throw Error("Invalid sport outfit")};s<=0&&r();let o=JSON.parse(new TextDecoder().decode(n.subarray(0,s)));(o.version!==1||o.key!==e||o.controls.join()!==t.join()||o.parts.map(p=>p[0]).join()!==i)&&r();let a=s+1;function c(p,_){let g=p.BYTES_PER_ELEMENT*_;(!Number.isSafeInteger(_)||_<=0||a+g>n.length)&&r();let m=new p(Uint8Array.from(n.subarray(a,a+g)).buffer);return a+=g,m}let l=o.covered===void 0?[]:c(Uint16Array,o.covered),h=0,f=o.parts.map(([p,_,g])=>{(!Number.isInteger(_)||_>15e3||g%3)&&r();let m=c(Uint16Array,g),y=c(Float32Array,_*3),S=c(Float32Array,_*3),b=c(Float32Array,_*2),w=c(Uint8Array,_*4),v=c(Uint16Array,_*4);(m.some(R=>R>=_)||w.some(R=>R>=112)||![y,b,S].every(R=>R.every(Number.isFinite)))&&r();for(let R=0;R<v.length;R+=4)v[R]+v[R+1]+v[R+2]+v[R+3]!==65535&&r();let x=h;return h+=y.length,{id:p,n:_,start:x,index:m,p:y,normal:S,uv:b,bone:w,weight:v}}),u=c(Int16Array,2*t.length*h);(a!==n.length||l.length%3||l.some(p=>p>=f[0].n))&&r();let{seam:d}=o;return(!d?.length||d.some(([p,_])=>!Number.isInteger(p)||p<0||p>=f[0].n||!Number.isInteger(_)||_<0))&&r(),{covered:l,parts:f,deltas:u,stride:h,seam:d}}function Nw(n,e){let t=n.attributes.position.array,i=n.index.array,s=new Float32Array(t.length),r=new Uint16Array(t.length/3);for(let o=0;o<3;o++){s.fill(0),r.fill(0);for(let a=0;a<i.length;a++){let c=i[a],l=i[a%3===2?a-2:a+1];r[c]++,r[l]++;for(let h=0;h<3;h++)s[c*3+h]+=t[l*3+h],s[l*3+h]+=t[c*3+h]}for(let a=0;a<t.length;a+=3){let c=Math.abs(t[a])/e,l=t[a+1]/e,h=t[a+2]/e;if(!r[a/3]||h<.08||c>.154||l<1.07||l>1.36)continue;let f=.69*se.smoothstep(h,.08,.135)*(1-se.smoothstep(Math.abs(l-1.219),.061,.092))*(1-se.smoothstep(c,.112,.154));for(let u=a;u<a+3;u++)t[u]+=f*(s[u]/r[a/3]-t[u])}}}async function b0(n,e,t){let i=e.id+e.suffix,s=n.sliders,{parts:r,covered:o,deltas:a,stride:c,seam:l}=sd(await An(i+".sport"),i,s),{model:h}=n,f=h.getObjectByName("mesh_body"),u=t.footwear==="bare",d=h.getObjectByName("mesh_sneakers-white"),p=ri(new wt({side:_t,roughness:.79})),_=ri(new wt({side:_t,roughness:.83})),g=h.getObjectByName("mesh_head"),m=g.geometry.attributes,y=[f.material,p,_,d.material];if(l.some(([,E])=>E>=m.position.count))throw Error("Wrong head");for(let E of[...h.children])/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|sneakers-)/.test(E.name)&&(E.removeFromParent(),(n.unworn??=new Set).add(E.geometry));let S=r.slice(0,u?3:4),b=[],w=M0(u?r[0].index:o,r[0],r[1]),v=_0(r[1],e.suffix?0:.0015);for(let[E,P]of S.entries()){let{index:I,p:D,normal:U,uv:F,bone:B,weight:O}=P,V=P.geo=new et;V.setIndex(new Ee(E?I:w,1)),V.setAttribute("position",new Ee(D.slice(),3)),V.setAttribute("normal",new Ee(U.slice(),3)),Zs(V,D,U),V.setAttribute("uv",new Ee(F,2)),V.setAttribute("skinIndex",new Ee(new Uint16Array(B),4)),V.setAttribute("skinWeight",new Ee(O,4,!0));let H=new Ot(V,y[E]);H.name="mesh_"+P.id,H.frustumCulled=!1,H.bind(f.skeleton,f.bindMatrix),h.add(H),n.addSurface(H),b.push(H)}let x=n.fit,R=n.applyStyle;n.applyStyle=E=>{R(E),p.color.set(E.shirt||e.color||2452344),_.color.set(E.bottom||2371659)};let N=r[0].geo.attributes,T=r[2].p.reduce((E,P,I)=>I%3===1?Math.min(E,P):E,1/0);for(let[E,P]of l)for(let I of["skinIndex","skinWeight"])for(let D=0;D<4;D++)N[I].setComponent(E,D,m[I].getComponent(P,D));let L=new Map,M=E=>[0,1,2].map(P=>Math.round(m.position.getComponent(E,P)*2e4)).join();for(let[E,P]of l)(L.get(M(P))??L.set(M(P),[]).get(M(P))).push([1,3*E]);for(let E=0;E<m.position.count;E++)L.get(M(E))?.push([0,3*E]);let A=[...L.values()],C;return n.fit=E=>{x(E);let P=JSON.stringify([E,n.portrait]);if(P===C)return;C=P,E=ms(E);let I=[];s.forEach((O,V)=>{let H=E[O];H&&I.push([(2*V+ +(H>0))*c,Math.abs(H)/2e6])});let D=1+(E.height||0)*75e-5;for(let{geo:O,p:V,start:H,normal:W}of S){let q=O.attributes.position;if(gs(q.array,V,a,H,I,D),q===N.position)for(let[Z,Y]of l)q.copyAt(Z,m.position,Y);if(q===N.position)for(let Z=0;Z<V.length;Z+=3){let Y=V[Z],te=V[Z+1],le=V[Z+2],ie=Math.sign(Y);if(Math.abs(Y)>.215)continue;let ce=(1-se.smoothstep(Math.abs(Y),.107,.137))*(1-se.smoothstep(Math.abs(te-1.211),.049,.092))*se.smoothstep(le,.046,.103);q.array[Z+2]-=.016*ce*D;let me=te-T,xe=se.smoothstep(me,-.005,.069)*(1-se.smoothstep(me,.13,.18));q.array[Z]-=.14*(Y-ie*.1)*xe*D,q.array[Z+2]-=.13*(le-.018)*xe*D;let Te=se.smoothstep(me,.115,.157)*(1-se.smoothstep(me,.266,.35));q.array[Z]-=.158*Y*Te*D,q.array[Z+2]-=.173*(le-.012)*Te*D}if(O===r[1].geo)for(let Z=0;Z<V.length;Z+=3){let Y=se.smoothstep(V[Z+1]-T,.21,.28),te=se.smoothstep(Math.abs(V[Z]),.075,.134)*(1-se.smoothstep(Math.abs(V[Z+1]-1.2),.065,.12)),le=e.suffix?se.smoothstep(-V[Z+2],.03,.06)*se.smoothstep(Math.abs(V[Z]),.06,.1)*se.smoothstep(V[Z+1],1.18,1.24):0,ie=((e.suffix?.005:.0022)*Y-.01*(1-Y)+te*.007+le*.004)*D;for(let ce=Z;ce<Z+3;ce++)q.array[ce]+=W[ce]*ie}O===r[1].geo&&uf(q.array,D,E.support,!0),q.needsUpdate=!0,jt(O),nn(O),q===N.position&&Ai(A,m.normal.array,N.normal.array)}Nw(r[1].geo,D),v(r[1].geo.attributes.position.array,r[1].geo.attributes.normal.array,D),Ks(r[1].geo,r[2].geo,D),n.refreshSeat();let[U,F,B]=b;n.seatFit=g0(n,F,[[U,!1],[B,!0]])},n.wholeSkin=u?r[0].index:o,n.applyStyle(t),n.fit({}),n}function Aa(n,e){let t=n.attributes,i=t.position.count,s=[],r=e.map(g=>Array.from(g)),o=Array.from(n.index.array);for(let g of r){let m=[],y=new Map,S=(b,w)=>{b>w&&([b,w]=[w,b]);let v=b+"/"+w;if(!y.has(v)){let x=g[b]/(g[b]-g[w]);y.set(v,i+s.length),s.push([b,w,x]);for(let R of r)R.push(R[b]+(R[w]-R[b])*x);g[g.length-1]=0}return y.get(v)};for(let b=0;b<o.length;b+=3){let w=o.slice(b,b+3),v=[];for(let x=0;x<3;x++){let R=w[x],N=w[(x+1)%3],T=g[R]>=0,L=g[N]>=0;T&&v.push(R),T!==L&&g[R]!==0&&g[N]!==0&&v.push(S(R,N))}for(let x=2;x<v.length;x++)m.push(v[0],v[x-1],v[x])}o=m}let a=new Map,c=[];for(let g of o)a.has(g)||(a.set(g,c.length),c.push(g));let l=new et,h=c.length;l.setIndex(new Ee(Uint16Array.from(o,g=>a.get(g)),1));let f=(g,m)=>{let y=t[g],S=new Float32Array((i+s.length)*m);return()=>{for(let b=0;b<i;b++)for(let w=0;w<m;w++)S[m*b+w]=y.getComponent(b,w);return s.forEach(([b,w,v],x)=>{for(let R=0;R<m;R++)S[m*(i+x)+R]=S[m*b+R]+(S[m*w+R]-S[m*b+R])*v}),S}},u={position:f("position",3),normal:f("normal",3)},d=(g,m,y)=>{let S=l.attributes[g]?.array||new Float32Array(h*y);c.forEach((b,w)=>{for(let v=0;v<y;v++)S[y*w+v]=m[y*b+v]}),l.attributes[g]?l.attributes[g].needsUpdate=!0:l.setAttribute(g,new Ee(S,y))};d("uv",f("uv",2)(),2);let p=Array.from({length:i},(g,m)=>[0,1,2,3].map(y=>[t.skinIndex.getComponent(m,y),t.skinWeight.getComponent(m,y)]));for(let[g,m,y]of s){let S=new Map;for(let[v,x]of[[g,1-y],[m,y]])for(let[R,N]of p[v])N*x&&S.set(R,(S.get(R)||0)+N*x);let b=[...S].sort((v,x)=>x[1]-v[1]).slice(0,4),w=b.reduce((v,x)=>v+x[1],0);p.push([0,1,2,3].map(v=>b[v]?[b[v][0],b[v][1]/w]:[0,0]))}l.setAttribute("skinIndex",new Ee(Uint16Array.from(c.flatMap(g=>p[g].map(m=>m[0]))),4)),l.setAttribute("skinWeight",new Ee(Float32Array.from(c.flatMap(g=>p[g].map(m=>m[1]))),4));let _=()=>{d("position",u.position(),3),d("normal",u.normal(),3),nn(l)};return _(),{geo:l,follow:_}}var Uw={plain:"Plain",stripes:"Stripes",pinstripes:"Pinstripes",checks:"Checks",plaid:"Plaid",dots:"Dots",stars:"Stars",hearts:"Hearts",flowers:"Flowers"},Dw={top:"Top",bottom:"Bottom",both:"Both"},Fw={trousers:"Trousers",skirt:"Skirt"},Ow={sleeve:"Sleeves",top:"Top length",loose:"Loose fit",legs:"Trouser or skirt length"},Bw={White:"#f4f1ea",Black:"#24252b",Gray:"#8b919b",Navy:"#25304f",Blue:"#3d6fb6",Sky:"#9cc7e6",Teal:"#1d7f78",Green:"#4f8a4b",Yellow:"#efc04a",Orange:"#e07b2e",Red:"#b83238",Pink:"#e89ab2",Purple:"#6a4a9c",Brown:"#6b4a35",Sand:"#d8c3a0"},{White:Ci,Black:rd,Gray:od,Navy:uh,Blue:kw,Sky:zw,Teal:v0,Green:dR,Yellow:S0,Red:w0,Pink:Vw,Brown:Hw,Sand:T0}=Bw,Ms=(n,e,t,i,s,r,o,a,c,l,h,f)=>({label:n,design:{sleeve:e,top:t,loose:i,bottom:s,legs:r,pattern:o,on:a,main:c,second:l,low:h,shoes:f}}),pR={summer:Ms("Summer dress",0,15,35,"skirt",30,"flowers","both",S0,Ci,S0,Ci),sailor:Ms("Sailor",55,15,25,"trousers",100,"stripes","top",Ci,uh,uh,Ci),school:Ms("School",100,15,15,"skirt",15,"plaid","bottom",Ci,w0,uh,rd),street:Ms("Street",10,30,85,"trousers",100,"plain","top",rd,od,od,Ci),cozy:Ms("Cozy",100,45,70,"trousers",100,"hearts","top",Vw,Ci,od,T0),picnic:Ms("Picnic",35,15,30,"trousers",30,"checks","top",Ci,w0,kw,Hw),garden:Ms("Garden",25,15,40,"skirt",85,"dots","both",v0,Ci,v0,T0),office:Ms("Office",100,15,10,"trousers",100,"pinstripes","top",zw,Ci,uh,rd)},Gw={bottom:Fw,pattern:Uw,on:Dw},Ww=["main","second","low","shoes"];function A0(n){let e=()=>{throw Error("Invalid outfit")};(!n||typeof n!="object"||Array.isArray(n))&&e();let t={};for(let i of Object.keys(Ow)){let s=n[i];(!Number.isFinite(s)||s<0||s>100)&&e(),t[i]=Math.round(s)}for(let[i,s]of Object.entries(Gw))(typeof n[i]!="string"||!Object.hasOwn(s,n[i]))&&e(),t[i]=n[i];for(let i of Ww)(typeof n[i]!="string"||!/^#[a-f0-9]{6}$/i.test(n[i]))&&e(),t[i]=n[i].toLowerCase();return Object.keys(n).some(i=>!Object.hasOwn(t,i))&&e(),t}var ao=(n,e=.04)=>Math.min(1,Math.max(0,.5-n/e/2)),dh=n=>n-Math.floor(n),bs=(n,e)=>ao(Math.abs(dh(n)-.5)-e);function fh(n,e,t){let i=Math.floor(e),s=dh(n+(i&1)/2)-.5,r=dh(e)-.5;return t(s,r)}var E0={plain:()=>0,stripes:(n,e)=>bs(e,.25),pinstripes:n=>bs(n*2,.09),checks:(n,e)=>{let t=bs(n,.25),i=bs(e,.25);return t*(1-i)+i*(1-t)},plaid:(n,e)=>Math.min(1,.5*bs(n,.27)+.5*bs(e,.27)+.35*bs(n+.5,.03)+.35*bs(e+.5,.03)),dots:(n,e)=>fh(n,e,(t,i)=>ao(Math.hypot(t,i)-.2)),stars:(n,e)=>fh(n,e,(t,i)=>{let s=Math.atan2(t,-i),r=Math.PI/5,o=Math.abs(dh(s/(2*r)+.5)-.5)*2*r,a=Math.hypot(t,i),c=.36,l=.15*Math.cos(r),h=.15*Math.sin(r),f=a*Math.cos(o),u=a*Math.sin(o),d=Math.hypot(c-l,h);return ao((u*(c-l)-(c-f)*h)/d)}),hearts:(n,e)=>fh(n,e,(t,i)=>{let s=Math.abs(t)/.27,r=(-i+.03)/.27;return ao((Math.hypot(s,1.15*r-.62*Math.sqrt(s))-.95)*.2)}),flowers:(n,e)=>fh(n,e,(t,i)=>{let s=Math.hypot(t,i),r=Math.atan2(t,i);return ao(s-.25-.09*Math.cos(5*r))*(1-.85*ao(s-.08))})};function R0(n){let e=n.bottom==="skirt",t=n.legs/100,i=l=>n.on===l||n.on==="both"?n.pattern:"plain",s={pattern:i("top"),main:n.main,second:n.second},r={pattern:i("bottom"),main:n.low,second:n.second},o=[],a=(l,h,f,u,d)=>{let p;o.push({name:l,size:[1024,512],make:_=>{let g=d?_.hem+.3*_.s:_.waist,m=f(_);return p={long:g-m,from:_.waist-g,wide:d?_.widths()(g):0},{..._.skirt(g,m,u,12,d),close:d,wide:1.7}},cloth:()=>({...h,...p})})},c=(l,h)=>{let f=l.hips.y;return f-h*(f-l.joint("LeftFoot").y)};return e?(a("skirt",r,l=>c(l,.43+.5*t),.1+.35*n.loose/100),o.push({name:"waistband",color:n.low,make:l=>l.belt(l.waist,.17*l.s,.03*l.s)})):n.top>15&&a("tunic",s,l=>l.hem+(c(l,.5)-l.hem)*((n.top-15)/85),.03+.2*n.loose/100,!0),{shoes:n.shoes,top:s,legs:r,extras:o,loose:n.loose/100,cut:{sleeve:n.sleeve>=100?9:.36+.6*n.sleeve/100,hem:e?null:Math.min(1,n.top/15),legs:e?.35:t>=1?9:.35+.6*t}}}var vs=(n,e,t,i,s,r)=>{n.fillStyle=e,n.fillRect(t,i,s,r)},Tt=(n,e,t,...i)=>{n.strokeStyle=e,n.lineWidth=t,n.beginPath(),i.forEach(([s,r],o)=>o?n.lineTo(s,r):n.moveTo(s,r)),n.stroke()},Ii=(n,e,...t)=>{n.fillStyle=e,n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fill()},lo=(n,e,t,i,s)=>{n.fillStyle=e,n.beginPath(),n.arc(t,i,s,0,7),n.fill()},Xw=(n,e,t,i,s)=>Ii(n,e,...Array.from({length:10},(r,o)=>{let a=o*Math.PI/5,c=o%2?s*.42:s;return[t+c*Math.sin(a),i-c*Math.cos(a)]})),ad=(n,e,t,i,s)=>{for(let r=0;r<5;r++){let o=r*Math.PI*.4;lo(n,e,t+s*.62*Math.sin(o),i-s*.62*Math.cos(o),s*.46)}lo(n,"#f3cf62",t,i,s*.3)},Ea=(n,e,t,i,s,r,o=.055)=>{for(let a=0;a<r;a++)lo(n,e,t,i+(s-i)*a/(r-1),o)},Bt="#d9a531",ph="#4a2f20",Ji="#f3f1ea",Ss={color:"#f6f4ee",kind:"fur"},Ra="#a81420",mh=(n,e,t,i,s)=>{let r=n.createLinearGradient(e-i,0,e+i,0);r.addColorStop(0,"rgba(226,64,74,0)"),r.addColorStop(.5,"rgba(226,64,74,.42)"),r.addColorStop(1,"rgba(226,64,74,0)"),n.fillStyle=r,n.fillRect(e-i,t,2*i,s)},ld=(n,e,t)=>{n.fillStyle=Ra,n.fillRect(0,0,e,t);for(let i=0;i<10;i++){let s=(i+.25)*e/10;mh(n,s,0,e*.03,t),n.fillStyle="rgba(70,4,14,.32)",n.fillRect(s+e*.042,0,e*.014,t)}},fd=n=>{let e=n.joint("LeftUpLeg").y;return e-.64*(e-n.joint("LeftLeg").y)},Ca={hero:{label:"Superhero",legs:[[-1,"#17766f"],[.6,"#f0a63a"]],shoes:"#f0a63a",top:{base:"#17766f",sleeve:[[-1,"#17766f"],[.72,"#f0a63a"]],front(n,e){Ii(n,"#5b3a9c",[-1.6,0],[1.6,0],[1.6,.42],[0,1.3],[-1.6,.42]),Xw(n,"#ffe9a8",0,.72,.36),Tt(n,"#f0a63a",.07,[-1.6,.42],[0,1.3],[1.6,.42])},back(n){}},extras:[{name:"cape",color:"#6a3fb5",make:n=>n.cape(4.1*n.s)},{name:"belt",color:"#f0a63a",make:n=>n.belt(n.waist,.2*n.s)},{name:"cuff-left",color:"#5b3a9c",make:n=>n.band("Left",.55*n.s,.09*n.s)},{name:"cuff-right",color:"#5b3a9c",make:n=>n.band("Right",.55*n.s,.09*n.s)}]},santa:{label:"Santa",legs:[[-1,"#b3202a"],[.74,"#221d1d"]],shoes:"#221d1d",top:{base:"#b3202a",sleeve:[[-1,"#b3202a"]],front(n,e){vs(n,Ji,-.13,0,.26,e),Ea(n,"#2b2323",0,.75,1.5,3)},back(){}},extras:[{name:"coat",color:"#b3202a",make:n=>n.skirt(n.waist,n.hem-.55*n.s,.12)},{name:"hem",...Ss,make:n=>n.hemFur(n.hem-.55*n.s,.12,n.waist)},{name:"belt",color:"#221d1d",kind:"leather",make:n=>n.belt()},{name:"buckle",color:Bt,kind:"metal",make:n=>n.buckle()},{name:"collar",...Ss,make:n=>n.collar(.13*n.s)},{name:"cuff-left",...Ss,make:n=>n.cuff("Left")},{name:"cuff-right",...Ss,make:n=>n.cuff("Right")},{name:"hat",color:"#b3202a",make:n=>n.droop(n.dome(n.brow+.05*n.s,2.1*n.s,{point:.8}),n.scalp-.1*n.s,.85*n.s)},{name:"hat-fur",...Ss,make:n=>n.headFur(n.brow+.05*n.s,.15*n.s)},{name:"pompom",...Ss,make:n=>{let e=n.brow+2.15*n.s;return n.ball(.85*n.s,e-.527*n.s,n.skull.o.z-.21*n.s,.2*n.s,.14)}}],dress:{edge:.42,under:"#7d141e",shoes:"#221d1d",top:{base:Ra,sleeve:[[-1,Ra]],front(n,e){for(let t of[-.62,.62])mh(n,t*.75,0,.34,e),Tt(n,"#7a0d18",.022,[t,0],[t*.8,e]);mh(n,0,0,.2,e)},back(n,e){for(let t of[-.5,.5])mh(n,t,0,.3,e);Tt(n,"#7a0d18",.022,[0,0],[0,e])}},extras:[{name:"skirt",make:n=>n.party(fd(n),.36),draw:ld},{name:"hem",...Ss,make:n=>n.partyFur(fd(n),.36,.18*n.s)},{name:"rim",...Ss,make:n=>n.rim(.13*n.s)},{name:"belt",color:"#1d1a1b",kind:"leather",make:n=>n.belt(n.waist,.27*n.s)},{name:"buckle",color:"#d5d7da",kind:"metal",make:n=>n.buckle(n.waist,.15*n.s,.16*n.s)},{name:"cuff-left",draw:ld,make:n=>n.wrist("Left")},{name:"cuff-right",draw:ld,make:n=>n.wrist("Right")},{name:"band",color:Ra,make:n=>n.crown()},{name:"bow",color:Ra,make:n=>n.bow()}]}},pirate:{label:"Pirate",legs:[[-1,"#ded3b8"],[.52,"#33241c"]],shoes:"#33241c",top:{base:"#8f2430",sleeve:[[-1,"#8f2430"],[.76,Bt],[.79,"#25304f"]],front(n,e){Ii(n,Ji,[-.36,0],[.36,0],[.24,e],[-.24,e]),Tt(n,Bt,.07,[-.42,0],[-.28,e]),Tt(n,Bt,.07,[.42,0],[.28,e]),Ea(n,Bt,-.52,.75,2.3,5),Ea(n,Bt,.52,.75,2.3,5),Tt(n,"#c9c2b2",.03,[0,.4],[0,e]),Tt(n,ph,.17,[-.9,.25],[.85,2.5])},back(n,e){Tt(n,ph,.17,[.9,.25],[-.85,2.5]),Tt(n,Bt,.05,[0,1.2],[0,e])}},extras:[{name:"coat",make:n=>n.skirt(n.waist,n.hem-1.1*n.s,.2,11),draw(n,e,t){n.fillStyle="#8f2430",n.fillRect(0,0,e,t),n.fillStyle=Bt,n.fillRect(0,t*.93,e,t*.035);for(let i of[0,e-e*.045])n.fillStyle=Ji,n.fillRect(i,0,e*.045,t);for(let i of[e*.045,e*.947])n.fillStyle=Bt,n.fillRect(i,0,e*.008,t)}},{name:"belt",color:ph,kind:"leather",make:n=>n.belt()},{name:"buckle",color:Bt,kind:"metal",make:n=>n.buckle()},{name:"hat",color:"#2a2226",make:n=>n.dome(n.brow+.05*n.s,1.05*n.s)},{name:"brim",color:"#2a2226",make:n=>n.brim(n.brow+.06*n.s,.52*n.s,(e,t)=>n.s*t**1.2*(.42-.4*Math.cos(3*e)))},{name:"hat-band",color:Bt,kind:"metal",make:n=>n.headband(n.brow+.13*n.s,.1*n.s,.035*n.s,.045*n.s)}]},chef:{label:"Chef",legs:[[-1,"#3b3d46"]],shoes:"#26262a",top:{base:Ji,sleeve:[[-1,Ji],[.8,"#c23b3b"],[.83,Ji]],front(n,e){Tt(n,"#c9c6bd",.035,[.42,.3],[.42,e]),Ea(n,"#2f2f36",-.36,.7,2,5,.065),Ea(n,"#2f2f36",.36,.7,2,5,.065),Ii(n,"#c23b3b",[-.33,.2],[.33,.2],[.12,.55],[-.12,.55]),Ii(n,"#a52f30",[-.1,.45],[.1,.45],[.17,.82],[-.17,.82])},back(){}},extras:[{name:"apron",make:n=>n.skirt(n.waist,n.hem-1.2*n.s,.07,10),draw(n,e,t){for(let i=0;i<24;i++)for(let s=0;s<8;s++)n.fillStyle=(i+s)%2?"#f5f2ec":"#c8413f",n.fillRect(i*e/24,s*t/8,e/24+1,t/8+1)}},{name:"belt",color:Ji,make:n=>n.belt(n.waist,.16*n.s,.03*n.s)},{name:"hat-band",color:Ji,make:n=>n.headband(n.brow+.25*n.s,.42*n.s,.03*n.s,.04*n.s)},{name:"hat",color:"#fbfaf5",make:n=>n.puff(n.brow+.44*n.s,1.05*n.s)}]},knight:{label:"Knight",legs:[[-1,"#8d949e"],[.45,"#c5ccd6"],[.53,"#8d949e"]],shoes:"#8d949e",top:{base:"#8d949e",sleeve:[[-1,"#c5ccd6"],[.22,"#8d949e"],[.47,"#c5ccd6"],[.56,"#8d949e"],[.78,"#c5ccd6"]],front(n,e){Ii(n,"#e9ebee",[-.8,.2],[.8,.2],[.86,e],[-.86,e]),vs(n,"#b72b33",-.13,.75,.26,1.25),vs(n,"#b72b33",-.48,1.05,.96,.26),Tt(n,Bt,.06,[-.8,.2],[-.86,e]),Tt(n,Bt,.06,[.8,.2],[.86,e])},back(n,e){Ii(n,"#e9ebee",[-.8,.1],[.8,.1],[.86,e],[-.86,e])}},extras:[{name:"tabard",make:n=>n.skirt(n.waist,n.hem-.85*n.s,.1),draw(n,e,t){n.fillStyle="#e9ebee",n.fillRect(0,0,e,t),n.fillStyle=Bt,n.fillRect(0,t*.92,e,t*.04)}},{name:"belt",color:ph,kind:"leather",make:n=>n.belt()},{name:"buckle",color:Bt,kind:"metal",make:n=>n.buckle()},{name:"helmet",color:"#c3cad4",kind:"metal",make:n=>n.dome(n.brow,.8*n.s)},{name:"helmet-band",color:Bt,kind:"metal",make:n=>n.headband(n.brow+.05*n.s,.14*n.s,.03*n.s,.045*n.s)},{name:"plume",color:"#b72b33",kind:"fur",make:n=>n.plume(n.brow,.8*n.s)}]},space:{label:"Astronaut",legs:[[-1,"#eef0f2"],[.5,"#e8792c"],[.55,"#eef0f2"]],shoes:"#d5d9de",top:{base:"#eef0f2",sleeve:[[-1,"#eef0f2"],[.3,"#2f78c4"],[.36,"#eef0f2"],[.8,"#e8792c"]],front(n,e){vs(n,"#c9ced5",-.45,1.05,.9,.62),vs(n,"#28344a",-.4,1.1,.8,.52),lo(n,"#e84e3c",-.23,1.24,.07),lo(n,"#f2c23a",0,1.24,.07),lo(n,"#4fc06a",.23,1.24,.07),vs(n,"#7fd3ef",-.28,1.4,.56,.12),Tt(n,"#e8792c",.09,[-.75,.2],[-.62,e]),Tt(n,"#e8792c",.09,[.75,.2],[.62,e])},back(n,e){Tt(n,"#e8792c",.09,[-.75,.2],[-.62,e]),Tt(n,"#e8792c",.09,[.75,.2],[.62,e])}},extras:[{name:"ring",color:"#c3cad4",kind:"metal",make:n=>n.collar(.1*n.s)},{name:"belt",color:"#c9ced5",make:n=>n.belt(n.waist,.2*n.s)},{name:"pack",color:"#dfe3e8",make:n=>n.pack()},{name:"cuff-left",color:"#c3cad4",kind:"metal",make:n=>n.band("Left")},{name:"cuff-right",color:"#c3cad4",kind:"metal",make:n=>n.band("Right")}]},wolf:{label:"Wolf",legs:[[-1,"#6f7b92"],[.8,"#dfe3ea"]],shoes:"#59647a",top:{base:"#6f7b92",sleeve:[[-1,"#6f7b92"],[.82,"#dfe3ea"]],front(n,e){n.fillStyle="#dfe3ea",n.beginPath(),n.ellipse(0,e*.62,.55,e*.42,0,0,7),n.fill()},back(){}},extras:[{name:"collar",color:"#dfe3ea",kind:"fur",make:n=>n.collar(.19*n.s)},{name:"cuff-left",color:"#dfe3ea",kind:"fur",make:n=>n.cuff("Left",.11*n.s)},{name:"cuff-right",color:"#dfe3ea",kind:"fur",make:n=>n.cuff("Right",.11*n.s)},{name:"ears",color:"#6f7b92",kind:"fur",make:n=>n.ears()},{name:"tail",color:"#6f7b92",kind:"fur",make:n=>n.tail()}]},angel:{label:"Angel",legs:[[-1,"#f4f2ec"]],shoes:"#e8dcb4",top:{base:"#f7f5ef",sleeve:[[-1,"#f7f5ef"],[.84,Bt]],front(n,e){Tt(n,"#8fc3e8",.24,[-.85,.25],[.7,2.6]),Tt(n,Bt,.05,[-.98,.33],[.57,2.68])},back(n,e){Tt(n,"#8fc3e8",.24,[.85,.25],[-.7,2.6])}},extras:[{name:"robe",make:n=>n.skirt(n.waist,n.hem-1.5*n.s,.2,12),draw(n,e,t){n.fillStyle="#f7f5ef",n.fillRect(0,0,e,t),n.fillStyle=Bt,n.fillRect(0,t*.93,e,t*.03)}},{name:"belt",color:Bt,kind:"metal",make:n=>n.belt(n.waist,.12*n.s,.035*n.s)},{name:"wings",make:n=>n.wings(),draw(n,e,t){let i=n.createLinearGradient(0,t,0,0);i.addColorStop(0,"#ffffff"),i.addColorStop(1,"#bcd0ea"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#a9bdd8",n.lineWidth=5,n.beginPath(),n.moveTo(e/2,0),n.lineTo(e/2,t),n.stroke()}},{name:"halo",color:"#ffd75e",kind:"glow",make:n=>n.halo()}]},kimono:{label:"Kimono",legs:[[-1,"#f1e6e4"]],shoes:"#7c2b45",top:{base:"#c63a6b",sleeve:[[-1,"#c63a6b"]],front(n,e){for(let[t,i]of[[-.75,.8],[.72,1.25],[-.6,1.7]])ad(n,"#fbd9e4",t,i,.17);Ii(n,Ji,[-.42,0],[.42,0],[0,1.05]),Tt(n,"#f6e3b6",.15,[.42,0],[-.35,1.75]),Tt(n,"#f6e3b6",.15,[-.42,0],[.02,1.05])},back(n,e){for(let[t,i]of[[-.5,.7],[.55,1],[0,1.5]])ad(n,"#fbd9e4",t,i,.2)}},extras:[{name:"robe",make:n=>n.skirt(n.waist,n.floor+.6*n.s,.025,14),draw(n,e,t){n.fillStyle="#c63a6b",n.fillRect(0,0,e,t);for(let i=0;i<16;i++)ad(n,"#fbd9e4",i*.381966%1*e,t*(.25+.62*(i/16)),t*.055);n.fillStyle="#f6e3b6",n.fillRect(0,t*.96,e,t*.04),n.fillRect(e*.035,0,e*.012,t)}},{name:"obi",color:Bt,make:n=>n.belt(n.waist+.12*n.s,.62*n.s,.06*n.s)},{name:"cord",color:"#8a2546",make:n=>n.belt(n.waist+.12*n.s,.08*n.s,.1*n.s)},{name:"sleeve-left",color:"#c63a6b",make:n=>n.bell("Left")},{name:"sleeve-right",color:"#c63a6b",make:n=>n.bell("Right")}]},hoodie:{label:"Hoodie",legs:[[-1,"#3a4252"]],shoes:"#eceff2",top:{base:"#e07b2e",sleeve:[[-1,"#e07b2e"],[.86,"#bd6222"]],front(n,e){Ii(n,"#cb6c26",[-.5,e-1.35],[.5,e-1.35],[.74,e-.72],[.74,e-.35],[-.74,e-.35],[-.74,e-.72]),Tt(n,"#b45d20",.03,[-.5,e-1.35],[-.74,e-.72]),Tt(n,"#b45d20",.03,[.5,e-1.35],[.74,e-.72]),Tt(n,"#fbf4ea",.05,[-.17,.42],[-.2,1.15]),Tt(n,"#fbf4ea",.05,[.17,.42],[.2,1.05]),vs(n,"#bd6222",-1.5,e-.2,3,.3)},back(n,e){vs(n,"#bd6222",-1.5,e-.2,3,.3)}},extras:[{name:"hood",color:"#e07b2e",make:n=>n.collar(.2*n.s)}]}},qw="#1b191d",cd="#f4f3f1",dd=(n,e,t,i,s)=>{let r=n.createLinearGradient(e-i,0,e+i,0);r.addColorStop(0,"rgba(120,114,130,0)"),r.addColorStop(.5,"rgba(120,114,130,.34)"),r.addColorStop(1,"rgba(120,114,130,0)"),n.fillStyle=r,n.fillRect(e-i,t,2*i,s)},Yw=(n="#201d22",e="#4d4852")=>(t,i,s)=>{t.fillStyle=n,t.fillRect(0,0,i,s);for(let r=0;r<9;r++)for(let o=0;o<12;o++){let a=(o+r%2/2)*i/12,c=(r+.5)*s/9;t.strokeStyle=e,t.lineWidth=2;for(let l=0;l<5;l++)t.beginPath(),t.arc(a+9*Math.sin(l*1.257),c-9*Math.cos(l*1.257),6,0,7),t.stroke()}},C0=(n,e,t)=>{n.fillStyle="#fbf3f2",n.fillRect(0,0,e,t);let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#f9c3d2"),i.addColorStop(1,"#f08fb0"),n.fillStyle=i;for(let s of[0,e])n.beginPath(),n.ellipse(s,t*.47,e*.17,t*.4,0,0,7),n.fill()},I0="#ee86ab",hd=({main:n=qw,seam:e="#0c0b0e",under:t="#1d1b20",trim:i=n,ears:s=Yw(),light:r=dd})=>({edge:.42,under:t,shoes:n,top:{base:n,sleeve:[[-1,n]],front(o,a){for(let c of[-.45,.45])r(o,c,0,.3,a),Tt(o,e,.024,[c*1.35,0],[c*1.1,a])},back(o,a){for(let c of[-.5,.5])r(o,c,0,.3,a);Tt(o,e,.024,[0,0],[0,a])}},extras:[{name:"collar",color:cd,make:o=>o.choker(.3*o.s)},{name:"tie",color:i,make:o=>o.tie()},{name:"cuff-left",color:cd,make:o=>o.wrist("Left",.74,.97,.05*o.s)},{name:"cuff-right",color:cd,make:o=>o.wrist("Right",.74,.97,.05*o.s)},{name:"band",color:i,make:o=>o.crown(.09*o.s)},{name:"ears",draw:s,make:o=>o.bunny()}]}),jw=(n,e,t,i,s)=>{let r=n.createLinearGradient(e-i,0,e+i,0);r.addColorStop(0,"rgba(255,214,226,0)"),r.addColorStop(.5,"rgba(255,214,226,.5)"),r.addColorStop(1,"rgba(255,214,226,0)"),n.fillStyle=r,n.fillRect(e-i,t,2*i,s)},L0={bunny:{label:"Bunny",dress:hd({}),colors:{ears:{label:"Pink ears",dress:hd({trim:I0,ears:C0})},pink:{label:"All pink",dress:hd({main:I0,seam:"#c95f86",under:"#e27a9f",ears:C0,light:jw})}}}},ud=({pale:n="#f4f8ff",main:e="#7fb6ea",deep:t="#3f78c4",gold:i="#d9b25f"}={})=>{let s=(l,h,f)=>{let u=l.createLinearGradient(0,0,0,f);u.addColorStop(0,t),u.addColorStop(.35,e),u.addColorStop(1,n),l.fillStyle=u,l.fillRect(0,0,h,f),l.fillStyle=i;for(let d of[0,h*.96])l.fillRect(d,0,h*.04,f)},r=(l,h,f)=>{let u=l.createLinearGradient(0,0,0,f);for(let[d,p]of[[0,n],[.25,e],[.5,n],[.75,e],[1,n]])u.addColorStop(d,p);l.fillStyle=u,l.fillRect(0,0,h,f)},o=(l,h,f)=>{let u=l.createLinearGradient(0,0,0,f);u.addColorStop(0,n),u.addColorStop(.55,n),u.addColorStop(1,e),l.fillStyle=u,l.fillRect(0,0,h,f);for(let d=0;d<10;d++){let p=(d+.25)*h/10;l.fillStyle="rgba(60,80,130,.10)",l.fillRect(p,0,h*.018,f)}l.fillStyle=i,l.fillRect(0,f*.955,h,f*.018)},a=(l,h,f,u)=>l.hips.clone().set(h,f,u),c=l=>l.waistBack();return{edge:.4,under:n,shoes:n,top:{base:n,sleeve:[[-1,n]],front(l,h){Ii(l,e,[-.62,0],[0,1.15],[.62,0]),Tt(l,i,.045,[-.62,0],[0,1.15],[.62,0]);for(let f of[-.5,.5])dd(l,f,.6,.25,h)},back(l,h){for(let f of[-.4,.4])dd(l,f,0,.25,h)}},extras:[{name:"skirt",make:l=>l.party(fd(l),.4),draw:o},{name:"belt",color:t,make:l=>l.belt(l.waist,.34*l.s)},{name:"cord",color:i,kind:"metal",make:l=>l.belt(l.waist,.06*l.s,.075*l.s)},{name:"back-bow",color:t,make:l=>l.loops(c(l),{a:a(l,0,0,-1)},.55*l.s,"hips",.22)},...[-1,1].map(l=>({name:"sash-"+(l<0?"right":"left"),draw:s,make:h=>h.ribbon({from:c(h).add(a(h,l*.08*h.s,-.06*h.s,-.05*h.s)),bone:"Hips",way:a(h,l*.3,-1,-.42),long:5.6*h.s,wide:.17*h.s,seed:l+2,points:17})})),...[-1,1].map(l=>({name:"side-"+(l<0?"right":"left"),draw:s,make:h=>h.ribbon({from:h.beltAt(l*1.15),bone:"Hips",way:a(h,l*.55,-1,-.1),side:a(h,0,0,1),long:3.6*h.s,wide:.09*h.s,seed:3*l+5})})),{name:"scarf",draw:r,sheer:.82,make:l=>l.scarf()},{name:"cuff-left",color:t,make:l=>l.wrist("Left",.7,.92,.03*l.s)},{name:"cuff-right",color:t,make:l=>l.wrist("Right",.7,.92,.03*l.s)},{name:"rim",color:i,kind:"metal",make:l=>l.choker(.09*l.s)},{name:"band",color:t,make:l=>l.crown(.07*l.s)},{name:"bow",color:t,make:l=>l.bow(.36*l.s)},...[-1,1].map(l=>({name:"hair-"+(l<0?"right":"left"),draw:s,make:h=>h.ribbon({from:h.headBack(l),bone:"Head",way:a(h,l*.45,-1,-.6),long:2.9*h.s,wide:.07*h.s,seed:l+7,points:12})}))]}};L0.ribbon={label:"Ribbon dancer",main:"Sky blue",dress:ud(),colors:{cherry:{label:"Cherry blossom",dress:ud({pale:"#fff5f8",main:"#f3a3be",deep:"#d0557f"})},night:{label:"Starry night",dress:ud({pale:"#d9ddf5",main:"#5a63b8",deep:"#262a5e"})}}};var Zw={hero:["cape","belt"],santa:[],pirate:["belt","buckle"],chef:["apron","belt"],knight:["belt","buckle"],space:["pack"],wolf:["collar","cuff-left","cuff-right","ears","tail"],angel:["wings","halo"],kimono:[],hoodie:[]},Kw="#d9a531",P0="#2a2226",Jw={kimono:[{name:"obi",color:Bt,make:n=>n.belt(n.waist+.12*n.s,.62*n.s,.13*n.s)},{name:"cord",color:"#8a2546",make:n=>n.belt(n.waist+.12*n.s,.08*n.s,.17*n.s)}],pirate:[{name:"hat",color:P0,make:n=>n.dome(n.brow+.05*n.s,.8*n.s)},{name:"brim",make:n=>n.tricorn(n.brow+.06*n.s,.75*n.s),draw(n,e,t){n.fillStyle=P0,n.fillRect(0,0,e,t),n.fillStyle=Kw,n.fillRect(0,t*.93,e,t*.07)}}],space:[{name:"ring",color:"#c3cad4",kind:"metal",make:n=>n.choker(.13*n.s,.13*n.s)}]},N0=n=>[...Ca[n].extras.filter(e=>Zw[n].includes(e.name)),...Jw[n]||[]],Ia=n=>n==="female"?{...Ca,...L0}:Ca;var{smoothstep:xR,clamp:U0}=se,co=3;function gd(n,{wide:e,side:t,ends:i=.35,twist:s=0,seed:r=0}){let o=n.length,a={path:n,side:t,twist:s,seed:r,wide:n.map((f,u)=>{let d=u/(o-1);return e*Math.min(1,i+(1-i)*Math.min(d,n[0].pin?1:1-d)*5)*(n[0].pin?1:Math.min(1,i+(1-i)*(1-d)*5))})},c=new Float32Array(9*o),l=[],h=[];D0(a,n.map(f=>f.at),t,0,c);for(let f=0;f<o;f++)for(let u=0;u<co;u++)if(l.push(u/(co-1),1-f/(o-1)),f&&u){let d=(f-1)*co+u-1,p=d+co;h.push(d,p,d+1,d+1,p,p+1)}return{p:Array.from(c),uv:l,index:h,rule:"ribbon",ribbon:a}}var $i=new G,ws=new G,pd=new G,Pa=new G;function D0({wide:n,twist:e,seed:t},i,s,r,o){let a=i.length;Pa.copy(s);for(let c=0;c<a;c++){$i.subVectors(i[Math.min(a-1,c+1)],i[Math.max(0,c-1)]).normalize(),ws.copy(s).addScaledVector($i,-s.dot($i)),ws.lengthSq()<.05&&ws.copy(Pa).addScaledVector($i,-Pa.dot($i)),ws.normalize().lerp(Pa,.45).addScaledVector($i,-ws.dot($i)).normalize(),Pa.copy(ws);let l=c/(a-1),h=e*Math.sin(5*l+t-2.2*r)*Math.min(1,3*l);pd.copy(ws).applyAxisAngle($i,h);let f=ws.crossVectors($i,pd);for(let u=0;u<co;u++){let d=u-1;for(let[p,_]of["x","y","z"].entries())o[9*c+3*u+p]=i[c][_]+pd[_]*n[c]*d+f[_]*n[c]*(d?0:.18)}}}var md=()=>new Ue,gh=1/90;function F0(n,{index:e,skeleton:t},i){let{path:s}=n,r=s.length,o=s.map(()=>new G),a=s.map(()=>new G),c=s.map(()=>new G),l=s.map(md),h=[],f=new G,u=new G;for(let y=1;y<r;y++)h.push(s[y].at.distanceTo(s[y-1].at));let d=!1,p=0,_=0,g=y=>{for(let S=0;S<r;S++){let b=l[S].elements.fill(0);for(let[w,v]of s[S].bones){let x=i.frame(w).elements;for(let R=0;R<16;R++)b[R]+=x[R]*v}c[S].copy(s[S].at).applyMatrix4(l[S])}};function m(y,S,b){p+=y;for(let w=0;w<r;w++){let{pin:v,hold:x}=s[w];if(v){a[w].copy(o[w]),o[w].copy(c[w]);continue}let R=o[w],N=n.seed+w*.42;u.subVectors(R,a[w]).multiplyScalar(Math.exp(-2.6*y)),a[w].copy(R),R.add(u);let T=y*y;R.y-=T*(3.4-1.5*Math.min(1,S)),R.addScaledVector(b,T*(1.4+7*S));let L=T*(1.3+3.2*S);R.x+=L*Math.sin(3.1*p-N),R.y+=L*.9*Math.sin(2.3*p-1.3*N+1),R.z+=L*.6*Math.sin(2.7*p-N+2),R.addScaledVector(u.subVectors(c[w],R),1-Math.exp(-x*y))}for(let w=0;w<6;w++){for(let v=0;v<r-1;v++){let x=o[v],R=o[v+1],N=s[v].pin,T=s[v+1].pin;if(N&&T)continue;u.subVectors(R,x);let L=u.length()||1e-6,M=(L-h[v])/L;N?R.addScaledVector(u,-M):T?x.addScaledVector(u,M):(x.addScaledVector(u,.5*M),R.addScaledVector(u,-.5*M))}if(w%2)for(let v=0;v<r;v++)s[v].pin||i.push(o[v])}}return{move(y,S,b,w){if(g(),d&&o[0].distanceTo(c[0])>1.2&&(d=!1),!d||!(y>0)){for(let v=0;v<r;v++)o[v].copy(c[v]),a[v].copy(c[v]);if(p=0,_=0,d=y>0,!d)for(let v=0;v<45;v++)m(gh,0,b)}else for(_=Math.min(_+y,.1);_>=gh;)m(gh,S,b),_-=gh;f.copy(n.side).transformDirection(i.frame(s[n.lead??0].bones[0][0])),D0(n,o,f,p,w);for(let v=0;v<r;v++){let x=i.back.copy(l[v]).invert();for(let R=0;R<co;R++)u.fromArray(w,9*v+3*R).applyMatrix4(x).toArray(w,9*v+3*R)}},forget(){d=!1}}}function O0({index:n,skeleton:e},{rings:t,bars:i,cz:s}){let r=new Map,o=new Ue,a=new G,c=new G,l=new G,h={back:new Ue,frame(f){return r.get(f)},read(f){o.makeScale(1/f,1/f,1/f);for(let u of h.names){let d=n.get(u),p=e.bones[d];p.updateWorldMatrix(!0,!1),(r.get(u)??r.set(u,md()).get(u)).multiplyMatrices(p.matrixWorld,e.boneInverses[d]).premultiply(o)}for(let u of t.parts)(u.back??=md()).copy(r.get(u.bone)).invert();for(let u of i)u.a.copy(u.from).applyMatrix4(r.get(u.bone)),u.b.copy(u.to).applyMatrix4(r.get(u.bone))},push(f){for(let{bone:u,back:d,y0:p,y1:_}of t.parts){if(a.copy(f).applyMatrix4(d),a.y<p||a.y>=_)continue;let g=U0((a.y-t.low)/t.step,0,t.rows.length-1.001),m=Math.floor(g),y=t.rows[m],S=t.rows[m+1],b=y.length,w=Math.hypot(a.x,a.z-s)||1e-5,v=(Math.atan2(a.x,a.z-s)/(2*Math.PI)*b+b)%b,x=Math.floor(v),R=v-x,N=L=>L[x%b]*(1-R)+L[(x+1)%b]*R,T=N(y)+(N(S)-N(y))*(g-m)+.012;w<T&&(a.x*=T/w,a.z=s+(a.z-s)*T/w,f.copy(a).applyMatrix4(r.get(u)))}for(let u of i){c.subVectors(u.b,u.a);let d=U0(l.subVectors(f,u.a).dot(c)/c.lengthSq(),0,1);l.copy(u.a).addScaledVector(c,d),a.subVectors(f,l);let p=a.length()||1e-5;p<u.r&&f.copy(l).addScaledVector(a,u.r/p)}}};return h.names=new Set([...t.parts.map(f=>f.bone),...i.map(f=>f.bone)]),h}var ge=40,En=se.smoothstep,Wn=se.clamp,$w=/^(Left|Right)(Arm|ForeArm|Hand|Finger|Wrist)/,xh=n=>{let e=Math.sin(n*127.1+3.7)*43758.5453;return e-Math.floor(e)};function Qw(n,e){let{bones:t,boneInverses:i}=e.top.skeleton,s=new Map(t.map((u,d)=>[u.name,d])),r=u=>new G().setFromMatrixPosition(i[s.get(u)].clone().invert()),o=t.map(u=>{for(let d=u;d;d=d.parent)if($w.test(d.name))return d.name.startsWith("Left")?1:-1;return 0}),a=(u,d)=>{let p=0;for(let _=0;_<4;_++)p+=o[u.skinIndex.getComponent(d,_)]*u.skinWeight.getComponent(d,_);return p},c=r("LeftArm").x,l=r("Hips"),h=-1/0,f=1/0;{let u=e.top.geometry.attributes,d=u.position;for(let p=0;p<d.count;p++)Math.abs(a(u,p))<.3&&(h=Math.max(h,d.getY(p)),f=Math.min(f,d.getY(p)))}return{index:s,joint:r,armOf:a,s:c,hips:l,top:h,hem:f,length:(h-f)/c,floor:Math.min(r("LeftToeBase").y,r("LeftFoot").y)}}function Ln(n,{o:e,a:t,u:i,v:s},r,o){let a=new Float32Array(ge),c=new G,l=[0,1,2].map(()=>[0,0,0]);for(let f of n){let u=f.geometry.attributes,d=f.geometry.index.array;for(let p=0;p<d.length;p+=3){let _=0,g=!1;for(let x=0;x<3;x++){let R=d[p+x];c.fromBufferAttribute(u.position,R).sub(e);let N=l[x];N[0]=c.dot(t)-r,N[0]>0&&_++,N[1]=c.dot(i),N[2]=c.dot(s),o&&!o(u,R)&&(g=!0)}if(g||_===0||_===3)continue;let m=[];for(let x=0;x<3;x++){let R=l[x],N=l[(x+1)%3];if(R[0]>0!=N[0]>0){let T=R[0]/(R[0]-N[0]);m.push([R[1]+(N[1]-R[1])*T,R[2]+(N[2]-R[2])*T])}}if(m.length<2)continue;let[[y,S],[b,w]]=m,v=Math.ceil(Math.hypot(b-y,w-S)/.004)+1;for(let x=0;x<=v;x++){let R=y+(b-y)*x/v,N=S+(w-S)*x/v,T=Math.round(Math.atan2(R,N)/(2*Math.PI)*ge+ge)%ge;a[T]=Math.max(a[T],Math.hypot(R,N))}}}let h=a.reduce((f,u)=>f+(u>0),0);if(a.some(f=>f)){let f=Array.from(a);for(let u=0;u<ge;u++)if(!f[u]){let d=1,p=1;for(;!f[(u-d+ge)%ge];)d++;for(;!f[(u+p)%ge];)p++;a[u]=(f[(u-d+ge)%ge]*p+f[(u+p)%ge]*d)/(d+p)}}return Object.assign(a,{hits:h})}function eT(n,e){let t=n.attributes.position,i=n.index.array,s=a=>[t.getX(a),t.getY(a),t.getZ(a)].map(c=>Math.round(c*1e5)).join(),r=new Map;for(let a=0;a<i.length;a+=3)for(let c=0;c<3;c++){let l=i[a+c],h=i[a+(c+1)%3],f=[s(l),s(h)].sort().join("/");r.set(f,r.has(f)?null:[l,h])}let o=[];for(let a of r.values())if(a){let[c,l]=a.map(h=>[t.getX(h),t.getY(h),t.getZ(h)]);if(e(c)&&e(l))for(let h=0;h<4;h++)o.push(c.map((f,u)=>f+(l[u]-f)*h/4))}return o}var oi=(n,e=1)=>{for(;e--;)n=n.map((t,i)=>Math.max(t,(n[(i+ge-1)%ge]+n[(i+1)%ge])/2));return n};function Qt(n,e,{jitter:t=0}={}){let i=[],s=[],r=[],o=e.length,a=ge+1;for(let[c,[l,h]]of e.entries())for(let f=0;f<=ge;f++){let u=f%ge,d=u/ge*2*Math.PI,p=(typeof h=="number"?h:h[u])*(1+t*(xh(c*ge+u)-.5)),_=l+t*.02*(xh(c*ge+u+911)-.5);for(let g of"xyz")i.push(n.o[g]+n.a[g]*_+n.u[g]*p*Math.sin(d)+n.v[g]*p*Math.cos(d));s.push(f/ge,1-c/(o-1))}for(let c=0;c<o-1;c++)for(let l=0;l<ge;l++){let h=c*a+l,f=h+1,u=h+a,d=u+1;r.push(h,u,f,f,u,d)}return{p:i,uv:s,index:r}}function xd(n,e,t=0){let i={o:n,a:new G(0,1,0),u:new G(1,0,0),v:new G(0,0,1)};return Qt(i,Array.from({length:10},(s,r)=>{let o=Math.PI*r/9;return[e*Math.cos(o),e*Math.sin(o)+1e-4]}),{jitter:t})}var ho=n=>{let e={p:[],uv:[],index:[]};for(let t of n){let i=e.p.length/3;e.p.push(...t.p),e.uv.push(...t.uv),e.index.push(...t.index.map(s=>s+i))}return e};function B0(n,e){let t=Qw(n,e),{s:i,hips:s,joint:r}=t,o=new G(0,1,0),a=new G(1,0,0),c=new G(0,0,1),l=s.z,h={o:new G(0,0,l),a:o,u:a,v:c},f=[e.top,e.bottom].filter(Boolean),u=(T,L)=>Math.abs(t.armOf(T,L))<.35,d=[e.head,e.hair].filter(Boolean),p={o:new G(0,0,r("Head").z+.02*i/.16),a:o,u:a,v:c},_=(T,L=0)=>oi(Ln(f,h,T,u)).map(M=>M+L),g=T=>{let L=oi(Ln(d,p,T),2),M=Math.max(L[ge/4],L[3*ge/4]);return L.map(A=>Math.min(A,M*1.38))},m=(T,L=0)=>{let M=g(T);if(T>N.brow){let A=g(N.brow);M=M.map((C,E)=>Math.max(C,A[E]))}return M.map(A=>A+L)},y=r("LeftEye").y,S=Math.max(...d.map(T=>{let L=T.geometry.attributes.position,M=-9;for(let A=0;A<L.count;A++)M=Math.max(M,L.getY(A));return M})),b=(T,L,M,A,C)=>Qt(T,[[L-A/2,M],[L-A/2,M.map(E=>E+C)],[L+A/2,M.map(E=>E+C)],[L+A/2,M]]),w=(T,L,M,A,C=.12)=>Qt(T,Array.from({length:8},(E,P)=>{let I=2*Math.PI*P/7;return[L-A*Math.cos(I),M.map(D=>D+A*.55-A*Math.sin(I)*1)]}),{jitter:C}),v=(T,L)=>{let M=r(T+"ForeArm"),A=L?M.clone().sub(r(T+"Arm")):r(T+"Hand").sub(M),C=A.length();A.normalize();let E=new G(0,0,1).addScaledVector(A,-A.z).normalize(),P=new G().crossVectors(A,E);return{frame:{o:M,a:A,u:P,v:E},long:C,sign:T==="Left"?1:-1}},x=T=>{for(let L of[0,1]){let{frame:M,long:A,sign:C}=v(T,L),E=(U,F)=>t.armOf(U,F)*C>.6,P=U=>oi(Ln([e.top],M,U,E)),I=L?-.8*A:0,D=L?0:A;for(;D>I&&Ln([e.top],M,D,E).hits<.7*ge;)D-=.03*A;if(D>I||L)return{frame:M,long:A,end:D,ringAt:P,short:!!L}}},R=T=>t.top-T*i,N={...t,at:R,waist:Wn(r("Spine").y,t.hem+.25*i,t.top),eye:y,scalp:S,torso:h,skull:p,belt:(T=N.waist,L=.24*i,M=.05*i)=>({...b(h,T,_(T,.012*i),L,M),rule:"near"}),buckle(T=N.waist,L=.16*i,M=.17*i){let A=_(T)[0]+.075*i,C=l+A,E=.045*i,P=(I,D,U,F)=>({p:[I,U,C,D,U,C,D,F,C,I,F,C],uv:[0,0,1,0,1,1,0,1],index:[0,1,2,0,2,3]});return{...ho([P(-L,L,T+M-E,T+M),P(-L,L,T-M,T-M+E),P(-L,-L+E,T-M+E,T+M-E),P(L-E,L,T-M+E,T+M-E)]),rule:"near"}},widths(){let L=t.hem,M=t.top-.75*i,A=Array.from({length:25},(C,E)=>{let P=_(L+(M-L)*E/24);return Math.max(P[ge/4],P[3*ge/4])*1.02});return C=>{let E=Wn((C-L)/(M-L),0,1)*24,P=Math.min(23,Math.floor(E));return A[P]+(A[P+1]-A[P])*(E-P)}},skirt(T,L,M,A=9,C=!1){let E=[],P=null;for(let I=0;I<A;I++){let D=I/(A-1),U=se.lerp(T,L,D),F=_(U,C?i*.012+Math.min(.043*i,.03*(T-U)):.055*i),B=E[0]?.[1],O=oi(F,3);B&&(O=O.map((V,H)=>Math.max(V,B[H]+M*(T-U),P[H]))),E.push([U,O]),P=O}return{...Qt(h,E.map(([I,D],U)=>[I,D.map((F,B)=>F+.035*i*(U/(A-1))**1.5*Math.sin(B/ge*2*Math.PI*10))])),rule:"skirt",y0:T,y1:L}},lap(T){let L=Ln([...f,e.body],h,T,u),M=N.hug??=_(N.hips.y);return oi(L,3).map((A,C)=>Math.max(A+.05*i,.93*M[C]))},party(T,L,M=14){let A=N.skirt(N.waist,T,L,M),C=A.p.slice(),E=ge+1;for(let P=0;P<M;P++){let I=A.p[3*P*E+1],D=N.lap(I);for(let U=0;U<=ge;U++){let F=3*(P*E+U),B=A.p[F],O=A.p[F+2]-l,V=Math.min(1,D[U%ge]/Math.hypot(B,O));C[F]=B*V,C[F+2]=l+O*V}}return N.wide={p:A.p,rows:M,w:E},{...A,tight:C}},ribbon({from:T,bone:L,way:M,long:A,wide:C=.1*i,side:E=a,points:P=15,hold:I=[30,1.5],seed:D=0,twist:U=.5,curl:F=.12*i}){let B=M.clone().normalize(),O=new G().crossVectors(B,E).normalize();return gd(Array.from({length:P},(V,H)=>{let W=H/(P-1);return{at:T.clone().addScaledVector(B,A*W).addScaledVector(O,F*Math.sin(7*W+D)*W),bones:[[L,1]],pin:!H,hold:I[0]+(I[1]-I[0])*Math.min(1,W*3.5)}}),{wide:C,side:E,seed:D,twist:U})},scarf({wide:T=.24*i,high:L=.35*i,deep:M=1.7*i,tail:A=5*i}={}){let C=[],E=V=>{let{frame:H,long:W}=v(V,0);return H.o.clone().addScaledVector(H.a,.3*W).addScaledVector(c,-.12*i).addScaledVector(a,V==="Left"?.3*i:-.3*i)},P=E("Left"),I=E("Right"),D=22,U=13,F=r("Neck").y+L,B=(V,H,W)=>V.clone().add(new G(H*(.42*W+.05*Math.sin(6*W)),-.8*W,-.45*W-.06*Math.sin(5*W)).multiplyScalar(A));for(let V=U;V>0;V--)C.push({at:B(P,1,V/U),bones:[["LeftForeArm",1]],hold:1.2});for(let V=0;V<=D;V++){let H=V/D,W=Math.sin(Math.PI*H),q=P.clone().lerp(I,H);q.z-=M*W**.7,q.y+=(F-q.y)*W**.9;let Z=1-En(H,0,.3),Y=En(H,.7,1);C.push({at:q,bones:[["Spine2",1-Z-Y],["LeftForeArm",Z],["RightForeArm",Y]].filter(([,te])=>te>0).sort((te,le)=>le[1]-te[1]),pin:V===0||V===D,hold:7})}for(let V=1;V<=U;V++)C.push({at:B(I,-1,V/U),bones:[["RightForeArm",1]],hold:1.2});let O=gd(C,{wide:T,side:o,seed:1,twist:.55});return O.ribbon.lead=U+D/2,O},beltAt(T){let L=_(N.waist)[(Math.round(T/(2*Math.PI)*ge)+ge)%ge]+.07*i;return new G(Math.sin(T)*L,N.waist,l+Math.cos(T)*L)},waistBack:()=>N.beltAt(Math.PI),headBack(T){let L=S-.45*i,M=m(L,.03*i),A=Math.PI-T*.5;return new G(Math.sin(A)*M[Math.round(A/(2*Math.PI)*ge)],L,p.o.z+Math.cos(A)*M[Math.round(A/(2*Math.PI)*ge)])},obstacles(){let L=N.wide?N.wide.p[3*(N.wide.rows-1)*N.wide.w+1]:t.hem,M=t.top-.1*i,A=[],C=[...f,e.hair].filter(Boolean);for(let U=0;U<=22;U++){let F=L+(M-L)*U/22,B=F>t.hem-.5*i?oi(Ln(C,h,F,u),2):new Float32Array(ge);if(N.wide&&F<=N.waist){let{p:O,rows:V,w:H}=N.wide,W=Wn((O[1]-F)/(O[1]-O[3*(V-1)*H+1]),0,1)*(V-1),q=Math.min(V-2,Math.floor(W)),Z=(Y,te)=>Math.hypot(O[3*(Y*H+te)],O[3*(Y*H+te)+2]-l);B=B.map((Y,te)=>Math.max(Y,Z(q,te)+(Z(q+1,te)-Z(q,te))*(W-q)))}A.push(B)}let E=(U,F,B,O)=>({bone:U,from:F,to:B,r:O,a:new G,b:new G}),P=[],I=r("Head");for(let U of["Left","Right"])P.push(E(U+"Arm",r(U+"Arm"),r(U+"ForeArm"),.34*i),E(U+"ForeArm",r(U+"ForeArm"),r(U+"Hand"),.26*i),E(U+"Leg",r(U+"Leg"),r(U+"Foot"),.42*i),E(U+"UpLeg",r(U+"UpLeg").lerp(r(U+"Leg"),.5),r(U+"Leg"),.5*i));let D=(S+I.y)/2;return P.push(E("Head",new G(0,D,p.o.z),new G(0,D+.1*i,p.o.z),(S-I.y)*.56)),{cz:l,bars:P,rings:{rows:A,low:L,step:(M-L)/22,parts:[{bone:"Hips",y0:L,y1:N.waist},{bone:"Spine2",y0:N.waist,y1:M}]}}},partyFur(T,L,M){let A=N.party(T,L),C=13*(ge+1),E=P=>Float32Array.from({length:ge},(I,D)=>Math.hypot(P[3*(C+D)],P[3*(C+D)+2]-l));return{...w(h,T,E(A.p),M),tight:w(h,T,E(A.tight),M*.8).p,rule:"skirt",y0:N.waist,y1:T}},hemFur:(T,L,M,A=.12*i)=>{let C=N.skirt(M,T,L),E=new Float32Array(ge),P=(ge+1)*8;for(let I=0;I<ge;I++)E[I]=Math.hypot(C.p[3*(P+I)],C.p[3*(P+I)+2]-l);return{...w(h,T,E,A),rule:"skirt",y0:M,y1:T}},cuff:(T,L=.13*i)=>{let{frame:M,end:A,ringAt:C}=x(T),E=A-L*.6;return{...w(M,E,C(E),L),rule:"near"}},band:(T,L=.12*i,M=.12*i)=>{let{frame:A,end:C,ringAt:E,short:P}=x(T),I=C-(P?M*.7:L);return{...b(A,I,E(I).map(D=>D+.01*i),M,.035*i),rule:"near"}},bell(T,L=.75*i){let{frame:M,long:A,end:C,ringAt:E}=x(T),P=Math.min(-.1*A,C-.3*A),I=new G(0,-1,0).addScaledVector(M.a,M.a.y).normalize(),D=I.dot(M.u),U=I.dot(M.v),F=[];for(let B=0;B<8;B++){let O=B/7,V=se.lerp(P,C-.02*i,O),H=E(V);F.push([V,H.map((W,q)=>{let Z=q/ge*2*Math.PI,Y=Math.max(0,Math.sin(Z)*D+Math.cos(Z)*U);return W+.03*i+L*O*Y**3+.08*i*O})])}return{...Qt(M,F),rule:"near"}},wrist(T,L=.52,M=.9,A=.03*i){let{frame:C,long:E,sign:P}=v(T,0),I=(F,B)=>t.armOf(F,B)*P>.6,D=[],U=.03*i;for(let F=0;F<6;F++){let B=F/5,O=oi(Ln([e.body],C,se.lerp(L,M,B)*E,I));D.push([se.lerp(L,M,B)*E,O.map(V=>V+A+.035*i*(1-B)**2)])}return{...Qt(C,[[D[0][0],D[0][1].map(F=>F-U)],...D,[D[5][0],D[5][1].map(F=>F-U)]]),rule:"skin"}},rim:(T=.13*i)=>N.collar(T,l,L=>L[1]>N.waist+.3*i),crown(T=.12*i,L=.045*i){let M=N.over(),A=oi(Ln(d,M,0),2).map(P=>P+.012*i),C=b(M,0,A,T,L),E=[];for(let P=0;P<C.index.length;P+=6){let I=(P/6%ge+.5)/ge*2*Math.PI;Math.cos(I)>-.12&&E.push(...C.index.slice(P,P+6))}return{...C,index:E,rule:"head"}},over(){let T=new G(0,-.16,1).normalize();return{o:new G(0,y,p.o.z+.12*i),a:T,u:a,v:new G().crossVectors(T,a).normalize()}},bow(T=.42*i){let L=N.over(),M=oi(Ln(d,L,0),2)[0]+.09*i;return N.loops(L.o.clone().addScaledVector(L.v,M).addScaledVector(L.a,.05*i),L,T,"head")},loops(T,L,M,A,C=.16){let E=[xd(T.clone().addScaledVector(L.a,.12*M),.226*M)];for(let P of[-1,1]){let I=new G(P,C,0).normalize(),D=L.a,U=new G().crossVectors(I,D).multiplyScalar(-P).normalize();E.push(Qt({o:T,a:I,u:D,v:U},Array.from({length:9},(F,B)=>{let O=B/8,V=M*(.13+.44*Math.min(1,O*1.25)**.8),H=M*(.1+.2*Math.sin(Math.PI*Math.min(1,O*.95)));return[M*O*1.02,Float32Array.from({length:ge},(W,q)=>{let Z=q/ge*2*Math.PI;return(1/Math.hypot(Math.sin(Z)/H,Math.cos(Z)/V)*(1-.1*(1-O)*Math.cos(6*Z))+1e-4)*(B===8?.12:1)})]})))}return{...ho(E),rule:A}},throat(){let T=r("Neck"),L=r("Head").sub(T),M=L.length(),A=L.divideScalar(M),C=c.clone().addScaledVector(A,-A.z).normalize();return{o:T,a:A,u:a,v:C,long:M}},choker(T,L=.03*i){let M=N.throat(),A=.42*M.long,C=I=>oi(Ln([e.body,e.head],M,I,u),2),E=[-.5,0,.5].map(I=>C(A+I*T)),P=E[1].map((I,D)=>Math.max(I,E[0][D]*.94,E[2][D])+.02*i);return{...Qt(M,[[A-T/2,P],[A-T/2,P.map(I=>I+L*1.5)],[A+T/2,P.map(I=>I+L)],[A+T/2,P]]),rule:"throat"}},tie(T=.27*i){let L=N.throat(),M=.36*L.long,A=oi(Ln([e.body,e.head],L,M,u),2)[0]+.1*i;return N.loops(L.o.clone().addScaledVector(L.a,M).addScaledVector(L.v,A),{a:L.v},T,"throat",0)},bunny(T=1.5*i){let L=N.over(),M=Ln(d,L,0),A=[];for(let C of[-1,1]){let E=C*.42,P=L.o.clone().addScaledVector(L.v,M[(Math.round(E/(2*Math.PI)*ge)+ge)%ge]*Math.cos(E)-.03*i).addScaledVector(a,Math.sin(E)*M[0]),I=new G(C*.2,1,-.06).normalize(),D=c.clone().addScaledVector(I,-I.z).normalize(),U=new G().crossVectors(I,D),F=Qt({o:P,a:I,u:U,v:D},Array.from({length:14},(B,O)=>{let V=O/13,H=i*(.07+.2*Math.sin(Math.PI*V**.8)**.8)*(O===13?.1:1);return[V*T,Float32Array.from({length:ge},(W,q)=>{let Z=q/ge*2*Math.PI,Y=Math.cos(Z);return H*(.22+.78*Math.abs(Math.sin(Z))**1.6)*(Y>0?.8:1)+1e-4})]}));for(let B=0;B<F.p.length;B+=3){let O=Wn((F.p[B+1]-P.y)/T,0,1);F.p[B+2]-=.16*T*O*O,F.p[B]+=C*.07*T*O*O}A.push(F)}return{...ho(A),rule:"head"}},collar(T=.16*i,L=r("Neck").z,M=A=>Math.abs(A[0])<.8*i&&A[1]>r("Neck").y-.9*i){let A=new G(0,0,L),C=new Float32Array(ge),E=new Float32Array(ge),P=new Float32Array(ge);for(let[O,V,H]of eT(e.top.geometry,M)){let W=Math.round(Math.atan2(O,H-A.z)/(2*Math.PI)*ge+ge)%ge;C[W]+=Math.hypot(O,H-A.z),E[W]+=V,P[W]++}for(let O=0;O<ge;O++)P[O]&&(C[O]/=P[O],E[O]/=P[O]);let I=O=>{let V=O.slice();for(let H=0;H<ge;H++)if(!P[H]){let W=1,q=1;for(;!P[(H-W+ge)%ge]&&W<ge;)W++;for(;!P[(H+q)%ge]&&q<ge;)q++;V[H]=(O[(H-W+ge)%ge]*q+O[(H+q)%ge]*W)/(W+q)}return V},D=I(C),U=I(E),F=[];for(let O=0;O<8;O++){let V=2*Math.PI*O/7;F.push([-T*.8*Math.cos(V)+T*.25,D.map(H=>H+T*.45-T*.8*Math.sin(V))])}let B=Qt({o:A,a:o,u:a,v:c},F,{jitter:.05});for(let O=0;O<F.length;O++)for(let V=0;V<=ge;V++)B.p[3*(O*(ge+1)+V)+1]+=(U[(V+ge-1)%ge]+2*U[V%ge]+U[(V+1)%ge])/4;return{...B,rule:"near"}},cape(T,L=1){let C=[],E=[],P=[],I=e.top.geometry.attributes,D=W=>{let q=-9,Z=0;for(let Y=0;Y<I.position.count;Y++)Math.abs(I.position.getX(Y)-W)<.16*i&&I.position.getY(Y)>q&&(q=I.position.getY(Y),Z=I.position.getZ(Y));return[q,Z]},U=[...f,e.hair].filter(Boolean),F=W=>{let q=9;for(let Z of U){let Y=Z.geometry.attributes;for(let te=0;te<Y.position.count;te++)Math.abs(Y.position.getY(te)-W)<.12*i&&Math.abs(Y.position.getX(te))<.9*i&&u(Y,te)&&(q=Math.min(q,Y.position.getZ(te)))}return q},B=t.top,O=B-.3*i,V=0,H=Array.from({length:16},(W,q)=>{if(!q)return 0;let Z=se.lerp(O,O-T,(q-1)/14),Y=F(Z);return V=q===1?Y:Math.min(V,Y===9?V:Y),V-.07*i});for(let W=0;W<16;W++)for(let q=0;q<15;q++){let Z=q/14*2-1,Y=W?(W-1)/14:0,te=Z*i*(.86+.32*Y)*L;if(W)C.push(te,O-T*Y-.12*i*Z*Z*(1-Y),H[W]+.22*i*Z*Z*(1-Y)-.1*i*Y+.05*i*Y*Math.cos(Z*13));else{let[le,ie]=D(te*.9);C.push(te*.9,le+.02*i,ie+.05*i)}E.push(q/14,1-W/15)}for(let W=0;W<15;W++)for(let q=0;q<14;q++){let Z=W*15+q;P.push(Z,Z+1,Z+15,Z+1,Z+15+1,Z+15)}return{p:C,uv:E,index:P,rule:"chest",hinge:{bone:"Spine2",y:O,z:H[1],drop:T}}},tail(T=2.1*i){let L=t.hem+.35*i,M=_(L)[ge/2],A=new G(0,L,l-M*.92),C=new G(0,-.86,-.5).normalize(),E=a,P=new G().crossVectors(C,E),I=Array.from({length:12},(D,U)=>{let F=U/11;return[F*T,i*(.09+.24*Math.sin(Math.PI*Math.min(1,F*1.02))**.8*(1-.25*F))*(U===11?.05:1)]});return{...Qt({o:A,a:C,u:E,v:P},I,{jitter:.08}),rule:"hips",hinge:{bone:"Hips",y:L,z:A.z,drop:T*.86,wag:.22}}},wings(T=2.7*i){let L=[],M=N.back(1.15)-.12*i,A=R(1.05);for(let C of[-1,1])for(let E=0;E<2;E++)for(let P=0;P<9-E;P++){let I=P/(8-E),D=se.lerp(1.12,-1.05,I),U=T*(E?.5:.95)*(1-.42*I),F=.27*i*(E?.9:1.1),B=6,O=[],V=[],H=[],W=C*(.16+.5*(1-I))*i,q=A+(.7-.95*I)*i,Z=Math.cos(D)*C,Y=Math.sin(D);for(let te=0;te<=B;te++){let le=te/B,ie=F*Math.sin(Math.PI*Math.min(1,.18+le*.82))**.7;for(let ce of[-1,0,1])O.push(W+Z*U*le-Y*ie*ce,q+Y*U*le+Z*ie*ce,M-.025*i*P-.3*i*le*le-(E?.1*i:0)-(ce?0:.04*i)),V.push(ce*.5+.5,le)}for(let te=0;te<B;te++)for(let le=0;le<2;le++){let ie=te*3+le;H.push(ie,ie+1,ie+3,ie+1,ie+4,ie+3)}L.push({p:O,uv:V,index:H})}return{...ho(L),rule:"chest"}},back:T=>{let L=Ln(f,h,R(T),u);return l-L[ge/2]},pack(){let T=N.back(1.1),L=R(1.25),M=.55*i,A=.68*i,C=.42*i,E=[[-A,.001],[-A,.93],[-A*.93,1],[A*.93,1],[A,.93],[A,.001]],P=Array.from({length:ge},(I,D)=>{let U=D/ge*2*Math.PI,F=Math.sin(U),B=Math.cos(U),O=(Math.abs(F)**5+Math.abs(B)**5)**(-1/5);return Math.hypot(F*O*M,B*O*C/2)});return{...Qt({o:new G(0,L,T-C/2+.02*i),a:o,u:a,v:c},E.map(([I,D])=>[I,Float32Array.from(P,U=>U*D)])),rule:"chest"}},brow:y+.27*i,dome(T,L,{shrink:M=0,extra:A=.075*i,point:C=0}={}){let E=m(T,A),P=Math.max(S+.05*i,T+L),I=[[T,E]];for(let D=1;D<=9;D++){let U=D/9,F=T+(P-T)*(C?U:Math.sin(U*Math.PI/2)),B=g(Math.min(F,S-.02*i)).map(V=>V+A),O=C?(1-U)**C:Math.max(0,1-U**2.6)**.5;I.push([F,D===9?1e-4:E.map((V,H)=>F<S-.02*i?Math.max(V*O*(1-M*U),B[H]):V*O)])}return{...Qt(p,I),rule:"head",top:P}},headband:(T,L,M=.05*i,A=.03*i)=>({...b(p,T,m(T,A),L,M),rule:"head"}),headFur:(T,L=.13*i)=>({...w(p,T,m(T,0),L),rule:"head"}),brim(T,L,M){let A=m(T,.03*i),C=[];for(let P=0;P<5;P++){let I=P/4;C.push([T,A.map((D,U)=>D+L*I)])}let E=Qt(p,C);for(let P=0;P<5;P++)for(let I=0;I<=ge;I++)E.p[3*(P*(ge+1)+I)+1]+=M(I/ge*2*Math.PI,P/4);return{...E,rule:"head"}},tricorn(T,L){let M=m(T,.03*i),A=[],C=P=>(.5-.5*Math.cos(3*P/ge*2*Math.PI))**.8;for(let P=0;P<7;P++){let I=P/6;A.push([T,M.map((D,U)=>D+L*I*(1-.72*C(U)))])}let E=Qt(p,A);for(let P=0;P<7;P++)for(let I=0;I<=ge;I++){let D=P/6;E.p[3*(P*(ge+1)+I)+1]+=i*(.2*D*D+.72*D*C(I))}return{...E,rule:"head"}},puff(T,L){let M=m(T,.03*i),A=[];for(let C=0;C<=10;C++){let E=C/10,P=1+.42*Math.sin(Math.PI*Math.min(1,E*1.05))**.8;A.push([T+L*E,C===10?1e-4:M.map((I,D)=>I*P*(E>.75?Math.sqrt(Math.max(.02,1-((E-.75)/.25)**2)):1)*(1+.045*Math.sin(D/ge*2*Math.PI*8)*E))])}return{...Qt(p,A),rule:"head"}},droop(T,L,M){for(let A=0;A<T.p.length;A+=3){let C=Math.max(0,(T.p[A+1]-L)/(T.top-L));T.p[A]+=M*C*C,T.p[A+1]-=M*.62*C**3,T.p[A+2]-=M*.25*C*C}return T},ball:(T,L,M,A,C=0,E="head")=>({...xd(new G(T,L,M),A,C),rule:E}),ears(){let T=[];for(let L of[-1,1]){let M=S-.16*i,A=new G(L*.38*i,M,p.o.z+.02*i),C=new G(L*.28,1,.05).normalize(),E=new G(1,0,0).addScaledVector(C,-C.x).normalize(),P=new G().crossVectors(E,C);T.push(Qt({o:A,a:C,u:E,v:P},Array.from({length:6},(I,D)=>{let U=D/5;return[.55*i*U,Float32Array.from({length:ge},(F,B)=>{let O=B/ge*2*Math.PI;return i*(.24*Math.abs(Math.sin(O))+.09)*(1-U)**.75*(Math.cos(O)>0?.75:1)+1e-4})]})))}return{...ho(T),rule:"head"}},halo(){let T=.62*i,L=.05*i,M={o:new G(0,S+.38*i,p.o.z),a:o,u:a,v:c};return{...Qt(M,Array.from({length:9},(A,C)=>{let E=2*Math.PI*C/8;return[L*Math.sin(E),T+L*Math.cos(E)]})),rule:"head"}},plume(T,L){let M=[],A=Math.max(S+.05*i,T+L)-T,C=m(T,.04*i)[ge/2];for(let E=0;E<9;E++){let P=se.lerp(.5,-1.25,E/8);M.push(xd(new G(0,T+(A+.1*i)*Math.cos(P),p.o.z+(C+.06*i)*Math.sin(P)),.16*i*(1-.3*Math.abs(E/8-.4)),.25))}return{...ho(M),rule:"head"}}};return N}function tT(n,e,t){let i=n.p.length/3,s=new Uint16Array(4*i),r=new Float32Array(4*i),{index:o}=e;if(n.ribbon)return n.ribbon.path.forEach(({bones:h},f)=>{for(let u=0;u<3;u++)h.slice(0,4).forEach(([d,p],_)=>{s[4*(3*f+u)+_]=o.get(d),r[4*(3*f+u)+_]=p})}),[s,r];let a={head:"Head",chest:"Spine2",hips:"Hips",throat:"Neck"}[n.rule],c=(n.rule==="skin"?t.body:t.top).geometry.attributes,l=n.rule==="skin"?null:t.bottom?.geometry.attributes;for(let h=0;h<i;h++){let f=n.p[3*h],u=n.p[3*h+1],d=n.p[3*h+2];if(a){s[4*h]=o.get(a),r[4*h]=1;continue}let p=1/0,_,g=0;for(let w of n.rule==="skirt"?[c]:[c,l])if(w)for(let v=0;v<w.position.count;v++){let x=(w.position.getX(v)-f)**2+(w.position.getY(v)-u)**2+(w.position.getZ(v)-d)**2;x<p&&(p=x,_=w,g=v)}let m=new Map,y=(w,v)=>{v>0&&m.set(w,(m.get(w)||0)+v)};if(n.rule==="skirt"){let w=Wn((n.y0-u)/(n.y0-Math.min(n.y1,e.hips.y-.9*e.s)),0,1),v=En(d,e.hips.z-.2*e.s,e.hips.z+.35*e.s),x=(.72+.26*v)*En(w,.22-.12*v,.95-.4*v),R=.55*(n.wide||1)*e.s,N=En(f,-R,R),T=e.joint("LeftLeg").y,L=.8*En(T-u,-.12*e.s,.7*e.s),M=n.close?1-En(e.hem-u,-.15*e.s,.35*e.s):1-En(w,0,.3);for(let A=0;A<4;A++)y(_.skinIndex.getComponent(g,A),_.skinWeight.getComponent(g,A)*M);y(o.get("Hips"),(1-M)*(1-x));for(let[A,C]of[["Left",N],["Right",1-N]])y(o.get(A+"UpLeg"),(1-M)*x*C*(1-L)),y(o.get(A+"Leg"),(1-M)*x*C*L)}else for(let w=0;w<4;w++)y(_.skinIndex.getComponent(g,w),_.skinWeight.getComponent(g,w));let S=[...m].sort((w,v)=>v[1]-w[1]).slice(0,4),b=S.reduce((w,[,v])=>w+v,0);S.forEach(([w,v],x)=>{s[4*h+x]=w,r[4*h+x]=v/b})}return[s,r]}var yd=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function V0({pattern:n,main:e,second:t}){let[i,s]=[e,t].map(o=>{let a=new Pe(o).getHex();return[a>>16,a>>8&255,a&255]}),r=E0[n];return(o,a)=>{let c=r(o,a);return[0,1,2].map(l=>i[l]+(s[l]-i[l])*c)}}var H0=.42,k0={arm:4,leg:6},G0=(n,e)=>e*Math.asin(Wn(n/e,-1,1));function nT(n,e,t,i){let s=n.geometry,{position:r,uv:o,normal:a}=s.attributes,c=s.index.array,l=!!t.legs||t.leg,h=i>1024?300:150,f=yd(i,i),u=f.getContext("2d"),d=u.createImageData(i,i),p=d.data,_=t.pattern&&V0(t),g=l||_?[]:[t.front,t.back||t.front].map(M=>{let A=yd(3*h,Math.ceil(e.length*h)+4),C=A.getContext("2d",{willReadFrequently:!0});return C.fillStyle=t.base,C.fillRect(0,0,A.width,A.height),C.scale(h,h),C.translate(1.5,0),C.lineCap=C.lineJoin="round",M(C,e.length),C.getImageData(0,0,A.width,A.height)}),m=M=>{let A=new Pe(M).getHex();return[A>>16,A>>8&255,A&255]},y=_?[]:(l?t.legs:t.sleeve).map(([M,A])=>[M,m(A)]),S=M=>{let A=y[0][1];for(let[C,E]of y)M>=C&&(A=E);return A},b=e.joint("LeftFoot").y,w=e.joint("LeftUpLeg").x,v=["Left","Right"].map(M=>{let A=e.joint(M+"Arm"),C=e.joint(M+"Hand").sub(A),E=C.length();return[A,C.divideScalar(E*E),E]}),x=_&&!l?["Left","Right"].map(M=>{let A=e.joint(M+"ForeArm");return[[e.joint(M+"Arm"),A],[A,e.joint(M+"Hand")]].map(([C,E])=>{let P=E.clone().sub(C),I=P.length();P.divideScalar(I);let D=new G(0,0,1).addScaledVector(P,-P.z).normalize();return{a:C,d:P,long:I,v:D,u:new G().crossVectors(P,D)}})}):null,R=_&&!l?e.widths():null,N=new G,T=Array.from({length:r.count},(M,A)=>{let C=r.getX(A),E=r.getY(A),P=r.getZ(A),I=l?0:e.armOf(s.attributes,A),[D,U]=v[I<0?1:0];return[C,E,a.getZ(A),l?(e.hips.y-E)/(e.hips.y-b):N.set(C,E,P).sub(D).dot(U),Math.abs(I),P]});for(let M=0;M<c.length;M+=3){let[A,C,E]=[c[M],c[M+1],c[M+2]],P=o.getX(A)*i,I=o.getY(A)*i,D=o.getX(C)*i,U=o.getY(C)*i,F=o.getX(E)*i,B=o.getY(E)*i,O=(D-P)*(B-I)-(F-P)*(U-I);if(Math.abs(O)<1e-6)continue;let V=2.5*Math.max(Math.hypot(D-P,U-I),Math.hypot(F-D,B-U),Math.hypot(P-F,I-B))/Math.abs(O),H=T[A][2]+T[C][2]+T[E][2]<0?1:0;for(let W=Math.max(0,Math.floor(Math.min(I,U,B))-2);W<=Math.min(i-1,Math.max(I,U,B)+2);W++)for(let q=Math.max(0,Math.floor(Math.min(P,D,F))-2);q<=Math.min(i-1,Math.max(P,D,F)+2);q++){let Z=((q+.5-P)*(B-I)-(F-P)*(W+.5-I))/O,Y=((D-P)*(W+.5-I)-(q+.5-P)*(U-I))/O,te=1-Z-Y;if(te<-V||Z<-V||Y<-V)continue;let le=4*(W*i+q),ie=te>=0&&Z>=0&&Y>=0;if(p[le+3]===255&&!ie)continue;let ce=Te=>te*T[A][Te]+Z*T[C][Te]+Y*T[E][Te],me;if(_){let Te=ce(0),ue=ce(1),Ge=ce(5),Be=H0*e.s,bt,dt,mt;if(l)bt=Math.atan2(Te-Math.sign(Te)*w,Ge-e.hips.z)/(2*Math.PI)*k0.leg,dt=(e.hips.y-ue)/Be,mt=(ce(3)-t.end)*(e.hips.y-b);else if(ce(4)>.5){let[ft,Lt]=x[Te<0?1:0],J=ft,Rt=N.set(Te,ue,Ge).sub(ft.a).dot(ft.d),ct=0;Rt>ft.long&&(J=Lt,ct=ft.long,Rt=Math.max(0,N.set(Te,ue,Ge).sub(Lt.a).dot(Lt.d))),bt=Math.atan2(N.dot(J.u),N.dot(J.v))/(2*Math.PI)*k0.arm,dt=(ct+Rt)/Be,mt=(ce(3)-t.sleeve)*v[0][2]}else bt=G0(Te,R(ue))/Be,dt=(e.waist-ue)/Be,mt=t.hem-ue;me=_(bt,dt),mt>-.011*e.s/.16&&mt<9&&(me=me.map(ft=>ft*(mt>-.0085*e.s/.16?.9:.66)))}else if(l||ce(4)>.5)me=S(ce(3));else{let Te=g[H],ue=Wn(Math.round((ce(0)/e.s*(H?-1:1)+1.5)*h),0,Te.width-1),Ge=Wn(Math.round((e.top-ce(1))/e.s*h),0,Te.height-1),Be=4*(Ge*Te.width+ue);me=[Te.data[Be],Te.data[Be+1],Te.data[Be+2]]}let xe=.965+.05*xh(le)+.012*((q+W)%4<2?1:-1);for(let Te=0;Te<3;Te++)p[le+Te]=me[Te]*xe;p[le+3]=ie?255:254}}for(let M=3;M<p.length;M+=4)p[M]=255;u.putImageData(d,0,0);let L=new fi(f);return L.colorSpace=St,L.flipY=!1,L.anisotropy=4,L}function z0(n,e=512,t=256){let i=yd(e,t),s=i.getContext("2d");n(s,e,t);let r=new fi(i);return r.colorSpace=St,r.anisotropy=4,r}var iT={cloth:{roughness:.84},fur:{roughness:1},leather:{roughness:.55},metal:{roughness:.32,metalness:.75},glow:{roughness:.5,emissiveIntensity:.8}};function sr(n,e,t,{small:i=!1,draft:s=!1}={}){let r=B0(n,t),o=[t.top,t.bottom].map(M=>M?.geometry.index),{skeleton:a,bindMatrix:c}=t.top,l=[],h=[],f=s?512:i?1024:2048;for(let[M,A]of[[t.top,e.top],[t.bottom,e.legs&&(e.legs.pattern?e.legs:{legs:e.legs})]])if(M&&A){let C=nT(M,r,A,A.front||A.pattern&&!A.leg?f:Math.min(f,1024));l.push(C),Object.assign(M.material,{map:C}),M.material.color.set(16777215),A.metal&&Object.assign(M.material,{metalness:A.metal,roughness:.5}),M.material.needsUpdate=!0}t.shoes&&e.shoes&&(t.shoes.material.color.set(e.shoes),t.shoes.material.map=null,t.shoes.material.needsUpdate=!0);let u=e.extras.map(({make:M,color:A,kind:C="cloth",draw:E,cloth:P,size:I,name:D,sheer:U})=>{let F=M(r),B=new et,[O,V]=tT(F,r,t);B.setIndex(F.index),B.setAttribute("position",new ut(F.p,3)),B.setAttribute("uv",new ut(F.uv,2)),B.setAttribute("skinIndex",new Ee(O,4)),B.setAttribute("skinWeight",new Ee(V,4)),B.setAttribute("normal",new Ee(new Float32Array(F.p.length),3));let H=ri(new wt({side:_t,color:E||P?"#ffffff":A,...iT[C]}));if(U&&Object.assign(H,{transparent:!0,opacity:U,depthWrite:!1}),C==="glow"&&H.emissive.set(A),P){let Z=P(),Y=V0(Z),te=H0*r.s,le=Z.long/te,ie=F.p.length/6,ce=Math.floor(ie/(ge+1))*(ge+1),me=0;for(let ue=0;ue<ge;ue++)me+=Math.hypot(F.p[3*(ce+ue)],F.p[3*(ce+ue)+2]-r.hips.z)/ge;let xe=2*Math.round(Math.PI*me/te),Te=ue=>Z.wide?G0(Z.wide*Math.sin(2*Math.PI*ue),Z.wide)/te:ue*xe;H.color.set("#ffffff"),H.map=z0((ue,Ge,Be)=>{let bt=ue.createImageData(Ge,Be),dt=bt.data;for(let mt=0,ft=0;mt<Be;mt++)for(let Lt=0;Lt<Ge;Lt++,ft+=4){let J=Y(Te(Lt/Ge),Z.from/te+(mt+.5)/Be*le),Rt=(1-mt/Be)*Z.long,ct=(.965+.05*xh(ft)+.012*((Lt+mt)%4<2?1:-1))*(Rt<.0085*r.s/.16?.9:Rt<.011*r.s/.16?.66:1);dt[ft]=J[0]*ct,dt[ft+1]=J[1]*ct,dt[ft+2]=J[2]*ct,dt[ft+3]=255}ue.putImageData(bt,0,0)},...I.map(ue=>s?ue/2:ue)),H.map.wrapS=Bn,l.push(H.map)}E&&(H.map=z0(E),l.push(H.map));let W=new Ot(B,H);W.name="mesh_costume-"+D,W.frustumCulled=!1,W.bind(a,c);let q={mesh:W,make:M,part:F,rest:Float32Array.from(F.p),swing:F.hinge&&{x:0,z:0,vx:0,vz:0}};return y(q),h.push(W),q}),d=u.find(M=>M.part.rule==="skirt"&&!M.part.tight&&M.part.index.length>ge*18*3)?.part;if(d){for(let[M,A,C]of[[t.top,-9,d.y0-.1*r.s],[e.cut?null:t.bottom,d.y1<r.joint("LeftLeg").y-.5*r.s?d.y1-.15*r.s:d.y1+.2*r.s,9]])if(M){let E=M.geometry,P=E.attributes.position,I=E.index.array,D=[];for(let U=0;U<I.length;U+=3)[0,1,2].every(B=>{let O=P.getY(I[U+B]);return O>A&&O<C&&Math.abs(r.armOf(E.attributes,I[U+B]))<.35})||D.push(I[U],I[U+1],I[U+2]);E.setIndex(new Ee(new I.constructor(D),1))}}let p,_=()=>{p=null;for(let M of u)M.fly=null},g=M=>{let A=u.filter(I=>I.part.ribbon);if(!A.length)return;if(!p){p=O0({index:r.index,skeleton:a},r.obstacles());for(let I of A){for(let D of I.part.ribbon.path)for(let[U]of D.bones)p.names.add(U);I.fly=F0(I.part.ribbon,{index:r.index,skeleton:a},p)}}let C=a.bones[r.index.get("Hips")],E=C.getWorldScale(v).x;p.read(E);let P=0;if(M>0&&m.last)for(let[I,D]of m.last)v.setFromMatrixPosition(a.bones[r.index.get(I)].matrixWorld).divideScalar(E),P=Math.max(P,Math.min(3,v.distanceTo(D)/M)*(I.endsWith("ForeArm")?.4:1));m.last=["Hips","Spine2","LeftForeArm","RightForeArm"].map(I=>[I,new G().setFromMatrixPosition(a.bones[r.index.get(I)].matrixWorld).divideScalar(E)]),m.air=M>0?m.air+(Wn(P*1.7,0,1.5)-m.air)*Math.min(1,M*2.5):0,C.getWorldQuaternion(b).multiply(N("Hips")),w.set(0,0,-1).applyQuaternion(b),w.y=0,w.normalize();for(let I of A)I.fly.move(M,m.air,w,I.mesh.geometry.attributes.position.array),I.mesh.geometry.attributes.position.needsUpdate=!0,I.moved=!0,y(I)},m={air:0,last:null};function y({mesh:M}){jt(M.geometry),sT(M.geometry),nn(M.geometry)}let S=new Ne,b=new Ne,w=new G,v=new G,x=new Map,R=!0,N=M=>(x.has(M)||x.set(M,new Ne().setFromRotationMatrix(new Ue().extractRotation(a.boneInverses[r.index.get(M)]))),x.get(M)),T=M=>{let[A,C]=["Hips",M+"UpLeg"].map(E=>{let P=a.bones[r.index.get(E)];return P.updateWorldMatrix(!0,!1),P.getWorldQuaternion(new Ne).multiply(N(E))});return w.set(0,-1,0).applyQuaternion(A.invert().multiply(C)),En(Math.atan2(w.z,-w.y),.12,.95)};function L(M){let A=T("Left"),C=T("Right");if(Math.abs(A-(M.l??0))+Math.abs(C-(M.r??0))<.002)return;M.l=A,M.r=C;let E=M.mesh.geometry.attributes.position,P=E.array,I=M.rest,D=M.part.tight,U=.35*r.s,F=Math.max(A,C);for(let B=0;B<P.length;B+=3){let O=En(I[B],-U,U),V=En(I[B+2]-r.hips.z,-.5*r.s,.2*r.s),H=Math.max(C+(A-C)*O,.75*F)*V;for(let Y=B;Y<B+3;Y++)P[Y]=I[Y]+H*(D[Y]-I[Y]);let W=Math.min(A,C)*V*(1-En(Math.abs(I[B]),.3*r.s,.75*r.s)),q=M.part.y0-M.part.y1,Z=(M.part.y0-I[B+1])/q;P[B+2]-=W*(1.25*r.s*En(Z,.62,1)+.12*r.s*En(Z,.3,.6))}E.needsUpdate=!0,y(M)}return{meshes:h,textures:l,kit:()=>r,refit(){let M=[t.top,t.bottom].map((A,C)=>{let E=A?.geometry.index;return A?.geometry.setIndex(o[C]),E});r=B0(n,t),x.clear(),R=!0,_();for(let A of u)A.l=A.r=0,A.part=A.make(r),A.rest.set(A.part.p),A.mesh.geometry.attributes.position.array.set(A.rest),A.mesh.geometry.attributes.position.needsUpdate=!0,y(A);[t.top,t.bottom].forEach((A,C)=>A?.geometry.setIndex(M[C]))},flow(M){for(let A of u)A.part.tight&&L(A);g(M);for(let A of u)if(A.swing){let{hinge:C}=A.part,E=A.swing,P=a.bones[r.index.get(C.bone)];P.updateWorldMatrix(!0,!1),P.getWorldQuaternion(b);let I=P.getWorldScale(v).x;v.setFromMatrixPosition(P.matrixWorld).divideScalar(I),S.copy(b).multiply(N(C.bone)).invert(),w.set(0,-1,0);let D=0;if(M>0&&E.last){let q=v.clone().sub(E.last).divideScalar(M).clampLength(0,3);D=q.length(),w.addScaledVector(q,-.42)}E.air=M>0?(E.air||0)+(D-(E.air||0))*Math.min(1,M*4):0,E.last=(E.last||new G).copy(v),w.applyQuaternion(S);let U=Math.min(.5,.75*E.air)*(.8+.2*Math.sin((E.time||0)*9)),F=Math.max(.15,-w.y),B=Wn(Math.max(0,Math.atan2(-w.z,F))+U,0,1.25),O=Wn(Math.atan2(w.x,F),-.6,.6);if(!(M>0)||M>.2)E.x=B,E.z=O,E.vx=E.vz=0,E.time=0;else{E.time=(E.time||0)+M;let q=C.wag?C.wag*Math.sin(E.time*5):0,Z=Math.ceil(M*90),Y=M/Z;for(let te=0;te<Z;te++)E.vx+=((B-E.x)*46-E.vx*7)*Y,E.vz+=((O+q-E.z)*46-E.vz*7)*Y,E.x+=E.vx*Y,E.z+=E.vz*Y;E.x=Wn(E.x,-.02,1.3)}if(Math.abs(E.x-(E.sx??9))+Math.abs(E.z-(E.sz??9))<8e-4)continue;E.sx=E.x,E.sz=E.z;let V=A.mesh.geometry.attributes.position,H=V.array,W=A.rest;for(let q=0;q<H.length;q+=3){let Z=C.y-W[q+1];if(Z<=0){H[q]=W[q],H[q+1]=W[q+1],H[q+2]=W[q+2];continue}let Y=Math.min(1,.7+.9*Z/C.drop),te=E.x*Y,le=E.z*Y,ie=W[q+2]-C.z,ce=Z*Math.cos(te),me=-Z*Math.sin(te)+ie;H[q]=W[q]+ce*Math.sin(le),H[q+1]=C.y-ce*Math.cos(le),H[q+2]=C.z+me}V.needsUpdate=!0,y(A)}},play(M,A,C){let E=M-this.time;E<0&&A>0&&(E+=A),this.time=M,!(C&&E===0&&!R)&&(R=!1,this.flow(C&&E>0&&E<=.2?E:0))},rest(){for(let M of u)M.part.tight&&(M.l||M.r)&&(M.l=M.r=0,M.mesh.geometry.attributes.position.array.set(M.rest),M.mesh.geometry.attributes.position.needsUpdate=!0,y(M));for(let M of u)M.moved&&(M.moved=!1,M.fly?.forget(),M.mesh.geometry.attributes.position.array.set(M.rest),M.mesh.geometry.attributes.position.needsUpdate=!0,y(M));for(let M of u)M.swing&&(M.mesh.geometry.attributes.position.array.set(M.rest),M.mesh.geometry.attributes.position.needsUpdate=!0,M.swing.sx=9,y(M))},dispose(){for(let M of l)M.dispose();for(let M of h)M.geometry.dispose(),M.material.dispose()}}}function sT(n){let{position:e,normal:t}=n.attributes,i=n.userData.twins??=(()=>{let s=new Map,r=[];for(let o=0;o<e.count;o++){let a=[e.getX(o),e.getY(o),e.getZ(o)].map(c=>Math.round(c*2e5)).join();s.has(a)?r.push([s.get(a),o]):s.set(a,o)}return r})();for(let[s,r]of i){let o=t.getX(s)+t.getX(r),a=t.getY(s)+t.getY(r),c=t.getZ(s)+t.getZ(r),l=Math.hypot(o,a,c)||1;t.setXYZ(s,o/l,a/l,c/l)}for(let[s,r]of i)t.setXYZ(r,t.getX(s),t.getY(s),t.getZ(s));t.needsUpdate=!0}var rT="body,sweater-print,jeans-straight,sneakers-white";async function X0(n,e,t,i){let s=e.id+e.suffix,r=n.sliders,{model:o}=n,{parts:a,deltas:c,stride:l,seam:h}=sd(await An(s+".costume"),s,r,rT),f=o.getObjectByName("mesh_body"),u=o.getObjectByName("mesh_head").geometry.attributes;if(h.some(([,M])=>M>=u.position.count))throw Error("Wrong head");for(let M of[...o.children])(i?/^mesh_(tee-|leggings-|base-shorts|shorts-|jeans-)/:/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-|sneakers-)/).test(M.name)&&(M.removeFromParent(),(n.unworn??=new Set).add(M.geometry));let d=M=>ri(new wt({side:_t,roughness:M})),p=[f.material,d(.84),d(.86),d(.6)];if(i)return oT(n,e,{parts:a,deltas:c,stride:l,controls:r,old:f,materials:p,design:i});let _=a.map((M,A)=>{let C=M.geo=new et,{index:E,p:P,normal:I,uv:D,bone:U,weight:F}=M;C.setIndex(new Ee(E,1)),C.setAttribute("position",new Ee(P.slice(),3)),C.setAttribute("normal",new Ee(I.slice(),3)),Zs(C,P,I),C.setAttribute("uv",new Ee(D,2)),C.setAttribute("skinIndex",new Ee(new Uint16Array(U),4)),C.setAttribute("skinWeight",new Ee(F,4,!0));let B=new Ot(C,p[A]);return B.name="mesh_"+M.id,B.frustumCulled=!1,B.bind(f.skeleton,f.bindMatrix),o.add(B),n.addSurface(B),B}),[g,m,y,S]=_,b=g.geometry.attributes;for(let[M,A]of h)for(let C of["skinIndex","skinWeight"])for(let E=0;E<4;E++)b[C].setComponent(M,E,u[C].getComponent(A,E));let w=M=>[0,1,2].map(A=>Math.round(u.position.getComponent(M,A)*2e4)).join(),v=new Map;for(let[M,A]of h)(v.get(w(A))??v.set(w(A),[]).get(w(A))).push([1,3*M]);for(let M=0;M<u.position.count;M++)v.get(w(M))?.push([0,3*M]);let x=[...v.values()],R=n.fit,N=n.dispose,T,L;n.fit=M=>{R(M);let A=JSON.stringify([M,n.portrait]);if(A===T)return;T=A,M=ms(M);let C=[],E=1+(M.height||0)*75e-5;r.forEach((P,I)=>{let D=M[P];D&&C.push([(2*I+ +(D>0))*l,Math.abs(D)/2e6])});for(let{geo:P,p:I,start:D}of a){let U=P.attributes.position;if(gs(U.array,I,c,D,C,E),U===b.position)for(let[F,B]of h)U.copyAt(F,u.position,B);U.needsUpdate=!0,jt(P),nn(P),U===b.position&&Ai(x,u.normal.array,b.normal.array)}Ks(m.geometry,y.geometry,E),L?.refit(),n.refreshSeat()},n.fit({}),L=sr(n,Ca[t],{top:m,bottom:y,shoes:S,body:g,head:o.getObjectByName("mesh_head"),hair:o.children.find(M=>M.name.startsWith("mesh_hair-"))},{small:!!e.suffix});for(let M of L.meshes)o.add(M),n.addSurface(M);return n.costume=L,n.dispose=()=>{for(let M of L.textures)M.dispose();N()},n}function W0(n,e,t){let{position:i,normal:s}=n.attributes;if(e)for(let r=0;r<i.count;r++){let o=e*t[r]*(s.getX(r)*i.getX(r)<0&&t.legs?.3:1);i.setXYZ(r,i.getX(r)+o*s.getX(r),i.getY(r)+.4*o*s.getY(r),i.getZ(r)+o*s.getZ(r))}}var _d=se.smoothstep;function oT(n,e,{parts:t,deltas:i,stride:s,controls:r,old:o,materials:a,design:c}){let{model:l}=n,{skeleton:h,bindMatrix:f}=o,u=new Map(h.bones.map((U,F)=>[U.name,F])),d=t.slice(0,3).map(U=>{let F=U.geo=new et,{index:B,p:O,normal:V,uv:H,bone:W,weight:q}=U;return F.setIndex(new Ee(B,1)),F.setAttribute("position",new Ee(O.slice(),3)),F.setAttribute("normal",new Ee(V.slice(),3)),Zs(F,O,V),F.setAttribute("uv",new Ee(H,2)),F.setAttribute("skinIndex",new Ee(new Uint16Array(W),4)),F.setAttribute("skinWeight",new Ee(q,4,!0)),F}),p=(U,F)=>{let B=new Ot(U,a[F]);return B.name="mesh_"+t[F].id,B.frustumCulled=!1,B.bind(h,f),l.add(B),n.addSurface(B),B},_=l.children.find(U=>U.name.startsWith("mesh_sneakers-")),g=o.geometry.index,m=[null,d[1],d[2]],y=U=>new G().setFromMatrixPosition(h.boneInverses[u.get(U)].clone().invert()),S=h.bones.map(U=>{for(let F=U;F;F=F.parent){let B=/^(Left|Right)(Arm|ForeArm|Hand)/.exec(F.name);if(B)return B[1]==="Left"?1:-1}return 0});function b(U){let{position:F,skinIndex:B,skinWeight:O}=U.attributes,V=new G,H=y("Hips").y,W=y("LeftFoot").y,q=["Left","Right"].map(Z=>{let Y=y(Z+"Arm"),te=y(Z+"Hand").sub(Y);return[Y,te.divideScalar(te.lengthSq())]});return Array.from({length:F.count},(Z,Y)=>{let te=0;for(let ce=0;ce<4;ce++)te+=S[B.getComponent(Y,ce)]*O.getComponent(Y,ce);let[le,ie]=q[te<0?1:0];return{arm:Math.abs(te)>.5?V.fromBufferAttribute(F,Y).sub(le).dot(ie):-1,leg:(H-F.getY(Y))/(H-W),y:F.getY(Y)}})}let w=n.fit,v=n.applyStyle,x=n.dispose,R=U=>1+(U.height||0)*75e-5,N={},T,L,M=[],A=[],C,E,P;function I(){let U=[],F=R(N);r.forEach((Y,te)=>{let le=N[Y];le&&U.push([(2*te+ +(le>0))*s,Math.abs(le)/2e6])});for(let{geo:Y,p:te,start:le}of t.slice(1,3))gs(Y.attributes.position.array,te,i,le,U,F),Y.attributes.position.needsUpdate=!0,jt(Y),nn(Y);let[,B,O]=m,V=B.boundingBox.max.y,H=O.boundingBox.max.y,W=[b(B),b(O)],q=W[0].map(Y=>Y.arm>=0?_d(Y.arm,.08,.32):_d(V-Y.y,.12*F,.36*F)),Z=W[1].map(Y=>_d(H-Y.y,.02*F,.2*F));Z.legs=!0,W0(B,.03*E.loose*F,q),W0(O,.022*E.loose*F,Z),E.loose&&(jt(B),jt(O),nn(B),nn(O)),Ks(B,O,F)}function D(U,F){for(let ue of[...M,...C?.meshes||[]])ue.removeFromParent(),n.removeSurface(ue),ue.geometry.dispose();C?.dispose(),M=[],E=R0(U),I();let[,B,O]=m,{sleeve:V,hem:H,legs:W}=E.cut,q=b(B),Z=b(O),Y=H==null||H>=1?null:se.lerp(O.boundingBox.max.y-.03*R(N),B.boundingBox.min.y,H);A=[Aa(B,[q.map(ue=>ue.arm<0?.5:V-ue.arm),...Y==null?[]:[q.map(ue=>ue.arm<0?ue.y-Y:1)]]),Aa(O,[Z.map(ue=>W-ue.leg)])],M=A.map((ue,Ge)=>p(ue.geo,Ge+1));let te=b(o.geometry),le=g.array,ie=[],ce=Math.min(V,1),me=Math.min(W,.99),xe=ue=>{let Ge=te[ue];return Ge.arm>.02?Ge.arm<ce-.09:Ge.arm<0&&Ge.leg>.02&&Ge.leg<me-.09};for(let ue=0;ue<le.length;ue+=3)xe(le[ue])&&xe(le[ue+1])&&xe(le[ue+2])||ie.push(le[ue],le[ue+1],le[ue+2]);P=new Ee(new le.constructor(ie),1),o.geometry.setIndex(P),_.material.color.set(U.shoes);let Te={...E,shoes:null,top:{...E.top,sleeve:V,hem:Y??-9},legs:{...E.legs,leg:!0,end:W}};C=sr(n,Te,{top:M[0],bottom:M[1],shoes:_,body:o,head:l.getObjectByName("mesh_head"),hair:l.children.find(ue=>ue.name.startsWith("mesh_hair-"))},{small:!!e.suffix,draft:F});for(let ue of C.meshes)l.add(ue),n.addSurface(ue);n.costume=C,n.refreshSeat()}return n.fit=U=>{o.geometry.setIndex(g),w(U),P&&o.geometry.setIndex(P);let F=JSON.stringify([U,n.portrait]);if(F!==T&&(T=F,N=ms(U),!!E)){I();for(let B of A)B.follow();C.refit(),n.refreshSeat()}},n.applyStyle=U=>{v(U);let F=JSON.stringify([U.design,!!n.draft]);!U.design||F===L||(L=F,D(U.design,!!n.draft))},n.dispose=()=>{for(let U of C?.textures||[])U.dispose();for(let U of m)U?.dispose();x()},n.designed=!0,n.fit({}),n.applyStyle({design:c}),n}function q0(n,e,{small:t=!1}={}){let{model:i}=n,s=E=>i.children.find(P=>P.name.startsWith("mesh_"+E)),r=s("body"),o=s("base-top"),a=s("shorts-denim"),c=s("sneakers-"),l=o.geometry,{bones:h,boneInverses:f}=r.skeleton,d=(E=>new G().setFromMatrixPosition(f[h.findIndex(P=>P.name===E)].clone().invert()))("LeftArm"),p=d.x,_=h.map(E=>{for(let P=E;P;P=P.parent)if(/^(Left|Right)(Arm|ForeArm|Hand)/.test(P.name))return 1;return 0}),g=(E,P)=>d.y-e.edge*p+.1*p*se.smoothstep(P,0,.5*p)*(1-.45*Math.exp(-((E/(.16*p))**2)))+.11*p*se.smoothstep(-P,.05*p,.4*p),m=E=>{let P=E.attributes.position;return Array.from({length:P.count},(I,D)=>g(P.getX(D),P.getZ(D))-P.getY(D))},y=Aa(l,[m(l)]);o.geometry=y.geo;let S=r.geometry,b=S.attributes.position,w=m(S),v=l.boundingBox.min.y+.1,x=n.wholeSkin,R=[],N=E=>{let P=0;for(let I=0;I<4;I++)P+=_[S.attributes.skinIndex.getComponent(E,I)]*S.attributes.skinWeight.getComponent(E,I);return P<.12&&w[E]>.045&&b.getY(E)>v};for(let E=0;E<x.length;E+=3)N(x[E])&&N(x[E+1])&&N(x[E+2])||R.push(x[E],x[E+1],x[E+2]);S.setIndex(new Ee(new x.constructor(R),1));let T=sr(n,{...e,cut:!0},{top:o,bottom:a,shoes:c,body:r,head:s("head"),hair:s("hair-")},{small:t});for(let E of T.meshes)i.add(E),n.addSurface(E);n.costume=T;let L=n.fit,M=n.applyStyle,A=n.dispose,C;return n.fit=E=>{L(E);let P=JSON.stringify([E,n.portrait]);P!==C&&(C=P,y.follow(),T.refit(),n.refreshSeat())},n.applyStyle=E=>{M(E),o.material.color.set(16777215),a.material.color.set(e.under)},n.dispose=()=>{for(let E of T.textures)E.dispose();l.dispose(),A()},n.applyStyle({}),n.fit({}),n}var La=19158,Na=13380,K0=1e4;function J0(n,e){let t=()=>{throw Error("Invalid "+e)},i=n.subarray(0,65536).indexOf(10);i<=0&&t();let s=JSON.parse(new TextDecoder().decode(n.subarray(0,i)));s?.version!==1&&t();let r=i+1;return{meta:s,fail:t,done:()=>r===n.length||t(),take(o,a){let c=o.BYTES_PER_ELEMENT*a;(!Number.isSafeInteger(a)||a<0||r+c>n.length)&&t();let l=new o(Uint8Array.from(n.subarray(r,r+c)).buffer);return r+=c,l}}}var $0=(n,e)=>{for(let t=0;t<e.length;t+=4)if(e[t]+e[t+1]+e[t+2]+e[t+3]!==65535)return!1;return n.every(t=>t<112)};function aT(n,e,t){let{meta:i,fail:s,take:r,done:o}=J0(n,"figure");(i.id!==e||i.vertices!==La||i.controls?.join()!==t.join()||i.skins?.length!==2)&&s();let a=3*La,c=u=>{let d=r(Uint8Array,2*a);for(let p=0,_=0;p<3;p++){let g=0;for(let m=p;m<a;m+=3,_++)g+=(d[_]|d[a+_]<<8)<<16>>16,u[m]=g}return u},l=c(new Float32Array(a)).map(u=>u/K0),h=i.skins.map(({vertices:u,indices:d,seam:p})=>{let _={index:r(Uint16Array,d),owner:r(Uint16Array,u),uv:r(Float32Array,2*u),bone:r(Uint8Array,4*u),weight:r(Uint16Array,4*u),seam:p};return(d%3||_.index.some(g=>g>=u)||_.owner.some(g=>g>=Na)||!$0(_.bone,_.weight)||!(p?.length>=20)||p.some(([g])=>!(g>=0&&g<u)))&&s(),_}),f=new Int16Array(2*t.length*a);for(let u=0;u<2*t.length;u++)c(f.subarray(u*a,(u+1)*a));return o(),{base:l,skins:h,deltas:f,stride:a}}var lT=7e4,cT=new Set(["top","bottom","dress","shoes","hat","mask","gloves"]);function yh(n,e){let{meta:t,fail:i,take:s,done:r}=J0(n,"outfit"),o=f=>typeof f=="string"&&f.length<200;(t.id!==e||!Array.isArray(t.parts)||!t.parts.length||t.parts.length>12)&&i(),(!o(t.label)||!Array.isArray(t.credits)||t.credits.some(f=>![f.name,f.author,f.license].every(o)))&&i();let a=s(Uint16Array,t.hidden),c=s(Uint16Array,t.pressed);[a,c].some(f=>f.some(u=>u>=Na))&&i();let l=t.parts.map(f=>{let{points:u,vertices:d,indices:p}=f;(!o(f.name)||!/^[\w.-]+$/.test(f.name)||!cT.has(f.slot)||!(u>2)||!(d>=u)||d>65535||!(p>0)||p%3||p>3*lT)&&i(),(f.scale?.length!==3||f.scale.some(([g,m,y])=>!(g>=0&&g<La&&m>=0&&m<La&&y>=0&&y<9)))&&i(),f.color!=null&&!/^#[0-9a-f]{6}$/i.test(f.color)&&i();let _={...f,on:s(Uint16Array,3*u),share:s(Float32Array,3*u),offset:s(Float32Array,3*u),bone:s(Uint8Array,4*u),weight:s(Uint16Array,4*u),owner:s(Uint16Array,d),uv:s(Float32Array,2*d),index:s(Uint16Array,p)};return(_.on.some(g=>g>=La)||_.owner.some(g=>g>=u)||_.index.some(g=>g>=d)||!$0(_.bone,_.weight)||![_.share,_.offset,_.uv].every(g=>g.every(Number.isFinite)))&&i(),_}),h=l.map(f=>({map:f.map&&s(Uint8Array,f.map),normal:f.normal&&s(Uint8Array,f.normal)}));return r(),{meta:t,hidden:a,pressed:c,parts:l,images:h}}function hT({on:n,share:e,offset:t,scale:i},s,r=new Float32Array(n.length)){let o=i.map(([a,c,l],h)=>l?Math.abs(s[3*a+h]-s[3*c+h])/l:1);for(let a=0;a<n.length;a+=3)for(let c=0;c<3;c++)r[a+c]=s[3*n[a]+c]*e[a]+s[3*n[a+1]+c]*e[a+1]+s[3*n[a+2]+c]*e[a+2]+t[a+c]*o[c];return r}function Y0(n,e,t,i,s){s.fill(0);for(let r=0;r<t.length;r+=3){let o=3*e[t[r]],a=3*e[t[r+1]],c=3*e[t[r+2]],l=n[a]-n[o],h=n[a+1]-n[o+1],f=n[a+2]-n[o+2],u=n[c]-n[o],d=n[c+1]-n[o+1],p=n[c+2]-n[o+2],_=h*p-f*d,g=f*u-l*p,m=l*d-h*u;for(let y of[o,a,c])s[y]+=_,s[y+1]+=g,s[y+2]+=m}for(let r=0;r<e.length;r++){let o=3*e[r],a=Math.hypot(s[o],s[o+1],s[o+2])||1;i[3*r]=s[o]/a,i[3*r+1]=s[o+1]/a,i[3*r+2]=s[o+2]/a}}async function j0(n,e,t){let i={colorSpaceConversion:"none",premultiplyAlpha:"none"},s=await createImageBitmap(new Blob([n],{type:"image/webp"}),i);if(s.width>e){let o=await createImageBitmap(s,{...i,resizeWidth:e,resizeHeight:e,resizeQuality:"high"});s.close(),s=o}let r=new zt(s);return r.flipY=!1,r.wrapS=r.wrapT=Bn,r.anisotropy=4,t&&(r.colorSpace=St),r.needsUpdate=!0,r}var Z0=(n,e,t)=>{let i=new n.constructor(t.length*e);for(let s=0;s<t.length;s++)for(let r=0;r<e;r++)i[e*s+r]=n[e*t[s]+r];return i};function uT(n,e){let t=0,i=0;for(let a=0;a<n.length;a+=3)t+=n[a],i+=n[a+2];t/=n.length/3,i/=n.length/3;let s=24,r=new Float32Array(s).fill(1/0),o=(a,c)=>(Math.round(Math.atan2(a-t,c-i)/Math.PI*s/2)+s)%s;for(let a=0;a<n.length;a+=3){let c=o(n[a],n[a+2]);r[c]=Math.min(r[c],n[a+1])}return Uint8Array.from({length:e.length/3},(a,c)=>+(e[3*c+1]<r[o(e[3*c],e[3*c+2])]+.012))}async function Md(n,e,t,i=[]){let{model:s,sliders:r}=n,o=!!e.suffix,a=W=>s.children.find(q=>q.name.startsWith("mesh_"+W)),{base:c,skins:l,deltas:h,stride:f}=aT(await An(e.id+".figure"),e.id,r),u=a("body"),d=a("head"),p=a("hair-"),_=d.geometry.attributes,g=l[o?1:0],{skeleton:m,bindMatrix:y}=u;if(g.seam.some(([,W])=>!(W<_.position.count)))throw Error("Wrong head");let S=await Promise.all(t.parts.map(async(W,q)=>{let{map:Z,normal:Y}=t.images[q];return{map:Z?await j0(Z,o?512:1024,!0):null,normalMap:Y&&!o?await j0(Y,1024):null}})),b=t.parts.some(W=>W.slot==="shoes");for(let W of[...s.children])(/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-)/.test(W.name)||b&&/^mesh_sneakers-/.test(W.name))&&(W.removeFromParent(),(n.unworn??=new Set).add(W.geometry));let w=(W,{index:q,owner:Z,uv:Y,bone:te,weight:le},ie)=>{let ce=new et;ce.setIndex(new Ee(q,1)),ce.setAttribute("position",new Ee(new Float32Array(3*Z.length),3)),ce.setAttribute("normal",new Ee(new Float32Array(3*Z.length),3)),ce.setAttribute("uv",new Ee(Y,2)),ce.setAttribute("skinIndex",new Ee(new Uint16Array(te),4)),ce.setAttribute("skinWeight",new Ee(le,4,!0));let me=new Ot(ce,ie);return me.name=W,me.frustumCulled=!1,me.bind(m,y),s.add(me),n.addSurface(me),me},v=new Uint8Array(Na),x=new Uint8Array(Na),R=[];for(let W of t.hidden)v[W]=1;for(let W of t.pressed)x[W]=1;for(let W=0;W<g.index.length;W+=3){let q=[0,1,2].map(Z=>g.index[W+Z]);q.every(Z=>v[g.owner[Z]])||R.push(...q)}let N=w("mesh_body",g,u.material),T=new Ee(Uint16Array.from(R),1),L=t.parts.map((W,q)=>{let Z=ri(new wt({side:_t,color:W.color||"#ffffff",roughness:W.roughness??.85,metalness:W.metalness??0,...S[q],alphaTest:W.alpha?.4:0})),Y=w("mesh_"+(W.slot==="shoes"?"shoes-":"wear-")+W.name,{index:W.index,owner:W.owner,uv:W.uv,bone:Z0(W.bone,4,W.owner),weight:Z0(W.weight,4,W.owner)},Z);return{p:W,mesh:Y,points:new Float32Array(W.on.length),sums:new Float32Array(W.on.length)}}),M=N.geometry.attributes,A=W=>[0,1,2].map(q=>Math.round(_.position.getComponent(W,q)*2e4)).join(),C=new Map;for(let[W,q]of g.seam)for(let Z of["skinIndex","skinWeight"])for(let Y=0;Y<4;Y++)M[Z].setComponent(W,Y,_[Z].getComponent(q,Y));for(let[W,q]of g.seam)(C.get(A(q))??C.set(A(q),[]).get(A(q))).push([1,3*W]);for(let W=0;W<_.position.count;W++)C.get(A(W))?.push([0,3*W]);let E=[...C.values()],P=new Float32Array(f),I=new Float32Array(3*Na),D=n.fit,U=n.dispose,F=L.find(W=>W.p.slot==="hat"),B=p?.geometry.index,O,V;n.fit=W=>{D(W);let q=JSON.stringify([W,n.portrait]);if(q===O)return;O=q,W=ms(W);let Z=[],Y=1+(W.height||0)*75e-5;r.forEach((ie,ce)=>{let me=W[ie];me&&Z.push([(2*ce+ +(me>0))*f,Math.abs(me)/(100*K0)])}),gs(P,c,h,0,Z,Y);let te=M.position.array,le=M.normal.array;Y0(P,g.owner,g.index,le,I),g.owner.forEach((ie,ce)=>{let me=x[ie]*.004;for(let xe=0;xe<3;xe++)te[3*ce+xe]=P[3*ie+xe]-me*le[3*ce+xe]});for(let[ie,ce]of g.seam)M.position.copyAt(ie,_.position,ce);Ai(E,_.normal.array,le),M.position.needsUpdate=M.normal.needsUpdate=!0,nn(N.geometry);for(let ie of L){let ce=ie.mesh.geometry,{position:me,normal:xe}=ce.attributes;hT(ie.p,P,ie.points),ie.p.owner.forEach((Te,ue)=>{for(let Ge=0;Ge<3;Ge++)me.array[3*ue+Ge]=ie.points[3*Te+Ge]}),Y0(ie.points,ie.p.owner,ie.p.index,xe.array,ie.sums),me.needsUpdate=xe.needsUpdate=!0,nn(ce)}if(p&&F){let ie=uT(F.points,p.geometry.attributes.position.array),ce=B.array,me=[];for(let xe=0;xe<ce.length;xe+=3)ie[ce[xe]]&&ie[ce[xe+1]]&&ie[ce[xe+2]]&&me.push(ce[xe],ce[xe+1],ce[xe+2]);p.geometry.setIndex(new Ee(new ce.constructor(me),1))}V?.refit(),n.refreshSeat()},p&&t.meta.hair==="none"&&(p.visible=!1),n.fit({}),N.geometry.setIndex(T);let H=(...W)=>L.find(q=>W.includes(q.p.slot))?.mesh;V=sr(n,{extras:i},{top:H("top","dress"),bottom:H("bottom"),body:N,head:d,hair:p},{small:o});for(let W of V.meshes)s.add(W),n.addSurface(W);return n.costume=V,n.wearing=t.meta,n.dispose=()=>{for(let W of V.textures)W.dispose();U()},n}var fT=()=>typeof location<"u"&&["127.0.0.1","localhost"].includes(location.hostname),dT=fT()?"library/":"https://buicongnguyen.github.io/human-studio-outfits/",pT=/^library:([a-z0-9][a-z0-9-]{0,39})$/,mT=8e6,_h=n=>pT.exec(typeof n=="string"?n:"")?.[1]??null;var Q0;var gT=async()=>{try{return await caches.open("outfits")}catch{return null}},bd=n=>dT+n+".outfit";async function ex(n,e){let t=await n.arrayBuffer();if(t.byteLength>mT)throw Error("Outfit too large");let i=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());return[yh(i,e),t]}async function tx(n,e){let t=l=>{let h=l.meta.family;if(h!=="both"&&h!==e)throw Error("Outfit for another character");return l},i=await gT(),s=await i?.match(bd(n)).catch(()=>null),r=Q0&&(await Q0.catch(()=>[])).find(l=>l.id===n);if(s&&(!r||s.headers.get("x-hash")===r.hash))try{return t((await ex(s,n))[0])}catch(l){if(l.message==="Outfit for another character")throw l}let o=await fetch(bd(n)+(r?"?v="+r.hash.slice(0,8):""));if(!o.ok)throw Error("Outfit "+n);let[a,c]=await ex(o,n);try{await i?.put(bd(n),new Response(c,{headers:{"content-type":"application/octet-stream","x-hash":r?.hash||""}}))}catch{}return t(a)}function xT(n,e,t,i,s,{gap:r=.0015,deep:o=.016}={}){let a=(m,y)=>new G(m[3*y],m[3*y+1],m[3*y+2]),c=new Qn,l=new G,h=[];for(let m=0;m<i.length;m+=3){let y=[0,1,2].map(b=>a(t,i[m+b])),S=y[0].clone().add(y[1]).add(y[2]).divideScalar(3);h.push({t:y,mid:S,size:Math.max(...y.map(b=>b.distanceTo(S)))+.03})}let f=({x:m,y,z:S})=>{let b=y-s.y,w=Math.abs(m-s.x)<.078;return b>.025||w&&(b>.008||b>-.055&&S<s.z-.012)},u=new Map,d=m=>{let y=m.toArray().map(b=>Math.round(b*1e5)).join();if(u.has(y))return u.get(y);let S=null;if(f(m)){c.direction.copy(m).sub(s).normalize(),c.origin.copy(m).addScaledVector(c.direction,-o);for(let{t:b,mid:w,size:v}of h){if(w.distanceToSquared(m)>v*v||!c.intersectTriangle(...b,!1,l))continue;let x=l.distanceTo(c.origin)-o;x<.03&&(S===null||x>S)&&(S=x)}}return u.set(y,S),S},p=new Map,_=m=>[0,1,2].map(y=>Math.round(n[3*m+y]*1e5)).join();for(let m=0;m<e.length;m+=3){let y=[e[m],e[m+1],e[m+2]],[S,b,w]=y.map(x=>a(n,x)),v=0;for(let x of[S,b,w,S.clone().lerp(b,.5),b.clone().lerp(w,.5),w.clone().lerp(S,.5),S.clone().add(b).add(w).divideScalar(3)]){let R=d(x);R!==null&&(v=Math.max(v,r-R))}v&&y.forEach((x,R)=>{d([S,b,w][R])!==null&&p.set(_(x),Math.max(p.get(_(x))||0,v))})}let g=new Float32Array(n.length);for(let m=0;m<n.length/3;m++){let y=p.get(_(m));if(!y)continue;let S=a(n,m).sub(s).normalize().multiplyScalar(-y);g.set(S.toArray(),3*m)}return g}function nx(n,e){if(!e?.suffix||e.family!=="male"||!n.moveParts)return;let t=a=>n.model.children.find(c=>c.name.startsWith(a))?.geometry,i=t("mesh_head"),s=t("mesh_hair-short"),r=t("mesh_eyes");if(!i||!s||!r)return;let o=r.boundingBox.getCenter(new G);o.x=0,o.z-=.09,n.moveParts({head:xT(i.attributes.position.array,i.index.array,s.attributes.position.array,s.index.array,o)})}var sx={streaks:"Highlights",tips:"Colored tips"};var vd=se.smoothstep,ix=n=>{let e=Math.sin(n*91.7+11.3)*24634.6345;return e-Math.floor(e)},Sd=(n,e)=>{n=(n-Math.floor(n))*e;let t=Math.floor(n),i=n-t;return se.lerp(ix(t+e),ix((t+1)%e+e),i*i*(3-2*i))},yT=n=>vd(.4*Sd(n,61)+.6*Sd(n,227),.5,.68);function rx(n){let{material:e}=n,t=e.map,i=t?.image;if(!i?.data)return null;let{width:s,height:r,data:o}=i,{position:a,uv:c}=n.geometry.attributes,l=n.geometry.index.array,h=new tn().setFromBufferAttribute(a),f=h.getCenter(new G),u=/long/.test(n.name),d=y=>(u?Math.atan2(a.getX(y),a.getZ(y)-f.z):Math.atan2(a.getX(y),a.getY(y)-(h.max.y*.35+h.min.y*.65)))/(2*Math.PI),p={},_=y=>p[y]??=(()=>{let S=new Uint8Array(s*r);for(let b=0;b<l.length;b+=3){let w=[l[b],l[b+1],l[b+2]],[v,x,R]=w,N=c.getX(v)*s,T=c.getY(v)*r,L=c.getX(x)*s,M=c.getY(x)*r,A=c.getX(R)*s,C=c.getY(R)*r,E=(L-N)*(C-T)-(A-N)*(M-T);if(Math.abs(E)<1e-6)continue;let P=w.map(d);for(let D=1;D<3;D++)P[D]+=Math.round(P[0]-P[D]);let I=w.map(D=>(a.getY(D)-h.min.y)/(h.max.y-h.min.y));for(let D=Math.max(0,Math.floor(Math.min(T,M,C))-1);D<=Math.min(r-1,Math.max(T,M,C)+1);D++)for(let U=Math.max(0,Math.floor(Math.min(N,L,A))-1);U<=Math.min(s-1,Math.max(N,L,A)+1);U++){let F=((U+.5-N)*(C-T)-(A-N)*(D+.5-T))/E,B=((L-N)*(D+.5-T)-(U+.5-N)*(M-T))/E,O=1-F-B;if(O<-.08||F<-.08||B<-.08)continue;let V=O*P[0]+F*P[1]+B*P[2],H=O*I[0]+F*I[1]+B*I[2];S[D*s+U]=255*(y==="tips"?1-vd(H+.12*(Sd(V,97)-.5),.16,.5):.88*yT(V)*(1-.35*vd(H,.9,1)))}}return S})(),g,m;return{paint(y,S,b){if(!y)return m=null,g&&(e.map=t,g.dispose(),g=null,e.needsUpdate=!0),b;let w=new Pe(S),v=new Pe,x=Math.max(b.r,b.g,b.b,w.r,w.g,w.b),R=[y,S,b.r,b.g,b.b].join();if(R===m)return v.setRGB(x,x,x);m=R;let N=_(y),T=[..."rgb"].map(M=>[b,w].map((A,C)=>Uint8ClampedArray.from({length:256},(E,P)=>(v.setRGB(C?(P/255)**.62:P/255,0,0,St),v.r*=A[M]/x,Math.round(255*v.convertLinearToSRGB().r))))),L=new Uint8ClampedArray(o.length);for(let M=0,A=0;M<L.length;M+=4,A++){let C=N[A]/255;for(let E=0;E<3;E++){let P=o[M+E],I=T[E][0][P];L[M+E]=I+(T[E][1][P]-I)*C}L[M+3]=o[M+3]}return g?.dispose(),g=t.clone(),g.isDataTexture=!0,g.source=new kn({data:L,width:s,height:r}),g.needsUpdate=!0,e.map=g,e.needsUpdate=!0,v.setRGB(x,x,x)}}}var ox=["jaw","nose","mouth","eyes","brows","lips"],Mh=["skin","hair","brow","iris"];function bh(n){if(![n?.width,n?.length].every(t=>Number.isFinite(t)&&Math.abs(t)<=.065))throw Error("Invalid portrait");let e={width:n.width,length:n.length};for(let t of ox)if(Object.hasOwn(n,t)){if(!Number.isFinite(n[t])||Math.abs(n[t])>1)throw Error("Invalid face measurement");e[t]=n[t]}for(let t of Mh)if(Object.hasOwn(n,t)){if(typeof n[t]!="string"||!/^#[a-f0-9]{6}$/i.test(n[t]))throw Error("Invalid portrait color");e[t]=n[t]}return e}var Qi=(n,e,t)=>Math.min(t,Math.max(e,n)),nt=(n,e,t)=>{let i=Qi((t-n)/(e-n),0,1);return i*i*(3-2*i)},rr=(n,e)=>Math.exp(-n*n-e*e);var ax=(n,e)=>Object.fromEntries(Object.entries(n).map(([t,i])=>[t,Array.isArray(i)?i.map(s=>s*e):i*e])),MT=n=>[(1-n)**3/6,(4-6*n*n+3*n**3)/6,(1+3*n+3*n*n-3*n**3)/6,n**3/6],wd=(n,e,t,i)=>{let s=Qi((n-e)/t,0,i-1),r=Math.floor(s);return MT(s-r).map((o,a)=>[Qi(r+a-1,0,i-1),o])};function bT(n){let e=[];for(let t=0;t<13;t++)for(let i=0;i<6;i++)for(let s=0;s<5;s++){let r=i*18,o=s*43-43,a=t*15.75-81.9,c=nt(15,70,r),l=nt(-45,80,o),h=c*n.arc[t]*(.12+.88*l),f=n.arc[t]*.19*rr((a-30)/32,(r-48)/26)*l;e.push([h,f])}return(t,i,s)=>{let r=0,o=0,a=wd(Math.abs(t),0,18,6),c=wd(i,-81.9,15.75,13),l=wd(s,-43,43,5);for(let[h,f]of a)for(let[u,d]of c)for(let[p,_]of l){let[g,m]=e[(u*6+h)*5+p],y=f*d*_;r+=g*y,o+=m*y}return[Math.sign(t)*r,o]}}function lx(n){let e=bT(n);return(t,i,s,r)=>{let o=Math.abs(t),a=Math.sign(t);if(i>=115||s<-44)return[0,0,0];let c=(1-nt(98,115,i))*nt(12,80,s),[l,h]=e(t,i,s),f=nt(80,122,s),u=rr((i-72)/16,t/34),d=rr((i-38)/15,t/22),p=rr(i/13,(o-32)/24),_=rr((i+13)/13,(o-32)/25),g=1-.96*rr(i/11,(o-32)/19),m=nt(16,45,i),y=1-nt(105,115,i),S=y*nt(-44,-5,s)*(1-nt(72,105,i)*(1-c)),b=rr((i-95)/21,o/48),w=r.startsWith("mesh_brows"),v=l*S*g;v+=f*(n.nose*t/14*d*1.22+n.mouth*t/23*u*1.45+n.eye*a*(o-32)/13*p*1.24);let x=(n.noseY*d+n.lipY*u+n.lips*(i-72)/10*u*1.2)*m*f;x+=f*p*(n.tilt*(o-32)/15+n.lid*Math.tanh(i/4)),x+=(n.brow+n.arch*(1-2*Qi(Math.abs(o-34)/20,0,1)))*(w?1:_*.23*nt(2,12,-i))*f,x+=n.chin*nt(71,99,i)*c*(1-.22*nt(26,58,o));let R=h*S*g+n.tip*.45*b*c;return[v,x*y,R]}}function Td(n,e=2){return .001*Qi(e,0,6)*nt(.054,.099,n)}function cx(n,e,t){let i=n.attributes.position;for(let s=0;s<i.count;s++)i.setY(s,i.getY(s)+Td(i.getY(s)-e,t));i.needsUpdate=!0,n.computeBoundingBox(),n.computeBoundingSphere()}function hx(n,e,t,i){let{position:s,skinIndex:r,skinWeight:o}=n.geometry.attributes,a=n.skeleton.bones.findIndex(g=>g.name==="Head"),c=n.skeleton.bones.findIndex(g=>g.name==="Neck"),l=n.skeleton.bones.findIndex(g=>g.name==="Spine2"),{center:h,spread:f,crown:u,length:d,pulled:p}=t,_=e.eye;for(let g=0;g<s.count;g++){let m=s.getX(g),y=s.getZ(g),S=s.getY(g),b=_-S,w=nt(-.032,-.096,b),v=nt(-.075,.012,b),x=!p&&d<.39,R=x?nt(0,.1,b):0,N=1-.19*R*nt(.075,.14,b),T=p?nt(-.012,-.055,b):0,L=m*(1+(f-1)*v*(p?.22:.85)+.046*T)*N+h*v,M=y+(y-.04)*(.022*w+.015*v)+R*.027*nt(-.042,.05,y),A=x?nt(d-.075,d+.02,b)*nt(.24,.17,d):0,C=L*(1-.1*A),E=M+A*.16*Math.max(0,-.02-M);if(s.setXYZ(g,se.lerp(m,C,i),S+i*(u*w+Td(-b,t.lift)-.008*T*nt(.065,.108,y)),se.lerp(y,E,i)),i>0&&x){let P=_-s.getY(g),I=nt(.069,.205,P),D=nt(.155,.285,P),U=nt(.15,.23,d),F=[0,0,0];for(let O=0;O<4;O++){let V=r.getComponent(g,O);F[V===a?0:V===c?1:2]+=o.getComponent(g,O)}let B=[1-I,I*(1-D),I*D].map((O,V)=>se.lerp(O,F[V],U));r.setXYZW(g,a,c,l,0),o.setXYZW(g,...B,0)}}for(let g of[s,r,o])g.needsUpdate=!0;!p&&d<.39&&ST(n,_,d),n.geometry.computeBoundingSphere(),n.geometry.computeBoundingBox()}function ux(n,e,t){if(e.cover<.1&&!e.pulled)return;let i=new et,s=[],r=[],o=[],a=[],c=[],l=n.model.getObjectByName("mesh_head"),h=l.skeleton,f=h.bones.findIndex(m=>m.name==="Head"),u=72,d=()=>(u=1664525*u+1013904223>>>0)/4294967296,p=e.cover<.1?0:260;for(let m=0;m<p;m++){let y=(m+d())/p,S=Math.floor(32*y),b=32*y-S,w=se.lerp(e.fringe[S],e.fringe[S+1],b);if(w<-.94)continue;let v=(y-.5)*(e.pulled?.132:.116),x=Qi(-w*.065-.003+.009*d(),.01,.06),R=(d()-.5)*.004+.003*Math.sin(16*y),N=(21e-5+d()*88e-5)*(.72+.4*e.cover),T=.6+d()*.9,L=d()*.003;for(let M=0;M<=12;M++){let A=M/12,C=e.pulled?.111:.094,E=C+(x-C)*A,P=v*(.61+.39*Math.sin(A*1.57))+R*Math.sin(A*3.14)+e.center*(1-A),I=.141+(e.pulled?.004:0)-.036*(P/.068)**2-.034*((E-.028)/.07)**2+.003*Math.sin(A*3.14)+L,D=N*(.27+.73*Math.sin(A*2.75))*(1-.96*nt(.56,1,A)),U=s.length/3;for(let F of[-1,1])s.push(P+F*D,n.eye+E+Td(E,e.lift),I-F*D*.25),o.push(T,T,T),a.push(f,0,0,0),c.push(1,0,0,0);M&&r.push(U-2,U,U-1,U-1,U,U+1)}}if(e.pulled)for(let[m,y]of e.curtains.entries()){if(!y)continue;let S=m?1:-1,b=h.bones.findIndex(x=>x.name==="Neck"),w=h.bones.findIndex(x=>x.name==="Spine2"),v=Math.ceil(150*Qi((y-.04)/.05,.28,1));for(let x=0;x<v;x++){let R=d()*6.28,N=d(),T=.55+d()*.65,L=Qi(e.lower*.08,.113,.204)*(.92+.2*d()),M=38e-5+72e-5*d(),A=.012*d(),C=.054+.019*N;for(let E=0;E<=18;E++){let P=E/18,I=-.042+(.042+L)*P,D=nt(-.015,.098,I),U=S*(C+(y*(.54+.55*N)-C)*D+.002*Math.sin(P*6+R)),F=n.eye-I,B=.013-A-.033*nt(-.046,.034,I)-.042*nt(.07,.19,I)+.002*Math.sin(R+P*7),O=M*(1-.97*nt(.65,1,P)),V=nt(.043,.14,I),H=nt(.105,.19,I),W=s.length/3;for(let q of[-1,1])s.push(U+q*O,F,B+q*O*Math.sin(R)),o.push(T,T,T),a.push(f,b,w,0),c.push(1-V,V*(1-H),V*H,0);E&&r.push(W-2,W,W-1,W-1,W,W+1)}}}if(!r.length)return;for(let[m,y,S]of[["position",s,3],["color",o,3],["skinWeight",c,4]])i.setAttribute(m,new ut(y,S));i.setAttribute("skinIndex",new us(a,4)),i.setIndex(r),i.computeVertexNormals();let _=nh(new wt({color:t.color.clone().multiplyScalar(.46),vertexColors:!0,side:_t})),g=new Ot(i,_);return g.name="mesh_fringe",g.frustumCulled=!1,n.model.add(g),g.bind(h,l.bindMatrix),g}function ST(n,e,t){let i=n.geometry,s=i.attributes,r=i.index.array,o=Object.keys(s),a=Object.fromEntries(o.map(p=>[p,[]])),c=new Map,l=[],h=[],f=Array.from({length:s.position.count},(p,_)=>{let g=s.position.getX(_),m=s.position.getZ(_),y=Math.atan2(g,-m-.02),S=(w,v)=>{let x=y*w/Math.PI+v;return Math.abs(2*(x-Math.floor(x))-1)},b=.02*S(7,20.3)+.012*S(17,40.7)+.006*Math.sin(5*y+1)+.0017*Math.sin(295*g+47*m);return s.position.getY(_)-e+t+.01*nt(.006,.094,m)-.009*nt(.06,.112,Math.abs(g))-b+.012});function u(p,_=p){p>_&&([p,_]=[_,p]);let g=p===_?0:f[p]/(f[p]-f[_]);g<1e-6?_=p:g>.999999&&(p=_);let m=p*s.position.count+_;if(c.has(m))return c.get(m);let y=c.size;for(let S of o){let b=s[S];for(let w=0;w<b.itemSize;w++)a[S].push(S==="skinIndex"?b.getComponent(p,w):se.lerp(b.getComponent(p,w),b.getComponent(_,w),g))}return h.push([p,_,g]),c.set(m,y),y}for(let p=0;p<r.length;p+=3){let _=[];for(let g=0;g<3;g++){let m=r[p+g],y=r[p+(g+1)%3];f[m]>=0&&_.push(u(m)),f[m]>=0!=f[y]>=0&&_.push(u(m,y))}for(let g=2;g<_.length;g++)new Set([_[0],_[g-1],_[g]]).size===3&&l.push(_[0],_[g-1],_[g])}let d=new et;for(let p of o){let _=s[p];d.setAttribute(p,_.normalized?new ut(a[p],_.itemSize):new Ee(new _.array.constructor(a[p]),_.itemSize))}d.setIndex(l),d.normalizeNormals(),n.geometry=d,n.normalizeSkinWeights(),n.trimmed={source:i,follow(){for(let p of["position","normal"]){let _=d.attributes[p];_&&h.forEach(([g,m,y],S)=>{for(let b=0;b<3;b++)_.setComponent(S,b,se.lerp(s[p].getComponent(g,b),s[p].getComponent(m,b),y))})}d.normalizeNormals()}}}var Pi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ad=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));var fx=n=>.2126*n[0]+.7152*n[1]+.0722*n[2];var Nn=(n,e,t)=>n+(e-n)*t,Ed={skin:{gain:[1.299,1.393,1.492],gloss:[.0142,.008,.0071]},upper:{gain:[1.726,1.696,1.649],gloss:[.0028,.0023,.0018]},lower:{gain:[1.11,1.148,1.183],gloss:[.0117,.0115,.0101]}};function Rd(n,{gain:e,gloss:t}){let i=new Pe(...n.map(s=>s/255)).convertSRGBToLinear().toArray();return new Pe(...i.map((s,r)=>Math.max(0,e[r]*s-t[r]))).convertLinearToSRGB().toArray().map(s=>255*s)}function or(n){return n=Pi(n),n*n*(3-2*n)}function dx(n,e,t){if(!n)return 0;let{n:i,values:s}=n,r=(e+1)*(i-1)*.5,o=(t+1)*(i-1)*.5,a=Math.floor(r),c=Math.floor(o),l=c*i+a;return a<0||c<0||a>=i-1||c>=i-1?0:Nn(Nn(s[l],s[l+1],r-a),Nn(s[l+i],s[l+i+1],r-a),o-c)}function px({skin:n},e){let t=Rd(n,Ed.skin),i=Math.min(1,251/Math.max(...t)),s=[237,191,166].map((r,o)=>{let a=Pi(t[o]*i/r,.08,1.55);return Uint8ClampedArray.from({length:256},(c,l)=>{let h=l*a;return h<241?h:241+14*(1-Math.exp((241-h)/14))})});return{full:s,exposure:i,table:e===1?s:s.map(r=>r.map((o,a)=>Nn(a,o,e)))}}function wT(n,e,t,i,s){if(e!==2048||t!==2048)throw Error("Unrecognized A06 skin map");let{amount:r,makeup:o,detail:a,patches:c}=s,l=i.skin,{full:h,table:f,exposure:u}=px(i,r),d={upper:Rd(i.upper,Ed.upper),lower:Rd(i.lower,Ed.lower)},p=4*(1010*e+1716+114),_=260,g=r>0&&r<1?new Uint8ClampedArray(97*_):null;if(g)for(let y=0;y<97;y++){let S=p+y*e*4;g.set(n.subarray(S,S+_),y*_)}let m=new Uint8ClampedArray(2);for(let y=0;y<n.length;y+=4)n[y]=f[0][n[y]],n[y+1]=f[1][n[y+1]],n[y+2]=f[2][n[y+2]];for(let y=-166;y<=166;y++)for(let S=-152;S<=181;S++){let x=function(R,N,T,L){let M=or(1-T*T-L*L);if(!M)return;let A=dx(c[R],T,L)*a*1.65;for(let C=0;C<3;C++)n[b+C]+=M*(A+r*Pi(i[N][C]-l[C],-55,55))},b=4*((1058-y)*e+1716+S),w=Math.abs(y),v=y<0?"left":"right";if(S>28&&x(v,"cheek",(w-99)/67,(S-78)/50),S<-25&&x("forehead","forehead",y/120,(S+88)/62),w<28&&S>0&&x("nose","nose",y/27,(S-47)/44),S>=114&&S<179&&w<49){let R=w/48,N=140+1.5*R,T=S<N,L=T?17+5*Math.exp(-(((w-12)/10)**2)):33,M=or((1-(R*R+((S-N)/L)**2))/.48);if(!M)continue;let A=T?"upper":"lower",C=i[A],E=T?[189,97,86]:[215,123,110],P=dx(c[A],y/42,(S-N+(T?9:-13))/(T?9:13))*a;for(let I=0;I<3;I++){let D=d[A][I]*u-h[I][E[I]],U=(C[I]-fx(C))*.32-7,F=P+o*U;if(g){let B=g[(48-y)*_+4*(S-114)+I];m[0]=B+M*F,m[1]=h[I][B]+M*(D*.82+F),n[b+I]=Nn(m[0],m[1],r)}else n[b+I]+=M*(r*D*.82+F)}}if(o&&w>31&&w<125&&S<8&&S>-39){let R=(w-78)/41,N=S+6-10*R*R+2*R,T=or((1-R*R)/.27)*or(1-Math.abs(N)/4),L=or(1-R*R-((N+10)/18)**2);for(let M=0;M<3;M++){let A=Pi(i.shadow[M]-l[M],-100,0);n[b+M]=Nn(n[b+M]+A*.54*L*o,i.liner[M],.78*T*o)}}}}function TT(n,e,t,i,{amount:s}){if(e!==512||t!==512)throw Error("Unrecognized A06 iris map");for(let[r,o]of[[360.5,152.5],[147.5,363.5]])for(let a=-58;a<=58;a++)for(let c=-58;c<=58;c++){let l=Math.hypot(a,c),h=s*or((l-20)/6)*or((58-l)/7);if(!h)continue;let f=4*((o+c-.5)*e+r+a-.5),u=.3*n[f]+.6*n[f+1]+.1*n[f+2],d=Pi((u-38)*.9,-28,65);for(let p=0;p<3;p++)n[f+p]=Nn(n[f+p],i.iris[p]+d,h)}}function AT(n,e,t,i,{density:s,contrast:r,amount:o},a){let c=.76+s*.34+r*.28;for(let l=0;l<n.length;l+=4){let h=n[l];for(let f=0;f<3;f++)n[l+f]=Nn(h*a[f],i.brow[f]+.54*(h-86),o);n[l+3]*=Nn(1,c,o)}}function ET(n,e,t,i,{amount:s},r){let o=[0,1,2].map(a=>Uint8ClampedArray.from({length:256},(c,l)=>{let h=l<140?Nn(i.root[a],i.hair[a],Pi((l-77)/63)):Nn(i.hair[a],i.shine[a],.72*Pi((l-140)/68));return Nn(l*r[a],h+.19*(l-140),s)}));for(let a=0;a<n.length;a+=4){if(!n[a+3])continue;let c=n[a];for(let l=0;l<3;l++)n[a+l]=o[l][c]}}var mx={skin:[wT,"skin cheek forehead nose upper lower liner shadow"],eyes:[TT,"iris"],brow:[AT,"brow"],hair:[ET,"root hair shine"]};function RT(n,e,t,i,s){let r=n.map,o=s?.image||document.createElement("canvas"),{width:a,height:c}=r.image;s||(o.width=a,o.height=c);let l=e==="skin"&&a===1024&&c===1024,h=l?2048:a,f=l?2048:c,u=l?document.createElement("canvas"):o;l&&(u.width=u.height=2048);let d=u.getContext("2d",{willReadFrequently:!0});d.clearRect(0,0,h,f),r.isDataTexture?d.putImageData(new ImageData(r.image.data,h,f),0,0):d.drawImage(r.image,0,0,h,f);let p=d.getImageData(0,0,h,f);if(!p?.data)return null;let _=n.tint.clone().convertLinearToSRGB().toArray();if(mx[e][0](p.data,h,f,t,i,_),d.putImageData(p,0,0),l){let m=o.getContext("2d");m.clearRect(0,0,a,c),m.imageSmoothingQuality="high",m.drawImage(u,0,0,a,c),u.width=u.height=1}if(s)return s.needsUpdate=!0,s;let g=new fi(o);for(let m of["flipY","colorSpace","wrapS","wrapT","minFilter","magFilter","channel","anisotropy"])g[m]=r[m];return g.name="Portrait "+e,g}function gx(n){let e=Object.fromEntries(Object.entries({...n.palette,...n.overrides}).map(([t,i])=>[t,Ad(i)]));if(n.overrides.skin){let t=Ad(n.palette.skin);for(let i of["cheek","nose","forehead"])n.overrides[i]||(e[i]=e[i].map((s,r)=>s+e.skin[r]-t[r]))}return e}function xx(n,e){let t=gx(e),{table:i}=px(t,e.amount);return n.map((s,r)=>Pi(i[r][s]+e.amount*Pi(t.cheek[r]-t.skin[r],-55,55),1,255))}function yx(n,e){let t=gx(e),i=n.baked??={};for(let s of n.parts){let{o:r,material:o,map:a,tint:c}=s,l=/^mesh_(head|body)$/.test(r.name)?"skin":r.name==="mesh_eyes"?"eyes":r===n.hair?"hair":r.name.startsWith("mesh_brows-")?"brow":null;if(!l||!a)continue;let h=l==="eyes"&&!e.hasIris&&!e.overrides.iris,f=l==="hair"&&!e.hasHair&&!["root","hair","shine"].some(p=>e.overrides[p]);if(h||f||!e.amount&&(l!=="skin"||!e.makeup&&!e.detail)){o.map=a,o.color.copy(c);continue}let u=[e.amount,...mx[l][1].split(" ").map(p=>t[p]),...l==="skin"?[e.detail,e.makeup]:[]].join("/"),d=i[l];if(d?.look!==e||d.key!==u){let p=RT(s,l,t,e,d?.tex);if(!p)continue;i[l]={key:u,tex:p,look:e}}o.map=i[l].tex,o.color.set(16777215)}if(n.fringe){let s=n.parts.find(a=>a.o===n.hair),r=s.material.map===s.map?0:e.amount,o=new Pe(...t.hair.map(a=>a/255)).convertSRGBToLinear();n.fringe.material.color.copy(s.tint).lerp(o,r).multiplyScalar(Nn(.46,.85,r))}}var CT={chin:7.2,lipY:4.2,noseY:2.6,nose:2.1,mouth:3.4,lips:1.45,eye:1.35,lid:.62,tilt:1,brow:6.4,arch:1.4,tip:1.25},IT={cover:[0,2],center:[-.008,.008],spread:[.95,1.17],length:[.124,.648],crown:[0,.012],lower:[-3,40]},Ld={left:51,right:51,forehead:61,nose:29,upper:21,lower:21},Cd="skin cheek forehead nose upper lower iris brow root hair shine liner shadow".split(" "),Nd=(n,e)=>Object.hasOwn(n,e);function ar(n,e,t){if(!Number.isFinite(n)||n<e-1e-6||n>t+1e-6)throw Error("Invalid face fit");return n}var Id=(n,e,t,i)=>{if(!Array.isArray(n)||n.length!==e)throw Error("Invalid face fit");return n.map(s=>ar(s,t,i))},Ua=n=>{if(typeof n!="boolean")throw Error("Invalid face fit");return n},_x=n=>{if(typeof n!="string"||!/^#[a-f0-9]{6}$/i.test(n))throw Error("Invalid face fit");return n},Pd=(n,e)=>Object.fromEntries(e.filter(t=>Nd(n,t)).map(t=>[t,_x(n[t])]));function Mx(n,e){if(typeof n!="string"||n.length>5600)throw Error("Invalid face fit");let t=Int8Array.from(atob(n),i=>i.charCodeAt(0));if(t.length!==e*e||t.some(i=>Math.abs(i)>8))throw Error("Invalid face fit");return t}function bx(n){if(n?.v!==1||!n.shape||!n.basic||!n.hair||!n.look?.palette||!n.look.patches)throw Error("Invalid face fit");let e={arc:Id(n.shape.arc,13,-6,6)};for(let[o,a]of Object.entries(CT))e[o]=ar(n.shape[o],-a,a);for(let o of["retain","retainCore"])Nd(n.shape,o)&&(e[o]=ar(n.shape[o],0,1));let t={valid:Ua(n.hair.valid),pulled:Ua(n.hair.pulled),lift:ar(n.hair.lift,0,6)};if(t.valid){for(let[o,a]of Object.entries(IT))t[o]=ar(n.hair[o],...a);t.color=_x(n.hair.color),t.curtains=Id(n.hair.curtains,2,0,.096),t.fringe=Id(n.hair.fringe,33,-1.5,.1)}else t.pulled=!1;let i=n.look,s={enabled:Ua(i.enabled),hasHair:Ua(i.hasHair),hasIris:Ua(i.hasIris)};for(let o of["amount","detail","makeup","density","contrast"])s[o]=ar(i[o],0,1);if(s.palette=Pd(i.palette,Cd),s.overrides=Pd(i.overrides||{},Cd),Object.keys(s.palette).length!==Cd.length)throw Error("Invalid face fit");s.patches={};for(let[o,a]of Object.entries(Ld))Nd(i.patches,o)&&(Mx(i.patches[o],a),s.patches[o]=i.patches[o]);let r=bh(n.basic);for(let o of Mh)delete r[o];return{v:1,strength:ar(n.strength,0,1),shape:e,basic:r,colors:Pd(n.colors||{},Mh),hair:t,look:s}}function vx(n){let e=Object.fromEntries(Object.entries(n.look.patches).map(([t,i])=>[t,{n:Ld[t],values:Mx(i,Ld[t])}]));return{c:structuredClone(n.shape),hair:structuredClone(n.hair),ref:{fit:{...n.basic},colors:{...n.colors}},appearance:{...n.look,palette:{...n.look.palette},overrides:{...n.look.overrides},patches:e}}}var PT=/^mesh_(head|brows-|lashes-|tongue|teeth)/;function LT(n,e,t,i,s,r,o,a){let c=lx(ax(s,r)),l=new Float32Array(e.length/3);for(let h=0;h<e.length;h+=3){let f=t[h]*1e3,u=(i-t[h+1])*1e3,d=t[h+2]*1e3,[p,_,g]=c(f,u,d,n);if(s.retain&&o){let m=s.retain*Math.max(nt(28,55,Math.abs(f)),nt(72,94,u),s.retainCore||0)*(1-nt(98,115,u));p+=(r*o[h]-p)*m,_+=(-r*o[h+1]-_)*m,g+=(r*o[h+2]-g)*m}if(a){let m=a[h/3];p*=m,_*=m,g*=m}if(!Number.isFinite(p+_+g))throw Error("Invalid displacement");e[h]+=p/1e3,e[h+1]-=_/1e3,e[h+2]+=g/1e3,l[h/3]=nt(0,.9,Math.hypot(p,_,g))}return l}var NT=(n,e,t,i)=>n==="mesh_head"?Yc(e,t.index.array,i,.012):null;function UT(n,e,t){jt(n);let i=n.attributes.normal,s=new G,r=new G;for(let o=0;o<i.count;o++)t[o]?(r.fromArray(e,3*o).lerp(s.fromBufferAttribute(i,o),t[o]*.65).normalize(),i.setXYZ(o,r.x,r.y,r.z)):i.array.set(e.subarray(3*o,3*o+3),3*o)}function Sx(n,e){let{c:t,hair:i,ref:s,appearance:r}=vx(e),{strength:o}=e,a=n.model.children.filter(O=>O.isMesh),c=O=>a.find(V=>O.test(V.name)),l=c(/^mesh_hair-/),h=c(/^mesh_eyes$/),f=a.filter(O=>PT.test(O.name)),u=O=>n.tint(O)??O.color.clone(),d=O=>O.geometry.attributes.position.array,p=()=>h.geometry.boundingBox.getCenter(new G),_=O=>{n.applyStyle(O?{portrait:O}:{}),n.fit({})};_();let g=p(),m=f.map(O=>d(O).slice()),y=f.map(O=>O.geometry.attributes.normal.array.slice()),S=[];t.retain&&(_(s.fit),S=f.map((O,V)=>d(O).map((H,W)=>(H-m[V][W])*1e3)));let b={},w={};f.forEach((O,V)=>{let H=O.name.slice(5),W=d(O);if(W.set(m[V]),O.geometry.attributes.normal.array.set(y[V]),!o)return;let q=LT(O.name,W,m[V],g.y,t,o,S[V],NT(O.name,m[V],O.geometry,g.y));UT(O.geometry,y[V],q),b[H]=W.map((Z,Y)=>Z-m[V][Y]),w[H]=O.geometry.attributes.normal.array.slice()}),n.moveParts(b,w),_({width:0,length:0,brows:0});let v=l.name===(i.pulled?"mesh_hair-ponytail01":"mesh_hair-long01"),x=l.geometry,R=d(l).slice(),N,T,L;if(v){let O={eye:g.y,model:n.model};i.valid?(l.material.color.set(i.color).multiplyScalar(1.15),hx(l,O,i,1),N=ux(O,i,l.material)):cx(x,g.y,i.lift),L=x.attributes.position.array.map((V,H)=>V-R[H])}N&&(T=d(N).slice(),n.addSurface(N));let M=n.fit,A;n.fit=O=>{let V=JSON.stringify([O,n.portrait]);if(V===A||(A=V,M(O),!v))return;let H=1+(O.height||0)*75e-5,W=x.attributes.position;for(let Z=0;Z<L.length;Z++)W.array[Z]+=L[Z]*H;l.trimmed&&l.trimmed.follow();let q=l.geometry;if(W.needsUpdate=q.attributes.position.needsUpdate=q.attributes.normal.needsUpdate=!0,q.computeBoundingBox(),q.computeBoundingSphere(),N){let Z=p(),Y=N.geometry.attributes.position,te=g.toArray(),le=Z.toArray();for(let ie=0;ie<T.length;ie++)Y.array[ie]=(T[ie]-te[ie%3])*H+le[ie%3];Y.needsUpdate=!0,N.geometry.computeBoundingBox(),N.geometry.computeBoundingSphere()}};let C=a.filter(O=>/^mesh_(head|body$|eyes|brows-)/.test(O.name)||O===l);(!v||!i.valid)&&l.material.color.copy(u(l.material));let E={hair:l,fringe:N,baked:{},parts:C.map(O=>({o:O,material:O.material,map:O.material.map,tint:u(O.material)}))};r.enabled&&(yx(E,r),n.skinBase&&(n.skinBase=xx(n.skinBase,r)));for(let{material:O}of E.parts)n.recolor(O);let P=r.enabled?null:{width:0,length:0,...s.colors};P&&delete P.hair;let I=E.parts.find(O=>O.o===l),D=l.material.map,U=N?.material.color.clone(),F=n.applyStyle;n.applyStyle=(O={})=>{F(P?{...O,portrait:P}:O),l.material.map=O.hair?I.map:D,N&&(O.hair?N.material.color.set(O.hair).multiplyScalar(.46):N.material.color.copy(U))};let B=n.dispose;n.dispose=()=>{for(let O of[...Object.values(E.baked).map(V=>V.tex),...E.parts.map(V=>V.map)])O&&(O.dispose(),xs(O.image));B()}}function DT(n,e){let t=(r,o)=>[r.getX(o),r.getY(o),r.getZ(o)].join("/"),i=new Map,s=[];for(let r=0;r<n.count;r++)i.set(t(n,r),r);for(let r=0;r<e.count;r++){let o=i.get(t(e,r));o!=null&&s.push([r,o])}return s}function FT(n,e){let t=new Set(e.filter(i=>i.isMesh).flatMap(i=>Object.values(i.material)).filter(i=>i?.isTexture).map(i=>i.source));for(let{material:i}of n.filter(s=>s.isMesh))for(let[s,r]of Object.entries(i))!r?.isTexture||t.has(r.source)||(r.dispose(),xs(r.image),i[s]=null)}var OT={"white-clay":f0,android:l0};async function Ud(n,e={}){let t=await(OT[sh(n,e)]?.(n,e,lr)??lr(n,e));try{return wg(t),nx(t,bn(n)),e.fit&&Sx(t,e.fit),t.finished=!0,BT(t),t.applyStyle(e),t}catch(i){throw t.dispose(),i}}function BT(n){let{applyStyle:e,dispose:t}=n,i=n.model.children.find(r=>r.name.startsWith("mesh_hair-")),s;n.applyStyle=r=>{e(r),n.swing=r?.swing??50,!(!i||!r?.streak&&!s)&&(s===void 0&&(s=rx(i)),s&&i.material.color.copy(s.paint(r.streak,r.streakColor||"#e0b36a",i.material.color)))},n.dispose=()=>{s?.paint(),t()}}async function lr(n,e){let{id:t,suffix:i,alt:s,kit:r,family:o,hair:a}=bn(n);if(o==="female"&&e.outfit==="tank"){let{outfit:m,footwear:y,...S}=e,b=await lr(n,S);try{return await b0(b,bn(n),e)}catch(w){throw b.dispose(),w}}if(e.outfit==="mine"&&e.design){let{footwear:m,shirt:y,bottom:S,design:b,...w}=e,v=await lr(n,{...w,outfit:Object.keys(Wc[o].outfit)[1]});try{return await X0(v,bn(n),null,b)}catch(x){throw v.dispose(),x}}let c=Ia(o),l=_h(e.outfit);if(l){let{outfit:m,footwear:y,shirt:S,bottom:b,...w}=e,v=tx(l,o);v.catch(()=>{});let x=await lr(n,w);try{return await Md(x,bn(n),await v)}catch(R){throw x.dispose(),R}}if(Object.hasOwn(c,e.outfit||"")){let{outfit:m,footwear:y,shirt:S,bottom:b,coat:w,variant:v,...x}=e,{colors:R}=c[m],N=R?.[v]?.dress??c[m].dress;if(N&&o==="female"&&!w){let L=await lr(n,{...x,outfit:"tank"});try{return q0(L,N,{small:!!i})}catch(M){throw L.dispose(),M}}let T=await lr(n,x);try{return await Md(T,bn(n),yh(await An("outfits/"+m+".outfit"),m),N0(m))}catch(L){throw T.dispose(),L}}if((o==="male"||t==="f01")&&e.outfit&&e.outfit!==r&&e.haircut&&e.haircut!==a){let m=await ih(s+i+".glb");return m.applyStyle(e),m}let h=await ih(n),f=e.outfit||r,u=e.haircut||h.model.children.find(m=>m.name.startsWith("mesh_hair-")).name.slice(10);if(f===r&&h.model.getObjectByName("mesh_hair-"+u))return h.applyStyle(e),h;let d=new Map,p=[];async function _(m){return m===t?h:(d.has(m)||d.set(m,await ih(m+i+".glb")),d.get(m))}let g=h.dispose;h.dispose=()=>{for(let m of d.values())m.dispose();g()};try{let m=await _(f===r?t:s),y=await _(h.model.getObjectByName("mesh_hair-"+u)?t:s),S=h.model.getObjectByName("mesh_body"),b=S.skeleton,w=[],v=new Map;for(let[M,A]of[[m,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[y,/^mesh_hair-/]])if(M!==h)for(let C of M.model.children.filter(E=>A.test(E.name))){let E=C.clone();if(E.name==="mesh_body"){E.material=S.material;let D=M.model.getObjectByName("mesh_head").geometry.attributes.position;v.set(E,DT(D,E.geometry.attributes.position))}let P=E.name.split("-")[0],I=h.model.children.find(D=>D.name.split("-")[0]===P||/^mesh_(leggings|shorts|base-shorts|jeans)/.test(E.name)&&/^mesh_(leggings|shorts|base-shorts|jeans)/.test(D.name));if(!I||E.skeleton.bones.some((D,U)=>b.bones[U].name!==D.name))throw Error("Incompatible wardrobe");p.push([E,C]),h.replaceSurface(I,E),h.model.remove(I),h.model.add(E),w.push(I),E.bind(b,I.bindMatrix)}FT([...w,...Array.from(d.values(),M=>M.model.children).flat()],h.model.children);let x=h.fit,R=h.applyStyle,N;h.fit=M=>{let A=JSON.stringify([M,h.portrait]);if(N!==A){N=A;for(let C of d.values())C.fit(M);x(M);for(let[C,E]of p){if(o==="male")continue;let P=E.skeleton,I=b.boneInverses.map((Z,Y)=>new G().setFromMatrixPosition(Z.clone().invert()).sub(new G().setFromMatrixPosition(P.boneInverses[Y].clone().invert()))),D=C.geometry,{position:U,skinIndex:F,skinWeight:B}=D.attributes,O=new G,V=h.model.getObjectByName("mesh_head").geometry.boundingBox,H=C.name==="mesh_body",W=C.name.startsWith("mesh_hair-"),q=V.min.y;for(let Z=0;Z<U.count;Z++){O.fromBufferAttribute(U,Z);for(let Y=0;Y<4;Y++)O.addScaledVector(I[F.getComponent(Z,Y)],B.getComponent(Z,Y));if(W){let Y=se.smoothstep(O.y-q,.05,.18);O.x*=1+.035*Y,O.y+=.006*Y,O.z+=(O.z-.04)*.035*Y}U.setXYZ(Z,O.x,O.y,O.z)}if(H){let Z=h.model.getObjectByName("mesh_head").geometry.attributes;for(let[Y,te]of v.get(C))U.copyAt(Y,Z.position,te);jt(D);for(let[Y,te]of v.get(C))for(let le of["normal","skinIndex","skinWeight"])D.attributes[le].copyAt(Y,Z[le],te),D.attributes[le].needsUpdate=!0}U.needsUpdate=!0,D.computeBoundingBox(),D.computeBoundingSphere()}h.refreshSeat()}};let{tint:T,recolor:L}=h;return h.tint=M=>{for(let A of[{tint:T},...d.values()]){let C=A.tint(M);if(C)return C}},h.recolor=M=>{L(M);for(let A of d.values())A.recolor(M)},h.applyStyle=M=>{R(M);for(let A of d.values())A.applyStyle(M)},h.applyStyle(e),h}catch(m){throw h.dispose(),m}}function wx(n){let e=[],t=new Pt,i=new Map,s=401;function r(){return s=s*16807%2147483647,s/2147483647}function o(l,h,f,u,d,p,_,g,m=0){i.has(l)||i.set(l,[]),t.position.set(h,f,u),t.scale.set(d,p,_),t.rotation.set(0,m,0),t.updateMatrix(),i.get(l).push([t.matrix.clone(),new Pe(g)])}let a=(...l)=>o("box",...l),c=(...l)=>o("ball",...l);a(0,-.12,0,140,.2,140,9878641),a(0,-.051,0,4,.1,41,15586990),a(0,-.055,-6,41,.1,4,15586990);for(let l of[-1,1]){a(2*l,-.02,0,.14,.04,40,16772298),a(0,-.03,-6+l*2,40,.04,.14,16772298);for(let h=-3;h<=3;h++){let f=h*5+1;if(Math.abs(f+6)<3)continue;let u=3*l;e.push([u,f,.46]),a(u,1.22,f,.1,2.45,.1,2507850),c(u,2.54,f,.2,.25,.2,16774857),a(u,2.79,f,.38,.07,.38,2113603)}}for(let l=0;l<155;l++){let h=r()*51-25.5,f=r()*51-25.5;if(Math.abs(h)<5||Math.abs(f+6)<3||Math.abs(h)<7&&Math.abs(f)<10)continue;let u=1.6+r()*1.6;e.push([h,f,.61]),o("trunk",h,u*.5,f,.17,u,.17,7294004);let d=l%5===0;c(h,u+.72,f,1.46,1.6,1.46,d?15112345:3701094),c(h-.56,u+1.53,f,1.26,1.32,1.23,d?16759996:6660458),c(h+.58,u+1.34,f,1.08,1.21,1.3,d?16765900:9615708),c(h,.01,f,1.48,.04,1.19,6920539)}for(let l of[3,-1,-13,12]){let h=l>0?4:-4;for(let f=-2;f<=2;f++)a(h+f*.12,.46,l,.106,.09,2,11363642),f%2===0&&e.push([h,l+f*.4,.64]);for(let f of[-1,1])a(h,.23,l+f*.8,.46,.45,.08,2441546);for(let f=0;f<3;f++)a(h+Math.sign(h)*.27,.61+.15*f,l,.09,.12,2,9852467)}for(let l=0;l<440;l++){let h=(l%2?1:-1)*(2.26+r()*.45),f=r()*38-19;Math.abs(f+6)<2.3||(c(h,.09,f,.21,.17,.21,5276762),c(h,.24,f,.071,.063,.071,[16756038,16775905,15365481][l%3]))}for(let l=0;l<48;l++){let h=l*Math.PI/24,f=3+r()*11;a(33*Math.sin(h),f/2,33*Math.cos(h),4,f,5,l%2?16242354:7903641,h),c(54*Math.sin(h),-4,54*Math.cos(h),15,10+r()*11,14,7315096)}for(let[l,h]of i){let f=l==="box"?new Hi:l==="ball"?new Go(1,0):new Gr(.8,1,1,7),u=new Bs(f,new Xo,h.length);h.forEach(([d,p],_)=>{u.setMatrixAt(_,d),u.setColorAt(_,p)}),n.add(u)}return e}var uo=()=>new G,GC=uo(),WC=uo(),XC=uo(),qC=uo(),YC=uo(),jC=uo(),ZC=new Ne,KC=new Ne,JC=new Ne,$C=new Ne;var iI=new wt({name:"Steel",color:13226457,metalness:.85,roughness:.28}),sI=new wt({name:"Grip",color:3811874,roughness:.8}),rI=new wt({name:"Wood",color:8015660,roughness:.65});var oI=new G,aI=new G,lI=new G,cI=new Ne;function kT(n,e){if(!n||typeof n!="object"||Array.isArray(n))throw Error("Invalid style");let t={};for(let[i,s]of Object.entries(n)){if(i==="portrait"){t.portrait=bh(s);continue}if(i==="face"){let r=gg(s);Object.keys(r).length&&(t.face=r);continue}if(i==="fit"&&e==="c06"){t.fit=bx(s);continue}if(i==="bodyMode"&&(s==="human"||js[e]?.includes(s))){s!=="human"&&(t.bodyMode=s);continue}if(i==="footwear"&&s==="bare"&&Vn(e)?.family==="female"&&n.outfit==="tank"){t.footwear=s;continue}if(i==="design"){t.design=A0(s);continue}if(i==="outfit"&&_h(s)){t.outfit=s;continue}if(i==="variant"&&typeof s=="string"&&Object.hasOwn(Ia(Vn(e)?.family)[n.outfit]?.colors||{},s)){t.variant=s;continue}if(i==="outfit"&&s==="mine"&&n.design){t.outfit=s;continue}if(i==="streak"&&typeof s=="string"&&Object.hasOwn(sx,s)){t.streak=s;continue}if(i==="swing"&&Number.isFinite(s)&&s>=0&&s<=100){t.swing=Math.round(s);continue}if(i==="outfit"&&typeof s=="string"&&Object.hasOwn(Ia(Vn(e)?.family),s)){t.outfit=s;continue}if(["haircut","outfit"].includes(i)&&typeof s=="string"&&Object.hasOwn(Wc[Vn(e)?.family||"female"][i],s)){t[i]=s;continue}if(!["hair","streakColor","shirt","bottom","skin","iris","lips","blush"].includes(i)||typeof s!="string"||!/^#[a-f0-9]{6}$/i.test(s))throw Error("Invalid tint");t[i]=s}return t}function Dd(n,e){let{bodyMode:t,...i}=n;return e&&e!=="human"?{...i,bodyMode:e}:i}function Tx(n,e){let t=new URLSearchParams(e).get("body");return js[n]&&["human",...js[n]].includes(t)?t:null}function Ax(n){try{return kT(JSON.parse(localStorage.getItem("look-"+n)),n)}catch{return{}}}function Ex(n,e,t,i){let s=n.x,r=n.z;n.x+=e,n.z+=t;for(let[o,a,c]of i){let l=n.x-o,h=n.z-a,f=Math.hypot(l,h);f<c&&(n.x=o+(f?l/f:1)*c,n.z=a+(f?h/f:0)*c)}return n.x=Math.max(-18,Math.min(18,n.x)),n.z=Math.max(-18,Math.min(18,n.z)),Math.hypot(n.x-s,n.z-r)}var Rx=new WeakMap,zT=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),Px={off:0,natural:1,extra:1.7},Lx=null;try{let n=globalThis.localStorage?.getItem("bounce");Object.hasOwn(Px,n)&&(Lx=n)}catch{}var Fd=()=>Lx??(zT?.matches?"off":"natural");var VT={cloth:`
 #ifndef USE_MORPHTARGETS
  vec3 p=position*hsFollow.w;
  float f=smoothstep(.045,.105,p.z)*(1.0-smoothstep(.103,.16,abs(p.x)));
  f*=1.0-smoothstep(.041,.102,abs(p.y-.736));
  transformed+=hsFollow.xyz*f;
 #endif`,locks:`
  float drop=clamp((hsLocks.x-position.y)*hsLocks.y,0.0,1.0);
  float weight=drop*drop*(2.0-drop);
  transformed+=hsFollow.xyz*weight;
  // Swinging shortens the vertical reach. Keep the tips behind the back.
  transformed.y+=weight*dot(hsFollow.xz,hsFollow.xz)*.5*hsLocks.y;
 `};function vh(n,e,t,i){let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"/secondary/"+e,n.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.hsFollow={value:t},o.uniforms.hsLocks={value:i},o.vertexShader=`uniform vec4 hsFollow;
uniform vec2 hsLocks;
`+o.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+VT[e])},n.needsUpdate=!0}function Cx(n){let e=new G,t=new G,i=new G,s=new G,r=new G,o=new lt(0,0,0,1);return{uniform:o,advance(a,c,l,h,f=0){if(!c)return e.copy(a),t.setScalar(0),r.setScalar(0),s.setScalar(0),o.set(0,0,0,1),s;i.subVectors(a,e).multiplyScalar(1/c),i.x+=f,i.clampLength(0,2).sub(t),e.copy(a);let u=Math.ceil(c*120),d=c/u;i.multiplyScalar(1-Math.exp(-c*45)),t.add(i);for(let p=0;p<u;p++)r.addScaledVector(i,-1/u).addScaledVector(s,-l*l*d).multiplyScalar(Math.exp(-2*h*l*d)).clampLength(0,l*n),s.addScaledVector(r,d).clampLength(0,n);return s}}}var Ix=new Set(["Walk","Run","Idle"]);function HT(n){let e=n.model.children.find(M=>/^mesh_hair-(long01|ponytail01)$/.test(M.name));if(!e)return;let t=n.model.children.find(M=>M.visible&&/^mesh_(tee-|base-top)/.test(M.name)),i=n.joints.get("Head")[0],s=[];for(let M=i;M&&M!==n.model;M=M.parent)s.unshift(M);let r=new G,o=new Ne,a=new G,c=new G,l=new G,h=Cx(.03),f=Cx(.115),u=new We,d=e.name.endsWith("ponytail01");vh(e.material,"locks",f.uniform,u);let p=n.model.getObjectByName("mesh_fringe");p&&vh(p.material,"locks",f.uniform,u),t&&(vh(t.material,"cloth",h.uniform,u),vh(n.model.getObjectByName("mesh_body").material,"cloth",h.uniform,u));let _=[],g=s.map(()=>new Ne);for(let M of s)_.push((_.at(-1)?.clone()??new Ne).multiply(n.joints.get(M.name)?.[1]??M.quaternion));for(let M of _)M.invert();function m(M,A){let{position:C,skinIndex:E,skinWeight:P}=M.geometry.attributes,I=s.map(()=>0);for(let D=0;D<C.count;D++){let U=A(C.getX(D),C.getY(D),C.getZ(D));if(U)for(let F=0;F<4;F++){let B=M.skeleton.bones[E.getComponent(D,F)];for(;B&&!s.includes(B);)B=B.parent;B&&(I[s.indexOf(B)]+=U*P.getComponent(D,F))}}return I.map((D,U)=>[U,D]).filter(D=>D[1])}let y=new Ne;function S(M){y.set(0,0,0,0);let A=g[M[0][0]];for(let[C,E]of M){let P=g[C],I=P.dot(A)<0?-E:E;y.set(y.x+I*P.x,y.y+I*P.y,y.z+I*P.z,y.w+I*P.w)}return y.normalize().invert()}let b=e.geometry.boundingBox,w=n.height*.01,v=m(e,(M,A)=>se.clamp((n.eye-.05*w-A)/(n.eye-b.min.y),0,1)**2),x=t?m(t,(M,A,C)=>+(C>.06*w&&Math.abs(M)<.13*w&&Math.abs(A/w-.736)<.07)):v,R,N,T,L;return(M,A,C,E,P)=>{let{move:I,profile:D}=A,U=M-R;U<0&&P>0&&(U+=P);let F=e.geometry.attributes.position.version,B=!E||I==="Still"||I==="TPose"||I!==N&&!(A.phase!==void 0&&Ix.has(I)&&Ix.has(N))||T!==F||!Number.isFinite(U)||U<0||U>.14;if(!B&&U===0)return;R=M,T=F,N=I,r.setScalar(0),o.identity();for(let[ue,Ge]of s.entries())r.add(a.copy(Ge.position).applyQuaternion(o)),o.multiply(Ge.quaternion),g[ue].copy(o).multiply(_[ue]),Ge.name==="Spine2"&&c.set(0,-.04,.13).applyQuaternion(o).add(r);l.set(0,.074,-.115).applyQuaternion(o).add(r);let O=B?0:-.11*Math.sin(C-L)/U;L=C;let V=(D?.cupsize||0)/100,H=D?.support?1:0,W=se.clamp(.86+.8*V,.12,1.5)*(H?.8:1),q=h.advance(c,B?0:U,(31-4.5*V)*(1+.06*H),.42+.06*H),Z=e.geometry.boundingBox.min.y,Y=n.height*.01,te=n.eye-Z,le=se.clamp(te/Y/.5,.3,1),ie=(A.swing??50)/50,ce=f.advance(l,B?0:U,(17-7*le)*(1.25-.25*ie),.36+.12*(1-ie),O),me=Px[Fd()];a.set(q.x*.32*W*me,q.y*.62*W*me,q.z*.16*W*me).applyQuaternion(S(x)),h.uniform.set(a.x,a.y,a.z,1/Y);let xe=n.eye-(d?.032*Y:Math.min(.094*Y,.3*te));u.set(xe,1/Math.max(.06,xe-Z));let Te=(d?.9:.75)*(d?1:.35+.65*le)*Math.min(1.35,me)*ie;a.set(ce.x*Te,ce.y*.14*me*ie,Math.min(.003,ce.z*.45*me*ie)-.1*Math.abs(ce.x)).applyQuaternion(S(v)),f.uniform.set(a.x,a.y,a.z,1)}}function Nx(n,e,t,i=0,s=0){if(n.costume?.play(e,s,Fd()!=="off"&&t.move!=="Still"&&t.move!=="TPose"),!n.sliders?.includes("cupsize"))return;let r=Fd()!=="off"&&Number.isFinite(e),o=Rx.get(n);if(!o){if(!r||t.mode==="Clay"||t.mode==="Wire"||(o=HT(n),!o))return;Rx.set(n,o)}o(e,{...t,swing:n.swing},i,r,s)}function Ux(n,e){let t=null,i=null,s=()=>{t=null};return n.onpointerdown=r=>{if(r.pointerType!=="touch"||r.isPrimary||r.button!==0){i=null;return}t||(i=r.pointerId,t={id:r.pointerId,x:r.clientX,y:r.clientY})},n.onpointermove=r=>{t?.id===r.pointerId&&Math.hypot(r.clientX-t.x,r.clientY-t.y)>14&&s()},n.onpointercancel=n.onlostpointercapture=r=>{t?.id===r.pointerId&&s()},n.onpointerup=r=>{t?.id===r.pointerId&&(n.onpointermove(r),t&&(s(),e()))},n.onclick=r=>{if(r.detail!==0&&i!==null&&(r.pointerId==null||r.pointerId===i)){i=null;return}e()},s}var Li=n=>document.getElementById(n),po=document.querySelector("canvas"),fo=Li("who"),cr=Li("tip"),Ch=hg({canvas:po,antialias:!0}),is=new Uo,hr=new Wt(47,1,.04,110);is.background=new Pe(12772335);is.fog=new No(12772335,.035);is.add(new Zo(16775922,16767932,1.66));var kx=new Gs(16774364,2);kx.position.set(-4,7,3);is.add(kx);var Dx=wx(is),kt=new G,es=new G,Ih=new Kt(new Ho(.43,32),new Sn({color:5585443,transparent:!0,opacity:.26}));Ih.rotation.x=-Math.PI/2;Ih.scale.y=.57;is.add(Ih);var Ah=matchMedia("(pointer:coarse),(max-width:900px)").matches;Ch.setPixelRatio(Math.min(devicePixelRatio,Ah?1.2:1.65));var Fx,dn,zx,Sh=0,pr=0,ka=.19,wh=0,Th=0,ur=0,Eh=3.6,Ox=0,Fa=Li("run"),Vx=Li("pad"),za=new Set,fr,dr,Oa=0,Ba=0;function Ph(){GT();let n=[fr,dr];fr=dr=null,Oa=Ba=0,za.clear(),Li("nub").style.transform="";for(let e of n)e?.el.hasPointerCapture(e.id)&&e.el.releasePointerCapture(e.id);Fa.setAttribute("aria-pressed","false")}for(let n of["blur","pagehide","resize"])window.addEventListener(n,Ph);document.addEventListener("visibilitychange",Ph);function Hx(){let n=po.clientWidth,e=po.clientHeight;Ch.setSize(n,e,!1),hr.aspect=n/e,hr.updateProjectionMatrix()}window.addEventListener("resize",Hx);Hx();function Gx(n,e){n.onpointerdown=t=>{if((e?fr:dr)||t.button!==0)return;n.setPointerCapture(t.pointerId);let i={el:n,id:t.pointerId,x:t.clientX,y:t.clientY};e?(fr=i,n.onpointermove(t)):dr=i},n.onpointermove=t=>{let i=e?fr:dr;if(!(!i||i.id!==t.pointerId))if(e){let s=Vx.getBoundingClientRect(),r=t.clientX-s.left-s.width/2,o=t.clientY-s.top-s.height/2,a=Math.max(34,Math.hypot(r,o));Oa=r/a,Ba=-o/a,Li("nub").style.transform="translate("+Oa*28+"px,"+-Ba*28+"px)"}else pr-=(t.clientX-i.x)*.007,ka=se.clamp(ka+(t.clientY-i.y)*.005,-.12,1.12),i.x=t.clientX,i.y=t.clientY},n.onpointercancel=n.onlostpointercapture=n.onpointerup=t=>{e&&fr?.id===t.pointerId&&(fr=null,Oa=Ba=0,Li("nub").style.transform=""),!e&&dr?.id===t.pointerId&&(dr=null)}}Gx(Vx,!0);Gx(po,!1);po.onwheel=n=>{n.preventDefault(),Eh=se.clamp(Eh+n.deltaY*.003,2,6)};window.onkeydown=n=>{n.target.tagName==="SELECT"||n.ctrlKey||n.metaKey||n.altKey||/^(Arrow\w+|Key[WASD]|ShiftLeft|ShiftRight)$/.test(n.code)&&(za.add(n.code),n.preventDefault())};window.onkeyup=n=>za.delete(n.code);var GT=Ux(Fa,()=>Fa.setAttribute("aria-pressed",Fa.getAttribute("aria-pressed")!=="true"));Li("reset").onclick=()=>{Ph(),Va=!1,ns.value="Idle",kt.set(0,0,0),wh=pr=ur=Th=0,ka=.19,Eh=3.6};async function Wx(n){let e=++Sh;cr.hidden=!1,cr.textContent="Opening character\u2026";try{let t=n+(Ah?"-lite":"")+".glb",i=XT[n],s=Ax(n),r="";i&&(s=Dd(s,i));let o=await Ud(t,s).catch(l=>{if(sh(t,s)==="human")throw l;return console.error(l),r=s.bodyMode==="android"?"Could not load the Android body. Walking as Human.":"Could not load the White Clay body. Walking as Human.",s=Dd(s,"human"),Ud(t,s)});if(e!==Sh){o.dispose();return}ts.profile=bg(n),o.fit(ts.profile),o.applyStyle(s);let a=WT(o);dn&&(is.remove(dn.root),dn.dispose()),dn=o,zx=a,is.add(dn.root),Fx=fo.value=n,fo.blur();let c=i?"?body="+i:"";history.replaceState(null,"",location.pathname+c+"#"+n),Li("home").href="index.html"+c+"#"+Vn(n).route,cr.textContent=r||(Ah?"Left stick to move \xB7 Drag to look":"WASD to move  /  Shift to run  /  Drag to look"),setTimeout(()=>{Sh===e&&(cr.hidden=!0)},5500)}catch(t){e===Sh&&(fo.value=Fx||n,cr.textContent="Could not load. Choose another walker."),console.error(t)}}fo.replaceChildren(...Ti.map(n=>new Option(n.label,n.id)));fo.onchange=()=>Wx(fo.value);po.addEventListener("webglcontextlost",()=>{Ph(),cr.hidden=!1,cr.textContent="Graphics interrupted. Reload to restart."});var ns=Li("activity");Lg(ns);var Va=!1;ns.onchange=()=>{if(ns.blur(),Va&&(kt.x-=Math.sign(kt.x)*.9),Va=ns.value==="SitIdle",ns.value==="SitIdle"){let n=[3,-1,-13,12].map(i=>[i>0?4:-4,i]).sort(([i,s],[r,o])=>Math.hypot(i-kt.x,s-kt.z)-Math.hypot(r-kt.x,o-kt.z)),[e,t]=n[0];kt.set(e-Math.sign(e)*.08,0,t),ur=pr=-Math.sign(e)*Math.PI/2}};function WT(n){let e=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"].map(o=>n.joints.get(o)[0]),t=new Ue,i=new G;function s(){n.model.updateWorldMatrix(!0,!0),t.copy(n.model.matrixWorld).invert()}s();let r=e.map(o=>i.setFromMatrixPosition(o.matrixWorld).applyMatrix4(t).y);return o=>{if(o==="Walk"||o==="Run"||ys(o))return;s();let a=Math.min(...e.map((c,l)=>i.setFromMatrixPosition(c.matrixWorld).applyMatrix4(t).y-r[l]));o!=="SitIdle"&&(n.joints.get("Hips")[0].position.y-=se.clamp(a,-.12,o==="Skip"?.012:.1))}}var Rh=location.hash.slice(1),XT={[Rh]:Tx(Rh,location.search)};Wx(ya.includes(Rh)?Rh:"s06");var ts={shape:[0,0,0,0,0],mode:"Studio",move:"Still",gaze:0},Da=(n,e)=>Number(za.has(n)||za.has(e)),Bx=0;function qT(n){if(!dn||document.hidden)return;let e=Math.min(.06,(n-Ox)*.001);if(Ah&&Th<.001&&n-Bx<40)return;Ox=n,Bx=n;let t=Oa+Da("KeyD","ArrowRight")-Da("KeyA","ArrowLeft"),i=Ba+Da("KeyW","ArrowUp")-Da("KeyS","ArrowDown"),s=Fa.getAttribute("aria-pressed")==="true"||Da("ShiftLeft","ShiftRight"),r=dn.steps.cycle(!!s),o=Math.hypot(t,i),a=o>.11?r.metres/r.seconds*e/Math.max(o,1):0;a&&ns.value!=="Idle"&&(Va&&(kt.x-=Math.sign(kt.x)*.9),Va=!1,ns.value="Idle");let c=Math.cos(pr),l=Math.sin(pr),h=a?Ex(kt,(c*t-l*i)*a,(-l*t-c*i)*a,Dx):0;a&&(ur+=Math.atan2(Math.sin(pr+Math.atan2(t,-i)-ur),Math.cos(pr+Math.atan2(t,-i)-ur))*Math.min(1,e*14)),wh=(wh+h/r.metres)%1,Th+=((h>1e-5?1:0)-Th)*Math.min(1,e*14),ts.move=h>1e-5?s?"Run":"Walk":ns.value,ts.phase=h>1e-5?wh:null,ts.dt=e,dn.pose([.13,n%4600<105?.85:0,0,.05,.5,.5,0],n*.001,ts),zx(ts.move),Nx(dn,n*.001,ts,ur),dn.root.scale.setScalar(1/2.4),dn.root.rotation.y=ur,dn.root.position.copy(kt),dn.root.position.y=.86-.25/2.4;let f=Math.abs(kt.x)<=2.07||Math.abs(kt.z+6)<=2.07?0:-.02;dn.root.position.y+=f,ag(dn,es),Ih.position.set(kt.x+es.x,f+.006,kt.z+es.z),ys(ts.move)?lg(es,.3):es.set(0,0,0);let u=Eh*Math.max(1,.59/hr.aspect),d=Math.cos(ka)*u,p=d;for(let[_,g,m]of Dx){let y=_-kt.x,S=g-kt.z,b=y*l+S*c;b>0&&b<p+.4&&Math.abs(y*c-S*l)<m&&(p=Math.min(p,Math.max(.8,b-m)))}hr.position.set(kt.x+es.x+l*p,Math.max(.23,1+Math.sin(ka)*u+(d-p)*.35),kt.z+es.z+c*p),hr.lookAt(kt.x+es.x,.91,kt.z+es.z),dn.contact(hr),Ch.render(is,hr)}Ch.setAnimationLoop(qT);})();
