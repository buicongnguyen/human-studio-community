/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bp=0,tu=1,vp=2;var ir=1,Sp=2,Kr=3,Ci=0,vn=1,ut=2,sr=0,$r=1,nu=2,iu=3,su=4,wp=5;var rr=100,Tp=101,Ap=102,Ep=103,Rp=104,Cp=200,Ip=201,Pp=202,Lp=203,ru=204,ou=205,Np=206,Up=207,Dp=208,Fp=209,Op=210,Bp=211,kp=212,zp=213,Vp=214,xl=0,yl=1,_l=2,Dr=3,Ml=4,bl=5,vl=6,Sl=7,au=0,Hp=1,Gp=2,jn=0,lu=1,cu=2,hu=3,uu=4,fu=5,du=6,pu=7,qh="attached",Wp="detached",mu=300,rs=301,Ts=302,sa=303,ra=304,Tn=1e3,Gn=1001,Fr=1002,Ct=1003,Qr=1004;var oa=1005;var Zt=1006,Hl=1007;var Ii=1008;var In=1009,gu=1010,xu=1011,eo=1012,Gl=1013,di=1014,Sn=1015,pi=1016,Wl=1017,Xl=1018,or=1020,yu=35902,_u=35899,Mu=1021,bu=1022,Zn=1023,Si=1026,Pi=1027,ql=1028,Yl=1029,As=1030,jl=1031;var Zl=1033,aa=33776,la=33777,ca=33778,ha=33779,Jl=35840,Kl=35841,$l=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,ua=37490,rc=37491,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,yc=37820,_c=37821,Mc=36492,bc=36494,vc=36495,Sc=36283,wc=36284,fa=36285,Tc=36286,Xp=2200,qp=2201,Yp=2202,Js=2300,Ks=2301,ml=2302,Yh=2303,js=2400,Zs=2401,Lo=2402,Ac=2500,jp=2501,vu=0,da=1,to=2,Zp=3200;var Ec=0,Jp=1,os="",mt="srgb",_n="srgb-linear",No="linear",gt="srgb";var gl=7680;var Kp=519,$p=512,Qp=513,em=514,Su=515,tm=516,nm=517,wu=518,Tu=519,Au=35044;var Eu="300 es",Wn=2e3,Or=2001;function Cx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ix={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ix.Float16Array=Float16Array);function Px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function im(){let n=Br("canvas");return n.style.display="block",n}var Ld={},kr=null;function Uo(...n){let e="THREE."+n.shift();kr?kr("log",e,...n):console.log(e,...n)}function sm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=sm(n);let e="THREE."+n.shift();if(kr)kr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=sm(n);let e="THREE."+n.shift();if(kr)kr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xn(...n){let e=n.join(" ");e in Ld||(Ld[e]=!0,Ve(...n))}function rm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var om={[xl]:xl,[_l]:vl,[Ml]:Ml,[Dr]:bl,[yl]:yl,[vl]:_l,[Sl]:Sl,[bl]:Dr},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,Io=Math.PI/180,$s=180/Math.PI;function Li(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Ru(n,e){return(n%e+e)%e}function Lx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Nx(n,e,t){return n!==e?(t-n)/(e-n):0}function Po(n,e,t){return(1-t)*n+t*e}function Ux(n,e,t,i){return Po(n,e,1-Math.exp(-t*i))}function Dx(n,e=1){return e-Math.abs(Ru(n,e*2)-e)}function Fx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ox(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Bx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kx(n,e){return n+Math.random()*(e-n)}function zx(n){return n*(.5-Math.random())}function Vx(n){n!==void 0&&(Nd=n);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hx(n){return n*Io}function Gx(n){return n*$s}function Wx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Xx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function pa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function qx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Iu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var re={DEG2RAD:Io,RAD2DEG:$s,generateUUID:Li,clamp:at,euclideanModulo:Ru,mapLinear:Lx,inverseLerp:Nx,lerp:Po,damp:Ux,pingpong:Dx,smoothstep:Fx,smootherstep:Ox,randInt:Bx,randFloat:kx,randFloatSpread:zx,seededRandom:Vx,degToRad:Hx,radToDeg:Gx,isPowerOfTwo:Wx,ceilPowerOfTwo:Xx,floorPowerOfTwo:pa,setQuaternionFromProperEuler:qx,normalize:Iu,denormalize:Cu},je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*_;g<0&&(u=-u,d=-d,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M,l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+_*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new H,Ud=new Ae,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],y=s[1],M=s[4],b=s[7],S=s[2],v=s[5],x=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*g+a*M+l*v,r[6]=o*p+a*b+l*x,r[1]=c*_+h*y+f*S,r[4]=c*g+h*M+f*v,r[7]=c*p+h*b+f*x,r[2]=u*_+d*y+m*S,r[5]=u*g+d*M+m*v,r[8]=u*p+d*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mh=new Ze,Dd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yx(){let n={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_n]:{primaries:e,whitePoint:i,transfer:No,toXYZ:Dd,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Dd,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),n}var it=Yx();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mr===void 0&&(Mr=Br("canvas")),Mr.width=e.width,Mr.height=e.height;let s=Mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jx=0,qn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bh(s[o].image)):r.push(bh(s[o]))}else r=bh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Zx=0,vh=new H,Ht=class n extends hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gn,s=Gn,r=Zt,o=Ii,a=Zn,l=In,c=n.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Li(),this.name="",this.source=new qn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=mu;Ht.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,S=(p+1)/2,v=(h+u)/4,x=(f+_)/4,T=(m+g)/4;return M>b&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=v/i,r=x/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=v/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=T/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Do=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ke=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,f,u,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,_,g)}set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,_=c*f;t[0]=u+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,_=c*f;t[0]=u-_*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-_*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jx,e,Kx)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),gs.crossVectors(i,Ln),gs.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),gs.crossVectors(i,Ln)),gs.normalize(),Ba.crossVectors(Ln,gs),s[0]=gs.x,s[4]=Ba.x,s[8]=Ln.x,s[1]=gs.y,s[5]=Ba.y,s[9]=Ln.y,s[2]=gs.z,s[6]=Ba.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],y=i[3],M=i[7],b=i[11],S=i[15],v=s[0],x=s[4],T=s[8],P=s[12],w=s[1],C=s[5],A=s[9],E=s[13],I=s[2],R=s[6],N=s[10],L=s[14],D=s[3],U=s[7],O=s[11],B=s[15];return r[0]=o*v+a*w+l*I+c*D,r[4]=o*x+a*C+l*R+c*U,r[8]=o*T+a*A+l*N+c*O,r[12]=o*P+a*E+l*L+c*B,r[1]=h*v+f*w+u*I+d*D,r[5]=h*x+f*C+u*R+d*U,r[9]=h*T+f*A+u*N+d*O,r[13]=h*P+f*E+u*L+d*B,r[2]=m*v+_*w+g*I+p*D,r[6]=m*x+_*C+g*R+p*U,r[10]=m*T+_*A+g*N+p*O,r[14]=m*P+_*E+g*L+p*B,r[3]=y*v+M*w+b*I+S*D,r[7]=y*x+M*C+b*R+S*U,r[11]=y*T+M*A+b*N+S*O,r[15]=y*P+M*E+b*L+S*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15],y=l*d-c*u,M=a*d-c*f,b=a*u-l*f,S=o*d-c*h,v=o*u-l*h,x=o*f-a*h;return t*(_*y-g*M+p*b)-i*(m*y-g*S+p*v)+s*(m*M-_*S+p*x)-r*(m*b-_*v+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],y=t*a-i*o,M=t*l-s*o,b=t*c-r*o,S=i*l-s*a,v=i*c-r*a,x=s*c-r*l,T=h*_-f*m,P=h*g-u*m,w=h*p-d*m,C=f*g-u*_,A=f*p-d*_,E=u*p-d*g,I=y*E-M*A+b*C+S*w-v*P+x*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return e[0]=(a*E-l*A+c*C)*R,e[1]=(s*A-i*E-r*C)*R,e[2]=(_*x-g*v+p*S)*R,e[3]=(u*v-f*x-d*S)*R,e[4]=(l*w-o*E-c*P)*R,e[5]=(t*E-s*w+r*P)*R,e[6]=(g*b-m*x-p*M)*R,e[7]=(h*x-u*b+d*M)*R,e[8]=(o*A-a*w+c*T)*R,e[9]=(i*w-t*A-r*T)*R,e[10]=(m*v-_*b+p*y)*R,e[11]=(f*b-h*v-d*y)*R,e[12]=(a*P-o*C-l*T)*R,e[13]=(t*C-i*P+s*T)*R,e[14]=(_*M-m*S-g*y)*R,e[15]=(h*S-f*M+u*y)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,_=o*h,g=o*f,p=a*f,y=l*c,M=l*h,b=l*f,S=i.x,v=i.y,x=i.z;return s[0]=(1-(_+p))*S,s[1]=(d+b)*S,s[2]=(m-M)*S,s[3]=0,s[4]=(d-b)*v,s[5]=(1-(u+p))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(m+M)*x,s[9]=(g-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=br.set(s[0],s[1],s[2]).length(),a=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let c=1/o,h=1/a,f=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,t.setFromRotationMatrix(ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Wn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Wn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Wn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new H,ri=new ke,Jx=new H(0,0,0),Kx=new H(1,1,1),gs=new H,Ba=new H,Ln=new H,Od=new ke,Bd=new Ae,Mn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$x=0,kd=new H,vr=new Ae,Xi=new ke,ka=new H,Mo=new H,Qx=new H,ey=new Ae,zd=new H(1,0,0),Vd=new H(0,1,0),Hd=new H(0,0,1),Gd={type:"added"},ty={type:"removed"},Sr={type:"childadded",child:null},Sh={type:"childremoved",child:null},wh=!0,Th=!0,Lt=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Mn,i=new Ae,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ze}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=wh,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Hd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ka.copy(e):ka.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Mo,ka,this.up):Xi.lookAt(ka,Mo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Xi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ty),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,Qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=e}};Lt.DEFAULT_UP=new H(0,1,0);var Ut=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Ah(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Ru(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ah(o,r,e+1/3),this.g=Ah(o,r,e),this.b=Ah(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=mt){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let i=am[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return it.workingToColorSpace(un.copy(this),e),Math.round(at(un.r*255,0,255))*65536+Math.round(at(un.g*255,0,255))*256+Math.round(at(un.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=mt){it.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Gs),oi.s===0&&(oi.h=Gs.h),Gs.s===0&&(Gs.h=oi.h);let i=Po(oi.h,Gs.h,t),s=Po(oi.s,Gs.s,t),r=Po(oi.l,Gs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ne;Ne.NAMES=am;var Oo=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new H,qi=new H,Eh=new H,Yi=new H,wr=new H,Tr=new H,Wd=new H,Rh=new H,Ch=new H,Ih=new H,Ph=new ct,Lh=new ct,Nh=new ct,Bo=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ai.subVectors(s,t),qi.subVectors(i,t),Eh.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(qi),l=ai.dot(Eh),c=qi.dot(qi),h=qi.dot(Eh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ph.setScalar(0),Lh.setScalar(0),Nh.setScalar(0),Ph.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,i),Nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(e,t,i,s){return ai.subVectors(i,t),qi.subVectors(e,t),ai.cross(qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ai.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,i),Tr.subVectors(r,i),Rh.subVectors(e,i);let l=wr.dot(Rh),c=Tr.dot(Rh);if(l<=0&&c<=0)return t.copy(i);Ch.subVectors(e,s);let h=wr.dot(Ch),f=Tr.dot(Ch);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(wr,o);Ih.subVectors(e,r);let d=wr.dot(Ih),m=Tr.dot(Ih);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Tr,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Wd.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Wd,a);let p=1/(g+_+u);return o=_*p,a=u*p,t.copy(i).addScaledVector(wr,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),za.copy(i.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bo),Va.subVectors(this.max,bo),Ar.subVectors(e.a,bo),Er.subVectors(e.b,bo),Rr.subVectors(e.c,bo),!Uh(iy,Ar,Er,Rr,Va)))return!1;xs.subVectors(Er,Ar),ys.subVectors(Rr,Er),Ws.subVectors(Ar,Rr);let t=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-Ws.z,Ws.y,xs.z,0,-xs.x,ys.z,0,-ys.x,Ws.z,0,-Ws.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-Ws.y,Ws.x,0];return Uh(t,Ar,Er,Rr,Va)?(Ha.crossVectors(xs,ys),t=[Ha.x,Ha.y,Ha.z],Uh(t,Ar,Er,Rr,Va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new H,new H,new H,new H,new H,new H,new H,new H],li=new H,za=new rn,Ar=new H,Er=new H,Rr=new H,xs=new H,ys=new H,Ws=new H,bo=new H,Va=new H,Ha=new H,Xs=new H,iy=[1,0,0,0,1,0,0,0,1];function Uh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xs.fromArray(n,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),h=i.dot(Xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xt=new H,Ga=new je,sy=0,Re=class extends hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var vs=class extends Re{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vr=class extends Re{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends Re{constructor(e,t,i){super(new Float32Array(e),t,i)}},ry=new rn,vo=new H,Dh=new H,fn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ry.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(Dh)),this.expandByPoint(vo.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oy=0,Hn=new ke,Fh=new Lt,Cr=new H,Nn=new rn,So=new rn,Mi=new H,Wa=new H,Xa=new H,st=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?Vr:vs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,Nn.min),Xa.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Wa.addVectors(Nn.min,So.min),Xa.addVectors(Nn.max,So.max),Nn.expandByPoint(Wa),Nn.expandByPoint(Xa)):(Nn.expandByPoint(So.min),Nn.expandByPoint(So.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),Mi.add(Cr)),s=Math.max(s,i.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Re(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new H,l[P]=new H;let h=new H,f=new H,u=new H,d=new je,m=new je,_=new je,g=new H,p=new H;function y(P,w,C){c[P]=c[w]=c[C]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,C),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let A=1/(m.x*_.y-_.x*m.y);isFinite(A)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(A),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(A),a[P].add(g),a[w].add(g),a[C].add(g),l[P].add(p),l[w].add(p),l[C].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,w=M.length;P<w;++P){let C=M[P],A=C.start,E=C.count;for(let I=A,R=Math.min(e.count,A+E);I<R;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new H,S=new H,v=new H,x=new H;function T(P){v.fromBufferAttribute(s,P),x.copy(v);let w=a[P];b.copy(w),b.sub(v.multiplyScalar(v.dot(w))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),S.crossVectors(x,w);let A=S.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,A)}for(let P=0,w=i.count;P<w;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Re(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Re(u,h,f)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Xd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Li()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var yn=new H,Gr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Re(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.data.array)}},Oh=new H,ay=new H,ly=new Ze,ci=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Oh.subVectors(i,t).cross(ay.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ly.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cy=0,An=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=$r,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new H,Bh=new H,qa=new H,Ya=new H,ui=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bh.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=Ya.dot(this.direction),l=-Ya.dot(qa),c=Ya.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bh).addScaledVector(qa,u),d}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=i.x-o.x,y=i.y-o.y,M=i.z-o.z,b=Math.abs(l),S=Math.abs(c),v=Math.abs(h),x,T,P,w,C,A,E,I,R,N,L,D;if(b>=S&&b>=v?(P=l,A=f,R=m,D=p,l>=0?(x=c,T=h,w=u,C=d,E=_,I=g,N=y,L=M):(x=h,T=c,w=d,C=u,E=g,I=_,N=M,L=y)):S>=v?(P=c,A=u,R=_,D=y,c>=0?(x=h,T=l,w=d,C=f,E=g,I=m,N=M,L=p):(x=l,T=h,w=f,C=d,E=m,I=g,N=p,L=M)):(P=h,A=d,R=g,D=M,h>=0?(x=l,T=c,w=f,C=u,E=m,I=_,N=p,L=y):(x=c,T=l,w=u,C=f,E=_,I=m,N=y,L=p)),P===0)return null;let U=x/P,O=T/P,B=1/P,F=w-U*A,G=C-O*A,V=E-U*R,W=I-O*R,Y=N-U*D,J=L-O*D,j=Y*W-J*V,ie=F*J-G*Y,le=V*G-W*F;if(s){if(j<0||ie<0||le<0)return null}else if((j<0||ie<0||le<0)&&(j>0||ie>0||le>0))return null;let te=j+ie+le;if(te===0)return null;let he=B*(j*A+ie*R+le*D);return(te>0?he<0:he>0)?null:this.at(he/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qd=new ke,qs=new ui,ja=new fn,Yd=new H,Za=new H,Ja=new H,Ka=new H,jd=new H,Zd=new H,Jd=new H,$a=new je,Qa=new je,el=new je,kh=new ct,tl=new ct,Kd=new H,nl=new H,Jt=class extends Lt{constructor(e=new st,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){tl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(kh.fromBufferAttribute(o[c],t),a?tl.addScaledVector(kh,f):tl.addScaledVector(kh.sub(i),f))}i.add(tl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(ja.containsPoint(qs.origin)===!1&&(qs.intersectSphere(ja,Yd)===null||qs.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(qd.copy(r).invert(),qs.copy(e.ray).applyMatrix4(qd),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,S=M;b<S;b+=3){let v=a.getX(b),x=a.getX(b+1),T=a.getX(b+2);s=il(this,p,e,i,c,h,f,v,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let y=a.getX(g),M=a.getX(g+1),b=a.getX(g+2);s=il(this,o,e,i,c,h,f,y,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,S=M;b<S;b+=3){let v=b,x=b+1,T=b+2;s=il(this,p,e,i,c,h,f,v,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let y=g,M=g+1,b=g+2;s=il(this,o,e,i,c,h,f,y,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hy(n,e,t,i,s,r,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ci,a),l===null)return null;nl.copy(a),nl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(nl);return c<t.near||c>t.far?null:{distance:c,point:nl.clone(),object:n}}function il(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Za),n.getVertexAttribute("position",l,Ja),n.getVertexAttribute("position",c,Ka);let h=hy(n,e,t,i,Za,Ja,Ka,Kd);if(h){let f=new H;Bo.getBarycoord(Kd,Za,Ja,Ka,f),s&&(n.getVertexAttribute("uv",a,$a),n.getVertexAttribute("uv",l,Qa),n.getVertexAttribute("uv",c,el),h.uv=new je().addScaledVector($a,f.x).addScaledVector(Qa,f.y).addScaledVector(el,f.z)),r&&(n.getVertexAttribute("uv1",a,$a),n.getVertexAttribute("uv1",l,Qa),n.getVertexAttribute("uv1",c,el),h.uv1=new je().addScaledVector($a,f.x).addScaledVector(Qa,f.y).addScaledVector(el,f.z)),o&&(n.getVertexAttribute("normal",a,jd),n.getVertexAttribute("normal",l,Zd),n.getVertexAttribute("normal",c,Jd),h.normal=new H().addScaledVector(jd,f.x).addScaledVector(Zd,f.y).addScaledVector(Jd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};Bo.getNormal(Za,Ja,Ka,u.normal),h.face=u,h.barycoord=f}return h}var wo=new ct,$d=new ct,Qd=new ct,ep=new ct,To=new ct,sl=new H,zh=new fn,tp=new ke,Vh=new ui,zt=class extends Jt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sl),this.boundingBox.expandByPoint(sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sl),this.boundingSphere.expandByPoint(sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zh.copy(this.boundingSphere),zh.applyMatrix4(s),e.ray.intersectsSphere(zh)!==!1&&(tp.copy(s).invert(),Vh.copy(e.ray).applyMatrix4(tp),!(this.boundingBox!==null&&Vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vh)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(To.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,To),i.x=To.x,i.y=To.y,i.z=To.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;$d.fromBufferAttribute(s.attributes.skinIndex,e),Qd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(wo.copy(t),t.set(0,0,0,0)):(wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Qd.getComponent(r);if(o!==0){let a=$d.getComponent(r);ep.copy(wo).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(ep,o)}}return t.isVector4&&(t.w=wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends Ht{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ct,h=Ct,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=new ke,uy=new ke,ko=class n{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:uy;np.multiplyMatrices(a,t[r]),np.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xr(t,e,e,Zn,Sn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},$i=class extends Re{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new ke,ip=new ke,rl=[],sp=new rn,fy=new ke,Ao=new Jt,Eo=new fn,zo=class extends Jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),sp.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),Eo.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),ip.multiplyMatrices(i,Ir),Ao.matrixWorld=ip,Ao.raycast(e,rl);for(let o=0,a=rl.length;o<a;o++){let l=rl[o];l.instanceId=r,l.object=this,t.push(l)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,ql,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new fn,dy=new je(.5,.5),ol=new H,Ss=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],y=r[12],M=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,p-m,S-y).normalize(),s[1].setComponents(c+o,d+h,p+m,S+y).normalize(),s[2].setComponents(c+a,d+f,p+_,S+M).normalize(),s[3].setComponents(c-a,d-f,p-_,S-M).normalize(),i)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,d-u,p-g,S-b).normalize();else if(s[4].setComponents(c-l,d-u,p-g,S-b).normalize(),t===Wn)s[5].setComponents(c+l,d+u,p+g,S+b).normalize();else if(t===Or)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=dy.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rp=new ke,El=class n{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ss),i[s].setFromProjectionMatrix(rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ss),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Qs=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rl=new H,Cl=new H,op=new ke,Ro=new ui,al=new fn,Hh=new H,ap=new H,er=class extends Lt{constructor(e=new st,t=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Rl.fromBufferAttribute(t,s-1),Cl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Rl.distanceTo(Cl);e.setAttribute("lineDistance",new ft(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;op.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(op);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let p=h.getX(_),y=h.getX(_+1),M=ll(this,e,Ro,l,p,y,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(d),p=ll(this,e,Ro,l,_,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let p=ll(this,e,Ro,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=ll(this,e,Ro,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ll(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Rl.fromBufferAttribute(a,s),Cl.fromBufferAttribute(a,r),t.distanceSqToSegment(Rl,Cl,Hh,ap)>i)return;Hh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Hh);if(!(c<e.near||c>e.far))return{distance:c,point:ap.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var lp=new H,cp=new H,qr=class extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)lp.fromBufferAttribute(t,s),cp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+lp.distanceTo(cp);e.setAttribute("lineDistance",new ft(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vo=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yr=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hp=new ke,jh=new ui,cl=new fn,hl=new H,Ho=class extends Lt{constructor(e=new st,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;hp.copy(s).invert(),jh.copy(e.ray).applyMatrix4(hp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,_=d;m<_;m++){let g=c.getX(m);hl.fromBufferAttribute(f,g),up(hl,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,_=d;m<_;m++)hl.fromBufferAttribute(f,m),up(hl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function up(n,e,t,i,s,r,o){let a=jh.distanceSqToPoint(n);if(a<t){let l=new H;jh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Ht{constructor(e=[],t=rs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends Ht{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Ht{constructor(e,t,i=di,s,r,o,a=Ct,l=Ct,c,h=Si,f=1){if(h!==Si&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wo=class extends Qi{constructor(e,t=di,i=rs,s,r,o=Ct,a=Ct,l,c=Si){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dn=class n extends st{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function m(_,g,p,y,M,b,S,v,x,T,P){let w=b/x,C=S/T,A=b/2,E=S/2,I=v/2,R=x+1,N=T+1,L=0,D=0,U=new H;for(let O=0;O<N;O++){let B=O*C-E;for(let F=0;F<R;F++){let G=F*w-A;U[_]=G*y,U[g]=B*M,U[p]=I,c.push(U.x,U.y,U.z),U[_]=0,U[g]=0,U[p]=v>0?1:-1,h.push(U.x,U.y,U.z),f.push(F/x),f.push(1-O/T),L+=1}}for(let O=0;O<T;O++)for(let B=0;B<x;B++){let F=u+B+R*O,G=u+B+R*(O+1),V=u+(B+1)+R*(O+1),W=u+(B+1)+R*O;l.push(F,G,W),l.push(G,V,W),D+=6}a.addGroup(d,D,P),d+=D,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qo=class n extends st{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,h=new je;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},es=class n extends st{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,_=[],g=i/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function y(){let b=new H,S=new H,v=0,x=(t-e)/i;for(let T=0;T<=r;T++){let P=[],w=T/r,C=w*(t-e)+e;for(let A=0;A<=s;A++){let E=A/s,I=E*l+a,R=Math.sin(I),N=Math.cos(I);S.x=C*R,S.y=-w*i+g,S.z=C*N,f.push(S.x,S.y,S.z),b.set(R,x,N).normalize(),u.push(b.x,b.y,b.z),d.push(E,1-w),P.push(m++)}_.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let w=_[P][T],C=_[P+1][T],A=_[P+1][T+1],E=_[P][T+1];(e>0||P!==0)&&(h.push(w,C,E),v+=3),(t>0||P!==r-1)&&(h.push(C,A,E),v+=3)}c.addGroup(p,v,0),p+=v}function M(b){let S=m,v=new je,x=new H,T=0,P=b===!0?e:t,w=b===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),m++;let C=m;for(let A=0;A<=s;A++){let I=A/s*l+a,R=Math.cos(I),N=Math.sin(I);x.x=P*N,x.y=g*w,x.z=P*R,f.push(x.x,x.y,x.z),u.push(0,w,0),v.x=R*.5+.5,v.y=N*.5*w+.5,d.push(v.x,v.y),m++}for(let A=0;A<s;A++){let E=S+A,I=C+A;b===!0?h.push(I,I+1,E):h.push(I+1,I,E),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rn=class n extends st{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let y=p*u-o;for(let M=0;M<c;M++){let b=M*f-r;m.push(b,-y,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let M=y+c*p,b=y+c*(p+1),S=y+1+c*(p+1),v=y+1+c*p;d.push(M,b,v),d.push(b,S,v)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yo=class n extends st{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,u=new H,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let y=[],M=p/i,b=o+M*a,S=e*Math.cos(b),v=Math.sqrt(e*e-S*S),x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let P=T/t,w=s+P*r;f.x=-v*Math.cos(w),f.y=S,f.z=v*Math.sin(w),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(P+x,1-M),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let M=h[p][y+1],b=h[p][y],S=h[p+1][y],v=h[p+1][y+1];(p!==0||o>0)&&d.push(M,b,v),(p!==i-1||l<Math.PI)&&d.push(b,S,v)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(fp(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(fp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function fp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function py(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var lm={clone:ar,merge:dn},my=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=my,this.fragmentShader=gy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=py(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pl=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Co(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function xy(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function dp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function yy(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ti=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:js,endingEnd:js}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zs:r=e,a=2*t-i;break;case Lo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zs:o=e,l=2*i-t;break;case Lo:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,M=(-1-d)*g+(1.5+d)*_+.5*m,b=d*g-d*_;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+y*o[c+S]+M*o[l+S]+b*o[f+S];return r}},jo=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ul=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends Ti{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=d*u+m*2,y=f[p],M=f[p+1],b=e*u+m*2,S=h[b],v=h[b+1],x=My(i,t,y,S,s);r[m]=cm(x,_,M,v,g)}return r}};function cm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _y(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function My(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=cm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=_y(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Co(e.settings)&&(i.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case Yh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Co(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Co(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Px(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let _=t[f+m];if(_!==t[u+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function mp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ks;var ts=class extends Cn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Js;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};Zo.prototype.ValueTypeName="color";var ns=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};ns.prototype.ValueTypeName="number";var Fl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},fi=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Cn{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Js;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};Ai.prototype.ValueTypeName="vector";var Ei=class{constructor(e="",t=-1,i=[],s=Ac){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(vy(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Cn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=xy(l);l=dp(l,1,h),c=dp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ns(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function by(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return Ai;case"color":return Zo;case"quaternion":return fi;case"bool":case"boolean":return ts;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function vy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=by(n.type);if(n.times===void 0){let i=[],s=[];yy(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Co(n.settings)&&(t.settings={inTangents:bs(n.settings.inTangents,Float32Array),outTangents:bs(n.settings.outTangents,Float32Array)}),t}var vi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(gp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!gp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ol=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hm=new Ol,Ri=class{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},Zh=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends Ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:i,onError:s});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ji[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,_=0,g=new ReadableStream({start(p){y();function y(){f.read().then(({done:M,value:b})=>{if(M)p.close();else{_+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let v=0,x=h.length;v<x;v++){let T=h[v];T.onProgress&&T.onProgress(S)}p.enqueue(b),y()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Zh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{vi.add(`file:${e}`,c);let h=Ji[e];delete Ji[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ji[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,Bl=class extends Ri{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Pr.get(o);f===void 0&&(f=[],Pr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Br("img");function l(){h(),t&&t(this);let f=Pr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),vi.remove(`image:${e}`);let u=Pr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Jo=class extends Ri{constructor(e){super(e)}load(e,t,i,s){let r=new Ht,o=new Bl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},tr=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ko=class extends tr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gh=new ke,xp=new H,yp=new H,Zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new H,fl=new Ae,bi=new H,$o=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,fl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ul,fl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new H,_p=new je,Mp=new je,jt=class extends $o{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,_p,Mp),t.subVectors(Mp,_p)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jh=class extends Zr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qo=class extends tr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kh=class extends Zr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},ea=class extends tr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends $o{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$h=class extends Zr{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new $h}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Wh=new WeakMap,ta=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Wh.has(o)===!0?(s&&s(Wh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wh.set(l,c),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Nr=1,Jr=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Lr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new jt(Lr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new jt(Lr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new jt(Lr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new jt(Lr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new jt(Lr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},kl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Ae.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Ae.multiplyQuaternionsFlat(e,o,e,t,e,i),Ae.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Lu="\\[\\]\\.:\\/",Sy=new RegExp("["+Lu+"]","g"),Nu="[^"+Lu+"]",wy="[^"+Lu.replace("\\.","")+"]",Ty=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Ay=/(WCOD+)?/.source.replace("WCOD",wy),Ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),Cy=new RegExp("^"+Ty+Ay+Ey+Ry+"$"),Iy=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],Qh=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sy,"")}static parseTrackName(e){let t=Cy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Iy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(i)||dl.includes(t.objectIndex)||dl.includes(s)||dl.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Qh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:js,endingEnd:js};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=qp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case jp:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ac:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Yp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Xp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(i?(s.endingStart=Zs,s.endingEnd=Zs):(e?s.endingStart=this.zeroSlopeAtStart?Zs:js:s.endingStart=Lo,t?s.endingEnd=this.zeroSlopeAtEnd?Zs:js:s.endingEnd=Lo),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},Py=new Float32Array(1),na=class extends hi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,m=h.get(d);if(m!==void 0)++m.referenceCount,o[f]=m;else{if(m=o[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let _=t&&t._propertyBindings[f].binding.parsedPath;m=new zl(vt.create(i,d,_),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[f]=m}a[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new jo(new Float32Array(2),new Float32Array(2),1,Py),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Ei.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Ac),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===i)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Vl(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Ei.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o of i.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var eu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Ms=new H,pl=new ke,Xh=new ke,ia=class extends qr{constructor(e){let t=um(e),i=new st,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}i.setAttribute("position",new ft(s,3)),i.setAttribute("color",new ft(r,3));let o=new Qs({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Ne(255),l=new Ne(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,s=i.getAttribute("position");Xh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(pl.multiplyMatrices(Xh,a.matrixWorld),Ms.setFromMatrixPosition(pl),s.setXYZ(o,Ms.x,Ms.y,Ms.z),pl.multiplyMatrices(Xh,a.parent.matrixWorld),Ms.setFromMatrixPosition(pl),s.setXYZ(o+1,Ms.x,Ms.y,Ms.z),o+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function um(n){let e=[];n.isBone===!0&&e.push(n);for(let t=0;t<n.children.length;t++)e.push(...um(n.children[t]));return e}function Uu(n,e,t,i){let s=Ly(i);switch(t){case Mu:return n*e;case ql:return n*e/s.components*s.byteLength;case Yl:return n*e/s.components*s.byteLength;case As:return n*e*2/s.components*s.byteLength;case jl:return n*e*2/s.components*s.byteLength;case bu:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case Zl:return n*e*4/s.components*s.byteLength;case aa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:case Ql:return Math.max(n,16)*Math.max(e,8)/4;case Jl:case $l:return Math.max(n,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:case ua:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mc:case bc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sc:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fa:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ly(n){switch(n){case In:case gu:return{byteLength:1,components:1};case eo:case xu:case pi:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case di:case Gl:case Sn:return{byteLength:4,components:1};case yu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Uy(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let _=u[d],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fy=`#ifdef USE_ALPHAHASH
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
#endif`,Oy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,By=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ky=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vy=`#ifdef USE_AOMAP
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
#endif`,Hy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gy=`#ifdef USE_BATCHING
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
#endif`,Wy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jy=`#ifdef USE_IRIDESCENCE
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
#endif`,Zy=`#ifdef USE_BUMPMAP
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h_="gl_FragColor = linearToOutputTexel( gl_FragColor );",u_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,__=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b_=`#ifdef USE_GRADIENTMAP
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
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A_=`#ifdef USE_ANISOTROPY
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
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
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
#endif`,L_=`uniform sampler2D dfgLUT;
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
}`,N_=`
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,K_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform float backgroundBlurriness;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,G1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,eM=`#define NORMAL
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
}`,tM=`#define NORMAL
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
}`,nM=`#define PHONG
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
}`,iM=`#define PHONG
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
}`,sM=`#define STANDARD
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
}`,rM=`#define STANDARD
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
}`,oM=`#define TOON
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
}`,aM=`#define TOON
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
}`,lM=`uniform float size;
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
}`,cM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,uM=`uniform vec3 color;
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
}`,fM=`uniform float rotation;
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
}`,dM=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Dy,alphahash_pars_fragment:Fy,alphamap_fragment:Oy,alphamap_pars_fragment:By,alphatest_fragment:ky,alphatest_pars_fragment:zy,aomap_fragment:Vy,aomap_pars_fragment:Hy,batching_pars_vertex:Gy,batching_vertex:Wy,begin_vertex:Xy,beginnormal_vertex:qy,bsdfs:Yy,iridescence_fragment:jy,bumpmap_pars_fragment:Zy,clipping_planes_fragment:Jy,clipping_planes_pars_fragment:Ky,clipping_planes_pars_vertex:$y,clipping_planes_vertex:Qy,color_fragment:e_,color_pars_fragment:t_,color_pars_vertex:n_,color_vertex:i_,common:s_,defaultnormal_vertex:r_,displacementmap_pars_vertex:o_,displacementmap_vertex:a_,emissivemap_fragment:l_,emissivemap_pars_fragment:c_,colorspace_fragment:h_,colorspace_pars_fragment:u_,envmap_fragment:f_,envmap_common_pars_fragment:d_,envmap_pars_fragment:p_,envmap_pars_vertex:m_,envmap_physical_pars_fragment:A_,envmap_vertex:g_,fog_vertex:x_,fog_pars_vertex:y_,fog_fragment:__,fog_pars_fragment:M_,gradientmap_pars_fragment:b_,lightmap_pars_fragment:v_,lights_lambert_fragment:S_,lights_lambert_pars_fragment:w_,lights_pars_begin:T_,lights_toon_fragment:E_,lights_toon_pars_fragment:R_,lights_phong_fragment:C_,lights_phong_pars_fragment:I_,lights_physical_fragment:P_,lights_physical_pars_fragment:L_,lights_fragment_begin:N_,lights_fragment_maps:U_,lights_fragment_end:D_,lightprobes_pars_fragment:F_,logdepthbuf_fragment:O_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:k_,logdepthbuf_vertex:z_,map_fragment:V_,map_pars_fragment:H_,map_particle_fragment:G_,map_particle_pars_fragment:W_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:j_,morphnormal_vertex:Z_,morphtarget_pars_vertex:J_,morphtarget_vertex:K_,normal_fragment_begin:$_,normal_fragment_maps:Q_,normal_pars_fragment:e1,normal_pars_vertex:t1,normal_vertex:n1,normalmap_pars_fragment:i1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:a1,opaque_fragment:l1,packing:c1,premultiplied_alpha_fragment:h1,project_vertex:u1,dithering_fragment:f1,dithering_pars_fragment:d1,roughnessmap_fragment:p1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:x1,shadowmap_vertex:y1,shadowmask_pars_fragment:_1,skinbase_vertex:M1,skinning_pars_vertex:b1,skinning_vertex:v1,skinnormal_vertex:S1,specularmap_fragment:w1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:E1,transmission_fragment:R1,transmission_pars_fragment:C1,uv_pars_fragment:I1,uv_pars_vertex:P1,uv_vertex:L1,worldpos_vertex:N1,background_vert:U1,background_frag:D1,backgroundCube_vert:F1,backgroundCube_frag:O1,cube_vert:B1,cube_frag:k1,depth_vert:z1,depth_frag:V1,distance_vert:H1,distance_frag:G1,equirect_vert:W1,equirect_frag:X1,linedashed_vert:q1,linedashed_frag:Y1,meshbasic_vert:j1,meshbasic_frag:Z1,meshlambert_vert:J1,meshlambert_frag:K1,meshmatcap_vert:$1,meshmatcap_frag:Q1,meshnormal_vert:eM,meshnormal_frag:tM,meshphong_vert:nM,meshphong_frag:iM,meshphysical_vert:sM,meshphysical_frag:rM,meshtoon_vert:oM,meshtoon_frag:aM,points_vert:lM,points_frag:cM,shadow_vert:hM,shadow_frag:uM,sprite_vert:fM,sprite_frag:dM},xa=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:sr});r.uniforms.tEquirect.value=t;let o=new Jt(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Zt),new Jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Jt(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===rs||e.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lc(n,e,t){return new xa(n,{minFilter:Ii,generateMipmaps:e,type:pi,colorSpace:_n,depthBuffer:t})}function io(n,e,t){return new wi({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:vn,blending:sr,depthTest:!1,depthWrite:!1})}function fm(n){return io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dm(n){return io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pM=256,pm=256,mM=512,Ou=class{constructor(e){this._cubeMapGenerator=new Pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(pa(6/r),16),pM),a=Math.min(2*o,pm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Lc(o,!1,!1),i.texture.minFilter=Zt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gM());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===Ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pa(s),pm),mM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gM(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ui={basic:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:dn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:dn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:dn([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:dn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:dn([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:dn([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:dn([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:dn([Pe.lights,Pe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ui.physical={uniforms:dn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Cc={r:0,b:0,g:0},xM=new ke,Um=new Ze;Um.set(-1,0,0,0,1,0,0,0,1);function yM(n,e,t,i,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function _(S){let v=S.isScene===!0?S.background:null;if(v&&v.isTexture){let x=v.mapping;(x===rs||x===Ts||x===sa||x===ra)&&S.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(S):v=e.get(v)}return v}function g(S){let v=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let T=S.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==T){let P=v.image;if(!(P&&(v.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Ou(n)),x.renderTarget=m.fromTexture(v,T,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(S){let v=!1,x=_(S);x===null?M(o,a):x&&x.isColor&&(M(x,1),v=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,v){let x=_(v);x&&x.isCubeTexture?(c===void 0&&(c=new Jt(new Dn(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:ar(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xM.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Um),c.material.toneMapped=it.getTransfer(x.colorSpace)!==gt,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new Rn(2,2),new wi({name:"BackgroundMaterial",uniforms:ar(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,v){S.getRGB(Cc,Pu(n)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,v,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),a=v,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:p,addToRenderList:y,dispose:b}}function _M(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,A,E,I,R){let N=!1,L=f(C,I,E,A);r!==L&&(r=L,c(r.object)),N=d(C,I,E,R),N&&m(C,I,E,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,b(C,A,E,I),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,A,E,I){let R=I.wireframe===!0,N=i[A.id];N===void 0&&(N={},i[A.id]=N);let L=C.isInstancedMesh===!0?C.id:0,D=N[L];D===void 0&&(D={},N[L]=D);let U=D[E.id];U===void 0&&(U={},D[E.id]=U);let O=U[R];return O===void 0&&(O=u(l()),U[R]=O),O}function u(C){let A=[],E=[],I=[];for(let R=0;R<t;R++)A[R]=0,E[R]=0,I[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:E,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,A,E,I){let R=r.attributes,N=A.attributes,L=0,D=E.getAttributes();for(let U in D)if(D[U].location>=0){let B=R[U],F=N[U];if(F===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),B===void 0||B.attribute!==F||F&&B.data!==F.data)return!0;L++}return r.attributesNum!==L||r.index!==I}function m(C,A,E,I){let R={},N=A.attributes,L=0,D=E.getAttributes();for(let U in D)if(D[U].location>=0){let B=N[U];B===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(B=C.instanceColor));let F={};F.attribute=B,B&&B.data&&(F.data=B.data),R[U]=F,L++}r.attributes=R,r.attributesNum=L,r.index=I}function _(){let C=r.newAttributes;for(let A=0,E=C.length;A<E;A++)C[A]=0}function g(C){p(C,0)}function p(C,A){let E=r.newAttributes,I=r.enabledAttributes,R=r.attributeDivisors;E[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),R[C]!==A&&(n.vertexAttribDivisor(C,A),R[C]=A)}function y(){let C=r.newAttributes,A=r.enabledAttributes;for(let E=0,I=A.length;E<I;E++)A[E]!==C[E]&&(n.disableVertexAttribArray(E),A[E]=0)}function M(C,A,E,I,R,N,L){L===!0?n.vertexAttribIPointer(C,A,E,R,N):n.vertexAttribPointer(C,A,E,I,R,N)}function b(C,A,E,I){_();let R=I.attributes,N=E.getAttributes(),L=A.defaultAttributeValues;for(let D in N){let U=N[D];if(U.location>=0){let O=R[D];if(O===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){let B=O.normalized,F=O.itemSize,G=e.get(O);if(G===void 0)continue;let V=G.buffer,W=G.type,Y=G.bytesPerElement,J=W===n.INT||W===n.UNSIGNED_INT||O.gpuType===Gl;if(O.isInterleavedBufferAttribute){let j=O.data,ie=j.isInterleavedBuffer===!0?j.stride:j.itemSize,le=O.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let te=0;te<U.locationSize;te++)p(U.location+te,j.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let te=0;te<U.locationSize;te++)g(U.location+te);n.bindBuffer(n.ARRAY_BUFFER,V);for(let te=0;te<U.locationSize;te++)M(U.location+te,F/U.locationSize,W,B,ie*Y,(le+F/U.locationSize*te)*Y,J)}else{if(O.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)p(U.location+j,O.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let j=0;j<U.locationSize;j++)g(U.location+j);n.bindBuffer(n.ARRAY_BUFFER,V);for(let j=0;j<U.locationSize;j++)M(U.location+j,F/U.locationSize,W,B,F*Y,F/U.locationSize*j*Y,J)}}else if(L!==void 0){let B=L[D];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(U.location,B);break;case 3:n.vertexAttrib3fv(U.location,B);break;case 4:n.vertexAttrib4fv(U.location,B);break;default:n.vertexAttrib1fv(U.location,B)}}}}y()}function S(){P();for(let C in i){let A=i[C];for(let E in A){let I=A[E];for(let R in I){let N=I[R];for(let L in N)h(N[L].object),delete N[L];delete I[R]}}delete i[C]}}function v(C){if(i[C.id]===void 0)return;let A=i[C.id];for(let E in A){let I=A[E];for(let R in I){let N=I[R];for(let L in N)h(N[L].object),delete N[L];delete I[R]}}delete i[C.id]}function x(C){for(let A in i){let E=i[A];for(let I in E){let R=E[I];if(R[C.id]===void 0)continue;let N=R[C.id];for(let L in N)h(N[L].object),delete N[L];delete R[C.id]}}}function T(C){for(let A in i){let E=i[A],I=C.isInstancedMesh===!0?C.id:0,R=E[I];if(R!==void 0){for(let N in R){let L=R[N];for(let D in L)h(L[D].object),delete L[D];delete R[N]}delete E[I],Object.keys(E).length===0&&delete i[A]}}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function MM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function bM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==In&&x!==Sn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:S,samples:v}}function vM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ci,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,M=y*4,b=p.clippingState||null;l.value=b,b=h(m,u,M,d);for(let S=0;S!==M;++S)b[S]=t[S];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=d+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,b=d;M!==_;++M,b+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var mm=256,SM=3,wM=20,Dm=256,Fm=16,TM=3,AM=new H,EM=new Ne,Nc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=AM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(EM));let g=new Jr(i,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mm,pa(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Ts?this._setSize(e.image.length===0?mm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Lc(e,!1,!1),i=Math.log2(e)-SM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=RM(),this._integrationMaterial=CM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-TM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=IM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function RM(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dm}u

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
	`)}function CM(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fm}},`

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
	`)}function IM(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wM}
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
	`)}function PM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===sa||d===ra)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new xa(m.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===sa||d===ra,_=d===rs||d===Ts;if(m||_){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Nc(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Nc(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===sa?u.mapping=rs:d===ra&&(u.mapping=Ts),u}function l(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function LM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xn("WebGLRenderer: "+i+" extension not supported."),s}}}function NM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,M=g.count>=65535?Vr:vs,b=new M(Math.ceil(y/3)*6,1),S=b.array;if(_!==null){let x=_.array;p=_.version;for(let T=0,P=0;T<y;T+=3){let w=x[T+0],C=x[T+1],A=x[T+2];S[P++]=w,S[P++]=C,S[P++]=C,S[P++]=A,S[P++]=A,S[P++]=w}}else{p=g.version;for(let x=0,T=0;x<y;x+=3){let P=x+0,w=x+1,C=x+2;S[T++]=P,S[T++]=w,S[T++]=w,S[T++]=C,S[T++]=C,S[T++]=P}}b.version=p;let v=r.get(m);v&&e.remove(v),r.set(m,b)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function UM(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function DM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function FM(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let b=a.attributes.position.count*M,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let v=new Float32Array(b*S*4*f),x=new Do(v,b,S,f);x.type=Sn,x.needsUpdate=!0;let T=M*4;for(let w=0;w<f;w++){let C=g[w],A=p[w],E=y[w],I=b*S*4*w;for(let R=0;R<C.count;R++){let N=R*T;d===!0&&(s.fromBufferAttribute(C,R),v[I+N+0]=s.x,v[I+N+1]=s.y,v[I+N+2]=s.z,v[I+N+3]=0),m===!0&&(s.fromBufferAttribute(A,R),v[I+N+4]=s.x,v[I+N+5]=s.y,v[I+N+6]=s.z,v[I+N+7]=0),_===!0&&(s.fromBufferAttribute(E,R),v[I+N+8]=s.x,v[I+N+9]=s.y,v[I+N+10]=s.z,v[I+N+11]=E.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new je(b,S)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function OM(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var BM={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function kM(n,e,t,i,s,r){let o=new Un(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new st;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let f=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Jt(h,f),d=new nr(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,y=null,M=[],b=!1,S=performance.now();this.setSize=function(v,x){o.setSize(v,x),a!==null&&a.setSize(v,x),l!==null&&l.setSize(v,x);for(let T=0;T<M.length;T++){let P=M[T];P.setSize&&P.setSize(v,x)}},this.setEffects=function(v){M=v,b=M.length>0&&M[0].isRenderPass===!0;let x=o.width,T=o.height;M.length>0&&a===null&&(a=new Un(x,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(x,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(w=>w.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Qi(x,T),r===!0&&(c.format=Pi,c.type=or)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(x,T),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(v,x){if(g||v.toneMapping===jn&&M.length===0)return!1;if(y=x,x!==null){let T=x.width,P=x.height;(o.width!==T||o.height!==P)&&this.setSize(T,P)}return b===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=jn,!0},this.hasRenderPass=function(){return b},this.end=function(v){v.toneMapping=p,g=!0;let x=performance.now(),T=(x-S)/1e3;S=x;let P=o,w=a;for(let C=0;C<M.length;C++){let A=M[C];A.enabled!==!1&&(A.render(v,w,P,T),A.needsSwap!==!1&&(P=w,w=w===a?l:a))}if(m!==v.outputColorSpace||_!==v.toneMapping){m=v.outputColorSpace,_=v.toneMapping,f.defines={},it.getTransfer(m)===gt&&(f.defines.SRGB_TRANSFER="");let C=BM[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,v.setRenderTarget(y),v.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Om=new Ht,Bm=new Qi(1,1),km=new Wo(1),zm=new Do,Vm=new Al,Hm=new Go,gm=[],xm=[],ym=new Float32Array(16),_m=new Float32Array(9),Mm=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=gm[s];if(r===void 0&&(r=new Float32Array(s),gm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dc(n,e){let t=xm[e];t===void 0&&(t=new Int32Array(e),xm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function HM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function GM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function WM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;Mm.set(i),n.uniformMatrix2fv(this.addr,!1,Mm),$t(t,i)}}function XM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;_m.set(i),n.uniformMatrix3fv(this.addr,!1,_m),$t(t,i)}}function qM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;ym.set(i),n.uniformMatrix4fv(this.addr,!1,ym),$t(t,i)}}function YM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function KM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function QM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Fc(n){return n.version===0&&(n.compareFunction=Tu,n.needsUpdate=!0),n}function tb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fc(Bm):r=Om,t.setTexture2D(e||r,s)}function nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vm,s)}function ib(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fc(km):r=Hm,t.setTextureCube(e||r,s)}function sb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zm,s)}function rb(n){switch(n){case 5126:return zM;case 35664:return VM;case 35665:return HM;case 35666:return GM;case 35674:return WM;case 35675:return XM;case 35676:return qM;case 5124:case 35670:return YM;case 35667:case 35671:return jM;case 35668:case 35672:return ZM;case 35669:case 35673:return JM;case 5125:return KM;case 36294:return $M;case 36295:return QM;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}function ob(n,e){n.uniform1fv(this.addr,e)}function ab(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function lb(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function cb(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function hb(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ub(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fb(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function db(n,e){n.uniform1iv(this.addr,e)}function pb(n,e){n.uniform2iv(this.addr,e)}function mb(n,e){n.uniform3iv(this.addr,e)}function gb(n,e){n.uniform4iv(this.addr,e)}function xb(n,e){n.uniform1uiv(this.addr,e)}function yb(n,e){n.uniform2uiv(this.addr,e)}function _b(n,e){n.uniform3uiv(this.addr,e)}function Mb(n,e){n.uniform4uiv(this.addr,e)}function bb(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fc(Bm):o=Om;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function vb(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vm,r[o])}function Sb(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Fc(km):o=Hm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wb(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zm,r[o])}function Tb(n){switch(n){case 5126:return ob;case 35664:return ab;case 35665:return lb;case 35666:return cb;case 35674:return hb;case 35675:return ub;case 35676:return fb;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return xb;case 36294:return yb;case 36295:return _b;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}var Bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}},ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tb(t.type)}},zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function bm(n,e){n.seq.push(e),n.map[e.id]=e}function Ab(n,e,t){let i=n.name,s=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),o=Du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bm(t,c===void 0?new Bu(a,n,e):new ku(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new zu(a),bm(t,f)),t=f}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ab(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function vm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Eb=37297,Rb=0;function Cb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Sm=new Ze;function Ib(n){it._getMatrix(Sm,it.workingColorSpace,n);let e=`mat3( ${Sm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case No:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cb(n.getShaderSource(e),a)}else return r}function Pb(n,e){let t=Ib(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lb={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function Nb(n,e){let t=Lb[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new H;function Ub(){it.getLuminanceCoefficients(Ic);let n=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Db(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Fb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ob(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ga(n){return n!==""}function Tm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Am(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(n){return n.replace(Bb,kb)}function kb(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vu(t)}var zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(n){return n.replace(zb,Vb)}function Vb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Hb={[ir]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Gb(n){return Hb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wb={[Ts]:"ENVMAP_MODE_REFRACTION"};function Xb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qb={[au]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function Yb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qb[n.combine]||"ENVMAP_BLENDING_NONE"}function jb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xb(t),f=Yb(t),u=Db(t),d=Fb(r),m=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(_=[Rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[Rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?tt.tonemapping_pars_fragment:"",t.toneMapping!==jn?Nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Pb("linearToOutputTexel",t.outputColorSpace),Ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=Vu(o),o=Tm(o,t),o=Am(o,t),a=Vu(a),a=Tm(a,t),a=Am(a,t),o=Em(o),a=Em(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+_+o,M=p+g+a,b=vm(s,s.VERTEX_SHADER,y),S=vm(s,s.FRAGMENT_SHADER,M);s.attachShader(m,b),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(w){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",A=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(S)||"",I=C.trim(),R=A.trim(),N=E.trim(),L=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,S);else{let U=wm(s,b,"vertex"),O=wm(s,S,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+U+`
`+O)}else I!==""?Ve("WebGLProgram: Program Info Log:",I):(R===""||N==="")&&(D=!1);D&&(w.diagnostics={runnable:L,programLog:I,vertexShader:{log:R,prefix:_},fragmentShader:{log:N,prefix:g}})}s.deleteShader(b),s.deleteShader(S),x=new no(s,m),T=Ob(s,m)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Eb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var Zb=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gu(e),t.set(e,i)),i}},Gu=class{constructor(e){this.id=Zb++,this.code=e,this.usedTimes=0}};function Jb(n){return n===As||n===ua||n===fa}function Kb(n,e,t,i,s,r){let o=new Fo,a=new Hu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,P,w,C,A){let E=w.fog,I=C.geometry,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||R,N),D=u[x.type],U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,B=O!==void 0?O.length:0,F=0;I.morphAttributes.position!==void 0&&(F=1),I.morphAttributes.normal!==void 0&&(F=2),I.morphAttributes.color!==void 0&&(F=3);let G,V,W,Y;if(D){let Ie=Ui[D];G=Ie.vertexShader,V=Ie.fragmentShader}else{G=x.vertexShader,V=x.fragmentShader;let Ie=a.getVertexShaderStage(x),et=a.getFragmentShaderStage(x);a.update(x,Ie,et),W=Ie.id,Y=et.id}let J=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),ie=C.isInstancedMesh===!0,le=C.isBatchedMesh===!0,te=!!x.map,he=!!x.matcap,me=!!L,ge=me&&L.isPMREMTexture===!0,ve=!!x.aoMap,pe=!!x.lightMap,He=!!x.bumpMap&&x.wireframe===!1,Oe=!!x.normalMap,yt=!!x.displacementMap,_t=!!x.emissiveMap,bt=!!x.metalnessMap,It=!!x.roughnessMap,Gt=x.anisotropy>0,K=x.clearcoat>0,Nt=x.diffuseRoughness>0,pt=x.dispersion>0,wt=x.retroreflectivity>0,_e=x.iridescence>0,Bt=x.sheen>0,We=x.transmission>0,Je=Gt&&!!x.anisotropyMap,X=K&&!!x.clearcoatMap,k=K&&!!x.clearcoatNormalMap,$=K&&!!x.clearcoatRoughnessMap,ue=Nt&&!!x.diffuseRoughnessMap,ce=_e&&!!x.iridescenceMap,Me=_e&&!!x.iridescenceThicknessMap,Se=Bt&&!!x.sheenColorMap,oe=Bt&&!!x.sheenRoughnessMap,ae=!!x.specularMap,be=!!x.specularColorMap,Ue=!!x.specularIntensityMap,q=We&&!!x.transmissionMap,se=We&&!!x.thicknessMap,fe=!!x.gradientMap,xe=!!x.alphaMap,Ee=x.alphaTest>0,Ce=!!x.alphaHash,Xe=!!x.extensions,de=jn;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(de=n.toneMapping);let Qe=ge?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ze={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:G,fragmentShader:V,defines:x.defines,customVertexShaderID:W,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:le,batchingColor:le&&C._colorsTexture!==null,instancing:ie,instancingColor:ie&&C.instanceColor!==null,instancingMorph:ie&&C.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:he,envMap:me,envMapMode:me&&L.mapping,envMapPMREM:ge,envMapMaxLod:ge?Qe.length-1:null,envMapSize:ge?Qe[0].width:null,aoMap:ve,lightMap:pe,bumpMap:He,normalMap:Oe,displacementMap:yt,emissiveMap:_t,normalMapObjectSpace:Oe&&x.normalMapType===Jp,normalMapTangentSpace:Oe&&x.normalMapType===Ec,packedNormalMap:Oe&&x.normalMapType===Ec&&Jb(x.normalMap.format),metalnessMap:bt,roughnessMap:It,anisotropy:Gt,anisotropyMap:Je,clearcoat:K,clearcoatMap:X,clearcoatNormalMap:k,clearcoatRoughnessMap:$,diffuseRoughness:Nt,diffuseRoughnessMap:ue,dispersion:pt,retroreflection:wt,iridescence:_e,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:Bt,sheenColorMap:Se,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:be,specularIntensityMap:Ue,transmission:We,transmissionMap:q,thicknessMap:se,gradientMap:fe,opaque:x.transparent===!1&&x.blending===$r&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ee,alphaHash:Ce,combine:x.combine,mapUv:te&&d(x.map.channel),aoMapUv:ve&&d(x.aoMap.channel),lightMapUv:pe&&d(x.lightMap.channel),bumpMapUv:He&&d(x.bumpMap.channel),normalMapUv:Oe&&d(x.normalMap.channel),displacementMapUv:yt&&d(x.displacementMap.channel),emissiveMapUv:_t&&d(x.emissiveMap.channel),metalnessMapUv:bt&&d(x.metalnessMap.channel),roughnessMapUv:It&&d(x.roughnessMap.channel),anisotropyMapUv:Je&&d(x.anisotropyMap.channel),clearcoatMapUv:X&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:k&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(x.sheenRoughnessMap.channel),specularMapUv:ae&&d(x.specularMap.channel),specularColorMapUv:be&&d(x.specularColorMap.channel),specularIntensityMapUv:Ue&&d(x.specularIntensityMap.channel),transmissionMapUv:q&&d(x.transmissionMap.channel),thicknessMapUv:se&&d(x.thicknessMap.channel),alphaMapUv:xe&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Oe||Gt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(te||xe),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:F,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ut,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let T=u[x.type],P;if(T){let w=Ui[T];P=lm.clone(w.uniforms)}else P=x.uniforms;return P}function M(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new jb(n,T,x,s),c.push(P),h.set(T,P)),P}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:v}}function $b(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Im(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,_,g,p){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},n[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=p),e++,y}function l(u,d,m,_,g,p,y){y.reversedDepth===!0&&(g=-g);let M=a(u,d,m,_,g,p);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(u,d,m,_,g,p){let y=a(u,d,m,_,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||Qb),i.length>1&&i.sort(d||Cm),s.length>1&&s.sort(d||Cm)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ev(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Im,n.set(i,[o])):s>=r.length?(o=new Im,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ne};break;case"SpotLight":t={position:new H,direction:new H,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iv=0;function sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rv(n){let e=new tv,t=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ke,o=new ke;function a(c){let h=0,f=0,u=0,d=0,m=0,_=0,g=0,p=0,y=0,M=0,b=0,S=0,v=0,x=0,T=0,P=0;c.sort(sv);for(let C=0,A=c.length;C<A;C++){let E=c[C],I=E.color,R=E.intensity,N=E.distance,L=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===As?L=E.shadow.map.texture:L=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=I.r*R,f+=I.g*R,u+=I.b*R;else if(E.isSunLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,O=t.get(E);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=O,i.sunShadowMap[m]=L;let B=U.getViewportCount();for(let F=0;F<B;F++)i.sunShadowMatrix[_+F]=U.getMatrix(F),i.sunShadowCascade[_+F]=U._cascadeData[F];_+=B,m++}i.sun[d]=D,d++}else if(E.isDirectionalLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,O=t.get(E);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,i.directionalShadow[g]=O,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=E.shadow.matrix,S++}i.directional[g]=D,g++}else if(E.isSpotLight){let D=e.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(I).multiplyScalar(R),D.distance=N,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,i.spot[y]=D;let U=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,U.updateMatrices(E),E.castShadow&&P++),i.spotLightMatrix[y]=U.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=L,x++}y++}else if(E.isRectAreaLight){let D=e.get(E);D.color.copy(I).multiplyScalar(R),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),i.rectArea[M]=D,M++}else if(E.isPointLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let U=E.shadow,O=t.get(E);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=E.shadow.matrix,v++}i.point[p]=D,p++}else if(E.isHemisphereLight){let D=e.get(E);D.skyColor.copy(E.color).multiplyScalar(R),D.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[b]=D,b++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let w=i.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==y||w.rectAreaLength!==M||w.hemiLength!==b||w.numSunShadows!==m||w.numDirectionalShadows!==S||w.numPointShadows!==v||w.numSpotShadows!==x||w.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=M,i.point.length=p,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,w.sunLength=d,w.directionalLength=g,w.pointLength=p,w.spotLength=y,w.rectAreaLength=M,w.hemiLength=b,w.numSunShadows=m,w.numDirectionalShadows=S,w.numPointShadows=v,w.numSpotShadows=x,w.numSpotMaps=T,i.version=iv++)}function l(c,h){let f=0,u=0,d=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(b.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function Pm(n){let e=new rv(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ov(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pm(n),e.set(s,[a])):r>=o.length?(a=new Pm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],hv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Lm=new ke,ma=new H,Fu=new H;function uv(n,e,t){let i=new Ss,s=new je,r=new je,o=new ct,a=new Pl,l=new Ll,c={},h=t.maxTextureSize,f={[Ci]:vn,[vn]:Ci,[ut]:ut},u=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:av,fragmentShader:lv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new st;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let p=this.type;this.render=function(v,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Sp&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let P=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),A=n.state;A.setBlending(sr),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let E=p!==this.type;E&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(R=>R.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,R=v.length;I<R;I++){let N=v[I],L=N.shadow;if(L===void 0){Ve("WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let D=L.getFrameExtents();s.multiply(D),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,L.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||E===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Kr){if(N.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Un(s.x,s.y,{format:As,type:pi,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),L.map.texture.name=N.name+".shadowMap",L.map.depthTexture=new Qi(s.x,s.y,Sn),L.map.depthTexture.name=N.name+".shadowMapDepth",L.map.depthTexture.format=Si,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ct,L.map.depthTexture.magFilter=Ct}else N.isPointLight?(L.map=new xa(s.x),L.map.depthTexture=new Wo(s.x,di)):(L.map=new Un(s.x,s.y),L.map.depthTexture=new Qi(s.x,s.y,di)),L.map.depthTexture.name=N.name+".shadowMap",L.map.depthTexture.format=Si,this.type===ir?(L.map.depthTexture.compareFunction=U?wu:Su,L.map.depthTexture.minFilter=Zt,L.map.depthTexture.magFilter=Zt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ct,L.map.depthTexture.magFilter=Ct);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let O=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();N.isPointLight!==!0&&L.updateMatrices(N,T);let B=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:T.layers;for(let F=0;F<O;F++){let G=L.getCamera(F);if(N.isPointLight){let V=L.camera,W=L.matrix,Y=N.distance||V.far;Y!==V.far&&(V.far=Y,V.updateProjectionMatrix()),ma.setFromMatrixPosition(N.matrixWorld),V.position.copy(ma),Fu.copy(V.position),Fu.add(cv[F]),V.up.copy(hv[F]),V.lookAt(Fu),V.updateMatrixWorld(),W.makeTranslation(-ma.x,-ma.y,-ma.z),Lm.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Lm,V.coordinateSystem,V.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,F),n.clear();else{F===0&&(n.setRenderTarget(L.map),n.clear());let V=L.getViewport(F);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),A.viewport(o)}i=L.getFrustum(F),b(x,T,G,N,B,this.type)}L.isPointLightShadow!==!0&&this.type===Kr&&y(L,T),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(P,w,C)};function y(v,x){let T=e.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Un(s.x,s.y,{format:As,type:pi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(x,null,T,u,_,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(x,null,T,d,_,null)}function M(v,x,T,P){let w=null,C=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)w=C;else if(w=T.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let A=w.uuid,E=x.uuid,I=c[A];I===void 0&&(I={},c[A]=I);let R=I[E];R===void 0&&(R=w.clone(),I[E]=R,x.addEventListener("dispose",S)),w=R}if(w.visible=x.visible,w.wireframe=x.wireframe,P===Kr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let A=n.properties.get(w);A.light=T}return w}function b(v,x,T,P,w,C){if(v.visible===!1)return;if(v.layers.test(w)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===Kr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let I=e.update(v),R=v.material;if(Array.isArray(R)){let N=I.groups;for(let L=0,D=N.length;L<D;L++){let U=N[L],O=R[U.materialIndex];if(O&&O.visible){let B=M(v,O,P,C);v.onBeforeShadow(n,v,x,T,I,B,U),n.renderBufferDirect(T,null,I,B,v,U),v.onAfterShadow(n,v,x,T,I,B,U)}}}else if(R.visible){let N=M(v,R,P,C);v.onBeforeShadow(n,v,x,T,I,N,null),n.renderBufferDirect(T,null,I,N,v,null),v.onAfterShadow(n,v,x,T,I,N,null)}}let E=v.children;for(let I=0,R=E.length;I<R;I++)b(E[I],x,T,P,w,C)}function S(v){v.target.removeEventListener("dispose",S);for(let T in c){let P=c[T],w=v.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function fv(n,e){function t(){let q=!1,se=new ct,fe=null,xe=new ct(0,0,0,0);return{setMask:function(Ee){fe!==Ee&&!q&&(n.colorMask(Ee,Ee,Ee,Ee),fe=Ee)},setLocked:function(Ee){q=Ee},setClear:function(Ee,Ce,Xe,de,Qe){Qe===!0&&(Ee*=de,Ce*=de,Xe*=de),se.set(Ee,Ce,Xe,de),xe.equals(se)===!1&&(n.clearColor(Ee,Ce,Xe,de),xe.copy(se))},reset:function(){q=!1,fe=null,xe.set(-1,0,0,0)}}}function i(){let q=!1,se=!1,fe=null,xe=null,Ee=null;return{setReversed:function(Ce){if(se!==Ce){let Xe=e.get("EXT_clip_control");Ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),se=Ce;let de=Ee;Ee=null,this.setClear(de)}},getReversed:function(){return se},setTest:function(Ce){Ce?j(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(Ce){fe!==Ce&&!q&&(n.depthMask(Ce),fe=Ce)},setFunc:function(Ce){if(se&&(Ce=om[Ce]),xe!==Ce){switch(Ce){case xl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case bl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Ce}},setLocked:function(Ce){q=Ce},setClear:function(Ce){Ee!==Ce&&(Ee=Ce,se&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){q=!1,fe=null,xe=null,Ee=null,se=!1}}}function s(){let q=!1,se=null,fe=null,xe=null,Ee=null,Ce=null,Xe=null,de=null,Qe=null;return{setTest:function(ze){q||(ze?j(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(ze){se!==ze&&!q&&(n.stencilMask(ze),se=ze)},setFunc:function(ze,Ie,et){(fe!==ze||xe!==Ie||Ee!==et)&&(n.stencilFunc(ze,Ie,et),fe=ze,xe=Ie,Ee=et)},setOp:function(ze,Ie,et){(Ce!==ze||Xe!==Ie||de!==et)&&(n.stencilOp(ze,Ie,et),Ce=ze,Xe=Ie,de=et)},setLocked:function(ze){q=ze},setClear:function(ze){Qe!==ze&&(n.clearStencil(ze),Qe=ze)},reset:function(){q=!1,se=null,fe=null,xe=null,Ee=null,Ce=null,Xe=null,de=null,Qe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,g=!1,p=null,y=null,M=null,b=null,S=null,v=null,x=null,T=new Ne(0,0,0),P=0,w=!1,C=null,A=null,E=null,I=null,R=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,D=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=D>=1):U.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=D>=2);let O=null,B={},F=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),V=new ct().fromArray(F),W=new ct().fromArray(G);function Y(q,se,fe,xe){let Ee=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(q,Ce),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<fe;Xe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(se+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Ce}let J={};J[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Dr),Oe(!1),yt(tu),j(n.CULL_FACE),pe(sr);function j(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function ie(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function le(q,se){return q===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===se&&u[n.READ_FRAMEBUFFER]===se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,se),u[n.DRAW_FRAMEBUFFER]=se,u[n.READ_FRAMEBUFFER]=se,!0):u[q]===se?!1:(n.bindFramebuffer(q,se),u[q]=se,!0)}function te(q){return q===n.FRAMEBUFFER&&(q=n.DRAW_FRAMEBUFFER),u[q]||null}function he(q,se){let fe=m,xe=!1;if(q){fe=d.get(se),fe===void 0&&(fe=[],d.set(se,fe));let Ee=q.textures;if(fe.length!==Ee.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Xe=Ee.length;Ce<Xe;Ce++)fe[Ce]=n.COLOR_ATTACHMENT0+Ce;fe.length=Ee.length,xe=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,xe=!0);xe&&n.drawBuffers(fe)}function me(q){return _!==q?(n.useProgram(q),_=q,!0):!1}let ge={[rr]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};ge[Ep]=n.MIN,ge[Rp]=n.MAX;let ve={[Cp]:n.ZERO,[Ip]:n.ONE,[Pp]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[Op]:n.SRC_ALPHA_SATURATE,[Dp]:n.DST_COLOR,[Np]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[ou]:n.ONE_MINUS_SRC_ALPHA,[Fp]:n.ONE_MINUS_DST_COLOR,[Up]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(q,se,fe,xe,Ee,Ce,Xe,de,Qe,ze){if(q===sr){g===!0&&(ie(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),q!==wp){if(q!==p||ze!==w){if((y!==rr||S!==rr)&&(n.blendEquation(n.FUNC_ADD),y=rr,S=rr),ze)switch(q){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nu:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",q);break}else switch(q){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",q);break}M=null,b=null,v=null,x=null,T.set(0,0,0),P=0,p=q,w=ze}return}Ee=Ee||se,Ce=Ce||fe,Xe=Xe||xe,(se!==y||Ee!==S)&&(n.blendEquationSeparate(ge[se],ge[Ee]),y=se,S=Ee),(fe!==M||xe!==b||Ce!==v||Xe!==x)&&(n.blendFuncSeparate(ve[fe],ve[xe],ve[Ce],ve[Xe]),M=fe,b=xe,v=Ce,x=Xe),(de.equals(T)===!1||Qe!==P)&&(n.blendColor(de.r,de.g,de.b,Qe),T.copy(de),P=Qe),p=q,w=!1}function He(q,se){q.side===ut?ie(n.CULL_FACE):j(n.CULL_FACE);let fe=q.side===vn;se&&(fe=!fe),Oe(fe),q.blending===$r&&q.transparent===!1?pe(sr):pe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let xe=q.stencilWrite;a.setTest(xe),xe&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),bt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(q){C!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),C=q)}function yt(q){q!==bp?(j(n.CULL_FACE),q!==A&&(q===tu?n.cullFace(n.BACK):q===vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),A=q}function _t(q){q!==E&&(L&&n.lineWidth(q),E=q)}function bt(q,se,fe){q?(j(n.POLYGON_OFFSET_FILL),(I!==se||R!==fe)&&(I=se,R=fe,o.getReversed()&&(se=-se,fe=-fe),n.polygonOffset(se,fe))):ie(n.POLYGON_OFFSET_FILL)}function It(q){q?j(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function Gt(q){q===void 0&&(q=n.TEXTURE0+N-1),O!==q&&(n.activeTexture(q),O=q)}function K(q,se,fe){fe===void 0&&(O===null?fe=n.TEXTURE0+N-1:fe=O);let xe=B[fe];xe===void 0&&(xe={type:void 0,texture:void 0},B[fe]=xe),(xe.type!==q||xe.texture!==se)&&(O!==fe&&(n.activeTexture(fe),O=fe),n.bindTexture(q,se||J[q]),xe.type=q,xe.texture=se)}function Nt(){let q=B[O];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function _e(){try{n.texSubImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function Bt(){try{n.texSubImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function Je(){try{n.compressedTexSubImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function X(){try{n.texStorage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function k(){try{n.texStorage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function $(){try{n.texImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function ue(){try{n.texImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function ce(q){return f[q]!==void 0?f[q]:n.getParameter(q)}function Me(q,se){f[q]!==se&&(n.pixelStorei(q,se),f[q]=se)}function Se(q){V.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),V.copy(q))}function oe(q){W.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),W.copy(q))}function ae(q,se){let fe=c.get(se);fe===void 0&&(fe=new WeakMap,c.set(se,fe));let xe=fe.get(q);xe===void 0&&(xe=n.getUniformBlockIndex(se,q.name),n.uniformBlockBinding(se,xe,xe),fe.set(q,xe))}function be(q,se,fe){let Ee=c.get(se).get(q);l[Ee]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,fe),l[Ee]=fe)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},O=null,B={},u={},l={},d=new WeakMap,m=[],_=null,g=!1,p=null,y=null,M=null,b=null,S=null,v=null,x=null,T=new Ne(0,0,0),P=0,w=!1,C=null,A=null,E=null,I=null,R=null,V.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ie,bindFramebuffer:le,getBoundFramebuffer:te,drawBuffers:he,useProgram:me,setBlending:pe,setMaterial:He,setFlipSided:Oe,setCullFace:yt,setLineWidth:_t,setPolygonOffset:bt,setScissorTest:It,activeTexture:Gt,bindTexture:K,unbindTexture:Nt,compressedTexImage2D:pt,compressedTexImage3D:wt,texImage2D:$,texImage3D:ue,pixelStorei:Me,getParameter:ce,updateUBOMapping:ae,uniformBlockBinding:be,texStorage2D:X,texStorage3D:k,texSubImage2D:_e,texSubImage3D:Bt,compressedTexSubImage2D:We,compressedTexSubImage3D:Je,scissor:Se,viewport:oe,reset:Ue}}function dv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(X=>m.delete(X)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(X,k){return g?new OffscreenCanvas(X,k):Br("canvas")}function y(X,k,$){let ue=1,ce=Je(X);if((ce.width>$||ce.height>$)&&(ue=$/Math.max(ce.width,ce.height)),ue<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let Me=Math.floor(ue*ce.width),Se=Math.floor(ue*ce.height);u===void 0&&(u=p(Me,Se));let oe=k?p(Me,Se):u;return oe.width=Me,oe.height=Se,oe.getContext("2d").drawImage(X,0,0,Me,Se),Ve("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Se+")."),oe}else return"data"in X&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),X;return X}function M(X){return X.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:X.generateMipmaps}function b(X){n.generateMipmap(X)}function S(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(X,k,$,ue,ce,Me=!1){if(X!==null){if(n[X]!==void 0)return n[X];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Se;ue&&(Se=e.get("EXT_texture_norm16"),Se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=k;if(k===n.RED&&($===n.FLOAT&&(oe=n.R32F),$===n.HALF_FLOAT&&(oe=n.R16F),$===n.UNSIGNED_BYTE&&(oe=n.R8),$===n.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),$===n.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),k===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.R8UI),$===n.UNSIGNED_SHORT&&(oe=n.R16UI),$===n.UNSIGNED_INT&&(oe=n.R32UI),$===n.BYTE&&(oe=n.R8I),$===n.SHORT&&(oe=n.R16I),$===n.INT&&(oe=n.R32I)),k===n.RG&&($===n.FLOAT&&(oe=n.RG32F),$===n.HALF_FLOAT&&(oe=n.RG16F),$===n.UNSIGNED_BYTE&&(oe=n.RG8),$===n.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),$===n.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),k===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RG8UI),$===n.UNSIGNED_SHORT&&(oe=n.RG16UI),$===n.UNSIGNED_INT&&(oe=n.RG32UI),$===n.BYTE&&(oe=n.RG8I),$===n.SHORT&&(oe=n.RG16I),$===n.INT&&(oe=n.RG32I)),k===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),$===n.UNSIGNED_INT&&(oe=n.RGB32UI),$===n.BYTE&&(oe=n.RGB8I),$===n.SHORT&&(oe=n.RGB16I),$===n.INT&&(oe=n.RGB32I)),k===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),$===n.UNSIGNED_INT&&(oe=n.RGBA32UI),$===n.BYTE&&(oe=n.RGBA8I),$===n.SHORT&&(oe=n.RGBA16I),$===n.INT&&(oe=n.RGBA32I)),k===n.RGB&&($===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),$===n.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),k===n.RGBA){let ae=Me?No:it.getTransfer(ce);$===n.FLOAT&&(oe=n.RGBA32F),$===n.HALF_FLOAT&&(oe=n.RGBA16F),$===n.UNSIGNED_BYTE&&(oe=ae===gt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),$===n.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(X,k){let $;return X?k===null||k===di||k===or?$=n.DEPTH24_STENCIL8:k===Sn?$=n.DEPTH32F_STENCIL8:k===eo&&($=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===di||k===or?$=n.DEPTH_COMPONENT24:k===Sn?$=n.DEPTH_COMPONENT32F:k===eo&&($=n.DEPTH_COMPONENT16),$}function T(X,k){return M(X)===!0||X.isFramebufferTexture&&X.minFilter!==Ct&&X.minFilter!==Zt?Math.log2(Math.max(k.width,k.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?k.mipmaps.length:1}function P(X){let k=new WeakRef(X);i.get(X).__ref=k,m.add(k),_.register(X,k,k)}function w(X){let k=i.get(X).__ref;k!==void 0&&(m.delete(k),_.unregister(k))}function C(X){E(X.target)}function A(X){I(X.target)}function E(X){X.removeEventListener("dispose",C),w(X),N(X),X.isVideoTexture&&h.delete(X),X.isHTMLTexture&&f.delete(X)}function I(X){X.removeEventListener("dispose",A),w(X),D(X)}function R(){for(let X of m){let k=X.deref();k!==void 0&&(k.isRenderTarget===!0?I(k):E(k))}m.clear(),f.clear()}function N(X){let k=i.get(X);if(k.__webglInit===void 0)return;let $=X.source,ue=d.get($);if(ue){let ce=ue[k.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&L(X),Object.keys(ue).length===0&&d.delete($)}i.remove(X)}function L(X){let k=i.get(X);n.deleteTexture(k.__webglTexture);let $=X.source,ue=d.get($);delete ue[k.__cacheKey],o.memory.textures--}function D(X){let k=i.get(X);k.__depthDisposeCallback&&k.__depthDisposeCallback();let $=X.depthTexture;if($&&$.renderTarget===X&&E($),X.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(k.__webglFramebuffer[ce]))for(let Me=0;Me<k.__webglFramebuffer[ce].length;Me++)n.deleteFramebuffer(k.__webglFramebuffer[ce][Me]);else n.deleteFramebuffer(k.__webglFramebuffer[ce]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[ce])}else{if(Array.isArray(k.__webglFramebuffer))for(let ce=0;ce<k.__webglFramebuffer.length;ce++)n.deleteFramebuffer(k.__webglFramebuffer[ce]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ce=0;ce<k.__webglColorRenderbuffer.length;ce++)k.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[ce]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let ue=X.textures;for(let ce=0,Me=ue.length;ce<Me;ce++){let Se=i.get(ue[ce]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(ue[ce])}i.remove(X)}let U=0;function O(){U=0}function B(){return U}function F(X){U=X}function G(){let X=U;return X>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,X}function V(X){let k=[];return k.push(X.wrapS),k.push(X.wrapT),k.push(X.wrapR||0),k.push(X.magFilter),k.push(X.minFilter),k.push(X.anisotropy),k.push(X.internalFormat),k.push(X.format),k.push(X.type),k.push(X.generateMipmaps),k.push(X.mipmapsAutoUpdate),k.push(X.premultiplyAlpha),k.push(X.flipY),k.push(X.unpackAlignment),k.push(X.colorSpace),k.join()}function W(X,k){let $=i.get(X);if(X.isVideoTexture&&Bt(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&$.__version!==X.version){let ue=X.image;if(ue===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{pe($,X,k);return}}else X.isExternalTexture&&($.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+k)}function Y(X,k){let $=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&$.__version!==X.version){pe($,X,k);return}else X.isExternalTexture&&($.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+k)}function J(X,k){let $=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&$.__version!==X.version){pe($,X,k);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+k)}function j(X,k){let $=i.get(X);if(X.version>0&&$.__version!==X.version){He($,X,k);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+k)}let ie={[Tn]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[Fr]:n.MIRRORED_REPEAT},le={[Ct]:n.NEAREST,[Qr]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},te={[$p]:n.NEVER,[Tu]:n.ALWAYS,[Qp]:n.LESS,[Su]:n.LEQUAL,[em]:n.EQUAL,[wu]:n.GEQUAL,[tm]:n.GREATER,[nm]:n.NOTEQUAL};function he(X,k){let $=k.magFilter,ue=k.minFilter;if(k.type===Sn&&k.format!==Si&&k.format!==Pi&&e.has("OES_texture_float_linear")===!1&&(($!==Ct||ue!==Ct&&ue!==Qr)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ct,ue=ue!==Ct&&ue!==Zt&&k.mipmaps.length>0?Qr:Ct),n.texParameteri(X,n.TEXTURE_WRAP_S,ie[k.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,ie[k.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,ie[k.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,le[$]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,le[ue]),k.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,te[k.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Ct||k.minFilter!==oa&&k.minFilter!==Ii||k.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");n.texParameterf(X,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function me(X,k){let $=!1;X.__webglInit===void 0&&(X.__webglInit=!0,k.addEventListener("dispose",C),P(k));let ue=k.source,ce=d.get(ue);ce===void 0&&(ce={},d.set(ue,ce));let Me=V(k);if(Me!==X.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ce[Me].usedTimes++;let Se=ce[X.__cacheKey];Se!==void 0&&(ce[X.__cacheKey].usedTimes--,Se.usedTimes===0&&L(k)),X.__cacheKey=Me,X.__webglTexture=ce[Me].texture}return $}function ge(X,k,$){return Math.floor(Math.floor(X/$)/k)}function ve(X,k,$,ue){let Me=X.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,k.width,k.height,$,ue,k.data);else{Me.sort((Ue,q)=>Ue.start-q.start);let Se=0;for(let Ue=1;Ue<Me.length;Ue++){let q=Me[Se],se=Me[Ue],fe=q.start+q.count,xe=ge(se.start,k.width,4),Ee=ge(q.start,k.width,4);se.start<=fe+1&&xe===Ee&&ge(se.start+se.count-1,k.width,4)===xe?q.count=Math.max(q.count,se.start+se.count-q.start):(++Se,Me[Se]=se)}Me.length=Se+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,k.width);for(let Ue=0,q=Me.length;Ue<q;Ue++){let se=Me[Ue],fe=Math.floor(se.start/4),xe=Math.ceil(se.count/4),Ee=fe%k.width,Ce=Math.floor(fe/k.width),Xe=xe,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Ee,Ce,Xe,de,$,ue,k.data)}X.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function pe(X,k,$){let ue=n.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),k.isData3DTexture&&(ue=n.TEXTURE_3D);let ce=me(X,k),Me=k.source;t.bindTexture(ue,X.__webglTexture,n.TEXTURE0+$);let Se=i.get(Me);if(Me.version!==Se.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&k.image instanceof ImageBitmap)===!1){let de=it.getPrimaries(it.workingColorSpace),Qe=k.colorSpace===os?null:it.getPrimaries(k.colorSpace),ze=k.colorSpace===os||de===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment);let ae=y(k.image,!1,s.maxTextureSize);ae=We(k,ae);let be=r.convert(k.format,k.colorSpace),Ue=r.convert(k.type),q=v(k.internalFormat,be,Ue,k.normalized,k.colorSpace,k.isVideoTexture);he(ue,k);let se,fe=k.mipmaps,xe=k.isVideoTexture!==!0,Ee=Se.__version===void 0||ce===!0,Ce=Me.dataReady,Xe=T(k,ae);if(k.isDepthTexture)q=x(k.format===Pi,k.type),Ee&&(xe?t.texStorage2D(n.TEXTURE_2D,1,q,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,q,ae.width,ae.height,0,be,Ue,null));else if(k.isDataTexture)if(fe.length>0){xe&&Ee&&t.texStorage2D(n.TEXTURE_2D,Xe,q,fe[0].width,fe[0].height);for(let de=0,Qe=fe.length;de<Qe;de++)se=fe[de],xe?Ce&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,be,Ue,se.data):t.texImage2D(n.TEXTURE_2D,de,q,se.width,se.height,0,be,Ue,se.data);k.generateMipmaps=!1}else xe?(Ee&&t.texStorage2D(n.TEXTURE_2D,Xe,q,ae.width,ae.height),Ce&&ve(k,ae,be,Ue)):t.texImage2D(n.TEXTURE_2D,0,q,ae.width,ae.height,0,be,Ue,ae.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){xe&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,q,fe[0].width,fe[0].height,ae.depth);for(let de=0,Qe=fe.length;de<Qe;de++)if(se=fe[de],k.format!==Zn)if(be!==null)if(xe){if(Ce)if(k.layerUpdates.size>0){let ze=Uu(se.width,se.height,k.format,k.type);for(let Ie of k.layerUpdates){let et=se.data.subarray(Ie*ze/se.data.BYTES_PER_ELEMENT,(Ie+1)*ze/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ie,se.width,se.height,1,be,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,ae.depth,be,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,q,se.width,se.height,ae.depth,0,se.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,ae.depth,be,Ue,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,q,se.width,se.height,ae.depth,0,be,Ue,se.data);k.layerUpdates.size>0&&k.clearLayerUpdates()}else{xe&&Ee&&t.texStorage2D(n.TEXTURE_2D,Xe,q,fe[0].width,fe[0].height);for(let de=0,Qe=fe.length;de<Qe;de++)se=fe[de],k.format!==Zn?be!==null?xe?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,be,se.data):t.compressedTexImage2D(n.TEXTURE_2D,de,q,se.width,se.height,0,se.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ce&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,be,Ue,se.data):t.texImage2D(n.TEXTURE_2D,de,q,se.width,se.height,0,be,Ue,se.data)}else if(k.isDataArrayTexture)if(xe){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,q,ae.width,ae.height,ae.depth),Ce)if(k.layerUpdates.size>0){let de=Uu(ae.width,ae.height,k.format,k.type);for(let Qe of k.layerUpdates){let ze=ae.data.subarray(Qe*de/ae.data.BYTES_PER_ELEMENT,(Qe+1)*de/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,ae.width,ae.height,1,be,Ue,ze)}k.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,Ue,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,q,ae.width,ae.height,ae.depth,0,be,Ue,ae.data);else if(k.isData3DTexture)xe?(Ee&&t.texStorage3D(n.TEXTURE_3D,Xe,q,ae.width,ae.height,ae.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,Ue,ae.data)):t.texImage3D(n.TEXTURE_3D,0,q,ae.width,ae.height,ae.depth,0,be,Ue,ae.data);else if(k.isFramebufferTexture){if(Ee)if(xe)t.texStorage2D(n.TEXTURE_2D,Xe,q,ae.width,ae.height);else{let de=ae.width,Qe=ae.height;for(let ze=0;ze<Xe;ze++)t.texImage2D(n.TEXTURE_2D,ze,q,de,Qe,0,be,Ue,null),de>>=1,Qe>>=1}}else if(k.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==de){de.appendChild(ae),f.add(k),de.onpaint=et=>{let Wt=et.changedElements;for(let ii of f)Wt.includes(ii.image)&&(ii.needsUpdate=!0)},de.requestPaint();return}let Qe;try{Qe=de.getElementImageDefaultSize(ae)}catch(et){if(et.name!=="InvalidStateError")throw et;de.requestPaint();return}let ze=Math.ceil(Qe.width),Ie=Math.ceil(Qe.height);if(ze===0||Ie===0)return;(Ee||X.__width!==ze||X.__height!==Ie)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Ie,0,n.RGBA,n.UNSIGNED_BYTE,null),X.__width=ze,X.__height=Ie),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:ze,height:Ie}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(xe&&Ee){let de=Je(fe[0]);t.texStorage2D(n.TEXTURE_2D,Xe,q,de.width,de.height)}for(let de=0,Qe=fe.length;de<Qe;de++)se=fe[de],xe?Ce&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,be,Ue,se):t.texImage2D(n.TEXTURE_2D,de,q,be,Ue,se);k.generateMipmaps=!1}else if(xe){if(Ee){let de=Je(ae);t.texStorage2D(n.TEXTURE_2D,Xe,q,de.width,de.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Ue,ae)}else t.texImage2D(n.TEXTURE_2D,0,q,be,Ue,ae);M(k)&&k.mipmapsAutoUpdate===!0&&b(ue),Se.__version=Me.version,k.onUpdate&&k.onUpdate(k)}X.__version=k.version}function He(X,k,$){if(k.image.length!==6)return;let ue=me(X,k),ce=k.source;t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+$);let Me=i.get(ce);if(ce.version!==Me.__version||ue===!0){t.activeTexture(n.TEXTURE0+$);let Se=it.getPrimaries(it.workingColorSpace),oe=k.colorSpace===os?null:it.getPrimaries(k.colorSpace),ae=k.colorSpace===os||Se===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let be=k.isCompressedTexture||k.image[0].isCompressedTexture,Ue=k.image[0]&&k.image[0].isDataTexture,q=[];for(let Ie=0;Ie<6;Ie++)!be&&!Ue?q[Ie]=y(k.image[Ie],!0,s.maxCubemapSize):q[Ie]=Ue?k.image[Ie].image:k.image[Ie],q[Ie]=We(k,q[Ie]);let se=q[0],fe=r.convert(k.format,k.colorSpace),xe=r.convert(k.type),Ee=v(k.internalFormat,fe,xe,k.normalized,k.colorSpace),Ce=k.isVideoTexture!==!0,Xe=Me.__version===void 0||ue===!0,de=ce.dataReady,Qe=T(k,se);he(n.TEXTURE_CUBE_MAP,k);let ze;if(k.isDepthTexture){if(Ee=x(k.format===Pi,k.type),Xe)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,se.width,se.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,se.width,se.height,0,fe,xe,null)}else if(be){Ce&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Ee,se.width,se.height);for(let Ie=0;Ie<6;Ie++){ze=q[Ie].mipmaps;for(let et=0;et<ze.length;et++){let Wt=ze[et];k.format!==Zn?fe!==null?Ce?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et,0,0,Wt.width,Wt.height,fe,Wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et,Ee,Wt.width,Wt.height,0,Wt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et,0,0,Wt.width,Wt.height,fe,xe,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et,Ee,Wt.width,Wt.height,0,fe,xe,Wt.data)}}}else{if(ze=k.mipmaps,Ce&&Xe){ze.length>0&&Qe++;let Ie=Je(q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Ee,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ue){Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,q[Ie].width,q[Ie].height,fe,xe,q[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,q[Ie].width,q[Ie].height,0,fe,xe,q[Ie].data);for(let et=0;et<ze.length;et++){let ii=ze[et].image[Ie].image;Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et+1,0,0,ii.width,ii.height,fe,xe,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et+1,Ee,ii.width,ii.height,0,fe,xe,ii.data)}}else{Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,fe,xe,q[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,fe,xe,q[Ie]);for(let et=0;et<ze.length;et++){let Wt=ze[et];Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et+1,0,0,fe,xe,Wt.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,et+1,Ee,fe,xe,Wt.image[Ie])}}}M(k)&&k.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Me.__version=ce.version,k.onUpdate&&k.onUpdate(k)}X.__version=k.version}function Oe(X,k,$,ue,ce,Me){let Se=r.convert($.format,$.colorSpace),oe=r.convert($.type),ae=v($.internalFormat,Se,oe,$.normalized,$.colorSpace),be=i.get(k),Ue=i.get($);if(Ue.__renderTarget=k,!be.__hasExternalTextures){let q=Math.max(1,k.width>>Me),se=Math.max(1,k.height>>Me);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,ae,q,se,k.depth,0,Se,oe,null):t.texImage2D(ce,Me,ae,q,se,0,Se,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,X),_e(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ce,Ue.__webglTexture,0,wt(k)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ce,Ue.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(X,k,$){if(n.bindRenderbuffer(n.RENDERBUFFER,X),k.depthBuffer){let ue=k.depthTexture,ce=ue&&ue.isDepthTexture?ue.type:null,Me=x(k.stencilBuffer,ce),Se=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(k),Me,k.width,k.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(k),Me,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,Me,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,X)}else{let ue=k.textures;for(let ce=0;ce<ue.length;ce++){let Me=ue[ce],Se=r.convert(Me.format,Me.colorSpace),oe=r.convert(Me.type),ae=v(Me.internalFormat,Se,oe,Me.normalized,Me.colorSpace);_e(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(k),ae,k.width,k.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(k),ae,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,ae,k.width,k.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(X,k,$){let ue=k.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,X),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(k.depthTexture);ce.__renderTarget=k;let Me=ue?k.depthTexture.image[0]:k.depthTexture.image;(!ce.__webglTexture||Me.width!==k.width||Me.height!==k.height)&&(Me.width=k.width,Me.height=k.height,k.depthTexture.needsUpdate=!0),ue?j(k.depthTexture,0):W(k.depthTexture,0);let Se=ce.__webglTexture,oe=wt(k),ae=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,be=k.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(k.depthTexture.format===Si)_e(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ae,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,be,ae,Se,0);else if(k.depthTexture.format===Pi)_e(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ae,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,be,ae,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(X){let k=i.get(X),$=X.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==X.depthTexture){let ue=X.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),ue){let ce=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,ue.removeEventListener("dispose",ce)};ue.addEventListener("dispose",ce),k.__depthDisposeCallback=ce}k.__boundDepthTexture=ue}if(X.depthTexture&&!k.__autoAllocateDepthBuffer)if($)for(let ue=0;ue<6;ue++)_t(k.__webglFramebuffer[ue],X,ue);else X.texture.mipmaps.length>0?_t(k.__webglFramebuffer[0],X,0):_t(k.__webglFramebuffer,X,0);else if($){k.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[ue]),k.__webglDepthbuffer[ue]===void 0)k.__webglDepthbuffer[ue]=n.createRenderbuffer(),yt(k.__webglDepthbuffer[ue],X,!1);else{let ce=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=k.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}}else if(X.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=n.createRenderbuffer(),yt(k.__webglDepthbuffer,X,!1);else{let ce=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=k.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(X,k,$){let ue=i.get(X);k!==void 0&&Oe(ue.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&bt(X)}function Gt(X){let k=X.texture,$=i.get(X),ue=i.get(k);X.addEventListener("dispose",A),P(X);let ce=X.textures,Me=X.isWebGLCubeRenderTarget===!0,Se=ce.length>1;if(Se||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=k.version,o.memory.textures++),Me){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(k.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let ae=0;ae<k.mipmaps.length;ae++)$.__webglFramebuffer[oe][ae]=n.createFramebuffer()}else $.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(k.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<k.mipmaps.length;oe++)$.__webglFramebuffer[oe]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Se)for(let oe=0,ae=ce.length;oe<ae;oe++){let be=i.get(ce[oe]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),o.memory.textures++)}if(X.samples>0&&_e(X)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<ce.length;oe++){let ae=ce[oe];$.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let be=r.convert(ae.format,ae.colorSpace),Ue=r.convert(ae.type),q=v(ae.internalFormat,be,Ue,ae.normalized,ae.colorSpace,X.isXRRenderTarget===!0),se=wt(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,q,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),yt($.__webglDepthRenderbuffer,X,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),he(n.TEXTURE_CUBE_MAP,k);for(let oe=0;oe<6;oe++)if(k.mipmaps.length>0)for(let ae=0;ae<k.mipmaps.length;ae++)Oe($.__webglFramebuffer[oe][ae],X,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Oe($.__webglFramebuffer[oe],X,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);M(k)?b(n.TEXTURE_CUBE_MAP):k.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let oe=0,ae=ce.length;oe<ae;oe++){let be=ce[oe],Ue=i.get(be),q=n.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(q=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,Ue.__webglTexture),he(q,be),Oe($.__webglFramebuffer,X,be,n.COLOR_ATTACHMENT0+oe,q,0),M(be)&&b(q)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(oe=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ue.__webglTexture),he(oe,k),k.mipmaps.length>0)for(let ae=0;ae<k.mipmaps.length;ae++)Oe($.__webglFramebuffer[ae],X,k,n.COLOR_ATTACHMENT0,oe,ae);else Oe($.__webglFramebuffer,X,k,n.COLOR_ATTACHMENT0,oe,0);M(k)?b(oe):k.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),t.unbindTexture()}X.depthBuffer&&bt(X)}function K(X){let k=X.textures;for(let $=0,ue=k.length;$<ue;$++){let ce=k[$];if(M(ce)&&ce.mipmapsAutoUpdate===!0){let Me=S(X),Se=i.get(ce).__webglTexture;t.bindTexture(Me,Se),b(Me),t.unbindTexture()}}}let Nt=[];function pt(X){if(X.samples>0){if(_e(X)===!1){let k=X.textures,$=X.width,ue=X.height,ce=n.COLOR_BUFFER_BIT,Me=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(X),oe=k.length>1;if(oe)for(let be=0;be<k.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let be=0;be<k.length;be++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let Ue=i.get(k[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,$,ue,0,0,$,ue,ce,n.NEAREST),l===!0&&(Nt.length=0,Nt.push(n.COLOR_ATTACHMENT0+be),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&Nt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<k.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let Ue=i.get(k[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){let k=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[k])}}}function wt(X){return Math.min(s.maxSamples,X.samples)}function _e(X){let k=i.get(X);return X.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Bt(X){let k=o.render.frame;h.get(X)!==k&&(h.set(X,k),X.update())}function We(X,k){let $=X.colorSpace,ue=X.format,ce=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||$!==_n&&$!==os&&(it.getTransfer($)===gt?(ue!==Zn||ce!==In)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",$)),k}function Je(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.getTextureUnits=B,this.setTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=j,this.rebindTextures=It,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=_e,this.dispose=R}function pv(n,e){function t(i,s=os){let r,o=it.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gu)return n.BYTE;if(i===xu)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===pi)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===bu)return n.RGB;if(i===Zn)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===ql)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===As)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===aa||i===la||i===ca||i===ha)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Kl||i===$l||i===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===tc||i===nc||i===ic||i===sc||i===ua||i===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===tc)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ua)return r.COMPRESSED_RG11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===yc||i===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===bc||i===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===wc||i===fa||i===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wi({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends hi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new Wu,p={},y=t.getContextAttributes(),M=null,b=null,S=[],v=[],x=new je,T=null,P=null,w=new jt;w.viewport=new ct;let C=new jt;C.viewport=new ct;let A=[w,C],E=new kl,I=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let W=S[V];return W===void 0&&(W=new zr,S[V]=W),W.getTargetRaySpace()},this.getControllerGrip=function(V){let W=S[V];return W===void 0&&(W=new zr,S[V]=W),W.getGripSpace()},this.getHand=function(V){let W=S[V];return W===void 0&&(W=new zr,S[V]=W),W.getHandSpace()};function N(V){let W=v.indexOf(V.inputSource);if(W===-1)return;let Y=S[W];Y!==void 0&&(Y.update(V.inputSource,V.frame,c||o),Y.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",D);for(let V=0;V<S.length;V++){let W=v[V];W!==null&&(v[V]=null,S[V].disconnect(W))}I=null,R=null,g.reset();for(let V in p)delete p[V];if(e.setRenderTarget(M),d=null,u=null,f=null,s=null,b=null,G.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",L),s.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,J=null,j=null;y.depth&&(j=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=y.stencil?Pi:Si,J=y.stencil?or:di);let ie={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Un(u.textureWidth,u.textureHeight,{format:Zn,type:In,depthTexture:new Qi(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Y={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Un(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(V){for(let W=0;W<V.removed.length;W++){let Y=V.removed[W],J=v.indexOf(Y);J>=0&&(v[J]=null,S[J].disconnect(Y))}for(let W=0;W<V.added.length;W++){let Y=V.added[W],J=v.indexOf(Y);if(J===-1){for(let ie=0;ie<S.length;ie++)if(ie>=v.length){v.push(Y),J=ie;break}else if(v[ie]===null){v[ie]=Y,J=ie;break}if(J===-1)break}let j=S[J];j&&j.connect(Y)}}function U(V,W){W===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(W.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let W=V.near,Y=V.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),E.near=C.near=w.near=W,E.far=C.far=w.far=Y,(I!==E.near||R!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,R=E.far),E.layers.mask=V.layers.mask|6,w.layers.mask=E.layers.mask&-5,C.layers.mask=E.layers.mask&-3;let J=V.parent,j=E.cameras;U(E,J);for(let ie=0;ie<j.length;ie++)U(j[ie],J);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),O(V,E,J)};function O(V,W,Y){Y===null?V.matrix.copy(W.matrixWorld):(V.matrix.copy(Y.matrixWorld),V.matrix.invert(),V.matrix.multiply(W.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(W.projectionMatrix),V.projectionMatrixInverse.copy(W.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=$s*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(V){return p[V]};let B=null;function F(V,W){if(h=W.getViewerPose(c||o),m=W,h!==null){let Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let J=!1;Y.length!==E.cameras.length&&(E.cameras.length=0,J=!0);for(let te=0;te<Y.length;te++){let he=Y[te],me=null;if(d!==null)me=d.getViewport(he);else{let ve=f.getViewSubImage(u,he);me=ve.viewport,te===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let ge=A[te];ge===void 0&&(ge=new jt,ge.layers.enable(te),ge.viewport=new ct,A[te]=ge),ge.matrix.fromArray(he.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(he.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(me.x,me.y,me.width,me.height),te===0&&(E.matrix.copy(ge.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),J===!0&&E.cameras.push(ge)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let te=f.getDepthInformation(Y[0]);te&&te.isValid&&te.texture&&g.init(te,s.renderState)}if(j&&j.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let te=0;te<Y.length;te++){let he=Y[te].camera;if(he){let me=p[he];me||(me=new Xo,p[he]=me);let ge=f.getCameraImage(he);me.sourceTexture=ge}}}}for(let Y=0;Y<S.length;Y++){let J=v[Y],j=S[Y];J!==null&&j!==void 0&&j.update(J,W,c||o)}B&&B(V,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null}let G=new Nm;G.setAnimationLoop(F),this.setAnimationLoop=function(V){B=V},this.dispose=function(){}}},xv=new ke,Gm=new Ze;Gm.set(-1,0,0,0,1,0,0,0,1);function yv(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Pu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,M,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,b=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _v(n,e,t,i){let s={},r={};function o(y,M){let b=M.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,M){let b=s[y.id];b===void 0&&(m(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let S=M.program;i.updateUBOMapping(y,S);let v=e.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let M=n.createBuffer(),b=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],b=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let v=0,x=b.length;v<x;v++){let T=b[v];if(Array.isArray(T))for(let P=0,w=T.length;P<w;P++)h(T[P],v,P,S);else h(T,v,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,b,S){if(u(y,M,b,S)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let w=x[P],C=_(w,!0);f(w,y.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function f(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function u(y,M,b,S){let v=y.value,x=M+"_"+b;if(Array.isArray(v)){S[x]===void 0&&(S[x]=[]);let T=S[x],P=!1;for(let w=0;w<v.length;w++)d(v[w],T,w)===!0&&(P=!0);return P}return d(v,S,x)}function d(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let S=M[b];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function m(y){let M=y.uniforms,b=0,S=16;for(let x=0,T=M.length;x<T;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,C=P.length;w<C;w++){let A=P[w],E=Array.isArray(A.value)?A.value:[A.value],I=Array.isArray(M[x])||Array.isArray(A.value),R=b;for(let L=0,D=E.length;L<D;L++){let U=E[L],O=_(U,I),B=b%S,F=B%O.boundary,G=B+F;b+=F,G!==0&&S-G<O.storage&&(b+=S-G),L===0&&(R=b),b+=O.storage}let N=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new N((b-R)/Float32Array.BYTES_PER_ELEMENT),A.__offset=R}}let v=b%S;return v>0&&(b+=S-v),y.__size=b,y.__cache={},this}function _(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let M=y.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function bv(){return Ni===null&&(Ni=new Xr(Mv,16,16,As,pi),Ni.name="DFG_LUT",Ni.minFilter=Zt,Ni.magFilter=Zt,Ni.wrapS=Gn,Ni.wrapT=Gn,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Uc=class{constructor(e={}){let{canvas:t=im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=In}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,g=new Set([Zl,jl,Yl]),p=new Set([In,di,eo,or,Wl,Xl]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,v=null,x=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,A=null,E=null,I=null,R=null;this._outputColorSpace=mt;let N=0,L=0,D=null,U=-1,O=null,B=new ct,F=new ct,G=null,V=new Ne(0),W=0,Y=t.width,J=t.height,j=1,ie=null,le=null,te=new ct(0,0,Y,J),he=new ct(0,0,Y,J),me=!1,ge=new Ss,ve=new El,pe=!1,He=!1,Oe=new ke,yt=new H,_t=new ct,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Gt(){return D===null?j:1}let K=i;function Nt(z,Z){return t.getContext(z,Z)}let pt,wt,_e,Bt,We,Je,X,k,$,ue,ce,Me,Se,oe,ae,be,Ue,q,se,fe,xe,Ee,Ce;try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),K===null){let Z="webgl2";if(K=Nt(Z,z),K===null)throw Nt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(z){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),qe("WebGLRenderer: "+z.message),z}function Xe(){pt=new LM(K),pt.init(),xe=new pv(K,pt),wt=new bM(K,pt,e,xe),_e=new fv(K,pt),wt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),E=K.createFramebuffer(),I=K.createFramebuffer(),R=K.createFramebuffer(),Bt=new DM(K),We=new $b,Je=new dv(K,pt,_e,We,wt,xe,Bt),X=new PM(w),k=new Uy(K),Ee=new _M(K,k),$=new NM(K,k,Bt,Ee),ue=new OM(K,$,k,Ee,Bt),q=new FM(K,wt,Je),ae=new vM(We),ce=new Kb(w,X,pt,wt,Ee,ae),Me=new yv(w,We),Se=new ev,oe=new ov(pt),Ue=new yM(w,X,_e,ue,m,l),be=new uv(w,ue,wt),Ce=new _v(K,Bt,wt,_e),se=new MM(K,pt,Bt),fe=new UM(K,pt,Bt),Bt.programs=ce.programs,w.capabilities=wt,w.extensions=pt,w.properties=We,w.renderLists=Se,w.shadowMap=be,w.state=_e,w.info=Bt}_!==In&&(P=new kM(_,t.width,t.height,a,s,r));let de=new Xu(w,K);this.xr=de,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let z=pt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=pt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(z){z===void 0||z===j||(j=z,this.setSize(Y,J,!1))},this.getSize=function(z){return z.set(Y,J)},this.setSize=function(z,Z,ne=!0){if(de.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=z,J=Z,t.width=Math.floor(z*j),t.height=Math.floor(Z*j),ne===!0&&(t.style.width=z+"px",t.style.height=Z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,z,Z)},this.getDrawingBufferSize=function(z){return z.set(Y*j,J*j).floor()},this.setDrawingBufferSize=function(z,Z,ne){Y=z,J=Z,j=ne,t.width=Math.floor(z*ne),t.height=Math.floor(Z*ne),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,z,Z)},this.setEffects=function(z){if(_===In){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let Z=0;Z<z.length;Z++)if(z[Z].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(B)},this.getViewport=function(z){return z.copy(te)},this.setViewport=function(z,Z,ne,Q){z.isVector4?te.set(z.x,z.y,z.z,z.w):te.set(z,Z,ne,Q),_e.viewport(B.copy(te).multiplyScalar(Gt()).round())},this.getScissor=function(z){return z.copy(he)},this.setScissor=function(z,Z,ne,Q){z.isVector4?he.set(z.x,z.y,z.z,z.w):he.set(z,Z,ne,Q),_e.scissor(F.copy(he).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(z){_e.setScissorTest(me=z)},this.setOpaqueSort=function(z){ie=z},this.setTransparentSort=function(z){le=z},this.getClearColor=function(z){return z.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(z=!0,Z=!0,ne=!0){let Q=0;if(z){let ee=!1;if(D!==null){let we=D.texture.format;ee=g.has(we)}if(ee){let we=D.texture.type,De=p.has(we),Te=Ue.getClearColor(),Le=Ue.getClearAlpha(),Ge=Te.r,Ye=Te.g,lt=Te.b;De?(y[0]=Ge,y[1]=Ye,y[2]=lt,y[3]=Le,K.clearBufferuiv(K.COLOR,0,y)):(M[0]=Ge,M[1]=Ye,M[2]=lt,M[3]=Le,K.clearBufferiv(K.COLOR,0,M))}else Q|=K.COLOR_BUFFER_BIT}Z&&(Q|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&K.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),A=z},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),P!==null&&P.dispose(),Ue.dispose(),Se.dispose(),oe.dispose(),Je.dispose(),We.dispose(),X.dispose(),ue.dispose(),$.dispose(),Ee.dispose(),Ce.dispose(),ce.dispose(),de.dispose(),de.removeEventListener("sessionstart",vd),de.removeEventListener("sessionend",Sd),zs.stop()};function Qe(z){z.preventDefault(),Uo("WebGLRenderer: Context Lost."),C=!0}function ze(){Uo("WebGLRenderer: Context Restored."),C=!1;let z=Bt.autoReset,Z=be.enabled,ne=be.autoUpdate,Q=be.needsUpdate,ee=be.type;Xe(),Bt.autoReset=z,be.enabled=Z,be.autoUpdate=ne,be.needsUpdate=Q,be.type=ee}function Ie(z){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function et(z){let Z=z.target;Z.removeEventListener("dispose",et),Wt(Z)}function Wt(z){ii(z),We.remove(z)}function ii(z){let Z=We.get(z).programs;Z!==void 0&&(Z.forEach(function(ne){ce.releaseProgram(ne)}),(z.isShaderMaterial||z.isNodeMaterial)&&ce.releaseShaderCache(z))}this.renderBufferDirect=function(z,Z,ne,Q,ee,we){Z===null&&(Z=bt);let De=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Te=Ax(z,Z,ne,Q,ee);_e.setMaterial(Q,De);let Le=ne.index,Ge=1;if(Q.wireframe===!0){if(Le=$.getWireframeAttribute(ne),Le===void 0)return;Ge=2}let Ye=ne.drawRange,lt=ne.attributes.position,Be=Ye.start*Ge,ot=(Ye.start+Ye.count)*Ge;we!==null&&(Be=Math.max(Be,we.start*Ge),ot=Math.min(ot,(we.start+we.count)*Ge)),Le!==null?(Be=Math.max(Be,0),ot=Math.min(ot,Le.count)):lt!=null&&(Be=Math.max(Be,0),ot=Math.min(ot,lt.count));let kt=ot-Be;if(kt<0||kt===1/0)return;Ee.setup(ee,Q,Te,ne,Le);let Rt,Tt=se;if(Le!==null&&(Rt=k.get(Le),Tt=fe,Tt.setIndex(Rt)),ee.isMesh)Q.wireframe===!0?(_e.setLineWidth(Q.wireframeLinewidth*Gt()),Tt.setMode(K.LINES)):Tt.setMode(K.TRIANGLES);else if(ee.isLine){let ln=Q.linewidth;ln===void 0&&(ln=1),_e.setLineWidth(ln*Gt()),ee.isLineSegments?Tt.setMode(K.LINES):ee.isLineLoop?Tt.setMode(K.LINE_LOOP):Tt.setMode(K.LINE_STRIP)}else ee.isPoints?Tt.setMode(K.POINTS):ee.isSprite&&Tt.setMode(K.TRIANGLES);if(ee.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ln=ee._multiDrawStarts,Fe=ee._multiDrawCounts,xn=ee._multiDrawCount,dt=Le?k.get(Le).bytesPerElement:1,Vs=We.get(Q).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)Vs.setValue(K,"_gl_DrawID",cn),Tt.render(ln[cn]/dt,Fe[cn])}else if(ee.isInstancedMesh)Tt.renderInstances(Be,kt,ee.count);else if(ne.isInstancedBufferGeometry){let ln=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Fe=Math.min(ne.instanceCount,ln);Tt.renderInstances(Be,kt,Fe)}else Tt.render(Be,kt)};function bd(z,Z,ne,Q){A!==null&&z.isNodeMaterial&&A.setObject(Q,z),pe===!0&&ae.setState(z,ne,!1),z.transparent===!0&&z.side===ut&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,_o(z,Z,Q),z.side=Ci,z.needsUpdate=!0,_o(z,Z,Q),z.side=ut):_o(z,Z,Q)}this.compile=function(z,Z,ne=null){ne===null&&(ne=z),A!==null&&A.renderStart(z,Z,ne),v=oe.get(ne),v.init(Z),T.push(v),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),z!==ne&&z.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),v.setupLights(),A!==null&&A.updateLights(v.state.lightsArray),He=this.localClippingEnabled,pe=ae.init(this.clippingPlanes,He),pe===!0&&ae.setGlobalState(this.clippingPlanes,Z),A!==null&&be.render(v.state.shadowsArray,ne,Z);let Q=new Set;return z.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let we=ee.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){let Te=we[De];bd(Te,ne,Z,ee),Q.add(Te)}else bd(we,ne,Z,ee),Q.add(we)}),v=T.pop(),A!==null&&A.renderEnd(),Q},this.compileAsync=function(z,Z,ne=null){let Q=this.compile(z,Z,ne);return new Promise(ee=>{function we(){if(Q.forEach(function(De){let Le=We.get(De).currentProgram;(Le===void 0||Le.isReady())&&Q.delete(De)}),Q.size===0){ee(z);return}setTimeout(we,10)}pt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xh=null;function wx(z){xh&&xh(z)}function vd(){zs.stop()}function Sd(){zs.start()}let zs=new Nm;zs.setAnimationLoop(wx),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(z){xh=z,de.setAnimationLoop(z),z===null?zs.stop():zs.start()},de.addEventListener("sessionstart",vd),de.addEventListener("sessionend",Sd),this.render=function(z,Z){if(Z!==void 0&&Z.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;A!==null&&A.renderStart(z,Z);let ne=de.enabled===!0&&de.isPresenting===!0,Q=P!==null&&(D===null||ne)&&P.begin(w,D);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(Z),Z=de.getCamera()),z.isScene===!0&&z.onBeforeRender(w,z,Z,D),v=oe.get(z,T.length),v.init(Z),v.state.textureUnits=Je.getTextureUnits(),T.push(v),Oe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?ve.setFromArrayCamera(Z):ge.setFromProjectionMatrix(Oe,Wn,Z.reversedDepth),He=this.localClippingEnabled,pe=ae.init(this.clippingPlanes,He),S=Se.get(z,x.length),S.init(),x.push(S),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let De=w.xr.getDepthSensingMesh();De!==null&&yh(De,Z,-1/0,w.sortObjects)}yh(z,Z,0,w.sortObjects),S.finish(),A!==null&&A.updateLights(v.state.lightsArray),w.sortObjects===!0&&S.sort(ie,le),It=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,It&&Ue.addToRenderList(S,z),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ae.beginShadows();let ee=v.state.shadowsArray;if(be.render(ee,z,Z),pe===!0&&ae.endShadows(),(Q&&P.hasRenderPass())===!1){let De=S.opaque,Te=S.transmissive;if(v.setupLights(),Z.isArrayCamera){let Le=Z.cameras;if(Te.length>0)for(let Ge=0,Ye=Le.length;Ge<Ye;Ge++){let lt=Le[Ge];Td(De,Te,z,lt)}It&&Ue.render(z);for(let Ge=0,Ye=Le.length;Ge<Ye;Ge++){let lt=Le[Ge];wd(S,z,lt,lt.viewport)}}else Te.length>0&&Td(De,Te,z,Z),It&&Ue.render(z),wd(S,z,Z)}D!==null&&L===0&&(Je.updateMultisampleRenderTarget(D),Je.updateRenderTargetMipmap(D)),Q&&P.end(w),z.isScene===!0&&z.onAfterRender(w,z,Z),Ee.resetDefaultState(),U=-1,O=null,T.pop(),T.length>0?(v=T[T.length-1],Je.setTextureUnits(v.state.textureUnits),pe===!0&&ae.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,A!==null&&A.renderEnd()};function yh(z,Z,ne,Q){if(z.visible===!1)return;if(z.layers.test(Z.layers)){if(z.isGroup)ne=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Z);else if(z.isLight)v.pushLight(z),z.castShadow&&v.pushShadow(z);else if(z.isSprite){let De=Z.isArrayCamera?ve:ge;if(!z.frustumCulled||z.intersectsFrustum(De)){Q&&_t.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Oe);let Te=ue.update(z),Le=z.material;Le.visible&&S.push(z,Te,Le,ne,_t.z,null,Z)}}else if(z.isMesh||z.isLine||z.isPoints){let De=Z.isArrayCamera?ve:ge;if(!z.frustumCulled||z.intersectsFrustum(De)){let Te=ue.update(z),Le=z.material;if(Q&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),_t.copy(z.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),_t.copy(Te.boundingSphere.center)),_t.applyMatrix4(z.matrixWorld).applyMatrix4(Oe)),Array.isArray(Le)){let Ge=Te.groups;for(let Ye=0,lt=Ge.length;Ye<lt;Ye++){let Be=Ge[Ye],ot=Le[Be.materialIndex];ot&&ot.visible&&S.push(z,Te,ot,ne,_t.z,Be,Z)}}else Le.visible&&S.push(z,Te,Le,ne,_t.z,null,Z)}}}let we=z.children;for(let De=0,Te=we.length;De<Te;De++)yh(we[De],Z,ne,Q)}function wd(z,Z,ne,Q){let{opaque:ee,transmissive:we,transparent:De}=z;v.setupLightsView(ne),pe===!0&&ae.setGlobalState(w.clippingPlanes,ne),Q&&_e.viewport(B.copy(Q)),ee.length>0&&Fa(ee,Z,ne),we.length>0&&Fa(we,Z,ne),De.length>0&&Fa(De,Z,ne),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Td(z,Z,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let Be=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new Un(1,1,{generateMipmaps:!0,type:Be?pi:In,minFilter:Ii,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let we=v.state.transmissionRenderTarget[Q.id],De=Q.viewport||B;we.setSize(De.z*w.transmissionResolutionScale,De.w*w.transmissionResolutionScale);let Te=w.getRenderTarget(),Le=w.getActiveCubeFace(),Ge=w.getActiveMipmapLevel();w.setRenderTarget(we),w.getClearColor(V),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),It&&Ue.render(ne);let Ye=w.toneMapping;w.toneMapping=jn;let lt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),pe===!0&&ae.setGlobalState(w.clippingPlanes,Q),Fa(z,ne,Q),Je.updateMultisampleRenderTarget(we),Je.updateRenderTargetMipmap(we),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ot=0,kt=Z.length;ot<kt;ot++){let Rt=Z[ot],{object:Tt,geometry:ln,material:Fe,group:xn}=Rt;if(Fe.side===ut&&Tt.layers.test(Q.layers)){let dt=Fe.side;Fe.side=vn,Fe.needsUpdate=!0,Ad(Tt,ne,Q,ln,Fe,xn),Fe.side=dt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(Je.updateMultisampleRenderTarget(we),Je.updateRenderTargetMipmap(we))}w.setRenderTarget(Te,Le,Ge),w.setClearColor(V,W),lt!==void 0&&(Q.viewport=lt),w.toneMapping=Ye}function Fa(z,Z,ne){let Q=Z.isScene===!0?Z.overrideMaterial:null;for(let ee=0,we=z.length;ee<we;ee++){let De=z[ee],{object:Te,geometry:Le,group:Ge}=De,Ye=De.material;Ye.allowOverride===!0&&Q!==null&&(Ye=Q),Te.layers.test(ne.layers)&&Ad(Te,Z,ne,Le,Ye,Ge)}}function Ad(z,Z,ne,Q,ee,we){A!==null&&ee.isNodeMaterial&&A.setObject(z,ee),z.onBeforeRender(w,Z,ne,Q,ee,we),z.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ee.onBeforeRender(w,Z,ne,Q,z,we),ee.transparent===!0&&ee.side===ut&&ee.forceSinglePass===!1?(ee.side=vn,ee.needsUpdate=!0,w.renderBufferDirect(ne,Z,Q,ee,z,we),ee.side=Ci,ee.needsUpdate=!0,w.renderBufferDirect(ne,Z,Q,ee,z,we),ee.side=ut):w.renderBufferDirect(ne,Z,Q,ee,z,we),z.onAfterRender(w,Z,ne,Q,ee,we)}function Ed(z){let Z=0;for(let ne of z)ne.texture!==null&&Z++;return Z}function _o(z,Z,ne){Z.isScene!==!0&&(Z=bt);let Q=We.get(z),ee=v.state.lights,we=v.state.shadowsArray,De=ee.state.version,Te=ce.getParameters(z,ee.state,we,Z,ne,v.state.lightProbeGridArray),Le=ce.getProgramCacheKey(Te),Ge=Q.programs;Q.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;let Ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;Q.envMap=X.get(z.envMap||Q.environment,Ye),Q.envMapRotation=Q.environment!==null&&z.envMap===null?Z.environmentRotation:z.envMapRotation,Ge===void 0&&(z.addEventListener("dispose",et),Ge=new Map,Q.programs=Ge,Q.programVariants=new Map);let lt=Ge.get(Le);if(lt!==void 0){if(Q.currentProgram===lt&&Q.lightsStateVersion===De)return Cd(z,Te),lt}else Te.uniforms=ce.getUniforms(z),A!==null&&z.isNodeMaterial&&A.build(z,ne,Te),z.onBeforeCompile(Te,w),lt=ce.acquireProgram(Te,Le),Ge.set(Le,lt),Q.uniforms=Te.uniforms;let Be=Q.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Be.clippingPlanes=ae.uniform),Cd(z,Te),Q.needsLights=Rx(z),Q.lightsStateVersion=De,Q.needsLights&&(Be.ambientLightColor.value=ee.state.ambient,Be.sunLights.value=ee.state.sun,Be.sunLightShadows.value=ee.state.sunShadow,Be.directionalLights.value=ee.state.directional,Be.directionalLightShadows.value=ee.state.directionalShadow,Be.spotLights.value=ee.state.spot,Be.spotLightShadows.value=ee.state.spotShadow,Be.rectAreaLights.value=ee.state.rectArea,Be.ltc_1.value=ee.state.rectAreaLTC1,Be.ltc_2.value=ee.state.rectAreaLTC2,Be.pointLights.value=ee.state.point,Be.pointLightShadows.value=ee.state.pointShadow,Be.hemisphereLights.value=ee.state.hemi,Be.sunShadowMatrix.value=ee.state.sunShadowMatrix,Be.sunShadowCascade.value=ee.state.sunShadowCascade,Be.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Be.spotLightMatrix.value=ee.state.spotLightMatrix,Be.spotLightMap.value=ee.state.spotLightMap,Be.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Ed(v.state.lightProbeGridArray),Q.currentProgram=lt,Q.uniformsList=null,lt}function Tx(z,Z,ne,Q,ee){let we=We.get(z),De=we.currentProgram.id+","+Q+","+ee,Te=we.programVariants.get(De);return Te===void 0?(Te=_o(z,Z,ne),we.programVariants.set(De,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=Q,we.toneMapping=ee),Te}function Rd(z){if(z.uniformsList===null){let Z=z.currentProgram.getUniforms();z.uniformsList=no.seqWithValue(Z.seq,z.uniforms)}return z.uniformsList}function Cd(z,Z){let ne=We.get(z);ne.outputColorSpace=Z.outputColorSpace,ne.batching=Z.batching,ne.batchingColor=Z.batchingColor,ne.instancing=Z.instancing,ne.instancingColor=Z.instancingColor,ne.instancingMorph=Z.instancingMorph,ne.skinning=Z.skinning,ne.morphTargets=Z.morphTargets,ne.morphNormals=Z.morphNormals,ne.morphColors=Z.morphColors,ne.morphTargetsCount=Z.morphTargetsCount,ne.numClippingPlanes=Z.numClippingPlanes,ne.numIntersection=Z.numClipIntersection,ne.vertexAlphas=Z.vertexAlphas,ne.vertexTangents=Z.vertexTangents,ne.toneMapping=Z.toneMapping}function Ax(z,Z,ne,Q,ee){Z.isScene!==!0&&(Z=bt),Je.resetTextureUnits();let we=Z.fog,De=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,Te=D===null?w.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:it.workingColorSpace,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ge=X.get(Q.envMap||De,Le),Ye=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,lt=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Be=!!ne.morphAttributes.position,ot=!!ne.morphAttributes.normal,kt=!!ne.morphAttributes.color,Rt=jn;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Rt=w.toneMapping);let Tt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ln=Tt!==void 0?Tt.length:0,Fe=We.get(Q),xn=v.state.lights;if(pe===!0&&(He===!0||z!==O)){let Pt=z===O&&Q.id===U;ae.setState(Q,z,Pt)}let dt=!1,Vs=!1;Q.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==xn.state.version||ee.isBatchedMesh&&Fe.batching===!1||!ee.isBatchedMesh&&Fe.batching===!0||ee.isBatchedMesh&&Fe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Fe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Fe.instancing===!1||!ee.isInstancedMesh&&Fe.instancing===!0||ee.isSkinnedMesh&&Fe.skinning===!1||!ee.isSkinnedMesh&&Fe.skinning===!0||ee.isInstancedMesh&&Fe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Fe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Fe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Fe.instancingMorph===!1&&ee.morphTexture!==null||Fe.envMap!==Ge||Q.fog===!0&&Fe.fog!==we||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ae.numPlanes||Fe.numIntersection!==ae.numIntersection)||Fe.vertexAlphas!==Ye||Fe.vertexTangents!==lt||Fe.morphTargets!==Be||Fe.morphNormals!==ot||Fe.morphColors!==kt||Fe.morphTargetsCount!==ln||Fe.numLightProbeGrids!==Ed(v.state.lightProbeGridArray)?dt=!0:(Fe.outputColorSpace!==Te||Fe.toneMapping!==Rt)&&(Vs=!0):(dt=!0,Fe.__version=Q.version);let cn=Fe.currentProgram;(dt===!0||Vs===!0)&&(cn=Vs===!0?Tx(Q,Z,ee,Te,Rt):_o(Q,Z,ee),A&&Q.isNodeMaterial&&A.onUpdateProgram(Q,cn,Fe));let Oa=!1,ms=!1,Hs=!1,ht=cn.getUniforms(),en=Fe.uniforms;if(_e.useProgram(cn.program)&&(Oa=!0,ms=!0,Hs=!0),Q.id!==U&&(U=Q.id,ms=!0),Oa||O!==z){_e.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),ht.setValue(K,"projectionMatrix",z.projectionMatrix),ht.setValue(K,"viewMatrix",z.matrixWorldInverse);let Yt=ht.map.cameraPosition;Yt!==void 0&&Yt.setValue(K,yt.setFromMatrixPosition(z.matrixWorld)),wt.logarithmicDepthBuffer&&ht.setValue(K,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ht.setValue(K,"isOrthographic",z.isOrthographicCamera===!0),O!==z&&(O=z,ms=!0,Hs=!0)}if(Fe.needsLights&&(xn.state.sunShadowMap.length>0&&ht.setValue(K,"sunShadowMap",xn.state.sunShadowMap,Je),xn.state.directionalShadowMap.length>0&&ht.setValue(K,"directionalShadowMap",xn.state.directionalShadowMap,Je),xn.state.spotShadowMap.length>0&&ht.setValue(K,"spotShadowMap",xn.state.spotShadowMap,Je),xn.state.pointShadowMap.length>0&&ht.setValue(K,"pointShadowMap",xn.state.pointShadowMap,Je)),ee.isSkinnedMesh){ht.setOptional(K,ee,"bindMatrix"),ht.setOptional(K,ee,"bindMatrixInverse");let Pt=ee.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ht.setValue(K,"boneTexture",Pt.boneTexture,Je))}ee.isBatchedMesh&&(ht.setOptional(K,ee,"batchingTexture"),ht.setValue(K,"batchingTexture",ee._matricesTexture,Je),ht.setOptional(K,ee,"batchingIdTexture"),ht.setValue(K,"batchingIdTexture",ee._indirectTexture,Je),ht.setOptional(K,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ht.setValue(K,"batchingColorTexture",ee._colorsTexture,Je));let si=ne.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&q.update(ee,ne,cn),(ms||Fe.receiveShadow!==ee.receiveShadow)&&(Fe.receiveShadow=ee.receiveShadow,ht.setValue(K,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(en.envMapIntensity.value=Z.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=bv()),ms){if(ht.setValue(K,"toneMappingExposure",w.toneMappingExposure),Fe.needsLights&&Ex(en,Hs),we&&Q.fog===!0&&Me.refreshFogUniforms(en,we),Me.refreshMaterialUniforms(en,Q,j,J,v.state.transmissionRenderTarget[z.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Pt=b,Yt=0;for(let _i of v.state.lightProbeGridArray)_i.texture!==null&&(Pt.textures[Yt]=_i.texture,Pt.min[Yt]=_i.boundingBox.min,Pt.max[Yt]=_i.boundingBox.max,Pt.resolution[Yt]=_i.resolution,Pt.intensity[Yt]=_i.intensity,Yt++);for(let _i in Pt)Pt[_i].length=Yt;en.probesSH.value=Pt.textures,en.probesMin.value=Pt.min,en.probesMax.value=Pt.max,en.probesResolution.value=Pt.resolution,en.probesIntensity.value=Pt.intensity}no.upload(K,Rd(Fe),en,Je)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(no.upload(K,Rd(Fe),en,Je),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ht.setValue(K,"center",ee.center),ht.setValue(K,"modelViewMatrix",ee.modelViewMatrix),ht.setValue(K,"normalMatrix",ee.normalMatrix),ht.setValue(K,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Pt=Q.uniformsGroups;for(let Yt=0,_i=Pt.length;Yt<_i;Yt++){let Pd=Pt[Yt];Ce.update(Pd,cn),Ce.bind(Pd,cn)}}return cn}function Ex(z,Z){z.ambientLightColor.needsUpdate=Z,z.sunLights.needsUpdate=Z,z.sunLightShadows.needsUpdate=Z,z.directionalLights.needsUpdate=Z,z.directionalLightShadows.needsUpdate=Z,z.pointLights.needsUpdate=Z,z.pointLightShadows.needsUpdate=Z,z.spotLights.needsUpdate=Z,z.spotLightShadows.needsUpdate=Z,z.rectAreaLights.needsUpdate=Z,z.hemisphereLights.needsUpdate=Z}function Rx(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(z,Z,ne){let Q=We.get(z);Q.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),We.get(z.texture).__webglTexture=Z,We.get(z.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Z){let ne=We.get(z);ne.__webglFramebuffer=Z,ne.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(z,Z=0,ne=0){D=z,N=Z,L=ne;let Q=null,ee=!1,we=!1;if(z){let Te=We.get(z);if(Te.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(K.FRAMEBUFFER,Te.__webglFramebuffer),B.copy(z.viewport),F.copy(z.scissor),G=z.scissorTest,_e.viewport(B),_e.scissor(F),_e.setScissorTest(G),U=-1;return}else if(Te.__webglFramebuffer===void 0)Je.setupRenderTarget(z);else if(Te.__hasExternalTextures)Je.rebindTextures(z,We.get(z.texture).__webglTexture,We.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Ye=z.depthTexture;if(Te.__boundDepthTexture!==Ye){if(Ye!==null&&We.has(Ye)&&(z.width!==Ye.image.width||z.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(z)}}let Le=z.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let Ge=We.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Ge[Z])?Q=Ge[Z][ne]:Q=Ge[Z],ee=!0):z.samples>0&&Je.useMultisampledRTT(z)===!1?Q=We.get(z).__webglMultisampledFramebuffer:Array.isArray(Ge)?Q=Ge[ne]:Q=Ge,B.copy(z.viewport),F.copy(z.scissor),G=z.scissorTest}else B.copy(te).multiplyScalar(j).round(),F.copy(he).multiplyScalar(j).round(),G=me;if(ne!==0&&(Q=E),_e.bindFramebuffer(K.FRAMEBUFFER,Q)&&_e.drawBuffers(z,Q),_e.viewport(B),_e.scissor(F),_e.setScissorTest(G),ee){let Te=We.get(z.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Te.__webglTexture,ne)}else if(we){let Te=Z;for(let Le=0;Le<z.textures.length;Le++){let Ge=We.get(z.textures[Le]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,ne,Te)}}else if(z!==null&&ne!==0){let Te=We.get(z.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Te.__webglTexture,ne)}U=-1};function Id(z){let Z=We.get(z);return(Z.__readFormat!==z.format||Z.__readType!==z.type)&&(Z.__readFormat=z.format,Z.__readType=z.type,Z.__formatReadable=wt.textureFormatReadable(z.format),Z.__typeReadable=wt.textureTypeReadable(z.type)),Z}this.readRenderTargetPixels=function(z,Z,ne,Q,ee,we,De,Te=0){if(!(z&&z.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=We.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&De!==void 0&&(Le=Le[De]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ge=_e.getBoundFramebuffer(K.READ_FRAMEBUFFER);_e.bindFramebuffer(K.READ_FRAMEBUFFER,Le);try{let Ye=z.textures[Te],lt=Ye.format,Be=Ye.type;z.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Te);let ot=Id(Ye);if(ot.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=z.width-Q&&ne>=0&&ne<=z.height-ee&&K.readPixels(Z,ne,Q,ee,xe.convert(lt),xe.convert(Be),we)}finally{_e.bindFramebuffer(K.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(z,Z,ne,Q,ee,we,De,Te=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=We.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&De!==void 0&&(Le=Le[De]),Array.isArray(Le)&&(Le=Le[0]),Le)if(Z>=0&&Z<=z.width-Q&&ne>=0&&ne<=z.height-ee){let Ge=_e.getBoundFramebuffer(K.READ_FRAMEBUFFER);_e.bindFramebuffer(K.READ_FRAMEBUFFER,Le);let Ye=z.textures[Te],lt=Ye.format,Be=Ye.type;z.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Te);let ot=Id(Ye);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,kt),K.bufferData(K.PIXEL_PACK_BUFFER,we.byteLength,K.STREAM_READ),K.readPixels(Z,ne,Q,ee,xe.convert(lt),xe.convert(Be),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(K.READ_FRAMEBUFFER,Ge);let Rt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await rm(K,Rt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,kt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,we),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(kt),K.deleteSync(Rt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Z=null,ne=0){let Q=Math.pow(2,-ne),ee=Math.floor(z.image.width*Q),we=Math.floor(z.image.height*Q),De=Z!==null?Z.x:0,Te=Z!==null?Z.y:0;Je.setTexture2D(z,0),_e.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,ne,0,0,De,Te,ee,we),_e.unbindTexture()},this.copyTextureToTexture=function(z,Z,ne=null,Q=null,ee=0,we=0){let De,Te,Le,Ge,Ye,lt,Be,ot,kt,Rt=z.isCompressedTexture?z.mipmaps[we]:z.image;if(ne!==null)De=ne.max.x-ne.min.x,Te=ne.max.y-ne.min.y,Le=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,Ye=ne.min.y,lt=ne.isBox3?ne.min.z:0;else{let ht=Math.pow(2,-ee);De=Math.floor(z.width*ht),Te=Math.floor(z.height*ht),z.isDataArrayTexture?Le=Rt.depth:z.isData3DTexture?Le=Math.floor(Rt.depth*ht):Le=1,Ge=0,Ye=0,lt=0}Q!==null?(Be=Q.x,ot=Q.y,kt=Q.z):(Be=0,ot=0,kt=0);let Tt=xe.convert(Z.format),ln=xe.convert(Z.type),Fe;Z.isData3DTexture?(Je.setTexture3D(Z,0),Fe=K.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Je.setTexture2DArray(Z,0),Fe=K.TEXTURE_2D_ARRAY):(Je.setTexture2D(Z,0),Fe=K.TEXTURE_2D),_e.activeTexture(K.TEXTURE0),_e.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Z.flipY),_e.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),_e.pixelStorei(K.UNPACK_ALIGNMENT,Z.unpackAlignment);let xn=_e.getParameter(K.UNPACK_ROW_LENGTH),dt=_e.getParameter(K.UNPACK_IMAGE_HEIGHT),Vs=_e.getParameter(K.UNPACK_SKIP_PIXELS),cn=_e.getParameter(K.UNPACK_SKIP_ROWS),Oa=_e.getParameter(K.UNPACK_SKIP_IMAGES);_e.pixelStorei(K.UNPACK_ROW_LENGTH,Rt.width),_e.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Rt.height),_e.pixelStorei(K.UNPACK_SKIP_PIXELS,Ge),_e.pixelStorei(K.UNPACK_SKIP_ROWS,Ye),_e.pixelStorei(K.UNPACK_SKIP_IMAGES,lt);let ms=z.isDataArrayTexture||z.isData3DTexture,Hs=Z.isDataArrayTexture||Z.isData3DTexture;if(z.isDepthTexture){let ht=We.get(z),en=We.get(Z),si=We.get(ht.__renderTarget),Pt=We.get(en.__renderTarget);_e.bindFramebuffer(K.READ_FRAMEBUFFER,si.__webglFramebuffer),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Yt=0;Yt<Le;Yt++)ms&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,We.get(z).__webglTexture,ee,lt+Yt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,We.get(Z).__webglTexture,we,kt+Yt)),K.blitFramebuffer(Ge,Ye,Ge+De,Ye+Te,Be,ot,Be+De,ot+Te,K.DEPTH_BUFFER_BIT,K.NEAREST);_e.bindFramebuffer(K.READ_FRAMEBUFFER,null),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ee!==0||z.isRenderTargetTexture||We.has(z)){let ht=We.get(z),en=We.get(Z);_e.bindFramebuffer(K.READ_FRAMEBUFFER,I),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,R);for(let si=0;si<Le;si++)ms?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ht.__webglTexture,ee,lt+si):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ht.__webglTexture,ee),Hs?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,en.__webglTexture,we,kt+si):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,en.__webglTexture,we),ee!==0?K.blitFramebuffer(Ge,Ye,Ge+De,Ye+Te,Be,ot,Be+De,ot+Te,K.COLOR_BUFFER_BIT,K.NEAREST):Hs?K.copyTexSubImage3D(Fe,we,Be,ot,kt+si,Ge,Ye,De,Te):K.copyTexSubImage2D(Fe,we,Be,ot,Ge,Ye,De,Te);_e.bindFramebuffer(K.READ_FRAMEBUFFER,null),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Hs?z.isDataTexture||z.isData3DTexture?K.texSubImage3D(Fe,we,Be,ot,kt,De,Te,Le,Tt,ln,Rt.data):Z.isCompressedArrayTexture?K.compressedTexSubImage3D(Fe,we,Be,ot,kt,Rt.width,Rt.height,Le,Tt,Rt.data):K.texSubImage3D(Fe,we,Be,ot,kt,De,Te,Le,Tt,ln,Rt):z.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,we,Be,ot,De,Te,Tt,ln,Rt.data):z.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,we,Be,ot,Rt.width,Rt.height,Tt,Rt.data):K.texSubImage2D(K.TEXTURE_2D,we,Be,ot,De,Te,Tt,ln,Rt);_e.pixelStorei(K.UNPACK_ROW_LENGTH,xn),_e.pixelStorei(K.UNPACK_IMAGE_HEIGHT,dt),_e.pixelStorei(K.UNPACK_SKIP_PIXELS,Vs),_e.pixelStorei(K.UNPACK_SKIP_ROWS,cn),_e.pixelStorei(K.UNPACK_SKIP_IMAGES,Oa),we===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&K.generateMipmap(Fe),_e.unbindTexture()},this.initRenderTarget=function(z){We.get(z).__webglFramebuffer===void 0&&Je.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Je.setTextureCube(z,0):z.isData3DTexture?Je.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Je.setTexture2DArray(z,0):Je.setTexture2D(z,0),_e.unbindTexture()},this.resetState=function(){N=0,L=0,D=null,_e.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var vv=new Float64Array(1),AE=new Int32Array(vv.buffer);function qu(n,e){if(e===vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===to||e===da){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===to)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Wm(n){let e=new Map,t=new Map,i=n.clone();return Xm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Xm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Xm(n.children[i],e.children[i],t)}var oo=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qu(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Oc(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oc(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);o=ss.resolveURL(c,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jm){try{o[rt.KHR_BINARY_GLTF]=new mf(e)}catch(f){s&&s(f);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case rt.KHR_MATERIALS_UNLIT:o[f]=new Ku;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[f]=new gf(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[f]=new xf;break;case rt.KHR_MESH_QUANTIZATION:o[f]=new yf;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Sv(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Dt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ju=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_n);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ws(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ea(h),c.distance=f;break;case"spot":c=new Qo(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Ku=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(e,t,i){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(r,r)}return Promise.all(s)}},ef=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},nf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,mt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],_n),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],_n),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,mt)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ff=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},df=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Oc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},pf=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let m of f){let _=new ke,g=new H,p=new Ae,y=new H(1,1,1),M=new zo(m.geometry,m.material,u);for(let S=0;S<u;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&y.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,_.compose(g,p,y));let b=null;for(let S in l)if(S==="_COLOR_0"){let v=l[S];M.instanceColor=new $i(v.array,v.itemSize,v.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(b===null){let x=M.geometry;b=new st,b.name=x.name;for(let T in x.attributes)b.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)b.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)b.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),M.geometry=b}let v=l[S];b.setAttribute(S,new $i(v.array,v.itemSize,v.normalized))}Lt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Jm="glTF",ya=12,qm={JSON:1313821514,BIN:5130562},mf=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ya),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ya,r=new DataView(e,ya),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===qm.JSON){let c=new Uint8Array(e,ya+o,a);this.content=i.decode(c)}else if(l===qm.BIN){let c=ya+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=Mf[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=Mf[h]||h.toLowerCase();if(o[h]!==void 0){let u=i.accessors[e.attributes[h]],d=ro[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let _=d.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}f(d)},a,c,_n,u)})})}},xf=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},yf=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Bc=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(i-t)/h,u=f*f,d=u*f,m=e*c,_=m-c,g=-2*d+3*u,p=d-u,y=1-g,M=p-u+f;for(let b=0;b!==a;b++){let S=o[_+b+a],v=o[_+b+l]*h,x=o[m+b+a],T=o[m+b]*h;r[b]=y*S+M*v+g*x+p*T}return r}},wv=new Ae,_f=class extends Bc{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return wv.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ym={9728:Ct,9729:Zt,9984:Qr,9985:Hl,9986:oa,9987:Ii},jm={33071:Gn,33648:Fr,10497:Tn},Yu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tv={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Js},ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Av(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),n.DefaultMaterial}function lr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Di(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ev(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(i){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function Rv(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cv(n){let e,t=n.extensions&&n.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zu(t.attributes):e=n.indices+":"+Zu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Zu(n.targets[i]);return e}function Zu(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function bf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Iv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Pv=new ke,vf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new Jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ta(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return lr(r,a,s),Di(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Yu[s.type],a=ro[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Re(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Yu[s.type],c=ro[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(d&&d!==f){let p=Math.floor(u/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(y);M||(_=new c(a,p*d,s.count*d/h),M=new Hr(_,d/h),t.cache.add(y,M)),g=new Gr(M,l,u%d/h,m)}else a===null?_=new c(s.count*l):_=new c(a,u,s.count*l),g=new Re(_,l,m);if(s.sparse!==void 0){let p=Yu.SCALAR,y=ro[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,S=new y(o[1],M,s.sparse.count*p),v=new c(o[2],b,s.sparse.count*l);a!==null&&(g=new Re(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,T=S.length;x<T;x++){let P=S[x];if(g.setX(P,v[x*l]),l>=2&&g.setY(P,v[x*l+1]),l>=3&&g.setZ(P,v[x*l+2]),l>=4&&g.setW(P,v[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ym[u.magFilter]||Zt,h.minFilter=Ym[u.minFilter]||Ii,h.wrapS=jm[u.wrapS]||Tn,h.wrapT=jm[u.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ct&&h.minFilter!==Zt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=i.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,m){t.parse(u,d,m)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,m){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let p=new Ht(g);p.needsUpdate=!0,d(p)}),t.load(ss.resolveURL(u,r.path),_,void 0,m)})})}let f=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Di(u,o),u.userData.mimeType=o.mimeType||Iv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Yr,An.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Qs,An.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return At}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let f=s[rt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],_n),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,mt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ut);let h=r.alphaMode||ju.OPAQUE;if(h===ju.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ju.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==En){let f=r.emissiveFactor;a.emissive=new Ne().setRGB(f[0],f[1],f[2],_n)}return r.emissiveTexture!==void 0&&o!==En&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Di(f,r),t.associations.set(f,{materials:e}),r.extensions&&lr(s,f,r),f})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Zm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Cv(c),f=s[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Zm(new st,c,t),c.mode===Jn.TRIANGLE_STRIP?u=u.then(d=>qu(d,da)):c.mode===Jn.TRIANGLE_FAN&&(u=u.then(d=>qu(d,to))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Av(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let _=h[d],g=o[d],p,y=c[d];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&b?new zt(_,y):new Jt(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Jn.LINES)p=new qr(_,y);else if(g.mode===Jn.LINE_STRIP)p=new er(_,y);else if(g.mode===Jn.LINE_LOOP)p=new Vo(_,y);else if(g.mode===Jn.POINTS)p=new Ho(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Rv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Di(p,r),g.extensions&&lr(s,p,g),t.assignFinalMaterial(p),f.push(p)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&lr(s,f[0],r),f[0];let u=new Ut;r.extensions&&lr(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new jt(re.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new nr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Di(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new ke;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ko(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],m=s.samplers[d.sampler],_=d.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],_=f[3],g=f[4],p=[];for(let M=0,b=u.length;M<b;M++){let S=u[M],v=d[M],x=m[M],T=_[M],P=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let w=i._createAnimationTracks(S,v,x,T,P);if(w)for(let C=0;C<w.length;C++)p.push(w[C])}let y=new Ei(r,void 0,p);return Di(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Pv)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,m=f[0];h.pivot=new H().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Wr:c.length>1?h=new Ut:c.length===1?h=c[0]:h=new Lt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&lr(i,h,r),r.matrix!==void 0){let f=new ke;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Ut;i.name&&(r.name=s.createUniqueName(i.name)),Di(r,i),i.extensions&&lr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(Wm(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof An||u instanceof Ht)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Es[r.path]===Es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Es[r.path]){case Es.weights:h=ns;break;case Es.rotation:h=fi;break;case Es.translation:case Es.scale:h=Ai;break;default:switch(i.itemSize){case 1:h=ns;break;case 2:case 3:default:h=Ai;break}break}let f=s.interpolation!==void 0?Tv[s.interpolation]:Ks,u=this._getArrayFromAccessor(i);for(let d=0,m=l.length;d<m;d++){let _=new h(l[d]+"."+Es[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=bf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof fi?_f:Bc;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Lv(n,e,t){let i=e.attributes,s=new rn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let h=bf(ro[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new H,l=new H;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let _=bf(ro[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Zm(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Mf[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return it.workingColorSpace!==_n&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Di(n,e),Lv(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ev(n,e.targets,t):n})}function Km(n){n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_maps>",`
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
   radiance = vec3( 0.0 );
  #endif
  #include <lights_fragment_maps>`).replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  #if NUM_HEMI_LIGHTS > 0
   reflectedLight.directDiffuse /= 0.96;
   reflectedLight.indirectDiffuse /= 0.96;
  #endif`)}function Fn(n){return n.isMeshStandardMaterial&&!n.metalness&&!n.isMeshPhysicalMaterial&&(n.onBeforeCompile=Km),n}function Nv(n){Km(n),n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  reflectedLight.directSpecular *= 0.22;
  reflectedLight.indirectSpecular *= 0.22;
  reflectedLight.directDiffuse *= 0.84;
  reflectedLight.indirectDiffuse *= 1.08;`)}function ao(n){return n.metalness=0,n.roughness=.88,n.alphaToCoverage=!1,n.onBeforeCompile=Nv,n}function Uv(n,e,t,{position:i,uv:s,index:r}){let o=i,a=o.length/3,l=Array.from({length:a},()=>new Set),c=new Float32Array(a*4),h=y=>o[3*y+1]<.9;for(let y=0;y<r.length;y+=3){let M=[r[y],r[y+1],r[y+2]];if(!M.every(h))continue;let b=(s[2*M[0]]+s[2*M[1]]+s[2*M[2]])/3,S=(s[2*M[0]+1]+s[2*M[1]+1]+s[2*M[2]+1])/3;for(let[v,x]of M.entries()){l[x].add(M[(v+1)%3]).add(M[(v+2)%3]);for(let T of[.3,.6]){let P=Math.min(e-1,Math.max(0,Math.floor((s[2*x]*(1-T)+b*T)*e))),C=4*(Math.min(t-1,Math.max(0,Math.floor((s[2*x+1]*(1-T)+S*T)*t)))*e+P);for(let A=0;A<3;A++)c[4*x+A]+=n[C+A];c[4*x+3]++}}}let f=new Map,u=new Float32Array(a*3),d=new Float32Array(a).fill(1/0),m=[];for(let y=0;y<a;y++)if(c[4*y+3]){let M=[0,1,2].map(b=>Math.round(o[3*y+b]*2e4)).join();(f.get(M)??f.set(M,[]).get(M)).push(y)}for(let y of f.values()){let M=y.filter((b,S)=>!y.slice(0,S).some(v=>Math.hypot(s[2*b]-s[2*v],s[2*b+1]-s[2*v+1])<.004));if(!(M.length<2)){for(let b=0;b<3;b++){let S=M.reduce((v,x)=>v+c[4*x+b]/c[4*x+3],0)/M.length;for(let v of y)u[3*v+b]=Math.max(-46,Math.min(46,S-c[4*v+b]/c[4*v+3]))}for(let b of y)d[b]=0,m.push(b)}}if(!m.length)return null;let _=m.slice(),g=(y,M)=>Math.hypot(o[3*y]-o[3*M],o[3*y+1]-o[3*M+1],o[3*y+2]-o[3*M+2]);for(let y=0;y<3;y++){let M=u.slice();for(let b of _){let S=[b,b,...[...l[b]].filter(v=>d[v]===0)];for(let v=0;v<3;v++)u[3*b+v]=S.reduce((x,T)=>x+M[3*T+v],0)/S.length}}for(let y=0;y<m.length;y++){let M=m[y];for(let b of l[M]){let S=d[M]+g(M,b);S<d[b]-1e-6&&S<.075&&(d[b]=S,m.push(b))}}let p=[...new Set(m)].filter(y=>d[y]>0);for(let y=0;y<40;y++)for(let M of p){let b=1-.5*(d[M]/.075)**2;for(let S=0;S<3;S++){let v=0;for(let x of l[M])v+=u[3*x+S];u[3*M+S]=b*v/l[M].size}}for(let y of p){let M=1-d[y]/.075,b=Math.min(1,M*2.5);for(let S=0;S<3;S++)u[3*y+S]*=b}return u}function $m(n,e,t,i){let s=Uv(n,e,t,i);if(!s)return!1;let{uv:r,index:o}=i,a=new Uint8Array(e*t),l=c=>s[3*c]||s[3*c+1]||s[3*c+2];for(let c of[0,3])for(let h=0;h<o.length;h+=3){let f=o[h],u=o[h+1],d=o[h+2];if(!l(f)&&!l(u)&&!l(d))continue;let m=r[2*f]*e-.5,_=r[2*f+1]*t-.5,g=r[2*u]*e-.5,p=r[2*u+1]*t-.5,y=r[2*d]*e-.5,M=r[2*d+1]*t-.5,b=(g-m)*(M-_)-(y-m)*(p-_);if(Math.abs(b)<1e-6)continue;let S=c*Math.hypot(y-g,M-p)/Math.abs(b),v=c*Math.hypot(m-y,_-M)/Math.abs(b),x=c*Math.hypot(g-m,p-_)/Math.abs(b),T=Math.max(0,Math.ceil(Math.min(m,g,y)-c)),P=Math.min(e-1,Math.floor(Math.max(m,g,y)+c)),w=Math.max(0,Math.ceil(Math.min(_,p,M)-c)),C=Math.min(t-1,Math.floor(Math.max(_,p,M)+c));for(let A=w;A<=C;A++)for(let E=T;E<=P;E++){let I=A*e+E;if(a[I])continue;let R=((g-E)*(M-A)-(y-E)*(p-A))/b,N=((y-E)*(_-A)-(m-E)*(M-A))/b,L=1-R-N;if(!(R<-S-1e-6||N<-v-1e-6||L<-x-1e-6)){if(a[I]=1,c){R=Math.max(0,R),N=Math.max(0,N),L=Math.max(0,L);let D=R+N+L;R/=D,N/=D,L/=D}for(let D=0;D<3;D++)n[4*I+D]+=R*s[3*f+D]+N*s[3*u+D]+L*s[3*d+D]}}}return!0}function kc(...n){let e=new Map,t=[];n.forEach(([i,s],r)=>{for(let o=0;o<i.length;o+=3){let a=Math.round(i[o]*2e4)+","+Math.round(i[o+1]*2e4)+","+Math.round(i[o+2]*2e4),l=[r,o,s[o],s[o+1],s[o+2]];(e.get(a)??e.set(a,[]).get(a)).push(l)}});for(let i of e.values())for(;i.length>1;){let s=i.shift(),r=i.filter(o=>s[2]*o[2]+s[3]*o[3]+s[4]*o[4]>.97);if(r.length){for(let o of r)i.splice(i.indexOf(o),1);t.push([s,...r].map(o=>[o[0],o[1]]))}}return t}function Fi(n,...e){for(let t of n){let i=0,s=0,r=0;for(let[a,l]of t){let c=e[a];i+=c[l],s+=c[l+1],r+=c[l+2]}let o=Math.hypot(i,s,r);if(!(o<1e-6))for(let[a,l]of t){let c=e[a];c[l]=i/o,c[l+1]=s/o,c[l+2]=r/o}}}var Qm=new WeakMap,cr=(n,e,t)=>Qm.set(n,{position:e,normal:t});function Qt(n){n.computeVertexNormals();let e=Qm.get(n);e&&Fi(e.joins??=kc([e.position,e.normal]),n.attributes.normal.array)}function hr(n,e,t,i=1){let s=n.attributes.position,r=e.attributes.position,o=n.boundingBox.min.y,a=e.boundingBox.max.y,l=Array.from({length:64},()=>[]),c=.022*t,h=(f,u)=>Math.floor((Math.atan2(u,f)/Math.PI+1)*32)&63;for(let f=0;f<r.count;f++){let u=r.getY(f),d=r.getX(f),m=r.getZ(f)-c,_=Math.hypot(d,m);u>=o-.095*t&&_>.05&&l[h(d,m)].push([d/_,m/_,u,_])}for(let f=0;f<s.count;f++){let u=s.getX(f),d=s.getZ(f)-c,m=(s.getY(f)-o)/t;if(m>=.175)continue;let _=s.getY(f)-.05*i*t*(1-re.smoothstep(m,.022,.175)),g=Math.hypot(u,d);if(!g)continue;let p=g,y=h(u,d);for(let v=y-6;v<=y+6;v++)for(let[x,T,P,w]of l[v&63]){let C=(u*x+d*T)/g;C<.86||(p=Math.max(p,w+.015*i*t-.36*t*(1-C)-.32*Math.abs(P-_)))}let M=1+(p/g-1)*(1-re.smoothstep(_,a,a+.081*t)),b=(1-re.smoothstep(Math.abs(u),.013,.064))*re.smoothstep(-d,.055,.1),S=1-re.smoothstep(m,.053,.175);s.setXYZ(f,u*M*(1+.012*i*S),_,c+d*M-.024*i*t*b*S)}s.needsUpdate=!0,Qt(n),on(n)}function eg(n,e){let{position:t,skinIndex:i,skinWeight:s}=n.attributes,r=e.attributes.position,{skinIndex:o,skinWeight:a}=e.attributes;e.boundingBox||e.computeBoundingBox();let l=e.boundingBox.max.y,c=l-.2,h=l+.045,f=[];for(let u=0;u<r.count;u++)r.getY(u)>c-.03&&f.push(u);for(let u=0;u<t.count;u++){let d=t.getX(u),m=t.getY(u),_=t.getZ(u);if(m<c||m>h||Math.abs(d)>.21)continue;let g=f.map(x=>[(r.getX(x)-d)**2+(r.getY(x)-m)**2+(r.getZ(x)-_)**2,x]).sort((x,T)=>x[0]-T[0]).slice(0,4),p=(1-re.smoothstep(Math.sqrt(g[0][0]),.012,.06))*re.smoothstep(m,c,c+.05);if(!p)continue;let y=new Map,M=(x,T)=>T&&y.set(x,(y.get(x)||0)+T),b=0;for(let x of g)b+=x[2]=1/(x[0]+1e-6);for(let x=0;x<4;x++){M(i.getComponent(u,x),s.getComponent(u,x)*(1-p));for(let[,T,P]of g)M(o.getComponent(T,x),a.getComponent(T,x)*p*P/b)}let S=[...y].sort((x,T)=>T[1]-x[1]).slice(0,4),v=S.reduce((x,T)=>x+T[1],0);for(let x=0;x<4;x++)i.setComponent(u,x,S[x]?.[0]??0),s.setComponent(u,x,(S[x]?.[1]??0)/v)}i.needsUpdate=s.needsUpdate=!0}var Dv={Face:{width:"Face width",length:"Face length",jaw:"Jaw width",round:"Jaw roundness",chin:"Chin length"},Eyes:{eyes:"Eye width",open:"Eye opening",brows:"Brow height"},Nose:{nose:"Nose width",bridge:"Nose bridge"},Mouth:{mouth:"Mouth width",lips:"Lip fullness"}},kE=Object.values(Dv).flatMap(n=>Object.keys(n)),mi=re.smoothstep,tg=re.clamp;function zc(n,e){if(!e||!Object.values(e).some(Boolean))return n;let t=s=>(e[s]||0)/100,i={...n};for(let s of["width","length"])i[s]=tg((n?.[s]||0)+.05*t(s),-.08,.08);for(let s of["nose","mouth","eyes","lips","brows"])i[s]=tg((n?.[s]||0)+t(s),-1.3,1.3);return i.form=Object.fromEntries(["jaw","round","chin","bridge","open"].map(s=>[s,t(s)])),i}function Sf(n,e){let t=0;for(let i=0;i<n.length;i+=3){let s=e-n[i+1];Math.abs(n[i])<.012&&n[i+2]>.108&&s>t&&s<.15&&(t=s)}return t}function Fv(n,e,t){let i=new Map,s=[],r=new Map;for(let a=0;a<n.length;a+=3){let l=[0,1,2].map(c=>Math.round(n[a+c]*1e5)).join();i.has(l)||i.set(l,a),s.push(i.get(l))}for(let a=0;a<e.length;a+=3)for(let l=0;l<3;l++){let c=s[e[a+l]],h=s[e[a+(l+1)%3]];if(c===h)continue;let f=c<h?c+"/"+h:h+"/"+c;r.set(f,(r.get(f)||0)+1)}let o=new Set;for(let[a,l]of r)if(l===1)for(let c of a.split("/").map(Number)){let h=t-n[c+1];(h>.1||h>.06&&n[c+2]<.06)&&o.add(c)}return[...o]}function Vc(n,e,t,i=.025){let s=Fv(n,e,t),r=new Float32Array(n.length/3).fill(1);for(let o=0;o<n.length;o+=3){if(t-n[o+1]<.03)continue;let a=1;for(let l of s)a=Math.min(a,(n[o]-n[l])**2+(n[o+1]-n[l+1])**2+(n[o+2]-n[l+2])**2);r[o/3]=mi(Math.sqrt(a),0,i)}return r}function ig(n,e,t,i,s,r){let o=Math.abs(e),a=Math.sign(e);if(r[0]=r[1]=r[2]=0,n.jaw||n.round){let l=mi(i,-.01,.03),c=h=>1-(1-Math.min(o/h,1))**2;r[0]+=a*n.jaw*.0045*c(.06)*mi(t,.036,.07)*(1-mi(t,s-.012,s+.045))*l,r[0]+=a*n.round*.004*c(.038)*mi(t,s-.045,s-.014)*(1-mi(t,s,s+.045))*l}if(n.chin&&(r[1]-=n.chin*.0035*mi(t,.084,s-.002)*(1-mi(t,s+.002,s+.034))*(1-mi(o,.02,.07))*mi(i,.03,.09)),n.bridge){let l=e/.0125,c=(t-.012)/.026,h=Math.max(0,1-l*l-c*c)**2;r[2]+=n.bridge*.0024*h*mi(i,.1,.135)}return r}var ng=.12;function sg(n,e,t){for(let{rest:i,attr:s}of e){for(let r=0;r<i.length;r++)n[r]-=t*ng*i[r],s.array[r]=i[r]*(1+t*ng);s.needsUpdate=!0}}var rg={female:{haircut:{long01:"Long hair",ponytail01:"Ponytail"},outfit:{c:"Tee & leggings",s:"Jersey & shorts",tank:"Tank top & shorts"}},male:{haircut:{short01:"Short crop",short04:"Slicked back"},outfit:{casual:"Tee & straight jeans",sport:"Jersey & sport shorts"}}},Rs=[{id:"c06",skin:15514525,route:"a06",height:166,label:"A06",family:"female",pair:"pair",alt:"s06",kit:"c",hair:"long01",color:1276272},{id:"c08",skin:14990241,route:"a08",height:171,label:"A08",family:"female",pair:"pair",alt:"s08",kit:"c",hair:"ponytail01",color:10042199},{id:"s06",skin:14990498,route:"s06",height:169,label:"A06 Studio",family:"female",pair:"studio-pair",alt:"c06",kit:"s",hair:"ponytail01",jersey:17},{id:"s08",skin:15448732,route:"s08",height:166,label:"A08 Studio",family:"female",pair:"studio-pair",alt:"c08",kit:"s",hair:"long01",jersey:8},{id:"m01",skin:14002318,route:"m01",height:178,label:"M01",family:"male",pair:"men",alt:"m01alt",kit:"casual",hair:"short01",color:3566217},{id:"m02",skin:6241320,lips:1.34,stubble:!0,route:"m02",height:184,label:"M02",family:"male",pair:"men",alt:"m02alt",kit:"sport",hair:"short04",jersey:2},{id:"m03",skin:15644824,route:"m03",height:181,label:"M03 \xB7 Blond",family:"male",pair:"men-blond",partner:"m01",alt:"m03alt",kit:"casual",hair:"short01",color:2709851,number:3,hairTint:16764556},{id:"f01",skin:14990240,route:"f01",height:168,label:"F01 \xB7 Blonde",family:"female",pair:"women-blonde",partner:"c06",alt:"f01alt",kit:"c",hair:"long01",color:6642332,hairTint:16766348}],og=Rs.map(n=>n.id),Ov=[...Rs,{...ag("f01"),id:"f01alt",motion:"f01",kit:"s",hair:"ponytail01",jersey:21},...Rs.filter(n=>n.family==="male").map(n=>({...n,id:n.alt,motion:n.id,kit:n.kit==="sport"?"casual":"sport",jersey:n.kit==="sport"?0:n.number||1,color:9127738}))],wf=Object.assign(Object.create(null),{c06:["white-clay","android"],m01:["white-clay","android"]}),Tf=new Map;for(let n of Ov)for(let e of["","-lite"]){let t=n.id+e;Tf.set(t+".glb",{...n,suffix:e,body:t+".body",moves:(n.motion||n.id)+".moves",public:og.includes(n.id),...wf[n.id]?{clay:t+".clay",android:t+".android"}:{}})}var _a=[...new Set(Array.from(Tf,([n,e])=>[n,e.body,e.moves,e.clay,e.android]).flat().filter(Boolean))];_a.push("actions.moves");for(let n of Rs)_a.push(n.id+".costume",n.id+"-lite.costume");for(let n of Rs)_a.push(n.id+".figure");var Bv=["hero","santa","pirate","chef","knight","space","wolf","angel","kimono","hoodie"];_a.push(...Bv.map(n=>"outfits/"+n+".outfit"));for(let n of Rs)n.family==="female"&&_a.push(n.id+".sport",n.id+"-lite.sport");var HE=["k04f","k04f-costume","k04m","k07f","k07m","k11f","k11m"].map(n=>"kids/"+n+".glb"),wn=n=>Tf.get(n);function ag(n){return Rs.find(e=>e.id===n)}var kv={Build:"weight muscle proportions","Neck & shoulders":"neckGirth neckLength shoulderWidth shoulderMuscle",Torso:"chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing","Waist & pelvis":"waist belly hipWidth hipDepth seat","Arms & hands":"upperArmLength forearmLength upperArm forearm handSize fingerLength","Legs & feet":"thighLength shinLength thigh calf ankle footWidth footLength"},jE=Object.values(kv).join(" ").split(" ");function Cs(n){if(!n.support)return n;let e=(t,i)=>Math.round((n[t]||0)*(1-Math.abs(i)/100)+i);return{...n,firmness:45,bustHeight:e("bustHeight",35),bustSpacing:e("bustSpacing",-38)}}function Af(n,e,t,i){if(!t&&!i)return;let s=[],r=-1/0,o=0;for(let y=0;y<n.length;y+=3){let M=Math.abs(n[y])/e,b=n[y+1]/e,S=n[y+2]/e;M>.185||b<1.02||b>1.43||S<.045||(s.push({i:y,x:M,y:b,z:S}),M>.045&&M<.135&&b>1.145&&b<1.32&&S>r&&(r=S,o=b))}if(!Number.isFinite(r))return;let a=re.smoothstep,l=.035,c=.028,h=s.filter(y=>y.x>.043&&y.x<.123&&y.z>r-.018&&Math.abs(y.y-o)<.056),f=re.clamp(h.reduce((y,M)=>y+M.x,0)/h.length,.071,.096)-(t?.005:0),u=h.reduce((y,M)=>y+M.y,0)/h.length,d=h.reduce((y,M)=>y+M.z,0)/h.length,m=re.clamp(.088+.32*(d-.14),.082,.11)*(t?1.065:1),_=c*Math.sqrt(5),g=new Map,p=y=>Math.floor(y/_);for(let y of s){let M=p(y.y);(g.get(M)??g.set(M,[]).get(M)).push(y)}for(let{i:y,x:M,y:b,z:S}of s){let v=a(S,.055,.115)*(1-a(M,.117,.166))*(1-a(Math.abs(b-o),.075,.153));if(!v)continue;let x=0,T=0;for(let D=p(b)-1;D<=p(b)+1;D++)for(let U of g.get(D)??[]){let O=((M-U.x)/l)**2+((b-U.y)/c)**2;if(O>=5)continue;let B=Math.exp(-O)*a(U.z,.045,.09);x+=B*U.z,T+=B}let P=x/T,w=(1-a(M,.01,.091))*(1-a(Math.abs(b-o),.03,.115)),C=(t?.91:.72)*(P-S),A=P+.004+w*.003,E=((M-f)/m)**2+((b-u)/(m*1.02))**2,I=d+(t?.01:.004)-m*(.43*E+.06*E*E),R=I+.5*(A-I+Math.hypot(A-I,.008)),N=1-a(E,.34,1.33),L=re.lerp(S+C+.004+w*.003,R,N);n[y+2]+=e*v*(L-S)}}var KE=Object.freeze({A:-100,B:-39,C:0,D:17,E:43,F:71,G:100,H:118});async function pn(n){let e=await fetch(n);if(!e.ok)throw Error(n);return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Ef(n){let e=n.getObjectByName("mesh_leggings-sport")?.geometry;if(!e)return null;let t=e.boundingBox.max.y,i=[];for(let c of[e,n.getObjectByName("mesh_body").geometry]){let h=c.attributes.position,f=[];for(let u=0;u<h.count;u++){let d=h.getX(u),m=h.getY(u),_=h.getZ(u),g=t-m;if(Math.abs(d)>.23||g>.18||g<-.11)continue;let p=re.smoothstep(_,-.07,.06),M=re.smoothstep(.18-g,0,.135)*re.smoothstep(g+.105,0,.085)*p*(c===e?1:-1);if(!M)continue;let b=c===e;f.push([3*u,d,m,_,(b?.018:.13)*d*M,(b?.012:.008)*M,(b?.009:.045)*M])}i.push({attr:h,edits:f})}let s=n.getObjectByName("LeftUpLeg"),r=n.getObjectByName("RightUpLeg"),o=s.quaternion.clone(),a=r.quaternion.clone(),l=0;return c=>{if(!c&&!l)return;let h=Math.min(o.angleTo(s.quaternion),a.angleTo(r.quaternion)),f=c?re.smoothstep(h,.82,1.36):0;if(f!==l){l=f;for(let{attr:u,edits:d}of i){let m=u.array;for(let[_,g,p,y,M,b,S]of d)m[_]=g+f*M,m[_+1]=p+f*b,m[_+2]=y+f*S;u.needsUpdate=!0}}}}var Ma=new Float64Array(0);function Is(n,e,t,i,s,r){let o=n.length;Ma.length<o&&(Ma=new Float64Array(o));for(let a=0;a<o;a++)Ma[a]=e[a];for(let[a,l]of s){let c=a+i;for(let h=0;h<o;h++)Ma[h]+=t[c+h]*l}for(let a=0;a<o;a++)n[a]=Ma[a]*r}function on(n){let e=n.attributes.position.array,t=n.boundingBox??=new rn,i=1/0,s=1/0,r=1/0,o=-1/0,a=-1/0,l=-1/0;for(let c=0;c<e.length;c+=3){let h=e[c],f=e[c+1],u=e[c+2];h<i&&(i=h),h>o&&(o=h),f<s&&(s=f),f>a&&(a=f),u<r&&(r=u),u>l&&(l=u)}t.min.set(i,s,r),t.max.set(o,a,l),t.getBoundingSphere(n.boundingSphere??=new fn)}function lg(n,e,t){let i=e.indexOf(10),s=JSON.parse(new TextDecoder().decode(e.subarray(0,i))),r=new Int16Array(e.slice(i+1).buffer),o=0,a=s.parts.map(([w,C])=>{let A=n.model.getObjectByName("mesh_"+w).geometry,E=A.attributes.position;if(E.array.length!==C)throw Error("Incorrect rig data");let I=o;o+=C;let R=E.array.slice(),N=A.attributes.normal.array.slice();return cr(A,R,N),{id:w,start:I,attr:E,geometry:A,original:R,normal:N}}),l=Array.from(n.joints.values(),([w])=>[w,w.position.clone()]),c=n.model.getObjectByName("mesh_body").geometry,h=a.find(w=>w.id==="hair-long01");if(t==="f01-lite.glb"&&h){let w=h.original;for(let C=0;C<w.length;C+=3){let A=re.smoothstep(w[C+1],1.594,1.62)*(1-re.smoothstep(w[C+1],1.65,1.69))*re.smoothstep(w[C+2],.07,.11)*(1-re.smoothstep(Math.abs(w[C]),.028,.06));w[C+2]+=.004*A}}let f=a.find(w=>w.id==="leggings-sport");f?.geometry.attributes.skinWeight&&eg(a.find(w=>w.id==="body").geometry,f.geometry);let u=a.find(w=>w.id==="base-shorts"),d=a.find(w=>w.id==="shorts-denim"),m=d?.geometry.boundingBox.max.y;if(u){let w=u.geometry.boundingBox.min.y;for(let C of a.filter(A=>A===u||A.id==="body")){let A=C===u,E=C.original;for(let I=0;I<E.length;I+=3){if(Math.abs(E[I])>.24)continue;let R=E[I+1]-w,N=re.smoothstep(R,A?-.03:-.045,A?0:.035)*(1-re.smoothstep(R,.14,.24));if(!N)continue;let L=N*(A?.078:-.105);E[I]+=(E[I]-Math.sign(E[I])*.093)*L,E[I+2]+=(E[I+2]-.024)*L}}}let _=o+l.length*3;if(r.length!==_*2*s.controls.length)throw Error("Incorrect shape data");let p=a.find(w=>w.id==="eyes")?.geometry.boundingBox.getCenter(new H).y,y=a.find(w=>w.id==="head"),M=[0,0,0],b,S=y&&p?Sf(y.original,p):0;n.moveParts=(w,C={})=>{for(let A of a){let E=w[A.id];if(E){for(let I=0;I<E.length;I++)A.original[I]+=E[I];C[A.id]&&A.normal.set(C[A.id])}}y&&p&&(S=Sf(y.original,p)),b=void 0,T="",x.clear()};for(let w of a)if(/^(head|lashes-)/.test(w.id)){let C=n.model.getObjectByName("mesh_"+w.id).morphTargetDictionary;w.lids=["eyeBlinkLeft","eyeBlinkRight"].map(A=>w.geometry.morphAttributes.position?.[C?.[A]]).filter(Boolean).map(A=>({attr:A,rest:A.array.slice()}))}function v({id:w,geometry:C,original:A},E,I,R){let N=I.form;N&&w==="head"&&(b??=Vc(A,C.index.array,p));for(let L=0;L<E.length;L+=3){let D=p-A[L+1],U=re.smoothstep(A[L+2],.064,.123),O=U*re.smoothstep(D,.008,.038)*(1-re.smoothstep(D,.108,.15)),B=A[L],F=Math.abs(B),G=(j,ie)=>Math.exp(-j*j-ie*ie),V=(I.jaw||0)*.05*G((D-.081)/.027,(F-.049)/.032),W=(I.nose||0)*.1*G((D-.041)/.014,B/.024),Y=G((D-.072)/.017,B/.038),J=G(D/.017,(F-.035)/.026);if(E[L]*=1+O*(I.width+V+W+Y*(I.mouth||0)*.095),(w==="head"||w.startsWith("lashes-"))&&(E[L]+=R*U*J*(B-Math.sign(B)*.033)*(I.eyes||0)*.09,E[L+1]-=R*U*Y*(D-.071)*(I.lips||0)*.1),(w==="head"||w.startsWith("brows-"))&&(E[L+1]+=R*U*(I.brows||0)*.0025*G((D+.021)/.012,(F-.034)/.028)),E[L+1]-=O*D*R*I.length,N&&w==="head"){ig(N,B,D,A[L+2],S,M);for(let j=0;j<3;j++)E[L+j]+=R*b[L/3]*M[j]}}}let x=new Map;n.faceReach=w=>{if(!x.has(w)){let{original:C}=y,A=new Float32Array(C.length/3),E=new Uint8Array(A.length),I=C.slice();if(w==="open")for(let N of y.lids||[])for(let L=0;L<I.length;L++)I[L]+=N.rest[L];else v(y,I,zc(null,{[w]:100}),1);let R=0;for(let N=0;N<A.length;N++)R=Math.max(R,A[N]=Math.hypot(I[3*N]-C[3*N],I[3*N+1]-C[3*N+1],I[3*N+2]-C[3*N+2]));if(R)for(let N=0;N<A.length;N++)E[N]=Math.round(255*A[N]/R);x.set(w,E)}return x.get(w)},n.sliders=s.controls;let T="",P;return w=>{let C=JSON.stringify([w,n.portrait]);if(C===T)return;T=C,w=Cs(w);let A=[];for(let[F,G]of s.controls.entries()){let V=w[G];V&&A.push([(F*2+ +(V>0))*_,Math.abs(V)/2e6])}let E=1+(w.height||0)*75e-5,I=(F,G)=>{for(let V=0;V<A.length;V++)F+=r[A[V][0]+G]*A[V][1];return F*E};for(let F of a){let{id:G,start:V,attr:W,geometry:Y,original:J,normal:j}=F;if(n.unworn?.has(Y))continue;let ie=W.array;if(Is(ie,J,r,V,A,E),G.startsWith("tee-")&&Af(ie,E,w.support,!1),(G==="tee-fitted"||G==="body")&&d&&a.some(me=>me.id==="tee-fitted"))for(let me=0;me<ie.length;me+=3){let ge=J[me+1]-m;if(Math.abs(J[me])>.225||ge<-.18||ge>.08)continue;let ve=G==="body",pe=re.smoothstep(ge,-.18,-.11)*(1-re.smoothstep(ge,ve?-.01:-.038,ve?.077:.024));ie[me]*=1-(ve?.18:.102)*pe,ie[me+2]-=(ie[me+2]-.021*E)*(ve?.26:.18)*pe}if(G==="body"&&/^f01alt(-lite)?\.glb$/.test(t))for(let me=0;me<ie.length;me+=3){let ge=J[me],ve=J[me+1];if(Math.abs(ge)>.24||ve<.6||ve>.84)continue;let pe=re.smoothstep(ve,.615,.744);ie[me+1]+=.065*pe*E,ie[me]-=.105*pe*(ge-Math.sign(ge)*.105)*E,ie[me+2]-=.1*pe*(J[me+2]-.02)*E}let le=n.portrait,te=le&&p&&/^(head|teeth|tongue|brows-|lashes-)/.test(G),he=te&&le.form?.open||0;te&&v(F,ie,le,E),F.lids?.length&&(he||F.open)&&(sg(ie,F.lids,he),he!==F.open&&Y.dispose(),F.open=he),W.needsUpdate=!0,te||A.length||d&&(G==="tee-fitted"||G==="body")||u&&(Y===u.geometry||Y===c)?Qt(Y):(Y.attributes.normal.array.set(j),Y.attributes.normal.needsUpdate=!0),on(Y)}let R=a.find(F=>F.id==="tee-fitted"),N=a.find(F=>F.id==="leggings-sport");if(R&&N&&!n.unworn?.has(R.geometry)){hr(R.geometry,N.geometry,E,.7);let F=a.find(V=>V.id==="body"),G=F.attr.array;for(let V=0;V<G.length;V+=3){let[W,Y,J]=F.original.subarray(V,V+3);if(Math.abs(W)>.2||Y<.9||Y>1.07)continue;let j=1-re.smoothstep(Y,.985,1.07);G[V]*=1-.1*j,G[V+2]-=(G[V+2]-.02*E)*.2*j}}let L=[a.find(F=>F.id==="head"),a.find(F=>F.id==="body")];L.every(F=>F&&!n.unworn?.has(F.geometry))&&(P??=kc(...L.map(F=>[F.original,F.normal])).filter(F=>F.some(G=>G[0])&&F.some(G=>!G[0])),Fi(P,...L.map(F=>F.geometry.attributes.normal.array)));let D=n.model;for(let F=0;F<l.length;F++){let[G,V]=l[F],W=o+3*F;G.position.set(I(V.x,W),I(V.y,W+1),I(V.z,W+2)),G.quaternion.copy(n.joints.get(G.name)[1])}let U=new ke,O=new ke;D.updateWorldMatrix(!0,!0),U.copy(D.matrixWorld).invert();let B=D.getObjectByName("mesh_body").skeleton;B.bones.forEach((F,G)=>B.boneInverses[G].copy(O.multiplyMatrices(U,F.matrixWorld)).invert()),n.home.copy(l[0][0].position),n.seatFit=Ef(D),n.refreshReach?.(),n.height=s.height*E,n.eye=D.getObjectByName("mesh_eyes").geometry.boundingBox.getCenter(new H).y}}function Hc(n,e,t,i,s){let r=[[],[],[]],o=Math.round(i*e),a=Math.round(s*t),l=Math.max(2,Math.round(e*.012));for(let c=a-l;c<=a+l;c+=2)for(let h=o-l;h<=o+l;h+=2){let f=4*(c*e+h);if(!(n[f+3]<244||n[f+1]<16||n[f+1]>247))for(let u=0;u<3;u++)r[u].push(n[f+u])}return r[0].length<6?null:r.map(c=>c.sort((h,f)=>h-f)[c.length>>1])}function zv(n,e,t){let i=[],s=[];for(let c of[0,1]){let h=f=>c?.762-f:f;i.push(Hc(n,e,t,h(.158),.174),Hc(n,e,t,h(.12),.184)),s.push(Hc(n,e,t,h(.216),.644),Hc(n,e,t,h(.188),.77))}if([...i,...s].some(c=>!c))return null;let o=c=>[0,1,2].map(h=>{let f=c.map(u=>u[h]).sort((u,d)=>u-d);return(f[1]+f[2])/2}),a=o(i),l=o(s);return l[1]>=a[1]-3||a[1]>l[1]*1.45?null:l.map((c,h)=>re.clamp((a[h]-c)*.94,0,Math.min(c*.32,36)))}var ur=re.smoothstep;function Cf(n,e){let t=Math.min(n,.762-n);if(e<.49||e>.853||t<.1||n>=.637)return 0;let i=.381-Math.max(0,e-.613)*.6;return ur(t,.1,.127)*(1-ur(t,i,i+.024))*ur(e,.49,.621)*(1-ur(e,.81,.853))*(1-ur(n,.626,.637))}function Vv(n,e,t){let i=n.canvas.ownerDocument.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d",{willReadFrequently:!0});if(!s)return!1;s.drawImage(n.canvas,0,0,256,256);let r=zv(s.getImageData(0,0,256,256).data,256,256);if(i.width=i.height=1,!r)return!1;let o=Math.floor(.098*e),a=Math.floor(.489*t),l=n.getImageData(o,a,Math.ceil(.567*e),Math.ceil(.365*t)),c=l.data,h=Float32Array.from({length:256},(f,u)=>ur(u,0,56)*(1-ur(u,212,255)));for(let f=0;f<l.height;f++)for(let u=0;u<l.width;u++){let d=Cf((u+o)/e,(f+a)/t);if(!d)continue;let m=4*(f*l.width+u);for(let _=0;_<3;_++){let g=c[m+_];c[m+_]+=d*r[_]*h[g]}}return n.putImageData(l,o,a),!0}var Hv=Uint8ClampedArray.from({length:256},(n,e)=>{let t=Math.max(0,e-119);return e-.74*t*t/(t+85)});function Gv(n){for(let e=0;e<n.length;e+=4)if(n[e+3])for(let t=e;t<e+3;t++)n[t]=Hv[n[t]]}function Wv(n,e,t){let i=[8,64,Math.max(e,t)].map(s=>{let r=Math.ceil(e/s),o=new Float64Array(r*Math.ceil(t/s)*4);for(let a=0,l=0;a<t;a++)for(let c=0;c<e;c++,l+=4){let h=n[l+3];if(!h)continue;let f=4*(Math.floor(a/s)*r+Math.floor(c/s));o[f]+=n[l]*h,o[f+1]+=n[l+1]*h,o[f+2]+=n[l+2]*h,o[f+3]+=h}return{size:s,across:r,sums:o}});for(let s=0,r=0;s<t;s++)for(let o=0;o<e;o++,r+=4)if(!n[r+3])for(let{size:a,across:l,sums:c}of i){let h=4*(Math.floor(s/a)*l+Math.floor(o/a));if(c[h+3]){for(let f=0;f<3;f++)n[r+f]=c[h+f]/c[h+3];break}}}function Ps(n){n&&(n.close?n.close():n.getContext&&(n.width=n.height=1))}var Rf=new WeakSet;function cg(n,e){let t=n.map,i=!e,s=t?.image;if(!s||Rf.has(t.source)||t.flipY||s.width<256||s.width>2048||s.width!==s.height||typeof document>"u")return;let{width:r,height:o}=s,a=document.createElement("canvas");a.width=r,a.height=o;try{let l=a.getContext("2d",{willReadFrequently:!0});if(!l)return;if(l.drawImage(s,0,0),i){let _=l.getImageData(0,0,r,o);Gv(_.data),Wv(_.data,r,o);let g=t.clone();g.isDataTexture=!0,g.source=new qn({data:_.data,width:r,height:o}),g.needsUpdate=!0,n.map=g,Rf.add(g.source),t.dispose(),s.close?.();return}let c=Vv(l,r,o),{position:h,uv:f}=e.attributes,u=Math.floor(o/2),d=l.getImageData(0,u,r,o-u),m={position:h.array,uv:f.array.map((_,g)=>g%2?2*_-u/o*2:_),index:e.index.array};if($m(d.data,r,o-u,m))l.putImageData(d,0,u);else if(!c)return;t.image=a,t.needsUpdate=!0,Rf.add(t.source),s.close?.()}catch(l){if(l.name!=="SecurityError")throw l}finally{t.image!==a&&(a.width=a.height=1)}}function hg(n){let e=n.model.children.find(s=>s.name.startsWith("mesh_hair-")),t=n.model.getObjectByName("mesh_body");e&&cg(e.material);let i=n.model.children.some(s=>/^mesh_(?:shorts-denim|base-shorts)$/.test(s.name));!n.clay&&!n.android&&(i||n.costume&&n.designed)&&cg(t.material,t.geometry)}var Xv={"#f6ddd2":.7,"#f5d6ce":.7,"#f3d9c4":.7},Wc=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),as=(n,e,t)=>.3*n+.6*e+.1*t,Oi=(n,e,t)=>Math.min(t,Math.max(e,n)),gi=n=>(n=Oi(n,0,1),n*n*(3-2*n));function qv(n,e,{skin:t,lips:i,blush:s},r,{lips:o=1,stubble:a=!1}={}){let l=t?Wc(t):r,c=as(...r),h=as(...l);if(t){let m=h/c,_=Oi(m,.4,1.2);a&&m>1&&Yv(n,e,r,c,Oi((m-1)/.3,0,1));let g=1-.4*Oi((m-1)/1.5,0,1),p=Math.max(.02,Math.min(1.7,251/Math.max(...l)-1)),y=Float32Array.from({length:256},(S,v)=>{let x=v/c;return x<=1?x**(g+(1-g)*gi((.75-x)/.4)):1+p*(1-Math.exp((1-x)/p))}),M=Xv[t]||0,b=n.length/4/e;if(M)for(let S=0;S<256;S++){let v=y[S]-1;y[S]=1+v*(1-M*(1-gi((Math.abs(S/c-1)-.12)/.3)))}for(let S=0;S<n.length;S+=4){let v=as(n[S],n[S+1],n[S+2]),x=_,T=v/c,P=S/4,w=M?Cf(P%e/e,Math.floor(P/e)/b):0;w&&v<c&&(v+=.6*w*(c-v));let C=y[Math.round(v)];if(M){let A=Math.hypot(n[S]-r[0]*T,n[S+1]-r[1]*T,n[S+2]-r[2]*T);x*=1-M*(1-gi((A-8)/22)),A>8&&(x*=1-.85*w)}for(let A=0;A<3;A++)n[S+A]=l[A]*C+x*(n[S+A]-r[A]*T)}}let f=t&&!i?.8*Oi((h/c-1.15)/.6,0,1):0;if(!i&&!s&&!f)return;let u=e/2048,d=(m,_,g,p,y)=>{for(let M=Math.ceil(m*u);M<=_*u;M++)for(let b=Math.ceil(g*u);b<=p*u;b++)y(4*((Math.round(1058*u)-M)*e+Math.round(1716*u)+b),Math.abs(M/u),b/u)};if(s){let m=Wc(s),_=as(...m),g=.3+.35*Oi(1-h/190,0,1);d(-166,166,28,128,(p,y,M)=>{let b=g*gi(1-((y-96)/60)**2-((M-72)/46)**2);if(!b)return;let S=.97*as(n[p],n[p+1],n[p+2])/_;for(let v=0;v<3;v++)n[p+v]+=b*(m[v]*S-n[p+v])})}if(i||f){let m=(b,S)=>{let v=b/48,x=140+1.5*v,T=o*(S<x?18+5*Math.exp(-(((b-12)/10)**2)):35);return gi((1-(v*v+((S-x)/T)**2))/.4)},_=0,g=0;d(-48,48,100,196,(b,S,v)=>{let x=m(S,v);_+=x*as(n[b],n[b+1],n[b+2]),g+=x});let p=_/g,y=.5+.5*Oi(h/190,0,1),M=i?Wc(i).map(b=>b*y):l.map((b,S)=>b*[.86,.68,.67][S]);d(-48,48,100,196,(b,S,v)=>{let x=(f||.78)*m(S,v);if(!x)return;let T=Oi(as(n[b],n[b+1],n[b+2])/p,.35,1.45);for(let P=0;P<3;P++)n[b+P]+=x*(M[P]*T-n[b+P])})}}var Gc=[[-90,162],[-59,186],[-44,221],[-39,221],[-23,190],[8,226]];function Yv(n,e,t,i,s){let r=e/2048;for(let o=Math.ceil(-245*r);o<=245*r;o++)for(let a=Math.ceil(-245*r);a<=50*r;a++){let l=Math.abs(o/r),c=a/r,h=Math.hypot(l,c);if(h<122||h>245)continue;let f=Math.atan2(c,l)*180/Math.PI,u=1;for(;u<Gc.length-1&&f>Gc[u][0];)u++;let[[d,m],[_,g]]=[Gc[u-1],Gc[u]],p=m+(g-m)*Oi((f-d)/(_-d),0,1),y=s*gi((h-122)/20)*gi((p+18-h)/18)*gi((12-f)/14);if(!y)continue;let M=4*((Math.round(1058*r)-o)*e+Math.round(1716*r)+a),b=as(n[M],n[M+1],n[M+2])/i;if(b>=.98)continue;let S=1-(1-b)*.12;for(let v=0;v<3;v++)n[M+v]+=y*(t[v]*S-n[M+v])}}var jv=[[360.5,152.5],[147.5,363.5]];function Zv(n,e,t){let i=e/512,s=Wc(t).map(o=>.7*o),r=68*i;for(let[o,a]of jv){let l=[],c=0,h=0;for(let f=Math.floor(a*i-r);f<=a*i+r;f++)for(let u=Math.floor(o*i-r);u<=o*i+r;u++){let d=Math.hypot(u-o*i,f-a*i)/i,m=4*(f*e+u),_=as(n[m],n[m+1],n[m+2]),g=Math.max(gi((59.5-d)/4.5),gi((67.5-d)/4)*gi((122-_)/25));g&&(l.push([m,g,_]),d>17&&d<55&&(c+=_,h++))}for(let[f,u,d]of l){let m=Oi(d*h/c,0,2)**.8;for(let _=0;_<3;_++)n[f+_]+=u*(s[_]*m-n[f+_])}}}function Jv(n,e,t){let{width:i,height:s}=n.image,r=e?.image||document.createElement("canvas");e||(r.width=i,r.height=s);let o=r.getContext("2d",{willReadFrequently:!0});if(!o)return null;o.drawImage(n.image,0,0);let a=o.getImageData(0,0,i,s);if(!a?.data)return null;t(a.data,i),o.putImageData(a,0,0);let l=e||n.clone();return e||(l.source=new qn(r)),l.needsUpdate=!0,l}function ug(n,e,t){let i={};function s(r,o,a,l){let c=o.map(u=>n.getObjectByName(u)?.material).filter(u=>u?.map);if(!c.length)return;let h=i[r]??={key:"",map:c[0].map,next:null};if(h.key===a)return;let f=a?Jv(h.map,h.next,l):null;if(!(a&&!f)){h.key=a;for(let u of c)u.map=f||h.map;f?h.map.dispose():h.next&&(h.next.dispose(),Ps(h.next.image)),h.next=f}}return r=>{let{skin:o,lips:a,blush:l,iris:c}=r,h=t();h&&s("skin",["mesh_head","mesh_body"],o||a||l?[o,a,l].join():"",(f,u)=>qv(f,u,r,h,e)),h&&s("iris",["mesh_eyes"],c||"",(f,u)=>Zv(f,u,c))}}var pg="actions.moves",ba=(n,e)=>e.map(([t,i,s])=>{let r=s/30;return{id:t,label:i,once:r,kind:n,seconds:r*Math.ceil(4/r)}}),Kv=ba("dance",[["Salsa","Salsa",171],["Charleston","Charleston",40],["LindyHop","Lindy hop",41],["IndianDance","Indian dance",142],["IndianStage","Indian stage dance",237],["ModernDance","Modern dance",111]]),$v=ba("fight",[["Guard","Guard",48],["Jab","Jab",27],["Cross","Cross punch",47],["Hook","Hook punch",51],["HookLeft","Left hook",50],["Uppercut","Uppercut",50],["Backfist","Backfist",54],["FrontKick","Front kick",55],["SideKick","Side kick",61],["Roundhouse","Roundhouse kick",57],["SpinKick","Spin kick",57],["AxeKick","Axe kick",65],["DoubleKick","Double kick",79],["Block","Block",60],["DodgeLeft","Dodge left",70],["DodgeRight","Dodge right",62],["Duck","Duck",49],["Taunt","Taunt",100],["SpinCrescent","Spinning crescent kick",56],["Capoeira","Capoeira kick",53],["JumpKick","Jump kick",75],["FlyingKick","Flying kick",81],["JumpSpinKick","Jumping spin kick",78],["Combo","Fight combo",233],["Boxing","Boxing combo",229]]),Qv=ba("flip",[["Backflip","Backflip",72],["CartwheelFlip","Cartwheel and backflip",63],["KickFlip","Kick flip",84],["JumpTwist","Jump twist",96]]),eS=ba("sword",[["SwordGuard","Guard and cut",120],["SwordAttack","Attack",237],["SwordLunge","Lunge",88]]),fg=ba("pair",[["Handshake","Handshake",63],["HighFive","High five",52],["Conversation","Conversation",176],["Argument","Argument",171],["Comfort","Comfort",120],["Protect","Protect",117],["TugOfWar","Pull by the hand",138],["SpinTogether","Spin together",120],["SalsaCouple","Salsa for two",263],["Sparring","Sparring",270],["BoxingMatch","Boxing match",180],["SwordDuel","Sword duel",240]]);var tS=new Map([...Kv,...$v,...Qv,...eS,...fg,...fg.map(n=>({...n,id:n.id+"~2"}))].map(n=>[n.id,n])),dg={Dance:"Salsa",ClubHarbourSalsa:"Salsa",ClubNightMarket:"IndianDance",ClubNeonLocks:"ModernDance",ClubSidewalkShuffle:"Charleston",ClubSwingExchange:"LindyHop",ClubDiscoRelay:"LindyHop",ClubPartyRewind:"Charleston",ClubCarnivalLights:"IndianStage",ClubTopRockRally:"Charleston",ClubGingaCircle:"ModernDance",ClubMidnightCrossover:"Salsa",ClubFestivalFinale:"IndianStage"},Xc=n=>tS.get(Object.hasOwn(dg,n)?dg[n]:n);var nS={Joint:null,Root:-.9,Twist:-.5,Tip:.85};function Ls(n){let e=[],t=new Ae,i=new Ae,s=new Ae,r=new Ae;for(let[c,[h,f]]of n.joints){let[,u,d]=/^(.+?)(Joint|Root|Twist|Tip)$/.exec(c)||[];if(!u)continue;let m=u.endsWith("ForeArm")&&d!=="Joint",_=n.joints.get(m?u.replace("ForeArm","Hand"):u);if(!_)continue;let g=d==="Joint"?/Hand$/.test(u)?.9:/^(Left|Right)(Arm|UpLeg)$/.test(u)?.05:.5:m&&d==="Twist"?.5:nS[d];e.push({bone:h,rest:f,source:_,inverse:_[1].clone().invert(),amount:g,joint:d==="Joint"})}let o=c=>(t.set(0,c.y,0,c.w),t.lengthSq()<1e-10?t.identity():t.normalize()),a=(c,h)=>{c.w<0&&c.set(-c.x,-c.y,-c.z,-c.w);let f=h<0;return s.copy(r).slerp(c,Math.abs(h)),f?s.invert():s},l=new Ae;return()=>{for(let{bone:c,rest:h,source:f,inverse:u,amount:d,joint:m}of e)i.copy(u).multiply(f[0].quaternion),o(i),m?(l.copy(i).multiply(s.copy(t).invert()),l.copy(a(l,.5)),c.quaternion.copy(h).multiply(l).multiply(a(t,d))):c.quaternion.copy(h).multiply(a(t,d))}}var iS={Arm:"ForeArm",ForeArm:"Hand",Hand:"HandMiddle1",UpLeg:"Leg",Leg:"Foot",Foot:"ToeBase"},If=["Left","Right"],sS=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"];function qc(n){let e=n.indexOf(10),t=JSON.parse(new TextDecoder().decode(n.subarray(0,e)));if(t.format!=="hs-actions/3")throw Error("Unknown motion file");let i=n.subarray(e+1),s=i.length/2,r=new Int16Array(s),o=0,a=0;for(let l of Object.values(t.clips)){let c=l.frames+1;l.start=a,l.seconds=l.frames/t.fps;for(let h=0;h<t.joints.length;h++,a+=4*c)for(let f=0;f<4;f++)for(let u=0,d=0;u<c;u++,o++)d+=(i[o]|i[o+s]<<8)<<16>>16,r[a+4*u+f]=d}if(o!==s)throw Error("Incomplete motion file");for(let l of Object.values(t.clips))for(let c in l.fingers)l.fingers[c]=new Ae(...l.fingers[c]).normalize();return{...t,turns:r}}var l3=new H;function Yc(n,e){let{joints:t}=n,i=[],s=new Map,r=new Map,o=new Ae,a=new Ae,l=new Ae,c=new H,h=Ls(n),f=t.get("Hips")[0];f.traverse(I=>{let R=t.get(I.name);R?.[0]===I&&(s.set(I,(s.get(I.parent)||o).clone().multiply(R[1])),/Eye$|(Joint|Root|Twist|Tip)$/.test(I.name)||i.push({bone:I,rest:R[1],row:e.joints.indexOf(I.name),hand:/^(Left|Right)Hand(?=.)/.exec(I.name)?.[0],now:new Ae}))});let u=I=>{let R=JSON.stringify(I.next);if(!r.has(R)){let N=new Map;r.set(R,i.map(({bone:L,rest:D})=>{let U=(N.get(L.parent)||o).clone().multiply(D),O=I.next[L.name],B=O&&t.get(L.name.replace(/(Fore)?Arm$|Hand$|(Up)?Leg$|Foot$/,F=>iS[F]))?.[0];return B&&U.premultiply(a.setFromUnitVectors(c.copy(B.position).applyQuaternion(U).normalize(),new H(...O))),N.set(L,U),U}))}return r.get(R)},d={LeftHand:new Ae,RightHand:new Ae},m=new Map(i.map(I=>[I.bone,I.now])),_=(I,R)=>{let N=0;for(let L=t.get(I)[0];L!==f;L=L.parent)N+=c.copy(L.position).applyQuaternion(R.get(L.parent)).y;return N},g=(I,R)=>{R.copy(f.position);for(let N=t.get(I)[0];N!==f;N=N.parent)R.add(c.copy(N.position).applyQuaternion(m.get(N.parent)));return R},p=(I,R,N,L)=>{let D=B=>L?re.clamp(B,0,I):(B%I+I)%I,U=N*N,O=U*N;return[[D(R-1),(-N+2*U-O)/2],[D(R),(2-5*U+3*O)/2],[D(R+1),(N+4*U-3*O)/2],[D(R+2),(O-U)/2]]},y=(I,R,N,L)=>R.reduce((D,[U,O])=>D+I[N*U+L]*O,0),M=(I,R)=>{let{home:N}=n,L=u(I);for(let[U,O]of i.entries()){if(O.hand&&I.fingers[O.bone.name]){O.now.copy(d[O.hand]).multiply(I.fingers[O.bone.name]).multiply(L[U]);continue}if(O.row<0){O.now.copy(m.get(O.bone.parent)||o).multiply(O.rest);continue}let B=I.start+O.row*(I.frames+1)*4;l.fromArray(e.turns,B+R[1][0]*4),O.now.set(0,0,0,0);for(let[F,G]of R){a.fromArray(e.turns,B+F*4);let V=a.dot(l)<0?-G:G;O.now.x+=a.x*V,O.now.y+=a.y*V,O.now.z+=a.z*V,O.now.w+=a.w*V}O.now.normalize(),d[O.bone.name]?.copy(O.now),O.now.multiply(L[U])}f.position.set(N.x+y(I.move,R,3,0)*N.y,0,N.z+y(I.move,R,3,2)*N.y);let D=1/0;for(let U of sS)D=Math.min(D,_(U,m)-_(U,s));f.position.y=N.y*(1+Math.max(0,y(I.lift,R,1,0)))-D},b=new Map,S=I=>{if(b.has(I))return b.get(I);let{home:R}=n,N=R.y,L=I.frames,D=[[],[]];for(let O=0;O<L;O++){M(I,p(L,O,0,I.open));for(let[B,F]of If.entries())D[B].push(g(F+"ToeBase",new H))}let U=D.map((O,B)=>{let F=R.y+_(If[B]+"ToeBase",s),G=(le,te)=>Math.hypot(le.x-te.x,le.z-te.z),V=le=>O[I.open?re.clamp(le,0,L-1):(le%L+L)%L],W=O.map((le,te)=>le.y-F<.045*N&&G(V(te+1),V(te-1))*15<.85*N),Y=[],J=W.indexOf(!1),j=I.open||J<0?0:J;for(let le=j;le<j+L;){if(!W[le%L]){le++;continue}let te=le,he=V(le).clone();for(;te+1<j+L&&W[(te+1)%L]&&G(V(te+1),he)<.09*N;)te++,he.lerp(V(te),1/(te-le+1));te-le>=2&&Y.push({i:le,to:te,mid:he}),le=te+1}let ie=new Float32Array(2*L);for(let[le,{i:te,to:he,mid:me}]of Y.entries()){for(let Oe=te;Oe<=he;Oe++)ie[2*(Oe%L)]=me.x-V(Oe).x,ie[2*(Oe%L)+1]=me.z-V(Oe).z;if(I.open&&le+1===Y.length){for(let Oe=he+1;Oe<L;Oe++)ie[2*Oe]=ie[2*he],ie[2*Oe+1]=ie[2*he+1];break}let ge=Y[(le+1)%Y.length],ve=ge.i+(le+1===Y.length?L:0),pe=V(he),He=V(ge.i);for(let Oe=he+1;Oe<ve;Oe++){let yt=re.smoothstep(Oe,he,ve);ie[2*(Oe%L)]=(me.x-pe.x)*(1-yt)+(ge.mid.x-He.x)*yt,ie[2*(Oe%L)+1]=(me.z-pe.z)*(1-yt)+(ge.mid.z-He.z)*yt}}if(I.open&&Y.length)for(let le=0;le<Y[0].i;le++)ie[2*le]=ie[2*Y[0].i],ie[2*le+1]=ie[2*Y[0].i+1];return ie});return b.set(I,U),U},v=new H,x=new H,T=new H,P=new H,w=new H,C=new H,A=(I,R,N)=>{g(I+"UpLeg",v),g(I+"Leg",x),g(I+"Foot",T);let L=x.clone().sub(v),D=T.clone().sub(x),U=L.length(),O=D.length();w.copy(T).sub(v);let B=w.length();w.x+=R,w.z+=N;let F=Math.min(w.length(),Math.max(B,(U+O)*.998));w.normalize();let G=m.get(t.get(I+"UpLeg")[0]),V=m.get(t.get(I+"Leg")[0]);if(C.copy(L).addScaledVector(w,-L.dot(w)),C.length()<1e-5)return;C.normalize();let W=(U*U-O*O+F*F)/(2*F),Y=Math.sqrt(Math.max(0,U*U-W*W));P.copy(w).multiplyScalar(W).addScaledVector(C,Y),G.premultiply(a.setFromUnitVectors(L.normalize(),c.copy(P).normalize())),P.negate().addScaledVector(w,F),V.premultiply(a.setFromUnitVectors(D.normalize(),P.normalize()))},E=(I,R)=>{let N=e.clips[I],L=S(N),D=re.euclideanModulo(R/N.seconds,1)*N.frames,U=Math.min(N.frames-1,Math.floor(D)),O=p(N.frames,U,D-U,N.open);M(N,O);let B=N.open?O.map(([F,G])=>[Math.min(F,N.frames-1),G]):O;for(let[F,G]of If.entries())A(G,y(L[F],B,2,0),y(L[F],B,2,1));for(let F of i)F.bone.quaternion.copy(m.get(F.bone.parent)||o).invert().multiply(F.now);h()};return E.touch=(I,R)=>{let N=e.clips[I],L=re.euclideanModulo(R/N.seconds,1)*N.frames,D=Math.min(N.frames-1,Math.floor(L)),U=L-D;return(N.touch||[]).map(({a:O,b:B,v:F})=>{let G=V=>F[4*D+V]*(1-U)+F[4*D+4+V]*U;return{a:O,b:B,way:new H(G(0),G(1),G(2)),weight:G(3)}}).filter(O=>O.weight>.001)},E.fist=(I,R="Guard")=>{let N=e.clips[R],L=u(N),D=new Map,U=new Map;for(let[O,B]of i.entries()){if(B.bone.name===I+"Hand"&&U.set(B.bone,L[O]),B.hand!==I+"Hand")continue;if(!N.fingers[B.bone.name]){U.set(B.bone,U.get(B.bone.parent).clone().multiply(B.rest));continue}let F=N.fingers[B.bone.name].clone().multiply(L[O]);U.set(B.bone,F),D.set(B.bone,U.get(B.bone.parent).clone().invert().multiply(F))}return D},E.refresh=()=>{r.clear(),b.clear()},E}var fr=14,mn=24,rS=.004,oS=[["Hand",.024],["HandThumb2",.013],["HandThumb3",.012],["HandIndex1",.016],["HandIndex2",.011],["HandIndex3",.011],["HandMiddle1",.016],["HandMiddle2",.011],["HandMiddle3",.011],["HandRing1",.015],["HandRing2",.011],["HandRing3",.011],["HandPinky1",.014],["HandPinky2",.01],["HandPinky3",.01]],aS=.02,lS=.022;function va(n){let{model:e,joints:t}=n,i=p=>t.get(p)?.[0],s=new H,r=new H,o=new H,a=new H,l=new H,c=new Ae,h=new Ae,f=new ke,u=[{bone:i("Hips"),own:/^(Hips|Spine)$/},{bone:i("LeftUpLeg"),end:i("LeftLeg"),own:/^LeftUpLeg(Joint|Root|Twist)?$/},{bone:i("RightUpLeg"),end:i("RightLeg"),own:/^RightUpLeg(Joint|Root|Twist)?$/}],d=["Left","Right"].map(p=>({arm:i(p+"Arm"),points:oS.flatMap(([y,M])=>{let b=i(p+y);return b?[[b,M,/3$/.test(y)]]:[]})}));if(u.some(p=>!p.bone)||d.some(p=>!p.arm||p.points.length<4))return null;for(let p of u)Object.assign(p,{axis:new H,e:new H,f:new H,inverse:new ke,reach:new Float32Array(fr*mn)});function m(){let p=e.getObjectByName("mesh_body")??e.children.find(y=>y.isSkinnedMesh);for(let y of u){let M=y.end?y.end.position.length():.36;y.end?y.axis.copy(y.end.position).normalize():y.axis.set(0,1,0).transformDirection(f.multiplyMatrices(p.skeleton.boneInverses[p.skeleton.bones.indexOf(y.bone)],p.bindMatrix)),y.low=y.end?-.06:-.15,y.high=y.low+M+(y.end?.06:0),y.e.set(Math.abs(y.axis.x)<.7?1:0,0,Math.abs(y.axis.x)<.7?0:1).addScaledVector(y.axis,-y.axis.getComponent(Math.abs(y.axis.x)<.7?0:2)).normalize(),y.f.crossVectors(y.axis,y.e),y.reach.fill(0)}for(let y of e.children){if(!y.isSkinnedMesh||!y.visible||/^mesh_(hair|head|eyes|brows|lashes|teeth|tongue|sneakers)/.test(y.name))continue;let{position:M,skinIndex:b,skinWeight:S}=y.geometry.attributes,{bones:v,boneInverses:x}=y.skeleton;if(!b||!S)continue;let T=v.map(C=>u.findIndex(A=>A.own.test(C.name))),P=u.map(C=>f.clone().multiplyMatrices(x[v.indexOf(C.bone)],y.bindMatrix)),w=[0,0,0];for(let C=0;C<M.count;C++){w.fill(0);for(let U=0;U<4;U++){let O=T[b.getComponent(C,U)];O>=0&&(w[O]+=S.getComponent(C,U))}let A=w.indexOf(Math.max(...w));if(w[A]<.45)continue;let E=u[A];s.fromBufferAttribute(M,C).applyMatrix4(P[A]);let I=(s.dot(E.axis)-E.low)/(E.high-E.low)*fr-.5,R=s.dot(E.e),N=s.dot(E.f),L=Math.hypot(R,N),D=(Math.atan2(N,R)/Math.PI+1)*mn/2;for(let U of[Math.floor(I),Math.ceil(I)])if(U>=0&&U<fr)for(let O of[Math.floor(D),Math.ceil(D)]){let B=U*mn+O%mn;E.reach[B]=Math.max(E.reach[B],L)}}}for(let{reach:y}of u)for(let M=0;M<2;M++){let b=y.slice(),S=(v,x)=>b[re.clamp(v,0,fr-1)*mn+(x+mn)%mn];for(let v=0;v<fr;v++)for(let x=0;x<mn;x++){let T=(S(v-1,x)+S(v+1,x)+S(v,x-1)+S(v,x+1))/4;y[v*mn+x]=(S(v,x)+T)/2}}}function _(p,y,M,b,S){s.copy(y).applyMatrix4(p.inverse);let v=s.dot(p.axis),x=Math.min(v-p.low,p.high-v);if(x<=0)return 0;let T=s.dot(p.e),P=s.dot(p.f),w=Math.hypot(T,P),C=re.clamp((v-p.low)/(p.high-p.low)*fr-.5,0,fr-1.001),A=(Math.atan2(P,T)/Math.PI+1)*mn/2,E=Math.floor(C),I=C-E,R=Math.floor(A)%mn,N=A-Math.floor(A),L=(R+1)%mn,D=(1-I)*((1-N)*p.reach[E*mn+R]+N*p.reach[E*mn+L])+I*((1-N)*p.reach[(E+1)*mn+R]+N*p.reach[(E+1)*mn+L]);if(!D)return 0;let U=D+M+rS-w+b;return U<=0?0:(b&&(U=U<2*b?U*U/(4*b):U-b),U*=re.smoothstep(x,0,.03),S.copy(p.e).multiplyScalar(T).addScaledVector(p.f,P).normalize().transformDirection(p.bone.matrixWorld),U)}let g=!0;return{refresh(){g=!0},apply(){g&&(m(),g=!1),e.updateWorldMatrix(!0,!0);let p=e.getWorldScale(r).x;for(let y of u)y.inverse.copy(y.bone.matrixWorld).invert();for(let{arm:y,points:M}of d)for(let b=0;b<4;b++){let S=0;o.set(0,0,0);for(let[v,x,T]of M){a.setFromMatrixPosition(v.matrixWorld),T&&a.add(l.copy(a).sub(r.setFromMatrixPosition(v.parent.matrixWorld)).setLength(aS*p));for(let P of u){let w=_(P,a,x,b?0:lS,l);w&&(S=Math.max(S,w),o.addScaledVector(l,w*w))}}if(S<5e-4||!o.lengthSq())break;o.setLength(Math.min(S,.09)*p),r.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(M[0][0].matrixWorld).sub(r),l.copy(a).add(o).normalize(),a.normalize(),y.parent.getWorldQuaternion(h),c.setFromUnitVectors(a,l),y.quaternion.premultiply(h.clone().invert().multiply(c).multiply(h)),y.updateWorldMatrix(!1,!0)}}}}var{sin:xt,cos:Mt,hypot:Lf,sqrt:Uf,min:gn,max:an,PI:pr}=Math,lo=2*pr,nn=pr/180,On=(n,e,t)=>n+(e-n)*t,Ke=n=>(n=gn(1,an(0,n)),n*n*(3-2*n)),Nf=(n,e,t=.32)=>an(n,e)+an(t-Math.abs(n-e),0)**2/(4*t),cS={leg:73.6,n:62,step:56.71,width:7.8,double:.102,toeout:3.2,sweep:2.74,landing:15,push:48,flex:61,lift:1.75,load:16,bend:5,yaw:4.9,roll:2.52,tilt:3.9,sway:2.3,lean:4.2,curve:2.6,twist:4.15,side:.86,lag:.035,gaze:1,arm:14.15,armBias:.46,elbow:19,spread:7.8},hS={leg:86,n:59,step:73,width:12,double:.102,toeout:5,sweep:1.2,landing:15,push:48,flex:61,lift:1.75,load:16,bend:5,yaw:4,roll:3,tilt:3,sway:2.8,lean:7,curve:2,twist:8,side:1.1,lag:-.02,gaze:1,arm:20,armBias:3,elbow:21,spread:9};function ls(n,e){e=gn(1,an(0,e));let t=0;for(;t<n.length-2&&n[t+1][0]<e;)t++;let i=n[t],s=n[t+1],r=s[0]-i[0],o=(e-i[0])/r,a=l=>{if(!l||l===n.length-1)return 0;let c=(n[l][1]-n[l-1][1])/(n[l][0]-n[l-1][0]),h=(n[l+1][1]-n[l][1])/(n[l+1][0]-n[l][0]);return c*h>0?2*c*h/(c+h):0};return On(i[1],s[1],o*o*(3-2*o))+r*o*(1-o)*((1-o)*a(t)-o*a(t+1))}var uS=new Mn,tn=(n=0,e=0,t=0)=>new Ae().setFromEuler(uS.set(n*nn,e*nn,t*nn,"ZYX")),co=(n,e,t)=>new H(n,e,t);function fS(n,e){let t=n?hS:cS,i=e.leg/t.leg,s={...t,...e};for(let r of["step","width","sweep","lift","sway"])s[r]=t[r]*i;return s.n=t.n*Uf(i),s.height=e.leg*2.1,s}function dS(n){let e=gn(1,an(-1,(n.step/n.leg-.74)*4)),t=.354-.011*e,i=n.leg*(.857+.02*e);return{...n,rolls:void 0,n:43+(n.n-64)*.14+(n.height-168)*.058,double:t-.5,step:i/(2*t),toeout:.72*n.toeout,width:an(n.height*.04,n.width*.75),arm:31+.31*(n.arm-16),elbow:79+.18*(n.elbow-20),lean:10+(n.lean-4)*.46,tilt:5+.49*n.tilt,spread:8+.21*n.spread,curve:n.curve*.7,gaze:n.gaze*.48+1,landing:an(1,n.landing*.68-3.6),flex:102+.38*(n.flex-60),sway:.62*n.sway,roll:n.roll*.82,twist:n.twist*.65+3.6,yaw:n.yaw*.7+2.8,push:50}}var xg=n=>1.2*n.step/n.n/Uf(n.height/175),pS=n=>({seconds:n.n/60,metres:n.step/50}),Sa=(n,e,t)=>e<0?e:On(n.double<0?35*Ke((e-14)/67):27*Ke((e-20)/50),e,Ke(t/.43));function wa({y:n,z:e,toe:t},i,s,r){let o=(h,f,u)=>[f*Mt(u*nn)+h*xt(u*nn),h*Mt(u*nn)-f*xt(u*nn)],a=o(n,e,s);if(!t)return a;let l=o(n-i.jointY,e-i.ball,r),c=o(i.jointY,i.ball,s);return[On(a[0],l[0]+c[0],t),On(a[1],l[1]+c[1],t)]}function mS(n){let t=[],i=r=>n.sole.reduce((o,a)=>wa(a,n,r,Sa(n,r,0))[1]<wa(o,n,r,Sa(n,r,0))[1]?a:o);for(let r=-60,o=0;r<=110;r++){t.push(o);let a=i(r+.5);o-=wa(a,n,r+1,Sa(n,r+1,0))[0]-wa(a,n,r,Sa(n,r,0))[0]}let s=t[60];return r=>{r=gn(109.99,an(0,r- -60));let o=gn(t.length-2,Math.floor(r));return On(t[o],t[o+1],r-o)-s}}function yg(n,e,t){let i=Sa(n,e,t);return[(n.rolls??=mS(n))(e),an(...n.sole.map(s=>-wa(s,n,e,i)[1])),i]}var Df=(n,e,t)=>[((e-(t>0?0:.5))%1+1)%1,.5,.5+n.double],_g=n=>[1-Ke((n.leg-66)/12),Ke((58-n.flex)/10)],Ta=n=>Ke((n.step/n.leg-.77)/.27)*Ke((xg(n)-1.08)/.45);function Mg(n,e,t,i,s,r,o,a,l){let[c,h,f]=yg(n,o,r),u=e*n.toeout;return{s:e,u:t,length:i,end:s,free:r,pitch:o,yaw:u,toe:f,ankle:co(a+c*xt(u*nn),h,l+c*Mt(u*nn))}}function mg(n,e,t){let[i,s,r]=Df(n,e,t),o=an(0,(i-r)/(1-r)),a=n.push,l=Ke((n.step/n.leg-.67)/.21),c=Ke((1.04-xg(n))/.32),h=.092-.02*c,f=(.5+.113*c)*s,u=n.landing+4.25*l,[d,m]=_g(n),_=0;if(i<h)_=-u*(1-i/h)**1.83;else if(i>=f){let p=s-f,y=1-f,M=b=>(p+n.double+b*(1-r))/y;_=ls([[0,0],[.3*p/y,.014*a],[.63*p/y,.033*a],[.83*p/y,.098*a],[p/y,(.278-.08*c+.06*l)*a],[(p+.57*n.double)/y,(.78-.15*c+.017*l)*a],[M(0),1.22*a],[M(.112),a*1.315],[M(.265),a*1.04],[M(.41),.56*a],[M(.55),.21*a],[M(.71),-.53*n.landing],[M(.92),-1.17*u],[1,-u]],(i-f)/y)}_+=(1.5*d+6*m)*Ke((i-.47)/.12)*Ke((1-i)/.24),o&&(_+=(4*d+6*m)*Ke(o/.092)*Ke((.64-o)/.4)-6.75*d*Ke(o/.13)*Ke((.48-o)/.22)),d&&i>f&&(_=On(_,Ke((i-.38)/.264)*Ke((.885-i)/.246)*(a+10),.32*d*Ke((1-i)/.17)));let g=(.435+.016*l+gn(.034,an(-.012,.126*(n.step/n.leg-.63)+.00115*(n.lean-4))))*n.step-2*n.step*i;return g+=2*n.step*ls([[0,0],[.12,.043],[.28,.228],[.49,.535],[.69,.805],[.85,.951],[1,1]],o),g+=.015*n.step*Ta(n)*Ke(o/.25)*Ke((.8-o)/.42)+n.step*(.05*d+.044*m)*Ke(o/.24)*Ke((.62-o)/.32),Mg(n,t,i,s,r,o,_,t*(n.width*.5+n.sweep*xt(pr*o)**2),g)}function gg(n,e,t){let[i,s,r]=Df(n,e,t),o=an(0,(i-r)/(1-r)),a=n.landing+8.55-5.2*Ke((n.flex-80)/27),l=Ke((n.step*1.2/n.n-4.6)/.92),c=1-r,h=ls([[0,-a],[.165*r,0],[(.5-.135*l)*r,0],[(.63-.135*l)*r,4+4*l],[(.81-.045*l)*r,26+3*l],[.915*r,44],[r,n.push+7],[r+.139*c,n.push+24],[r+.3*c,n.push+13],[r+.5*c,30],[r+.72*c,4],[r+.92*c,-a-3],[1,-a]],i),f=2*n.step*((.327+.042*Ke((1.2*n.step/n.n-3.25)/.53)+.01*l)*r-i+ls([[0,0],[.12,.014+.039*l],[.28,.115-.01*l],[.48,.457],[.7,.793],[.88,.955],[1,1]],o));return f+=n.step*(.063+.0013*(n.flex-85))*Ke(o/.284)*Ke((.62-o)/.3),Mg(n,t,i,s,r,o,h,t*(n.width*.5+n.sweep*xt(pr*o)**2),f)}function dr(n,e,t){let i=e.ankle.x-e.hip.x,s=e.ankle.z-e.hip.z;return e.ankle.y+Uf(an(1,n.l1**2+n.l2**2+2*n.l1*n.l2*Mt(t*nn)-i*i-s*s))}function gS(n,e){let t=e*lo,i=n.double<0,s=i?-n.yaw*(.96*Mt(t+.52)+.31*Mt(3*t+.91)):-n.yaw*.99*Mt(t+.17)-2.9*Ta(n)*Mt(t+.21),r=i?(1.85*Mt(t+.06)+.67*xt(3*t-.32))*n.roll/2.46:(2.46*xt(t+.43)+.55*xt(3*t-.64)+.04*xt(5*t-.61))*n.roll/3,o=n.tilt+(i?3.7*Mt(2*t+1.48)+1.26*Mt(4*t-.39):1.29*Mt(2*t+.15)+.35*Mt(4*t+.04));return{base:co(n.sway*(i?.76:.68)*(xt(t-.2)+.019*xt(3*t-.4)),0,-.43*Mt(2*t-.56)),turn:tn(o,s,r),yaw:s,roll:r,tilt:o}}function jc(n,e,t){let i=gS(n,e),s=[1,-1].map(r=>{let o=t(n,e,r);return o.hip=co(r*n.hip/2,0,0).applyQuaternion(i.turn).add(i.base),o});return{...i,legs:s}}function xS(n,e){let t=jc(n,e,mg),{legs:i}=t,s=gn(10,n.bend+1),r=u=>dr(n,jc(n,u>0?0:.5,mg).legs[u>0?0:1],s),o=u=>dr(n,u,ls([[0,s],[.23,n.load],[.32,.96*n.load],[.56,n.bend+2],[.705,n.bend],[.85,n.bend+2],[1,n.bend+8]],gn(1,u.u/u.length))),a=i[0].u<=i[1].u?i[0]:i[1],l=o(a);if(a.u>.815*a.length){let u=a.length-a.u;l=On(l,r(-a.s)+7*u,Ke(1-u/(.185*a.length)))}a.u<.042&&(l=On(gn(l,r(a.s)-7*a.u),l,Ke(a.u/.042)));for(let u of i)if(u.u>u.length*.82&&u.free<.17){let d=dr(n,u,4+9*Ke((u.u/u.length-.87)/.21)+13*Ke((u.u-u.length)/n.double));l=On(l,-Nf(-l,-d,.4),Ke((u.u/u.length-.82)/.13)*(1-Ke(u.free/.17)))}l=gn(l,...i.filter(u=>!u.free).map(u=>dr(n,u,4)));let[c,h]=_g(n),f=an(h,c);for(let u of i){let d=u.free;if(d){let m=n.flex+c*6.65+h*6.55-3.2*Ta(n),_=d+(.021+.027*Ta(n))*an(c,Ta(n))*Ke(d/.18)*Ke((1-d)/.55),g=ls([[0,31],[.095,m*(.81+.088*f)],[.26-.044*f,m],[.4,m*(.9-.063*f)],[.62,m*.55],[.86,10],[.96,5],[1,s]],_),p=(1.55+(n.lift-1.55)*Ke((d-.24)/.22)*Ke((.77-d)/.23))*ls([[0,0],[.2,1.28],[.48,1],[.63,1.03],[.82,.56],[1,0]],d);u.ankle.y+=Nf(p,l-dr(n,u,g),.45*Ke(d*10)*Ke((1-d)*10)+1e-5)}u.hip.y+=l}return t.base.y=l,t}function yS(n,e){let t=jc(n,e,gg),i=n.n/60,s=i*(.5+n.double),r=-n.double*i,o=e%.5*i,a=980.665,l=dr(n,jc(n,0,gg).legs[0],18.2);l+=.67*a*(o<=s?-r*o/2-o*o/2+i/4*(o-s/pr*xt(pr*o/s)):.5*(o-s)*(i*.5-o));for(let c of t.legs){let h=c.free;if(h){let f=ls([[0,15],[.12,30],[.33,.64*n.flex],[.5,.88*n.flex],[.66,.78*n.flex],[.83,40],[.927,14],[1,19]],h),u=n.leg*.05*Ke(h/.1)*Ke((1-h)/.13);c.ankle.y+=Nf(u,l-dr(n,c,f),.78),c.hip.y+=l;let d=bg(n,c)[1],m=co(0,-1,0).applyQuaternion(d),_=Math.atan2(-m.z,-m.y)/nn;c.pitch=On(c.pitch,_+ls([[0,6],[.33,9],[.7,1],[1,0]],h),Ke(h/.19)*Ke((1-h)/.26));let[,g,p]=yg(n,c.pitch,h);c.toe=p,c.ankle.y=an(g+u,c.ankle.y)}else c.hip.y+=l}return t.base.y=l,t}function bg(n,e){let t=e.yaw*.62-e.s*1.7*xt(e.u*lo-.46),i=e.ankle.clone().sub(e.hip).applyQuaternion(tn(0,-t)),s=Lf(i.x,i.y),r=gn(Lf(s,i.z),n.l1+n.l2-1e-4),o=tn(0,t).multiply(tn(0,0,Math.atan2(i.x,-i.y)/nn)),a=(c,h)=>Math.acos(gn(1,(c*c+r*r-h*h)/(2*c*r)))/nn,l=-Math.atan2(i.z,s)/nn;return[o.clone().multiply(tn(l-a(n.l1,n.l2))),o.multiply(tn(l+a(n.l2,n.l1)))]}function _S(n,e,{yaw:t,roll:i,tilt:s},r){let o=e*lo,a=n.double<0,l=n.twist*Mt(o-lo*n.lag),c=n.lean+(a?-3.25*Mt(2*o+.88):.65*Mt(2*o-.92)),h=-n.side*xt(o-.22),f={};for(let[u,d]of r){let m=xt(pr*d);f[u]=tn(On(s,c,d)-n.curve*m,On(t,l,d)+.85*m*xt(o-.3),On(i,h,d)+.6*m*xt(o-.5))}f.Neck=tn(.6*c+.55*n.gaze+.84*n.curve,.6*l,.4*h),f.Head=tn(n.gaze+.68*xt(2*o-.56),.21*l,.3*h);for(let[u,d]of[[1,"Left"],[-1,"Right"]]){let m=lo*Df(n,e,u)[0],_=n.arm+u*n.armBias,g=gn(1.25,_/22),p=a?19+_*Mt(m+.14)+2.4*xt(2*m-.25):4+.08*n.elbow+_*Mt(m-.22)+.066*_*xt(2*m-.65),y=a?n.elbow-14*Mt(m-.16)-4*xt(2*m):n.elbow-gn(.43*n.elbow,.59*_)*Mt(m-.55)-1.1*xt(2*m-.6),M=.85+.07*_*xt(m+.48);f[d+"Shoulder"]=tn(c+2*xt(m),l+.265*n.arm*Mt(o-.3),h+u*(M-.13*_*Mt(m-.11))),f[d+"Arm"]=tn(p,l*.63,u*(n.spread-1.4*Mt(2*m))),f[d+"ForeArm"]=tn(p-y,l*.52-u*(a?11:3),u*(n.spread*.5+1.6*Mt(m))).multiply(tn(0,u*g*(5+5.2*xt(m-.22)))),f[d+"Hand"]=f[d+"ForeArm"].clone().multiply(tn(3+g*4.1*xt(m-.48),u*(3+2*Mt(m-.57)),u*(2+g*2.5*xt(m-.34))))}return f}var Pf={Spine:.72,Spine1:1,Spine2:.9,Neck:.14,Head:.03};function MS(n,e,t,i){let s=e*lo,r=n.double<0?-.134*n.sway*xt(s-.21)+.032*n.sway*Mt(s-.27):(-.173*n.sway-.019*n.side)*xt(s-.17)+.064*n.sway*Mt(s-.27),o=i.map(({name:l,offset:c,from:h})=>[c.clone().applyQuaternion(t[h]),Pf[h]||0]),a=0;for(let l=0;l<3;l++){let c=0,h=0;for(let[f,u]of o){let d=Mt(a*u),m=xt(a*u);c+=f.x*d-f.y*m,h+=u*(f.x*m+f.y*d)}if(h<1e-4)return;a=gn(7*nn,an(-7*nn,a+(c-r)/h))}for(let l in Pf)t[l]?.premultiply(tn(0,0,a*Pf[l]/nn))}function bS(n,e,t,i){e=(e%1+1)%1;let s=(n.double<0?yS:xS)(n,e),r={Hips:s.turn,..._S(n,e,s,t)};MS(n,e,r,i);for(let o of s.legs){let a=o.s>0?"Left":"Right",[l,c]=bg(n,o);r[a+"UpLeg"]=l,r[a+"Leg"]=c,r[a+"Foot"]=tn(o.pitch,o.yaw),r[a+"ToeBase"]=tn(o.toe,o.yaw)}return{...s,turns:r}}var vS={Arm:"ForeArm",ForeArm:"Hand",UpLeg:"Leg",Leg:"Foot"};function vg(n,e){let{joints:t,model:i}=n,s=t.get("Hips")[0],r=Ls(n),o=new Ae,a=[];s.traverse(d=>{t.get(d.name)?.[0]===d&&a.push(d)});let l;function c(){let d=new Map,m=new Map([[s,n.home.clone()]]);for(let R of a)d.set(R,(d.get(R.parent)||o).clone().multiply(t.get(R.name)[1])),R!==s&&m.set(R,R.position.clone().applyQuaternion(d.get(R.parent)).add(m.get(R.parent)));let _=R=>m.get(t.get(R)[0]),g=(R,N)=>_(R).distanceTo(_(N))*100,p=_("LeftFoot"),y=_("LeftToeBase"),M=g("LeftUpLeg","LeftLeg"),b=g("LeftLeg","LeftFoot"),S=y.clone().sub(p).setY(0).normalize(),v=new Map,x=1/0;for(let R of i.children)if(R.isSkinnedMesh&&R.visible&&!/^mesh_(hair|costume)/.test(R.name)){let{position:N,skinIndex:L,skinWeight:D}=R.geometry.attributes,U=R.skeleton.bones.map(O=>/^LeftToe/.test(O.name));if(!L||!D)continue;for(let O=0;O<N.count;O++)if(N.getX(O)>0&&N.getY(O)<p.y){let B=N.getY(O),F=(N.getX(O)-p.x)*S.x+(N.getZ(O)-p.z)*S.z,G=Math.floor(F*200);if(x=gn(x,B),B>=(v.get(G)?.y??1/0))continue;let V=0;for(let W=0;W<4;W++)U[L.getComponent(O,W)]&&(V+=D.getComponent(O,W));v.set(G,{y:B,z:F,toe:V})}}let T=[...v.values()].map(R=>({y:(R.y-p.y)*100,z:R.z*100,toe:R.toe}));T.length||(x=p.y-.07,T.push({y:-7,z:-5,toe:0},{y:-7,z:(y.z-p.z)*100+7,toe:1}));let P=fS(e,{leg:M+b,l1:M,l2:b,hip:Math.abs(_("LeftUpLeg").x-_("RightUpLeg").x)*100,sole:T,ball:Lf(y.x-p.x,y.z-p.z)*100,jointY:(y.y-p.y)*100}),w=_("LeftUpLeg").clone().add(_("RightUpLeg")).multiplyScalar(.5),C=new Map,A=co(0,-1,0),E=["Hips","Spine","Spine1","Spine2","Neck","Head"].filter(R=>t.has(R));for(let R of a){let N=/^(Left|Right)(Arm|ForeArm|UpLeg|Leg)$/.exec(R.name),L=d.get(R).clone();if(N&&L.premultiply(new Ae().setFromUnitVectors(_(N[1]+vS[N[2]]).clone().sub(_(R.name)).normalize(),A)),/^(Left|Right)Hand$/.test(R.name)&&L.copy(C.get(R.parent)).multiply(t.get(R.name)[1]),/^(Left|Right)Foot$/.exec(R.name)||/ToeBase$/.test(R.name)){let U=R.name.replace(/Foot|ToeBase/,""),O=_(U+"ToeBase").clone().sub(_(U+"Foot"));L.premultiply(tn(0,-Math.atan2(O.x,O.z)/nn))}C.set(R,L)}let I=E.slice(1).map((R,N)=>({name:R,from:E[N],offset:_(R).clone().sub(_(E[N])).multiplyScalar(100)}));return{walk:P,run:dS(P),low:x,middle:w,pull:n.home.clone().sub(w),align:C,spine:I,links:E.slice(1,4).map((R,N)=>[R,[.27,.58,1][N]])}}let h=new Map,f=co(0,0,0),u=(d,m)=>{l??=c();let _=d?l.run:l.walk,{base:g,turns:p}=bS(_,m,l.links,l.spine);s.position.set(g.x/100+l.middle.x,g.y/100+l.low,g.z/100+l.middle.z).add(f.copy(l.pull).applyQuaternion(p.Hips));for(let y of a){let M=p[y.name],b=h.get(y.parent);if(!M){h.set(y,(h.get(y)||new Ae).copy(b||o).multiply(y.quaternion));continue}let S=(h.get(y)||new Ae).copy(M).multiply(l.align.get(y));h.set(y,S),y.quaternion.copy(b||o).invert().multiply(S)}r()};return u.refresh=()=>{l=null},u.cycle=d=>(l??=c(),pS(d?l.run:l.walk)),u}var Sg,SS=()=>Sg??=pn(pg).then(qc).catch(n=>{throw Sg=null,n});async function wg(n,e){let[t,i,s]=await Promise.all([pn(wn(e).body),pn(wn(e).moves),SS()]);n.home=n.joints.get("Hips")[0].position.clone(),n.fit=lg(n,t,e);let r=new Ut,o=[];for(let[L,D]of n.joints.values()){let U=new Lt;U.name=L.name,U.position.copy(L.position),U.quaternion.copy(D),r.add(U),o.push([L,U])}let a=new na(r),l={},c=n.joints.get("Hips")[0],h=n.home.clone(),f=new Map;for(let[L,[D,U]]of n.joints)f.set(L,U);for(let[L,D]of Object.entries(JSON.parse(new TextDecoder().decode(i)))){let U=[];for(let[O,B,F,G]of D){if(!f.has(O)||O.endsWith("Eye"))continue;let V=B==="rotation",W=V?fi:Ai;U.push(new W(O+(V?".quaternion":".position"),F,G))}l[L]=a.clipAction(new Ei(L,-1,U))}let u=Yc(n,s),d=Ls(n),m=va(n),_=vg(n,/^m/.test(e)),g={Walk:!1,Run:!0};n.steps=_;let p=new Map,y=new H,M=new H,b=0,S;n.touch=(L,D)=>u.touch(Xc(L).id,D),n.fist=L=>u.fist(L),n.settle=d;let v,x=L=>{v??=["Left","Right"].flatMap(D=>{let U=u.fist(D);return Array.from(u.fist(D,"Salsa"),([O,B])=>[O,B,U.get(O)])});for(let[D,U,O]of v)D.quaternion.slerpQuaternions(U,O,L?.55:.2)};n.refreshReach=()=>{m?.refresh(),u.refresh(),_.refresh(),v=null};let T=new Ae,P=new Ae,w=new Ae,C=new H,A=new H;function E(L,D,U,O,B){let F=n.joints.get(L)[0],G=n.joints.get(D)[0];F.parent.getWorldQuaternion(T).invert(),A.set(U,O,B).normalize().applyQuaternion(P).applyQuaternion(T),C.copy(G.position).normalize().applyQuaternion(F.quaternion),F.quaternion.premultiply(w.setFromUnitVectors(C,A))}let I=null;function R(){a.stopAllAction();for(let[L,D]of n.joints.values())L.quaternion.copy(D);c.position.copy(n.home),I=null,S=null}n.stopMotion=R,n.playMotion=(L,D,U,O)=>{let B=Xc(L);if(B){a.stopAllAction(),I=null,u(B.id,D),m?.apply();return}let F=["Wave","Sing"].includes(L),G=l[F?L==="Sing"?"Talk":"Idle":L];if(!G)return;if(I!==G&&(G.reset().play(),I&&U?G.crossFadeFrom(I,.19,!1):I&&I.stop(),I=G),U){if(S&&S!==L&&(L in g||S in g)){b=1;for(let[Y,J]of p)J.from.copy(J.now);M.copy(y)}O!=null&&(G.time=O*G.getClip().duration-U),a.update(U)}else{let Y=G.getClip().duration,J=Y>4?D:D/4*Math.max(1,Math.round(4/Y))*Y,j=J%Y;G.time=J&&!j?Y:j,a.update(0)}for(let[Y,J]of o)Y.name.endsWith("Eye")||Y.quaternion.copy(J.quaternion);if(c.position.copy(r.getObjectByName("Hips").position).sub(h).multiplyScalar(n.home.y/h.y).add(n.home),L in g){let Y=g[L];x(Y),_(Y,U?O??D/_.cycle(Y).seconds:D/4*Math.max(1,Math.round(4/_.cycle(Y).seconds))),m?.apply(),N(L,U);return}let V=D*Math.PI*2,W=(Y,J,j,ie)=>n.joints.get(Y)[0].rotateX(J).rotateY(j).rotateZ(ie);L==="Wave"&&n.model.getWorldQuaternion(P),L==="Wave"&&(E("RightArm","RightForeArm",-.82,-.08,.5),E("RightForeArm","RightHand",.32*Math.sin(2*V),1,.25),d()),L==="Sing"&&W("Head",.05*Math.sin(V),.09*Math.cos(V*.5),0),L==="Custom"?d():m?.apply(),N(L,U)};function N(L,D){if(S=D?L:null,!D){b=0;return}b=Math.max(0,b-D/.24);let U=1-re.smoothstep(b,0,1);for(let[O]of n.joints.values()){let B=p.get(O);B||p.set(O,B={now:new Ae,from:new Ae}),b&&O.quaternion.slerpQuaternions(B.from,O.quaternion.clone(),U),B.now.copy(O.quaternion)}b&&c.position.lerpVectors(M,c.position.clone(),U),y.copy(c.position)}n.seatedPose=()=>{let L=Array.from(n.joints.values(),([D])=>[D,D.quaternion.clone()]);for(let[D,U]of n.joints.values())D.quaternion.copy(U);for(let D of l.SitIdle.getClip().tracks){let[U,O]=D.name.split(".");O==="quaternion"&&n.joints.get(U)[0].quaternion.fromArray(D.createInterpolant().evaluate(0)).normalize()}return()=>{for(let[D,U]of L)D.quaternion.copy(U);n.model.updateMatrixWorld(!0)}},n.hasMotion=L=>!!Xc(L)||!!l[L]||["Wave","Sing"].includes(L),n.setCustom=L=>{R();let D=L.tracks.filter(U=>U.name.endsWith(".quaternion")&&f.has(U.name.split(".")[0]));if(D.length<6)throw Error("A compatible rig is required");l.Custom&&a.uncacheAction(l.Custom.getClip()),l.Custom=a.clipAction(new Ei("Custom",-1,D))}}function Tg(n){n.updateMatrixWorld(!0);let e=n.getWorldQuaternion(new Ae);for(let[t,i]of[["Left",1],["Right",-1]])for(let[s,r]of[["Arm","ForeArm"],["ForeArm","Hand"],["Hand","HandMiddle1"]]){let o=n.getObjectByName(t+s),a=n.getObjectByName(t+r).getWorldPosition(new H).sub(o.getWorldPosition(new H)).normalize(),l=o.parent.getWorldQuaternion(new Ae),c=new Ae().setFromUnitVectors(a,new H(i,0,0).applyQuaternion(e));o.quaternion.premultiply(l.clone().invert().multiply(c).multiply(l)),n.updateMatrixWorld(!0)}}function wS(n,e,t,i){let s=e.position,r=new Map,o=[],a=new Map,l=[];for(let d=0;d<s.length;d+=3){let m=[s[d],s[d+1],s[d+2]].map(_=>Math.round(_*1e4)).join();r.has(m)||r.set(m,d),o.push(r.get(m))}for(let d=0;d<e.index.length;d+=3)for(let m=0;m<3;m++){let _=o[e.index[d+m]],g=o[e.index[d+(m+1)%3]],p=_<g?_+","+g:g+","+_;a.set(p,a.has(p)?null:[_,g])}let c=(d,m)=>m>t-.16&&Math.abs(d)<i;for(let d of a.values()){if(!d||d.some(g=>!c(s[g]/.9,s[g+1])))continue;let[m,_]=d;l.push([s[m],s[m+2],s[_],s[_+2]])}function h(d){let m=n.position[3*d],_=n.position[3*d+1],g=n.position[3*d+2];if(!c(m,_))return null;let p=!1,y=1/0;for(let[M,b,S,v]of l){b>g!=v>g&&m<(S-M)*(g-b)/(v-b)+M&&(p=!p);let x=S-M,T=v-b,P=Math.min(1,Math.max(0,((m-M)*x+(g-b)*T)/(x*x+T*T||1)));y=Math.min(y,Math.hypot(m-M-P*x,g-b-P*T))}return p?0:y}if(l.length<8)return n.index;let f=Array.from({length:n.position.length/3},(d,m)=>h(m)),u=[];for(let d=0;d<n.index.length;d+=3){let m=[n.index[d],n.index[d+1],n.index[d+2]],_=m.map(g=>f[g]);(_.includes(null)||Math.max(..._)<=.035)&&u.push(...m)}return u}function Ag(n){let e=n.getObjectByName("mesh_body"),t=n.children.find(o=>/^mesh_tee-/.test(o.name));if(!e?.geometry.index||!t?.geometry.index)return;let i=o=>{let{bones:a,boneInverses:l}=e.skeleton;return l[a.findIndex(c=>c.name===o)].clone().invert().elements},s=({geometry:o})=>({position:o.attributes.position.array,index:o.index.array}),r=wS(s(e),s(t),i("Neck")[13],Math.abs(i("LeftArm")[12]));r.length<e.geometry.index.count&&e.geometry.setIndex(r)}function Ff(n,e){let t=Math.atan2(n.x,n.z),i=Math.atan2(n.y,Math.hypot(n.x,n.z)),s=Math.PI/180,r=1-re.smoothstep(Math.max(Math.abs(t),Math.abs(i)),24*s,35*s);return e.set(-re.clamp(i,-15*s,15*s)*r,re.clamp(t,-25*s,25*s)*r,0,"YXZ")}function Eg(n){return/^mesh_tee-(fitted|cropped|plain)$/.test(n)?"shirt":/^mesh_(body|shorts|leggings|base-shorts|jeans)(-|$)/.test(n)?"body":"other"}var Kn=n=>Math.exp(-n*n);function TS(n,e){let t=new Ne(e);for(let i of"rgb")n[i]=re.clamp(n[i]/t[i],.12,2.4);return n}async function Zc(n){let e=new oo,t=wn(n),s=(typeof n=="string"?await e.loadAsync(n):await e.parseAsync(n,"")).scene,r=new Ut,o=new Ut;t&&Ag(s),r.add(o),o.add(s);let a=(s.getObjectByName("Body")||s.getObjectByName("mesh_body")).skeleton.bones;if(a.length!==112)throw Error("Wrong rig");let l=new ia(s);l.material.depthTest=!1,l.renderOrder=10,l.matrix=new ke,l.matrixAutoUpdate=!0;let c=[],h=[],f=[],u=new Set,d=s.getObjectByName("mesh_eyes"),m=d?d.geometry.boundingBox.getCenter(new H).y:1.565,_=new At({color:12695978,side:ut}),g=new En({color:2245447,wireframe:!0}),p=new Map(a.map(B=>[B.name,[B,B.quaternion.clone()]])),y=new Ae,M=new Mn;function b(B,F,G,V){let[W,Y]=p.get(B);W.quaternion.copy(Y).premultiply(y.setFromEuler(M.set(F,G,V)))}s.traverse(B=>{if(!B.isMesh)return;B.frustumCulled=!1;let F=Eg(B.name);for(let W of Object.values(B.material))W?.isTexture&&u.add(W);t&&Fn(B.material),t&&B.name==="mesh_cornea"&&B.material.color.set(0),t&&B.name.startsWith("mesh_hair-")&&(ao(B.material),t.hairTint&&B.material.color.set(t.hairTint)),t?.jersey&&F==="shirt"?RS(B,t.jersey,t.family==="male"):B.name==="mesh_shorts-denim"&&t?.jersey?(B.material.map=null,B.material.color.set(14476011)):F==="shirt"&&typeof n=="string"&&(B.material.map=null,B.material.color.set(t.color)),f.push([B,B.material]);let G=B.geometry.attributes.position;if(B.name.startsWith("mesh_")){B.morphTargetDictionary&&h.push(B),F!=="other"&&c.push([G,G.array.slice()]);return}if(["Body","Shorts","Jersey","Collar","Trainers"].includes(B.name)){c.push([G,G.array.slice()]);return}if(!["Face","Brows","Lashes","Mouth","Teeth"].includes(B.name))return;let V=Array.from({length:4},()=>new Float32Array(G.array.length));for(let W=0;W<G.count;W++){let Y=G.getX(W),J=G.getY(W),j=G.getZ(W),ie=Math.abs(Y),le=W*3;if(j<.086)continue;let te=Kn((ie-.03)/.019);if(B.name==="Lashes"||B.name==="Face"){let me=J-1.565,ge=B.name==="Lashes"?1:te**.5*Kn(me/.012);V[0][le+1]=-me*ge,V[0][le+2]=.003*ge}(B.name==="Brows"||B.name==="Face")&&(V[1][le+1]=.004*(B.name==="Brows"?1:te*Kn((J-1.583)/.011)));let he=Kn((J-1.499)/.016)*Kn((ie-.019)/.016);B.name==="Face"&&(V[2][le+1]=.0048*he,V[2][le]=Math.sign(Y)*.003*he),["Brows","Lashes"].includes(B.name)||(V[3][le+1]=-.008*re.smoothstep(1.502-J,0,.01)*Kn((J-1.482)/.031)*Kn(Y/.043))}B.geometry.morphAttributes.position=V.map(W=>new Re(W,3)),B.geometry.morphTargetsRelative=!0,B.updateMorphTargets(),h.push(B)});let S=[];for(let B of h)if(B.name.startsWith("mesh_")){let F=B.morphTargetDictionary;for(let[G,V,W]of[["eyeBlinkLeft",1,1],["eyeBlinkRight",1,1],["browInnerUp",3,.6],["browOuterUpLeft",3,1],["browOuterUpRight",3,1],["mouthSmileLeft",0,1],["mouthSmileRight",0,1],["mouthPucker",7,1],["mouthFunnel",8,.32],["mouthUpperUp",9,.22],["mouthStretchLeft",9,.16],["mouthStretchRight",9,.16],["eyeSquintLeft",10,.15],["eyeSquintRight",10,.15],["jawOpen",2,.72],["mouthOpenLips",2,.38]])F[G]!=null&&S.push([B.morphTargetInfluences,F[G],V,W])}let v=h.filter(B=>!B.name.startsWith("mesh_")),x="0,0,0,0,0",T="Studio",P=[],w=new Set(["skin","iris"]),C;for(let[B,F]of f){let G=B.name.startsWith("mesh_hair-")?"hair":Eg(B.name)==="shirt"?"shirt":/^mesh_(shorts|leggings|base-shorts|jeans)(-|$)/.test(B.name)?"bottom":null,V=/^mesh_(head|body)$/.test(B.name)?"skin":B.name==="mesh_eyes"?"iris":B.name.startsWith("mesh_brows-")?"brow":null;V&&P.push([V,F.color,F.color.clone()]),G&&P.push([G,F.color,F.color.clone()])}let A=f.slice(),E=[],I=p.get("Head")[0],R=I.getWorldQuaternion(new Ae).invert(),N=new H,L=new H,D=new Ae,U=new Ae,O={root:r,model:s,joints:p,skinBase:t?.skin==null?null:[16,8,0].map(B=>t.skin>>B&255),tint:B=>P.find(([,F])=>F===B.color)?.[2].clone(),recolor(B){for(let[,F,G]of P)F===B.color&&G.copy(F)},replaceSurface(B,F){A[A.findIndex(([G])=>G===B)]=[F,F.material]},addSurface(B){A.push([B,B.material]),E.push([B,B.material])},removeSurface(B){for(let F of[A,E]){let G=F.findIndex(([V])=>V===B);G>=0&&F.splice(G,1)}},refreshSeat(){O.seatFit=Ef(s),O.refreshReach?.()},contact(B){I.getWorldQuaternion(U).multiply(R).invert();for(let F of["LeftEye","RightEye"]){let[G,V]=p.get(F);B.isPerspectiveCamera?B.getWorldPosition(L).sub(G.getWorldPosition(N)):B.getWorldDirection(L).negate(),D.setFromEuler(Ff(L.applyQuaternion(U),M));let W=G.parent.getWorldQuaternion(y).premultiply(U).normalize();G.quaternion.copy(W).invert().multiply(D).multiply(W).multiply(V)}},applyStyle(B={}){O.portrait=zc(B.portrait,B.face),C??=ug(s,t,()=>O.skinBase),O.finished&&C(B);for(let[F,G,V]of P)if(G.copy(V),B[F]){if(w.has(F))continue;G.set(B[F])}else if(B.portrait?.[F]){let W=new Ne(B.portrait[F]);F==="iris"&&W.multiplyScalar(1/Math.max(.04,W.r,W.g,W.b)),F==="skin"&&t?.skin!=null&&TS(W,t.skin),G.lerp(W,F==="iris"?.16:F==="skin"?.35:.55)}},dispose(){l.dispose();let B=new Set,F=new Set,G=new Set([_,g]);for(let[V,W]of[...f,...E]){B.add(V.geometry),G.add(W),V.skeleton&&F.add(V.skeleton);for(let Y of Object.values(W))Y?.isTexture&&u.add(Y)}for(let V of[B,G,u,F])for(let W of V)W.dispose();for(let V of u)Ps(V.image)},pose(B,F,G){let[V,W,Y,J,j,ie,le]=B;O.fit&&O.fit(G.profile||{}),O.playing&&!O.hasMotion(G.move)&&(O.stopMotion(),O.playing=!1);let te=G.zoom;if(o.scale.setScalar(te?7:2.4),s.position.y=te?-((O.eye??m)-.035):-.86,o.position.y=.25,G.rig&&!l.parent&&s.add(l),!G.rig&&l.parent&&l.removeFromParent(),T!==G.mode){T=G.mode;for(let[ve,pe]of A)ve.material=G.mode==="Clay"?_:G.mode==="Wire"?g:pe}let he=G.shape.join();if(!O.fit&&he!==x){x=he;let[ve,pe,He,Oe,yt]=G.shape;for(let[_t,bt]of c){for(let It=0;It<_t.count;It++){let Gt=It*3,K=bt[Gt],Nt=bt[Gt+1],pt=bt[Gt+2],wt=1-re.smoothstep(Math.abs(K),.17,.31),_e=(pe*Kn((Nt-1.24)/.089)+He*Kn((Nt-1.035)/.085)+Oe*Kn((Nt-.88)/.085))*wt,Bt=yt*Kn((Nt-.51)/.25)*wt;_t.setXYZ(It,K*(1+_e+ve*Kn((Nt-1.35)/.09)*re.smoothstep(Math.abs(K),.06,.15))+Bt*(K-Math.sign(K)*.094),Nt,pt+(pt-.023)*(_e+Bt))}_t.needsUpdate=!0}}for(let[ve,pe,He,Oe]of S)ve[pe]=Oe*(He===7?G.pucker??0:He===8?G.round??0:He===9?G.spread??0:He===10?G.squint??0:B[He]);for(let ve of v){let pe=ve.morphTargetInfluences;pe[0]=W,pe[1]=J,pe[2]=V,pe[3]=Y}let me=Math.sin(2*Math.PI*F),ge=G.move==="Walk"?me*.28:0;b("Head",0,(j-.5)*.72,(ie-.5)*.42),b("Spine1",0,G.move==="Sway"?.12*me:0,0);for(let[ve,pe]of[["Left",1],["Right",-1]])b(ve+"Eye",0,G.gaze,0),b(ve+"UpLeg",pe*ge,0,0),b(ve+"Leg",Math.max(0,-pe*ge)*.92,0,0),b(ve+"Arm",-pe*ge,0,pe*(G.move==="Reach"?le*.85:0)),b(ve+"ForeArm",0,0,pe*(G.move==="Reach"?le*.57:0)),O.level&&b(ve+"Hand",0,0,0);if(O.level=G.move==="TPose",O.level&&Tg(s),O.hasMotion?.(G.move)&&(O.playing=!0,O.playMotion(G.move,F,G.dt,G.phase),p.get("Head")[0].rotateY((j-.5)*.72).rotateZ((ie-.5)*.42),G.move==="Sing"&&G.pucker==null))for(let[pe,He,Oe,yt]of S)Oe===2&&(pe[He]=yt*(.18+.22*Math.sin(15*F)**2));O.seatFit?.(G.move==="SitIdle")}};return typeof n=="string"&&await wg(O,n),O}var AS=1-27/512;function ES(n){let e=n.geometry.attributes.position,{skinIndex:t,skinWeight:i}=n.geometry.attributes,{bones:s,boneInverses:r}=n.skeleton,o=[],a=new H;for(let l of["Left","Right"]){let c=m=>new H().setFromMatrixPosition(r[s.findIndex(_=>_.name===l+m)].clone().invert()),h=c("Arm"),f=c("ForeArm").sub(h).normalize(),u=[];for(let m=0;m<e.count;m++){let _=0;for(let g=0;g<4;g++)s[t.getComponent(m,g)].name.startsWith(l+"Arm")&&(_+=i.getComponent(m,g));_>.5&&u.push([m,a.fromBufferAttribute(e,m).sub(h).dot(f)])}let d=u.reduce((m,[,_])=>Math.max(m,_),0);for(let[m,_]of u)_>d-.1&&Math.abs(e.getX(m))>.177&&(o[m]=re.clamp(AS+(_-d+.042)*4,.8,.995))}return o}function RS(n,e,t){let i=e%2===0,s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle=t?"#d2e4ec":"#fffafa",r.fillRect(0,0,512,512),r.fillStyle=i?"#153f4a":"#182649",r.textAlign="center",t||r.fillRect(0,0,512,27);for(let h of[0,256])r.save(),r.translate(h+128,0),r.font="italic bold 48px Georgia",r.fillText(h?"STUDIO":"Stadium",0,181,127),r.fillRect(-59,194,118,4),r.fillStyle=i?"#157566":"#c84a31",r.font="bold "+(h?100:38)+"px system-ui",r.fillText(String(e).padStart(2,"0"),h?0:37,h?299:242),r.restore();let o=n.geometry.attributes.position,a=n.geometry.attributes.uv,l=n.geometry.boundingBox,c=t?null:ES(n);for(let h=0;h<o.count;h++){let f=o.getZ(h)>.01,u=o.getX(h),d=(o.getY(h)-l.min.y)/(l.max.y-l.min.y);if(!t&&d<.18&&(o.setY(h,o.getY(h)-.032*(1-d/.18)),o.setX(h,u*1.032),o.setZ(h,o.getZ(h)*1.045)),t){let m=re.clamp(u,-.23,.23);a.setXY(h,f?.25+m:.75-m,Math.abs(u)>.155?.94:d);continue}a.setXY(h,(f?.25:.75)+re.clamp(f?u:-u,-.235,.235),c[h]??d)}n.material.map=new Yn(s),n.material.map.colorSpace=mt,n.material.color.set(16777215)}var Of=/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/,Rg=(n,e)=>wf[wn(n)?.id]?.includes(e?.bodyMode)?e.bodyMode:"human";async function Jc(n,e,t,i,s){let r=wn(n),{outfit:o,shirt:a,bottom:l,bodyMode:c,...h}=e,[f,u]=await Promise.allSettled([pn(r[i]),t(n,h)]);if(f.status==="rejected"||u.status==="rejected")throw u.status==="fulfilled"&&u.value.dispose(),f.reason||u.reason;let d=u.value;try{s(d,f.value,r);for(let m of d.model.children)Of.test(m.name)&&(m.visible=!1);return d}catch(m){throw d.dispose(),m}}function Kc(n,e,{reach:t,end:i=0,sunk:s=0}){let{model:r}=n,o=r.getObjectByName("mesh_body"),a=o.geometry.attributes,{position:l}=a,c=o.geometry.index.array,h=[],f=A=>e(l.getX(A),l.getY(A),l.getZ(A));for(let A=0;A<c.length;A+=3){let E=[c[A],c[A+1],c[A+2]];E.every(I=>Math.abs(l.getX(I))<t)&&E.some(I=>f(I)>-i)&&h.push(...E)}if(!h.length)throw Error("Missing throat");let u=[...new Set(h)],d=new Map(u.map((A,E)=>[A,E])),m=new st;for(let[A,E]of Object.entries(a)){let I=new Re(new E.array.constructor(u.length*E.itemSize),E.itemSize,E.normalized);u.forEach((R,N)=>I.copyAt(N,E,R)),m.setAttribute(A,I)}m.setIndex(h.map(A=>d.get(A)));let _=u.map(A=>i?s*re.smoothstep(-f(A),i*.35,i):0),g=[],p=A=>[l.getX(A),l.getY(A),l.getZ(A)].map(E=>Math.round(E*1e5)).join(),y=new Map;if(i){for(let I=0;I<h.length;I+=3)for(let R of h.slice(I,I+3))if(!(f(R)>-i))for(let N of h.slice(I,I+3)){let L=y.get(p(R)),D=U=>(f(U)-f(R))/Math.hypot(l.getX(U)-l.getX(R),l.getY(U)-l.getY(R),l.getZ(U)-l.getZ(R));f(N)>-i&&(L===void 0||D(N)>D(L))&&y.set(p(R),N)}u.forEach((I,R)=>{let N=y.get(p(I));N!==void 0&&g.push([R,I,N,(-i-f(I))/(f(N)-f(I))])});let{skinIndex:A,skinWeight:E}=m.attributes;for(let[I,R,N,L]of g){let D=new Map;for(let[B,F]of[[R,1-L],[N,L]])for(let G=0;G<4;G++){let V=a.skinIndex.getComponent(B,G);D.set(V,(D.get(V)||0)+a.skinWeight.getComponent(B,G)*F)}let U=[...D].sort((B,F)=>F[1]-B[1]).slice(0,4),O=U.reduce((B,[,F])=>B+F,0);for(let B=3,F=1;B>=0;B--){let[G,V]=U[B]||[0,0];A.setComponent(I,B,G),B?(E.setComponent(I,B,V/O),F-=E.getComponent(I,B)):E.setComponent(I,0,F)}}}let M=new zt(m,o.material),{position:b,normal:S}=m.attributes;M.name="mesh_neck",M.frustumCulled=!1,r.add(M),M.bind(o.skeleton,o.bindMatrix),n.addSurface(M),n.strip=()=>{for(let A of[...r.children])A.isSkinnedMesh&&!A.visible&&A.removeFromParent()};let v=r.getObjectByName("mesh_head").geometry.attributes,x=[];u.forEach((A,E)=>{for(let I=0;I<v.position.count;I++)if(Math.abs(v.position.getY(I)-l.getY(A))<1e-5&&Math.hypot(v.position.getX(I)-l.getX(A),v.position.getZ(I)-l.getZ(A))<1e-5){x.push([E,I]);break}});let T=new Map,P=new H,w=new H;u.forEach((A,E)=>{_[E]&&T.set(p(A),[...T.get(p(A))||[],E])});let C=[...T.values()];return M.follow=()=>{u.forEach((A,E)=>{S.copyAt(E,a.normal,A),b.copyAt(E,l,A)});for(let[A,E,I,R]of g)for(let[N,L]of[[b,l],[S,a.normal]])N.setXYZ(A,re.lerp(L.getX(E),L.getX(I),R),re.lerp(L.getY(E),L.getY(I),R),re.lerp(L.getZ(E),L.getZ(I),R));for(let A of C){P.set(0,0,0);for(let E of A)P.add(w.fromBufferAttribute(S,E));P.normalize();for(let E of A)b.setXYZ(E,b.getX(E)-_[E]*P.x,b.getY(E)-_[E]*P.y,b.getZ(E)-_[E]*P.z)}for(let[A,E]of x)S.copyAt(A,v.normal,E);b.needsUpdate=S.needsUpdate=!0,m.computeBoundingBox(),m.computeBoundingSphere()},M}var CS="hs-android/1";var Pg=[{color:12831444,roughness:.34,metalness:.02},{color:2501684,roughness:.68,metalness:.08},{color:3528424,roughness:.4,metalness:0,emissive:1029323,emissiveIntensity:.55}],Lg=1/16e3,IS="ceramic,joint,accent",eh=["Left","Right"],Ng=["Thumb","Index","Middle","Ring","Pinky"],PS=["Hips","Spine","Spine1","Spine2",...eh.flatMap(n=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase",...Ng.flatMap(e=>[1,2,3].map(t=>"Hand"+e+t))].map(e=>n+e))],LS=/^(chest|waist|pelvis|neck|(Left|Right)(UpperArm|ForeArm|Thigh|Shin|Hand|Foot|(Thumb|Index|Middle|Ring|Pinky)[1-3]))$/,Ug="Spine2,Neck,Head",Cg=n=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(n),i=+t.at(-1);if(/^Hand.+[1-3]$/.test(t))return e+(i>1?t.slice(0,-1)+(i-1):"Hand");let s={Spine:"Hips",Spine1:"Spine",Spine2:"Spine1",Shoulder:"Spine2",UpLeg:"Hips",Arm:"Shoulder",ForeArm:"Arm",Hand:"ForeArm",Leg:"UpLeg",Foot:"Leg",ToeBase:"Foot"}[t];return/^(Hips|Spine)/.test(s)?s:e+s},NS=n=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(n);return{Hips:"pelvis",Spine:"waist",Spine1:"waist",Spine2:"chest",Shoulder:"chest"}[t]??e+({Arm:"UpperArm",UpLeg:"Thigh",Leg:"Shin",ToeBase:"Foot",HandThumb1:"Hand"}[t]??t.replace(/^Hand(?=.)/,""))},ho=(n,e,t)=>Number.isSafeInteger(n)&&n>=e&&n<=t,mr=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,$c=(n,e)=>Array.isArray(n)&&n.length>0&&n.length<=e&&n.every(t=>typeof t=="string")&&new Set(n).size===n.length;function US(n,{id:e,suffix:t},i){let s=n.subarray(0,131072).indexOf(10);if(s<2)throw Error("Broken android body");let r=JSON.parse(new TextDecoder().decode(n.subarray(0,s)));if(r?.format!==CS||r.id!==e||r.lod!==t||r.bones!==112||i.length!==112)throw Error("Wrong android body");DS(r,i);let o=r.counts.reduce((u,[d,m])=>u+d*15+m*2,0),a=n.slice(s+1);if(a.length<o)throw Error("Incomplete android body");if(a.length>o)throw Error("Broken android body");let l=r.joints.map(u=>i.indexOf(u)),c=0,h=(u,d)=>new u(a.buffer.slice(c,c+=d*u.BYTES_PER_ELEMENT)),f=r.counts.map(([u,d])=>({position:Float32Array.from(h(Int16Array,u*3),m=>m*Lg),index:h(Uint16Array,d),joint:h(Uint8Array,u*4),weight:h(Uint8Array,u*4),blend:h(Uint8Array,u)}));FS(r,f),OS(r,f);for(let u of f)u.joint=u.joint.map(d=>l[d]);return{...r,layers:f}}function DS(n,e){let t=(o,a)=>{throw Error("Wrong android "+o+(a?": "+a:""))};n.unit!==Lg&&t("scale"),(!$c(n.joints,112)||n.joints.some(o=>!e.includes(o)))&&t("rig"),(!$c(n.groups,64)||!n.groups.every(o=>LS.test(o)))&&t("groups"),(!Array.isArray(n.materials)||n.materials.join()!==IS)&&t("materials"),(!Array.isArray(n.counts)||n.counts.length!==Pg.length||!n.counts.every(o=>Array.isArray(o)&&o.length===2&&ho(o[0],3,65535)&&ho(o[1],3,6e5)&&o[1]%3===0))&&t("counts");let{front:i,back:s,reach:r}=n.neck||{};(!mr(i,1.35,1.6)||!mr(s,i,i+.05)||!mr(r,.06,.1))&&t("neck"),(!Array.isArray(n.parts)||!$c(n.parts.map(o=>o?.name),400))&&t("parts");for(let o of n.parts){let{name:a,side:l,kind:c,joints:h,groups:f,ranges:u,rings:d,pivot:m}=o;(!["plate","ball","sleeve"].includes(c)||!["","Left","Right"].includes(l)||!$c(h,3)||!Array.isArray(f)||f.length!==2||!f.every(_=>ho(_,0,n.groups.length-1))||!Array.isArray(u)||!u.length||m!==void 0&&!e.includes(m))&&t("part",a);for(let _ of u){let[g,p]=n.counts[_?.[0]]||[];(!Array.isArray(_)||_.length!==5||!_.every(y=>ho(y,0,6e5))||!g||_[1]+_[2]>g||_[3]+_[4]>p||_[4]%3)&&t("range",a)}(c==="sleeve"!=!!d||d&&(!Array.isArray(d)||d.length!==2||!ho(d[0],2,64)||!ho(d[1],3,128)||u.length!==1))&&t("rings",a)}}function FS(n,e){if(e.some(({joint:r})=>r.some(o=>o>=n.joints.length)))throw Error("Wrong joint");let t=e.map(({blend:r,index:o})=>({points:new Uint8Array(r.length),corners:new Uint8Array(o.length)})),i=new Set;for(let r of n.parts){let o=f=>{throw Error(f+": "+r.name)},a=r.kind!=="sleeve",l=r.joints.map(f=>n.joints.indexOf(f)),c=r.name==="NeckBoot";(l.includes(-1)||(c?a||r.joints.join()!==Ug:r.joints.length!==(a?1:2)||r.joints.includes("Neck")||r.joints.includes("Head")))&&o("Wrong binding"),r.joints.some(f=>/^(Left|Right)/.test(f)&&!f.startsWith(r.side||"-"))&&o("Wrong side");let h=c||r.name==="Collar";r.groups.some((f,u)=>n.groups[f]!==(h?"neck":NS(r.joints[a?0:u])))&&o("Wrong group"),(r.kind==="ball"!=(r.pivot!==void 0)||a&&r.pivot&&Cg(r.pivot)!==r.joints[0]||!a&&!c&&Cg(r.joints[1])!==r.joints[0])&&o("Wrong neighbour"),r.kind==="plate"&&i.add(r.joints[0]);for(let[f,u,d,m,_]of r.ranges){let{joint:g,weight:p,index:y}=e[f];for(let T=u;T<u+d;T++){t[f].points[T]++&&o("Shared vertex");let P=0;for(let w=T*4;w<T*4+4;w++)P+=p[w],p[w]&&!l.includes(g[w])&&o("Wrong joint");(P!==255||a&&p[T*4]!==255)&&o("Wrong weights")}for(let T=m;T<m+_;T++)(t[f].corners[T]++||y[T]<u||y[T]>=u+d)&&o("Shared triangle");if(a)continue;let[M,b]=r.rings,S=(u+(M-1)*b)*4;(d!==M*b||g[u*4]!==l[0])&&o("Loose sleeve");for(let T=0;T<b*4;T+=4)(p[u*4+T]!==255||g[u*4+T]!==l[0])&&o("Loose sleeve");if(!c){for(let T=0;T<b*4;T+=4)(p[S+T]!==255||g[S+T]!==l[1])&&o("Loose sleeve");continue}let v,x=1;for(let T=0;T<M;T++){v=[0,0,0];for(let P=(u+T*b)*4;P<(u+(T+1)*b)*4;P+=4){let w=[0,0,0];for(let C=P;C<P+4;C++)p[C]&&(w[l.indexOf(g[C])]+=p[C]/255);(w[2]>.85||T===M-1&&w[0]>.85)&&o("Loose throat"),w.forEach((C,A)=>v[A]+=C/b)}(v[0]>x+.05||v[2]>.5)&&o("Loose throat"),x=v[0]}(v[1]<.2||v[0]<.05||v[2]<.02)&&o("Loose throat")}}if(t.some(r=>r.points.includes(0)||r.corners.includes(0)))throw Error("Unnamed geometry");let s=PS.find(r=>!i.has(r));if(s||!n.parts.some(r=>r.name==="NeckBoot"))throw Error("Missing part: "+(s||"NeckBoot"))}function OS(n,e){let t=r=>{let o=[1/0,1/0,1/0],a=o.map(l=>-l);for(let[l,c,h]of r)for(let f=c*3;f<(c+h)*3;f++){let u=e[l].position[f];o[f%3]=Math.min(o[f%3],u),a[f%3]=Math.max(a[f%3],u)}return[o,a.map((l,c)=>l-o[c])]},[i,s]=t(e.map(({blend:r},o)=>[o,0,r.length]));if(!mr(i[1],-.02,.02)||!mr(s[1],1.2,2)||!mr(s[0],.6,2)||!mr(s[2],.12,.6))throw Error("Wrong android size");for(let r of n.parts){let[,o]=t(r.ranges),[a,l,c]=o.sort((h,f)=>h-f);if(!(c<.8&&l>.002&&a>5e-4))throw Error("Flat part: "+r.name)}}function BS(n,e,t){let i=n.parts.find(d=>d.name==="NeckBoot"),[s,r]=i.ranges[0],[o,a]=i.rings,{position:l,joint:c,weight:h}=n.layers[s],f=Ug.split(","),u=[];for(let d=r+(o-1)*a;d<r+o*a;d++){let m=1/0,_;for(let[S,v,x]of t)for(let T=0;T<S.count;T++){let P=(S.getX(T)-l[d*3])**2+(S.getY(T)-l[d*3+1])**2+(S.getZ(T)-l[d*3+2])**2;P<m&&(m=P,_=[v,x,T])}let g=[0,0,0],p=[0,0,0],[y,M,b]=_;for(let S=0;S<4;S++)h[d*4+S]&&(g[f.indexOf(e[c[d*4+S]])]+=h[d*4+S]/255),p[Math.max(0,f.indexOf(e[y.getComponent(b,S)]))]+=M.getComponent(b,S);u.push(g.reduce((S,v,x)=>S+Math.abs(v-p[x]),0)/2)}return{mean:u.reduce((d,m)=>d+m,0)/a,worst:Math.max(...u)}}var gr=(n=0,e=0,t=0)=>new H(n,e,t),zf={UpperArm:["Arm","ForeArm"],ForeArm:["ForeArm","Hand"],Thigh:["UpLeg","Leg"],Shin:["Leg","Foot"]},Dg=["Spine","Spine1","Spine2"],kS=.045;for(let n of Ng)for(let e of[1,2,3])zf[n+e]=["Hand"+n+e,"Hand"+n+(e+1)];var zS=n=>/\d$/.test(n);function VS(n,e){let t=n.model.children.filter(h=>h.isSkinnedMesh&&Of.test(h.name)),i=t[0].skeleton.bones.map(h=>h.name),s={},r=new Map,o={Left:[],Right:[]},a=[];for(let h of eh)for(let[f,[u]]of Object.entries(zf))s[h+f]=[h+u,[]];let l=new Map(Object.values(s)),c=h=>h.replace(/(Joint|Root|Twist|Tip)$/,"");for(let h of[...t,n.model.getObjectByName("mesh_head")]){let{position:f,skinIndex:u,skinWeight:d}=h.geometry.attributes;for(let m=0;m<f.count;m++){let _={};for(let v=0;v<4;v++){let x=c(i[u.getComponent(m,v)]);_[x]=(_[x]||0)+d.getComponent(m,v)}let g=[f,m],p=f.getY(m),y=Math.abs(f.getX(m));if(p>e.Neck.y-.09&&y<.1&&a.push(g),h.name==="mesh_head")continue;let[M,b]=Object.entries(_).sort((v,x)=>x[1]-v[1])[0];if(b>.6&&l.get(M)?.push(g),h.name.startsWith("mesh_sneakers")&&o[f.getX(m)>0?"Left":"Right"].push(g),["Hips",...Dg].reduce((v,x)=>v+(_[x]||0),0)>.5&&y<e.LeftArm.x*1.05&&p<e.LeftArm.y+.02){let v=Math.round(p/kS);r.has(v)||r.set(v,[]),r.get(v).push(g)}}}return{segments:s,shoes:o,neck:a,bands:[...r].filter(([,h])=>h.length>11).sort(([h],[f])=>h-f).map(([,h])=>h)}}var Bf=n=>{let e=new ke,t={};return n.bones.forEach((i,s)=>{t[i.name]=gr().setFromMatrixPosition(e.copy(n.boneInverses[s]).invert())}),t},Qc=([n,e],t=gr())=>t.fromBufferAttribute(n,e),kf=(n,e)=>{let t=n.sort((s,r)=>r-s),i=Math.max(2,Math.ceil(t.length*e));return t.slice(0,i).reduce((s,r)=>s+r,0)/i};function Ig(n,e){let t=gr(),i={at:e,ends:{},girth:{},shoes:{},trunk:[]};for(let s of eh){for(let[d,[m,_]]of Object.entries(zf)){let g=s+d,p=n.segments[g][1],y=e[s+m],M=e[s+_]||y.clone().multiplyScalar(2).sub(e[s+m.slice(0,-1)+2]),b=M.clone().sub(y).normalize(),S=M.distanceTo(y),v=[0,0],x=[0,0],T=0;for(let w of p){let C=Qc(w,t).sub(y).dot(b),A=t.addScaledVector(b,-C).length(),E=C>S/2?1:0;T=Math.max(T,C),v[E]+=A,x[E]++}let P=(v[0]+v[1])/p.length;i.girth[g]=[P,...v.map((w,C)=>zS(d)||x[C]<8?P:w/x[C])],i.ends[g]=[y,e[s+_]||y.clone().addScaledVector(b,T)]}let r=e[s+"Foot"],o=e[s+"ToeBase"],a=o.clone().sub(r).setY(0).normalize(),l=gr(a.z,0,-a.x),c=[],h=[];for(let d of n.shoes[s])Qc(d,t),c.push(t.dot(a)),h.push(t.dot(l));i.shoes[s]={along:a,across:l,u:[Math.min(...c),Math.max(...c)],w:[Math.min(...h),Math.max(...h)],y:r.y};let f=[e[s+"HandIndex1"].clone().sub(e[s+"Hand"]),e[s+"HandPinky1"].clone().sub(e[s+"Hand"])],u=["Index1","Middle1","Ring1","Pinky1"].reduce((d,m)=>d+i.girth[s+m][0]/4,0);i[s+"Palm"]=new ke().makeBasis(...f,f[0].clone().cross(f[1]).normalize().multiplyScalar(u)).setPosition(e[s+"Hand"])}for(let s of n.bands){let r=[],o=[],a=[],l=0;for(let c of s)Qc(c,t),l+=t.y/s.length,r.push(Math.abs(t.x)),o.push(t.z),a.push(-t.z);i.trunk.push([l,kf(r,.12),kf(o,.12),-kf(a,.12)])}return i.neck=n.neck.map(s=>Qc(s)),i}var uo=(n,e,t)=>{let i=1;for(;i<e.length-1&&n>e[i];)i++;let s=(n-e[i-1])/(e[i]-e[i-1]);return t[i-1]+(t[i]-t[i-1])*s};function HS(n,e){let t={},i=p=>[n.at[p],e.at[p]];for(let[p,[y,M]]of Object.entries(n.ends)){let[b,S]=e.ends[p],v=M.clone().sub(y),x=S.clone().sub(b),T=v.length(),P=x.length()/T,[w,C,A]=e.girth[p].map((I,R)=>I/n.girth[p][R]),E=new Ae().setFromUnitVectors(v.normalize(),x.normalize());t[p]=I=>{let R=I.sub(y).dot(v),N=re.lerp(C,A,re.clamp(R/T,0,1));return I.addScaledVector(v,R*(P/N-1)).multiplyScalar(N).applyQuaternion(E).add(b)},t[p].scale=w}for(let p of eh){let y=e[p+"Palm"].clone().multiply(n[p+"Palm"].clone().invert());t[p+"Hand"]=v=>v.applyMatrix4(y),t[p+"Hand"].scale=e.girth[p+"Middle1"][0]/n.girth[p+"Middle1"][0];let M=n.shoes[p],b=e.shoes[p],S=(v,[x,T],[P,w])=>P+(v-x)*(w-P)/(T-x);t[p+"Foot"]=v=>{let x=S(v.dot(M.along),M.u,b.u),T=S(v.dot(M.across),M.w,b.w),P=v.y*b.y/M.y;return v.copy(b.along).multiplyScalar(x).addScaledVector(b.across,T).setY(P)}}let s=["LeftUpLeg",...Dg,"LeftArm","Neck"].map(i),[r,o]=[0,1].map(p=>s.map(y=>y[p].y)),a=n.trunk.map(p=>p[0]),l=(p,y)=>p.map(M=>M[y]),c=n.trunk.map((p,y)=>e.trunk[y][1]/p[1]),h=[2,3].map(p=>n.trunk.map((y,M)=>e.trunk[M][p]-y[p])),f=l(n.trunk,2),u=l(n.trunk,3),d=p=>re.clamp(p,a[0],a.at(-1)),m=n.at.LeftArm,_=e.at.LeftArm,g=p=>{let y=d(p.y),M=Math.abs(p.x),b=uo(y,a,f),S=uo(y,a,u),v=re.smoothstep(M,m.x*.55,m.x*.95)*re.smoothstep(p.y,m.y-.13,m.y-.03),x=re.lerp,T=(p.z-S)/(b-S);return p.set(x(p.x*uo(y,a,c),p.x+Math.sign(p.x)*(_.x-m.x),v),x(uo(p.y,r,o),p.y+_.y-m.y,v),x(p.z+x(uo(y,a,h[1]),uo(y,a,h[0]),T),p.z+_.z-m.z,v))};return t.chest=t.waist=t.pelvis=g,t.neck=(p,y)=>{for(let[M,b]of y)p.addScaledVector(e.neck[M],b).addScaledVector(n.neck[M],-b);return p},t}function GS(n,e,t=4){let i=[];n.forEach((r,o)=>{let a=r.distanceToSquared(e);(i.length<t||a<i.at(-1)[1])&&(i.push([o,a]),i.sort((l,c)=>l[1]-c[1]),i.length=Math.min(i.length,t))});let s=i.reduce((r,[,o])=>r+1/(o+1e-6),0);return i.map(([r,o])=>[r,1/(o+1e-6)/s])}var Fg=(n,e,t)=>Jc(n,e,t,"android",(i,s,r)=>WS(i,US(s,r,i.model.getObjectByName("mesh_body").skeleton.bones.map(o=>o.name))));function WS(n,e){let{model:t}=n,i=t.getObjectByName("mesh_body"),{skeleton:s}=i;n.fit({});let r=BS(e,s.bones.map(S=>S.name),["mesh_head","mesh_body"].map(S=>{let{position:v,skinIndex:x,skinWeight:T}=t.getObjectByName(S).geometry.attributes;return[v,x,T]}));if(r.mean>.2||r.worst>.4)throw Error("Loose throat");let o=VS(n,Bf(s)),a=Ig(o,Bf(s)),l=e.layers.map((S,v)=>{let x=new st;x.setAttribute("position",new Re(S.position.slice(),3)),x.setAttribute("normal",new Re(new Float32Array(S.position.length),3)),x.setAttribute("skinIndex",new Re(S.joint,4)),x.setAttribute("skinWeight",new Re(S.weight,4,!0)),x.setIndex(new Re(S.index,1));let T=new zt(x,new At({name:"android-"+e.materials[v],side:ut,...Pg[v]}));return T.name="mesh_android-"+e.materials[v],T.frustumCulled=!1,T.position.copy(i.position),T.quaternion.copy(i.quaternion),T.scale.copy(i.scale),t.add(T),T.bind(s,i.bindMatrix),n.addSurface(T),T}),{front:c,back:h,reach:f}=e.neck,u=a.at.Neck.z+.01,d=Kc(n,(S,v,x)=>v-re.lerp(h,c,re.clamp((x-u)/.1+.5,0,1)),{reach:f}),m=new Map,_=n.fit,g=gr(),p=gr(),y=gr(),M;function b(){let S=Ig(o,Bf(s)),v=HS(a,S);for(let x of e.parts){let[T,P]=x.groups.map(w=>v[e.groups[w]]);for(let[w,C,A]of x.ranges){let{position:E,blend:I}=e.layers[w],R=l[w].geometry.attributes.position;for(let N=C;N<C+A;N++){if(g.fromArray(E,N*3),x.pivot)g.sub(a.at[x.pivot]).multiplyScalar(T.scale??1).add(S.at[x.pivot]);else{let L=w*1e6+N;(T===v.neck||P===v.neck)&&!m.has(L)&&m.set(L,GS(a.neck,g));let D=I[N]/255;p.copy(g),D<1&&T(g,m.get(L)),D&&g.lerp(P(p,m.get(L)),D)}R.setXYZ(N,g.x,g.y,g.z)}}}for(let{geometry:x}of l)x.attributes.position.needsUpdate=!0,x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere()}n.fit=S=>{let v=JSON.stringify([S,n.portrait]);v!==M&&(M=v,_(S),b(),d.follow())},n.android={shell:e,meshes:l,neck:d}}var XS="hs-clay/1",Og=1/16e3,Hf=2e4,qS={name:"white-clay",color:13290701,roughness:.86,metalness:0,side:ut},Vf=(n,e,t)=>Number.isSafeInteger(n)&&n>=e&&n<=t,Bg=(n,e)=>Array.isArray(n)&&n.length>0&&n.length<=e&&n.every(t=>typeof t=="string")&&new Set(n).size===n.length,kg=n=>/^(Left|Right)(?!Shoulder|UpLeg)/.exec(n)?.[1];function YS(n,{id:e,suffix:t},i,s){let r=n.subarray(0,16384).indexOf(10),o=y=>{throw Error("Wrong clay "+y)};if(r<2)throw Error("Broken clay body");let a=JSON.parse(new TextDecoder().decode(n.subarray(0,r)));(a?.format!==XS||a.id!==e||a.lod!==t||a.bones!==112||i.length!==112)&&o("body"),(a.unit!==Og||a.step!==Hf)&&o("scale"),(!Bg(a.joints,112)||a.joints.some(y=>!i.includes(y)))&&o("rig"),(!Bg(a.controls,64)||a.controls.join()!==s.join())&&o("sliders");let{points:l,corners:c,rim:h,neck:f}=a;(!Vf(l,500,2e4)||!Vf(c,3e3,12e4)||c%3||!Vf(h,20,200))&&o("counts"),Math.abs(f?.at)<.1&&Array.isArray(f.line)&&f.line.length===5&&f.line[0]>1.2&&f.line[0]<1.7&&f.line.slice(1).every(y=>Math.abs(y)<.1)||o("neck");let u=l*3,d=u*2+c*2+l*8+u*2*2*s.length,m=n.slice(r+1);if(m.length<d)throw Error("Incomplete clay body");if(m.length>d)throw Error("Broken clay body");let _=0,g=(y,M)=>new y(m.buffer.slice(_,_+=M*y.BYTES_PER_ELEMENT)),p={...a,position:Float32Array.from(g(Int16Array,u),y=>y*Og),index:g(Uint16Array,c),joint:g(Uint8Array,l*4),weight:g(Uint8Array,l*4),deltas:g(Int16Array,u*2*s.length)};return jS(p),ZS(p),JS(p),p.joint=p.joint.map(y=>i.indexOf(a.joints[y])),p}function jS({position:n,index:e,points:t,rim:i}){let s=y=>{throw Error("Wrong clay surface: "+y)},r=new Map,o=Array.from({length:t},(y,M)=>M),a=y=>{for(;o[y]!==y;)y=o[y]=o[o[y]];return y},l=0;for(let y=0;y<e.length;y+=3){let M=[e[y],e[y+1],e[y+2]];(M.some(x=>x>=t)||new Set(M).size<3)&&s("triangle"),M.some(x=>x<i)!==y>=e.length-i*6&&s("collar");for(let x=0;x<3;x++){let T=M[x]*65536+M[(x+1)%3];r.has(T)&&s("direction"),r.set(T,!0),o[a(M[x])]=a(M[(x+1)%3])}let[b,S,v]=M.map(x=>x*3);l+=n[b]*(n[S+1]*n[v+2]-n[S+2]*n[v+1])+n[b+1]*(n[S+2]*n[v]-n[S]*n[v+2])+n[b+2]*(n[S]*n[v+1]-n[S+1]*n[v])}let c=new Map;for(let y of r.keys()){let M=Math.floor(y/65536),b=y%65536;r.has(b*65536+M)||((M>=i||b>=i||c.has(M))&&s("opening"),c.set(M,b))}let h=0,f=0;do f=c.get(f),h++;while(f&&h<=i);(h!==i||c.size!==i)&&s("neck");let u=a(0);for(let y=0;y<t;y++)a(y)!==u&&s("pieces");let d=[1/0,1/0,1/0],m=d.map(y=>-y);n.forEach((y,M)=>{d[M%3]=Math.min(d[M%3],y),m[M%3]=Math.max(m[M%3],y)});let[_,g,p]=m.map((y,M)=>y-d[M]);Math.abs(d[1])<.001&&g>1.2&&g<2&&_>.6&&_<2&&p>.12&&p<.6&&l>.15&&l<1.2||s("size")}function ZS({joint:n,weight:e,joints:t,points:i}){let s=a=>{throw Error("Wrong clay weights: "+a)},r=new Set;n.some(a=>a>=t.length)&&s("joint");for(let a=0;a<i;a++){let l=0,c=new Set,h=new Set;for(let f=a*4;f<a*4+4;f++){if(!e[f])continue;l+=e[f];let u=t[n[f]];if(e[f]>127&&r.add(u),e[f]<13)continue;kg(u)&&c.add(kg(u));let d=/Hand(Thumb|Index|Middle|Ring|Pinky)[23]/.exec(u);d&&h.add(d[1])}l!==255&&s("sum"),c.size>1&&s("sides"),h.size>1&&s("fingers")}let o=["Left","Right"].flatMap(a=>["Thumb","Index","Middle","Ring","Pinky"].flatMap(l=>[1,2,3].map(c=>a+"Hand"+l+c))).find(a=>!r.has(a));o&&s(o)}function JS({deltas:n,controls:e,points:t}){let i=t*6,s=.08*Hf;e.forEach((r,o)=>{let a=0;for(let l=o*i;l<(o+1)*i;l++)a=Math.max(a,Math.abs(n[l]));if(!a||a>s)throw Error("Wrong clay slider: "+r)})}var KS=({at:n,line:e},t,i)=>e.reduce((s,r,o)=>s+r*Math.cos(o*Math.atan2(t,i-n)),0);function $S({position:n,rim:e},t){let{position:i}=t.attributes,s=t.index.array,r=new H,o=new ui,a=new H,l=[new H,new H,new H],c=new H;for(let h=0;h<e;h++)c.add(r.fromArray(n,h*3).divideScalar(e));for(let h=0;h<e;h++){r.fromArray(n,h*3),o.origin.set(c.x,r.y,c.z),o.direction.set(r.x-c.x+1e-5,0,r.z-c.z);let f=o.direction.length();o.direction.normalize();let u=0;for(let d=0;d<s.length;d+=3)l.forEach((m,_)=>m.fromBufferAttribute(i,s[d+_])),o.intersectTriangle(l[0],l[1],l[2],!1,a)&&(u=Math.max(u,a.distanceTo(o.origin)));if(!(u>f-.002&&u<f+.018))throw Error("Loose collar")}}var zg=(n,e,t)=>Jc(n,e,t,"clay",(i,s,r)=>{let{model:o}=i,a=o.getObjectByName("mesh_body"),{skeleton:l}=a,c=YS(s,r,l.bones.map(v=>v.name),i.sliders),{position:h,deltas:f,rim:u}=c,d=h.length,m=new st,_=new Re(h.slice(),3);m.setAttribute("position",_),m.setAttribute("normal",new Re(new Float32Array(d),3)),m.setAttribute("skinIndex",new Re(c.joint,4)),m.setAttribute("skinWeight",new Re(c.weight,4,!0)),m.setIndex(new Re(c.index,1));let g=new zt(m,new At(qS));g.name="mesh_clay",g.frustumCulled=!1,g.position.copy(a.position),g.quaternion.copy(a.quaternion),g.scale.copy(a.scale),o.add(g),g.bind(l,a.bindMatrix),i.addSurface(g),i.fit({});let p=Kc(i,(v,x,T)=>x-KS(c.neck,v,T),{reach:.13,end:.012,sunk:.0045});p.follow(),$S(c,p.geometry);let{normal:y}=m.attributes,M=new st;M.setAttribute("position",_),M.setAttribute("normal",y),M.setIndex(new Re(c.index.subarray(0,-u*6),1)),g.shade=()=>{M.computeVertexNormals();for(let v=0;v<u;v++)y.setXYZ(v,0,1,0)};let b=i.fit,S;i.fit=v=>{let x=JSON.stringify([v,i.portrait]);if(x===S)return;S=x,b(v);let T=[],P=1+(v.height||0)*75e-5,w=_.array;c.controls.forEach((C,A)=>{let E=v[C];E&&T.push([(A*2+ +(E>0))*d,Math.abs(E)/100/Hf])});for(let C=0;C<d;C++){let A=h[C];for(let[E,I]of T)A+=f[E+C]*I;w[C]=A*P}_.needsUpdate=!0,p.follow(),g.shade(),m.computeBoundingBox(),m.computeBoundingSphere()},i.clay={shell:c,mesh:g,neck:p}});var Gf=.24,Vg=.007,Hg=.022;function Wg(n,e,t){let{model:i}=n,s=e.geometry,{position:r,normal:o}=s.attributes,a=i.getObjectByName("LeftUpLeg"),l=i.getObjectByName("RightUpLeg");if(!a||!l||!n.seatedPose)return null;let c=n.joints.get("LeftUpLeg")[1],h=n.joints.get("RightUpLeg")[1],f,u,d=0;return m=>{if(!m&&!d)return;let _=Math.min(c.angleTo(a.quaternion),h.angleTo(l.quaternion)),g=m?re.smoothstep(_,.82,1.36):0;if(g!==d){if(!u){f=[r.array.slice(),o.array.slice()];let p=n.seatedPose();try{r.array.set(QS(i,e,t))}finally{p()}Qt(s),u=[r.array.slice(),o.array.slice()]}d=g;for(let[p,y]of[r,o].entries()){let M=f[p],b=u[p];if(g===0||g===1)y.array.set(g?b:M);else for(let S=0;S<M.length;S++)y.array[S]=M[S]+g*(b[S]-M[S]);y.needsUpdate=!0}}}}var Gg=new ke;function Wf(n,e,t){let{skinIndex:i,skinWeight:s}=n.geometry.attributes,{bones:r,boneInverses:o}=n.skeleton,a=t.elements.fill(0);for(let l=0;l<4;l++){let c=s.getComponent(e,l),h=i.getComponent(e,l);if(c){Gg.multiplyMatrices(r[h].matrixWorld,o[h]);for(let f=0;f<16;f++)a[f]+=c*Gg.elements[f]}}return t.multiply(n.bindMatrix).premultiply(n.bindMatrixInverse)}function QS(n,e,t){n.updateMatrixWorld(!0);let{position:i,normal:s}=e.geometry.attributes,r=i.array,o=r.slice(),a=e.geometry.index.array,l=1/0;for(let P=1;P<r.length;P+=3)l=Math.min(l,r[P]);let c=new ke,h=new H,f=new H,u=[],d=1/0;for(let[P,w]of t){let{position:C,normal:A}=P.geometry.attributes;for(let E of new Set(P.geometry.index.array)){let I=C.getY(E);I>l+(w?Gf:0)||I<l-.22||Math.abs(C.getX(E))>.3||(Wf(P,E,c),h.fromBufferAttribute(C,E).applyMatrix4(c),f.fromBufferAttribute(A,E).transformDirection(c),u.push(h.x,h.y,h.z,f.x,f.y,f.z),w&&(d=Math.min(d,h.y)))}}let m=new Map,_=[],g=[];for(let P=0;P<i.count;P++){let w=[0,1,2].map(C=>Math.round(r[3*P+C]*2e4)).join();m.has(w)||(m.set(w,m.size),g.push(P)),_[P]=m.get(w)}let p=g.map(()=>new Set);for(let P=0;P<a.length;P++){let w=_[a[P]],C=_[a[P%3===2?P-2:P+1]];w!==C&&(p[w].add(C),p[C].add(w))}let y=g.map(P=>1-re.smoothstep(r[3*P+1]-l,Gf*.65,Gf)),M=g.flatMap((P,w)=>y[w]?[w]:[]),b=new Float32Array(3*g.length),S=new Float32Array(3*g.length),v=[];for(let P of M)Wf(e,g[P],c),h.fromArray(r,3*g[P]).applyMatrix4(c).toArray(b,3*P);function x(P){let w=b[3*P]+S[3*P],C=b[3*P+1]+S[3*P+1],A=b[3*P+2]+S[3*P+2],E=1/0,I=0,R=0;f.set(0,0,0);for(let N of v[P])E=Math.min(E,(w-u[N])**2+(C-u[N+1])**2+(A-u[N+2])**2);for(let N of v[P]){let L=w-u[N],D=C-u[N+1],U=A-u[N+2],O=Math.exp((E-L*L-D*D-U*U)/(Hg*Hg));O<.002||(I+=O,R+=O*(L*u[N+3]+D*u[N+4]+U*u[N+5]),f.x+=O*u[N+3],f.y+=O*u[N+4],f.z+=O*u[N+5])}return f.normalize(),E>.01?1:R/I}function T(P){let w=x(P);if(w<Vg)for(let A=0;A<3;A++)S[3*P+A]+=Math.min(Vg-w,.02)*f.getComponent(A);let C=d+.002-b[3*P+1]-S[3*P+1];C>0&&(S[3*P+1]+=C)}for(let P=0;P<24;P++){if(P%6===0)for(let w of M){let C=b[3*w]+S[3*w],A=b[3*w+1]+S[3*w+1],E=b[3*w+2]+S[3*w+2],I=[],R=.0121;for(let L=0;L<u.length;L+=6)R=Math.min(R,(C-u[L])**2+(A-u[L+1])**2+(E-u[L+2])**2);let N=(Math.sqrt(R)+.03)**2;for(let L=0;L<u.length;L+=6)(C-u[L])**2+(A-u[L+1])**2+(E-u[L+2])**2<N&&I.push(L);v[w]=I}if(P<20){let w=S.slice();for(let C of M)for(let A=0;A<3;A++){let E=0;for(let I of p[C])E+=w[3*I+A];S[3*C+A]=y[C]*(.45*w[3*C+A]+.55*E/p[C].size)}}for(let w of M)T(w)}for(let P=0;P<i.count;P++){let w=_[P];y[w]&&(Wf(e,P,c).invert(),h.set(b[3*w]+S[3*w],b[3*w+1]+S[3*w+1],b[3*w+2]+S[3*w+2]).applyMatrix4(c).toArray(o,3*P))}return o}var th=(n,e,t,i)=>Math.hypot(n[e]-t[i],n[e+1]-t[i+1],n[e+2]-t[i+2]);function Xg({p:n,n:e,index:t}){let i=new Map,s=new Uint16Array(e),r=[];for(let h=0;h<e;h++){let f=[0,1,2].map(u=>Math.round(n[3*h+u]*1e5)).join();i.has(f)||(i.set(f,i.size),r.push(h)),s[h]=i.get(f)}let o=r.map(()=>new Set),a=new Map;for(let h=0;h<t.length;h++){let f=s[t[h]],u=s[t[h%3===2?h-2:h+1]];f!==u&&(o[f].add(u),o[u].add(f),a.delete(u+"/"+f)||a.set(f+"/"+u,[f,u]))}let l=new Map(a.values()),c=[];for(;l.size;){let h=[];for(let f=l.keys().next().value;l.has(f);){let u=l.get(f);l.delete(f),h.push(f),f=u}c.push(h)}return{point:s,first:r,near:o.map(h=>[...h]),loops:c}}function qg(n,e){let t=s=>s.reduce((r,o)=>r+n.p[3*e.first[o]+1],0)/s.length,i=[...e.loops].sort((s,r)=>t(s)-t(r));if(i.length!==4)throw Error("Invalid tank");return{hem:i[0],rims:i.slice(1)}}var ew=.032,tw=.024,nw=5;function Yg(n,e){let t=Xg(n),{first:i,near:s,point:r}=t,{p:o}=n,a=[],l=new Int8Array(i.length).fill(-1),{hem:c,rims:h}=qg(n,t),f=new Set(c);for(let _ of[c,...h]){let g=_!==c&&_.some(M=>o[3*i[M]]>0)&&_.some(M=>o[3*i[M]]<0)?ew:tw,p=[0];for(let M=0;M<_.length;M++)p.push(p[M]+th(o,3*i[_[M]],o,3*i[_[(M+1)%_.length]]));let y=p.pop();_.forEach((M,b)=>{l[M]=0;let S=[],v=0;_.forEach((x,T)=>{let P=Math.abs(p[b]-p[T]),w=Math.min(P,y-P);if(w>3*g)return;let C=p[(T+_.length-1)%_.length],A=T+1<_.length?p[T+1]:y,E=Math.exp(-w*w/(2*g*g))*(A-(T?C:C-y))/2;S.push([x,E]),v+=E});for(let x of S)x[1]/=v;a.push([M,S])})}let u=[];for(let _=1,g=a.map(p=>p[0]);_<nw;_++){let p=[];for(let y of g)for(let M of s[y])l[M]<0&&(l[M]=_,p.push(M));u.push(...g=p)}let d=i.map(()=>[]);r.forEach((_,g)=>d[_].push(g));let m=new Float32Array(3*i.length);return(_,g,p)=>{m.fill(0);let y=(M,b,S=0)=>{let v=0,x=0,T=0;for(let E of d[M])v+=g[3*E],x+=g[3*E+1],T+=g[3*E+2];let P=Math.hypot(v,x,T)||1,w=3*M,C=(m[w]*v+m[w+1]*x+m[w+2]*T)/(P*P),A=C-Math.max(0,C)*S+b*p/P;m[w]-=A*v,m[w+1]-=A*x,m[w+2]-=A*T};for(let[M,b]of a){for(let S=0;S<3;S++){let v=-_[3*i[M]+S];for(let[x,T]of b)v+=T*_[3*i[x]+S];m[3*M+S]=v}y(M,0,1)}for(let M=0;M<14;M++)for(let b of u)for(let S=0;S<3;S++){let v=0;for(let x of s[b])v+=m[3*x+S];m[3*b+S]=v/s[b].length}for(let M of u)y(M,0,1);for(let[M]of a)y(M,f.has(M)?0:e,1);for(let M of[...a.map(b=>b[0]),...u])for(let b of d[M])for(let S=0;S<3;S++)_[3*b+S]+=m[3*M+S]}}var iw=.034,sw=.1;function jg(n,e,t){let i=Xg(t),{hem:s,rims:r}=qg(t,i),{p:o,normal:a,n:l}=t,c=g=>g.map(p=>3*i.first[p]),h=r.flatMap(c),f=c(s),u=new Uint8Array(e.n),d=1/0,m=-1/0;for(let g=1;g<o.length;g+=3)d=Math.min(d,o[g]),m=Math.max(m,o[g]);for(let g=0;g<e.n;g++){let p=3*g,y=e.p;if(y[p+1]<d||y[p+1]>m)continue;let M=.03,b=-1;for(let S=0;S<3*l;S+=3){if(Math.abs(o[S+1]-y[p+1])>M)continue;let v=th(y,p,o,S);v<M&&(M=v,b=S)}b<0||a[b]*e.normal[p]+a[b+1]*e.normal[p+1]+a[b+2]*e.normal[p+2]<.4||h.some(S=>th(y,p,o,S)<iw)||f.some(S=>th(y,p,o,S)<sw)||(u[g]=1)}let _=[];for(let g=0;g<n.length;g+=3)(!u[n[g]]||!u[n[g+1]]||!u[n[g+2]])&&_.push(n[g],n[g+1],n[g+2]);return Uint16Array.from(_)}function Xf(n,e,t,i="body,base-top,shorts-denim,sneakers-white"){let s=n.subarray(0,4096).indexOf(10),r=()=>{throw Error("Invalid sport outfit")};s<=0&&r();let o=JSON.parse(new TextDecoder().decode(n.subarray(0,s)));(o.version!==1||o.key!==e||o.controls.join()!==t.join()||o.parts.map(m=>m[0]).join()!==i)&&r();let a=s+1;function l(m,_){let g=m.BYTES_PER_ELEMENT*_;(!Number.isSafeInteger(_)||_<=0||a+g>n.length)&&r();let p=new m(Uint8Array.from(n.subarray(a,a+g)).buffer);return a+=g,p}let c=o.covered===void 0?[]:l(Uint16Array,o.covered),h=0,f=o.parts.map(([m,_,g])=>{(!Number.isInteger(_)||_>15e3||g%3)&&r();let p=l(Uint16Array,g),y=l(Float32Array,_*3),M=l(Float32Array,_*3),b=l(Float32Array,_*2),S=l(Uint8Array,_*4),v=l(Uint16Array,_*4);(p.some(T=>T>=_)||S.some(T=>T>=112)||![y,b,M].every(T=>T.every(Number.isFinite)))&&r();for(let T=0;T<v.length;T+=4)v[T]+v[T+1]+v[T+2]+v[T+3]!==65535&&r();let x=h;return h+=y.length,{id:m,n:_,start:x,index:p,p:y,normal:M,uv:b,bone:S,weight:v}}),u=l(Int16Array,2*t.length*h);(a!==n.length||c.length%3||c.some(m=>m>=f[0].n))&&r();let{seam:d}=o;return(!d?.length||d.some(([m,_])=>!Number.isInteger(m)||m<0||m>=f[0].n||!Number.isInteger(_)||_<0))&&r(),{covered:c,parts:f,deltas:u,stride:h,seam:d}}function rw(n,e){let t=n.attributes.position.array,i=n.index.array,s=new Float32Array(t.length),r=new Uint16Array(t.length/3);for(let o=0;o<3;o++){s.fill(0),r.fill(0);for(let a=0;a<i.length;a++){let l=i[a],c=i[a%3===2?a-2:a+1];r[l]++,r[c]++;for(let h=0;h<3;h++)s[l*3+h]+=t[c*3+h],s[c*3+h]+=t[l*3+h]}for(let a=0;a<t.length;a+=3){let l=Math.abs(t[a])/e,c=t[a+1]/e,h=t[a+2]/e;if(!r[a/3]||h<.08||l>.154||c<1.07||c>1.36)continue;let f=.69*re.smoothstep(h,.08,.135)*(1-re.smoothstep(Math.abs(c-1.219),.061,.092))*(1-re.smoothstep(l,.112,.154));for(let u=a;u<a+3;u++)t[u]+=f*(s[u]/r[a/3]-t[u])}}}async function Zg(n,e,t){let i=e.id+e.suffix,s=n.sliders,{parts:r,covered:o,deltas:a,stride:l,seam:c}=Xf(await pn(i+".sport"),i,s),{model:h}=n,f=h.getObjectByName("mesh_body"),u=t.footwear==="bare",d=h.getObjectByName("mesh_sneakers-white"),m=Fn(new At({side:ut,roughness:.79})),_=Fn(new At({side:ut,roughness:.83})),g=h.getObjectByName("mesh_head"),p=g.geometry.attributes,y=[f.material,m,_,d.material];if(c.some(([,R])=>R>=p.position.count))throw Error("Wrong head");for(let R of[...h.children])/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|sneakers-)/.test(R.name)&&(R.removeFromParent(),(n.unworn??=new Set).add(R.geometry));let M=r.slice(0,u?3:4),b=[],S=jg(u?r[0].index:o,r[0],r[1]),v=Yg(r[1],e.suffix?0:.0015);for(let[R,N]of M.entries()){let{index:L,p:D,normal:U,uv:O,bone:B,weight:F}=N,G=N.geo=new st;G.setIndex(new Re(R?L:S,1)),G.setAttribute("position",new Re(D.slice(),3)),G.setAttribute("normal",new Re(U.slice(),3)),cr(G,D,U),G.setAttribute("uv",new Re(O,2)),G.setAttribute("skinIndex",new Re(new Uint16Array(B),4)),G.setAttribute("skinWeight",new Re(F,4,!0));let V=new zt(G,y[R]);V.name="mesh_"+N.id,V.frustumCulled=!1,V.bind(f.skeleton,f.bindMatrix),h.add(V),n.addSurface(V),b.push(V)}let x=n.fit,T=n.applyStyle;n.applyStyle=R=>{T(R),m.color.set(R.shirt||e.color||2452344),_.color.set(R.bottom||2371659)};let P=r[0].geo.attributes,w=r[2].p.reduce((R,N,L)=>L%3===1?Math.min(R,N):R,1/0);for(let[R,N]of c)for(let L of["skinIndex","skinWeight"])for(let D=0;D<4;D++)P[L].setComponent(R,D,p[L].getComponent(N,D));let C=new Map,A=R=>[0,1,2].map(N=>Math.round(p.position.getComponent(R,N)*2e4)).join();for(let[R,N]of c)(C.get(A(N))??C.set(A(N),[]).get(A(N))).push([1,3*R]);for(let R=0;R<p.position.count;R++)C.get(A(R))?.push([0,3*R]);let E=[...C.values()],I;return n.fit=R=>{x(R);let N=JSON.stringify([R,n.portrait]);if(N===I)return;I=N,R=Cs(R);let L=[];s.forEach((F,G)=>{let V=R[F];V&&L.push([(2*G+ +(V>0))*l,Math.abs(V)/2e6])});let D=1+(R.height||0)*75e-5;for(let{geo:F,p:G,start:V,normal:W}of M){let Y=F.attributes.position;if(Is(Y.array,G,a,V,L,D),Y===P.position)for(let[J,j]of c)Y.copyAt(J,p.position,j);if(Y===P.position)for(let J=0;J<G.length;J+=3){let j=G[J],ie=G[J+1],le=G[J+2],te=Math.sign(j);if(Math.abs(j)>.215)continue;let he=(1-re.smoothstep(Math.abs(j),.107,.137))*(1-re.smoothstep(Math.abs(ie-1.211),.049,.092))*re.smoothstep(le,.046,.103);Y.array[J+2]-=.016*he*D;let me=ie-w,ge=re.smoothstep(me,-.005,.069)*(1-re.smoothstep(me,.13,.18));Y.array[J]-=.14*(j-te*.1)*ge*D,Y.array[J+2]-=.13*(le-.018)*ge*D;let ve=re.smoothstep(me,.115,.157)*(1-re.smoothstep(me,.266,.35));Y.array[J]-=.158*j*ve*D,Y.array[J+2]-=.173*(le-.012)*ve*D}if(F===r[1].geo)for(let J=0;J<G.length;J+=3){let j=re.smoothstep(G[J+1]-w,.21,.28),ie=re.smoothstep(Math.abs(G[J]),.075,.134)*(1-re.smoothstep(Math.abs(G[J+1]-1.2),.065,.12)),le=e.suffix?re.smoothstep(-G[J+2],.03,.06)*re.smoothstep(Math.abs(G[J]),.06,.1)*re.smoothstep(G[J+1],1.18,1.24):0,te=((e.suffix?.005:.0022)*j-.01*(1-j)+ie*.007+le*.004)*D;for(let he=J;he<J+3;he++)Y.array[he]+=W[he]*te}F===r[1].geo&&Af(Y.array,D,R.support,!0),Y.needsUpdate=!0,Qt(F),on(F),Y===P.position&&Fi(E,p.normal.array,P.normal.array)}rw(r[1].geo,D),v(r[1].geo.attributes.position.array,r[1].geo.attributes.normal.array,D),hr(r[1].geo,r[2].geo,D),n.refreshSeat();let[U,O,B]=b;n.seatFit=Wg(n,O,[[U,!1],[B,!0]])},n.wholeSkin=u?r[0].index:o,n.applyStyle(t),n.fit({}),n}function Aa(n,e){let t=n.attributes,i=t.position.count,s=[],r=e.map(g=>Array.from(g)),o=Array.from(n.index.array);for(let g of r){let p=[],y=new Map,M=(b,S)=>{b>S&&([b,S]=[S,b]);let v=b+"/"+S;if(!y.has(v)){let x=g[b]/(g[b]-g[S]);y.set(v,i+s.length),s.push([b,S,x]);for(let T of r)T.push(T[b]+(T[S]-T[b])*x);g[g.length-1]=0}return y.get(v)};for(let b=0;b<o.length;b+=3){let S=o.slice(b,b+3),v=[];for(let x=0;x<3;x++){let T=S[x],P=S[(x+1)%3],w=g[T]>=0,C=g[P]>=0;w&&v.push(T),w!==C&&g[T]!==0&&g[P]!==0&&v.push(M(T,P))}for(let x=2;x<v.length;x++)p.push(v[0],v[x-1],v[x])}o=p}let a=new Map,l=[];for(let g of o)a.has(g)||(a.set(g,l.length),l.push(g));let c=new st,h=l.length;c.setIndex(new Re(Uint16Array.from(o,g=>a.get(g)),1));let f=(g,p)=>{let y=t[g],M=new Float32Array((i+s.length)*p);return()=>{for(let b=0;b<i;b++)for(let S=0;S<p;S++)M[p*b+S]=y.getComponent(b,S);return s.forEach(([b,S,v],x)=>{for(let T=0;T<p;T++)M[p*(i+x)+T]=M[p*b+T]+(M[p*S+T]-M[p*b+T])*v}),M}},u={position:f("position",3),normal:f("normal",3)},d=(g,p,y)=>{let M=c.attributes[g]?.array||new Float32Array(h*y);l.forEach((b,S)=>{for(let v=0;v<y;v++)M[y*S+v]=p[y*b+v]}),c.attributes[g]?c.attributes[g].needsUpdate=!0:c.setAttribute(g,new Re(M,y))};d("uv",f("uv",2)(),2);let m=Array.from({length:i},(g,p)=>[0,1,2,3].map(y=>[t.skinIndex.getComponent(p,y),t.skinWeight.getComponent(p,y)]));for(let[g,p,y]of s){let M=new Map;for(let[v,x]of[[g,1-y],[p,y]])for(let[T,P]of m[v])P*x&&M.set(T,(M.get(T)||0)+P*x);let b=[...M].sort((v,x)=>x[1]-v[1]).slice(0,4),S=b.reduce((v,x)=>v+x[1],0);m.push([0,1,2,3].map(v=>b[v]?[b[v][0],b[v][1]/S]:[0,0]))}c.setAttribute("skinIndex",new Re(Uint16Array.from(l.flatMap(g=>m[g].map(p=>p[0]))),4)),c.setAttribute("skinWeight",new Re(Float32Array.from(l.flatMap(g=>m[g].map(p=>p[1]))),4));let _=()=>{d("position",u.position(),3),d("normal",u.normal(),3),on(c)};return _(),{geo:c,follow:_}}var ow={White:"#f4f1ea",Black:"#24252b",Gray:"#8b919b",Navy:"#25304f",Blue:"#3d6fb6",Sky:"#9cc7e6",Teal:"#1d7f78",Green:"#4f8a4b",Yellow:"#efc04a",Orange:"#e07b2e",Red:"#b83238",Pink:"#e89ab2",Purple:"#6a4a9c",Brown:"#6b4a35",Sand:"#d8c3a0"},{White:Bi,Black:qf,Gray:Yf,Navy:nh,Blue:aw,Sky:lw,Teal:Jg,Green:eR,Yellow:Kg,Red:$g,Pink:cw,Brown:hw,Sand:Qg}=ow,Ns=(n,e,t,i,s,r,o,a,l,c,h,f)=>({label:n,design:{sleeve:e,top:t,loose:i,bottom:s,legs:r,pattern:o,on:a,main:l,second:c,low:h,shoes:f}}),tR={summer:Ns("Summer dress",0,15,35,"skirt",30,"flowers","both",Kg,Bi,Kg,Bi),sailor:Ns("Sailor",55,15,25,"trousers",100,"stripes","top",Bi,nh,nh,Bi),school:Ns("School",100,15,15,"skirt",15,"plaid","bottom",Bi,$g,nh,qf),street:Ns("Street",10,30,85,"trousers",100,"plain","top",qf,Yf,Yf,Bi),cozy:Ns("Cozy",100,45,70,"trousers",100,"hearts","top",cw,Bi,Yf,Qg),picnic:Ns("Picnic",35,15,30,"trousers",30,"checks","top",Bi,$g,aw,hw),garden:Ns("Garden",25,15,40,"skirt",85,"dots","both",Jg,Bi,Jg,Qg),office:Ns("Office",100,15,10,"trousers",100,"pinstripes","top",lw,Bi,nh,qf)};var fo=(n,e=.04)=>Math.min(1,Math.max(0,.5-n/e/2)),sh=n=>n-Math.floor(n),Us=(n,e)=>fo(Math.abs(sh(n)-.5)-e);function ih(n,e,t){let i=Math.floor(e),s=sh(n+(i&1)/2)-.5,r=sh(e)-.5;return t(s,r)}var e0={plain:()=>0,stripes:(n,e)=>Us(e,.25),pinstripes:n=>Us(n*2,.09),checks:(n,e)=>{let t=Us(n,.25),i=Us(e,.25);return t*(1-i)+i*(1-t)},plaid:(n,e)=>Math.min(1,.5*Us(n,.27)+.5*Us(e,.27)+.35*Us(n+.5,.03)+.35*Us(e+.5,.03)),dots:(n,e)=>ih(n,e,(t,i)=>fo(Math.hypot(t,i)-.2)),stars:(n,e)=>ih(n,e,(t,i)=>{let s=Math.atan2(t,-i),r=Math.PI/5,o=Math.abs(sh(s/(2*r)+.5)-.5)*2*r,a=Math.hypot(t,i),l=.36,c=.15*Math.cos(r),h=.15*Math.sin(r),f=a*Math.cos(o),u=a*Math.sin(o),d=Math.hypot(l-c,h);return fo((u*(l-c)-(l-f)*h)/d)}),hearts:(n,e)=>ih(n,e,(t,i)=>{let s=Math.abs(t)/.27,r=(-i+.03)/.27;return fo((Math.hypot(s,1.15*r-.62*Math.sqrt(s))-.95)*.2)}),flowers:(n,e)=>ih(n,e,(t,i)=>{let s=Math.hypot(t,i),r=Math.atan2(t,i);return fo(s-.25-.09*Math.cos(5*r))*(1-.85*fo(s-.08))})};function t0(n){let e=n.bottom==="skirt",t=n.legs/100,i=c=>n.on===c||n.on==="both"?n.pattern:"plain",s={pattern:i("top"),main:n.main,second:n.second},r={pattern:i("bottom"),main:n.low,second:n.second},o=[],a=(c,h,f,u,d)=>{let m;o.push({name:c,size:[1024,512],make:_=>{let g=d?_.hem+.3*_.s:_.waist,p=f(_);return m={long:g-p,from:_.waist-g,wide:d?_.widths()(g):0},{..._.skirt(g,p,u,12,d),close:d,wide:1.7}},cloth:()=>({...h,...m})})},l=(c,h)=>{let f=c.hips.y;return f-h*(f-c.joint("LeftFoot").y)};return e?(a("skirt",r,c=>l(c,.43+.5*t),.1+.35*n.loose/100),o.push({name:"waistband",color:n.low,make:c=>c.belt(c.waist,.17*c.s,.03*c.s)})):n.top>15&&a("tunic",s,c=>c.hem+(l(c,.5)-c.hem)*((n.top-15)/85),.03+.2*n.loose/100,!0),{shoes:n.shoes,top:s,legs:r,extras:o,loose:n.loose/100,cut:{sleeve:n.sleeve>=100?9:.36+.6*n.sleeve/100,hem:e?null:Math.min(1,n.top/15),legs:e?.35:t>=1?9:.35+.6*t}}}var Ds=(n,e,t,i,s,r)=>{n.fillStyle=e,n.fillRect(t,i,s,r)},Et=(n,e,t,...i)=>{n.strokeStyle=e,n.lineWidth=t,n.beginPath(),i.forEach(([s,r],o)=>o?n.lineTo(s,r):n.moveTo(s,r)),n.stroke()},hs=(n,e,...t)=>{n.fillStyle=e,n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fill()},po=(n,e,t,i,s)=>{n.fillStyle=e,n.beginPath(),n.arc(t,i,s,0,7),n.fill()},uw=(n,e,t,i,s)=>hs(n,e,...Array.from({length:10},(r,o)=>{let a=o*Math.PI/5,l=o%2?s*.42:s;return[t+l*Math.sin(a),i-l*Math.cos(a)]})),jf=(n,e,t,i,s)=>{for(let r=0;r<5;r++){let o=r*Math.PI*.4;po(n,e,t+s*.62*Math.sin(o),i-s*.62*Math.cos(o),s*.46)}po(n,"#f3cf62",t,i,s*.3)},Ea=(n,e,t,i,s,r,o=.055)=>{for(let a=0;a<r;a++)po(n,e,t,i+(s-i)*a/(r-1),o)},Vt="#d9a531",rh="#4a2f20",cs="#f3f1ea",Fs={color:"#f6f4ee",kind:"fur"},Ra="#a81420",oh=(n,e,t,i,s)=>{let r=n.createLinearGradient(e-i,0,e+i,0);r.addColorStop(0,"rgba(226,64,74,0)"),r.addColorStop(.5,"rgba(226,64,74,.42)"),r.addColorStop(1,"rgba(226,64,74,0)"),n.fillStyle=r,n.fillRect(e-i,t,2*i,s)},Zf=(n,e,t)=>{n.fillStyle=Ra,n.fillRect(0,0,e,t);for(let i=0;i<10;i++){let s=(i+.25)*e/10;oh(n,s,0,e*.03,t),n.fillStyle="rgba(70,4,14,.32)",n.fillRect(s+e*.042,0,e*.014,t)}},n0=n=>{let e=n.joint("LeftUpLeg").y;return e-.64*(e-n.joint("LeftLeg").y)},xi={hero:{label:"Superhero",legs:[[-1,"#17766f"],[.6,"#f0a63a"]],shoes:"#f0a63a",top:{base:"#17766f",sleeve:[[-1,"#17766f"],[.72,"#f0a63a"]],front(n,e){hs(n,"#5b3a9c",[-1.6,0],[1.6,0],[1.6,.42],[0,1.3],[-1.6,.42]),uw(n,"#ffe9a8",0,.72,.36),Et(n,"#f0a63a",.07,[-1.6,.42],[0,1.3],[1.6,.42])},back(n){}},extras:[{name:"cape",color:"#6a3fb5",make:n=>n.cape(4.1*n.s)},{name:"belt",color:"#f0a63a",make:n=>n.belt(n.waist,.2*n.s)},{name:"cuff-left",color:"#5b3a9c",make:n=>n.band("Left",.55*n.s,.09*n.s)},{name:"cuff-right",color:"#5b3a9c",make:n=>n.band("Right",.55*n.s,.09*n.s)}]},santa:{label:"Santa",legs:[[-1,"#b3202a"],[.74,"#221d1d"]],shoes:"#221d1d",top:{base:"#b3202a",sleeve:[[-1,"#b3202a"]],front(n,e){Ds(n,cs,-.13,0,.26,e),Ea(n,"#2b2323",0,.75,1.5,3)},back(){}},extras:[{name:"coat",color:"#b3202a",make:n=>n.skirt(n.waist,n.hem-.55*n.s,.12)},{name:"hem",...Fs,make:n=>n.hemFur(n.hem-.55*n.s,.12,n.waist)},{name:"belt",color:"#221d1d",kind:"leather",make:n=>n.belt()},{name:"buckle",color:Vt,kind:"metal",make:n=>n.buckle()},{name:"collar",...Fs,make:n=>n.collar(.13*n.s)},{name:"cuff-left",...Fs,make:n=>n.cuff("Left")},{name:"cuff-right",...Fs,make:n=>n.cuff("Right")},{name:"hat",color:"#b3202a",make:n=>n.droop(n.dome(n.brow+.05*n.s,2.1*n.s,{point:.8}),n.scalp-.1*n.s,.85*n.s)},{name:"hat-fur",...Fs,make:n=>n.headFur(n.brow+.05*n.s,.15*n.s)},{name:"pompom",...Fs,make:n=>{let e=n.brow+2.15*n.s;return n.ball(.85*n.s,e-.527*n.s,n.skull.o.z-.21*n.s,.2*n.s,.14)}}],dress:{edge:.42,under:"#7d141e",shoes:"#221d1d",top:{base:Ra,sleeve:[[-1,Ra]],front(n,e){for(let t of[-.62,.62])oh(n,t*.75,0,.34,e),Et(n,"#7a0d18",.022,[t,0],[t*.8,e]);oh(n,0,0,.2,e)},back(n,e){for(let t of[-.5,.5])oh(n,t,0,.3,e);Et(n,"#7a0d18",.022,[0,0],[0,e])}},extras:[{name:"skirt",make:n=>n.party(n0(n),.36),draw:Zf},{name:"hem",...Fs,make:n=>n.partyFur(n0(n),.36,.18*n.s)},{name:"rim",...Fs,make:n=>n.rim(.13*n.s)},{name:"belt",color:"#1d1a1b",kind:"leather",make:n=>n.belt(n.waist,.27*n.s)},{name:"buckle",color:"#d5d7da",kind:"metal",make:n=>n.buckle(n.waist,.15*n.s,.16*n.s)},{name:"cuff-left",draw:Zf,make:n=>n.wrist("Left")},{name:"cuff-right",draw:Zf,make:n=>n.wrist("Right")},{name:"band",color:Ra,make:n=>n.crown()},{name:"bow",color:Ra,make:n=>n.bow()}]}},pirate:{label:"Pirate",legs:[[-1,"#ded3b8"],[.52,"#33241c"]],shoes:"#33241c",top:{base:"#8f2430",sleeve:[[-1,"#8f2430"],[.76,Vt],[.79,"#25304f"]],front(n,e){hs(n,cs,[-.36,0],[.36,0],[.24,e],[-.24,e]),Et(n,Vt,.07,[-.42,0],[-.28,e]),Et(n,Vt,.07,[.42,0],[.28,e]),Ea(n,Vt,-.52,.75,2.3,5),Ea(n,Vt,.52,.75,2.3,5),Et(n,"#c9c2b2",.03,[0,.4],[0,e]),Et(n,rh,.17,[-.9,.25],[.85,2.5])},back(n,e){Et(n,rh,.17,[.9,.25],[-.85,2.5]),Et(n,Vt,.05,[0,1.2],[0,e])}},extras:[{name:"coat",make:n=>n.skirt(n.waist,n.hem-1.1*n.s,.2,11),draw(n,e,t){n.fillStyle="#8f2430",n.fillRect(0,0,e,t),n.fillStyle=Vt,n.fillRect(0,t*.93,e,t*.035);for(let i of[0,e-e*.045])n.fillStyle=cs,n.fillRect(i,0,e*.045,t);for(let i of[e*.045,e*.947])n.fillStyle=Vt,n.fillRect(i,0,e*.008,t)}},{name:"belt",color:rh,kind:"leather",make:n=>n.belt()},{name:"buckle",color:Vt,kind:"metal",make:n=>n.buckle()},{name:"hat",color:"#2a2226",make:n=>n.dome(n.brow+.05*n.s,1.05*n.s)},{name:"brim",color:"#2a2226",make:n=>n.brim(n.brow+.06*n.s,.52*n.s,(e,t)=>n.s*t**1.2*(.42-.4*Math.cos(3*e)))},{name:"hat-band",color:Vt,kind:"metal",make:n=>n.headband(n.brow+.13*n.s,.1*n.s,.035*n.s,.045*n.s)}]},chef:{label:"Chef",legs:[[-1,"#3b3d46"]],shoes:"#26262a",top:{base:cs,sleeve:[[-1,cs],[.8,"#c23b3b"],[.83,cs]],front(n,e){Et(n,"#c9c6bd",.035,[.42,.3],[.42,e]),Ea(n,"#2f2f36",-.36,.7,2,5,.065),Ea(n,"#2f2f36",.36,.7,2,5,.065),hs(n,"#c23b3b",[-.33,.2],[.33,.2],[.12,.55],[-.12,.55]),hs(n,"#a52f30",[-.1,.45],[.1,.45],[.17,.82],[-.17,.82])},back(){}},extras:[{name:"apron",make:n=>n.skirt(n.waist,n.hem-1.2*n.s,.07,10),draw(n,e,t){for(let i=0;i<24;i++)for(let s=0;s<8;s++)n.fillStyle=(i+s)%2?"#f5f2ec":"#c8413f",n.fillRect(i*e/24,s*t/8,e/24+1,t/8+1)}},{name:"belt",color:cs,make:n=>n.belt(n.waist,.16*n.s,.03*n.s)},{name:"hat-band",color:cs,make:n=>n.headband(n.brow+.25*n.s,.42*n.s,.03*n.s,.04*n.s)},{name:"hat",color:"#fbfaf5",make:n=>n.puff(n.brow+.44*n.s,1.05*n.s)}]},knight:{label:"Knight",legs:[[-1,"#8d949e"],[.45,"#c5ccd6"],[.53,"#8d949e"]],shoes:"#8d949e",top:{base:"#8d949e",sleeve:[[-1,"#c5ccd6"],[.22,"#8d949e"],[.47,"#c5ccd6"],[.56,"#8d949e"],[.78,"#c5ccd6"]],front(n,e){hs(n,"#e9ebee",[-.8,.2],[.8,.2],[.86,e],[-.86,e]),Ds(n,"#b72b33",-.13,.75,.26,1.25),Ds(n,"#b72b33",-.48,1.05,.96,.26),Et(n,Vt,.06,[-.8,.2],[-.86,e]),Et(n,Vt,.06,[.8,.2],[.86,e])},back(n,e){hs(n,"#e9ebee",[-.8,.1],[.8,.1],[.86,e],[-.86,e])}},extras:[{name:"tabard",make:n=>n.skirt(n.waist,n.hem-.85*n.s,.1),draw(n,e,t){n.fillStyle="#e9ebee",n.fillRect(0,0,e,t),n.fillStyle=Vt,n.fillRect(0,t*.92,e,t*.04)}},{name:"belt",color:rh,kind:"leather",make:n=>n.belt()},{name:"buckle",color:Vt,kind:"metal",make:n=>n.buckle()},{name:"helmet",color:"#c3cad4",kind:"metal",make:n=>n.dome(n.brow,.8*n.s)},{name:"helmet-band",color:Vt,kind:"metal",make:n=>n.headband(n.brow+.05*n.s,.14*n.s,.03*n.s,.045*n.s)},{name:"plume",color:"#b72b33",kind:"fur",make:n=>n.plume(n.brow,.8*n.s)}]},space:{label:"Astronaut",legs:[[-1,"#eef0f2"],[.5,"#e8792c"],[.55,"#eef0f2"]],shoes:"#d5d9de",top:{base:"#eef0f2",sleeve:[[-1,"#eef0f2"],[.3,"#2f78c4"],[.36,"#eef0f2"],[.8,"#e8792c"]],front(n,e){Ds(n,"#c9ced5",-.45,1.05,.9,.62),Ds(n,"#28344a",-.4,1.1,.8,.52),po(n,"#e84e3c",-.23,1.24,.07),po(n,"#f2c23a",0,1.24,.07),po(n,"#4fc06a",.23,1.24,.07),Ds(n,"#7fd3ef",-.28,1.4,.56,.12),Et(n,"#e8792c",.09,[-.75,.2],[-.62,e]),Et(n,"#e8792c",.09,[.75,.2],[.62,e])},back(n,e){Et(n,"#e8792c",.09,[-.75,.2],[-.62,e]),Et(n,"#e8792c",.09,[.75,.2],[.62,e])}},extras:[{name:"ring",color:"#c3cad4",kind:"metal",make:n=>n.collar(.1*n.s)},{name:"belt",color:"#c9ced5",make:n=>n.belt(n.waist,.2*n.s)},{name:"pack",color:"#dfe3e8",make:n=>n.pack()},{name:"cuff-left",color:"#c3cad4",kind:"metal",make:n=>n.band("Left")},{name:"cuff-right",color:"#c3cad4",kind:"metal",make:n=>n.band("Right")}]},wolf:{label:"Wolf",legs:[[-1,"#6f7b92"],[.8,"#dfe3ea"]],shoes:"#59647a",top:{base:"#6f7b92",sleeve:[[-1,"#6f7b92"],[.82,"#dfe3ea"]],front(n,e){n.fillStyle="#dfe3ea",n.beginPath(),n.ellipse(0,e*.62,.55,e*.42,0,0,7),n.fill()},back(){}},extras:[{name:"collar",color:"#dfe3ea",kind:"fur",make:n=>n.collar(.19*n.s)},{name:"cuff-left",color:"#dfe3ea",kind:"fur",make:n=>n.cuff("Left",.11*n.s)},{name:"cuff-right",color:"#dfe3ea",kind:"fur",make:n=>n.cuff("Right",.11*n.s)},{name:"ears",color:"#6f7b92",kind:"fur",make:n=>n.ears()},{name:"tail",color:"#6f7b92",kind:"fur",make:n=>n.tail()}]},angel:{label:"Angel",legs:[[-1,"#f4f2ec"]],shoes:"#e8dcb4",top:{base:"#f7f5ef",sleeve:[[-1,"#f7f5ef"],[.84,Vt]],front(n,e){Et(n,"#8fc3e8",.24,[-.85,.25],[.7,2.6]),Et(n,Vt,.05,[-.98,.33],[.57,2.68])},back(n,e){Et(n,"#8fc3e8",.24,[.85,.25],[-.7,2.6])}},extras:[{name:"robe",make:n=>n.skirt(n.waist,n.hem-1.5*n.s,.2,12),draw(n,e,t){n.fillStyle="#f7f5ef",n.fillRect(0,0,e,t),n.fillStyle=Vt,n.fillRect(0,t*.93,e,t*.03)}},{name:"belt",color:Vt,kind:"metal",make:n=>n.belt(n.waist,.12*n.s,.035*n.s)},{name:"wings",make:n=>n.wings(),draw(n,e,t){let i=n.createLinearGradient(0,t,0,0);i.addColorStop(0,"#ffffff"),i.addColorStop(1,"#bcd0ea"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#a9bdd8",n.lineWidth=5,n.beginPath(),n.moveTo(e/2,0),n.lineTo(e/2,t),n.stroke()}},{name:"halo",color:"#ffd75e",kind:"glow",make:n=>n.halo()}]},kimono:{label:"Kimono",legs:[[-1,"#f1e6e4"]],shoes:"#7c2b45",top:{base:"#c63a6b",sleeve:[[-1,"#c63a6b"]],front(n,e){for(let[t,i]of[[-.75,.8],[.72,1.25],[-.6,1.7]])jf(n,"#fbd9e4",t,i,.17);hs(n,cs,[-.42,0],[.42,0],[0,1.05]),Et(n,"#f6e3b6",.15,[.42,0],[-.35,1.75]),Et(n,"#f6e3b6",.15,[-.42,0],[.02,1.05])},back(n,e){for(let[t,i]of[[-.5,.7],[.55,1],[0,1.5]])jf(n,"#fbd9e4",t,i,.2)}},extras:[{name:"robe",make:n=>n.skirt(n.waist,n.floor+.6*n.s,.025,14),draw(n,e,t){n.fillStyle="#c63a6b",n.fillRect(0,0,e,t);for(let i=0;i<16;i++)jf(n,"#fbd9e4",i*.381966%1*e,t*(.25+.62*(i/16)),t*.055);n.fillStyle="#f6e3b6",n.fillRect(0,t*.96,e,t*.04),n.fillRect(e*.035,0,e*.012,t)}},{name:"obi",color:Vt,make:n=>n.belt(n.waist+.12*n.s,.62*n.s,.06*n.s)},{name:"cord",color:"#8a2546",make:n=>n.belt(n.waist+.12*n.s,.08*n.s,.1*n.s)},{name:"sleeve-left",color:"#c63a6b",make:n=>n.bell("Left")},{name:"sleeve-right",color:"#c63a6b",make:n=>n.bell("Right")}]},hoodie:{label:"Hoodie",legs:[[-1,"#3a4252"]],shoes:"#eceff2",top:{base:"#e07b2e",sleeve:[[-1,"#e07b2e"],[.86,"#bd6222"]],front(n,e){hs(n,"#cb6c26",[-.5,e-1.35],[.5,e-1.35],[.74,e-.72],[.74,e-.35],[-.74,e-.35],[-.74,e-.72]),Et(n,"#b45d20",.03,[-.5,e-1.35],[-.74,e-.72]),Et(n,"#b45d20",.03,[.5,e-1.35],[.74,e-.72]),Et(n,"#fbf4ea",.05,[-.17,.42],[-.2,1.15]),Et(n,"#fbf4ea",.05,[.17,.42],[.2,1.05]),Ds(n,"#bd6222",-1.5,e-.2,3,.3)},back(n,e){Ds(n,"#bd6222",-1.5,e-.2,3,.3)}},extras:[{name:"hood",color:"#e07b2e",make:n=>n.collar(.2*n.s)}]}},fw="#1b191d",Jf="#f4f3f1",dw=(n,e,t,i,s)=>{let r=n.createLinearGradient(e-i,0,e+i,0);r.addColorStop(0,"rgba(120,114,130,0)"),r.addColorStop(.5,"rgba(120,114,130,.34)"),r.addColorStop(1,"rgba(120,114,130,0)"),n.fillStyle=r,n.fillRect(e-i,t,2*i,s)},pw=(n="#201d22",e="#4d4852")=>(t,i,s)=>{t.fillStyle=n,t.fillRect(0,0,i,s);for(let r=0;r<9;r++)for(let o=0;o<12;o++){let a=(o+r%2/2)*i/12,l=(r+.5)*s/9;t.strokeStyle=e,t.lineWidth=2;for(let c=0;c<5;c++)t.beginPath(),t.arc(a+9*Math.sin(c*1.257),l-9*Math.cos(c*1.257),6,0,7),t.stroke()}},i0=(n,e,t)=>{n.fillStyle="#fbf3f2",n.fillRect(0,0,e,t);let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#f9c3d2"),i.addColorStop(1,"#f08fb0"),n.fillStyle=i;for(let s of[0,e])n.beginPath(),n.ellipse(s,t*.47,e*.17,t*.4,0,0,7),n.fill()},s0="#ee86ab",Kf=({main:n=fw,seam:e="#0c0b0e",under:t="#1d1b20",trim:i=n,ears:s=pw(),light:r=dw})=>({edge:.42,under:t,shoes:n,top:{base:n,sleeve:[[-1,n]],front(o,a){for(let l of[-.45,.45])r(o,l,0,.3,a),Et(o,e,.024,[l*1.35,0],[l*1.1,a])},back(o,a){for(let l of[-.5,.5])r(o,l,0,.3,a);Et(o,e,.024,[0,0],[0,a])}},extras:[{name:"collar",color:Jf,make:o=>o.choker(.3*o.s)},{name:"tie",color:i,make:o=>o.tie()},{name:"cuff-left",color:Jf,make:o=>o.wrist("Left",.74,.97,.05*o.s)},{name:"cuff-right",color:Jf,make:o=>o.wrist("Right",.74,.97,.05*o.s)},{name:"band",color:i,make:o=>o.crown(.09*o.s)},{name:"ears",draw:s,make:o=>o.bunny()}]}),mw=(n,e,t,i,s)=>{let r=n.createLinearGradient(e-i,0,e+i,0);r.addColorStop(0,"rgba(255,214,226,0)"),r.addColorStop(.5,"rgba(255,214,226,.5)"),r.addColorStop(1,"rgba(255,214,226,0)"),n.fillStyle=r,n.fillRect(e-i,t,2*i,s)},gw={bunny:{label:"Bunny",dress:Kf({}),colors:{ears:{label:"Pink ears",dress:Kf({trim:s0,ears:i0})},pink:{label:"All pink",dress:Kf({main:s0,seam:"#c95f86",under:"#e27a9f",ears:i0,light:mw})}}}},xw={hero:["cape","belt"],santa:[],pirate:["belt","buckle"],chef:["apron","belt"],knight:["belt","buckle"],space:["pack"],wolf:["collar","cuff-left","cuff-right","ears","tail"],angel:["wings","halo"],kimono:[],hoodie:[]},yw="#d9a531",r0="#2a2226",_w={kimono:[{name:"obi",color:Vt,make:n=>n.belt(n.waist+.12*n.s,.62*n.s,.13*n.s)},{name:"cord",color:"#8a2546",make:n=>n.belt(n.waist+.12*n.s,.08*n.s,.17*n.s)}],pirate:[{name:"hat",color:r0,make:n=>n.dome(n.brow+.05*n.s,.8*n.s)},{name:"brim",make:n=>n.tricorn(n.brow+.06*n.s,.75*n.s),draw(n,e,t){n.fillStyle=r0,n.fillRect(0,0,e,t),n.fillStyle=yw,n.fillRect(0,t*.93,e,t*.07)}}],space:[{name:"ring",color:"#c3cad4",kind:"metal",make:n=>n.choker(.13*n.s,.13*n.s)}]},o0=n=>[...xi[n].extras.filter(e=>xw[n].includes(e.name)),..._w[n]||[]],a0=n=>n==="female"?{...xi,...gw}:xi;var ye=40,Qn=re.smoothstep,zi=re.clamp,Mw=/^(Left|Right)(Arm|ForeArm|Hand|Finger|Wrist)/,ah=n=>{let e=Math.sin(n*127.1+3.7)*43758.5453;return e-Math.floor(e)};function bw(n,e){let{bones:t,boneInverses:i}=e.top.skeleton,s=new Map(t.map((u,d)=>[u.name,d])),r=u=>new H().setFromMatrixPosition(i[s.get(u)].clone().invert()),o=t.map(u=>{for(let d=u;d;d=d.parent)if(Mw.test(d.name))return d.name.startsWith("Left")?1:-1;return 0}),a=(u,d)=>{let m=0;for(let _=0;_<4;_++)m+=o[u.skinIndex.getComponent(d,_)]*u.skinWeight.getComponent(d,_);return m},l=r("LeftArm").x,c=r("Hips"),h=-1/0,f=1/0;{let u=e.top.geometry.attributes,d=u.position;for(let m=0;m<d.count;m++)Math.abs(a(u,m))<.3&&(h=Math.max(h,d.getY(m)),f=Math.min(f,d.getY(m)))}return{index:s,joint:r,armOf:a,s:l,hips:c,top:h,hem:f,length:(h-f)/l,floor:Math.min(r("LeftToeBase").y,r("LeftFoot").y)}}function $n(n,{o:e,a:t,u:i,v:s},r,o){let a=new Float32Array(ye),l=new H,c=[0,1,2].map(()=>[0,0,0]);for(let f of n){let u=f.geometry.attributes,d=f.geometry.index.array;for(let m=0;m<d.length;m+=3){let _=0,g=!1;for(let x=0;x<3;x++){let T=d[m+x];l.fromBufferAttribute(u.position,T).sub(e);let P=c[x];P[0]=l.dot(t)-r,P[0]>0&&_++,P[1]=l.dot(i),P[2]=l.dot(s),o&&!o(u,T)&&(g=!0)}if(g||_===0||_===3)continue;let p=[];for(let x=0;x<3;x++){let T=c[x],P=c[(x+1)%3];if(T[0]>0!=P[0]>0){let w=T[0]/(T[0]-P[0]);p.push([T[1]+(P[1]-T[1])*w,T[2]+(P[2]-T[2])*w])}}if(p.length<2)continue;let[[y,M],[b,S]]=p,v=Math.ceil(Math.hypot(b-y,S-M)/.004)+1;for(let x=0;x<=v;x++){let T=y+(b-y)*x/v,P=M+(S-M)*x/v,w=Math.round(Math.atan2(T,P)/(2*Math.PI)*ye+ye)%ye;a[w]=Math.max(a[w],Math.hypot(T,P))}}}let h=a.reduce((f,u)=>f+(u>0),0);if(a.some(f=>f)){let f=Array.from(a);for(let u=0;u<ye;u++)if(!f[u]){let d=1,m=1;for(;!f[(u-d+ye)%ye];)d++;for(;!f[(u+m)%ye];)m++;a[u]=(f[(u-d+ye)%ye]*m+f[(u+m)%ye]*d)/(d+m)}}return Object.assign(a,{hits:h})}function vw(n,e){let t=n.attributes.position,i=n.index.array,s=a=>[t.getX(a),t.getY(a),t.getZ(a)].map(l=>Math.round(l*1e5)).join(),r=new Map;for(let a=0;a<i.length;a+=3)for(let l=0;l<3;l++){let c=i[a+l],h=i[a+(l+1)%3],f=[s(c),s(h)].sort().join("/");r.set(f,r.has(f)?null:[c,h])}let o=[];for(let a of r.values())if(a){let[l,c]=a.map(h=>[t.getX(h),t.getY(h),t.getZ(h)]);if(e(l)&&e(c))for(let h=0;h<4;h++)o.push(l.map((f,u)=>f+(c[u]-f)*h/4))}return o}var ki=(n,e=1)=>{for(;e--;)n=n.map((t,i)=>Math.max(t,(n[(i+ye-1)%ye]+n[(i+1)%ye])/2));return n};function sn(n,e,{jitter:t=0}={}){let i=[],s=[],r=[],o=e.length,a=ye+1;for(let[l,[c,h]]of e.entries())for(let f=0;f<=ye;f++){let u=f%ye,d=u/ye*2*Math.PI,m=(typeof h=="number"?h:h[u])*(1+t*(ah(l*ye+u)-.5)),_=c+t*.02*(ah(l*ye+u+911)-.5);for(let g of"xyz")i.push(n.o[g]+n.a[g]*_+n.u[g]*m*Math.sin(d)+n.v[g]*m*Math.cos(d));s.push(f/ye,1-l/(o-1))}for(let l=0;l<o-1;l++)for(let c=0;c<ye;c++){let h=l*a+c,f=h+1,u=h+a,d=u+1;r.push(h,u,f,f,u,d)}return{p:i,uv:s,index:r}}function $f(n,e,t=0){let i={o:n,a:new H(0,1,0),u:new H(1,0,0),v:new H(0,0,1)};return sn(i,Array.from({length:10},(s,r)=>{let o=Math.PI*r/9;return[e*Math.cos(o),e*Math.sin(o)+1e-4]}),{jitter:t})}var mo=n=>{let e={p:[],uv:[],index:[]};for(let t of n){let i=e.p.length/3;e.p.push(...t.p),e.uv.push(...t.uv),e.index.push(...t.index.map(s=>s+i))}return e};function l0(n,e){let t=bw(n,e),{s:i,hips:s,joint:r}=t,o=new H(0,1,0),a=new H(1,0,0),l=new H(0,0,1),c=s.z,h={o:new H(0,0,c),a:o,u:a,v:l},f=[e.top,e.bottom].filter(Boolean),u=(w,C)=>Math.abs(t.armOf(w,C))<.35,d=[e.head,e.hair].filter(Boolean),m={o:new H(0,0,r("Head").z+.02*i/.16),a:o,u:a,v:l},_=(w,C=0)=>ki($n(f,h,w,u)).map(A=>A+C),g=w=>{let C=ki($n(d,m,w),2),A=Math.max(C[ye/4],C[3*ye/4]);return C.map(E=>Math.min(E,A*1.38))},p=(w,C=0)=>{let A=g(w);if(w>P.brow){let E=g(P.brow);A=A.map((I,R)=>Math.max(I,E[R]))}return A.map(E=>E+C)},y=r("LeftEye").y,M=Math.max(...d.map(w=>{let C=w.geometry.attributes.position,A=-9;for(let E=0;E<C.count;E++)A=Math.max(A,C.getY(E));return A})),b=(w,C,A,E,I)=>sn(w,[[C-E/2,A],[C-E/2,A.map(R=>R+I)],[C+E/2,A.map(R=>R+I)],[C+E/2,A]]),S=(w,C,A,E,I=.12)=>sn(w,Array.from({length:8},(R,N)=>{let L=2*Math.PI*N/7;return[C-E*Math.cos(L),A.map(D=>D+E*.55-E*Math.sin(L)*1)]}),{jitter:I}),v=(w,C)=>{let A=r(w+"ForeArm"),E=C?A.clone().sub(r(w+"Arm")):r(w+"Hand").sub(A),I=E.length();E.normalize();let R=new H(0,0,1).addScaledVector(E,-E.z).normalize(),N=new H().crossVectors(E,R);return{frame:{o:A,a:E,u:N,v:R},long:I,sign:w==="Left"?1:-1}},x=w=>{for(let C of[0,1]){let{frame:A,long:E,sign:I}=v(w,C),R=(U,O)=>t.armOf(U,O)*I>.6,N=U=>ki($n([e.top],A,U,R)),L=C?-.8*E:0,D=C?0:E;for(;D>L&&$n([e.top],A,D,R).hits<.7*ye;)D-=.03*E;if(D>L||C)return{frame:A,long:E,end:D,ringAt:N,short:!!C}}},T=w=>t.top-w*i,P={...t,at:T,waist:zi(r("Spine").y,t.hem+.25*i,t.top),eye:y,scalp:M,torso:h,skull:m,belt:(w=P.waist,C=.24*i,A=.05*i)=>({...b(h,w,_(w,.012*i),C,A),rule:"near"}),buckle(w=P.waist,C=.16*i,A=.17*i){let E=_(w)[0]+.075*i,I=c+E,R=.045*i,N=(L,D,U,O)=>({p:[L,U,I,D,U,I,D,O,I,L,O,I],uv:[0,0,1,0,1,1,0,1],index:[0,1,2,0,2,3]});return{...mo([N(-C,C,w+A-R,w+A),N(-C,C,w-A,w-A+R),N(-C,-C+R,w-A+R,w+A-R),N(C-R,C,w-A+R,w+A-R)]),rule:"near"}},widths(){let C=t.hem,A=t.top-.75*i,E=Array.from({length:25},(I,R)=>{let N=_(C+(A-C)*R/24);return Math.max(N[ye/4],N[3*ye/4])*1.02});return I=>{let R=zi((I-C)/(A-C),0,1)*24,N=Math.min(23,Math.floor(R));return E[N]+(E[N+1]-E[N])*(R-N)}},skirt(w,C,A,E=9,I=!1){let R=[],N=null;for(let L=0;L<E;L++){let D=L/(E-1),U=re.lerp(w,C,D),O=_(U,I?i*.012+Math.min(.043*i,.03*(w-U)):.055*i),B=R[0]?.[1],F=ki(O,3);B&&(F=F.map((G,V)=>Math.max(G,B[V]+A*(w-U),N[V]))),R.push([U,F]),N=F}return{...sn(h,R.map(([L,D],U)=>[L,D.map((O,B)=>O+.035*i*(U/(E-1))**1.5*Math.sin(B/ye*2*Math.PI*10))])),rule:"skirt",y0:w,y1:C}},lap(w){let C=$n([...f,e.body],h,w,u),A=P.hug??=_(P.hips.y);return ki(C,3).map((E,I)=>Math.max(E+.05*i,.93*A[I]))},party(w,C,A=14){let E=P.skirt(P.waist,w,C,A),I=E.p.slice(),R=ye+1;for(let N=0;N<A;N++){let L=E.p[3*N*R+1],D=P.lap(L);for(let U=0;U<=ye;U++){let O=3*(N*R+U),B=E.p[O],F=E.p[O+2]-c,G=Math.min(1,D[U%ye]/Math.hypot(B,F));I[O]=B*G,I[O+2]=c+F*G}}return{...E,tight:I}},partyFur(w,C,A){let E=P.party(w,C),I=13*(ye+1),R=N=>Float32Array.from({length:ye},(L,D)=>Math.hypot(N[3*(I+D)],N[3*(I+D)+2]-c));return{...S(h,w,R(E.p),A),tight:S(h,w,R(E.tight),A*.8).p,rule:"skirt",y0:P.waist,y1:w}},hemFur:(w,C,A,E=.12*i)=>{let I=P.skirt(A,w,C),R=new Float32Array(ye),N=(ye+1)*8;for(let L=0;L<ye;L++)R[L]=Math.hypot(I.p[3*(N+L)],I.p[3*(N+L)+2]-c);return{...S(h,w,R,E),rule:"skirt",y0:A,y1:w}},cuff:(w,C=.13*i)=>{let{frame:A,end:E,ringAt:I}=x(w),R=E-C*.6;return{...S(A,R,I(R),C),rule:"near"}},band:(w,C=.12*i,A=.12*i)=>{let{frame:E,end:I,ringAt:R,short:N}=x(w),L=I-(N?A*.7:C);return{...b(E,L,R(L).map(D=>D+.01*i),A,.035*i),rule:"near"}},bell(w,C=.75*i){let{frame:A,long:E,end:I,ringAt:R}=x(w),N=Math.min(-.1*E,I-.3*E),L=new H(0,-1,0).addScaledVector(A.a,A.a.y).normalize(),D=L.dot(A.u),U=L.dot(A.v),O=[];for(let B=0;B<8;B++){let F=B/7,G=re.lerp(N,I-.02*i,F),V=R(G);O.push([G,V.map((W,Y)=>{let J=Y/ye*2*Math.PI,j=Math.max(0,Math.sin(J)*D+Math.cos(J)*U);return W+.03*i+C*F*j**3+.08*i*F})])}return{...sn(A,O),rule:"near"}},wrist(w,C=.52,A=.9,E=.03*i){let{frame:I,long:R,sign:N}=v(w,0),L=(O,B)=>t.armOf(O,B)*N>.6,D=[],U=.03*i;for(let O=0;O<6;O++){let B=O/5,F=ki($n([e.body],I,re.lerp(C,A,B)*R,L));D.push([re.lerp(C,A,B)*R,F.map(G=>G+E+.035*i*(1-B)**2)])}return{...sn(I,[[D[0][0],D[0][1].map(O=>O-U)],...D,[D[5][0],D[5][1].map(O=>O-U)]]),rule:"skin"}},rim:(w=.13*i)=>P.collar(w,c,C=>C[1]>P.waist+.3*i),crown(w=.12*i,C=.045*i){let A=P.over(),E=ki($n(d,A,0),2).map(N=>N+.012*i),I=b(A,0,E,w,C),R=[];for(let N=0;N<I.index.length;N+=6){let L=(N/6%ye+.5)/ye*2*Math.PI;Math.cos(L)>-.12&&R.push(...I.index.slice(N,N+6))}return{...I,index:R,rule:"head"}},over(){let w=new H(0,-.16,1).normalize();return{o:new H(0,y,m.o.z+.12*i),a:w,u:a,v:new H().crossVectors(w,a).normalize()}},bow(w=.42*i){let C=P.over(),A=ki($n(d,C,0),2)[0]+.09*i;return P.loops(C.o.clone().addScaledVector(C.v,A).addScaledVector(C.a,.05*i),C,w,"head")},loops(w,C,A,E,I=.16){let R=[$f(w.clone().addScaledVector(C.a,.12*A),.226*A)];for(let N of[-1,1]){let L=new H(N,I,0).normalize(),D=C.a,U=new H().crossVectors(L,D).multiplyScalar(-N).normalize();R.push(sn({o:w,a:L,u:D,v:U},Array.from({length:9},(O,B)=>{let F=B/8,G=A*(.13+.44*Math.min(1,F*1.25)**.8),V=A*(.1+.2*Math.sin(Math.PI*Math.min(1,F*.95)));return[A*F*1.02,Float32Array.from({length:ye},(W,Y)=>{let J=Y/ye*2*Math.PI;return(1/Math.hypot(Math.sin(J)/V,Math.cos(J)/G)*(1-.1*(1-F)*Math.cos(6*J))+1e-4)*(B===8?.12:1)})]})))}return{...mo(R),rule:E}},throat(){let w=r("Neck"),C=r("Head").sub(w),A=C.length(),E=C.divideScalar(A),I=l.clone().addScaledVector(E,-E.z).normalize();return{o:w,a:E,u:a,v:I,long:A}},choker(w,C=.03*i){let A=P.throat(),E=.42*A.long,I=L=>ki($n([e.body,e.head],A,L,u),2),R=[-.5,0,.5].map(L=>I(E+L*w)),N=R[1].map((L,D)=>Math.max(L,R[0][D]*.94,R[2][D])+.02*i);return{...sn(A,[[E-w/2,N],[E-w/2,N.map(L=>L+C*1.5)],[E+w/2,N.map(L=>L+C)],[E+w/2,N]]),rule:"throat"}},tie(w=.27*i){let C=P.throat(),A=.36*C.long,E=ki($n([e.body,e.head],C,A,u),2)[0]+.1*i;return P.loops(C.o.clone().addScaledVector(C.a,A).addScaledVector(C.v,E),{a:C.v},w,"throat",0)},bunny(w=1.5*i){let C=P.over(),A=$n(d,C,0),E=[];for(let I of[-1,1]){let R=I*.42,N=C.o.clone().addScaledVector(C.v,A[(Math.round(R/(2*Math.PI)*ye)+ye)%ye]*Math.cos(R)-.03*i).addScaledVector(a,Math.sin(R)*A[0]),L=new H(I*.2,1,-.06).normalize(),D=l.clone().addScaledVector(L,-L.z).normalize(),U=new H().crossVectors(L,D),O=sn({o:N,a:L,u:U,v:D},Array.from({length:14},(B,F)=>{let G=F/13,V=i*(.07+.2*Math.sin(Math.PI*G**.8)**.8)*(F===13?.1:1);return[G*w,Float32Array.from({length:ye},(W,Y)=>{let J=Y/ye*2*Math.PI,j=Math.cos(J);return V*(.22+.78*Math.abs(Math.sin(J))**1.6)*(j>0?.8:1)+1e-4})]}));for(let B=0;B<O.p.length;B+=3){let F=zi((O.p[B+1]-N.y)/w,0,1);O.p[B+2]-=.16*w*F*F,O.p[B]+=I*.07*w*F*F}E.push(O)}return{...mo(E),rule:"head"}},collar(w=.16*i,C=r("Neck").z,A=E=>Math.abs(E[0])<.8*i&&E[1]>r("Neck").y-.9*i){let E=new H(0,0,C),I=new Float32Array(ye),R=new Float32Array(ye),N=new Float32Array(ye);for(let[F,G,V]of vw(e.top.geometry,A)){let W=Math.round(Math.atan2(F,V-E.z)/(2*Math.PI)*ye+ye)%ye;I[W]+=Math.hypot(F,V-E.z),R[W]+=G,N[W]++}for(let F=0;F<ye;F++)N[F]&&(I[F]/=N[F],R[F]/=N[F]);let L=F=>{let G=F.slice();for(let V=0;V<ye;V++)if(!N[V]){let W=1,Y=1;for(;!N[(V-W+ye)%ye]&&W<ye;)W++;for(;!N[(V+Y)%ye]&&Y<ye;)Y++;G[V]=(F[(V-W+ye)%ye]*Y+F[(V+Y)%ye]*W)/(W+Y)}return G},D=L(I),U=L(R),O=[];for(let F=0;F<8;F++){let G=2*Math.PI*F/7;O.push([-w*.8*Math.cos(G)+w*.25,D.map(V=>V+w*.45-w*.8*Math.sin(G))])}let B=sn({o:E,a:o,u:a,v:l},O,{jitter:.05});for(let F=0;F<O.length;F++)for(let G=0;G<=ye;G++)B.p[3*(F*(ye+1)+G)+1]+=(U[(G+ye-1)%ye]+2*U[G%ye]+U[(G+1)%ye])/4;return{...B,rule:"near"}},cape(w,C=1){let I=[],R=[],N=[],L=e.top.geometry.attributes,D=W=>{let Y=-9,J=0;for(let j=0;j<L.position.count;j++)Math.abs(L.position.getX(j)-W)<.16*i&&L.position.getY(j)>Y&&(Y=L.position.getY(j),J=L.position.getZ(j));return[Y,J]},U=[...f,e.hair].filter(Boolean),O=W=>{let Y=9;for(let J of U){let j=J.geometry.attributes;for(let ie=0;ie<j.position.count;ie++)Math.abs(j.position.getY(ie)-W)<.12*i&&Math.abs(j.position.getX(ie))<.9*i&&u(j,ie)&&(Y=Math.min(Y,j.position.getZ(ie)))}return Y},B=t.top,F=B-.3*i,G=0,V=Array.from({length:16},(W,Y)=>{if(!Y)return 0;let J=re.lerp(F,F-w,(Y-1)/14),j=O(J);return G=Y===1?j:Math.min(G,j===9?G:j),G-.07*i});for(let W=0;W<16;W++)for(let Y=0;Y<15;Y++){let J=Y/14*2-1,j=W?(W-1)/14:0,ie=J*i*(.86+.32*j)*C;if(W)I.push(ie,F-w*j-.12*i*J*J*(1-j),V[W]+.22*i*J*J*(1-j)-.1*i*j+.05*i*j*Math.cos(J*13));else{let[le,te]=D(ie*.9);I.push(ie*.9,le+.02*i,te+.05*i)}R.push(Y/14,1-W/15)}for(let W=0;W<15;W++)for(let Y=0;Y<14;Y++){let J=W*15+Y;N.push(J,J+1,J+15,J+1,J+15+1,J+15)}return{p:I,uv:R,index:N,rule:"chest",hinge:{bone:"Spine2",y:F,z:V[1],drop:w}}},tail(w=2.1*i){let C=t.hem+.35*i,A=_(C)[ye/2],E=new H(0,C,c-A*.92),I=new H(0,-.86,-.5).normalize(),R=a,N=new H().crossVectors(I,R),L=Array.from({length:12},(D,U)=>{let O=U/11;return[O*w,i*(.09+.24*Math.sin(Math.PI*Math.min(1,O*1.02))**.8*(1-.25*O))*(U===11?.05:1)]});return{...sn({o:E,a:I,u:R,v:N},L,{jitter:.08}),rule:"hips",hinge:{bone:"Hips",y:C,z:E.z,drop:w*.86,wag:.22}}},wings(w=2.7*i){let C=[],A=P.back(1.15)-.12*i,E=T(1.05);for(let I of[-1,1])for(let R=0;R<2;R++)for(let N=0;N<9-R;N++){let L=N/(8-R),D=re.lerp(1.12,-1.05,L),U=w*(R?.5:.95)*(1-.42*L),O=.27*i*(R?.9:1.1),B=6,F=[],G=[],V=[],W=I*(.16+.5*(1-L))*i,Y=E+(.7-.95*L)*i,J=Math.cos(D)*I,j=Math.sin(D);for(let ie=0;ie<=B;ie++){let le=ie/B,te=O*Math.sin(Math.PI*Math.min(1,.18+le*.82))**.7;for(let he of[-1,0,1])F.push(W+J*U*le-j*te*he,Y+j*U*le+J*te*he,A-.025*i*N-.3*i*le*le-(R?.1*i:0)-(he?0:.04*i)),G.push(he*.5+.5,le)}for(let ie=0;ie<B;ie++)for(let le=0;le<2;le++){let te=ie*3+le;V.push(te,te+1,te+3,te+1,te+4,te+3)}C.push({p:F,uv:G,index:V})}return{...mo(C),rule:"chest"}},back:w=>{let C=$n(f,h,T(w),u);return c-C[ye/2]},pack(){let w=P.back(1.1),C=T(1.25),A=.55*i,E=.68*i,I=.42*i,R=[[-E,.001],[-E,.93],[-E*.93,1],[E*.93,1],[E,.93],[E,.001]],N=Array.from({length:ye},(L,D)=>{let U=D/ye*2*Math.PI,O=Math.sin(U),B=Math.cos(U),F=(Math.abs(O)**5+Math.abs(B)**5)**(-1/5);return Math.hypot(O*F*A,B*F*I/2)});return{...sn({o:new H(0,C,w-I/2+.02*i),a:o,u:a,v:l},R.map(([L,D])=>[L,Float32Array.from(N,U=>U*D)])),rule:"chest"}},brow:y+.27*i,dome(w,C,{shrink:A=0,extra:E=.075*i,point:I=0}={}){let R=p(w,E),N=Math.max(M+.05*i,w+C),L=[[w,R]];for(let D=1;D<=9;D++){let U=D/9,O=w+(N-w)*(I?U:Math.sin(U*Math.PI/2)),B=g(Math.min(O,M-.02*i)).map(G=>G+E),F=I?(1-U)**I:Math.max(0,1-U**2.6)**.5;L.push([O,D===9?1e-4:R.map((G,V)=>O<M-.02*i?Math.max(G*F*(1-A*U),B[V]):G*F)])}return{...sn(m,L),rule:"head",top:N}},headband:(w,C,A=.05*i,E=.03*i)=>({...b(m,w,p(w,E),C,A),rule:"head"}),headFur:(w,C=.13*i)=>({...S(m,w,p(w,0),C),rule:"head"}),brim(w,C,A){let E=p(w,.03*i),I=[];for(let N=0;N<5;N++){let L=N/4;I.push([w,E.map((D,U)=>D+C*L)])}let R=sn(m,I);for(let N=0;N<5;N++)for(let L=0;L<=ye;L++)R.p[3*(N*(ye+1)+L)+1]+=A(L/ye*2*Math.PI,N/4);return{...R,rule:"head"}},tricorn(w,C){let A=p(w,.03*i),E=[],I=N=>(.5-.5*Math.cos(3*N/ye*2*Math.PI))**.8;for(let N=0;N<7;N++){let L=N/6;E.push([w,A.map((D,U)=>D+C*L*(1-.72*I(U)))])}let R=sn(m,E);for(let N=0;N<7;N++)for(let L=0;L<=ye;L++){let D=N/6;R.p[3*(N*(ye+1)+L)+1]+=i*(.2*D*D+.72*D*I(L))}return{...R,rule:"head"}},puff(w,C){let A=p(w,.03*i),E=[];for(let I=0;I<=10;I++){let R=I/10,N=1+.42*Math.sin(Math.PI*Math.min(1,R*1.05))**.8;E.push([w+C*R,I===10?1e-4:A.map((L,D)=>L*N*(R>.75?Math.sqrt(Math.max(.02,1-((R-.75)/.25)**2)):1)*(1+.045*Math.sin(D/ye*2*Math.PI*8)*R))])}return{...sn(m,E),rule:"head"}},droop(w,C,A){for(let E=0;E<w.p.length;E+=3){let I=Math.max(0,(w.p[E+1]-C)/(w.top-C));w.p[E]+=A*I*I,w.p[E+1]-=A*.62*I**3,w.p[E+2]-=A*.25*I*I}return w},ball:(w,C,A,E,I=0,R="head")=>({...$f(new H(w,C,A),E,I),rule:R}),ears(){let w=[];for(let C of[-1,1]){let A=M-.16*i,E=new H(C*.38*i,A,m.o.z+.02*i),I=new H(C*.28,1,.05).normalize(),R=new H(1,0,0).addScaledVector(I,-I.x).normalize(),N=new H().crossVectors(R,I);w.push(sn({o:E,a:I,u:R,v:N},Array.from({length:6},(L,D)=>{let U=D/5;return[.55*i*U,Float32Array.from({length:ye},(O,B)=>{let F=B/ye*2*Math.PI;return i*(.24*Math.abs(Math.sin(F))+.09)*(1-U)**.75*(Math.cos(F)>0?.75:1)+1e-4})]})))}return{...mo(w),rule:"head"}},halo(){let w=.62*i,C=.05*i,A={o:new H(0,M+.38*i,m.o.z),a:o,u:a,v:l};return{...sn(A,Array.from({length:9},(E,I)=>{let R=2*Math.PI*I/8;return[C*Math.sin(R),w+C*Math.cos(R)]})),rule:"head"}},plume(w,C){let A=[],E=Math.max(M+.05*i,w+C)-w,I=p(w,.04*i)[ye/2];for(let R=0;R<9;R++){let N=re.lerp(.5,-1.25,R/8);A.push($f(new H(0,w+(E+.1*i)*Math.cos(N),m.o.z+(I+.06*i)*Math.sin(N)),.16*i*(1-.3*Math.abs(R/8-.4)),.25))}return{...mo(A),rule:"head"}}};return P}function Sw(n,e,t){let i=n.p.length/3,s=new Uint16Array(4*i),r=new Float32Array(4*i),{index:o}=e,a={head:"Head",chest:"Spine2",hips:"Hips",throat:"Neck"}[n.rule],l=(n.rule==="skin"?t.body:t.top).geometry.attributes,c=n.rule==="skin"?null:t.bottom?.geometry.attributes;for(let h=0;h<i;h++){let f=n.p[3*h],u=n.p[3*h+1],d=n.p[3*h+2];if(a){s[4*h]=o.get(a),r[4*h]=1;continue}let m=1/0,_,g=0;for(let S of n.rule==="skirt"?[l]:[l,c])if(S)for(let v=0;v<S.position.count;v++){let x=(S.position.getX(v)-f)**2+(S.position.getY(v)-u)**2+(S.position.getZ(v)-d)**2;x<m&&(m=x,_=S,g=v)}let p=new Map,y=(S,v)=>{v>0&&p.set(S,(p.get(S)||0)+v)};if(n.rule==="skirt"){let S=zi((n.y0-u)/(n.y0-Math.min(n.y1,e.hips.y-.9*e.s)),0,1),v=Qn(d,e.hips.z-.2*e.s,e.hips.z+.35*e.s),x=(.72+.26*v)*Qn(S,.22-.12*v,.95-.4*v),T=.55*(n.wide||1)*e.s,P=Qn(f,-T,T),w=e.joint("LeftLeg").y,C=.8*Qn(w-u,-.12*e.s,.7*e.s),A=n.close?1-Qn(e.hem-u,-.15*e.s,.35*e.s):1-Qn(S,0,.3);for(let E=0;E<4;E++)y(_.skinIndex.getComponent(g,E),_.skinWeight.getComponent(g,E)*A);y(o.get("Hips"),(1-A)*(1-x));for(let[E,I]of[["Left",P],["Right",1-P]])y(o.get(E+"UpLeg"),(1-A)*x*I*(1-C)),y(o.get(E+"Leg"),(1-A)*x*I*C)}else for(let S=0;S<4;S++)y(_.skinIndex.getComponent(g,S),_.skinWeight.getComponent(g,S));let M=[...p].sort((S,v)=>v[1]-S[1]).slice(0,4),b=M.reduce((S,[,v])=>S+v,0);M.forEach(([S,v],x)=>{s[4*h+x]=S,r[4*h+x]=v/b})}return[s,r]}var Qf=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function u0({pattern:n,main:e,second:t}){let[i,s]=[e,t].map(o=>{let a=new Ne(o).getHex();return[a>>16,a>>8&255,a&255]}),r=e0[n];return(o,a)=>{let l=r(o,a);return[0,1,2].map(c=>i[c]+(s[c]-i[c])*l)}}var f0=.42,c0={arm:4,leg:6},d0=(n,e)=>e*Math.asin(zi(n/e,-1,1));function ww(n,e,t,i){let s=n.geometry,{position:r,uv:o,normal:a}=s.attributes,l=s.index.array,c=!!t.legs||t.leg,h=i>1024?300:150,f=Qf(i,i),u=f.getContext("2d"),d=u.createImageData(i,i),m=d.data,_=t.pattern&&u0(t),g=c||_?[]:[t.front,t.back||t.front].map(A=>{let E=Qf(3*h,Math.ceil(e.length*h)+4),I=E.getContext("2d",{willReadFrequently:!0});return I.fillStyle=t.base,I.fillRect(0,0,E.width,E.height),I.scale(h,h),I.translate(1.5,0),I.lineCap=I.lineJoin="round",A(I,e.length),I.getImageData(0,0,E.width,E.height)}),p=A=>{let E=new Ne(A).getHex();return[E>>16,E>>8&255,E&255]},y=_?[]:(c?t.legs:t.sleeve).map(([A,E])=>[A,p(E)]),M=A=>{let E=y[0][1];for(let[I,R]of y)A>=I&&(E=R);return E},b=e.joint("LeftFoot").y,S=e.joint("LeftUpLeg").x,v=["Left","Right"].map(A=>{let E=e.joint(A+"Arm"),I=e.joint(A+"Hand").sub(E),R=I.length();return[E,I.divideScalar(R*R),R]}),x=_&&!c?["Left","Right"].map(A=>{let E=e.joint(A+"ForeArm");return[[e.joint(A+"Arm"),E],[E,e.joint(A+"Hand")]].map(([I,R])=>{let N=R.clone().sub(I),L=N.length();N.divideScalar(L);let D=new H(0,0,1).addScaledVector(N,-N.z).normalize();return{a:I,d:N,long:L,v:D,u:new H().crossVectors(N,D)}})}):null,T=_&&!c?e.widths():null,P=new H,w=Array.from({length:r.count},(A,E)=>{let I=r.getX(E),R=r.getY(E),N=r.getZ(E),L=c?0:e.armOf(s.attributes,E),[D,U]=v[L<0?1:0];return[I,R,a.getZ(E),c?(e.hips.y-R)/(e.hips.y-b):P.set(I,R,N).sub(D).dot(U),Math.abs(L),N]});for(let A=0;A<l.length;A+=3){let[E,I,R]=[l[A],l[A+1],l[A+2]],N=o.getX(E)*i,L=o.getY(E)*i,D=o.getX(I)*i,U=o.getY(I)*i,O=o.getX(R)*i,B=o.getY(R)*i,F=(D-N)*(B-L)-(O-N)*(U-L);if(Math.abs(F)<1e-6)continue;let G=2.5*Math.max(Math.hypot(D-N,U-L),Math.hypot(O-D,B-U),Math.hypot(N-O,L-B))/Math.abs(F),V=w[E][2]+w[I][2]+w[R][2]<0?1:0;for(let W=Math.max(0,Math.floor(Math.min(L,U,B))-2);W<=Math.min(i-1,Math.max(L,U,B)+2);W++)for(let Y=Math.max(0,Math.floor(Math.min(N,D,O))-2);Y<=Math.min(i-1,Math.max(N,D,O)+2);Y++){let J=((Y+.5-N)*(B-L)-(O-N)*(W+.5-L))/F,j=((D-N)*(W+.5-L)-(Y+.5-N)*(U-L))/F,ie=1-J-j;if(ie<-G||J<-G||j<-G)continue;let le=4*(W*i+Y),te=ie>=0&&J>=0&&j>=0;if(m[le+3]===255&&!te)continue;let he=ve=>ie*w[E][ve]+J*w[I][ve]+j*w[R][ve],me;if(_){let ve=he(0),pe=he(1),He=he(5),Oe=f0*e.s,yt,_t,bt;if(c)yt=Math.atan2(ve-Math.sign(ve)*S,He-e.hips.z)/(2*Math.PI)*c0.leg,_t=(e.hips.y-pe)/Oe,bt=(he(3)-t.end)*(e.hips.y-b);else if(he(4)>.5){let[It,Gt]=x[ve<0?1:0],K=It,Nt=P.set(ve,pe,He).sub(It.a).dot(It.d),pt=0;Nt>It.long&&(K=Gt,pt=It.long,Nt=Math.max(0,P.set(ve,pe,He).sub(Gt.a).dot(Gt.d))),yt=Math.atan2(P.dot(K.u),P.dot(K.v))/(2*Math.PI)*c0.arm,_t=(pt+Nt)/Oe,bt=(he(3)-t.sleeve)*v[0][2]}else yt=d0(ve,T(pe))/Oe,_t=(e.waist-pe)/Oe,bt=t.hem-pe;me=_(yt,_t),bt>-.011*e.s/.16&&bt<9&&(me=me.map(It=>It*(bt>-.0085*e.s/.16?.9:.66)))}else if(c||he(4)>.5)me=M(he(3));else{let ve=g[V],pe=zi(Math.round((he(0)/e.s*(V?-1:1)+1.5)*h),0,ve.width-1),He=zi(Math.round((e.top-he(1))/e.s*h),0,ve.height-1),Oe=4*(He*ve.width+pe);me=[ve.data[Oe],ve.data[Oe+1],ve.data[Oe+2]]}let ge=.965+.05*ah(le)+.012*((Y+W)%4<2?1:-1);for(let ve=0;ve<3;ve++)m[le+ve]=me[ve]*ge;m[le+3]=te?255:254}}for(let A=3;A<m.length;A+=4)m[A]=255;u.putImageData(d,0,0);let C=new Yn(f);return C.colorSpace=mt,C.flipY=!1,C.anisotropy=4,C}function h0(n,e=512,t=256){let i=Qf(e,t),s=i.getContext("2d");n(s,e,t);let r=new Yn(i);return r.colorSpace=mt,r.anisotropy=4,r}var Tw={cloth:{roughness:.84},fur:{roughness:1},leather:{roughness:.55},metal:{roughness:.32,metalness:.75},glow:{roughness:.5,emissiveIntensity:.8}};function us(n,e,t,{small:i=!1,draft:s=!1}={}){let r=l0(n,t),o=[t.top,t.bottom].map(T=>T?.geometry.index),{skeleton:a,bindMatrix:l}=t.top,c=[],h=[],f=s?512:i?1024:2048;for(let[T,P]of[[t.top,e.top],[t.bottom,e.legs&&(e.legs.pattern?e.legs:{legs:e.legs})]])if(T&&P){let w=ww(T,r,P,P.front||P.pattern&&!P.leg?f:Math.min(f,1024));c.push(w),Object.assign(T.material,{map:w}),T.material.color.set(16777215),P.metal&&Object.assign(T.material,{metalness:P.metal,roughness:.5}),T.material.needsUpdate=!0}t.shoes&&e.shoes&&(t.shoes.material.color.set(e.shoes),t.shoes.material.map=null,t.shoes.material.needsUpdate=!0);let u=e.extras.map(({make:T,color:P,kind:w="cloth",draw:C,cloth:A,size:E,name:I})=>{let R=T(r),N=new st,[L,D]=Sw(R,r,t);N.setIndex(R.index),N.setAttribute("position",new ft(R.p,3)),N.setAttribute("uv",new ft(R.uv,2)),N.setAttribute("skinIndex",new Re(L,4)),N.setAttribute("skinWeight",new Re(D,4)),N.setAttribute("normal",new Re(new Float32Array(R.p.length),3));let U=Fn(new At({side:ut,color:C||A?"#ffffff":P,...Tw[w]}));if(w==="glow"&&U.emissive.set(P),A){let F=A(),G=u0(F),V=f0*r.s,W=F.long/V,Y=R.p.length/6,J=Math.floor(Y/(ye+1))*(ye+1),j=0;for(let te=0;te<ye;te++)j+=Math.hypot(R.p[3*(J+te)],R.p[3*(J+te)+2]-r.hips.z)/ye;let ie=2*Math.round(Math.PI*j/V),le=te=>F.wide?d0(F.wide*Math.sin(2*Math.PI*te),F.wide)/V:te*ie;U.color.set("#ffffff"),U.map=h0((te,he,me)=>{let ge=te.createImageData(he,me),ve=ge.data;for(let pe=0,He=0;pe<me;pe++)for(let Oe=0;Oe<he;Oe++,He+=4){let yt=G(le(Oe/he),F.from/V+(pe+.5)/me*W),_t=(1-pe/me)*F.long,bt=(.965+.05*ah(He)+.012*((Oe+pe)%4<2?1:-1))*(_t<.0085*r.s/.16?.9:_t<.011*r.s/.16?.66:1);ve[He]=yt[0]*bt,ve[He+1]=yt[1]*bt,ve[He+2]=yt[2]*bt,ve[He+3]=255}te.putImageData(ge,0,0)},...E.map(te=>s?te/2:te)),U.map.wrapS=Tn,c.push(U.map)}C&&(U.map=h0(C),c.push(U.map));let O=new zt(N,U);O.name="mesh_costume-"+I,O.frustumCulled=!1,O.bind(a,l);let B={mesh:O,make:T,part:R,rest:Float32Array.from(R.p),swing:R.hinge&&{x:0,z:0,vx:0,vz:0}};return m(B),h.push(O),B}),d=u.find(T=>T.part.rule==="skirt"&&!T.part.tight&&T.part.index.length>ye*18*3)?.part;if(d){for(let[T,P,w]of[[t.top,-9,d.y0-.1*r.s],[e.cut?null:t.bottom,d.y1<r.joint("LeftLeg").y-.5*r.s?d.y1-.15*r.s:d.y1+.2*r.s,9]])if(T){let C=T.geometry,A=C.attributes.position,E=C.index.array,I=[];for(let R=0;R<E.length;R+=3)[0,1,2].every(L=>{let D=A.getY(E[R+L]);return D>P&&D<w&&Math.abs(r.armOf(C.attributes,E[R+L]))<.35})||I.push(E[R],E[R+1],E[R+2]);C.setIndex(new Re(new E.constructor(I),1))}}function m({mesh:T}){Qt(T.geometry),Aw(T.geometry),on(T.geometry)}let _=new Ae,g=new Ae,p=new H,y=new H,M=new Map,b=!0,S=T=>(M.has(T)||M.set(T,new Ae().setFromRotationMatrix(new ke().extractRotation(a.boneInverses[r.index.get(T)]))),M.get(T)),v=T=>{let[P,w]=["Hips",T+"UpLeg"].map(C=>{let A=a.bones[r.index.get(C)];return A.updateWorldMatrix(!0,!1),A.getWorldQuaternion(new Ae).multiply(S(C))});return p.set(0,-1,0).applyQuaternion(P.invert().multiply(w)),Qn(Math.atan2(p.z,-p.y),.12,.95)};function x(T){let P=v("Left"),w=v("Right");if(Math.abs(P-(T.l??0))+Math.abs(w-(T.r??0))<.002)return;T.l=P,T.r=w;let C=T.mesh.geometry.attributes.position,A=C.array,E=T.rest,I=T.part.tight,R=.35*r.s,N=Math.max(P,w);for(let L=0;L<A.length;L+=3){let D=Qn(E[L],-R,R),U=Qn(E[L+2]-r.hips.z,-.5*r.s,.2*r.s),O=Math.max(w+(P-w)*D,.75*N)*U;for(let V=L;V<L+3;V++)A[V]=E[V]+O*(I[V]-E[V]);let B=Math.min(P,w)*U*(1-Qn(Math.abs(E[L]),.3*r.s,.75*r.s)),F=T.part.y0-T.part.y1,G=(T.part.y0-E[L+1])/F;A[L+2]-=B*(1.25*r.s*Qn(G,.62,1)+.12*r.s*Qn(G,.3,.6))}C.needsUpdate=!0,m(T)}return{meshes:h,textures:c,kit:()=>r,refit(){let T=[t.top,t.bottom].map((P,w)=>{let C=P?.geometry.index;return P?.geometry.setIndex(o[w]),C});r=l0(n,t),M.clear(),b=!0;for(let P of u)P.l=P.r=0,P.part=P.make(r),P.rest.set(P.part.p),P.mesh.geometry.attributes.position.array.set(P.rest),P.mesh.geometry.attributes.position.needsUpdate=!0,m(P);[t.top,t.bottom].forEach((P,w)=>P?.geometry.setIndex(T[w]))},flow(T){for(let P of u)P.part.tight&&x(P);for(let P of u)if(P.swing){let{hinge:w}=P.part,C=P.swing,A=a.bones[r.index.get(w.bone)];A.updateWorldMatrix(!0,!1),A.getWorldQuaternion(g);let E=A.getWorldScale(y).x;y.setFromMatrixPosition(A.matrixWorld).divideScalar(E),_.copy(g).multiply(S(w.bone)).invert(),p.set(0,-1,0);let I=0;if(T>0&&C.last){let F=y.clone().sub(C.last).divideScalar(T).clampLength(0,3);I=F.length(),p.addScaledVector(F,-.42)}C.air=T>0?(C.air||0)+(I-(C.air||0))*Math.min(1,T*4):0,C.last=(C.last||new H).copy(y),p.applyQuaternion(_);let R=Math.min(.5,.75*C.air)*(.8+.2*Math.sin((C.time||0)*9)),N=Math.max(.15,-p.y),L=zi(Math.max(0,Math.atan2(-p.z,N))+R,0,1.25),D=zi(Math.atan2(p.x,N),-.6,.6);if(!(T>0)||T>.2)C.x=L,C.z=D,C.vx=C.vz=0,C.time=0;else{C.time=(C.time||0)+T;let F=w.wag?w.wag*Math.sin(C.time*5):0,G=Math.ceil(T*90),V=T/G;for(let W=0;W<G;W++)C.vx+=((L-C.x)*46-C.vx*7)*V,C.vz+=((D+F-C.z)*46-C.vz*7)*V,C.x+=C.vx*V,C.z+=C.vz*V;C.x=zi(C.x,-.02,1.3)}if(Math.abs(C.x-(C.sx??9))+Math.abs(C.z-(C.sz??9))<8e-4)continue;C.sx=C.x,C.sz=C.z;let U=P.mesh.geometry.attributes.position,O=U.array,B=P.rest;for(let F=0;F<O.length;F+=3){let G=w.y-B[F+1];if(G<=0){O[F]=B[F],O[F+1]=B[F+1],O[F+2]=B[F+2];continue}let V=Math.min(1,.7+.9*G/w.drop),W=C.x*V,Y=C.z*V,J=B[F+2]-w.z,j=G*Math.cos(W),ie=-G*Math.sin(W)+J;O[F]=B[F]+j*Math.sin(Y),O[F+1]=w.y-j*Math.cos(Y),O[F+2]=w.z+ie}U.needsUpdate=!0,m(P)}},play(T,P,w){let C=T-this.time;C<0&&P>0&&(C+=P),this.time=T,!(w&&C===0&&!b)&&(b=!1,this.flow(w&&C>0&&C<=.2?C:0))},rest(){for(let T of u)T.part.tight&&(T.l||T.r)&&(T.l=T.r=0,T.mesh.geometry.attributes.position.array.set(T.rest),T.mesh.geometry.attributes.position.needsUpdate=!0,m(T));for(let T of u)T.swing&&(T.mesh.geometry.attributes.position.array.set(T.rest),T.mesh.geometry.attributes.position.needsUpdate=!0,T.swing.sx=9,m(T))},dispose(){for(let T of c)T.dispose();for(let T of h)T.geometry.dispose(),T.material.dispose()}}}function Aw(n){let{position:e,normal:t}=n.attributes,i=n.userData.twins??=(()=>{let s=new Map,r=[];for(let o=0;o<e.count;o++){let a=[e.getX(o),e.getY(o),e.getZ(o)].map(l=>Math.round(l*2e5)).join();s.has(a)?r.push([s.get(a),o]):s.set(a,o)}return r})();for(let[s,r]of i){let o=t.getX(s)+t.getX(r),a=t.getY(s)+t.getY(r),l=t.getZ(s)+t.getZ(r),c=Math.hypot(o,a,l)||1;t.setXYZ(s,o/c,a/c,l/c)}for(let[s,r]of i)t.setXYZ(r,t.getX(s),t.getY(s),t.getZ(s));t.needsUpdate=!0}var Ew="body,sweater-print,jeans-straight,sneakers-white";async function m0(n,e,t,i){let s=e.id+e.suffix,r=n.sliders,{model:o}=n,{parts:a,deltas:l,stride:c,seam:h}=Xf(await pn(s+".costume"),s,r,Ew),f=o.getObjectByName("mesh_body"),u=o.getObjectByName("mesh_head").geometry.attributes;if(h.some(([,A])=>A>=u.position.count))throw Error("Wrong head");for(let A of[...o.children])(i?/^mesh_(tee-|leggings-|base-shorts|shorts-|jeans-)/:/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-|sneakers-)/).test(A.name)&&(A.removeFromParent(),(n.unworn??=new Set).add(A.geometry));let d=A=>Fn(new At({side:ut,roughness:A})),m=[f.material,d(.84),d(.86),d(.6)];if(i)return Rw(n,e,{parts:a,deltas:l,stride:c,controls:r,old:f,materials:m,design:i});let _=a.map((A,E)=>{let I=A.geo=new st,{index:R,p:N,normal:L,uv:D,bone:U,weight:O}=A;I.setIndex(new Re(R,1)),I.setAttribute("position",new Re(N.slice(),3)),I.setAttribute("normal",new Re(L.slice(),3)),cr(I,N,L),I.setAttribute("uv",new Re(D,2)),I.setAttribute("skinIndex",new Re(new Uint16Array(U),4)),I.setAttribute("skinWeight",new Re(O,4,!0));let B=new zt(I,m[E]);return B.name="mesh_"+A.id,B.frustumCulled=!1,B.bind(f.skeleton,f.bindMatrix),o.add(B),n.addSurface(B),B}),[g,p,y,M]=_,b=g.geometry.attributes;for(let[A,E]of h)for(let I of["skinIndex","skinWeight"])for(let R=0;R<4;R++)b[I].setComponent(A,R,u[I].getComponent(E,R));let S=A=>[0,1,2].map(E=>Math.round(u.position.getComponent(A,E)*2e4)).join(),v=new Map;for(let[A,E]of h)(v.get(S(E))??v.set(S(E),[]).get(S(E))).push([1,3*A]);for(let A=0;A<u.position.count;A++)v.get(S(A))?.push([0,3*A]);let x=[...v.values()],T=n.fit,P=n.dispose,w,C;n.fit=A=>{T(A);let E=JSON.stringify([A,n.portrait]);if(E===w)return;w=E,A=Cs(A);let I=[],R=1+(A.height||0)*75e-5;r.forEach((N,L)=>{let D=A[N];D&&I.push([(2*L+ +(D>0))*c,Math.abs(D)/2e6])});for(let{geo:N,p:L,start:D}of a){let U=N.attributes.position;if(Is(U.array,L,l,D,I,R),U===b.position)for(let[O,B]of h)U.copyAt(O,u.position,B);U.needsUpdate=!0,Qt(N),on(N),U===b.position&&Fi(x,u.normal.array,b.normal.array)}hr(p.geometry,y.geometry,R),C?.refit(),n.refreshSeat()},n.fit({}),C=us(n,xi[t],{top:p,bottom:y,shoes:M,body:g,head:o.getObjectByName("mesh_head"),hair:o.children.find(A=>A.name.startsWith("mesh_hair-"))},{small:!!e.suffix});for(let A of C.meshes)o.add(A),n.addSurface(A);return n.costume=C,n.dispose=()=>{for(let A of C.textures)A.dispose();P()},n}function p0(n,e,t){let{position:i,normal:s}=n.attributes;if(e)for(let r=0;r<i.count;r++){let o=e*t[r]*(s.getX(r)*i.getX(r)<0&&t.legs?.3:1);i.setXYZ(r,i.getX(r)+o*s.getX(r),i.getY(r)+.4*o*s.getY(r),i.getZ(r)+o*s.getZ(r))}}var ed=re.smoothstep;function Rw(n,e,{parts:t,deltas:i,stride:s,controls:r,old:o,materials:a,design:l}){let{model:c}=n,{skeleton:h,bindMatrix:f}=o,u=new Map(h.bones.map((U,O)=>[U.name,O])),d=t.slice(0,3).map(U=>{let O=U.geo=new st,{index:B,p:F,normal:G,uv:V,bone:W,weight:Y}=U;return O.setIndex(new Re(B,1)),O.setAttribute("position",new Re(F.slice(),3)),O.setAttribute("normal",new Re(G.slice(),3)),cr(O,F,G),O.setAttribute("uv",new Re(V,2)),O.setAttribute("skinIndex",new Re(new Uint16Array(W),4)),O.setAttribute("skinWeight",new Re(Y,4,!0)),O}),m=(U,O)=>{let B=new zt(U,a[O]);return B.name="mesh_"+t[O].id,B.frustumCulled=!1,B.bind(h,f),c.add(B),n.addSurface(B),B},_=c.children.find(U=>U.name.startsWith("mesh_sneakers-")),g=o.geometry.index,p=[null,d[1],d[2]],y=U=>new H().setFromMatrixPosition(h.boneInverses[u.get(U)].clone().invert()),M=h.bones.map(U=>{for(let O=U;O;O=O.parent){let B=/^(Left|Right)(Arm|ForeArm|Hand)/.exec(O.name);if(B)return B[1]==="Left"?1:-1}return 0});function b(U){let{position:O,skinIndex:B,skinWeight:F}=U.attributes,G=new H,V=y("Hips").y,W=y("LeftFoot").y,Y=["Left","Right"].map(J=>{let j=y(J+"Arm"),ie=y(J+"Hand").sub(j);return[j,ie.divideScalar(ie.lengthSq())]});return Array.from({length:O.count},(J,j)=>{let ie=0;for(let he=0;he<4;he++)ie+=M[B.getComponent(j,he)]*F.getComponent(j,he);let[le,te]=Y[ie<0?1:0];return{arm:Math.abs(ie)>.5?G.fromBufferAttribute(O,j).sub(le).dot(te):-1,leg:(V-O.getY(j))/(V-W),y:O.getY(j)}})}let S=n.fit,v=n.applyStyle,x=n.dispose,T=U=>1+(U.height||0)*75e-5,P={},w,C,A=[],E=[],I,R,N;function L(){let U=[],O=T(P);r.forEach((j,ie)=>{let le=P[j];le&&U.push([(2*ie+ +(le>0))*s,Math.abs(le)/2e6])});for(let{geo:j,p:ie,start:le}of t.slice(1,3))Is(j.attributes.position.array,ie,i,le,U,O),j.attributes.position.needsUpdate=!0,Qt(j),on(j);let[,B,F]=p,G=B.boundingBox.max.y,V=F.boundingBox.max.y,W=[b(B),b(F)],Y=W[0].map(j=>j.arm>=0?ed(j.arm,.08,.32):ed(G-j.y,.12*O,.36*O)),J=W[1].map(j=>ed(V-j.y,.02*O,.2*O));J.legs=!0,p0(B,.03*R.loose*O,Y),p0(F,.022*R.loose*O,J),R.loose&&(Qt(B),Qt(F),on(B),on(F)),hr(B,F,O)}function D(U,O){for(let pe of[...A,...I?.meshes||[]])pe.removeFromParent(),n.removeSurface(pe),pe.geometry.dispose();I?.dispose(),A=[],R=t0(U),L();let[,B,F]=p,{sleeve:G,hem:V,legs:W}=R.cut,Y=b(B),J=b(F),j=V==null||V>=1?null:re.lerp(F.boundingBox.max.y-.03*T(P),B.boundingBox.min.y,V);E=[Aa(B,[Y.map(pe=>pe.arm<0?.5:G-pe.arm),...j==null?[]:[Y.map(pe=>pe.arm<0?pe.y-j:1)]]),Aa(F,[J.map(pe=>W-pe.leg)])],A=E.map((pe,He)=>m(pe.geo,He+1));let ie=b(o.geometry),le=g.array,te=[],he=Math.min(G,1),me=Math.min(W,.99),ge=pe=>{let He=ie[pe];return He.arm>.02?He.arm<he-.09:He.arm<0&&He.leg>.02&&He.leg<me-.09};for(let pe=0;pe<le.length;pe+=3)ge(le[pe])&&ge(le[pe+1])&&ge(le[pe+2])||te.push(le[pe],le[pe+1],le[pe+2]);N=new Re(new le.constructor(te),1),o.geometry.setIndex(N),_.material.color.set(U.shoes);let ve={...R,shoes:null,top:{...R.top,sleeve:G,hem:j??-9},legs:{...R.legs,leg:!0,end:W}};I=us(n,ve,{top:A[0],bottom:A[1],shoes:_,body:o,head:c.getObjectByName("mesh_head"),hair:c.children.find(pe=>pe.name.startsWith("mesh_hair-"))},{small:!!e.suffix,draft:O});for(let pe of I.meshes)c.add(pe),n.addSurface(pe);n.costume=I,n.refreshSeat()}return n.fit=U=>{o.geometry.setIndex(g),S(U),N&&o.geometry.setIndex(N);let O=JSON.stringify([U,n.portrait]);if(O!==w&&(w=O,P=Cs(U),!!R)){L();for(let B of E)B.follow();I.refit(),n.refreshSeat()}},n.applyStyle=U=>{v(U);let O=JSON.stringify([U.design,!!n.draft]);!U.design||O===C||(C=O,D(U.design,!!n.draft))},n.dispose=()=>{for(let U of I?.textures||[])U.dispose();for(let U of p)U?.dispose();x()},n.designed=!0,n.fit({}),n.applyStyle({design:l}),n}function g0(n,e,{small:t=!1}={}){let{model:i}=n,s=R=>i.children.find(N=>N.name.startsWith("mesh_"+R)),r=s("body"),o=s("base-top"),a=s("shorts-denim"),l=s("sneakers-"),c=o.geometry,{bones:h,boneInverses:f}=r.skeleton,d=(R=>new H().setFromMatrixPosition(f[h.findIndex(N=>N.name===R)].clone().invert()))("LeftArm"),m=d.x,_=h.map(R=>{for(let N=R;N;N=N.parent)if(/^(Left|Right)(Arm|ForeArm|Hand)/.test(N.name))return 1;return 0}),g=(R,N)=>d.y-e.edge*m+.1*m*re.smoothstep(N,0,.5*m)*(1-.45*Math.exp(-((R/(.16*m))**2))),p=R=>{let N=R.attributes.position;return Array.from({length:N.count},(L,D)=>g(N.getX(D),N.getZ(D))-N.getY(D))},y=Aa(c,[p(c)]);o.geometry=y.geo;let M=r.geometry,b=M.attributes.position,S=p(M),v=c.boundingBox.min.y+.1,x=n.wholeSkin,T=[],P=R=>{let N=0;for(let L=0;L<4;L++)N+=_[M.attributes.skinIndex.getComponent(R,L)]*M.attributes.skinWeight.getComponent(R,L);return N<.12&&S[R]>.045&&b.getY(R)>v};for(let R=0;R<x.length;R+=3)P(x[R])&&P(x[R+1])&&P(x[R+2])||T.push(x[R],x[R+1],x[R+2]);M.setIndex(new Re(new x.constructor(T),1));let w=us(n,{...e,cut:!0},{top:o,bottom:a,shoes:l,body:r,head:s("head"),hair:s("hair-")},{small:t});for(let R of w.meshes)i.add(R),n.addSurface(R);n.costume=w;let C=n.fit,A=n.applyStyle,E=n.dispose,I;return n.fit=R=>{C(R);let N=JSON.stringify([R,n.portrait]);N!==I&&(I=N,y.follow(),w.refit(),n.refreshSeat())},n.applyStyle=R=>{A(R),o.material.color.set(16777215),a.material.color.set(e.under)},n.dispose=()=>{for(let R of w.textures)R.dispose();c.dispose(),E()},n.applyStyle({}),n.fit({}),n}var Ca=19158,Ia=13380,M0=1e4;function b0(n,e){let t=()=>{throw Error("Invalid "+e)},i=n.subarray(0,65536).indexOf(10);i<=0&&t();let s=JSON.parse(new TextDecoder().decode(n.subarray(0,i)));s?.version!==1&&t();let r=i+1;return{meta:s,fail:t,done:()=>r===n.length||t(),take(o,a){let l=o.BYTES_PER_ELEMENT*a;(!Number.isSafeInteger(a)||a<0||r+l>n.length)&&t();let c=new o(Uint8Array.from(n.subarray(r,r+l)).buffer);return r+=l,c}}}var v0=(n,e)=>{for(let t=0;t<e.length;t+=4)if(e[t]+e[t+1]+e[t+2]+e[t+3]!==65535)return!1;return n.every(t=>t<112)};function Cw(n,e,t){let{meta:i,fail:s,take:r,done:o}=b0(n,"figure");(i.id!==e||i.vertices!==Ca||i.controls?.join()!==t.join()||i.skins?.length!==2)&&s();let a=3*Ca,l=u=>{let d=r(Uint8Array,2*a);for(let m=0,_=0;m<3;m++){let g=0;for(let p=m;p<a;p+=3,_++)g+=(d[_]|d[a+_]<<8)<<16>>16,u[p]=g}return u},c=l(new Float32Array(a)).map(u=>u/M0),h=i.skins.map(({vertices:u,indices:d,seam:m})=>{let _={index:r(Uint16Array,d),owner:r(Uint16Array,u),uv:r(Float32Array,2*u),bone:r(Uint8Array,4*u),weight:r(Uint16Array,4*u),seam:m};return(d%3||_.index.some(g=>g>=u)||_.owner.some(g=>g>=Ia)||!v0(_.bone,_.weight)||!(m?.length>=20)||m.some(([g])=>!(g>=0&&g<u)))&&s(),_}),f=new Int16Array(2*t.length*a);for(let u=0;u<2*t.length;u++)l(f.subarray(u*a,(u+1)*a));return o(),{base:c,skins:h,deltas:f,stride:a}}var Iw=7e4,Pw=new Set(["top","bottom","dress","shoes","hat","mask","gloves"]);function lh(n,e){let{meta:t,fail:i,take:s,done:r}=b0(n,"outfit"),o=f=>typeof f=="string"&&f.length<200;(t.id!==e||!Array.isArray(t.parts)||!t.parts.length||t.parts.length>12)&&i(),(!o(t.label)||!Array.isArray(t.credits)||t.credits.some(f=>![f.name,f.author,f.license].every(o)))&&i();let a=s(Uint16Array,t.hidden),l=s(Uint16Array,t.pressed);[a,l].some(f=>f.some(u=>u>=Ia))&&i();let c=t.parts.map(f=>{let{points:u,vertices:d,indices:m}=f;(!o(f.name)||!/^[\w.-]+$/.test(f.name)||!Pw.has(f.slot)||!(u>2)||!(d>=u)||d>65535||!(m>0)||m%3||m>3*Iw)&&i(),(f.scale?.length!==3||f.scale.some(([g,p,y])=>!(g>=0&&g<Ca&&p>=0&&p<Ca&&y>=0&&y<9)))&&i(),f.color!=null&&!/^#[0-9a-f]{6}$/i.test(f.color)&&i();let _={...f,on:s(Uint16Array,3*u),share:s(Float32Array,3*u),offset:s(Float32Array,3*u),bone:s(Uint8Array,4*u),weight:s(Uint16Array,4*u),owner:s(Uint16Array,d),uv:s(Float32Array,2*d),index:s(Uint16Array,m)};return(_.on.some(g=>g>=Ca)||_.owner.some(g=>g>=u)||_.index.some(g=>g>=d)||!v0(_.bone,_.weight)||![_.share,_.offset,_.uv].every(g=>g.every(Number.isFinite)))&&i(),_}),h=c.map(f=>({map:f.map&&s(Uint8Array,f.map),normal:f.normal&&s(Uint8Array,f.normal)}));return r(),{meta:t,hidden:a,pressed:l,parts:c,images:h}}function Lw({on:n,share:e,offset:t,scale:i},s,r=new Float32Array(n.length)){let o=i.map(([a,l,c],h)=>c?Math.abs(s[3*a+h]-s[3*l+h])/c:1);for(let a=0;a<n.length;a+=3)for(let l=0;l<3;l++)r[a+l]=s[3*n[a]+l]*e[a]+s[3*n[a+1]+l]*e[a+1]+s[3*n[a+2]+l]*e[a+2]+t[a+l]*o[l];return r}function x0(n,e,t,i,s){s.fill(0);for(let r=0;r<t.length;r+=3){let o=3*e[t[r]],a=3*e[t[r+1]],l=3*e[t[r+2]],c=n[a]-n[o],h=n[a+1]-n[o+1],f=n[a+2]-n[o+2],u=n[l]-n[o],d=n[l+1]-n[o+1],m=n[l+2]-n[o+2],_=h*m-f*d,g=f*u-c*m,p=c*d-h*u;for(let y of[o,a,l])s[y]+=_,s[y+1]+=g,s[y+2]+=p}for(let r=0;r<e.length;r++){let o=3*e[r],a=Math.hypot(s[o],s[o+1],s[o+2])||1;i[3*r]=s[o]/a,i[3*r+1]=s[o+1]/a,i[3*r+2]=s[o+2]/a}}async function y0(n,e,t){let i={colorSpaceConversion:"none",premultiplyAlpha:"none"},s=await createImageBitmap(new Blob([n],{type:"image/webp"}),i);if(s.width>e){let o=await createImageBitmap(s,{...i,resizeWidth:e,resizeHeight:e,resizeQuality:"high"});s.close(),s=o}let r=new Ht(s);return r.flipY=!1,r.wrapS=r.wrapT=Tn,r.anisotropy=4,t&&(r.colorSpace=mt),r.needsUpdate=!0,r}var _0=(n,e,t)=>{let i=new n.constructor(t.length*e);for(let s=0;s<t.length;s++)for(let r=0;r<e;r++)i[e*s+r]=n[e*t[s]+r];return i};function Nw(n,e){let t=0,i=0;for(let a=0;a<n.length;a+=3)t+=n[a],i+=n[a+2];t/=n.length/3,i/=n.length/3;let s=24,r=new Float32Array(s).fill(1/0),o=(a,l)=>(Math.round(Math.atan2(a-t,l-i)/Math.PI*s/2)+s)%s;for(let a=0;a<n.length;a+=3){let l=o(n[a],n[a+2]);r[l]=Math.min(r[l],n[a+1])}return Uint8Array.from({length:e.length/3},(a,l)=>+(e[3*l+1]<r[o(e[3*l],e[3*l+2])]+.012))}async function td(n,e,t,i=[]){let{model:s,sliders:r}=n,o=!!e.suffix,a=W=>s.children.find(Y=>Y.name.startsWith("mesh_"+W)),{base:l,skins:c,deltas:h,stride:f}=Cw(await pn(e.id+".figure"),e.id,r),u=a("body"),d=a("head"),m=a("hair-"),_=d.geometry.attributes,g=c[o?1:0],{skeleton:p,bindMatrix:y}=u;if(g.seam.some(([,W])=>!(W<_.position.count)))throw Error("Wrong head");let M=await Promise.all(t.parts.map(async(W,Y)=>{let{map:J,normal:j}=t.images[Y];return{map:J?await y0(J,o?512:1024,!0):null,normalMap:j&&!o?await y0(j,1024):null}})),b=t.parts.some(W=>W.slot==="shoes");for(let W of[...s.children])(/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-)/.test(W.name)||b&&/^mesh_sneakers-/.test(W.name))&&(W.removeFromParent(),(n.unworn??=new Set).add(W.geometry));let S=(W,{index:Y,owner:J,uv:j,bone:ie,weight:le},te)=>{let he=new st;he.setIndex(new Re(Y,1)),he.setAttribute("position",new Re(new Float32Array(3*J.length),3)),he.setAttribute("normal",new Re(new Float32Array(3*J.length),3)),he.setAttribute("uv",new Re(j,2)),he.setAttribute("skinIndex",new Re(new Uint16Array(ie),4)),he.setAttribute("skinWeight",new Re(le,4,!0));let me=new zt(he,te);return me.name=W,me.frustumCulled=!1,me.bind(p,y),s.add(me),n.addSurface(me),me},v=new Uint8Array(Ia),x=new Uint8Array(Ia),T=[];for(let W of t.hidden)v[W]=1;for(let W of t.pressed)x[W]=1;for(let W=0;W<g.index.length;W+=3){let Y=[0,1,2].map(J=>g.index[W+J]);Y.every(J=>v[g.owner[J]])||T.push(...Y)}let P=S("mesh_body",g,u.material),w=new Re(Uint16Array.from(T),1),C=t.parts.map((W,Y)=>{let J=Fn(new At({side:ut,color:W.color||"#ffffff",roughness:W.roughness??.85,metalness:W.metalness??0,...M[Y],alphaTest:W.alpha?.4:0})),j=S("mesh_"+(W.slot==="shoes"?"shoes-":"wear-")+W.name,{index:W.index,owner:W.owner,uv:W.uv,bone:_0(W.bone,4,W.owner),weight:_0(W.weight,4,W.owner)},J);return{p:W,mesh:j,points:new Float32Array(W.on.length),sums:new Float32Array(W.on.length)}}),A=P.geometry.attributes,E=W=>[0,1,2].map(Y=>Math.round(_.position.getComponent(W,Y)*2e4)).join(),I=new Map;for(let[W,Y]of g.seam)for(let J of["skinIndex","skinWeight"])for(let j=0;j<4;j++)A[J].setComponent(W,j,_[J].getComponent(Y,j));for(let[W,Y]of g.seam)(I.get(E(Y))??I.set(E(Y),[]).get(E(Y))).push([1,3*W]);for(let W=0;W<_.position.count;W++)I.get(E(W))?.push([0,3*W]);let R=[...I.values()],N=new Float32Array(f),L=new Float32Array(3*Ia),D=n.fit,U=n.dispose,O=C.find(W=>W.p.slot==="hat"),B=m?.geometry.index,F,G;n.fit=W=>{D(W);let Y=JSON.stringify([W,n.portrait]);if(Y===F)return;F=Y,W=Cs(W);let J=[],j=1+(W.height||0)*75e-5;r.forEach((te,he)=>{let me=W[te];me&&J.push([(2*he+ +(me>0))*f,Math.abs(me)/(100*M0)])}),Is(N,l,h,0,J,j);let ie=A.position.array,le=A.normal.array;x0(N,g.owner,g.index,le,L),g.owner.forEach((te,he)=>{let me=x[te]*.004;for(let ge=0;ge<3;ge++)ie[3*he+ge]=N[3*te+ge]-me*le[3*he+ge]});for(let[te,he]of g.seam)A.position.copyAt(te,_.position,he);Fi(R,_.normal.array,le),A.position.needsUpdate=A.normal.needsUpdate=!0,on(P.geometry);for(let te of C){let he=te.mesh.geometry,{position:me,normal:ge}=he.attributes;Lw(te.p,N,te.points),te.p.owner.forEach((ve,pe)=>{for(let He=0;He<3;He++)me.array[3*pe+He]=te.points[3*ve+He]}),x0(te.points,te.p.owner,te.p.index,ge.array,te.sums),me.needsUpdate=ge.needsUpdate=!0,on(he)}if(m&&O){let te=Nw(O.points,m.geometry.attributes.position.array),he=B.array,me=[];for(let ge=0;ge<he.length;ge+=3)te[he[ge]]&&te[he[ge+1]]&&te[he[ge+2]]&&me.push(he[ge],he[ge+1],he[ge+2]);m.geometry.setIndex(new Re(new he.constructor(me),1))}G?.refit(),n.refreshSeat()},m&&t.meta.hair==="none"&&(m.visible=!1),n.fit({}),P.geometry.setIndex(w);let V=(...W)=>C.find(Y=>W.includes(Y.p.slot))?.mesh;G=us(n,{extras:i},{top:V("top","dress"),bottom:V("bottom"),body:P,head:d,hair:m},{small:o});for(let W of G.meshes)s.add(W),n.addSurface(W);return n.costume=G,n.wearing=t.meta,n.dispose=()=>{for(let W of G.textures)W.dispose();U()},n}var Uw=()=>typeof location<"u"&&["127.0.0.1","localhost"].includes(location.hostname),Dw=Uw()?"library/":"https://buicongnguyen.github.io/human-studio-outfits/",Fw=/^library:([a-z0-9][a-z0-9-]{0,39})$/,Ow=8e6,T0=n=>Fw.exec(typeof n=="string"?n:"")?.[1]??null;var S0;var Bw=async()=>{try{return await caches.open("outfits")}catch{return null}},nd=n=>Dw+n+".outfit";async function w0(n,e){let t=await n.arrayBuffer();if(t.byteLength>Ow)throw Error("Outfit too large");let i=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());return[lh(i,e),t]}async function A0(n,e){let t=c=>{let h=c.meta.family;if(h!=="both"&&h!==e)throw Error("Outfit for another character");return c},i=await Bw(),s=await i?.match(nd(n)).catch(()=>null),r=S0&&(await S0.catch(()=>[])).find(c=>c.id===n);if(s&&(!r||s.headers.get("x-hash")===r.hash))try{return t((await w0(s,n))[0])}catch(c){if(c.message==="Outfit for another character")throw c}let o=await fetch(nd(n)+(r?"?v="+r.hash.slice(0,8):""));if(!o.ok)throw Error("Outfit "+n);let[a,l]=await w0(o,n);try{await i?.put(nd(n),new Response(l,{headers:{"content-type":"application/octet-stream","x-hash":r?.hash||""}}))}catch{}return t(a)}function kw(n,e,t,i,s,{gap:r=.0015,deep:o=.016}={}){let a=(p,y)=>new H(p[3*y],p[3*y+1],p[3*y+2]),l=new ui,c=new H,h=[];for(let p=0;p<i.length;p+=3){let y=[0,1,2].map(b=>a(t,i[p+b])),M=y[0].clone().add(y[1]).add(y[2]).divideScalar(3);h.push({t:y,mid:M,size:Math.max(...y.map(b=>b.distanceTo(M)))+.03})}let f=({x:p,y,z:M})=>{let b=y-s.y,S=Math.abs(p-s.x)<.078;return b>.025||S&&(b>.008||b>-.055&&M<s.z-.012)},u=new Map,d=p=>{let y=p.toArray().map(b=>Math.round(b*1e5)).join();if(u.has(y))return u.get(y);let M=null;if(f(p)){l.direction.copy(p).sub(s).normalize(),l.origin.copy(p).addScaledVector(l.direction,-o);for(let{t:b,mid:S,size:v}of h){if(S.distanceToSquared(p)>v*v||!l.intersectTriangle(...b,!1,c))continue;let x=c.distanceTo(l.origin)-o;x<.03&&(M===null||x>M)&&(M=x)}}return u.set(y,M),M},m=new Map,_=p=>[0,1,2].map(y=>Math.round(n[3*p+y]*1e5)).join();for(let p=0;p<e.length;p+=3){let y=[e[p],e[p+1],e[p+2]],[M,b,S]=y.map(x=>a(n,x)),v=0;for(let x of[M,b,S,M.clone().lerp(b,.5),b.clone().lerp(S,.5),S.clone().lerp(M,.5),M.clone().add(b).add(S).divideScalar(3)]){let T=d(x);T!==null&&(v=Math.max(v,r-T))}v&&y.forEach((x,T)=>{d([M,b,S][T])!==null&&m.set(_(x),Math.max(m.get(_(x))||0,v))})}let g=new Float32Array(n.length);for(let p=0;p<n.length/3;p++){let y=m.get(_(p));if(!y)continue;let M=a(n,p).sub(s).normalize().multiplyScalar(-y);g.set(M.toArray(),3*p)}return g}function E0(n,e){if(!e?.suffix||e.family!=="male"||!n.moveParts)return;let t=a=>n.model.children.find(l=>l.name.startsWith(a))?.geometry,i=t("mesh_head"),s=t("mesh_hair-short"),r=t("mesh_eyes");if(!i||!s||!r)return;let o=r.boundingBox.getCenter(new H);o.x=0,o.z-=.09,n.moveParts({head:kw(i.attributes.position.array,i.index.array,s.attributes.position.array,s.index.array,o)})}var id=re.smoothstep,R0=n=>{let e=Math.sin(n*91.7+11.3)*24634.6345;return e-Math.floor(e)},sd=(n,e)=>{n=(n-Math.floor(n))*e;let t=Math.floor(n),i=n-t;return re.lerp(R0(t+e),R0((t+1)%e+e),i*i*(3-2*i))},zw=n=>id(.4*sd(n,61)+.6*sd(n,227),.5,.68);function C0(n){let{material:e}=n,t=e.map,i=t?.image;if(!i?.data)return null;let{width:s,height:r,data:o}=i,{position:a,uv:l}=n.geometry.attributes,c=n.geometry.index.array,h=new rn().setFromBufferAttribute(a),f=h.getCenter(new H),u=/long/.test(n.name),d=y=>(u?Math.atan2(a.getX(y),a.getZ(y)-f.z):Math.atan2(a.getX(y),a.getY(y)-(h.max.y*.35+h.min.y*.65)))/(2*Math.PI),m={},_=y=>m[y]??=(()=>{let M=new Uint8Array(s*r);for(let b=0;b<c.length;b+=3){let S=[c[b],c[b+1],c[b+2]],[v,x,T]=S,P=l.getX(v)*s,w=l.getY(v)*r,C=l.getX(x)*s,A=l.getY(x)*r,E=l.getX(T)*s,I=l.getY(T)*r,R=(C-P)*(I-w)-(E-P)*(A-w);if(Math.abs(R)<1e-6)continue;let N=S.map(d);for(let D=1;D<3;D++)N[D]+=Math.round(N[0]-N[D]);let L=S.map(D=>(a.getY(D)-h.min.y)/(h.max.y-h.min.y));for(let D=Math.max(0,Math.floor(Math.min(w,A,I))-1);D<=Math.min(r-1,Math.max(w,A,I)+1);D++)for(let U=Math.max(0,Math.floor(Math.min(P,C,E))-1);U<=Math.min(s-1,Math.max(P,C,E)+1);U++){let O=((U+.5-P)*(I-w)-(E-P)*(D+.5-w))/R,B=((C-P)*(D+.5-w)-(U+.5-P)*(A-w))/R,F=1-O-B;if(F<-.08||O<-.08||B<-.08)continue;let G=F*N[0]+O*N[1]+B*N[2],V=F*L[0]+O*L[1]+B*L[2];M[D*s+U]=255*(y==="tips"?1-id(V+.12*(sd(G,97)-.5),.16,.5):.88*zw(G)*(1-.35*id(V,.9,1)))}}return M})(),g,p;return{paint(y,M,b){if(!y)return p=null,g&&(e.map=t,g.dispose(),g=null,e.needsUpdate=!0),b;let S=new Ne(M),v=new Ne,x=Math.max(b.r,b.g,b.b,S.r,S.g,S.b),T=[y,M,b.r,b.g,b.b].join();if(T===p)return v.setRGB(x,x,x);p=T;let P=_(y),w=[..."rgb"].map(A=>[b,S].map((E,I)=>Uint8ClampedArray.from({length:256},(R,N)=>(v.setRGB(I?(N/255)**.62:N/255,0,0,mt),v.r*=E[A]/x,Math.round(255*v.convertLinearToSRGB().r))))),C=new Uint8ClampedArray(o.length);for(let A=0,E=0;A<C.length;A+=4,E++){let I=P[E]/255;for(let R=0;R<3;R++){let N=o[A+R],L=w[R][0][N];C[A+R]=L+(w[R][1][N]-L)*I}C[A+3]=o[A+3]}return g?.dispose(),g=t.clone(),g.isDataTexture=!0,g.source=new qn({data:C,width:s,height:r}),g.needsUpdate=!0,e.map=g,e.needsUpdate=!0,v.setRGB(x,x,x)}}}var fs=(n,e,t)=>Math.min(t,Math.max(e,n)),nt=(n,e,t)=>{let i=fs((t-n)/(e-n),0,1);return i*i*(3-2*i)},xr=(n,e)=>Math.exp(-n*n-e*e);var I0=(n,e)=>Object.fromEntries(Object.entries(n).map(([t,i])=>[t,Array.isArray(i)?i.map(s=>s*e):i*e])),Hw=n=>[(1-n)**3/6,(4-6*n*n+3*n**3)/6,(1+3*n+3*n*n-3*n**3)/6,n**3/6],rd=(n,e,t,i)=>{let s=fs((n-e)/t,0,i-1),r=Math.floor(s);return Hw(s-r).map((o,a)=>[fs(r+a-1,0,i-1),o])};function Gw(n){let e=[];for(let t=0;t<13;t++)for(let i=0;i<6;i++)for(let s=0;s<5;s++){let r=i*18,o=s*43-43,a=t*15.75-81.9,l=nt(15,70,r),c=nt(-45,80,o),h=l*n.arc[t]*(.12+.88*c),f=n.arc[t]*.19*xr((a-30)/32,(r-48)/26)*c;e.push([h,f])}return(t,i,s)=>{let r=0,o=0,a=rd(Math.abs(t),0,18,6),l=rd(i,-81.9,15.75,13),c=rd(s,-43,43,5);for(let[h,f]of a)for(let[u,d]of l)for(let[m,_]of c){let[g,p]=e[(u*6+h)*5+m],y=f*d*_;r+=g*y,o+=p*y}return[Math.sign(t)*r,o]}}function P0(n){let e=Gw(n);return(t,i,s,r)=>{let o=Math.abs(t),a=Math.sign(t);if(i>=115||s<-44)return[0,0,0];let l=(1-nt(98,115,i))*nt(12,80,s),[c,h]=e(t,i,s),f=nt(80,122,s),u=xr((i-72)/16,t/34),d=xr((i-38)/15,t/22),m=xr(i/13,(o-32)/24),_=xr((i+13)/13,(o-32)/25),g=1-.96*xr(i/11,(o-32)/19),p=nt(16,45,i),y=1-nt(105,115,i),M=y*nt(-44,-5,s)*(1-nt(72,105,i)*(1-l)),b=xr((i-95)/21,o/48),S=r.startsWith("mesh_brows"),v=c*M*g;v+=f*(n.nose*t/14*d*1.22+n.mouth*t/23*u*1.45+n.eye*a*(o-32)/13*m*1.24);let x=(n.noseY*d+n.lipY*u+n.lips*(i-72)/10*u*1.2)*p*f;x+=f*m*(n.tilt*(o-32)/15+n.lid*Math.tanh(i/4)),x+=(n.brow+n.arch*(1-2*fs(Math.abs(o-34)/20,0,1)))*(S?1:_*.23*nt(2,12,-i))*f,x+=n.chin*nt(71,99,i)*l*(1-.22*nt(26,58,o));let T=h*M*g+n.tip*.45*b*l;return[v,x*y,T]}}function od(n,e=2){return .001*fs(e,0,6)*nt(.054,.099,n)}function L0(n,e,t){let i=n.attributes.position;for(let s=0;s<i.count;s++)i.setY(s,i.getY(s)+od(i.getY(s)-e,t));i.needsUpdate=!0,n.computeBoundingBox(),n.computeBoundingSphere()}function N0(n,e,t,i){let{position:s,skinIndex:r,skinWeight:o}=n.geometry.attributes,a=n.skeleton.bones.findIndex(g=>g.name==="Head"),l=n.skeleton.bones.findIndex(g=>g.name==="Neck"),c=n.skeleton.bones.findIndex(g=>g.name==="Spine2"),{center:h,spread:f,crown:u,length:d,pulled:m}=t,_=e.eye;for(let g=0;g<s.count;g++){let p=s.getX(g),y=s.getZ(g),M=s.getY(g),b=_-M,S=nt(-.032,-.096,b),v=nt(-.075,.012,b),x=!m&&d<.39,T=x?nt(0,.1,b):0,P=1-.19*T*nt(.075,.14,b),w=m?nt(-.012,-.055,b):0,C=p*(1+(f-1)*v*(m?.22:.85)+.046*w)*P+h*v,A=y+(y-.04)*(.022*S+.015*v)+T*.027*nt(-.042,.05,y),E=x?nt(d-.075,d+.02,b)*nt(.24,.17,d):0,I=C*(1-.1*E),R=A+E*.16*Math.max(0,-.02-A);if(s.setXYZ(g,re.lerp(p,I,i),M+i*(u*S+od(-b,t.lift)-.008*w*nt(.065,.108,y)),re.lerp(y,R,i)),i>0&&x){let N=_-s.getY(g),L=nt(.069,.205,N),D=nt(.155,.285,N),U=nt(.15,.23,d),O=[0,0,0];for(let F=0;F<4;F++){let G=r.getComponent(g,F);O[G===a?0:G===l?1:2]+=o.getComponent(g,F)}let B=[1-L,L*(1-D),L*D].map((F,G)=>re.lerp(F,O[G],U));r.setXYZW(g,a,l,c,0),o.setXYZW(g,...B,0)}}for(let g of[s,r,o])g.needsUpdate=!0;!m&&d<.39&&Xw(n,_,d),n.geometry.computeBoundingSphere(),n.geometry.computeBoundingBox()}function U0(n,e,t){if(e.cover<.1&&!e.pulled)return;let i=new st,s=[],r=[],o=[],a=[],l=[],c=n.model.getObjectByName("mesh_head"),h=c.skeleton,f=h.bones.findIndex(p=>p.name==="Head"),u=72,d=()=>(u=1664525*u+1013904223>>>0)/4294967296,m=e.cover<.1?0:260;for(let p=0;p<m;p++){let y=(p+d())/m,M=Math.floor(32*y),b=32*y-M,S=re.lerp(e.fringe[M],e.fringe[M+1],b);if(S<-.94)continue;let v=(y-.5)*(e.pulled?.132:.116),x=fs(-S*.065-.003+.009*d(),.01,.06),T=(d()-.5)*.004+.003*Math.sin(16*y),P=(21e-5+d()*88e-5)*(.72+.4*e.cover),w=.6+d()*.9,C=d()*.003;for(let A=0;A<=12;A++){let E=A/12,I=e.pulled?.111:.094,R=I+(x-I)*E,N=v*(.61+.39*Math.sin(E*1.57))+T*Math.sin(E*3.14)+e.center*(1-E),L=.141+(e.pulled?.004:0)-.036*(N/.068)**2-.034*((R-.028)/.07)**2+.003*Math.sin(E*3.14)+C,D=P*(.27+.73*Math.sin(E*2.75))*(1-.96*nt(.56,1,E)),U=s.length/3;for(let O of[-1,1])s.push(N+O*D,n.eye+R+od(R,e.lift),L-O*D*.25),o.push(w,w,w),a.push(f,0,0,0),l.push(1,0,0,0);A&&r.push(U-2,U,U-1,U-1,U,U+1)}}if(e.pulled)for(let[p,y]of e.curtains.entries()){if(!y)continue;let M=p?1:-1,b=h.bones.findIndex(x=>x.name==="Neck"),S=h.bones.findIndex(x=>x.name==="Spine2"),v=Math.ceil(150*fs((y-.04)/.05,.28,1));for(let x=0;x<v;x++){let T=d()*6.28,P=d(),w=.55+d()*.65,C=fs(e.lower*.08,.113,.204)*(.92+.2*d()),A=38e-5+72e-5*d(),E=.012*d(),I=.054+.019*P;for(let R=0;R<=18;R++){let N=R/18,L=-.042+(.042+C)*N,D=nt(-.015,.098,L),U=M*(I+(y*(.54+.55*P)-I)*D+.002*Math.sin(N*6+T)),O=n.eye-L,B=.013-E-.033*nt(-.046,.034,L)-.042*nt(.07,.19,L)+.002*Math.sin(T+N*7),F=A*(1-.97*nt(.65,1,N)),G=nt(.043,.14,L),V=nt(.105,.19,L),W=s.length/3;for(let Y of[-1,1])s.push(U+Y*F,O,B+Y*F*Math.sin(T)),o.push(w,w,w),a.push(f,b,S,0),l.push(1-G,G*(1-V),G*V,0);R&&r.push(W-2,W,W-1,W-1,W,W+1)}}}if(!r.length)return;for(let[p,y,M]of[["position",s,3],["color",o,3],["skinWeight",l,4]])i.setAttribute(p,new ft(y,M));i.setAttribute("skinIndex",new vs(a,4)),i.setIndex(r),i.computeVertexNormals();let _=ao(new At({color:t.color.clone().multiplyScalar(.46),vertexColors:!0,side:ut})),g=new zt(i,_);return g.name="mesh_fringe",g.frustumCulled=!1,n.model.add(g),g.bind(h,c.bindMatrix),g}function Xw(n,e,t){let i=n.geometry,s=i.attributes,r=i.index.array,o=Object.keys(s),a=Object.fromEntries(o.map(m=>[m,[]])),l=new Map,c=[],h=[],f=Array.from({length:s.position.count},(m,_)=>{let g=s.position.getX(_),p=s.position.getZ(_),y=Math.atan2(g,-p-.02),M=(S,v)=>{let x=y*S/Math.PI+v;return Math.abs(2*(x-Math.floor(x))-1)},b=.02*M(7,20.3)+.012*M(17,40.7)+.006*Math.sin(5*y+1)+.0017*Math.sin(295*g+47*p);return s.position.getY(_)-e+t+.01*nt(.006,.094,p)-.009*nt(.06,.112,Math.abs(g))-b+.012});function u(m,_=m){m>_&&([m,_]=[_,m]);let g=m===_?0:f[m]/(f[m]-f[_]);g<1e-6?_=m:g>.999999&&(m=_);let p=m*s.position.count+_;if(l.has(p))return l.get(p);let y=l.size;for(let M of o){let b=s[M];for(let S=0;S<b.itemSize;S++)a[M].push(M==="skinIndex"?b.getComponent(m,S):re.lerp(b.getComponent(m,S),b.getComponent(_,S),g))}return h.push([m,_,g]),l.set(p,y),y}for(let m=0;m<r.length;m+=3){let _=[];for(let g=0;g<3;g++){let p=r[m+g],y=r[m+(g+1)%3];f[p]>=0&&_.push(u(p)),f[p]>=0!=f[y]>=0&&_.push(u(p,y))}for(let g=2;g<_.length;g++)new Set([_[0],_[g-1],_[g]]).size===3&&c.push(_[0],_[g-1],_[g])}let d=new st;for(let m of o){let _=s[m];d.setAttribute(m,_.normalized?new ft(a[m],_.itemSize):new Re(new _.array.constructor(a[m]),_.itemSize))}d.setIndex(c),d.normalizeNormals(),n.geometry=d,n.normalizeSkinWeights(),n.trimmed={source:i,follow(){for(let m of["position","normal"]){let _=d.attributes[m];_&&h.forEach(([g,p,y],M)=>{for(let b=0;b<3;b++)_.setComponent(M,b,re.lerp(s[m].getComponent(g,b),s[m].getComponent(p,b),y))})}d.normalizeNormals()}}}var Vi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ad=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));var D0=n=>.2126*n[0]+.7152*n[1]+.0722*n[2];var Bn=(n,e,t)=>n+(e-n)*t,ld={skin:{gain:[1.299,1.393,1.492],gloss:[.0142,.008,.0071]},upper:{gain:[1.726,1.696,1.649],gloss:[.0028,.0023,.0018]},lower:{gain:[1.11,1.148,1.183],gloss:[.0117,.0115,.0101]}};function cd(n,{gain:e,gloss:t}){let i=new Ne(...n.map(s=>s/255)).convertSRGBToLinear().toArray();return new Ne(...i.map((s,r)=>Math.max(0,e[r]*s-t[r]))).convertLinearToSRGB().toArray().map(s=>255*s)}function yr(n){return n=Vi(n),n*n*(3-2*n)}function F0(n,e,t){if(!n)return 0;let{n:i,values:s}=n,r=(e+1)*(i-1)*.5,o=(t+1)*(i-1)*.5,a=Math.floor(r),l=Math.floor(o),c=l*i+a;return a<0||l<0||a>=i-1||l>=i-1?0:Bn(Bn(s[c],s[c+1],r-a),Bn(s[c+i],s[c+i+1],r-a),o-l)}function O0({skin:n},e){let t=cd(n,ld.skin),i=Math.min(1,251/Math.max(...t)),s=[237,191,166].map((r,o)=>{let a=Vi(t[o]*i/r,.08,1.55);return Uint8ClampedArray.from({length:256},(l,c)=>{let h=c*a;return h<241?h:241+14*(1-Math.exp((241-h)/14))})});return{full:s,exposure:i,table:e===1?s:s.map(r=>r.map((o,a)=>Bn(a,o,e)))}}function qw(n,e,t,i,s){if(e!==2048||t!==2048)throw Error("Unrecognized A06 skin map");let{amount:r,makeup:o,detail:a,patches:l}=s,c=i.skin,{full:h,table:f,exposure:u}=O0(i,r),d={upper:cd(i.upper,ld.upper),lower:cd(i.lower,ld.lower)},m=4*(1010*e+1716+114),_=260,g=r>0&&r<1?new Uint8ClampedArray(97*_):null;if(g)for(let y=0;y<97;y++){let M=m+y*e*4;g.set(n.subarray(M,M+_),y*_)}let p=new Uint8ClampedArray(2);for(let y=0;y<n.length;y+=4)n[y]=f[0][n[y]],n[y+1]=f[1][n[y+1]],n[y+2]=f[2][n[y+2]];for(let y=-166;y<=166;y++)for(let M=-152;M<=181;M++){let x=function(T,P,w,C){let A=yr(1-w*w-C*C);if(!A)return;let E=F0(l[T],w,C)*a*1.65;for(let I=0;I<3;I++)n[b+I]+=A*(E+r*Vi(i[P][I]-c[I],-55,55))},b=4*((1058-y)*e+1716+M),S=Math.abs(y),v=y<0?"left":"right";if(M>28&&x(v,"cheek",(S-99)/67,(M-78)/50),M<-25&&x("forehead","forehead",y/120,(M+88)/62),S<28&&M>0&&x("nose","nose",y/27,(M-47)/44),M>=114&&M<179&&S<49){let T=S/48,P=140+1.5*T,w=M<P,C=w?17+5*Math.exp(-(((S-12)/10)**2)):33,A=yr((1-(T*T+((M-P)/C)**2))/.48);if(!A)continue;let E=w?"upper":"lower",I=i[E],R=w?[189,97,86]:[215,123,110],N=F0(l[E],y/42,(M-P+(w?9:-13))/(w?9:13))*a;for(let L=0;L<3;L++){let D=d[E][L]*u-h[L][R[L]],U=(I[L]-D0(I))*.32-7,O=N+o*U;if(g){let B=g[(48-y)*_+4*(M-114)+L];p[0]=B+A*O,p[1]=h[L][B]+A*(D*.82+O),n[b+L]=Bn(p[0],p[1],r)}else n[b+L]+=A*(r*D*.82+O)}}if(o&&S>31&&S<125&&M<8&&M>-39){let T=(S-78)/41,P=M+6-10*T*T+2*T,w=yr((1-T*T)/.27)*yr(1-Math.abs(P)/4),C=yr(1-T*T-((P+10)/18)**2);for(let A=0;A<3;A++){let E=Vi(i.shadow[A]-c[A],-100,0);n[b+A]=Bn(n[b+A]+E*.54*C*o,i.liner[A],.78*w*o)}}}}function Yw(n,e,t,i,{amount:s}){if(e!==512||t!==512)throw Error("Unrecognized A06 iris map");for(let[r,o]of[[360.5,152.5],[147.5,363.5]])for(let a=-58;a<=58;a++)for(let l=-58;l<=58;l++){let c=Math.hypot(a,l),h=s*yr((c-20)/6)*yr((58-c)/7);if(!h)continue;let f=4*((o+l-.5)*e+r+a-.5),u=.3*n[f]+.6*n[f+1]+.1*n[f+2],d=Vi((u-38)*.9,-28,65);for(let m=0;m<3;m++)n[f+m]=Bn(n[f+m],i.iris[m]+d,h)}}function jw(n,e,t,i,{density:s,contrast:r,amount:o},a){let l=.76+s*.34+r*.28;for(let c=0;c<n.length;c+=4){let h=n[c];for(let f=0;f<3;f++)n[c+f]=Bn(h*a[f],i.brow[f]+.54*(h-86),o);n[c+3]*=Bn(1,l,o)}}function Zw(n,e,t,i,{amount:s},r){let o=[0,1,2].map(a=>Uint8ClampedArray.from({length:256},(l,c)=>{let h=c<140?Bn(i.root[a],i.hair[a],Vi((c-77)/63)):Bn(i.hair[a],i.shine[a],.72*Vi((c-140)/68));return Bn(c*r[a],h+.19*(c-140),s)}));for(let a=0;a<n.length;a+=4){if(!n[a+3])continue;let l=n[a];for(let c=0;c<3;c++)n[a+c]=o[c][l]}}var B0={skin:[qw,"skin cheek forehead nose upper lower liner shadow"],eyes:[Yw,"iris"],brow:[jw,"brow"],hair:[Zw,"root hair shine"]};function Jw(n,e,t,i,s){let r=n.map,o=s?.image||document.createElement("canvas"),{width:a,height:l}=r.image;s||(o.width=a,o.height=l);let c=e==="skin"&&a===1024&&l===1024,h=c?2048:a,f=c?2048:l,u=c?document.createElement("canvas"):o;c&&(u.width=u.height=2048);let d=u.getContext("2d",{willReadFrequently:!0});d.clearRect(0,0,h,f),r.isDataTexture?d.putImageData(new ImageData(r.image.data,h,f),0,0):d.drawImage(r.image,0,0,h,f);let m=d.getImageData(0,0,h,f);if(!m?.data)return null;let _=n.tint.clone().convertLinearToSRGB().toArray();if(B0[e][0](m.data,h,f,t,i,_),d.putImageData(m,0,0),c){let p=o.getContext("2d");p.clearRect(0,0,a,l),p.imageSmoothingQuality="high",p.drawImage(u,0,0,a,l),u.width=u.height=1}if(s)return s.needsUpdate=!0,s;let g=new Yn(o);for(let p of["flipY","colorSpace","wrapS","wrapT","minFilter","magFilter","channel","anisotropy"])g[p]=r[p];return g.name="Portrait "+e,g}function k0(n){let e=Object.fromEntries(Object.entries({...n.palette,...n.overrides}).map(([t,i])=>[t,ad(i)]));if(n.overrides.skin){let t=ad(n.palette.skin);for(let i of["cheek","nose","forehead"])n.overrides[i]||(e[i]=e[i].map((s,r)=>s+e.skin[r]-t[r]))}return e}function z0(n,e){let t=k0(e),{table:i}=O0(t,e.amount);return n.map((s,r)=>Vi(i[r][s]+e.amount*Vi(t.cheek[r]-t.skin[r],-55,55),1,255))}function V0(n,e){let t=k0(e),i=n.baked??={};for(let s of n.parts){let{o:r,material:o,map:a,tint:l}=s,c=/^mesh_(head|body)$/.test(r.name)?"skin":r.name==="mesh_eyes"?"eyes":r===n.hair?"hair":r.name.startsWith("mesh_brows-")?"brow":null;if(!c||!a)continue;let h=c==="eyes"&&!e.hasIris&&!e.overrides.iris,f=c==="hair"&&!e.hasHair&&!["root","hair","shine"].some(m=>e.overrides[m]);if(h||f||!e.amount&&(c!=="skin"||!e.makeup&&!e.detail)){o.map=a,o.color.copy(l);continue}let u=[e.amount,...B0[c][1].split(" ").map(m=>t[m]),...c==="skin"?[e.detail,e.makeup]:[]].join("/"),d=i[c];if(d?.look!==e||d.key!==u){let m=Jw(s,c,t,e,d?.tex);if(!m)continue;i[c]={key:u,tex:m,look:e}}o.map=i[c].tex,o.color.set(16777215)}if(n.fringe){let s=n.parts.find(a=>a.o===n.hair),r=s.material.map===s.map?0:e.amount,o=new Ne(...t.hair.map(a=>a/255)).convertSRGBToLinear();n.fringe.material.color.copy(s.tint).lerp(o,r).multiplyScalar(Bn(.46,.85,r))}}var H0={left:51,right:51,forehead:61,nose:29,upper:21,lower:21},nC="skin cheek forehead nose upper lower iris brow root hair shine liner shadow".split(" ");function Kw(n,e){if(typeof n!="string"||n.length>5600)throw Error("Invalid face fit");let t=Int8Array.from(atob(n),i=>i.charCodeAt(0));if(t.length!==e*e||t.some(i=>Math.abs(i)>8))throw Error("Invalid face fit");return t}function G0(n){let e=Object.fromEntries(Object.entries(n.look.patches).map(([t,i])=>[t,{n:H0[t],values:Kw(i,H0[t])}]));return{c:structuredClone(n.shape),hair:structuredClone(n.hair),ref:{fit:{...n.basic},colors:{...n.colors}},appearance:{...n.look,palette:{...n.look.palette},overrides:{...n.look.overrides},patches:e}}}var $w=/^mesh_(head|brows-|lashes-|tongue|teeth)/;function Qw(n,e,t,i,s,r,o,a){let l=P0(I0(s,r)),c=new Float32Array(e.length/3);for(let h=0;h<e.length;h+=3){let f=t[h]*1e3,u=(i-t[h+1])*1e3,d=t[h+2]*1e3,[m,_,g]=l(f,u,d,n);if(s.retain&&o){let p=s.retain*Math.max(nt(28,55,Math.abs(f)),nt(72,94,u),s.retainCore||0)*(1-nt(98,115,u));m+=(r*o[h]-m)*p,_+=(-r*o[h+1]-_)*p,g+=(r*o[h+2]-g)*p}if(a){let p=a[h/3];m*=p,_*=p,g*=p}if(!Number.isFinite(m+_+g))throw Error("Invalid displacement");e[h]+=m/1e3,e[h+1]-=_/1e3,e[h+2]+=g/1e3,c[h/3]=nt(0,.9,Math.hypot(m,_,g))}return c}var eT=(n,e,t,i)=>n==="mesh_head"?Vc(e,t.index.array,i,.012):null;function tT(n,e,t){Qt(n);let i=n.attributes.normal,s=new H,r=new H;for(let o=0;o<i.count;o++)t[o]?(r.fromArray(e,3*o).lerp(s.fromBufferAttribute(i,o),t[o]*.65).normalize(),i.setXYZ(o,r.x,r.y,r.z)):i.array.set(e.subarray(3*o,3*o+3),3*o)}function W0(n,e){let{c:t,hair:i,ref:s,appearance:r}=G0(e),{strength:o}=e,a=n.model.children.filter(F=>F.isMesh),l=F=>a.find(G=>F.test(G.name)),c=l(/^mesh_hair-/),h=l(/^mesh_eyes$/),f=a.filter(F=>$w.test(F.name)),u=F=>n.tint(F)??F.color.clone(),d=F=>F.geometry.attributes.position.array,m=()=>h.geometry.boundingBox.getCenter(new H),_=F=>{n.applyStyle(F?{portrait:F}:{}),n.fit({})};_();let g=m(),p=f.map(F=>d(F).slice()),y=f.map(F=>F.geometry.attributes.normal.array.slice()),M=[];t.retain&&(_(s.fit),M=f.map((F,G)=>d(F).map((V,W)=>(V-p[G][W])*1e3)));let b={},S={};f.forEach((F,G)=>{let V=F.name.slice(5),W=d(F);if(W.set(p[G]),F.geometry.attributes.normal.array.set(y[G]),!o)return;let Y=Qw(F.name,W,p[G],g.y,t,o,M[G],eT(F.name,p[G],F.geometry,g.y));tT(F.geometry,y[G],Y),b[V]=W.map((J,j)=>J-p[G][j]),S[V]=F.geometry.attributes.normal.array.slice()}),n.moveParts(b,S),_({width:0,length:0,brows:0});let v=c.name===(i.pulled?"mesh_hair-ponytail01":"mesh_hair-long01"),x=c.geometry,T=d(c).slice(),P,w,C;if(v){let F={eye:g.y,model:n.model};i.valid?(c.material.color.set(i.color).multiplyScalar(1.15),N0(c,F,i,1),P=U0(F,i,c.material)):L0(x,g.y,i.lift),C=x.attributes.position.array.map((G,V)=>G-T[V])}P&&(w=d(P).slice(),n.addSurface(P));let A=n.fit,E;n.fit=F=>{let G=JSON.stringify([F,n.portrait]);if(G===E||(E=G,A(F),!v))return;let V=1+(F.height||0)*75e-5,W=x.attributes.position;for(let J=0;J<C.length;J++)W.array[J]+=C[J]*V;c.trimmed&&c.trimmed.follow();let Y=c.geometry;if(W.needsUpdate=Y.attributes.position.needsUpdate=Y.attributes.normal.needsUpdate=!0,Y.computeBoundingBox(),Y.computeBoundingSphere(),P){let J=m(),j=P.geometry.attributes.position,ie=g.toArray(),le=J.toArray();for(let te=0;te<w.length;te++)j.array[te]=(w[te]-ie[te%3])*V+le[te%3];j.needsUpdate=!0,P.geometry.computeBoundingBox(),P.geometry.computeBoundingSphere()}};let I=a.filter(F=>/^mesh_(head|body$|eyes|brows-)/.test(F.name)||F===c);(!v||!i.valid)&&c.material.color.copy(u(c.material));let R={hair:c,fringe:P,baked:{},parts:I.map(F=>({o:F,material:F.material,map:F.material.map,tint:u(F.material)}))};r.enabled&&(V0(R,r),n.skinBase&&(n.skinBase=z0(n.skinBase,r)));for(let{material:F}of R.parts)n.recolor(F);let N=r.enabled?null:{width:0,length:0,...s.colors};N&&delete N.hair;let L=R.parts.find(F=>F.o===c),D=c.material.map,U=P?.material.color.clone(),O=n.applyStyle;n.applyStyle=(F={})=>{O(N?{...F,portrait:N}:F),c.material.map=F.hair?L.map:D,P&&(F.hair?P.material.color.set(F.hair).multiplyScalar(.46):P.material.color.copy(U))};let B=n.dispose;n.dispose=()=>{for(let F of[...Object.values(R.baked).map(G=>G.tex),...R.parts.map(G=>G.map)])F&&(F.dispose(),Ps(F.image));B()}}function nT(n,e){let t=(r,o)=>[r.getX(o),r.getY(o),r.getZ(o)].join("/"),i=new Map,s=[];for(let r=0;r<n.count;r++)i.set(t(n,r),r);for(let r=0;r<e.count;r++){let o=i.get(t(e,r));o!=null&&s.push([r,o])}return s}function iT(n,e){let t=new Set(e.filter(i=>i.isMesh).flatMap(i=>Object.values(i.material)).filter(i=>i?.isTexture).map(i=>i.source));for(let{material:i}of n.filter(s=>s.isMesh))for(let[s,r]of Object.entries(i))!r?.isTexture||t.has(r.source)||(r.dispose(),Ps(r.image),i[s]=null)}var sT={"white-clay":zg,android:Fg};async function X0(n,e={}){let t=await(sT[Rg(n,e)]?.(n,e,_r)??_r(n,e));try{return hg(t),E0(t,wn(n)),e.fit&&W0(t,e.fit),t.finished=!0,rT(t),t.applyStyle(e),t}catch(i){throw t.dispose(),i}}function rT(n){let{applyStyle:e,dispose:t}=n,i=n.model.children.find(r=>r.name.startsWith("mesh_hair-")),s;n.applyStyle=r=>{e(r),n.swing=r?.swing??50,!(!i||!r?.streak&&!s)&&(s===void 0&&(s=C0(i)),s&&i.material.color.copy(s.paint(r.streak,r.streakColor||"#e0b36a",i.material.color)))},n.dispose=()=>{s?.paint(),t()}}async function _r(n,e){let{id:t,suffix:i,alt:s,kit:r,family:o,hair:a}=wn(n);if(o==="female"&&e.outfit==="tank"){let{outfit:p,footwear:y,...M}=e,b=await _r(n,M);try{return await Zg(b,wn(n),e)}catch(S){throw b.dispose(),S}}if(e.outfit==="mine"&&e.design){let{footwear:p,shirt:y,bottom:M,design:b,...S}=e,v=await _r(n,{...S,outfit:Object.keys(rg[o].outfit)[1]});try{return await m0(v,wn(n),null,b)}catch(x){throw v.dispose(),x}}let l=a0(o),c=T0(e.outfit);if(c){let{outfit:p,footwear:y,shirt:M,bottom:b,...S}=e,v=A0(c,o);v.catch(()=>{});let x=await _r(n,S);try{return await td(x,wn(n),await v)}catch(T){throw x.dispose(),T}}if(Object.hasOwn(l,e.outfit||"")){let{outfit:p,footwear:y,shirt:M,bottom:b,coat:S,variant:v,...x}=e,{colors:T}=l[p],P=T?.[v]?.dress??l[p].dress;if(P&&o==="female"&&!S){let C=await _r(n,{...x,outfit:"tank"});try{return g0(C,P,{small:!!i})}catch(A){throw C.dispose(),A}}let w=await _r(n,x);try{return await td(w,wn(n),lh(await pn("outfits/"+p+".outfit"),p),o0(p))}catch(C){throw w.dispose(),C}}if((o==="male"||t==="f01")&&e.outfit&&e.outfit!==r&&e.haircut&&e.haircut!==a){let p=await Zc(s+i+".glb");return p.applyStyle(e),p}let h=await Zc(n),f=e.outfit||r,u=e.haircut||h.model.children.find(p=>p.name.startsWith("mesh_hair-")).name.slice(10);if(f===r&&h.model.getObjectByName("mesh_hair-"+u))return h.applyStyle(e),h;let d=new Map,m=[];async function _(p){return p===t?h:(d.has(p)||d.set(p,await Zc(p+i+".glb")),d.get(p))}let g=h.dispose;h.dispose=()=>{for(let p of d.values())p.dispose();g()};try{let p=await _(f===r?t:s),y=await _(h.model.getObjectByName("mesh_hair-"+u)?t:s),M=h.model.getObjectByName("mesh_body"),b=M.skeleton,S=[],v=new Map;for(let[A,E]of[[p,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[y,/^mesh_hair-/]])if(A!==h)for(let I of A.model.children.filter(R=>E.test(R.name))){let R=I.clone();if(R.name==="mesh_body"){R.material=M.material;let D=A.model.getObjectByName("mesh_head").geometry.attributes.position;v.set(R,nT(D,R.geometry.attributes.position))}let N=R.name.split("-")[0],L=h.model.children.find(D=>D.name.split("-")[0]===N||/^mesh_(leggings|shorts|base-shorts|jeans)/.test(R.name)&&/^mesh_(leggings|shorts|base-shorts|jeans)/.test(D.name));if(!L||R.skeleton.bones.some((D,U)=>b.bones[U].name!==D.name))throw Error("Incompatible wardrobe");m.push([R,I]),h.replaceSurface(L,R),h.model.remove(L),h.model.add(R),S.push(L),R.bind(b,L.bindMatrix)}iT([...S,...Array.from(d.values(),A=>A.model.children).flat()],h.model.children);let x=h.fit,T=h.applyStyle,P;h.fit=A=>{let E=JSON.stringify([A,h.portrait]);if(P!==E){P=E;for(let I of d.values())I.fit(A);x(A);for(let[I,R]of m){if(o==="male")continue;let N=R.skeleton,L=b.boneInverses.map((J,j)=>new H().setFromMatrixPosition(J.clone().invert()).sub(new H().setFromMatrixPosition(N.boneInverses[j].clone().invert()))),D=I.geometry,{position:U,skinIndex:O,skinWeight:B}=D.attributes,F=new H,G=h.model.getObjectByName("mesh_head").geometry.boundingBox,V=I.name==="mesh_body",W=I.name.startsWith("mesh_hair-"),Y=G.min.y;for(let J=0;J<U.count;J++){F.fromBufferAttribute(U,J);for(let j=0;j<4;j++)F.addScaledVector(L[O.getComponent(J,j)],B.getComponent(J,j));if(W){let j=re.smoothstep(F.y-Y,.05,.18);F.x*=1+.035*j,F.y+=.006*j,F.z+=(F.z-.04)*.035*j}U.setXYZ(J,F.x,F.y,F.z)}if(V){let J=h.model.getObjectByName("mesh_head").geometry.attributes;for(let[j,ie]of v.get(I))U.copyAt(j,J.position,ie);Qt(D);for(let[j,ie]of v.get(I))for(let le of["normal","skinIndex","skinWeight"])D.attributes[le].copyAt(j,J[le],ie),D.attributes[le].needsUpdate=!0}U.needsUpdate=!0,D.computeBoundingBox(),D.computeBoundingSphere()}h.refreshSeat()}};let{tint:w,recolor:C}=h;return h.tint=A=>{for(let E of[{tint:w},...d.values()]){let I=E.tint(A);if(I)return I}},h.recolor=A=>{C(A);for(let E of d.values())E.recolor(A)},h.applyStyle=A=>{T(A);for(let E of d.values())E.applyStyle(A)},h.applyStyle(e),h}catch(p){throw h.dispose(),p}}var q0=new WeakMap,oT=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),Z0={off:0,natural:1,extra:1.7},J0=null;try{let n=globalThis.localStorage?.getItem("bounce");Object.hasOwn(Z0,n)&&(J0=n)}catch{}var hd=()=>J0??(oT?.matches?"off":"natural");var aT={cloth:`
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
 `};function ch(n,e,t,i){let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"/secondary/"+e,n.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.hsFollow={value:t},o.uniforms.hsLocks={value:i},o.vertexShader=`uniform vec4 hsFollow;
uniform vec2 hsLocks;
`+o.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+aT[e])},n.needsUpdate=!0}function Y0(n){let e=new H,t=new H,i=new H,s=new H,r=new H,o=new ct(0,0,0,1);return{uniform:o,advance(a,l,c,h,f=0){if(!l)return e.copy(a),t.setScalar(0),r.setScalar(0),s.setScalar(0),o.set(0,0,0,1),s;i.subVectors(a,e).multiplyScalar(1/l),i.x+=f,i.clampLength(0,2).sub(t),e.copy(a);let u=Math.ceil(l*120),d=l/u;i.multiplyScalar(1-Math.exp(-l*45)),t.add(i);for(let m=0;m<u;m++)r.addScaledVector(i,-1/u).addScaledVector(s,-c*c*d).multiplyScalar(Math.exp(-2*h*c*d)).clampLength(0,c*n),s.addScaledVector(r,d).clampLength(0,n);return s}}}var j0=new Set(["Walk","Run","Idle"]);function lT(n){let e=n.model.children.find(A=>/^mesh_hair-(long01|ponytail01)$/.test(A.name));if(!e)return;let t=n.model.children.find(A=>A.visible&&/^mesh_(tee-|base-top)/.test(A.name)),i=n.joints.get("Head")[0],s=[];for(let A=i;A&&A!==n.model;A=A.parent)s.unshift(A);let r=new H,o=new Ae,a=new H,l=new H,c=new H,h=Y0(.03),f=Y0(.115),u=new je,d=e.name.endsWith("ponytail01");ch(e.material,"locks",f.uniform,u);let m=n.model.getObjectByName("mesh_fringe");m&&ch(m.material,"locks",f.uniform,u),t&&(ch(t.material,"cloth",h.uniform,u),ch(n.model.getObjectByName("mesh_body").material,"cloth",h.uniform,u));let _=[],g=s.map(()=>new Ae);for(let A of s)_.push((_.at(-1)?.clone()??new Ae).multiply(n.joints.get(A.name)?.[1]??A.quaternion));for(let A of _)A.invert();function p(A,E){let{position:I,skinIndex:R,skinWeight:N}=A.geometry.attributes,L=s.map(()=>0);for(let D=0;D<I.count;D++){let U=E(I.getX(D),I.getY(D),I.getZ(D));if(U)for(let O=0;O<4;O++){let B=A.skeleton.bones[R.getComponent(D,O)];for(;B&&!s.includes(B);)B=B.parent;B&&(L[s.indexOf(B)]+=U*N.getComponent(D,O))}}return L.map((D,U)=>[U,D]).filter(D=>D[1])}let y=new Ae;function M(A){y.set(0,0,0,0);let E=g[A[0][0]];for(let[I,R]of A){let N=g[I],L=N.dot(E)<0?-R:R;y.set(y.x+L*N.x,y.y+L*N.y,y.z+L*N.z,y.w+L*N.w)}return y.normalize().invert()}let b=e.geometry.boundingBox,S=n.height*.01,v=p(e,(A,E)=>re.clamp((n.eye-.05*S-E)/(n.eye-b.min.y),0,1)**2),x=t?p(t,(A,E,I)=>+(I>.06*S&&Math.abs(A)<.13*S&&Math.abs(E/S-.736)<.07)):v,T,P,w,C;return(A,E,I,R,N)=>{let{move:L,profile:D}=E,U=A-T;U<0&&N>0&&(U+=N);let O=e.geometry.attributes.position.version,B=!R||L==="Still"||L==="TPose"||L!==P&&!(E.phase!==void 0&&j0.has(L)&&j0.has(P))||w!==O||!Number.isFinite(U)||U<0||U>.14;if(!B&&U===0)return;T=A,w=O,P=L,r.setScalar(0),o.identity();for(let[pe,He]of s.entries())r.add(a.copy(He.position).applyQuaternion(o)),o.multiply(He.quaternion),g[pe].copy(o).multiply(_[pe]),He.name==="Spine2"&&l.set(0,-.04,.13).applyQuaternion(o).add(r);c.set(0,.074,-.115).applyQuaternion(o).add(r);let F=B?0:-.11*Math.sin(I-C)/U;C=I;let G=(D?.cupsize||0)/100,V=D?.support?1:0,W=re.clamp(.86+.8*G,.12,1.5)*(V?.8:1),Y=h.advance(l,B?0:U,(31-4.5*G)*(1+.06*V),.42+.06*V),J=e.geometry.boundingBox.min.y,j=n.height*.01,ie=n.eye-J,le=re.clamp(ie/j/.5,.3,1),te=(E.swing??50)/50,he=f.advance(c,B?0:U,(17-7*le)*(1.25-.25*te),.36+.12*(1-te),F),me=Z0[hd()];a.set(Y.x*.32*W*me,Y.y*.62*W*me,Y.z*.16*W*me).applyQuaternion(M(x)),h.uniform.set(a.x,a.y,a.z,1/j);let ge=n.eye-(d?.032*j:Math.min(.094*j,.3*ie));u.set(ge,1/Math.max(.06,ge-J));let ve=(d?.9:.75)*(d?1:.35+.65*le)*Math.min(1.35,me)*te;a.set(he.x*ve,he.y*.14*me*te,Math.min(.003,he.z*.45*me*te)-.1*Math.abs(he.x)).applyQuaternion(M(v)),f.uniform.set(a.x,a.y,a.z,1)}}function K0(n,e,t,i=0,s=0){if(n.costume?.play(e,s,hd()!=="off"&&t.move!=="Still"&&t.move!=="TPose"),!n.sliders?.includes("cupsize"))return;let r=hd()!=="off"&&Number.isFinite(e),o=q0.get(n);if(!o){if(!r||t.mode==="Clay"||t.mode==="Wire"||(o=lT(n),!o))return;q0.set(n,o)}o(e,{...t,swing:n.swing},i,r,s)}var Hi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),hh=n=>{let e=Hi(n);return e*e*(3-2*e)},Pa={calm:{smile:.35,brow:.08},happy:{smile:.95,brow:.2},surprised:{smile:.4,brow:.95},worried:{smile:0,brow:.7}},cT=1.6,$0=.55,hT=2.2,uT=/[aeiouyàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]+/giu,fT=/^[ouwôơưóòỏõọốồổỗộớờởỡợúùủũụứừửữự]/iu;function Q0(n){let e=[];for(let t of n.trim().split(/\s+/)){let i=t.match(/[가-힣]/gu),s=i||(t.match(uT)??(/\p{L}/u.test(t)?["a"]:[])),r=!i&&s.length>1&&/[^aeiouy]e[.,!?]*$/i.test(t)?s.slice(0,-1):s;for(let o of r)e.push({beat:1,round:!i&&fT.test(o)});e.length&&/[,;:.!?…]$/.test(t)&&e.push({beat:1.4,rest:!0})}for(;e.at(-1)?.rest;)e.pop();return e}var dT=n=>{let e=Q0(n).reduce((t,i)=>t+i.beat,0);return Math.max(.6,e*.205)};function ex(n,e,t){if(e<=0||e>=t)return{open:0,round:0};let i=Q0(n),s=i.reduce((c,h)=>c+h.beat,0),r=e/t*s,o=0;for(;o<i.length-1&&r>=i[o].beat;)r-=i[o++].beat;let a=i[o];if(!a||a.rest)return{open:0,round:0};let l=Math.sin(Math.PI*Hi(r))**.8*(.62+.38*Math.abs(Math.sin(o*2.4+1)));return{open:l,round:a.round?l*.8:l*.1}}function tx(n,e){let t=Math.round(e/50),i=new Float32Array(Math.ceil(n.length/t));for(let o=0;o<i.length;o++){let a=0,l=0;for(let c=o*t;c<Math.min(n.length,(o+1)*t);c++,l++)a+=n[c]**2;i[o]=Math.sqrt(a/(l||1))}let s=Float32Array.from(i).sort()[Math.floor(i.length*.95)]||0,r=Math.max(.002,s*.07);return i.map(o=>s<.004?0:Hi((o-r)/(s-r))**.7)}function nx(n,e){let t=e*50,i=Math.floor(t);if(i<0||i>=n.length)return{open:0,round:0};let s=a=>n[Hi(a,0,n.length-1)],r=a=>(s(a-1)+2*s(a)+s(a+1))/4,o=r(i)*(1-t+i)+r(i+1)*(t-i);return{open:o*.9,round:o*(.25+.25*Math.sin(e*9))}}function ud(n){let e=cT;return{rows:n.map(i=>{let s=i.voice?.seconds??dT(i.text),r={...i,start:e,seconds:s};return e+=s+$0,r}),seconds:e-$0+hT}}function ix({rows:n,seconds:e},t){let i=n.findIndex(o=>t>=o.start-.05&&t<o.start+o.seconds+.05),s=n.findLastIndex(o=>t>=o.start-.3),r=s<0?"wide":s===n.length-1&&t>n[s].start+n[s].seconds+.35?"together":n[s].who;return{line:i,shot:r,near:s,over:t>=e}}function sx(n,e=0){let t=3.1+e*.7,i=(n+e*1.9)%t;return Math.max(0,1-Math.abs(i-.12)/.09)}function rx(n,e){let t=structuredClone(e),i=(s,r)=>typeof r=="string"&&s.includes(r);if(!n||typeof n!="object")return t;i(["c06","m01"],n.parent)&&(t.parent=n.parent),i(["k04f","k04m","k07f","k07m","k11f","k11m"],n.child)&&(t.child=n.child);for(let s of[0,1])(n.dress?.[s]===""||Object.hasOwn(xi,String(n.dress?.[s])))&&(t.dress[s]=n.dress[s]);return t.lines.forEach((s,r)=>{let o=n.lines?.[r];typeof o?.text=="string"&&(s.text=o.text.slice(0,160)),Object.hasOwn(Pa,String(o?.feel))&&(s.feel=o.feel)}),t}var cx=[["k04f","Girl, 4"],["k04m","Boy, 4"],["k07f","Girl, 7"],["k07m","Boy, 7"],["k11f","Girl, 11"],["k11m","Boy, 11"]].map(([n,e])=>({id:n,label:e,girl:n.endsWith("f")})),hx=[{id:"c06",label:"Mother"},{id:"m01",label:"Father"}],ox,ux=()=>ox??=pn("story.moves").then(qc).catch(n=>{throw ox=null,n}),pT=["eyeBlinkLeft","eyeBlinkRight","jawOpen","mouthOpenLips","mouthPucker","mouthFunnel","mouthStretchLeft","mouthStretchRight","mouthSmileLeft","mouthSmileRight","browInnerUp","browOuterUpLeft","browOuterUpRight"];function mT({open:n=0,round:e=0,smile:t=0,brow:i=0,blink:s=0}){let r=n*(1-e);return[s,s,.58*n,.3*n,.5*e,.28*e,.14*r,.14*r,.62*t,.62*t,.85*i,.35*i,.35*i]}var gT=new H,ds=new H,ax=new Mn,fd=new Ae,lx=new Ae,Os=new Ae,go=new Ae;function fx(n,e,t){let{joints:i,model:s}=n,r=c=>i.get(c)[0];s.updateWorldMatrix(!0,!0);let o=c=>r("Head").getWorldQuaternion(c).multiply(n.level);ds.copy(e).sub(n.eyes()),o(Os).invert(),ds.applyQuaternion(Os);let a=Hi(Math.atan2(ds.x,ds.z),-.95,.95)*t*.8,l=Hi(-Math.atan2(ds.y,Math.hypot(ds.x,ds.z)),-.5,.62)*t*.75;for(let[c,h]of[["Neck",.4],["Head",.6]]){let f=r(c);o(Os),lx.setFromEuler(ax.set(l*h,a*h,0,"YXZ")).premultiply(Os).multiply(Os.invert()),f.parent.getWorldQuaternion(go),f.quaternion.premultiply(fd.copy(go).invert().multiply(lx).multiply(go)),f.updateWorldMatrix(!1,!0)}o(Os).invert();for(let c of["LeftEye","RightEye"]){let[h,f]=i.get(c);ds.copy(e).sub(gT.setFromMatrixPosition(h.matrixWorld)).applyQuaternion(Os),fd.setFromEuler(Ff(ds,ax)),h.parent.getWorldQuaternion(go).premultiply(Os).normalize(),h.quaternion.copy(go).invert().multiply(fd).multiply(go).multiply(f)}}var dx=n=>(n.model.updateWorldMatrix(!0,!0),n.joints.get("Head")[0].getWorldQuaternion(new Ae).invert().multiply(n.model.getWorldQuaternion(new Ae)));function px(n){let{model:e,joints:t}=n;e.traverse(r=>{r.isMesh&&(r.castShadow=!/lashes|brows|cornea|teeth|tongue|eyes/.test(r.name),r.receiveShadow=!0,r.frustumCulled=!1)});let i=new H,s=new H;return n.eyes=()=>i.setFromMatrixPosition(t.get("LeftEye")[0].matrixWorld).add(s.setFromMatrixPosition(t.get("RightEye")[0].matrixWorld)).multiplyScalar(.5),n}async function mx(n,e=""){let t=(await new oo().loadAsync("kids/"+n+(e&&n==="k04f"?"-costume":"")+".glb")).scene,i=t.getObjectByName("mesh_body").skeleton.bones,s=new Map(i.map(u=>[u.name,[u,u.quaternion.clone()]])),r=[],o=new Ut;o.add(t),t.traverse(u=>{u.isMesh&&(Fn(u.material),u.name==="mesh_cornea"&&u.material.color.set(0),u.name.startsWith("mesh_hair-")&&ao(u.material),u.morphTargetDictionary&&r.push(pT.map(d=>[u.morphTargetInfluences,u.morphTargetDictionary[d]])))});let a;if(e){a=us({model:t},xi[e],{top:l(/^mesh_(tee|sweater)-/),bottom:l(/^mesh_jeans-/),shoes:l(/^mesh_(sneakers|shoes)-/),head:l(/^mesh_head$/),body:l(/^mesh_body$/),hair:l(/^mesh_hair-/)},{small:!0});for(let u of a.meshes)l(/^mesh_head$/).parent.add(u)}function l(u){let d;return t.traverse(m=>{!d&&m.isMesh&&u.test(m.name)&&(d=m)}),d}let c={root:o,model:t,joints:s,home:s.get("Hips")[0].position.clone()};c.level=dx(c);let h=gx(c,await ux()),f=va(c);return c.pose=({list:u,face:d,point:m,amount:_=1})=>{h(u),f?.apply(),m&&fx(c,m,_);let g=mT(d);for(let p of r)p.forEach(([y,M],b)=>{M!=null&&(y[M]=g[b])})},c.hair=(u,d)=>a?.play(u,d?1e6:0,d),c.dispose=()=>{a?.dispose(),xT(t)},px(c)}function xT(n){let e=new Set;n.traverse(t=>{if(t.isMesh){e.add(t.geometry),e.add(t.material),t.skeleton&&e.add(t.skeleton);for(let i of Object.values(t.material))i?.isTexture&&e.add(i)}});for(let t of e)t.dispose()}function gx(n,e){let t=Yc(n,e),i=n.joints.get("Hips")[0],s=[...n.joints.values()].filter(([g])=>!g.name.endsWith("Eye")).map(([g])=>[g,new Ae]),r=new H,o=new Ae,a=yT(n),l=new Map,c=n.joints.get("Spine2")[0],h=new Ae,f=new Ae,u=new H,d=new H(0,1,0);n.model.updateWorldMatrix(!0,!0);let m=c.getWorldQuaternion(new Ae).invert().multiply(n.model.getWorldQuaternion(new Ae));for(let[g,p]of Object.entries(e.clips)){let y=new je;for(let M=0;M<12;M++)t(g,p.seconds*M/12),c.updateWorldMatrix(!0,!1),u.set(0,0,1).applyQuaternion(c.getWorldQuaternion(h).multiply(m)),n.model.getWorldQuaternion(f).invert(),u.applyQuaternion(f),y.x+=u.x,y.y+=u.z;l.set(g,Math.atan2(y.x,y.y))}let _=g=>{i.parent.getWorldQuaternion(h),n.model.getWorldQuaternion(f).invert().multiply(h);let p=new Ae().setFromAxisAngle(u.copy(d).applyQuaternion(h.copy(f).invert()),-l.get(g));i.quaternion.premultiply(p),i.position.sub(n.home).applyQuaternion(p).add(n.home)};return g=>{let p=0;for(let[y,M,b]of g)if(!(M<=0)){for(let[S,v]of s)v.copy(S.quaternion);if(r.copy(i.position),t(y,b),_(y),p+=M,p!==M){for(let[S,v]of s)S.quaternion.copy(v.slerp(o.copy(S.quaternion),M/p));i.position.copy(r.lerp(i.position,M/p))}}a()}}function yT(n){let{joints:e,model:t}=n,i=["Hips","Spine","Spine1","Spine2",...["Left","Right"].flatMap(h=>["UpLeg","Leg","Foot"].map(f=>h+f))].map(h=>e.get(h)),s=e.get("Hips")[0],r=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"].map(h=>e.get(h)[0]),o=new H,a=()=>r.map(h=>t.worldToLocal(o.setFromMatrixPosition(h.matrixWorld)).y),l=Ls(n);t.updateWorldMatrix(!0,!0);let c=a();return()=>{for(let[h,f]of i)h.quaternion.slerp(f,.5);l(),t.updateWorldMatrix(!0,!0),s.position.y-=Math.min(...a().map((h,f)=>h-c[f]))}}async function xx(n,e=""){let t=matchMedia("(max-width:900px), (pointer:coarse)").matches,i=await X0(n+(t?"-lite":"")+".glb",{face:{brows:45,open:18},...e&&{outfit:e,coat:!0}}),s=new Ut;i.root.position.y=.86*2.4-.25,s.add(i.root),s.scale.setScalar(1/2.4);let r={root:new Ut,model:i.model,joints:i.joints,studio:i};r.root.add(s);let o={mode:"Studio",rig:!1,shape:[0,0,0,0,0],gaze:0,profile:{}},a=(h,f,u)=>{let{open:d=0,round:m=0,smile:_=0,brow:g=0,blink:p=0}=u;i.pose([.8*_,p,.8*d,g,.5,.5,.3],f,{...o,move:h,round:m,pucker:.58*m,spread:d*(1-m),squint:0})};a("Still",0,{}),r.level=dx(r),r.home=i.home;let l=gx(r,await ux()),c=va(r);return r.pose=({list:h,time:f,face:u,point:d,amount:m=1})=>{a("Still",f,u),l(h),c?.apply(),d&&fx(r,d,m)},r.dispose=()=>i.dispose(),r.hair=(h,f)=>K0(i,h,{...o,move:"Talk"},0,f?1e6:0),px(r)}var La=new H;function ei(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;La.copy(e),La[i]=0,La.normalize();let c=.5*o/(o+a),h=1-La.angleTo(n)/l;return Math.sign(La[t])===1?h*c:a/(o+a)+c+c*(1-h)}var uh=class n extends Dn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,h=new H(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,_=new H,g=.5/o;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[y+0]=ei(_,c,"z","y",r,i),d[y+1]=1-ei(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[y+0]=1-ei(_,c,"z","y",r,i),d[y+1]=1-ei(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[y+0]=1-ei(_,c,"x","z",r,e),d[y+1]=ei(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[y+0]=1-ei(_,c,"x","z",r,e),d[y+1]=1-ei(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[y+0]=1-ei(_,c,"x","y",r,e),d[y+1]=1-ei(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[y+0]=ei(_,c,"x","y",r,e),d[y+1]=1-ei(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var fh=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Yn(i);return s.colorSpace=mt,s.anisotropy=8,s};function yx(){let n=new Ut,e=(M,b)=>new At({color:M,roughness:.85,...b}),t=(M,b,S,v,x,{cast:T=!0,ry:P=0}={})=>{let w=new Jt(M,b);return w.position.set(S,v,x),w.rotation.y=P,w.castShadow=T,w.receiveShadow=!0,n.add(w),w},i=(M,b,S,v=.02)=>new uh(M,b,S,3,Math.min(v,M/2.1,b/2.1,S/2.1)),s=fh(1024,1024,(M,b,S)=>{for(let v=0;v<8;v++){let x=v*b/8;for(let T=-1;T<3;T++){let P=(T+v*.37%1)*S/2,w=56+(v*7+T*13+8)%5*3;M.fillStyle=`hsl(29 38% ${w}%)`,M.fillRect(x,P,b/8,S/2),M.strokeStyle="#00000012";for(let C=0;C<9;C++){M.beginPath();let A=x+6+C*14;M.moveTo(A,P),M.bezierCurveTo(A+5,P+S/6,A-5,P+S/3,A+2,P+S/2),M.stroke()}M.strokeStyle="#5a3a2255",M.lineWidth=2,M.strokeRect(x,P,b/8,S/2),M.lineWidth=1}}});s.wrapS=s.wrapT=Tn,s.repeat.set(5,5),t(new Rn(9,9).rotateX(-Math.PI/2),e(16777215,{map:s,roughness:.6}),0,0,0,{cast:!1});let r=e(15327184);t(new Rn(9,3.2),r,0,1.6,-2.1,{cast:!1}),t(new Rn(9,3.2),r,-3.2,1.6,0,{cast:!1,ry:Math.PI/2}),t(new Rn(9,3.2),r,3.2,1.6,0,{cast:!1,ry:-Math.PI/2}),t(new Dn(9,.11,.03),e(16447214),0,.055,-2.08,{cast:!1});let o=fh(512,512,(M,b,S)=>{let v=M.createLinearGradient(0,0,0,S);v.addColorStop(0,"#8ecbf0"),v.addColorStop(.7,"#e4f4fb"),M.fillStyle=v,M.fillRect(0,0,b,S),M.fillStyle="#fff";for(let[x,T,P]of[[120,120,34],[160,110,44],[205,125,32],[360,190,26],[392,182,34]])M.beginPath(),M.arc(x,T,P,0,7),M.fill();for(let[x,T,P]of[[350,30,"#a9cf9a"],[400,-26,"#83b878"],[450,18,"#649f62"]]){M.fillStyle=P,M.beginPath(),M.moveTo(0,S);for(let w=0;w<=b;w+=16)M.lineTo(w,x+T*Math.sin(w/90+x));M.lineTo(b,S),M.fill()}});t(new Rn(1.5,1.3),new En({map:o}),-.95,1.62,-2.085,{cast:!1});let a=e(16644852);for(let[M,b,S,v]of[[1.66,.08,-.95,2.3],[1.66,.08,-.95,.94],[.08,1.4,-1.74,1.62],[.08,1.4,-.16,1.62],[.04,1.3,-.95,1.62],[1.5,.04,-.95,1.72]])t(new Dn(M,b,.06),a,S,v,-2.05);let l=e(14258026,{side:ut});for(let M of[-1.98,.08]){let b=new Rn(.52,1.9,26,1),S=b.attributes.position;for(let v=0;v<S.count;v++)S.setZ(v,.035*Math.sin(S.getX(v)*48));b.computeVertexNormals(),t(b,l,M,1.5,-1.97)}t(new es(.016,.016,2.7).rotateZ(Math.PI/2),e(8017464),-.95,2.47,-1.97);let c=e(6261395),h=new Ut;for(let[M,b,S,v,x,T]of[[1.75,.24,.8,0,.3,0],[1.75,.62,.2,0,.58,-.32],[.2,.5,.8,-.9,.37,0],[.2,.5,.8,.9,.37,0],[.78,.15,.62,-.4,.46,.05],[.78,.15,.62,.4,.46,.05]]){let P=new Jt(i(M,b,S,.07),c);P.position.set(v,x,T),P.castShadow=P.receiveShadow=!0,h.add(P)}for(let[M,b,S]of[[-.6,15777897,.25],[.62,15043435,-.3]]){let v=new Jt(i(.38,.38,.13,.06),e(b));v.position.set(M,.68,-.12),v.rotation.set(-.25,S,S),v.castShadow=!0,h.add(v)}h.position.set(1.75,0,-1.5),h.rotation.y=-.22,n.add(h);let f=fh(512,512,M=>{for(let[b,S]of[[256,"#c9795c"],[238,"#f3e3c8"],[196,"#dc9b72"],[180,"#f3e3c8"],[110,"#6d98a0"],[96,"#f3e3c8"]])M.fillStyle=S,M.beginPath(),M.arc(256,256,b,0,7),M.fill()});t(new qo(1.45,64).rotateX(-Math.PI/2),e(16777215,{map:f,roughness:1}),0,.006,.05,{cast:!1});let u=e(12159580);for(let M of[.05,.5,.95,1.4])t(i(.95,.035,.3),u,-2.6,M,-1.88);for(let M of[-3.07,-2.13])t(i(.035,1.42,.3),u,M,.7,-1.88);let d=[12999502,5210011,14725199,7182955,9071260,15129800],m=0;for(let M of[.52,.97])for(let b=-3;b<-2.3;){let S=.035+m*7%4*.009,v=.22+m*5%5*.022;t(new Dn(S,v,.18),e(d[m++%6]),b+S/2,M+v/2,-1.88),b+=S+.004}t(new Yo(.12,24,16),e(14725199),-2.3,.19,-1.85),t(new es(.13,.17,.24,28,1,!0),e(16773327,{emissive:16767385,emissiveIntensity:.7,side:ut}),2.88,1.42,-1.75,{cast:!1}),t(new es(.013,.013,1.4),e(5588026),2.88,.7,-1.75),t(new es(.13,.14,.03,28),e(5588026),2.88,.015,-1.75),t(new es(.15,.11,.27,24),e(15261906),.52,.135,-1.8);let _=e(5212757,{side:ut});for(let M=0;M<11;M++){let b=new Rn(.11,.66,2,8),S=b.attributes.position;for(let v=0;v<S.count;v++){let x=(S.getY(v)+.33)/.66;S.setXYZ(v,S.getX(v)*Math.sin(Math.PI*(.1+.88*x)),x*.6,.3*x*x+Math.abs(S.getX(v))*.3)}b.computeVertexNormals(),t(b,_,.52,.25,-1.8,{ry:M*2.4}).rotation.x=-.02*(M%4)}let g=(M,b,S,v,x)=>{t(new Dn(S+.06,v+.06,.03),u,M,b,-2.075),t(new Rn(S,v),new At({map:fh(256,Math.round(256*v/S),x),roughness:.9}),M,b,-2.055,{cast:!1})};g(1.15,1.62,.44,.56,(M,b,S)=>{M.fillStyle="#f6ecd8",M.fillRect(0,0,b,S),M.fillStyle="#e58b6b",M.beginPath(),M.arc(b/2,S*.38,58,0,7),M.fill(),M.fillStyle="#5f8a93",M.beginPath(),M.moveTo(0,S),M.quadraticCurveTo(b*.3,S*.45,b*.62,S*.8),M.quadraticCurveTo(b*.8,S*.6,b,S*.76),M.lineTo(b,S),M.fill()}),g(1.86,1.72,.56,.4,(M,b,S)=>{M.fillStyle="#fdf8ec",M.fillRect(0,0,b,S),M.lineWidth=5,M.lineCap="round";for(let[v,x,T]of[[60,1,"#c65b4e"],[128,.62,"#e0a63f"],[190,.95,"#4f7f9b"]]){let P=S-22;M.strokeStyle=T,M.beginPath(),M.arc(v,P-98*x,17*x,0,7),M.moveTo(v,P-80*x),M.lineTo(v,P-34*x),M.moveTo(v-22*x,P-60*x),M.lineTo(v+22*x,P-60*x),M.moveTo(v-15*x,P),M.lineTo(v,P-34*x),M.lineTo(v+15*x,P),M.stroke()}});let p=new ws(16770756,2.1);p.position.set(-2.2,3.6,3.2),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.2,near:.5,far:10}),p.shadow.bias=-4e-4,p.shadow.normalBias=.018,p.shadow.radius=5;let y=new ws(14478335,.8);return y.position.set(3,2.2,4),n.add(new Ko(16774890,14268311,1.7),p,p.target,y),n}var $e=n=>document.getElementById(n),Ua=$e("stage"),mh=$e("view"),bx={parent:"c06",child:"k04f",dress:["",""],lines:[{who:"child",text:"Mom, can we bake cookies today?",feel:"happy"},{who:"parent",text:"Of course! What shape would you like?",feel:"happy"},{who:"child",text:"A really big star, for Grandma!",feel:"surprised"},{who:"parent",text:"She will love it. Let us start together.",feel:"calm"}]},Pn=structuredClone(bx);try{let n=localStorage.getItem("hs-story");n&&(Pn=rx(JSON.parse(n),bx))}catch{}var xd=()=>{try{localStorage.setItem("hs-story",JSON.stringify({...Pn,lines:Pn.lines.map(({who:n,text:e,feel:t})=>({who:n,text:e,feel:t}))}))}catch{}},ti=n=>{$e("status").textContent=n},ks=new Uc({canvas:mh,antialias:!0,powerPreference:"high-performance"});ks.shadowMap.enabled=!0;ks.shadowMap.type=ir;ks.toneMapping=jn;var gh=new Oo,yi=new jt(30,16/9,.05,40);gh.background=new Ne(15327184);gh.add(yx());var kn={},Ot=ud(Pn.lines),Ft=0,ni=!1,zn=null,Da=null,pd=0,Bs=0,_T=0,MT={parent:[-.42,.02,.2],child:[.38,.2,-.16]};async function Wi(n){let e=++_T,t=n==="parent"?0:1,i=Pn[n],s=Pn.dress[t];Ua.dataset.busy="",$e("play").disabled=$e("save").disabled=!0,(Wi.latest??={})[n]=e;try{let r=await(n==="parent"?xx:mx)(i,s);if(Wi.latest[n]!==e){r.dispose();return}kn[n]&&(kn[n].root.removeFromParent(),kn[n].dispose());let[o,a,l]=MT[n];r.root.position.set(o,0,a),r.root.rotation.y=l,kn[n]=r,gh.add(r.root),ti("")}catch(r){console.error(r),Wi.latest[n]===e&&ti("This person could not load. Check the connection and choose again.")}finally{Wi.latest[n]===e&&delete Wi.latest[n],!Object.keys(Wi.latest).length&&kn.parent&&kn.child&&(delete Ua.dataset.busy,$e("play").disabled=$e("save").disabled=!1),Vn()}}var yo={parent:new H,child:new H},Gi={at:new H,to:new H},xo={at:new H,to:new H},_x="";function dd(n){let e=ix(Ot,n),t=Ot.rows[e.line];for(let[i,s]of["parent","child"].entries()){let r=kn[s];if(!r)continue;let o=s==="parent"?"child":"parent",a=0,l=0;for(let y of Ot.rows)if(y.who===s){let M=hh((n-y.start+.25)/.5)*hh((y.start+y.seconds+.35-n)/.6);M>a&&(a=M,l=n-y.start)}let c=t?.who===s,h=t?n-t.start:0,f=c?t.voice?nx(t.voice.curve,h):ex(t.text,Bs?Bs%t.seconds:h,t.seconds):{open:0,round:0},u=Ot.rows.findLast(y=>y.who===s&&n>=y.start-.2),d=Pa[u?.feel||"calm"],m=c?1:.7,_=t&&!c?Pa[t.feel]:Pa.calm,g={...f,smile:Hi(d.smile*m+_.smile*.25-f.open*.12),brow:Hi(d.brow*m+_.brow*.2+(c?.12*Math.sin(h*2.3):0)),blink:sx(n,i)},p=s==="parent"?"Explain":"Talk";r.pose({list:[["Listen",1-a*.92,n*.8+i*1.7],[p,a*.92,l+.4+i]],time:n,face:g,point:kn[o]?yo[o]:null,amount:.8}),r.hair(n,ni)}for(let i in kn)yo[i].copy(kn[i].eyes());return e}function bT(n,e){let t=yo.parent,i=yo.child,s=yi.aspect>1.2,r=(t.y+i.y)/2;if(n==="parent"||n==="child"){let a=yo[n],l=yo[n==="parent"?"child":"parent"],c=n==="parent"?1:-1,h=s?1.55:1.85;Gi.at.set(a.x+(l.x-a.x)*.62,a.y+(l.y-a.y)*.2+.02,a.z+h),Gi.to.set(a.x+c*.03,a.y-.07,a.z)}else{let a=(n==="wide"?3.9:2.9)*(s?1:Math.min(2,1.25/yi.aspect));Gi.at.set(n==="wide"?.35:-.05,r+(n==="wide"?.25:.1),a),Gi.to.set(0,n==="wide"?r-.38:r-.22,0)}(e||n!==_x)&&(xo.at.copy(Gi.at),xo.to.copy(Gi.to),_x=n);let o=1-.035*hh(Ft%6/6)*Number(ni);yi.position.copy(xo.to).add(Gi.at.clone().sub(Gi.to).multiplyScalar(o)),xo.to.lerp(Gi.to,.08),yi.lookAt(xo.to)}function Vn(){if(!kn.parent||!kn.child)return;let n=dd(Ft);dd.first??=(dd(Ft),1),bT($e("shot").value==="auto"?n.shot:$e("shot").value,!ni),ks.render(gh,yi);let e=Ot.rows[n.line];vT(e&&$e("captions").checked?e:null),$e("time").value=Math.round(Ft/Ot.seconds*1e3),$e("clock").textContent=Ft.toFixed(1)+" / "+Ot.seconds.toFixed(1)+" s",document.querySelectorAll(".line").forEach((t,i)=>t.classList.toggle("now",i===n.line&&ni)),zn&&AT(e)}var md;function vT(n){let e=n?.text||"";e!==md&&(md=e,$e("caption").hidden=!e,$e("caption").textContent=e)}function yd(){let n=Ua.clientWidth,e=Ua.clientHeight;!n||zn||(ks.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.75:2)),ks.setSize(n,e,!1),yi.aspect=n/e,yi.updateProjectionMatrix(),Vn())}new ResizeObserver(yd).observe(Ua);var dh,_d=()=>(dh??=new AudioContext,dh.resume(),dh),ST={c06:1.08,m01:.72,k04f:1.75,k04m:1.65,k07f:1.55,k07m:1.45,k11f:1.35,k11m:1.2},wT=n=>/[가-힣]/.test(n)?"ko":/[ぁ-んァ-ン]/.test(n)?"ja":/[\u4e00-\u9fff]/.test(n)?"zh":/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(n)?"vi":"en",ps=globalThis.speechSynthesis;ps?.getVoices();function TT(n,e){if(Md(),n.voice){let l=_d().createBufferSource();l.buffer=n.voice.buffer,l.connect(dh.destination),zn?.sink&&l.connect(zn.sink),l.start(0,Math.max(0,e)),Da={stop(){try{l.stop()}catch{}},busy:()=>!1};return}if(!ps||!$e("voices").checked||e>.4||zn)return;let t=new SpeechSynthesisUtterance(n.text),i=wT(n.text),s=Pn[n.who],r=ps.getVoices().filter(l=>l.lang.toLowerCase().startsWith(i)),o=s==="m01";t.lang=r[0]?.lang||i,t.voice=r.find(l=>o?/david|mark|male|guy|daniel|nam/i.test(l.name)&&!/female/i.test(l.name):/zira|female|jenny|aria|samantha|an\b/i.test(l.name))||r[0]||null,t.pitch=ST[s],t.rate=1;let a=!0;t.onend=t.onerror=()=>{a=!1},ps.speak(t),Da={stop(){a=!1,ps.cancel()},busy:()=>a&&ps.speaking}}function Md(){Da?.stop(),Da=null}var gd=-1;function vx(n){if(!ni)return;let e=Math.min(.1,(n-pd)/1e3);pd=n;let t=Ot.rows.findIndex(s=>Ft>=s.start&&Ft<s.start+s.seconds);t>=0&&Da?.busy()&&Ft+e>=Ot.rows[t].start+Ot.rows[t].seconds&&Bs<7?Bs=(Bs||Ot.rows[t].seconds)+e:(Ft+=e,Bs=0);let i=Ot.rows.findIndex(s=>Ft>=s.start&&Ft<s.start+s.seconds);if(i>=0&&i!==gd&&(gd=i,TT(Ot.rows[i],Ft-Ot.rows[i].start)),Ft>=Ot.seconds){Ft=Ot.seconds,Vn(),qt(),Ft=0,qt.saving||Vn();return}Vn(),requestAnimationFrame(vx)}function Sx(){ni||$e("play").disabled||(Ft>=Ot.seconds-.05&&(Ft=0),ni=!0,gd=-1,Bs=0,$e("play").textContent="Pause",pd=performance.now(),requestAnimationFrame(vx))}function qt(){ni=!1,Md(),Bs=0,$e("play").textContent="Play",zn?.finish()}$e("play").onclick=()=>ni?qt():Sx();$e("time").oninput=()=>{zn||(ni&&qt(),Ft=$e("time").value/1e3*Ot.seconds,Vn())};$e("shot").onchange=Vn;$e("captions").onchange=()=>{md=null,Vn()};$e("voices").onchange=()=>{!$e("voices").checked&&ps&&ps.cancel()};function AT(n){let{pen:e,flat:t}=zn,{width:i,height:s}=t;if(e.drawImage(mh,0,0,i,s),!n||!$e("captions").checked)return;let r=Math.round(s*.042);e.font=`600 ${r}px system-ui`,e.textAlign="center",e.textBaseline="middle";let o=[""];for(let h of n.text.split(/\s+/)){let f=(o.at(-1)+" "+h).trim();e.measureText(f).width>i*.84&&o.at(-1)?o.push(h):o[o.length-1]=f}let a=Math.max(...o.map(h=>e.measureText(h).width))+r*1.4,l=o.length*r*1.35+r*.6,c=s-r*1.2-l;e.fillStyle="#101318cc",e.beginPath(),e.roundRect((i-a)/2,c,a,l,r*.5),e.fill(),e.fillStyle="#fff",o.forEach((h,f)=>e.fillText(h,i/2,c+r*.98+f*r*1.35))}var ET=!!window.MediaRecorder&&!!mh.captureStream;$e("save").hidden=!ET;$e("save").onclick=()=>{if(zn){qt.cancel=!0,qt();return}qt(),Md();let n=document.createElement("canvas");n.width=1280,n.height=720;let e=n.getContext("2d"),t=n.captureStream(30),i=Pn.lines.some(c=>c.voice),s;i&&(s=_d().createMediaStreamDestination(),t.addTrack(s.stream.getAudioTracks()[0]));let r=(i?["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/webm;codecs=vp8,opus"]:["video/mp4;codecs=avc1.42E01F","video/webm;codecs=vp8"]).concat("video/webm").find(c=>MediaRecorder.isTypeSupported(c)),o=[],a=new MediaRecorder(t,{...r&&{mimeType:r},videoBitsPerSecond:6e6}),l=[yi.aspect];ks.setPixelRatio(1),ks.setSize(1280,720,!1),yi.aspect=16/9,yi.updateProjectionMatrix(),a.ondataavailable=c=>{c.data.size&&o.push(c.data)},a.onstop=()=>{t.getTracks().forEach(u=>u.stop());let c=qt.cancel;if(qt.cancel=!1,c||!o.length)return ti("Video stopped. Nothing was saved.");let h=a.mimeType.includes("mp4")?"mp4":"webm",f=document.createElement("a");f.href=URL.createObjectURL(new Blob(o,{type:a.mimeType})),f.download="family-story."+h,f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),6e4),ti("Video saved \xB7 "+h.toUpperCase()+(i?"":" \xB7 without sound. Add your own voices to hear them in the video."))},zn={pen:e,flat:n,sink:s,finish(){zn=null,qt.saving=!1,$e("save").textContent="Save video",document.body.classList.remove("filming"),a.state!=="inactive"&&setTimeout(()=>a.stop(),120),yi.aspect=l[0],yd()}},$e("save").textContent="Stop",document.body.classList.add("filming"),ti("Recording. Keep this tab open."),Ft=0,a.start(1e3),Sx()};document.addEventListener("visibilitychange",()=>{document.hidden&&ni&&(zn&&(qt.cancel=!0),qt())});for(let[n,e]of[["parent",hx],["child",cx]]){for(let t of e)$e(n).add(new Option(t.label,t.id));$e(n).value=Pn[n],$e(n).onchange=()=>{qt(),Pn[n]=$e(n).value,xd(),Wi(n)}}for(let[n,e]of["dressParent","dressChild"].entries()){$e(e).add(new Option("Everyday clothes",""));for(let[t,i]of Object.entries(xi))$e(e).add(new Option(i.label,t));$e(e).value=Pn.dress[n],$e(e).onchange=()=>{qt(),Pn.dress[n]=$e(e).value,xd(),Wi(n?"child":"parent")}}var RT={calm:"Calm",happy:"Happy",surprised:"Surprised",worried:"Worried"};function ph(){Ot=ud(Pn.lines),Ft=Math.min(Ft,Ot.seconds),xd(),Vn()}var Na;async function Mx(n,e,t){let i=await _d().decodeAudioData(e);if(i.duration>30)throw Error("Use a voice of up to 30 seconds.");if(i.duration<.2)throw Error("This recording is too short.");n.voice={buffer:i,seconds:i.duration,curve:tx(i.getChannelData(0),i.sampleRate)},ph(),t()}Pn.lines.forEach((n,e)=>{let t=$e("lineOf").content.firstElementChild.cloneNode(!0),i=d=>t.querySelector(d),s=n.who==="parent"?"Parent":"Child";i("b").textContent=e+1+" \xB7 "+s;let r=i("input[type=text]"),o=i("select"),a=i("input[type=file]"),l=i(".record"),c=i(".file"),h=i(".drop"),f=i("small");r.value=n.text,r.setAttribute("aria-label",s+" says"),o.setAttribute("aria-label","Feeling of line "+(e+1));for(let[d,m]of Object.entries(RT))o.add(new Option(m,d));o.value=n.feel;let u=()=>{h.hidden=!n.voice,f.textContent=n.voice?"Own voice \xB7 "+n.voice.seconds.toFixed(1)+" s":""};r.oninput=()=>{n.text=r.value,ph()},o.onchange=()=>{n.feel=o.value,ph()},r.onfocus=()=>{!ni&&!zn&&(Ft=Ot.rows[e].start+Ot.rows[e].seconds*.4,Vn())},c.onclick=()=>a.click(),a.onchange=async()=>{let d=a.files[0];if(a.value="",!!d){qt();try{if(d.size>2e7)throw Error("Use a file of up to 20 MB.");await Mx(n,await d.arrayBuffer(),u),ti("")}catch(m){ti(m.name==="EncodingError"?"This file has no sound the browser can read.":m.message)}}},h.onclick=()=>{qt(),delete n.voice,ph(),u()},l.hidden=!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder,l.onclick=async()=>{if(Na){Na.stop();return}qt(),l.disabled=!0;try{let d=await navigator.mediaDevices.getUserMedia({audio:!0}),m=new MediaRecorder(d),_=[];m.ondataavailable=p=>_.push(p.data);let g=setTimeout(()=>Na?.stop(),3e4);m.onstop=async()=>{clearTimeout(g),Na=null,d.getTracks().forEach(p=>p.stop()),l.textContent="Record",l.classList.remove("on");try{await Mx(n,await new Blob(_).arrayBuffer(),u),ti("")}catch(p){ti(p.message)}},Na={stop(){m.state!=="inactive"&&m.stop()}},m.start(),l.textContent="Stop",l.classList.add("on"),ti("Say the line, then press Stop.")}catch{ti("The microphone is not available. Choose a sound file instead.")}l.disabled=!1},u(),$e("lines").append(t)});$e("reset").onclick=()=>{qt();try{localStorage.removeItem("hs-story")}catch{}location.reload()};$e("voices").parentElement.hidden=!ps;mh.addEventListener("webglcontextlost",n=>{n.preventDefault(),qt(),ti("The 3D view stopped. Reload the page.")});window.story={at(n){qt(),Ft=n,xo.to.copy(Gi.to),Vn(),Vn()},plan:()=>Ot,people:kn};await Promise.all([Wi("parent"),Wi("child")]);yd();Vn();window.story.ready=!0;
