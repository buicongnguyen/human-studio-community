/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cd=0,Ch=1,Id=2;var Ro=1,Pd=2,vr=3,ei=0,hn=1,mt=2,ws=0,br=1,Ih=2,Ph=3,Lh=4,Ld=5;var Ts=100,Nd=101,Dd=102,Ud=103,Fd=104,Od=200,Bd=201,kd=202,zd=203,Nh=204,Dh=205,Vd=206,Hd=207,Gd=208,Wd=209,Xd=210,qd=211,Yd=212,jd=213,Zd=214,Ha=0,Ga=1,Wa=2,sr=3,Xa=4,qa=5,Ya=6,ja=7,pc=0,Kd=1,Jd=2,ti=0,Uh=1,Fh=2,Oh=3,Bh=4,kh=5,zh=6,Vh=7,Mh="attached",$d="detached",Hh=300,Ei=301,$i=302,Co=303,Io=304,Zi=1e3,bn=1001,rr=1002,xt=1003,Sr=1004;var Po=1005;var Ot=1006,mc=1007;var ni=1008;var pn=1009,Gh=1010,Wh=1011,wr=1012,gc=1013,kn=1014,un=1015,zn=1016,xc=1017,yc=1018,As=1020,Xh=35902,qh=35899,Yh=1021,jh=1022,An=1023,qn=1026,ii=1027,_c=1028,Mc=1029,Qi=1030,vc=1031;var bc=1033,Lo=33776,No=33777,Do=33778,Uo=33779,Sc=35840,wc=35841,Tc=35842,Ac=35843,Ec=36196,Rc=37492,Cc=37496,Ic=37488,Pc=37489,Fo=37490,Lc=37491,Nc=37808,Dc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,kc=37814,zc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,jc=36494,Zc=36495,Kc=36283,Jc=36284,Oo=36285,$c=36286,Qd=2200,ep=2201,tp=2202,ms=2300,gs=2301,za=2302,vh=2303,ds=2400,ps=2401,Qr=2402,Qc=2500,np=2501,Zh=0,Bo=1,Tr=2,ip=3200;var ko=0,sp=1,Ri="",bt="srgb",on="srgb-linear",eo="linear",ht="srgb";var Va=7680;var rp=519,op=512,ap=513,cp=514,Kh=515,lp=516,hp=517,Jh=518,$h=519,Qh=35044;var eu="300 es",Sn=2e3,or=2001;function n0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var i0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(i0.Float16Array=Float16Array);function s0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){let i=ar("canvas");return i.style.display="block",i}var zf={},cr=null;function to(...i){let e="THREE."+i.shift();cr?cr("log",e,...i):console.log(e,...i)}function fp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=fp(i);let e="THREE."+i.shift();if(cr)cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=fp(i);let e="THREE."+i.shift();if(cr)cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){let e=i.join(" ");e in zf||(zf[e]=!0,Oe(...i))}function dp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pp={[Ha]:Ha,[Wa]:Ya,[Xa]:Xa,[sr]:qa,[Ga]:Ga,[Ya]:Wa,[ja]:ja,[qa]:sr},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,Jr=Math.PI/180,xs=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function tu(i,e){return(i%e+e)%e}function r0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function o0(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function a0(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function c0(i,e=1){return e-Math.abs(tu(i,e*2)-e)}function l0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function u0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f0(i,e){return i+Math.random()*(e-i)}function d0(i){return i*(.5-Math.random())}function p0(i){i!==void 0&&(Vf=i);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(i){return i*Jr}function g0(i){return i*xs}function x0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function y0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function el(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var re={DEG2RAD:Jr,RAD2DEG:xs,generateUUID:si,clamp:it,euclideanModulo:tu,mapLinear:r0,inverseLerp:o0,lerp:$r,damp:a0,pingpong:c0,smoothstep:l0,smootherstep:h0,randInt:u0,randFloat:f0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:x0,ceilPowerOfTwo:y0,floorPowerOfTwo:zo,setQuaternionFromProperEuler:_0,normalize:iu,denormalize:nu},He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==p){let x=c*f+l*d+h*p+u*_;x<0&&(f=-f,d=-d,p=-p,_=-_,x=-x);let m=1-a;if(x<.9995){let y=Math.acos(x),b=Math.sin(y);m=Math.sin(m*y)/b,a=Math.sin(a*y)/b,c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+_*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new z,Hf=new Ie,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],x=s[3],m=s[6],y=s[1],b=s[4],T=s[7],S=s[2],w=s[5],g=s[8];return r[0]=o*_+a*y+c*S,r[3]=o*x+a*b+c*w,r[6]=o*m+a*T+c*g,r[1]=l*_+h*y+u*S,r[4]=l*x+h*b+u*w,r[7]=l*m+h*T+u*g,r[2]=f*_+d*y+p*S,r[5]=f*x+d*b+p*w,r[8]=f*m+d*T+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jl=new je,Gf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var et=M0();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=ar("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v0=0,Yn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var b0=0,Kl=new z,Bt=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=Ot,o=ni,a=An,c=pn,l=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=si(),this.name="",this.source=new Yn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Hh;Bt.DEFAULT_ANISOTROPY=1;var rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,T=(d+1)/2,S=(m+1)/2,w=(h+f)/4,g=(u+_)/4,M=(p+x)/4;return b>T&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=g/n):T>S?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-p)*(x-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},no=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,x)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,w0)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Gi.crossVectors(n,mn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Gi.crossVectors(n,mn)),Gi.normalize(),la.crossVectors(mn,Gi),s[0]=Gi.x,s[4]=la.x,s[8]=mn.x,s[1]=Gi.y,s[5]=la.y,s[9]=mn.y,s[2]=Gi.z,s[6]=la.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],x=n[10],m=n[14],y=n[3],b=n[7],T=n[11],S=n[15],w=s[0],g=s[4],M=s[8],I=s[12],v=s[1],R=s[5],A=s[9],E=s[13],C=s[2],P=s[6],N=s[10],L=s[14],B=s[3],O=s[7],F=s[11],V=s[15];return r[0]=o*w+a*v+c*C+l*B,r[4]=o*g+a*R+c*P+l*O,r[8]=o*M+a*A+c*N+l*F,r[12]=o*I+a*E+c*L+l*V,r[1]=h*w+u*v+f*C+d*B,r[5]=h*g+u*R+f*P+d*O,r[9]=h*M+u*A+f*N+d*F,r[13]=h*I+u*E+f*L+d*V,r[2]=p*w+_*v+x*C+m*B,r[6]=p*g+_*R+x*P+m*O,r[10]=p*M+_*A+x*N+m*F,r[14]=p*I+_*E+x*L+m*V,r[3]=y*w+b*v+T*C+S*B,r[7]=y*g+b*R+T*P+S*O,r[11]=y*M+b*A+T*N+S*F,r[15]=y*I+b*E+T*L+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],x=e[11],m=e[15],y=c*d-l*f,b=a*d-l*u,T=a*f-c*u,S=o*d-l*h,w=o*f-c*h,g=o*u-a*h;return t*(_*y-x*b+m*T)-n*(p*y-x*S+m*w)+s*(p*b-_*S+m*g)-r*(p*T-_*w+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],x=e[14],m=e[15],y=t*a-n*o,b=t*c-s*o,T=t*l-r*o,S=n*c-s*a,w=n*l-r*a,g=s*l-r*c,M=h*_-u*p,I=h*x-f*p,v=h*m-d*p,R=u*x-f*_,A=u*m-d*_,E=f*m-d*x,C=y*E-b*A+T*R+S*v-w*I+g*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(a*E-c*A+l*R)*P,e[1]=(s*A-n*E-r*R)*P,e[2]=(_*g-x*w+m*S)*P,e[3]=(f*w-u*g-d*S)*P,e[4]=(c*v-o*E-l*I)*P,e[5]=(t*E-s*v+r*I)*P,e[6]=(x*T-p*g-m*b)*P,e[7]=(h*g-f*T+d*b)*P,e[8]=(o*A-a*v+l*M)*P,e[9]=(n*v-t*A-r*M)*P,e[10]=(p*w-_*T+m*y)*P,e[11]=(u*T-h*w-d*y)*P,e[12]=(a*I-o*R-c*M)*P,e[13]=(t*R-n*I+s*M)*P,e[14]=(_*b-p*S-x*y)*P,e[15]=(h*S-u*b+f*y)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,x=o*u,m=a*u,y=c*l,b=c*h,T=c*u,S=n.x,w=n.y,g=n.z;return s[0]=(1-(_+m))*S,s[1]=(d+T)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(d-T)*w,s[5]=(1-(f+m))*w,s[6]=(x+y)*w,s[7]=0,s[8]=(p+b)*g,s[9]=(x-y)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),c=Ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let l=1/o,h=1/a,u=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Sn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===or)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Sn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===or)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new z,Pn=new De,S0=new z(0,0,0),w0=new z(1,1,1),Gi=new z,la=new z,mn=new z,Xf=new De,qf=new Ie,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,Yf=new z,Xs=new Ie,di=new De,ha=new z,Vr=new z,A0=new z,E0=new Ie,jf=new z(1,0,0),Zf=new z(0,1,0),Kf=new z(0,0,1),Jf={type:"added"},R0={type:"removed"},qs={type:"childadded",child:null},Jl={type:"childremoved",child:null},$l=!0,Ql=!0,yt=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Tn,n=new Ie,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new je}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Vr,ha,this.up):di.lookAt(ha,Vr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(di),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),qs.child=e,this.dispatchEvent(qs),qs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,A0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=e}};yt.DEFAULT_UP=new z(0,1,0);var qt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},cs={h:0,s:0,l:0};function eh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=tu(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eh(o,r,e+1/3),this.g=eh(o,r,e),this.b=eh(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=mp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return et.workingToColorSpace(Jt.copy(this),e),Math.round(it(Jt.r*255,0,255))*65536+Math.round(it(Jt.g*255,0,255))*256+Math.round(it(Jt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=bt){et.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(cs),Ln.s===0&&(Ln.h=cs.h),cs.s===0&&(cs.h=Ln.h);let n=$r(Ln.h,cs.h,t),s=$r(Ln.s,cs.s,t),r=$r(Ln.l,cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ae;Ae.NAMES=mp;var so=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ro=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new z,pi=new z,th=new z,mi=new z,Ys=new z,js=new z,$f=new z,nh=new z,ih=new z,sh=new z,rh=new rt,oh=new rt,ah=new rt,oo=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),pi.subVectors(n,t),th.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(pi),c=Nn.dot(th),l=pi.dot(pi),h=pi.dot(th),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return rh.setScalar(0),oh.setScalar(0),ah.setScalar(0),rh.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rh,r.x),o.addScaledVector(oh,r.y),o.addScaledVector(ah,r.z),o}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),pi.subVectors(e,t),Nn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Nn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,n),js.subVectors(r,n),nh.subVectors(e,n);let c=Ys.dot(nh),l=js.dot(nh);if(c<=0&&l<=0)return t.copy(n);ih.subVectors(e,s);let h=Ys.dot(ih),u=js.dot(ih);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Ys,o);sh.subVectors(e,r);let d=Ys.dot(sh),p=js.dot(sh);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(js,a);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return $f.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector($f,a);let m=1/(x+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(Ys,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},an=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hr),fa.subVectors(this.max,Hr),Zs.subVectors(e.a,Hr),Ks.subVectors(e.b,Hr),Js.subVectors(e.c,Hr),!ch(I0,Zs,Ks,Js,fa)))return!1;Wi.subVectors(Ks,Zs),Xi.subVectors(Js,Ks),ls.subVectors(Zs,Js);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ls.z,ls.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ls.z,0,-ls.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ls.y,ls.x,0];return ch(t,Zs,Ks,Js,fa)?(da.crossVectors(Wi,Xi),t=[da.x,da.y,da.z],ch(t,Zs,Ks,Js,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,ua=new an,Zs=new z,Ks=new z,Js=new z,Wi=new z,Xi=new z,ls=new z,Hr=new z,fa=new z,da=new z,hs=new z,I0=[1,0,0,0,1,0,0,0,1];function ch(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hs.fromArray(i,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Nt=new z,pa=new He,P0=0,ke=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?el(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iu(e,this.array)}};var Ki=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hr=class extends ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},L0=new an,Gr=new z,lh=new z,$t=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):L0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(lh)),this.expandByPoint(Gr.copy(e.center).sub(lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},N0=0,vn=new De,hh=new yt,$s=new z,gn=new an,Wr=new an,Gn=new z,ma=new z,ga=new z,ot=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n0(e)?hr:Ki)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return hh.lookAt(e),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,gn.min),ga.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(gn.min,Wr.min),ga.addVectors(gn.max,Wr.max),gn.expandByPoint(ma),gn.expandByPoint(ga)):(gn.expandByPoint(Wr.min),gn.expandByPoint(Wr.max))}gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Gn.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(e,l),Gn.add($s)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new z,c[I]=new z;let h=new z,u=new z,f=new z,d=new He,p=new He,_=new He,x=new z,m=new z;function y(I,v,R){l[I]=l[v]=l[R]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,v),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(A),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(A),a[I].add(x),a[v].add(x),a[R].add(x),c[I].add(m),c[v].add(m),c[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,v=b.length;I<v;++I){let R=b[I],A=R.start,E=R.count;for(let C=A,P=Math.min(e.count,A+E);C<P;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let T=new z,S=new z,w=new z,g=new z;function M(I){w.fromBufferAttribute(s,I),g.copy(w);let v=a[I];T.copy(v),T.sub(w.multiplyScalar(w.dot(v))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),S.crossVectors(g,v);let A=S.dot(c[I])<0?-1:1;o.setXYZW(I,T.x,T.y,T.z,A)}for(let I=0,v=n.count;I<v;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new ke(f,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new z,fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?el(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){to("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){to("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iu(e,this.data.array)}},uh=new z,D0=new z,U0=new je,Un=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uh.subVectors(n,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U0.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},F0=0,cn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=si(),this.name="",this.type="Material",this.blending=br,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Dh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new z,fh=new z,xa=new z,ya=new z,On=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fh.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(fh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=ya.dot(this.direction),c=-ya.dot(xa),l=ya.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fh).addScaledVector(xa,f),d}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,x=t.z-o.z,m=n.x-o.x,y=n.y-o.y,b=n.z-o.z,T=Math.abs(c),S=Math.abs(l),w=Math.abs(h),g,M,I,v,R,A,E,C,P,N,L,B;if(T>=S&&T>=w?(I=c,A=u,P=p,B=m,c>=0?(g=l,M=h,v=f,R=d,E=_,C=x,N=y,L=b):(g=h,M=l,v=d,R=f,E=x,C=_,N=b,L=y)):S>=w?(I=l,A=f,P=_,B=y,l>=0?(g=h,M=c,v=d,R=u,E=x,C=p,N=b,L=m):(g=c,M=h,v=u,R=d,E=p,C=x,N=m,L=b)):(I=h,A=d,P=x,B=b,h>=0?(g=c,M=l,v=u,R=f,E=p,C=_,N=m,L=y):(g=l,M=c,v=f,R=u,E=_,C=p,N=y,L=m)),I===0)return null;let O=g/I,F=M/I,V=1/I,k=v-O*A,W=R-F*A,G=E-O*P,j=C-F*P,Z=N-O*B,te=L-F*B,Q=Z*j-te*G,ce=k*te-W*Z,de=G*W-j*k;if(s){if(Q<0||ce<0||de<0)return null}else if((Q<0||ce<0||de<0)&&(Q>0||ce>0||de>0))return null;let oe=Q+ce+de;if(oe===0)return null;let we=V*(Q*A+ce*P+de*B);return(oe>0?we<0:we>0)?null:this.at(we/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ed=new De,us=new On,_a=new $t,td=new z,Ma=new z,va=new z,ba=new z,nd=new z,id=new z,sd=new z,Sa=new He,wa=new He,Ta=new He,dh=new rt,Aa=new rt,rd=new z,Ea=new z,Gt=class extends yt{constructor(e=new ot,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Aa.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(dh.fromBufferAttribute(o[l],t),a?Aa.addScaledVector(dh,u):Aa.addScaledVector(dh.sub(n),u))}n.add(Aa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(_a.containsPoint(us.origin)===!1&&(us.intersectSphere(_a,td)===null||us.origin.distanceToSquared(td)>(e.far-e.near)**2))&&(ed.copy(r).invert(),us.copy(e.ray).applyMatrix4(ed),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let x=f[p],m=o[x.materialIndex],y=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let T=y,S=b;T<S;T+=3){let w=a.getX(T),g=a.getX(T+1),M=a.getX(T+2);s=Ra(this,m,e,n,l,h,u,w,g,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){let y=a.getX(x),b=a.getX(x+1),T=a.getX(x+2);s=Ra(this,o,e,n,l,h,u,y,b,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let x=f[p],m=o[x.materialIndex],y=Math.max(x.start,d.start),b=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let T=y,S=b;T<S;T+=3){let w=T,g=T+1,M=T+2;s=Ra(this,m,e,n,l,h,u,w,g,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){let y=x,b=x+1,T=x+2;s=Ra(this,o,e,n,l,h,u,y,b,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function O0(i,e,t,n,s,r,o,a){let c;if(e.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ei,a),c===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ea);return l<t.near||l>t.far?null:{distance:l,point:Ea.clone(),object:i}}function Ra(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Ma),i.getVertexAttribute("position",c,va),i.getVertexAttribute("position",l,ba);let h=O0(i,e,t,n,Ma,va,ba,rd);if(h){let u=new z;oo.getBarycoord(rd,Ma,va,ba,u),s&&(i.getVertexAttribute("uv",a,Sa),i.getVertexAttribute("uv",c,wa),i.getVertexAttribute("uv",l,Ta),h.uv=new He().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),r&&(i.getVertexAttribute("uv1",a,Sa),i.getVertexAttribute("uv1",c,wa),i.getVertexAttribute("uv1",l,Ta),h.uv1=new He().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),o&&(i.getVertexAttribute("normal",a,nd),i.getVertexAttribute("normal",c,id),i.getVertexAttribute("normal",l,sd),h.normal=new z().addScaledVector(nd,u.x).addScaledVector(id,u.y).addScaledVector(sd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};oo.getNormal(Ma,va,ba,f.normal),h.face=f,h.barycoord=u}return h}var Xr=new rt,od=new rt,ad=new rt,cd=new rt,qr=new rt,Ca=new z,ph=new $t,ld=new De,mh=new On,kt=class extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mh,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ph.copy(this.boundingSphere),ph.applyMatrix4(s),e.ray.intersectsSphere(ph)!==!1&&(ld.copy(s).invert(),mh.copy(e.ray).applyMatrix4(ld),!(this.boundingBox!==null&&mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,qr),n.x=qr.x,n.y=qr.y,n.z=qr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$d?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;od.fromBufferAttribute(s.attributes.skinIndex,e),ad.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xr.copy(t),t.set(0,0,0,0)):(Xr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ad.getComponent(r);if(o!==0){let a=od.getComponent(r);cd.copy(Xr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(cd,o)}}return t.isVector4&&(t.w=Xr.w),t.applyMatrix4(this.bindMatrixInverse)}},dr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends Bt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=xt,h=xt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hd=new De,B0=new De,ao=class i{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:B0;hd.multiplyMatrices(a,t[r]),hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pr(t,e,e,An,un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new dr),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Mi=class extends ke{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new De,ud=new De,Ia=[],fd=new an,k0=new De,Yr=new Gt,jr=new $t,ys=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),fd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),jr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),ud.multiplyMatrices(n,Qs),Yr.matrixWorld=ud,Yr.raycast(e,Ia);for(let o=0,a=Ia.length;o<a;o++){let c=Ia[o];c.instanceId=r,c.object=this,t.push(c)}Ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,_c,un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new $t,z0=new He(.5,.5),Pa=new z,Ji=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],x=r[10],m=r[11],y=r[12],b=r[13],T=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,m-p,S-y).normalize(),s[1].setComponents(l+o,d+h,m+p,S+y).normalize(),s[2].setComponents(l+a,d+u,m+_,S+b).normalize(),s[3].setComponents(l-a,d-u,m-_,S-b).normalize(),n)s[4].setComponents(c,f,x,T).normalize(),s[5].setComponents(l-c,d-f,m-x,S-T).normalize();else if(s[4].setComponents(l-c,d-f,m-x,S-T).normalize(),t===Sn)s[5].setComponents(l+c,d+f,m+x,S+T).normalize();else if(t===or)s[5].setComponents(c,f,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=z0.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new De,$a=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _s=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new z,ec=new z,pd=new De,Zr=new On,La=new $t,gh=new z,md=new z,Ms=class extends yt{constructor(e=new ot,t=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),ec.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(ec);e.setAttribute("lineDistance",new ct(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;pd.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(pd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,x=p-1;_<x;_+=l){let m=h.getX(_),y=h.getX(_+1),b=Na(this,e,Zr,c,m,y,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),x=h.getX(d),m=Na(this,e,Zr,c,_,x,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,x=p-1;_<x;_+=l){let m=Na(this,e,Zr,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Na(this,e,Zr,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,ec,gh,md)>n)return;gh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(gh);if(!(l<e.near||l>e.far))return{distance:l,point:md.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new z,xd=new z,mr=class extends Ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),xd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(xd);e.setAttribute("lineDistance",new ct(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends Ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gr=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yd=new De,bh=new On,Da=new $t,Ua=new z,lo=class extends yt{constructor(e=new ot,t=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;yd.copy(s).invert(),bh.copy(e.ray).applyMatrix4(yd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){let x=l.getX(p);Ua.fromBufferAttribute(u,x),_d(Ua,x,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Ua.fromBufferAttribute(u,p),_d(Ua,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _d(i,e,t,n,s,r,o){let a=bh.distanceSqToPoint(i);if(a<t){let c=new z;bh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends Bt{constructor(e=[],t=Ei,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jn=class extends Bt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Bt{constructor(e,t,n=kn,s,r,o,a=xt,c=xt,l,h=qn,u=1){if(h!==qn&&h!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uo=class extends vi{constructor(e,t=kn,n=Ei,s,r,o=xt,a=xt,c,l=qn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fo=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(_,x,m,y,b,T,S,w,g,M,I){let v=T/g,R=S/M,A=T/2,E=S/2,C=w/2,P=g+1,N=M+1,L=0,B=0,O=new z;for(let F=0;F<N;F++){let V=F*R-E;for(let k=0;k<P;k++){let W=k*v-A;O[_]=W*y,O[x]=V*b,O[m]=C,l.push(O.x,O.y,O.z),O[_]=0,O[x]=0,O[m]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(k/g),u.push(1-F/M),L+=1}}for(let F=0;F<M;F++)for(let V=0;V<g;V++){let k=f+V+P*F,W=f+V+P*(F+1),G=f+(V+1)+P*(F+1),j=f+(V+1)+P*F;c.push(k,W,j),c.push(W,G,j),B+=6}a.addGroup(d,B,I),d+=B,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var po=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new He;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xr=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],x=n/2,m=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function y(){let T=new z,S=new z,w=0,g=(t-e)/n;for(let M=0;M<=r;M++){let I=[],v=M/r,R=v*(t-e)+e;for(let A=0;A<=s;A++){let E=A/s,C=E*c+a,P=Math.sin(C),N=Math.cos(C);S.x=R*P,S.y=-v*n+x,S.z=R*N,u.push(S.x,S.y,S.z),T.set(P,g,N).normalize(),f.push(T.x,T.y,T.z),d.push(E,1-v),I.push(p++)}_.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let v=_[I][M],R=_[I+1][M],A=_[I+1][M+1],E=_[I][M+1];(e>0||I!==0)&&(h.push(v,R,E),w+=3),(t>0||I!==r-1)&&(h.push(R,A,E),w+=3)}l.addGroup(m,w,0),m+=w}function b(T){let S=p,w=new He,g=new z,M=0,I=T===!0?e:t,v=T===!0?1:-1;for(let A=1;A<=s;A++)u.push(0,x*v,0),f.push(0,v,0),d.push(.5,.5),p++;let R=p;for(let A=0;A<=s;A++){let C=A/s*c+a,P=Math.cos(C),N=Math.sin(C);g.x=I*N,g.y=x*v,g.z=I*P,u.push(g.x,g.y,g.z),f.push(0,v,0),w.x=P*.5+.5,w.y=N*.5*v+.5,d.push(w.x,w.y),p++}for(let A=0;A<s;A++){let E=S+A,C=R+A;T===!0?h.push(C,C+1,E):h.push(C+1,C,E),M+=3}l.addGroup(m,M,T===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tc=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new z,T=new z,S=new z;for(let w=0;w<t.length;w+=3)d(t[w+0],b),d(t[w+1],T),d(t[w+2],S),c(b,T,S,y)}function c(y,b,T,S){let w=S+1,g=[];for(let M=0;M<=w;M++){g[M]=[];let I=y.clone().lerp(T,M/w),v=b.clone().lerp(T,M/w),R=w-M;for(let A=0;A<=R;A++)A===0&&M===w?g[M][A]=I:g[M][A]=I.clone().lerp(v,A/R)}for(let M=0;M<w;M++)for(let I=0;I<2*(w-M)-1;I++){let v=Math.floor(I/2);I%2===0?(f(g[M][v+1]),f(g[M+1][v]),f(g[M][v])):(f(g[M][v+1]),f(g[M+1][v+1]),f(g[M+1][v]))}}function l(y){let b=new z;for(let T=0;T<r.length;T+=3)b.x=r[T+0],b.y=r[T+1],b.z=r[T+2],b.normalize().multiplyScalar(y),r[T+0]=b.x,r[T+1]=b.y,r[T+2]=b.z}function h(){let y=new z;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let T=x(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(T,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],T=o[y+2],S=o[y+4],w=Math.max(b,T,S),g=Math.min(b,T,S);w>.9&&g<.1&&(b<.2&&(o[y+0]+=1),T<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let T=y*3;b.x=e[T+0],b.y=e[T+1],b.z=e[T+2]}function p(){let y=new z,b=new z,T=new z,S=new z,w=new He,g=new He,M=new He;for(let I=0,v=0;I<r.length;I+=9,v+=6){y.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),w.set(o[v+0],o[v+1]),g.set(o[v+2],o[v+3]),M.set(o[v+4],o[v+5]),S.copy(y).add(b).add(T).divideScalar(3);let R=x(S);_(w,v+0,y,R),_(g,v+2,b,R),_(M,v+4,T,R)}}function _(y,b,T,S){S<0&&y.x===1&&(o[b]=y.x-1),T.x===0&&T.z===0&&(o[b]=S/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var mo=class i extends tc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var go=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],_=[],x=[];for(let m=0;m<h;m++){let y=m*f-o;for(let b=0;b<l;b++){let T=b*u-r;p.push(T,-y,0),_.push(0,0,1),x.push(b/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let b=y+l*m,T=y+l*(m+1),S=y+1+l*(m+1),w=y+1+l*m;d.push(b,T,w),d.push(T,S,w)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Md(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function V0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var gp={clone:Es,merge:Qt},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=V0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_t=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends _t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xo=class extends cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ic=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function W0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function X0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends Kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ds,endingEnd:ds}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ps:r=e,a=2*t-n;break;case Qr:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ps:o=e,c=2*n-t;break;case Qr:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,x=_*p,m=-f*x+2*f*_-f*p,y=(1+f)*x+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-d)*x+(1.5+d)*_+.5*p,T=d*x-d*_;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[l+S]+b*o[c+S]+T*o[u+S];return r}},yo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},oc=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ac=class extends Kn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let x=0;x!==a;++x)r[x]=o[l+x]*_+o[c+x]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],x=o[c+p],m=d*f+p*2,y=u[m],b=u[m+1],T=e*f+p*2,S=h[T],w=h[T+1],g=Y0(n,t,y,S,s);r[p]=xp(g,_,b,w,x)}return r}};function xp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function q0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Y0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=xp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=q0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kr(e.settings)&&(n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kr(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kr(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&s0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=gs;var Si=class extends dn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ms;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="color";var wi=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="number";var cc=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Bn=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};Bn.prototype.ValueTypeName="quaternion";Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends dn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ms;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Jn.prototype.ValueTypeName="vector";var $n=class{constructor(e="",t=-1,n=[],s=Qc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Z0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=W0(c);c=vd(c,1,h),l=vd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function j0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Jn;case"color":return _o;case"quaternion":return Bn;case"bool":case"boolean":return Si;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Z0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=j0(i.type);if(i.times===void 0){let n=[],s=[];X0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Kr(i.settings)&&(t.settings={inTangents:ji(i.settings.inTangents,Float32Array),outTangents:ji(i.settings.outTangents,Float32Array)}),t}var Xn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(wd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!wd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new lc,Qn=class{constructor(e){this.manager=e!==void 0?e:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},Sh=class extends Error{constructor(e,t){super(e),this.response=t}},yr=class extends Qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:s});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=yi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,x=new ReadableStream({start(m){y();function y(){u.read().then(({done:b,value:T})=>{if(b)m.close();else{_+=T.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let w=0,g=h.length;w<g;w++){let M=h[w];M.onProgress&&M.onProgress(S)}m.enqueue(T),y()}},b=>{m.error(b)})}}});return new Response(x)}else throw new Sh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Xn.add(`file:${e}`,l);let h=yi[e];delete yi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=new WeakMap,hc=class extends Qn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=er.get(o);u===void 0&&(u=[],er.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ar("img");function c(){h(),t&&t(this);let u=er.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}er.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Xn.remove(`image:${e}`);let f=er.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Mo=class extends Qn{constructor(e){super(e)}load(e,t,n,s){let r=new Bt,o=new hc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vs=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vo=class extends vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xh=new De,Td=new z,Ad=new z,_r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===or||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new z,Oa=new Ie,Wn=new z,bo=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Oa,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fa,Oa,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new z,Ed=new He,Rd=new He,Ft=class extends bo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Rd),t.subVectors(Rd,Ed)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wh=class extends _r{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},So=class extends vs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Th=class extends _r{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},wo=class extends vs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends bo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends _r{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yh=new WeakMap,To=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{yh.has(o)===!0?(s&&s(yh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),yh.set(c,l),Xn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Xn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tr=-90,nr=1,Mr=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new Ft(tr,nr,e,t);r.layers=this.layers,this.add(r);let o=new Ft(tr,nr,e,t);o.layers=this.layers,this.add(o);let a=new Ft(tr,nr,e,t);a.layers=this.layers,this.add(a);let c=new Ft(tr,nr,e,t);c.layers=this.layers,this.add(c);let l=new Ft(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Ie.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Ie.multiplyQuaternionsFlat(e,o,e,t,e,n),Ie.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},ru="\\[\\]\\.:\\/",K0=new RegExp("["+ru+"]","g"),ou="[^"+ru+"]",J0="[^"+ru.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",ou),Q0=/(WCOD+)?/.source.replace("WCOD",J0),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),nx=new RegExp("^"+$0+Q0+ex+tx+"$"),ix=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],Eh=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(t.objectIndex)||Ba.includes(s)||Ba.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Eh;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ds,endingEnd:ds};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=ep,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case np:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Qc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===tp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Qd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=ps,s.endingEnd=ps):(e?s.endingStart=this.zeroSlopeAtStart?ps:ds:s.endingStart=Qr,t?s.endingEnd=this.zeroSlopeAtEnd?ps:ds:s.endingEnd=Qr),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let c=0,l=a.length;c!==l;++c)a[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},sx=new Float32Array(1),Ao=class extends Fn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;p=new fc(ut.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),c.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yo(new Float32Array(2),new Float32Array(2),1,sx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?$n.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip.get(a),l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Qc),c!==void 0){let u=c.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new dc(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?$n.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Rh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Yi=new z,ka=new De,_h=new De,Eo=class extends mr{constructor(e){let t=_p(e),n=new ot,s=[],r=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new ct(s,3)),n.setAttribute("color",new ct(r,3));let o=new _s({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Ae(255),c=new Ae(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");_h.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(ka.multiplyMatrices(_h,a.matrixWorld),Yi.setFromMatrixPosition(ka),s.setXYZ(o,Yi.x,Yi.y,Yi.z),ka.multiplyMatrices(_h,a.parent.matrixWorld),Yi.setFromMatrixPosition(ka),s.setXYZ(o+1,Yi.x,Yi.y,Yi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function _p(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(..._p(i.children[t]));return e}function au(i,e,t,n){let s=rx(n);switch(t){case Yh:return i*e;case _c:return i*e/s.components*s.byteLength;case Mc:return i*e/s.components*s.byteLength;case Qi:return i*e*2/s.components*s.byteLength;case vc:return i*e*2/s.components*s.byteLength;case jh:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case bc:return i*e*4/s.components*s.byteLength;case Lo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:case Ac:return Math.max(i,16)*Math.max(e,8)/4;case Sc:case Tc:return Math.max(i,8)*Math.max(e,8)/2;case Ec:case Rc:case Ic:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Fo:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yc:case jc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oo:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rx(i){switch(i){case pn:case Gh:return{byteLength:1,components:1};case wr:case Wh:case zn:return{byteLength:2,components:1};case xc:case yc:return{byteLength:2,components:4};case kn:case gc:case un:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cx(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let x=f[p];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ANISOTROPY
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
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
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
#endif`,oy=`uniform sampler2D dfgLUT;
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
}`,ay=`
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Py=`#ifdef USE_NORMALMAP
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
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,By=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,L_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,U_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,z_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:lx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:yx,begin_vertex:_x,beginnormal_vertex:Mx,bsdfs:vx,iridescence_fragment:bx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:wx,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Ex,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Ix,color_vertex:Px,common:Lx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:Bx,colorspace_pars_fragment:kx,envmap_fragment:zx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Hx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:ey,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:jx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Kx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:$x,lights_pars_begin:Qx,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:cy,lights_fragment_end:ly,lightprobes_pars_fragment:hy,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:xy,map_particle_pars_fragment:yy,metalnessmap_fragment:_y,metalnessmap_pars_fragment:My,morphinstance_vertex:vy,morphcolor_vertex:by,morphnormal_vertex:Sy,morphtarget_pars_vertex:wy,morphtarget_vertex:Ty,normal_fragment_begin:Ay,normal_fragment_maps:Ey,normal_pars_fragment:Ry,normal_pars_vertex:Cy,normal_vertex:Iy,normalmap_pars_fragment:Py,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Dy,iridescence_pars_fragment:Uy,opaque_fragment:Fy,packing:Oy,premultiplied_alpha_fragment:By,project_vertex:ky,dithering_fragment:zy,dithering_pars_fragment:Vy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:Xy,shadowmap_vertex:qy,shadowmask_pars_fragment:Yy,skinbase_vertex:jy,skinning_pars_vertex:Zy,skinning_vertex:Ky,skinnormal_vertex:Jy,specularmap_fragment:$y,specularmap_pars_fragment:Qy,tonemapping_fragment:e_,tonemapping_pars_fragment:t_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:c_,background_frag:l_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:x_,equirect_vert:y_,equirect_frag:__,linedashed_vert:M_,linedashed_frag:v_,meshbasic_vert:b_,meshbasic_frag:S_,meshlambert_vert:w_,meshlambert_frag:T_,meshmatcap_vert:A_,meshmatcap_frag:E_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:I_,meshphong_frag:P_,meshphysical_vert:L_,meshphysical_frag:N_,meshtoon_vert:D_,meshtoon_frag:U_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:k_,sprite_vert:z_,sprite_frag:V_},Go=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ws});r.uniforms.tEquirect.value=t;let o=new Gt(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=Ot),new Mr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},il=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Gt(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sl(i,e,t){return new Go(i,{minFilter:ni,generateMipmaps:e,type:zn,colorSpace:on,depthBuffer:t})}function Er(i,e,t){return new Zn({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:hn,blending:ws,depthTest:!1,depthWrite:!1})}function Mp(i){return Er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(i){return Er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H_=256,bp=256,G_=512,hu=class{constructor(e){this._cubeMapGenerator=new il(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(zo(6/r),16),H_),a=Math.min(2*o,bp),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sl(o,!1,!1),n.texture.minFilter=Ot);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=W_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ei||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zo(s),bp),G_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function W_(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},oi={basic:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Qt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Qt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Qt([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Qt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Qt([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Qt([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Qt([Se.common,Se.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Qt([Se.lights,Se.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};oi.physical={uniforms:Qt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var tl={r:0,b:0,g:0},X_=new De,Hp=new je;Hp.set(-1,0,0,0,1,0,0,0,1);function q_(i,e,t,n,s,r){let o=new Ae(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function _(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let g=w.mapping;(g===Ei||g===$i||g===Co||g===Io)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=x(S):w=e.get(w)}return w}function x(S){let w=S.background,g=d.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(S,g));let M=S.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==M){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new hu(i)),g.renderTarget=p.fromTexture(w,M,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function m(S){let w=!1,g=_(S);g===null?b(o,a):g&&g.isColor&&(b(g,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,w){let g=_(w);g&&g.isCubeTexture?(l===void 0&&(l=new Gt(new bi(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Es(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,I,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(X_.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hp),l.material.toneMapped=et.getTransfer(g.colorSpace)!==ht,(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Gt(new go(2,2),new Zn({name:"BackgroundMaterial",uniforms:Es(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=et.getTransfer(g.colorSpace)!==ht,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function b(S,w){S.getRGB(tl,su(i)),t.buffers.color.setClear(tl.r,tl.g,tl.b,w,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,b(o,a)},render:m,addToRenderList:y,dispose:T}}function Y_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,A,E,C,P){let N=!1,L=u(R,C,E,A);r!==L&&(r=L,l(r.object)),N=d(R,C,E,P),N&&p(R,C,E,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,T(R,A,E,C),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,A,E,C){let P=C.wireframe===!0,N=n[A.id];N===void 0&&(N={},n[A.id]=N);let L=R.isInstancedMesh===!0?R.id:0,B=N[L];B===void 0&&(B={},N[L]=B);let O=B[E.id];O===void 0&&(O={},B[E.id]=O);let F=O[P];return F===void 0&&(F=f(c()),O[P]=F),F}function f(R){let A=[],E=[],C=[];for(let P=0;P<t;P++)A[P]=0,E[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:E,attributeDivisors:C,object:R,attributes:{},index:null}}function d(R,A,E,C){let P=r.attributes,N=A.attributes,L=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let V=P[O],k=N[O];if(k===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),V===void 0||V.attribute!==k||k&&V.data!==k.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function p(R,A,E,C){let P={},N=A.attributes,L=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let V=N[O];V===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let k={};k.attribute=V,V&&V.data&&(k.data=V.data),P[O]=k,L++}r.attributes=P,r.attributesNum=L,r.index=C}function _(){let R=r.newAttributes;for(let A=0,E=R.length;A<E;A++)R[A]=0}function x(R){m(R,0)}function m(R,A){let E=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;E[R]=1,C[R]===0&&(i.enableVertexAttribArray(R),C[R]=1),P[R]!==A&&(i.vertexAttribDivisor(R,A),P[R]=A)}function y(){let R=r.newAttributes,A=r.enabledAttributes;for(let E=0,C=A.length;E<C;E++)A[E]!==R[E]&&(i.disableVertexAttribArray(E),A[E]=0)}function b(R,A,E,C,P,N,L){L===!0?i.vertexAttribIPointer(R,A,E,P,N):i.vertexAttribPointer(R,A,E,C,P,N)}function T(R,A,E,C){_();let P=C.attributes,N=E.getAttributes(),L=A.defaultAttributeValues;for(let B in N){let O=N[B];if(O.location>=0){let F=P[B];if(F===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(F=R.instanceColor)),F!==void 0){let V=F.normalized,k=F.itemSize,W=e.get(F);if(W===void 0)continue;let G=W.buffer,j=W.type,Z=W.bytesPerElement,te=j===i.INT||j===i.UNSIGNED_INT||F.gpuType===gc;if(F.isInterleavedBufferAttribute){let Q=F.data,ce=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,de=F.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let oe=0;oe<O.locationSize;oe++)m(O.location+oe,Q.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<O.locationSize;oe++)x(O.location+oe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let oe=0;oe<O.locationSize;oe++)b(O.location+oe,k/O.locationSize,j,V,ce*Z,(de+k/O.locationSize*oe)*Z,te)}else{if(F.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q,F.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Q=0;Q<O.locationSize;Q++)x(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Q=0;Q<O.locationSize;Q++)b(O.location+Q,k/O.locationSize,j,V,k*Z,k/O.locationSize*Q*Z,te)}}else if(L!==void 0){let V=L[B];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}y()}function S(){I();for(let R in n){let A=n[R];for(let E in A){let C=A[E];for(let P in C){let N=C[P];for(let L in N)h(N[L].object),delete N[L];delete C[P]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let A=n[R.id];for(let E in A){let C=A[E];for(let P in C){let N=C[P];for(let L in N)h(N[L].object),delete N[L];delete C[P]}}delete n[R.id]}function g(R){for(let A in n){let E=n[A];for(let C in E){let P=E[C];if(P[R.id]===void 0)continue;let N=P[R.id];for(let L in N)h(N[L].object),delete N[L];delete P[R.id]}}}function M(R){for(let A in n){let E=n[A],C=R.isInstancedMesh===!0?R.id:0,P=E[C];if(P!==void 0){for(let N in P){let L=P[N];for(let B in L)h(L[B].object),delete L[B];delete P[N]}delete E[C],Object.keys(E).length===0&&delete n[A]}}}function I(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function j_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Z_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==An&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==pn&&g!==un&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:T,maxSamples:S,samples:w}}function K_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Un,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let y=r?0:n,b=y*4,T=m.clippingState||null;c.value=T,T=h(p,f,b,d);for(let S=0;S!==b;++S)T[S]=t[S];m.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=c.value,p!==!0||x===null){let m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let b=0,T=d;b!==_;++b,T+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(x,T),x[T+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Sp=256,J_=3,$_=20,Gp=256,Wp=16,Q_=3,eM=new z,tM=new Ae,rl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new il(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=eM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(tM));let x=new Mr(n,s,h);return x.position.copy(a),x.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sp,zo(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===$i?this._setSize(e.image.length===0?Sp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sl(e,!1,!1),n=Math.log2(e)-J_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nM(),this._integrationMaterial=iM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Q_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Gp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function nM(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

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
	`)}function iM(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function sM(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function rM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Co||d===Io)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Go(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Co||d===Io,_=d===Ei||d===$i;if(p||_){let x=t.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new rl(i)),x=p?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new rl(i)),x=p?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function a(f,d){return d===Co?f.mapping=Ei:d===Io&&(f.mapping=$i),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function oM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function aM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let x in _)e.update(_[x],i.ARRAY_BUFFER)}function u(p){let _=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,b=x.count>=65535?hr:Ki,T=new b(Math.ceil(y/3)*6,1),S=T.array;if(_!==null){let g=_.array;m=_.version;for(let M=0,I=0;M<y;M+=3){let v=g[M+0],R=g[M+1],A=g[M+2];S[I++]=v,S[I++]=R,S[I++]=R,S[I++]=A,S[I++]=A,S[I++]=v}}else{m=x.version;for(let g=0,M=0;g<y;g+=3){let I=g+0,v=g+1,R=g+2;S[M++]=I,S[M++]=v,S[M++]=v,S[M++]=R,S[M++]=R,S[M++]=I}}T.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,T)}function f(p){let _=r.get(p);if(_){let x=p.index;x!==null&&_.version<x.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function cM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let x=0;x<d;x++)_+=f[x];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function lM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hM(i,e,t){let n=new WeakMap,s=new rt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let T=a.attributes.position.count*b,S=1;T>e.maxTextureSize&&(S=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let w=new Float32Array(T*S*4*u),g=new no(w,T,S,u);g.type=un,g.needsUpdate=!0;let M=b*4;for(let v=0;v<u;v++){let R=x[v],A=m[v],E=y[v],C=T*S*4*v;for(let P=0;P<R.count;P++){let N=P*M;d===!0&&(s.fromBufferAttribute(R,P),w[C+N+0]=s.x,w[C+N+1]=s.y,w[C+N+2]=s.z,w[C+N+3]=0),p===!0&&(s.fromBufferAttribute(A,P),w[C+N+4]=s.x,w[C+N+5]=s.y,w[C+N+6]=s.z,w[C+N+7]=0),_===!0&&(s.fromBufferAttribute(E,P),w[C+N+8]=s.x,w[C+N+9]=s.y,w[C+N+10]=s.z,w[C+N+11]=E.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new He(T,S)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uM(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var fM={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function dM(i,e,t,n,s,r){let o=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ot;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Gt(h,u),d=new bs(-1,1,1,-1,0,1),p=null,_=null,x=!1,m,y=null,b=[],T=!1,S=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),c!==null&&c.setSize(w,g);for(let M=0;M<b.length;M++){let I=b[M];I.setSize&&I.setSize(w,g)}},this.setEffects=function(w){b=w,T=b.length>0&&b[0].isRenderPass===!0;let g=o.width,M=o.height;b.length>0&&a===null&&(a=new xn(g,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new xn(g,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(v=>v.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new vi(g,M),r===!0&&(l.format=ii,l.type=As)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let v=0;v<b.length;v++){let R=b[v];R.setSize&&R.setSize(g,M),I&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,g){if(x||w.toneMapping===ti&&b.length===0)return!1;if(y=g,g!==null){let M=g.width,I=g.height;(o.width!==M||o.height!==I)&&this.setSize(M,I)}return T===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=ti,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=m,x=!0;let g=performance.now(),M=(g-S)/1e3;S=g;let I=o,v=a;for(let R=0;R<b.length;R++){let A=b[R];A.enabled!==!1&&(A.render(w,v,I,M),A.needsSwap!==!1&&(I=v,v=v===a?c:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},et.getTransfer(p)===ht&&(u.defines.SRGB_TRANSFER="");let R=fM[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(f,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Xp=new Bt,qp=new vi(1,1),Yp=new uo(1),jp=new no,Zp=new Ja,Kp=new ho,wp=[],Tp=[],Ap=new Float32Array(16),Ep=new Float32Array(9),Rp=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=Tp[e];t===void 0&&(t=new Int32Array(e),Tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function yM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),Vt(t,n)}}function _M(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Ep.set(n),i.uniformMatrix3fv(this.addr,!1,Ep),Vt(t,n)}}function MM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),Vt(t,n)}}function vM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function cl(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cl(qp):r=Xp,t.setTexture2D(e||r,s)}function IM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zp,s)}function PM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cl(Yp):r=Kp,t.setTextureCube(e||r,s)}function LM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jp,s)}function NM(i){switch(i){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return xM;case 35674:return yM;case 35675:return _M;case 35676:return MM;case 5124:case 35670:return vM;case 35667:case 35671:return bM;case 35668:case 35672:return SM;case 35669:case 35673:return wM;case 5125:return TM;case 36294:return AM;case 36295:return EM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return IM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return LM}}function DM(i,e){i.uniform1fv(this.addr,e)}function UM(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function FM(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function OM(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function BM(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kM(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zM(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function VM(i,e){i.uniform1iv(this.addr,e)}function HM(i,e){i.uniform2iv(this.addr,e)}function GM(i,e){i.uniform3iv(this.addr,e)}function WM(i,e){i.uniform4iv(this.addr,e)}function XM(i,e){i.uniform1uiv(this.addr,e)}function qM(i,e){i.uniform2uiv(this.addr,e)}function YM(i,e){i.uniform3uiv(this.addr,e)}function jM(i,e){i.uniform4uiv(this.addr,e)}function ZM(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cl(qp):o=Xp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function KM(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zp,r[o])}function JM(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cl(Yp):o=Kp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function $M(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jp,r[o])}function QM(i){switch(i){case 5126:return DM;case 35664:return UM;case 35665:return FM;case 35666:return OM;case 35674:return BM;case 35675:return kM;case 35676:return zM;case 5124:case 35670:return VM;case 35667:case 35671:return HM;case 35668:case 35672:return GM;case 35669:case 35673:return WM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return $M}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=NM(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QM(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Cp(i,e){i.seq.push(e),i.map[e.id]=e}function ev(i,e,t){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),o=cu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Cp(t,l===void 0?new uu(a,i,e):new fu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new du(a),Cp(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ev(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tv=37297,nv=0;function iv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pp=new je;function sv(i){et._getMatrix(Pp,et.workingColorSpace,i);let e=`mat3( ${Pp.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case eo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(e),a)}else return r}function rv(i,e){let t=sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ov={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[zh]:"AgX",[Vh]:"Neutral",[kh]:"Custom"};function av(i,e){let t=ov[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new z;function cv(){et.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function hv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ho(i){return i!==""}function Np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(fv,dv)}function dv(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pu(t)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(pv,mv)}function mv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var gv={[Ro]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function xv(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yv={[$i]:"ENVMAP_MODE_REFRACTION"};function _v(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mv={[pc]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function vv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mv[i.combine]||"ENVMAP_BLENDING_NONE"}function bv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=xv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_v(t),u=vv(t),f=lv(t),d=hv(r),p=s.createProgram(),_,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ho).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ho).join(`
`),x.length>0&&(x+=`
`)):(_=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),x=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?$e.tonemapping_pars_fragment:"",t.toneMapping!==ti?av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,rv("linearToOutputTexel",t.outputColorSpace),cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=pu(o),o=Np(o,t),o=Dp(o,t),a=pu(a),a=Np(a,t),a=Dp(a,t),o=Up(o),a=Up(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=m+_+o,b=m+x+a,T=Ip(s,s.VERTEX_SHADER,y),S=Ip(s,s.FRAGMENT_SHADER,b);s.attachShader(p,T),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(v){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",A=s.getShaderInfoLog(T)||"",E=s.getShaderInfoLog(S)||"",C=R.trim(),P=A.trim(),N=E.trim(),L=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,S);else{let O=Lp(s,T,"vertex"),F=Lp(s,S,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+C+`
`+O+`
`+F)}else C!==""?Oe("WebGLProgram: Program Info Log:",C):(P===""||N==="")&&(B=!1);B&&(v.diagnostics={runnable:L,programLog:C,vertexShader:{log:P,prefix:_},fragmentShader:{log:N,prefix:x}})}s.deleteShader(T),s.deleteShader(S),g=new Ar(s,p),M=uv(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,tv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=S,this}var Sv=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}};function wv(i){return i===Qi||i===Fo||i===Oo}function Tv(i,e,t,n,s,r){let o=new io,a=new mu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,M,I,v,R,A){let E=v.fog,C=R.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?v.environment:null,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,L=e.get(g.envMap||P,N),B=f[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Oe("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let F=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=F!==void 0?F.length:0,k=0;C.morphAttributes.position!==void 0&&(k=1),C.morphAttributes.normal!==void 0&&(k=2),C.morphAttributes.color!==void 0&&(k=3);let W,G,j,Z;if(B){let be=oi[B];W=be.vertexShader,G=be.fragmentShader}else{W=g.vertexShader,G=g.fragmentShader;let be=a.getVertexShaderStage(g),Je=a.getFragmentShaderStage(g);a.update(g,be,Je),j=be.id,Z=Je.id}let te=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ce=R.isInstancedMesh===!0,de=R.isBatchedMesh===!0,oe=!!g.map,we=!!g.matcap,Re=!!L,Ee=Re&&L.isPMREMTexture===!0,Ve=!!g.aoMap,Be=!!g.lightMap,Mt=!!g.bumpMap&&g.wireframe===!1,qe=!!g.normalMap,Pt=!!g.displacementMap,Ct=!!g.emissiveMap,Wt=!!g.metalnessMap,Xt=!!g.roughnessMap,Yt=g.anisotropy>0,Y=g.clearcoat>0,Dt=g.diffuseRoughness>0,ft=g.dispersion>0,dt=g.retroreflectivity>0,pe=g.iridescence>0,Et=g.sheen>0,Ge=g.transmission>0,Ze=Yt&&!!g.anisotropyMap,H=Y&&!!g.clearcoatMap,D=Y&&!!g.clearcoatNormalMap,K=Y&&!!g.clearcoatRoughnessMap,le=Dt&&!!g.diffuseRoughnessMap,ae=pe&&!!g.iridescenceMap,me=pe&&!!g.iridescenceThicknessMap,xe=Et&&!!g.sheenColorMap,ie=Et&&!!g.sheenRoughnessMap,se=!!g.specularMap,ge=!!g.specularColorMap,Ce=!!g.specularIntensityMap,X=Ge&&!!g.transmissionMap,ne=Ge&&!!g.thicknessMap,he=!!g.gradientMap,fe=!!g.alphaMap,Me=g.alphaTest>0,ve=!!g.alphaHash,We=!!g.extensions,ue=ti;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ke=Ee?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Fe={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:W,fragmentShader:G,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:Z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:de,batchingColor:de&&R._colorsTexture!==null,instancing:ce,instancingColor:ce&&R.instanceColor!==null,instancingMorph:ce&&R.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:oe,matcap:we,envMap:Re,envMapMode:Re&&L.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?Ke.length-1:null,envMapSize:Ee?Ke[0].width:null,aoMap:Ve,lightMap:Be,bumpMap:Mt,normalMap:qe,displacementMap:Pt,emissiveMap:Ct,normalMapObjectSpace:qe&&g.normalMapType===sp,normalMapTangentSpace:qe&&g.normalMapType===ko,packedNormalMap:qe&&g.normalMapType===ko&&wv(g.normalMap.format),metalnessMap:Wt,roughnessMap:Xt,anisotropy:Yt,anisotropyMap:Ze,clearcoat:Y,clearcoatMap:H,clearcoatNormalMap:D,clearcoatRoughnessMap:K,diffuseRoughness:Dt,diffuseRoughnessMap:le,dispersion:ft,retroreflection:dt,iridescence:pe,iridescenceMap:ae,iridescenceThicknessMap:me,sheen:Et,sheenColorMap:xe,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ge,specularIntensityMap:Ce,transmission:Ge,transmissionMap:X,thicknessMap:ne,gradientMap:he,opaque:g.transparent===!1&&g.blending===br&&g.alphaToCoverage===!1,alphaMap:fe,alphaTest:Me,alphaHash:ve,combine:g.combine,mapUv:oe&&d(g.map.channel),aoMapUv:Ve&&d(g.aoMap.channel),lightMapUv:Be&&d(g.lightMap.channel),bumpMapUv:Mt&&d(g.bumpMap.channel),normalMapUv:qe&&d(g.normalMap.channel),displacementMapUv:Pt&&d(g.displacementMap.channel),emissiveMapUv:Ct&&d(g.emissiveMap.channel),metalnessMapUv:Wt&&d(g.metalnessMap.channel),roughnessMapUv:Xt&&d(g.roughnessMap.channel),anisotropyMapUv:Ze&&d(g.anisotropyMap.channel),clearcoatMapUv:H&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:D&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(g.sheenRoughnessMap.channel),specularMapUv:se&&d(g.specularMap.channel),specularColorMapUv:ge&&d(g.specularColorMap.channel),specularIntensityMapUv:Ce&&d(g.specularIntensityMap.channel),transmissionMapUv:X&&d(g.transmissionMap.channel),thicknessMapUv:ne&&d(g.thicknessMap.channel),alphaMapUv:fe&&d(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(qe||Yt),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(oe||fe),fog:!!E,useFog:g.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&qe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:k,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:oe&&g.map.isVideoTexture===!0&&et.getTransfer(g.map.colorSpace)===ht,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&et.getTransfer(g.emissiveMap.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mt,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:We&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&g.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function _(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)M.push(I),M.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(x(M,g),m(M,g)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let M=f[g.type],I;if(M){let v=oi[M];I=gp.clone(v.uniforms)}else I=g.uniforms;return I}function b(g,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new bv(i,M,g,s),l.push(I),h.set(M,I)),I}function T(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:l,dispose:w}}function Av(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ev(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Op(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,x,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:x,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=x,y.group=m),e++,y}function c(f,d,p,_,x,m,y){y.reversedDepth===!0&&(x=-x);let b=a(f,d,p,_,x,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(f,d,p,_,x,m){let y=a(f,d,p,_,x,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||Ev),n.length>1&&n.sort(d||Op),s.length>1&&s.sort(d||Op)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Rv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ae};break;case"SpotLight":t={position:new z,direction:new z,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pv=0;function Lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nv(i){let e=new Cv,t=Iv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new De,o=new De;function a(l){let h=0,u=0,f=0,d=0,p=0,_=0,x=0,m=0,y=0,b=0,T=0,S=0,w=0,g=0,M=0,I=0;l.sort(Lv);for(let R=0,A=l.length;R<A;R++){let E=l[R],C=E.color,P=E.intensity,N=E.distance,L=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Qi?L=E.shadow.map.texture:L=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=C.r*P,u+=C.g*P,f+=C.b*P;else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=F,n.sunShadowMap[p]=L;let V=O.getViewportCount();for(let k=0;k<V;k++)n.sunShadowMatrix[_+k]=O.getMatrix(k),n.sunShadowCascade[_+k]=O._cascadeData[k];_+=V,p++}n.sun[d]=B,d++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[x]=F,n.directionalShadowMap[x]=L,n.directionalShadowMatrix[x]=E.shadow.matrix,S++}n.directional[x]=B,x++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(C).multiplyScalar(P),B.distance=N,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[y]=B;let O=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,O.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[y]=O.matrix,E.castShadow){let F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=L,g++}y++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(C).multiplyScalar(P),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[b]=B,b++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let O=E.shadow,F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=E.shadow.matrix,w++}n.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(P),B.groundColor.copy(E.groundColor).multiplyScalar(P),n.hemi[T]=B,T++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let v=n.hash;(v.sunLength!==d||v.directionalLength!==x||v.pointLength!==m||v.spotLength!==y||v.rectAreaLength!==b||v.hemiLength!==T||v.numSunShadows!==p||v.numDirectionalShadows!==S||v.numPointShadows!==w||v.numSpotShadows!==g||v.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=x,n.spot.length=y,n.rectArea.length=b,n.point.length=m,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,v.sunLength=d,v.directionalLength=x,v.pointLength=m,v.spotLength=y,v.rectAreaLength=b,v.hemiLength=T,v.numSunShadows=p,v.numDirectionalShadows=S,v.numPointShadows=w,v.numSpotShadows=g,v.numSpotMaps=M,n.version=Pv++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,x=0,m=h.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let T=l[y];if(T.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),u++}else if(T.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(T.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function kp(i){let e=new Nv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Dv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kp(i),e.set(s,[a])):r>=o.length?(a=new kp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`,Ov=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Bv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],zp=new De,Vo=new z,lu=new z;function kv(i,e,t){let n=new Ji,s=new He,r=new He,o=new rt,a=new ic,c=new sc,l={},h=t.maxTextureSize,u={[ei]:hn,[hn]:ei,[mt]:mt},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ot;p.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Gt(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let m=this.type;this.render=function(w,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===Pd&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let I=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),A=i.state;A.setBlending(ws),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let E=m!==this.type;E&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=w.length;C<P;C++){let N=w[C],L=N.shadow;if(L===void 0){Oe("WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let B=L.getFrameExtents();s.multiply(B),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,L.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||E===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===vr){if(N.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new xn(s.x,s.y,{format:Qi,type:zn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),L.map.texture.name=N.name+".shadowMap",L.map.depthTexture=new vi(s.x,s.y,un),L.map.depthTexture.name=N.name+".shadowMapDepth",L.map.depthTexture.format=qn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=xt,L.map.depthTexture.magFilter=xt}else N.isPointLight?(L.map=new Go(s.x),L.map.depthTexture=new uo(s.x,kn)):(L.map=new xn(s.x,s.y),L.map.depthTexture=new vi(s.x,s.y,kn)),L.map.depthTexture.name=N.name+".shadowMap",L.map.depthTexture.format=qn,this.type===Ro?(L.map.depthTexture.compareFunction=O?Jh:Kh,L.map.depthTexture.minFilter=Ot,L.map.depthTexture.magFilter=Ot):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=xt,L.map.depthTexture.magFilter=xt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let F=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();N.isPointLight!==!0&&L.updateMatrices(N,M);let V=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let k=0;k<F;k++){let W=L.getCamera(k);if(N.isPointLight){let G=L.camera,j=L.matrix,Z=N.distance||G.far;Z!==G.far&&(G.far=Z,G.updateProjectionMatrix()),Vo.setFromMatrixPosition(N.matrixWorld),G.position.copy(Vo),lu.copy(G.position),lu.add(Ov[k]),G.up.copy(Bv[k]),G.lookAt(lu),G.updateMatrixWorld(),j.makeTranslation(-Vo.x,-Vo.y,-Vo.z),zp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L._frustum.setFromProjectionMatrix(zp,G.coordinateSystem,G.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,k),i.clear();else{k===0&&(i.setRenderTarget(L.map),i.clear());let G=L.getViewport(k);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),A.viewport(o)}n=L.getFrustum(k),T(g,M,W,N,V,this.type)}L.isPointLightShadow!==!0&&this.type===vr&&y(L,M),L.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(I,v,R)};function y(w,g){let M=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new xn(s.x,s.y,{format:Qi,type:zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,M,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,M,d,_,null)}function b(w,g,M,I){let v=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)v=R;else if(v=M.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let A=v.uuid,E=g.uuid,C=l[A];C===void 0&&(C={},l[A]=C);let P=C[E];P===void 0&&(P=v.clone(),C[E]=P,g.addEventListener("dispose",S)),v=P}if(v.visible=g.visible,v.wireframe=g.wireframe,I===vr?v.side=g.shadowSide!==null?g.shadowSide:g.side:v.side=g.shadowSide!==null?g.shadowSide:u[g.side],v.alphaMap=g.alphaMap,v.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,v.map=g.map,v.clipShadows=g.clipShadows,v.clippingPlanes=g.clippingPlanes,v.clipIntersection=g.clipIntersection,v.displacementMap=g.displacementMap,v.displacementScale=g.displacementScale,v.displacementBias=g.displacementBias,v.wireframeLinewidth=g.wireframeLinewidth,v.linewidth=g.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let A=i.properties.get(v);A.light=M}return v}function T(w,g,M,I,v,R){if(w.visible===!1)return;if(w.layers.test(v)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=e.update(w),P=w.material;if(Array.isArray(P)){let N=C.groups;for(let L=0,B=N.length;L<B;L++){let O=N[L],F=P[O.materialIndex];if(F&&F.visible){let V=b(w,F,I,R);w.onBeforeShadow(i,w,g,M,C,V,O),i.renderBufferDirect(M,null,C,V,w,O),w.onAfterShadow(i,w,g,M,C,V,O)}}}else if(P.visible){let N=b(w,P,I,R);w.onBeforeShadow(i,w,g,M,C,N,null),i.renderBufferDirect(M,null,C,N,w,null),w.onAfterShadow(i,w,g,M,C,N,null)}}let E=w.children;for(let C=0,P=E.length;C<P;C++)T(E[C],g,M,I,v,R)}function S(w){w.target.removeEventListener("dispose",S);for(let M in l){let I=l[M],v=w.target.uuid;v in I&&(I[v].dispose(),delete I[v])}}}function zv(i,e){function t(){let X=!1,ne=new rt,he=null,fe=new rt(0,0,0,0);return{setMask:function(Me){he!==Me&&!X&&(i.colorMask(Me,Me,Me,Me),he=Me)},setLocked:function(Me){X=Me},setClear:function(Me,ve,We,ue,Ke){Ke===!0&&(Me*=ue,ve*=ue,We*=ue),ne.set(Me,ve,We,ue),fe.equals(ne)===!1&&(i.clearColor(Me,ve,We,ue),fe.copy(ne))},reset:function(){X=!1,he=null,fe.set(-1,0,0,0)}}}function n(){let X=!1,ne=!1,he=null,fe=null,Me=null;return{setReversed:function(ve){if(ne!==ve){let We=e.get("EXT_clip_control");ve?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),ne=ve;let ue=Me;Me=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(ve){ve?Q(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ve){he!==ve&&!X&&(i.depthMask(ve),he=ve)},setFunc:function(ve){if(ne&&(ve=pp[ve]),fe!==ve){switch(ve){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ve}},setLocked:function(ve){X=ve},setClear:function(ve){Me!==ve&&(Me=ve,ne&&(ve=1-ve),i.clearDepth(ve))},reset:function(){X=!1,he=null,fe=null,Me=null,ne=!1}}}function s(){let X=!1,ne=null,he=null,fe=null,Me=null,ve=null,We=null,ue=null,Ke=null;return{setTest:function(Fe){X||(Fe?Q(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Fe){ne!==Fe&&!X&&(i.stencilMask(Fe),ne=Fe)},setFunc:function(Fe,be,Je){(he!==Fe||fe!==be||Me!==Je)&&(i.stencilFunc(Fe,be,Je),he=Fe,fe=be,Me=Je)},setOp:function(Fe,be,Je){(ve!==Fe||We!==be||ue!==Je)&&(i.stencilOp(Fe,be,Je),ve=Fe,We=be,ue=Je)},setLocked:function(Fe){X=Fe},setClear:function(Fe){Ke!==Fe&&(i.clearStencil(Fe),Ke=Fe)},reset:function(){X=!1,ne=null,he=null,fe=null,Me=null,ve=null,We=null,ue=null,Ke=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,x=!1,m=null,y=null,b=null,T=null,S=null,w=null,g=null,M=new Ae(0,0,0),I=0,v=!1,R=null,A=null,E=null,C=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=B>=2);let F=null,V={},k=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),G=new rt().fromArray(k),j=new rt().fromArray(W);function Z(X,ne,he,fe){let Me=new Uint8Array(4),ve=i.createTexture();i.bindTexture(X,ve),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<he;We++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ne+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ve}let te={};te[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(sr),qe(!1),Pt(Ch),Q(i.CULL_FACE),Be(ws);function Q(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function ce(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function de(X,ne){return X===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ne&&f[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),f[i.DRAW_FRAMEBUFFER]=ne,f[i.READ_FRAMEBUFFER]=ne,!0):f[X]===ne?!1:(i.bindFramebuffer(X,ne),f[X]=ne,!0)}function oe(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),f[X]||null}function we(X,ne){let he=p,fe=!1;if(X){he=d.get(ne),he===void 0&&(he=[],d.set(ne,he));let Me=X.textures;if(he.length!==Me.length||he[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,We=Me.length;ve<We;ve++)he[ve]=i.COLOR_ATTACHMENT0+ve;he.length=Me.length,fe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,fe=!0);fe&&i.drawBuffers(he)}function Re(X){return _!==X?(i.useProgram(X),_=X,!0):!1}let Ee={[Ts]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};Ee[Ud]=i.MIN,Ee[Fd]=i.MAX;let Ve={[Od]:i.ZERO,[Bd]:i.ONE,[kd]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(X,ne,he,fe,Me,ve,We,ue,Ke,Fe){if(X===ws){x===!0&&(ce(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),X!==Ld){if(X!==m||Fe!==v){if((y!==Ts||S!==Ts)&&(i.blendEquation(i.FUNC_ADD),y=Ts,S=Ts),Fe)switch(X){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ih:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",X);break}else switch(X){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",X);break}b=null,T=null,w=null,g=null,M.set(0,0,0),I=0,m=X,v=Fe}return}Me=Me||ne,ve=ve||he,We=We||fe,(ne!==y||Me!==S)&&(i.blendEquationSeparate(Ee[ne],Ee[Me]),y=ne,S=Me),(he!==b||fe!==T||ve!==w||We!==g)&&(i.blendFuncSeparate(Ve[he],Ve[fe],Ve[ve],Ve[We]),b=he,T=fe,w=ve,g=We),(ue.equals(M)===!1||Ke!==I)&&(i.blendColor(ue.r,ue.g,ue.b,Ke),M.copy(ue),I=Ke),m=X,v=!1}function Mt(X,ne){X.side===mt?ce(i.CULL_FACE):Q(i.CULL_FACE);let he=X.side===hn;ne&&(he=!he),qe(he),X.blending===br&&X.transparent===!1?Be(ws):Be(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let fe=X.stencilWrite;a.setTest(fe),fe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Wt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(X){R!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),R=X)}function Pt(X){X!==Cd?(Q(i.CULL_FACE),X!==A&&(X===Ch?i.cullFace(i.BACK):X===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),A=X}function Ct(X){X!==E&&(L&&i.lineWidth(X),E=X)}function Wt(X,ne,he){X?(Q(i.POLYGON_OFFSET_FILL),(C!==ne||P!==he)&&(C=ne,P=he,o.getReversed()&&(ne=-ne,he=-he),i.polygonOffset(ne,he))):ce(i.POLYGON_OFFSET_FILL)}function Xt(X){X?Q(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Yt(X){X===void 0&&(X=i.TEXTURE0+N-1),F!==X&&(i.activeTexture(X),F=X)}function Y(X,ne,he){he===void 0&&(F===null?he=i.TEXTURE0+N-1:he=F);let fe=V[he];fe===void 0&&(fe={type:void 0,texture:void 0},V[he]=fe),(fe.type!==X||fe.texture!==ne)&&(F!==he&&(i.activeTexture(he),F=he),i.bindTexture(X,ne||te[X]),fe.type=X,fe.texture=ne)}function Dt(){let X=V[F];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(X){Xe("WebGLState:",X)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(X){Xe("WebGLState:",X)}}function pe(){try{i.texSubImage2D(...arguments)}catch(X){Xe("WebGLState:",X)}}function Et(){try{i.texSubImage3D(...arguments)}catch(X){Xe("WebGLState:",X)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(X){Xe("WebGLState:",X)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(X){Xe("WebGLState:",X)}}function H(){try{i.texStorage2D(...arguments)}catch(X){Xe("WebGLState:",X)}}function D(){try{i.texStorage3D(...arguments)}catch(X){Xe("WebGLState:",X)}}function K(){try{i.texImage2D(...arguments)}catch(X){Xe("WebGLState:",X)}}function le(){try{i.texImage3D(...arguments)}catch(X){Xe("WebGLState:",X)}}function ae(X){return u[X]!==void 0?u[X]:i.getParameter(X)}function me(X,ne){u[X]!==ne&&(i.pixelStorei(X,ne),u[X]=ne)}function xe(X){G.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function ie(X){j.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function se(X,ne){let he=l.get(ne);he===void 0&&(he=new WeakMap,l.set(ne,he));let fe=he.get(X);fe===void 0&&(fe=i.getUniformBlockIndex(ne,X.name),i.uniformBlockBinding(ne,fe,fe),he.set(X,fe))}function ge(X,ne,he){let Me=l.get(ne).get(X);c[Me]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,he),c[Me]=he)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,V={},f={},c={},d=new WeakMap,p=[],_=null,x=!1,m=null,y=null,b=null,T=null,S=null,w=null,g=null,M=new Ae(0,0,0),I=0,v=!1,R=null,A=null,E=null,C=null,P=null,G.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ce,bindFramebuffer:de,getBoundFramebuffer:oe,drawBuffers:we,useProgram:Re,setBlending:Be,setMaterial:Mt,setFlipSided:qe,setCullFace:Pt,setLineWidth:Ct,setPolygonOffset:Wt,setScissorTest:Xt,activeTexture:Yt,bindTexture:Y,unbindTexture:Dt,compressedTexImage2D:ft,compressedTexImage3D:dt,texImage2D:K,texImage3D:le,pixelStorei:me,getParameter:ae,updateUBOMapping:se,uniformBlockBinding:ge,texStorage2D:H,texStorage3D:D,texSubImage2D:pe,texSubImage3D:Et,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ze,scissor:xe,viewport:ie,reset:Ce}}function Vv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(H=>p.delete(H)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,D){return x?new OffscreenCanvas(H,D):ar("canvas")}function y(H,D,K){let le=1,ae=Ze(H);if((ae.width>K||ae.height>K)&&(le=K/Math.max(ae.width,ae.height)),le<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let me=Math.floor(le*ae.width),xe=Math.floor(le*ae.height);f===void 0&&(f=m(me,xe));let ie=D?m(me,xe):f;return ie.width=me,ie.height=xe,ie.getContext("2d").drawImage(H,0,0,me,xe),Oe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+me+"x"+xe+")."),ie}else return"data"in H&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),H;return H}function b(H){return H.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function T(H){i.generateMipmap(H)}function S(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(H,D,K,le,ae,me=!1){if(H!==null){if(i[H]!==void 0)return i[H];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=D;if(D===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8),K===i.UNSIGNED_SHORT&&xe&&(ie=xe.R16_EXT),K===i.SHORT&&xe&&(ie=xe.R16_SNORM_EXT)),D===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),D===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8),K===i.UNSIGNED_SHORT&&xe&&(ie=xe.RG16_EXT),K===i.SHORT&&xe&&(ie=xe.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),D===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),D===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),D===i.RGB&&(K===i.UNSIGNED_SHORT&&xe&&(ie=xe.RGB16_EXT),K===i.SHORT&&xe&&(ie=xe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),D===i.RGBA){let se=me?eo:et.getTransfer(ae);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=se===ht?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&xe&&(ie=xe.RGBA16_EXT),K===i.SHORT&&xe&&(ie=xe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(H,D){let K;return H?D===null||D===kn||D===As?K=i.DEPTH24_STENCIL8:D===un?K=i.DEPTH32F_STENCIL8:D===wr&&(K=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===kn||D===As?K=i.DEPTH_COMPONENT24:D===un?K=i.DEPTH_COMPONENT32F:D===wr&&(K=i.DEPTH_COMPONENT16),K}function M(H,D){return b(H)===!0||H.isFramebufferTexture&&H.minFilter!==xt&&H.minFilter!==Ot?Math.log2(Math.max(D.width,D.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?D.mipmaps.length:1}function I(H){let D=new WeakRef(H);n.get(H).__ref=D,p.add(D),_.register(H,D,D)}function v(H){let D=n.get(H).__ref;D!==void 0&&(p.delete(D),_.unregister(D))}function R(H){E(H.target)}function A(H){C(H.target)}function E(H){H.removeEventListener("dispose",R),v(H),N(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&u.delete(H)}function C(H){H.removeEventListener("dispose",A),v(H),B(H)}function P(){for(let H of p){let D=H.deref();D!==void 0&&(D.isRenderTarget===!0?C(D):E(D))}p.clear(),u.clear()}function N(H){let D=n.get(H);if(D.__webglInit===void 0)return;let K=H.source,le=d.get(K);if(le){let ae=le[D.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&L(H),Object.keys(le).length===0&&d.delete(K)}n.remove(H)}function L(H){let D=n.get(H);i.deleteTexture(D.__webglTexture);let K=H.source,le=d.get(K);delete le[D.__cacheKey],o.memory.textures--}function B(H){let D=n.get(H);D.__depthDisposeCallback&&D.__depthDisposeCallback();let K=H.depthTexture;if(K&&K.renderTarget===H&&E(K),H.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(D.__webglFramebuffer[ae]))for(let me=0;me<D.__webglFramebuffer[ae].length;me++)i.deleteFramebuffer(D.__webglFramebuffer[ae][me]);else i.deleteFramebuffer(D.__webglFramebuffer[ae]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[ae])}else{if(Array.isArray(D.__webglFramebuffer))for(let ae=0;ae<D.__webglFramebuffer.length;ae++)i.deleteFramebuffer(D.__webglFramebuffer[ae]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ae=0;ae<D.__webglColorRenderbuffer.length;ae++)D.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[ae]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let le=H.textures;for(let ae=0,me=le.length;ae<me;ae++){let xe=n.get(le[ae]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(le[ae])}n.remove(H)}let O=0;function F(){O=0}function V(){return O}function k(H){O=H}function W(){let H=O;return H>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,H}function G(H){let D=[];return D.push(H.wrapS),D.push(H.wrapT),D.push(H.wrapR||0),D.push(H.magFilter),D.push(H.minFilter),D.push(H.anisotropy),D.push(H.internalFormat),D.push(H.format),D.push(H.type),D.push(H.generateMipmaps),D.push(H.mipmapsAutoUpdate),D.push(H.premultiplyAlpha),D.push(H.flipY),D.push(H.unpackAlignment),D.push(H.colorSpace),D.join()}function j(H,D){let K=n.get(H);if(H.isVideoTexture&&Et(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let le=H.image;if(le===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(K,H,D);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+D)}function Z(H,D){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){Be(K,H,D);return}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+D)}function te(H,D){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){Be(K,H,D);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+D)}function Q(H,D){let K=n.get(H);if(H.version>0&&K.__version!==H.version){Mt(K,H,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+D)}let ce={[Zi]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[rr]:i.MIRRORED_REPEAT},de={[xt]:i.NEAREST,[Sr]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},oe={[op]:i.NEVER,[$h]:i.ALWAYS,[ap]:i.LESS,[Kh]:i.LEQUAL,[cp]:i.EQUAL,[Jh]:i.GEQUAL,[lp]:i.GREATER,[hp]:i.NOTEQUAL};function we(H,D){let K=D.magFilter,le=D.minFilter;if(D.type===un&&D.format!==qn&&D.format!==ii&&e.has("OES_texture_float_linear")===!1&&((K!==xt||le!==xt&&le!==Sr)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=xt,le=le!==xt&&le!==Ot&&D.mipmaps.length>0?Sr:xt),i.texParameteri(H,i.TEXTURE_WRAP_S,ce[D.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,ce[D.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,ce[D.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,de[K]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,de[le]),D.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,oe[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===xt||D.minFilter!==Po&&D.minFilter!==ni||D.type===un&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Re(H,D){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,D.addEventListener("dispose",R),I(D));let le=D.source,ae=d.get(le);ae===void 0&&(ae={},d.set(le,ae));let me=G(D);if(me!==H.__cacheKey){ae[me]===void 0&&(ae[me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ae[me].usedTimes++;let xe=ae[H.__cacheKey];xe!==void 0&&(ae[H.__cacheKey].usedTimes--,xe.usedTimes===0&&L(D)),H.__cacheKey=me,H.__webglTexture=ae[me].texture}return K}function Ee(H,D,K){return Math.floor(Math.floor(H/K)/D)}function Ve(H,D,K,le){let me=H.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,K,le,D.data);else{me.sort((Ce,X)=>Ce.start-X.start);let xe=0;for(let Ce=1;Ce<me.length;Ce++){let X=me[xe],ne=me[Ce],he=X.start+X.count,fe=Ee(ne.start,D.width,4),Me=Ee(X.start,D.width,4);ne.start<=he+1&&fe===Me&&Ee(ne.start+ne.count-1,D.width,4)===fe?X.count=Math.max(X.count,ne.start+ne.count-X.start):(++xe,me[xe]=ne)}me.length=xe+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Ce=0,X=me.length;Ce<X;Ce++){let ne=me[Ce],he=Math.floor(ne.start/4),fe=Math.ceil(ne.count/4),Me=he%D.width,ve=Math.floor(he/D.width),We=fe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,Me,ve,We,ue,K,le,D.data)}H.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Be(H,D,K){let le=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(le=i.TEXTURE_3D);let ae=Re(H,D),me=D.source;t.bindTexture(le,H.__webglTexture,i.TEXTURE0+K);let xe=n.get(me);if(me.version!==xe.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let ue=et.getPrimaries(et.workingColorSpace),Ke=D.colorSpace===Ri?null:et.getPrimaries(D.colorSpace),Fe=D.colorSpace===Ri||ue===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let se=y(D.image,!1,s.maxTextureSize);se=Ge(D,se);let ge=r.convert(D.format,D.colorSpace),Ce=r.convert(D.type),X=w(D.internalFormat,ge,Ce,D.normalized,D.colorSpace,D.isVideoTexture);we(le,D);let ne,he=D.mipmaps,fe=D.isVideoTexture!==!0,Me=xe.__version===void 0||ae===!0,ve=me.dataReady,We=M(D,se);if(D.isDepthTexture)X=g(D.format===ii,D.type),Me&&(fe?t.texStorage2D(i.TEXTURE_2D,1,X,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,X,se.width,se.height,0,ge,Ce,null));else if(D.isDataTexture)if(he.length>0){fe&&Me&&t.texStorage2D(i.TEXTURE_2D,We,X,he[0].width,he[0].height);for(let ue=0,Ke=he.length;ue<Ke;ue++)ne=he[ue],fe?ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ge,Ce,ne.data):t.texImage2D(i.TEXTURE_2D,ue,X,ne.width,ne.height,0,ge,Ce,ne.data);D.generateMipmaps=!1}else fe?(Me&&t.texStorage2D(i.TEXTURE_2D,We,X,se.width,se.height),ve&&Ve(D,se,ge,Ce)):t.texImage2D(i.TEXTURE_2D,0,X,se.width,se.height,0,ge,Ce,se.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){fe&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,X,he[0].width,he[0].height,se.depth);for(let ue=0,Ke=he.length;ue<Ke;ue++)if(ne=he[ue],D.format!==An)if(ge!==null)if(fe){if(ve)if(D.layerUpdates.size>0){let Fe=au(ne.width,ne.height,D.format,D.type);for(let be of D.layerUpdates){let Je=ne.data.subarray(be*Fe/ne.data.BYTES_PER_ELEMENT,(be+1)*Fe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,be,ne.width,ne.height,1,ge,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,se.depth,ge,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,X,ne.width,ne.height,se.depth,0,ne.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,se.depth,ge,Ce,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,X,ne.width,ne.height,se.depth,0,ge,Ce,ne.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{fe&&Me&&t.texStorage2D(i.TEXTURE_2D,We,X,he[0].width,he[0].height);for(let ue=0,Ke=he.length;ue<Ke;ue++)ne=he[ue],D.format!==An?ge!==null?fe?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ge,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,X,ne.width,ne.height,0,ne.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ge,Ce,ne.data):t.texImage2D(i.TEXTURE_2D,ue,X,ne.width,ne.height,0,ge,Ce,ne.data)}else if(D.isDataArrayTexture)if(fe){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,X,se.width,se.height,se.depth),ve)if(D.layerUpdates.size>0){let ue=au(se.width,se.height,D.format,D.type);for(let Ke of D.layerUpdates){let Fe=se.data.subarray(Ke*ue/se.data.BYTES_PER_ELEMENT,(Ke+1)*ue/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,se.width,se.height,1,ge,Ce,Fe)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,Ce,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,se.width,se.height,se.depth,0,ge,Ce,se.data);else if(D.isData3DTexture)fe?(Me&&t.texStorage3D(i.TEXTURE_3D,We,X,se.width,se.height,se.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,Ce,se.data)):t.texImage3D(i.TEXTURE_3D,0,X,se.width,se.height,se.depth,0,ge,Ce,se.data);else if(D.isFramebufferTexture){if(Me)if(fe)t.texStorage2D(i.TEXTURE_2D,We,X,se.width,se.height);else{let ue=se.width,Ke=se.height;for(let Fe=0;Fe<We;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,X,ue,Ke,0,ge,Ce,null),ue>>=1,Ke>>=1}}else if(D.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ue){ue.appendChild(se),u.add(D),ue.onpaint=Je=>{let Lt=Je.changedElements;for(let Cn of u)Lt.includes(Cn.image)&&(Cn.needsUpdate=!0)},ue.requestPaint();return}let Ke;try{Ke=ue.getElementImageDefaultSize(se)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ue.requestPaint();return}let Fe=Math.ceil(Ke.width),be=Math.ceil(Ke.height);if(Fe===0||be===0)return;(Me||H.__width!==Fe||H.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,be,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=Fe,H.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Fe,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(fe&&Me){let ue=Ze(he[0]);t.texStorage2D(i.TEXTURE_2D,We,X,ue.width,ue.height)}for(let ue=0,Ke=he.length;ue<Ke;ue++)ne=he[ue],fe?ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge,Ce,ne):t.texImage2D(i.TEXTURE_2D,ue,X,ge,Ce,ne);D.generateMipmaps=!1}else if(fe){if(Me){let ue=Ze(se);t.texStorage2D(i.TEXTURE_2D,We,X,ue.width,ue.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ce,se)}else t.texImage2D(i.TEXTURE_2D,0,X,ge,Ce,se);b(D)&&D.mipmapsAutoUpdate===!0&&T(le),xe.__version=me.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function Mt(H,D,K){if(D.image.length!==6)return;let le=Re(H,D),ae=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+K);let me=n.get(ae);if(ae.version!==me.__version||le===!0){t.activeTexture(i.TEXTURE0+K);let xe=et.getPrimaries(et.workingColorSpace),ie=D.colorSpace===Ri?null:et.getPrimaries(D.colorSpace),se=D.colorSpace===Ri||xe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ge=D.isCompressedTexture||D.image[0].isCompressedTexture,Ce=D.image[0]&&D.image[0].isDataTexture,X=[];for(let be=0;be<6;be++)!ge&&!Ce?X[be]=y(D.image[be],!0,s.maxCubemapSize):X[be]=Ce?D.image[be].image:D.image[be],X[be]=Ge(D,X[be]);let ne=X[0],he=r.convert(D.format,D.colorSpace),fe=r.convert(D.type),Me=w(D.internalFormat,he,fe,D.normalized,D.colorSpace),ve=D.isVideoTexture!==!0,We=me.__version===void 0||le===!0,ue=ae.dataReady,Ke=M(D,ne);we(i.TEXTURE_CUBE_MAP,D);let Fe;if(D.isDepthTexture){if(Me=g(D.format===ii,D.type),We)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ne.width,ne.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,ne.width,ne.height,0,he,fe,null)}else if(ge){ve&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Me,ne.width,ne.height);for(let be=0;be<6;be++){Fe=X[be].mipmaps;for(let Je=0;Je<Fe.length;Je++){let Lt=Fe[Je];D.format!==An?he!==null?ve?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,Lt.width,Lt.height,he,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,Me,Lt.width,Lt.height,0,Lt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,Lt.width,Lt.height,he,fe,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,Me,Lt.width,Lt.height,0,he,fe,Lt.data)}}}else{if(Fe=D.mipmaps,ve&&We){Fe.length>0&&Ke++;let be=Ze(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Me,be.width,be.height)}for(let be=0;be<6;be++)if(Ce){ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,X[be].width,X[be].height,he,fe,X[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,X[be].width,X[be].height,0,he,fe,X[be].data);for(let Je=0;Je<Fe.length;Je++){let Cn=Fe[Je].image[be].image;ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,Cn.width,Cn.height,he,fe,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,Me,Cn.width,Cn.height,0,he,fe,Cn.data)}}else{ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,he,fe,X[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,he,fe,X[be]);for(let Je=0;Je<Fe.length;Je++){let Lt=Fe[Je];ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,he,fe,Lt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,Me,he,fe,Lt.image[be])}}}b(D)&&D.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),me.__version=ae.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function qe(H,D,K,le,ae,me){let xe=r.convert(K.format,K.colorSpace),ie=r.convert(K.type),se=w(K.internalFormat,xe,ie,K.normalized,K.colorSpace),ge=n.get(D),Ce=n.get(K);if(Ce.__renderTarget=D,!ge.__hasExternalTextures){let X=Math.max(1,D.width>>me),ne=Math.max(1,D.height>>me);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,me,se,X,ne,D.depth,0,xe,ie,null):t.texImage2D(ae,me,se,X,ne,0,xe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ae,Ce.__webglTexture,0,dt(D)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ae,Ce.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(H,D,K){if(i.bindRenderbuffer(i.RENDERBUFFER,H),D.depthBuffer){let le=D.depthTexture,ae=le&&le.isDepthTexture?le.type:null,me=g(D.stencilBuffer,ae),xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(D),me,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(D),me,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,me,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,H)}else{let le=D.textures;for(let ae=0;ae<le.length;ae++){let me=le[ae],xe=r.convert(me.format,me.colorSpace),ie=r.convert(me.type),se=w(me.internalFormat,xe,ie,me.normalized,me.colorSpace);pe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(D),se,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(D),se,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,se,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(H,D,K){let le=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(D.depthTexture);ae.__renderTarget=D;let me=le?D.depthTexture.image[0]:D.depthTexture.image;(!ae.__webglTexture||me.width!==D.width||me.height!==D.height)&&(me.width=D.width,me.height=D.height,D.depthTexture.needsUpdate=!0),le?Q(D.depthTexture,0):j(D.depthTexture,0);let xe=ae.__webglTexture,ie=dt(D),se=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ge=D.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===qn)pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,se,xe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ge,se,xe,0);else if(D.depthTexture.format===ii)pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,se,xe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ge,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(H){let D=n.get(H),K=H.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==H.depthTexture){let le=H.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),le){let ae=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,le.removeEventListener("dispose",ae)};le.addEventListener("dispose",ae),D.__depthDisposeCallback=ae}D.__boundDepthTexture=le}if(H.depthTexture&&!D.__autoAllocateDepthBuffer)if(K)for(let le=0;le<6;le++)Ct(D.__webglFramebuffer[le],H,le);else H.texture.mipmaps.length>0?Ct(D.__webglFramebuffer[0],H,0):Ct(D.__webglFramebuffer,H,0);else if(K){D.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[le]),D.__webglDepthbuffer[le]===void 0)D.__webglDepthbuffer[le]=i.createRenderbuffer(),Pt(D.__webglDepthbuffer[le],H,!1);else{let ae=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=D.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Pt(D.__webglDepthbuffer,H,!1);else{let ae=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(H,D,K){let le=n.get(H);D!==void 0&&qe(le.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Wt(H)}function Yt(H){let D=H.texture,K=n.get(H),le=n.get(D);H.addEventListener("dispose",A),I(H);let ae=H.textures,me=H.isWebGLCubeRenderTarget===!0,xe=ae.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=D.version,o.memory.textures++),me){K.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(D.mipmaps.length>0){K.__webglFramebuffer[ie]=[];for(let se=0;se<D.mipmaps.length;se++)K.__webglFramebuffer[ie][se]=i.createFramebuffer()}else K.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(D.mipmaps.length>0){K.__webglFramebuffer=[];for(let ie=0;ie<D.mipmaps.length;ie++)K.__webglFramebuffer[ie]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ie=0,se=ae.length;ie<se;ie++){let ge=n.get(ae[ie]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&pe(H)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let se=ae[ie];K.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ie]);let ge=r.convert(se.format,se.colorSpace),Ce=r.convert(se.type),X=w(se.internalFormat,ge,Ce,se.normalized,se.colorSpace,H.isXRRenderTarget===!0),ne=dt(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,X,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,K.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),we(i.TEXTURE_CUBE_MAP,D);for(let ie=0;ie<6;ie++)if(D.mipmaps.length>0)for(let se=0;se<D.mipmaps.length;se++)qe(K.__webglFramebuffer[ie][se],H,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else qe(K.__webglFramebuffer[ie],H,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);b(D)?T(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ie=0,se=ae.length;ie<se;ie++){let ge=ae[ie],Ce=n.get(ge),X=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(X=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Ce.__webglTexture),we(X,ge),qe(K.__webglFramebuffer,H,ge,i.COLOR_ATTACHMENT0+ie,X,0),b(ge)&&T(X)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ie=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,le.__webglTexture),we(ie,D),D.mipmaps.length>0)for(let se=0;se<D.mipmaps.length;se++)qe(K.__webglFramebuffer[se],H,D,i.COLOR_ATTACHMENT0,ie,se);else qe(K.__webglFramebuffer,H,D,i.COLOR_ATTACHMENT0,ie,0);b(D)?T(ie):D.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&Wt(H)}function Y(H){let D=H.textures;for(let K=0,le=D.length;K<le;K++){let ae=D[K];if(b(ae)&&ae.mipmapsAutoUpdate===!0){let me=S(H),xe=n.get(ae).__webglTexture;t.bindTexture(me,xe),T(me),t.unbindTexture()}}}let Dt=[];function ft(H){if(H.samples>0){if(pe(H)===!1){let D=H.textures,K=H.width,le=H.height,ae=i.COLOR_BUFFER_BIT,me=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(H),ie=D.length>1;if(ie)for(let ge=0;ge<D.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<D.length;ge++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Ce=n.get(D[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,K,le,0,0,K,le,ae,i.NEAREST),c===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+ge),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&Dt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ge=0;ge<D.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Ce=n.get(D[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let D=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function dt(H){return Math.min(s.maxSamples,H.samples)}function pe(H){let D=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Et(H){let D=o.render.frame;h.get(H)!==D&&(h.set(H,D),H.update())}function Ge(H,D){let K=H.colorSpace,le=H.format,ae=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==on&&K!==Ri&&(et.getTransfer(K)===ht?(le!==An||ae!==pn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",K)),D}function Ze(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.getTextureUnits=V,this.setTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=te,this.setTextureCube=Q,this.rebindTextures=Xt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=pe,this.dispose=P}function Hv(i,e){function t(n,s=Ri){let r,o=et.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===jh)return i.RGB;if(n===An)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===vc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Lo||n===No||n===Do||n===Uo)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===wc||n===Tc||n===Ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Fo||n===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Rc)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Dc||n===Uc||n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===jc||n===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===Jc||n===Oo||n===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zn({vertexShader:Gv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",x=new xu,m={},y=t.getContextAttributes(),b=null,T=null,S=[],w=[],g=new He,M=null,I=null,v=new Ft;v.viewport=new rt;let R=new Ft;R.viewport=new rt;let A=[v,R],E=new uc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=S[G];return j===void 0&&(j=new lr,S[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=S[G];return j===void 0&&(j=new lr,S[G]=j),j.getGripSpace()},this.getHand=function(G){let j=S[G];return j===void 0&&(j=new lr,S[G]=j),j.getHandSpace()};function N(G){let j=w.indexOf(G.inputSource);if(j===-1)return;let Z=S[j];Z!==void 0&&(Z.update(G.inputSource,G.frame,l||o),Z.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let G=0;G<S.length;G++){let j=w[G];j!==null&&(w[G]=null,S[G].disconnect(j))}C=null,P=null,x.reset();for(let G in m)delete m[G];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,T=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),I!==null){let G=I.camera;G.fov=I.fov,G.zoom=I.zoom,G.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,te=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?ii:qn,te=y.stencil?As:kn);let ce={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new xn(f.textureWidth,f.textureHeight,{format:An,type:pn,depthTexture:new vi(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new xn(d.framebufferWidth,d.framebufferHeight,{format:An,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(G){for(let j=0;j<G.removed.length;j++){let Z=G.removed[j],te=w.indexOf(Z);te>=0&&(w[te]=null,S[te].disconnect(Z))}for(let j=0;j<G.added.length;j++){let Z=G.added[j],te=w.indexOf(Z);if(te===-1){for(let ce=0;ce<S.length;ce++)if(ce>=w.length){w.push(Z),te=ce;break}else if(w[ce]===null){w[ce]=Z,te=ce;break}if(te===-1)break}let Q=S[te];Q&&Q.connect(Z)}}function O(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let j=G.near,Z=G.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),E.near=R.near=v.near=j,E.far=R.far=v.far=Z,(C!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,P=E.far),E.layers.mask=G.layers.mask|6,v.layers.mask=E.layers.mask&-5,R.layers.mask=E.layers.mask&-3;let te=G.parent,Q=E.cameras;O(E,te);for(let ce=0;ce<Q.length;ce++)O(Q[ce],te);E.projectionMatrix.copy(v.projectionMatrix),E.projectionMatrixInverse.copy(v.projectionMatrixInverse),I===null&&G.isPerspectiveCamera&&(I={camera:G,fov:G.fov,zoom:G.zoom}),F(G,E,te)};function F(G,j,Z){Z===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(Z.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=xs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)},this.getCameraTexture=function(G){return m[G]};let V=null;function k(G,j){if(h=j.getViewerPose(l||o),p=j,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let te=!1;Z.length!==E.cameras.length&&(E.cameras.length=0,te=!0);for(let oe=0;oe<Z.length;oe++){let we=Z[oe],Re=null;if(d!==null)Re=d.getViewport(we);else{let Ve=u.getViewSubImage(f,we);Re=Ve.viewport,oe===0&&(e.setRenderTargetTextures(T,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(T))}let Ee=A[oe];Ee===void 0&&(Ee=new Ft,Ee.layers.enable(oe),Ee.viewport=new rt,A[oe]=Ee),Ee.matrix.fromArray(we.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(we.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Re.x,Re.y,Re.width,Re.height),oe===0&&(E.matrix.copy(Ee.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),te===!0&&E.cameras.push(Ee)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let oe=u.getDepthInformation(Z[0]);oe&&oe.isValid&&oe.texture&&x.init(oe,s.renderState)}if(Q&&Q.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let oe=0;oe<Z.length;oe++){let we=Z[oe].camera;if(we){let Re=m[we];Re||(Re=new fo,m[we]=Re);let Ee=u.getCameraImage(we);Re.sourceTexture=Ee}}}}for(let Z=0;Z<S.length;Z++){let te=w[Z],Q=S[Z];te!==null&&Q!==void 0&&Q.update(te,j,l||o)}V&&V(G,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let W=new Vp;W.setAnimationLoop(k),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}},Xv=new De,Jp=new je;Jp.set(-1,0,0,0,1,0,0,0,1);function qv(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,su(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,b,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,T)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,y,b):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===hn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===hn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,T=y.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(T)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Jp),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,y,b){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=b*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,y){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let y=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,e,t,n){let s={},r={};function o(y,b){let T=b.program;n.uniformBlockBinding(y,T,s[y.id])}function a(y,b){let T=s[y.id];T===void 0&&(p(y),T=c(y),s[y.id]=T,y.addEventListener("dispose",x));let S=b.program;n.updateUBOMapping(y,S);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let b=i.createBuffer(),T=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],T=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,g=T.length;w<g;w++){let M=T[w];if(Array.isArray(M))for(let I=0,v=M.length;I<v;I++)h(M[I],w,I,S);else h(M,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,T,S){if(f(y,b,T,S)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let M=0;for(let I=0;I<g.length;I++){let v=g[I],R=_(v,!0);u(v,y.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,b,T){typeof y=="number"||typeof y=="boolean"?b[T]=y:y.isMatrix3?(b[T]=y.elements[0],b[T+1]=y.elements[1],b[T+2]=y.elements[2],b[T+3]=0,b[T+4]=y.elements[3],b[T+5]=y.elements[4],b[T+6]=y.elements[5],b[T+7]=0,b[T+8]=y.elements[6],b[T+9]=y.elements[7],b[T+10]=y.elements[8],b[T+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-T),T):y.toArray(b,T)}function f(y,b,T,S){let w=y.value,g=b+"_"+T;if(Array.isArray(w)){S[g]===void 0&&(S[g]=[]);let M=S[g],I=!1;for(let v=0;v<w.length;v++)d(w[v],M,v)===!0&&(I=!0);return I}return d(w,S,g)}function d(y,b,T){if(b[T]===void 0)return typeof y=="number"||typeof y=="boolean"?b[T]=y:ArrayBuffer.isView(y)?b[T]=y.slice():b[T]=y.clone(),!0;{let S=b[T];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,T=0,S=16;for(let g=0,M=b.length;g<M;g++){let I=Array.isArray(b[g])?b[g]:[b[g]];for(let v=0,R=I.length;v<R;v++){let A=I[v],E=Array.isArray(A.value)?A.value:[A.value],C=Array.isArray(b[g])||Array.isArray(A.value),P=T;for(let L=0,B=E.length;L<B;L++){let O=E[L],F=_(O,C),V=T%S,k=V%F.boundary,W=V+k;T+=k,W!==0&&S-W<F.storage&&(T+=S-W),L===0&&(P=T),T+=F.storage}let N=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new N((T-P)/Float32Array.BYTES_PER_ELEMENT),A.__offset=P}}let w=T%S;return w>0&&(T+=S-w),y.__size=T,y.__cache={},this}function _(y,b){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(y){let b=y.target;b.removeEventListener("dispose",x),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Zv(){return ri===null&&(ri=new pr(jv,16,16,Qi,zn),ri.name="DFG_LUT",ri.minFilter=Ot,ri.magFilter=Ot,ri.wrapS=bn,ri.wrapT=bn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var ol=class{constructor(e={}){let{canvas:t=up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,x=new Set([bc,vc,Mc]),m=new Set([pn,kn,wr,As,xc,yc]),y=new Uint32Array(4),b=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,g=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1,A=null,E=null,C=null,P=null;this._outputColorSpace=bt;let N=0,L=0,B=null,O=-1,F=null,V=new rt,k=new rt,W=null,G=new Ae(0),j=0,Z=t.width,te=t.height,Q=1,ce=null,de=null,oe=new rt(0,0,Z,te),we=new rt(0,0,Z,te),Re=!1,Ee=new Ji,Ve=new $a,Be=!1,Mt=!1,qe=new De,Pt=new z,Ct=new rt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Yt(){return B===null?Q:1}let Y=n;function Dt(U,q){return t.getContext(U,q)}let ft,dt,pe,Et,Ge,Ze,H,D,K,le,ae,me,xe,ie,se,ge,Ce,X,ne,he,fe,Me,ve;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",be,!1),Y===null){let q="webgl2";if(Y=Dt(q,U),Y===null)throw Dt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(U){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Xe("WebGLRenderer: "+U.message),U}function We(){ft=new oM(Y),ft.init(),fe=new Hv(Y,ft),dt=new Z_(Y,ft,e,fe),pe=new zv(Y,ft),dt.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),E=Y.createFramebuffer(),C=Y.createFramebuffer(),P=Y.createFramebuffer(),Et=new lM(Y),Ge=new Av,Ze=new Vv(Y,ft,pe,Ge,dt,fe,Et),H=new rM(v),D=new cx(Y),Me=new Y_(Y,D),K=new aM(Y,D,Et,Me),le=new uM(Y,K,D,Me,Et),X=new hM(Y,dt,Ze),se=new K_(Ge),ae=new Tv(v,H,ft,dt,Me,se),me=new qv(v,Ge),xe=new Rv,ie=new Dv(ft),Ce=new q_(v,H,pe,le,p,c),ge=new kv(v,le,dt),ve=new Yv(Y,Et,dt,pe),ne=new j_(Y,ft,Et),he=new cM(Y,ft,Et),Et.programs=ae.programs,v.capabilities=dt,v.extensions=ft,v.properties=Ge,v.renderLists=xe,v.shadowMap=ge,v.state=pe,v.info=Et}_!==pn&&(I=new dM(_,t.width,t.height,a,s,r));let ue=new yu(v,Y);this.xr=ue,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let U=ft.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ft.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(U){U===void 0||U===Q||(Q=U,this.setSize(Z,te,!1))},this.getSize=function(U){return U.set(Z,te)},this.setSize=function(U,q,ee=!0){if(ue.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=U,te=q,t.width=Math.floor(U*Q),t.height=Math.floor(q*Q),ee===!0&&(t.style.width=U+"px",t.style.height=q+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(Z*Q,te*Q).floor()},this.setDrawingBufferSize=function(U,q,ee){Z=U,te=q,Q=ee,t.width=Math.floor(U*ee),t.height=Math.floor(q*ee),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,U,q)},this.setEffects=function(U){if(_===pn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let q=0;q<U.length;q++)if(U[q].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(V)},this.getViewport=function(U){return U.copy(oe)},this.setViewport=function(U,q,ee,J){U.isVector4?oe.set(U.x,U.y,U.z,U.w):oe.set(U,q,ee,J),pe.viewport(V.copy(oe).multiplyScalar(Yt()).round())},this.getScissor=function(U){return U.copy(we)},this.setScissor=function(U,q,ee,J){U.isVector4?we.set(U.x,U.y,U.z,U.w):we.set(U,q,ee,J),pe.scissor(k.copy(we).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(U){pe.setScissorTest(Re=U)},this.setOpaqueSort=function(U){ce=U},this.setTransparentSort=function(U){de=U},this.getClearColor=function(U){return U.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,ee=!0){let J=0;if(U){let $=!1;if(B!==null){let ye=B.texture.format;$=x.has(ye)}if($){let ye=B.texture.type,Le=m.has(ye),_e=Ce.getClearColor(),Te=Ce.getClearAlpha(),ze=_e.r,Ye=_e.g,st=_e.b;Le?(y[0]=ze,y[1]=Ye,y[2]=st,y[3]=Te,Y.clearBufferuiv(Y.COLOR,0,y)):(b[0]=ze,b[1]=Ye,b[2]=st,b[3]=Te,Y.clearBufferiv(Y.COLOR,0,b))}else J|=Y.COLOR_BUFFER_BIT}q&&(J|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Y.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),A=U},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),Ce.dispose(),xe.dispose(),ie.dispose(),Ze.dispose(),Ge.dispose(),H.dispose(),le.dispose(),K.dispose(),Me.dispose(),ve.dispose(),ae.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",If),ue.removeEventListener("sessionend",Pf),rs.stop()};function Ke(U){U.preventDefault(),to("WebGLRenderer: Context Lost."),R=!0}function Fe(){to("WebGLRenderer: Context Restored."),R=!1;let U=Et.autoReset,q=ge.enabled,ee=ge.autoUpdate,J=ge.needsUpdate,$=ge.type;We(),Et.autoReset=U,ge.enabled=q,ge.autoUpdate=ee,ge.needsUpdate=J,ge.type=$}function be(U){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Je(U){let q=U.target;q.removeEventListener("dispose",Je),Lt(q)}function Lt(U){Cn(U),Ge.remove(U)}function Cn(U){let q=Ge.get(U).programs;q!==void 0&&(q.forEach(function(ee){ae.releaseProgram(ee)}),(U.isShaderMaterial||U.isNodeMaterial)&&ae.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,ee,J,$,ye){q===null&&(q=Wt);let Le=$.isMesh&&$.matrixWorld.determinantAffine()<0,_e=Qg(U,q,ee,J,$);pe.setMaterial(J,Le);let Te=ee.index,ze=1;if(J.wireframe===!0){if(Te=K.getWireframeAttribute(ee),Te===void 0)return;ze=2}let Ye=ee.drawRange,st=ee.attributes.position,Ue=Ye.start*ze,nt=(Ye.start+Ye.count)*ze;ye!==null&&(Ue=Math.max(Ue,ye.start*ze),nt=Math.min(nt,(ye.start+ye.count)*ze)),Te!==null?(Ue=Math.max(Ue,0),nt=Math.min(nt,Te.count)):st!=null&&(Ue=Math.max(Ue,0),nt=Math.min(nt,st.count));let Rt=nt-Ue;if(Rt<0||Rt===1/0)return;Me.setup($,J,_e,ee,Te);let gt,pt=ne;if(Te!==null&&(gt=D.get(Te),pt=he,pt.setIndex(gt)),$.isMesh)J.wireframe===!0?(pe.setLineWidth(J.wireframeLinewidth*Yt()),pt.setMode(Y.LINES)):pt.setMode(Y.TRIANGLES);else if($.isLine){let jt=J.linewidth;jt===void 0&&(jt=1),pe.setLineWidth(jt*Yt()),$.isLineSegments?pt.setMode(Y.LINES):$.isLineLoop?pt.setMode(Y.LINE_LOOP):pt.setMode(Y.LINE_STRIP)}else $.isPoints?pt.setMode(Y.POINTS):$.isSprite&&pt.setMode(Y.TRIANGLES);if($.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let jt=$._multiDrawStarts,Ne=$._multiDrawCounts,sn=$._multiDrawCount,lt=Te?D.get(Te).bytesPerElement:1,os=Ge.get(J).currentProgram.getUniforms();for(let Zt=0;Zt<sn;Zt++)os.setValue(Y,"_gl_DrawID",Zt),pt.render(jt[Zt]/lt,Ne[Zt])}else if($.isInstancedMesh)pt.renderInstances(Ue,Rt,$.count);else if(ee.isInstancedBufferGeometry){let jt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ne=Math.min(ee.instanceCount,jt);pt.renderInstances(Ue,Rt,Ne)}else pt.render(Ue,Rt)};function Cf(U,q,ee,J){A!==null&&U.isNodeMaterial&&A.setObject(J,U),Be===!0&&se.setState(U,ee,!1),U.transparent===!0&&U.side===mt&&U.forceSinglePass===!1?(U.side=hn,U.needsUpdate=!0,zr(U,q,J),U.side=ei,U.needsUpdate=!0,zr(U,q,J),U.side=mt):zr(U,q,J)}this.compile=function(U,q,ee=null){ee===null&&(ee=U),A!==null&&A.renderStart(U,q,ee),w=ie.get(ee),w.init(q),M.push(w),ee.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),U!==ee&&U.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),Mt=this.localClippingEnabled,Be=se.init(this.clippingPlanes,Mt),Be===!0&&se.setGlobalState(this.clippingPlanes,q),A!==null&&ge.render(w.state.shadowsArray,ee,q);let J=new Set;return U.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ye=$.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let _e=ye[Le];Cf(_e,ee,q,$),J.add(_e)}else Cf(ye,ee,q,$),J.add(ye)}),w=M.pop(),A!==null&&A.renderEnd(),J},this.compileAsync=function(U,q,ee=null){let J=this.compile(U,q,ee);return new Promise($=>{function ye(){if(J.forEach(function(Le){let Te=Ge.get(Le).currentProgram;(Te===void 0||Te.isReady())&&J.delete(Le)}),J.size===0){$(U);return}setTimeout(ye,10)}ft.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Xl=null;function Jg(U){Xl&&Xl(U)}function If(){rs.stop()}function Pf(){rs.start()}let rs=new Vp;rs.setAnimationLoop(Jg),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(U){Xl=U,ue.setAnimationLoop(U),U===null?rs.stop():rs.start()},ue.addEventListener("sessionstart",If),ue.addEventListener("sessionend",Pf),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;A!==null&&A.renderStart(U,q);let ee=ue.enabled===!0&&ue.isPresenting===!0,J=I!==null&&(B===null||ee)&&I.begin(v,B);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(q),q=ue.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,q,B),w=ie.get(U,M.length),w.init(q),w.state.textureUnits=Ze.getTextureUnits(),M.push(w),qe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ve.setFromArrayCamera(q):Ee.setFromProjectionMatrix(qe,Sn,q.reversedDepth),Mt=this.localClippingEnabled,Be=se.init(this.clippingPlanes,Mt),S=xe.get(U,g.length),S.init(),g.push(S),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Le=v.xr.getDepthSensingMesh();Le!==null&&ql(Le,q,-1/0,v.sortObjects)}ql(U,q,0,v.sortObjects),S.finish(),A!==null&&A.updateLights(w.state.lightsArray),v.sortObjects===!0&&S.sort(ce,de),Xt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Xt&&Ce.addToRenderList(S,U),this.info.autoReset===!0&&this.info.reset(),Be===!0&&se.beginShadows();let $=w.state.shadowsArray;if(ge.render($,U,q),Be===!0&&se.endShadows(),(J&&I.hasRenderPass())===!1){let Le=S.opaque,_e=S.transmissive;if(w.setupLights(),q.isArrayCamera){let Te=q.cameras;if(_e.length>0)for(let ze=0,Ye=Te.length;ze<Ye;ze++){let st=Te[ze];Nf(Le,_e,U,st)}Xt&&Ce.render(U);for(let ze=0,Ye=Te.length;ze<Ye;ze++){let st=Te[ze];Lf(S,U,st,st.viewport)}}else _e.length>0&&Nf(Le,_e,U,q),Xt&&Ce.render(U),Lf(S,U,q)}B!==null&&L===0&&(Ze.updateMultisampleRenderTarget(B),Ze.updateRenderTargetMipmap(B)),J&&I.end(v),U.isScene===!0&&U.onAfterRender(v,U,q),Me.resetDefaultState(),O=-1,F=null,M.pop(),M.length>0?(w=M[M.length-1],Ze.setTextureUnits(w.state.textureUnits),Be===!0&&se.setGlobalState(v.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,A!==null&&A.renderEnd()};function ql(U,q,ee,J){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)ee=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)w.pushLight(U),U.castShadow&&w.pushShadow(U);else if(U.isSprite){let Le=q.isArrayCamera?Ve:Ee;if(!U.frustumCulled||U.intersectsFrustum(Le)){J&&Ct.setFromMatrixPosition(U.matrixWorld).applyMatrix4(qe);let _e=le.update(U),Te=U.material;Te.visible&&S.push(U,_e,Te,ee,Ct.z,null,q)}}else if(U.isMesh||U.isLine||U.isPoints){let Le=q.isArrayCamera?Ve:Ee;if(!U.frustumCulled||U.intersectsFrustum(Le)){let _e=le.update(U),Te=U.material;if(J&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ct.copy(U.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ct.copy(_e.boundingSphere.center)),Ct.applyMatrix4(U.matrixWorld).applyMatrix4(qe)),Array.isArray(Te)){let ze=_e.groups;for(let Ye=0,st=ze.length;Ye<st;Ye++){let Ue=ze[Ye],nt=Te[Ue.materialIndex];nt&&nt.visible&&S.push(U,_e,nt,ee,Ct.z,Ue,q)}}else Te.visible&&S.push(U,_e,Te,ee,Ct.z,null,q)}}}let ye=U.children;for(let Le=0,_e=ye.length;Le<_e;Le++)ql(ye[Le],q,ee,J)}function Lf(U,q,ee,J){let{opaque:$,transmissive:ye,transparent:Le}=U;w.setupLightsView(ee),Be===!0&&se.setGlobalState(v.clippingPlanes,ee),J&&pe.viewport(V.copy(J)),$.length>0&&aa($,q,ee),ye.length>0&&aa(ye,q,ee),Le.length>0&&aa(Le,q,ee),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Nf(U,q,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let Ue=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new xn(1,1,{generateMipmaps:!0,type:Ue?zn:pn,minFilter:ni,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ye=w.state.transmissionRenderTarget[J.id],Le=J.viewport||V;ye.setSize(Le.z*v.transmissionResolutionScale,Le.w*v.transmissionResolutionScale);let _e=v.getRenderTarget(),Te=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(G),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&Ce.render(ee);let Ye=v.toneMapping;v.toneMapping=ti;let st=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),Be===!0&&se.setGlobalState(v.clippingPlanes,J),aa(U,ee,J),Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let nt=0,Rt=q.length;nt<Rt;nt++){let gt=q[nt],{object:pt,geometry:jt,material:Ne,group:sn}=gt;if(Ne.side===mt&&pt.layers.test(J.layers)){let lt=Ne.side;Ne.side=hn,Ne.needsUpdate=!0,Df(pt,ee,J,jt,Ne,sn),Ne.side=lt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye))}v.setRenderTarget(_e,Te,ze),v.setClearColor(G,j),st!==void 0&&(J.viewport=st),v.toneMapping=Ye}function aa(U,q,ee){let J=q.isScene===!0?q.overrideMaterial:null;for(let $=0,ye=U.length;$<ye;$++){let Le=U[$],{object:_e,geometry:Te,group:ze}=Le,Ye=Le.material;Ye.allowOverride===!0&&J!==null&&(Ye=J),_e.layers.test(ee.layers)&&Df(_e,q,ee,Te,Ye,ze)}}function Df(U,q,ee,J,$,ye){A!==null&&$.isNodeMaterial&&A.setObject(U,$),U.onBeforeRender(v,q,ee,J,$,ye),U.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),$.onBeforeRender(v,q,ee,J,U,ye),$.transparent===!0&&$.side===mt&&$.forceSinglePass===!1?($.side=hn,$.needsUpdate=!0,v.renderBufferDirect(ee,q,J,$,U,ye),$.side=ei,$.needsUpdate=!0,v.renderBufferDirect(ee,q,J,$,U,ye),$.side=mt):v.renderBufferDirect(ee,q,J,$,U,ye),U.onAfterRender(v,q,ee,J,$,ye)}function Uf(U){let q=0;for(let ee of U)ee.texture!==null&&q++;return q}function zr(U,q,ee){q.isScene!==!0&&(q=Wt);let J=Ge.get(U),$=w.state.lights,ye=w.state.shadowsArray,Le=$.state.version,_e=ae.getParameters(U,$.state,ye,q,ee,w.state.lightProbeGridArray),Te=ae.getProgramCacheKey(_e),ze=J.programs;J.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;let Ye=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;J.envMap=H.get(U.envMap||J.environment,Ye),J.envMapRotation=J.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,ze===void 0&&(U.addEventListener("dispose",Je),ze=new Map,J.programs=ze,J.programVariants=new Map);let st=ze.get(Te);if(st!==void 0){if(J.currentProgram===st&&J.lightsStateVersion===Le)return Of(U,_e),st}else _e.uniforms=ae.getUniforms(U),A!==null&&U.isNodeMaterial&&A.build(U,ee,_e),U.onBeforeCompile(_e,v),st=ae.acquireProgram(_e,Te),ze.set(Te,st),J.uniforms=_e.uniforms;let Ue=J.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ue.clippingPlanes=se.uniform),Of(U,_e),J.needsLights=t0(U),J.lightsStateVersion=Le,J.needsLights&&(Ue.ambientLightColor.value=$.state.ambient,Ue.sunLights.value=$.state.sun,Ue.sunLightShadows.value=$.state.sunShadow,Ue.directionalLights.value=$.state.directional,Ue.directionalLightShadows.value=$.state.directionalShadow,Ue.spotLights.value=$.state.spot,Ue.spotLightShadows.value=$.state.spotShadow,Ue.rectAreaLights.value=$.state.rectArea,Ue.ltc_1.value=$.state.rectAreaLTC1,Ue.ltc_2.value=$.state.rectAreaLTC2,Ue.pointLights.value=$.state.point,Ue.pointLightShadows.value=$.state.pointShadow,Ue.hemisphereLights.value=$.state.hemi,Ue.sunShadowMatrix.value=$.state.sunShadowMatrix,Ue.sunShadowCascade.value=$.state.sunShadowCascade,Ue.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ue.spotLightMatrix.value=$.state.spotLightMatrix,Ue.spotLightMap.value=$.state.spotLightMap,Ue.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=Uf(w.state.lightProbeGridArray),J.currentProgram=st,J.uniformsList=null,st}function $g(U,q,ee,J,$){let ye=Ge.get(U),Le=ye.currentProgram.id+","+J+","+$,_e=ye.programVariants.get(Le);return _e===void 0?(_e=zr(U,q,ee),ye.programVariants.set(Le,_e)):(ye.currentProgram=_e,ye.uniformsList=null,ye.outputColorSpace=J,ye.toneMapping=$),_e}function Ff(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=Ar.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function Of(U,q){let ee=Ge.get(U);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function Qg(U,q,ee,J,$){q.isScene!==!0&&(q=Wt),Ze.resetTextureUnits();let ye=q.fog,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,_e=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:et.workingColorSpace,Te=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ze=H.get(J.envMap||Le,Te),Ye=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,st=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ue=!!ee.morphAttributes.position,nt=!!ee.morphAttributes.normal,Rt=!!ee.morphAttributes.color,gt=ti;J.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(gt=v.toneMapping);let pt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,jt=pt!==void 0?pt.length:0,Ne=Ge.get(J),sn=w.state.lights;if(Be===!0&&(Mt===!0||U!==F)){let vt=U===F&&J.id===O;se.setState(J,U,vt)}let lt=!1,os=!1;J.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==sn.state.version||$.isBatchedMesh&&Ne.batching===!1||!$.isBatchedMesh&&Ne.batching===!0||$.isBatchedMesh&&Ne.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ne.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ne.instancing===!1||!$.isInstancedMesh&&Ne.instancing===!0||$.isSkinnedMesh&&Ne.skinning===!1||!$.isSkinnedMesh&&Ne.skinning===!0||$.isInstancedMesh&&Ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ne.instancingMorph===!1&&$.morphTexture!==null||Ne.envMap!==ze||J.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==se.numPlanes||Ne.numIntersection!==se.numIntersection)||Ne.vertexAlphas!==Ye||Ne.vertexTangents!==st||Ne.morphTargets!==Ue||Ne.morphNormals!==nt||Ne.morphColors!==Rt||Ne.morphTargetsCount!==jt||Ne.numLightProbeGrids!==Uf(w.state.lightProbeGridArray)?lt=!0:(Ne.outputColorSpace!==_e||Ne.toneMapping!==gt)&&(os=!0):(lt=!0,Ne.__version=J.version);let Zt=Ne.currentProgram;(lt===!0||os===!0)&&(Zt=os===!0?$g(J,q,$,_e,gt):zr(J,q,$),A&&J.isNodeMaterial&&A.onUpdateProgram(J,Zt,Ne));let ca=!1,Hi=!1,as=!1,at=Zt.getUniforms(),Ht=Ne.uniforms;if(pe.useProgram(Zt.program)&&(ca=!0,Hi=!0,as=!0),J.id!==O&&(O=J.id,Hi=!0),ca||F!==U){pe.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),at.setValue(Y,"projectionMatrix",U.projectionMatrix),at.setValue(Y,"viewMatrix",U.matrixWorldInverse);let Ut=at.map.cameraPosition;Ut!==void 0&&Ut.setValue(Y,Pt.setFromMatrixPosition(U.matrixWorld)),dt.logarithmicDepthBuffer&&at.setValue(Y,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&at.setValue(Y,"isOrthographic",U.isOrthographicCamera===!0),F!==U&&(F=U,Hi=!0,as=!0)}if(Ne.needsLights&&(sn.state.sunShadowMap.length>0&&at.setValue(Y,"sunShadowMap",sn.state.sunShadowMap,Ze),sn.state.directionalShadowMap.length>0&&at.setValue(Y,"directionalShadowMap",sn.state.directionalShadowMap,Ze),sn.state.spotShadowMap.length>0&&at.setValue(Y,"spotShadowMap",sn.state.spotShadowMap,Ze),sn.state.pointShadowMap.length>0&&at.setValue(Y,"pointShadowMap",sn.state.pointShadowMap,Ze)),$.isSkinnedMesh){at.setOptional(Y,$,"bindMatrix"),at.setOptional(Y,$,"bindMatrixInverse");let vt=$.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),at.setValue(Y,"boneTexture",vt.boneTexture,Ze))}$.isBatchedMesh&&(at.setOptional(Y,$,"batchingTexture"),at.setValue(Y,"batchingTexture",$._matricesTexture,Ze),at.setOptional(Y,$,"batchingIdTexture"),at.setValue(Y,"batchingIdTexture",$._indirectTexture,Ze),at.setOptional(Y,$,"batchingColorTexture"),$._colorsTexture!==null&&at.setValue(Y,"batchingColorTexture",$._colorsTexture,Ze));let In=ee.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&X.update($,ee,Zt),(Hi||Ne.receiveShadow!==$.receiveShadow)&&(Ne.receiveShadow=$.receiveShadow,at.setValue(Y,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(Ht.envMapIntensity.value=q.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Zv()),Hi){if(at.setValue(Y,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&e0(Ht,as),ye&&J.fog===!0&&me.refreshFogUniforms(Ht,ye),me.refreshMaterialUniforms(Ht,J,Q,te,w.state.transmissionRenderTarget[U.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let vt=T,Ut=0;for(let Hn of w.state.lightProbeGridArray)Hn.texture!==null&&(vt.textures[Ut]=Hn.texture,vt.min[Ut]=Hn.boundingBox.min,vt.max[Ut]=Hn.boundingBox.max,vt.resolution[Ut]=Hn.resolution,vt.intensity[Ut]=Hn.intensity,Ut++);for(let Hn in vt)vt[Hn].length=Ut;Ht.probesSH.value=vt.textures,Ht.probesMin.value=vt.min,Ht.probesMax.value=vt.max,Ht.probesResolution.value=vt.resolution,Ht.probesIntensity.value=vt.intensity}Ar.upload(Y,Ff(Ne),Ht,Ze)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ar.upload(Y,Ff(Ne),Ht,Ze),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&at.setValue(Y,"center",$.center),at.setValue(Y,"modelViewMatrix",$.modelViewMatrix),at.setValue(Y,"normalMatrix",$.normalMatrix),at.setValue(Y,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let vt=J.uniformsGroups;for(let Ut=0,Hn=vt.length;Ut<Hn;Ut++){let kf=vt[Ut];ve.update(kf,Zt),ve.bind(kf,Zt)}}return Zt}function e0(U,q){U.ambientLightColor.needsUpdate=q,U.sunLights.needsUpdate=q,U.sunLightShadows.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function t0(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(U,q,ee){let J=Ge.get(U);J.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ge.get(U.texture).__webglTexture=q,Ge.get(U.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){let ee=Ge.get(U);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(U,q=0,ee=0){B=U,N=q,L=ee;let J=null,$=!1,ye=!1;if(U){let _e=Ge.get(U);if(_e.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(Y.FRAMEBUFFER,_e.__webglFramebuffer),V.copy(U.viewport),k.copy(U.scissor),W=U.scissorTest,pe.viewport(V),pe.scissor(k),pe.setScissorTest(W),O=-1;return}else if(_e.__webglFramebuffer===void 0)Ze.setupRenderTarget(U);else if(_e.__hasExternalTextures)Ze.rebindTextures(U,Ge.get(U.texture).__webglTexture,Ge.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Ye=U.depthTexture;if(_e.__boundDepthTexture!==Ye){if(Ye!==null&&Ge.has(Ye)&&(U.width!==Ye.image.width||U.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(U)}}let Te=U.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let ze=Ge.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ze[q])?J=ze[q][ee]:J=ze[q],$=!0):U.samples>0&&Ze.useMultisampledRTT(U)===!1?J=Ge.get(U).__webglMultisampledFramebuffer:Array.isArray(ze)?J=ze[ee]:J=ze,V.copy(U.viewport),k.copy(U.scissor),W=U.scissorTest}else V.copy(oe).multiplyScalar(Q).round(),k.copy(we).multiplyScalar(Q).round(),W=Re;if(ee!==0&&(J=E),pe.bindFramebuffer(Y.FRAMEBUFFER,J)&&pe.drawBuffers(U,J),pe.viewport(V),pe.scissor(k),pe.setScissorTest(W),$){let _e=Ge.get(U.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e.__webglTexture,ee)}else if(ye){let _e=q;for(let Te=0;Te<U.textures.length;Te++){let ze=Ge.get(U.textures[Te]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Te,ze.__webglTexture,ee,_e)}}else if(U!==null&&ee!==0){let _e=Ge.get(U.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,_e.__webglTexture,ee)}O=-1};function Bf(U){let q=Ge.get(U);return(q.__readFormat!==U.format||q.__readType!==U.type)&&(q.__readFormat=U.format,q.__readType=U.type,q.__formatReadable=dt.textureFormatReadable(U.format),q.__typeReadable=dt.textureTypeReadable(U.type)),q}this.readRenderTargetPixels=function(U,q,ee,J,$,ye,Le,_e=0){if(!(U&&U.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ge.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te){let ze=pe.getBoundFramebuffer(Y.READ_FRAMEBUFFER);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Te);try{let Ye=U.textures[_e],st=Ye.format,Ue=Ye.type;U.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+_e);let nt=Bf(Ye);if(nt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-J&&ee>=0&&ee<=U.height-$&&Y.readPixels(q,ee,J,$,fe.convert(st),fe.convert(Ue),ye)}finally{pe.bindFramebuffer(Y.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(U,q,ee,J,$,ye,Le,_e=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ge.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te)if(q>=0&&q<=U.width-J&&ee>=0&&ee<=U.height-$){let ze=pe.getBoundFramebuffer(Y.READ_FRAMEBUFFER);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Te);let Ye=U.textures[_e],st=Ye.format,Ue=Ye.type;U.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+_e);let nt=Bf(Ye);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Rt),Y.bufferData(Y.PIXEL_PACK_BUFFER,ye.byteLength,Y.STREAM_READ),Y.readPixels(q,ee,J,$,fe.convert(st),fe.convert(Ue),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(Y.READ_FRAMEBUFFER,ze);let gt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await dp(Y,gt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Rt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ye),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Rt),Y.deleteSync(gt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,ee=0){let J=Math.pow(2,-ee),$=Math.floor(U.image.width*J),ye=Math.floor(U.image.height*J),Le=q!==null?q.x:0,_e=q!==null?q.y:0;Ze.setTexture2D(U,0),pe.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ee,0,0,Le,_e,$,ye),pe.unbindTexture()},this.copyTextureToTexture=function(U,q,ee=null,J=null,$=0,ye=0){let Le,_e,Te,ze,Ye,st,Ue,nt,Rt,gt=U.isCompressedTexture?U.mipmaps[ye]:U.image;if(ee!==null)Le=ee.max.x-ee.min.x,_e=ee.max.y-ee.min.y,Te=ee.isBox3?ee.max.z-ee.min.z:1,ze=ee.min.x,Ye=ee.min.y,st=ee.isBox3?ee.min.z:0;else{let at=Math.pow(2,-$);Le=Math.floor(U.width*at),_e=Math.floor(U.height*at),U.isDataArrayTexture?Te=gt.depth:U.isData3DTexture?Te=Math.floor(gt.depth*at):Te=1,ze=0,Ye=0,st=0}J!==null?(Ue=J.x,nt=J.y,Rt=J.z):(Ue=0,nt=0,Rt=0);let pt=fe.convert(q.format),jt=fe.convert(q.type),Ne;q.isData3DTexture?(Ze.setTexture3D(q,0),Ne=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ze.setTexture2DArray(q,0),Ne=Y.TEXTURE_2D_ARRAY):(Ze.setTexture2D(q,0),Ne=Y.TEXTURE_2D),pe.activeTexture(Y.TEXTURE0),pe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),pe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),pe.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let sn=pe.getParameter(Y.UNPACK_ROW_LENGTH),lt=pe.getParameter(Y.UNPACK_IMAGE_HEIGHT),os=pe.getParameter(Y.UNPACK_SKIP_PIXELS),Zt=pe.getParameter(Y.UNPACK_SKIP_ROWS),ca=pe.getParameter(Y.UNPACK_SKIP_IMAGES);pe.pixelStorei(Y.UNPACK_ROW_LENGTH,gt.width),pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,gt.height),pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,ze),pe.pixelStorei(Y.UNPACK_SKIP_ROWS,Ye),pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,st);let Hi=U.isDataArrayTexture||U.isData3DTexture,as=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){let at=Ge.get(U),Ht=Ge.get(q),In=Ge.get(at.__renderTarget),vt=Ge.get(Ht.__renderTarget);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,In.__webglFramebuffer),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ut=0;Ut<Te;Ut++)Hi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ge.get(U).__webglTexture,$,st+Ut),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ge.get(q).__webglTexture,ye,Rt+Ut)),Y.blitFramebuffer(ze,Ye,ze+Le,Ye+_e,Ue,nt,Ue+Le,nt+_e,Y.DEPTH_BUFFER_BIT,Y.NEAREST);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if($!==0||U.isRenderTargetTexture||Ge.has(U)){let at=Ge.get(U),Ht=Ge.get(q);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,C),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,P);for(let In=0;In<Te;In++)Hi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,at.__webglTexture,$,st+In):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,at.__webglTexture,$),as?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ht.__webglTexture,ye,Rt+In):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ht.__webglTexture,ye),$!==0?Y.blitFramebuffer(ze,Ye,ze+Le,Ye+_e,Ue,nt,Ue+Le,nt+_e,Y.COLOR_BUFFER_BIT,Y.NEAREST):as?Y.copyTexSubImage3D(Ne,ye,Ue,nt,Rt+In,ze,Ye,Le,_e):Y.copyTexSubImage2D(Ne,ye,Ue,nt,ze,Ye,Le,_e);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else as?U.isDataTexture||U.isData3DTexture?Y.texSubImage3D(Ne,ye,Ue,nt,Rt,Le,_e,Te,pt,jt,gt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ne,ye,Ue,nt,Rt,gt.width,gt.height,Te,pt,gt.data):Y.texSubImage3D(Ne,ye,Ue,nt,Rt,Le,_e,Te,pt,jt,gt):U.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ye,Ue,nt,Le,_e,pt,jt,gt.data):U.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ye,Ue,nt,gt.width,gt.height,pt,gt.data):Y.texSubImage2D(Y.TEXTURE_2D,ye,Ue,nt,Le,_e,pt,jt,gt);pe.pixelStorei(Y.UNPACK_ROW_LENGTH,sn),pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,lt),pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,os),pe.pixelStorei(Y.UNPACK_SKIP_ROWS,Zt),pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,ca),ye===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ne),pe.unbindTexture()},this.initRenderTarget=function(U){Ge.get(U).__webglFramebuffer===void 0&&Ze.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ze.setTextureCube(U,0):U.isData3DTexture?Ze.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ze.setTexture2DArray(U,0):Ze.setTexture2D(U,0),pe.unbindTexture()},this.resetState=function(){N=0,L=0,B=null,pe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Kv={Joint:null,Root:-.9,Twist:-.5,Tip:.85};function ll(i){let e=[],t=new Ie,n=new Ie,s=new Ie,r=new Ie;for(let[l,[h,u]]of i.joints){let[,f,d]=/^(.+?)(Joint|Root|Twist|Tip)$/.exec(l)||[];if(!f)continue;let p=f.endsWith("ForeArm")&&d!=="Joint",_=i.joints.get(p?f.replace("ForeArm","Hand"):f);if(!_)continue;let x=d==="Joint"?/Hand$/.test(f)?.9:/^(Left|Right)(Arm|UpLeg)$/.test(f)?.05:.5:p&&d==="Twist"?.5:Kv[d];e.push({bone:h,rest:u,source:_,inverse:_[1].clone().invert(),amount:x,joint:d==="Joint"})}let o=l=>(t.set(0,l.y,0,l.w),t.lengthSq()<1e-10?t.identity():t.normalize()),a=(l,h)=>{l.w<0&&l.set(-l.x,-l.y,-l.z,-l.w);let u=h<0;return s.copy(r).slerp(l,Math.abs(h)),u?s.invert():s},c=new Ie;return()=>{for(let{bone:l,rest:h,source:u,inverse:f,amount:d,joint:p}of e)n.copy(f).multiply(u[0].quaternion),o(n),p?(c.copy(n).multiply(s.copy(t).invert()),c.copy(a(c,.5)),l.quaternion.copy(h).multiply(c).multiply(a(t,d))):l.quaternion.copy(h).multiply(a(t,d))}}var Jv={Arm:"ForeArm",ForeArm:"Hand",Hand:"HandMiddle1",UpLeg:"Leg",Leg:"Foot",Foot:"ToeBase"},_u=["Left","Right"],$v=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"];function $p(i){let e=i.indexOf(10),t=JSON.parse(new TextDecoder().decode(i.subarray(0,e)));if(t.format!=="hs-actions/3")throw Error("Unknown motion file");let n=i.subarray(e+1),s=n.length/2,r=new Int16Array(s),o=0,a=0;for(let c of Object.values(t.clips)){let l=c.frames+1;c.start=a,c.seconds=c.frames/t.fps;for(let h=0;h<t.joints.length;h++,a+=4*l)for(let u=0;u<4;u++)for(let f=0,d=0;f<l;f++,o++)d+=(n[o]|n[o+s]<<8)<<16>>16,r[a+4*f+u]=d}if(o!==s)throw Error("Incomplete motion file");for(let c of Object.values(t.clips))for(let l in c.fingers)c.fingers[l]=new Ie(...c.fingers[l]).normalize();return{...t,turns:r}}var Qv=new z;function Qp(i,e){let t=i.joints.get("Hips")[0];return t.parent.updateWorldMatrix(!0,!1),e.copy(t.position).applyMatrix4(t.parent.matrixWorld).sub(Qv.copy(i.home).applyMatrix4(t.parent.matrixWorld)),e.y=0,e}var em=(i,e=.5)=>i.multiplyScalar(i.length()/(i.length()+e));function tm(i,e){let{joints:t}=i,n=[],s=new Map,r=new Map,o=new Ie,a=new Ie,c=new Ie,l=new z,h=ll(i),u=t.get("Hips")[0];u.traverse(C=>{let P=t.get(C.name);P?.[0]===C&&(s.set(C,(s.get(C.parent)||o).clone().multiply(P[1])),/Eye$|(Joint|Root|Twist|Tip)$/.test(C.name)||n.push({bone:C,rest:P[1],row:e.joints.indexOf(C.name),hand:/^(Left|Right)Hand(?=.)/.exec(C.name)?.[0],now:new Ie}))});let f=C=>{let P=JSON.stringify(C.next);if(!r.has(P)){let N=new Map;r.set(P,n.map(({bone:L,rest:B})=>{let O=(N.get(L.parent)||o).clone().multiply(B),F=C.next[L.name],V=F&&t.get(L.name.replace(/(Fore)?Arm$|Hand$|(Up)?Leg$|Foot$/,k=>Jv[k]))?.[0];return V&&O.premultiply(a.setFromUnitVectors(l.copy(V.position).applyQuaternion(O).normalize(),new z(...F))),N.set(L,O),O}))}return r.get(P)},d={LeftHand:new Ie,RightHand:new Ie},p=new Map(n.map(C=>[C.bone,C.now])),_=(C,P)=>{let N=0;for(let L=t.get(C)[0];L!==u;L=L.parent)N+=l.copy(L.position).applyQuaternion(P.get(L.parent)).y;return N},x=(C,P)=>{P.copy(u.position);for(let N=t.get(C)[0];N!==u;N=N.parent)P.add(l.copy(N.position).applyQuaternion(p.get(N.parent)));return P},m=(C,P,N,L)=>{let B=V=>L?re.clamp(V,0,C):(V%C+C)%C,O=N*N,F=O*N;return[[B(P-1),(-N+2*O-F)/2],[B(P),(2-5*O+3*F)/2],[B(P+1),(N+4*O-3*F)/2],[B(P+2),(F-O)/2]]},y=(C,P,N,L)=>P.reduce((B,[O,F])=>B+C[N*O+L]*F,0),b=(C,P)=>{let{home:N}=i,L=f(C);for(let[O,F]of n.entries()){if(F.hand&&C.fingers[F.bone.name]){F.now.copy(d[F.hand]).multiply(C.fingers[F.bone.name]).multiply(L[O]);continue}if(F.row<0){F.now.copy(p.get(F.bone.parent)||o).multiply(F.rest);continue}let V=C.start+F.row*(C.frames+1)*4;c.fromArray(e.turns,V+P[1][0]*4),F.now.set(0,0,0,0);for(let[k,W]of P){a.fromArray(e.turns,V+k*4);let G=a.dot(c)<0?-W:W;F.now.x+=a.x*G,F.now.y+=a.y*G,F.now.z+=a.z*G,F.now.w+=a.w*G}F.now.normalize(),d[F.bone.name]?.copy(F.now),F.now.multiply(L[O])}u.position.set(N.x+y(C.move,P,3,0)*N.y,0,N.z+y(C.move,P,3,2)*N.y);let B=1/0;for(let O of $v)B=Math.min(B,_(O,p)-_(O,s));u.position.y=N.y*(1+Math.max(0,y(C.lift,P,1,0)))-B},T=new Map,S=C=>{if(T.has(C))return T.get(C);let{home:P}=i,N=P.y,L=C.frames,B=[[],[]];for(let F=0;F<L;F++){b(C,m(L,F,0,C.open));for(let[V,k]of _u.entries())B[V].push(x(k+"ToeBase",new z))}let O=B.map((F,V)=>{let k=P.y+_(_u[V]+"ToeBase",s),W=(de,oe)=>Math.hypot(de.x-oe.x,de.z-oe.z),G=de=>F[C.open?re.clamp(de,0,L-1):(de%L+L)%L],j=F.map((de,oe)=>de.y-k<.045*N&&W(G(oe+1),G(oe-1))*15<.85*N),Z=[],te=j.indexOf(!1),Q=C.open||te<0?0:te;for(let de=Q;de<Q+L;){if(!j[de%L]){de++;continue}let oe=de,we=G(de).clone();for(;oe+1<Q+L&&j[(oe+1)%L]&&W(G(oe+1),we)<.09*N;)oe++,we.lerp(G(oe),1/(oe-de+1));oe-de>=2&&Z.push({i:de,to:oe,mid:we}),de=oe+1}let ce=new Float32Array(2*L);for(let[de,{i:oe,to:we,mid:Re}]of Z.entries()){for(let qe=oe;qe<=we;qe++)ce[2*(qe%L)]=Re.x-G(qe).x,ce[2*(qe%L)+1]=Re.z-G(qe).z;if(C.open&&de+1===Z.length){for(let qe=we+1;qe<L;qe++)ce[2*qe]=ce[2*we],ce[2*qe+1]=ce[2*we+1];break}let Ee=Z[(de+1)%Z.length],Ve=Ee.i+(de+1===Z.length?L:0),Be=G(we),Mt=G(Ee.i);for(let qe=we+1;qe<Ve;qe++){let Pt=re.smoothstep(qe,we,Ve);ce[2*(qe%L)]=(Re.x-Be.x)*(1-Pt)+(Ee.mid.x-Mt.x)*Pt,ce[2*(qe%L)+1]=(Re.z-Be.z)*(1-Pt)+(Ee.mid.z-Mt.z)*Pt}}if(C.open&&Z.length)for(let de=0;de<Z[0].i;de++)ce[2*de]=ce[2*Z[0].i],ce[2*de+1]=ce[2*Z[0].i+1];return ce});return T.set(C,O),O},w=new z,g=new z,M=new z,I=new z,v=new z,R=new z,A=(C,P,N)=>{x(C+"UpLeg",w),x(C+"Leg",g),x(C+"Foot",M);let L=g.clone().sub(w),B=M.clone().sub(g),O=L.length(),F=B.length();v.copy(M).sub(w);let V=v.length();v.x+=P,v.z+=N;let k=Math.min(v.length(),Math.max(V,(O+F)*.998));v.normalize();let W=p.get(t.get(C+"UpLeg")[0]),G=p.get(t.get(C+"Leg")[0]);if(R.copy(L).addScaledVector(v,-L.dot(v)),R.length()<1e-5)return;R.normalize();let j=(O*O-F*F+k*k)/(2*k),Z=Math.sqrt(Math.max(0,O*O-j*j));I.copy(v).multiplyScalar(j).addScaledVector(R,Z),W.premultiply(a.setFromUnitVectors(L.normalize(),l.copy(I).normalize())),I.negate().addScaledVector(v,k),G.premultiply(a.setFromUnitVectors(B.normalize(),I.normalize()))},E=(C,P)=>{let N=e.clips[C],L=S(N),B=re.euclideanModulo(P/N.seconds,1)*N.frames,O=Math.min(N.frames-1,Math.floor(B)),F=m(N.frames,O,B-O,N.open);b(N,F);let V=N.open?F.map(([k,W])=>[Math.min(k,N.frames-1),W]):F;for(let[k,W]of _u.entries())A(W,y(L[k],V,2,0),y(L[k],V,2,1));for(let k of n)k.bone.quaternion.copy(p.get(k.bone.parent)||o).invert().multiply(k.now);h()};return E.touch=(C,P)=>{let N=e.clips[C],L=re.euclideanModulo(P/N.seconds,1)*N.frames,B=Math.min(N.frames-1,Math.floor(L)),O=L-B;return(N.touch||[]).map(({a:F,b:V,v:k})=>{let W=G=>k[4*B+G]*(1-O)+k[4*B+4+G]*O;return{a:F,b:V,way:new z(W(0),W(1),W(2)),weight:W(3)}}).filter(F=>F.weight>.001)},E.fist=C=>{let P=e.clips.Guard,N=f(P),L=new Map,B=new Map;for(let[O,F]of n.entries()){if(F.bone.name===C+"Hand"&&B.set(F.bone,N[O]),F.hand!==C+"Hand")continue;if(!P.fingers[F.bone.name]){B.set(F.bone,B.get(F.bone.parent).clone().multiply(F.rest));continue}let V=P.fingers[F.bone.name].clone().multiply(N[O]);B.set(F.bone,V),L.set(F.bone,B.get(F.bone.parent).clone().invert().multiply(V))}return L},E.refresh=()=>{r.clear(),T.clear()},E}function eb(i=globalThis){return typeof i.WeakRef=="function"&&typeof i.FinalizationRegistry=="function"}function nm(i){try{if(!eb())throw Error("Missing weak-reference support");return new ol(i)}catch(e){throw location.replace("reel.html"),e}}var im={female:{haircut:{long01:"Long hair",ponytail01:"Ponytail"},outfit:{c:"Tee & leggings",s:"Jersey & shorts",tank:"Tank top & shorts"}},male:{haircut:{short01:"Short crop",short04:"Slicked back"},outfit:{casual:"Tee & straight jeans",sport:"Jersey & sport shorts"}}},Ci=[{id:"c06",skin:15514525,route:"a06",height:166,label:"A06",family:"female",pair:"pair",alt:"s06",kit:"c",hair:"long01",color:1276272},{id:"c08",skin:14990241,route:"a08",height:171,label:"A08",family:"female",pair:"pair",alt:"s08",kit:"c",hair:"ponytail01",color:10042199},{id:"s06",skin:14990498,route:"s06",height:169,label:"A06 Studio",family:"female",pair:"studio-pair",alt:"c06",kit:"s",hair:"ponytail01",jersey:17},{id:"s08",skin:15448732,route:"s08",height:166,label:"A08 Studio",family:"female",pair:"studio-pair",alt:"c08",kit:"s",hair:"long01",jersey:8},{id:"m01",skin:14002318,route:"m01",height:178,label:"M01",family:"male",pair:"men",alt:"m01alt",kit:"casual",hair:"short01",color:3566217},{id:"m02",skin:6241320,lips:1.34,stubble:!0,route:"m02",height:184,label:"M02",family:"male",pair:"men",alt:"m02alt",kit:"sport",hair:"short04",jersey:2},{id:"m03",skin:15644824,route:"m03",height:181,label:"M03 \xB7 Blond",family:"male",pair:"men-blond",partner:"m01",alt:"m03alt",kit:"casual",hair:"short01",color:2709851,number:3,hairTint:16764556},{id:"f01",skin:14990240,route:"f01",height:168,label:"F01 \xB7 Blonde",family:"female",pair:"women-blonde",partner:"c06",alt:"f01alt",kit:"c",hair:"long01",color:6642332,hairTint:16766348}],Wo=Ci.map(i=>i.id),tb=[...Ci,{...ai("f01"),id:"f01alt",motion:"f01",kit:"s",hair:"ponytail01",jersey:21},...Ci.filter(i=>i.family==="male").map(i=>({...i,id:i.alt,motion:i.id,kit:i.kit==="sport"?"casual":"sport",jersey:i.kit==="sport"?0:i.number||1,color:9127738}))],Rs=Object.assign(Object.create(null),{c06:["white-clay","android"],m01:["white-clay","android"]}),Mu=new Map;for(let i of tb)for(let e of["","-lite"]){let t=i.id+e;Mu.set(t+".glb",{...i,suffix:e,body:t+".body",moves:(i.motion||i.id)+".moves",public:Wo.includes(i.id),...Rs[i.id]?{clay:t+".clay",android:t+".android"}:{}})}var vu=[...new Set(Array.from(Mu,([i,e])=>[i,e.body,e.moves,e.clay,e.android]).flat().filter(Boolean))];vu.push("actions.moves");for(let i of Ci)vu.push(i.id+".costume",i.id+"-lite.costume");for(let i of Ci)i.family==="female"&&vu.push(i.id+".sport",i.id+"-lite.sport");var oA=["k04f","k04f-costume","k04m","k07f","k07m","k11f","k11m"].map(i=>"kids/"+i+".glb"),yn=i=>Mu.get(i);function ai(i){return Ci.find(e=>e.id===i)}function nb(i,e,t,{position:n,uv:s,index:r}){let o=n,a=o.length/3,c=Array.from({length:a},()=>new Set),l=new Float32Array(a*4),h=y=>o[3*y+1]<.9;for(let y=0;y<r.length;y+=3){let b=[r[y],r[y+1],r[y+2]];if(!b.every(h))continue;let T=(s[2*b[0]]+s[2*b[1]]+s[2*b[2]])/3,S=(s[2*b[0]+1]+s[2*b[1]+1]+s[2*b[2]+1])/3;for(let[w,g]of b.entries()){c[g].add(b[(w+1)%3]).add(b[(w+2)%3]);for(let M of[.3,.6]){let I=Math.min(e-1,Math.max(0,Math.floor((s[2*g]*(1-M)+T*M)*e))),R=4*(Math.min(t-1,Math.max(0,Math.floor((s[2*g+1]*(1-M)+S*M)*t)))*e+I);for(let A=0;A<3;A++)l[4*g+A]+=i[R+A];l[4*g+3]++}}}let u=new Map,f=new Float32Array(a*3),d=new Float32Array(a).fill(1/0),p=[];for(let y=0;y<a;y++)if(l[4*y+3]){let b=[0,1,2].map(T=>Math.round(o[3*y+T]*2e4)).join();(u.get(b)??u.set(b,[]).get(b)).push(y)}for(let y of u.values()){let b=y.filter((T,S)=>!y.slice(0,S).some(w=>Math.hypot(s[2*T]-s[2*w],s[2*T+1]-s[2*w+1])<.004));if(!(b.length<2)){for(let T=0;T<3;T++){let S=b.reduce((w,g)=>w+l[4*g+T]/l[4*g+3],0)/b.length;for(let w of y)f[3*w+T]=Math.max(-46,Math.min(46,S-l[4*w+T]/l[4*w+3]))}for(let T of y)d[T]=0,p.push(T)}}if(!p.length)return null;let _=p.slice(),x=(y,b)=>Math.hypot(o[3*y]-o[3*b],o[3*y+1]-o[3*b+1],o[3*y+2]-o[3*b+2]);for(let y=0;y<3;y++){let b=f.slice();for(let T of _){let S=[T,T,...[...c[T]].filter(w=>d[w]===0)];for(let w=0;w<3;w++)f[3*T+w]=S.reduce((g,M)=>g+b[3*M+w],0)/S.length}}for(let y=0;y<p.length;y++){let b=p[y];for(let T of c[b]){let S=d[b]+x(b,T);S<d[T]-1e-6&&S<.075&&(d[T]=S,p.push(T))}}let m=[...new Set(p)].filter(y=>d[y]>0);for(let y=0;y<40;y++)for(let b of m){let T=1-.5*(d[b]/.075)**2;for(let S=0;S<3;S++){let w=0;for(let g of c[b])w+=f[3*g+S];f[3*b+S]=T*w/c[b].size}}for(let y of m){let b=1-d[y]/.075,T=Math.min(1,b*2.5);for(let S=0;S<3;S++)f[3*y+S]*=T}return f}function sm(i,e,t,n){let s=nb(i,e,t,n);if(!s)return!1;let{uv:r,index:o}=n,a=new Uint8Array(e*t),c=l=>s[3*l]||s[3*l+1]||s[3*l+2];for(let l of[0,3])for(let h=0;h<o.length;h+=3){let u=o[h],f=o[h+1],d=o[h+2];if(!c(u)&&!c(f)&&!c(d))continue;let p=r[2*u]*e-.5,_=r[2*u+1]*t-.5,x=r[2*f]*e-.5,m=r[2*f+1]*t-.5,y=r[2*d]*e-.5,b=r[2*d+1]*t-.5,T=(x-p)*(b-_)-(y-p)*(m-_);if(Math.abs(T)<1e-6)continue;let S=l*Math.hypot(y-x,b-m)/Math.abs(T),w=l*Math.hypot(p-y,_-b)/Math.abs(T),g=l*Math.hypot(x-p,m-_)/Math.abs(T),M=Math.max(0,Math.ceil(Math.min(p,x,y)-l)),I=Math.min(e-1,Math.floor(Math.max(p,x,y)+l)),v=Math.max(0,Math.ceil(Math.min(_,m,b)-l)),R=Math.min(t-1,Math.floor(Math.max(_,m,b)+l));for(let A=v;A<=R;A++)for(let E=M;E<=I;E++){let C=A*e+E;if(a[C])continue;let P=((x-E)*(b-A)-(y-E)*(m-A))/T,N=((y-E)*(_-A)-(p-E)*(b-A))/T,L=1-P-N;if(!(P<-S-1e-6||N<-w-1e-6||L<-g-1e-6)){if(a[C]=1,l){P=Math.max(0,P),N=Math.max(0,N),L=Math.max(0,L);let B=P+N+L;P/=B,N/=B,L/=B}for(let B=0;B<3;B++)i[4*C+B]+=P*s[3*u+B]+N*s[3*f+B]+L*s[3*d+B]}}}return!0}function hl(...i){let e=new Map,t=[];i.forEach(([n,s],r)=>{for(let o=0;o<n.length;o+=3){let a=Math.round(n[o]*2e4)+","+Math.round(n[o+1]*2e4)+","+Math.round(n[o+2]*2e4),c=[r,o,s[o],s[o+1],s[o+2]];(e.get(a)??e.set(a,[]).get(a)).push(c)}});for(let n of e.values())for(;n.length>1;){let s=n.shift(),r=n.filter(o=>s[2]*o[2]+s[3]*o[3]+s[4]*o[4]>.97);if(r.length){for(let o of r)n.splice(n.indexOf(o),1);t.push([s,...r].map(o=>[o[0],o[1]]))}}return t}function es(i,...e){for(let t of i){let n=0,s=0,r=0;for(let[a,c]of t){let l=e[a];n+=l[c],s+=l[c+1],r+=l[c+2]}let o=Math.hypot(n,s,r);if(!(o<1e-6))for(let[a,c]of t){let l=e[a];l[c]=n/o,l[c+1]=s/o,l[c+2]=r/o}}}var rm=new WeakMap,Cr=(i,e,t)=>rm.set(i,{position:e,normal:t});function en(i){i.computeVertexNormals();let e=rm.get(i);e&&es(e.joins??=hl([e.position,e.normal]),i.attributes.normal.array)}function Ir(i,e,t,n=1){let s=i.attributes.position,r=e.attributes.position,o=i.boundingBox.min.y,a=e.boundingBox.max.y,c=Array.from({length:64},()=>[]),l=.022*t,h=(u,f)=>Math.floor((Math.atan2(f,u)/Math.PI+1)*32)&63;for(let u=0;u<r.count;u++){let f=r.getY(u),d=r.getX(u),p=r.getZ(u)-l,_=Math.hypot(d,p);f>=o-.095*t&&_>.05&&c[h(d,p)].push([d/_,p/_,f,_])}for(let u=0;u<s.count;u++){let f=s.getX(u),d=s.getZ(u)-l,p=(s.getY(u)-o)/t;if(p>=.175)continue;let _=s.getY(u)-.05*n*t*(1-re.smoothstep(p,.022,.175)),x=Math.hypot(f,d);if(!x)continue;let m=x,y=h(f,d);for(let w=y-6;w<=y+6;w++)for(let[g,M,I,v]of c[w&63]){let R=(f*g+d*M)/x;R<.86||(m=Math.max(m,v+.015*n*t-.36*t*(1-R)-.32*Math.abs(I-_)))}let b=1+(m/x-1)*(1-re.smoothstep(_,a,a+.081*t)),T=(1-re.smoothstep(Math.abs(f),.013,.064))*re.smoothstep(-d,.055,.1),S=1-re.smoothstep(p,.053,.175);s.setXYZ(u,f*b*(1+.012*n*S),_,l+d*b-.024*n*t*T*S)}s.needsUpdate=!0,en(i),Ii(i)}function om(i,e){let{position:t,skinIndex:n,skinWeight:s}=i.attributes,r=e.attributes.position,{skinIndex:o,skinWeight:a}=e.attributes;e.boundingBox||e.computeBoundingBox();let c=e.boundingBox.max.y,l=c-.2,h=c+.045,u=[];for(let f=0;f<r.count;f++)r.getY(f)>l-.03&&u.push(f);for(let f=0;f<t.count;f++){let d=t.getX(f),p=t.getY(f),_=t.getZ(f);if(p<l||p>h||Math.abs(d)>.21)continue;let x=u.map(g=>[(r.getX(g)-d)**2+(r.getY(g)-p)**2+(r.getZ(g)-_)**2,g]).sort((g,M)=>g[0]-M[0]).slice(0,4),m=(1-re.smoothstep(Math.sqrt(x[0][0]),.012,.06))*re.smoothstep(p,l,l+.05);if(!m)continue;let y=new Map,b=(g,M)=>M&&y.set(g,(y.get(g)||0)+M),T=0;for(let g of x)T+=g[2]=1/(g[0]+1e-6);for(let g=0;g<4;g++){b(n.getComponent(f,g),s.getComponent(f,g)*(1-m));for(let[,M,I]of x)b(o.getComponent(M,g),a.getComponent(M,g)*m*I/T)}let S=[...y].sort((g,M)=>M[1]-g[1]).slice(0,4),w=S.reduce((g,M)=>g+M[1],0);for(let g=0;g<4;g++)n.setComponent(f,g,S[g]?.[0]??0),s.setComponent(f,g,(S[g]?.[1]??0)/w)}n.needsUpdate=s.needsUpdate=!0}var ib={Face:{width:"Face width",length:"Face length",jaw:"Jaw width",round:"Jaw roundness",chin:"Chin length"},Eyes:{eyes:"Eye width",open:"Eye opening",brows:"Brow height"},Nose:{nose:"Nose width",bridge:"Nose bridge"},Mouth:{mouth:"Mouth width",lips:"Lip fullness"}},sb=Object.values(ib).flatMap(i=>Object.keys(i)),Vn=re.smoothstep,am=re.clamp;function lm(i){if(!i||typeof i!="object"||Array.isArray(i))throw Error("Invalid face");let e={};for(let[t,n]of Object.entries(i)){if(!sb.includes(t)||!Number.isFinite(n)||Math.abs(n)>100)throw Error("Invalid face");n&&(e[t]=n)}return e}function ul(i,e){if(!e||!Object.values(e).some(Boolean))return i;let t=s=>(e[s]||0)/100,n={...i};for(let s of["width","length"])n[s]=am((i?.[s]||0)+.05*t(s),-.08,.08);for(let s of["nose","mouth","eyes","lips","brows"])n[s]=am((i?.[s]||0)+t(s),-1.3,1.3);return n.form=Object.fromEntries(["jaw","round","chin","bridge","open"].map(s=>[s,t(s)])),n}function bu(i,e){let t=0;for(let n=0;n<i.length;n+=3){let s=e-i[n+1];Math.abs(i[n])<.012&&i[n+2]>.108&&s>t&&s<.15&&(t=s)}return t}function rb(i,e,t){let n=new Map,s=[],r=new Map;for(let a=0;a<i.length;a+=3){let c=[0,1,2].map(l=>Math.round(i[a+l]*1e5)).join();n.has(c)||n.set(c,a),s.push(n.get(c))}for(let a=0;a<e.length;a+=3)for(let c=0;c<3;c++){let l=s[e[a+c]],h=s[e[a+(c+1)%3]];if(l===h)continue;let u=l<h?l+"/"+h:h+"/"+l;r.set(u,(r.get(u)||0)+1)}let o=new Set;for(let[a,c]of r)if(c===1)for(let l of a.split("/").map(Number)){let h=t-i[l+1];(h>.1||h>.06&&i[l+2]<.06)&&o.add(l)}return[...o]}function fl(i,e,t,n=.025){let s=rb(i,e,t),r=new Float32Array(i.length/3).fill(1);for(let o=0;o<i.length;o+=3){if(t-i[o+1]<.03)continue;let a=1;for(let c of s)a=Math.min(a,(i[o]-i[c])**2+(i[o+1]-i[c+1])**2+(i[o+2]-i[c+2])**2);r[o/3]=Vn(Math.sqrt(a),0,n)}return r}function hm(i,e,t,n,s,r){let o=Math.abs(e),a=Math.sign(e);if(r[0]=r[1]=r[2]=0,i.jaw||i.round){let c=Vn(n,-.01,.03),l=h=>1-(1-Math.min(o/h,1))**2;r[0]+=a*i.jaw*.0045*l(.06)*Vn(t,.036,.07)*(1-Vn(t,s-.012,s+.045))*c,r[0]+=a*i.round*.004*l(.038)*Vn(t,s-.045,s-.014)*(1-Vn(t,s,s+.045))*c}if(i.chin&&(r[1]-=i.chin*.0035*Vn(t,.084,s-.002)*(1-Vn(t,s+.002,s+.034))*(1-Vn(o,.02,.07))*Vn(n,.03,.09)),i.bridge){let c=e/.0125,l=(t-.012)/.026,h=Math.max(0,1-c*c-l*l)**2;r[2]+=i.bridge*.0024*h*Vn(n,.1,.135)}return r}var cm=.12;function um(i,e,t){for(let{rest:n,attr:s}of e){for(let r=0;r<n.length;r++)i[r]-=t*cm*n[r],s.array[r]=n[r]*(1+t*cm);s.needsUpdate=!0}}var ob={Build:"weight muscle proportions","Neck & shoulders":"neckGirth neckLength shoulderWidth shoulderMuscle",Torso:"chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing","Waist & pelvis":"waist belly hipWidth hipDepth seat","Arms & hands":"upperArmLength forearmLength upperArm forearm handSize fingerLength","Legs & feet":"thighLength shinLength thigh calf ankle footWidth footLength"},dl=Object.values(ob).join(" ").split(" ");var Su=["pectoral","dorsi","vShape"],ab=i=>ai(i)?.family==="male"?dl.filter(e=>!["cupsize","bustHeight","bustSpacing"].includes(e)).concat(Su):dl;function qo(i){if(!i.support)return i;let e=(t,n)=>Math.round((i[t]||0)*(1-Math.abs(n)/100)+n);return{...i,firmness:45,bustHeight:e("bustHeight",35),bustSpacing:e("bustSpacing",-38)}}function wu(i,e,t,n){if(!t&&!n)return;let s=[],r=-1/0,o=0;for(let y=0;y<i.length;y+=3){let b=Math.abs(i[y])/e,T=i[y+1]/e,S=i[y+2]/e;b>.185||T<1.02||T>1.43||S<.045||(s.push({i:y,x:b,y:T,z:S}),b>.045&&b<.135&&T>1.145&&T<1.32&&S>r&&(r=S,o=T))}if(!Number.isFinite(r))return;let a=re.smoothstep,c=.035,l=.028,h=s.filter(y=>y.x>.043&&y.x<.123&&y.z>r-.018&&Math.abs(y.y-o)<.056),u=re.clamp(h.reduce((y,b)=>y+b.x,0)/h.length,.071,.096)-(t?.005:0),f=h.reduce((y,b)=>y+b.y,0)/h.length,d=h.reduce((y,b)=>y+b.z,0)/h.length,p=re.clamp(.088+.32*(d-.14),.082,.11)*(t?1.065:1),_=l*Math.sqrt(5),x=new Map,m=y=>Math.floor(y/_);for(let y of s){let b=m(y.y);(x.get(b)??x.set(b,[]).get(b)).push(y)}for(let{i:y,x:b,y:T,z:S}of s){let w=a(S,.055,.115)*(1-a(b,.117,.166))*(1-a(Math.abs(T-o),.075,.153));if(!w)continue;let g=0,M=0;for(let B=m(T)-1;B<=m(T)+1;B++)for(let O of x.get(B)??[]){let F=((b-O.x)/c)**2+((T-O.y)/l)**2;if(F>=5)continue;let V=Math.exp(-F)*a(O.z,.045,.09);g+=V*O.z,M+=V}let I=g/M,v=(1-a(b,.01,.091))*(1-a(Math.abs(T-o),.03,.115)),R=(t?.91:.72)*(I-S),A=I+.004+v*.003,E=((b-u)/p)**2+((T-f)/(p*1.02))**2,C=d+(t?.01:.004)-p*(.43*E+.06*E*E),P=C+.5*(A-C+Math.hypot(A-C,.008)),N=1-a(E,.34,1.33),L=re.lerp(S+R+.004+v*.003,P,N);i[y+2]+=e*w*(L-S)}}var fm=i=>i==="cupsize"?118:100,cb={Balanced:{chestDepth:18,pectoral:14,waist:9,hipDepth:10,calf:9},Lean:{weight:-45,waist:-17,pectoral:8,thigh:-12,upperArm:-14},Athletic:{muscle:76,shoulderWidth:24,pectoral:40,dorsi:28,vShape:22,upperArm:28,forearm:14,thigh:24,calf:21},Runner:{weight:-24,muscle:28,thigh:24,calf:33,thighLength:12,shinLength:10,waist:-12},"Broad frame":{chestWidth:38,shoulderWidth:54,neckGirth:20,dorsi:32,waist:15,hipWidth:18},Strong:{muscle:82,weight:26,pectoral:52,neckGirth:22,upperArm:44,shoulderMuscle:38,chestDepth:32,thigh:36,calf:22},Fuller:{weight:68,waist:52,belly:41,chestDepth:32,hipWidth:24,hipDepth:23,thigh:28,upperArm:19},"Long legs":{height:24,thighLength:24,shinLength:21,torsoLength:-10,forearmLength:9,upperArmLength:10},Original:{}},lb=i=>ai(i)?.family==="male"?cb:ub;function hb(i){let e={};for(let t of dl.concat(Su,"height"))Number.isFinite(i?.[t])&&i[t]&&(e[t]=re.clamp(i[t],-100,fm(t)));return i?.support===1&&(e.support=1),e}function dm(i,e){let t=i?.shape;if(i?.format!=="hs-body/1"||!t||typeof t!="object"||Array.isArray(t))throw Error("Invalid body file.");for(let[n,s]of Object.entries(t))if(!(n==="support"&&s===1&&(!e||ai(e)?.family==="female"))&&(!((e?ab(e):dl.concat(Su)).includes(n)||n==="height")||!Number.isFinite(s)||s>fm(n)||s<-100))throw Error("Unknown or invalid body control.");return hb(t)}var vA=Object.freeze({A:-100,B:-39,C:0,D:17,E:43,F:71,G:100,H:118}),ub={Balanced:{chestDepth:39,cupsize:17,waist:16,belly:12,hipDepth:24,seat:13,weight:12,thigh:12,calf:9},Athletic:{muscle:76,weight:-8,shoulderWidth:23,shoulderMuscle:21,chestDepth:42,waist:14,hipDepth:28,seat:16,upperArm:18,thigh:26,calf:23},"Long legs":{height:35,thighLength:24,shinLength:22,torsoLength:-9,forearmLength:8,upperArmLength:8,chestDepth:34,waist:14,hipDepth:20,calf:12},Petite:{height:-51,thighLength:-12,shinLength:-8,shoulderWidth:-10,chestDepth:30,waist:18,hipDepth:20,hipWidth:-8},Lean:{weight:-36,muscle:22,hipWidth:-12,chestDepth:27,hipDepth:16,waist:10,upperArm:-12,thigh:-13,calf:-7},Curved:{weight:18,chestDepth:43,cupsize:43,hipWidth:42,hipDepth:39,seat:32,thigh:26,calf:12,waist:5},Fuller:{weight:60,chestWidth:21,chestDepth:49,cupsize:26,waist:47,belly:30,hipWidth:43,hipDepth:42,seat:22,upperArm:27,thigh:37,calf:27},"Broad shoulders":{shoulderWidth:58,shoulderMuscle:30,chestWidth:29,chestDepth:42,waist:19,hipDepth:19,upperArm:20,forearm:12,neckGirth:13},"Long torso":{torsoLength:29,thighLength:-11,shinLength:-10,chestDepth:41,waist:22,belly:12,hipDepth:22,seat:12},Original:{}};function pm(i){try{let e=localStorage.getItem("body62-"+i);if(e!==null)return dm({format:"hs-body/1",shape:JSON.parse(e)},i)}catch{}return{...lb(i).Balanced}}async function ci(i){let e=await fetch(i);if(!e.ok)throw Error(i);return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Tu(i){let e=i.getObjectByName("mesh_leggings-sport")?.geometry;if(!e)return null;let t=e.boundingBox.max.y,n=[];for(let l of[e,i.getObjectByName("mesh_body").geometry]){let h=l.attributes.position,u=[];for(let f=0;f<h.count;f++){let d=h.getX(f),p=h.getY(f),_=h.getZ(f),x=t-p;if(Math.abs(d)>.23||x>.18||x<-.11)continue;let m=re.smoothstep(_,-.07,.06),b=re.smoothstep(.18-x,0,.135)*re.smoothstep(x+.105,0,.085)*m*(l===e?1:-1);if(!b)continue;let T=l===e;u.push([3*f,d,p,_,(T?.018:.13)*d*b,(T?.012:.008)*b,(T?.009:.045)*b])}n.push({attr:h,edits:u})}let s=i.getObjectByName("LeftUpLeg"),r=i.getObjectByName("RightUpLeg"),o=s.quaternion.clone(),a=r.quaternion.clone(),c=0;return l=>{if(!l&&!c)return;let h=Math.min(o.angleTo(s.quaternion),a.angleTo(r.quaternion)),u=l?re.smoothstep(h,.82,1.36):0;if(u!==c){c=u;for(let{attr:f,edits:d}of n){let p=f.array;for(let[_,x,m,y,b,T,S]of d)p[_]=x+u*b,p[_+1]=m+u*T,p[_+2]=y+u*S;f.needsUpdate=!0}}}}var Xo=new Float64Array(0);function Yo(i,e,t,n,s,r){let o=i.length;Xo.length<o&&(Xo=new Float64Array(o));for(let a=0;a<o;a++)Xo[a]=e[a];for(let[a,c]of s){let l=a+n;for(let h=0;h<o;h++)Xo[h]+=t[l+h]*c}for(let a=0;a<o;a++)i[a]=Xo[a]*r}function Ii(i){let e=i.attributes.position.array,t=i.boundingBox??=new an,n=1/0,s=1/0,r=1/0,o=-1/0,a=-1/0,c=-1/0;for(let l=0;l<e.length;l+=3){let h=e[l],u=e[l+1],f=e[l+2];h<n&&(n=h),h>o&&(o=h),u<s&&(s=u),u>a&&(a=u),f<r&&(r=f),f>c&&(c=f)}t.min.set(n,s,r),t.max.set(o,a,c),t.getBoundingSphere(i.boundingSphere??=new $t)}function mm(i,e,t){let n=e.indexOf(10),s=JSON.parse(new TextDecoder().decode(e.subarray(0,n))),r=new Int16Array(e.slice(n+1).buffer),o=0,a=s.parts.map(([v,R])=>{let A=i.model.getObjectByName("mesh_"+v).geometry,E=A.attributes.position;if(E.array.length!==R)throw Error("Incorrect rig data");let C=o;o+=R;let P=E.array.slice(),N=A.attributes.normal.array.slice();return Cr(A,P,N),{id:v,start:C,attr:E,geometry:A,original:P,normal:N}}),c=Array.from(i.joints.values(),([v])=>[v,v.position.clone()]),l=i.model.getObjectByName("mesh_body").geometry,h=a.find(v=>v.id==="hair-long01");if(t==="f01-lite.glb"&&h){let v=h.original;for(let R=0;R<v.length;R+=3){let A=re.smoothstep(v[R+1],1.594,1.62)*(1-re.smoothstep(v[R+1],1.65,1.69))*re.smoothstep(v[R+2],.07,.11)*(1-re.smoothstep(Math.abs(v[R]),.028,.06));v[R+2]+=.004*A}}let u=a.find(v=>v.id==="leggings-sport");u?.geometry.attributes.skinWeight&&om(a.find(v=>v.id==="body").geometry,u.geometry);let f=a.find(v=>v.id==="base-shorts"),d=a.find(v=>v.id==="shorts-denim"),p=d?.geometry.boundingBox.max.y;if(f){let v=f.geometry.boundingBox.min.y;for(let R of a.filter(A=>A===f||A.id==="body")){let A=R===f,E=R.original;for(let C=0;C<E.length;C+=3){if(Math.abs(E[C])>.24)continue;let P=E[C+1]-v,N=re.smoothstep(P,A?-.03:-.045,A?0:.035)*(1-re.smoothstep(P,.14,.24));if(!N)continue;let L=N*(A?.078:-.105);E[C]+=(E[C]-Math.sign(E[C])*.093)*L,E[C+2]+=(E[C+2]-.024)*L}}}let _=o+c.length*3;if(r.length!==_*2*s.controls.length)throw Error("Incorrect shape data");let m=a.find(v=>v.id==="eyes")?.geometry.boundingBox.getCenter(new z).y,y=a.find(v=>v.id==="head"),b=[0,0,0],T,S=y&&m?bu(y.original,m):0;i.moveParts=(v,R={})=>{for(let A of a){let E=v[A.id];if(E){for(let C=0;C<E.length;C++)A.original[C]+=E[C];R[A.id]&&A.normal.set(R[A.id])}}y&&m&&(S=bu(y.original,m)),T=void 0,M="",g.clear()};for(let v of a)if(/^(head|lashes-)/.test(v.id)){let R=i.model.getObjectByName("mesh_"+v.id).morphTargetDictionary;v.lids=["eyeBlinkLeft","eyeBlinkRight"].map(A=>v.geometry.morphAttributes.position?.[R?.[A]]).filter(Boolean).map(A=>({attr:A,rest:A.array.slice()}))}function w({id:v,geometry:R,original:A},E,C,P){let N=C.form;N&&v==="head"&&(T??=fl(A,R.index.array,m));for(let L=0;L<E.length;L+=3){let B=m-A[L+1],O=re.smoothstep(A[L+2],.064,.123),F=O*re.smoothstep(B,.008,.038)*(1-re.smoothstep(B,.108,.15)),V=A[L],k=Math.abs(V),W=(Q,ce)=>Math.exp(-Q*Q-ce*ce),G=(C.jaw||0)*.05*W((B-.081)/.027,(k-.049)/.032),j=(C.nose||0)*.1*W((B-.041)/.014,V/.024),Z=W((B-.072)/.017,V/.038),te=W(B/.017,(k-.035)/.026);if(E[L]*=1+F*(C.width+G+j+Z*(C.mouth||0)*.095),(v==="head"||v.startsWith("lashes-"))&&(E[L]+=P*O*te*(V-Math.sign(V)*.033)*(C.eyes||0)*.09,E[L+1]-=P*O*Z*(B-.071)*(C.lips||0)*.1),(v==="head"||v.startsWith("brows-"))&&(E[L+1]+=P*O*(C.brows||0)*.0025*W((B+.021)/.012,(k-.034)/.028)),E[L+1]-=F*B*P*C.length,N&&v==="head"){hm(N,V,B,A[L+2],S,b);for(let Q=0;Q<3;Q++)E[L+Q]+=P*T[L/3]*b[Q]}}}let g=new Map;i.faceReach=v=>{if(!g.has(v)){let{original:R}=y,A=new Float32Array(R.length/3),E=new Uint8Array(A.length),C=R.slice();if(v==="open")for(let N of y.lids||[])for(let L=0;L<C.length;L++)C[L]+=N.rest[L];else w(y,C,ul(null,{[v]:100}),1);let P=0;for(let N=0;N<A.length;N++)P=Math.max(P,A[N]=Math.hypot(C[3*N]-R[3*N],C[3*N+1]-R[3*N+1],C[3*N+2]-R[3*N+2]));if(P)for(let N=0;N<A.length;N++)E[N]=Math.round(255*A[N]/P);g.set(v,E)}return g.get(v)},i.sliders=s.controls;let M="",I;return v=>{let R=JSON.stringify([v,i.portrait]);if(R===M)return;M=R,v=qo(v);let A=[];for(let[k,W]of s.controls.entries()){let G=v[W];G&&A.push([(k*2+ +(G>0))*_,Math.abs(G)/2e6])}let E=1+(v.height||0)*75e-5,C=(k,W)=>{for(let G=0;G<A.length;G++)k+=r[A[G][0]+W]*A[G][1];return k*E};for(let k of a){let{id:W,start:G,attr:j,geometry:Z,original:te,normal:Q}=k;if(i.unworn?.has(Z))continue;let ce=j.array;if(Yo(ce,te,r,G,A,E),W.startsWith("tee-")&&wu(ce,E,v.support,!1),(W==="tee-fitted"||W==="body")&&d&&a.some(Re=>Re.id==="tee-fitted"))for(let Re=0;Re<ce.length;Re+=3){let Ee=te[Re+1]-p;if(Math.abs(te[Re])>.225||Ee<-.18||Ee>.08)continue;let Ve=W==="body",Be=re.smoothstep(Ee,-.18,-.11)*(1-re.smoothstep(Ee,Ve?-.01:-.038,Ve?.077:.024));ce[Re]*=1-(Ve?.18:.102)*Be,ce[Re+2]-=(ce[Re+2]-.021*E)*(Ve?.26:.18)*Be}if(W==="body"&&/^f01alt(-lite)?\.glb$/.test(t))for(let Re=0;Re<ce.length;Re+=3){let Ee=te[Re],Ve=te[Re+1];if(Math.abs(Ee)>.24||Ve<.6||Ve>.84)continue;let Be=re.smoothstep(Ve,.615,.744);ce[Re+1]+=.065*Be*E,ce[Re]-=.105*Be*(Ee-Math.sign(Ee)*.105)*E,ce[Re+2]-=.1*Be*(te[Re+2]-.02)*E}let de=i.portrait,oe=de&&m&&/^(head|teeth|tongue|brows-|lashes-)/.test(W),we=oe&&de.form?.open||0;oe&&w(k,ce,de,E),k.lids?.length&&(we||k.open)&&(um(ce,k.lids,we),we!==k.open&&Z.dispose(),k.open=we),j.needsUpdate=!0,oe||A.length||d&&(W==="tee-fitted"||W==="body")||f&&(Z===f.geometry||Z===l)?en(Z):(Z.attributes.normal.array.set(Q),Z.attributes.normal.needsUpdate=!0),Ii(Z)}let P=a.find(k=>k.id==="tee-fitted"),N=a.find(k=>k.id==="leggings-sport");if(P&&N&&!i.unworn?.has(P.geometry)){Ir(P.geometry,N.geometry,E,.7);let k=a.find(G=>G.id==="body"),W=k.attr.array;for(let G=0;G<W.length;G+=3){let[j,Z,te]=k.original.subarray(G,G+3);if(Math.abs(j)>.2||Z<.9||Z>1.07)continue;let Q=1-re.smoothstep(Z,.985,1.07);W[G]*=1-.1*Q,W[G+2]-=(W[G+2]-.02*E)*.2*Q}}let L=[a.find(k=>k.id==="head"),a.find(k=>k.id==="body")];L.every(k=>k&&!i.unworn?.has(k.geometry))&&(I??=hl(...L.map(k=>[k.original,k.normal])).filter(k=>k.some(W=>W[0])&&k.some(W=>!W[0])),es(I,...L.map(k=>k.geometry.attributes.normal.array)));let B=i.model;for(let k=0;k<c.length;k++){let[W,G]=c[k],j=o+3*k;W.position.set(C(G.x,j),C(G.y,j+1),C(G.z,j+2)),W.quaternion.copy(i.joints.get(W.name)[1])}let O=new De,F=new De;B.updateWorldMatrix(!0,!0),O.copy(B.matrixWorld).invert();let V=B.getObjectByName("mesh_body").skeleton;V.bones.forEach((k,W)=>V.boneInverses[W].copy(F.multiplyMatrices(O,k.matrixWorld)).invert()),i.home.copy(c[0][0].position),i.seatFit=Tu(B),i.refreshReach?.(),i.height=s.height*E,i.eye=B.getObjectByName("mesh_eyes").geometry.boundingBox.getCenter(new z).y}}function pl(i,e,t,n,s){let r=[[],[],[]],o=Math.round(n*e),a=Math.round(s*t),c=Math.max(2,Math.round(e*.012));for(let l=a-c;l<=a+c;l+=2)for(let h=o-c;h<=o+c;h+=2){let u=4*(l*e+h);if(!(i[u+3]<244||i[u+1]<16||i[u+1]>247))for(let f=0;f<3;f++)r[f].push(i[u+f])}return r[0].length<6?null:r.map(l=>l.sort((h,u)=>h-u)[l.length>>1])}function fb(i,e,t){let n=[],s=[];for(let l of[0,1]){let h=u=>l?.762-u:u;n.push(pl(i,e,t,h(.158),.174),pl(i,e,t,h(.12),.184)),s.push(pl(i,e,t,h(.216),.644),pl(i,e,t,h(.188),.77))}if([...n,...s].some(l=>!l))return null;let o=l=>[0,1,2].map(h=>{let u=l.map(f=>f[h]).sort((f,d)=>f-d);return(u[1]+u[2])/2}),a=o(n),c=o(s);return c[1]>=a[1]-3||a[1]>c[1]*1.45?null:c.map((l,h)=>re.clamp((a[h]-l)*.94,0,Math.min(l*.32,36)))}var Cs=re.smoothstep;function db(i,e){let t=Math.min(i,.762-i);if(e<.49||e>.853||t<.1||i>=.637)return 0;let n=.381-Math.max(0,e-.613)*.6;return Cs(t,.1,.127)*(1-Cs(t,n,n+.024))*Cs(e,.49,.621)*(1-Cs(e,.81,.853))*(1-Cs(i,.626,.637))}function pb(i,e,t){let n=i.canvas.ownerDocument.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d",{willReadFrequently:!0});if(!s)return!1;s.drawImage(i.canvas,0,0,256,256);let r=fb(s.getImageData(0,0,256,256).data,256,256);if(n.width=n.height=1,!r)return!1;let o=Math.floor(.098*e),a=Math.floor(.489*t),c=i.getImageData(o,a,Math.ceil(.567*e),Math.ceil(.365*t)),l=c.data,h=Float32Array.from({length:256},(u,f)=>Cs(f,0,56)*(1-Cs(f,212,255)));for(let u=0;u<c.height;u++)for(let f=0;f<c.width;f++){let d=db((f+o)/e,(u+a)/t);if(!d)continue;let p=4*(u*c.width+f);for(let _=0;_<3;_++){let x=l[p+_];l[p+_]+=d*r[_]*h[x]}}return i.putImageData(c,o,a),!0}var mb=Uint8ClampedArray.from({length:256},(i,e)=>{let t=Math.max(0,e-119);return e-.74*t*t/(t+85)});function gb(i){for(let e=0;e<i.length;e+=4)if(i[e+3])for(let t=e;t<e+3;t++)i[t]=mb[i[t]]}function xb(i,e,t){let n=[8,64,Math.max(e,t)].map(s=>{let r=Math.ceil(e/s),o=new Float64Array(r*Math.ceil(t/s)*4);for(let a=0,c=0;a<t;a++)for(let l=0;l<e;l++,c+=4){let h=i[c+3];if(!h)continue;let u=4*(Math.floor(a/s)*r+Math.floor(l/s));o[u]+=i[c]*h,o[u+1]+=i[c+1]*h,o[u+2]+=i[c+2]*h,o[u+3]+=h}return{size:s,across:r,sums:o}});for(let s=0,r=0;s<t;s++)for(let o=0;o<e;o++,r+=4)if(!i[r+3])for(let{size:a,across:c,sums:l}of n){let h=4*(Math.floor(s/a)*c+Math.floor(o/a));if(l[h+3]){for(let u=0;u<3;u++)i[r+u]=l[h+u]/l[h+3];break}}}function ts(i){i&&(i.close?i.close():i.getContext&&(i.width=i.height=1))}var Au=new WeakSet;function gm(i,e){let t=i.map,n=!e,s=t?.image;if(!s||Au.has(t.source)||t.flipY||s.width<256||s.width>2048||s.width!==s.height||typeof document>"u")return;let{width:r,height:o}=s,a=document.createElement("canvas");a.width=r,a.height=o;try{let c=a.getContext("2d",{willReadFrequently:!0});if(!c)return;if(c.drawImage(s,0,0),n){let _=c.getImageData(0,0,r,o);gb(_.data),xb(_.data,r,o);let x=t.clone();x.isDataTexture=!0,x.source=new Yn({data:_.data,width:r,height:o}),x.needsUpdate=!0,i.map=x,Au.add(x.source),t.dispose(),s.close?.();return}let l=pb(c,r,o),{position:h,uv:u}=e.attributes,f=Math.floor(o/2),d=c.getImageData(0,f,r,o-f),p={position:h.array,uv:u.array.map((_,x)=>x%2?2*_-f/o*2:_),index:e.index.array};if(sm(d.data,r,o-f,p))c.putImageData(d,0,f);else if(!l)return;t.image=a,t.needsUpdate=!0,Au.add(t.source),s.close?.()}catch(c){if(c.name!=="SecurityError")throw c}finally{t.image!==a&&(a.width=a.height=1)}}function xm(i){let e=i.model.children.find(s=>s.name.startsWith("mesh_hair-")),t=i.model.getObjectByName("mesh_body");e&&gm(e.material);let n=i.model.children.some(s=>/^mesh_(?:shorts-denim|base-shorts)$/.test(s.name));!i.clay&&!i.android&&n&&gm(t.material,t.geometry)}var gl=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Pi=(i,e,t)=>.3*i+.6*e+.1*t,li=(i,e,t)=>Math.min(t,Math.max(e,i)),Li=i=>(i=li(i,0,1),i*i*(3-2*i));function yb(i,e,{skin:t,lips:n,blush:s},r,{lips:o=1,stubble:a=!1}={}){let c=t?gl(t):r,l=Pi(...r),h=Pi(...c);if(t){let p=h/l,_=li(p,.4,1.2);a&&p>1&&_b(i,e,r,l,li((p-1)/.3,0,1));let x=1-.4*li((p-1)/1.5,0,1),m=Math.max(.02,Math.min(1.7,251/Math.max(...c)-1)),y=Float32Array.from({length:256},(b,T)=>{let S=T/l;return S<=1?S**(x+(1-x)*Li((.75-S)/.4)):1+m*(1-Math.exp((1-S)/m))});for(let b=0;b<i.length;b+=4){let T=Pi(i[b],i[b+1],i[b+2]),S=y[Math.round(T)],w=T/l;for(let g=0;g<3;g++)i[b+g]=c[g]*S+_*(i[b+g]-r[g]*w)}}let u=t&&!n?.8*li((h/l-1.15)/.6,0,1):0;if(!n&&!s&&!u)return;let f=e/2048,d=(p,_,x,m,y)=>{for(let b=Math.ceil(p*f);b<=_*f;b++)for(let T=Math.ceil(x*f);T<=m*f;T++)y(4*((Math.round(1058*f)-b)*e+Math.round(1716*f)+T),Math.abs(b/f),T/f)};if(s){let p=gl(s),_=Pi(...p),x=.3+.35*li(1-h/190,0,1);d(-166,166,28,128,(m,y,b)=>{let T=x*Li(1-((y-96)/60)**2-((b-72)/46)**2);if(!T)return;let S=.97*Pi(i[m],i[m+1],i[m+2])/_;for(let w=0;w<3;w++)i[m+w]+=T*(p[w]*S-i[m+w])})}if(n||u){let p=(T,S)=>{let w=T/48,g=140+1.5*w,M=o*(S<g?18+5*Math.exp(-(((T-12)/10)**2)):35);return Li((1-(w*w+((S-g)/M)**2))/.4)},_=0,x=0;d(-48,48,100,196,(T,S,w)=>{let g=p(S,w);_+=g*Pi(i[T],i[T+1],i[T+2]),x+=g});let m=_/x,y=.5+.5*li(h/190,0,1),b=n?gl(n).map(T=>T*y):c.map((T,S)=>T*[.86,.68,.67][S]);d(-48,48,100,196,(T,S,w)=>{let g=(u||.78)*p(S,w);if(!g)return;let M=li(Pi(i[T],i[T+1],i[T+2])/m,.35,1.45);for(let I=0;I<3;I++)i[T+I]+=g*(b[I]*M-i[T+I])})}}var ml=[[-90,162],[-59,186],[-44,221],[-39,221],[-23,190],[8,226]];function _b(i,e,t,n,s){let r=e/2048;for(let o=Math.ceil(-245*r);o<=245*r;o++)for(let a=Math.ceil(-245*r);a<=50*r;a++){let c=Math.abs(o/r),l=a/r,h=Math.hypot(c,l);if(h<122||h>245)continue;let u=Math.atan2(l,c)*180/Math.PI,f=1;for(;f<ml.length-1&&u>ml[f][0];)f++;let[[d,p],[_,x]]=[ml[f-1],ml[f]],m=p+(x-p)*li((u-d)/(_-d),0,1),y=s*Li((h-122)/20)*Li((m+18-h)/18)*Li((12-u)/14);if(!y)continue;let b=4*((Math.round(1058*r)-o)*e+Math.round(1716*r)+a),T=Pi(i[b],i[b+1],i[b+2])/n;if(T>=.98)continue;let S=1-(1-T)*.12;for(let w=0;w<3;w++)i[b+w]+=y*(t[w]*S-i[b+w])}}var Mb=[[360.5,152.5],[147.5,363.5]];function vb(i,e,t){let n=e/512,s=gl(t).map(o=>.7*o),r=68*n;for(let[o,a]of Mb){let c=[],l=0,h=0;for(let u=Math.floor(a*n-r);u<=a*n+r;u++)for(let f=Math.floor(o*n-r);f<=o*n+r;f++){let d=Math.hypot(f-o*n,u-a*n)/n,p=4*(u*e+f),_=Pi(i[p],i[p+1],i[p+2]),x=Math.max(Li((59.5-d)/4.5),Li((67.5-d)/4)*Li((122-_)/25));x&&(c.push([p,x,_]),d>17&&d<55&&(l+=_,h++))}for(let[u,f,d]of c){let p=li(d*h/l,0,2)**.8;for(let _=0;_<3;_++)i[u+_]+=f*(s[_]*p-i[u+_])}}}function bb(i,e,t){let{width:n,height:s}=i.image,r=e?.image||document.createElement("canvas");e||(r.width=n,r.height=s);let o=r.getContext("2d",{willReadFrequently:!0});if(!o)return null;o.drawImage(i.image,0,0);let a=o.getImageData(0,0,n,s);if(!a?.data)return null;t(a.data,n),o.putImageData(a,0,0);let c=e||i.clone();return e||(c.source=new Yn(r)),c.needsUpdate=!0,c}function ym(i,e,t){let n={};function s(r,o,a,c){let l=o.map(f=>i.getObjectByName(f)?.material).filter(f=>f?.map);if(!l.length)return;let h=n[r]??={key:"",map:l[0].map,next:null};if(h.key===a)return;let u=a?bb(h.map,h.next,c):null;if(!(a&&!u)){h.key=a;for(let f of l)f.map=u||h.map;u?h.map.dispose():h.next&&(h.next.dispose(),ts(h.next.image)),h.next=u}}return r=>{let{skin:o,lips:a,blush:c,iris:l}=r,h=t();h&&s("skin",["mesh_head","mesh_body"],o||a||c?[o,a,c].join():"",(u,f)=>yb(u,f,r,h,e)),h&&s("iris",["mesh_eyes"],l||"",(u,f)=>vb(u,f,l))}}var vm="actions.moves",jo=(i,e)=>e.map(([t,n,s])=>{let r=s/30;return{id:t,label:n,once:r,kind:i,seconds:r*Math.ceil(4/r)}}),bm=jo("dance",[["Salsa","Salsa",171],["Charleston","Charleston",40],["LindyHop","Lindy hop",41],["IndianDance","Indian dance",142],["IndianStage","Indian stage dance",237],["ModernDance","Modern dance",111]]),Sm=jo("fight",[["Guard","Guard",48],["Jab","Jab",27],["Cross","Cross punch",47],["Hook","Hook punch",51],["HookLeft","Left hook",50],["Uppercut","Uppercut",50],["Backfist","Backfist",54],["FrontKick","Front kick",55],["SideKick","Side kick",61],["Roundhouse","Roundhouse kick",57],["SpinKick","Spin kick",57],["AxeKick","Axe kick",65],["DoubleKick","Double kick",79],["Block","Block",60],["DodgeLeft","Dodge left",70],["DodgeRight","Dodge right",62],["Duck","Duck",49],["Taunt","Taunt",100],["SpinCrescent","Spinning crescent kick",56],["Capoeira","Capoeira kick",53],["JumpKick","Jump kick",75],["FlyingKick","Flying kick",81],["JumpSpinKick","Jumping spin kick",78],["Combo","Fight combo",233],["Boxing","Boxing combo",229]]),wm=jo("flip",[["Backflip","Backflip",72],["CartwheelFlip","Cartwheel and backflip",63],["KickFlip","Kick flip",84],["JumpTwist","Jump twist",96]]),Sb=jo("sword",[["SwordGuard","Guard and cut",120],["SwordAttack","Attack",237],["SwordLunge","Lunge",88]]),_m=jo("pair",[["Handshake","Handshake",63],["HighFive","High five",52],["Conversation","Conversation",176],["Argument","Argument",171],["Comfort","Comfort",120],["Protect","Protect",117],["TugOfWar","Pull by the hand",138],["SpinTogether","Spin together",120],["SalsaCouple","Salsa for two",263],["Sparring","Sparring",270],["BoxingMatch","Boxing match",180],["SwordDuel","Sword duel",240]]);var wb=new Map([...bm,...Sm,...wm,...Sb,..._m,..._m.map(i=>({...i,id:i.id+"~2"}))].map(i=>[i.id,i])),Mm={Dance:"Salsa",ClubHarbourSalsa:"Salsa",ClubNightMarket:"IndianDance",ClubNeonLocks:"ModernDance",ClubSidewalkShuffle:"Charleston",ClubSwingExchange:"LindyHop",ClubDiscoRelay:"LindyHop",ClubPartyRewind:"Charleston",ClubCarnivalLights:"IndianStage",ClubTopRockRally:"Charleston",ClubGingaCircle:"ModernDance",ClubMidnightCrossover:"Salsa",ClubFestivalFinale:"IndianStage"},ns=i=>wb.get(Object.hasOwn(Mm,i)?Mm[i]:i);function Tm(i){for(let[e,t]of[["Dances",bm],["Fighting",Sm],["Flips and jumps",wm]]){let n=document.createElement("optgroup");n.label=e;for(let s of t)n.append(new Option(s.label,s.id));i.append(n)}}var Is=14,tn=24,Tb=.004,Ab=[["Hand",.024],["HandThumb2",.013],["HandThumb3",.012],["HandIndex1",.016],["HandIndex2",.011],["HandIndex3",.011],["HandMiddle1",.016],["HandMiddle2",.011],["HandMiddle3",.011],["HandRing1",.015],["HandRing2",.011],["HandRing3",.011],["HandPinky1",.014],["HandPinky2",.01],["HandPinky3",.01]],Eb=.02,Rb=.022;function Am(i){let{model:e,joints:t}=i,n=m=>t.get(m)?.[0],s=new z,r=new z,o=new z,a=new z,c=new z,l=new Ie,h=new Ie,u=new De,f=[{bone:n("Hips"),own:/^(Hips|Spine)$/},{bone:n("LeftUpLeg"),end:n("LeftLeg"),own:/^LeftUpLeg(Joint|Root|Twist)?$/},{bone:n("RightUpLeg"),end:n("RightLeg"),own:/^RightUpLeg(Joint|Root|Twist)?$/}],d=["Left","Right"].map(m=>({arm:n(m+"Arm"),points:Ab.flatMap(([y,b])=>{let T=n(m+y);return T?[[T,b,/3$/.test(y)]]:[]})}));if(f.some(m=>!m.bone)||d.some(m=>!m.arm||m.points.length<4))return null;for(let m of f)Object.assign(m,{axis:new z,e:new z,f:new z,inverse:new De,reach:new Float32Array(Is*tn)});function p(){let m=e.getObjectByName("mesh_body")??e.children.find(y=>y.isSkinnedMesh);for(let y of f){let b=y.end?y.end.position.length():.36;y.end?y.axis.copy(y.end.position).normalize():y.axis.set(0,1,0).transformDirection(u.multiplyMatrices(m.skeleton.boneInverses[m.skeleton.bones.indexOf(y.bone)],m.bindMatrix)),y.low=y.end?-.06:-.15,y.high=y.low+b+(y.end?.06:0),y.e.set(Math.abs(y.axis.x)<.7?1:0,0,Math.abs(y.axis.x)<.7?0:1).addScaledVector(y.axis,-y.axis.getComponent(Math.abs(y.axis.x)<.7?0:2)).normalize(),y.f.crossVectors(y.axis,y.e),y.reach.fill(0)}for(let y of e.children){if(!y.isSkinnedMesh||!y.visible||/^mesh_(hair|head|eyes|brows|lashes|teeth|tongue|sneakers)/.test(y.name))continue;let{position:b,skinIndex:T,skinWeight:S}=y.geometry.attributes,{bones:w,boneInverses:g}=y.skeleton;if(!T||!S)continue;let M=w.map(R=>f.findIndex(A=>A.own.test(R.name))),I=f.map(R=>u.clone().multiplyMatrices(g[w.indexOf(R.bone)],y.bindMatrix)),v=[0,0,0];for(let R=0;R<b.count;R++){v.fill(0);for(let O=0;O<4;O++){let F=M[T.getComponent(R,O)];F>=0&&(v[F]+=S.getComponent(R,O))}let A=v.indexOf(Math.max(...v));if(v[A]<.45)continue;let E=f[A];s.fromBufferAttribute(b,R).applyMatrix4(I[A]);let C=(s.dot(E.axis)-E.low)/(E.high-E.low)*Is-.5,P=s.dot(E.e),N=s.dot(E.f),L=Math.hypot(P,N),B=(Math.atan2(N,P)/Math.PI+1)*tn/2;for(let O of[Math.floor(C),Math.ceil(C)])if(O>=0&&O<Is)for(let F of[Math.floor(B),Math.ceil(B)]){let V=O*tn+F%tn;E.reach[V]=Math.max(E.reach[V],L)}}}for(let{reach:y}of f)for(let b=0;b<2;b++){let T=y.slice(),S=(w,g)=>T[re.clamp(w,0,Is-1)*tn+(g+tn)%tn];for(let w=0;w<Is;w++)for(let g=0;g<tn;g++){let M=(S(w-1,g)+S(w+1,g)+S(w,g-1)+S(w,g+1))/4;y[w*tn+g]=(S(w,g)+M)/2}}}function _(m,y,b,T,S){s.copy(y).applyMatrix4(m.inverse);let w=s.dot(m.axis),g=Math.min(w-m.low,m.high-w);if(g<=0)return 0;let M=s.dot(m.e),I=s.dot(m.f),v=Math.hypot(M,I),R=re.clamp((w-m.low)/(m.high-m.low)*Is-.5,0,Is-1.001),A=(Math.atan2(I,M)/Math.PI+1)*tn/2,E=Math.floor(R),C=R-E,P=Math.floor(A)%tn,N=A-Math.floor(A),L=(P+1)%tn,B=(1-C)*((1-N)*m.reach[E*tn+P]+N*m.reach[E*tn+L])+C*((1-N)*m.reach[(E+1)*tn+P]+N*m.reach[(E+1)*tn+L]);if(!B)return 0;let O=B+b+Tb-v+T;return O<=0?0:(T&&(O=O<2*T?O*O/(4*T):O-T),O*=re.smoothstep(g,0,.03),S.copy(m.e).multiplyScalar(M).addScaledVector(m.f,I).normalize().transformDirection(m.bone.matrixWorld),O)}let x=!0;return{refresh(){x=!0},apply(){x&&(p(),x=!1),e.updateWorldMatrix(!0,!0);let m=e.getWorldScale(r).x;for(let y of f)y.inverse.copy(y.bone.matrixWorld).invert();for(let{arm:y,points:b}of d)for(let T=0;T<4;T++){let S=0;o.set(0,0,0);for(let[w,g,M]of b){a.setFromMatrixPosition(w.matrixWorld),M&&a.add(c.copy(a).sub(r.setFromMatrixPosition(w.parent.matrixWorld)).setLength(Eb*m));for(let I of f){let v=_(I,a,g,T?0:Rb,c);v&&(S=Math.max(S,v),o.addScaledVector(c,v*v))}}if(S<5e-4||!o.lengthSq())break;o.setLength(Math.min(S,.09)*m),r.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(b[0][0].matrixWorld).sub(r),c.copy(a).add(o).normalize(),a.normalize(),y.parent.getWorldQuaternion(h),l.setFromUnitVectors(a,c),y.quaternion.premultiply(h.clone().invert().multiply(l).multiply(h)),y.updateWorldMatrix(!1,!0)}}}}var Em,Cb=()=>Em??=ci(vm).then($p).catch(i=>{throw Em=null,i});async function Rm(i,e){let[t,n,s]=await Promise.all([ci(yn(e).body),ci(yn(e).moves),Cb()]);i.home=i.joints.get("Hips")[0].position.clone(),i.fit=mm(i,t,e);let r=new qt,o=[];for(let[g,M]of i.joints.values()){let I=new yt;I.name=g.name,I.position.copy(g.position),I.quaternion.copy(M),r.add(I),o.push([g,I])}let a=new Ao(r),c={},l=i.joints.get("Hips")[0],h=i.home.clone(),u=new Map;for(let[g,[M,I]]of i.joints)u.set(g,I);for(let[g,M]of Object.entries(JSON.parse(new TextDecoder().decode(n)))){let I=[];for(let[v,R,A,E]of M){if(!u.has(v)||v.endsWith("Eye"))continue;let C=R==="rotation",P=C?Bn:Jn;I.push(new P(v+(C?".quaternion":".position"),A,E))}c[g]=a.clipAction(new $n(g,-1,I))}let f=tm(i,s),d=ll(i),p=Am(i);i.touch=(g,M)=>f.touch(ns(g).id,M),i.fist=g=>f.fist(g),i.settle=d,i.refreshReach=()=>{p?.refresh(),f.refresh()};let _=new Ie,x=new Ie,m=new Ie,y=new z,b=new z;function T(g,M,I,v,R){let A=i.joints.get(g)[0],E=i.joints.get(M)[0];A.parent.getWorldQuaternion(_).invert(),b.set(I,v,R).normalize().applyQuaternion(x).applyQuaternion(_),y.copy(E.position).normalize().applyQuaternion(A.quaternion),A.quaternion.premultiply(m.setFromUnitVectors(y,b))}let S=null;function w(){a.stopAllAction();for(let[g,M]of i.joints.values())g.quaternion.copy(M);l.position.copy(i.home),S=null}i.stopMotion=w,i.playMotion=(g,M,I,v)=>{let R=ns(g);if(R){a.stopAllAction(),S=null,f(R.id,M),p?.apply();return}let A=["Wave","Sing"].includes(g),E=c[A?g==="Sing"?"Talk":"Idle":g];if(!E)return;if(S!==E&&(E.reset().play(),S&&I?E.crossFadeFrom(S,.19,!1):S&&S.stop(),S=E),I)v!=null&&(E.time=v*E.getClip().duration-I),a.update(I);else{let N=E.getClip().duration,L=N>4?M:M/4*Math.max(1,Math.round(4/N))*N,B=L%N;E.time=L&&!B?N:B,a.update(0)}for(let[N,L]of o)N.name.endsWith("Eye")||N.quaternion.copy(L.quaternion);l.position.copy(r.getObjectByName("Hips").position).sub(h).multiplyScalar(i.home.y/h.y).add(i.home);let C=M*Math.PI*2,P=(N,L,B,O)=>i.joints.get(N)[0].rotateX(L).rotateY(B).rotateZ(O);g==="Wave"&&i.model.getWorldQuaternion(x),g==="Wave"&&(T("RightArm","RightForeArm",-.82,-.08,.5),T("RightForeArm","RightHand",.32*Math.sin(2*C),1,.25),d()),g==="Sing"&&P("Head",.05*Math.sin(C),.09*Math.cos(C*.5),0),g==="Custom"?d():p?.apply()},i.seatedPose=()=>{let g=Array.from(i.joints.values(),([M])=>[M,M.quaternion.clone()]);for(let[M,I]of i.joints.values())M.quaternion.copy(I);for(let M of c.SitIdle.getClip().tracks){let[I,v]=M.name.split(".");v==="quaternion"&&i.joints.get(I)[0].quaternion.fromArray(M.createInterpolant().evaluate(0)).normalize()}return()=>{for(let[M,I]of g)M.quaternion.copy(I);i.model.updateMatrixWorld(!0)}},i.hasMotion=g=>!!ns(g)||!!c[g]||["Wave","Sing"].includes(g),i.setCustom=g=>{w();let M=g.tracks.filter(I=>I.name.endsWith(".quaternion")&&u.has(I.name.split(".")[0]));if(M.length<6)throw Error("A compatible rig is required");c.Custom&&a.uncacheAction(c.Custom.getClip()),c.Custom=a.clipAction(new $n("Custom",-1,M))}}function Cm(i){i.updateMatrixWorld(!0);let e=i.getWorldQuaternion(new Ie);for(let[t,n]of[["Left",1],["Right",-1]])for(let[s,r]of[["Arm","ForeArm"],["ForeArm","Hand"],["Hand","HandMiddle1"]]){let o=i.getObjectByName(t+s),a=i.getObjectByName(t+r).getWorldPosition(new z).sub(o.getWorldPosition(new z)).normalize(),c=o.parent.getWorldQuaternion(new Ie),l=new Ie().setFromUnitVectors(a,new z(n,0,0).applyQuaternion(e));o.quaternion.premultiply(c.clone().invert().multiply(l).multiply(c)),i.updateMatrixWorld(!0)}}function Ib(i,e,t,n){let s=e.position,r=new Map,o=[],a=new Map,c=[];for(let d=0;d<s.length;d+=3){let p=[s[d],s[d+1],s[d+2]].map(_=>Math.round(_*1e4)).join();r.has(p)||r.set(p,d),o.push(r.get(p))}for(let d=0;d<e.index.length;d+=3)for(let p=0;p<3;p++){let _=o[e.index[d+p]],x=o[e.index[d+(p+1)%3]],m=_<x?_+","+x:x+","+_;a.set(m,a.has(m)?null:[_,x])}let l=(d,p)=>p>t-.16&&Math.abs(d)<n;for(let d of a.values()){if(!d||d.some(x=>!l(s[x]/.9,s[x+1])))continue;let[p,_]=d;c.push([s[p],s[p+2],s[_],s[_+2]])}function h(d){let p=i.position[3*d],_=i.position[3*d+1],x=i.position[3*d+2];if(!l(p,_))return null;let m=!1,y=1/0;for(let[b,T,S,w]of c){T>x!=w>x&&p<(S-b)*(x-T)/(w-T)+b&&(m=!m);let g=S-b,M=w-T,I=Math.min(1,Math.max(0,((p-b)*g+(x-T)*M)/(g*g+M*M||1)));y=Math.min(y,Math.hypot(p-b-I*g,x-T-I*M))}return m?0:y}if(c.length<8)return i.index;let u=Array.from({length:i.position.length/3},(d,p)=>h(p)),f=[];for(let d=0;d<i.index.length;d+=3){let p=[i.index[d],i.index[d+1],i.index[d+2]],_=p.map(x=>u[x]);(_.includes(null)||Math.max(..._)<=.035)&&f.push(...p)}return f}function Im(i){let e=i.getObjectByName("mesh_body"),t=i.children.find(o=>/^mesh_tee-/.test(o.name));if(!e?.geometry.index||!t?.geometry.index)return;let n=o=>{let{bones:a,boneInverses:c}=e.skeleton;return c[a.findIndex(l=>l.name===o)].clone().invert().elements},s=({geometry:o})=>({position:o.attributes.position.array,index:o.index.array}),r=Ib(s(e),s(t),n("Neck")[13],Math.abs(n("LeftArm")[12]));r.length<e.geometry.index.count&&e.geometry.setIndex(r)}var Pb=new Float64Array(1),HA=new Int32Array(Pb.buffer);function Eu(i,e){if(e===Zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tr||e===Bo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Tr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Pm(i){let e=new Map,t=new Map,n=i.clone();return Lm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lm(i.children[n],e.children[n],t)}var xl=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Du(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new yl(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new yl(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ju(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ai.extractUrlBase(e);o=Ai.resolveURL(l,this.path)}else o=Ai.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new yr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Om){try{o[tt.KHR_BINARY_GLTF]=new Zu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new nf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new Lu;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ku(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Ju;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new $u;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Lb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Pu=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],on);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ss(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new wo(h),l.distance=u;break;case"spot":l=new So(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Lu=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],on)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],on),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],on),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},qu=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Yu=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},yl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},ju=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==En.TRIANGLES&&l.mode!==En.TRIANGLE_STRIP&&l.mode!==En.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let _=new De,x=new z,m=new Ie,y=new z(1,1,1),b=new ys(p.geometry,p.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,S),c.SCALE&&y.fromBufferAttribute(c.SCALE,S),b.setMatrixAt(S,_.compose(x,m,y));let T=null;for(let S in c)if(S==="_COLOR_0"){let w=c[S];b.instanceColor=new Mi(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(T===null){let g=b.geometry;T=new ot,T.name=g.name;for(let M in g.attributes)T.setAttribute(M,g.attributes[M]);for(let M in g.morphAttributes)T.morphAttributes[M]=g.morphAttributes[M];g.index!==null&&T.setIndex(g.index),T.morphTargetsRelative=g.morphTargetsRelative;for(let M of g.groups)T.addGroup(M.start,M.count,M.materialIndex);g.boundingBox!==null&&(T.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(T.boundingSphere=g.boundingSphere.clone()),T.drawRange.start=g.drawRange.start,T.drawRange.count=g.drawRange.count,T.userData=Object.assign({},g.userData),b.geometry=T}let w=c[S];T.setAttribute(S,new Mi(w.array,w.itemSize,w.normalized))}yt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Om="glTF",Zo=12,Nm={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zo,r=new DataView(e,Zo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Nm.JSON){let l=new Uint8Array(e,Zo+o,a);this.content=n.decode(l)}else if(c===Nm.BIN){let l=Zo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ku=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=ef[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ef[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Pr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let _=d.attributes[p],x=c[p];x!==void 0&&(_.normalized=x)}u(d)},a,l,on,f)})})}},Ju=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$u=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},_l=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,_=p-l,x=-2*d+3*f,m=d-f,y=1-x,b=m-f+u;for(let T=0;T!==a;T++){let S=o[_+T+a],w=o[_+T+c]*h,g=o[p+T+a],M=o[p+T]*h;r[T]=y*S+b*w+x*g+m*M}return r}},Nb=new Ie,Qu=class extends _l{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Nb.fromArray(r).normalize().toArray(r),r}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dm={9728:xt,9729:Ot,9984:Sr,9985:mc,9986:Po,9987:ni},Um={33071:bn,33648:rr,10497:Zi},Ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Db={CUBICSPLINE:void 0,LINEAR:gs,STEP:ms},Cu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ub(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Fb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ob(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bb(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Iu(t.attributes):e=i.indices+":"+Iu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Iu(i.targets[n]);return e}function Iu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function tf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zb=new De,nf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new To(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ps(r,a,s),hi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ai.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ru[s.type],a=Pr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ke(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ru[s.type],l=Pr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,x;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(y);b||(_=new l(a,m*d,s.count*d/h),b=new ur(_,d/h),t.cache.add(y,b)),x=new fr(b,c,f%d/h,p)}else a===null?_=new l(s.count*c):_=new l(a,f,s.count*c),x=new ke(_,c,p);if(s.sparse!==void 0){let m=Ru.SCALAR,y=Pr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,S=new y(o[1],b,s.sparse.count*m),w=new l(o[2],T,s.sparse.count*c);a!==null&&(x=new ke(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let g=0,M=S.length;g<M;g++){let I=S[g];if(x.setX(I,w[g*c]),c>=2&&x.setY(I,w[g*c+1]),c>=3&&x.setZ(I,w[g*c+2]),c>=4&&x.setW(I,w[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=p}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Dm[f.magFilter]||Ot,h.minFilter=Dm[f.minFilter]||ni,h.wrapS=Um[f.wrapS]||Zi,h.wrapT=Um[f.wrapT]||Zi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xt&&h.minFilter!==Ot,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(x){let m=new Bt(x);m.needsUpdate=!0,d(m)}),t.load(Ai.resolveURL(f,r.path),_,void 0,p)})})}let u=h.then(function(f){return l===!0&&a.revokeObjectURL(c),hi(f,o),f.userData.mimeType=o.mimeType||kb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new gr,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _s,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _t}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],on),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,bt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=mt);let h=r.alphaMode||Cu.OPAQUE;if(h===Cu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Cu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==fn){let u=r.emissiveFactor;a.emissive=new Ae().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==fn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,bt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ps(s,u,r),u})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Fm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Bb(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Fm(new ot,l,t),l.mode===En.TRIANGLE_STRIP?f=f.then(d=>Eu(d,Bo)):l.mode===En.TRIANGLE_FAN&&(f=f.then(d=>Eu(d,Tr))),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Ub(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let _=h[d],x=o[d],m,y=l[d];if(x.mode===En.TRIANGLES||x.mode===En.TRIANGLE_STRIP||x.mode===En.TRIANGLE_FAN||x.mode===void 0){let b=r.isSkinnedMesh===!0,T=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&T?new kt(_,y):new Gt(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(x.mode===En.LINES)m=new mr(_,y);else if(x.mode===En.LINE_STRIP)m=new Ms(_,y);else if(x.mode===En.LINE_LOOP)m=new co(_,y);else if(x.mode===En.POINTS)m=new lo(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ob(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),hi(m,r),x.extensions&&Ps(s,m,x),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ps(s,u[0],r),u[0];let f=new qt;r.extensions&&Ps(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(re.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new bs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ao(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],_=d.target,x=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],_=u[3],x=u[4],m=[];for(let b=0,T=f.length;b<T;b++){let S=f[b],w=d[b],g=p[b],M=_[b],I=x[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let v=n._createAnimationTracks(S,w,g,M,I);if(v)for(let R=0;R<v.length;R++)m.push(v[R])}let y=new $n(r,void 0,m);return hi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,zb)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new z().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new dr:l.length>1?h=new qt:l.length===1?h=l[0]:h=new yt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),hi(h,r),r.extensions&&Ps(n,h,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qt;n.name&&(r.name=s.createUniqueName(n.name)),hi(r,n),n.extensions&&Ps(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(Pm(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof cn||f instanceof Bt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}is[r.path]===is.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(is[r.path]){case is.weights:h=wi;break;case is.rotation:h=Bn;break;case is.translation:case is.scale:h=Jn;break;default:switch(n.itemSize){case 1:h=wi;break;case 2:case 3:default:h=Jn;break}break}let u=s.interpolation!==void 0?Db[s.interpolation]:gs,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let _=new h(c[d]+"."+is[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=tf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Bn?Qu:_l;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vb(i,e,t){let n=e.attributes,s=new an;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let h=tf(Pr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,c=new z;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let _=tf(Pr[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new $t;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Fm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=ef[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return et.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),hi(i,e),Vb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Fb(i,e.targets,t):i})}function Bm(i){i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_maps>",`
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
   radiance = vec3( 0.0 );
  #endif
  #include <lights_fragment_maps>`).replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  #if NUM_HEMI_LIGHTS > 0
   reflectedLight.directDiffuse /= 0.96;
   reflectedLight.indirectDiffuse /= 0.96;
  #endif`)}function Ni(i){return i.isMeshStandardMaterial&&!i.metalness&&!i.isMeshPhysicalMaterial&&(i.onBeforeCompile=Bm),i}function Hb(i){Bm(i),i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  reflectedLight.directSpecular *= 0.22;
  reflectedLight.indirectSpecular *= 0.22;
  reflectedLight.directDiffuse *= 0.84;
  reflectedLight.indirectDiffuse *= 1.08;`)}function Ml(i){return i.metalness=0,i.roughness=.88,i.alphaToCoverage=!1,i.onBeforeCompile=Hb,i}function Gb(i,e){let t=Math.atan2(i.x,i.z),n=Math.atan2(i.y,Math.hypot(i.x,i.z)),s=Math.PI/180,r=1-re.smoothstep(Math.max(Math.abs(t),Math.abs(n)),24*s,35*s);return e.set(-re.clamp(n,-15*s,15*s)*r,re.clamp(t,-25*s,25*s)*r,0,"YXZ")}function km(i){return/^mesh_tee-(fitted|cropped|plain)$/.test(i)?"shirt":/^mesh_(body|shorts|leggings|base-shorts|jeans)(-|$)/.test(i)?"body":"other"}var Rn=i=>Math.exp(-i*i);function Wb(i,e){let t=new Ae(e);for(let n of"rgb")i[n]=re.clamp(i[n]/t[n],.12,2.4);return i}async function vl(i){let e=new xl,t=yn(i),s=(typeof i=="string"?await e.loadAsync(i):await e.parseAsync(i,"")).scene,r=new qt,o=new qt;t&&Im(s),r.add(o),o.add(s);let a=(s.getObjectByName("Body")||s.getObjectByName("mesh_body")).skeleton.bones;if(a.length!==112)throw Error("Wrong rig");let c=new Eo(s);c.material.depthTest=!1,c.renderOrder=10,c.matrix=new De,c.matrixAutoUpdate=!0;let l=[],h=[],u=[],f=new Set,d=s.getObjectByName("mesh_eyes"),p=d?d.geometry.boundingBox.getCenter(new z).y:1.565,_=new _t({color:12695978,side:mt}),x=new fn({color:2245447,wireframe:!0}),m=new Map(a.map(V=>[V.name,[V,V.quaternion.clone()]])),y=new Ie,b=new Tn;function T(V,k,W,G){let[j,Z]=m.get(V);j.quaternion.copy(Z).premultiply(y.setFromEuler(b.set(k,W,G)))}s.traverse(V=>{if(!V.isMesh)return;V.frustumCulled=!1;let k=km(V.name);for(let j of Object.values(V.material))j?.isTexture&&f.add(j);t&&Ni(V.material),t&&V.name==="mesh_cornea"&&V.material.color.set(0),t&&V.name.startsWith("mesh_hair-")&&(Ml(V.material),t.hairTint&&V.material.color.set(t.hairTint)),t?.jersey&&k==="shirt"?Yb(V,t.jersey,t.family==="male"):V.name==="mesh_shorts-denim"&&t?.jersey?(V.material.map=null,V.material.color.set(14476011)):k==="shirt"&&typeof i=="string"&&(V.material.map=null,V.material.color.set(t.color)),u.push([V,V.material]);let W=V.geometry.attributes.position;if(V.name.startsWith("mesh_")){V.morphTargetDictionary&&h.push(V),k!=="other"&&l.push([W,W.array.slice()]);return}if(["Body","Shorts","Jersey","Collar","Trainers"].includes(V.name)){l.push([W,W.array.slice()]);return}if(!["Face","Brows","Lashes","Mouth","Teeth"].includes(V.name))return;let G=Array.from({length:4},()=>new Float32Array(W.array.length));for(let j=0;j<W.count;j++){let Z=W.getX(j),te=W.getY(j),Q=W.getZ(j),ce=Math.abs(Z),de=j*3;if(Q<.086)continue;let oe=Rn((ce-.03)/.019);if(V.name==="Lashes"||V.name==="Face"){let Re=te-1.565,Ee=V.name==="Lashes"?1:oe**.5*Rn(Re/.012);G[0][de+1]=-Re*Ee,G[0][de+2]=.003*Ee}(V.name==="Brows"||V.name==="Face")&&(G[1][de+1]=.004*(V.name==="Brows"?1:oe*Rn((te-1.583)/.011)));let we=Rn((te-1.499)/.016)*Rn((ce-.019)/.016);V.name==="Face"&&(G[2][de+1]=.0048*we,G[2][de]=Math.sign(Z)*.003*we),["Brows","Lashes"].includes(V.name)||(G[3][de+1]=-.008*re.smoothstep(1.502-te,0,.01)*Rn((te-1.482)/.031)*Rn(Z/.043))}V.geometry.morphAttributes.position=G.map(j=>new ke(j,3)),V.geometry.morphTargetsRelative=!0,V.updateMorphTargets(),h.push(V)});let S=[];for(let V of h)if(V.name.startsWith("mesh_")){let k=V.morphTargetDictionary;for(let[W,G,j]of[["eyeBlinkLeft",1,1],["eyeBlinkRight",1,1],["browInnerUp",3,.6],["browOuterUpLeft",3,1],["browOuterUpRight",3,1],["mouthSmileLeft",0,1],["mouthSmileRight",0,1],["mouthPucker",7,1],["mouthFunnel",8,.32],["mouthUpperUp",9,.22],["mouthStretchLeft",9,.16],["mouthStretchRight",9,.16],["eyeSquintLeft",10,.15],["eyeSquintRight",10,.15],["jawOpen",2,.72],["mouthOpenLips",2,.38]])k[W]!=null&&S.push([V.morphTargetInfluences,k[W],G,j])}let w=h.filter(V=>!V.name.startsWith("mesh_")),g="0,0,0,0,0",M="Studio",I=[],v=new Set(["skin","iris"]),R;for(let[V,k]of u){let W=V.name.startsWith("mesh_hair-")?"hair":km(V.name)==="shirt"?"shirt":/^mesh_(shorts|leggings|base-shorts|jeans)(-|$)/.test(V.name)?"bottom":null,G=/^mesh_(head|body)$/.test(V.name)?"skin":V.name==="mesh_eyes"?"iris":V.name.startsWith("mesh_brows-")?"brow":null;G&&I.push([G,k.color,k.color.clone()]),W&&I.push([W,k.color,k.color.clone()])}let A=u.slice(),E=[],C=m.get("Head")[0],P=C.getWorldQuaternion(new Ie).invert(),N=new z,L=new z,B=new Ie,O=new Ie,F={root:r,model:s,joints:m,skinBase:t?.skin==null?null:[16,8,0].map(V=>t.skin>>V&255),tint:V=>I.find(([,k])=>k===V.color)?.[2].clone(),recolor(V){for(let[,k,W]of I)k===V.color&&W.copy(k)},replaceSurface(V,k){A[A.findIndex(([W])=>W===V)]=[k,k.material]},addSurface(V){A.push([V,V.material]),E.push([V,V.material])},refreshSeat(){F.seatFit=Tu(s),F.refreshReach?.()},contact(V){C.getWorldQuaternion(O).multiply(P).invert();for(let k of["LeftEye","RightEye"]){let[W,G]=m.get(k);V.isPerspectiveCamera?V.getWorldPosition(L).sub(W.getWorldPosition(N)):V.getWorldDirection(L).negate(),B.setFromEuler(Gb(L.applyQuaternion(O),b));let j=W.parent.getWorldQuaternion(y).premultiply(O).normalize();W.quaternion.copy(j).invert().multiply(B).multiply(j).multiply(G)}},applyStyle(V={}){F.portrait=ul(V.portrait,V.face),R??=ym(s,t,()=>F.skinBase),F.finished&&R(V);for(let[k,W,G]of I)if(W.copy(G),V[k]){if(v.has(k))continue;W.set(V[k])}else if(V.portrait?.[k]){let j=new Ae(V.portrait[k]);k==="iris"&&j.multiplyScalar(1/Math.max(.04,j.r,j.g,j.b)),k==="skin"&&t?.skin!=null&&Wb(j,t.skin),W.lerp(j,k==="iris"?.16:k==="skin"?.35:.55)}},dispose(){c.dispose();let V=new Set,k=new Set,W=new Set([_,x]);for(let[G,j]of[...u,...E]){V.add(G.geometry),W.add(j),G.skeleton&&k.add(G.skeleton);for(let Z of Object.values(j))Z?.isTexture&&f.add(Z)}for(let G of[V,W,f,k])for(let j of G)j.dispose();for(let G of f)ts(G.image)},pose(V,k,W){let[G,j,Z,te,Q,ce,de]=V;F.fit&&F.fit(W.profile||{}),F.playing&&!F.hasMotion(W.move)&&(F.stopMotion(),F.playing=!1);let oe=W.zoom;if(o.scale.setScalar(oe?7:2.4),s.position.y=oe?-((F.eye??p)-.035):-.86,o.position.y=.25,W.rig&&!c.parent&&s.add(c),!W.rig&&c.parent&&c.removeFromParent(),M!==W.mode){M=W.mode;for(let[Ve,Be]of A)Ve.material=W.mode==="Clay"?_:W.mode==="Wire"?x:Be}let we=W.shape.join();if(!F.fit&&we!==g){g=we;let[Ve,Be,Mt,qe,Pt]=W.shape;for(let[Ct,Wt]of l){for(let Xt=0;Xt<Ct.count;Xt++){let Yt=Xt*3,Y=Wt[Yt],Dt=Wt[Yt+1],ft=Wt[Yt+2],dt=1-re.smoothstep(Math.abs(Y),.17,.31),pe=(Be*Rn((Dt-1.24)/.089)+Mt*Rn((Dt-1.035)/.085)+qe*Rn((Dt-.88)/.085))*dt,Et=Pt*Rn((Dt-.51)/.25)*dt;Ct.setXYZ(Xt,Y*(1+pe+Ve*Rn((Dt-1.35)/.09)*re.smoothstep(Math.abs(Y),.06,.15))+Et*(Y-Math.sign(Y)*.094),Dt,ft+(ft-.023)*(pe+Et))}Ct.needsUpdate=!0}}for(let[Ve,Be,Mt,qe]of S)Ve[Be]=qe*(Mt===7?W.pucker??0:Mt===8?W.round??0:Mt===9?W.spread??0:Mt===10?W.squint??0:V[Mt]);for(let Ve of w){let Be=Ve.morphTargetInfluences;Be[0]=j,Be[1]=te,Be[2]=G,Be[3]=Z}let Re=Math.sin(2*Math.PI*k),Ee=W.move==="Walk"?Re*.28:0;T("Head",0,(Q-.5)*.72,(ce-.5)*.42),T("Spine1",0,W.move==="Sway"?.12*Re:0,0);for(let[Ve,Be]of[["Left",1],["Right",-1]])T(Ve+"Eye",0,W.gaze,0),T(Ve+"UpLeg",Be*Ee,0,0),T(Ve+"Leg",Math.max(0,-Be*Ee)*.92,0,0),T(Ve+"Arm",-Be*Ee,0,Be*(W.move==="Reach"?de*.85:0)),T(Ve+"ForeArm",0,0,Be*(W.move==="Reach"?de*.57:0)),F.level&&T(Ve+"Hand",0,0,0);if(F.level=W.move==="TPose",F.level&&Cm(s),F.hasMotion?.(W.move)&&(F.playing=!0,F.playMotion(W.move,k,W.dt,W.phase),m.get("Head")[0].rotateY((Q-.5)*.72).rotateZ((ce-.5)*.42),W.move==="Sing"&&W.pucker==null))for(let[Be,Mt,qe,Pt]of S)qe===2&&(Be[Mt]=Pt*(.18+.22*Math.sin(15*k)**2));F.seatFit?.(W.move==="SitIdle")}};return typeof i=="string"&&await Rm(F,i),F}var Xb=1-27/512;function qb(i){let e=i.geometry.attributes.position,{skinIndex:t,skinWeight:n}=i.geometry.attributes,{bones:s,boneInverses:r}=i.skeleton,o=[],a=new z;for(let c of["Left","Right"]){let l=p=>new z().setFromMatrixPosition(r[s.findIndex(_=>_.name===c+p)].clone().invert()),h=l("Arm"),u=l("ForeArm").sub(h).normalize(),f=[];for(let p=0;p<e.count;p++){let _=0;for(let x=0;x<4;x++)s[t.getComponent(p,x)].name.startsWith(c+"Arm")&&(_+=n.getComponent(p,x));_>.5&&f.push([p,a.fromBufferAttribute(e,p).sub(h).dot(u)])}let d=f.reduce((p,[,_])=>Math.max(p,_),0);for(let[p,_]of f)_>d-.1&&Math.abs(e.getX(p))>.177&&(o[p]=re.clamp(Xb+(_-d+.042)*4,.8,.995))}return o}function Yb(i,e,t){let n=e%2===0,s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle=t?"#d2e4ec":"#fffafa",r.fillRect(0,0,512,512),r.fillStyle=n?"#153f4a":"#182649",r.textAlign="center",t||r.fillRect(0,0,512,27);for(let h of[0,256])r.save(),r.translate(h+128,0),r.font="italic bold 48px Georgia",r.fillText(h?"STUDIO":"Stadium",0,181,127),r.fillRect(-59,194,118,4),r.fillStyle=n?"#157566":"#c84a31",r.font="bold "+(h?100:38)+"px system-ui",r.fillText(String(e).padStart(2,"0"),h?0:37,h?299:242),r.restore();let o=i.geometry.attributes.position,a=i.geometry.attributes.uv,c=i.geometry.boundingBox,l=t?null:qb(i);for(let h=0;h<o.count;h++){let u=o.getZ(h)>.01,f=o.getX(h),d=(o.getY(h)-c.min.y)/(c.max.y-c.min.y);if(!t&&d<.18&&(o.setY(h,o.getY(h)-.032*(1-d/.18)),o.setX(h,f*1.032),o.setZ(h,o.getZ(h)*1.045)),t){let p=re.clamp(f,-.23,.23);a.setXY(h,u?.25+p:.75-p,Math.abs(f)>.155?.94:d);continue}a.setXY(h,(u?.25:.75)+re.clamp(u?f:-f,-.235,.235),l[h]??d)}i.material.map=new jn(s),i.material.map.colorSpace=bt,i.material.color.set(16777215)}var sf=/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/,bl=(i,e)=>Rs[yn(i)?.id]?.includes(e?.bodyMode)?e.bodyMode:"human";async function Sl(i,e,t,n,s){let r=yn(i),{outfit:o,shirt:a,bottom:c,bodyMode:l,...h}=e,[u,f]=await Promise.allSettled([ci(r[n]),t(i,h)]);if(u.status==="rejected"||f.status==="rejected")throw f.status==="fulfilled"&&f.value.dispose(),u.reason||f.reason;let d=f.value;try{s(d,u.value,r);for(let p of d.model.children)sf.test(p.name)&&(p.visible=!1);return d}catch(p){throw d.dispose(),p}}function wl(i,e,{reach:t,end:n=0,sunk:s=0}){let{model:r}=i,o=r.getObjectByName("mesh_body"),a=o.geometry.attributes,{position:c}=a,l=o.geometry.index.array,h=[],u=A=>e(c.getX(A),c.getY(A),c.getZ(A));for(let A=0;A<l.length;A+=3){let E=[l[A],l[A+1],l[A+2]];E.every(C=>Math.abs(c.getX(C))<t)&&E.some(C=>u(C)>-n)&&h.push(...E)}if(!h.length)throw Error("Missing throat");let f=[...new Set(h)],d=new Map(f.map((A,E)=>[A,E])),p=new ot;for(let[A,E]of Object.entries(a)){let C=new ke(new E.array.constructor(f.length*E.itemSize),E.itemSize,E.normalized);f.forEach((P,N)=>C.copyAt(N,E,P)),p.setAttribute(A,C)}p.setIndex(h.map(A=>d.get(A)));let _=f.map(A=>n?s*re.smoothstep(-u(A),n*.35,n):0),x=[],m=A=>[c.getX(A),c.getY(A),c.getZ(A)].map(E=>Math.round(E*1e5)).join(),y=new Map;if(n){for(let C=0;C<h.length;C+=3)for(let P of h.slice(C,C+3))if(!(u(P)>-n))for(let N of h.slice(C,C+3)){let L=y.get(m(P)),B=O=>(u(O)-u(P))/Math.hypot(c.getX(O)-c.getX(P),c.getY(O)-c.getY(P),c.getZ(O)-c.getZ(P));u(N)>-n&&(L===void 0||B(N)>B(L))&&y.set(m(P),N)}f.forEach((C,P)=>{let N=y.get(m(C));N!==void 0&&x.push([P,C,N,(-n-u(C))/(u(N)-u(C))])});let{skinIndex:A,skinWeight:E}=p.attributes;for(let[C,P,N,L]of x){let B=new Map;for(let[V,k]of[[P,1-L],[N,L]])for(let W=0;W<4;W++){let G=a.skinIndex.getComponent(V,W);B.set(G,(B.get(G)||0)+a.skinWeight.getComponent(V,W)*k)}let O=[...B].sort((V,k)=>k[1]-V[1]).slice(0,4),F=O.reduce((V,[,k])=>V+k,0);for(let V=3,k=1;V>=0;V--){let[W,G]=O[V]||[0,0];A.setComponent(C,V,W),V?(E.setComponent(C,V,G/F),k-=E.getComponent(C,V)):E.setComponent(C,0,k)}}}let b=new kt(p,o.material),{position:T,normal:S}=p.attributes;b.name="mesh_neck",b.frustumCulled=!1,r.add(b),b.bind(o.skeleton,o.bindMatrix),i.addSurface(b),i.strip=()=>{for(let A of[...r.children])A.isSkinnedMesh&&!A.visible&&A.removeFromParent()};let w=r.getObjectByName("mesh_head").geometry.attributes,g=[];f.forEach((A,E)=>{for(let C=0;C<w.position.count;C++)if(Math.abs(w.position.getY(C)-c.getY(A))<1e-5&&Math.hypot(w.position.getX(C)-c.getX(A),w.position.getZ(C)-c.getZ(A))<1e-5){g.push([E,C]);break}});let M=new Map,I=new z,v=new z;f.forEach((A,E)=>{_[E]&&M.set(m(A),[...M.get(m(A))||[],E])});let R=[...M.values()];return b.follow=()=>{f.forEach((A,E)=>{S.copyAt(E,a.normal,A),T.copyAt(E,c,A)});for(let[A,E,C,P]of x)for(let[N,L]of[[T,c],[S,a.normal]])N.setXYZ(A,re.lerp(L.getX(E),L.getX(C),P),re.lerp(L.getY(E),L.getY(C),P),re.lerp(L.getZ(E),L.getZ(C),P));for(let A of R){I.set(0,0,0);for(let E of A)I.add(v.fromBufferAttribute(S,E));I.normalize();for(let E of A)T.setXYZ(E,T.getX(E)-_[E]*I.x,T.getY(E)-_[E]*I.y,T.getZ(E)-_[E]*I.z)}for(let[A,E]of g)S.copyAt(A,w.normal,E);T.needsUpdate=S.needsUpdate=!0,p.computeBoundingBox(),p.computeBoundingSphere()},b}var jb="hs-android/1";var Hm=[{color:12831444,roughness:.34,metalness:.02},{color:2501684,roughness:.68,metalness:.08},{color:3528424,roughness:.4,metalness:0,emissive:1029323,emissiveIntensity:.55}],Gm=1/16e3,Zb="ceramic,joint,accent",El=["Left","Right"],Wm=["Thumb","Index","Middle","Ring","Pinky"],Kb=["Hips","Spine","Spine1","Spine2",...El.flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase",...Wm.flatMap(e=>[1,2,3].map(t=>"Hand"+e+t))].map(e=>i+e))],Jb=/^(chest|waist|pelvis|neck|(Left|Right)(UpperArm|ForeArm|Thigh|Shin|Hand|Foot|(Thumb|Index|Middle|Ring|Pinky)[1-3]))$/,Xm="Spine2,Neck,Head",zm=i=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(i),n=+t.at(-1);if(/^Hand.+[1-3]$/.test(t))return e+(n>1?t.slice(0,-1)+(n-1):"Hand");let s={Spine:"Hips",Spine1:"Spine",Spine2:"Spine1",Shoulder:"Spine2",UpLeg:"Hips",Arm:"Shoulder",ForeArm:"Arm",Hand:"ForeArm",Leg:"UpLeg",Foot:"Leg",ToeBase:"Foot"}[t];return/^(Hips|Spine)/.test(s)?s:e+s},$b=i=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(i);return{Hips:"pelvis",Spine:"waist",Spine1:"waist",Spine2:"chest",Shoulder:"chest"}[t]??e+({Arm:"UpperArm",UpLeg:"Thigh",Leg:"Shin",ToeBase:"Foot",HandThumb1:"Hand"}[t]??t.replace(/^Hand(?=.)/,""))},Lr=(i,e,t)=>Number.isSafeInteger(i)&&i>=e&&i<=t,Ls=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,Tl=(i,e)=>Array.isArray(i)&&i.length>0&&i.length<=e&&i.every(t=>typeof t=="string")&&new Set(i).size===i.length;function Qb(i,{id:e,suffix:t},n){let s=i.subarray(0,131072).indexOf(10);if(s<2)throw Error("Broken android body");let r=JSON.parse(new TextDecoder().decode(i.subarray(0,s)));if(r?.format!==jb||r.id!==e||r.lod!==t||r.bones!==112||n.length!==112)throw Error("Wrong android body");e1(r,n);let o=r.counts.reduce((f,[d,p])=>f+d*15+p*2,0),a=i.slice(s+1);if(a.length<o)throw Error("Incomplete android body");if(a.length>o)throw Error("Broken android body");let c=r.joints.map(f=>n.indexOf(f)),l=0,h=(f,d)=>new f(a.buffer.slice(l,l+=d*f.BYTES_PER_ELEMENT)),u=r.counts.map(([f,d])=>({position:Float32Array.from(h(Int16Array,f*3),p=>p*Gm),index:h(Uint16Array,d),joint:h(Uint8Array,f*4),weight:h(Uint8Array,f*4),blend:h(Uint8Array,f)}));t1(r,u),n1(r,u);for(let f of u)f.joint=f.joint.map(d=>c[d]);return{...r,layers:u}}function e1(i,e){let t=(o,a)=>{throw Error("Wrong android "+o+(a?": "+a:""))};i.unit!==Gm&&t("scale"),(!Tl(i.joints,112)||i.joints.some(o=>!e.includes(o)))&&t("rig"),(!Tl(i.groups,64)||!i.groups.every(o=>Jb.test(o)))&&t("groups"),(!Array.isArray(i.materials)||i.materials.join()!==Zb)&&t("materials"),(!Array.isArray(i.counts)||i.counts.length!==Hm.length||!i.counts.every(o=>Array.isArray(o)&&o.length===2&&Lr(o[0],3,65535)&&Lr(o[1],3,6e5)&&o[1]%3===0))&&t("counts");let{front:n,back:s,reach:r}=i.neck||{};(!Ls(n,1.35,1.6)||!Ls(s,n,n+.05)||!Ls(r,.06,.1))&&t("neck"),(!Array.isArray(i.parts)||!Tl(i.parts.map(o=>o?.name),400))&&t("parts");for(let o of i.parts){let{name:a,side:c,kind:l,joints:h,groups:u,ranges:f,rings:d,pivot:p}=o;(!["plate","ball","sleeve"].includes(l)||!["","Left","Right"].includes(c)||!Tl(h,3)||!Array.isArray(u)||u.length!==2||!u.every(_=>Lr(_,0,i.groups.length-1))||!Array.isArray(f)||!f.length||p!==void 0&&!e.includes(p))&&t("part",a);for(let _ of f){let[x,m]=i.counts[_?.[0]]||[];(!Array.isArray(_)||_.length!==5||!_.every(y=>Lr(y,0,6e5))||!x||_[1]+_[2]>x||_[3]+_[4]>m||_[4]%3)&&t("range",a)}(l==="sleeve"!=!!d||d&&(!Array.isArray(d)||d.length!==2||!Lr(d[0],2,64)||!Lr(d[1],3,128)||f.length!==1))&&t("rings",a)}}function t1(i,e){if(e.some(({joint:r})=>r.some(o=>o>=i.joints.length)))throw Error("Wrong joint");let t=e.map(({blend:r,index:o})=>({points:new Uint8Array(r.length),corners:new Uint8Array(o.length)})),n=new Set;for(let r of i.parts){let o=u=>{throw Error(u+": "+r.name)},a=r.kind!=="sleeve",c=r.joints.map(u=>i.joints.indexOf(u)),l=r.name==="NeckBoot";(c.includes(-1)||(l?a||r.joints.join()!==Xm:r.joints.length!==(a?1:2)||r.joints.includes("Neck")||r.joints.includes("Head")))&&o("Wrong binding"),r.joints.some(u=>/^(Left|Right)/.test(u)&&!u.startsWith(r.side||"-"))&&o("Wrong side");let h=l||r.name==="Collar";r.groups.some((u,f)=>i.groups[u]!==(h?"neck":$b(r.joints[a?0:f])))&&o("Wrong group"),(r.kind==="ball"!=(r.pivot!==void 0)||a&&r.pivot&&zm(r.pivot)!==r.joints[0]||!a&&!l&&zm(r.joints[1])!==r.joints[0])&&o("Wrong neighbour"),r.kind==="plate"&&n.add(r.joints[0]);for(let[u,f,d,p,_]of r.ranges){let{joint:x,weight:m,index:y}=e[u];for(let M=f;M<f+d;M++){t[u].points[M]++&&o("Shared vertex");let I=0;for(let v=M*4;v<M*4+4;v++)I+=m[v],m[v]&&!c.includes(x[v])&&o("Wrong joint");(I!==255||a&&m[M*4]!==255)&&o("Wrong weights")}for(let M=p;M<p+_;M++)(t[u].corners[M]++||y[M]<f||y[M]>=f+d)&&o("Shared triangle");if(a)continue;let[b,T]=r.rings,S=(f+(b-1)*T)*4;(d!==b*T||x[f*4]!==c[0])&&o("Loose sleeve");for(let M=0;M<T*4;M+=4)(m[f*4+M]!==255||x[f*4+M]!==c[0])&&o("Loose sleeve");if(!l){for(let M=0;M<T*4;M+=4)(m[S+M]!==255||x[S+M]!==c[1])&&o("Loose sleeve");continue}let w,g=1;for(let M=0;M<b;M++){w=[0,0,0];for(let I=(f+M*T)*4;I<(f+(M+1)*T)*4;I+=4){let v=[0,0,0];for(let R=I;R<I+4;R++)m[R]&&(v[c.indexOf(x[R])]+=m[R]/255);(v[2]>.85||M===b-1&&v[0]>.85)&&o("Loose throat"),v.forEach((R,A)=>w[A]+=R/T)}(w[0]>g+.05||w[2]>.5)&&o("Loose throat"),g=w[0]}(w[1]<.2||w[0]<.05||w[2]<.02)&&o("Loose throat")}}if(t.some(r=>r.points.includes(0)||r.corners.includes(0)))throw Error("Unnamed geometry");let s=Kb.find(r=>!n.has(r));if(s||!i.parts.some(r=>r.name==="NeckBoot"))throw Error("Missing part: "+(s||"NeckBoot"))}function n1(i,e){let t=r=>{let o=[1/0,1/0,1/0],a=o.map(c=>-c);for(let[c,l,h]of r)for(let u=l*3;u<(l+h)*3;u++){let f=e[c].position[u];o[u%3]=Math.min(o[u%3],f),a[u%3]=Math.max(a[u%3],f)}return[o,a.map((c,l)=>c-o[l])]},[n,s]=t(e.map(({blend:r},o)=>[o,0,r.length]));if(!Ls(n[1],-.02,.02)||!Ls(s[1],1.2,2)||!Ls(s[0],.6,2)||!Ls(s[2],.12,.6))throw Error("Wrong android size");for(let r of i.parts){let[,o]=t(r.ranges),[a,c,l]=o.sort((h,u)=>h-u);if(!(l<.8&&c>.002&&a>5e-4))throw Error("Flat part: "+r.name)}}function i1(i,e,t){let n=i.parts.find(d=>d.name==="NeckBoot"),[s,r]=n.ranges[0],[o,a]=n.rings,{position:c,joint:l,weight:h}=i.layers[s],u=Xm.split(","),f=[];for(let d=r+(o-1)*a;d<r+o*a;d++){let p=1/0,_;for(let[S,w,g]of t)for(let M=0;M<S.count;M++){let I=(S.getX(M)-c[d*3])**2+(S.getY(M)-c[d*3+1])**2+(S.getZ(M)-c[d*3+2])**2;I<p&&(p=I,_=[w,g,M])}let x=[0,0,0],m=[0,0,0],[y,b,T]=_;for(let S=0;S<4;S++)h[d*4+S]&&(x[u.indexOf(e[l[d*4+S]])]+=h[d*4+S]/255),m[Math.max(0,u.indexOf(e[y.getComponent(T,S)]))]+=b.getComponent(T,S);f.push(x.reduce((S,w,g)=>S+Math.abs(w-m[g]),0)/2)}return{mean:f.reduce((d,p)=>d+p,0)/a,worst:Math.max(...f)}}var Ns=(i=0,e=0,t=0)=>new z(i,e,t),af={UpperArm:["Arm","ForeArm"],ForeArm:["ForeArm","Hand"],Thigh:["UpLeg","Leg"],Shin:["Leg","Foot"]},qm=["Spine","Spine1","Spine2"],s1=.045;for(let i of Wm)for(let e of[1,2,3])af[i+e]=["Hand"+i+e,"Hand"+i+(e+1)];var r1=i=>/\d$/.test(i);function o1(i,e){let t=i.model.children.filter(h=>h.isSkinnedMesh&&sf.test(h.name)),n=t[0].skeleton.bones.map(h=>h.name),s={},r=new Map,o={Left:[],Right:[]},a=[];for(let h of El)for(let[u,[f]]of Object.entries(af))s[h+u]=[h+f,[]];let c=new Map(Object.values(s)),l=h=>h.replace(/(Joint|Root|Twist|Tip)$/,"");for(let h of[...t,i.model.getObjectByName("mesh_head")]){let{position:u,skinIndex:f,skinWeight:d}=h.geometry.attributes;for(let p=0;p<u.count;p++){let _={};for(let w=0;w<4;w++){let g=l(n[f.getComponent(p,w)]);_[g]=(_[g]||0)+d.getComponent(p,w)}let x=[u,p],m=u.getY(p),y=Math.abs(u.getX(p));if(m>e.Neck.y-.09&&y<.1&&a.push(x),h.name==="mesh_head")continue;let[b,T]=Object.entries(_).sort((w,g)=>g[1]-w[1])[0];if(T>.6&&c.get(b)?.push(x),h.name.startsWith("mesh_sneakers")&&o[u.getX(p)>0?"Left":"Right"].push(x),["Hips",...qm].reduce((w,g)=>w+(_[g]||0),0)>.5&&y<e.LeftArm.x*1.05&&m<e.LeftArm.y+.02){let w=Math.round(m/s1);r.has(w)||r.set(w,[]),r.get(w).push(x)}}}return{segments:s,shoes:o,neck:a,bands:[...r].filter(([,h])=>h.length>11).sort(([h],[u])=>h-u).map(([,h])=>h)}}var rf=i=>{let e=new De,t={};return i.bones.forEach((n,s)=>{t[n.name]=Ns().setFromMatrixPosition(e.copy(i.boneInverses[s]).invert())}),t},Al=([i,e],t=Ns())=>t.fromBufferAttribute(i,e),of=(i,e)=>{let t=i.sort((s,r)=>r-s),n=Math.max(2,Math.ceil(t.length*e));return t.slice(0,n).reduce((s,r)=>s+r,0)/n};function Vm(i,e){let t=Ns(),n={at:e,ends:{},girth:{},shoes:{},trunk:[]};for(let s of El){for(let[d,[p,_]]of Object.entries(af)){let x=s+d,m=i.segments[x][1],y=e[s+p],b=e[s+_]||y.clone().multiplyScalar(2).sub(e[s+p.slice(0,-1)+2]),T=b.clone().sub(y).normalize(),S=b.distanceTo(y),w=[0,0],g=[0,0],M=0;for(let v of m){let R=Al(v,t).sub(y).dot(T),A=t.addScaledVector(T,-R).length(),E=R>S/2?1:0;M=Math.max(M,R),w[E]+=A,g[E]++}let I=(w[0]+w[1])/m.length;n.girth[x]=[I,...w.map((v,R)=>r1(d)||g[R]<8?I:v/g[R])],n.ends[x]=[y,e[s+_]||y.clone().addScaledVector(T,M)]}let r=e[s+"Foot"],o=e[s+"ToeBase"],a=o.clone().sub(r).setY(0).normalize(),c=Ns(a.z,0,-a.x),l=[],h=[];for(let d of i.shoes[s])Al(d,t),l.push(t.dot(a)),h.push(t.dot(c));n.shoes[s]={along:a,across:c,u:[Math.min(...l),Math.max(...l)],w:[Math.min(...h),Math.max(...h)],y:r.y};let u=[e[s+"HandIndex1"].clone().sub(e[s+"Hand"]),e[s+"HandPinky1"].clone().sub(e[s+"Hand"])],f=["Index1","Middle1","Ring1","Pinky1"].reduce((d,p)=>d+n.girth[s+p][0]/4,0);n[s+"Palm"]=new De().makeBasis(...u,u[0].clone().cross(u[1]).normalize().multiplyScalar(f)).setPosition(e[s+"Hand"])}for(let s of i.bands){let r=[],o=[],a=[],c=0;for(let l of s)Al(l,t),c+=t.y/s.length,r.push(Math.abs(t.x)),o.push(t.z),a.push(-t.z);n.trunk.push([c,of(r,.12),of(o,.12),-of(a,.12)])}return n.neck=i.neck.map(s=>Al(s)),n}var Nr=(i,e,t)=>{let n=1;for(;n<e.length-1&&i>e[n];)n++;let s=(i-e[n-1])/(e[n]-e[n-1]);return t[n-1]+(t[n]-t[n-1])*s};function a1(i,e){let t={},n=m=>[i.at[m],e.at[m]];for(let[m,[y,b]]of Object.entries(i.ends)){let[T,S]=e.ends[m],w=b.clone().sub(y),g=S.clone().sub(T),M=w.length(),I=g.length()/M,[v,R,A]=e.girth[m].map((C,P)=>C/i.girth[m][P]),E=new Ie().setFromUnitVectors(w.normalize(),g.normalize());t[m]=C=>{let P=C.sub(y).dot(w),N=re.lerp(R,A,re.clamp(P/M,0,1));return C.addScaledVector(w,P*(I/N-1)).multiplyScalar(N).applyQuaternion(E).add(T)},t[m].scale=v}for(let m of El){let y=e[m+"Palm"].clone().multiply(i[m+"Palm"].clone().invert());t[m+"Hand"]=w=>w.applyMatrix4(y),t[m+"Hand"].scale=e.girth[m+"Middle1"][0]/i.girth[m+"Middle1"][0];let b=i.shoes[m],T=e.shoes[m],S=(w,[g,M],[I,v])=>I+(w-g)*(v-I)/(M-g);t[m+"Foot"]=w=>{let g=S(w.dot(b.along),b.u,T.u),M=S(w.dot(b.across),b.w,T.w),I=w.y*T.y/b.y;return w.copy(T.along).multiplyScalar(g).addScaledVector(T.across,M).setY(I)}}let s=["LeftUpLeg",...qm,"LeftArm","Neck"].map(n),[r,o]=[0,1].map(m=>s.map(y=>y[m].y)),a=i.trunk.map(m=>m[0]),c=(m,y)=>m.map(b=>b[y]),l=i.trunk.map((m,y)=>e.trunk[y][1]/m[1]),h=[2,3].map(m=>i.trunk.map((y,b)=>e.trunk[b][m]-y[m])),u=c(i.trunk,2),f=c(i.trunk,3),d=m=>re.clamp(m,a[0],a.at(-1)),p=i.at.LeftArm,_=e.at.LeftArm,x=m=>{let y=d(m.y),b=Math.abs(m.x),T=Nr(y,a,u),S=Nr(y,a,f),w=re.smoothstep(b,p.x*.55,p.x*.95)*re.smoothstep(m.y,p.y-.13,p.y-.03),g=re.lerp,M=(m.z-S)/(T-S);return m.set(g(m.x*Nr(y,a,l),m.x+Math.sign(m.x)*(_.x-p.x),w),g(Nr(m.y,r,o),m.y+_.y-p.y,w),g(m.z+g(Nr(y,a,h[1]),Nr(y,a,h[0]),M),m.z+_.z-p.z,w))};return t.chest=t.waist=t.pelvis=x,t.neck=(m,y)=>{for(let[b,T]of y)m.addScaledVector(e.neck[b],T).addScaledVector(i.neck[b],-T);return m},t}function c1(i,e,t=4){let n=[];i.forEach((r,o)=>{let a=r.distanceToSquared(e);(n.length<t||a<n.at(-1)[1])&&(n.push([o,a]),n.sort((c,l)=>c[1]-l[1]),n.length=Math.min(n.length,t))});let s=n.reduce((r,[,o])=>r+1/(o+1e-6),0);return n.map(([r,o])=>[r,1/(o+1e-6)/s])}var Ym=(i,e,t)=>Sl(i,e,t,"android",(n,s,r)=>l1(n,Qb(s,r,n.model.getObjectByName("mesh_body").skeleton.bones.map(o=>o.name))));function l1(i,e){let{model:t}=i,n=t.getObjectByName("mesh_body"),{skeleton:s}=n;i.fit({});let r=i1(e,s.bones.map(S=>S.name),["mesh_head","mesh_body"].map(S=>{let{position:w,skinIndex:g,skinWeight:M}=t.getObjectByName(S).geometry.attributes;return[w,g,M]}));if(r.mean>.2||r.worst>.4)throw Error("Loose throat");let o=o1(i,rf(s)),a=Vm(o,rf(s)),c=e.layers.map((S,w)=>{let g=new ot;g.setAttribute("position",new ke(S.position.slice(),3)),g.setAttribute("normal",new ke(new Float32Array(S.position.length),3)),g.setAttribute("skinIndex",new ke(S.joint,4)),g.setAttribute("skinWeight",new ke(S.weight,4,!0)),g.setIndex(new ke(S.index,1));let M=new kt(g,new _t({name:"android-"+e.materials[w],side:mt,...Hm[w]}));return M.name="mesh_android-"+e.materials[w],M.frustumCulled=!1,M.position.copy(n.position),M.quaternion.copy(n.quaternion),M.scale.copy(n.scale),t.add(M),M.bind(s,n.bindMatrix),i.addSurface(M),M}),{front:l,back:h,reach:u}=e.neck,f=a.at.Neck.z+.01,d=wl(i,(S,w,g)=>w-re.lerp(h,l,re.clamp((g-f)/.1+.5,0,1)),{reach:u}),p=new Map,_=i.fit,x=Ns(),m=Ns(),y=Ns(),b;function T(){let S=Vm(o,rf(s)),w=a1(a,S);for(let g of e.parts){let[M,I]=g.groups.map(v=>w[e.groups[v]]);for(let[v,R,A]of g.ranges){let{position:E,blend:C}=e.layers[v],P=c[v].geometry.attributes.position;for(let N=R;N<R+A;N++){if(x.fromArray(E,N*3),g.pivot)x.sub(a.at[g.pivot]).multiplyScalar(M.scale??1).add(S.at[g.pivot]);else{let L=v*1e6+N;(M===w.neck||I===w.neck)&&!p.has(L)&&p.set(L,c1(a.neck,x));let B=C[N]/255;m.copy(x),B<1&&M(x,p.get(L)),B&&x.lerp(I(m,p.get(L)),B)}P.setXYZ(N,x.x,x.y,x.z)}}}for(let{geometry:g}of c)g.attributes.position.needsUpdate=!0,g.computeVertexNormals(),g.computeBoundingBox(),g.computeBoundingSphere()}i.fit=S=>{let w=JSON.stringify([S,i.portrait]);w!==b&&(b=w,_(S),T(),d.follow())},i.android={shell:e,meshes:c,neck:d}}var h1="hs-clay/1",jm=1/16e3,lf=2e4,u1={name:"white-clay",color:13290701,roughness:.86,metalness:0,side:mt},cf=(i,e,t)=>Number.isSafeInteger(i)&&i>=e&&i<=t,Zm=(i,e)=>Array.isArray(i)&&i.length>0&&i.length<=e&&i.every(t=>typeof t=="string")&&new Set(i).size===i.length,Km=i=>/^(Left|Right)(?!Shoulder|UpLeg)/.exec(i)?.[1];function f1(i,{id:e,suffix:t},n,s){let r=i.subarray(0,16384).indexOf(10),o=y=>{throw Error("Wrong clay "+y)};if(r<2)throw Error("Broken clay body");let a=JSON.parse(new TextDecoder().decode(i.subarray(0,r)));(a?.format!==h1||a.id!==e||a.lod!==t||a.bones!==112||n.length!==112)&&o("body"),(a.unit!==jm||a.step!==lf)&&o("scale"),(!Zm(a.joints,112)||a.joints.some(y=>!n.includes(y)))&&o("rig"),(!Zm(a.controls,64)||a.controls.join()!==s.join())&&o("sliders");let{points:c,corners:l,rim:h,neck:u}=a;(!cf(c,500,2e4)||!cf(l,3e3,12e4)||l%3||!cf(h,20,200))&&o("counts"),Math.abs(u?.at)<.1&&Array.isArray(u.line)&&u.line.length===5&&u.line[0]>1.2&&u.line[0]<1.7&&u.line.slice(1).every(y=>Math.abs(y)<.1)||o("neck");let f=c*3,d=f*2+l*2+c*8+f*2*2*s.length,p=i.slice(r+1);if(p.length<d)throw Error("Incomplete clay body");if(p.length>d)throw Error("Broken clay body");let _=0,x=(y,b)=>new y(p.buffer.slice(_,_+=b*y.BYTES_PER_ELEMENT)),m={...a,position:Float32Array.from(x(Int16Array,f),y=>y*jm),index:x(Uint16Array,l),joint:x(Uint8Array,c*4),weight:x(Uint8Array,c*4),deltas:x(Int16Array,f*2*s.length)};return d1(m),p1(m),m1(m),m.joint=m.joint.map(y=>n.indexOf(a.joints[y])),m}function d1({position:i,index:e,points:t,rim:n}){let s=y=>{throw Error("Wrong clay surface: "+y)},r=new Map,o=Array.from({length:t},(y,b)=>b),a=y=>{for(;o[y]!==y;)y=o[y]=o[o[y]];return y},c=0;for(let y=0;y<e.length;y+=3){let b=[e[y],e[y+1],e[y+2]];(b.some(g=>g>=t)||new Set(b).size<3)&&s("triangle"),b.some(g=>g<n)!==y>=e.length-n*6&&s("collar");for(let g=0;g<3;g++){let M=b[g]*65536+b[(g+1)%3];r.has(M)&&s("direction"),r.set(M,!0),o[a(b[g])]=a(b[(g+1)%3])}let[T,S,w]=b.map(g=>g*3);c+=i[T]*(i[S+1]*i[w+2]-i[S+2]*i[w+1])+i[T+1]*(i[S+2]*i[w]-i[S]*i[w+2])+i[T+2]*(i[S]*i[w+1]-i[S+1]*i[w])}let l=new Map;for(let y of r.keys()){let b=Math.floor(y/65536),T=y%65536;r.has(T*65536+b)||((b>=n||T>=n||l.has(b))&&s("opening"),l.set(b,T))}let h=0,u=0;do u=l.get(u),h++;while(u&&h<=n);(h!==n||l.size!==n)&&s("neck");let f=a(0);for(let y=0;y<t;y++)a(y)!==f&&s("pieces");let d=[1/0,1/0,1/0],p=d.map(y=>-y);i.forEach((y,b)=>{d[b%3]=Math.min(d[b%3],y),p[b%3]=Math.max(p[b%3],y)});let[_,x,m]=p.map((y,b)=>y-d[b]);Math.abs(d[1])<.001&&x>1.2&&x<2&&_>.6&&_<2&&m>.12&&m<.6&&c>.15&&c<1.2||s("size")}function p1({joint:i,weight:e,joints:t,points:n}){let s=a=>{throw Error("Wrong clay weights: "+a)},r=new Set;i.some(a=>a>=t.length)&&s("joint");for(let a=0;a<n;a++){let c=0,l=new Set,h=new Set;for(let u=a*4;u<a*4+4;u++){if(!e[u])continue;c+=e[u];let f=t[i[u]];if(e[u]>127&&r.add(f),e[u]<13)continue;Km(f)&&l.add(Km(f));let d=/Hand(Thumb|Index|Middle|Ring|Pinky)[23]/.exec(f);d&&h.add(d[1])}c!==255&&s("sum"),l.size>1&&s("sides"),h.size>1&&s("fingers")}let o=["Left","Right"].flatMap(a=>["Thumb","Index","Middle","Ring","Pinky"].flatMap(c=>[1,2,3].map(l=>a+"Hand"+c+l))).find(a=>!r.has(a));o&&s(o)}function m1({deltas:i,controls:e,points:t}){let n=t*6,s=.08*lf;e.forEach((r,o)=>{let a=0;for(let c=o*n;c<(o+1)*n;c++)a=Math.max(a,Math.abs(i[c]));if(!a||a>s)throw Error("Wrong clay slider: "+r)})}var g1=({at:i,line:e},t,n)=>e.reduce((s,r,o)=>s+r*Math.cos(o*Math.atan2(t,n-i)),0);function x1({position:i,rim:e},t){let{position:n}=t.attributes,s=t.index.array,r=new z,o=new On,a=new z,c=[new z,new z,new z],l=new z;for(let h=0;h<e;h++)l.add(r.fromArray(i,h*3).divideScalar(e));for(let h=0;h<e;h++){r.fromArray(i,h*3),o.origin.set(l.x,r.y,l.z),o.direction.set(r.x-l.x+1e-5,0,r.z-l.z);let u=o.direction.length();o.direction.normalize();let f=0;for(let d=0;d<s.length;d+=3)c.forEach((p,_)=>p.fromBufferAttribute(n,s[d+_])),o.intersectTriangle(c[0],c[1],c[2],!1,a)&&(f=Math.max(f,a.distanceTo(o.origin)));if(!(f>u-.002&&f<u+.018))throw Error("Loose collar")}}var Jm=(i,e,t)=>Sl(i,e,t,"clay",(n,s,r)=>{let{model:o}=n,a=o.getObjectByName("mesh_body"),{skeleton:c}=a,l=f1(s,r,c.bones.map(w=>w.name),n.sliders),{position:h,deltas:u,rim:f}=l,d=h.length,p=new ot,_=new ke(h.slice(),3);p.setAttribute("position",_),p.setAttribute("normal",new ke(new Float32Array(d),3)),p.setAttribute("skinIndex",new ke(l.joint,4)),p.setAttribute("skinWeight",new ke(l.weight,4,!0)),p.setIndex(new ke(l.index,1));let x=new kt(p,new _t(u1));x.name="mesh_clay",x.frustumCulled=!1,x.position.copy(a.position),x.quaternion.copy(a.quaternion),x.scale.copy(a.scale),o.add(x),x.bind(c,a.bindMatrix),n.addSurface(x),n.fit({});let m=wl(n,(w,g,M)=>g-g1(l.neck,w,M),{reach:.13,end:.012,sunk:.0045});m.follow(),x1(l,m.geometry);let{normal:y}=p.attributes,b=new ot;b.setAttribute("position",_),b.setAttribute("normal",y),b.setIndex(new ke(l.index.subarray(0,-f*6),1)),x.shade=()=>{b.computeVertexNormals();for(let w=0;w<f;w++)y.setXYZ(w,0,1,0)};let T=n.fit,S;n.fit=w=>{let g=JSON.stringify([w,n.portrait]);if(g===S)return;S=g,T(w);let M=[],I=1+(w.height||0)*75e-5,v=_.array;l.controls.forEach((R,A)=>{let E=w[R];E&&M.push([(A*2+ +(E>0))*d,Math.abs(E)/100/lf])});for(let R=0;R<d;R++){let A=h[R];for(let[E,C]of M)A+=u[E+R]*C;v[R]=A*I}_.needsUpdate=!0,m.follow(),x.shade(),p.computeBoundingBox(),p.computeBoundingSphere()},n.clay={shell:l,mesh:x,neck:m}});var hf=.24,$m=.007,Qm=.022;function tg(i,e,t){let{model:n}=i,s=e.geometry,{position:r,normal:o}=s.attributes,a=n.getObjectByName("LeftUpLeg"),c=n.getObjectByName("RightUpLeg");if(!a||!c||!i.seatedPose)return null;let l=i.joints.get("LeftUpLeg")[1],h=i.joints.get("RightUpLeg")[1],u,f,d=0;return p=>{if(!p&&!d)return;let _=Math.min(l.angleTo(a.quaternion),h.angleTo(c.quaternion)),x=p?re.smoothstep(_,.82,1.36):0;if(x!==d){if(!f){u=[r.array.slice(),o.array.slice()];let m=i.seatedPose();try{r.array.set(y1(n,e,t))}finally{m()}en(s),f=[r.array.slice(),o.array.slice()]}d=x;for(let[m,y]of[r,o].entries()){let b=u[m],T=f[m];if(x===0||x===1)y.array.set(x?T:b);else for(let S=0;S<b.length;S++)y.array[S]=b[S]+x*(T[S]-b[S]);y.needsUpdate=!0}}}}var eg=new De;function uf(i,e,t){let{skinIndex:n,skinWeight:s}=i.geometry.attributes,{bones:r,boneInverses:o}=i.skeleton,a=t.elements.fill(0);for(let c=0;c<4;c++){let l=s.getComponent(e,c),h=n.getComponent(e,c);if(l){eg.multiplyMatrices(r[h].matrixWorld,o[h]);for(let u=0;u<16;u++)a[u]+=l*eg.elements[u]}}return t.multiply(i.bindMatrix).premultiply(i.bindMatrixInverse)}function y1(i,e,t){i.updateMatrixWorld(!0);let{position:n,normal:s}=e.geometry.attributes,r=n.array,o=r.slice(),a=e.geometry.index.array,c=1/0;for(let I=1;I<r.length;I+=3)c=Math.min(c,r[I]);let l=new De,h=new z,u=new z,f=[],d=1/0;for(let[I,v]of t){let{position:R,normal:A}=I.geometry.attributes;for(let E of new Set(I.geometry.index.array)){let C=R.getY(E);C>c+(v?hf:0)||C<c-.22||Math.abs(R.getX(E))>.3||(uf(I,E,l),h.fromBufferAttribute(R,E).applyMatrix4(l),u.fromBufferAttribute(A,E).transformDirection(l),f.push(h.x,h.y,h.z,u.x,u.y,u.z),v&&(d=Math.min(d,h.y)))}}let p=new Map,_=[],x=[];for(let I=0;I<n.count;I++){let v=[0,1,2].map(R=>Math.round(r[3*I+R]*2e4)).join();p.has(v)||(p.set(v,p.size),x.push(I)),_[I]=p.get(v)}let m=x.map(()=>new Set);for(let I=0;I<a.length;I++){let v=_[a[I]],R=_[a[I%3===2?I-2:I+1]];v!==R&&(m[v].add(R),m[R].add(v))}let y=x.map(I=>1-re.smoothstep(r[3*I+1]-c,hf*.65,hf)),b=x.flatMap((I,v)=>y[v]?[v]:[]),T=new Float32Array(3*x.length),S=new Float32Array(3*x.length),w=[];for(let I of b)uf(e,x[I],l),h.fromArray(r,3*x[I]).applyMatrix4(l).toArray(T,3*I);function g(I){let v=T[3*I]+S[3*I],R=T[3*I+1]+S[3*I+1],A=T[3*I+2]+S[3*I+2],E=1/0,C=0,P=0;u.set(0,0,0);for(let N of w[I])E=Math.min(E,(v-f[N])**2+(R-f[N+1])**2+(A-f[N+2])**2);for(let N of w[I]){let L=v-f[N],B=R-f[N+1],O=A-f[N+2],F=Math.exp((E-L*L-B*B-O*O)/(Qm*Qm));F<.002||(C+=F,P+=F*(L*f[N+3]+B*f[N+4]+O*f[N+5]),u.x+=F*f[N+3],u.y+=F*f[N+4],u.z+=F*f[N+5])}return u.normalize(),E>.01?1:P/C}function M(I){let v=g(I);if(v<$m)for(let A=0;A<3;A++)S[3*I+A]+=Math.min($m-v,.02)*u.getComponent(A);let R=d+.002-T[3*I+1]-S[3*I+1];R>0&&(S[3*I+1]+=R)}for(let I=0;I<24;I++){if(I%6===0)for(let v of b){let R=T[3*v]+S[3*v],A=T[3*v+1]+S[3*v+1],E=T[3*v+2]+S[3*v+2],C=[],P=.0121;for(let L=0;L<f.length;L+=6)P=Math.min(P,(R-f[L])**2+(A-f[L+1])**2+(E-f[L+2])**2);let N=(Math.sqrt(P)+.03)**2;for(let L=0;L<f.length;L+=6)(R-f[L])**2+(A-f[L+1])**2+(E-f[L+2])**2<N&&C.push(L);w[v]=C}if(I<20){let v=S.slice();for(let R of b)for(let A=0;A<3;A++){let E=0;for(let C of m[R])E+=v[3*C+A];S[3*R+A]=y[R]*(.45*v[3*R+A]+.55*E/m[R].size)}}for(let v of b)M(v)}for(let I=0;I<n.count;I++){let v=_[I];y[v]&&(uf(e,I,l).invert(),h.set(T[3*v]+S[3*v],T[3*v+1]+S[3*v+1],T[3*v+2]+S[3*v+2]).applyMatrix4(l).toArray(o,3*I))}return o}var Rl=(i,e,t,n)=>Math.hypot(i[e]-t[n],i[e+1]-t[n+1],i[e+2]-t[n+2]);function ng({p:i,n:e,index:t}){let n=new Map,s=new Uint16Array(e),r=[];for(let h=0;h<e;h++){let u=[0,1,2].map(f=>Math.round(i[3*h+f]*1e5)).join();n.has(u)||(n.set(u,n.size),r.push(h)),s[h]=n.get(u)}let o=r.map(()=>new Set),a=new Map;for(let h=0;h<t.length;h++){let u=s[t[h]],f=s[t[h%3===2?h-2:h+1]];u!==f&&(o[u].add(f),o[f].add(u),a.delete(f+"/"+u)||a.set(u+"/"+f,[u,f]))}let c=new Map(a.values()),l=[];for(;c.size;){let h=[];for(let u=c.keys().next().value;c.has(u);){let f=c.get(u);c.delete(u),h.push(u),u=f}l.push(h)}return{point:s,first:r,near:o.map(h=>[...h]),loops:l}}function ig(i,e){let t=s=>s.reduce((r,o)=>r+i.p[3*e.first[o]+1],0)/s.length,n=[...e.loops].sort((s,r)=>t(s)-t(r));if(n.length!==4)throw Error("Invalid tank");return{hem:n[0],rims:n.slice(1)}}var _1=.032,M1=.024,v1=5;function sg(i,e){let t=ng(i),{first:n,near:s,point:r}=t,{p:o}=i,a=[],c=new Int8Array(n.length).fill(-1),{hem:l,rims:h}=ig(i,t),u=new Set(l);for(let _ of[l,...h]){let x=_!==l&&_.some(b=>o[3*n[b]]>0)&&_.some(b=>o[3*n[b]]<0)?_1:M1,m=[0];for(let b=0;b<_.length;b++)m.push(m[b]+Rl(o,3*n[_[b]],o,3*n[_[(b+1)%_.length]]));let y=m.pop();_.forEach((b,T)=>{c[b]=0;let S=[],w=0;_.forEach((g,M)=>{let I=Math.abs(m[T]-m[M]),v=Math.min(I,y-I);if(v>3*x)return;let R=m[(M+_.length-1)%_.length],A=M+1<_.length?m[M+1]:y,E=Math.exp(-v*v/(2*x*x))*(A-(M?R:R-y))/2;S.push([g,E]),w+=E});for(let g of S)g[1]/=w;a.push([b,S])})}let f=[];for(let _=1,x=a.map(m=>m[0]);_<v1;_++){let m=[];for(let y of x)for(let b of s[y])c[b]<0&&(c[b]=_,m.push(b));f.push(...x=m)}let d=n.map(()=>[]);r.forEach((_,x)=>d[_].push(x));let p=new Float32Array(3*n.length);return(_,x,m)=>{p.fill(0);let y=(b,T,S=0)=>{let w=0,g=0,M=0;for(let E of d[b])w+=x[3*E],g+=x[3*E+1],M+=x[3*E+2];let I=Math.hypot(w,g,M)||1,v=3*b,R=(p[v]*w+p[v+1]*g+p[v+2]*M)/(I*I),A=R-Math.max(0,R)*S+T*m/I;p[v]-=A*w,p[v+1]-=A*g,p[v+2]-=A*M};for(let[b,T]of a){for(let S=0;S<3;S++){let w=-_[3*n[b]+S];for(let[g,M]of T)w+=M*_[3*n[g]+S];p[3*b+S]=w}y(b,0,1)}for(let b=0;b<14;b++)for(let T of f)for(let S=0;S<3;S++){let w=0;for(let g of s[T])w+=p[3*g+S];p[3*T+S]=w/s[T].length}for(let b of f)y(b,0,1);for(let[b]of a)y(b,u.has(b)?0:e,1);for(let b of[...a.map(T=>T[0]),...f])for(let T of d[b])for(let S=0;S<3;S++)_[3*T+S]+=p[3*b+S]}}var b1=.034,S1=.1;function rg(i,e,t){let n=ng(t),{hem:s,rims:r}=ig(t,n),{p:o,normal:a,n:c}=t,l=x=>x.map(m=>3*n.first[m]),h=r.flatMap(l),u=l(s),f=new Uint8Array(e.n),d=1/0,p=-1/0;for(let x=1;x<o.length;x+=3)d=Math.min(d,o[x]),p=Math.max(p,o[x]);for(let x=0;x<e.n;x++){let m=3*x,y=e.p;if(y[m+1]<d||y[m+1]>p)continue;let b=.03,T=-1;for(let S=0;S<3*c;S+=3){if(Math.abs(o[S+1]-y[m+1])>b)continue;let w=Rl(y,m,o,S);w<b&&(b=w,T=S)}T<0||a[T]*e.normal[m]+a[T+1]*e.normal[m+1]+a[T+2]*e.normal[m+2]<.4||h.some(S=>Rl(y,m,o,S)<b1)||u.some(S=>Rl(y,m,o,S)<S1)||(f[x]=1)}let _=[];for(let x=0;x<i.length;x+=3)(!f[i[x]]||!f[i[x+1]]||!f[i[x+2]])&&_.push(i[x],i[x+1],i[x+2]);return Uint16Array.from(_)}function ff(i,e,t,n="body,base-top,shorts-denim,sneakers-white"){let s=i.subarray(0,4096).indexOf(10),r=()=>{throw Error("Invalid sport outfit")};s<=0&&r();let o=JSON.parse(new TextDecoder().decode(i.subarray(0,s)));(o.version!==1||o.key!==e||o.controls.join()!==t.join()||o.parts.map(p=>p[0]).join()!==n)&&r();let a=s+1;function c(p,_){let x=p.BYTES_PER_ELEMENT*_;(!Number.isSafeInteger(_)||_<=0||a+x>i.length)&&r();let m=new p(Uint8Array.from(i.subarray(a,a+x)).buffer);return a+=x,m}let l=o.covered===void 0?[]:c(Uint16Array,o.covered),h=0,u=o.parts.map(([p,_,x])=>{(!Number.isInteger(_)||_>15e3||x%3)&&r();let m=c(Uint16Array,x),y=c(Float32Array,_*3),b=c(Float32Array,_*3),T=c(Float32Array,_*2),S=c(Uint8Array,_*4),w=c(Uint16Array,_*4);(m.some(M=>M>=_)||S.some(M=>M>=112)||![y,T,b].every(M=>M.every(Number.isFinite)))&&r();for(let M=0;M<w.length;M+=4)w[M]+w[M+1]+w[M+2]+w[M+3]!==65535&&r();let g=h;return h+=y.length,{id:p,n:_,start:g,index:m,p:y,normal:b,uv:T,bone:S,weight:w}}),f=c(Int16Array,2*t.length*h);(a!==i.length||l.length%3||l.some(p=>p>=u[0].n))&&r();let{seam:d}=o;return(!d?.length||d.some(([p,_])=>!Number.isInteger(p)||p<0||p>=u[0].n||!Number.isInteger(_)||_<0))&&r(),{covered:l,parts:u,deltas:f,stride:h,seam:d}}function w1(i,e){let t=i.attributes.position.array,n=i.index.array,s=new Float32Array(t.length),r=new Uint16Array(t.length/3);for(let o=0;o<3;o++){s.fill(0),r.fill(0);for(let a=0;a<n.length;a++){let c=n[a],l=n[a%3===2?a-2:a+1];r[c]++,r[l]++;for(let h=0;h<3;h++)s[c*3+h]+=t[l*3+h],s[l*3+h]+=t[c*3+h]}for(let a=0;a<t.length;a+=3){let c=Math.abs(t[a])/e,l=t[a+1]/e,h=t[a+2]/e;if(!r[a/3]||h<.08||c>.154||l<1.07||l>1.36)continue;let u=.69*re.smoothstep(h,.08,.135)*(1-re.smoothstep(Math.abs(l-1.219),.061,.092))*(1-re.smoothstep(c,.112,.154));for(let f=a;f<a+3;f++)t[f]+=u*(s[f]/r[a/3]-t[f])}}}async function og(i,e,t){let n=e.id+e.suffix,s=i.sliders,{parts:r,covered:o,deltas:a,stride:c,seam:l}=ff(await ci(n+".sport"),n,s),{model:h}=i,u=h.getObjectByName("mesh_body"),f=t.footwear==="bare",d=h.getObjectByName("mesh_sneakers-white"),p=Ni(new _t({side:mt,roughness:.79})),_=Ni(new _t({side:mt,roughness:.83})),x=h.getObjectByName("mesh_head"),m=x.geometry.attributes,y=[u.material,p,_,d.material];if(l.some(([,P])=>P>=m.position.count))throw Error("Wrong head");for(let P of[...h.children])/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|sneakers-)/.test(P.name)&&(P.removeFromParent(),(i.unworn??=new Set).add(P.geometry));let b=r.slice(0,f?3:4),T=[],S=rg(f?r[0].index:o,r[0],r[1]),w=sg(r[1],e.suffix?0:.0015);for(let[P,N]of b.entries()){let{index:L,p:B,normal:O,uv:F,bone:V,weight:k}=N,W=N.geo=new ot;W.setIndex(new ke(P?L:S,1)),W.setAttribute("position",new ke(B.slice(),3)),W.setAttribute("normal",new ke(O.slice(),3)),Cr(W,B,O),W.setAttribute("uv",new ke(F,2)),W.setAttribute("skinIndex",new ke(new Uint16Array(V),4)),W.setAttribute("skinWeight",new ke(k,4,!0));let G=new kt(W,y[P]);G.name="mesh_"+N.id,G.frustumCulled=!1,G.bind(u.skeleton,u.bindMatrix),h.add(G),i.addSurface(G),T.push(G)}let g=i.fit,M=i.applyStyle;i.applyStyle=P=>{M(P),p.color.set(P.shirt||e.color||2452344),_.color.set(P.bottom||2371659)};let I=r[0].geo.attributes,v=r[2].p.reduce((P,N,L)=>L%3===1?Math.min(P,N):P,1/0);for(let[P,N]of l)for(let L of["skinIndex","skinWeight"])for(let B=0;B<4;B++)I[L].setComponent(P,B,m[L].getComponent(N,B));let R=new Map,A=P=>[0,1,2].map(N=>Math.round(m.position.getComponent(P,N)*2e4)).join();for(let[P,N]of l)(R.get(A(N))??R.set(A(N),[]).get(A(N))).push([1,3*P]);for(let P=0;P<m.position.count;P++)R.get(A(P))?.push([0,3*P]);let E=[...R.values()],C;return i.fit=P=>{g(P);let N=JSON.stringify([P,i.portrait]);if(N===C)return;C=N,P=qo(P);let L=[];s.forEach((k,W)=>{let G=P[k];G&&L.push([(2*W+ +(G>0))*c,Math.abs(G)/2e6])});let B=1+(P.height||0)*75e-5;for(let{geo:k,p:W,start:G,normal:j}of b){let Z=k.attributes.position;if(Yo(Z.array,W,a,G,L,B),Z===I.position)for(let[te,Q]of l)Z.copyAt(te,m.position,Q);if(Z===I.position)for(let te=0;te<W.length;te+=3){let Q=W[te],ce=W[te+1],de=W[te+2],oe=Math.sign(Q);if(Math.abs(Q)>.215)continue;let we=(1-re.smoothstep(Math.abs(Q),.107,.137))*(1-re.smoothstep(Math.abs(ce-1.211),.049,.092))*re.smoothstep(de,.046,.103);Z.array[te+2]-=.016*we*B;let Re=ce-v,Ee=re.smoothstep(Re,-.005,.069)*(1-re.smoothstep(Re,.13,.18));Z.array[te]-=.14*(Q-oe*.1)*Ee*B,Z.array[te+2]-=.13*(de-.018)*Ee*B;let Ve=re.smoothstep(Re,.115,.157)*(1-re.smoothstep(Re,.266,.35));Z.array[te]-=.158*Q*Ve*B,Z.array[te+2]-=.173*(de-.012)*Ve*B}if(k===r[1].geo)for(let te=0;te<W.length;te+=3){let Q=re.smoothstep(W[te+1]-v,.21,.28),ce=re.smoothstep(Math.abs(W[te]),.075,.134)*(1-re.smoothstep(Math.abs(W[te+1]-1.2),.065,.12)),de=e.suffix?re.smoothstep(-W[te+2],.03,.06)*re.smoothstep(Math.abs(W[te]),.06,.1)*re.smoothstep(W[te+1],1.18,1.24):0,oe=((e.suffix?.005:.0022)*Q-.01*(1-Q)+ce*.007+de*.004)*B;for(let we=te;we<te+3;we++)Z.array[we]+=j[we]*oe}k===r[1].geo&&wu(Z.array,B,P.support,!0),Z.needsUpdate=!0,en(k),Ii(k),Z===I.position&&es(E,m.normal.array,I.normal.array)}w1(r[1].geo,B),w(r[1].geo.attributes.position.array,r[1].geo.attributes.normal.array,B),Ir(r[1].geo,r[2].geo,B),i.refreshSeat();let[O,F,V]=T;i.seatFit=tg(i,F,[[O,!1],[V,!0]])},i.applyStyle(t),i.fit({}),i}var ss=(i,e,t,n,s,r)=>{i.fillStyle=e,i.fillRect(t,n,s,r)},Tt=(i,e,t,...n)=>{i.strokeStyle=e,i.lineWidth=t,i.beginPath(),n.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.stroke()},Ui=(i,e,...t)=>{i.fillStyle=e,i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()},Ur=(i,e,t,n,s)=>{i.fillStyle=e,i.beginPath(),i.arc(t,n,s,0,7),i.fill()},T1=(i,e,t,n,s)=>Ui(i,e,...Array.from({length:10},(r,o)=>{let a=o*Math.PI/5,c=o%2?s*.42:s;return[t+c*Math.sin(a),n-c*Math.cos(a)]})),df=(i,e,t,n,s)=>{for(let r=0;r<5;r++){let o=r*Math.PI*.4;Ur(i,e,t+s*.62*Math.sin(o),n-s*.62*Math.cos(o),s*.46)}Ur(i,"#f3cf62",t,n,s*.3)},Ko=(i,e,t,n,s,r,o=.055)=>{for(let a=0;a<r;a++)Ur(i,e,t,n+(s-n)*a/(r-1),o)},It="#d9a531",Cl="#4a2f20",Di="#f3f1ea",Dr={color:"#f6f4ee",kind:"fur"},Fr={hero:{label:"Superhero",legs:[[-1,"#17766f"],[.6,"#f0a63a"]],shoes:"#f0a63a",top:{base:"#17766f",sleeve:[[-1,"#17766f"],[.72,"#f0a63a"]],front(i,e){Ui(i,"#5b3a9c",[-1.6,0],[1.6,0],[1.6,.42],[0,1.3],[-1.6,.42]),T1(i,"#ffe9a8",0,.72,.36),Tt(i,"#f0a63a",.07,[-1.6,.42],[0,1.3],[1.6,.42])},back(i){}},extras:[{name:"cape",color:"#6a3fb5",make:i=>i.cape(4.1*i.s)},{name:"belt",color:"#f0a63a",make:i=>i.belt(i.waist,.2*i.s)},{name:"cuff-left",color:"#5b3a9c",make:i=>i.band("Left",.55*i.s,.09*i.s)},{name:"cuff-right",color:"#5b3a9c",make:i=>i.band("Right",.55*i.s,.09*i.s)}]},santa:{label:"Santa",legs:[[-1,"#b3202a"],[.74,"#221d1d"]],shoes:"#221d1d",top:{base:"#b3202a",sleeve:[[-1,"#b3202a"]],front(i,e){ss(i,Di,-.13,0,.26,e),Ko(i,"#2b2323",0,.75,1.5,3)},back(){}},extras:[{name:"coat",color:"#b3202a",make:i=>i.skirt(i.waist,i.hem-.55*i.s,.12)},{name:"hem",...Dr,make:i=>i.hemFur(i.hem-.55*i.s,.12,i.waist)},{name:"belt",color:"#221d1d",kind:"leather",make:i=>i.belt()},{name:"buckle",color:It,kind:"metal",make:i=>i.buckle()},{name:"collar",...Dr,make:i=>i.collar(.13*i.s)},{name:"cuff-left",...Dr,make:i=>i.cuff("Left")},{name:"cuff-right",...Dr,make:i=>i.cuff("Right")},{name:"hat",color:"#b3202a",make:i=>i.droop(i.dome(i.brow+.05*i.s,2.1*i.s,{point:.8}),i.scalp-.1*i.s,.85*i.s)},{name:"hat-fur",...Dr,make:i=>i.headFur(i.brow+.05*i.s,.15*i.s)},{name:"pompom",...Dr,make:i=>{let e=i.brow+2.15*i.s;return i.ball(.85*i.s,e-.527*i.s,i.skull.o.z-.21*i.s,.2*i.s,.14)}}]},pirate:{label:"Pirate",legs:[[-1,"#ded3b8"],[.52,"#33241c"]],shoes:"#33241c",top:{base:"#8f2430",sleeve:[[-1,"#8f2430"],[.76,It],[.79,"#25304f"]],front(i,e){Ui(i,Di,[-.36,0],[.36,0],[.24,e],[-.24,e]),Tt(i,It,.07,[-.42,0],[-.28,e]),Tt(i,It,.07,[.42,0],[.28,e]),Ko(i,It,-.52,.75,2.3,5),Ko(i,It,.52,.75,2.3,5),Tt(i,"#c9c2b2",.03,[0,.4],[0,e]),Tt(i,Cl,.17,[-.9,.25],[.85,2.5])},back(i,e){Tt(i,Cl,.17,[.9,.25],[-.85,2.5]),Tt(i,It,.05,[0,1.2],[0,e])}},extras:[{name:"coat",make:i=>i.skirt(i.waist,i.hem-1.1*i.s,.2,11),draw(i,e,t){i.fillStyle="#8f2430",i.fillRect(0,0,e,t),i.fillStyle=It,i.fillRect(0,t*.93,e,t*.035);for(let n of[0,e-e*.045])i.fillStyle=Di,i.fillRect(n,0,e*.045,t);for(let n of[e*.045,e*.947])i.fillStyle=It,i.fillRect(n,0,e*.008,t)}},{name:"belt",color:Cl,kind:"leather",make:i=>i.belt()},{name:"buckle",color:It,kind:"metal",make:i=>i.buckle()},{name:"hat",color:"#2a2226",make:i=>i.dome(i.brow+.05*i.s,1.05*i.s)},{name:"brim",color:"#2a2226",make:i=>i.brim(i.brow+.06*i.s,.52*i.s,(e,t)=>i.s*t**1.2*(.42-.4*Math.cos(3*e)))},{name:"hat-band",color:It,kind:"metal",make:i=>i.headband(i.brow+.13*i.s,.1*i.s,.035*i.s,.045*i.s)}]},chef:{label:"Chef",legs:[[-1,"#3b3d46"]],shoes:"#26262a",top:{base:Di,sleeve:[[-1,Di],[.8,"#c23b3b"],[.83,Di]],front(i,e){Tt(i,"#c9c6bd",.035,[.42,.3],[.42,e]),Ko(i,"#2f2f36",-.36,.7,2,5,.065),Ko(i,"#2f2f36",.36,.7,2,5,.065),Ui(i,"#c23b3b",[-.33,.2],[.33,.2],[.12,.55],[-.12,.55]),Ui(i,"#a52f30",[-.1,.45],[.1,.45],[.17,.82],[-.17,.82])},back(){}},extras:[{name:"apron",make:i=>i.skirt(i.waist,i.hem-1.2*i.s,.07,10),draw(i,e,t){for(let n=0;n<24;n++)for(let s=0;s<8;s++)i.fillStyle=(n+s)%2?"#f5f2ec":"#c8413f",i.fillRect(n*e/24,s*t/8,e/24+1,t/8+1)}},{name:"belt",color:Di,make:i=>i.belt(i.waist,.16*i.s,.03*i.s)},{name:"hat-band",color:Di,make:i=>i.headband(i.brow+.25*i.s,.42*i.s,.03*i.s,.04*i.s)},{name:"hat",color:"#fbfaf5",make:i=>i.puff(i.brow+.44*i.s,1.05*i.s)}]},knight:{label:"Knight",legs:[[-1,"#8d949e"],[.45,"#c5ccd6"],[.53,"#8d949e"]],shoes:"#8d949e",top:{base:"#8d949e",sleeve:[[-1,"#c5ccd6"],[.22,"#8d949e"],[.47,"#c5ccd6"],[.56,"#8d949e"],[.78,"#c5ccd6"]],front(i,e){Ui(i,"#e9ebee",[-.8,.2],[.8,.2],[.86,e],[-.86,e]),ss(i,"#b72b33",-.13,.75,.26,1.25),ss(i,"#b72b33",-.48,1.05,.96,.26),Tt(i,It,.06,[-.8,.2],[-.86,e]),Tt(i,It,.06,[.8,.2],[.86,e])},back(i,e){Ui(i,"#e9ebee",[-.8,.1],[.8,.1],[.86,e],[-.86,e])}},extras:[{name:"tabard",make:i=>i.skirt(i.waist,i.hem-.85*i.s,.1),draw(i,e,t){i.fillStyle="#e9ebee",i.fillRect(0,0,e,t),i.fillStyle=It,i.fillRect(0,t*.92,e,t*.04)}},{name:"belt",color:Cl,kind:"leather",make:i=>i.belt()},{name:"buckle",color:It,kind:"metal",make:i=>i.buckle()},{name:"helmet",color:"#c3cad4",kind:"metal",make:i=>i.dome(i.brow,.8*i.s)},{name:"helmet-band",color:It,kind:"metal",make:i=>i.headband(i.brow+.05*i.s,.14*i.s,.03*i.s,.045*i.s)},{name:"plume",color:"#b72b33",kind:"fur",make:i=>i.plume(i.brow,.8*i.s)}]},space:{label:"Astronaut",legs:[[-1,"#eef0f2"],[.5,"#e8792c"],[.55,"#eef0f2"]],shoes:"#d5d9de",top:{base:"#eef0f2",sleeve:[[-1,"#eef0f2"],[.3,"#2f78c4"],[.36,"#eef0f2"],[.8,"#e8792c"]],front(i,e){ss(i,"#c9ced5",-.45,1.05,.9,.62),ss(i,"#28344a",-.4,1.1,.8,.52),Ur(i,"#e84e3c",-.23,1.24,.07),Ur(i,"#f2c23a",0,1.24,.07),Ur(i,"#4fc06a",.23,1.24,.07),ss(i,"#7fd3ef",-.28,1.4,.56,.12),Tt(i,"#e8792c",.09,[-.75,.2],[-.62,e]),Tt(i,"#e8792c",.09,[.75,.2],[.62,e])},back(i,e){Tt(i,"#e8792c",.09,[-.75,.2],[-.62,e]),Tt(i,"#e8792c",.09,[.75,.2],[.62,e])}},extras:[{name:"ring",color:"#c3cad4",kind:"metal",make:i=>i.collar(.1*i.s)},{name:"belt",color:"#c9ced5",make:i=>i.belt(i.waist,.2*i.s)},{name:"pack",color:"#dfe3e8",make:i=>i.pack()},{name:"cuff-left",color:"#c3cad4",kind:"metal",make:i=>i.band("Left")},{name:"cuff-right",color:"#c3cad4",kind:"metal",make:i=>i.band("Right")}]},wolf:{label:"Wolf",legs:[[-1,"#6f7b92"],[.8,"#dfe3ea"]],shoes:"#59647a",top:{base:"#6f7b92",sleeve:[[-1,"#6f7b92"],[.82,"#dfe3ea"]],front(i,e){i.fillStyle="#dfe3ea",i.beginPath(),i.ellipse(0,e*.62,.55,e*.42,0,0,7),i.fill()},back(){}},extras:[{name:"collar",color:"#dfe3ea",kind:"fur",make:i=>i.collar(.19*i.s)},{name:"cuff-left",color:"#dfe3ea",kind:"fur",make:i=>i.cuff("Left",.11*i.s)},{name:"cuff-right",color:"#dfe3ea",kind:"fur",make:i=>i.cuff("Right",.11*i.s)},{name:"ears",color:"#6f7b92",kind:"fur",make:i=>i.ears()},{name:"tail",color:"#6f7b92",kind:"fur",make:i=>i.tail()}]},angel:{label:"Angel",legs:[[-1,"#f4f2ec"]],shoes:"#e8dcb4",top:{base:"#f7f5ef",sleeve:[[-1,"#f7f5ef"],[.84,It]],front(i,e){Tt(i,"#8fc3e8",.24,[-.85,.25],[.7,2.6]),Tt(i,It,.05,[-.98,.33],[.57,2.68])},back(i,e){Tt(i,"#8fc3e8",.24,[.85,.25],[-.7,2.6])}},extras:[{name:"robe",make:i=>i.skirt(i.waist,i.hem-1.5*i.s,.2,12),draw(i,e,t){i.fillStyle="#f7f5ef",i.fillRect(0,0,e,t),i.fillStyle=It,i.fillRect(0,t*.93,e,t*.03)}},{name:"belt",color:It,kind:"metal",make:i=>i.belt(i.waist,.12*i.s,.035*i.s)},{name:"wings",make:i=>i.wings(),draw(i,e,t){let n=i.createLinearGradient(0,t,0,0);n.addColorStop(0,"#ffffff"),n.addColorStop(1,"#bcd0ea"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="#a9bdd8",i.lineWidth=5,i.beginPath(),i.moveTo(e/2,0),i.lineTo(e/2,t),i.stroke()}},{name:"halo",color:"#ffd75e",kind:"glow",make:i=>i.halo()}]},kimono:{label:"Kimono",legs:[[-1,"#f1e6e4"]],shoes:"#7c2b45",top:{base:"#c63a6b",sleeve:[[-1,"#c63a6b"]],front(i,e){for(let[t,n]of[[-.75,.8],[.72,1.25],[-.6,1.7]])df(i,"#fbd9e4",t,n,.17);Ui(i,Di,[-.42,0],[.42,0],[0,1.05]),Tt(i,"#f6e3b6",.15,[.42,0],[-.35,1.75]),Tt(i,"#f6e3b6",.15,[-.42,0],[.02,1.05])},back(i,e){for(let[t,n]of[[-.5,.7],[.55,1],[0,1.5]])df(i,"#fbd9e4",t,n,.2)}},extras:[{name:"robe",make:i=>i.skirt(i.waist,i.floor+.6*i.s,.025,14),draw(i,e,t){i.fillStyle="#c63a6b",i.fillRect(0,0,e,t);for(let n=0;n<16;n++)df(i,"#fbd9e4",n*.381966%1*e,t*(.25+.62*(n/16)),t*.055);i.fillStyle="#f6e3b6",i.fillRect(0,t*.96,e,t*.04),i.fillRect(e*.035,0,e*.012,t)}},{name:"obi",color:It,make:i=>i.belt(i.waist+.12*i.s,.62*i.s,.06*i.s)},{name:"cord",color:"#8a2546",make:i=>i.belt(i.waist+.12*i.s,.08*i.s,.1*i.s)},{name:"sleeve-left",color:"#c63a6b",make:i=>i.bell("Left")},{name:"sleeve-right",color:"#c63a6b",make:i=>i.bell("Right")}]},hoodie:{label:"Hoodie",legs:[[-1,"#3a4252"]],shoes:"#eceff2",top:{base:"#e07b2e",sleeve:[[-1,"#e07b2e"],[.86,"#bd6222"]],front(i,e){Ui(i,"#cb6c26",[-.5,e-1.35],[.5,e-1.35],[.74,e-.72],[.74,e-.35],[-.74,e-.35],[-.74,e-.72]),Tt(i,"#b45d20",.03,[-.5,e-1.35],[-.74,e-.72]),Tt(i,"#b45d20",.03,[.5,e-1.35],[.74,e-.72]),Tt(i,"#fbf4ea",.05,[-.17,.42],[-.2,1.15]),Tt(i,"#fbf4ea",.05,[.17,.42],[.2,1.05]),ss(i,"#bd6222",-1.5,e-.2,3,.3)},back(i,e){ss(i,"#bd6222",-1.5,e-.2,3,.3)}},extras:[{name:"hood",color:"#e07b2e",make:i=>i.collar(.2*i.s)}]}};var Pe=40,Jo=re.smoothstep,Ds=re.clamp,A1=/^(Left|Right)(Arm|ForeArm|Hand|Finger|Wrist)/,pf=i=>{let e=Math.sin(i*127.1+3.7)*43758.5453;return e-Math.floor(e)};function E1(i,e){let{bones:t,boneInverses:n}=e.top.skeleton,s=new Map(t.map((f,d)=>[f.name,d])),r=f=>new z().setFromMatrixPosition(n[s.get(f)].clone().invert()),o=t.map(f=>{for(let d=f;d;d=d.parent)if(A1.test(d.name))return d.name.startsWith("Left")?1:-1;return 0}),a=(f,d)=>{let p=0;for(let _=0;_<4;_++)p+=o[f.skinIndex.getComponent(d,_)]*f.skinWeight.getComponent(d,_);return p},c=r("LeftArm").x,l=r("Hips"),h=-1/0,u=1/0;{let f=e.top.geometry.attributes,d=f.position;for(let p=0;p<d.count;p++)Math.abs(a(f,p))<.3&&(h=Math.max(h,d.getY(p)),u=Math.min(u,d.getY(p)))}return{index:s,joint:r,armOf:a,s:c,hips:l,top:h,hem:u,length:(h-u)/c,floor:Math.min(r("LeftToeBase").y,r("LeftFoot").y)}}function $o(i,{o:e,a:t,u:n,v:s},r,o){let a=new Float32Array(Pe),c=new z,l=[0,1,2].map(()=>[0,0,0]);for(let u of i){let f=u.geometry.attributes,d=u.geometry.index.array;for(let p=0;p<d.length;p+=3){let _=0,x=!1;for(let g=0;g<3;g++){let M=d[p+g];c.fromBufferAttribute(f.position,M).sub(e);let I=l[g];I[0]=c.dot(t)-r,I[0]>0&&_++,I[1]=c.dot(n),I[2]=c.dot(s),o&&!o(f,M)&&(x=!0)}if(x||_===0||_===3)continue;let m=[];for(let g=0;g<3;g++){let M=l[g],I=l[(g+1)%3];if(M[0]>0!=I[0]>0){let v=M[0]/(M[0]-I[0]);m.push([M[1]+(I[1]-M[1])*v,M[2]+(I[2]-M[2])*v])}}if(m.length<2)continue;let[[y,b],[T,S]]=m,w=Math.ceil(Math.hypot(T-y,S-b)/.004)+1;for(let g=0;g<=w;g++){let M=y+(T-y)*g/w,I=b+(S-b)*g/w,v=Math.round(Math.atan2(M,I)/(2*Math.PI)*Pe+Pe)%Pe;a[v]=Math.max(a[v],Math.hypot(M,I))}}}let h=a.reduce((u,f)=>u+(f>0),0);if(a.some(u=>u)){let u=Array.from(a);for(let f=0;f<Pe;f++)if(!u[f]){let d=1,p=1;for(;!u[(f-d+Pe)%Pe];)d++;for(;!u[(f+p)%Pe];)p++;a[f]=(u[(f-d+Pe)%Pe]*p+u[(f+p)%Pe]*d)/(d+p)}}return Object.assign(a,{hits:h})}function R1(i,e){let t=i.attributes.position,n=i.index.array,s=a=>[t.getX(a),t.getY(a),t.getZ(a)].map(c=>Math.round(c*1e5)).join(),r=new Map;for(let a=0;a<n.length;a+=3)for(let c=0;c<3;c++){let l=n[a+c],h=n[a+(c+1)%3],u=[s(l),s(h)].sort().join("/");r.set(u,r.has(u)?null:[l,h])}let o=[];for(let a of r.values())if(a){let[c,l]=a.map(h=>[t.getX(h),t.getY(h),t.getZ(h)]);if(e(c)&&e(l))for(let h=0;h<4;h++)o.push(c.map((u,f)=>u+(l[f]-u)*h/4))}return o}var Il=(i,e=1)=>{for(;e--;)i=i.map((t,n)=>Math.max(t,(i[(n+Pe-1)%Pe]+i[(n+1)%Pe])/2));return i};function _n(i,e,{jitter:t=0}={}){let n=[],s=[],r=[],o=e.length,a=Pe+1;for(let[c,[l,h]]of e.entries())for(let u=0;u<=Pe;u++){let f=u%Pe,d=f/Pe*2*Math.PI,p=(typeof h=="number"?h:h[f])*(1+t*(pf(c*Pe+f)-.5)),_=l+t*.02*(pf(c*Pe+f+911)-.5);for(let x of"xyz")n.push(i.o[x]+i.a[x]*_+i.u[x]*p*Math.sin(d)+i.v[x]*p*Math.cos(d));s.push(u/Pe,1-c/(o-1))}for(let c=0;c<o-1;c++)for(let l=0;l<Pe;l++){let h=c*a+l,u=h+1,f=h+a,d=f+1;r.push(h,f,u,u,f,d)}return{p:n,uv:s,index:r}}function ag(i,e,t=0){let n={o:i,a:new z(0,1,0),u:new z(1,0,0),v:new z(0,0,1)};return _n(n,Array.from({length:10},(s,r)=>{let o=Math.PI*r/9;return[e*Math.cos(o),e*Math.sin(o)+1e-4]}),{jitter:t})}var Pl=i=>{let e={p:[],uv:[],index:[]};for(let t of i){let n=e.p.length/3;e.p.push(...t.p),e.uv.push(...t.uv),e.index.push(...t.index.map(s=>s+n))}return e};function cg(i,e){let t=E1(i,e),{s:n,hips:s,joint:r}=t,o=new z(0,1,0),a=new z(1,0,0),c=new z(0,0,1),l=s.z,h={o:new z(0,0,l),a:o,u:a,v:c},u=[e.top,e.bottom].filter(Boolean),f=(v,R)=>Math.abs(t.armOf(v,R))<.35,d=[e.head,e.hair].filter(Boolean),p={o:new z(0,0,r("Head").z+.02*n/.16),a:o,u:a,v:c},_=(v,R=0)=>Il($o(u,h,v,f)).map(A=>A+R),x=v=>{let R=Il($o(d,p,v),2),A=Math.max(R[Pe/4],R[3*Pe/4]);return R.map(E=>Math.min(E,A*1.38))},m=(v,R=0)=>{let A=x(v);if(v>I.brow){let E=x(I.brow);A=A.map((C,P)=>Math.max(C,E[P]))}return A.map(E=>E+R)},y=r("LeftEye").y,b=Math.max(...d.map(v=>{let R=v.geometry.attributes.position,A=-9;for(let E=0;E<R.count;E++)A=Math.max(A,R.getY(E));return A})),T=(v,R,A,E,C)=>_n(v,[[R-E/2,A],[R-E/2,A.map(P=>P+C)],[R+E/2,A.map(P=>P+C)],[R+E/2,A]]),S=(v,R,A,E,C=.12)=>_n(v,Array.from({length:8},(P,N)=>{let L=2*Math.PI*N/7;return[R-E*Math.cos(L),A.map(B=>B+E*.55-E*Math.sin(L)*1)]}),{jitter:C}),w=(v,R)=>{let A=r(v+"ForeArm"),E=R?A.clone().sub(r(v+"Arm")):r(v+"Hand").sub(A),C=E.length();E.normalize();let P=new z(0,0,1).addScaledVector(E,-E.z).normalize(),N=new z().crossVectors(E,P);return{frame:{o:A,a:E,u:N,v:P},long:C,sign:v==="Left"?1:-1}},g=v=>{for(let R of[0,1]){let{frame:A,long:E,sign:C}=w(v,R),P=(O,F)=>t.armOf(O,F)*C>.6,N=O=>Il($o([e.top],A,O,P)),L=R?-.8*E:0,B=R?0:E;for(;B>L&&$o([e.top],A,B,P).hits<.7*Pe;)B-=.03*E;if(B>L||R)return{frame:A,long:E,end:B,ringAt:N,short:!!R}}},M=v=>t.top-v*n,I={...t,at:M,waist:Ds(r("Spine").y,t.hem+.25*n,t.top),eye:y,scalp:b,torso:h,skull:p,belt:(v=I.waist,R=.24*n,A=.05*n)=>({...T(h,v,_(v,.012*n),R,A),rule:"near"}),buckle(v=I.waist,R=.16*n,A=.17*n){let E=_(v)[0]+.075*n,C=l+E,P=.045*n,N=(L,B,O,F)=>({p:[L,O,C,B,O,C,B,F,C,L,F,C],uv:[0,0,1,0,1,1,0,1],index:[0,1,2,0,2,3]});return{...Pl([N(-R,R,v+A-P,v+A),N(-R,R,v-A,v-A+P),N(-R,-R+P,v-A+P,v+A-P),N(R-P,R,v-A+P,v+A-P)]),rule:"near"}},skirt(v,R,A,E=9){let C=[],P=null;for(let N=0;N<E;N++){let L=N/(E-1),B=re.lerp(v,R,L),O=_(B,.055*n),F=C[0]?.[1],V=Il(O,3);F&&(V=V.map((k,W)=>Math.max(k,F[W]+A*(v-B),P[W]))),C.push([B,V]),P=V}return{..._n(h,C.map(([N,L],B)=>[N,L.map((O,F)=>O+.035*n*(B/(E-1))**1.5*Math.sin(F/Pe*2*Math.PI*10))])),rule:"skirt",y0:v,y1:R}},hemFur:(v,R,A,E=.12*n)=>{let C=I.skirt(A,v,R),P=new Float32Array(Pe),N=(Pe+1)*8;for(let L=0;L<Pe;L++)P[L]=Math.hypot(C.p[3*(N+L)],C.p[3*(N+L)+2]-l);return{...S(h,v,P,E),rule:"skirt",y0:A,y1:v}},cuff:(v,R=.13*n)=>{let{frame:A,end:E,ringAt:C}=g(v),P=E-R*.6;return{...S(A,P,C(P),R),rule:"near"}},band:(v,R=.12*n,A=.12*n)=>{let{frame:E,end:C,ringAt:P,short:N}=g(v),L=C-(N?A*.7:R);return{...T(E,L,P(L).map(B=>B+.01*n),A,.035*n),rule:"near"}},bell(v,R=.75*n){let{frame:A,long:E,end:C,ringAt:P}=g(v),N=Math.min(-.1*E,C-.3*E),L=new z(0,-1,0).addScaledVector(A.a,A.a.y).normalize(),B=L.dot(A.u),O=L.dot(A.v),F=[];for(let V=0;V<8;V++){let k=V/7,W=re.lerp(N,C-.02*n,k),G=P(W);F.push([W,G.map((j,Z)=>{let te=Z/Pe*2*Math.PI,Q=Math.max(0,Math.sin(te)*B+Math.cos(te)*O);return j+.03*n+R*k*Q**3+.08*n*k})])}return{..._n(A,F),rule:"near"}},collar(v=.16*n){let R=new z(0,0,r("Neck").z),A=new Float32Array(Pe),E=new Float32Array(Pe),C=new Float32Array(Pe);for(let[F,V,k]of R1(e.top.geometry,W=>Math.abs(W[0])<.8*n&&W[1]>r("Neck").y-.9*n)){let W=Math.round(Math.atan2(F,k-R.z)/(2*Math.PI)*Pe+Pe)%Pe;A[W]+=Math.hypot(F,k-R.z),E[W]+=V,C[W]++}for(let F=0;F<Pe;F++)C[F]&&(A[F]/=C[F],E[F]/=C[F]);let P=F=>{let V=F.slice();for(let k=0;k<Pe;k++)if(!C[k]){let W=1,G=1;for(;!C[(k-W+Pe)%Pe]&&W<Pe;)W++;for(;!C[(k+G)%Pe]&&G<Pe;)G++;V[k]=(F[(k-W+Pe)%Pe]*G+F[(k+G)%Pe]*W)/(W+G)}return V},N=P(A),L=P(E),B=[];for(let F=0;F<8;F++){let V=2*Math.PI*F/7;B.push([-v*.8*Math.cos(V)+v*.25,N.map(k=>k+v*.45-v*.8*Math.sin(V))])}let O=_n({o:R,a:o,u:a,v:c},B,{jitter:.05});for(let F=0;F<B.length;F++)for(let V=0;V<=Pe;V++)O.p[3*(F*(Pe+1)+V)+1]+=(L[(V+Pe-1)%Pe]+2*L[V%Pe]+L[(V+1)%Pe])/4;return{...O,rule:"near"}},cape(v,R=1){let C=[],P=[],N=[],L=e.top.geometry.attributes,B=j=>{let Z=-9,te=0;for(let Q=0;Q<L.position.count;Q++)Math.abs(L.position.getX(Q)-j)<.16*n&&L.position.getY(Q)>Z&&(Z=L.position.getY(Q),te=L.position.getZ(Q));return[Z,te]},O=[...u,e.hair].filter(Boolean),F=j=>{let Z=9;for(let te of O){let Q=te.geometry.attributes;for(let ce=0;ce<Q.position.count;ce++)Math.abs(Q.position.getY(ce)-j)<.12*n&&Math.abs(Q.position.getX(ce))<.9*n&&f(Q,ce)&&(Z=Math.min(Z,Q.position.getZ(ce)))}return Z},V=t.top,k=V-.3*n,W=0,G=Array.from({length:16},(j,Z)=>{if(!Z)return 0;let te=re.lerp(k,k-v,(Z-1)/14),Q=F(te);return W=Z===1?Q:Math.min(W,Q===9?W:Q),W-.07*n});for(let j=0;j<16;j++)for(let Z=0;Z<15;Z++){let te=Z/14*2-1,Q=j?(j-1)/14:0,ce=te*n*(.86+.32*Q)*R;if(j)C.push(ce,k-v*Q-.12*n*te*te*(1-Q),G[j]+.22*n*te*te*(1-Q)-.1*n*Q+.05*n*Q*Math.cos(te*13));else{let[de,oe]=B(ce*.9);C.push(ce*.9,de+.02*n,oe+.05*n)}P.push(Z/14,1-j/15)}for(let j=0;j<15;j++)for(let Z=0;Z<14;Z++){let te=j*15+Z;N.push(te,te+1,te+15,te+1,te+15+1,te+15)}return{p:C,uv:P,index:N,rule:"chest",hinge:{bone:"Spine2",y:k,z:G[1],drop:v}}},tail(v=2.1*n){let R=t.hem+.35*n,A=_(R)[Pe/2],E=new z(0,R,l-A*.92),C=new z(0,-.86,-.5).normalize(),P=a,N=new z().crossVectors(C,P),L=Array.from({length:12},(B,O)=>{let F=O/11;return[F*v,n*(.09+.24*Math.sin(Math.PI*Math.min(1,F*1.02))**.8*(1-.25*F))*(O===11?.05:1)]});return{..._n({o:E,a:C,u:P,v:N},L,{jitter:.08}),rule:"hips",hinge:{bone:"Hips",y:R,z:E.z,drop:v*.86,wag:.22}}},wings(v=2.7*n){let R=[],A=I.back(1.15)-.12*n,E=M(1.05);for(let C of[-1,1])for(let P=0;P<2;P++)for(let N=0;N<9-P;N++){let L=N/(8-P),B=re.lerp(1.12,-1.05,L),O=v*(P?.5:.95)*(1-.42*L),F=.27*n*(P?.9:1.1),V=6,k=[],W=[],G=[],j=C*(.16+.5*(1-L))*n,Z=E+(.7-.95*L)*n,te=Math.cos(B)*C,Q=Math.sin(B);for(let ce=0;ce<=V;ce++){let de=ce/V,oe=F*Math.sin(Math.PI*Math.min(1,.18+de*.82))**.7;for(let we of[-1,0,1])k.push(j+te*O*de-Q*oe*we,Z+Q*O*de+te*oe*we,A-.025*n*N-.3*n*de*de-(P?.1*n:0)-(we?0:.04*n)),W.push(we*.5+.5,de)}for(let ce=0;ce<V;ce++)for(let de=0;de<2;de++){let oe=ce*3+de;G.push(oe,oe+1,oe+3,oe+1,oe+4,oe+3)}R.push({p:k,uv:W,index:G})}return{...Pl(R),rule:"chest"}},back:v=>{let R=$o(u,h,M(v),f);return l-R[Pe/2]},pack(){let v=I.back(1.1),R=M(1.25),A=.55*n,E=.68*n,C=.42*n,P=[[-E,.001],[-E,.93],[-E*.93,1],[E*.93,1],[E,.93],[E,.001]],N=Array.from({length:Pe},(L,B)=>{let O=B/Pe*2*Math.PI,F=Math.sin(O),V=Math.cos(O),k=(Math.abs(F)**5+Math.abs(V)**5)**(-1/5);return Math.hypot(F*k*A,V*k*C/2)});return{..._n({o:new z(0,R,v-C/2+.02*n),a:o,u:a,v:c},P.map(([L,B])=>[L,Float32Array.from(N,O=>O*B)])),rule:"chest"}},brow:y+.27*n,dome(v,R,{shrink:A=0,extra:E=.075*n,point:C=0}={}){let P=m(v,E),N=Math.max(b+.05*n,v+R),L=[[v,P]];for(let B=1;B<=9;B++){let O=B/9,F=v+(N-v)*(C?O:Math.sin(O*Math.PI/2)),V=x(Math.min(F,b-.02*n)).map(W=>W+E),k=C?(1-O)**C:Math.max(0,1-O**2.6)**.5;L.push([F,B===9?1e-4:P.map((W,G)=>F<b-.02*n?Math.max(W*k*(1-A*O),V[G]):W*k)])}return{..._n(p,L),rule:"head",top:N}},headband:(v,R,A=.05*n,E=.03*n)=>({...T(p,v,m(v,E),R,A),rule:"head"}),headFur:(v,R=.13*n)=>({...S(p,v,m(v,0),R),rule:"head"}),brim(v,R,A){let E=m(v,.03*n),C=[];for(let N=0;N<5;N++){let L=N/4;C.push([v,E.map((B,O)=>B+R*L)])}let P=_n(p,C);for(let N=0;N<5;N++)for(let L=0;L<=Pe;L++)P.p[3*(N*(Pe+1)+L)+1]+=A(L/Pe*2*Math.PI,N/4);return{...P,rule:"head"}},puff(v,R){let A=m(v,.03*n),E=[];for(let C=0;C<=10;C++){let P=C/10,N=1+.42*Math.sin(Math.PI*Math.min(1,P*1.05))**.8;E.push([v+R*P,C===10?1e-4:A.map((L,B)=>L*N*(P>.75?Math.sqrt(Math.max(.02,1-((P-.75)/.25)**2)):1)*(1+.045*Math.sin(B/Pe*2*Math.PI*8)*P))])}return{..._n(p,E),rule:"head"}},droop(v,R,A){for(let E=0;E<v.p.length;E+=3){let C=Math.max(0,(v.p[E+1]-R)/(v.top-R));v.p[E]+=A*C*C,v.p[E+1]-=A*.62*C**3,v.p[E+2]-=A*.25*C*C}return v},ball:(v,R,A,E,C=0,P="head")=>({...ag(new z(v,R,A),E,C),rule:P}),ears(){let v=[];for(let R of[-1,1]){let A=b-.16*n,E=new z(R*.38*n,A,p.o.z+.02*n),C=new z(R*.28,1,.05).normalize(),P=new z(1,0,0).addScaledVector(C,-C.x).normalize(),N=new z().crossVectors(P,C);v.push(_n({o:E,a:C,u:P,v:N},Array.from({length:6},(L,B)=>{let O=B/5;return[.55*n*O,Float32Array.from({length:Pe},(F,V)=>{let k=V/Pe*2*Math.PI;return n*(.24*Math.abs(Math.sin(k))+.09)*(1-O)**.75*(Math.cos(k)>0?.75:1)+1e-4})]})))}return{...Pl(v),rule:"head"}},halo(){let v=.62*n,R=.05*n,A={o:new z(0,b+.38*n,p.o.z),a:o,u:a,v:c};return{..._n(A,Array.from({length:9},(E,C)=>{let P=2*Math.PI*C/8;return[R*Math.sin(P),v+R*Math.cos(P)]})),rule:"head"}},plume(v,R){let A=[],E=Math.max(b+.05*n,v+R)-v,C=m(v,.04*n)[Pe/2];for(let P=0;P<9;P++){let N=re.lerp(.5,-1.25,P/8);A.push(ag(new z(0,v+(E+.1*n)*Math.cos(N),p.o.z+(C+.06*n)*Math.sin(N)),.16*n*(1-.3*Math.abs(P/8-.4)),.25))}return{...Pl(A),rule:"head"}}};return I}function C1(i,e,t){let n=i.p.length/3,s=new Uint16Array(4*n),r=new Float32Array(4*n),{index:o}=e,a={head:"Head",chest:"Spine2",hips:"Hips"}[i.rule],c=t.top.geometry.attributes,l=t.bottom?.geometry.attributes;for(let h=0;h<n;h++){let u=i.p[3*h],f=i.p[3*h+1],d=i.p[3*h+2];if(a){s[4*h]=o.get(a),r[4*h]=1;continue}let p=1/0,_,x=0;for(let S of i.rule==="skirt"?[c]:[c,l])if(S)for(let w=0;w<S.position.count;w++){let g=(S.position.getX(w)-u)**2+(S.position.getY(w)-f)**2+(S.position.getZ(w)-d)**2;g<p&&(p=g,_=S,x=w)}let m=new Map,y=(S,w)=>{w>0&&m.set(S,(m.get(S)||0)+w)};if(i.rule==="skirt"){let S=Ds((i.y0-f)/(i.y0-Math.min(i.y1,e.hips.y-.9*e.s)),0,1),w=Jo(d,e.hips.z-.2*e.s,e.hips.z+.35*e.s),g=(.72+.26*w)*Jo(S,.22-.12*w,.95-.4*w),M=Jo(u,-.55*e.s,.55*e.s),I=e.joint("LeftLeg").y,v=.8*Jo(I-f,-.12*e.s,.7*e.s),R=1-Jo(S,0,.3);for(let A=0;A<4;A++)y(_.skinIndex.getComponent(x,A),_.skinWeight.getComponent(x,A)*R);y(o.get("Hips"),(1-R)*(1-g));for(let[A,E]of[["Left",M],["Right",1-M]])y(o.get(A+"UpLeg"),(1-R)*g*E*(1-v)),y(o.get(A+"Leg"),(1-R)*g*E*v)}else for(let S=0;S<4;S++)y(_.skinIndex.getComponent(x,S),_.skinWeight.getComponent(x,S));let b=[...m].sort((S,w)=>w[1]-S[1]).slice(0,4),T=b.reduce((S,[,w])=>S+w,0);b.forEach(([S,w],g)=>{s[4*h+g]=S,r[4*h+g]=w/T})}return[s,r]}var mf=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function I1(i,e,t,n){let s=i.geometry,{position:r,uv:o,normal:a}=s.attributes,c=s.index.array,l=!t.front,h=n>1024?300:150,u=mf(n,n),f=u.getContext("2d"),d=f.createImageData(n,n),p=d.data,_=l?[]:[t.front,t.back||t.front].map(M=>{let I=mf(3*h,Math.ceil(e.length*h)+4),v=I.getContext("2d",{willReadFrequently:!0});return v.fillStyle=t.base,v.fillRect(0,0,I.width,I.height),v.scale(h,h),v.translate(1.5,0),v.lineCap=v.lineJoin="round",M(v,e.length),v.getImageData(0,0,I.width,I.height)}),x=M=>{let I=new Ae(M).getHex();return[I>>16,I>>8&255,I&255]},m=(l?t.legs:t.sleeve).map(([M,I])=>[M,x(I)]),y=M=>{let I=m[0][1];for(let[v,R]of m)M>=v&&(I=R);return I},b=e.joint("LeftFoot").y,T=["Left","Right"].map(M=>{let I=e.joint(M+"Arm"),v=e.joint(M+"Hand").sub(I);return[I,v.divideScalar(v.lengthSq())]}),S=new z,w=Array.from({length:r.count},(M,I)=>{let v=r.getX(I),R=r.getY(I),A=r.getZ(I),E=l?0:e.armOf(s.attributes,I),[C,P]=T[E<0?1:0];return[v,R,a.getZ(I),l?(e.hips.y-R)/(e.hips.y-b):S.set(v,R,A).sub(C).dot(P),Math.abs(E)]});for(let M=0;M<c.length;M+=3){let[I,v,R]=[c[M],c[M+1],c[M+2]],A=o.getX(I)*n,E=o.getY(I)*n,C=o.getX(v)*n,P=o.getY(v)*n,N=o.getX(R)*n,L=o.getY(R)*n,B=(C-A)*(L-E)-(N-A)*(P-E);if(Math.abs(B)<1e-6)continue;let O=2.5*Math.max(Math.hypot(C-A,P-E),Math.hypot(N-C,L-P),Math.hypot(A-N,E-L))/Math.abs(B),F=w[I][2]+w[v][2]+w[R][2]<0?1:0;for(let V=Math.max(0,Math.floor(Math.min(E,P,L))-2);V<=Math.min(n-1,Math.max(E,P,L)+2);V++)for(let k=Math.max(0,Math.floor(Math.min(A,C,N))-2);k<=Math.min(n-1,Math.max(A,C,N)+2);k++){let W=((k+.5-A)*(L-E)-(N-A)*(V+.5-E))/B,G=((C-A)*(V+.5-E)-(k+.5-A)*(P-E))/B,j=1-W-G;if(j<-O||W<-O||G<-O)continue;let Z=4*(V*n+k),te=j>=0&&W>=0&&G>=0;if(p[Z+3]===255&&!te)continue;let Q=oe=>j*w[I][oe]+W*w[v][oe]+G*w[R][oe],ce;if(l||Q(4)>.5)ce=y(Q(3));else{let oe=_[F],we=Ds(Math.round((Q(0)/e.s*(F?-1:1)+1.5)*h),0,oe.width-1),Re=Ds(Math.round((e.top-Q(1))/e.s*h),0,oe.height-1),Ee=4*(Re*oe.width+we);ce=[oe.data[Ee],oe.data[Ee+1],oe.data[Ee+2]]}let de=.965+.05*pf(Z)+.012*((k+V)%4<2?1:-1);for(let oe=0;oe<3;oe++)p[Z+oe]=ce[oe]*de;p[Z+3]=te?255:254}}for(let M=3;M<p.length;M+=4)p[M]=255;f.putImageData(d,0,0);let g=new jn(u);return g.colorSpace=bt,g.flipY=!1,g.anisotropy=4,g}function P1(i,e=512,t=256){let n=mf(e,t),s=n.getContext("2d");i(s,e,t);let r=new jn(n);return r.colorSpace=bt,r.anisotropy=4,r}var L1={cloth:{roughness:.84},fur:{roughness:1},leather:{roughness:.55},metal:{roughness:.32,metalness:.75},glow:{roughness:.5,emissiveIntensity:.8}};function lg(i,e,t,{small:n=!1}={}){let s=cg(i,t),r=[t.top,t.bottom].map(S=>S?.geometry.index),{skeleton:o,bindMatrix:a}=t.top,c=[],l=[],h=n?1024:2048;for(let[S,w]of[[t.top,e.top],[t.bottom,e.legs&&{legs:e.legs}]])if(S&&w){let g=I1(S,s,w,w.front?h:Math.min(h,1024));c.push(g),Object.assign(S.material,{map:g}),S.material.color.set(16777215),w.metal&&Object.assign(S.material,{metalness:w.metal,roughness:.5}),S.material.needsUpdate=!0}t.shoes&&e.shoes&&(t.shoes.material.color.set(e.shoes),t.shoes.material.map=null,t.shoes.material.needsUpdate=!0);let u=e.extras.map(({make:S,color:w,kind:g="cloth",draw:M,name:I})=>{let v=S(s),R=new ot,[A,E]=C1(v,s,t);R.setIndex(v.index),R.setAttribute("position",new ct(v.p,3)),R.setAttribute("uv",new ct(v.uv,2)),R.setAttribute("skinIndex",new ke(A,4)),R.setAttribute("skinWeight",new ke(E,4)),R.setAttribute("normal",new ke(new Float32Array(v.p.length),3));let C=Ni(new _t({side:mt,color:M?"#ffffff":w,...L1[g]}));g==="glow"&&C.emissive.set(w),M&&(C.map=P1(M),c.push(C.map));let P=new kt(R,C);P.name="mesh_costume-"+I,P.frustumCulled=!1,P.bind(o,a);let N={mesh:P,make:S,part:v,rest:Float32Array.from(v.p),swing:v.hinge&&{x:0,z:0,vx:0,vz:0}};return d(N),l.push(P),N}),f=u.find(S=>S.part.rule==="skirt"&&S.part.index.length>Pe*18*3)?.part;if(f){for(let[S,w,g]of[[t.top,-9,f.y0-.1*s.s],[t.bottom,f.y1<s.joint("LeftLeg").y-.5*s.s?f.y1-.15*s.s:f.y1+.2*s.s,9]])if(S){let M=S.geometry,I=M.attributes.position,v=M.index.array,R=[];for(let A=0;A<v.length;A+=3)[0,1,2].every(C=>{let P=I.getY(v[A+C]);return P>w&&P<g&&Math.abs(s.armOf(M.attributes,v[A+C]))<.35})||R.push(v[A],v[A+1],v[A+2]);M.setIndex(new ke(new v.constructor(R),1))}}function d({mesh:S}){en(S.geometry),N1(S.geometry),Ii(S.geometry)}let p=new Ie,_=new Ie,x=new z,m=new z,y=new Map,b=!0,T=S=>(y.has(S)||y.set(S,new Ie().setFromRotationMatrix(new De().extractRotation(o.boneInverses[s.index.get(S)]))),y.get(S));return{meshes:l,textures:c,kit:()=>s,refit(){let S=[t.top,t.bottom].map((w,g)=>{let M=w?.geometry.index;return w?.geometry.setIndex(r[g]),M});s=cg(i,t),y.clear(),b=!0;for(let w of u)w.part=w.make(s),w.rest.set(w.part.p),w.mesh.geometry.attributes.position.array.set(w.rest),w.mesh.geometry.attributes.position.needsUpdate=!0,d(w);[t.top,t.bottom].forEach((w,g)=>w?.geometry.setIndex(S[g]))},flow(S){for(let w of u)if(w.swing){let{hinge:g}=w.part,M=w.swing,I=o.bones[s.index.get(g.bone)];I.updateWorldMatrix(!0,!1),I.getWorldQuaternion(_);let v=I.getWorldScale(m).x;m.setFromMatrixPosition(I.matrixWorld).divideScalar(v),p.copy(_).multiply(T(g.bone)).invert(),x.set(0,-1,0);let R=0;if(S>0&&M.last){let O=m.clone().sub(M.last).divideScalar(S).clampLength(0,3);R=O.length(),x.addScaledVector(O,-.42)}M.air=S>0?(M.air||0)+(R-(M.air||0))*Math.min(1,S*4):0,M.last=(M.last||new z).copy(m),x.applyQuaternion(p);let A=Math.min(.5,.75*M.air)*(.8+.2*Math.sin((M.time||0)*9)),E=Math.max(.15,-x.y),C=Ds(Math.max(0,Math.atan2(-x.z,E))+A,0,1.25),P=Ds(Math.atan2(x.x,E),-.6,.6);if(!(S>0)||S>.2)M.x=C,M.z=P,M.vx=M.vz=0,M.time=0;else{M.time=(M.time||0)+S;let O=g.wag?g.wag*Math.sin(M.time*5):0,F=Math.ceil(S*90),V=S/F;for(let k=0;k<F;k++)M.vx+=((C-M.x)*46-M.vx*7)*V,M.vz+=((P+O-M.z)*46-M.vz*7)*V,M.x+=M.vx*V,M.z+=M.vz*V;M.x=Ds(M.x,-.02,1.3)}if(Math.abs(M.x-(M.sx??9))+Math.abs(M.z-(M.sz??9))<8e-4)continue;M.sx=M.x,M.sz=M.z;let N=w.mesh.geometry.attributes.position,L=N.array,B=w.rest;for(let O=0;O<L.length;O+=3){let F=g.y-B[O+1];if(F<=0){L[O]=B[O],L[O+1]=B[O+1],L[O+2]=B[O+2];continue}let V=Math.min(1,.7+.9*F/g.drop),k=M.x*V,W=M.z*V,G=B[O+2]-g.z,j=F*Math.cos(k),Z=-F*Math.sin(k)+G;L[O]=B[O]+j*Math.sin(W),L[O+1]=g.y-j*Math.cos(W),L[O+2]=g.z+Z}N.needsUpdate=!0,d(w)}},play(S,w,g){let M=S-this.time;M<0&&w>0&&(M+=w),this.time=S,!(g&&M===0&&!b)&&(b=!1,this.flow(g&&M>0&&M<=.2?M:0))},rest(){for(let S of u)S.swing&&(S.mesh.geometry.attributes.position.array.set(S.rest),S.mesh.geometry.attributes.position.needsUpdate=!0,S.swing.sx=9,d(S))},dispose(){for(let S of c)S.dispose();for(let S of l)S.geometry.dispose(),S.material.dispose()}}}function N1(i){let{position:e,normal:t}=i.attributes,n=i.userData.twins??=(()=>{let s=new Map,r=[];for(let o=0;o<e.count;o++){let a=[e.getX(o),e.getY(o),e.getZ(o)].map(c=>Math.round(c*2e5)).join();s.has(a)?r.push([s.get(a),o]):s.set(a,o)}return r})();for(let[s,r]of n){let o=t.getX(s)+t.getX(r),a=t.getY(s)+t.getY(r),c=t.getZ(s)+t.getZ(r),l=Math.hypot(o,a,c)||1;t.setXYZ(s,o/l,a/l,c/l)}for(let[s,r]of n)t.setXYZ(r,t.getX(s),t.getY(s),t.getZ(s));t.needsUpdate=!0}var D1="body,sweater-print,jeans-straight,sneakers-white";async function hg(i,e,t){let n=e.id+e.suffix,s=i.sliders,{model:r}=i,{parts:o,deltas:a,stride:c,seam:l}=ff(await ci(n+".costume"),n,s,D1),h=r.getObjectByName("mesh_body"),u=r.getObjectByName("mesh_head").geometry.attributes;if(l.some(([,R])=>R>=u.position.count))throw Error("Wrong head");for(let R of[...r.children])/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-|sneakers-)/.test(R.name)&&(R.removeFromParent(),(i.unworn??=new Set).add(R.geometry));let f=R=>Ni(new _t({side:mt,roughness:R})),d=[h.material,f(.84),f(.86),f(.6)],p=o.map((R,A)=>{let E=R.geo=new ot,{index:C,p:P,normal:N,uv:L,bone:B,weight:O}=R;E.setIndex(new ke(C,1)),E.setAttribute("position",new ke(P.slice(),3)),E.setAttribute("normal",new ke(N.slice(),3)),Cr(E,P,N),E.setAttribute("uv",new ke(L,2)),E.setAttribute("skinIndex",new ke(new Uint16Array(B),4)),E.setAttribute("skinWeight",new ke(O,4,!0));let F=new kt(E,d[A]);return F.name="mesh_"+R.id,F.frustumCulled=!1,F.bind(h.skeleton,h.bindMatrix),r.add(F),i.addSurface(F),F}),[_,x,m,y]=p,b=_.geometry.attributes;for(let[R,A]of l)for(let E of["skinIndex","skinWeight"])for(let C=0;C<4;C++)b[E].setComponent(R,C,u[E].getComponent(A,C));let T=R=>[0,1,2].map(A=>Math.round(u.position.getComponent(R,A)*2e4)).join(),S=new Map;for(let[R,A]of l)(S.get(T(A))??S.set(T(A),[]).get(T(A))).push([1,3*R]);for(let R=0;R<u.position.count;R++)S.get(T(R))?.push([0,3*R]);let w=[...S.values()],g=i.fit,M=i.dispose,I,v;i.fit=R=>{g(R);let A=JSON.stringify([R,i.portrait]);if(A===I)return;I=A,R=qo(R);let E=[],C=1+(R.height||0)*75e-5;s.forEach((P,N)=>{let L=R[P];L&&E.push([(2*N+ +(L>0))*c,Math.abs(L)/2e6])});for(let{geo:P,p:N,start:L}of o){let B=P.attributes.position;if(Yo(B.array,N,a,L,E,C),B===b.position)for(let[O,F]of l)B.copyAt(O,u.position,F);B.needsUpdate=!0,en(P),Ii(P),B===b.position&&es(w,u.normal.array,b.normal.array)}Ir(x.geometry,m.geometry,C),v?.refit(),i.refreshSeat()},i.fit({}),v=lg(i,Fr[t],{top:x,bottom:m,shoes:y,body:_,head:r.getObjectByName("mesh_head"),hair:r.children.find(R=>R.name.startsWith("mesh_hair-"))},{small:!!e.suffix});for(let R of v.meshes)r.add(R),i.addSurface(R);return i.costume=v,i.dispose=()=>{for(let R of v.textures)R.dispose();M()},i}function U1(i,e,t,n,s,{gap:r=.0015,deep:o=.016}={}){let a=(m,y)=>new z(m[3*y],m[3*y+1],m[3*y+2]),c=new On,l=new z,h=[];for(let m=0;m<n.length;m+=3){let y=[0,1,2].map(T=>a(t,n[m+T])),b=y[0].clone().add(y[1]).add(y[2]).divideScalar(3);h.push({t:y,mid:b,size:Math.max(...y.map(T=>T.distanceTo(b)))+.03})}let u=({x:m,y,z:b})=>{let T=y-s.y,S=Math.abs(m-s.x)<.078;return T>.025||S&&(T>.008||T>-.055&&b<s.z-.012)},f=new Map,d=m=>{let y=m.toArray().map(T=>Math.round(T*1e5)).join();if(f.has(y))return f.get(y);let b=null;if(u(m)){c.direction.copy(m).sub(s).normalize(),c.origin.copy(m).addScaledVector(c.direction,-o);for(let{t:T,mid:S,size:w}of h){if(S.distanceToSquared(m)>w*w||!c.intersectTriangle(...T,!1,l))continue;let g=l.distanceTo(c.origin)-o;g<.03&&(b===null||g>b)&&(b=g)}}return f.set(y,b),b},p=new Map,_=m=>[0,1,2].map(y=>Math.round(i[3*m+y]*1e5)).join();for(let m=0;m<e.length;m+=3){let y=[e[m],e[m+1],e[m+2]],[b,T,S]=y.map(g=>a(i,g)),w=0;for(let g of[b,T,S,b.clone().lerp(T,.5),T.clone().lerp(S,.5),S.clone().lerp(b,.5),b.clone().add(T).add(S).divideScalar(3)]){let M=d(g);M!==null&&(w=Math.max(w,r-M))}w&&y.forEach((g,M)=>{d([b,T,S][M])!==null&&p.set(_(g),Math.max(p.get(_(g))||0,w))})}let x=new Float32Array(i.length);for(let m=0;m<i.length/3;m++){let y=p.get(_(m));if(!y)continue;let b=a(i,m).sub(s).normalize().multiplyScalar(-y);x.set(b.toArray(),3*m)}return x}function ug(i,e){if(!e?.suffix||e.family!=="male"||!i.moveParts)return;let t=a=>i.model.children.find(c=>c.name.startsWith(a))?.geometry,n=t("mesh_head"),s=t("mesh_hair-short"),r=t("mesh_eyes");if(!n||!s||!r)return;let o=r.boundingBox.getCenter(new z);o.x=0,o.z-=.09,i.moveParts({head:U1(n.attributes.position.array,n.index.array,s.attributes.position.array,s.index.array,o)})}var fg=["jaw","nose","mouth","eyes","brows","lips"],Ll=["skin","hair","brow","iris"];function Nl(i){if(![i?.width,i?.length].every(t=>Number.isFinite(t)&&Math.abs(t)<=.065))throw Error("Invalid portrait");let e={width:i.width,length:i.length};for(let t of fg)if(Object.hasOwn(i,t)){if(!Number.isFinite(i[t])||Math.abs(i[t])>1)throw Error("Invalid face measurement");e[t]=i[t]}for(let t of Ll)if(Object.hasOwn(i,t)){if(typeof i[t]!="string"||!/^#[a-f0-9]{6}$/i.test(i[t]))throw Error("Invalid portrait color");e[t]=i[t]}return e}var Fi=(i,e,t)=>Math.min(t,Math.max(e,i)),Qe=(i,e,t)=>{let n=Fi((t-i)/(e-i),0,1);return n*n*(3-2*n)},Us=(i,e)=>Math.exp(-i*i-e*e);var dg=(i,e)=>Object.fromEntries(Object.entries(i).map(([t,n])=>[t,Array.isArray(n)?n.map(s=>s*e):n*e])),O1=i=>[(1-i)**3/6,(4-6*i*i+3*i**3)/6,(1+3*i+3*i*i-3*i**3)/6,i**3/6],gf=(i,e,t,n)=>{let s=Fi((i-e)/t,0,n-1),r=Math.floor(s);return O1(s-r).map((o,a)=>[Fi(r+a-1,0,n-1),o])};function B1(i){let e=[];for(let t=0;t<13;t++)for(let n=0;n<6;n++)for(let s=0;s<5;s++){let r=n*18,o=s*43-43,a=t*15.75-81.9,c=Qe(15,70,r),l=Qe(-45,80,o),h=c*i.arc[t]*(.12+.88*l),u=i.arc[t]*.19*Us((a-30)/32,(r-48)/26)*l;e.push([h,u])}return(t,n,s)=>{let r=0,o=0,a=gf(Math.abs(t),0,18,6),c=gf(n,-81.9,15.75,13),l=gf(s,-43,43,5);for(let[h,u]of a)for(let[f,d]of c)for(let[p,_]of l){let[x,m]=e[(f*6+h)*5+p],y=u*d*_;r+=x*y,o+=m*y}return[Math.sign(t)*r,o]}}function pg(i){let e=B1(i);return(t,n,s,r)=>{let o=Math.abs(t),a=Math.sign(t);if(n>=115||s<-44)return[0,0,0];let c=(1-Qe(98,115,n))*Qe(12,80,s),[l,h]=e(t,n,s),u=Qe(80,122,s),f=Us((n-72)/16,t/34),d=Us((n-38)/15,t/22),p=Us(n/13,(o-32)/24),_=Us((n+13)/13,(o-32)/25),x=1-.96*Us(n/11,(o-32)/19),m=Qe(16,45,n),y=1-Qe(105,115,n),b=y*Qe(-44,-5,s)*(1-Qe(72,105,n)*(1-c)),T=Us((n-95)/21,o/48),S=r.startsWith("mesh_brows"),w=l*b*x;w+=u*(i.nose*t/14*d*1.22+i.mouth*t/23*f*1.45+i.eye*a*(o-32)/13*p*1.24);let g=(i.noseY*d+i.lipY*f+i.lips*(n-72)/10*f*1.2)*m*u;g+=u*p*(i.tilt*(o-32)/15+i.lid*Math.tanh(n/4)),g+=(i.brow+i.arch*(1-2*Fi(Math.abs(o-34)/20,0,1)))*(S?1:_*.23*Qe(2,12,-n))*u,g+=i.chin*Qe(71,99,n)*c*(1-.22*Qe(26,58,o));let M=h*b*x+i.tip*.45*T*c;return[w,g*y,M]}}function xf(i,e=2){return .001*Fi(e,0,6)*Qe(.054,.099,i)}function mg(i,e,t){let n=i.attributes.position;for(let s=0;s<n.count;s++)n.setY(s,n.getY(s)+xf(n.getY(s)-e,t));n.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}function gg(i,e,t,n){let{position:s,skinIndex:r,skinWeight:o}=i.geometry.attributes,a=i.skeleton.bones.findIndex(x=>x.name==="Head"),c=i.skeleton.bones.findIndex(x=>x.name==="Neck"),l=i.skeleton.bones.findIndex(x=>x.name==="Spine2"),{center:h,spread:u,crown:f,length:d,pulled:p}=t,_=e.eye;for(let x=0;x<s.count;x++){let m=s.getX(x),y=s.getZ(x),b=s.getY(x),T=_-b,S=Qe(-.032,-.096,T),w=Qe(-.075,.012,T),g=!p&&d<.39,M=g?Qe(0,.1,T):0,I=1-.19*M*Qe(.075,.14,T),v=p?Qe(-.012,-.055,T):0,R=m*(1+(u-1)*w*(p?.22:.85)+.046*v)*I+h*w,A=y+(y-.04)*(.022*S+.015*w)+M*.027*Qe(-.042,.05,y),E=g?Qe(d-.075,d+.02,T)*Qe(.24,.17,d):0,C=R*(1-.1*E),P=A+E*.16*Math.max(0,-.02-A);if(s.setXYZ(x,re.lerp(m,C,n),b+n*(f*S+xf(-T,t.lift)-.008*v*Qe(.065,.108,y)),re.lerp(y,P,n)),n>0&&g){let N=_-s.getY(x),L=Qe(.069,.205,N),B=Qe(.155,.285,N),O=Qe(.15,.23,d),F=[0,0,0];for(let k=0;k<4;k++){let W=r.getComponent(x,k);F[W===a?0:W===c?1:2]+=o.getComponent(x,k)}let V=[1-L,L*(1-B),L*B].map((k,W)=>re.lerp(k,F[W],O));r.setXYZW(x,a,c,l,0),o.setXYZW(x,...V,0)}}for(let x of[s,r,o])x.needsUpdate=!0;!p&&d<.39&&z1(i,_,d),i.geometry.computeBoundingSphere(),i.geometry.computeBoundingBox()}function xg(i,e,t){if(e.cover<.1&&!e.pulled)return;let n=new ot,s=[],r=[],o=[],a=[],c=[],l=i.model.getObjectByName("mesh_head"),h=l.skeleton,u=h.bones.findIndex(m=>m.name==="Head"),f=72,d=()=>(f=1664525*f+1013904223>>>0)/4294967296,p=e.cover<.1?0:260;for(let m=0;m<p;m++){let y=(m+d())/p,b=Math.floor(32*y),T=32*y-b,S=re.lerp(e.fringe[b],e.fringe[b+1],T);if(S<-.94)continue;let w=(y-.5)*(e.pulled?.132:.116),g=Fi(-S*.065-.003+.009*d(),.01,.06),M=(d()-.5)*.004+.003*Math.sin(16*y),I=(21e-5+d()*88e-5)*(.72+.4*e.cover),v=.6+d()*.9,R=d()*.003;for(let A=0;A<=12;A++){let E=A/12,C=e.pulled?.111:.094,P=C+(g-C)*E,N=w*(.61+.39*Math.sin(E*1.57))+M*Math.sin(E*3.14)+e.center*(1-E),L=.141+(e.pulled?.004:0)-.036*(N/.068)**2-.034*((P-.028)/.07)**2+.003*Math.sin(E*3.14)+R,B=I*(.27+.73*Math.sin(E*2.75))*(1-.96*Qe(.56,1,E)),O=s.length/3;for(let F of[-1,1])s.push(N+F*B,i.eye+P+xf(P,e.lift),L-F*B*.25),o.push(v,v,v),a.push(u,0,0,0),c.push(1,0,0,0);A&&r.push(O-2,O,O-1,O-1,O,O+1)}}if(e.pulled)for(let[m,y]of e.curtains.entries()){if(!y)continue;let b=m?1:-1,T=h.bones.findIndex(g=>g.name==="Neck"),S=h.bones.findIndex(g=>g.name==="Spine2"),w=Math.ceil(150*Fi((y-.04)/.05,.28,1));for(let g=0;g<w;g++){let M=d()*6.28,I=d(),v=.55+d()*.65,R=Fi(e.lower*.08,.113,.204)*(.92+.2*d()),A=38e-5+72e-5*d(),E=.012*d(),C=.054+.019*I;for(let P=0;P<=18;P++){let N=P/18,L=-.042+(.042+R)*N,B=Qe(-.015,.098,L),O=b*(C+(y*(.54+.55*I)-C)*B+.002*Math.sin(N*6+M)),F=i.eye-L,V=.013-E-.033*Qe(-.046,.034,L)-.042*Qe(.07,.19,L)+.002*Math.sin(M+N*7),k=A*(1-.97*Qe(.65,1,N)),W=Qe(.043,.14,L),G=Qe(.105,.19,L),j=s.length/3;for(let Z of[-1,1])s.push(O+Z*k,F,V+Z*k*Math.sin(M)),o.push(v,v,v),a.push(u,T,S,0),c.push(1-W,W*(1-G),W*G,0);P&&r.push(j-2,j,j-1,j-1,j,j+1)}}}if(!r.length)return;for(let[m,y,b]of[["position",s,3],["color",o,3],["skinWeight",c,4]])n.setAttribute(m,new ct(y,b));n.setAttribute("skinIndex",new Ki(a,4)),n.setIndex(r),n.computeVertexNormals();let _=Ml(new _t({color:t.color.clone().multiplyScalar(.46),vertexColors:!0,side:mt})),x=new kt(n,_);return x.name="mesh_fringe",x.frustumCulled=!1,i.model.add(x),x.bind(h,l.bindMatrix),x}function z1(i,e,t){let n=i.geometry,s=n.attributes,r=n.index.array,o=Object.keys(s),a=Object.fromEntries(o.map(p=>[p,[]])),c=new Map,l=[],h=[],u=Array.from({length:s.position.count},(p,_)=>{let x=s.position.getX(_),m=s.position.getZ(_),y=Math.atan2(x,-m-.02),b=(S,w)=>{let g=y*S/Math.PI+w;return Math.abs(2*(g-Math.floor(g))-1)},T=.02*b(7,20.3)+.012*b(17,40.7)+.006*Math.sin(5*y+1)+.0017*Math.sin(295*x+47*m);return s.position.getY(_)-e+t+.01*Qe(.006,.094,m)-.009*Qe(.06,.112,Math.abs(x))-T+.012});function f(p,_=p){p>_&&([p,_]=[_,p]);let x=p===_?0:u[p]/(u[p]-u[_]);x<1e-6?_=p:x>.999999&&(p=_);let m=p*s.position.count+_;if(c.has(m))return c.get(m);let y=c.size;for(let b of o){let T=s[b];for(let S=0;S<T.itemSize;S++)a[b].push(b==="skinIndex"?T.getComponent(p,S):re.lerp(T.getComponent(p,S),T.getComponent(_,S),x))}return h.push([p,_,x]),c.set(m,y),y}for(let p=0;p<r.length;p+=3){let _=[];for(let x=0;x<3;x++){let m=r[p+x],y=r[p+(x+1)%3];u[m]>=0&&_.push(f(m)),u[m]>=0!=u[y]>=0&&_.push(f(m,y))}for(let x=2;x<_.length;x++)new Set([_[0],_[x-1],_[x]]).size===3&&l.push(_[0],_[x-1],_[x])}let d=new ot;for(let p of o){let _=s[p];d.setAttribute(p,_.normalized?new ct(a[p],_.itemSize):new ke(new _.array.constructor(a[p]),_.itemSize))}d.setIndex(l),d.normalizeNormals(),i.geometry=d,i.normalizeSkinWeights(),i.trimmed={source:n,follow(){for(let p of["position","normal"]){let _=d.attributes[p];_&&h.forEach(([x,m,y],b)=>{for(let T=0;T<3;T++)_.setComponent(b,T,re.lerp(s[p].getComponent(x,T),s[p].getComponent(m,T),y))})}d.normalizeNormals()}}}var ui=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),yf=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));var yg=i=>.2126*i[0]+.7152*i[1]+.0722*i[2];var Mn=(i,e,t)=>i+(e-i)*t,_f={skin:{gain:[1.299,1.393,1.492],gloss:[.0142,.008,.0071]},upper:{gain:[1.726,1.696,1.649],gloss:[.0028,.0023,.0018]},lower:{gain:[1.11,1.148,1.183],gloss:[.0117,.0115,.0101]}};function Mf(i,{gain:e,gloss:t}){let n=new Ae(...i.map(s=>s/255)).convertSRGBToLinear().toArray();return new Ae(...n.map((s,r)=>Math.max(0,e[r]*s-t[r]))).convertLinearToSRGB().toArray().map(s=>255*s)}function Fs(i){return i=ui(i),i*i*(3-2*i)}function _g(i,e,t){if(!i)return 0;let{n,values:s}=i,r=(e+1)*(n-1)*.5,o=(t+1)*(n-1)*.5,a=Math.floor(r),c=Math.floor(o),l=c*n+a;return a<0||c<0||a>=n-1||c>=n-1?0:Mn(Mn(s[l],s[l+1],r-a),Mn(s[l+n],s[l+n+1],r-a),o-c)}function Mg({skin:i},e){let t=Mf(i,_f.skin),n=Math.min(1,251/Math.max(...t)),s=[237,191,166].map((r,o)=>{let a=ui(t[o]*n/r,.08,1.55);return Uint8ClampedArray.from({length:256},(c,l)=>{let h=l*a;return h<241?h:241+14*(1-Math.exp((241-h)/14))})});return{full:s,exposure:n,table:e===1?s:s.map(r=>r.map((o,a)=>Mn(a,o,e)))}}function V1(i,e,t,n,s){if(e!==2048||t!==2048)throw Error("Unrecognized A06 skin map");let{amount:r,makeup:o,detail:a,patches:c}=s,l=n.skin,{full:h,table:u,exposure:f}=Mg(n,r),d={upper:Mf(n.upper,_f.upper),lower:Mf(n.lower,_f.lower)},p=4*(1010*e+1716+114),_=260,x=r>0&&r<1?new Uint8ClampedArray(97*_):null;if(x)for(let y=0;y<97;y++){let b=p+y*e*4;x.set(i.subarray(b,b+_),y*_)}let m=new Uint8ClampedArray(2);for(let y=0;y<i.length;y+=4)i[y]=u[0][i[y]],i[y+1]=u[1][i[y+1]],i[y+2]=u[2][i[y+2]];for(let y=-166;y<=166;y++)for(let b=-152;b<=181;b++){let g=function(M,I,v,R){let A=Fs(1-v*v-R*R);if(!A)return;let E=_g(c[M],v,R)*a*1.65;for(let C=0;C<3;C++)i[T+C]+=A*(E+r*ui(n[I][C]-l[C],-55,55))},T=4*((1058-y)*e+1716+b),S=Math.abs(y),w=y<0?"left":"right";if(b>28&&g(w,"cheek",(S-99)/67,(b-78)/50),b<-25&&g("forehead","forehead",y/120,(b+88)/62),S<28&&b>0&&g("nose","nose",y/27,(b-47)/44),b>=114&&b<179&&S<49){let M=S/48,I=140+1.5*M,v=b<I,R=v?17+5*Math.exp(-(((S-12)/10)**2)):33,A=Fs((1-(M*M+((b-I)/R)**2))/.48);if(!A)continue;let E=v?"upper":"lower",C=n[E],P=v?[189,97,86]:[215,123,110],N=_g(c[E],y/42,(b-I+(v?9:-13))/(v?9:13))*a;for(let L=0;L<3;L++){let B=d[E][L]*f-h[L][P[L]],O=(C[L]-yg(C))*.32-7,F=N+o*O;if(x){let V=x[(48-y)*_+4*(b-114)+L];m[0]=V+A*F,m[1]=h[L][V]+A*(B*.82+F),i[T+L]=Mn(m[0],m[1],r)}else i[T+L]+=A*(r*B*.82+F)}}if(o&&S>31&&S<125&&b<8&&b>-39){let M=(S-78)/41,I=b+6-10*M*M+2*M,v=Fs((1-M*M)/.27)*Fs(1-Math.abs(I)/4),R=Fs(1-M*M-((I+10)/18)**2);for(let A=0;A<3;A++){let E=ui(n.shadow[A]-l[A],-100,0);i[T+A]=Mn(i[T+A]+E*.54*R*o,n.liner[A],.78*v*o)}}}}function H1(i,e,t,n,{amount:s}){if(e!==512||t!==512)throw Error("Unrecognized A06 iris map");for(let[r,o]of[[360.5,152.5],[147.5,363.5]])for(let a=-58;a<=58;a++)for(let c=-58;c<=58;c++){let l=Math.hypot(a,c),h=s*Fs((l-20)/6)*Fs((58-l)/7);if(!h)continue;let u=4*((o+c-.5)*e+r+a-.5),f=.3*i[u]+.6*i[u+1]+.1*i[u+2],d=ui((f-38)*.9,-28,65);for(let p=0;p<3;p++)i[u+p]=Mn(i[u+p],n.iris[p]+d,h)}}function G1(i,e,t,n,{density:s,contrast:r,amount:o},a){let c=.76+s*.34+r*.28;for(let l=0;l<i.length;l+=4){let h=i[l];for(let u=0;u<3;u++)i[l+u]=Mn(h*a[u],n.brow[u]+.54*(h-86),o);i[l+3]*=Mn(1,c,o)}}function W1(i,e,t,n,{amount:s},r){let o=[0,1,2].map(a=>Uint8ClampedArray.from({length:256},(c,l)=>{let h=l<140?Mn(n.root[a],n.hair[a],ui((l-77)/63)):Mn(n.hair[a],n.shine[a],.72*ui((l-140)/68));return Mn(l*r[a],h+.19*(l-140),s)}));for(let a=0;a<i.length;a+=4){if(!i[a+3])continue;let c=i[a];for(let l=0;l<3;l++)i[a+l]=o[l][c]}}var vg={skin:[V1,"skin cheek forehead nose upper lower liner shadow"],eyes:[H1,"iris"],brow:[G1,"brow"],hair:[W1,"root hair shine"]};function X1(i,e,t,n,s){let r=i.map,o=s?.image||document.createElement("canvas"),{width:a,height:c}=r.image;s||(o.width=a,o.height=c);let l=e==="skin"&&a===1024&&c===1024,h=l?2048:a,u=l?2048:c,f=l?document.createElement("canvas"):o;l&&(f.width=f.height=2048);let d=f.getContext("2d",{willReadFrequently:!0});d.clearRect(0,0,h,u),r.isDataTexture?d.putImageData(new ImageData(r.image.data,h,u),0,0):d.drawImage(r.image,0,0,h,u);let p=d.getImageData(0,0,h,u);if(!p?.data)return null;let _=i.tint.clone().convertLinearToSRGB().toArray();if(vg[e][0](p.data,h,u,t,n,_),d.putImageData(p,0,0),l){let m=o.getContext("2d");m.clearRect(0,0,a,c),m.imageSmoothingQuality="high",m.drawImage(f,0,0,a,c),f.width=f.height=1}if(s)return s.needsUpdate=!0,s;let x=new jn(o);for(let m of["flipY","colorSpace","wrapS","wrapT","minFilter","magFilter","channel","anisotropy"])x[m]=r[m];return x.name="Portrait "+e,x}function bg(i){let e=Object.fromEntries(Object.entries({...i.palette,...i.overrides}).map(([t,n])=>[t,yf(n)]));if(i.overrides.skin){let t=yf(i.palette.skin);for(let n of["cheek","nose","forehead"])i.overrides[n]||(e[n]=e[n].map((s,r)=>s+e.skin[r]-t[r]))}return e}function Sg(i,e){let t=bg(e),{table:n}=Mg(t,e.amount);return i.map((s,r)=>ui(n[r][s]+e.amount*ui(t.cheek[r]-t.skin[r],-55,55),1,255))}function wg(i,e){let t=bg(e),n=i.baked??={};for(let s of i.parts){let{o:r,material:o,map:a,tint:c}=s,l=/^mesh_(head|body)$/.test(r.name)?"skin":r.name==="mesh_eyes"?"eyes":r===i.hair?"hair":r.name.startsWith("mesh_brows-")?"brow":null;if(!l||!a)continue;let h=l==="eyes"&&!e.hasIris&&!e.overrides.iris,u=l==="hair"&&!e.hasHair&&!["root","hair","shine"].some(p=>e.overrides[p]);if(h||u||!e.amount&&(l!=="skin"||!e.makeup&&!e.detail)){o.map=a,o.color.copy(c);continue}let f=[e.amount,...vg[l][1].split(" ").map(p=>t[p]),...l==="skin"?[e.detail,e.makeup]:[]].join("/"),d=n[l];if(d?.look!==e||d.key!==f){let p=X1(s,l,t,e,d?.tex);if(!p)continue;n[l]={key:f,tex:p,look:e}}o.map=n[l].tex,o.color.set(16777215)}if(i.fringe){let s=i.parts.find(a=>a.o===i.hair),r=s.material.map===s.map?0:e.amount,o=new Ae(...t.hair.map(a=>a/255)).convertSRGBToLinear();i.fringe.material.color.copy(s.tint).lerp(o,r).multiplyScalar(Mn(.46,.85,r))}}var q1={chin:7.2,lipY:4.2,noseY:2.6,nose:2.1,mouth:3.4,lips:1.45,eye:1.35,lid:.62,tilt:1,brow:6.4,arch:1.4,tip:1.25},Y1={cover:[0,2],center:[-.008,.008],spread:[.95,1.17],length:[.124,.648],crown:[0,.012],lower:[-3,40]},wf={left:51,right:51,forehead:61,nose:29,upper:21,lower:21},vf="skin cheek forehead nose upper lower iris brow root hair shine liner shadow".split(" "),Tf=(i,e)=>Object.hasOwn(i,e);function Os(i,e,t){if(!Number.isFinite(i)||i<e-1e-6||i>t+1e-6)throw Error("Invalid face fit");return i}var bf=(i,e,t,n)=>{if(!Array.isArray(i)||i.length!==e)throw Error("Invalid face fit");return i.map(s=>Os(s,t,n))},Qo=i=>{if(typeof i!="boolean")throw Error("Invalid face fit");return i},Tg=i=>{if(typeof i!="string"||!/^#[a-f0-9]{6}$/i.test(i))throw Error("Invalid face fit");return i},Sf=(i,e)=>Object.fromEntries(e.filter(t=>Tf(i,t)).map(t=>[t,Tg(i[t])]));function Ag(i,e){if(typeof i!="string"||i.length>5600)throw Error("Invalid face fit");let t=Int8Array.from(atob(i),n=>n.charCodeAt(0));if(t.length!==e*e||t.some(n=>Math.abs(n)>8))throw Error("Invalid face fit");return t}function Eg(i){if(i?.v!==1||!i.shape||!i.basic||!i.hair||!i.look?.palette||!i.look.patches)throw Error("Invalid face fit");let e={arc:bf(i.shape.arc,13,-6,6)};for(let[o,a]of Object.entries(q1))e[o]=Os(i.shape[o],-a,a);for(let o of["retain","retainCore"])Tf(i.shape,o)&&(e[o]=Os(i.shape[o],0,1));let t={valid:Qo(i.hair.valid),pulled:Qo(i.hair.pulled),lift:Os(i.hair.lift,0,6)};if(t.valid){for(let[o,a]of Object.entries(Y1))t[o]=Os(i.hair[o],...a);t.color=Tg(i.hair.color),t.curtains=bf(i.hair.curtains,2,0,.096),t.fringe=bf(i.hair.fringe,33,-1.5,.1)}else t.pulled=!1;let n=i.look,s={enabled:Qo(n.enabled),hasHair:Qo(n.hasHair),hasIris:Qo(n.hasIris)};for(let o of["amount","detail","makeup","density","contrast"])s[o]=Os(n[o],0,1);if(s.palette=Sf(n.palette,vf),s.overrides=Sf(n.overrides||{},vf),Object.keys(s.palette).length!==vf.length)throw Error("Invalid face fit");s.patches={};for(let[o,a]of Object.entries(wf))Tf(n.patches,o)&&(Ag(n.patches[o],a),s.patches[o]=n.patches[o]);let r=Nl(i.basic);for(let o of Ll)delete r[o];return{v:1,strength:Os(i.strength,0,1),shape:e,basic:r,colors:Sf(i.colors||{},Ll),hair:t,look:s}}function Rg(i){let e=Object.fromEntries(Object.entries(i.look.patches).map(([t,n])=>[t,{n:wf[t],values:Ag(n,wf[t])}]));return{c:structuredClone(i.shape),hair:structuredClone(i.hair),ref:{fit:{...i.basic},colors:{...i.colors}},appearance:{...i.look,palette:{...i.look.palette},overrides:{...i.look.overrides},patches:e}}}var j1=/^mesh_(head|brows-|lashes-|tongue|teeth)/;function Z1(i,e,t,n,s,r,o,a){let c=pg(dg(s,r)),l=new Float32Array(e.length/3);for(let h=0;h<e.length;h+=3){let u=t[h]*1e3,f=(n-t[h+1])*1e3,d=t[h+2]*1e3,[p,_,x]=c(u,f,d,i);if(s.retain&&o){let m=s.retain*Math.max(Qe(28,55,Math.abs(u)),Qe(72,94,f),s.retainCore||0)*(1-Qe(98,115,f));p+=(r*o[h]-p)*m,_+=(-r*o[h+1]-_)*m,x+=(r*o[h+2]-x)*m}if(a){let m=a[h/3];p*=m,_*=m,x*=m}if(!Number.isFinite(p+_+x))throw Error("Invalid displacement");e[h]+=p/1e3,e[h+1]-=_/1e3,e[h+2]+=x/1e3,l[h/3]=Qe(0,.9,Math.hypot(p,_,x))}return l}var K1=(i,e,t,n)=>i==="mesh_head"?fl(e,t.index.array,n,.012):null;function J1(i,e,t){en(i);let n=i.attributes.normal,s=new z,r=new z;for(let o=0;o<n.count;o++)t[o]?(r.fromArray(e,3*o).lerp(s.fromBufferAttribute(n,o),t[o]*.65).normalize(),n.setXYZ(o,r.x,r.y,r.z)):n.array.set(e.subarray(3*o,3*o+3),3*o)}function Cg(i,e){let{c:t,hair:n,ref:s,appearance:r}=Rg(e),{strength:o}=e,a=i.model.children.filter(k=>k.isMesh),c=k=>a.find(W=>k.test(W.name)),l=c(/^mesh_hair-/),h=c(/^mesh_eyes$/),u=a.filter(k=>j1.test(k.name)),f=k=>i.tint(k)??k.color.clone(),d=k=>k.geometry.attributes.position.array,p=()=>h.geometry.boundingBox.getCenter(new z),_=k=>{i.applyStyle(k?{portrait:k}:{}),i.fit({})};_();let x=p(),m=u.map(k=>d(k).slice()),y=u.map(k=>k.geometry.attributes.normal.array.slice()),b=[];t.retain&&(_(s.fit),b=u.map((k,W)=>d(k).map((G,j)=>(G-m[W][j])*1e3)));let T={},S={};u.forEach((k,W)=>{let G=k.name.slice(5),j=d(k);if(j.set(m[W]),k.geometry.attributes.normal.array.set(y[W]),!o)return;let Z=Z1(k.name,j,m[W],x.y,t,o,b[W],K1(k.name,m[W],k.geometry,x.y));J1(k.geometry,y[W],Z),T[G]=j.map((te,Q)=>te-m[W][Q]),S[G]=k.geometry.attributes.normal.array.slice()}),i.moveParts(T,S),_({width:0,length:0,brows:0});let w=l.name===(n.pulled?"mesh_hair-ponytail01":"mesh_hair-long01"),g=l.geometry,M=d(l).slice(),I,v,R;if(w){let k={eye:x.y,model:i.model};n.valid?(l.material.color.set(n.color).multiplyScalar(1.15),gg(l,k,n,1),I=xg(k,n,l.material)):mg(g,x.y,n.lift),R=g.attributes.position.array.map((W,G)=>W-M[G])}I&&(v=d(I).slice(),i.addSurface(I));let A=i.fit,E;i.fit=k=>{let W=JSON.stringify([k,i.portrait]);if(W===E||(E=W,A(k),!w))return;let G=1+(k.height||0)*75e-5,j=g.attributes.position;for(let te=0;te<R.length;te++)j.array[te]+=R[te]*G;l.trimmed&&l.trimmed.follow();let Z=l.geometry;if(j.needsUpdate=Z.attributes.position.needsUpdate=Z.attributes.normal.needsUpdate=!0,Z.computeBoundingBox(),Z.computeBoundingSphere(),I){let te=p(),Q=I.geometry.attributes.position,ce=x.toArray(),de=te.toArray();for(let oe=0;oe<v.length;oe++)Q.array[oe]=(v[oe]-ce[oe%3])*G+de[oe%3];Q.needsUpdate=!0,I.geometry.computeBoundingBox(),I.geometry.computeBoundingSphere()}};let C=a.filter(k=>/^mesh_(head|body$|eyes|brows-)/.test(k.name)||k===l);(!w||!n.valid)&&l.material.color.copy(f(l.material));let P={hair:l,fringe:I,baked:{},parts:C.map(k=>({o:k,material:k.material,map:k.material.map,tint:f(k.material)}))};r.enabled&&(wg(P,r),i.skinBase&&(i.skinBase=Sg(i.skinBase,r)));for(let{material:k}of P.parts)i.recolor(k);let N=r.enabled?null:{width:0,length:0,...s.colors};N&&delete N.hair;let L=P.parts.find(k=>k.o===l),B=l.material.map,O=I?.material.color.clone(),F=i.applyStyle;i.applyStyle=(k={})=>{F(N?{...k,portrait:N}:k),l.material.map=k.hair?L.map:B,I&&(k.hair?I.material.color.set(k.hair).multiplyScalar(.46):I.material.color.copy(O))};let V=i.dispose;i.dispose=()=>{for(let k of[...Object.values(P.baked).map(W=>W.tex),...P.parts.map(W=>W.map)])k&&(k.dispose(),ts(k.image));V()}}function $1(i,e){let t=(r,o)=>[r.getX(o),r.getY(o),r.getZ(o)].join("/"),n=new Map,s=[];for(let r=0;r<i.count;r++)n.set(t(i,r),r);for(let r=0;r<e.count;r++){let o=n.get(t(e,r));o!=null&&s.push([r,o])}return s}function Q1(i,e){let t=new Set(e.filter(n=>n.isMesh).flatMap(n=>Object.values(n.material)).filter(n=>n?.isTexture).map(n=>n.source));for(let{material:n}of i.filter(s=>s.isMesh))for(let[s,r]of Object.entries(n))!r?.isTexture||t.has(r.source)||(r.dispose(),ts(r.image),n[s]=null)}var eS={"white-clay":Jm,android:Ym};async function Af(i,e={}){let t=await(eS[bl(i,e)]?.(i,e,Dl)??Dl(i,e));try{return xm(t),ug(t,yn(i)),e.fit&&Cg(t,e.fit),t.finished=!0,t.applyStyle(e),t}catch(n){throw t.dispose(),n}}async function Dl(i,e){let{id:t,suffix:n,alt:s,kit:r,family:o,hair:a}=yn(i);if(o==="female"&&e.outfit==="tank"){let{outfit:_,footwear:x,...m}=e,y=await Dl(i,m);try{return await og(y,yn(i),e)}catch(b){throw y.dispose(),b}}if(Object.hasOwn(Fr,e.outfit||"")){let{outfit:_,footwear:x,shirt:m,bottom:y,...b}=e,T=await Dl(i,b);try{return await hg(T,yn(i),_)}catch(S){throw T.dispose(),S}}if((o==="male"||t==="f01")&&e.outfit&&e.outfit!==r&&e.haircut&&e.haircut!==a){let _=await vl(s+n+".glb");return _.applyStyle(e),_}let c=await vl(i),l=e.outfit||r,h=e.haircut||c.model.children.find(_=>_.name.startsWith("mesh_hair-")).name.slice(10);if(l===r&&c.model.getObjectByName("mesh_hair-"+h))return c.applyStyle(e),c;let u=new Map,f=[];async function d(_){return _===t?c:(u.has(_)||u.set(_,await vl(_+n+".glb")),u.get(_))}let p=c.dispose;c.dispose=()=>{for(let _ of u.values())_.dispose();p()};try{let _=await d(l===r?t:s),x=await d(c.model.getObjectByName("mesh_hair-"+h)?t:s),m=c.model.getObjectByName("mesh_body"),y=m.skeleton,b=[],T=new Map;for(let[v,R]of[[_,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[x,/^mesh_hair-/]])if(v!==c)for(let A of v.model.children.filter(E=>R.test(E.name))){let E=A.clone();if(E.name==="mesh_body"){E.material=m.material;let N=v.model.getObjectByName("mesh_head").geometry.attributes.position;T.set(E,$1(N,E.geometry.attributes.position))}let C=E.name.split("-")[0],P=c.model.children.find(N=>N.name.split("-")[0]===C||/^mesh_(leggings|shorts|base-shorts|jeans)/.test(E.name)&&/^mesh_(leggings|shorts|base-shorts|jeans)/.test(N.name));if(!P||E.skeleton.bones.some((N,L)=>y.bones[L].name!==N.name))throw Error("Incompatible wardrobe");f.push([E,A]),c.replaceSurface(P,E),c.model.remove(P),c.model.add(E),b.push(P),E.bind(y,P.bindMatrix)}Q1([...b,...Array.from(u.values(),v=>v.model.children).flat()],c.model.children);let S=c.fit,w=c.applyStyle,g;c.fit=v=>{let R=JSON.stringify([v,c.portrait]);if(g!==R){g=R;for(let A of u.values())A.fit(v);S(v);for(let[A,E]of f){if(o==="male")continue;let C=E.skeleton,P=y.boneInverses.map((j,Z)=>new z().setFromMatrixPosition(j.clone().invert()).sub(new z().setFromMatrixPosition(C.boneInverses[Z].clone().invert()))),N=A.geometry,{position:L,skinIndex:B,skinWeight:O}=N.attributes,F=new z,V=c.model.getObjectByName("mesh_head").geometry.boundingBox,k=A.name==="mesh_body",W=A.name.startsWith("mesh_hair-"),G=V.min.y;for(let j=0;j<L.count;j++){F.fromBufferAttribute(L,j);for(let Z=0;Z<4;Z++)F.addScaledVector(P[B.getComponent(j,Z)],O.getComponent(j,Z));if(W){let Z=re.smoothstep(F.y-G,.05,.18);F.x*=1+.035*Z,F.y+=.006*Z,F.z+=(F.z-.04)*.035*Z}L.setXYZ(j,F.x,F.y,F.z)}if(k){let j=c.model.getObjectByName("mesh_head").geometry.attributes;for(let[Z,te]of T.get(A))L.copyAt(Z,j.position,te);en(N);for(let[Z,te]of T.get(A))for(let Q of["normal","skinIndex","skinWeight"])N.attributes[Q].copyAt(Z,j[Q],te),N.attributes[Q].needsUpdate=!0}L.needsUpdate=!0,N.computeBoundingBox(),N.computeBoundingSphere()}c.refreshSeat()}};let{tint:M,recolor:I}=c;return c.tint=v=>{for(let R of[{tint:M},...u.values()]){let A=R.tint(v);if(A)return A}},c.recolor=v=>{I(v);for(let R of u.values())R.recolor(v)},c.applyStyle=v=>{w(v);for(let R of u.values())R.applyStyle(v)},c.applyStyle(e),c}catch(_){throw c.dispose(),_}}function Ig(i){let e=[],t=new yt,n=new Map,s=401;function r(){return s=s*16807%2147483647,s/2147483647}function o(l,h,u,f,d,p,_,x,m=0){n.has(l)||n.set(l,[]),t.position.set(h,u,f),t.scale.set(d,p,_),t.rotation.set(0,m,0),t.updateMatrix(),n.get(l).push([t.matrix.clone(),new Ae(x)])}let a=(...l)=>o("box",...l),c=(...l)=>o("ball",...l);a(0,-.12,0,140,.2,140,9878641),a(0,-.051,0,4,.1,41,15586990),a(0,-.055,-6,41,.1,4,15586990);for(let l of[-1,1]){a(2*l,-.02,0,.14,.04,40,16772298),a(0,-.03,-6+l*2,40,.04,.14,16772298);for(let h=-3;h<=3;h++){let u=h*5+1;if(Math.abs(u+6)<3)continue;let f=3*l;e.push([f,u,.46]),a(f,1.22,u,.1,2.45,.1,2507850),c(f,2.54,u,.2,.25,.2,16774857),a(f,2.79,u,.38,.07,.38,2113603)}}for(let l=0;l<155;l++){let h=r()*51-25.5,u=r()*51-25.5;if(Math.abs(h)<5||Math.abs(u+6)<3||Math.abs(h)<7&&Math.abs(u)<10)continue;let f=1.6+r()*1.6;e.push([h,u,.61]),o("trunk",h,f*.5,u,.17,f,.17,7294004);let d=l%5===0;c(h,f+.72,u,1.46,1.6,1.46,d?15112345:3701094),c(h-.56,f+1.53,u,1.26,1.32,1.23,d?16759996:6660458),c(h+.58,f+1.34,u,1.08,1.21,1.3,d?16765900:9615708),c(h,.01,u,1.48,.04,1.19,6920539)}for(let l of[3,-1,-13,12]){let h=l>0?4:-4;for(let u=-2;u<=2;u++)a(h+u*.12,.46,l,.106,.09,2,11363642),u%2===0&&e.push([h,l+u*.4,.64]);for(let u of[-1,1])a(h,.23,l+u*.8,.46,.45,.08,2441546);for(let u=0;u<3;u++)a(h+Math.sign(h)*.27,.61+.15*u,l,.09,.12,2,9852467)}for(let l=0;l<440;l++){let h=(l%2?1:-1)*(2.26+r()*.45),u=r()*38-19;Math.abs(u+6)<2.3||(c(h,.09,u,.21,.17,.21,5276762),c(h,.24,u,.071,.063,.071,[16756038,16775905,15365481][l%3]))}for(let l=0;l<48;l++){let h=l*Math.PI/24,u=3+r()*11;a(33*Math.sin(h),u/2,33*Math.cos(h),4,u,5,l%2?16242354:7903641,h),c(54*Math.sin(h),-4,54*Math.cos(h),15,10+r()*11,14,7315096)}for(let[l,h]of n){let u=l==="box"?new bi:l==="ball"?new mo(1,0):new xr(.8,1,1,7),f=new ys(u,new xo,h.length);h.forEach(([d,p],_)=>{f.setMatrixAt(_,d),f.setColorAt(_,p)}),i.add(f)}return e}var Or=()=>new z,C2=Or(),I2=Or(),P2=Or(),L2=Or(),N2=Or(),D2=Or(),U2=new Ie,F2=new Ie,O2=new Ie,B2=new Ie;var G2=new _t({name:"Steel",color:13226457,metalness:.85,roughness:.28}),W2=new _t({name:"Grip",color:3811874,roughness:.8}),X2=new _t({name:"Wood",color:8015660,roughness:.65});var q2=new z,Y2=new z,j2=new z,Z2=new Ie;function tS(i,e){if(!i||typeof i!="object"||Array.isArray(i))throw Error("Invalid style");let t={};for(let[n,s]of Object.entries(i)){if(n==="portrait"){t.portrait=Nl(s);continue}if(n==="face"){let r=lm(s);Object.keys(r).length&&(t.face=r);continue}if(n==="fit"&&e==="c06"){t.fit=Eg(s);continue}if(n==="bodyMode"&&(s==="human"||Rs[e]?.includes(s))){s!=="human"&&(t.bodyMode=s);continue}if(n==="footwear"&&s==="bare"&&ai(e)?.family==="female"&&i.outfit==="tank"){t.footwear=s;continue}if(n==="outfit"&&typeof s=="string"&&Object.hasOwn(Fr,s)){t.outfit=s;continue}if(["haircut","outfit"].includes(n)&&typeof s=="string"&&Object.hasOwn(im[ai(e)?.family||"female"][n],s)){t[n]=s;continue}if(!["hair","shirt","bottom","skin","iris","lips","blush"].includes(n)||typeof s!="string"||!/^#[a-f0-9]{6}$/i.test(s))throw Error("Invalid tint");t[n]=s}return t}function Ef(i,e){let{bodyMode:t,...n}=i;return e&&e!=="human"?{...n,bodyMode:e}:n}function Pg(i,e){let t=new URLSearchParams(e).get("body");return Rs[i]&&["human",...Rs[i]].includes(t)?t:null}function Lg(i){try{return tS(JSON.parse(localStorage.getItem("look-"+i)),i)}catch{return{}}}function Ng(i,e,t,n){let s=i.x,r=i.z;i.x+=e,i.z+=t;for(let[o,a,c]of n){let l=i.x-o,h=i.z-a,u=Math.hypot(l,h);u<c&&(i.x=o+(u?l/u:1)*c,i.z=a+(u?h/u:0)*c)}return i.x=Math.max(-18,Math.min(18,i.x)),i.z=Math.max(-18,Math.min(18,i.z)),Math.hypot(i.x-s,i.z-r)}var Dg=new WeakMap,nS=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),Og={off:0,natural:1,extra:1.7},Bg=null;try{let i=globalThis.localStorage?.getItem("bounce");Object.hasOwn(Og,i)&&(Bg=i)}catch{}var Rf=()=>Bg??(nS?.matches?"off":"natural");var iS={cloth:`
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
 `};function Ul(i,e,t,n){let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"/secondary/"+e,i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.hsFollow={value:t},o.uniforms.hsLocks={value:n},o.vertexShader=`uniform vec4 hsFollow;
uniform vec2 hsLocks;
`+o.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+iS[e])},i.needsUpdate=!0}function Ug(i){let e=new z,t=new z,n=new z,s=new z,r=new z,o=new rt(0,0,0,1);return{uniform:o,advance(a,c,l,h,u=0){if(!c)return e.copy(a),t.setScalar(0),r.setScalar(0),s.setScalar(0),o.set(0,0,0,1),s;n.subVectors(a,e).multiplyScalar(1/c),n.x+=u,n.clampLength(0,2).sub(t),e.copy(a);let f=Math.ceil(c*120),d=c/f;n.multiplyScalar(1-Math.exp(-c*45)),t.add(n);for(let p=0;p<f;p++)r.addScaledVector(n,-1/f).addScaledVector(s,-l*l*d).multiplyScalar(Math.exp(-2*h*l*d)).clampLength(0,l*i),s.addScaledVector(r,d).clampLength(0,i);return s}}}var Fg=new Set(["Walk","Run","Idle"]);function sS(i){let e=i.model.children.find(A=>/^mesh_hair-(long01|ponytail01)$/.test(A.name));if(!e)return;let t=i.model.children.find(A=>A.visible&&/^mesh_(tee-|base-top)/.test(A.name)),n=i.joints.get("Head")[0],s=[];for(let A=n;A&&A!==i.model;A=A.parent)s.unshift(A);let r=new z,o=new Ie,a=new z,c=new z,l=new z,h=Ug(.03),u=Ug(.115),f=new He,d=e.name.endsWith("ponytail01");Ul(e.material,"locks",u.uniform,f);let p=i.model.getObjectByName("mesh_fringe");p&&Ul(p.material,"locks",u.uniform,f),t&&(Ul(t.material,"cloth",h.uniform,f),Ul(i.model.getObjectByName("mesh_body").material,"cloth",h.uniform,f));let _=[],x=s.map(()=>new Ie);for(let A of s)_.push((_.at(-1)?.clone()??new Ie).multiply(i.joints.get(A.name)?.[1]??A.quaternion));for(let A of _)A.invert();function m(A,E){let{position:C,skinIndex:P,skinWeight:N}=A.geometry.attributes,L=s.map(()=>0);for(let B=0;B<C.count;B++){let O=E(C.getX(B),C.getY(B),C.getZ(B));if(O)for(let F=0;F<4;F++){let V=A.skeleton.bones[P.getComponent(B,F)];for(;V&&!s.includes(V);)V=V.parent;V&&(L[s.indexOf(V)]+=O*N.getComponent(B,F))}}return L.map((B,O)=>[O,B]).filter(B=>B[1])}let y=new Ie;function b(A){y.set(0,0,0,0);let E=x[A[0][0]];for(let[C,P]of A){let N=x[C],L=N.dot(E)<0?-P:P;y.set(y.x+L*N.x,y.y+L*N.y,y.z+L*N.z,y.w+L*N.w)}return y.normalize().invert()}let T=e.geometry.boundingBox,S=i.height*.01,w=m(e,(A,E)=>re.clamp((i.eye-.05*S-E)/(i.eye-T.min.y),0,1)**2),g=t?m(t,(A,E,C)=>+(C>.06*S&&Math.abs(A)<.13*S&&Math.abs(E/S-.736)<.07)):w,M,I,v,R;return(A,E,C,P,N)=>{let{move:L,profile:B}=E,O=A-M;O<0&&N>0&&(O+=N);let F=e.geometry.attributes.position.version,V=!P||L==="Still"||L==="TPose"||L!==I&&!(E.phase!==void 0&&Fg.has(L)&&Fg.has(I))||v!==F||!Number.isFinite(O)||O<0||O>.14;if(!V&&O===0)return;M=A,v=F,I=L,r.setScalar(0),o.identity();for(let[Ve,Be]of s.entries())r.add(a.copy(Be.position).applyQuaternion(o)),o.multiply(Be.quaternion),x[Ve].copy(o).multiply(_[Ve]),Be.name==="Spine2"&&c.set(0,-.04,.13).applyQuaternion(o).add(r);l.set(0,.074,-.115).applyQuaternion(o).add(r);let k=V?0:-.11*Math.sin(C-R)/O;R=C;let W=(B?.cupsize||0)/100,G=B?.support?1:0,j=re.clamp(.86+.8*W,.12,1.5)*(G?.8:1),Z=h.advance(c,V?0:O,(31-4.5*W)*(1+.06*G),.42+.06*G),te=e.geometry.boundingBox.min.y,Q=i.height*.01,ce=i.eye-te,de=re.clamp(ce/Q/.5,.3,1),oe=u.advance(l,V?0:O,17-7*de,.36,k),we=Og[Rf()];a.set(Z.x*.32*j*we,Z.y*.62*j*we,Z.z*.16*j*we).applyQuaternion(b(g)),h.uniform.set(a.x,a.y,a.z,1/Q);let Re=i.eye-(d?.032*Q:Math.min(.094*Q,.3*ce));f.set(Re,1/Math.max(.06,Re-te));let Ee=(d?.9:.75)*(d?1:.35+.65*de)*Math.min(1.35,we);a.set(oe.x*Ee,oe.y*.14*we,Math.min(.003,oe.z*.45*we)-.1*Math.abs(oe.x)).applyQuaternion(b(w)),u.uniform.set(a.x,a.y,a.z,1)}}function kg(i,e,t,n=0,s=0){if(i.costume?.play(e,s,Rf()!=="off"&&t.move!=="Still"&&t.move!=="TPose"),!i.sliders?.includes("cupsize"))return;let r=Rf()!=="off"&&Number.isFinite(e),o=Dg.get(i);if(!o){if(!r||t.mode==="Clay"||t.mode==="Wire"||(o=sS(i),!o))return;Dg.set(i,o)}o(e,t,n,r,s)}function zg(i,e){let t=null,n=null,s=()=>{t=null};return i.onpointerdown=r=>{if(r.pointerType!=="touch"||r.isPrimary||r.button!==0){n=null;return}t||(n=r.pointerId,t={id:r.pointerId,x:r.clientX,y:r.clientY})},i.onpointermove=r=>{t?.id===r.pointerId&&Math.hypot(r.clientX-t.x,r.clientY-t.y)>14&&s()},i.onpointercancel=i.onlostpointercapture=r=>{t?.id===r.pointerId&&s()},i.onpointerup=r=>{t?.id===r.pointerId&&(i.onpointermove(r),t&&(s(),e()))},i.onclick=r=>{if(r.detail!==0&&n!==null&&(r.pointerId==null||r.pointerId===n)){n=null;return}e()},s}var fi=i=>document.getElementById(i),kr=document.querySelector("canvas"),Br=fi("who"),Bs=fi("tip"),Hl=nm({canvas:kr,antialias:!0}),Vi=new ro,ks=new Ft(47,1,.04,110);Vi.background=new Ae(12772335);Vi.fog=new so(12772335,.035);Vi.add(new vo(16775922,16767932,1.66));var Xg=new Ss(16774364,2);Xg.position.set(-4,7,3);Vi.add(Xg);var Vg=Ig(Vi),At=new z,Oi=new z,Gl=new Gt(new po(.43,32),new fn({color:5585443,transparent:!0,opacity:.26}));Gl.rotation.x=-Math.PI/2;Gl.scale.y=.57;Vi.add(Gl);var kl=matchMedia("(pointer:coarse),(max-width:900px)").matches;Hl.setPixelRatio(Math.min(devicePixelRatio,kl?1.2:1.65));var Hg,nn,qg,Fl=0,Hs=0,sa=.19,Ol=0,Bl=0,ki=0,zl=3.6,Gg=0,ta=fi("run"),Yg=fi("pad"),ra=new Set,zs,Vs,na=0,ia=0;function Wl(){rS();let i=[zs,Vs];zs=Vs=null,na=ia=0,ra.clear(),fi("nub").style.transform="";for(let e of i)e?.el.hasPointerCapture(e.id)&&e.el.releasePointerCapture(e.id);ta.setAttribute("aria-pressed","false")}for(let i of["blur","pagehide","resize"])window.addEventListener(i,Wl);document.addEventListener("visibilitychange",Wl);function jg(){let i=kr.clientWidth,e=kr.clientHeight;Hl.setSize(i,e,!1),ks.aspect=i/e,ks.updateProjectionMatrix()}window.addEventListener("resize",jg);jg();function Zg(i,e){i.onpointerdown=t=>{if((e?zs:Vs)||t.button!==0)return;i.setPointerCapture(t.pointerId);let n={el:i,id:t.pointerId,x:t.clientX,y:t.clientY};e?(zs=n,i.onpointermove(t)):Vs=n},i.onpointermove=t=>{let n=e?zs:Vs;if(!(!n||n.id!==t.pointerId))if(e){let s=Yg.getBoundingClientRect(),r=t.clientX-s.left-s.width/2,o=t.clientY-s.top-s.height/2,a=Math.max(34,Math.hypot(r,o));na=r/a,ia=-o/a,fi("nub").style.transform="translate("+na*28+"px,"+-ia*28+"px)"}else Hs-=(t.clientX-n.x)*.007,sa=re.clamp(sa+(t.clientY-n.y)*.005,-.12,1.12),n.x=t.clientX,n.y=t.clientY},i.onpointercancel=i.onlostpointercapture=i.onpointerup=t=>{e&&zs?.id===t.pointerId&&(zs=null,na=ia=0,fi("nub").style.transform=""),!e&&Vs?.id===t.pointerId&&(Vs=null)}}Zg(Yg,!0);Zg(kr,!1);kr.onwheel=i=>{i.preventDefault(),zl=re.clamp(zl+i.deltaY*.003,2,6)};window.onkeydown=i=>{i.target.tagName==="SELECT"||i.ctrlKey||i.metaKey||i.altKey||/^(Arrow\w+|Key[WASD]|ShiftLeft|ShiftRight)$/.test(i.code)&&(ra.add(i.code),i.preventDefault())};window.onkeyup=i=>ra.delete(i.code);var rS=zg(ta,()=>ta.setAttribute("aria-pressed",ta.getAttribute("aria-pressed")!=="true"));fi("reset").onclick=()=>{Wl(),oa=!1,zi.value="Idle",At.set(0,0,0),Ol=Hs=ki=Bl=0,sa=.19,zl=3.6};async function Kg(i){let e=++Fl;Bs.hidden=!1,Bs.textContent="Opening character\u2026";try{let t=i+(kl?"-lite":"")+".glb",n=aS[i],s=Lg(i),r="";n&&(s=Ef(s,n));let o=await Af(t,s).catch(l=>{if(bl(t,s)==="human")throw l;return console.error(l),r=s.bodyMode==="android"?"Could not load the Android body. Walking as Human.":"Could not load the White Clay body. Walking as Human.",s=Ef(s,"human"),Af(t,s)});if(e!==Fl){o.dispose();return}Bi.profile=pm(i),o.fit(Bi.profile),o.applyStyle(s);let a=oS(o);nn&&(Vi.remove(nn.root),nn.dispose()),nn=o,qg=a,Vi.add(nn.root),Hg=Br.value=i,Br.blur();let c=n?"?body="+n:"";history.replaceState(null,"",location.pathname+c+"#"+i),fi("home").href="index.html"+c+"#"+ai(i).route,Bs.textContent=r||(kl?"Left stick to move \xB7 Drag to look":"WASD to move  /  Shift to run  /  Drag to look"),setTimeout(()=>{Fl===e&&(Bs.hidden=!0)},5500)}catch(t){e===Fl&&(Br.value=Hg||i,Bs.textContent="Could not load. Choose another walker."),console.error(t)}}Br.replaceChildren(...Ci.map(i=>new Option(i.label,i.id)));Br.onchange=()=>Kg(Br.value);kr.addEventListener("webglcontextlost",()=>{Wl(),Bs.hidden=!1,Bs.textContent="Graphics interrupted. Reload to restart."});var zi=fi("activity");Tm(zi);var oa=!1;zi.onchange=()=>{if(zi.blur(),oa&&(At.x-=Math.sign(At.x)*.9),oa=zi.value==="SitIdle",zi.value==="SitIdle"){let i=[3,-1,-13,12].map(n=>[n>0?4:-4,n]).sort(([n,s],[r,o])=>Math.hypot(n-At.x,s-At.z)-Math.hypot(r-At.x,o-At.z)),[e,t]=i[0];At.set(e-Math.sign(e)*.08,0,t),ki=Hs=-Math.sign(e)*Math.PI/2}};function oS(i){let e=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"].map(c=>i.joints.get(c)[0]),t=new De,n=new z;function s(){i.model.updateWorldMatrix(!0,!0),t.copy(i.model.matrixWorld).invert()}s();let r=new z(0,1,0),o=e.map(()=>({anchor:null})),a=e.map(c=>n.setFromMatrixPosition(c.matrixWorld).applyMatrix4(t).y);return c=>{if(ns(c))return;s();let l=1,h=-1;e.forEach((f,d)=>{n.setFromMatrixPosition(f.matrixWorld).applyMatrix4(t);let p=n.y-a[d];p<l&&(l=p,h=d),o[d].point??=new z,o[d].point.copy(n)});let u=i.joints.get("Hips")[0];for(let f=0;f<o.length;f++){let d=o[f];if(f!==h||l>.035||!["Walk","Run"].includes(c)){d.anchor=null;continue}let p=n.copy(d.point).applyAxisAngle(r,ki).add(At);d.anchor||(d.anchor=p.clone()),n.subVectors(d.anchor,p),n.y=0,n.clampLength(0,.045).applyAxisAngle(r,-ki),u.position.add(n)}c!=="SitIdle"&&(i.joints.get("Hips")[0].position.y-=re.clamp(l,-.12,c==="Run"||c==="Skip"?.012:.1))}}var Vl=location.hash.slice(1),aS={[Vl]:Pg(Vl,location.search)};Kg(Wo.includes(Vl)?Vl:"s06");var Bi={shape:[0,0,0,0,0],mode:"Studio",move:"Still",gaze:0},ea=(i,e)=>Number(ra.has(i)||ra.has(e)),Wg=0;function cS(i){if(!nn||document.hidden)return;let e=Math.min(.06,(i-Gg)*.001);if(kl&&Bl<.001&&i-Wg<40)return;Gg=i,Wg=i;let t=na+ea("KeyD","ArrowRight")-ea("KeyA","ArrowLeft"),n=ia+ea("KeyW","ArrowUp")-ea("KeyS","ArrowDown"),s=ta.getAttribute("aria-pressed")==="true"||ea("ShiftLeft","ShiftRight"),r=Math.hypot(t,n),o=r>.11?(s?3.05:1.32)*e/Math.max(r,1):0;o&&zi.value!=="Idle"&&(oa&&(At.x-=Math.sign(At.x)*.9),oa=!1,zi.value="Idle");let a=Math.cos(Hs),c=Math.sin(Hs),l=o?Ng(At,(a*t-c*n)*o,(-c*t-a*n)*o,Vg):0;o&&(ki+=Math.atan2(Math.sin(Hs+Math.atan2(t,-n)-ki),Math.cos(Hs+Math.atan2(t,-n)-ki))*Math.min(1,e*14)),Ol=(Ol+l/((s?2.16:1.57)*nn.home.y/.93))%1,Bl+=((l>1e-5?1:0)-Bl)*Math.min(1,e*14),Bi.move=l>1e-5?s?"Run":"Walk":zi.value,Bi.phase=l>1e-5?Ol:null,Bi.dt=e,nn.pose([.13,i%4600<105?.85:0,0,.05,.5,.5,0],i*.001,Bi),qg(Bi.move),kg(nn,i*.001,Bi,ki),nn.root.scale.setScalar(1/2.4),nn.root.rotation.y=ki,nn.root.position.copy(At),nn.root.position.y=.86-.25/2.4;let h=Math.abs(At.x)<=2.07||Math.abs(At.z+6)<=2.07?0:-.02;nn.root.position.y+=h,Qp(nn,Oi),Gl.position.set(At.x+Oi.x,h+.006,At.z+Oi.z),ns(Bi.move)?em(Oi,.3):Oi.set(0,0,0);let u=zl*Math.max(1,.59/ks.aspect),f=Math.cos(sa)*u,d=f;for(let[p,_,x]of Vg){let m=p-At.x,y=_-At.z,b=m*c+y*a;b>0&&b<d+.4&&Math.abs(m*a-y*c)<x&&(d=Math.min(d,Math.max(.8,b-x)))}ks.position.set(At.x+Oi.x+c*d,Math.max(.23,1+Math.sin(sa)*u+(f-d)*.35),At.z+Oi.z+a*d),ks.lookAt(At.x+Oi.x,.91,At.z+Oi.z),nn.contact(ks),Hl.render(Vi,ks)}Hl.setAnimationLoop(cS);})();
